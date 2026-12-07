/**
 * Control WebSocket for agent signaling (call.incoming, call.ended, etc.).
 */

import { randomUUID } from 'node:crypto';
import type { WebSocket as WsType } from 'ws';
import type { Logger } from 'pino';
import { NOOP_LOGGER } from './logger.js';
import { AgentAuthRejectedError, AgentConnectionError } from '../error.js';

export interface ControlWsOptions {
  baseUrl: string;
  apiKey: string;
  accountId: string;
  /** Phone number to register on. */
  number?: string;
  /** Account-scoped identifier for an outbound-only SDK connection. */
  sdkAgentId?: string;
  /**
   * Called when the server closes the connection with a code that means "do not reconnect"
   * (the number was handed to another process, or is no longer owned by this account).
   * Reconnection has already been abandoned by the time this fires.
   */
  onTerminalClose?: (info: { code: number; reason: string }) => void;
  /**
   * Called when the server refuses the handshake for good (revoked key, number not owned …).
   * Reconnection has already been abandoned by the time this fires.
   */
  onRejected?: (err: AgentAuthRejectedError) => void;
}

/**
 * Control event is a flat JSON object with an 'event' field.
 * Example: { "event": "call.incoming", "callId": "xxx", "from": "010...", "to": "070...",
 *            "mediaUrl": "wss://...", "callerIdRestricted": false }
 * Replies to call.incoming (SDK → server):
 *   { "event": "call.accept", "callId": "xxx" }
 *   { "event": "call.reject", "callId": "xxx", "reason": "rejected" | "busy" }   // agent.onIncoming()
 *   reason is mandatory — a reject without it is treated as an agent failure and falls back.
 */
export interface ControlEvent {
  event: string;
  [key: string]: unknown;
}

type ControlEventHandler = (event: ControlEvent) => void | Promise<void>;

const INITIAL_RECONNECT_DELAY = 1000;
const MAX_RECONNECT_DELAY = 30000;
/** Server sends ping every 30s; if no ping arrives within this window, assume dead. */
const PING_TIMEOUT = 60000;
const SDK_AGENT_REGISTRATION_TIMEOUT_MS = 5_000;
const SDK_AGENT_CONNECT_TIMEOUT_MS = 15_000;

/** Another process took over this number's control connection (zero-downtime deploy). */
export const CLOSE_REPLACED = 4409;
/** The number is no longer owned by this account (released or reassigned). */
export const CLOSE_OWNERSHIP_LOST = 4403;

/**
 * Close codes after which reconnecting is wrong, not merely useless.
 *
 * A control connection is exclusive per phone number: one number, one owner. So when the
 * server hands that slot to a newer process and we reconnect anyway, we do not recover our
 * own connection — we evict the process that just took over, which then reconnects and
 * evicts us. During a rolling deploy the two instances trade the slot for as long as they
 * overlap, and the server's reconnect throttle eventually quarantines the number for
 * minutes. Reconnecting turns a graceful handover into an outage.
 *
 * Every other close code (1001 gateway draining, 1006 network loss, …) still reconnects:
 * there the slot is genuinely free and we are the one meant to hold it.
 */
const NON_RETRYABLE_CLOSE_CODES = new Set<number>([CLOSE_REPLACED, CLOSE_OWNERSHIP_LOST]);

/**
 * Handshake statuses that will not change on retry — the key (401·403), the number (403) or the
 * request itself (400). Measured on the server on 2026-10-28: agents on 21 accounts were retrying
 * a 403 every 30 seconds, forever, with a revoked key or a reclaimed number — and nobody knew.
 * Transient failures (429 reconnect throttle, 5xx, network) still reconnect.
 */
const REJECTED_HANDSHAKE_STATUSES = new Set<number>([400, 401, 403]);

/**
 * Upper bound on waiting for a transfer result — a safeguard, not part of the normal path. The
 * server owns the wait for the target (`timeout`) and always sends a result; with
 * `afterTransfer: 'return'` the result only comes when the bridged conversation ends, however long
 * that takes. Same value as the Python SDK, which learned this from an outage: a bound tied to the
 * ring timeout cancelled the wait in the middle of a live bridge.
 */
const TRANSFER_RESULT_MAX_WAIT_MS = 7_200_000;

/**
 * Grace between `call.ended` and giving up on a transfer result. The server relays the two as
 * independent requests, so `call.ended` can arrive first.
 */
const TRANSFER_LATE_ARRIVAL_GRACE_MS = 2_000;

/** Same wording as the Python SDK. */
const TRANSFER_NO_CONNECTION_MESSAGE = 'transfer 불가: control 연결이 끊겨 있다(재연결 중이거나 연결이 종료됐다)';

function rejectionMessage(status: number, code: string | null, options: ControlWsOptions): string {
  const { accountId, number, sdkAgentId } = options;
  switch (code) {
    case 'api_key_invalid':
      return (
        'The API key is not valid (revoked, expired, or from another account). ' +
        `Issue a new key for account ${accountId} and set it.`
      );
    case 'api_key_missing':
      return 'No API key was sent. Set the apiKey option or KAT_API_KEY.';
    case 'number_not_owned':
      return (
        `Number ${number ?? '(none)'} does not belong to account ${accountId} ` +
        '(released, reclaimed, or another account\'s). Check the number in the console.'
      );
    case 'number_missing':
      if (sdkAgentId) {
        return 'The server expects a phone number. Check whether it supports numberless SDK agents.';
      }
      return 'No number was sent. Set the from option.';
    default:
      return sdkAgentId
        ? `The server refused the connection (HTTP ${status}). Check the API key and SDK agent ID (${sdkAgentId}).`
        : `The server refused the connection (HTTP ${status}). Check the API key and the number (${number ?? '(none)'}).`;
  }
}

/**
 * Build the full control WebSocket URL from options.
 * The account endpoint accepts either a phone number or an SDK agent ID.
 */
export function buildControlWsUrl(options: ControlWsOptions, role?: string): string {
  const scheme = options.baseUrl.startsWith('https') ? 'wss' : 'ws';
  const host = options.baseUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
  let url = `${scheme}://${host}/v1/accounts/${encodeURIComponent(options.accountId)}/agent/listen`;
  if (options.sdkAgentId) {
    url += `?sdkAgentId=${encodeURIComponent(options.sdkAgentId)}`;
  } else if (options.number) {
    url += `?number=${encodeURIComponent(options.number)}`;
  }
  // role=retiring — "I am already stepping down; do not give me the slot."
  //
  // Not reconnecting at all is the first defence, but a path may remain that reconnects anyway
  // (a lower-level retry). Without this flag such a reconnect evicts a successor that never
  // received SIGTERM — the very ping-pong the lame duck exists to prevent.
  if (role && (options.number || options.sdkAgentId)) {
    url += `&role=${encodeURIComponent(role)}`;
  }
  return url;
}

/** Rejection reason headers — the new name first, then the legacy one (servers send both for a while). */
export const ERROR_CODE_HEADERS = ['X-KAT-Error-Code', 'X-ClawOps-Error-Code'] as const;

/** Reads the rejection reason from handshake response headers. Header names are matched case-insensitively. */
export function rejectionCode(
  headers: Record<string, string | string[] | undefined> | null | undefined,
): string | null {
  if (!headers) return null;
  const lowered = new Map<string, string | string[] | undefined>();
  for (const [k, v] of Object.entries(headers)) lowered.set(k.toLowerCase(), v);
  for (const name of ERROR_CODE_HEADERS) {
    const header = lowered.get(name.toLowerCase());
    const value = Array.isArray(header) ? header[0] : header;
    if (value) return value;
  }
  return null;
}

export class ControlWebSocket {
  private _url: string;
  private _ws: WsType | null = null;
  private _handlers: Map<string, ControlEventHandler[]> = new Map();
  /**
   * Keyed by `requestId`, not `callId`: `afterTransfer: 'return'` comes back to the agent and can
   * transfer again on the same call, and a second wait must not overwrite the first.
   */
  private _transferResolvers = new Map<string, {
    callId: string;
    resolve: (value: Record<string, unknown>) => void;
    reject: (reason: Error) => void;
  }>();
  private _transferCleanupTimers = new Set<ReturnType<typeof setTimeout>>();
  private _connectionLostWaiters = new Set<() => void>();
  private _reconnectDelay = INITIAL_RECONNECT_DELAY;
  private _closed = false;
  private _connectedResolve: (() => void) | null = null;
  private _connectedReject: ((err: Error) => void) | null = null;
  private _connectedPromise!: Promise<void>;
  private _rejected: AgentAuthRejectedError | null = null;
  private _log: Logger = NOOP_LOGGER;
  private _pingTimer: ReturnType<typeof setTimeout> | null = null;
  // Lame duck: this process is stepping down. It must NOT reconnect for any reason — a
  // reconnect evicts whichever process has taken the slot in the meantime, and that one never
  // received a stop signal.
  private _lameDuck = false;

  setLogger(logger: Logger): void {
    this._log = logger;
  }

  constructor(private readonly _options: ControlWsOptions) {
    this._url = buildControlWsUrl(_options);
    this._beginConnectionWait();
  }

  private _beginConnectionWait(): void {
    this._connectedPromise = new Promise<void>((resolve, reject) => {
      this._connectedResolve = resolve;
      this._connectedReject = reject;
    });
    // A rejection nobody awaits must not become an unhandled rejection (which kills the process
    // on Node's default settings). waitConnected() still returns the original promise.
    this._connectedPromise.catch(() => {});
  }

  private _settleConnectionWait(error?: Error): void {
    if (error) this._connectedReject?.(error);
    else this._connectedResolve?.();
    this._connectedResolve = null;
    this._connectedReject = null;
  }

  /** Stop reconnecting for good — this process is stepping down. Not reversible. */
  enterLameDuck(): void {
    if (this._lameDuck) return;
    this._lameDuck = true;
    // Second line of defence: if some path does reconnect, at least do not take the slot.
    this._url = buildControlWsUrl(this._options, 'retiring');
  }

  get lameDuck(): boolean {
    return this._lameDuck;
  }

  /** Register an event handler for a specific event type. */
  on(event: string, handler: ControlEventHandler): void {
    let list = this._handlers.get(event);
    if (!list) {
      list = [];
      this._handlers.set(event, list);
    }
    list.push(handler);
  }

  /** Connect to the control WebSocket. */
  async connect(): Promise<void> {
    this._closed = false;
    await this._doConnect();
  }

  /**
   * Wait until the WebSocket is connected.
   *
   * Rejects with `AgentAuthRejectedError` as soon as the server refuses the handshake for good —
   * before, it never settled and the reconnect loop ran on in the background.
   */
  async waitConnected(): Promise<void> {
    if (!this._options.sdkAgentId || !this._connectedResolve) return this._connectedPromise;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(
        () => reject(new AgentConnectionError('Timed out waiting for the SDK agent to register.')),
        SDK_AGENT_CONNECT_TIMEOUT_MS,
      );
    });
    try {
      return await Promise.race([this._connectedPromise, timeout]);
    } finally {
      clearTimeout(timer);
    }
  }

  /** The refusal that stopped this connection, if any. */
  get rejected(): AgentAuthRejectedError | null {
    return this._rejected;
  }

  /**
   * Request a call transfer and wait for the result.
   *
   * Rejects with `AgentConnectionError` before anything starts waiting when there is no open
   * connection. After a drop this object stays alive and reconnecting for a second or more, so the
   * agent's own `_controlWs` check does not cover that window. It does not wait for the reconnect:
   * a transfer moves a customer who is on the line now, and nobody knows when the connection returns.
   */
  async requestTransfer(callId: string, params: Record<string, unknown>): Promise<Record<string, unknown>> {
    const ws = this._ws;
    if (!ws || ws.readyState !== 1 /* OPEN */) {
      throw new AgentConnectionError(TRANSFER_NO_CONNECTION_MESSAGE);
    }
    // Before the wait and outside the try below: params the caller cannot serialize (BigInt, a
    // cycle in `context`) are the caller's TypeError, not a connection problem.
    const requestId = randomUUID().replace(/-/g, '');
    const message = JSON.stringify({
      event: 'call.transfer',
      callId,
      // The server does not interpret this; it echoes it on the result events.
      transfer: { ...params, requestId },
    });

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this._transferResolvers.delete(requestId);
        this._log.error(
          'No transfer result within %d ms: call=%s request=%s — the server broke its contract',
          TRANSFER_RESULT_MAX_WAIT_MS,
          callId,
          requestId,
        );
        reject(new Error('transfer timeout'));
      }, TRANSFER_RESULT_MAX_WAIT_MS);
      // A safeguard this long must not keep a finished process alive.
      timer.unref?.();

      const pending = {
        callId,
        resolve: (value: Record<string, unknown>) => { clearTimeout(timer); resolve(value); },
        reject: (reason: Error) => { clearTimeout(timer); reject(reason); },
      };
      this._transferResolvers.set(requestId, pending);

      // The socket died between the check above and this write: the server never got the request.
      const failSend = (err: unknown): void => {
        this._transferResolvers.delete(requestId);
        this._log.warn({ err }, 'Control WS transfer send failed: %s', callId);
        pending.reject(new AgentConnectionError(TRANSFER_NO_CONNECTION_MESSAGE));
      };

      // Not this.send(): it drops the message silently when the socket is not open.
      try {
        ws.send(message, (err) => {
          if (err) failSend(err);
        });
      } catch (err) {
        failSend(err);
      }
    });
  }

  /**
   * Resolves when the current connection drops — at once if there is none. Result events are not
   * resent, so after this a pending transfer result may never come. `cancel` drops the wait.
   */
  connectionLost(): { promise: Promise<void>; cancel: () => void } {
    if (!this._ws || this._ws.readyState !== 1 /* OPEN */) {
      return { promise: Promise.resolve(), cancel: () => {} };
    }
    let waiter!: () => void;
    const promise = new Promise<void>((resolve) => { waiter = resolve; });
    this._connectionLostWaiters.add(waiter);
    return { promise, cancel: () => { this._connectionLostWaiters.delete(waiter); } };
  }

  private _fireConnectionLost(): void {
    for (const waiter of this._connectionLostWaiters) waiter();
    this._connectionLostWaiters.clear();
  }

  /**
   * Which request a result event answers. The server echoes `requestId`; without it (an older
   * server) fall back to `callId`, only when that call has exactly one wait.
   */
  private _resolveTransferRequest(event: Record<string, unknown>): string | null {
    const requestId = event.requestId;
    if (typeof requestId === 'string' && requestId) {
      return this._transferResolvers.has(requestId) ? requestId : null;
    }
    const waiting = [...this._transferResolvers].filter(([, r]) => r.callId === event.callId);
    return waiting.length === 1 ? waiting[0]![0] : null;
  }

  /** After `call.ended` no result is coming: release the wait so the caller does not hang. */
  private _scheduleTransferCleanup(callId: string): void {
    const waiting = [...this._transferResolvers].filter(([, r]) => r.callId === callId);
    if (waiting.length === 0) return;
    const timer = setTimeout(() => {
      this._transferCleanupTimers.delete(timer);
      for (const [requestId, resolver] of waiting) {
        if (this._transferResolvers.delete(requestId)) {
          this._log.warn('Call ended without a transfer result: call=%s request=%s', callId, requestId);
          resolver.resolve({ status: 'canceled' });
        }
      }
    }, TRANSFER_LATE_ARRIVAL_GRACE_MS);
    timer.unref?.();
    this._transferCleanupTimers.add(timer);
  }

  /** Send a JSON message over the control WebSocket. */
  send(message: Record<string, unknown>): void {
    if (this._ws && this._ws.readyState === 1 /* OPEN */) {
      this._ws.send(JSON.stringify(message));
    }
  }

  /** Close the WebSocket and stop reconnecting. */
  close(): void {
    if (!this._closed && this._options.sdkAgentId) {
      if (!this._connectedResolve) this._beginConnectionWait();
      this._settleConnectionWait(new AgentConnectionError('Control connection closed.'));
    }
    this._closed = true;
    this._clearPingTimer();
    this._fireConnectionLost();
    for (const timer of this._transferCleanupTimers) clearTimeout(timer);
    this._transferCleanupTimers.clear();
    for (const [, resolver] of this._transferResolvers) {
      resolver.reject(new Error('connection closed'));
    }
    this._transferResolvers.clear();
    if (this._ws) {
      this._ws.close();
      this._ws = null;
    }
  }

  private async _doConnect(): Promise<void> {
    const { WebSocket } = await import('ws');
    if (this._closed) return;

    const ws = new WebSocket(this._url, {
      followRedirects: true,
      headers: {
        Authorization: `Bearer ${this._options.apiKey}`,
      },
    });
    this._ws = ws;
    const waitsForRegistration = this._options.sdkAgentId !== undefined;
    let registrationTimer: ReturnType<typeof setTimeout> | undefined;

    // Without this listener ws turns any non-101 answer into a generic error + close(1006), so a
    // revoked key looked exactly like a network blip and was retried forever. With it, ws leaves
    // the handshake to us: read the status, then terminate() to get the usual error + close.
    ws.on('unexpected-response', (_req, res) => {
      const status = res.statusCode ?? 0;
      const code = rejectionCode(res.headers);
      res.resume();
      if (REJECTED_HANDSHAKE_STATUSES.has(status)) {
        const err = new AgentAuthRejectedError(
          rejectionMessage(status, code, this._options),
          { status, code },
        );
        // Stop for good before terminate(): the close it emits must not schedule a reconnect.
        this._closed = true;
        this._rejected = err;
        this._log.error(
          'Control WS refused (%d %s) — not reconnecting: %s',
          status,
          code ?? '-',
          err.message,
        );
        this._settleConnectionWait(err);
        try {
          this._options.onRejected?.(err);
        } catch (cbErr) {
          this._log.error({ err: cbErr }, 'onRejected callback failed');
        }
      } else {
        this._log.warn('Control WS error: Unexpected server response: %d', status);
      }
      ws.terminate();
    });

    ws.on('open', () => {
      this._resetPingTimer();
      if (waitsForRegistration) {
        registrationTimer = setTimeout(() => {
          this._log.warn('Control WS did not confirm SDK agent registration');
          ws.terminate();
        }, SDK_AGENT_REGISTRATION_TIMEOUT_MS);
        registrationTimer.unref?.();
      } else {
        this._reconnectDelay = INITIAL_RECONNECT_DELAY;
        this._settleConnectionWait();
      }
      this._log.info('Control WS connected: %s', this._url);
    });

    ws.on('ping', () => {
      this._resetPingTimer();
    });

    ws.on('message', (data: Buffer | string) => {
      try {
        const msg = JSON.parse(data.toString()) as ControlEvent;
        if (waitsForRegistration && msg.event === 'agent.ready') {
          clearTimeout(registrationTimer);
          this._reconnectDelay = INITIAL_RECONNECT_DELAY;
          this._settleConnectionWait();
          return;
        }
        this._dispatchEvent(msg);
      } catch {
        this._log.warn('Control WS parse error');
      }
    });

    ws.on('close', (code: number, reason: Buffer | string) => {
      clearTimeout(registrationTimer);
      this._clearPingTimer();
      this._fireConnectionLost();
      if (this._closed) return;
      // Every new SDK connection must be registered before it accepts another outbound call.
      if (waitsForRegistration && !this._connectedResolve) this._beginConnectionWait();

      if (NON_RETRYABLE_CLOSE_CODES.has(code)) {
        const text = reason?.toString() || '';
        // Stop for good. _closed also stops any reconnect already in flight.
        this._closed = true;
        if (waitsForRegistration) {
          this._settleConnectionWait(new AgentConnectionError('The SDK agent connection was closed by the server.'));
        }
        this._log.info(
          'Control WS closed by server (%d %s) — not reconnecting: this number is now served elsewhere',
          code,
          text,
        );
        this._options.onTerminalClose?.({ code, reason: text });
        return;
      }

      this._scheduleReconnect();
    });

    ws.on('error', (err: Error) => {
      // The refusal was already logged with its reason; terminate()'s own error adds nothing.
      if (this._rejected) return;
      this._log.warn('Control WS error: %s', err.message);
    });
  }

  private _dispatchEvent(event: ControlEvent): void {
    // The slot was handed to another process, but **the connection is still open** — the server
    // kept it so the terminal events of calls already in progress come back here. Do not close.
    if (event.event === 'agent.retired') {
      this._lameDuck = true;
    }

    // Resolve pending transfer promises on terminal transfer events
    if (['call.transfer.completed', 'call.transfer.failed'].includes(event.event)) {
      const requestId = this._resolveTransferRequest(event);
      const resolver = requestId ? this._transferResolvers.get(requestId) : undefined;
      if (requestId && resolver) {
        this._transferResolvers.delete(requestId);
        resolver.resolve((event.transfer as Record<string, unknown>) || {});
      }
    }
    if (event.event === 'call.ended') {
      this._scheduleTransferCleanup(event.callId as string);
    }

    const handlers = this._handlers.get(event.event);
    if (handlers) {
      for (const handler of handlers) {
        try {
          const result = handler(event);
          if (result && typeof result.catch === 'function') {
            result.catch((err: unknown) => {
              this._log.error({ err }, 'Control WS handler error: %s', event.event);
            });
          }
        } catch (err) {
          this._log.error({ err }, 'Control WS handler error: %s', event.event);
        }
      }
    }
  }

  private _resetPingTimer(): void {
    this._clearPingTimer();
    this._pingTimer = setTimeout(() => {
      this._log.warn('Control WS ping timeout, closing connection');
      if (this._ws) {
        this._ws.terminate();
      }
    }, PING_TIMEOUT);
  }

  private _clearPingTimer(): void {
    if (this._pingTimer) {
      clearTimeout(this._pingTimer);
      this._pingTimer = null;
    }
  }

  private _scheduleReconnect(): void {
    if (this._lameDuck) {
      this._log.info('Control WS closed — stepping down, not reconnecting');
      this._closed = true;
      if (this._options.sdkAgentId) {
        this._settleConnectionWait(new AgentConnectionError('The SDK agent connection is stepping down.'));
      }
      return;
    }
    const delay = this._reconnectDelay;
    this._reconnectDelay = Math.min(this._reconnectDelay * 2, MAX_RECONNECT_DELAY);
    this._log.info('Control WS reconnecting in %ds...', delay / 1000);

    setTimeout(() => {
      if (!this._closed) {
        this._doConnect().catch((err) => {
          this._log.warn({ err }, 'Control WS reconnect failed');
          this._scheduleReconnect();
        });
      }
    }, delay);
  }
}

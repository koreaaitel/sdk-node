// client.v3beta — 생성한 v3 클라이언트를 KAT 에 이은 부분. 생성한 코드 자체가 아니라 우리가 기대는 동작을 본다.
import { createServer, type IncomingHttpHeaders, type RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { describe, expect, it } from 'vitest';
import { KAT } from '../src/index.js';
import { KoreaaitelApi } from '../src/v3beta/index.js';

const CALL = {
  callId: 'CA1', status: 'brand_new', direction: 'outbound', from: '+827000000000', to: '+821000000000',
  presentedFrom: null, forwardedFrom: null, callerIdRestricted: null, startedAt: '2026-12-28T08:28:33.000Z',
  answeredAt: null, endedAt: null, durationSeconds: null, answeredBy: null, parentCallId: null, batchId: null,
  recording: { enabled: true, status: 'completed' }, hangup: null, transfer: null, futureField: 1,
};
const MESSAGE = {
  messageId: 'MG1', status: 'failed', failureCode: 'brand_new', deliveryConfirmed: null, type: 'alimtalk', direction: 'outbound',
  from: '+827000000000', to: '+821000000000', text: null, alimtalk: { channelId: 'ch', templateId: null, body: '본문' }, brandMessage: null, fallbackMessageId: 'MG2', fallbackOfMessageId: null,
  createdAt: '2026-12-28T08:28:33.000Z', updatedAt: '2026-12-28T08:28:38.000Z',
};
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

function client(answer: (url: URL) => Response, options = {}) {
  const requests: { url: URL; headers: Headers; method?: string; body?: unknown }[] = [];
  const fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : input);
    requests.push({
      url,
      headers: new Headers(input instanceof Request ? input.headers : init?.headers),
      ...(init?.body ? { method: init.method, body: JSON.parse(String(init.body)) } : {}),
    });
    return answer(url);
  }) as typeof globalThis.fetch;
  return { kat: new KAT({ apiKey: 'sk_test', accountId: 'AC1', fetch, ...options }), requests };
}
const page = (url: URL) =>
  json(200, { data: [CALL], nextCursor: url.searchParams.get('cursor') === 'next' ? null : 'next' });

describe('client.v3beta', () => {
  it('목록은 다음 페이지까지 읽고 모르는 값도 받는다', async () => {
    const { kat, requests } = client(page);
    const calls = [];
    for await (const call of await kat.v3beta.calls.list({ status: ['completed', 'no_answer'], limit: 1 })) calls.push(call);
    expect(calls.map((call) => call.status)).toEqual(['brand_new', 'brand_new']);
    expect(calls[0].from).toBe('+827000000000');
    expect(requests.map(({ url }) => url.pathname + url.search)).toEqual([
      '/v3/calls?status=completed&status=no_answer&limit=1',
      '/v3/calls?status=completed&status=no_answer&limit=1&cursor=next',
    ]);
    expect(requests[0].headers.get('authorization')).toBe('Bearer sk_test');
    expect(requests[0].headers.get('user-agent')).toMatch(/^koreaaitel-node\//);
  });

  it('maxRetries 를 따른다', async () => {
    let failed = false;
    const once = (url: URL) => (failed ? page(url) : ((failed = true), json(503, { error: '잠시 뒤', code: 'x' })));
    const retried = client(once);
    await retried.kat.v3beta.calls.list({ cursor: 'next' });
    expect(retried.requests).toHaveLength(2);

    const never = client(() => json(503, { error: '잠시 뒤', code: 'x' }), { maxRetries: 0 });
    await expect(never.kat.v3beta.calls.list()).rejects.toMatchObject({ statusCode: 503 });
    expect(never.requests).toHaveLength(1);
  });

  it('없는 통화는 상태와 code 를 주고, ID 는 인코딩한다', async () => {
    const { kat, requests } = client(() => json(404, { error: '통화를 찾을 수 없습니다', code: 'call_not_found' }));
    await expect(kat.v3beta.calls.get({ callId: '../../v1/x' })).rejects.toMatchObject({
      statusCode: 404,
      body: { code: 'call_not_found' },
    });
    expect(requests[0].url.pathname).toBe('/v3/calls/..%2F..%2Fv1%2Fx');
  });

  it('전사를 만들고 읽는다', async () => {
    const pending = { callId: 'CA1', status: 'pending', failureCode: null, completedAt: null };
    const segment = { speaker: 'speaker_0', startSeconds: 0.42, endSeconds: 2.11, text: '안녕하세요' };
    const { kat, requests } = client((url) =>
      url.pathname === '/v3/transcripts' ? json(201, pending) : json(200, { ...pending, status: 'completed', segments: [segment] }),
    );
    expect(await kat.v3beta.transcripts.create({ callId: 'CA1', 'Idempotency-Key': 'key-1' })).toEqual(pending);
    expect(requests[0]).toMatchObject({ method: 'POST', body: { callId: 'CA1' } });
    expect(requests[0].headers.get('idempotency-key')).toBe('key-1');
    await kat.v3beta.transcripts.create({ callId: 'CA1' });
    expect(requests[1].headers.has('idempotency-key')).toBe(false);

    const transcript = await kat.v3beta.transcripts.get({ callId: 'CA1' });
    expect(requests[2].url.pathname).toBe('/v3/transcripts/CA1');
    expect(transcript.segments).toEqual([segment]);
  });

  it('전사 오류는 상태별 클래스와 code 를 주고 다시 보내지 않는다', async () => {
    const saving = client(() => json(409, { error: '녹음을 저장하고 있습니다', code: 'recording_not_ready' }));
    const conflict = await saving.kat.v3beta.transcripts.create({ callId: 'CA1' }).catch((error: unknown) => error);
    expect(conflict).toBeInstanceOf(KoreaaitelApi.ConflictError);
    expect(conflict).toMatchObject({ statusCode: 409, body: { code: 'recording_not_ready' } });
    expect(saving.requests).toHaveLength(1);

    const none = client(() => json(422, { error: '통화 녹음이 없습니다', code: 'no_recording' }));
    await expect(none.kat.v3beta.transcripts.create({ callId: 'CA1' })).rejects.toBeInstanceOf(KoreaaitelApi.UnprocessableEntityError);
    expect(none.requests).toHaveLength(1);
  });

  it('메시지 목록은 다음 페이지까지 읽고 단건도 읽는다', async () => {
    const { kat, requests } = client((url) =>
      url.pathname === '/v3/messages/MG1'
        ? json(200, MESSAGE)
        : json(200, { data: [MESSAGE], nextCursor: url.searchParams.get('cursor') === 'next' ? null : 'next' }),
    );
    const found = [];
    const list = await kat.v3beta.messages.list({ status: ['failed'], type: ['text', 'alimtalk'], textFormat: ['sms'], createdAfter: '2026-12-28T00:00:00Z', limit: 1 });
    for await (const message of list) found.push(message);
    expect(found).toEqual([MESSAGE, MESSAGE]);
    expect(requests.map(({ url }) => url.search)).toEqual([
      '?status=failed&type=text&type=alimtalk&textFormat=sms&createdAfter=2026-12-28T00%3A00%3A00Z&limit=1',
      '?status=failed&type=text&type=alimtalk&textFormat=sms&createdAfter=2026-12-28T00%3A00%3A00Z&limit=1&cursor=next',
    ]);
    expect(await kat.v3beta.messages.get({ messageId: 'MG1' })).toEqual(MESSAGE);
  });

  it('메시지를 보낸다', async () => {
    const text = { format: 'sms', subject: null, body: '본문', media: [] };
    const sent = { ...MESSAGE, status: 'queued', type: 'text', text, alimtalk: null };
    const { kat, requests } = client(() => json(201, sent));
    const number = { from: '07000000000', to: '01000000000' };
    expect(await kat.v3beta.messages.create({ ...number, type: 'text', text: { body: '본문' }, 'Idempotency-Key': 'key-1' })).toEqual(sent);
    const alimtalk = { channelId: 'ch', templateId: 'tp', variables: { 고객명: '홍길동' } };
    await kat.v3beta.messages.create({ ...number, type: 'alimtalk', alimtalk, fallback: { type: 'text' } });
    // 넣지 않은 필드는 보내지 않는다. 서버는 null 을 받지 않는다.
    expect(requests.map(({ body }) => body)).toEqual([
      { ...number, type: 'text', text: { body: '본문' } },
      { ...number, type: 'alimtalk', alimtalk, fallback: { type: 'text' } },
    ]);
    expect(requests[0].headers.get('idempotency-key')).toBe('key-1');
    expect(requests[1].headers.has('idempotency-key')).toBe(false);
  });

  it('메시지 보내기는 5xx 에도 다시 보내지 않는다. 키 없이 다시 보내면 두 번 나갈 수 있다', async () => {
    for (const options of [{}, { maxRetries: 5 }]) {
      const { kat, requests } = client(() => json(503, { error: '잠시 뒤', code: 'temporarily_unavailable' }), options);
      const sending = kat.v3beta.messages.create({ from: '07000000000', to: '01000000000', type: 'text', text: { body: '본문' } });
      await expect(sending).rejects.toBeInstanceOf(KoreaaitelApi.ServiceUnavailableError);
      expect(requests).toHaveLength(1);
    }
  });

  it('전화를 건다', async () => {
    const made = { ...CALL, status: 'queued', failureCode: null, callerAccess: null, metadata: { orderId: 'A-1' }, transfers: [] };
    const { kat, requests } = client(() => json(201, made));
    const number = { from: '+827000000000', to: '+821000000000' };
    const agent = {
      ...number,
      handler: { type: 'agent' as const, agent: { agentId: 'ag', instruction: '확인', variables: { customerName: '홍길동', party_size: 4, vip: true } } },
      ringTimeoutSeconds: 45, maxDurationSeconds: 600, sendDigits: 'ww1#', record: false, metadata: { orderId: 'A-1', order_id: 'B-2' },
      statusCallback: { url: 'https://example.com/s', events: ['completed' as const] },
    };
    expect(await kat.v3beta.calls.create({ ...agent, 'Idempotency-Key': 'key-1' })).toEqual(made);
    const voiceml = { ...number, handler: { type: 'voiceml' as const, voiceml: { url: 'https://example.com/voiceml' } } };
    await kat.v3beta.calls.create(voiceml);
    // 넣지 않은 필드는 보내지 않는다. 서버는 null 을 받지 않는다.
    expect(requests.map(({ body }) => body)).toEqual([agent, voiceml]);
    expect(requests.map(({ url, method }) => [url.pathname, method])).toEqual([['/v3/calls', 'POST'], ['/v3/calls', 'POST']]);
    expect(requests.map(({ headers }) => headers.get('idempotency-key'))).toEqual(['key-1', null]);
  });

  it('전화 걸기는 멱등 키가 있을 때만 다시 보낸다. 키 없이 다시 보내면 전화가 두 번 갈 수 있다', async () => {
    const call = { from: '+827000000000', to: '+821000000000', handler: { type: 'voiceml' as const, voiceml: { url: 'https://example.com/voiceml' } } };
    const unavailable = () => json(503, { error: '잠시 뒤', code: 'temporarily_unavailable' });
    const dropped = (): Response => { throw new TypeError('fetch failed'); };
    for (const fail of [unavailable, dropped]) {
      const without = client(fail);
      await expect(without.kat.v3beta.calls.create(call)).rejects.toThrow();
      expect(without.requests).toHaveLength(1);

      let failed = false;
      const withKey = client(() => (failed ? json(201, CALL) : ((failed = true), fail())));
      expect((await withKey.kat.v3beta.calls.create({ ...call, 'Idempotency-Key': 'key-1' })).callId).toBe('CA1');
      expect(withKey.requests.map(({ headers }) => headers.get('idempotency-key'))).toEqual(['key-1', 'key-1']);
    }
  });

  it('ID 는 경로 한 칸으로만 보낸다', async () => {
    const { kat, requests } = client(() => json(200, MESSAGE));
    await kat.v3beta.messages.get({ messageId: '../../v1/x?y=1' });
    expect(requests[0].url.pathname).toBe('/v3/messages/..%2F..%2Fv1%2Fx%3Fy%3D1');
    for (const value of ['', '.', '..']) {
      await expect((async () => kat.v3beta.messages.get({ messageId: value }))()).rejects.toThrow();
      await expect((async () => kat.v3beta.calls.get({ callId: value }))()).rejects.toThrow();
      await expect((async () => kat.v3beta.transcripts.get({ callId: value }))()).rejects.toThrow();
      await expect((async () => kat.v3beta.recordings.get({ callId: value }))()).rejects.toThrow();
      await expect((async () => kat.v3beta.recordings.download({ callId: value }))()).rejects.toThrow();
    }
    expect(requests).toHaveLength(1);
  });

  it('녹음 상태를 읽고, 파일 주소로 이동해 API 키 없이 받는다', async () => {
    const wav = Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(256_000, 7)]);
    const seen: { url?: string; headers: IncomingHttpHeaders }[] = [];
    const listen = async (answer: RequestListener) => {
      const server = createServer(answer);
      await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
      return { server, origin: `http://127.0.0.1:${(server.address() as AddressInfo).port}` };
    };
    const storage = await listen((request, response) => {
      seen.push({ url: request.url, headers: request.headers });
      response.writeHead(200, { 'content-type': 'audio/wav' }).end(wav);
    });
    const api = await listen((request, response) => {
      if (request.url === '/v3/recordings/CA1') {
        response.writeHead(200, { 'content-type': 'application/json' }).end('{"callId":"CA1","status":"completed"}');
      } else {
        response.writeHead(302, { location: `${storage.origin}/CA1.wav?signature=x` }).end();
      }
    });
    try {
      const { recordings } = new KAT({ apiKey: 'sk_test', accountId: 'AC1', baseURL: api.origin }).v3beta;
      expect(await recordings.get({ callId: 'CA1' })).toEqual({ callId: 'CA1', status: 'completed' });
      const file = await recordings.download({ callId: 'CA1' });
      expect(Buffer.from(await file.arrayBuffer()).equals(wav)).toBe(true);
      expect(seen.map(({ url }) => url)).toEqual(['/CA1.wav?signature=x']);
      expect(seen[0].headers.authorization).toBeUndefined();
    } finally {
      for (const { server } of [api, storage]) {
        server.closeAllConnections();
        server.close();
      }
    }
  });

  it('저장 중인 녹음은 상태별 클래스와 code 를 주고 다시 보내지 않는다', async () => {
    const { kat, requests } = client(() => json(409, { error: '녹음을 저장하고 있습니다', code: 'recording_not_ready' }));
    const conflict = await kat.v3beta.recordings.download({ callId: 'CA1' }).catch((error: unknown) => error);
    expect(conflict).toBeInstanceOf(KoreaaitelApi.ConflictError);
    expect(conflict).toMatchObject({ statusCode: 409, body: { code: 'recording_not_ready' } });
    expect(requests).toHaveLength(1);
  });

  it('v1 은 그대로다', () => {
    const { kat } = client(page);
    expect(kat.calls.constructor.name).toBe('Calls');
    expect(kat.v3beta).toBe(kat.v3beta);
  });
});

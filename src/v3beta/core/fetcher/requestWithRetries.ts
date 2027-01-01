const INITIAL_RETRY_DELAY = 1000; // in milliseconds
const MAX_RETRY_DELAY = 60000; // in milliseconds
const DEFAULT_MAX_RETRIES = 2;
const JITTER_FACTOR = 0.2; // 20% random jitter

function isRetryableStatusCode(statusCode: number): boolean {
  return [408, 429].includes(statusCode) || statusCode >= 500;
}

function addSymmetricJitter(delay: number): number {
  const jitterMultiplier = 1 + (Math.random() - 0.5) * JITTER_FACTOR;
  return delay * jitterMultiplier;
}

function getRetryDelayFromHeaders(response: Response, retryAttempt: number): number {
  const header = (name: string): string => (response.headers.get(name) ?? '').trim();
  const isNumber = (value: string): boolean => /^\d+(\.\d+)?$/.test(value);

  const milliseconds = header('Retry-After-Ms');
  if (isNumber(milliseconds)) {
    return Math.min(Number(milliseconds), MAX_RETRY_DELAY);
  }
  const retryAfter = header('Retry-After');
  if (isNumber(retryAfter)) {
    return Math.min(Number(retryAfter) * 1000, MAX_RETRY_DELAY);
  }
  const dateMs = Date.parse(retryAfter);
  if (!Number.isNaN(dateMs)) {
    return Math.min(Math.max(dateMs - Date.now(), 0), MAX_RETRY_DELAY);
  }
  const reset = header('X-RateLimit-Reset');
  const resetDelay = isNumber(reset) ? Number(reset) * 1000 - Date.now() : 0;
  if (resetDelay > 0) {
    return Math.min(resetDelay, MAX_RETRY_DELAY);
  }

  return addSymmetricJitter(Math.min(INITIAL_RETRY_DELAY * 2 ** retryAttempt, MAX_RETRY_DELAY));
}

/**
 * Waits `ms` milliseconds, or rejects as soon as `abortSignal` aborts. The timer and the abort
 * listener are always removed, so a cancelled wait never keeps the process alive.
 */
function sleep(ms: number, abortSignal: AbortSignal | undefined): Promise<void> {
  return new Promise((resolve, reject) => {
    if (abortSignal?.aborted) {
      reject(abortSignal.reason);
      return;
    }
    const onAbort = () => {
      clearTimeout(timeoutId);
      reject(abortSignal?.reason);
    };
    const timeoutId = setTimeout(() => {
      abortSignal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    abortSignal?.addEventListener('abort', onAbort, { once: true });
  });
}

export async function requestWithRetries(
  requestFn: () => Promise<Response>,
  maxRetries: number = DEFAULT_MAX_RETRIES,
  abortSignal?: AbortSignal,
  canRetry: (response: Response) => boolean = () => true,
): Promise<Response> {
  let response: Response = await requestFn();

  for (let i = 0; i < maxRetries; ++i) {
    if (isRetryableStatusCode(response.status) && canRetry(response)) {
      const delay = getRetryDelayFromHeaders(response, i);

      await sleep(delay, abortSignal);
      response = await requestFn();
    } else {
      break;
    }
  }
  return response;
}

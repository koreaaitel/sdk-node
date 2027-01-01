import { KoreaaitelApiEnvironment } from './http/environment';
import {
  BaseClientOptions,
  BaseRequestOptions,
  NormalizedClientOptions,
  core,
  normalizeClientOptions,
} from './http/types';
import { Supplier } from './http/utils/supplier';
import { makePassthroughRequest } from './http/utils/passthrough-request';
import { resolveAuthHeaders } from './http/auth';
import { RUNTIME } from './http/utils/runtime';
import { CallsClient } from './api/resources/calls';
import { TranscriptsClient } from './api/resources/transcripts';
import { MessagesClient } from './api/resources/messages';
import { RecordingsClient } from './api/resources/recordings';

export declare namespace KoreaaitelApiClient {
  export type Options = BaseClientOptions;
  export interface RequestOptions extends BaseRequestOptions {}
}

export class KoreaaitelApiClient {
  protected readonly _options: NormalizedClientOptions<BaseClientOptions>;

  protected _calls: CallsClient | undefined;

  protected _transcripts: TranscriptsClient | undefined;

  protected _messages: MessagesClient | undefined;

  protected _recordings: RecordingsClient | undefined;

  constructor(options: BaseClientOptions) {
    this._options = normalizeClientOptions(options);
  }

  public get calls(): CallsClient {
    return (this._calls ??= new CallsClient(this._options));
  }

  public get transcripts(): TranscriptsClient {
    return (this._transcripts ??= new TranscriptsClient(this._options));
  }

  public get messages(): MessagesClient {
    return (this._messages ??= new MessagesClient(this._options));
  }

  public get recordings(): RecordingsClient {
    return (this._recordings ??= new RecordingsClient(this._options));
  }

  /**
   * Escape hatch for calling an endpoint this SDK doesn't wrap: resolves `input` against the
   * configured baseUrl/environment, applies the SDK's default headers, auth, timeout, and retry
   * policy, and returns the raw `Response` — no request/response schema validation.
   */
  public async fetch(
    input: Request | string | URL,
    init?: RequestInit,
    requestOptions?: core.PassthroughRequest.RequestOptions,
  ): Promise<Response> {
    const resolvedAuthHeaders = await resolveAuthHeaders(
      this._options,
      async () => await Supplier.get(this._options.token),
      'Bearer',
    );
    const identityHeaders = {
      'X-Fern-Language': 'JavaScript',
      'X-Fern-SDK-Name': '@koreaaitel/v3beta',
      'X-Fern-SDK-Version': '0.0.1',
      'User-Agent': '@koreaaitel/v3beta/0.0.1',
      'X-Fern-Runtime': RUNTIME.type,
      ...(RUNTIME.version !== undefined ? { 'X-Fern-Runtime-Version': RUNTIME.version } : {}),
    };
    return makePassthroughRequest(
      input,
      init,
      {
        baseUrl: this._options.baseUrl ?? this._options.environment,
        headers: { ...identityHeaders, ...this._options.headers },
        authHeaders:
          this._options.auth === false
            ? undefined
            : {
                ...resolvedAuthHeaders,
              },
        timeoutInSeconds: this._options.timeoutInSeconds,
        maxRetries: this._options.maxRetries,
        retry: this._options.retry,
        fetch: this._options.fetch,
        logging: this._options.logging,
      },
      requestOptions,
    );
  }
}

import { Verify } from './resources/verify.js';
import { Conferences, Queues } from './resources/voice.js';
import { APIClient, type APIClientOptions } from './base-client.js';
import { DEFAULT_BASE_URL } from './constants.js';
import { KATError } from './error.js';
import { VERSION } from './version.js';
import { AssignmentLinks } from './resources/assignment-links.js';
import { BlockedRecipients } from './resources/blocked-recipients.js';
import { SenderNumbers } from './resources/sender-numbers.js';
import { Calls } from './resources/calls.js';
import { Faxes } from './resources/faxes.js';
import { Kakao } from './resources/kakao.js';
import { Messages } from './resources/messages.js';
import { Numbers } from './resources/numbers.js';
import { Recordings } from './resources/recordings.js';
import { SipCredentials } from './resources/sip-credentials.js';
import { SipEndpoints } from './resources/sip-endpoints.js';
import { WebhookLogs } from './resources/webhook-logs.js';
import { AccountContext } from './resources/accounts.js';
import { Webhooks } from './webhooks.js';
import { KoreaaitelApiClient } from './v3beta/index.js';

export interface KATOptions {
  apiKey?: string;
  accountId?: string;
  baseURL?: string;
  timeout?: number;
  maxRetries?: number;
  fetch?: typeof globalThis.fetch;
  defaultHeaders?: Record<string, string>;
}

export class KAT extends APIClient {
  private _defaultAccountId: string;
  private _v3beta?: KoreaaitelApiClient;

  constructor(options: KATOptions = {}) {
    let apiKey = options.apiKey ?? process.env.KAT_API_KEY ?? process.env.KOREAAITEL_API_KEY ?? process.env.CLAWOPS_API_KEY;
    if (!apiKey) {
      throw new KATError('apiKey를 지정하거나 KAT_API_KEY 환경변수를 설정하세요.');
    }

    let accountId = options.accountId ?? process.env.KAT_ACCOUNT_ID ?? process.env.KOREAAITEL_ACCOUNT_ID ?? process.env.CLAWOPS_ACCOUNT_ID;
    if (!accountId) {
      throw new KATError('accountId를 지정하거나 KAT_ACCOUNT_ID 환경변수를 설정하세요.');
    }

    const baseURL = options.baseURL ?? process.env.KAT_BASE_URL ?? process.env.KOREAAITEL_BASE_URL ?? process.env.CLAWOPS_BASE_URL ?? DEFAULT_BASE_URL;

    super({
      apiKey,
      baseURL,
      timeout: options.timeout,
      maxRetries: options.maxRetries,
      fetch: options.fetch,
      defaultHeaders: options.defaultHeaders,
    });

    this._defaultAccountId = accountId;
  }

  get queues(): Queues {
    return new Queues(this, this._defaultAccountId);
  }

  get conferences(): Conferences {
    return new Conferences(this, this._defaultAccountId);
  }

  /**
   * v3 API(베타). 요청과 응답 형식이 예고 없이 바뀝니다.
   *
   * 코드는 v3 스펙에서 생성한다 — `v3beta/` 를 손으로 고치지 않는다.
   */
  get v3beta(): KoreaaitelApiClient {
    return (this._v3beta ??= new KoreaaitelApiClient({
      token: this._apiKey,
      baseUrl: this._baseURL,
      timeoutInSeconds: this._timeout / 1000,
      // 멱등 키 없이 보낸 POST 를 다시 보내면 전화나 메시지가 두 번 나갈 수 있다. 키가 있으면 생성한 코드가 POST 도 다시 보낸다.
      retry: { attempts: this._maxRetries + 1, httpMethodsToRetry: ['GET', 'PUT', 'DELETE'] },
      fetch: this._fetch,
      headers: { 'User-Agent': `koreaaitel-node/${VERSION}`, ...this._defaultHeaders },
    }));
  }

  get calls(): Calls {
    return new Calls(this, this._defaultAccountId);
  }

  get messages(): Messages {
    return new Messages(this, this._defaultAccountId);
  }

  get numbers(): Numbers {
    return new Numbers(this, this._defaultAccountId);
  }

  get sipCredentials(): SipCredentials {
    return new SipCredentials(this, this._defaultAccountId);
  }

  get sipEndpoints(): SipEndpoints {
    return new SipEndpoints(this, this._defaultAccountId);
  }

  get recordings(): Recordings {
    return new Recordings(this, this._defaultAccountId);
  }

  /** 팩스 보내기·조회. */
  get faxes(): Faxes {
    return new Faxes(this, this._defaultAccountId);
  }

  get verify(): Verify {
    return new Verify(this, this._defaultAccountId);
  }

  get webhookLogs(): WebhookLogs {
    return new WebhookLogs(this, this._defaultAccountId);
  }

  get assignmentLinks(): AssignmentLinks {
    return new AssignmentLinks(this, this._defaultAccountId);
  }

  get blockedRecipients(): BlockedRecipients {
    return new BlockedRecipients(this, this._defaultAccountId);
  }

  /** 문자 발신번호 — 조회·등록·삭제(clawops#1489). */
  get senderNumbers(): SenderNumbers {
    return new SenderNumbers(this, this._defaultAccountId);
  }

  /** 카카오 채널·알림톡 템플릿. 발송은 `messages.create({ kakao: … })` 다. */
  get kakao(): Kakao {
    return new Kakao(this, this._defaultAccountId);
  }

  get webhooks(): Webhooks {
    return new Webhooks();
  }

  accounts(accountId: string): AccountContext {
    return new AccountContext(this, accountId);
  }
}

import * as core from '../../../../core';
import {
  CreateCallsRequestHandlerVoicemlMethod,
  createCallsRequestHandlerVoicemlMethod,
} from './CreateCallsRequestHandlerVoicemlMethod';
import {
  CreateCallsRequestHandlerVoicemlFallbackMethod,
  createCallsRequestHandlerVoicemlFallbackMethod,
} from './CreateCallsRequestHandlerVoicemlFallbackMethod';

/**
 * VoiceML을 줄 서버입니다. `type`이 `voiceml`일 때 꼭 넣으세요.
 */
export interface CreateCallsRequestHandlerVoiceml {
  /** 상대가 받으면 요청할 주소입니다. 통화를 어떻게 진행할지 적은 VoiceML로 답해야 합니다. 한글과 공백은 인코딩하세요. 내부망 주소는 쓸 수 없습니다. */
  url: string;
  /** `url`에 요청할 방법입니다. 생략하면 `POST`입니다.

- `POST`: 값을 본문에 넣어 보냅니다.
- `GET`: 값을 쿼리에 넣어 보냅니다. */
  method?: CreateCallsRequestHandlerVoicemlMethod;
  /** `url` 요청이 실패하거나 응답을 VoiceML로 읽을 수 없을 때 대신 요청할 주소입니다. */
  fallbackUrl?: string;
  /** `fallbackUrl`에 요청할 방법입니다. 생략하면 `POST`입니다. `fallbackUrl` 없이 넣을 수 없습니다.

- `POST`: 값을 본문에 넣어 보냅니다.
- `GET`: 값을 쿼리에 넣어 보냅니다. */
  fallbackMethod?: CreateCallsRequestHandlerVoicemlFallbackMethod;
}

export namespace CreateCallsRequestHandlerVoiceml {
  export type Method = CreateCallsRequestHandlerVoicemlMethod;
  export const Method = CreateCallsRequestHandlerVoicemlMethod;
  export type FallbackMethod = CreateCallsRequestHandlerVoicemlFallbackMethod;
  export const FallbackMethod = CreateCallsRequestHandlerVoicemlFallbackMethod;
}

/**
 * Cast schema for the CreateCallsRequestHandlerVoiceml model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createCallsRequestHandlerVoiceml =
  core.cast.identity<CreateCallsRequestHandlerVoiceml>();

/**
 * Cast schema for mapping API responses to the CreateCallsRequestHandlerVoiceml application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerVoicemlResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['url', 'method', 'fallbackUrl', 'fallbackMethod']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      url: raw['url'],
      method: raw['method'],
      fallbackUrl: raw['fallbackUrl'],
      fallbackMethod: raw['fallbackMethod'],
    };
  },
  ['url'],
);

/**
 * Cast schema for mapping the CreateCallsRequestHandlerVoiceml application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerVoicemlRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      url: raw['url'],
      method: raw['method'],
      fallbackUrl: raw['fallbackUrl'],
      fallbackMethod: raw['fallbackMethod'],
    };
  },
  ['url'],
);

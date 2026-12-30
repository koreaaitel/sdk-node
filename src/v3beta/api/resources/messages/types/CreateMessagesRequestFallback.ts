import * as core from '../../../../core';
import {
  CreateMessagesRequestFallbackType,
  createMessagesRequestFallbackType,
} from './CreateMessagesRequestFallbackType';
import {
  CreateMessagesRequestFallbackText,
  createMessagesRequestFallbackText,
  createMessagesRequestFallbackTextRequest,
  createMessagesRequestFallbackTextResponse,
} from './CreateMessagesRequestFallbackText';

/**
 * 알림톡이 실패하면 대신 보낼 메시지입니다. 넣지 않으면 대신 보내지 않습니다.

- `type`이 `alimtalk`일 때만 넣을 수 있습니다.
- 대신 보낸 문자는 문자 요금이 나옵니다.
- 카카오가 실패라고 알려 준 때만 보냅니다. 결과를 알 수 없으면 두 번 갈 수 있어 보내지 않습니다.
- 요청한 뒤에 한도가 차거나 수신거부가 되면 보내지 않습니다.

대신 보냈는지는 알림톡의 `fallbackMessageId`로 확인하세요.
 */
export interface CreateMessagesRequestFallback {
  /** 대신 보낼 메시지의 종류입니다.

- `text`: 문자 */
  type: CreateMessagesRequestFallbackType;
  /** 대신 보낼 문자의 내용입니다. 생략하면 변수를 채운 알림톡 본문을 보냅니다. */
  text?: CreateMessagesRequestFallbackText;
}

export namespace CreateMessagesRequestFallback {
  export type Type = CreateMessagesRequestFallbackType;
  export const Type = CreateMessagesRequestFallbackType;
  export interface Text {
    body?: CreateMessagesRequestFallbackText['body'];
    subject?: CreateMessagesRequestFallbackText['subject'];
  }
}

/**
 * Cast schema for the CreateMessagesRequestFallback model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createMessagesRequestFallback = core.cast.identity<CreateMessagesRequestFallback>();

/**
 * Cast schema for mapping API responses to the CreateMessagesRequestFallback application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createMessagesRequestFallbackResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'text']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      type: raw['type'],
      text:
        raw['text'] == null
          ? raw['text']
          : createMessagesRequestFallbackTextResponse.parse(raw['text']),
    };
  },
  ['type'],
);

/**
 * Cast schema for mapping the CreateMessagesRequestFallback application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createMessagesRequestFallbackRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      text:
        raw['text'] == null
          ? raw['text']
          : createMessagesRequestFallbackTextRequest.parse(raw['text']),
    };
  },
  ['type'],
);

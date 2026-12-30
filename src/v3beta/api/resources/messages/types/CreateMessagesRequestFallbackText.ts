import * as core from '../../../../core';

/**
 * 대신 보낼 문자의 내용입니다. 생략하면 변수를 채운 알림톡 본문을 보냅니다.
 */
export interface CreateMessagesRequestFallbackText {
  /** 대신 보낼 본문입니다. 생략하면 변수를 채운 알림톡 본문을 보냅니다. */
  body?: string;
  /** 대신 보낼 문자의 제목입니다. 최대 40자입니다. 넣으면 긴 문자로 보냅니다. */
  subject?: string;
}

/**
 * Cast schema for the CreateMessagesRequestFallbackText model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createMessagesRequestFallbackText =
  core.cast.identity<CreateMessagesRequestFallbackText>();

/**
 * Cast schema for mapping API responses to the CreateMessagesRequestFallbackText application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createMessagesRequestFallbackTextResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['body', 'subject']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, body: raw['body'], subject: raw['subject'] };
}, []);

/**
 * Cast schema for mapping the CreateMessagesRequestFallbackText application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createMessagesRequestFallbackTextRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { body: raw['body'], subject: raw['subject'] };
}, []);

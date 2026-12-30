import * as core from '../../../../core';
import {
  CreateMessagesRequestTextFormat,
  createMessagesRequestTextFormat,
} from './CreateMessagesRequestTextFormat';

/**
 * 문자의 내용입니다. `type`이 `text`일 때 꼭 넣으세요.
 */
export interface CreateMessagesRequestText {
  /** 본문입니다. 최대 2,000자입니다. */
  body: string;
  /** 제목입니다. 최대 40자입니다. 넣으면 `lms`나 `mms`로 보냅니다. */
  subject?: string;
  /** 첨부할 이미지의 주소입니다. 넣으면 `mms`로 보냅니다. 3개까지입니다.

- JPG나 PNG 파일이고 하나에 300KB까지입니다. PNG는 JPG로 바꿔 보내며, 바꾼 뒤에도 300KB를 넘지 않아야 합니다.
- 로그인 없이 받을 수 있는 `https` 주소여야 합니다. */
  mediaUrls?: string[];
  /** 문자의 형식입니다. 생략하면 내용에 맞춰 정합니다. 직접 정할 때만 넣으세요.

- `sms`: 짧은 문자. 본문은 90바이트까지이고 제목과 이미지를 넣을 수 없습니다.
- `lms`: 긴 문자. 이미지를 넣을 수 없습니다.
- `mms`: 이미지를 넣은 문자. `mediaUrls`가 필요합니다.

**생략하면** 위에서부터 맞는 형식으로 보냅니다.
- 이미지가 있으면 `mms`
- 제목이 있거나 본문이 90바이트를 넘으면 `lms`
- 그 밖에는 `sms`

90바이트는 한글로 45자입니다. 한글은 2바이트, 영문과 숫자는 1바이트로 셉니다. */
  format?: CreateMessagesRequestTextFormat;
}

export namespace CreateMessagesRequestText {
  export type Format = CreateMessagesRequestTextFormat;
  export const Format = CreateMessagesRequestTextFormat;
}

/**
 * Cast schema for the CreateMessagesRequestText model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createMessagesRequestText = core.cast.identity<CreateMessagesRequestText>();

/**
 * Cast schema for mapping API responses to the CreateMessagesRequestText application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createMessagesRequestTextResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['body', 'subject', 'mediaUrls', 'format']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      body: raw['body'],
      subject: raw['subject'],
      mediaUrls: raw['mediaUrls'],
      format: raw['format'],
    };
  },
  ['body'],
);

/**
 * Cast schema for mapping the CreateMessagesRequestText application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createMessagesRequestTextRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      body: raw['body'],
      subject: raw['subject'],
      mediaUrls: raw['mediaUrls'],
      format: raw['format'],
    };
  },
  ['body'],
);

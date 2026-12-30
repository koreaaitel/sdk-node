import * as core from '../../core';
import { MessageV3TextFormat, messageV3TextFormat } from './MessageV3TextFormat';
import {
  MessageV3TextMediaItem,
  messageV3TextMediaItem,
  messageV3TextMediaItemRequest,
  messageV3TextMediaItemResponse,
} from './MessageV3TextMediaItem';
import { MessageV3TextMedia } from './MessageV3TextMedia';

/**
 * 문자의 내용입니다. 다른 종류의 메시지면 `null`입니다.
 */
export interface MessageV3Text {
  /** 문자의 형식입니다. 형식마다 요금이 다릅니다.

- `sms`: 짧은 문자
- `lms`: 긴 문자
- `mms`: 이미지를 넣을 수 있는 문자 */
  format: MessageV3TextFormat;
  /** 제목입니다. 제목이 없으면 `null`입니다. */
  subject: string | null;
  /** 본문입니다. 사진만 있는 문자처럼 본문이 없으면 `null`입니다. */
  body: string | null;
  /** 첨부 파일입니다. 첨부가 없으면 빈 배열입니다. */
  media: MessageV3TextMediaItem[];
}

export namespace MessageV3Text {
  export type Format = MessageV3TextFormat;
  export const Format = MessageV3TextFormat;
  export type Media = MessageV3TextMedia;
  export namespace Media {
    export type Item = MessageV3TextMediaItem;
  }
}

/**
 * Cast schema for the MessageV3Text model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const messageV3Text = core.cast.identity<MessageV3Text>();

/**
 * Cast schema for mapping API responses to the MessageV3Text application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const messageV3TextResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['format', 'subject', 'body', 'media']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      format: raw['format'],
      subject: raw['subject'],
      body: raw['body'],
      media: Array.isArray(raw['media'])
        ? (raw['media'] as any[]).map((v: any) =>
            v == null ? v : messageV3TextMediaItemResponse.parse(v),
          )
        : (raw['media'] as any),
    };
  },
  ['format', 'subject', 'body', 'media'],
);

/**
 * Cast schema for mapping the MessageV3Text application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const messageV3TextRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      format: raw['format'],
      subject: raw['subject'],
      body: raw['body'],
      media: Array.isArray(raw['media'])
        ? (raw['media'] as any[]).map((v: any) =>
            v == null ? v : messageV3TextMediaItemRequest.parse(v),
          )
        : (raw['media'] as any),
    };
  },
  ['format', 'subject', 'body', 'media'],
);

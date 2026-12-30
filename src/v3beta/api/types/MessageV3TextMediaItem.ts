import * as core from '../../core';

export interface MessageV3TextMediaItem {
  /** 첨부 파일을 받을 수 있는 경로입니다. API 주소(`https://api.koreaaitel.com`) 뒤에 붙이고, 같은 인증 정보로 요청하세요.

- 같은 파일은 한 시간에 10번까지 받을 수 있습니다. 받은 파일은 저장해 두고 쓰세요.
- 보관 기간이 지난 파일은 받을 수 없습니다. 보낸 파일은 90일, 받은 파일은 365일 보관합니다. */
  path: string;
}

/**
 * Cast schema for the MessageV3TextMediaItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const messageV3TextMediaItem = core.cast.identity<MessageV3TextMediaItem>();

/**
 * Cast schema for mapping API responses to the MessageV3TextMediaItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const messageV3TextMediaItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['path']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, path: raw['path'] };
  },
  ['path'],
);

/**
 * Cast schema for mapping the MessageV3TextMediaItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const messageV3TextMediaItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { path: raw['path'] };
  },
  ['path'],
);

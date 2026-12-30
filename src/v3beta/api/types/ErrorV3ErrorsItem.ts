import * as core from '../../core';

export interface ErrorV3ErrorsItem {
  /** 틀린 값의 위치입니다. 예: `/query/limit`, `/body/callId` */
  path: string;
  /** 왜 틀렸는지 알려 주는 설명입니다. */
  message: string;
}

/**
 * Cast schema for the ErrorV3ErrorsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const errorV3ErrorsItem = core.cast.identity<ErrorV3ErrorsItem>();

/**
 * Cast schema for mapping API responses to the ErrorV3ErrorsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const errorV3ErrorsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['path', 'message']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, path: raw['path'], message: raw['message'] };
  },
  ['path', 'message'],
);

/**
 * Cast schema for mapping the ErrorV3ErrorsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const errorV3ErrorsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { path: raw['path'], message: raw['message'] };
  },
  ['path', 'message'],
);

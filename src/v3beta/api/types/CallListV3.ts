import * as core from '../../core';
import { CallV3, callV3, callV3Request, callV3Response } from './CallV3';

export interface CallListV3 {
  /** 통화 목록입니다. 최근에 시작한 통화가 먼저 나옵니다. */
  data: CallV3[];
  /** 다음 페이지를 조회할 때 `cursor`에 넣는 값입니다. 마지막 페이지면 `null`입니다. */
  nextCursor: string | null;
}

/**
 * Cast schema for the CallListV3 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callListV3 = core.cast.identity<CallListV3>();

/**
 * Cast schema for mapping API responses to the CallListV3 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callListV3Response = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data', 'nextCursor']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) => (v == null ? v : callV3Response.parse(v)))
        : (raw['data'] as any),
      nextCursor: raw['nextCursor'],
    };
  },
  ['data', 'nextCursor'],
);

/**
 * Cast schema for mapping the CallListV3 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callListV3Request = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) => (v == null ? v : callV3Request.parse(v)))
        : (raw['data'] as any),
      nextCursor: raw['nextCursor'],
    };
  },
  ['data', 'nextCursor'],
);

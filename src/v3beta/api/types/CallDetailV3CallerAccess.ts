import * as core from '../../core';

/**
 * `status` 가 `awaiting_caller` 일 때만 값이 있습니다.
 */
export interface CallDetailV3CallerAccess {
  /** 걸어 올 접속번호입니다. E.164 형식입니다. */
  phoneNumber: string;
  /** 바로 걸기 링크(`tel:`)입니다. */
  dialUri: string;
  /** 이 시각까지 걸어 와야 합니다. */
  expiresAt: string;
}

/**
 * Cast schema for the CallDetailV3CallerAccess model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callDetailV3CallerAccess = core.cast.identity<CallDetailV3CallerAccess>();

/**
 * Cast schema for mapping API responses to the CallDetailV3CallerAccess application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callDetailV3CallerAccessResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['phoneNumber', 'dialUri', 'expiresAt']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      phoneNumber: raw['phoneNumber'],
      dialUri: raw['dialUri'],
      expiresAt: raw['expiresAt'],
    };
  },
  ['phoneNumber', 'dialUri', 'expiresAt'],
);

/**
 * Cast schema for mapping the CallDetailV3CallerAccess application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callDetailV3CallerAccessRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      phoneNumber: raw['phoneNumber'],
      dialUri: raw['dialUri'],
      expiresAt: raw['expiresAt'],
    };
  },
  ['phoneNumber', 'dialUri', 'expiresAt'],
);

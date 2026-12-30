import * as core from '../../core';

/**
 * 발신자가 먼저 걸어야 하는 통화의 접속 정보입니다. `status`가 `awaiting_caller`일 때만 값이 있고, 아니면 `null`입니다.

`from` 번호의 휴대전화로 접속번호에 전화하면 `to`로 연결합니다.
 */
export interface CallDetailV3CallerAccess {
  /** 발신자가 걸어야 하는 접속번호입니다. E.164 형식입니다. */
  phoneNumber: string;
  /** 누르면 접속번호로 바로 전화하는 링크입니다. 예: `tel:+827012340001` */
  dialUri: string;
  /** 이 시각까지 걸어야 합니다. 지나면 `status`가 `expired`로 바뀝니다. */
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

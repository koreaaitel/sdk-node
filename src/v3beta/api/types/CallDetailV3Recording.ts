import * as core from '../../core';

/**
 * 녹음 정보입니다.
 */
export interface CallDetailV3Recording {
  /** 녹음하도록 설정한 통화인지입니다. 설정 기록이 없는 옛 통화와 아직 시작하지 않은 통화는 `null`입니다.

`true`여도 녹음 파일이 없을 수 있습니다. 파일이 있는지는 `path`로 확인하세요. */
  enabled: boolean | null;
  /** 녹음 파일을 받을 수 있는 경로입니다. 파일이 없으면 `null`입니다.

API 주소(`https://api.koreaaitel.com`) 뒤에 붙이고, 같은 인증 정보로 요청하세요. */
  path: string | null;
}

/**
 * Cast schema for the CallDetailV3Recording model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callDetailV3Recording = core.cast.identity<CallDetailV3Recording>();

/**
 * Cast schema for mapping API responses to the CallDetailV3Recording application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callDetailV3RecordingResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['enabled', 'path']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, enabled: raw['enabled'], path: raw['path'] };
  },
  ['enabled', 'path'],
);

/**
 * Cast schema for mapping the CallDetailV3Recording application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callDetailV3RecordingRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { enabled: raw['enabled'], path: raw['path'] };
  },
  ['enabled', 'path'],
);

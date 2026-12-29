import * as core from '../../core';

export interface CallDetailV3Recording {
  /** 녹음하도록 설정된 통화였는지입니다. 기록이 없으면 null 입니다. */
  enabled: boolean | null;
  /** 녹음 파일 경로입니다. 전체 주소가 아니므로 API 주소 뒤에 붙이고, 같은 인증 정보로 받으세요. 받은 값을 그대로 쓰세요. 파일이 없으면 null 입니다. */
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

import * as core from '../../core';
import { CallV3RecordingStatus, callV3RecordingStatus } from './CallV3RecordingStatus';

/**
 * 녹음 정보입니다. 파일은 `GET /v3/recordings/{callId}/content`로 받습니다.
 */
export interface CallV3Recording {
  /** 녹음하도록 설정한 통화인지입니다. 설정 기록이 없는 옛 통화와 아직 시작하지 않은 통화는 `null`입니다.

`true`여도 받지 않은 통화처럼 녹음이 없을 수 있습니다. 받을 수 있는지는 `status`로 확인하세요. */
  enabled: boolean | null;
  /** 녹음 상태입니다. 새 값이 추가될 수 있습니다.

- `pending`: 통화 중이거나 파일을 저장하는 중
- `completed`: 받을 수 있음
- `null`: 녹음이 없음. 보관 기간이 지나 지워진 녹음도 포함합니다.

통화 목록의 값은 어림값입니다. 정확한 상태는 녹음 조회로 확인하세요.
- 끝난 지 15분이 안 된 통화는 녹음이 없어도 `pending`일 수 있습니다.
- 드물게 녹음하고 있는 통화가 `null`일 수 있습니다. 파일을 저장하면 `completed`가 됩니다. */
  status: CallV3RecordingStatus | null;
}

export namespace CallV3Recording {
  export type Status = CallV3RecordingStatus;
  export const Status = CallV3RecordingStatus;
}

/**
 * Cast schema for the CallV3Recording model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const callV3Recording = core.cast.identity<CallV3Recording>();

/**
 * Cast schema for mapping API responses to the CallV3Recording application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const callV3RecordingResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['enabled', 'status']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, enabled: raw['enabled'], status: raw['status'] };
  },
  ['enabled', 'status'],
);

/**
 * Cast schema for mapping the CallV3Recording application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const callV3RecordingRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { enabled: raw['enabled'], status: raw['status'] };
  },
  ['enabled', 'status'],
);

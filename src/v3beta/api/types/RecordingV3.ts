import * as core from '../../core';
import { RecordingV3Status, recordingV3Status } from './RecordingV3Status';

export interface RecordingV3 {
  /** 녹음한 통화의 ID입니다. 녹음은 통화마다 하나입니다. */
  callId: string;
  /** 녹음 상태입니다. 새 값이 추가될 수 있습니다.

- `pending`: 아직 받을 수 없음. 통화 중이거나 파일을 저장하고 있습니다.
- `completed`: 받을 수 있음

`pending`이었어도 통화가 끝난 뒤 녹음이 없으면 `404 recording_not_found`로 바뀝니다. */
  status: RecordingV3Status;
}

export namespace RecordingV3 {
  export type Status = RecordingV3Status;
  export const Status = RecordingV3Status;
}

/**
 * Cast schema for the RecordingV3 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recordingV3 = core.cast.identity<RecordingV3>();

/**
 * Cast schema for mapping API responses to the RecordingV3 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recordingV3Response = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['callId', 'status']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, callId: raw['callId'], status: raw['status'] };
  },
  ['callId', 'status'],
);

/**
 * Cast schema for mapping the RecordingV3 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recordingV3Request = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { callId: raw['callId'], status: raw['status'] };
  },
  ['callId', 'status'],
);

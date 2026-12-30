import * as core from '../../core';
import { TranscriptV3Status, transcriptV3Status } from './TranscriptV3Status';

/**
 * 통화 전사의 상태입니다. 통화 내용은 들어 있지 않습니다.
 */
export interface TranscriptV3 {
  /** 전사한 통화의 ID입니다. 전사는 통화마다 하나입니다. */
  callId: string;
  /** 전사 상태입니다. 새 값이 추가될 수 있습니다.

- `pending`: 순서를 기다리거나 처리하는 중
- `completed`: 끝남
- `failed`: 여러 번 시도했지만 전사하지 못함 */
  status: TranscriptV3Status;
  /** 전사하지 못한 이유입니다. `status`가 `failed`가 아니면 `null`입니다. 새 값이 추가될 수 있습니다.

- `transcription_failed`: 처리하다 실패했습니다. 다시 요청해 보고, `409 retry_limit_exceeded`를 받으면 지원팀에 문의하세요.
- `no_audio`: 녹음 파일에 소리가 없습니다. 다시 요청해도 결과가 같습니다.
- `no_recording`: 녹음이 없습니다. 다시 요청해도 결과가 같습니다.
- `trial_ai_limit_reached`: 무료 AI 제공량을 모두 썼습니다. 유료 플랜으로 바꾼 뒤 다시 요청하세요. */
  failureCode: string | null;
  /** 전사가 끝난 시각입니다. `status`가 `completed`가 아니면 `null`입니다. */
  completedAt: string | null;
}

export namespace TranscriptV3 {
  export type Status = TranscriptV3Status;
  export const Status = TranscriptV3Status;
}

/**
 * Cast schema for the TranscriptV3 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const transcriptV3 = core.cast.identity<TranscriptV3>();

/**
 * Cast schema for mapping API responses to the TranscriptV3 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const transcriptV3Response = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['callId', 'status', 'failureCode', 'completedAt']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      callId: raw['callId'],
      status: raw['status'],
      failureCode: raw['failureCode'],
      completedAt: raw['completedAt'],
    };
  },
  ['callId', 'status', 'failureCode', 'completedAt'],
);

/**
 * Cast schema for mapping the TranscriptV3 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const transcriptV3Request = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      callId: raw['callId'],
      status: raw['status'],
      failureCode: raw['failureCode'],
      completedAt: raw['completedAt'],
    };
  },
  ['callId', 'status', 'failureCode', 'completedAt'],
);

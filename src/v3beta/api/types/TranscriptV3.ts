import * as core from '../../core';
import { TranscriptV3Status, transcriptV3Status } from './TranscriptV3Status';

/**
 * 통화 전사의 상태입니다. 전사 내용은 들어 있지 않습니다.
 */
export interface TranscriptV3 {
  /** 통화 ID입니다. 전사는 통화마다 하나이고 이 값으로 구분합니다. */
  callId: string;
  /** `pending`(순서를 기다리거나 처리 중), `completed`(끝남), `failed`(시스템이 여러 번 다시 시도한 뒤에 포기함). 새 값이 추가될 수 있습니다. */
  status: TranscriptV3Status;
  /** `failed` 일 때 실패한 이유입니다. 새 값이 추가될 수 있습니다.

`transcription_failed`(전사하지 못함)는 지원팀에 문의하세요. `no_audio`(소리 데이터가 비어 있음)와 `no_recording`(녹음이 없음)은 다시 요청해도 결과가 같습니다. */
  failureCode: string | null;
  /** 전사가 끝난 시각입니다. `completed` 일 때만 값이 있습니다. */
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

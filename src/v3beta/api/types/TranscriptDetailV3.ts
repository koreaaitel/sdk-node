import * as core from '../../core';
import { TranscriptDetailV3Status, transcriptDetailV3Status } from './TranscriptDetailV3Status';
import {
  TranscriptDetailV3SegmentsItem,
  transcriptDetailV3SegmentsItem,
  transcriptDetailV3SegmentsItemRequest,
  transcriptDetailV3SegmentsItemResponse,
} from './TranscriptDetailV3SegmentsItem';
import {
  TranscriptV3,
  transcriptV3,
  transcriptV3Request,
  transcriptV3Response,
} from './TranscriptV3';
import { TranscriptDetailV3Segments } from './TranscriptDetailV3Segments';

export interface TranscriptDetailV3 extends TranscriptV3 {
  /** 전사 상태입니다. 새 값이 추가될 수 있습니다.

- `pending`: 순서를 기다리거나 처리하는 중
- `completed`: 끝남
- `failed`: 여러 번 시도했지만 전사하지 못함 */
  status: TranscriptDetailV3Status;
  /** 말한 순서대로 나눈 통화 내용입니다.

- `status`가 `completed`가 아니면 `null`입니다.
- 말소리가 없는 통화는 빈 배열입니다. */
  segments: TranscriptDetailV3SegmentsItem[] | null;
}

export namespace TranscriptDetailV3 {
  export type Status = TranscriptDetailV3Status;
  export const Status = TranscriptDetailV3Status;
  export type Segments = TranscriptDetailV3Segments;
  export namespace Segments {
    export type Item = TranscriptDetailV3SegmentsItem;
  }
}

/**
 * Cast schema for the TranscriptDetailV3 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const transcriptDetailV3 = core.cast.identity<TranscriptDetailV3>();

/**
 * Cast schema for mapping API responses to the TranscriptDetailV3 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const transcriptDetailV3Response = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'callId',
      'status',
      'failureCode',
      'completedAt',
      'segments',
    ]);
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
      segments: Array.isArray(raw['segments'])
        ? (raw['segments'] as any[]).map((v: any) =>
            v == null ? v : transcriptDetailV3SegmentsItemResponse.parse(v),
          )
        : (raw['segments'] as any),
    };
  },
  ['callId', 'status', 'failureCode', 'completedAt', 'segments'],
);

/**
 * Cast schema for mapping the TranscriptDetailV3 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const transcriptDetailV3Request = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      callId: raw['callId'],
      status: raw['status'],
      failureCode: raw['failureCode'],
      completedAt: raw['completedAt'],
      segments: Array.isArray(raw['segments'])
        ? (raw['segments'] as any[]).map((v: any) =>
            v == null ? v : transcriptDetailV3SegmentsItemRequest.parse(v),
          )
        : (raw['segments'] as any),
    };
  },
  ['callId', 'status', 'failureCode', 'completedAt', 'segments'],
);

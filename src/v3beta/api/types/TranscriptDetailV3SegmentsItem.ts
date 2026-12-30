import * as core from '../../core';

export interface TranscriptDetailV3SegmentsItem {
  /** 말한 사람을 구분하는 값입니다. `speaker_0`, `speaker_1`처럼 번호가 붙습니다. 어느 쪽이 고객인지는 알 수 없습니다.

2026년 8월 이전 전사는 `agent`와 `customer`입니다. 이 값도 실제와 다를 수 있습니다. */
  speaker: string;
  /** 말을 시작한 시점입니다. 녹음이 시작된 뒤 몇 초인지입니다. */
  startSeconds: number;
  /** 말을 끝낸 시점입니다. 녹음이 시작된 뒤 몇 초인지입니다. */
  endSeconds: number;
  /** 말한 내용입니다. */
  text: string;
}

/**
 * Cast schema for the TranscriptDetailV3SegmentsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const transcriptDetailV3SegmentsItem = core.cast.identity<TranscriptDetailV3SegmentsItem>();

/**
 * Cast schema for mapping API responses to the TranscriptDetailV3SegmentsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const transcriptDetailV3SegmentsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['speaker', 'startSeconds', 'endSeconds', 'text']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      speaker: raw['speaker'],
      startSeconds: raw['startSeconds'],
      endSeconds: raw['endSeconds'],
      text: raw['text'],
    };
  },
  ['speaker', 'startSeconds', 'endSeconds', 'text'],
);

/**
 * Cast schema for mapping the TranscriptDetailV3SegmentsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const transcriptDetailV3SegmentsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      speaker: raw['speaker'],
      startSeconds: raw['startSeconds'],
      endSeconds: raw['endSeconds'],
      text: raw['text'],
    };
  },
  ['speaker', 'startSeconds', 'endSeconds', 'text'],
);

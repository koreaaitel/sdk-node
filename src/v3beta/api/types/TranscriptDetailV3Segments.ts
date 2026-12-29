import { TranscriptDetailV3SegmentsItem } from './TranscriptDetailV3SegmentsItem';

/**
 * 전사 내용입니다. 말한 순서대로입니다. `completed` 가 아니면 `null` 이고, 말소리가 없는 통화는 빈 배열입니다.
 */
export type TranscriptDetailV3Segments = TranscriptDetailV3SegmentsItem[];

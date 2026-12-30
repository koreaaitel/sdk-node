import { TranscriptDetailV3SegmentsItem } from './TranscriptDetailV3SegmentsItem';

/**
 * 말한 순서대로 나눈 통화 내용입니다.

- `status`가 `completed`가 아니면 `null`입니다.
- 말소리가 없는 통화는 빈 배열입니다.
 */
export type TranscriptDetailV3Segments = TranscriptDetailV3SegmentsItem[];

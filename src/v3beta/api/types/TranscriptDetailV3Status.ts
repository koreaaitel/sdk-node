import * as core from '../../core';

export const TranscriptDetailV3Status = {
  Pending: 'pending',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type TranscriptDetailV3Status =
  (typeof TranscriptDetailV3Status)[keyof typeof TranscriptDetailV3Status];

export const transcriptDetailV3Status = core.cast.identity<TranscriptDetailV3Status>();

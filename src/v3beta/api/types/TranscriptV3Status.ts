import * as core from '../../core';

export const TranscriptV3Status = {
  Pending: 'pending',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type TranscriptV3Status = (typeof TranscriptV3Status)[keyof typeof TranscriptV3Status];

export const transcriptV3Status = core.cast.identity<TranscriptV3Status>();

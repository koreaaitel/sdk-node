import * as core from '../../core';

export const CallV3RecordingStatus = {
  Pending: 'pending',
  Completed: 'completed',
} as const;

export type CallV3RecordingStatus =
  (typeof CallV3RecordingStatus)[keyof typeof CallV3RecordingStatus];

export const callV3RecordingStatus = core.cast.identity<CallV3RecordingStatus>();

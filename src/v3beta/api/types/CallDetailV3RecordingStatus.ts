import * as core from '../../core';

export const CallDetailV3RecordingStatus = {
  Pending: 'pending',
  Completed: 'completed',
} as const;

export type CallDetailV3RecordingStatus =
  (typeof CallDetailV3RecordingStatus)[keyof typeof CallDetailV3RecordingStatus];

export const callDetailV3RecordingStatus = core.cast.identity<CallDetailV3RecordingStatus>();

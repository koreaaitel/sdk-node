import * as core from '../../core';

export const RecordingV3Status = {
  Pending: 'pending',
  Completed: 'completed',
} as const;

export type RecordingV3Status = (typeof RecordingV3Status)[keyof typeof RecordingV3Status];

export const recordingV3Status = core.cast.identity<RecordingV3Status>();

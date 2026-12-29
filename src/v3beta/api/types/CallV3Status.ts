import * as core from '../../core';

export const CallV3Status = {
  Queued: 'queued',
  Ringing: 'ringing',
  InProgress: 'in_progress',
  Completed: 'completed',
  NoAnswer: 'no_answer',
  Busy: 'busy',
  Rejected: 'rejected',
  Canceled: 'canceled',
  Failed: 'failed',
  AwaitingCaller: 'awaiting_caller',
  Expired: 'expired',
} as const;

export type CallV3Status = (typeof CallV3Status)[keyof typeof CallV3Status];

export const callV3Status = core.cast.identity<CallV3Status>();

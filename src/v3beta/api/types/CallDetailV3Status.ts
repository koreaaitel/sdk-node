import * as core from '../../core';

export const CallDetailV3Status = {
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

export type CallDetailV3Status = (typeof CallDetailV3Status)[keyof typeof CallDetailV3Status];

export const callDetailV3Status = core.cast.identity<CallDetailV3Status>();

import * as core from '../../../../core';

export const CallStatusFilter = {
  Queued: 'queued',
  Ringing: 'ringing',
  InProgress: 'in_progress',
  Completed: 'completed',
  NoAnswer: 'no_answer',
  Busy: 'busy',
  Rejected: 'rejected',
  Canceled: 'canceled',
  Failed: 'failed',
} as const;

export type CallStatusFilter = (typeof CallStatusFilter)[keyof typeof CallStatusFilter];

export const callStatusFilter = core.cast.identity<CallStatusFilter>();

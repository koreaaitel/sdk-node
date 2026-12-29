import * as core from '../../../../core';

export const ListCallsRequestStatusItem = {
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

export type ListCallsRequestStatusItem =
  (typeof ListCallsRequestStatusItem)[keyof typeof ListCallsRequestStatusItem];

export const listCallsRequestStatusItem = core.cast.identity<ListCallsRequestStatusItem>();

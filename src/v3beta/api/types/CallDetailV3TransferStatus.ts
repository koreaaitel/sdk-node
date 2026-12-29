import * as core from '../../core';

export const CallDetailV3TransferStatus = {
  Completed: 'completed',
  Failed: 'failed',
  NoAnswer: 'no_answer',
  Busy: 'busy',
  Canceled: 'canceled',
} as const;

export type CallDetailV3TransferStatus =
  (typeof CallDetailV3TransferStatus)[keyof typeof CallDetailV3TransferStatus];

export const callDetailV3TransferStatus = core.cast.identity<CallDetailV3TransferStatus>();

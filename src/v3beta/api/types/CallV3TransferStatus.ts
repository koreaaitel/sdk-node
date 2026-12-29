import * as core from '../../core';

export const CallV3TransferStatus = {
  Completed: 'completed',
  Failed: 'failed',
  NoAnswer: 'no_answer',
  Busy: 'busy',
  Canceled: 'canceled',
} as const;

export type CallV3TransferStatus = (typeof CallV3TransferStatus)[keyof typeof CallV3TransferStatus];

export const callV3TransferStatus = core.cast.identity<CallV3TransferStatus>();

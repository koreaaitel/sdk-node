import * as core from '../../core';

export const MessageV3Status = {
  Queued: 'queued',
  Sent: 'sent',
  Failed: 'failed',
  Received: 'received',
} as const;

export type MessageV3Status = (typeof MessageV3Status)[keyof typeof MessageV3Status];

export const messageV3Status = core.cast.identity<MessageV3Status>();

import * as core from '../../../../core';

export const MessageStatusFilter = {
  Queued: 'queued',
  Sent: 'sent',
  Failed: 'failed',
  Received: 'received',
} as const;

export type MessageStatusFilter = (typeof MessageStatusFilter)[keyof typeof MessageStatusFilter];

export const messageStatusFilter = core.cast.identity<MessageStatusFilter>();

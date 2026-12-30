import * as core from '../../../../core';

export const MessageDirectionFilter = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type MessageDirectionFilter =
  (typeof MessageDirectionFilter)[keyof typeof MessageDirectionFilter];

export const messageDirectionFilter = core.cast.identity<MessageDirectionFilter>();

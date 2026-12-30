import * as core from '../../core';

export const MessageV3Direction = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type MessageV3Direction = (typeof MessageV3Direction)[keyof typeof MessageV3Direction];

export const messageV3Direction = core.cast.identity<MessageV3Direction>();

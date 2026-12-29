import * as core from '../../core';

export const CallDetailV3Direction = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type CallDetailV3Direction =
  (typeof CallDetailV3Direction)[keyof typeof CallDetailV3Direction];

export const callDetailV3Direction = core.cast.identity<CallDetailV3Direction>();

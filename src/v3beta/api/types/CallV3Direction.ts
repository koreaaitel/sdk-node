import * as core from '../../core';

export const CallV3Direction = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type CallV3Direction = (typeof CallV3Direction)[keyof typeof CallV3Direction];

export const callV3Direction = core.cast.identity<CallV3Direction>();

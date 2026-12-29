import * as core from '../../core';

export const CallV3HangupSource = {
  Carrier: 'carrier',
  Callee: 'callee',
  Caller: 'caller',
  App: 'app',
  System: 'system',
} as const;

export type CallV3HangupSource = (typeof CallV3HangupSource)[keyof typeof CallV3HangupSource];

export const callV3HangupSource = core.cast.identity<CallV3HangupSource>();

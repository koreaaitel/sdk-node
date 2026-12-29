import * as core from '../../core';

export const CallDetailV3HangupSource = {
  Carrier: 'carrier',
  Callee: 'callee',
  Caller: 'caller',
  App: 'app',
  System: 'system',
} as const;

export type CallDetailV3HangupSource =
  (typeof CallDetailV3HangupSource)[keyof typeof CallDetailV3HangupSource];

export const callDetailV3HangupSource = core.cast.identity<CallDetailV3HangupSource>();

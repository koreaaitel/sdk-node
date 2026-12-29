import * as core from '../../core';

export const CallDetailV3AnsweredBy = {
  Human: 'human',
  Machine: 'machine',
  Unknown: 'unknown',
} as const;

export type CallDetailV3AnsweredBy =
  (typeof CallDetailV3AnsweredBy)[keyof typeof CallDetailV3AnsweredBy];

export const callDetailV3AnsweredBy = core.cast.identity<CallDetailV3AnsweredBy>();

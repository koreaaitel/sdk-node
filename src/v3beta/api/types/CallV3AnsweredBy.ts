import * as core from '../../core';

export const CallV3AnsweredBy = {
  Human: 'human',
  Machine: 'machine',
  Unknown: 'unknown',
} as const;

export type CallV3AnsweredBy = (typeof CallV3AnsweredBy)[keyof typeof CallV3AnsweredBy];

export const callV3AnsweredBy = core.cast.identity<CallV3AnsweredBy>();

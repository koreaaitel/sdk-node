import * as core from '../../../../core';

export const CallDirectionFilter = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type CallDirectionFilter = (typeof CallDirectionFilter)[keyof typeof CallDirectionFilter];

export const callDirectionFilter = core.cast.identity<CallDirectionFilter>();

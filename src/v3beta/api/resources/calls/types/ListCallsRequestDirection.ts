import * as core from '../../../../core';

export const ListCallsRequestDirection = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type ListCallsRequestDirection =
  (typeof ListCallsRequestDirection)[keyof typeof ListCallsRequestDirection];

export const listCallsRequestDirection = core.cast.identity<ListCallsRequestDirection>();

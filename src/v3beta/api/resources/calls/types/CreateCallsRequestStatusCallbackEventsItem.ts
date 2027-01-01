import * as core from '../../../../core';

export const CreateCallsRequestStatusCallbackEventsItem = {
  Initiated: 'initiated',
  Ringing: 'ringing',
  Answered: 'answered',
  Completed: 'completed',
  Transfer: 'transfer',
} as const;

export type CreateCallsRequestStatusCallbackEventsItem =
  (typeof CreateCallsRequestStatusCallbackEventsItem)[keyof typeof CreateCallsRequestStatusCallbackEventsItem];

export const createCallsRequestStatusCallbackEventsItem =
  core.cast.identity<CreateCallsRequestStatusCallbackEventsItem>();

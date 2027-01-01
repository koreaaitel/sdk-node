import * as core from '../../../../core';

export const CreateCallsRequestHandlerType = {
  Voiceml: 'voiceml',
  Agent: 'agent',
  CallFlow: 'call_flow',
  SdkAgent: 'sdk_agent',
} as const;

export type CreateCallsRequestHandlerType =
  (typeof CreateCallsRequestHandlerType)[keyof typeof CreateCallsRequestHandlerType];

export const createCallsRequestHandlerType = core.cast.identity<CreateCallsRequestHandlerType>();

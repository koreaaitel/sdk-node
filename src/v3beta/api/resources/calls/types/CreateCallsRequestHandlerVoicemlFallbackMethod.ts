import * as core from '../../../../core';

export const CreateCallsRequestHandlerVoicemlFallbackMethod = {
  Post: 'POST',
  Get: 'GET',
} as const;

export type CreateCallsRequestHandlerVoicemlFallbackMethod =
  (typeof CreateCallsRequestHandlerVoicemlFallbackMethod)[keyof typeof CreateCallsRequestHandlerVoicemlFallbackMethod];

export const createCallsRequestHandlerVoicemlFallbackMethod =
  core.cast.identity<CreateCallsRequestHandlerVoicemlFallbackMethod>();

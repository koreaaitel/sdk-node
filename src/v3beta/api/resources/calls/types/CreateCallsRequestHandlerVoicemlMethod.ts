import * as core from '../../../../core';

export const CreateCallsRequestHandlerVoicemlMethod = {
  Post: 'POST',
  Get: 'GET',
} as const;

export type CreateCallsRequestHandlerVoicemlMethod =
  (typeof CreateCallsRequestHandlerVoicemlMethod)[keyof typeof CreateCallsRequestHandlerVoicemlMethod];

export const createCallsRequestHandlerVoicemlMethod =
  core.cast.identity<CreateCallsRequestHandlerVoicemlMethod>();

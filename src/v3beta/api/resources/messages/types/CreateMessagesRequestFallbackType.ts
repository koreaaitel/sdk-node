import * as core from '../../../../core';

export const CreateMessagesRequestFallbackType = {
  Text: 'text',
} as const;

export type CreateMessagesRequestFallbackType =
  (typeof CreateMessagesRequestFallbackType)[keyof typeof CreateMessagesRequestFallbackType];

export const createMessagesRequestFallbackType =
  core.cast.identity<CreateMessagesRequestFallbackType>();

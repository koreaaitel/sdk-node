import * as core from '../../../../core';

export const CreateMessagesRequestType = {
  Text: 'text',
  Alimtalk: 'alimtalk',
} as const;

export type CreateMessagesRequestType =
  (typeof CreateMessagesRequestType)[keyof typeof CreateMessagesRequestType];

export const createMessagesRequestType = core.cast.identity<CreateMessagesRequestType>();

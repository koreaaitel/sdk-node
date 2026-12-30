import * as core from '../../../../core';

export const CreateMessagesRequestTextFormat = {
  Sms: 'sms',
  Lms: 'lms',
  Mms: 'mms',
} as const;

export type CreateMessagesRequestTextFormat =
  (typeof CreateMessagesRequestTextFormat)[keyof typeof CreateMessagesRequestTextFormat];

export const createMessagesRequestTextFormat =
  core.cast.identity<CreateMessagesRequestTextFormat>();

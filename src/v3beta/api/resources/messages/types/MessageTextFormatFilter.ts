import * as core from '../../../../core';

export const MessageTextFormatFilter = {
  Sms: 'sms',
  Lms: 'lms',
  Mms: 'mms',
} as const;

export type MessageTextFormatFilter =
  (typeof MessageTextFormatFilter)[keyof typeof MessageTextFormatFilter];

export const messageTextFormatFilter = core.cast.identity<MessageTextFormatFilter>();

import * as core from '../../../../core';

export const MessageTypeFilter = {
  Sms: 'sms',
  Lms: 'lms',
  Mms: 'mms',
  Alimtalk: 'alimtalk',
  BrandMessage: 'brand_message',
} as const;

export type MessageTypeFilter = (typeof MessageTypeFilter)[keyof typeof MessageTypeFilter];

export const messageTypeFilter = core.cast.identity<MessageTypeFilter>();

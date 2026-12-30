import * as core from '../../core';

export const MessageV3Type = {
  Sms: 'sms',
  Lms: 'lms',
  Mms: 'mms',
  Alimtalk: 'alimtalk',
  BrandMessage: 'brand_message',
} as const;

export type MessageV3Type = (typeof MessageV3Type)[keyof typeof MessageV3Type];

export const messageV3Type = core.cast.identity<MessageV3Type>();

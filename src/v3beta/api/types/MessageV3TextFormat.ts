import * as core from '../../core';

export const MessageV3TextFormat = {
  Sms: 'sms',
  Lms: 'lms',
  Mms: 'mms',
} as const;

export type MessageV3TextFormat = (typeof MessageV3TextFormat)[keyof typeof MessageV3TextFormat];

export const messageV3TextFormat = core.cast.identity<MessageV3TextFormat>();

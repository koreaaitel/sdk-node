import * as core from '../../../../core';
import { CreateMessagesRequestType, createMessagesRequestType } from './CreateMessagesRequestType';
import {
  CreateMessagesRequestText,
  createMessagesRequestText,
  createMessagesRequestTextRequest,
  createMessagesRequestTextResponse,
} from './CreateMessagesRequestText';
import {
  CreateMessagesRequestAlimtalk,
  createMessagesRequestAlimtalk,
  createMessagesRequestAlimtalkRequest,
  createMessagesRequestAlimtalkResponse,
} from './CreateMessagesRequestAlimtalk';
import {
  CreateMessagesRequestFallback,
  createMessagesRequestFallback,
  createMessagesRequestFallbackRequest,
  createMessagesRequestFallbackResponse,
} from './CreateMessagesRequestFallback';
import { CreateMessagesRequest } from '../client/requests/CreateMessagesRequest';
import { CreateMessagesRequestTextFormat } from './CreateMessagesRequestTextFormat';
import { CreateMessagesRequestFallbackType } from './CreateMessagesRequestFallbackType';
import { CreateMessagesRequestFallbackText } from './CreateMessagesRequestFallbackText';

export type { CreateMessagesRequest };

/**
 * Cast schema for the CreateMessagesRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createMessagesRequest = core.cast.identity<CreateMessagesRequest>();

/**
 * Cast schema for mapping API responses to the CreateMessagesRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createMessagesRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'from',
      'to',
      'type',
      'text',
      'alimtalk',
      'fallback',
      'managedNumber',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      from: raw['from'],
      to: raw['to'],
      type: raw['type'],
      text:
        raw['text'] == null ? raw['text'] : createMessagesRequestTextResponse.parse(raw['text']),
      alimtalk:
        raw['alimtalk'] == null
          ? raw['alimtalk']
          : createMessagesRequestAlimtalkResponse.parse(raw['alimtalk']),
      fallback:
        raw['fallback'] == null
          ? raw['fallback']
          : createMessagesRequestFallbackResponse.parse(raw['fallback']),
      managedNumber: raw['managedNumber'],
    };
  },
  ['from', 'to', 'type'],
);

/**
 * Cast schema for mapping the CreateMessagesRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createMessagesRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      from: raw['from'],
      to: raw['to'],
      type: raw['type'],
      text: raw['text'] == null ? raw['text'] : createMessagesRequestTextRequest.parse(raw['text']),
      alimtalk:
        raw['alimtalk'] == null
          ? raw['alimtalk']
          : createMessagesRequestAlimtalkRequest.parse(raw['alimtalk']),
      fallback:
        raw['fallback'] == null
          ? raw['fallback']
          : createMessagesRequestFallbackRequest.parse(raw['fallback']),
      managedNumber: raw['managedNumber'],
    };
  },
  ['from', 'to', 'type'],
);

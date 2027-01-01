import * as core from '../../../../core';
import {
  CreateCallsRequestCallerIdMode,
  createCallsRequestCallerIdMode,
} from './CreateCallsRequestCallerIdMode';
import {
  CreateCallsRequestHandler,
  createCallsRequestHandler,
  createCallsRequestHandlerRequest,
  createCallsRequestHandlerResponse,
} from './CreateCallsRequestHandler';
import {
  CreateCallsRequestMachineDetection,
  createCallsRequestMachineDetection,
} from './CreateCallsRequestMachineDetection';
import {
  CreateCallsRequestStatusCallback,
  createCallsRequestStatusCallback,
  createCallsRequestStatusCallbackRequest,
  createCallsRequestStatusCallbackResponse,
} from './CreateCallsRequestStatusCallback';
import { CreateCallsRequest } from '../client/requests/CreateCallsRequest';
import { CreateCallsRequestHandlerType } from './CreateCallsRequestHandlerType';
import { CreateCallsRequestHandlerVoiceml } from './CreateCallsRequestHandlerVoiceml';
import { CreateCallsRequestHandlerAgent } from './CreateCallsRequestHandlerAgent';
import { CreateCallsRequestHandlerCallFlow } from './CreateCallsRequestHandlerCallFlow';
import { CreateCallsRequestHandlerSdkAgent } from './CreateCallsRequestHandlerSdkAgent';
import { CreateCallsRequestHandlerVoicemlMethod } from './CreateCallsRequestHandlerVoicemlMethod';
import { CreateCallsRequestHandlerVoicemlFallbackMethod } from './CreateCallsRequestHandlerVoicemlFallbackMethod';
import { CreateCallsRequestStatusCallbackEvents } from '../../../types/CreateCallsRequestStatusCallbackEvents';
import { CreateCallsRequestStatusCallbackEventsItem } from './CreateCallsRequestStatusCallbackEventsItem';

export type { CreateCallsRequest };

/**
 * Cast schema for the CreateCallsRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createCallsRequest = core.cast.identity<CreateCallsRequest>();

/**
 * Cast schema for mapping API responses to the CreateCallsRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createCallsRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'to',
      'from',
      'callerIdMode',
      'callToken',
      'handler',
      'ringTimeoutSeconds',
      'maxDurationSeconds',
      'sendDigits',
      'record',
      'machineDetection',
      'metadata',
      'statusCallback',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      to: raw['to'],
      from: raw['from'],
      callerIdMode: raw['callerIdMode'],
      callToken: raw['callToken'],
      handler:
        raw['handler'] == null
          ? raw['handler']
          : createCallsRequestHandlerResponse.parse(raw['handler']),
      ringTimeoutSeconds: raw['ringTimeoutSeconds'],
      maxDurationSeconds: raw['maxDurationSeconds'],
      sendDigits: raw['sendDigits'],
      record: raw['record'],
      machineDetection: raw['machineDetection'],
      metadata: raw['metadata'],
      statusCallback:
        raw['statusCallback'] == null
          ? raw['statusCallback']
          : createCallsRequestStatusCallbackResponse.parse(raw['statusCallback']),
    };
  },
  ['to', 'handler'],
);

/**
 * Cast schema for mapping the CreateCallsRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createCallsRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      to: raw['to'],
      from: raw['from'],
      callerIdMode: raw['callerIdMode'],
      callToken: raw['callToken'],
      handler:
        raw['handler'] == null
          ? raw['handler']
          : createCallsRequestHandlerRequest.parse(raw['handler']),
      ringTimeoutSeconds: raw['ringTimeoutSeconds'],
      maxDurationSeconds: raw['maxDurationSeconds'],
      sendDigits: raw['sendDigits'],
      record: raw['record'],
      machineDetection: raw['machineDetection'],
      metadata: raw['metadata'],
      statusCallback:
        raw['statusCallback'] == null
          ? raw['statusCallback']
          : createCallsRequestStatusCallbackRequest.parse(raw['statusCallback']),
    };
  },
  ['to', 'handler'],
);

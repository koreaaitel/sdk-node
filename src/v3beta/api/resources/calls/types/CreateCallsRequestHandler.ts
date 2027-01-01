import * as core from '../../../../core';
import {
  CreateCallsRequestHandlerType,
  createCallsRequestHandlerType,
} from './CreateCallsRequestHandlerType';
import {
  CreateCallsRequestHandlerVoiceml,
  createCallsRequestHandlerVoiceml,
  createCallsRequestHandlerVoicemlRequest,
  createCallsRequestHandlerVoicemlResponse,
} from './CreateCallsRequestHandlerVoiceml';
import {
  CreateCallsRequestHandlerAgent,
  createCallsRequestHandlerAgent,
  createCallsRequestHandlerAgentRequest,
  createCallsRequestHandlerAgentResponse,
} from './CreateCallsRequestHandlerAgent';
import {
  CreateCallsRequestHandlerCallFlow,
  createCallsRequestHandlerCallFlow,
  createCallsRequestHandlerCallFlowRequest,
  createCallsRequestHandlerCallFlowResponse,
} from './CreateCallsRequestHandlerCallFlow';
import {
  CreateCallsRequestHandlerSdkAgent,
  createCallsRequestHandlerSdkAgent,
  createCallsRequestHandlerSdkAgentRequest,
  createCallsRequestHandlerSdkAgentResponse,
} from './CreateCallsRequestHandlerSdkAgent';
import { CreateCallsRequestHandlerVoicemlMethod } from './CreateCallsRequestHandlerVoicemlMethod';
import { CreateCallsRequestHandlerVoicemlFallbackMethod } from './CreateCallsRequestHandlerVoicemlFallbackMethod';

/**
 * 상대가 받은 뒤 통화를 처리할 곳입니다. `type`에 종류를 넣고, 같은 이름의 필드에 내용을 넣으세요.

`sdk_agent`는 `from`이 있으면 `type`만 넣습니다.
 */
export interface CreateCallsRequestHandler {
  /** 통화를 처리할 곳의 종류입니다.

- `voiceml`: 내 서버가 VoiceML로 처리합니다.
- `agent`: 콘솔에서 만든 AI 에이전트가 처리합니다.
- `call_flow`: 콘솔에서 만든 콜 플로우가 처리합니다.
- `sdk_agent`: Agent SDK로 연결한 내 에이전트가 처리합니다.

`callerIdMode`가 `original_caller`나 `customer_mobile`이면 지금은 `voiceml`만 됩니다. */
  type: CreateCallsRequestHandlerType;
  /** VoiceML을 줄 서버입니다. `type`이 `voiceml`일 때 꼭 넣으세요. */
  voiceml?: CreateCallsRequestHandlerVoiceml;
  /** AI 에이전트입니다. `type`이 `agent`일 때 꼭 넣으세요. */
  agent?: CreateCallsRequestHandlerAgent;
  /** 콜 플로우입니다. `type`이 `call_flow`일 때 꼭 넣으세요. */
  callFlow?: CreateCallsRequestHandlerCallFlow;
  /** 번호 없이 연결한 SDK 에이전트입니다.

- `from`을 넣었으면 넣지 마세요. 그 번호에 연결된 에이전트가 처리합니다.
- `from` 없이 `shared_010`으로 걸 때는 꼭 넣으세요. */
  sdkAgent?: CreateCallsRequestHandlerSdkAgent;
}

export namespace CreateCallsRequestHandler {
  export type Type = CreateCallsRequestHandlerType;
  export const Type = CreateCallsRequestHandlerType;
  export interface Voiceml {
    url: CreateCallsRequestHandlerVoiceml['url'];
    method?: CreateCallsRequestHandlerVoiceml['method'];
    fallbackUrl?: CreateCallsRequestHandlerVoiceml['fallbackUrl'];
    fallbackMethod?: CreateCallsRequestHandlerVoiceml['fallbackMethod'];
  }
  export namespace Voiceml {
    export type Method = CreateCallsRequestHandlerVoicemlMethod;
    export const Method = CreateCallsRequestHandlerVoicemlMethod;
    export type FallbackMethod = CreateCallsRequestHandlerVoicemlFallbackMethod;
    export const FallbackMethod = CreateCallsRequestHandlerVoicemlFallbackMethod;
  }
  export interface Agent {
    agentId: CreateCallsRequestHandlerAgent['agentId'];
    instruction?: CreateCallsRequestHandlerAgent['instruction'];
    variables?: CreateCallsRequestHandlerAgent['variables'];
  }
  export interface CallFlow {
    callFlowId: CreateCallsRequestHandlerCallFlow['callFlowId'];
    variables?: CreateCallsRequestHandlerCallFlow['variables'];
  }
  export interface SdkAgent {
    sdkAgentId: CreateCallsRequestHandlerSdkAgent['sdkAgentId'];
  }
}

/**
 * Cast schema for the CreateCallsRequestHandler model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createCallsRequestHandler = core.cast.identity<CreateCallsRequestHandler>();

/**
 * Cast schema for mapping API responses to the CreateCallsRequestHandler application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['type', 'voiceml', 'agent', 'callFlow', 'sdkAgent']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      type: raw['type'],
      voiceml:
        raw['voiceml'] == null
          ? raw['voiceml']
          : createCallsRequestHandlerVoicemlResponse.parse(raw['voiceml']),
      agent:
        raw['agent'] == null
          ? raw['agent']
          : createCallsRequestHandlerAgentResponse.parse(raw['agent']),
      callFlow:
        raw['callFlow'] == null
          ? raw['callFlow']
          : createCallsRequestHandlerCallFlowResponse.parse(raw['callFlow']),
      sdkAgent:
        raw['sdkAgent'] == null
          ? raw['sdkAgent']
          : createCallsRequestHandlerSdkAgentResponse.parse(raw['sdkAgent']),
    };
  },
  ['type'],
);

/**
 * Cast schema for mapping the CreateCallsRequestHandler application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      type: raw['type'],
      voiceml:
        raw['voiceml'] == null
          ? raw['voiceml']
          : createCallsRequestHandlerVoicemlRequest.parse(raw['voiceml']),
      agent:
        raw['agent'] == null
          ? raw['agent']
          : createCallsRequestHandlerAgentRequest.parse(raw['agent']),
      callFlow:
        raw['callFlow'] == null
          ? raw['callFlow']
          : createCallsRequestHandlerCallFlowRequest.parse(raw['callFlow']),
      sdkAgent:
        raw['sdkAgent'] == null
          ? raw['sdkAgent']
          : createCallsRequestHandlerSdkAgentRequest.parse(raw['sdkAgent']),
    };
  },
  ['type'],
);

import * as core from '../../../../core';
import {
  CreateCallsRequestHandlerAgentVariablesValue,
  createCallsRequestHandlerAgentVariablesValue,
  createCallsRequestHandlerAgentVariablesValueRequest,
  createCallsRequestHandlerAgentVariablesValueResponse,
} from './CreateCallsRequestHandlerAgentVariablesValue';

/**
 * AI 에이전트입니다. `type`이 `agent`일 때 꼭 넣으세요.
 */
export interface CreateCallsRequestHandlerAgent {
  /** 콘솔에서 만든 에이전트의 ID입니다. */
  agentId: string;
  /** 이번 통화에서만 따를 지시입니다. 최대 4,000자입니다. 저장된 에이전트 설정은 바뀌지 않습니다. */
  instruction?: string;
  /** 이번 통화에서 에이전트가 쓸 값입니다. 50개, 전체 8KB까지입니다.

에이전트 지시문의 `{{이름}}` 자리에 들어갑니다. 지시문에 자리가 없어도 에이전트는 이 값을 참고합니다.

이름은 영문, 숫자, `_`만 쓸 수 있고 숫자로 시작할 수 없습니다. */
  variables?: Record<string, CreateCallsRequestHandlerAgentVariablesValue>;
}

/**
 * Cast schema for the CreateCallsRequestHandlerAgent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createCallsRequestHandlerAgent = core.cast.identity<CreateCallsRequestHandlerAgent>();

/**
 * Cast schema for mapping API responses to the CreateCallsRequestHandlerAgent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerAgentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['agentId', 'instruction', 'variables']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      agentId: raw['agentId'],
      instruction: raw['instruction'],
      variables: raw['variables'],
    };
  },
  ['agentId'],
);

/**
 * Cast schema for mapping the CreateCallsRequestHandlerAgent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerAgentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      agentId: raw['agentId'],
      instruction: raw['instruction'],
      variables: raw['variables'],
    };
  },
  ['agentId'],
);

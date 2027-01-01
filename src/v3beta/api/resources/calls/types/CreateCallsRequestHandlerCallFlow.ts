import * as core from '../../../../core';
import {
  CreateCallsRequestHandlerCallFlowVariablesValue,
  createCallsRequestHandlerCallFlowVariablesValue,
  createCallsRequestHandlerCallFlowVariablesValueRequest,
  createCallsRequestHandlerCallFlowVariablesValueResponse,
} from './CreateCallsRequestHandlerCallFlowVariablesValue';

/**
 * 콜 플로우입니다. `type`이 `call_flow`일 때 꼭 넣으세요.
 */
export interface CreateCallsRequestHandlerCallFlow {
  /** 콘솔에서 만든 콜 플로우의 ID입니다. */
  callFlowId: string;
  /** 콜 플로우의 `{{이름}}` 자리에 채울 값입니다. 50개, 전체 8KB까지입니다.

이름은 영문, 숫자, `_`만 쓸 수 있고 숫자로 시작할 수 없습니다. 넣지 않은 값은 빈칸이 됩니다.

통화 중에 저절로 채워지는 이름은 쓸 수 없습니다.
- `caller`, `callee`, `http_status`
- `recording_url`, `recording_duration`, `dial_status` */
  variables?: Record<string, CreateCallsRequestHandlerCallFlowVariablesValue>;
}

/**
 * Cast schema for the CreateCallsRequestHandlerCallFlow model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createCallsRequestHandlerCallFlow =
  core.cast.identity<CreateCallsRequestHandlerCallFlow>();

/**
 * Cast schema for mapping API responses to the CreateCallsRequestHandlerCallFlow application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerCallFlowResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['callFlowId', 'variables']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, callFlowId: raw['callFlowId'], variables: raw['variables'] };
  },
  ['callFlowId'],
);

/**
 * Cast schema for mapping the CreateCallsRequestHandlerCallFlow application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerCallFlowRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { callFlowId: raw['callFlowId'], variables: raw['variables'] };
  },
  ['callFlowId'],
);

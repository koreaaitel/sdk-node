import * as core from '../../../../core';

/**
 * 번호 없이 연결한 SDK 에이전트입니다.

- `from`을 넣었으면 넣지 마세요. 그 번호에 연결된 에이전트가 처리합니다.
- `from` 없이 `shared_010`으로 걸 때는 꼭 넣으세요.
 */
export interface CreateCallsRequestHandlerSdkAgent {
  /** 번호 없이 연결한 에이전트의 ID입니다. Agent SDK로 연결할 때 내가 정한 값입니다. */
  sdkAgentId: string;
}

/**
 * Cast schema for the CreateCallsRequestHandlerSdkAgent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createCallsRequestHandlerSdkAgent =
  core.cast.identity<CreateCallsRequestHandlerSdkAgent>();

/**
 * Cast schema for mapping API responses to the CreateCallsRequestHandlerSdkAgent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerSdkAgentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['sdkAgentId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, sdkAgentId: raw['sdkAgentId'] };
  },
  ['sdkAgentId'],
);

/**
 * Cast schema for mapping the CreateCallsRequestHandlerSdkAgent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createCallsRequestHandlerSdkAgentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { sdkAgentId: raw['sdkAgentId'] };
  },
  ['sdkAgentId'],
);

import * as core from '../../../../core';

/**
 * Cast schema for the CreateCallsRequestHandlerAgentVariablesValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const createCallsRequestHandlerAgentVariablesValue =
  core.cast.identity<CreateCallsRequestHandlerAgentVariablesValue>();

export type CreateCallsRequestHandlerAgentVariablesValue = string | number | boolean;

export const createCallsRequestHandlerAgentVariablesValueResponse =
  core.cast.identity<CreateCallsRequestHandlerAgentVariablesValue>();

export const createCallsRequestHandlerAgentVariablesValueRequest =
  core.cast.identity<CreateCallsRequestHandlerAgentVariablesValue>();

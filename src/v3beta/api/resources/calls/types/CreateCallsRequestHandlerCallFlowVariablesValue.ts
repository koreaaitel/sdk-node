import * as core from '../../../../core';

/**
 * Cast schema for the CreateCallsRequestHandlerCallFlowVariablesValue model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const createCallsRequestHandlerCallFlowVariablesValue =
  core.cast.identity<CreateCallsRequestHandlerCallFlowVariablesValue>();

export type CreateCallsRequestHandlerCallFlowVariablesValue = string | number | boolean;

export const createCallsRequestHandlerCallFlowVariablesValueResponse =
  core.cast.identity<CreateCallsRequestHandlerCallFlowVariablesValue>();

export const createCallsRequestHandlerCallFlowVariablesValueRequest =
  core.cast.identity<CreateCallsRequestHandlerCallFlowVariablesValue>();

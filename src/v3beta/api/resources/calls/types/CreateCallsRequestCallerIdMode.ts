import * as core from '../../../../core';

export const CreateCallsRequestCallerIdMode = {
  AccountNumber: 'account_number',
  Shared010: 'shared_010',
  OriginalCaller: 'original_caller',
  CustomerMobile: 'customer_mobile',
} as const;

export type CreateCallsRequestCallerIdMode =
  (typeof CreateCallsRequestCallerIdMode)[keyof typeof CreateCallsRequestCallerIdMode];

export const createCallsRequestCallerIdMode = core.cast.identity<CreateCallsRequestCallerIdMode>();

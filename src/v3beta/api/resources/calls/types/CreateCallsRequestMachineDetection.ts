import * as core from '../../../../core';

export const CreateCallsRequestMachineDetection = {
  Notify: 'notify',
  HangUp: 'hang_up',
} as const;

export type CreateCallsRequestMachineDetection =
  (typeof CreateCallsRequestMachineDetection)[keyof typeof CreateCallsRequestMachineDetection];

export const createCallsRequestMachineDetection =
  core.cast.identity<CreateCallsRequestMachineDetection>();

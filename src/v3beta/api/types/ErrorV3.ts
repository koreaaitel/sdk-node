import * as core from '../../core';
import {
  ErrorV3ErrorsItem,
  errorV3ErrorsItem,
  errorV3ErrorsItemRequest,
  errorV3ErrorsItemResponse,
} from './ErrorV3ErrorsItem';
import { ErrorV3Errors } from './ErrorV3Errors';

export const errorV3 = core.cast.identity<ErrorV3>();

export interface ErrorV3 {
  error: string;
  code: string;
  errors?: ErrorV3ErrorsItem[];
}

export const errorV3Response = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['error', 'code', 'errors']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      error: raw['error'],
      code: raw['code'],
      errors: Array.isArray(raw['errors'])
        ? (raw['errors'] as any[]).map((v: any) =>
            v == null ? v : errorV3ErrorsItemResponse.parse(v),
          )
        : (raw['errors'] as any),
    };
  },
  ['error', 'code'],
);

export const errorV3Request = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      error: raw['error'],
      code: raw['code'],
      errors: Array.isArray(raw['errors'])
        ? (raw['errors'] as any[]).map((v: any) =>
            v == null ? v : errorV3ErrorsItemRequest.parse(v),
          )
        : (raw['errors'] as any),
    };
  },
  ['error', 'code'],
);

export namespace ErrorV3 {
  export type Errors = ErrorV3Errors;
  export namespace Errors {
    export type Item = ErrorV3ErrorsItem;
  }
}

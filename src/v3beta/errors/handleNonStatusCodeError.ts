import type * as core from '../core/index';
import * as errors from './index';

export function handleNonStatusCodeError(
  error: core.Fetcher.Error,
  rawResponse: core.RawResponse,
  method: string,
  path: string,
): never {
  switch (error.reason) {
    case 'non-json':
      throw new errors.KoreaaitelApiError({
        statusCode: error.statusCode,
        body: error.rawBody,
        rawResponse: rawResponse,
      });
    case 'body-is-null':
      throw new errors.KoreaaitelApiError({
        statusCode: error.statusCode,
        rawResponse: rawResponse,
      });
    case 'timeout':
      throw new errors.KoreaaitelApiTimeoutError(
        `Timeout exceeded when calling ${method} ${path}.`,
        {
          cause: error.cause,
        },
      );
    case 'unknown':
      throw new errors.KoreaaitelApiError({
        message: error.errorMessage,
        rawResponse: rawResponse,
        cause: error.cause,
      });
    default:
      throw new errors.KoreaaitelApiError({
        message: 'Unknown error',
        rawResponse: rawResponse,
      });
  }
}

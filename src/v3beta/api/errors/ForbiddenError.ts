import { KoreaaitelApiError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ErrorV3 } from '../types/ErrorV3';

export class ForbiddenError extends KoreaaitelApiError {
  public declare readonly body: ErrorV3;

  constructor(body: ErrorV3, rawResponse?: RawResponse) {
    super({ message: 'ForbiddenError', statusCode: 403, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'ForbiddenError';
  }
}

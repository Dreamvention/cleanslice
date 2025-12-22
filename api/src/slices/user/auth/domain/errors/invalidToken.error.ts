import { BaseError } from '#core';
import { ErrorCodes } from './error.types';
import { HttpStatus } from '@nestjs/common';

export class InvalidTokenError extends BaseError {
  public readonly code = ErrorCodes.INVALID_TOKEN;
  public readonly statusCode = HttpStatus.UNAUTHORIZED;

  constructor(message?: string | undefined, options?: { cause: Error }) {
    super(message, options);
    this.message = message ?? 'Invalid or expired token.';
  }
}

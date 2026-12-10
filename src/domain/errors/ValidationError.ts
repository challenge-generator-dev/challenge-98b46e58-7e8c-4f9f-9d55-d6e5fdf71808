import { FieldError, normalizeFieldErrors } from '../models/FieldError';

export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';

// Error de dominio para entradas inválidas; los adaptadores deciden cómo serializarlo.
export class ValidationError extends Error {
  readonly code = VALIDATION_ERROR_CODE;
  readonly status = 400;
  readonly statusCode = 400;
  readonly httpStatus = 400;
  readonly details: FieldError[];

  constructor(message: string, details?: readonly FieldError[]);
  constructor(details: readonly FieldError[], message?: string);
  constructor(
    messageOrDetails: string | readonly FieldError[],
    detailsOrMessage: readonly FieldError[] | string = [],
  ) {
    const resolvedMessage =
      typeof messageOrDetails === 'string'
        ? messageOrDetails
        : typeof detailsOrMessage === 'string'
          ? detailsOrMessage
          : 'The provided data is invalid.';
    const resolvedDetails =
      typeof messageOrDetails === 'string'
        ? typeof detailsOrMessage === 'string'
          ? []
          : detailsOrMessage
        : messageOrDetails;
    const safeMessage = resolvedMessage.trim();

    super(
      safeMessage.length > 0
        ? safeMessage
        : 'The provided data is invalid.',
    );

    Object.setPrototypeOf(this, new.target.prototype);

    this.name = 'ValidationError';
    this.details = normalizeFieldErrors(resolvedDetails);
  }

  static fromFieldErrors(
    details: readonly FieldError[],
    message = 'The provided data is invalid.',
  ): ValidationError {
    return new ValidationError(message, details);
  }

  hasFieldErrors(): boolean {
    return this.details.length > 0;
  }

  getDetailsForField(field: string): FieldError[] {
    const expectedField = field.trim();

    return this.details.filter((detail) => detail.field === expectedField);
  }

  toJSON(): {
    error: string;
    message: string;
    details?: FieldError[];
  } {
    const body: {
      error: string;
      message: string;
      details?: FieldError[];
    } = {
      error: this.code,
      message: this.message,
    };

    if (this.details.length > 0) {
      body.details = this.details.map((detail) => ({ ...detail }));
    }

    return body;
  }
}
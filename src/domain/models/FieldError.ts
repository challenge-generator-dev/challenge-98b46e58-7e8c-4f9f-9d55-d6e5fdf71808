// Estructura pública mínima para reportar validaciones sin filtrar objetos internos.
export interface FieldError {
  field: string;
  message: string;
}

export function createFieldError(field: string, message: string): FieldError {
  const normalizedField = field.trim();
  const normalizedMessage = message.trim();

  return {
    field: normalizedField.length > 0 ? normalizedField : 'body',
    message:
      normalizedMessage.length > 0
        ? normalizedMessage
        : 'The provided value is invalid.',
  };
}

export function isFieldError(value: unknown): value is FieldError {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.field === 'string' &&
    typeof candidate.message === 'string'
  );
}

export function normalizeFieldErrors(
  errors: readonly FieldError[],
): FieldError[] {
  const normalized: FieldError[] = [];
  const seen = new Set<string>();

  for (const error of errors) {
    if (!isFieldError(error)) {
      continue;
    }

    const field = error.field.trim();
    const message = error.message.trim();

    if (field.length === 0 || message.length === 0) {
      continue;
    }

    const key = `${field}\u0000${message}`;

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    normalized.push({ field, message });
  }

  return normalized;
}

export function hasFieldError(
  errors: readonly FieldError[],
  field: string,
): boolean {
  const expectedField = field.trim();

  return errors.some((error) => error.field.trim() === expectedField);
}
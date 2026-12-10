import { HttpErrorResponse } from '../models/HttpErrorResponse';

// Traduce cualquier fallo a una respuesta segura sin acoplar la aplicación a Express.
export interface ErrorMapper {
  map(error: unknown): HttpErrorResponse;
}

export const ERROR_MAPPER = Symbol.for('catalog.error-mapper');

export function isErrorMapper(candidate: unknown): candidate is ErrorMapper {
  if (typeof candidate !== 'object' || candidate === null) {
    return false;
  }

  const mapper = candidate as { map?: unknown };

  return typeof mapper.map === 'function';
}
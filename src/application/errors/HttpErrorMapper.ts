// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { HttpErrorResponse } from '../models/HttpErrorResponse';
import { ErrorMapper } from '../ports/ErrorMapper';
import { DuplicateProductError } from '../../domain/errors/DuplicateProductError';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';

// Clasifica errores conocidos y nunca expone mensajes internos en un 500.
export class HttpErrorMapper implements ErrorMapper {
  map(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): map');
  }
}
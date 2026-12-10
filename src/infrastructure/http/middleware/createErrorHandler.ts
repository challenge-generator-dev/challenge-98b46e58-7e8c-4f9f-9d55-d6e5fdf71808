// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { ErrorMapper } from '../../../application/ports/ErrorMapper';

/**
 * El contrato de tipos del adaptador (ExpressHttpTypes) centraliza las firmas
 * HTTP; este middleware solo necesita la forma del manejador de errores.
 */
export type ErrorHandlerMiddleware = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => void;

// Único punto que escribe errores HTTP; la clasificación vive en el mapper.
export function createErrorHandler(
  mapper: ErrorMapper,
): ErrorHandlerMiddleware {
  throw new Error('TODO(reto): createErrorHandler');
}
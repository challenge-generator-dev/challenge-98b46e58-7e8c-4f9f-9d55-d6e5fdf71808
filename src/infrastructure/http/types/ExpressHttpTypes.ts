import type { NextFunction, Request, Response } from 'express';

/**
 * Alias compartidos para que adaptadores y pruebas hablen de HTTP sin
 * acoplar sus firmas a una implementación concreta de servidor.
 */
export type HttpRequest<
  Params extends Record<string, string> = Record<string, string>,
  ResponseBody = unknown,
  RequestBody = unknown,
  RequestQuery = Record<string, unknown>,
> = Request<Params, ResponseBody, RequestBody, RequestQuery>;

export type HttpResponse<ResponseBody = unknown> = Response<ResponseBody>;

export type HttpNextFunction = NextFunction;

export type HttpRequestHandler<
  Params extends Record<string, string> = Record<string, string>,
  ResponseBody = unknown,
  RequestBody = unknown,
  RequestQuery = Record<string, unknown>,
> = (
  request: HttpRequest<Params, ResponseBody, RequestBody, RequestQuery>,
  response: HttpResponse<ResponseBody>,
  next: HttpNextFunction,
) => void | Promise<void>;

/**
 * Agrupa las firmas HTTP compartidas bajo un único nombre para que los
 * adaptadores puedan referenciarlas sin depender de Express directamente.
 */
export type ExpressHttpTypes = {
  request: HttpRequest;
  response: HttpResponse;
  next: HttpNextFunction;
  handler: HttpRequestHandler;
};
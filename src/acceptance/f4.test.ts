import { NextFunction, Request, Response } from 'express';
import { HttpErrorMapper } from '../application/errors/HttpErrorMapper';
import { ErrorMapper } from '../application/ports/ErrorMapper';
import { DuplicateProductError } from '../domain/errors/DuplicateProductError';
import { ProductNotFoundError } from '../domain/errors/ProductNotFoundError';
import { ValidationError } from '../domain/errors/ValidationError';
import { createErrorHandler } from '../infrastructure/http/middleware/createErrorHandler';

interface FakeResponse {
  headersSent: boolean;
  statusCode: number;
  jsonBody: unknown;
  status(code: number): FakeResponse;
  json(payload: unknown): FakeResponse;
}

function createFakeResponse(headersSent = false): FakeResponse {
  return {
    headersSent,
    statusCode: 200,
    jsonBody: undefined,
    status(code: number) {
      this.statusCode = code;

      return this;
    },
    json(payload: unknown) {
      this.jsonBody = payload;

      return this;
    },
  };
}

function runMiddleware(
  mapper: ErrorMapper,
  error: unknown,
  headersSent = false,
) {
  const middleware = createErrorHandler(mapper);
  const response = createFakeResponse(headersSent);
  const next = jest.fn();

  middleware(
    error,
    {} as Request,
    response as unknown as Response,
    next as NextFunction,
  );

  return { response, next };
}

describe('HttpErrorMapper', () => {
  const mapper = new HttpErrorMapper();

  it('maps a validation failure to HTTP 400', () => {
    const details = [
      { field: 'price', message: 'Price must be greater than zero.' },
    ];

    const response = mapper.map(
      new ValidationError('The product data is invalid.', details),
    );

    expect(response.status).toBe(400);
    expect(response.body.details).toEqual(details);
    expect(JSON.stringify(response.body)).not.toContain('stack');
  });

  it('maps an unknown product to HTTP 404', () => {
    const response = mapper.map(new ProductNotFoundError('SKU-404'));

    expect(response.status).toBe(404);
    expect(response.body.error).toEqual(expect.any(String));
    expect(response.body.message).toEqual(expect.any(String));
  });

  it('maps a duplicate SKU to HTTP 409', () => {
    const response = mapper.map(new DuplicateProductError('SKU-001'));

    expect(response.status).toBe(409);
    expect(response.body.error).toEqual(expect.any(String));
    expect(response.body.message).toEqual(expect.any(String));
  });

  it('maps an unexpected failure to a safe HTTP 500', () => {
    const internal = new Error(
      'connect ECONNREFUSED postgres://catalog:secret@db:5432',
    );
    internal.stack =
      'Error: internal stack trace at /srv/app/database.ts:10:5';

    const response = mapper.map(internal);

    expect(response.status).toBe(500);
    expect(response.body.message).not.toContain('secret');
    expect(response.body).not.toHaveProperty('stack');
    expect(JSON.stringify(response)).not.toContain('internal stack trace');
  });
});

describe('createErrorHandler', () => {
  it('writes an HTTP 400 response for an invalid request body', () => {
    const validationError = new ValidationError(
      'The product data is invalid.',
      [{ field: 'sku', message: 'SKU is required.' }],
    );

    const { response, next } = runMiddleware(
      new HttpErrorMapper(),
      validationError,
    );

    expect(response.statusCode).toBe(400);
    expect(response.jsonBody).toMatchObject({
      error: 'VALIDATION_ERROR',
      details: [{ field: 'sku', message: 'SKU is required.' }],
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('writes an HTTP 404 response for an unknown product', () => {
    const { response, next } = runMiddleware(
      new HttpErrorMapper(),
      new ProductNotFoundError('SKU-404'),
    );

    expect(response.statusCode).toBe(404);
    expect(response.jsonBody).toMatchObject({
      error: 'PRODUCT_NOT_FOUND',
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('delegates when response headers have already been sent', () => {
    const map = jest.fn();
    const mapper = { map } as unknown as ErrorMapper;
    const original = new Error('boom');

    const { response, next } = runMiddleware(mapper, original, true);

    expect(next).toHaveBeenCalledWith(original);
    expect(map).not.toHaveBeenCalled();
    expect(response.statusCode).toBe(200);
    expect(response.jsonBody).toBeUndefined();
  });
});
import { NextFunction, Request, Response } from 'express';
import { CreateProductUseCase } from '../application/ports/CreateProductUseCase';
import { DuplicateProductError } from '../domain/errors/DuplicateProductError';
import { ProductNotFoundError } from '../domain/errors/ProductNotFoundError';
import { ProductController } from '../infrastructure/http/controllers/ProductController';
import { InMemoryProductRepository } from '../infrastructure/persistence/in-memory/InMemoryProductRepository';
import { Product, ProductInput } from '../domain/models/Product';
import { ProductRepository } from '../domain/ports/ProductRepository';

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    sku: 'A-001',
    name: 'Gaseosa',
    description: 'Bebida carbonatada',
    price: 25.5,
    category: 'Bebidas',
    stock: 4,
    ...overrides,
  };
}

function buildInput(overrides: Partial<ProductInput> = {}): ProductInput {
  return {
    sku: 'A-002',
    name: 'Agua mineral',
    description: 'Botella de 500 ml',
    price: 10,
    category: 'Bebidas',
    stock: 20,
    ...overrides,
  };
}

function asRepository(fake: unknown): ProductRepository {
  return fake as ProductRepository;
}

function asCreateProductUseCase(fake: unknown): CreateProductUseCase {
  return fake as CreateProductUseCase;
}

function buildRequest(overrides: Record<string, unknown> = {}): Request {
  return {
    body: {},
    params: {},
    ...overrides,
  } as unknown as Request;
}

interface FakeResponse {
  statusCode: number;
  body: unknown;
  status(code: number): FakeResponse;
  json(payload: unknown): FakeResponse;
}

function buildResponse(): FakeResponse {
  return {
    statusCode: 0,
    body: undefined,
    status(code: number): FakeResponse {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown): FakeResponse {
      this.body = payload;
      return this;
    },
  };
}

describe('InMemoryProductRepository', () => {
  it('lists the products held in memory', async () => {
    const first = buildProduct();
    const second = buildProduct({
      sku: 'A-002',
      name: 'Agua mineral',
      price: 10,
      stock: 20,
    });
    const repository = new InMemoryProductRepository([first, second]);

    await expect(repository.list()).resolves.toEqual([first, second]);
  });

  it('finds a product by SKU', async () => {
    const product = buildProduct();
    const repository = new InMemoryProductRepository([product]);

    await expect(repository.findBySku('A-001')).resolves.toEqual(product);
  });

  it('returns null for an unknown SKU', async () => {
    const repository = new InMemoryProductRepository([buildProduct()]);

    await expect(
      repository.findBySku('NO-EXISTE'),
    ).resolves.toBeNull();
  });

  it('rejects a duplicate SKU without replacing the stored product', async () => {
    const original = buildProduct();
    const repository = new InMemoryProductRepository([original]);
    const duplicate = buildProduct({
      name: 'Producto reemplazado',
      price: 99,
      stock: 1,
    });

    await expect(repository.save(duplicate)).rejects.toBeInstanceOf(
      DuplicateProductError,
    );

    await expect(repository.findBySku('A-001')).resolves.toEqual(original);
  });
});

describe('ProductController', () => {
  it('returns 200 and the catalog for GET products', async () => {
    const products = [
      buildProduct(),
      buildProduct({
        sku: 'A-002',
        name: 'Agua mineral',
        price: 10,
        stock: 20,
      }),
    ];
    const repository = {
      list: jest.fn().mockResolvedValue(products),
      findBySku: jest.fn(),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute: jest.fn() }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.list(
      buildRequest(),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual(products);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 200 and the product for an existing SKU', async () => {
    const product = buildProduct();
    const repository = {
      list: jest.fn(),
      findBySku: jest.fn().mockResolvedValue(product),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute: jest.fn() }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.getBySku(
      buildRequest({ params: { sku: 'A-001' } }),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(repository.findBySku).toHaveBeenCalledWith('A-001');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual(product);
    expect(next).not.toHaveBeenCalled();
  });

  it('forwards a not-found error for an unknown SKU', async () => {
    const repository = {
      list: jest.fn(),
      findBySku: jest.fn().mockResolvedValue(null),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute: jest.fn() }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.getBySku(
      buildRequest({ params: { sku: 'DESCONOCIDO' } }),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(next).toHaveBeenCalledTimes(1);

    const forwarded = next.mock.calls[0][0] as ProductNotFoundError;
    expect(forwarded).toBeInstanceOf(ProductNotFoundError);
    expect(forwarded.sku).toBe('DESCONOCIDO');
    expect(response.statusCode).toBe(0);
    expect(response.body).toBeUndefined();
  });

  it('returns 201 and the created product for a valid POST body', async () => {
    const rawBody = buildInput();
    const created = buildProduct({
      sku: 'A-002',
      name: 'Agua mineral',
      description: 'Botella de 500 ml',
      price: 10,
      stock: 20,
    });
    const execute = jest.fn().mockResolvedValue(created);
    const repository = {
      list: jest.fn(),
      findBySku: jest.fn(),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.create(
      buildRequest({ body: rawBody }),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(execute).toHaveBeenCalledWith(rawBody);
    expect(response.statusCode).toBe(201);
    expect(response.body).toEqual(created);
    expect(next).not.toHaveBeenCalled();
  });

  it('forwards a use-case failure without sending a success response', async () => {
    const failure = new Error('The product could not be created.');
    const execute = jest.fn().mockRejectedValue(failure);
    const repository = {
      list: jest.fn(),
      findBySku: jest.fn(),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.create(
      buildRequest({ body: buildInput() }),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(next).toHaveBeenCalledWith(failure);
    expect(response.statusCode).toBe(0);
    expect(response.body).toBeUndefined();
  });
});
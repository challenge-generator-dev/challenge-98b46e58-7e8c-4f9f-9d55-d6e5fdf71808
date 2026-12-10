// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response, Router } from 'express';
import { CreateProductUseCase } from '../../../application/ports/CreateProductUseCase';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { Product, ProductInput } from '../../../domain/models/Product';
import { ProductRepository } from '../../../domain/ports/ProductRepository';

// Adaptador de entrada: traduce HTTP a los puertos de aplicación y delega
// cualquier fallo al middleware centralizado mediante next.
export class ProductController {
  constructor(
    private readonly repository: ProductRepository,
    private readonly createProductUseCase: CreateProductUseCase,
  ) {}

  register(router: Router): void {
    router.get('/products', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });

    router.get('/products/:sku', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });

    router.post('/products', (req, res, next) => {
      throw new Error('TODO(reto): post');
    });
  }

  async list(
    _req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getBySku(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): getBySku');
  }

  async create(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): create');
  }
}
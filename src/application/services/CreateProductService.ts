// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CreateProductUseCase } from '../ports/CreateProductUseCase';
import { createProductBodySchema } from '../validation/createProductBodySchema';
import { DuplicateProductError } from '../../domain/errors/DuplicateProductError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { FieldError } from '../../domain/models/FieldError';
import {
  isSameProductName,
  Product,
  ProductInput,
} from '../../domain/models/Product';
import { ProductFactoryPort } from '../../domain/ports/ProductFactoryPort';
import { ProductRepository } from '../../domain/ports/ProductRepository';

// Orquesta la creación: valida el cuerpo, controla duplicados y persiste por puertos.
export class CreateProductService implements CreateProductUseCase {
  constructor(
    private readonly repository: ProductRepository,
    private readonly productFactory: ProductFactoryPort,
  ) {}

  async execute(body: unknown): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }

  private parseBody(body: unknown): ProductInput {
    throw new Error('TODO(reto): parseBody');
  }

  private toFieldError(
    path: ReadonlyArray<string | number>,
    message: string,
  ): FieldError {
    throw new Error('TODO(reto): toFieldError');
  }

  private async ensureSkuIsAvailable(sku: string): Promise<void> {
    throw new Error('TODO(reto): ensureSkuIsAvailable');
  }

  private async ensureNameIsAvailable(name: string): Promise<void> {
    throw new Error('TODO(reto): ensureNameIsAvailable');
  }
}
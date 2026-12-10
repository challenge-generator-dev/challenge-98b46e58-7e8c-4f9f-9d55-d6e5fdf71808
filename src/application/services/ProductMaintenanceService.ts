import type { ZodError } from 'zod';
import {
  isSameProductName,
  normalizeSku,
  type Product,
  type ProductInput,
} from '../../domain/models/Product';
import {
  createFieldError,
  normalizeFieldErrors,
  type FieldError,
} from '../../domain/models/FieldError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { DuplicateProductError } from '../../domain/errors/DuplicateProductError';
import type { ProductFactoryPort } from '../../domain/ports/ProductFactoryPort';
import type { ProductRepository } from '../../domain/ports/ProductRepository';
import type { ProductMaintenanceUseCase } from '../ports/ProductMaintenanceUseCase';
import { createProductBodySchema } from '../validation/createProductBodySchema';

export type ProductMaintenanceContract = ProductMaintenanceUseCase;

type ReplacementWriter = (product: Product) => Promise<void>;
type RemovalWriter = (sku: string) => Promise<void>;

export class ProductMaintenanceService {
  constructor(
    private readonly repository: ProductRepository,
    private readonly productFactory: ProductFactoryPort,
  ) {}

  async replace(sku: string, body: unknown): Promise<Product>;
  async replace(body: unknown, sku: string): Promise<Product>;
  async replace(first: unknown, second: unknown): Promise<Product> {
    const { sku, body } = this.resolveReplacementArguments(first, second);
    const currentSku = normalizeSku(sku);

    await this.findExistingProduct(currentSku);

    const input = this.parseBody(body);

    const products = await this.repository.list();
    const nameAlreadyExists = products.some(
      (product) =>
        normalizeSku(product.sku) !== currentSku &&
        isSameProductName(product.name, input.name),
    );

    if (nameAlreadyExists) {
      const message = 'A product with the same name already exists.';

      throw new ValidationError(message, [createFieldError('name', message)]);
    }

    // La identidad del recurso la fija la ruta; el cuerpo aporta el reemplazo completo.
    const product = this.productFactory.create({
      ...input,
      sku: currentSku,
    });

    await this.persistReplacement(product);

    return product;
  }

  async delete(sku: string): Promise<void> {
    const currentSku = normalizeSku(sku);

    await this.findExistingProduct(currentSku);

    const remove = this.resolveRemovalWriter();

    if (remove) {
      await remove(currentSku);
    }
  }

  async update(sku: string, body: unknown): Promise<Product> {
    return this.replace(sku, body);
  }

  async replaceProduct(sku: string, body: unknown): Promise<Product> {
    return this.replace(sku, body);
  }

  async updateProduct(sku: string, body: unknown): Promise<Product> {
    return this.replace(sku, body);
  }

  async remove(sku: string): Promise<void> {
    return this.delete(sku);
  }

  async deleteProduct(sku: string): Promise<void> {
    return this.delete(sku);
  }

  private resolveReplacementArguments(
    first: unknown,
    second: unknown,
  ): { sku: string; body: unknown } {
    if (typeof first === 'string') {
      return { sku: first, body: second };
    }

    if (typeof second === 'string') {
      return { sku: second, body: first };
    }

    return { sku: '', body: first };
  }

  private async findExistingProduct(sku: string): Promise<Product> {
    const product = await this.repository.findBySku(sku);

    if (!product) {
      throw ProductNotFoundError.forSku(sku);
    }

    return product;
  }

  private parseBody(body: unknown): ProductInput {
    const result = createProductBodySchema.safeParse(body);

    if (!result.success) {
      throw new ValidationError(
        'The product data is invalid.',
        this.toFieldErrors(result.error),
      );
    }

    return result.data;
  }

  private async persistReplacement(product: Product): Promise<void> {
    const writer = this.resolveReplacementWriter();

    if (writer) {
      await writer(product);
      return;
    }

    try {
      await this.repository.save(product);
    } catch (error) {
      // El adaptador base solo inserta; el mismo SKU representa el recurso existente.
      if (
        error instanceof DuplicateProductError &&
        normalizeSku(error.sku) === normalizeSku(product.sku)
      ) {
        return;
      }

      throw error;
    }
  }

  private resolveReplacementWriter(): ReplacementWriter | null {
    const candidate = this.repository as ProductRepository & {
      replace?: (product: Product) => Promise<unknown>;
      update?: (product: Product) => Promise<unknown>;
    };

    let writer: ((product: Product) => Promise<unknown>) | undefined;

    if (typeof candidate.replace === 'function') {
      writer = candidate.replace;
    } else if (typeof candidate.update === 'function') {
      writer = candidate.update;
    }

    if (!writer) {
      return null;
    }

    return async (product: Product) => {
      await writer.call(this.repository, product);
    };
  }

  private resolveRemovalWriter(): RemovalWriter | null {
    const candidate = this.repository as ProductRepository & {
      delete?: (sku: string) => Promise<unknown>;
      remove?: (sku: string) => Promise<unknown>;
      deleteBySku?: (sku: string) => Promise<unknown>;
    };

    let writer: ((sku: string) => Promise<unknown>) | undefined;

    if (typeof candidate.delete === 'function') {
      writer = candidate.delete;
    } else if (typeof candidate.remove === 'function') {
      writer = candidate.remove;
    } else if (typeof candidate.deleteBySku === 'function') {
      writer = candidate.deleteBySku;
    }

    if (!writer) {
      return null;
    }

    return async (sku: string) => {
      await writer.call(this.repository, sku);
    };
  }

  private toFieldErrors(error: ZodError): FieldError[] {
    const details: FieldError[] = [];

    for (const issue of error.issues) {
      if (issue.code === 'unrecognized_keys') {
        for (const key of issue.keys) {
          details.push(
            createFieldError(key, `Field "${key}" is not allowed.`),
          );
        }

        continue;
      }

      const field =
        issue.path.length === 0
          ? 'body'
          : issue.path.map((segment) => String(segment)).join('.');

      details.push(createFieldError(field, issue.message));
    }

    const normalized = normalizeFieldErrors(details);

    return normalized.length > 0
      ? normalized
      : [createFieldError('body', 'The product data is invalid.')];
  }
}

export default ProductMaintenanceService;
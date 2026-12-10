import { CreateProductService } from '../application/services/CreateProductService';
import { DuplicateProductError } from '../domain/errors/DuplicateProductError';
import { ValidationError } from '../domain/errors/ValidationError';
import { ProductFactory } from '../domain/factories/ProductFactory';
import { Product } from '../domain/models/Product';
import { ProductRepository } from '../domain/ports/ProductRepository';

const validBody = {
  sku: 'sku-001',
  name: 'Mechanical Keyboard',
  description: 'Hot-swappable mechanical keyboard',
  price: 129.9,
  category: 'Peripherals',
  stock: 10,
};

function createFakeRepository(seed: readonly Product[] = []) {
  const products = new Map<string, Product>(
    seed.map((product) => [product.sku, { ...product }]),
  );
  const savedProducts: Product[] = [];

  const repository = {
    async list(): Promise<Product[]> {
      return Array.from(products.values()).map((product) => ({ ...product }));
    },
    async findBySku(sku: string): Promise<Product | null> {
      const product = products.get(sku.trim().toUpperCase());

      return product ? { ...product } : null;
    },
    async save(product: Product): Promise<void> {
      savedProducts.push({ ...product });

      if (products.has(product.sku)) {
        throw new DuplicateProductError(product.sku);
      }

      products.set(product.sku, { ...product });
    },
  };

  return {
    repository: repository as unknown as ProductRepository,
    products,
    savedProducts,
  };
}

async function getRejection(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }

  throw new Error('Expected the use case to reject.');
}

describe('CreateProductService', () => {
  it('saves and returns a product for a valid body', async () => {
    const { repository, savedProducts } = createFakeRepository();
    const service = new CreateProductService(repository, new ProductFactory());

    const product = await service.execute(validBody);

    expect(savedProducts).toHaveLength(1);
    expect(savedProducts[0]).toEqual(product);
    expect(product.sku).toBe('SKU-001');
  });

  it('rejects a body with missing required fields', async () => {
    const { repository, savedProducts } = createFakeRepository();
    const service = new CreateProductService(repository, new ProductFactory());

    const error = await getRejection(
      service.execute({
        description: 'Missing sku and name',
        price: 50,
        category: 'Peripherals',
        stock: 2,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    const details = (error as ValidationError).details;
    expect(details.some((detail) => detail.field === 'sku')).toBe(true);
    expect(details.some((detail) => detail.field === 'name')).toBe(true);
    expect(savedProducts).toHaveLength(0);
  });

  it('rejects a body with invalid field types or values', async () => {
    const { repository, savedProducts } = createFakeRepository();
    const service = new CreateProductService(repository, new ProductFactory());

    const error = await getRejection(
      service.execute({
        ...validBody,
        price: '129.9',
        stock: -1,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    const details = (error as ValidationError).details;
    expect(details.some((detail) => detail.field === 'price')).toBe(true);
    expect(details.some((detail) => detail.field === 'stock')).toBe(true);
    expect(savedProducts).toHaveLength(0);
  });

  it('rejects a body with unknown fields', async () => {
    const { repository, savedProducts } = createFakeRepository();
    const service = new CreateProductService(repository, new ProductFactory());

    const error = await getRejection(
      service.execute({
        ...validBody,
        internalFlag: true,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    expect(savedProducts).toHaveLength(0);
  });

  it('propagates a duplicate SKU without overwriting the existing product', async () => {
    const existing: Product = {
      sku: 'SKU-001',
      name: 'Existing product',
      description: 'Already stored in the catalog',
      price: 10,
      category: 'Peripherals',
      stock: 5,
    };
    const { repository, products, savedProducts } = createFakeRepository([
      existing,
    ]);
    const service = new CreateProductService(repository, new ProductFactory());

    const error = await getRejection(
      service.execute({
        ...validBody,
        name: 'A different product name',
      }),
    );

    expect(error).toBeInstanceOf(DuplicateProductError);
    expect(products.get('SKU-001')).toEqual(existing);
    expect(savedProducts).toHaveLength(0);
  });
});
import { Product, ProductInput } from '../models/Product';

// Puerto síncrono: los casos de uso entregan el DTO y reciben un producto listo para persistir.
export interface ProductFactoryPort {
  create(input: ProductInput): Product;
}

export const PRODUCT_FACTORY_PORT = Symbol.for(
  'catalog.product-factory-port',
);

export function isProductFactoryPort(
  candidate: unknown,
): candidate is ProductFactoryPort {
  if (typeof candidate !== 'object' || candidate === null) {
    return false;
  }

  const factory = candidate as { create?: unknown };

  return typeof factory.create === 'function';
}

export function createProductThroughFactory(
  factory: ProductFactoryPort,
  input: ProductInput,
): Product {
  if (!isProductFactoryPort(factory)) {
    throw new TypeError('A valid product factory is required.');
  }

  return factory.create(input);
}
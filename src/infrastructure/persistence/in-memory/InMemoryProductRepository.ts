// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductError } from '../../../domain/errors/DuplicateProductError';
import {
  Product,
  cloneProduct,
} from '../../../domain/models/Product';
import { ProductRepository } from '../../../domain/ports/ProductRepository';

// El adaptador aísla el almacenamiento volátil detrás del puerto de dominio y
// nunca entrega referencias a los objetos que conserva internamente.
export class InMemoryProductRepository implements ProductRepository {
  private readonly products: Map<string, Product>;

  constructor(seed: readonly Product[] = []) {
    this.products = new Map<string, Product>();

    for (const product of seed) {
      if (this.products.has(product.sku)) {
        throw new DuplicateProductError(product.sku);
      }

      this.products.set(product.sku, cloneProduct(product));
    }
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async findBySku(sku: string): Promise<Product | null> {
    throw new Error('TODO(reto): findBySku');
  }

  async save(product: Product): Promise<void> {
    throw new Error('TODO(reto): save');
  }
}
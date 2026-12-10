import { Product } from '../models/Product';

// Puerto de salida: el dominio define el contrato y la infraestructura aporta la persistencia.
export interface ProductRepository {
  list(): Promise<Product[]>;
  findBySku(sku: string): Promise<Product | null>;
  save(product: Product): Promise<void>;
}
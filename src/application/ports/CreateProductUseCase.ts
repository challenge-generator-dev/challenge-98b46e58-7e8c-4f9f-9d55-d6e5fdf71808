import { Product } from '../../domain/models/Product';

// Puerto de entrada para validar, construir y persistir un producto desde un cuerpo no confiable.
export interface CreateProductUseCase {
  execute(body: unknown): Promise<Product>;
}
import { Product, ProductInput } from '../../domain/models/Product';

// Puerto de entrada para las operaciones de mantenimiento del catálogo.
// El reemplazo recibe el SKU de la ruta y el estado completo que debe conservar el producto.
export interface ProductMaintenanceUseCase {
  replace(sku: string, input: ProductInput): Promise<Product>;
  remove(sku: string): Promise<void>;
}

export const PRODUCT_MAINTENANCE_USE_CASE = Symbol.for(
  'catalog.product-maintenance-use-case',
);

export function isProductMaintenanceUseCase(
  candidate: unknown,
): candidate is ProductMaintenanceUseCase {
  if (typeof candidate !== 'object' || candidate === null) {
    return false;
  }

  const useCase = candidate as {
    replace?: unknown;
    remove?: unknown;
  };

  return (
    typeof useCase.replace === 'function' &&
    typeof useCase.remove === 'function'
  );
}
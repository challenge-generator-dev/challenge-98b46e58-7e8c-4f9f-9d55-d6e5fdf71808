export const DUPLICATE_PRODUCT_ERROR_CODE = 'DUPLICATE_PRODUCT';

// El conflicto se limita al SKU; la unicidad del nombre se comunica como error de validación.
export class DuplicateProductError extends Error {
  readonly code = DUPLICATE_PRODUCT_ERROR_CODE;
  readonly status = 409;
  readonly statusCode = 409;
  readonly httpStatus = 409;
  readonly resource = 'Product';
  readonly sku: string;

  constructor(sku: string, message?: string) {
    const normalizedSku = sku.trim().toUpperCase();
    const fallbackMessage =
      normalizedSku.length > 0
        ? `A product with SKU "${normalizedSku}" already exists.`
        : 'A product with the provided SKU already exists.';
    const safeMessage = message?.trim();

    super(
      safeMessage !== undefined && safeMessage.length > 0
        ? safeMessage
        : fallbackMessage,
    );

    Object.setPrototypeOf(this, new.target.prototype);

    this.name = 'DuplicateProductError';
    this.sku = normalizedSku;
  }

  static forSku(sku: string): DuplicateProductError {
    return new DuplicateProductError(sku);
  }

  toJSON(): {
    error: string;
    message: string;
    sku: string;
  } {
    return {
      error: this.code,
      message: this.message,
      sku: this.sku,
    };
  }
}
export const PRODUCT_NOT_FOUND_ERROR_CODE = 'PRODUCT_NOT_FOUND';

// Conserva el SKU como dato estructurado para que el adaptador HTTP construya una respuesta segura.
export class ProductNotFoundError extends Error {
  readonly code = PRODUCT_NOT_FOUND_ERROR_CODE;
  readonly status = 404;
  readonly statusCode = 404;
  readonly httpStatus = 404;
  readonly resource = 'Product';
  readonly sku: string;

  constructor(sku: string, message?: string) {
    const normalizedSku = sku.trim().toUpperCase();
    const fallbackMessage =
      normalizedSku.length > 0
        ? `No product was found for SKU "${normalizedSku}".`
        : 'The requested product was not found.';
    const safeMessage = message?.trim();

    super(
      safeMessage !== undefined && safeMessage.length > 0
        ? safeMessage
        : fallbackMessage,
    );

    Object.setPrototypeOf(this, new.target.prototype);

    this.name = 'ProductNotFoundError';
    this.sku = normalizedSku;
  }

  static forSku(sku: string): ProductNotFoundError {
    return new ProductNotFoundError(sku);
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
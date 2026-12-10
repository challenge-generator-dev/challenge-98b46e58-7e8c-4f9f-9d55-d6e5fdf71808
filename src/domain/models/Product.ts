import { ValidationError } from '../errors/ValidationError';
import { FieldError } from './FieldError';

// El DTO conserva la forma del contrato HTTP; Product representa el estado válido del catálogo.
export interface ProductInput {
  sku: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
}

export interface Product {
  sku: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
}

export type ProductField = keyof ProductInput;

export const PRODUCT_FIELDS: readonly ProductField[] = [
  'sku',
  'name',
  'description',
  'price',
  'category',
  'stock',
];

export function normalizeSku(sku: string): string {
  return sku.trim().toUpperCase();
}

export function normalizeProductName(name: string): string {
  return name.trim();
}

export function normalizeProductNameForComparison(name: string): string {
  return normalizeProductName(name).toLowerCase();
}

export function isSameProductName(left: string, right: string): boolean {
  return (
    normalizeProductNameForComparison(left) ===
    normalizeProductNameForComparison(right)
  );
}

export function validateProductInput(input: ProductInput): FieldError[] {
  const errors: FieldError[] = [];
  const requiredTextFields: ReadonlyArray<{
    field: ProductField;
    label: string;
    value: unknown;
  }> = [
    { field: 'sku', label: 'SKU', value: input.sku },
    { field: 'name', label: 'Name', value: input.name },
    { field: 'description', label: 'Description', value: input.description },
    { field: 'category', label: 'Category', value: input.category },
  ];

  for (const { field, label, value } of requiredTextFields) {
    if (typeof value !== 'string' || value.trim().length === 0) {
      errors.push({
        field,
        message: `${label} is required and must be a non-empty string.`,
      });
    }
  }

  if (
    typeof input.price !== 'number' ||
    !Number.isFinite(input.price) ||
    input.price < 0
  ) {
    errors.push({
      field: 'price',
      message: 'Price must be a finite number greater than or equal to zero.',
    });
  }

  if (
    typeof input.stock !== 'number' ||
    !Number.isInteger(input.stock) ||
    input.stock < 0
  ) {
    errors.push({
      field: 'stock',
      message: 'Stock must be an integer greater than or equal to zero.',
    });
  }

  return errors;
}

export function assertValidProductInput(input: ProductInput): void {
  const details = validateProductInput(input);

  if (details.length > 0) {
    throw new ValidationError('The product data is invalid.', details);
  }
}

export function toProduct(input: ProductInput): Product {
  assertValidProductInput(input);

  return {
    sku: normalizeSku(input.sku),
    name: normalizeProductName(input.name),
    description: input.description.trim(),
    price: input.price,
    category: input.category.trim(),
    stock: input.stock,
  };
}

export function cloneProduct(product: Product): Product {
  return {
    sku: product.sku,
    name: product.name,
    description: product.description,
    price: product.price,
    category: product.category,
    stock: product.stock,
  };
}

export function cloneProductInput(input: ProductInput): ProductInput {
  return {
    sku: input.sku,
    name: input.name,
    description: input.description,
    price: input.price,
    category: input.category,
    stock: input.stock,
  };
}
import { ValidationError } from '../domain/errors/ValidationError';
import { ProductFactory } from '../domain/factories/ProductFactory';
import { ProductInput } from '../domain/models/Product';

function buildInput(overrides: Partial<ProductInput> = {}): ProductInput {
  return {
    sku: ' a-001 ',
    name: '  Gaseosa  ',
    description: '  Bebida carbonatada  ',
    price: 25.5,
    category: '  Bebidas  ',
    stock: 4,
    ...overrides,
  };
}

function expectInvalidField(
  action: () => unknown,
  expectedField: string,
): void {
  let thrown: unknown;

  try {
    action();
  } catch (error) {
    thrown = error;
  }

  expect(thrown).toBeInstanceOf(ValidationError);

  const validationError = thrown as ValidationError;
  expect(
    validationError.details.some(
      (detail) => detail.field === expectedField,
    ),
  ).toBe(true);
}

describe('ProductFactory', () => {
  const factory = new ProductFactory();

  it('creates a normalized product from valid attributes', () => {
    const product = factory.create(buildInput());

    expect(product).toEqual({
      sku: 'A-001',
      name: 'Gaseosa',
      description: 'Bebida carbonatada',
      price: 25.5,
      category: 'Bebidas',
      stock: 4,
    });
  });

  it('rejects a blank product name', () => {
    const input = buildInput({ name: '   ' });

    expectInvalidField(() => factory.create(input), 'name');
  });

  it('rejects a non-positive price', () => {
    const input = buildInput({ price: 0 });

    expectInvalidField(() => factory.create(input), 'price');
  });

  it('rejects a fractional stock quantity', () => {
    const input = buildInput({ stock: 1.5 });

    expectInvalidField(() => factory.create(input), 'stock');
  });
});
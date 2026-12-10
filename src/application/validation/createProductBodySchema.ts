import { z } from 'zod';

const requiredText = (label: string) => {
  const message = `${label} is required and must be a non-empty string.`;

  return z
    .string({
      required_error: message,
      invalid_type_error: message,
    })
    .trim()
    .min(1, message);
};

const priceSchema = z
  .number({
    required_error: 'Price must be a finite number greater than or equal to zero.',
    invalid_type_error:
      'Price must be a finite number greater than or equal to zero.',
  })
  .finite('Price must be a finite number greater than or equal to zero.')
  .nonnegative('Price must be a finite number greater than or equal to zero.');

const stockSchema = z
  .number({
    required_error: 'Stock must be an integer greater than or equal to zero.',
    invalid_type_error: 'Stock must be an integer greater than or equal to zero.',
  })
  .int('Stock must be an integer greater than or equal to zero.')
  .nonnegative('Stock must be an integer greater than or equal to zero.');

// El contrato es cerrado: cualquier propiedad ajena al catálogo se rechaza.
export const createProductBodySchema = z
  .object(
    {
      sku: requiredText('SKU'),
      name: requiredText('Name'),
      description: requiredText('Description'),
      price: priceSchema,
      category: requiredText('Category'),
      stock: stockSchema,
    },
    {
      required_error: 'Request body is required.',
      invalid_type_error: 'Request body must be a JSON object.',
    },
  )
  .strict();

export type CreateProductBody = z.infer<typeof createProductBodySchema>;
export type CreateProductBodyInput = z.input<typeof createProductBodySchema>;

export default createProductBodySchema;
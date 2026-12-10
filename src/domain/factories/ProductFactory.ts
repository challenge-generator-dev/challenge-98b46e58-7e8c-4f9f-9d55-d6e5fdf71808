// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from '../errors/ValidationError';
import { FieldError } from '../models/FieldError';
import {
  Product,
  ProductInput,
  assertValidProductInput,
  normalizeSku,
} from '../models/Product';
import { ProductFactoryPort } from '../ports/ProductFactoryPort';

// La fábrica concentra la normalización y los invariantes para que ningún
// adaptador construya productos inválidos ni repita estas reglas.
export class ProductFactory implements ProductFactoryPort {
  create(input: ProductInput): Product {
    throw new Error('TODO(reto): create');
  }
}
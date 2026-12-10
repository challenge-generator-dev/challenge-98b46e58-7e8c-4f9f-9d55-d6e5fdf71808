import express, { type Express } from 'express';
import { HttpErrorMapper } from './application/errors/HttpErrorMapper';
import { CreateProductService } from './application/services/CreateProductService';
import { ProductMaintenanceService } from './application/services/ProductMaintenanceService';
import { ProductFactory } from './domain/factories/ProductFactory';
import type { Product } from './domain/models/Product';
import { ProductController } from './infrastructure/http/controllers/ProductController';
import { ProductMaintenanceController } from './infrastructure/http/controllers/ProductMaintenanceController';
import { createErrorHandler } from './infrastructure/http/middleware/createErrorHandler';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory/InMemoryProductRepository';

// La semilla usa directamente el contrato Product para que importar o arrancar
// la aplicación no dependa de ejecutar lógica de los casos de uso.
export const SEED_PRODUCTS: readonly Product[] = [
  {
    sku: 'SKU-001',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with a USB receiver.',
    price: 24.99,
    category: 'Accessories',
    stock: 25,
  },
  {
    sku: 'SKU-002',
    name: 'Mechanical Keyboard',
    description: 'Compact mechanical keyboard with tactile switches.',
    price: 79.5,
    category: 'Accessories',
    stock: 12,
  },
  {
    sku: 'SKU-003',
    name: 'USB-C Hub',
    description: 'USB-C hub with HDMI, Ethernet and three USB-A ports.',
    price: 39.99,
    category: 'Connectivity',
    stock: 8,
  },
];

// Composition root: es el único lugar que conoce las implementaciones concretas
// y conecta los adaptadores HTTP con los puertos de aplicación y dominio.
// La construcción de productos, la validación y el control de duplicados viven
// en sus piezas dueñas; aquí solo se ensamblan.
export function createApp(): Express {
  const app = express();
  const router = express.Router();

  const productRepository = new InMemoryProductRepository(SEED_PRODUCTS);
  const errorMapper = new HttpErrorMapper();

  const createProductUseCase = new CreateProductService(
    productRepository,
    new ProductFactory(),
  );
  const productMaintenanceUseCase = new ProductMaintenanceService(
    productRepository,
    new ProductFactory(),
  );

  const productMaintenanceController = new ProductMaintenanceController(
    productMaintenanceUseCase,
  );

  app.disable('x-powered-by');
  app.use(express.json());

  new ProductController(productRepository, createProductUseCase).register(router);
  productMaintenanceController.register(router);

  app.use(router);

  // Debe registrarse después de las rutas para capturar tanto errores de
  // validación como fallos inesperados sin exponer detalles internos.
  app.use(createErrorHandler(errorMapper));

  return app;
}

export default createApp;
import { NextFunction, Request, Response, Router } from 'express';

import { ProductMaintenanceUseCase } from '../../../application/ports/ProductMaintenanceUseCase';
import { Product } from '../../../domain/models/Product';
import * as ExpressHttpTypes from '../types/ExpressHttpTypes';

// El adaptador referencia el módulo compartido de tipos HTTP para mantener
// alineada su superficie con el resto de controladores de la capa.
type SharedHttpTypesModule = typeof ExpressHttpTypes;

type ReplaceOperation = (sku: string, body: unknown) => Promise<Product>;
type DeleteOperation = (sku: string) => Promise<void>;

interface ProductMaintenanceOperations {
  replaceProduct?: ReplaceOperation;
  replace?: ReplaceOperation;
  update?: ReplaceOperation;
  deleteProduct?: DeleteOperation;
  remove?: DeleteOperation;
  delete?: DeleteOperation;
}

const REPLACE_OPERATION_NAMES = [
  'replaceProduct',
  'replace',
  'update',
] as const;
const DELETE_OPERATION_NAMES = [
  'deleteProduct',
  'remove',
  'delete',
] as const;

// Resuelve la operación del puerto en un único punto para que los handlers
// HTTP permanezcan libres de cualquier decisión de negocio.
function resolveOperation<T>(
  useCase: unknown,
  candidates: readonly string[],
  operationName: string,
): T {
  const source = useCase as Record<string, unknown>;

  for (const candidate of candidates) {
    const operation = source[candidate];

    if (typeof operation === 'function') {
      return (operation as (...args: unknown[]) => unknown).bind(useCase) as T;
    }
  }

  throw new Error(
    'ProductMaintenanceUseCase does not expose the ' +
      operationName +
      ' operation.',
  );
}

export class ProductMaintenanceController {
  private readonly httpTypes: SharedHttpTypesModule = ExpressHttpTypes;
  private replaceOperation?: ReplaceOperation;
  private deleteOperation?: DeleteOperation;

  constructor(
    private readonly maintenanceUseCase: ProductMaintenanceUseCase,
  ) {}

  register(router: Router): void {
    router.put('/products/:sku', this.replace);
    router.delete('/products/:sku', this.remove);
  }

  readonly replace = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const product = await this.resolveReplaceOperation()(
        req.params.sku,
        req.body as unknown,
      );

      res.status(200).json(product);
    } catch (error) {
      next(error);
    }
  };

  readonly remove = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      await this.resolveDeleteOperation()(req.params.sku);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };

  readonly replaceProduct = this.replace;
  readonly deleteProduct = this.remove;

  private resolveReplaceOperation(): ReplaceOperation {
    if (this.replaceOperation === undefined) {
      this.replaceOperation = resolveOperation<ReplaceOperation>(
        this.maintenanceUseCase,
        REPLACE_OPERATION_NAMES,
        'replaceProduct',
      );
    }

    return this.replaceOperation;
  }

  private resolveDeleteOperation(): DeleteOperation {
    if (this.deleteOperation === undefined) {
      this.deleteOperation = resolveOperation<DeleteOperation>(
        this.maintenanceUseCase,
        DELETE_OPERATION_NAMES,
        'deleteProduct',
      );
    }

    return this.deleteOperation;
  }
}
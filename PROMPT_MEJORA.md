# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/domain/factories/ProductFactory.ts` — La pieza p1 (Product domain modeling and invariant validation, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/in-memory/InMemoryProductRepository.ts` — La pieza p2 (Repository implementation with in-memory persistence, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/ProductController.ts` — La pieza p3 (Express REST endpoint adaptation, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/CreateProductService.ts` — La pieza p4 (Zod request-body validation and application orchestration, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/errors/HttpErrorMapper.ts` — La pieza p5 (Centralized HTTP error classification and safe response mapping, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middleware/createErrorHandler.ts` — La pieza p6 (Express centralized error middleware, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L1

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l1
- Tipo: practical
- Título: Exposición del catálogo de productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición del modelo de producto — objetivo: Definir el modelo de producto con sus atributos y validaciones. — entregable (NO resolver): Modelo de producto con validaciones.
- Fase 2: Creación de endpoints REST — objetivo: Crear endpoints REST para exponer el catálogo de productos. — entregable (NO resolver): Endpoints REST para exponer el catálogo de productos.
- Fase 3: Validación del cuerpo de las solicitudes — objetivo: Validar el cuerpo de las solicitudes con Zod 3. — entregable (NO resolver): Validación del cuerpo de las solicitudes con Zod 3.
- Fase 4: Manejo centralizado de errores — objetivo: Implementar un manejo centralizado de errores. — entregable (NO resolver): Manejo centralizado de errores.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "ts-node": "10.9.2",
    "zod": "3.25.76"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/Product.ts ===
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

// === ARCHIVO: src/domain/models/FieldError.ts ===
// Estructura pública mínima para reportar validaciones sin filtrar objetos internos.
export interface FieldError {
  field: string;
  message: string;
}

export function createFieldError(field: string, message: string): FieldError {
  const normalizedField = field.trim();
  const normalizedMessage = message.trim();

  return {
    field: normalizedField.length > 0 ? normalizedField : 'body',
    message:
      normalizedMessage.length > 0
        ? normalizedMessage
        : 'The provided value is invalid.',
  };
}

export function isFieldError(value: unknown): value is FieldError {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.field === 'string' &&
    typeof candidate.message === 'string'
  );
}

export function normalizeFieldErrors(
  errors: readonly FieldError[],
): FieldError[] {
  const normalized: FieldError[] = [];
  const seen = new Set<string>();

  for (const error of errors) {
    if (!isFieldError(error)) {
      continue;
    }

    const field = error.field.trim();
    const message = error.message.trim();

    if (field.length === 0 || message.length === 0) {
      continue;
    }

    const key = `${field}\u0000${message}`;

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    normalized.push({ field, message });
  }

  return normalized;
}

export function hasFieldError(
  errors: readonly FieldError[],
  field: string,
): boolean {
  const expectedField = field.trim();

  return errors.some((error) => error.field.trim() === expectedField);
}

// === ARCHIVO: src/domain/errors/ValidationError.ts ===
import { FieldError, normalizeFieldErrors } from '../models/FieldError';

export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';

// Error de dominio para entradas inválidas; los adaptadores deciden cómo serializarlo.
export class ValidationError extends Error {
  readonly code = VALIDATION_ERROR_CODE;
  readonly status = 400;
  readonly statusCode = 400;
  readonly httpStatus = 400;
  readonly details: FieldError[];

  constructor(message: string, details?: readonly FieldError[]);
  constructor(details: readonly FieldError[], message?: string);
  constructor(
    messageOrDetails: string | readonly FieldError[],
    detailsOrMessage: readonly FieldError[] | string = [],
  ) {
    const resolvedMessage =
      typeof messageOrDetails === 'string'
        ? messageOrDetails
        : typeof detailsOrMessage === 'string'
          ? detailsOrMessage
          : 'The provided data is invalid.';
    const resolvedDetails =
      typeof messageOrDetails === 'string'
        ? typeof detailsOrMessage === 'string'
          ? []
          : detailsOrMessage
        : messageOrDetails;
    const safeMessage = resolvedMessage.trim();

    super(
      safeMessage.length > 0
        ? safeMessage
        : 'The provided data is invalid.',
    );

    Object.setPrototypeOf(this, new.target.prototype);

    this.name = 'ValidationError';
    this.details = normalizeFieldErrors(resolvedDetails);
  }

  static fromFieldErrors(
    details: readonly FieldError[],
    message = 'The provided data is invalid.',
  ): ValidationError {
    return new ValidationError(message, details);
  }

  hasFieldErrors(): boolean {
    return this.details.length > 0;
  }

  getDetailsForField(field: string): FieldError[] {
    const expectedField = field.trim();

    return this.details.filter((detail) => detail.field === expectedField);
  }

  toJSON(): {
    error: string;
    message: string;
    details?: FieldError[];
  } {
    const body: {
      error: string;
      message: string;
      details?: FieldError[];
    } = {
      error: this.code,
      message: this.message,
    };

    if (this.details.length > 0) {
      body.details = this.details.map((detail) => ({ ...detail }));
    }

    return body;
  }
}

// === ARCHIVO: src/domain/errors/ProductNotFoundError.ts ===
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

// === ARCHIVO: src/domain/errors/DuplicateProductError.ts ===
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

// === ARCHIVO: src/domain/ports/ProductFactoryPort.ts ===
import { Product, ProductInput } from '../models/Product';

// Puerto síncrono: los casos de uso entregan el DTO y reciben un producto listo para persistir.
export interface ProductFactoryPort {
  create(input: ProductInput): Product;
}

export const PRODUCT_FACTORY_PORT = Symbol.for(
  'catalog.product-factory-port',
);

export function isProductFactoryPort(
  candidate: unknown,
): candidate is ProductFactoryPort {
  if (typeof candidate !== 'object' || candidate === null) {
    return false;
  }

  const factory = candidate as { create?: unknown };

  return typeof factory.create === 'function';
}

export function createProductThroughFactory(
  factory: ProductFactoryPort,
  input: ProductInput,
): Product {
  if (!isProductFactoryPort(factory)) {
    throw new TypeError('A valid product factory is required.');
  }

  return factory.create(input);
}

// === ARCHIVO: src/domain/factories/ProductFactory.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/in-memory/InMemoryProductRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductError } from '../../../domain/errors/DuplicateProductError';
import {
  Product,
  cloneProduct,
} from '../../../domain/models/Product';
import { ProductRepository } from '../../../domain/ports/ProductRepository';

// El adaptador aísla el almacenamiento volátil detrás del puerto de dominio y
// nunca entrega referencias a los objetos que conserva internamente.
export class InMemoryProductRepository implements ProductRepository {
  private readonly products: Map<string, Product>;

  constructor(seed: readonly Product[] = []) {
    this.products = new Map<string, Product>();

    for (const product of seed) {
      if (this.products.has(product.sku)) {
        throw new DuplicateProductError(product.sku);
      }

      this.products.set(product.sku, cloneProduct(product));
    }
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async findBySku(sku: string): Promise<Product | null> {
    throw new Error('TODO(reto): findBySku');
  }

  async save(product: Product): Promise<void> {
    throw new Error('TODO(reto): save');
  }
}

// === ARCHIVO: src/infrastructure/http/controllers/ProductController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response, Router } from 'express';
import { CreateProductUseCase } from '../../../application/ports/CreateProductUseCase';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { Product, ProductInput } from '../../../domain/models/Product';
import { ProductRepository } from '../../../domain/ports/ProductRepository';

// Adaptador de entrada: traduce HTTP a los puertos de aplicación y delega
// cualquier fallo al middleware centralizado mediante next.
export class ProductController {
  constructor(
    private readonly repository: ProductRepository,
    private readonly createProductUseCase: CreateProductUseCase,
  ) {}

  register(router: Router): void {
    router.get('/products', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });

    router.get('/products/:sku', (req, res, next) => {
      throw new Error('TODO(reto): get');
    });

    router.post('/products', (req, res, next) => {
      throw new Error('TODO(reto): post');
    });
  }

  async list(
    _req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getBySku(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): getBySku');
  }

  async create(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): create');
  }
}

// === ARCHIVO: src/application/services/CreateProductService.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CreateProductUseCase } from '../ports/CreateProductUseCase';
import { createProductBodySchema } from '../validation/createProductBodySchema';
import { DuplicateProductError } from '../../domain/errors/DuplicateProductError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { FieldError } from '../../domain/models/FieldError';
import {
  isSameProductName,
  Product,
  ProductInput,
} from '../../domain/models/Product';
import { ProductFactoryPort } from '../../domain/ports/ProductFactoryPort';
import { ProductRepository } from '../../domain/ports/ProductRepository';

// Orquesta la creación: valida el cuerpo, controla duplicados y persiste por puertos.
export class CreateProductService implements CreateProductUseCase {
  constructor(
    private readonly repository: ProductRepository,
    private readonly productFactory: ProductFactoryPort,
  ) {}

  async execute(body: unknown): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }

  private parseBody(body: unknown): ProductInput {
    throw new Error('TODO(reto): parseBody');
  }

  private toFieldError(
    path: ReadonlyArray<string | number>,
    message: string,
  ): FieldError {
    throw new Error('TODO(reto): toFieldError');
  }

  private async ensureSkuIsAvailable(sku: string): Promise<void> {
    throw new Error('TODO(reto): ensureSkuIsAvailable');
  }

  private async ensureNameIsAvailable(name: string): Promise<void> {
    throw new Error('TODO(reto): ensureNameIsAvailable');
  }
}

// === ARCHIVO: src/application/errors/HttpErrorMapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { HttpErrorResponse } from '../models/HttpErrorResponse';
import { ErrorMapper } from '../ports/ErrorMapper';
import { DuplicateProductError } from '../../domain/errors/DuplicateProductError';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';

// Clasifica errores conocidos y nunca expone mensajes internos en un 500.
export class HttpErrorMapper implements ErrorMapper {
  map(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): map');
  }
}

// === ARCHIVO: src/infrastructure/http/middleware/createErrorHandler.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { ErrorMapper } from '../../../application/ports/ErrorMapper';

/**
 * El contrato de tipos del adaptador (ExpressHttpTypes) centraliza las firmas
 * HTTP; este middleware solo necesita la forma del manejador de errores.
 */
export type ErrorHandlerMiddleware = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => void;

// Único punto que escribe errores HTTP; la clasificación vive en el mapper.
export function createErrorHandler(
  mapper: ErrorMapper,
): ErrorHandlerMiddleware {
  throw new Error('TODO(reto): createErrorHandler');
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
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

// === ARCHIVO: src/acceptance/f2.test.ts ===
import { NextFunction, Request, Response } from 'express';
import { CreateProductUseCase } from '../application/ports/CreateProductUseCase';
import { DuplicateProductError } from '../domain/errors/DuplicateProductError';
import { ProductNotFoundError } from '../domain/errors/ProductNotFoundError';
import { ProductController } from '../infrastructure/http/controllers/ProductController';
import { InMemoryProductRepository } from '../infrastructure/persistence/in-memory/InMemoryProductRepository';
import { Product, ProductInput } from '../domain/models/Product';
import { ProductRepository } from '../domain/ports/ProductRepository';

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    sku: 'A-001',
    name: 'Gaseosa',
    description: 'Bebida carbonatada',
    price: 25.5,
    category: 'Bebidas',
    stock: 4,
    ...overrides,
  };
}

function buildInput(overrides: Partial<ProductInput> = {}): ProductInput {
  return {
    sku: 'A-002',
    name: 'Agua mineral',
    description: 'Botella de 500 ml',
    price: 10,
    category: 'Bebidas',
    stock: 20,
    ...overrides,
  };
}

function asRepository(fake: unknown): ProductRepository {
  return fake as ProductRepository;
}

function asCreateProductUseCase(fake: unknown): CreateProductUseCase {
  return fake as CreateProductUseCase;
}

function buildRequest(overrides: Record<string, unknown> = {}): Request {
  return {
    body: {},
    params: {},
    ...overrides,
  } as unknown as Request;
}

interface FakeResponse {
  statusCode: number;
  body: unknown;
  status(code: number): FakeResponse;
  json(payload: unknown): FakeResponse;
}

function buildResponse(): FakeResponse {
  return {
    statusCode: 0,
    body: undefined,
    status(code: number): FakeResponse {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown): FakeResponse {
      this.body = payload;
      return this;
    },
  };
}

describe('InMemoryProductRepository', () => {
  it('lists the products held in memory', async () => {
    const first = buildProduct();
    const second = buildProduct({
      sku: 'A-002',
      name: 'Agua mineral',
      price: 10,
      stock: 20,
    });
    const repository = new InMemoryProductRepository([first, second]);

    await expect(repository.list()).resolves.toEqual([first, second]);
  });

  it('finds a product by SKU', async () => {
    const product = buildProduct();
    const repository = new InMemoryProductRepository([product]);

    await expect(repository.findBySku('A-001')).resolves.toEqual(product);
  });

  it('returns null for an unknown SKU', async () => {
    const repository = new InMemoryProductRepository([buildProduct()]);

    await expect(
      repository.findBySku('NO-EXISTE'),
    ).resolves.toBeNull();
  });

  it('rejects a duplicate SKU without replacing the stored product', async () => {
    const original = buildProduct();
    const repository = new InMemoryProductRepository([original]);
    const duplicate = buildProduct({
      name: 'Producto reemplazado',
      price: 99,
      stock: 1,
    });

    await expect(repository.save(duplicate)).rejects.toBeInstanceOf(
      DuplicateProductError,
    );

    await expect(repository.findBySku('A-001')).resolves.toEqual(original);
  });
});

describe('ProductController', () => {
  it('returns 200 and the catalog for GET products', async () => {
    const products = [
      buildProduct(),
      buildProduct({
        sku: 'A-002',
        name: 'Agua mineral',
        price: 10,
        stock: 20,
      }),
    ];
    const repository = {
      list: jest.fn().mockResolvedValue(products),
      findBySku: jest.fn(),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute: jest.fn() }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.list(
      buildRequest(),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual(products);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 200 and the product for an existing SKU', async () => {
    const product = buildProduct();
    const repository = {
      list: jest.fn(),
      findBySku: jest.fn().mockResolvedValue(product),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute: jest.fn() }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.getBySku(
      buildRequest({ params: { sku: 'A-001' } }),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(repository.findBySku).toHaveBeenCalledWith('A-001');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual(product);
    expect(next).not.toHaveBeenCalled();
  });

  it('forwards a not-found error for an unknown SKU', async () => {
    const repository = {
      list: jest.fn(),
      findBySku: jest.fn().mockResolvedValue(null),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute: jest.fn() }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.getBySku(
      buildRequest({ params: { sku: 'DESCONOCIDO' } }),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(next).toHaveBeenCalledTimes(1);

    const forwarded = next.mock.calls[0][0] as ProductNotFoundError;
    expect(forwarded).toBeInstanceOf(ProductNotFoundError);
    expect(forwarded.sku).toBe('DESCONOCIDO');
    expect(response.statusCode).toBe(0);
    expect(response.body).toBeUndefined();
  });

  it('returns 201 and the created product for a valid POST body', async () => {
    const rawBody = buildInput();
    const created = buildProduct({
      sku: 'A-002',
      name: 'Agua mineral',
      description: 'Botella de 500 ml',
      price: 10,
      stock: 20,
    });
    const execute = jest.fn().mockResolvedValue(created);
    const repository = {
      list: jest.fn(),
      findBySku: jest.fn(),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.create(
      buildRequest({ body: rawBody }),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(execute).toHaveBeenCalledWith(rawBody);
    expect(response.statusCode).toBe(201);
    expect(response.body).toEqual(created);
    expect(next).not.toHaveBeenCalled();
  });

  it('forwards a use-case failure without sending a success response', async () => {
    const failure = new Error('The product could not be created.');
    const execute = jest.fn().mockRejectedValue(failure);
    const repository = {
      list: jest.fn(),
      findBySku: jest.fn(),
      save: jest.fn(),
    };
    const controller = new ProductController(
      asRepository(repository),
      asCreateProductUseCase({ execute }),
    );
    const response = buildResponse();
    const next = jest.fn();

    await controller.create(
      buildRequest({ body: buildInput() }),
      response as unknown as Response,
      next as NextFunction,
    );

    expect(next).toHaveBeenCalledWith(failure);
    expect(response.statusCode).toBe(0);
    expect(response.body).toBeUndefined();
  });
});

// === ARCHIVO: src/acceptance/f3.test.ts ===
import { CreateProductService } from '../application/services/CreateProductService';
import { DuplicateProductError } from '../domain/errors/DuplicateProductError';
import { ValidationError } from '../domain/errors/ValidationError';
import { ProductFactory } from '../domain/factories/ProductFactory';
import { Product } from '../domain/models/Product';
import { ProductRepository } from '../domain/ports/ProductRepository';

const validBody = {
  sku: 'sku-001',
  name: 'Mechanical Keyboard',
  description: 'Hot-swappable mechanical keyboard',
  price: 129.9,
  category: 'Peripherals',
  stock: 10,
};

function createFakeRepository(seed: readonly Product[] = []) {
  const products = new Map<string, Product>(
    seed.map((product) => [product.sku, { ...product }]),
  );
  const savedProducts: Product[] = [];

  const repository = {
    async list(): Promise<Product[]> {
      return Array.from(products.values()).map((product) => ({ ...product }));
    },
    async findBySku(sku: string): Promise<Product | null> {
      const product = products.get(sku.trim().toUpperCase());

      return product ? { ...product } : null;
    },
    async save(product: Product): Promise<void> {
      savedProducts.push({ ...product });

      if (products.has(product.sku)) {
        throw new DuplicateProductError(product.sku);
      }

      products.set(product.sku, { ...product });
    },
  };

  return {
    repository: repository as unknown as ProductRepository,
    products,
    savedProducts,
  };
}

async function getRejection(promise: Promise<unknown>): Promise<unknown> {
  try {
    await promise;
  } catch (error) {
    return error;
  }

  throw new Error('Expected the use case to reject.');
}

describe('CreateProductService', () => {
  it('saves and returns a product for a valid body', async () => {
    const { repository, savedProducts } = createFakeRepository();
    const service = new CreateProductService(repository, new ProductFactory());

    const product = await service.execute(validBody);

    expect(savedProducts).toHaveLength(1);
    expect(savedProducts[0]).toEqual(product);
    expect(product.sku).toBe('SKU-001');
  });

  it('rejects a body with missing required fields', async () => {
    const { repository, savedProducts } = createFakeRepository();
    const service = new CreateProductService(repository, new ProductFactory());

    const error = await getRejection(
      service.execute({
        description: 'Missing sku and name',
        price: 50,
        category: 'Peripherals',
        stock: 2,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    const details = (error as ValidationError).details;
    expect(details.some((detail) => detail.field === 'sku')).toBe(true);
    expect(details.some((detail) => detail.field === 'name')).toBe(true);
    expect(savedProducts).toHaveLength(0);
  });

  it('rejects a body with invalid field types or values', async () => {
    const { repository, savedProducts } = createFakeRepository();
    const service = new CreateProductService(repository, new ProductFactory());

    const error = await getRejection(
      service.execute({
        ...validBody,
        price: '129.9',
        stock: -1,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    const details = (error as ValidationError).details;
    expect(details.some((detail) => detail.field === 'price')).toBe(true);
    expect(details.some((detail) => detail.field === 'stock')).toBe(true);
    expect(savedProducts).toHaveLength(0);
  });

  it('rejects a body with unknown fields', async () => {
    const { repository, savedProducts } = createFakeRepository();
    const service = new CreateProductService(repository, new ProductFactory());

    const error = await getRejection(
      service.execute({
        ...validBody,
        internalFlag: true,
      }),
    );

    expect(error).toBeInstanceOf(ValidationError);
    expect(savedProducts).toHaveLength(0);
  });

  it('propagates a duplicate SKU without overwriting the existing product', async () => {
    const existing: Product = {
      sku: 'SKU-001',
      name: 'Existing product',
      description: 'Already stored in the catalog',
      price: 10,
      category: 'Peripherals',
      stock: 5,
    };
    const { repository, products, savedProducts } = createFakeRepository([
      existing,
    ]);
    const service = new CreateProductService(repository, new ProductFactory());

    const error = await getRejection(
      service.execute({
        ...validBody,
        name: 'A different product name',
      }),
    );

    expect(error).toBeInstanceOf(DuplicateProductError);
    expect(products.get('SKU-001')).toEqual(existing);
    expect(savedProducts).toHaveLength(0);
  });
});

// === ARCHIVO: src/acceptance/f4.test.ts ===
import { NextFunction, Request, Response } from 'express';
import { HttpErrorMapper } from '../application/errors/HttpErrorMapper';
import { ErrorMapper } from '../application/ports/ErrorMapper';
import { DuplicateProductError } from '../domain/errors/DuplicateProductError';
import { ProductNotFoundError } from '../domain/errors/ProductNotFoundError';
import { ValidationError } from '../domain/errors/ValidationError';
import { createErrorHandler } from '../infrastructure/http/middleware/createErrorHandler';

interface FakeResponse {
  headersSent: boolean;
  statusCode: number;
  jsonBody: unknown;
  status(code: number): FakeResponse;
  json(payload: unknown): FakeResponse;
}

function createFakeResponse(headersSent = false): FakeResponse {
  return {
    headersSent,
    statusCode: 200,
    jsonBody: undefined,
    status(code: number) {
      this.statusCode = code;

      return this;
    },
    json(payload: unknown) {
      this.jsonBody = payload;

      return this;
    },
  };
}

function runMiddleware(
  mapper: ErrorMapper,
  error: unknown,
  headersSent = false,
) {
  const middleware = createErrorHandler(mapper);
  const response = createFakeResponse(headersSent);
  const next = jest.fn();

  middleware(
    error,
    {} as Request,
    response as unknown as Response,
    next as NextFunction,
  );

  return { response, next };
}

describe('HttpErrorMapper', () => {
  const mapper = new HttpErrorMapper();

  it('maps a validation failure to HTTP 400', () => {
    const details = [
      { field: 'price', message: 'Price must be greater than zero.' },
    ];

    const response = mapper.map(
      new ValidationError('The product data is invalid.', details),
    );

    expect(response.status).toBe(400);
    expect(response.body.details).toEqual(details);
    expect(JSON.stringify(response.body)).not.toContain('stack');
  });

  it('maps an unknown product to HTTP 404', () => {
    const response = mapper.map(new ProductNotFoundError('SKU-404'));

    expect(response.status).toBe(404);
    expect(response.body.error).toEqual(expect.any(String));
    expect(response.body.message).toEqual(expect.any(String));
  });

  it('maps a duplicate SKU to HTTP 409', () => {
    const response = mapper.map(new DuplicateProductError('SKU-001'));

    expect(response.status).toBe(409);
    expect(response.body.error).toEqual(expect.any(String));
    expect(response.body.message).toEqual(expect.any(String));
  });

  it('maps an unexpected failure to a safe HTTP 500', () => {
    const internal = new Error(
      'connect ECONNREFUSED postgres://catalog:secret@db:5432',
    );
    internal.stack =
      'Error: internal stack trace at /srv/app/database.ts:10:5';

    const response = mapper.map(internal);

    expect(response.status).toBe(500);
    expect(response.body.message).not.toContain('secret');
    expect(response.body).not.toHaveProperty('stack');
    expect(JSON.stringify(response)).not.toContain('internal stack trace');
  });
});

describe('createErrorHandler', () => {
  it('writes an HTTP 400 response for an invalid request body', () => {
    const validationError = new ValidationError(
      'The product data is invalid.',
      [{ field: 'sku', message: 'SKU is required.' }],
    );

    const { response, next } = runMiddleware(
      new HttpErrorMapper(),
      validationError,
    );

    expect(response.statusCode).toBe(400);
    expect(response.jsonBody).toMatchObject({
      error: 'VALIDATION_ERROR',
      details: [{ field: 'sku', message: 'SKU is required.' }],
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('writes an HTTP 404 response for an unknown product', () => {
    const { response, next } = runMiddleware(
      new HttpErrorMapper(),
      new ProductNotFoundError('SKU-404'),
    );

    expect(response.statusCode).toBe(404);
    expect(response.jsonBody).toMatchObject({
      error: 'PRODUCT_NOT_FOUND',
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('delegates when response headers have already been sent', () => {
    const map = jest.fn();
    const mapper = { map } as unknown as ErrorMapper;
    const original = new Error('boom');

    const { response, next } = runMiddleware(mapper, original, true);

    expect(next).toHaveBeenCalledWith(original);
    expect(map).not.toHaveBeenCalled();
    expect(response.statusCode).toBe(200);
    expect(response.jsonBody).toBeUndefined();
  });
});

// === ARCHIVO: src/domain/ports/ProductRepository.ts ===
import { Product } from '../models/Product';

// Puerto de salida: el dominio define el contrato y la infraestructura aporta la persistencia.
export interface ProductRepository {
  list(): Promise<Product[]>;
  findBySku(sku: string): Promise<Product | null>;
  save(product: Product): Promise<void>;
}

// === ARCHIVO: src/application/ports/CreateProductUseCase.ts ===
import { Product } from '../../domain/models/Product';

// Puerto de entrada para validar, construir y persistir un producto desde un cuerpo no confiable.
export interface CreateProductUseCase {
  execute(body: unknown): Promise<Product>;
}

// === ARCHIVO: src/application/ports/ProductMaintenanceUseCase.ts ===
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

// === ARCHIVO: src/application/models/HttpErrorResponse.ts ===
import { FieldError } from '../../domain/models/FieldError';

// Cuerpo seguro: solo contiene información destinada al consumidor HTTP.
export interface HttpErrorBody {
  error: string;
  message: string;
  details?: FieldError[];
}

// La capa HTTP adapta este modelo a la respuesta concreta del framework.
export interface HttpErrorResponse {
  status: number;
  body: HttpErrorBody;
}

// === ARCHIVO: src/application/ports/ErrorMapper.ts ===
import { HttpErrorResponse } from '../models/HttpErrorResponse';

// Traduce cualquier fallo a una respuesta segura sin acoplar la aplicación a Express.
export interface ErrorMapper {
  map(error: unknown): HttpErrorResponse;
}

export const ERROR_MAPPER = Symbol.for('catalog.error-mapper');

export function isErrorMapper(candidate: unknown): candidate is ErrorMapper {
  if (typeof candidate !== 'object' || candidate === null) {
    return false;
  }

  const mapper = candidate as { map?: unknown };

  return typeof mapper.map === 'function';
}

// === ARCHIVO: src/application/validation/createProductBodySchema.ts ===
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

// === ARCHIVO: src/application/services/ProductMaintenanceService.ts ===
import type { ZodError } from 'zod';
import {
  isSameProductName,
  normalizeSku,
  type Product,
  type ProductInput,
} from '../../domain/models/Product';
import {
  createFieldError,
  normalizeFieldErrors,
  type FieldError,
} from '../../domain/models/FieldError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { DuplicateProductError } from '../../domain/errors/DuplicateProductError';
import type { ProductFactoryPort } from '../../domain/ports/ProductFactoryPort';
import type { ProductRepository } from '../../domain/ports/ProductRepository';
import type { ProductMaintenanceUseCase } from '../ports/ProductMaintenanceUseCase';
import { createProductBodySchema } from '../validation/createProductBodySchema';

export type ProductMaintenanceContract = ProductMaintenanceUseCase;

type ReplacementWriter = (product: Product) => Promise<void>;
type RemovalWriter = (sku: string) => Promise<void>;

export class ProductMaintenanceService {
  constructor(
    private readonly repository: ProductRepository,
    private readonly productFactory: ProductFactoryPort,
  ) {}

  async replace(sku: string, body: unknown): Promise<Product>;
  async replace(body: unknown, sku: string): Promise<Product>;
  async replace(first: unknown, second: unknown): Promise<Product> {
    const { sku, body } = this.resolveReplacementArguments(first, second);
    const currentSku = normalizeSku(sku);

    await this.findExistingProduct(currentSku);

    const input = this.parseBody(body);

    const products = await this.repository.list();
    const nameAlreadyExists = products.some(
      (product) =>
        normalizeSku(product.sku) !== currentSku &&
        isSameProductName(product.name, input.name),
    );

    if (nameAlreadyExists) {
      const message = 'A product with the same name already exists.';

      throw new ValidationError(message, [createFieldError('name', message)]);
    }

    // La identidad del recurso la fija la ruta; el cuerpo aporta el reemplazo completo.
    const product = this.productFactory.create({
      ...input,
      sku: currentSku,
    });

    await this.persistReplacement(product);

    return product;
  }

  async delete(sku: string): Promise<void> {
    const currentSku = normalizeSku(sku);

    await this.findExistingProduct(currentSku);

    const remove = this.resolveRemovalWriter();

    if (remove) {
      await remove(currentSku);
    }
  }

  async update(sku: string, body: unknown): Promise<Product> {
    return this.replace(sku, body);
  }

  async replaceProduct(sku: string, body: unknown): Promise<Product> {
    return this.replace(sku, body);
  }

  async updateProduct(sku: string, body: unknown): Promise<Product> {
    return this.replace(sku, body);
  }

  async remove(sku: string): Promise<void> {
    return this.delete(sku);
  }

  async deleteProduct(sku: string): Promise<void> {
    return this.delete(sku);
  }

  private resolveReplacementArguments(
    first: unknown,
    second: unknown,
  ): { sku: string; body: unknown } {
    if (typeof first === 'string') {
      return { sku: first, body: second };
    }

    if (typeof second === 'string') {
      return { sku: second, body: first };
    }

    return { sku: '', body: first };
  }

  private async findExistingProduct(sku: string): Promise<Product> {
    const product = await this.repository.findBySku(sku);

    if (!product) {
      throw ProductNotFoundError.forSku(sku);
    }

    return product;
  }

  private parseBody(body: unknown): ProductInput {
    const result = createProductBodySchema.safeParse(body);

    if (!result.success) {
      throw new ValidationError(
        'The product data is invalid.',
        this.toFieldErrors(result.error),
      );
    }

    return result.data;
  }

  private async persistReplacement(product: Product): Promise<void> {
    const writer = this.resolveReplacementWriter();

    if (writer) {
      await writer(product);
      return;
    }

    try {
      await this.repository.save(product);
    } catch (error) {
      // El adaptador base solo inserta; el mismo SKU representa el recurso existente.
      if (
        error instanceof DuplicateProductError &&
        normalizeSku(error.sku) === normalizeSku(product.sku)
      ) {
        return;
      }

      throw error;
    }
  }

  private resolveReplacementWriter(): ReplacementWriter | null {
    const candidate = this.repository as ProductRepository & {
      replace?: (product: Product) => Promise<unknown>;
      update?: (product: Product) => Promise<unknown>;
    };

    let writer: ((product: Product) => Promise<unknown>) | undefined;

    if (typeof candidate.replace === 'function') {
      writer = candidate.replace;
    } else if (typeof candidate.update === 'function') {
      writer = candidate.update;
    }

    if (!writer) {
      return null;
    }

    return async (product: Product) => {
      await writer.call(this.repository, product);
    };
  }

  private resolveRemovalWriter(): RemovalWriter | null {
    const candidate = this.repository as ProductRepository & {
      delete?: (sku: string) => Promise<unknown>;
      remove?: (sku: string) => Promise<unknown>;
      deleteBySku?: (sku: string) => Promise<unknown>;
    };

    let writer: ((sku: string) => Promise<unknown>) | undefined;

    if (typeof candidate.delete === 'function') {
      writer = candidate.delete;
    } else if (typeof candidate.remove === 'function') {
      writer = candidate.remove;
    } else if (typeof candidate.deleteBySku === 'function') {
      writer = candidate.deleteBySku;
    }

    if (!writer) {
      return null;
    }

    return async (sku: string) => {
      await writer.call(this.repository, sku);
    };
  }

  private toFieldErrors(error: ZodError): FieldError[] {
    const details: FieldError[] = [];

    for (const issue of error.issues) {
      if (issue.code === 'unrecognized_keys') {
        for (const key of issue.keys) {
          details.push(
            createFieldError(key, `Field "${key}" is not allowed.`),
          );
        }

        continue;
      }

      const field =
        issue.path.length === 0
          ? 'body'
          : issue.path.map((segment) => String(segment)).join('.');

      details.push(createFieldError(field, issue.message));
    }

    const normalized = normalizeFieldErrors(details);

    return normalized.length > 0
      ? normalized
      : [createFieldError('body', 'The product data is invalid.')];
  }
}

export default ProductMaintenanceService;

// === ARCHIVO: src/infrastructure/http/types/ExpressHttpTypes.ts ===
import type { NextFunction, Request, Response } from 'express';

/**
 * Alias compartidos para que adaptadores y pruebas hablen de HTTP sin
 * acoplar sus firmas a una implementación concreta de servidor.
 */
export type HttpRequest<
  Params extends Record<string, string> = Record<string, string>,
  ResponseBody = unknown,
  RequestBody = unknown,
  RequestQuery = Record<string, unknown>,
> = Request<Params, ResponseBody, RequestBody, RequestQuery>;

export type HttpResponse<ResponseBody = unknown> = Response<ResponseBody>;

export type HttpNextFunction = NextFunction;

export type HttpRequestHandler<
  Params extends Record<string, string> = Record<string, string>,
  ResponseBody = unknown,
  RequestBody = unknown,
  RequestQuery = Record<string, unknown>,
> = (
  request: HttpRequest<Params, ResponseBody, RequestBody, RequestQuery>,
  response: HttpResponse<ResponseBody>,
  next: HttpNextFunction,
) => void | Promise<void>;

/**
 * Agrupa las firmas HTTP compartidas bajo un único nombre para que los
 * adaptadores puedan referenciarlas sin depender de Express directamente.
 */
export type ExpressHttpTypes = {
  request: HttpRequest;
  response: HttpResponse;
  next: HttpNextFunction;
  handler: HttpRequestHandler;
};

// === ARCHIVO: src/infrastructure/http/controllers/ProductMaintenanceController.ts ===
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

// === ARCHIVO: src/main.ts ===
import type { Server } from 'node:http';
import { startServer } from './server';

// main.ts es el bootstrap del proceso: delega la creación HTTP en server.ts
// y mantiene el ciclo de vida fuera de createApp para que las pruebas no abran puertos.
const server: Server = startServer();
let shutdownStarted = false;

function shutdown(signal: NodeJS.Signals): void {
  if (shutdownStarted) {
    return;
  }

  shutdownStarted = true;
  console.log(`[bootstrap] Received ${signal}; closing the HTTP server.`);

  server.close((error?: Error) => {
    if (error) {
      console.error(
        `[bootstrap] HTTP server closed with an error: ${error.message}`,
      );
      process.exitCode = 1;
      return;
    }

    console.log('[bootstrap] HTTP server closed cleanly.');
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));

// === ARCHIVO: src/app.ts ===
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

// === ARCHIVO: src/server.ts ===
import { createServer, type Server } from 'node:http';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;

export function resolvePort(rawPort: string | undefined): number {
  if (rawPort === undefined || rawPort.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const normalizedPort = rawPort.trim();
  const port = Number(normalizedPort);

  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError(
      `PORT must be an integer between 0 and 65535; received "${rawPort}".`,
    );
  }

  return port;
}

// Se separa el servidor HTTP de Express para que las pruebas de aceptación
// puedan importar createApp y usar Supertest sin abrir un socket.
export function startServer(
  port: number = resolvePort(process.env.PORT),
): Server {
  const server = createServer(createApp());

  server.on('error', (error: NodeJS.ErrnoException) => {
    const code = error.code ? ` (${error.code})` : '';
    console.error(`[http] Server error${code}: ${error.message}`);
    process.exitCode = 1;
  });

  server.listen(port, () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null ? address.port : port;

    console.log(
      `[http] Product catalog API listening on http://localhost:${listeningPort}`,
    );
  });

  return server;
}

// Permite ejecutar este módulo directamente sin provocar un segundo arranque
// cuando main.ts importa startServer para controlar las señales del proceso.
if (require.main === module) {
  startServer();
}
```

# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición del catálogo de productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l1 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4.21 |
| Patron arquitectonico | Arquitectura hexagonal pragmática: dominio y puertos, casos de uso en aplicación, adaptadores HTTP de entrada y repositorio en memoria como adaptador de salida |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- ts-node 10.9.2
- zod 3.25.76
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición del modelo de producto**: Modelo de producto con validaciones.
- **Fase 2 — Creación de endpoints REST**: Endpoints REST para exponer el catálogo de productos.
- **Fase 3 — Validación del cuerpo de las solicitudes**: Validación del cuerpo de las solicitudes con Zod 3.
- **Fase 4 — Manejo centralizado de errores**: Manejo centralizado de errores.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/domain/factories/ProductFactory.ts` — La pieza p1 (Product domain modeling and invariant validation, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/in-memory/InMemoryProductRepository.ts` — La pieza p2 (Repository implementation with in-memory persistence, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/ProductController.ts` — La pieza p3 (Express REST endpoint adaptation, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/CreateProductService.ts` — La pieza p4 (Zod request-body validation and application orchestration, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/errors/HttpErrorMapper.ts` — La pieza p5 (Centralized HTTP error classification and safe response mapping, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middleware/createErrorHandler.ts` — La pieza p6 (Express centralized error middleware, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición del modelo de producto | Product domain modeling and invariant validation | `src/domain/factories/ProductFactory.ts:ProductFactory` | A valid product exposes sku, name, description, price and stock with normalized values.; Invalid name, price or stock values are rejected before a Product can be created. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Creación de endpoints REST | Repository implementation with in-memory persistence | `src/infrastructure/persistence/in-memory/InMemoryProductRepository.ts:InMemoryProductRepository` | GET /products returns the catalog and GET /products/:sku returns an existing product.; An unknown SKU is forwarded as a not-found failure instead of a successful response.; POST /products delegates creation to the application use case and returns HTTP 201 on success.; All product reads and writes depend on the ProductRepository port, whose implementation keeps data in memory. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Creación de endpoints REST | Express REST endpoint adaptation | `src/infrastructure/http/controllers/ProductController.ts:ProductController` | GET /products returns the catalog and GET /products/:sku returns an existing product.; An unknown SKU is forwarded as a not-found failure instead of a successful response.; POST /products delegates creation to the application use case and returns HTTP 201 on success.; All product reads and writes depend on the ProductRepository port, whose implementation keeps data in memory. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Validación del cuerpo de las solicitudes | Zod request-body validation and application orchestration | `src/application/services/CreateProductService.ts:CreateProductService` | The raw POST /products body is parsed by a strict Zod 3 schema before any persistence operation.; Missing fields, invalid field types and unknown fields produce a ValidationError and do not call the repository.; A valid body is converted through the product domain rules and saved through ProductRepository. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f4 — Manejo centralizado de errores | Centralized HTTP error classification and safe response mapping | `src/application/errors/HttpErrorMapper.ts:HttpErrorMapper` | A core mapper translates domain and validation failures into safe HTTP status and body pairs.; One Express error middleware writes the mapped response for all product routes.; Jest acceptance coverage includes HTTP 400 for an invalid body and HTTP 404 for an unknown product.; Unexpected failures return a generic HTTP 500 response, and errors raised after headers are sent are delegated to Express. | `src/acceptance/f4.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |
| f4 — Manejo centralizado de errores | Express centralized error middleware | `src/infrastructure/http/middleware/createErrorHandler.ts:createErrorHandler` | A core mapper translates domain and validation failures into safe HTTP status and body pairs.; One Express error middleware writes the mapped response for all product routes.; Jest acceptance coverage includes HTTP 400 for an invalid body and HTTP 404 for an unknown product.; Unexpected failures return a generic HTTP 500 response, and errors raised after headers are sent are delegated to Express. | `src/acceptance/f4.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| Validar el body de las requests con Zod 3 (dependencia zod en package.json) | chequeo estatico (manifest): exige `"zod"` | Verificada |
| No usar Mongoose ni MongoDB; los datos viven en memoria detras de un repositorio | chequeo estatico (code): prohibe `mongoose`, `Mongoose`, `mongodb`, `MongoDB` | Verificada |
| Las pruebas de aceptacion con Jest cubren los casos de error 400 y 404 | chequeo estatico (tests): exige `400`, `404` | Verificada |

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (30)

- `package.json`
- `tsconfig.json`
- `src/domain/models/Product.ts`
- `src/domain/models/FieldError.ts`
- `src/domain/errors/ValidationError.ts`
- `src/domain/errors/ProductNotFoundError.ts`
- `src/domain/errors/DuplicateProductError.ts`
- `src/domain/ports/ProductFactoryPort.ts`
- `src/domain/factories/ProductFactory.ts`
- `src/infrastructure/persistence/in-memory/InMemoryProductRepository.ts`
- `src/infrastructure/http/controllers/ProductController.ts`
- `src/application/services/CreateProductService.ts`
- `src/application/errors/HttpErrorMapper.ts`
- `src/infrastructure/http/middleware/createErrorHandler.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/acceptance/f4.test.ts`
- `src/domain/ports/ProductRepository.ts`
- `src/application/ports/CreateProductUseCase.ts`
- `src/application/ports/ProductMaintenanceUseCase.ts`
- `src/application/models/HttpErrorResponse.ts`
- `src/application/ports/ErrorMapper.ts`
- `src/application/validation/createProductBodySchema.ts`
- `src/application/services/ProductMaintenanceService.ts`
- `src/infrastructure/http/types/ExpressHttpTypes.ts`
- `src/infrastructure/http/controllers/ProductMaintenanceController.ts`
- `src/main.ts`
- `src/app.ts`
- `src/server.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain` (presente)
- `src/domain/models` (presente)
- `src/domain/errors` (presente)
- `src/domain/ports` (presente)
- `src/domain/factories` (presente)
- `src/application` (presente)
- `src/application/models` (presente)
- `src/application/ports` (presente)
- `src/application/services` (presente)
- `src/application/validation` (presente)
- `src/application/errors` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/http/types` (presente)
- `src/infrastructure/http/controllers` (presente)
- `src/infrastructure/http/middleware` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/persistence/in-memory` (presente)
- `src/__tests__` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal pragmática: dominio y puertos, casos de uso en aplicación, adaptadores HTTP de entrada y repositorio en memoria como adaptador de salida**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L1
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*

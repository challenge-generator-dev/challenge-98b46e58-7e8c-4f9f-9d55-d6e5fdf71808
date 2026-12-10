# Exposición del catálogo de productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Los productos tienen un nombre, una descripción, un precio y una categoría. El sistema debe validar que los nombres de los productos no sean duplicados y que los precios no sean negativos. Los datos de los productos se almacenan en memoria detrás de un repositorio. El cuerpo de las solicitudes debe validarse con Zod 3. Las pruebas de aceptación con Jest deben cubrir los casos de error 400 y 404.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l1 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript 5.7
- **Framework:** Express 4.21
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición del modelo de producto

**Objetivo:** Definir el modelo de producto con sus atributos y validaciones.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Crea un modelo de producto con los atributos nombre, descripción, precio y categoría.
- Valida que el nombre del producto no sea duplicado y que el precio no sea negativo.

**Entregable:** Modelo de producto con validaciones.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que los nombres de los productos no pueden ser duplicados.
- El precio de los productos no puede ser negativo.

</details>

### Fase 2: Creación de endpoints REST

**Objetivo:** Crear endpoints REST para exponer el catálogo de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Crea endpoints REST para exponer el catálogo de productos.
- Utiliza Express para crear los endpoints.

**Entregable:** Endpoints REST para exponer el catálogo de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que debes utilizar Express para crear los endpoints.
- Los endpoints deben exponer el catálogo de productos.

</details>

### Fase 3: Validación del cuerpo de las solicitudes

**Objetivo:** Validar el cuerpo de las solicitudes con Zod 3.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- Valida el cuerpo de las solicitudes con Zod 3.
- Agrega la dependencia zod en el package.json.

**Entregable:** Validación del cuerpo de las solicitudes con Zod 3.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que debes agregar la dependencia zod en el package.json.
- Debes validar el cuerpo de las solicitudes con Zod 3.

</details>

### Fase 4: Manejo centralizado de errores

**Objetivo:** Implementar un manejo centralizado de errores.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Implementa un manejo centralizado de errores.
- Las pruebas de aceptación con Jest deben cubrir los casos de error 400 y 404.

**Entregable:** Manejo centralizado de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que las pruebas de aceptación con Jest deben cubrir los casos de error 400 y 404.
- Debes implementar un manejo centralizado de errores.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es un endpoint REST?
- **paraQueSirve**: ¿Para qué sirve validar el cuerpo de las solicitudes con Zod 3?
- **comoSeUsa**: ¿Cómo se usa Express para crear endpoints REST?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar un manejo centralizado de errores?
- **queDecisionesImplica**: ¿Qué decisiones implica la elección de Zod 3 para validar el cuerpo de las solicitudes?

## Criterios de Evaluacion

- Definición del modelo de producto con sus atributos y validaciones.
- Creación de endpoints REST para exponer el catálogo de productos.
- Validación del cuerpo de las solicitudes con Zod 3.
- Implementación de un manejo centralizado de errores.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| Validar el body de las requests con Zod 3 (dependencia zod en package.json) | chequeo estatico (manifest): exige `"zod"` | Verificada |
| No usar Mongoose ni MongoDB; los datos viven en memoria detras de un repositorio | chequeo estatico (code): prohibe `mongoose`, `Mongoose`, `mongodb`, `MongoDB` | Verificada |
| Las pruebas de aceptacion con Jest cubren los casos de error 400 y 404 | chequeo estatico (tests): exige `400`, `404` | Verificada |

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*

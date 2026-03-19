# mono256_training-planner-web

Base moderna para una aplicacion web con Next.js orientada a planificacion de entrenamientos, gestion de clases y seguimiento de alumnos de pilates y funcional.

## Stack

- Next.js con App Router
- React 19
- TypeScript estricto
- Tailwind CSS v4
- ESLint plano + Prettier
- Vitest + Testing Library
- Playwright
- Husky + lint-staged
- Commitlint + Conventional Commits
- semantic-release
- Zod para variables de entorno

## Que deja resuelto este repositorio

- estructura inicial escalable y simple
- configuracion moderna de lint, formato, types y tests
- base visual minimalista pero intencional
- headers de seguridad basicos
- metadata, `robots`, `sitemap` y `manifest`
- cliente HTTP para integrar el frontend con un backend NestJS separado
- documentacion para arquitectura, convenciones e integracion
- base de CI y release automation con GitHub Actions
- smoke testing E2E, coverage, Dependabot y CodeQL

## Estructura

```text
src/
  app/
  components/
  features/
  lib/
  test/
docs/
```

## Primeros pasos

1. Instalar dependencias:

```bash
pnpm install
```

2. Crear variables de entorno:

```bash
cp .env.example .env.local
```

3. Levantar desarrollo:

```bash
pnpm dev
```

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm lint:fix
pnpm typecheck
pnpm test
pnpm test:coverage
pnpm test:e2e
pnpm format
pnpm check
pnpm check:ci
pnpm release:dry
```

## Documentacion

- [Arquitectura](./docs/architecture.md)
- [Convenciones](./docs/conventions.md)
- [Integracion con backend](./docs/backend-integration.md)
- [Testing strategy](./docs/testing-strategy.md)
- [Entornos](./docs/environments.md)
- [Deployment](./docs/deployment.md)
- [Repository settings](./docs/repository-settings.md)
- [Proceso de releases](./docs/release-process.md)

## Siguiente evolucion natural

- definir entidades principales: alumnos, clases, planes, entrenadores, asistencia
- crear el primer flujo vertical de punta a punta
- sumar autenticacion y autorizacion cuando se definan roles
- agregar observabilidad y analytics al empezar a desplegar

# Arquitectura base

## Principios

- **Simpleza antes que capas de mas**: la estructura separa app, componentes, features y librerias compartidas sin introducir complejidad innecesaria.
- **Server-first**: Next.js App Router y Server Components son el camino por defecto. Solo agregaremos Client Components cuando haya una necesidad real de interactividad.
- **Frontend desacoplado del backend**: la UI consume una API externa mediante una capa HTTP pequena y reutilizable.
- **Escalabilidad por features**: cuando el alcance aparezca, los modulos de negocio pueden vivir dentro de `src/features/<feature>`.

## Estructura

```text
src/
  app/                 # rutas, layout global, metadata, assets del router
  components/          # piezas reutilizables agnosticas al dominio
  features/            # modulos orientados a negocio y pantallas
  lib/
    api/               # cliente HTTP y errores
    config/            # configuracion de app y variables de entorno
    utils/             # utilidades puras y helpers
  test/                # setup comun de testing
```

## Decisiones tomadas

- **TypeScript estricto** para mantener contratos claros desde el inicio.
- **Tailwind CSS v4** para velocidad de desarrollo y un sistema visual facil de evolucionar.
- **ESLint plano + Prettier** con configuracion moderna y poca friccion.
- **Vitest + Testing Library** para pruebas rapidas del frontend.
- **Husky + lint-staged** para proteger la calidad antes del commit.
- **Headers de seguridad basicos** en `next.config.ts`.
- **Validacion de entorno con Zod** para no depender de variables silenciosamente mal definidas.

## Criterios para crecer

- Crear una carpeta en `src/features` cuando un flujo tenga al menos UI, tipos, servicios o estado propio.
- Mantener `src/components` para piezas reusables que no conozcan reglas de negocio.
- Evitar crear carpetas vacias o patrones avanzados hasta que el producto lo justifique.

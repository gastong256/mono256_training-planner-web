# Testing strategy

## Objetivo

Mantener una estrategia de testing simple, rapida y util mientras el producto todavia esta definiendo alcance.

## Capas actuales

- **Vitest + Testing Library** para utilidades y componentes.
- **Playwright** para smoke tests end-to-end.

## Regla practica

- Probar utilidades puras con tests unitarios.
- Probar componentes con comportamiento visible y semantica accesible.
- Reservar Playwright para recorridos criticos y smoke tests.

## Cobertura

El proyecto ya expone coverage en Vitest con thresholds iniciales bajos pero explicitos. El objetivo no es inflar numeros artificialmente sino evitar que el repo quede sin medicion mientras crece.

## Evolucion esperada

- sumar mas unit tests al crecer `src/lib` y `src/features`
- sumar E2E por flujo real cuando existan autenticacion, CRUDs y navegacion funcional
- revisar thresholds de coverage cada vez que el dominio madure

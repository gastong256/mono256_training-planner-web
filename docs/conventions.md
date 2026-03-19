# Convenciones de trabajo

## Codigo

- Preferir funciones puras y componentes pequenos.
- Evitar barrels al inicio; las importaciones explicitas son mas faciles de mantener.
- Usar alias `@/` para imports internos.
- Documentar con comentarios solo cuando el codigo no sea suficientemente claro por si mismo.

## UI

- Mantener componentes presentacionales reutilizables en `src/components/ui`.
- Mover al dominio en `src/features` todo lo que represente reglas de negocio, pantallas o flujos concretos.
- Empezar mobile-first y medir necesidades de estado antes de sumar librerias.

## Datos

- Centralizar el acceso HTTP en `src/lib/api`.
- Tipar todas las respuestas y requests relevantes.
- No mezclar llamadas a backend con componentes de UI reutilizable.

## Calidad

- Todo cambio deberia pasar `pnpm check`.
- Los tests deben enfocarse en comportamiento visible o utilidades con logica real.
- El pre-commit corre sobre archivos staged para mantener la base consistente sin volver lento el flujo diario.

## Commits

- Usar Conventional Commits.
- Preferir `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `ci`, `build`.
- Si el equipo usa squash merge, el titulo del PR tambien deberia seguir la misma convencion.

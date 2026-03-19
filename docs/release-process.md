# Release process

## Objetivo

El repositorio queda preparado para:

- validar calidad en cada PR y push a `main`
- exigir Conventional Commits en mensajes de commit locales
- validar el titulo del PR cuando el equipo trabaje con squash merge
- generar changelog y GitHub Releases automaticamente con `semantic-release`

## Hooks locales

- `pre-commit`: ejecuta `lint-staged`
- `commit-msg`: valida Conventional Commits con `commitlint`
- `pre-push`: ejecuta `pnpm check`

## Convencion de commits

Ejemplos validos:

```text
feat: add weekly schedule shell
fix: handle empty students state
docs: document backend integration
chore: update release workflow
```

Con scope si aporta claridad:

```text
feat(students): add create student form shell
fix(calendar): prevent invalid class overlap
```

## Workflows de GitHub Actions

### CI

Archivo: `.github/workflows/ci.yml`

Corre en PRs y pushes a `main`:

- instalacion con `pnpm`
- lint
- typecheck
- tests
- build de produccion

### PR Title

Archivo: `.github/workflows/pr-title.yml`

Valida que el titulo del PR siga Conventional Commits. Esto ayuda especialmente si el equipo usa squash merge, porque el titulo suele transformarse en el commit final de `main`.

### Release

Archivo: `.github/workflows/release.yml`

Corre en pushes a `main` y ejecuta `semantic-release` con:

- analisis de commits
- generacion de notas
- actualizacion de `CHANGELOG.md`
- creacion de GitHub Release

## Consideraciones

- El workflow de release usa `GITHUB_TOKEN`.
- Si la rama `main` tiene reglas que impiden pushes desde GitHub Actions, puede hacer falta ajustar permisos o usar un token dedicado.
- Esta configuracion esta pensada para una app web. No publica paquetes a npm.

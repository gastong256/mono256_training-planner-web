# Repository settings

## Branch protection recomendada para `main`

Como el flujo actual es directo a `main`, la recomendacion es una proteccion minima que reduzca errores sin forzarte PRs.

### Activar

- bloquear force pushes
- bloquear branch deletion
- exigir que pase `CI`

### No activar todavia

- pull request obligatoria
- required approvals
- merge queue

## Repo publico

Recomendaciones adicionales:

- habilitar Dependabot alerts
- habilitar private vulnerability reporting
- revisar periodicamente CodeQL alerts

## Nota

Estas configuraciones se aplican en GitHub y no pueden quedar plenamente automatizadas solo con archivos dentro del repositorio.

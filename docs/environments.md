# Environments

## Entornos actuales

- `local`
- `production`

## Variables actuales

### `NEXT_PUBLIC_APP_URL`

- En local: URL publica del frontend local
- En produccion: URL publica final del proyecto en Vercel

### `NEXT_PUBLIC_API_URL`

- En local: URL del backend NestJS local
- En produccion: URL publica del backend productivo

## Fuente de verdad

- En local: `.env.local`
- En produccion: variables configuradas en Vercel

## Regla

No agregar variables nuevas sin documentarlas aqui y en `.env.example`.

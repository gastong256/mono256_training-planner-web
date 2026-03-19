# Deployment

## Plataforma objetivo

La plataforma objetivo para este frontend es **Vercel**.

## Flujo previsto

1. Conectar el repositorio a Vercel.
2. Definir `main` como production branch.
3. Configurar variables de entorno del proyecto.
4. Desplegar automaticamente cada push a `main`.

## Variables necesarias

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_API_URL`

## Recomendaciones

- Mantener la configuracion de entorno sincronizada con `.env.example`.
- Usar `vercel env pull` para sincronizar variables a local cuando haga falta.
- No asumir que la URL del backend sera definitiva hasta que el backend y el dominio queden cerrados.

## Lo que todavia no se fija

- dominio final
- estrategia de autenticacion
- observabilidad productiva avanzada

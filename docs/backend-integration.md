# Integracion con backend NestJS

## Variables preparadas

Usa `.env.example` como base:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

## Cliente HTTP actual

El proyecto deja listo `src/lib/api/client.ts` con:

- metodos `get`, `post`, `put`, `patch`, `delete`
- construccion de query params
- serializacion JSON automatica
- manejo consistente de errores mediante `HttpError`
- compatibilidad con `fetch` nativo de Next.js

## Convencion recomendada

Cuando empieces con el dominio, sumar servicios por feature:

```text
src/features/students/
  api/
    get-students.ts
    create-student.ts
  components/
  schemas/
  types/
```

Ejemplo:

```ts
import { apiClient } from "@/lib/api/client";

export type Student = {
  id: string;
  firstName: string;
  lastName: string;
};

export async function getStudents() {
  return apiClient.get<Student[]>("/students");
}
```

## Recomendaciones de integracion

- Mantener contratos y DTOs del frontend cerca de cada feature.
- Validar payloads del backend con Zod cuando el riesgo de datos inconsistentes sea alto.
- Usar Server Components para lecturas iniciales y Client Components solo cuando haya interaccion compleja.
- Reservar estado global para casos reales; empezar con props, URL state y formularios locales.

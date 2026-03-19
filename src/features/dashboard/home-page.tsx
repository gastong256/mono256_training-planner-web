import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

const pillars = [
  {
    title: "App Router y Server Components",
    description:
      "Base optimizada para performance con rendering por defecto en servidor, rutas tipadas y una estructura lista para crecer por features.",
  },
  {
    title: "Integracion frontend-backend clara",
    description:
      "Cliente HTTP reutilizable, validacion de variables de entorno y convenciones preparadas para consumir tu API de NestJS sin acoplar la UI.",
  },
  {
    title: "Calidad de codigo y DX",
    description:
      "TypeScript estricto, ESLint plano, Prettier, Husky, lint-staged y Vitest para mantener una base consistente desde el primer commit.",
  },
];

const starterModules = [
  "Planificacion semanal y mensual de entrenamientos",
  "Agenda de clases de pilates y funcional",
  "Seguimiento de alumnos, asistencia y progreso",
  "Paneles por coach, sede o tipo de servicio",
];

export function HomePage() {
  return (
    <main className="app-grid relative overflow-hidden pb-20">
      <section className="border-b border-black/6">
        <Container className="flex min-h-[72vh] flex-col justify-center gap-12 py-16">
          <div className="max-w-4xl space-y-8">
            <div className="inline-flex items-center rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm text-[var(--muted)] backdrop-blur-sm">
              Base inicial lista para descubrir alcance sin rehacer arquitectura
            </div>
            <div className="space-y-6">
              <h1 className="max-w-5xl text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Training Planner empieza con una base moderna, mantenible y
                lista para evolucionar.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-balance text-[var(--muted)] sm:text-xl">
                Este repositorio ya queda preparado para crecer hacia una
                aplicacion de planificacion deportiva, gestion de clases y
                seguimiento de alumnos, sin sobrearquitectura y con foco en
                performance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm font-medium text-[var(--foreground)]">
              <span className="rounded-full border border-black/10 bg-white/70 px-4 py-2">
                Next.js App Router
              </span>
              <span className="rounded-full border border-black/10 bg-white/70 px-4 py-2">
                TypeScript estricto
              </span>
              <span className="rounded-full border border-black/10 bg-white/70 px-4 py-2">
                Tailwind CSS v4
              </span>
              <span className="rounded-full border border-black/10 bg-white/70 px-4 py-2">
                Vitest + RTL
              </span>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="space-y-4">
              <p className="text-sm font-semibold tracking-[0.24em] text-[var(--accent)] uppercase">
                Dominio objetivo
              </p>
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Un frontend preparado para entrenamiento, pilates y funcional.
                </h2>
                <p className="text-[var(--muted)]">
                  Todavia no definiste vistas, pero ya queda una organizacion
                  limpia para empezar por flujos, entidades y casos de uso sin
                  tener que reordenar el proyecto enseguida.
                </p>
              </div>
            </Card>

            <Card className="space-y-4 bg-[var(--primary)] text-[var(--primary-contrast)]">
              <p className="text-sm font-semibold tracking-[0.24em] text-white/70 uppercase">
                Primeros modulos
              </p>
              <ul className="space-y-3 text-sm leading-6 text-white/90">
                {starterModules.map((module) => (
                  <li
                    key={module}
                    className="border-b border-white/10 pb-3 last:border-none last:pb-0"
                  >
                    {module}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20">
          <SectionHeading
            eyebrow="Base del proyecto"
            title="Lo esencial ya queda resuelto para que construyas producto, no deuda tecnica."
            description="La estructura apunta a mantener el dominio ordenado, reducir friccion en equipo y hacer simple la integracion con un backend separado."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <Card key={pillar.title} className="space-y-4">
                <h3 className="text-xl font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-7 text-[var(--muted)]">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}

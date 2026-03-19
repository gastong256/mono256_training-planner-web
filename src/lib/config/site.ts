import { env } from "@/lib/config/env";

export const siteConfig = {
  name: "Training Planner",
  description:
    "Base web para planificacion de entrenamientos, seguimiento de clases y gestion de alumnos.",
  url: env.NEXT_PUBLIC_APP_URL,
  ogImage: "/og-image.png",
  links: {
    repository: "https://github.com/mono256/mono256_training-planner-web",
  },
} as const;

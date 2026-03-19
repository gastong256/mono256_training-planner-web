import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Training Planner",
    short_name: "Planner",
    description:
      "Planificacion de entrenamientos y gestion de clases deportivas.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5ef",
    theme_color: "#14532d",
    lang: "es-AR",
  };
}

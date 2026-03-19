import type { MetadataRoute } from "next";

import { env } from "@/lib/config/env";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: env.NEXT_PUBLIC_APP_URL,
      lastModified: new Date(),
      priority: 1,
    },
  ];
}

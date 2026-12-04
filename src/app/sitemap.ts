import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: "2026-12-04",
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/privacidade`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/cookies`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified: "2026-12-04",
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}

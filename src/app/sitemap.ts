import type { MetadataRoute } from "next";
import { jlhContent } from "@/data/jlh-content";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectImages = Array.from(
    new Set([
      OG_IMAGE_URL,
      ...jlhContent.environments.items.map(
        (item) => `${SITE_URL}${item.media.src}`
      ),
    ])
  );

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 1.0,
      images: projectImages,
    },
    {
      url: `${SITE_URL}/privacidade`,
      lastModified: "2026-12-05",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/cookies`,
      lastModified: "2026-12-05",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}

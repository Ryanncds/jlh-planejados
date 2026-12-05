import type { MetadataRoute } from "next";
import { jlhContent } from "@/data/jlh-content";
import { SEO_LANDING_PAGES } from "@/data/seo-landing-pages";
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

  const landingEntries: MetadataRoute.Sitemap = SEO_LANDING_PAGES.map(
    (page) => ({
      url: `${SITE_URL}/${page.slug}`,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 0.9,
      images: page.gallery.map((media) => `${SITE_URL}${media.src}`),
    })
  );

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 1.0,
      images: projectImages,
    },
    ...landingEntries,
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
  ];
}

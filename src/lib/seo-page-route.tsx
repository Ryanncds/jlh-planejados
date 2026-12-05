import type { Metadata } from "next";
import { SeoLandingTemplate } from "@/components/SeoLandingTemplate";
import { SiteIconSprite } from "@/components/SiteIcons";
import { getSeoLandingPage } from "@/data/seo-landing-pages";
import { SITE_URL } from "@/lib/site-config";

export function buildSeoPageMetadata(slug: string): Metadata {
  const page = getSeoLandingPage(slug);
  if (!page) {
    throw new Error(`SEO landing page not found for slug: ${slug}`);
  }

  const primaryImage = page.gallery[0];
  const canonicalUrl = `${SITE_URL}/${page.slug}`;

  return {
    title: {
      absolute: page.metaTitle,
    },
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "pt-BR": canonicalUrl,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: canonicalUrl,
      siteName: "JLH Planejados",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [
        {
          url: `${SITE_URL}${primaryImage.src}`,
          secureUrl: `${SITE_URL}${primaryImage.src}`,
          width: 1200,
          height: 800,
          alt: primaryImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [`${SITE_URL}${primaryImage.src}`],
    },
  };
}

export function SeoLandingRoute({ slug }: { slug: string }) {
  const page = getSeoLandingPage(slug);
  if (!page) {
    throw new Error(`SEO landing page not found for slug: ${slug}`);
  }

  return (
    <>
      <SiteIconSprite />
      <SeoLandingTemplate page={page} />
    </>
  );
}

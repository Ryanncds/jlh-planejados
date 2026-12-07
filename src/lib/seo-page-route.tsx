import type { Metadata } from "next";
import { SeoLandingTemplate } from "@/components/SeoLandingTemplate";
import { SiteIconSprite } from "@/components/SiteIcons";
import { getSeoLandingPage } from "@/data/seo-landing-pages";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site-config";

export function buildSeoPageMetadata(slug: string): Metadata {
  const page = getSeoLandingPage(slug);
  if (!page) {
    throw new Error(`SEO landing page not found for slug: ${slug}`);
  }

  const landscapeImage = page.gallery.find(
    (item) => item.orientation === "landscape"
  );
  const ogImage = landscapeImage
    ? {
        url: `${SITE_URL}${landscapeImage.src}`,
        secureUrl: `${SITE_URL}${landscapeImage.src}`,
        alt: landscapeImage.alt,
      }
    : {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: page.metaTitle,
      };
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
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [ogImage.url],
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

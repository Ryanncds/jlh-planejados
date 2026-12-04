"use client";

import { jlhContent } from "@/data/jlh-content";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site-config";

export function JsonLdSchema() {
  const { brand, hero, contact } = jlhContent;

  const schema = {
    "@context": "https://schema.org",
    "@type": ["FurnitureStore", "HomeAndConstructionBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: brand.name,
    description: hero.description,
    url: SITE_URL,
    logo: `${SITE_URL}${brand.logo.src}`,
    image: OG_IMAGE_URL,
    telephone: "+55-11-99556-2828",
    address: {
      "@type": "PostalAddress",
      streetAddress: "R. das Américas, 60 - Vila Chacrinha (Botujuru)",
      addressLocality: "Campo Limpo Paulista",
      addressRegion: "SP",
      postalCode: "13238-110",
      addressCountry: "BR",
    },
    areaServed: [
      "Campo Limpo Paulista",
      "Jundiaí",
      "Várzea Paulista",
      "Itupeva",
      "Louveira",
      "Cabreúva",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      contact.socials.instagram.url,
      contact.socials.facebook.url,
      contact.socials.google.url,
    ],
    knowsAbout: [
      "Móveis planejados",
      "Marcenaria sob medida",
      "Cozinhas planejadas",
      "Áreas gourmet",
      "Closets sob medida",
      "Painéis planejados",
    ],
    keywords:
      "móveis planejados, marcenaria sob medida, cozinhas planejadas, áreas gourmet, closets, painéis, Jundiaí, Campo Limpo Paulista",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Ambientes planejados sob medida",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            serviceType: "Móveis planejados sob medida",
            name: "Cozinhas planejadas",
            description:
              "Cozinhas planejadas com torres quentes, puxadores tipo cava e modulação desenhada para o uso diário.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            serviceType: "Móveis planejados sob medida",
            name: "Áreas gourmet",
            description:
              "Áreas gourmet e cozinhas com ilha, painéis ripados amadeirados e armários superiores sob medida.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            serviceType: "Móveis planejados sob medida",
            name: "Closets e dormitórios sob medida",
            description:
              "Closets, roupeiros, cabeceiras e dormitórios desenhados de acordo com o espaço.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            serviceType: "Móveis planejados sob medida",
            name: "Painéis e salas (Living)",
            description:
              "Estantes contínuas, painéis ripados e armários projetados sob medida para a área social.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            serviceType: "Móveis planejados sob medida",
            name: "Banheiros e gabinetes planejados",
            description:
              "Gabinetes sob medida com ferragens resistentes à umidade e modulação adaptada aos pontos hidráulicos.",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

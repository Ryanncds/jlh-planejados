import { jlhContent } from "@/data/jlh-content";
import { HOME_FAQS } from "@/data/materials-reviews-faq";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site-config";

const SERVED_CITIES = [
  "Campo Limpo Paulista",
  "Jundiaí",
  "Várzea Paulista",
  "Itupeva",
  "Louveira",
  "Cabreúva",
] as const;

export function JsonLdSchema() {
  const { brand, hero, contact, environments } = jlhContent;

  const projectImages = Array.from(
    new Set([
      OG_IMAGE_URL,
      ...environments.items.slice(0, 3).map((item) => `${SITE_URL}${item.media.src}`),
    ])
  );

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["FurnitureStore", "HomeAndConstructionBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: brand.name,
        alternateName: [
          "JLHPlanejados",
          "jlhplanejados",
          "Marcenaria JLh móveis planejados",
          "Marcenaria JLH",
          "JLH Móveis Planejados",
        ],
        description: hero.description,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}${brand.logo.src}`,
          width: brand.logo.width,
          height: brand.logo.height,
        },
        image: projectImages,
        telephone: "+55-11-99556-2828",
        hasMap: contact.googleRating.url,
        geo: {
          "@type": "GeoCoordinates",
          latitude: -23.2284874,
          longitude: -46.7709492,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "R. das Américas, 60 - Vila Chacrinha (Botujuru)",
          addressLocality: "Campo Limpo Paulista",
          addressRegion: "SP",
          postalCode: "13238-110",
          addressCountry: "BR",
        },
        areaServed: SERVED_CITIES.map((city) => ({
          "@type": "City",
          name: `${city}, SP`,
        })),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+55-11-99556-2828",
          contactType: "sales",
          areaServed: "BR",
          availableLanguage: ["Portuguese"],
        },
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
                name: "Cozinhas planejadas",
                description: "Torres quentes, puxadores cava e modulação sob medida.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Áreas gourmet",
                description: "Ilhas, ripados amadeirados e armários sob medida.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Closets e dormitórios sob medida",
                description: "Closets, roupeiros e cabeceiras desenhados para o espaço.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Painéis e salas (Living)",
                description: "Estantes contínuas, painéis ripados e armários sociais.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Banheiros e gabinetes planejados",
                description: "Gabinetes sob medida resistentes à umidade.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Marcenaria comercial e quiosques",
                description: "Quiosques, balcões e mobiliário corporativo sob medida.",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: brand.name,
        alternateName: [
          "JLHPlanejados",
          "Marcenaria JLH",
          "JLH Planejados Móveis Sob Medida",
        ],
        inLanguage: "pt-BR",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: "JLH Planejados — Móveis Planejados em Jundiaí e Campo Limpo Paulista",
        description:
          "Marcenaria em Campo Limpo Paulista para Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
        inLanguage: "pt-BR",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${OG_IMAGE_URL}?v=3`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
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

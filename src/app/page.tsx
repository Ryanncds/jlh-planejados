import type { Metadata } from "next";
import { AmbientesSection } from "@/components/AmbientesSection";
import { ChristmasAmbient } from "@/components/ChristmasAmbient";
import { ContactFooter } from "@/components/ContactFooter";
import { EssenceSection } from "@/components/EssenceSection";
import { FaqSection } from "@/components/FaqSection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { MaterialsStudioSection } from "@/components/MaterialsStudioSection";
import { MobileBottomBar } from "@/components/mobile/MobileBottomBar";
import { ProcessSection } from "@/components/ProcessSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SiteIconSprite } from "@/components/SiteIcons";
import { SEASONAL_THEME } from "@/lib/seasonal";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site-config";

const OG_IMAGE_V3 = OG_IMAGE_URL;

export const metadata: Metadata = {
  title: {
    absolute:
      "JLH Planejados — Marcenaria em Campo Limpo Paulista e Jundiaí",
  },
  description:
    "Marcenaria em Campo Limpo Paulista com móveis planejados sob medida para Jundiaí e região. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
  keywords: [
    "marcenaria em Campo Limpo Paulista",
    "marcenaria em Campo Limpo",
    "Marcenaria JLH",
    "JLH Planejados",
    "JLHPlanejados",
    "jlhplanejados",
    "móveis planejados",
    "marcenaria sob medida",
    "móveis planejados Jundiaí",
    "móveis planejados Campo Limpo Paulista",
    "marcenaria Campo Limpo Paulista",
    "marcenaria Jundiaí",
    "móveis planejados Várzea Paulista",
    "móveis planejados Itupeva",
    "móveis planejados Louveira",
    "móveis planejados Cabreúva",
    "cozinhas planejadas",
    "áreas gourmet",
    "closets sob medida",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "pt-BR": `${SITE_URL}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${SITE_URL}/`,
    siteName: "JLH Planejados",
    title: "JLH Planejados — Marcenaria em Campo Limpo Paulista e Jundiaí",
    description:
      "Marcenaria em Campo Limpo Paulista com móveis planejados sob medida para Jundiaí e região. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
    images: [
      {
        url: OG_IMAGE_V3,
        secureUrl: OG_IMAGE_V3,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "JLH Planejados — Marcenaria e móveis planejados sob medida em Campo Limpo Paulista e Jundiaí",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JLH Planejados — Marcenaria em Campo Limpo Paulista e Jundiaí",
    description:
      "Marcenaria em Campo Limpo Paulista com móveis planejados sob medida para Jundiaí e região. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
    images: [OG_IMAGE_V3],
  },
};

export default function Home() {
  return (
    <>
      <JsonLdSchema />
      <SiteIconSprite />
      {SEASONAL_THEME.christmas && <ChristmasAmbient />}

      <div className="relative flex min-h-[100svh] flex-1 flex-col bg-obsidian">
        <Header />

        <main className="relative flex-1 bg-obsidian overflow-x-clip">
          <HeroSection />
          <EssenceSection />
          <AmbientesSection />
          <ProcessSection />
          <GuaranteeSection />
          <MaterialsStudioSection />
          <ReviewsSection />
          <FaqSection />
        </main>

        <ContactFooter />
        <MobileBottomBar />
      </div>
    </>
  );
}

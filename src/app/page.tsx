import type { Metadata } from "next";
import { AmbientesSection } from "@/components/AmbientesSection";
import { BrandPreloader } from "@/components/BrandPreloader";
import { ChristmasAmbient } from "@/components/ChristmasAmbient";
import { ContactFooter } from "@/components/ContactFooter";
import { EssenceSection } from "@/components/EssenceSection";
import { FaqSection } from "@/components/FaqSection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { Header } from "@/components/Header";
import { HeroDesktop } from "@/components/HeroDesktop";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { MaterialsStudioSection } from "@/components/MaterialsStudioSection";
import { MobileAmbientes } from "@/components/mobile/MobileAmbientes";
import { MobileBottomBar } from "@/components/mobile/MobileBottomBar";
import { MobileBudget } from "@/components/mobile/MobileBudget";
import { MobileEssence } from "@/components/mobile/MobileEssence";
import { MobileFooter } from "@/components/mobile/MobileFooter";
import { MobileGuarantee } from "@/components/mobile/MobileGuarantee";
import { MobileHeader } from "@/components/mobile/MobileHeader";
import { MobileHero } from "@/components/mobile/MobileHero";
import { MobileProcess } from "@/components/mobile/MobileProcess";
import { ProcessSection } from "@/components/ProcessSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SiteIconSprite } from "@/components/SiteIcons";
import { SEASONAL_THEME } from "@/lib/seasonal";
import { SITE_URL } from "@/lib/site-config";

const OG_IMAGE_V3 = `${SITE_URL}/images/og-jlh.jpg?v=3`;

export const metadata: Metadata = {
  title: {
    absolute:
      "JLH Planejados — Móveis Planejados em Jundiaí e Campo Limpo Paulista",
  },
  description:
    "Marcenaria em Campo Limpo Paulista para Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
  keywords: [
    "JLH Planejados",
    "JLHPlanejados",
    "jlhplanejados",
    "Marcenaria JLH",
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
    title: "JLH Planejados — Móveis Planejados em Jundiaí e Campo Limpo Paulista",
    description:
      "Marcenaria em Campo Limpo Paulista para Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
    images: [
      {
        url: OG_IMAGE_V3,
        secureUrl: OG_IMAGE_V3,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "JLH Planejados — Móveis planejados sob medida em Jundiaí e Campo Limpo Paulista",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JLH Planejados — Móveis Planejados em Jundiaí e Campo Limpo Paulista",
    description:
      "Marcenaria em Campo Limpo Paulista para Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
    images: [OG_IMAGE_V3],
  },
};

export default function Home() {
  return (
    <>
      <JsonLdSchema />
      <h1 className="sr-only">
        JLH Planejados — Móveis Planejados Sob Medida em Campo Limpo Paulista,
        Jundiaí e Região
      </h1>
      <SiteIconSprite />
      <BrandPreloader />
      {SEASONAL_THEME.christmas && <ChristmasAmbient />}

      <div className="relative flex min-h-[100svh] flex-1 flex-col bg-obsidian">
        <div className="hidden lg:block">
          <Header />
        </div>
        <div className="block lg:hidden">
          <MobileHeader />
        </div>

        <main className="relative flex-1 bg-obsidian overflow-x-clip">
          {/* Modelo Desktop Dedicado */}
          <div className="hidden lg:block">
            <section id="hero" className="relative z-10 w-full bg-[#141210]">
              <HeroDesktop />
            </section>
            <EssenceSection />
            <AmbientesSection />
            <ProcessSection />
            <GuaranteeSection />
          </div>

          {/* Modelo Mobile Dedicado (App Editorial) */}
          <div className="block lg:hidden">
            <MobileHero />
            <MobileEssence />
            <MobileAmbientes />
            <MobileProcess />
            <MobileGuarantee />
          </div>

          {/* Blocos Editoriais Responsivos Compartilhados */}
          <MaterialsStudioSection />
          <ReviewsSection />
          <FaqSection />

          <div className="block lg:hidden">
            <MobileBudget />
          </div>
        </main>

        <div className="hidden lg:block">
          <ContactFooter />
        </div>
        <div className="block lg:hidden">
          <MobileFooter />
          <MobileBottomBar />
        </div>
      </div>
    </>
  );
}

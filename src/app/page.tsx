import { AmbientesSection } from "@/components/AmbientesSection";
import { BrandPreloader } from "@/components/BrandPreloader";
import { ChristmasAmbient } from "@/components/ChristmasAmbient";
import { ContactFooter } from "@/components/ContactFooter";
import { EssenceSection } from "@/components/EssenceSection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { Header } from "@/components/Header";
import { HeroDesktop } from "@/components/HeroDesktop";
import { MobileApp } from "@/components/mobile/MobileApp";
import { ProcessSection } from "@/components/ProcessSection";
import { SiteIconSprite } from "@/components/SiteIcons";
import { SEASONAL_THEME } from "@/lib/seasonal";

export default function Home() {
  return (
    <>
      <SiteIconSprite />
      <BrandPreloader />
      {SEASONAL_THEME.christmas && (
        <>
          <div
            aria-hidden="true"
            className="jlh-xmas-top-foil pointer-events-none fixed inset-x-0 top-0 z-[60]"
          />
          <ChristmasAmbient />
        </>
      )}

      {/* Modelo Desktop Dedicado */}
      <div className="hidden lg:flex lg:flex-col min-h-[100svh] flex-1 bg-obsidian">
        <Header />
        <main className="flex-1 bg-obsidian overflow-x-clip">
          <section id="hero" className="relative z-10 w-full bg-[#141210]">
            <HeroDesktop />
          </section>
          <EssenceSection />
          <AmbientesSection />
          <ProcessSection />
          <GuaranteeSection />
        </main>
        <ContactFooter />
      </div>

      {/* Modelo Mobile Dedicado (App Editorial) */}
      <MobileApp />
    </>
  );
}

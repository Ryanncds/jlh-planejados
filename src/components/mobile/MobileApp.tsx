import { MobileAmbientes } from "@/components/mobile/MobileAmbientes";
import { MobileBottomBar } from "@/components/mobile/MobileBottomBar";
import { MobileBudget } from "@/components/mobile/MobileBudget";
import { MobileEssence } from "@/components/mobile/MobileEssence";
import { MobileFooter } from "@/components/mobile/MobileFooter";
import { MobileGuarantee } from "@/components/mobile/MobileGuarantee";
import { MobileHeader } from "@/components/mobile/MobileHeader";
import { MobileHero } from "@/components/mobile/MobileHero";
import { MobileProcess } from "@/components/mobile/MobileProcess";

export function MobileApp() {
  return (
    <div className="relative block lg:hidden flex-1 bg-obsidian">
      <MobileHeader />
      <main className="relative flex-1 bg-obsidian overflow-x-clip">
        <MobileHero />
        <MobileEssence />
        <MobileAmbientes />
        <MobileProcess />
        <MobileGuarantee />
        <MobileBudget />
      </main>
      <MobileFooter />
      <MobileBottomBar />
    </div>
  );
}

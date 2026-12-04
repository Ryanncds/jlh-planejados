import { HeroDesktop } from "@/components/HeroDesktop";
import { HeroMobile } from "@/components/HeroMobile";

export function HeroSection() {
  return (
    <section id="hero" className="relative z-10 w-full bg-[#141210]">
      <HeroDesktop />
      <HeroMobile />
    </section>
  );
}

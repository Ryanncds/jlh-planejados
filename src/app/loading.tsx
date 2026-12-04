import Image from "next/image";
import { SawBladeIcon } from "@/components/SawBladeIcon";
import { jlhContent } from "@/data/jlh-content";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[120] flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#141210] text-[#F5F2EB] select-none pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)]"
    >
      <span className="sr-only">Carregando JLH Planejados</span>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 48%, rgba(197,164,126,0.08), transparent 60%)",
        }}
      />
      <div className="hero-grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <Image
          src={jlhContent.brand.logo.src}
          alt={jlhContent.brand.logo.alt}
          width={56}
          height={56}
          priority
          unoptimized
          className="h-14 w-14 aspect-square object-contain"
        />

        <span className="mt-3.5 font-display text-xs font-semibold tracking-[0.26em] text-[#F5F2EB]">
          {jlhContent.brand.shortName}
        </span>

        <div
          aria-hidden="true"
          className="relative my-7 flex w-48 items-center justify-center sm:w-56"
        >
          <div className="h-px w-full overflow-hidden bg-[#C5A47E]/18">
            <div className="loading-ruler-filament h-full w-full origin-left bg-gradient-to-r from-transparent via-[#C5A47E] to-[#F5F2EB]/90" />
          </div>

          <span
            className="pointer-events-none absolute h-[18px] w-[18px] rounded-full"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(245,242,235,0.55) 0%, rgba(197,164,126,0.28) 45%, transparent 72%)",
            }}
          />

          <div
            className="absolute animate-spin motion-reduce:animate-none will-change-transform"
            style={{ animationDuration: "2.4s" }}
          >
            <SawBladeIcon
              idPrefix="loading-saw"
              className="h-10 w-10 sm:h-[46px] sm:w-[46px]"
            />
          </div>
        </div>

        <span className="font-sans text-[11px] tracking-[0.14em] text-[#F5F2EB]/45">
          {jlhContent.brand.region}
        </span>
      </div>
    </div>
  );
}

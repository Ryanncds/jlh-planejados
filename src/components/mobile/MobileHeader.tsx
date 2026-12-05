"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/BrandLogo";
import { scrollToMobileTop } from "@/components/mobile/mobileScroll";
import { jlhContent } from "@/data/jlh-content";
import { SEASONAL_THEME } from "@/lib/seasonal";

export function MobileHeader() {
  const [showIsland, setShowIsland] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const heroHeight =
        document.getElementById("m-hero")?.offsetHeight || window.innerHeight;
      const enterY = Math.max(window.innerHeight * 0.65, heroHeight * 0.68);
      const exitY = Math.max(window.innerHeight * 0.56, heroHeight * 0.58);
      const y = window.scrollY;

      setShowIsland((prev) => {
        if (!prev && y > enterY) return true;
        if (prev && y < exitY) return false;
        return prev;
      });
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, []);

  return (
    <>
      {/* Estado 1 — Assinatura de Maison no topo do Hero (rola junto com a abertura) */}
      <header className="absolute top-0 inset-x-0 z-30 pointer-events-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[calc(env(safe-area-inset-top,0px)+8.5rem)] bg-gradient-to-b from-[#141210]/90 via-[#141210]/48 to-transparent"
        />

        <div className="relative z-10 flex flex-col items-center pt-[calc(env(safe-area-inset-top,0px)+20px)] px-3">
          <a
            href="#m-hero"
            onClick={(event) => {
              event.preventDefault();
              scrollToMobileTop();
            }}
            aria-label={`${jlhContent.brand.name} — Início`}
            className="pointer-events-auto inline-flex items-center gap-2.5 min-[390px]:gap-3 max-w-full"
          >
            <BrandLogo
              alt={jlhContent.brand.logo.alt}
              width={jlhContent.brand.logo.width}
              height={jlhContent.brand.logo.height}
              unoptimized
              loading="eager"
              className="w-12 h-12"
              imgClassName="drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]"
            />

            <span
              aria-hidden="true"
              className="h-6 w-px shrink-0 bg-[#C5A47E]/45"
            />

            <span className="flex flex-col text-left min-w-0">
              <span className="font-display text-[14px] font-semibold tracking-[0.18em] text-[#F5F2EB] leading-none whitespace-nowrap [text-shadow:0_1px_12px_rgba(20,18,16,0.75)]">
                {jlhContent.brand.shortName}
              </span>
              <span className="font-sans text-[11px] font-normal tracking-[0.06em] text-[#F5F2EB]/75 mt-1 leading-none whitespace-nowrap [text-shadow:0_1px_10px_rgba(20,18,16,0.75)]">
                {jlhContent.brand.region}
              </span>
            </span>
          </a>

          {SEASONAL_THEME.christmas && (
            <span className="mt-2 inline-flex items-center gap-2.5 font-sans text-[11px] font-medium tracking-[0.08em] text-[#E8D5B7]/92 [text-shadow:0_1px_10px_rgba(20,18,16,0.9)]">
              <span aria-hidden="true" className="h-px w-4 bg-[#C5A47E]/60" />
              <span>{SEASONAL_THEME.holidayLabel}</span>
              <span aria-hidden="true" className="h-px w-4 bg-[#C5A47E]/60" />
            </span>
          )}
        </div>
      </header>

      {/* Estado 2 — Ilha Dinâmica Minimalista ao sair do Hero */}
      <div
        data-mobile-header
        aria-hidden={!showIsland}
        className="fixed top-0 inset-x-0 z-[75] pointer-events-none pt-[calc(env(safe-area-inset-top,0px)+10px)] px-4 flex justify-center"
      >
        <button
          type="button"
          onClick={scrollToMobileTop}
          tabIndex={showIsland ? 0 : -1}
          aria-label="Voltar ao topo — JLH Planejados"
          className={`w-fit mx-auto inline-flex items-center gap-2.5 rounded-full px-4 py-2 bg-[#141210]/84 backdrop-blur-2xl border border-[#F5F2EB]/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_12px_32px_rgba(0,0,0,0.45)] cursor-pointer transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
            SEASONAL_THEME.christmas ? "jlh-xmas-dock-rim" : ""
          } ${
            reducedMotion ? "duration-0" : "duration-300"
          } ${
            showIsland
              ? "pointer-events-auto opacity-100 translate-y-0 active:scale-[0.97]"
              : "pointer-events-none opacity-0 -translate-y-4"
          }`}
        >
          <BrandLogo
            alt=""
            hatVariant="compact"
            width={jlhContent.brand.logo.width}
            height={jlhContent.brand.logo.height}
            loading="lazy"
            unoptimized
            className="w-8 h-8"
            imgClassName="drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
          />

          <span className="font-display text-[11.5px] font-semibold tracking-[0.2em] text-[#F5F2EB] leading-none whitespace-nowrap">
            {jlhContent.brand.shortName}
          </span>

          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 pl-2 border-l border-[#C5A47E]/30"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                SEASONAL_THEME.christmas ? "bg-[#C81E24]" : "bg-[#C5A47E]"
              }`}
            />
            <svg
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3 w-3 text-[#C5A47E]/85"
            >
              <path d="M6 9.5V2.5" />
              <path d="M2.75 5.75L6 2.5l3.25 3.25" />
            </svg>
          </span>
        </button>
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/BrandLogo";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { SEASONAL_THEME } from "@/lib/seasonal";

function scrollToTop() {
  if (document.documentElement.classList.contains("lenis")) {
    window.dispatchEvent(
      new CustomEvent("jlh:scroll-to", { detail: { top: 0 } })
    );
    return;
  }
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

export function Header() {
  const [desktopScrolled, setDesktopScrolled] = useState(false);
  const [showMobileIsland, setShowMobileIsland] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const y = window.scrollY;
      const isDesktop = window.innerWidth >= 1024;

      if (isDesktop) {
        setShowMobileIsland(false);
        setDesktopScrolled((prev) => {
          if (!prev && y > 48) return true;
          if (prev && y < 24) return false;
          return prev;
        });
      } else {
        const heroHeight =
          document.getElementById("hero")?.offsetHeight || window.innerHeight;
        const enterY = Math.max(window.innerHeight * 0.58, heroHeight * 0.62);
        const exitY = Math.max(window.innerHeight * 0.48, heroHeight * 0.52);
        setShowMobileIsland((prev) => {
          if (!prev && y > enterY) return true;
          if (prev && y < exitY) return false;
          return prev;
        });
      }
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
      {/* Único <header> — topo centralizado no mobile (rola com o Hero) e barra completa no desktop */}
      <header
        data-site-header
        className="absolute lg:fixed top-0 inset-x-0 z-50 w-full pointer-events-none"
      >
        {/* Mobile Estado 1: assinatura centralizada da Maison no topo da primeira tela */}
        <div className="lg:hidden relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[calc(env(safe-area-inset-top,0px)+8rem)] bg-gradient-to-b from-[#141210]/90 via-[#141210]/48 to-transparent"
          />
          <div className="relative z-10 flex flex-col items-center pt-[calc(env(safe-area-inset-top,0px)+18px)] px-4">
            <a
              href="#hero"
              onClick={(event) => {
                event.preventDefault();
                scrollToTop();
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
                className="w-11 h-11 sm:w-12 sm:h-12"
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
                <span className="font-sans text-[11px] font-normal tracking-[0.06em] text-[#F5F2EB]/78 mt-1 leading-none whitespace-nowrap [text-shadow:0_1px_10px_rgba(20,18,16,0.75)]">
                  {jlhContent.brand.region}
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Desktop: Gradiente + Barra completa com navegação e CTA */}
        <div className="hidden lg:block">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#141210]/78 via-[#141210]/25 to-transparent transition-opacity duration-300 ease-out ${
              desktopScrolled ? "opacity-0" : "opacity-100"
            }`}
          />

          <div
            className={`relative z-10 w-full transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              desktopScrolled ? "pt-3 px-5" : "pt-0 px-0"
            }`}
          >
            <div
              className={`pointer-events-auto relative mx-auto flex w-full items-center justify-between gap-4 transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                desktopScrolled
                  ? "max-w-6xl py-2.5 px-6"
                  : "max-w-[1440px] py-5 px-[var(--container-margin)]"
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 z-0 rounded-full bg-[#141210]/84 backdrop-blur-2xl border border-[#F5F2EB]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_36px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                  SEASONAL_THEME.christmas ? "jlh-xmas-dock-rim" : ""
                } ${
                  desktopScrolled
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-[0.985]"
                }`}
              />

              <a
                href="#hero"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToTop();
                }}
                aria-label={`${jlhContent.brand.name} — Início`}
                className="relative z-10 group inline-flex items-center gap-3.5 shrink-0"
              >
                <BrandLogo
                  alt={jlhContent.brand.logo.alt}
                  width={64}
                  height={64}
                  loading="eager"
                  unoptimized
                  className={`h-[52px] w-[52px] origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    desktopScrolled ? "scale-[0.84]" : "scale-100"
                  }`}
                  imgClassName="drop-shadow-[0_3px_12px_rgba(0,0,0,0.5)]"
                />

                <span
                  aria-hidden="true"
                  className="h-8 w-px bg-[#C5A47E]/35"
                />

                <span className="flex flex-col text-left">
                  <span className="font-display text-[1rem] font-semibold tracking-[0.13em] leading-none text-[#F5F2EB]">
                    {jlhContent.brand.shortName}
                  </span>
                  <span className="mt-1 font-sans text-[0.74rem] leading-none tracking-[0.02em] text-[#C5A47E]">
                    {jlhContent.brand.region}
                  </span>
                </span>
              </a>

              <nav
                aria-label="Navegação principal"
                className="relative z-10 flex items-center gap-7"
              >
                {jlhContent.navigation.items.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="nav-link-arch text-[0.9375rem] font-normal text-[#F5F2EB]/90 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="relative z-10 flex items-center shrink-0">
                <LuxuryButton
                  variant="navbar"
                  size="sm"
                  href={jlhContent.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { location: "header" })
                  }
                >
                  {jlhContent.navigation.cta.label}
                </LuxuryButton>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Estado 2: Ilha Flutuante estilo iPhone ao rolar após o Hero */}
      <div
        data-mobile-island
        aria-hidden={!showMobileIsland}
        className="lg:hidden fixed top-0 inset-x-0 z-[75] pointer-events-none pt-[calc(env(safe-area-inset-top,0px)+10px)] px-4 flex justify-center"
      >
        <button
          type="button"
          onClick={scrollToTop}
          tabIndex={showMobileIsland ? 0 : -1}
          aria-label="Voltar ao topo — JLH Planejados"
          className={`w-fit mx-auto inline-flex items-center gap-2.5 rounded-full px-4 py-2 bg-[#141210]/88 backdrop-blur-2xl border border-[#F5F2EB]/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_12px_32px_rgba(0,0,0,0.45)] cursor-pointer transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
            reducedMotion ? "duration-0" : "duration-300"
          } ${
            showMobileIsland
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
            <span className="h-1.5 w-1.5 rounded-full bg-[#C5A47E]" />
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

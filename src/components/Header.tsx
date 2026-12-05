"use client";

import { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 48) return true;
        if (prev && y < 24) return false;
        return prev;
      });
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    scheduleCheck();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
    };
  }, []);

  return (
    <header
      data-site-header
      className="fixed top-0 inset-x-0 z-50 w-full pointer-events-none"
    >
      {/* Gradiente superior do Hero para legibilidade antes do scroll */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#141210]/80 via-[#141210]/30 to-transparent transition-opacity duration-300 ease-out ${
          scrolled ? "opacity-0" : "opacity-100"
        }`}
      />

      <div
        className={`relative z-10 w-full pt-[env(safe-area-inset-top,0px)] transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "px-3 sm:px-5" : "px-0"
        }`}
      >
        <div
          className={`transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled ? "pt-2.5 lg:pt-3" : "pt-0"
          }`}
        >
          <div
            className={`pointer-events-auto relative mx-auto flex w-full items-center justify-between gap-3 sm:gap-4 transition-[max-width,padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled
                ? "max-w-6xl py-2 px-4 sm:px-6"
                : "max-w-[1440px] py-3.5 md:py-5 px-[var(--container-margin)]"
            }`}
          >
            {/* Ilha de vidro dedicada quando em scroll */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-0 rounded-full bg-[#141210]/86 backdrop-blur-2xl border border-[#F5F2EB]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_36px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                SEASONAL_THEME.christmas ? "jlh-xmas-dock-rim" : ""
              } ${
                scrolled ? "opacity-100 scale-100" : "opacity-0 scale-[0.985]"
              }`}
            />

            <a
              href="#hero"
              onClick={(event) => {
                event.preventDefault();
                scrollToTop();
              }}
              aria-label={`${jlhContent.brand.name} — Início`}
              className="relative z-10 group inline-flex items-center gap-2.5 md:gap-3.5 shrink-0"
            >
              <BrandLogo
                alt={jlhContent.brand.logo.alt}
                width={64}
                height={64}
                loading="eager"
                unoptimized
                className={`h-10 w-10 sm:h-11 sm:w-11 md:h-[52px] md:w-[52px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  scrolled ? "scale-[0.84]" : "scale-100"
                }`}
                imgClassName="drop-shadow-[0_3px_12px_rgba(0,0,0,0.5)]"
              />

              <span
                aria-hidden="true"
                className="h-6 md:h-8 w-px bg-[#C5A47E]/35"
              />

              <span className="flex flex-col text-left">
                <span className="font-display text-[0.82rem] md:text-[1rem] font-semibold tracking-[0.14em] leading-none text-[#F5F2EB] whitespace-nowrap">
                  {jlhContent.brand.shortName}
                </span>
                <span className="mt-1 font-sans text-[0.6875rem] sm:text-[0.74rem] leading-none tracking-[0.02em] text-[#C5A47E] whitespace-nowrap">
                  {jlhContent.brand.region}
                </span>
              </span>
            </a>

            <nav
              aria-label="Navegação principal"
              className="relative z-10 hidden lg:flex items-center gap-7"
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

            <div className="relative z-10 flex items-center gap-2 shrink-0">
              <LuxuryButton
                variant="navbar"
                size="sm"
                href={jlhContent.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "header" })
                }
                className="hidden sm:inline-flex"
              >
                {jlhContent.navigation.cta.label}
              </LuxuryButton>

              <a
                href="#orcamento"
                className="inline-flex sm:hidden h-9 items-center justify-center rounded-[2px] bg-[#C5A47E] px-3.5 font-sans text-[0.78rem] font-medium tracking-[0.02em] text-[#141210] transition-colors duration-200 active:bg-[#B5926A]"
              >
                Orçamento
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { SEASONAL_THEME } from "@/lib/seasonal";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    let rafId = 0;
    let listening = false;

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

    const syncListener = () => {
      if (desktopQuery.matches && !listening) {
        listening = true;
        scheduleCheck();
        window.addEventListener("scroll", scheduleCheck, { passive: true });
      } else if (!desktopQuery.matches && listening) {
        listening = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        window.removeEventListener("scroll", scheduleCheck);
      }
    };

    syncListener();
    desktopQuery.addEventListener("change", syncListener);

    return () => {
      desktopQuery.removeEventListener("change", syncListener);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (listening) {
        window.removeEventListener("scroll", scheduleCheck);
      }
    };
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full pointer-events-none">
      {/* Camada 1: gradiente superior do Hero */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#141210]/75 via-[#141210]/25 to-transparent transition-opacity duration-300 ease-out ${
          scrolled ? "opacity-0" : "opacity-100"
        }`}
      />

      <div
        className={`relative z-10 w-full transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "pt-3 px-3 sm:px-5" : "pt-0 px-0"
        }`}
      >
        {/* Camada 2: posicionamento e largura sem fundo/borda/blur */}
        <div
          className={`pointer-events-auto relative mx-auto flex w-full items-center justify-between gap-4 transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "max-w-6xl py-2.5 px-5 sm:px-6"
              : "max-w-[1440px] py-4 md:py-5 px-[var(--container-margin)]"
          }`}
        >
          {/* Camada 3: ilha de vidro dedicada sempre rounded-full */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-0 rounded-full bg-[#141210]/82 backdrop-blur-2xl border border-[#F5F2EB]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_36px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
              SEASONAL_THEME.christmas ? "jlh-xmas-dock-rim" : ""
            } ${
              scrolled ? "opacity-100 scale-100" : "opacity-0 scale-[0.985]"
            }`}
          />

          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              window.dispatchEvent(
                new CustomEvent("jlh:scroll-to", { detail: { top: 0 } })
              );
            }}
            aria-label={`${jlhContent.brand.name} — Início`}
            className="relative z-10 group inline-flex items-center gap-3 md:gap-3.5 shrink-0"
          >
            <BrandLogo
              alt={jlhContent.brand.logo.alt}
              width={64}
              height={64}
              loading="eager"
              unoptimized
              className={`h-11 w-11 md:h-[52px] md:w-[52px] origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled ? "scale-[0.84]" : "scale-100"
              }`}
              imgClassName="drop-shadow-[0_3px_12px_rgba(0,0,0,0.5)]"
            />

            <span aria-hidden="true" className="h-6 md:h-8 w-px bg-[#C5A47E]/35" />

            <span className="flex flex-col text-left">
              <span className="font-display text-[0.84rem] md:text-[1rem] font-semibold tracking-[0.13em] leading-none text-[#F5F2EB]">
                {jlhContent.brand.shortName}
              </span>
              <span className="mt-1 font-sans text-[0.6875rem] sm:text-[0.74rem] leading-none tracking-[0.02em] text-[#C5A47E]">
                {jlhContent.brand.region}
              </span>
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="relative z-10 hidden md:flex items-center gap-7"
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

          <div className="relative z-10 hidden md:flex items-center shrink-0">
            <LuxuryButton
              variant="primary"
              size="sm"
              href={jlhContent.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "header" })}
            >
              {jlhContent.navigation.cta.label}
            </LuxuryButton>
          </div>
        </div>
      </div>
    </header>
  );
}

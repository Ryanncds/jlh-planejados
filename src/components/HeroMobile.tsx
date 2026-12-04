"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { EASE_EXPO } from "@/lib/motion";

const SLIDE_DURATION_MS = 5200;
const MOBILE_EASE = EASE_EXPO;

export function HeroMobile() {
  const {
    titlePrefix,
    titleAccent,
    mobileDescription,
    primaryCta,
    secondaryCta,
    mobileSlides,
    authorityLine,
    credential,
  } = jlhContent.hero;
  const { whatsappUrl } = jlhContent.contact;

  const [activeSlide, setActiveSlide] = useState(0);
  const reducedMotion = useReducedMotion() ?? false;
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % mobileSlides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeSlide, mobileSlides.length, reducedMotion]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) {
        setActiveSlide((prev) => (prev + 1) % mobileSlides.length);
      } else {
        setActiveSlide(
          (prev) => (prev - 1 + mobileSlides.length) % mobileSlides.length
        );
      }
    }
  };

  const currentSlide = mobileSlides[activeSlide] ?? mobileSlides[0];

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="lg:hidden relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#141210] text-[#F5F2EB] touch-pan-y"
    >
      {/* Fotografia luminosa em tela cheia adaptada para o recorte vertical */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: MOBILE_EASE }}
            className="absolute inset-0"
          >
            <div
              className="hero-kenburns absolute inset-0"
              style={{
                transformOrigin: activeSlide % 2 ? "60% 44%" : "40% 56%",
              }}
            >
              <Image
                src={currentSlide.src}
                alt={currentSlide.alt}
                fill
                priority
                loading="eager"
                sizes="100vw"
                draggable={false}
                style={{ objectPosition: currentSlide.objectPosition }}
                className="object-cover select-none brightness-[0.98] contrast-[1.03] saturate-[1.05]"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Scrim suave apenas no topo atrás da logo e na base atrás do texto */}
      <div
        aria-hidden="true"
        className="hero-mobile-atmosphere pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 z-[3]"
      />

      {/* Base editorial alinhada ao DNA do Hero Desktop */}
      <div className="relative z-10 container-arch pt-[calc(88px+env(safe-area-inset-top))] pb-[calc(1.25rem+env(safe-area-inset-bottom))] flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="font-display font-semibold text-[clamp(1.95rem,8.2vw,2.65rem)] leading-[1.02] tracking-[-0.032em] text-[#F5F2EB] max-w-[16ch] text-balance">
            {titlePrefix}{" "}
            <span className="text-[#C5A47E]">{titleAccent}</span>
          </h1>

          <p className="font-sans text-[0.92rem] leading-[1.48] text-[#F5F2EB]/82 max-w-[36ch]">
            {mobileDescription}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <LuxuryButton
            variant="champagne"
            size="md"
            pulseSweep
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            {primaryCta.label}
          </LuxuryButton>

          <LuxuryButton
            variant="glass"
            size="md"
            icon="arrow-down-right"
            showOrb={false}
            href={secondaryCta.href}
            className="w-full sm:w-auto"
          >
            {secondaryCta.label}
          </LuxuryButton>
        </div>

        {/* Seletor com 4 miniaturas reais na base, espelhando o Hero Desktop */}
        <div
          role="tablist"
          aria-label="Selecionar foto em destaque"
          className="dock-arch rounded-[12px] p-2 grid grid-cols-4 gap-2"
        >
          {mobileSlides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            const isPast = idx < activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Projeto ${idx + 1}: ${slide.label}`}
                onClick={() => setActiveSlide(idx)}
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border transition-all duration-200 cursor-pointer active:scale-[0.97] ${
                  isActive
                    ? "border-[#C5A47E] ring-1 ring-[#C5A47E]/65 opacity-100"
                    : "border-white/12 opacity-60 hover:opacity-90"
                }`}
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="22vw"
                  style={{ objectPosition: slide.objectPosition }}
                  className="object-cover"
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-black/45"
                >
                  {isActive ? (
                    <motion.span
                      key={`progress-mobile-${slide.id}-${activeSlide}`}
                      initial={{ scaleX: reducedMotion ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: reducedMotion
                          ? 0
                          : SLIDE_DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      className="block h-full w-full origin-left bg-[#C5A47E]"
                    />
                  ) : (
                    <span
                      className={`block h-full w-full transition-colors duration-300 ${
                        isPast ? "bg-[#C5A47E]/60" : "bg-transparent"
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <a
          href={credential.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center justify-center gap-2 font-sans text-[0.8125rem] font-medium text-[#F5F2EB]/82 active:opacity-75"
        >
          <span className="text-[#C5A47E]" aria-hidden="true">
            ★
          </span>
          <span>{authorityLine.replace("5,0 ★ · ", "5,0 · ")}</span>
        </a>
      </div>
    </div>
  );
}

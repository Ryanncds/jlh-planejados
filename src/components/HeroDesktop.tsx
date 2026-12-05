"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChristmasAmbient } from "@/components/ChristmasAmbient";
import { LuxuryButton } from "@/components/LuxuryButton";
import { IconFacebook, IconInstagram, IconWhatsApp } from "@/components/SiteIcons";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_EXPO, WIPE_HIDDEN, WIPE_SHOWN } from "@/lib/motion";
import { SEASONAL_THEME } from "@/lib/seasonal";

const SLIDE_DURATION_MS = 5200;
const HERO_EASE = EASE_EXPO;

export function HeroDesktop() {
  const {
    titleLines,
    description,
    primaryCta,
    secondaryCta,
    slides,
    credential,
  } = jlhContent.hero;
  const { whatsappUrl, socials } = jlhContent.contact;

  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  const containerRef = useRef<HTMLDivElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!isDesktop || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeSlide, isDesktop, reducedMotion, slides.length]);

  useEffect(() => {
    if (!isDesktop || reducedMotion) return;

    let cancelled = false;
    let revertMm: (() => void) | null = null;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();

        mm.add(
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          () => {
            const ctx = gsap.context(() => {
              const trigger = {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              };

              if (bgParallaxRef.current && containerRef.current) {
                gsap.to(bgParallaxRef.current, {
                  yPercent: 12,
                  scale: 1.06,
                  transformOrigin: "50% 100%",
                  ease: "none",
                  scrollTrigger: trigger,
                });
              }

              if (contentRef.current && containerRef.current) {
                gsap.to(contentRef.current, {
                  y: -84,
                  ease: "none",
                  scrollTrigger: trigger,
                });
              }

              if (railRef.current && containerRef.current) {
                gsap.to(railRef.current, {
                  y: -36,
                  ease: "none",
                  scrollTrigger: trigger,
                });
              }
            }, containerRef);

            return () => ctx.revert();
          }
        );

        revertMm = () => mm.revert();
      }
    );

    return () => {
      cancelled = true;
      revertMm?.();
    };
  }, [isDesktop, reducedMotion]);

  const currentSlide = slides[activeSlide] ?? slides[0];

  return (
    <div
      ref={containerRef}
      className="relative hidden lg:flex h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#141210]"
    >
      {/* Fotografia horizontal luminosa com crossfade e micro-zoom */}
      <div
        ref={bgParallaxRef}
        className="absolute inset-0 overflow-hidden will-change-transform"
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: HERO_EASE }}
            className="absolute inset-0"
          >
            <div
              className="hero-kenburns absolute inset-0"
              style={{
                transformOrigin: activeSlide % 2 ? "62% 46%" : "38% 54%",
              }}
            >
              <Image
                src={currentSlide.src}
                alt={currentSlide.alt}
                fill
                priority
                fetchPriority="high"
                sizes="100vw"
                style={{ objectPosition: currentSlide.objectPosition }}
                className="object-cover brightness-[0.98] contrast-[1.03] saturate-[1.05]"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Scrims localizados preservando a luminosidade da madeira e do mármore */}
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 z-[3]"
      />
      {SEASONAL_THEME.christmas && (
        <>
          <div
            aria-hidden="true"
            className="jlh-xmas-hero-glow pointer-events-none absolute inset-0 z-[3]"
          />
          <ChristmasAmbient mode="desktop" />
        </>
      )}

      {/* Lateral esquerda minimalista com ícones reais clicáveis e filete champagne */}
      <aside
        ref={railRef}
        aria-label="Canais oficiais da JLH Planejados"
        className="absolute left-6 xl:left-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-3.5"
      >
        <span aria-hidden="true" className="h-12 w-px bg-[#C5A47E]/40" />

        <a
          href={socials.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("social_click", {
              network: "Instagram",
              location: "hero_desktop",
            })
          }
          aria-label="Instagram da JLH Planejados"
          className="jlh-soc-d"
        >
          <IconInstagram />
        </a>

        <a
          href={socials.facebook.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("social_click", {
              network: "Facebook",
              location: "hero_desktop",
            })
          }
          aria-label="Facebook da JLH Planejados"
          className="jlh-soc-d"
        >
          <IconFacebook />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", { location: "hero_desktop" })
          }
          aria-label="WhatsApp da JLH Planejados"
          className="jlh-soc-d"
        >
          <IconWhatsApp />
        </a>

        <span aria-hidden="true" className="h-12 w-px bg-[#C5A47E]/40" />
      </aside>

      {/* Conteúdo principal de estúdio — alinhamento inferior com margem segura para a barra lateral */}
      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-[var(--container-margin)] lg:pl-20 xl:pl-24 pt-32 pb-12 will-change-transform"
      >
        <div className="flex flex-row items-end justify-between gap-10">
          <div className="flex flex-col gap-5 max-w-[600px]">
            <h1 className="type-display text-[#F5F2EB] max-w-[15ch]">
              {titleLines.map((line, idx) => {
                const isAccent = idx === titleLines.length - 1;
                return (
                  <span
                    key={line}
                    className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
                  >
                    <motion.span
                      initial={reducedMotion ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 1.05,
                        delay: 0.42 + idx * 0.07,
                        ease: HERO_EASE,
                      }}
                      className={`block will-change-transform ${
                        isAccent ? "text-[#C5A47E]" : "text-[#F5F2EB]"
                      }`}
                    >
                      {line}
                      {idx < titleLines.length - 1 ? " " : ""}
                    </motion.span>
                  </span>
                );
              })}
            </h1>

            <motion.p
              initial={reducedMotion ? false : { clipPath: WIPE_HIDDEN, y: 12 }}
              animate={{ clipPath: WIPE_SHOWN, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease: HERO_EASE }}
              className="font-sans text-[1.02rem] leading-[1.6] text-[#F5F2EB]/84 max-w-[44ch]"
            >
              {description}
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { clipPath: WIPE_HIDDEN, y: 14 }}
              animate={{ clipPath: WIPE_SHOWN, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8, ease: HERO_EASE }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <LuxuryButton
                variant="champagne"
                size="md"
                pulseSweep
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "hero_desktop" })
                }
              >
                {primaryCta.label}
              </LuxuryButton>

              <LuxuryButton
                variant="glass"
                size="md"
                icon="arrow-down-right"
                showOrb={false}
                href={secondaryCta.href}
              >
                {secondaryCta.label}
              </LuxuryButton>
            </motion.div>

            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
              <a
                href={credential.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("google_reviews_click", { location: "hero_desktop" })
                }
                className="inline-flex w-fit min-h-[36px] items-center gap-2 type-label text-[#F5F2EB]/82 transition-colors duration-200 hover:text-white"
              >
                <span className="text-[#C5A47E]" aria-hidden="true">
                  ★
                </span>
                <span>5,0 · Avaliações reais no Google</span>
              </a>

              {SEASONAL_THEME.christmas && (
                <>
                  <span
                    aria-hidden="true"
                    className="h-3 w-px bg-[#C5A47E]/30"
                  />
                  <span className="inline-flex items-center gap-1.5 type-label text-[#C5A47E]/90">
                    <span aria-hidden="true">✦</span>
                    <span>{SEASONAL_THEME.greeting}</span>
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Seletor visual interativo com miniaturas reais no canto inferior direito */}
          <div
            role="tablist"
            aria-label="Selecionar foto em destaque"
            className="dock-arch shrink-0 rounded-[12px] p-2.5 flex items-center gap-2.5"
          >
            {slides.map((slide, idx) => {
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
                  className={`group jlh-thumb w-[92px] xl:w-[108px] aspect-[16/10] rounded-[6px] ${
                    isActive ? "jlh-thumb--on" : ""
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="120px"
                    style={{ objectPosition: slide.objectPosition }}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-black/45"
                  >
                    {isActive ? (
                      <motion.span
                        key={`progress-desktop-${slide.id}-${activeSlide}`}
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
                          isPast ? "bg-[#C5A47E]/65" : "bg-transparent"
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

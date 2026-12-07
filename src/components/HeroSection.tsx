"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LuxuryButton } from "@/components/LuxuryButton";
import { IconFacebook, IconInstagram, IconWhatsApp } from "@/components/SiteIcons";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_SOFT_CLOSE } from "@/lib/motion";
import { useViewportMode } from "@/lib/useViewportMode";

const SLIDE_DURATION_MS = 5200;

export function HeroSection() {
  const {
    titleLines,
    description,
    mobileDescription,
    primaryCta,
    secondaryCta,
    slides,
    mobileHeroSlides,
    credential,
  } = jlhContent.hero;
  const { whatsappUrl, socials } = jlhContent.contact;

  const viewportMode = useViewportMode();
  const isMobile = viewportMode === "mobile";
  const activeSlides = isMobile ? mobileHeroSlides : slides;

  const [activeSlide, setActiveSlide] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  const containerRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const selectSlide = useCallback(
    (updater: number | ((prev: number) => number)) => {
      setHasInteracted(true);
      setActiveSlide((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        return (next + activeSlides.length) % activeSlides.length;
      });
    },
    [activeSlides.length]
  );

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      selectSlide((prev) => prev + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeSlide, reducedMotion, selectSlide]);

  useEffect(() => {
    if (reducedMotion) return;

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
                  yPercent: 10,
                  scale: 1.05,
                  transformOrigin: "50% 100%",
                  ease: "none",
                  scrollTrigger: { ...trigger },
                });
              }

              if (contentRef.current && containerRef.current) {
                gsap.to(contentRef.current, {
                  y: -64,
                  ease: "none",
                  scrollTrigger: { ...trigger },
                });
              }

              if (railRef.current && containerRef.current) {
                gsap.to(railRef.current, {
                  y: -28,
                  ease: "none",
                  scrollTrigger: { ...trigger },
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
  }, [reducedMotion]);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (!touchStartRef.current) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) {
        selectSlide((prev) => prev + 1);
      } else {
        selectSlide((prev) => prev - 1);
      }
    }
  };

  const currentSlide =
    activeSlides[activeSlide % activeSlides.length] ?? activeSlides[0];
  const slidePos =
    "mobileObjectPosition" in currentSlide &&
    typeof currentSlide.mobileObjectPosition === "string"
      ? currentSlide.mobileObjectPosition
      : currentSlide.objectPosition;

  return (
    <section
      ref={containerRef}
      id="hero"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="hero-mobile-shell relative z-10 flex min-h-[100svh] lg:h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#141210] text-[#F5F2EB] touch-pan-y"
    >
      {/* Palco fotográfico: 62% superior no mobile (fusão orgânica p/ espresso), full-bleed no desktop */}
      <div
        ref={bgParallaxRef}
        className="absolute inset-x-0 top-0 h-[62%] lg:h-full overflow-hidden will-change-transform"
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={hasInteracted ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: EASE_SOFT_CLOSE }}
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
                quality={92}
                fetchPriority="high"
                sizes="100vw"
                style={{ objectPosition: slidePos }}
                className="object-cover brightness-[0.99] contrast-[1.03] saturate-[1.05]"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Fusão multi-stop orgânica da fotografia para #141210 no mobile */}
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute inset-x-0 -bottom-px h-[42%] z-[3]"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(20,18,16,0) 0%, rgba(20,18,16,0.22) 28%, rgba(20,18,16,0.68) 62%, rgba(20,18,16,0.94) 86%, #141210 100%)",
          }}
        />
      </div>

      {/* Scrims localizados */}
      <div
        aria-hidden="true"
        className="hidden lg:block hero-atmosphere pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        aria-hidden="true"
        className="lg:hidden hero-mobile-atmosphere pointer-events-none absolute inset-0 z-[2]"
      />
      <div
        aria-hidden="true"
        className="hero-grain pointer-events-none absolute inset-0 z-[3]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[4] h-32 lg:h-36 bg-gradient-to-b from-[#0E0D0C]/80 via-[#0E0D0C]/42 to-transparent"
      />

      {/* Única barra lateral de canais sociais */}
      <aside
        ref={railRef}
        aria-label="Canais oficiais da JLH Planejados"
        className="absolute right-3.5 top-[22%] lg:right-auto lg:left-6 xl:left-8 lg:top-1/2 lg:-translate-y-1/2 z-20 flex flex-col items-center gap-2 lg:gap-3.5"
      >
        <span aria-hidden="true" className="h-5 lg:h-12 w-px bg-[#C5A47E]/45" />

        <a
          href={socials.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("social_click", {
              network: "Instagram",
              location: "hero",
            })
          }
          aria-label="Instagram da JLH Planejados"
          className="jlh-soc-m lg:jlh-soc-d"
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
              location: "hero",
            })
          }
          aria-label="Facebook da JLH Planejados"
          className="jlh-soc-m lg:jlh-soc-d"
        >
          <IconFacebook />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
          aria-label="WhatsApp da JLH Planejados"
          className="jlh-soc-m lg:jlh-soc-d"
        >
          <IconWhatsApp />
        </a>

        <span aria-hidden="true" className="h-5 lg:h-12 w-px bg-[#C5A47E]/45" />
      </aside>

      {/* Conteúdo principal único (Hero) */}
      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-[var(--container-margin)] lg:pl-20 xl:pl-24 pt-[clamp(260px,42svh,380px)] lg:pt-32 pb-12 will-change-transform"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-10">
          <div className="flex flex-col gap-3.5 lg:gap-5 max-w-[600px]">
            <h1 className="font-display font-semibold text-[clamp(1.92rem,7.8vw,2.45rem)] lg:text-[clamp(2.4rem,5.1vw,4.45rem)] leading-[1.02] lg:leading-[0.98] tracking-[-0.038em] lg:tracking-[-0.045em] text-[#F5F2EB] max-w-[15ch] text-balance">
              {titleLines.map((line, idx) => {
                const isAccent = idx === titleLines.length - 1;
                return (
                  <span
                    key={line}
                    className={`block ${
                      isAccent ? "text-[#C5A47E]" : "text-[#F5F2EB]"
                    }`}
                  >
                    {line}
                    {idx < titleLines.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </h1>

            <p className="lg:hidden font-sans text-[0.9rem] leading-[1.48] text-[#F5F2EB]/76 max-w-[35ch]">
              {mobileDescription}
            </p>
            <p className="hidden lg:block font-sans text-[1.02rem] leading-[1.6] text-[#F5F2EB]/86 max-w-[44ch]">
              {description}
            </p>

            {/* CTAs em uma única linha limpa tanto no mobile quanto no desktop */}
            <div className="flex items-center gap-2.5 sm:gap-4 pt-0.5">
              <LuxuryButton
                variant="primary"
                size="md"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "hero" })
                }
                className="flex-1 sm:flex-none"
              >
                {primaryCta.label}
              </LuxuryButton>

              <LuxuryButton
                variant="secondary"
                size="md"
                icon="arrow-down-right"
                href={secondaryCta.href}
                className="shrink-0"
              >
                <span className="sm:hidden">Projetos</span>
                <span className="hidden sm:inline">{secondaryCta.label}</span>
              </LuxuryButton>
            </div>

            <a
              href={credential.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("google_reviews_click", { location: "hero" })
              }
              className="inline-flex w-fit min-h-[36px] items-center gap-2 type-label text-[#F5F2EB]/84 transition-colors duration-200 hover:text-white"
            >
              <span className="text-[#C5A47E]" aria-hidden="true">
                ★
              </span>
              <span>5,0 · Avaliações reais no Google</span>
            </a>
          </div>

          {/* Dock de miniaturas (único no DOM) */}
          <div
            role="tablist"
            aria-label="Selecionar foto em destaque"
            className="dock-arch shrink-0 rounded-[4px] p-1.5 sm:p-2.5 grid grid-cols-4 lg:flex items-center gap-1.5 sm:gap-2.5 w-full max-w-[420px] lg:w-auto lg:max-w-none"
          >
            {activeSlides.map((slide, idx) => {
              const isActive = idx === activeSlide % activeSlides.length;
              const isPast = idx < activeSlide % activeSlides.length;
              const thumbPos =
                "thumbObjectPosition" in slide &&
                typeof slide.thumbObjectPosition === "string"
                  ? slide.thumbObjectPosition
                  : slide.objectPosition;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Projeto ${idx + 1}: ${slide.label}`}
                  onClick={() => selectSlide(idx)}
                  className={`group jlh-thumb w-full lg:w-[92px] xl:w-[108px] aspect-[16/10] rounded-[2px] ${
                    isActive ? "jlh-thumb--on" : ""
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="120px"
                    style={{ objectPosition: thumbPos }}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-black/45"
                  >
                    {isActive ? (
                      <motion.span
                        key={`progress-hero-${slide.id}-${activeSlide}`}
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
    </section>
  );
}

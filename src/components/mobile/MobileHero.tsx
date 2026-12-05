"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ChristmasAmbient } from "@/components/ChristmasAmbient";
import { LuxuryButton } from "@/components/LuxuryButton";
import { IconFacebook, IconInstagram, IconWhatsApp } from "@/components/SiteIcons";
import { scrollToMobileSection } from "@/components/mobile/mobileScroll";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_EXPO, WIPE_HIDDEN, WIPE_SHOWN } from "@/lib/motion";
import { SEASONAL_THEME } from "@/lib/seasonal";

const SLIDE_DURATION_MS = 5200;
const MOBILE_EASE = EASE_EXPO;

export function MobileHero() {
  const {
    titleLines,
    mobileDescription,
    primaryCta,
    mobileHeroSlides,
    credential,
  } = jlhContent.hero;
  const { whatsappUrl, socials, googleRating } = jlhContent.contact;

  const [activeSlide, setActiveSlide] = useState(0);
  const [hasSwitchedSlide, setHasSwitchedSlide] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const { scrollY } = useScroll();
  const stageScale = useTransform(scrollY, [0, 450], [1, 0.95]);
  const stageY = useTransform(scrollY, [0, 450], [0, 36]);
  const stageOpacity = useTransform(scrollY, [0, 450], [1, 0.72]);

  const selectSlide = useCallback(
    (updater: number | ((prev: number) => number)) => {
      setHasSwitchedSlide(true);
      setActiveSlide((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        return (next + mobileHeroSlides.length) % mobileHeroSlides.length;
      });
    },
    [mobileHeroSlides.length]
  );

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      selectSlide((prev) => prev + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeSlide, reducedMotion, selectSlide]);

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

  const currentSlide = mobileHeroSlides[activeSlide] ?? mobileHeroSlides[0];

  return (
    <section
      id="m-hero"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="hero-mobile-shell relative z-10 min-h-[100lvh] w-full overflow-hidden bg-[#141210] text-[#F5F2EB] touch-pan-y"
    >
      <motion.div
        style={
          reducedMotion
            ? undefined
            : { scale: stageScale, y: stageY, opacity: stageOpacity }
        }
        className="relative hero-mobile-shell min-h-[100lvh] w-full flex flex-col justify-end origin-top will-change-transform"
      >
        {/* Palco fotográfico superior (64%) com fusão orgânica contínua para #141210 */}
        <div className="absolute inset-x-0 top-0 h-[64%] overflow-hidden">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={currentSlide.id}
              initial={
                reducedMotion
                  ? { opacity: hasSwitchedSlide ? 0 : 1, scale: 1 }
                  : { opacity: hasSwitchedSlide ? 0 : 1, scale: 1.06 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.95, ease: MOBILE_EASE },
                scale: { duration: reducedMotion ? 0 : 6.2, ease: "easeOut" },
              }}
              style={{
                transformOrigin: activeSlide % 2 ? "60% 44%" : "40% 56%",
              }}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={currentSlide.src}
                alt={currentSlide.alt}
                fill
                priority
                fetchPriority="high"
                sizes="100vw"
                draggable={false}
                style={{ objectPosition: currentSlide.mobileObjectPosition }}
                className="object-cover select-none brightness-[1.01] contrast-[1.03] saturate-[1.05]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Halo arquitetônico quente na transição inferior */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 85% 48% at 50% 66%, rgba(197, 164, 126, 0.12) 0%, transparent 72%)",
            }}
          />

          {/* Scrim lateral direito sutil apenas atrás dos ícones sociais */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-24 z-[2] bg-gradient-to-l from-[#141210]/45 via-[#141210]/14 to-transparent"
          />

          {/* Fusão multi-stop orgânica da fotografia para o palco espresso #141210 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px h-[36%] z-[3]"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(20,18,16,0) 0%, rgba(20,18,16,0.16) 26%, rgba(20,18,16,0.55) 56%, rgba(20,18,16,0.92) 84%, #141210 100%)",
            }}
          />

          <div
            aria-hidden="true"
            className="hero-grain pointer-events-none absolute inset-0 z-[4]"
          />
          {SEASONAL_THEME.christmas && (
            <div
              aria-hidden="true"
              className="jlh-xmas-hero-glow pointer-events-none absolute inset-0 z-[4]"
            />
          )}
        </div>

        {SEASONAL_THEME.christmas && (
          <>
            <ChristmasAmbient mode="mobile" />
            <Image
              src="/images/christmas-garland-mobile.svg"
              alt=""
              aria-hidden="true"
              width={390}
              height={118}
              unoptimized
              className="jlh-xmas-garland pointer-events-none absolute inset-x-0 top-0 z-[6] w-full h-auto"
            />
          </>
        )}

        {/* Coluna vertical minimalista de redes sociais sobre faixa limpa da foto */}
        <motion.aside
          aria-label="Canais oficiais da JLH Planejados"
          initial={reducedMotion ? false : { x: 14 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: MOBILE_EASE }}
          className="absolute right-3.5 top-[25%] z-20 flex flex-col items-center gap-2"
        >
          <motion.span
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.55, delay: 0.32, ease: MOBILE_EASE }}
            className="h-6 w-px origin-center bg-[#C5A47E]/50"
          />

          <a
            href={socials.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("social_click", {
                network: "Instagram",
                location: "hero_mobile",
              })
            }
            aria-label="Instagram da JLH Planejados"
            className="jlh-soc-m"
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
                location: "hero_mobile",
              })
            }
            aria-label="Facebook da JLH Planejados"
            className="jlh-soc-m"
          >
            <IconFacebook />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { location: "hero_mobile" })
            }
            aria-label="WhatsApp da JLH Planejados"
            className="jlh-soc-m"
          >
            <IconWhatsApp />
          </a>

          <motion.span
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.55, delay: 0.32, ease: MOBILE_EASE }}
            className="h-6 w-px origin-center bg-[#C5A47E]/50"
          />
        </motion.aside>

        {/* Zona editorial inferior sobreposta à fusão para #141210 */}
        <div
          className={`relative z-10 flex flex-col gap-3.5 px-5 pb-12 ${
            SEASONAL_THEME.christmas
              ? "pt-[clamp(246px,42lvh,384px)]"
              : "pt-[clamp(270px,46lvh,410px)]"
          }`}
        >
          <div className="flex flex-col gap-2">
            {SEASONAL_THEME.christmas && (
              <div className="mb-1 inline-flex w-fit items-center gap-2 rounded-full border border-[#C5A47E]/30 bg-[#141210]/70 px-3 py-1 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <Image
                  src="/images/christmas-sprig.svg"
                  alt=""
                  aria-hidden="true"
                  width={28}
                  height={13}
                  unoptimized
                  className="h-3.5 w-7 shrink-0"
                />
                <span className="font-sans text-[0.72rem] font-medium tracking-[0.03em] text-[#E8D5B7]">
                  Feliz Natal · {SEASONAL_THEME.greeting}
                </span>
              </div>
            )}

            <div className="font-display font-semibold text-[clamp(1.95rem,8vw,2.55rem)] leading-[1.02] tracking-[-0.035em] text-[#F5F2EB] max-w-[16ch] text-balance">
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
                        duration: 1,
                        delay: 0.08 + idx * 0.07,
                        ease: MOBILE_EASE,
                      }}
                      className={`block will-change-transform ${
                        isAccent
                          ? "font-medium text-[#D4B48C]"
                          : "font-semibold text-[#F5F2EB]"
                      }`}
                    >
                      {line}
                    </motion.span>
                  </span>
                );
              })}
            </div>

            <motion.p
              initial={reducedMotion ? false : { clipPath: WIPE_HIDDEN, y: 10 }}
              animate={{ clipPath: WIPE_SHOWN, y: 0 }}
              transition={{ duration: 0.85, delay: 0.26, ease: MOBILE_EASE }}
              className="font-sans text-[0.9rem] leading-[1.48] text-[#F5F2EB]/72 max-w-[34ch]"
            >
              {mobileDescription}
            </motion.p>
          </div>

          <motion.div
            initial={reducedMotion ? false : { clipPath: WIPE_HIDDEN, y: 12 }}
            animate={{ clipPath: WIPE_SHOWN, y: 0 }}
            transition={{ duration: 0.85, delay: 0.34, ease: MOBILE_EASE }}
            className="flex items-center gap-2.5"
          >
            <LuxuryButton
              variant="champagne"
              size="md"
              pulseSweep
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "hero_mobile" })
              }
              className="flex-1"
            >
              {primaryCta.label}
            </LuxuryButton>

            <LuxuryButton
              variant="glass"
              size="md"
              icon="arrow-down-right"
              showOrb={false}
              href="#m-ambientes"
              onClick={(event) => {
                event.preventDefault();
                scrollToMobileSection("m-ambientes");
              }}
              className="shrink-0"
            >
              Projetos
            </LuxuryButton>
          </motion.div>

          {/* Dock das 4 miniaturas reais clicáveis */}
          <motion.div
            role="tablist"
            aria-label="Selecionar projeto em destaque"
            initial={reducedMotion ? false : { clipPath: WIPE_HIDDEN, y: 14 }}
            animate={{ clipPath: WIPE_SHOWN, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: MOBILE_EASE }}
            className="rounded-2xl bg-[#1C1815]/75 border border-[#F5F2EB]/10 p-1.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_30px_rgba(0,0,0,0.42)] grid grid-cols-4 gap-1.5"
          >
            {mobileHeroSlides.map((slide, idx) => {
              const isActive = idx === activeSlide;
              const isPast = idx < activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Projeto ${idx + 1}: ${slide.label}`}
                  onClick={() => selectSlide(idx)}
                  className={`jlh-thumb aspect-[16/10] w-full rounded-[10px] ${
                    isActive ? "jlh-thumb--on" : ""
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="22vw"
                    style={{
                      objectPosition:
                        slide.thumbObjectPosition ?? slide.mobileObjectPosition,
                    }}
                    className="object-cover"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-black/45"
                  >
                    {isActive ? (
                      <motion.span
                        key={`m-hero-progress-${slide.id}-${activeSlide}`}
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
          </motion.div>

          {/* Fechamento de autoridade — Avaliação Google */}
          <motion.div
            initial={reducedMotion ? false : { clipPath: WIPE_HIDDEN, y: 8 }}
            animate={{ clipPath: WIPE_SHOWN, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: MOBILE_EASE }}
            className="border-t border-[#F5F2EB]/10 pt-3.5 mt-0.5"
          >
            <a
              href={credential.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("google_reviews_click", { location: "hero_mobile" })
              }
              className="flex min-h-[36px] w-full items-center justify-between gap-2 font-sans text-[0.8rem] text-[#F5F2EB]/82 transition-opacity duration-200 active:opacity-75"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#D4B48C] tabular-nums">
                <span aria-hidden="true">★</span>
                <span>{googleRating.score}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-[#F5F2EB]/80">
                <span>Avaliações reais no Google</span>
                <span aria-hidden="true" className="text-[#D4B48C] text-[0.75rem]">
                  ↗
                </span>
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

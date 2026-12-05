"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type TouchEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  IconArrowLeft,
  IconArrowRight,
  IconClose,
} from "@/components/SiteIcons";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent, type EnvironmentItem } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_SOFT_CLOSE, EASE_STATE } from "@/lib/motion";

interface ProjectLightboxProps {
  items: readonly EnvironmentItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

const emptySubscribe = () => () => {};

export function ProjectLightbox({
  items,
  activeIndex,
  onClose,
  onSelect,
}: ProjectLightboxProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const reducedMotion = useReducedMotion() ?? false;
  const [mediaState, setMediaState] = useState<{
    projectIdx: number | null;
    slideIdx: number;
  }>({ projectIdx: activeIndex, slideIdx: 0 });
  const lockActiveRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const slides = activeItem ? activeItem.gallery : [];
  const rawSlideIdx =
    mediaState.projectIdx === activeIndex ? mediaState.slideIdx : 0;
  const currentSlideIdx =
    slides.length > 0 ? Math.min(rawSlideIdx, slides.length - 1) : 0;
  const activeSlide = slides[currentSlideIdx] ?? null;

  const setSlideIdx = useCallback(
    (nextIdx: number) => {
      setMediaState({ projectIdx: activeIndex, slideIdx: nextIdx });
    },
    [activeIndex]
  );

  const goPrevMedia = useCallback(() => {
    if (activeIndex === null) return;
    if (currentSlideIdx > 0) {
      setSlideIdx(currentSlideIdx - 1);
      return;
    }
    const prevProjIdx = (activeIndex - 1 + items.length) % items.length;
    const prevSlides = items[prevProjIdx]?.gallery ?? [];
    setMediaState({
      projectIdx: prevProjIdx,
      slideIdx: Math.max(0, prevSlides.length - 1),
    });
    onSelect(prevProjIdx);
  }, [activeIndex, currentSlideIdx, items, onSelect, setSlideIdx]);

  const goNextMedia = useCallback(() => {
    if (activeIndex === null) return;
    if (currentSlideIdx < slides.length - 1) {
      setSlideIdx(currentSlideIdx + 1);
      return;
    }
    const nextProjIdx = (activeIndex + 1) % items.length;
    setMediaState({ projectIdx: nextProjIdx, slideIdx: 0 });
    onSelect(nextProjIdx);
  }, [activeIndex, currentSlideIdx, items.length, onSelect, setSlideIdx, slides.length]);

  useEffect(() => {
    if (isOpen && !lockActiveRef.current) {
      lockActiveRef.current = true;
      window.dispatchEvent(
        new CustomEvent("jlh:scroll-lock", { detail: { id: "lightbox" } })
      );
    } else if (!isOpen && lockActiveRef.current) {
      lockActiveRef.current = false;
      window.dispatchEvent(
        new CustomEvent("jlh:scroll-unlock", { detail: { id: "lightbox" } })
      );
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (lockActiveRef.current) {
        lockActiveRef.current = false;
        window.dispatchEvent(
          new CustomEvent("jlh:scroll-unlock", { detail: { id: "lightbox" } })
        );
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        goPrevMedia();
      } else if (event.key === "ArrowRight") {
        goNextMedia();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, onClose, goPrevMedia, goNextMedia]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || activeIndex === null) return;
    const touch = event.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        goNextMedia();
      } else {
        goPrevMedia();
      }
    }
  };

  if (!mounted) return null;

  const totalMediaFormatted = String(Math.max(slides.length, 1)).padStart(2, "0");
  const currentMediaFormatted = String(currentSlideIdx + 1).padStart(2, "0");
  const projectNumberFormatted =
    activeIndex !== null ? String(activeIndex + 1).padStart(2, "0") : "01";

  const whatsappHref = activeItem
    ? `${jlhContent.contact.whatsappUrl}?text=${encodeURIComponent(
        `Olá! Vi o projeto "${activeItem.title}" no site da JLH Planejados e gostaria de solicitar um projeto similar.`
      )}`
    : jlhContent.contact.whatsappUrl;

  return createPortal(
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && activeSlide && (
        <motion.div
          key="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_SOFT_CLOSE }}
          className="fixed inset-0 z-[100] h-[100dvh] flex flex-col bg-[#0D0B0A]/97 text-[#F5F2EB]"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          {/* Barra superior minimalista */}
          <div className="container-arch pt-[env(safe-area-inset-top)] min-h-[70px] py-3 flex items-center justify-between gap-3 border-b border-white/10 shrink-0 bg-[#0D0B0A]/90">
            <div className="flex items-center gap-3 min-w-0">
              <span className="type-label tabular-nums text-[#C5A47E] shrink-0">
                {currentMediaFormatted} / {totalMediaFormatted}
              </span>
              <span
                className="hidden sm:inline text-[#F5F2EB]/30 shrink-0"
                aria-hidden="true"
              >
                ·
              </span>
              <span className="hidden sm:inline type-label text-[#F5F2EB] truncate">
                {activeItem.title}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Mídia anterior"
                onClick={goPrevMedia}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] bg-[#141210] border border-[#F5F2EB]/22 text-[#F5F2EB] transition-colors duration-200 hover:border-[#C5A47E] hover:bg-[#1C1916] hover:text-white cursor-pointer"
              >
                <IconArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Próxima mídia"
                onClick={goNextMedia}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] bg-[#141210] border border-[#F5F2EB]/22 text-[#F5F2EB] transition-colors duration-200 hover:border-[#C5A47E] hover:bg-[#1C1916] hover:text-white cursor-pointer"
              >
                <IconArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Fechar visualização ampliada"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#141210] border border-[#F5F2EB]/22 px-4 text-[#F5F2EB] transition-colors duration-200 hover:border-[#C5A47E] hover:bg-[#1C1916] hover:text-white cursor-pointer"
              >
                <span className="type-label text-[0.75rem] font-medium">
                  Fechar
                </span>
                <IconClose className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Palco principal */}
          <div
            className="container-arch flex-1 min-h-0 py-5 md:py-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain flex items-start lg:items-center"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                onClose();
              }
            }}
          >
            <div className="w-full grid grid-cols-12 gap-6 lg:gap-10 items-center">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="col-span-12 lg:col-span-8 flex flex-col items-center gap-4 touch-pan-y select-none"
              >
                <div className="relative w-full flex items-center justify-center min-h-[34dvh] lg:min-h-[58dvh]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${activeItem.slug}-${currentSlideIdx}`}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_STATE }}
                      className="relative inline-flex max-w-full items-center justify-center"
                    >
                      {activeSlide.type === "video" ? (
                        <video
                          src={activeSlide.src}
                          poster={activeSlide.poster}
                          muted
                          playsInline
                          loop
                          controls
                          autoPlay={!reducedMotion}
                          preload="metadata"
                          aria-label={activeSlide.alt}
                          className="block w-auto h-auto max-w-full max-h-[52dvh] lg:max-h-[68dvh] rounded-[4px] border border-[#F5F2EB]/14 bg-[#141210] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                        />
                      ) : (
                        <Image
                          src={activeSlide.src}
                          alt={activeSlide.alt}
                          width={1600}
                          height={1200}
                          quality={92}
                          sizes="(min-width: 1024px) 66vw, 94vw"
                          style={{
                            objectPosition:
                              activeSlide.objectPosition || "50% 50%",
                          }}
                          className="block w-auto h-auto max-w-full max-h-[52dvh] lg:max-h-[68dvh] object-contain rounded-[4px] border border-[#F5F2EB]/14 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Legenda técnica curta da foto/vídeo ativo */}
                <p className="text-center font-sans text-[0.8125rem] text-[#F5F2EB]/70 max-w-[60ch]">
                  {activeSlide.caption}
                </p>

                {/* Miniaturas discretas do projeto */}
                {slides.length > 1 && (
                  <div
                    role="tablist"
                    aria-label="Mídias do projeto"
                    className="no-scrollbar flex items-center gap-2 overflow-x-auto max-w-full py-1 px-1"
                  >
                    {slides.map((slide, idx) => {
                      const isSelected = idx === currentSlideIdx;
                      const thumbSrc =
                        slide.type === "video" ? slide.poster : slide.src;
                      return (
                        <button
                          key={`${activeItem.slug}-thumb-${idx}`}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-label={`Ver mídia ${idx + 1}: ${slide.caption}`}
                          onClick={() => setSlideIdx(idx)}
                          className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-[2px] border transition-opacity duration-200 cursor-pointer ${
                            isSelected
                              ? "border-[#C5A47E] opacity-100"
                              : "border-[#F5F2EB]/16 opacity-50 hover:opacity-85"
                          }`}
                        >
                          <Image
                            src={thumbSrc}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                          {slide.type === "video" && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 flex items-center justify-center bg-black/35"
                            >
                              <span className="h-0 w-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-[#F5F2EB]" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="col-span-12 lg:col-span-4 flex flex-col justify-center pb-4 lg:pb-0">
                <span className="font-display font-semibold text-4xl md:text-5xl leading-none tracking-[-0.04em] text-[#F5F2EB]/22 tabular-nums">
                  {projectNumberFormatted}
                </span>
                <h3 className="mt-2.5 font-display font-semibold text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.1] tracking-[-0.03em] text-[#F5F2EB]">
                  {activeItem.title}
                </h3>
                <p className="type-body mt-3.5 text-[#F5F2EB]/80">
                  {activeItem.description}
                </p>

                <ul className="mt-5 border-t border-[#F5F2EB]/14">
                  {activeItem.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-3 py-3 border-b border-[#F5F2EB]/14 type-label text-[#F5F2EB]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="h-px w-3 shrink-0 bg-[#C5A47E]"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <LuxuryButton
                    variant="primary"
                    size="md"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", { location: "lightbox" })
                    }
                    className="w-full sm:w-auto"
                  >
                    Solicitar projeto similar no WhatsApp
                  </LuxuryButton>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

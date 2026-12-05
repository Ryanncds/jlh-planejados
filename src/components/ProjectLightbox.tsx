"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type TouchEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { IconArrowLeft, IconArrowRight, IconClose } from "@/components/SiteIcons";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent, type EnvironmentItem } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_EXPO, SPRING_LIGHTBOX } from "@/lib/motion";

interface ProjectLightboxProps {
  items: readonly EnvironmentItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

const SLIDE_SPRING = {
  ...SPRING_LIGHTBOX,
  opacity: { duration: 0.24, ease: EASE_EXPO },
};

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
  const lockActiveRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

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
        onSelect((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === "ArrowRight") {
        onSelect((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onSelect]);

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
        onSelect((activeIndex + 1) % items.length);
      } else {
        onSelect((activeIndex - 1 + items.length) % items.length);
      }
    }
  };

  if (!mounted) return null;

  const totalFormatted = String(items.length).padStart(2, "0");
  const currentFormatted =
    activeIndex !== null ? String(activeIndex + 1).padStart(2, "0") : "01";

  const whatsappHref = activeItem
    ? `${jlhContent.contact.whatsappUrl}?text=${encodeURIComponent(
        `Olá! Vi o projeto "${activeItem.title}" no site da JLH Planejados e gostaria de solicitar um orçamento.`
      )}`
    : jlhContent.contact.whatsappUrl;

  return createPortal(
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          key="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_EXPO }}
          className="fixed inset-0 z-[100] h-[100dvh] flex flex-col bg-[#0D0B0A]/96 backdrop-blur-2xl text-[#F5F2EB]"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <div className="container-arch pt-[env(safe-area-inset-top)] min-h-[72px] py-3 flex items-center justify-between gap-3 border-b border-white/10 shrink-0 bg-[#0D0B0A]/70 backdrop-blur-xl">
            <div className="flex items-center gap-3 min-w-0">
              <span className="type-label tabular-nums text-[#F5F2EB]/90 shrink-0">
                {currentFormatted} / {totalFormatted}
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
                aria-label="Projeto anterior"
                onClick={() =>
                  onSelect((activeIndex - 1 + items.length) % items.length)
                }
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur-xl border border-white/15 text-[#F5F2EB] transition-all duration-200 hover:border-[#C5A47E]/55 hover:bg-white/15 hover:text-white active:scale-[0.96] cursor-pointer"
              >
                <IconArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Próximo projeto"
                onClick={() => onSelect((activeIndex + 1) % items.length)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur-xl border border-white/15 text-[#F5F2EB] transition-all duration-200 hover:border-[#C5A47E]/55 hover:bg-white/15 hover:text-white active:scale-[0.96] cursor-pointer"
              >
                <IconArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Fechar visualização ampliada"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 px-4 text-[#F5F2EB] transition-all duration-200 hover:border-[#C5A47E]/55 hover:bg-white/15 hover:text-white active:scale-[0.96] cursor-pointer"
              >
                <span className="type-label text-[0.75rem] font-medium">
                  Fechar
                </span>
                <IconClose className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          <div
            className="container-arch flex-1 min-h-0 py-5 md:py-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain flex items-start lg:items-center"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                onClose();
              }
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.slug}
                initial={{ opacity: 0, scale: 0.96, y: 26 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.985, y: -10 }}
                transition={SLIDE_SPRING}
                className="w-full grid grid-cols-12 gap-5 lg:gap-10 items-center"
              >
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  className="col-span-12 lg:col-span-8 flex items-center justify-center touch-pan-y select-none"
                >
                  <motion.div
                    className="relative inline-flex max-w-full items-center justify-center"
                    initial={{ clipPath: "inset(6% 0% 0% 0% round 12px)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0% round 12px)" }}
                    transition={{ duration: 0.95, ease: EASE_EXPO }}
                  >
                    <Image
                      src={activeItem.media.src}
                      alt={activeItem.media.alt}
                      width={0}
                      height={0}
                      quality={92}
                      sizes="(min-width: 1024px) 66vw, 94vw"
                      className="block w-auto h-auto max-w-full max-h-[50dvh] lg:max-h-[72dvh] rounded-xl border border-[#F5F2EB]/12 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                    />
                  </motion.div>
                </div>

                <div className="col-span-12 lg:col-span-4 flex flex-col justify-center pb-4 lg:pb-0">
                  <span className="font-display font-semibold text-4xl md:text-5xl leading-none tracking-[-0.04em] text-[#F5F2EB]/22 tabular-nums">
                    {currentFormatted}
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
                      variant="champagne"
                      size="md"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("whatsapp_click", { location: "lightbox" })
                      }
                      className="w-full sm:w-auto"
                    >
                      {jlhContent.contact.ctaLabel}
                    </LuxuryButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

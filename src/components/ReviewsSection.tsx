"use client";

import { useCallback, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "motion/react";
import {
  FiveStarsIcon,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
} from "@/components/SiteIcons";
import { jlhContent } from "@/data/jlh-content";
import { GOOGLE_REVIEWS } from "@/data/materials-reviews-faq";
import { trackEvent } from "@/lib/analytics";
import { EASE_EXPO } from "@/lib/motion";
import type { GoogleReviewItem } from "@/data/materials-reviews-faq";

const TOTAL = GOOGLE_REVIEWS.length;
const LONGEST_REVIEW = GOOGLE_REVIEWS.reduce(
  (longest, current) =>
    current.text.length > longest.text.length ? current : longest,
  GOOGLE_REVIEWS[0]
);

const CARD_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 36, scale: 0.985 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -44, scale: 0.975 }),
};

const REDUCED_CARD_VARIANTS = {
  enter: () => ({ opacity: 0 }),
  center: { opacity: 1 },
  exit: () => ({ opacity: 0 }),
};

function DraggableReviewCard({
  review,
  direction,
  reducedMotion,
  onDragEnd,
}: {
  review: GoogleReviewItem;
  direction: 1 | -1;
  reducedMotion: boolean;
  onDragEnd: (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => void;
}) {
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-160, 0, 160], [-4, 0, 4]);

  return (
    <motion.article
      custom={direction}
      variants={reducedMotion ? REDUCED_CARD_VARIANTS : CARD_VARIANTS}
      initial="enter"
      animate="center"
      exit="exit"
      transition={
        reducedMotion ? { duration: 0.15 } : { duration: 0.34, ease: EASE_EXPO }
      }
      style={
        reducedMotion
          ? undefined
          : { x: dragX, rotate: dragRotate, touchAction: "pan-y" }
      }
      drag={reducedMotion ? false : "x"}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.42}
      dragSnapToOrigin
      onDragEnd={onDragEnd}
      whileDrag={reducedMotion ? undefined : { cursor: "grabbing" }}
      className="absolute inset-0 will-change-transform rounded-[8px] border border-[#C5A47E]/25 bg-[#1B1815] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_22px_50px_-18px_rgba(0,0,0,0.65)] cursor-grab select-none"
    >
      <div className="flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-3">
          <FiveStarsIcon className="h-3.5 w-[82px] text-[#C5A47E]" />
          <span className="font-sans text-[0.78rem] text-[#F5F2EB]/58">
            {review.dateLabel}
          </span>
        </div>

        <blockquote className="font-sans text-[0.98rem] sm:text-[1.06rem] leading-[1.64] text-[#F5F2EB]/90">
          “{review.text}”
        </blockquote>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F5F2EB]/10 pt-3.5 font-sans text-[0.84rem]">
        <span className="font-semibold text-[#F5F2EB]">{review.author}</span>
        <span className="text-[#C5A47E]">Avaliação verificada no Google</span>
      </footer>
    </motion.article>
  );
}

export function ReviewsSection() {
  const { googleRating } = jlhContent.contact;
  const reducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TOTAL);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TOTAL) % TOTAL);
  }, []);

  const handleSelectIndex = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const activeReview = GOOGLE_REVIEWS[activeIndex];

  return (
    <section
      id="avaliacoes"
      className="relative z-20 scroll-mt-28 overflow-x-clip surface-dark-ambient text-[#F5F2EB] border-t border-[#C5A47E]/16 py-14 lg:py-24"
    >
      <div className="container-arch grid grid-cols-12 items-center gap-y-10 lg:gap-x-12">
        {/* Coluna Esquerda: Título e Nota Real do Google */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
          <div>
            <h2 className="type-h2 text-[#F5F2EB] max-w-[16ch]">
              Avaliações reais em Jundiaí e região.
            </h2>
            <p className="mt-3 type-body text-[#F5F2EB]/76">
              Relatos públicos de clientes atendidos em Jundiaí e região
              registrados na ficha da marcenaria no Google.
            </p>
          </div>

          <div className="border-t border-[#F5F2EB]/12 pt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-[#F5F2EB] tabular-nums">
                  {googleRating.score}
                </span>
                <FiveStarsIcon className="h-3.5 w-[86px] text-[#C5A47E]" />
              </div>
              <span className="font-sans text-[0.84rem] text-[#F5F2EB]/75">
                66 avaliações públicas no Google
              </span>
            </div>

            <a
              href={googleRating.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("google_reviews_click", {
                  location: "reviews_section",
                })
              }
              className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[0.84rem] font-medium text-[#C5A47E] transition-colors duration-150 hover:text-[#E8D5B7]"
            >
              <span>Ver todas no Google</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Coluna Direita: Baralho Interativo Arrastável com Altura Travada (Zero Layout Shift) */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
          <div className="relative grid pt-2 pb-6 isolate">
            {/* Cartão de Fundo 2 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-2 bottom-6 translate-y-4 scale-[0.93] rounded-[8px] border border-[#F5F2EB]/10 bg-[#181512] opacity-35"
            />

            {/* Cartão de Fundo 1 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 top-2 bottom-6 translate-y-2 scale-[0.965] rounded-[8px] border border-[#C5A47E]/16 bg-[#1A1714] opacity-60"
            />

            {/* Sizer Invisível Dimensionado pelo Maior Relato Real */}
            <article
              aria-hidden="true"
              className="col-start-1 row-start-1 invisible pointer-events-none select-none min-h-[264px] sm:min-h-[244px] rounded-[8px] border border-transparent p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3">
                  <FiveStarsIcon className="h-3.5 w-[82px] text-[#C5A47E]" />
                  <span className="font-sans text-[0.78rem]">
                    {LONGEST_REVIEW.dateLabel}
                  </span>
                </div>
                <blockquote className="font-sans text-[0.98rem] sm:text-[1.06rem] leading-[1.64]">
                  “{LONGEST_REVIEW.text}”
                </blockquote>
              </div>
              <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-transparent pt-3.5 font-sans text-[0.84rem]">
                <span className="font-semibold">{LONGEST_REVIEW.author}</span>
                <span>Avaliação verificada no Google</span>
              </footer>
            </article>

            {/* Palco Principal Isolado */}
            <div className="col-start-1 row-start-1 relative z-10 overflow-visible">
              <AnimatePresence mode="sync" initial={false} custom={direction}>
                <DraggableReviewCard
                  key={activeReview.author}
                  review={activeReview}
                  direction={direction}
                  reducedMotion={reducedMotion}
                  onDragEnd={handleDragEnd}
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Barra de Controle Tátil e Acessível */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Avaliação anterior"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#F5F2EB]/22 bg-transparent text-[#F5F2EB] transition-colors duration-200 hover:border-[#C5A47E] hover:bg-[#F5F2EB]/[0.05] hover:text-[#C5A47E] active:scale-[0.98] cursor-pointer"
              >
                <IconArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Próxima avaliação"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#F5F2EB]/22 bg-transparent text-[#F5F2EB] transition-colors duration-200 hover:border-[#C5A47E] hover:bg-[#F5F2EB]/[0.05] hover:text-[#C5A47E] active:scale-[0.98] cursor-pointer"
              >
                <IconArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div
                role="tablist"
                aria-label="Selecionar avaliação"
                className="flex items-center gap-1.5"
              >
                {GOOGLE_REVIEWS.map((review, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={review.author}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Avaliação ${idx + 1}: ${review.author}`}
                      onClick={() => handleSelectIndex(idx)}
                      className="group relative h-8 px-1 flex items-center cursor-pointer"
                    >
                      <span
                        className={`block h-1.5 rounded-[1px] transition-[width,background-color] duration-300 ease-out ${
                          isActive
                            ? "w-7 bg-[#C5A47E]"
                            : "w-3 bg-[#F5F2EB]/22 group-hover:bg-[#F5F2EB]/40"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="font-sans text-[0.8rem] text-[#F5F2EB]/68 tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(TOTAL).padStart(2, "0")}
              </span>
            </div>
          </div>

          <p className="font-sans text-[0.76rem] text-[#F5F2EB]/55">
            Arraste o cartão para o lado ou use as setas para ler os relatos.
          </p>

          {/* Texto completo acessível ao Googlebot independentemente do slide ativo */}
          <div className="sr-only">
            {GOOGLE_REVIEWS.map((r) => (
              <p key={r.author}>
                {r.author} ({r.dateLabel}): {r.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

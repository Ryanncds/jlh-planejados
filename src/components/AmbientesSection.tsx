"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  HairlineRule,
  MaskText,
  PhotoReveal,
} from "@/components/motion/EditorialMotion";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import { ScrollDepthFrame } from "@/components/ScrollDepthFrame";
import { jlhContent, type EnvironmentCategory } from "@/data/jlh-content";
import { EASE_EXPO, SPRING_LAYOUT, WIPE_HIDDEN, WIPE_SHOWN } from "@/lib/motion";
import { useEditorialReveal } from "@/lib/useEditorialReveal";

const { environments } = jlhContent;
const { items, categories } = environments;

type FilterId = "todos" | EnvironmentCategory;

const BENTO_COL_SPAN: Record<string, string> = {
  "areas-gourmet-ilhas": "md:col-span-8",
  "cozinha-contemporanea": "md:col-span-4",
  "dormitorio-grafite": "md:col-span-4",
  "cozinhas-planejadas": "md:col-span-8",
  "living-estantes-arcos": "md:col-span-7",
  "banheiro-provencal": "md:col-span-5",
  "cozinha-bicolor-l": "md:col-span-8",
  "roupeiro-nicho-ar": "md:col-span-4",
  "dormitorios-closets": "md:col-span-4",
  "dormitorio-cabeceira-led": "md:col-span-4",
  "quarto-infantil-mezanino": "md:col-span-4",
  "comercial-quiosques": "md:col-span-12",
};

const BENTO_MEDIA_HEIGHT: Record<string, string> = {
  "areas-gourmet-ilhas": "aspect-[16/10] md:aspect-auto md:h-[440px]",
  "cozinha-contemporanea": "aspect-[3/4] md:aspect-auto md:h-[440px]",
  "dormitorio-grafite": "aspect-[3/4] md:aspect-auto md:h-[410px]",
  "cozinhas-planejadas": "aspect-[16/10] md:aspect-auto md:h-[410px]",
  "living-estantes-arcos": "aspect-[16/10] md:aspect-auto md:h-[390px]",
  "banheiro-provencal": "aspect-[4/3] md:aspect-auto md:h-[390px]",
  "cozinha-bicolor-l": "aspect-[4/3] md:aspect-auto md:h-[410px]",
  "roupeiro-nicho-ar": "aspect-[3/4] md:aspect-auto md:h-[410px]",
  "dormitorios-closets": "aspect-[3/4] md:aspect-auto md:h-[410px]",
  "dormitorio-cabeceira-led": "aspect-[3/4] md:aspect-auto md:h-[410px]",
  "quarto-infantil-mezanino": "aspect-[3/4] md:aspect-auto md:h-[410px]",
  "comercial-quiosques": "aspect-[16/9] md:aspect-auto md:h-[380px]",
};

const FILTER_SPRING = SPRING_LAYOUT;

export function AmbientesSection() {
  const [activeCategory, setActiveCategory] = useState<FilterId>("todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  useEditorialReveal(sectionRef, "desktop");

  const visibleItems =
    activeCategory === "todos"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section
      ref={sectionRef}
      id={environments.id}
      className="relative z-20 overflow-hidden surface-dark-ambient text-[#F5F2EB] section-y"
    >
      <div className="container-arch relative z-10">
        <header className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-6 pb-6 md:pb-7">
          <div className="max-w-[46ch]">
            <MaskText as="h2" className="type-h2 text-[#F5F2EB]">
              {environments.title}
            </MaskText>
            <MaskText as="p" className="type-body mt-3.5 text-[#F5F2EB]/74">
              {environments.description}
            </MaskText>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar ambientes"
            className="no-scrollbar flex items-center gap-5 sm:gap-6 overflow-x-auto border-b border-[#F5F2EB]/12"
          >
            {categories.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id as FilterId)}
                  className={`jlh-tab ${isActive ? "jlh-tab--on" : ""}`}
                >
                  <span className="relative z-10">{cat.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="ambientes-filter-line"
                      transition={FILTER_SPRING}
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-[1.5px] bg-[#C5A47E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </header>

        <HairlineRule className="mb-6 md:mb-8 bg-[#F5F2EB]/12" />

        {/* Generously Spaced Bento Showcase — Luminous Photos + Warm Editorial Captions */}
        <div
          className={`grid gap-4 md:gap-6 lg:gap-8 ${
            activeCategory === "todos"
              ? "grid-cols-1 md:grid-cols-12"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const realIndex = items.findIndex((i) => i.slug === item.slug);
              const isPortrait = item.media.orientation === "portrait";

              const colClass =
                activeCategory === "todos"
                  ? BENTO_COL_SPAN[item.slug] || "md:col-span-6"
                  : "";

              const mediaHeightClass =
                activeCategory === "todos"
                  ? BENTO_MEDIA_HEIGHT[item.slug] ||
                    "aspect-[4/3] md:h-[400px]"
                  : isPortrait
                  ? "aspect-[3/4] max-h-[520px]"
                  : "aspect-[4/3] md:aspect-[16/10]";

              return (
                <motion.article
                  key={item.slug}
                  layout="position"
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.2, ease: EASE_EXPO },
                  }}
                  transition={{ layout: FILTER_SPRING }}
                  className={`group flex flex-col gap-3.5 ${colClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(realIndex)}
                    aria-label={`Ampliar foto do projeto: ${item.title}`}
                    className={`jlh-photo-grade jlh-photo-btn-d focus-visible:outline-2 focus-visible:outline-[#C5A47E] ${mediaHeightClass}`}
                  >
                    <PhotoReveal>
                    <ScrollDepthFrame className="h-full w-full" shift={10}>
                      <Image
                        src={item.media.src}
                        alt={item.media.alt}
                        fill
                        loading="lazy"
                        quality={92}
                        sizes={
                          activeCategory === "todos"
                            ? "(min-width: 768px) 58vw, 100vw"
                            : "(min-width: 768px) 48vw, 100vw"
                        }
                        style={{
                          objectPosition:
                            item.media.objectPosition || "50% 50%",
                        }}
                        className="object-cover"
                      />
                    </ScrollDepthFrame>
                    </PhotoReveal>
                  </button>

                  <motion.div
                    initial={reducedMotion ? false : { clipPath: WIPE_HIDDEN, y: 10 }}
                    whileInView={{ clipPath: WIPE_SHOWN, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.9, delay: 0.15, ease: EASE_EXPO }}
                    className="px-1 flex items-baseline justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="jlh-idx">
                          {String(realIndex + 1).padStart(2, "0")}
                        </span>
                        <h3 className="jlh-env-h3">
                          {item.title}
                        </h3>
                      </div>
                      <p className="jlh-env-p">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <ProjectLightbox
        items={items}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
}

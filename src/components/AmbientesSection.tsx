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
import { EASE_SOFT_CLOSE, EASE_STATE } from "@/lib/motion";
import { useEditorialReveal } from "@/lib/useEditorialReveal";

const { environments } = jlhContent;
const { items, categories } = environments;

type FilterId = "todos" | EnvironmentCategory;

const BENTO_COL_SPAN: Record<string, string> = {
  "areas-gourmet-ilhas": "md:col-span-8",
  "cozinha-ilha-ripada": "md:col-span-4",
  "closet-roupeiro-led": "md:col-span-4",
  "cozinha-ilha-granito-fendi": "md:col-span-8",
  "living-estantes-arcos": "md:col-span-8",
  "living-painel-tv-fendi": "md:col-span-4",
  "cozinha-gourmet-azul-petroleo": "md:col-span-4",
  "cozinha-contemporanea": "md:col-span-4",
  "dormitorio-grafite": "md:col-span-4",
  "quarto-infantil-mezanino": "md:col-span-4",
  "banheiro-provencal": "md:col-span-8",
  "comercial-quiosques": "md:col-span-12",
};

const BENTO_MEDIA_HEIGHT: Record<string, string> = {
  "areas-gourmet-ilhas": "aspect-[16/10] md:aspect-auto md:h-[440px]",
  "cozinha-ilha-ripada": "aspect-[4/5] md:aspect-auto md:h-[440px]",
  "closet-roupeiro-led": "aspect-[4/5] md:aspect-auto md:h-[420px]",
  "cozinha-ilha-granito-fendi": "aspect-[16/10] md:aspect-auto md:h-[420px]",
  "living-estantes-arcos": "aspect-[16/10] md:aspect-auto md:h-[410px]",
  "living-painel-tv-fendi": "aspect-[4/5] md:aspect-auto md:h-[410px]",
  "cozinha-gourmet-azul-petroleo": "aspect-[4/5] md:aspect-auto md:h-[420px]",
  "cozinha-contemporanea": "aspect-[4/5] md:aspect-auto md:h-[420px]",
  "dormitorio-grafite": "aspect-[4/5] md:aspect-auto md:h-[420px]",
  "quarto-infantil-mezanino": "aspect-[4/5] md:aspect-auto md:h-[400px]",
  "banheiro-provencal": "aspect-[16/10] md:aspect-auto md:h-[400px]",
  "comercial-quiosques": "aspect-[16/10] md:aspect-auto md:h-[380px]",
};

export function AmbientesSection() {
  const [activeCategory, setActiveCategory] = useState<FilterId>("todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  useEditorialReveal(sectionRef);

  const visibleItems =
    activeCategory === "todos"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section
      ref={sectionRef}
      id={environments.id}
      className="relative z-20 scroll-mt-24 overflow-hidden surface-dark-ambient text-[#F5F2EB] section-y"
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
                      transition={{ duration: 0.25, ease: EASE_STATE }}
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

        <div
          className={`grid gap-6 md:gap-6 lg:gap-8 ${
            activeCategory === "todos"
              ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-12"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const realIndex = items.findIndex((i) => i.slug === item.slug);
              const isPortrait = item.media.orientation === "portrait";
              const isLandscape = item.media.orientation === "landscape";
              const galleryCount = item.gallery.length;
              const hasVideo = item.gallery.some((slide) => slide.type === "video");

              const colClass =
                activeCategory === "todos"
                  ? BENTO_COL_SPAN[item.slug] || "md:col-span-6"
                  : "";

              const mediaHeightClass =
                activeCategory === "todos"
                  ? BENTO_MEDIA_HEIGHT[item.slug] ||
                    (isPortrait
                      ? "aspect-[4/5] md:aspect-auto md:h-[410px]"
                      : "aspect-[16/10] md:aspect-auto md:h-[410px]")
                  : isPortrait
                    ? "aspect-[4/5] max-h-[500px]"
                    : "aspect-[16/10]";

              return (
                <motion.article
                  key={item.slug}
                  layout="position"
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.2, ease: EASE_STATE },
                  }}
                  transition={{ layout: { duration: 0.3, ease: EASE_SOFT_CLOSE } }}
                  className={`group flex flex-col gap-3.5 ${colClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(realIndex)}
                    aria-label={`Abrir galeria do projeto: ${item.title}`}
                    className={`jlh-photo-grade jlh-photo-btn-d focus-visible:outline-2 focus-visible:outline-[#C5A47E] ${mediaHeightClass}`}
                  >
                    <PhotoReveal>
                      {isLandscape ? (
                        <ScrollDepthFrame className="h-full w-full" shift={6}>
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
                      ) : (
                        <Image
                          src={item.media.src}
                          alt={item.media.alt}
                          fill
                          loading="lazy"
                          quality={92}
                          sizes={
                            activeCategory === "todos"
                              ? "(min-width: 768px) 34vw, 100vw"
                              : "(min-width: 768px) 48vw, 100vw"
                          }
                          style={{
                            objectPosition:
                              item.media.objectPosition || "50% 50%",
                          }}
                          className="object-cover"
                        />
                      )}
                    </PhotoReveal>
                  </button>

                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.7, delay: 0.08, ease: EASE_SOFT_CLOSE }}
                    className="px-1 flex items-baseline justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <div className="flex items-baseline gap-2.5">
                          <span className="jlh-idx">
                            {String(realIndex + 1).padStart(2, "0")}
                          </span>
                          <h3 className="jlh-env-h3">
                            {item.title}
                          </h3>
                        </div>

                        {galleryCount > 1 && (
                          <span className="type-label text-[0.75rem] text-[#C5A47E]/82 shrink-0">
                            {String(galleryCount).padStart(2, "0")} mídias
                            {hasVideo ? " · Vídeo" : ""}
                          </span>
                        )}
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

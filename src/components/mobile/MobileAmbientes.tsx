"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  MobileMaskText,
  PhotoReveal,
} from "@/components/motion/EditorialMotion";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import { jlhContent, type EnvironmentCategory } from "@/data/jlh-content";
import { EASE_EXPO, SPRING_LAYOUT } from "@/lib/motion";

const { environments } = jlhContent;
const { items, categories } = environments;

type FilterId = "todos" | EnvironmentCategory;

const FILTER_SPRING = SPRING_LAYOUT;

export function MobileAmbientes() {
  const [activeCategory, setActiveCategory] = useState<FilterId>("todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const visibleItems =
    activeCategory === "todos"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const handleFilterChange = (catId: FilterId) => {
    setActiveCategory(catId);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      id="m-ambientes"
      className="relative z-20 scroll-mt-24 overflow-hidden surface-dark-ambient text-[#F5F2EB] pt-14 pb-24"
    >
      <div className="px-5 flex flex-col gap-4">
        <div>
          <MobileMaskText as="h2" className="type-h2-m text-[#F5F2EB]">
            {environments.title}
          </MobileMaskText>
          <p className="mt-2 font-sans text-[0.92rem] leading-[1.52] text-[#F5F2EB]/74 max-w-[38ch]">
            {environments.description}
          </p>
        </div>

        {/* Filtros deslizáveis com fade suave à direita */}
        <div
          role="tablist"
          aria-label="Filtrar ambientes"
          className="no-scrollbar filter-fade-mask -mx-5 pl-5 pr-12 flex items-center gap-5 overflow-x-auto border-b border-[#F5F2EB]/12"
        >
          {categories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(cat.id as FilterId)}
                className={`jlh-tab ${isActive ? "jlh-tab--on" : ""}`}
              >
                <span className="relative z-10">{cat.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="m-ambientes-filter-line"
                    transition={FILTER_SPRING}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-[1.5px] bg-[#C5A47E]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vitrine horizontal tátil estilo app com snap e peek */}
      <div
        ref={railRef}
        className="no-scrollbar mt-5 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-5 px-5 pb-1"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleItems.map((item) => {
            const realIndex = items.findIndex((i) => i.slug === item.slug);
            return (
              <motion.article
                key={item.slug}
                layout="position"
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{
                  layout: FILTER_SPRING,
                  duration: 0.26,
                  ease: EASE_EXPO,
                }}
                className="jlh-m-art"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(realIndex)}
                  aria-label={`Ampliar foto do projeto: ${item.title}`}
                  className="jlh-photo-grade jlh-photo-btn-m"
                >
                  <PhotoReveal>
                    <Image
                      src={item.media.src}
                      alt={item.media.alt}
                      fill
                      loading="lazy"
                      quality={92}
                      sizes="84vw"
                      style={{
                        objectPosition: item.media.objectPosition || "50% 50%",
                      }}
                      className="object-cover"
                    />
                  </PhotoReveal>
                </button>

                <div className="px-0.5">
                  <div className="flex items-baseline gap-2">
                    <span className="jlh-idx">
                      {String(realIndex + 1).padStart(2, "0")}
                    </span>
                    <h3 className="jlh-env-h3-m">
                      {item.title}
                    </h3>
                  </div>
                  <p className="jlh-env-p-m">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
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

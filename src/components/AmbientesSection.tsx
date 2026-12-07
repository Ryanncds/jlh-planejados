"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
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
  "cozinha-gourmet-azul-petroleo": "md:col-span-6 lg:col-span-3",
  "cozinha-contemporanea": "md:col-span-6 lg:col-span-3",
  "dormitorio-grafite": "md:col-span-6 lg:col-span-3",
  "quarto-infantil-mezanino": "md:col-span-6 lg:col-span-3",
  "banheiro-provencal": "md:col-span-6",
  "comercial-quiosques": "md:col-span-6",
};

const BENTO_MEDIA_HEIGHT: Record<string, string> = {
  "areas-gourmet-ilhas": "aspect-[4/3] md:aspect-auto md:h-[430px]",
  "cozinha-ilha-ripada": "aspect-[4/3] md:aspect-auto md:h-[430px]",
  "closet-roupeiro-led": "aspect-[4/3] md:aspect-auto md:h-[420px]",
  "cozinha-ilha-granito-fendi": "aspect-[4/3] md:aspect-auto md:h-[420px]",
  "living-estantes-arcos": "aspect-[4/3] md:aspect-auto md:h-[420px]",
  "living-painel-tv-fendi": "aspect-[4/3] md:aspect-auto md:h-[420px]",
  "cozinha-gourmet-azul-petroleo": "aspect-[4/3] md:aspect-auto md:h-[410px]",
  "cozinha-contemporanea": "aspect-[4/3] md:aspect-auto md:h-[410px]",
  "dormitorio-grafite": "aspect-[4/3] md:aspect-auto md:h-[410px]",
  "quarto-infantil-mezanino": "aspect-[4/3] md:aspect-auto md:h-[410px]",
  "banheiro-provencal": "aspect-[4/3] md:aspect-auto md:h-[420px]",
  "comercial-quiosques": "aspect-[4/3] md:aspect-auto md:h-[420px]",
};

export function AmbientesSection() {
  const [activeCategory, setActiveCategory] = useState<FilterId>("todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  useEditorialReveal(sectionRef);

  const visibleItems =
    activeCategory === "todos"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const handleFilterChange = (catId: FilterId) => {
    setActiveCategory(catId);
    if (railRef.current && window.innerWidth < 768) {
      railRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id={environments.id}
      className="relative z-20 scroll-mt-24 overflow-hidden surface-dark-ambient text-[#F5F2EB] py-14 pb-20 lg:py-[var(--spacing-section-y)]"
    >
      <div className="container-arch relative z-10">
        <header className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-6 pb-5 md:pb-7">
          <div className="max-w-[46ch]">
            <MaskText as="h2" className="type-h2 text-[#F5F2EB]">
              {environments.title}
            </MaskText>
            <MaskText as="p" className="type-body mt-3 text-[#F5F2EB]/74">
              {environments.description}
            </MaskText>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar ambientes"
            className="no-scrollbar filter-fade-mask md:[mask-image:none] -mx-5 pl-5 pr-12 md:mx-0 md:px-0 flex items-center gap-5 sm:gap-6 overflow-x-auto border-b border-[#F5F2EB]/12"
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

        <HairlineRule className="hidden md:block mb-8 bg-[#F5F2EB]/12" />

        <div className="md:hidden mb-3 flex items-center justify-between text-[0.75rem] text-[#C5A47E]/85">
          <span>Toque para ampliar · {String(visibleItems.length).padStart(2, "0")} projetos</span>
          <span>Deslize →</span>
        </div>

        {/* Mobile: carrossel horizontal snap | Desktop/Tablet: Bento grid sem corte */}
        <div
          ref={railRef}
          className={`no-scrollbar flex overflow-x-auto snap-x snap-mandatory scroll-pl-5 gap-4 -mx-5 px-5 pb-2 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:gap-6 lg:gap-8 ${
            activeCategory === "todos"
              ? "md:grid-cols-12"
              : "md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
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
                    "aspect-[4/3] md:aspect-auto md:h-[410px]"
                  : isPortrait
                    ? "aspect-[4/3] md:aspect-[4/5] md:max-h-[500px]"
                    : "aspect-[4/3] md:aspect-[16/10]";

              return (
                <motion.article
                  key={item.slug}
                  layout="position"
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.2, ease: EASE_STATE },
                  }}
                  transition={{ layout: { duration: 0.3, ease: EASE_SOFT_CLOSE } }}
                  className={`group w-[84vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink flex flex-col gap-3.5 ${colClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(realIndex)}
                    aria-label={`Abrir galeria do projeto: ${item.title}`}
                    className={`jlh-photo-grade jlh-photo-btn-d focus-visible:outline-2 focus-visible:outline-[#C5A47E] ${mediaHeightClass}`}
                  >
                    <PhotoReveal as="span">
                      {isLandscape ? (
                        <ScrollDepthFrame as="span" className="h-full w-full" shift={6}>
                          <Image
                            src={item.media.src}
                            alt={item.media.alt}
                            fill
                            loading="lazy"
                            quality={92}
                            sizes={
                              activeCategory === "todos"
                                ? "(min-width: 768px) 52vw, 84vw"
                                : "(min-width: 768px) 48vw, 84vw"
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
                              ? "(min-width: 1024px) 28vw, (min-width: 768px) 48vw, 84vw"
                              : "(min-width: 768px) 48vw, 84vw"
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

                  <div className="px-0.5 md:px-1 flex items-baseline justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-2.5 min-w-0">
                          <span className="jlh-idx">
                            {String(realIndex + 1).padStart(2, "0")}
                          </span>
                          <h3 className="jlh-env-h3">
                            {item.title}
                          </h3>
                        </div>

                        {galleryCount > 1 && (
                          <span className="type-label text-[0.75rem] text-[#C5A47E]/82 whitespace-nowrap shrink-0">
                            {String(galleryCount).padStart(2, "0")} mídias
                            {hasVideo ? " · Vídeo" : ""}
                          </span>
                        )}
                      </div>
                      <p className="jlh-env-p">
                        {item.description}
                      </p>
                    </div>
                  </div>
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

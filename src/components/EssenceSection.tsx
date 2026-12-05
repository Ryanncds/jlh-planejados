"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { EditorialVideo } from "@/components/EditorialVideo";
import { IconCheck } from "@/components/SiteIcons";
import {
  HairlineRule,
  MaskText,
  PhotoReveal,
} from "@/components/motion/EditorialMotion";
import { ScrollDepthFrame } from "@/components/ScrollDepthFrame";
import { jlhContent } from "@/data/jlh-content";
import { EASE_STATE } from "@/lib/motion";
import { useEditorialReveal } from "@/lib/useEditorialReveal";

const { essence } = jlhContent;

const FACTORY_HIGHLIGHTS = [
  {
    number: "01",
    title: "Medição técnica na obra",
    description:
      "Levantamento presencial de prumo, esquadro e pontos hidráulicos e elétricos antes do corte.",
  },
  {
    number: "02",
    title: "Fabricação própria sem terceirizar",
    description:
      "Corte, usinagem e pré-conferência dimensional na nossa oficina em Campo Limpo Paulista.",
  },
  {
    number: "03",
    title: "Montagem e ajuste fino pela nossa equipe",
    description:
      "Instalação limpa com folgas uniformes, portas alinhadas e conferência ambiente por ambiente.",
  },
] as const;

export function EssenceSection() {
  const [activePillar, setActivePillar] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialReveal(sectionRef);

  const currentPillar = essence.pillars[activePillar];
  const [photoKitchen, , photoLed, photoBath] = essence.mosaicMedia;

  return (
    <section
      ref={sectionRef}
      id={essence.id}
      className="relative z-20 -mt-6 lg:mt-0 rounded-t-[28px] lg:rounded-none shadow-[0_-20px_50px_rgba(10,8,6,0.48)] lg:shadow-none border-t border-white/60 lg:border-t-0 scroll-mt-24 surface-light-ambient text-ink pt-5 pb-16 sm:pt-8 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="container-arch">
        {/* Filete arquitetônico tátil no topo da lâmina mobile */}
        <div
          aria-hidden="true"
          className="lg:hidden w-10 h-[3px] rounded-full bg-[#C5A47E]/55 mx-auto mb-5"
        />

        {/* Balanced 12-Col Editorial Copy + Asymmetric 2x2 Bento Grid */}
        <div className="grid grid-cols-12 items-start gap-y-7 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <MaskText as="h2" className="type-h2 text-ink">
                {essence.title}
              </MaskText>

              <MaskText
                as="p"
                className="mt-3.5 font-sans text-[0.96rem] md:text-[1.0625rem] leading-[1.6] text-muted max-w-[44ch]"
              >
                {essence.summary}
              </MaskText>
            </div>

            <ol className="order-3 lg:order-none m-0 list-none p-0 hidden lg:block">
              {FACTORY_HIGHLIGHTS.map((item) => (
                <li key={item.number}>
                  <HairlineRule className="bg-[#1C1916]/12" />
                  <div className="py-4 flex items-start gap-3.5">
                    <span className="jlh-idx pt-0.5">
                      {item.number}
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-display font-semibold text-[1rem] tracking-[-0.015em] text-ink leading-snug">
                        {item.title}
                      </span>
                      <span className="font-sans text-[0.875rem] leading-[1.52] text-muted max-w-[42ch]">
                        {item.description}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-12 gap-2.5 sm:gap-4 lg:gap-5">
            <div className="col-span-7 jlh-photo-grade relative h-[155px] sm:h-[225px] xl:h-[265px] bg-surface">
              <PhotoReveal>
                <ScrollDepthFrame className="h-full w-full" shift={8}>
                  <Image
                    src={photoKitchen.src}
                    alt={photoKitchen.alt}
                    fill
                    loading="lazy"
                    quality={92}
                    sizes="(min-width: 1024px) 34vw, 58vw"
                    style={{
                      objectPosition: photoKitchen.objectPosition || "50% 50%",
                    }}
                    className="object-cover"
                  />
                </ScrollDepthFrame>
              </PhotoReveal>
            </div>

            {/* Slot 2: Vídeo editorial curado com lazy playback */}
            <div className="col-span-5 jlh-photo-grade relative h-[155px] sm:h-[225px] xl:h-[265px] bg-[#141210]">
              <EditorialVideo
                src={essence.featuredVideo.src}
                poster={essence.featuredVideo.poster}
                ariaLabel={essence.featuredVideo.alt}
                className="h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute left-2 bottom-2 z-10 rounded-[2px] bg-[#141210]/78 border border-[#F5F2EB]/14 px-2 py-0.5 font-sans text-[0.65rem] font-medium tracking-[0.04em] text-[#F5F2EB]">
                Obra entregue
              </span>
            </div>

            <div className="col-span-5 jlh-photo-grade relative h-[155px] sm:h-[225px] xl:h-[265px] bg-surface">
              <PhotoReveal>
                <ScrollDepthFrame className="h-full w-full" shift={8}>
                  <Image
                    src={photoLed.src}
                    alt={photoLed.alt}
                    fill
                    loading="lazy"
                    quality={92}
                    sizes="(min-width: 1024px) 24vw, 42vw"
                    style={{ objectPosition: "50% 44%" }}
                    className="object-cover"
                  />
                </ScrollDepthFrame>
              </PhotoReveal>
            </div>

            <div className="col-span-7 jlh-photo-grade relative h-[155px] sm:h-[225px] xl:h-[265px] bg-surface">
              <PhotoReveal delay={0.06}>
                <ScrollDepthFrame className="h-full w-full" shift={8}>
                  <Image
                    src={photoBath.src}
                    alt={photoBath.alt}
                    fill
                    loading="lazy"
                    quality={92}
                    sizes="(min-width: 1024px) 34vw, 58vw"
                    style={{ objectPosition: "62% 52%" }}
                    className="object-cover"
                  />
                </ScrollDepthFrame>
              </PhotoReveal>
            </div>
          </div>

          {/* 3 pilares em mobile abaixo do mosaico 2x2 */}
          <ol className="col-span-12 lg:hidden m-0 list-none p-0 border-t border-[#141210]/12 divide-y divide-[#141210]/10">
            {FACTORY_HIGHLIGHTS.map((item) => (
              <li key={item.number} className="py-3.5 flex items-start gap-3">
                <span className="jlh-idx pt-0.5">
                  {item.number}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-display font-semibold text-[0.98rem] tracking-[-0.015em] text-ink leading-snug">
                    {item.title}
                  </span>
                  <span className="font-sans text-[0.84rem] leading-[1.48] text-muted">
                    {item.description}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <HairlineRule className="mt-10 lg:mt-14 bg-[#1C1916]/10" />
        <div className="pt-9 lg:pt-12 grid grid-cols-12 gap-y-5 lg:gap-x-8 items-stretch">
          <div className="col-span-12 lg:col-span-5 flex flex-col">
            <h3 className="font-display font-semibold text-[1.125rem] tracking-[-0.02em] text-ink mb-3.5">
              Padrão construtivo JLH
            </h3>

            <div
              role="tablist"
              aria-label="Detalhamento construtivo JLH"
              className="flex flex-col gap-2.5"
            >
              {essence.pillars.map((pillar, idx) => {
                const isActive = idx === activePillar;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillar(idx)}
                    onMouseEnter={() => {
                      if (
                        typeof window !== "undefined" &&
                        window.innerWidth >= 1024 &&
                        window.matchMedia("(hover: hover) and (pointer: fine)")
                          .matches
                      ) {
                        setActivePillar(idx);
                      }
                    }}
                    className={`jlh-pillar ${isActive ? "jlh-pillar--on" : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="essence-active-tab"
                        transition={{ duration: 0.24, ease: EASE_STATE }}
                        aria-hidden="true"
                        className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-[2px] bg-[#141210]"
                      />
                    )}

                    <span className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`type-label tabular-nums shrink-0 ${
                          isActive ? "text-[#141210]" : "text-muted"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display font-semibold text-[1rem] md:text-[1.1rem] leading-tight tracking-[-0.02em] ${
                          isActive ? "text-ink" : "text-ink/72"
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-[2px] shrink-0 transition-colors duration-200 ${
                        isActive ? "bg-[#C5A47E]" : "bg-black/15"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Painel direito com altura travada e crossfade sobreposto (<= 240ms, zero apagão) */}
          <div className="col-span-12 lg:col-span-7 panel-arch-dark text-[#F5F2EB] p-6 sm:p-8 min-h-[300px] sm:min-h-[320px] grid relative overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={currentPillar.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.24, ease: EASE_STATE }}
                className="col-start-1 row-start-1 relative z-10 flex flex-col h-full justify-between gap-6"
              >
                <div>
                  <span className="font-display font-semibold text-4xl sm:text-5xl leading-none tracking-[-0.04em] text-[#C5A47E]/30 tabular-nums">
                    {String(activePillar + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-4 font-display font-semibold text-[clamp(1.3rem,2.1vw,1.75rem)] leading-[1.18] tracking-[-0.025em] text-[#F5F2EB]">
                    {currentPillar.title}
                  </h3>
                  <p className="mt-2.5 type-body text-[#F5F2EB]/78">
                    {currentPillar.description}
                  </p>
                </div>

                <ul className="border-t border-[#C5A47E]/16 pt-5 flex flex-col gap-3">
                  {currentPillar.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 type-label text-[#F5F2EB]/92 leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#C5A47E]/20 text-[#C5A47E]"
                      >
                        <IconCheck className="h-3 w-3" />
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

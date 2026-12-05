"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { PhotoReveal } from "@/components/motion/EditorialMotion";
import { jlhContent } from "@/data/jlh-content";
import { EASE_EXPO } from "@/lib/motion";
import { SEASONAL_THEME } from "@/lib/seasonal";

const { essence } = jlhContent;

const MOBILE_PILLARS = [
  {
    number: "01",
    title: "Medição técnica na obra",
    description: "Prumo, esquadro e pontos reais conferidos antes do corte.",
  },
  {
    number: "02",
    title: "Fabricação própria",
    description: "Produção direta em Campo Limpo Paulista, sem terceirizar.",
  },
  {
    number: "03",
    title: "Montagem pela nossa equipe",
    description: "Alinhamento fino de portas, gavetas e acabamento final.",
  },
] as const;

export function MobileEssence() {
  const reducedMotion = useReducedMotion() ?? false;
  const [photoKitchen, photoDorm, photoLed, photoBath] = essence.mosaicMedia;

  const bentoPhotos = [
    { ...photoKitchen, objectPosition: photoKitchen.objectPosition || "45% 42%" },
    { ...photoDorm, objectPosition: "50% 42%" },
    { ...photoLed, objectPosition: "50% 44%" },
    { ...photoBath, objectPosition: "84% 52%" },
  ];

  return (
    <section
      id="m-sobre"
      className="relative z-20 -mt-8 scroll-mt-24 overflow-hidden rounded-t-[32px] bg-[#F5F2EB] text-[#141210] shadow-[0_-24px_60px_rgba(10,8,6,0.52)] border-t border-white/70 pt-5 pb-16 px-5"
    >
      <div className="mx-auto max-w-[540px] flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          {/* Filete arquitetônico tátil */}
          <div
            aria-hidden="true"
            className="w-10 h-[3px] rounded-full bg-[#C5A47E]/55 mx-auto mb-1"
          />

          {SEASONAL_THEME.christmas && (
            <div className="flex items-center gap-3 pt-0.5">
              <span aria-hidden="true" className="h-px flex-1 bg-[#8F6A43]/20" />
              <span className="font-sans text-[0.72rem] font-medium tracking-[0.06em] text-[#8F6A43]">
                ✦ {SEASONAL_THEME.greeting}
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[#8F6A43]/20" />
            </div>
          )}

          <motion.div
            initial={reducedMotion ? false : { y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
            className="flex flex-col gap-3 pt-1"
          >
            <h2 className="font-display font-semibold text-[clamp(1.78rem,7.8vw,2.15rem)] leading-[1.04] tracking-[-0.035em] text-[#141210] text-balance">
              Cada móvel nasce das{" "}
              <span className="text-[#8F6A43]">medidas reais</span> do seu espaço.
            </h2>

            <p className="type-body-m text-muted">
              {essence.summary}
            </p>
          </motion.div>
        </div>

        <div aria-hidden="true" className="h-px w-full bg-[#141210]/10" />

        {/* Grid Bento 2x2 simétrico e limpo */}
        <div className="grid grid-cols-2 gap-2.5">
          {bentoPhotos.map((photo, idx) => (
            <div
              key={photo.src}
              className="jlh-photo-grade relative aspect-[4/3] w-full rounded-[10px] bg-surface ring-1 ring-[#141210]/[0.07] shadow-[0_10px_24px_-14px_rgba(20,18,16,0.22)]"
            >
              <PhotoReveal delay={(idx % 2) * 0.06}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="45vw"
                  style={{ objectPosition: photo.objectPosition }}
                  className="object-cover"
                />
              </PhotoReveal>
            </div>
          ))}
        </div>

        {/* 3 pilares curtos de fabricação própria */}
        <ol className="m-0 list-none p-0 border-t border-[#141210]/12 divide-y divide-[#141210]/10">
          {MOBILE_PILLARS.map((item) => (
            <li key={item.number} className="py-3.5 flex items-start gap-3">
              <span className="type-label text-[#8F6A43] tabular-nums pt-0.5 shrink-0">
                {item.number}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-display font-semibold text-[0.96rem] leading-snug tracking-[-0.015em] text-ink">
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
    </section>
  );
}

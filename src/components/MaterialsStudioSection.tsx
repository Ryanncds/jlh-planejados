"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LuxuryButton } from "@/components/LuxuryButton";
import { IconCheck } from "@/components/SiteIcons";
import { jlhContent } from "@/data/jlh-content";
import {
  BRAND_SHOWCASE_ITEMS,
  CURATED_PALETTES,
  HARDWARE_SYSTEMS,
  MATERIAL_SWATCHES,
  PROVENANCE_BRANDS,
  type MaterialSwatch,
} from "@/data/materials-reviews-faq";
import { trackEvent } from "@/lib/analytics";
import { EASE_EXPO, SPRING_LAYOUT } from "@/lib/motion";

const emptySubscribe = () => () => {};
const CURATED_STAGE_PHOTO_SET = new Set(CURATED_PALETTES.map((p) => p.photo));
const ALL_STAGE_PHOTOS = Array.from(
  new Map<string, { src: string; label: string }>([
    ...CURATED_PALETTES.map(
      (p) => [p.photo, { src: p.photo, label: p.photoLabel }] as const
    ),
    ...MATERIAL_SWATCHES.map(
      (s) => [s.photo, { src: s.photo, label: s.photoLabel }] as const
    ),
  ]).values()
);

type StudioMode = "colors" | "hardware";
type CustomSlot = "primary" | "contrast";

function SwatchFinishBar({
  swatch,
  className = "",
}: {
  swatch: MaterialSwatch;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`block ${
        swatch.family === "amadeirado" ? "jlh-swatch-wood" : "jlh-swatch-matte"
      } ${className}`}
      style={{
        backgroundColor: swatch.baseHex,
        borderColor:
          swatch.tone === "light" ? "rgba(28, 25, 22, 0.12)" : "transparent",
      }}
    />
  );
}

export function MaterialsStudioSection() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const reducedMotion = useReducedMotion() ?? false;
  const [mode, setMode] = useState<StudioMode>("colors");
  const [activePaletteId, setActivePaletteId] = useState<string>(
    CURATED_PALETTES[0].id
  );
  const [primaryId, setPrimaryId] = useState<string>(
    CURATED_PALETTES[0].primaryId
  );
  const [contrastId, setContrastId] = useState<string>(
    CURATED_PALETTES[0].contrastId
  );
  const [hardwareId, setHardwareId] = useState<string>(
    CURATED_PALETTES[0].hardwareId
  );
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [customSlot, setCustomSlot] = useState<CustomSlot>("primary");

  const primarySwatch =
    MATERIAL_SWATCHES.find((item) => item.id === primaryId) ??
    MATERIAL_SWATCHES[0];
  const contrastSwatch =
    MATERIAL_SWATCHES.find((item) => item.id === contrastId) ??
    MATERIAL_SWATCHES[8];
  const activeHardware =
    HARDWARE_SYSTEMS.find((item) => item.id === hardwareId) ??
    HARDWARE_SYSTEMS[0];
  const activePalette =
    CURATED_PALETTES.find((item) => item.id === activePaletteId) ?? null;

  const activeCustomSwatch =
    customSlot === "contrast" ? contrastSwatch : primarySwatch;
  const stagePhoto = activePalette
    ? activePalette.photo
    : activeCustomSwatch.photo;
  const stagePhotoLabel = activePalette
    ? activePalette.photoLabel
    : activeCustomSwatch.photoLabel;
  const stageDescription = activePalette
    ? activePalette.description
    : `${primarySwatch.name} combinado com ${contrastSwatch.name} e ${activeHardware.title.toLowerCase()}.`;

  const handleSelectPalette = (paletteId: string) => {
    const found = CURATED_PALETTES.find((p) => p.id === paletteId);
    if (!found) return;
    setActivePaletteId(found.id);
    setPrimaryId(found.primaryId);
    setContrastId(found.contrastId);
    setHardwareId(found.hardwareId);
  };

  const handleCustomSwatch = (swatchId: string) => {
    setActivePaletteId("");
    if (customSlot === "primary") {
      setPrimaryId(swatchId);
    } else {
      setContrastId(swatchId);
    }
  };

  const whatsappHref = useMemo(() => {
    const lines = [
      "Olá! Gostaria de solicitar um orçamento com a JLH Planejados.",
      `Padrão principal: ${primarySwatch.name} (${primarySwatch.brands}).`,
      `Contraste / frente: ${contrastSwatch.name} (${contrastSwatch.brands}).`,
      `Ferragem: ${activeHardware.title} (${activeHardware.brands}).`,
    ];
    return `${jlhContent.contact.whatsappUrl}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [primarySwatch, contrastSwatch, activeHardware]);

  const currentSlotId = customSlot === "primary" ? primaryId : contrastId;

  return (
    <section
      id="materiais"
      className="relative z-20 scroll-mt-28 overflow-x-clip surface-light-ambient text-ink border-t border-[#1C1916]/10 py-14 lg:py-24"
    >
      <div className="container-arch flex flex-col gap-10 lg:gap-12">
        {/* Cabeçalho + Seletor de Modo (Cores MDF vs Ferragens) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#1C1916]/12 pb-6 lg:pb-8">
          <div className="max-w-[54ch]">
            <h2 className="type-h2 text-ink">Materiais, tons e ferragens.</h2>
            <p className="mt-3 type-body text-muted">
              Explore combinações reais de MDF e ferragens que utilizamos nos
              projetos em Jundiaí e região antes da visita técnica.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Alternar entre cores de MDF e ferragens"
            className="grid w-full sm:w-auto grid-cols-2 sm:inline-flex rounded-[2px] border border-[#1C1916]/16 bg-[#EAE4D8]/70 p-1 shrink-0"
          >
            {(
              [
                { id: "colors", label: "Combinações de MDF" },
                { id: "hardware", label: "Ferragens e corrediças" },
              ] as const
            ).map((tab) => {
              const isSelected = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMode(tab.id)}
                  className={`relative min-h-[44px] rounded-[2px] px-4 font-sans text-[0.84rem] font-medium transition-colors duration-200 cursor-pointer ${
                    isSelected ? "text-[#F5F2EB]" : "text-muted hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="materials-mode-tab"
                      transition={SPRING_LAYOUT}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[2px] bg-[#1C1916]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Palco Principal: Combinações de MDF ou Ferragens */}
        {mode === "colors" ? (
          <div className="grid grid-cols-12 items-start gap-y-7 lg:gap-x-12">
            {/* Palco Fotográfico + 2 Placas Táteis (Topo no mobile, Esquerda no desktop) */}
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-3.5">
              <div className="jlh-photo-grade relative aspect-[16/10] sm:aspect-[16/11] w-full bg-[#1C1916]">
                {mounted ? (
                  ALL_STAGE_PHOTOS.map((photo) => {
                    const isActive = photo.src === stagePhoto;
                    return (
                      <Image
                        key={photo.src}
                        src={photo.src}
                        alt={
                          isActive
                            ? `Referência visual de acabamento em MDF — ${stagePhotoLabel}`
                            : ""
                        }
                        aria-hidden={!isActive}
                        fill
                        loading={
                          CURATED_STAGE_PHOTO_SET.has(photo.src) || isActive
                            ? "eager"
                            : "lazy"
                        }
                        quality={92}
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className={`object-cover !transition-none ${
                          isActive
                            ? "opacity-100 z-10"
                            : "opacity-0 pointer-events-none z-0"
                        }`}
                      />
                    );
                  })
                ) : (
                  <Image
                    src={stagePhoto}
                    alt={`Referência visual de acabamento em MDF — ${stagePhotoLabel}`}
                    fill
                    loading="lazy"
                    quality={92}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover !transition-none"
                  />
                )}
              </div>
              <p className="font-sans text-[0.76rem] text-muted">
                Referência visual de acabamento · {stagePhotoLabel}
              </p>

              {/* Duas Placas Táteis Clicáveis Lado a Lado Sem Corte de Texto */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                {(
                  [
                    {
                      slot: "primary" as const,
                      role: "Principal",
                      swatch: primarySwatch,
                    },
                    {
                      slot: "contrast" as const,
                      role: "Contraste",
                      swatch: contrastSwatch,
                    },
                  ] as const
                ).map((entry) => {
                  const isSlotActive = isCustomizing && customSlot === entry.slot;
                  return (
                    <button
                      key={entry.role}
                      type="button"
                      onClick={() => {
                        setIsCustomizing(true);
                        setCustomSlot(entry.slot);
                        setActivePaletteId("");
                      }}
                      className={`overflow-hidden rounded-[6px] border text-left transition-colors duration-150 cursor-pointer ${
                        isSlotActive
                          ? "border-[#1C1916] bg-[#FFFFFF] shadow-[0_0_0_1px_#1C1916]"
                          : "border-[#1C1916]/14 bg-[#FAF8F4] hover:border-[#1C1916]/35"
                      }`}
                    >
                      <SwatchFinishBar
                        swatch={entry.swatch}
                        className="h-11 sm:h-14 w-full border-b"
                      />
                      <span className="p-3 sm:p-3.5 flex flex-col gap-0.5">
                        <span className="font-sans text-[0.72rem] font-medium text-[#7D5E3A]">
                          {entry.role}
                        </span>
                        <span className="font-display text-[0.95rem] sm:text-[1.05rem] font-semibold tracking-[-0.02em] text-ink leading-tight">
                          {entry.swatch.name}
                        </span>
                        <span className="font-sans text-[0.75rem] text-muted leading-snug">
                          {entry.swatch.brands}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Controles Curados + Personalização Opcional (Abaixo no mobile, Direita no desktop) */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
              <div>
                <h3 className="font-display text-[1.15rem] sm:text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">
                  {activePalette
                    ? activePalette.name
                    : `${primarySwatch.name} & ${contrastSwatch.name}`}
                </h3>
                <p className="mt-1.5 font-sans text-[0.92rem] leading-[1.58] text-muted">
                  {stageDescription}
                </p>
              </div>

              {/* 5 Combinações Prontas: Trilho Horizontal Tátil no Mobile, Lista Limpa no Desktop */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[0.8rem] font-medium text-ink">
                    Combinações mais escolhidas
                  </span>
                  <span className="lg:hidden font-sans text-[0.75rem] text-[#7D5E3A]">
                    Deslize para ver
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Escolher combinação pronta de MDF"
                  className="flex overflow-x-auto snap-x snap-mandatory gap-2.5 -mx-5 px-5 pb-1.5 jlh-scroll-rail lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-1 lg:overflow-visible"
                >
                  {CURATED_PALETTES.map((palette) => {
                    const pSwatch = MATERIAL_SWATCHES.find(
                      (s) => s.id === palette.primaryId
                    );
                    const cSwatch = MATERIAL_SWATCHES.find(
                      (s) => s.id === palette.contrastId
                    );
                    const isSelected = activePaletteId === palette.id;

                    return (
                      <button
                        key={palette.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectPalette(palette.id)}
                        className={`shrink-0 snap-start min-w-[232px] w-auto lg:w-full min-h-[52px] rounded-[2px] border px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? "border-[#1C1916] bg-[#FFFFFF] shadow-[0_0_0_1px_#1C1916]"
                            : "border-[#1C1916]/14 bg-[#FAF8F4] hover:border-[#1C1916]/35"
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center -space-x-1.5 shrink-0"
                          >
                            <span
                              className="h-5 w-5 rounded-full border border-[#1C1916]/20"
                              style={{ backgroundColor: pSwatch?.baseHex }}
                            />
                            <span
                              className="h-5 w-5 rounded-full border border-[#1C1916]/20"
                              style={{ backgroundColor: cSwatch?.baseHex }}
                            />
                          </span>
                          <span className="whitespace-nowrap font-sans text-[0.875rem] font-medium text-ink">
                            {palette.name}
                          </span>
                        </span>

                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#1C1916] text-[#F5F2EB]"
                          >
                            <IconCheck className="h-3 w-3" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Divulgação Progressiva: Personalizar livremente entre os 10 padrões */}
              <div className="border-t border-[#1C1916]/12 pt-4 flex flex-col gap-3">
                <button
                  type="button"
                  aria-expanded={isCustomizing}
                  aria-controls="materials-custom-panel"
                  onClick={() => setIsCustomizing((prev) => !prev)}
                  className="min-h-[44px] w-full rounded-[2px] border border-[#1C1916]/16 bg-transparent px-3.5 py-2 flex items-center justify-between gap-2 font-sans text-[0.84rem] font-medium text-ink transition-colors duration-150 hover:border-[#1C1916]/40 cursor-pointer"
                >
                  <span>Personalizar tons (10 padrões)</span>
                  <span className="text-[#7D5E3A]">
                    {isCustomizing ? "Fechar" : "Abrir"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isCustomizing && (
                    <motion.div
                      id="materials-custom-panel"
                      initial={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.28, ease: EASE_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1 flex flex-col gap-3">
                        <div className="grid grid-cols-2 gap-1.5 rounded-[2px] border border-[#1C1916]/14 bg-[#EAE4D8]/60 p-1">
                          {(
                            [
                              { id: "primary", label: "Editar principal" },
                              { id: "contrast", label: "Editar contraste" },
                            ] as const
                          ).map((slot) => (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setCustomSlot(slot.id)}
                              className={`min-h-[38px] rounded-[2px] font-sans text-[0.78rem] font-medium transition-colors duration-150 cursor-pointer ${
                                customSlot === slot.id
                                  ? "bg-[#1C1916] text-[#F5F2EB]"
                                  : "text-muted hover:text-ink"
                              }`}
                            >
                              {slot.label}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          {MATERIAL_SWATCHES.map((swatch) => {
                            const selected = currentSlotId === swatch.id;
                            return (
                              <button
                                key={swatch.id}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => handleCustomSwatch(swatch.id)}
                                className={`jlh-swatch-btn min-h-[46px] p-2 flex items-center gap-2 text-left ${
                                  selected ? "jlh-swatch-btn--on" : ""
                                }`}
                              >
                                <SwatchFinishBar
                                  swatch={swatch}
                                  className="h-7 w-7 shrink-0 rounded-[4px] border"
                                />
                                <span className="font-sans text-[0.76rem] leading-tight font-medium text-ink">
                                  {swatch.name}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pt-1 flex flex-col gap-2.5">
                <LuxuryButton
                  variant="light"
                  size="md"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      location: "materials_studio",
                    })
                  }
                  className="w-full sm:w-auto"
                >
                  Orçar essa combinação
                </LuxuryButton>
                <p className="font-sans text-[0.78rem] text-muted">
                  Levamos amostras físicas de chapas na visita técnica.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Aba 2: Ferragens e Corrediças */
          <div className="grid grid-cols-12 items-start gap-y-6 lg:gap-x-12">
            <div className="col-span-12 lg:col-span-7 flex flex-col divide-y divide-[#1C1916]/12 border-y border-[#1C1916]/12">
              {HARDWARE_SYSTEMS.map((hw) => {
                const isSelected = hw.id === activeHardware.id;
                return (
                  <button
                    key={hw.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setHardwareId(hw.id)}
                    className={`relative py-5 px-4 flex flex-col gap-1.5 text-left transition-colors duration-150 cursor-pointer ${
                      isSelected ? "bg-[#FAF8F4]" : "hover:bg-[#EAE4D8]/35"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hardware-active-bar"
                        transition={SPRING_LAYOUT}
                        aria-hidden="true"
                        className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-[#C5A47E]"
                      />
                    )}
                    <span className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-[1.06rem] sm:text-[1.14rem] font-semibold tracking-[-0.02em] text-ink">
                        {hw.title}
                      </span>
                      <span className="font-sans text-[0.78rem] font-medium text-[#7D5E3A]">
                        {hw.brands}
                      </span>
                    </span>
                    <span className="block font-sans text-[0.9rem] leading-[1.56] text-muted max-w-[58ch]">
                      {hw.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="col-span-12 lg:col-span-5 panel-arch-light p-6 flex flex-col gap-4">
              <span className="font-sans text-[0.78rem] font-medium text-[#7D5E3A]">
                Especificação ativa
              </span>
              <h3 className="font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">
                {activeHardware.title}
              </h3>
              <p className="font-sans text-[0.9rem] leading-[1.6] text-muted">
                {activeHardware.description}
              </p>
              <div className="border-t border-[#1C1916]/10 pt-3 flex flex-col gap-1 text-[0.84rem]">
                <span className="text-muted">
                  Marcas aplicadas:{" "}
                  <strong className="font-medium text-ink">
                    {activeHardware.brands}
                  </strong>
                </span>
                <span className="text-muted">
                  Acabamento:{" "}
                  <strong className="font-medium text-ink">
                    {activeHardware.finish}
                  </strong>
                </span>
              </div>
              <div className="pt-2">
                <LuxuryButton
                  variant="light"
                  size="md"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      location: "materials_studio",
                    })
                  }
                  className="w-full sm:w-auto"
                >
                  Orçar com essa ferragem
                </LuxuryButton>
              </div>
            </div>
          </div>
        )}

        {/* Vitrine de Logos Reais das Marcas Utilizadas (LPI Art. 132) */}
        <div className="border-t border-[#1C1916]/12 pt-8 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="font-display text-[1.08rem] sm:text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
              Marcas presentes nos nossos móveis
            </h3>
            <span className="font-sans text-[0.8125rem] text-muted">
              Chapas de MDF, fitas de borda e ferragens de marcas reconhecidas.
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
            {BRAND_SHOWCASE_ITEMS.map((brand) => (
              <div
                key={brand.name}
                className="group rounded-[6px] border border-[#1C1916]/12 bg-[#FAF8F4] px-4 py-3.5 flex flex-col justify-between gap-2.5 transition-colors duration-200 hover:border-[#1C1916]/28 hover:bg-[#FFFFFF]"
              >
                <div className="h-9 flex items-center">
                  <Image
                    src={brand.logoSrc}
                    alt={brand.name}
                    width={brand.logoWidth}
                    height={brand.logoHeight}
                    unoptimized
                    loading="lazy"
                    className={`w-auto max-w-[132px] object-contain object-left grayscale contrast-125 brightness-90 opacity-85 transition-all duration-200 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 group-hover:opacity-100 ${brand.scaleClass ?? "max-h-6"}`}
                  />
                </div>
                <span className="font-sans text-[0.72rem] text-muted">
                  {brand.category}
                </span>
              </div>
            ))}
          </div>

          <p className="font-sans text-[0.74rem] leading-relaxed text-muted max-w-[78ch]">
            {PROVENANCE_BRANDS.legalNotice}
          </p>
        </div>
      </div>
    </section>
  );
}

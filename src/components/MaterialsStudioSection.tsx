"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { LuxuryButton } from "@/components/LuxuryButton";
import { IconCheck } from "@/components/SiteIcons";
import { jlhContent } from "@/data/jlh-content";
import {
  HARDWARE_SYSTEMS,
  MATERIAL_SWATCHES,
  PROVENANCE_BRANDS,
  type MaterialFamily,
  type MaterialSwatch,
} from "@/data/materials-reviews-faq";
import { trackEvent } from "@/lib/analytics";

type ActiveSlot = "primary" | "contrast";
type FamilyFilter = "all" | MaterialFamily;

function SwatchPlate({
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
          swatch.tone === "light" ? "rgba(28, 25, 22, 0.14)" : "transparent",
      }}
    />
  );
}

export function MaterialsStudioSection() {
  const [activeSlot, setActiveSlot] = useState<ActiveSlot>("primary");
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>("all");
  const [primaryId, setPrimaryId] = useState<string>("louro-freijo");
  const [contrastId, setContrastId] = useState<string>("grafite");
  const [hardwareId, setHardwareId] = useState<string>(HARDWARE_SYSTEMS[0].id);

  const primarySwatch =
    MATERIAL_SWATCHES.find((item) => item.id === primaryId) ??
    MATERIAL_SWATCHES[0];
  const contrastSwatch =
    MATERIAL_SWATCHES.find((item) => item.id === contrastId) ??
    MATERIAL_SWATCHES[8];
  const activeHardware =
    HARDWARE_SYSTEMS.find((item) => item.id === hardwareId) ??
    HARDWARE_SYSTEMS[0];

  const visibleSwatches = useMemo(() => {
    if (familyFilter === "all") return MATERIAL_SWATCHES;
    return MATERIAL_SWATCHES.filter((item) => item.family === familyFilter);
  }, [familyFilter]);

  const currentSlotId = activeSlot === "primary" ? primaryId : contrastId;

  const handleSelectSwatch = (id: string) => {
    if (activeSlot === "primary") {
      setPrimaryId(id);
    } else {
      setContrastId(id);
    }
  };

  const handleInvert = () => {
    setPrimaryId(contrastSwatch.id);
    setContrastId(primarySwatch.id);
  };

  const whatsappHref = useMemo(() => {
    const text = [
      "Olá! Testei uma composição de materiais no site da JLH Planejados e gostaria de solicitar orçamento.",
      `Padrão principal: ${primarySwatch.name} (${primarySwatch.brands}).`,
      `Contraste / frente: ${contrastSwatch.name} (${contrastSwatch.brands}).`,
      `Ferragem: ${activeHardware.title} (${activeHardware.brands}).`,
    ].join("\n");
    return `${jlhContent.contact.whatsappUrl}?text=${encodeURIComponent(text)}`;
  }, [primarySwatch, contrastSwatch, activeHardware]);

  const previewSubject =
    activeSlot === "primary" ? primarySwatch : contrastSwatch;

  return (
    <section
      id="materiais"
      className="relative z-20 scroll-mt-24 surface-light-ambient text-ink border-t border-[#1C1916]/10 section-y"
    >
      <div className="container-arch">
        <div className="grid grid-cols-12 items-start gap-y-10 lg:gap-x-12">
          {/* Coluna Esquerda: Título e Seletores Táteis */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <div>
              <h2 className="type-h2 text-ink max-w-[16ch]">
                Combine padrões de MDF e ferragens antes do projeto.
              </h2>
              <p className="mt-3.5 type-body text-muted">
                Experimente madeirados e cores unicolores reais de mercado junto
                aos sistemas de abertura que utilizamos na marcenaria e envie a
                composição pronta para o nosso atendimento.
              </p>
            </div>

            {/* Seleção de Alvo (Principal vs Contraste) + Filtro */}
            <div className="flex flex-col gap-3 border-t border-[#1C1916]/12 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="Selecionar parte do móvel para editar"
                  className="inline-flex rounded-[6px] border border-[#1C1916]/14 bg-[#EAE4D8]/60 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeSlot === "primary"}
                    onClick={() => setActiveSlot("primary")}
                    className={`min-h-[38px] rounded-[4px] px-3 font-sans text-[0.8125rem] font-medium transition-colors duration-150 cursor-pointer ${
                      activeSlot === "primary"
                        ? "bg-[#1C1916] text-[#F5F2EB]"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Padrão principal
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeSlot === "contrast"}
                    onClick={() => setActiveSlot("contrast")}
                    className={`min-h-[38px] rounded-[4px] px-3 font-sans text-[0.8125rem] font-medium transition-colors duration-150 cursor-pointer ${
                      activeSlot === "contrast"
                        ? "bg-[#1C1916] text-[#F5F2EB]"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Contraste / frente
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleInvert}
                  className="min-h-[40px] px-2.5 font-sans text-[0.8125rem] font-medium text-[#7D5E3A] underline decoration-[#7D5E3A]/40 underline-offset-4 transition-colors duration-150 hover:text-ink cursor-pointer"
                >
                  Inverter cores
                </button>
              </div>

              <div
                role="group"
                aria-label="Filtrar família de MDF"
                className="flex flex-wrap items-center gap-2 pt-1"
              >
                {(
                  [
                    { id: "all", label: "Todos (10)" },
                    { id: "amadeirado", label: "Amadeirados" },
                    { id: "unicolor", label: "Unicolores" },
                  ] as const
                ).map((tab) => {
                  const selected = familyFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFamilyFilter(tab.id)}
                      className={`min-h-[36px] rounded-[4px] border px-3 font-sans text-[0.8rem] font-medium transition-colors duration-150 cursor-pointer ${
                        selected
                          ? "border-[#1C1916] bg-[#1C1916] text-[#F5F2EB]"
                          : "border-[#1C1916]/16 bg-transparent text-muted hover:border-[#1C1916]/40 hover:text-ink"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Grade de Amostras de MDF */}
              <div
                role="group"
                aria-label="Selecionar padrão de MDF"
                className="grid grid-cols-2 sm:grid-cols-2 gap-2.5 pt-1"
              >
                {visibleSwatches.map((swatch) => {
                  const isSelected = currentSlotId === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectSwatch(swatch.id)}
                      className={`jlh-swatch-btn min-h-[54px] p-2.5 flex items-center gap-2.5 text-left ${
                        isSelected ? "jlh-swatch-btn--on" : ""
                      }`}
                    >
                      <SwatchPlate
                        swatch={swatch}
                        className="h-9 w-9 shrink-0 rounded-[4px] border"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-sans text-[0.8125rem] font-medium text-ink leading-tight">
                          {swatch.name}
                        </span>
                        <span className="mt-0.5 block truncate font-sans text-[0.72rem] text-muted leading-tight">
                          {swatch.familyLabel}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Seleção de Ferragem */}
            <div className="border-t border-[#1C1916]/12 pt-5 flex flex-col gap-2">
              <h3 className="font-display text-[0.95rem] font-semibold tracking-[-0.015em] text-ink">
                Sistema de ferragens e movimento
              </h3>
              <div
                role="group"
                aria-label="Selecionar sistema de ferragens"
                className="flex flex-col divide-y divide-[#1C1916]/10 border-y border-[#1C1916]/10"
              >
                {HARDWARE_SYSTEMS.map((hw) => {
                  const isSelected = hw.id === activeHardware.id;
                  return (
                    <button
                      key={hw.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setHardwareId(hw.id)}
                      className={`min-h-[48px] py-3 px-2.5 flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? "bg-[#EAE4D8]/75 text-ink"
                          : "hover:bg-[#EAE4D8]/35 text-muted"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block font-sans text-[0.875rem] font-medium text-ink">
                          {hw.title}
                        </span>
                        <span className="block font-sans text-[0.75rem] text-muted">
                          {hw.brands}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border ${
                          isSelected
                            ? "border-[#1C1916] bg-[#1C1916] text-[#F5F2EB]"
                            : "border-[#1C1916]/25"
                        }`}
                      >
                        {isSelected && <IconCheck className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Coluna Direita: Prancha Arquitetônica de Composição ao Vivo */}
          <div className="col-span-12 lg:col-span-7 panel-arch-light p-5 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1C1916]/10 pb-4">
              <div>
                <h3 className="font-display text-[1.25rem] sm:text-[1.4rem] font-semibold tracking-[-0.025em] text-ink">
                  Prancha de combinação
                </h3>
                <p className="mt-1 font-sans text-[0.84rem] text-muted">
                  Chapas em MDF 15mm e 18mm com fita de borda ABS/PVC
                </p>
              </div>
              <span className="font-sans text-[0.8rem] font-medium text-[#7D5E3A] tabular-nums">
                {primarySwatch.name} + {contrastSwatch.name}
              </span>
            </div>

            {/* Painel Bicolor + Referência Real da JLH */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-7 flex flex-col justify-between gap-4">
                <div className="overflow-hidden rounded-[6px] border border-[#1C1916]/12">
                  <div className="grid grid-cols-12 h-36 sm:h-44">
                    <div
                      className={`col-span-8 relative p-3.5 flex flex-col justify-end ${
                        primarySwatch.family === "amadeirado"
                          ? "jlh-swatch-wood"
                          : "jlh-swatch-matte"
                      }`}
                      style={{ backgroundColor: primarySwatch.baseHex }}
                    >
                      <span
                        className={`inline-block w-fit rounded-[4px] px-2 py-1 font-sans text-[0.75rem] font-medium ${
                          primarySwatch.tone === "light"
                            ? "bg-[#1C1916]/85 text-[#F5F2EB]"
                            : "bg-[#141210]/78 text-[#F5F2EB]"
                        }`}
                      >
                        Principal: {primarySwatch.name}
                      </span>
                    </div>
                    <div
                      className={`col-span-4 relative p-3 flex flex-col justify-end border-l border-[#1C1916]/10 ${
                        contrastSwatch.family === "amadeirado"
                          ? "jlh-swatch-wood"
                          : "jlh-swatch-matte"
                      }`}
                      style={{ backgroundColor: contrastSwatch.baseHex }}
                    >
                      <span
                        className={`inline-block w-fit rounded-[4px] px-2 py-1 font-sans text-[0.72rem] font-medium ${
                          contrastSwatch.tone === "light"
                            ? "bg-[#1C1916]/85 text-[#F5F2EB]"
                            : "bg-[#141210]/78 text-[#F5F2EB]"
                        }`}
                      >
                        {contrastSwatch.name}
                      </span>
                    </div>
                  </div>
                  <div className="bg-[#1C1916] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[0.75rem] text-[#F5F2EB]">
                    <span>Ferragem: {activeHardware.title}</span>
                    <span className="text-[#C5A47E]">{activeHardware.finish}</span>
                  </div>
                </div>

                {/* Ficha Técnica da Combinação */}
                <dl className="grid grid-cols-1 gap-3 border-t border-[#1C1916]/10 pt-4 text-[0.875rem]">
                  <div>
                    <dt className="font-sans text-[0.78rem] font-medium text-muted">
                      Padrão principal — {primarySwatch.brands}
                    </dt>
                    <dd className="mt-0.5 font-sans text-ink leading-snug">
                      <strong className="font-medium">{primarySwatch.name}:</strong>{" "}
                      {primarySwatch.note}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[0.78rem] font-medium text-muted">
                      Contraste / frente — {contrastSwatch.brands}
                    </dt>
                    <dd className="mt-0.5 font-sans text-ink leading-snug">
                      <strong className="font-medium">{contrastSwatch.name}:</strong>{" "}
                      {contrastSwatch.note}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[0.78rem] font-medium text-muted">
                      Movimento e abertura — {activeHardware.brands}
                    </dt>
                    <dd className="mt-0.5 font-sans text-ink leading-snug">
                      {activeHardware.description}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Projeto Real da JLH Associado ao Acabamento */}
              <div className="sm:col-span-5 flex flex-col justify-between gap-3">
                <div className="jlh-photo-grade relative aspect-[4/3] sm:aspect-auto sm:flex-1 min-h-[200px] w-full bg-[#1C1916]">
                  <Image
                    src={previewSubject.photo}
                    alt={`${previewSubject.photoLabel} — projeto real executado pela JLH Planejados`}
                    fill
                    loading="lazy"
                    quality={92}
                    sizes="(min-width: 1024px) 260px, (min-width: 640px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-sans text-[0.78rem] text-muted leading-snug">
                  Referência executada pela JLH: {previewSubject.photoLabel}.
                </p>
              </div>
            </div>

            <div className="border-t border-[#1C1916]/10 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="font-sans text-[0.8125rem] text-muted max-w-[40ch]">
                Levamos amostras físicas de chapas e ferragens na visita técnica
                para você conferir o tom na iluminação real do ambiente.
              </p>
              <LuxuryButton
                variant="light"
                size="md"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "materials_studio" })
                }
                className="shrink-0"
              >
                Orçar essa combinação
              </LuxuryButton>
            </div>
          </div>
        </div>

        {/* Faixa de Procedência Nominativa (LPI Art. 132 — apenas texto informativo) */}
        <div className="mt-12 border-t border-[#1C1916]/12 pt-8 grid grid-cols-12 gap-y-6 lg:gap-x-10 items-start">
          <div className="col-span-12 lg:col-span-4">
            <h3 className="font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-ink">
              Procedência dos materiais e ferragens
            </h3>
            <p className="mt-1.5 font-sans text-[0.84rem] leading-relaxed text-muted">
              Distribuição especializada via{" "}
              <strong className="font-medium text-ink">
                {PROVENANCE_BRANDS.distributor}
              </strong>{" "}
              e fabricantes consagrados no setor moveleiro.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border-t border-[#1C1916]/12 pt-3">
                <span className="block font-sans text-[0.78rem] font-medium text-[#7D5E3A]">
                  Chapas de MDF e fitas de borda
                </span>
                <p className="mt-1 font-display text-[0.98rem] font-medium text-ink">
                  {PROVENANCE_BRANDS.boards.join(" · ")}
                </p>
              </div>
              <div className="border-t border-[#1C1916]/12 pt-3">
                <span className="block font-sans text-[0.78rem] font-medium text-[#7D5E3A]">
                  Corrediças, dobradiças e deslizantes
                </span>
                <p className="mt-1 font-display text-[0.98rem] font-medium text-ink">
                  {PROVENANCE_BRANDS.hardware.join(" · ")}
                </p>
              </div>
            </div>
            <p className="font-sans text-[0.76rem] leading-relaxed text-muted">
              {PROVENANCE_BRANDS.legalNotice}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

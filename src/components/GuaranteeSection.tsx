"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { IconArrowUpRight, IconShield, IconWrench } from "@/components/SiteIcons";
import { HairlineRule, MaskText } from "@/components/motion/EditorialMotion";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { useEditorialReveal } from "@/lib/useEditorialReveal";
import { useViewportMode } from "@/lib/useViewportMode";

const GuaranteeMedal3D = dynamic(
  () => import("@/components/GuaranteeMedal3D").then((m) => m.GuaranteeMedal3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full border border-[#C5A47E]/30 bg-[#1C1916]/80 shadow-[0_24px_60px_rgba(0,0,0,0.5)]" />
      </div>
    ),
  }
);

export function GuaranteeSection() {
  const { guarantees, contact, brand } = jlhContent;
  const viewportMode = useViewportMode();
  const sectionRef = useRef<HTMLElement>(null);
  const medalStageRef = useRef<HTMLDivElement>(null);
  const [shouldMountMedal, setShouldMountMedal] = useState(false);
  useEditorialReveal(sectionRef, "desktop");

  useEffect(() => {
    if (viewportMode !== "desktop" || shouldMountMedal) return;
    const target = medalStageRef.current;
    if (!target) return;

    if (typeof IntersectionObserver === "undefined") {
      queueMicrotask(() => setShouldMountMedal(true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountMedal(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px", threshold: 0 }
    );
    observer.observe(target);

    return () => observer.disconnect();
  }, [viewportMode, shouldMountMedal]);

  return (
    <section
      ref={sectionRef}
      id="garantia"
      className="relative z-20 overflow-hidden surface-dark-ambient text-[#F5F2EB] border-t border-[#C5A47E]/16 section-y"
    >
      <div className="container-arch relative z-10 grid grid-cols-12 items-center gap-y-6 lg:gap-x-12">
        {/* Palco da Medalha 3D Real em Three.js */}
        <div className="col-span-12 lg:col-span-5 flex flex-col items-center">
          <div
            ref={medalStageRef}
            className="relative h-[290px] sm:h-[380px] lg:h-[460px] w-full max-w-[460px] flex items-center justify-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(197,164,126,0.16)_0%,rgba(197,164,126,0.04)_48%,transparent_72%)]"
            />
            {viewportMode === "desktop" && shouldMountMedal ? (
              <GuaranteeMedal3D />
            ) : (
              <div className="h-56 w-56 rounded-full border border-[#C5A47E]/30 bg-[#1C1916]/80 shadow-[0_24px_60px_rgba(0,0,0,0.5)]" />
            )}
          </div>
        </div>

        {/* Compromisso Real: 5+ Anos de Garantia + Pós-venda Próprio */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <MaskText as="h2" className="type-h2 text-[#F5F2EB] max-w-[18ch]">
              5+ anos de garantia e{" "}
              <span className="text-[#C5A47E]">pós-venda direto</span> com a
              nossa marcenaria.
            </MaskText>

            <MaskText as="p" className="type-body text-[#F5F2EB]/76 max-w-[48ch]">
              Cobertura estrutural real na fabricação em Campo Limpo Paulista e
              suporte direto para {brand.region}, sem intermediários.
            </MaskText>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <article className="relative pt-5 flex flex-col gap-3">
              <HairlineRule className="absolute inset-x-0 top-0 bg-[#F5F2EB]/10" />
              <span className="inline-flex h-10 w-10 items-center text-[#C5A47E]">
                <IconShield className="h-5 w-5" />
              </span>
              <h3 className="font-display font-semibold text-[1.125rem] tracking-[-0.02em] text-[#F5F2EB]">
                {guarantees.warrantyLabel}
              </h3>
              <p className="font-sans text-[0.9rem] leading-[1.58] text-[#F5F2EB]/72">
                {guarantees.warrantySummary}
              </p>
            </article>

            <article className="relative pt-5 flex flex-col gap-3">
              <HairlineRule className="absolute inset-x-0 top-0 bg-[#F5F2EB]/10" />
              <span className="inline-flex h-10 w-10 items-center text-[#C5A47E]">
                <IconWrench className="h-5 w-5" />
              </span>
              <h3 className="font-display font-semibold text-[1.125rem] tracking-[-0.02em] text-[#F5F2EB]">
                {guarantees.afterSalesLabel}
              </h3>
              <p className="font-sans text-[0.9rem] leading-[1.58] text-[#F5F2EB]/72">
                {guarantees.afterSalesSummary}
              </p>
            </article>
          </div>

          <div className="relative pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <HairlineRule className="absolute inset-x-0 top-0 bg-[#C5A47E]/16" />
            <a
              href={contact.googleRating.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("google_reviews_click", {
                  location: "guarantee_desktop",
                })
              }
              className="group inline-flex min-h-[44px] items-center gap-2.5 type-label text-[#F5F2EB]/88 transition-colors duration-200 hover:text-white"
            >
              <span className="text-[#C5A47E]" aria-hidden="true">
                ★
              </span>
              <span>{contact.googleRating.label.replace("5,0 ★ · ", "5,0 · ")}</span>
              <IconArrowUpRight
                className="h-4 w-4 text-[#C5A47E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <LuxuryButton
              variant="primary"
              size="md"
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "guarantee" })
              }
              className="w-full sm:w-auto"
            >
              {contact.ctaLabel}
            </LuxuryButton>
          </div>
        </div>
      </div>
    </section>
  );
}

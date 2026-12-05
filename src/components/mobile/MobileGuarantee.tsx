"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { IconArrowUpRight, IconShield, IconWrench } from "@/components/SiteIcons";
import { LuxuryButton } from "@/components/LuxuryButton";
import { MobileMaskText } from "@/components/motion/EditorialMotion";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { useViewportMode } from "@/lib/useViewportMode";

const GuaranteeMedal3D = dynamic(
  () => import("@/components/GuaranteeMedal3D").then((m) => m.GuaranteeMedal3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-48 w-48 rounded-full border border-[#C5A47E]/30 bg-[#1C1916]/80 shadow-[0_20px_50px_rgba(0,0,0,0.45)]" />
      </div>
    ),
  }
);

export function MobileGuarantee() {
  const { guarantees, contact, brand } = jlhContent;
  const viewportMode = useViewportMode();
  const medalStageRef = useRef<HTMLDivElement>(null);
  const [shouldMountMedal, setShouldMountMedal] = useState(false);

  useEffect(() => {
    if (viewportMode !== "mobile" || shouldMountMedal) return;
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
      id="m-garantia"
      className="relative z-20 scroll-mt-24 overflow-hidden surface-dark-ambient text-[#F5F2EB] border-t border-[#C5A47E]/16 pt-14 pb-14 px-5"
    >
      <div className="mx-auto max-w-[540px] flex flex-col gap-5">
        {/* Palco centralizado da Medalha 3D calibrado para celular */}
        <div
          ref={medalStageRef}
          className="relative mx-auto h-[270px] w-full max-w-[300px] flex items-center justify-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(197,164,126,0.16)_0%,rgba(197,164,126,0.04)_48%,transparent_72%)]"
          />
          {viewportMode === "mobile" && shouldMountMedal ? (
            <GuaranteeMedal3D />
          ) : (
            <div className="h-48 w-48 rounded-full border border-[#C5A47E]/30 bg-[#1C1916]/80 shadow-[0_20px_50px_rgba(0,0,0,0.45)]" />
          )}
        </div>

        <div className="flex flex-col gap-2">
          <MobileMaskText as="h2" className="type-h2-m text-[#F5F2EB]">
            5+ anos de garantia e{" "}
            <span className="text-[#C5A47E]">pós-venda direto</span> com a
            nossa marcenaria.
          </MobileMaskText>
          <p className="font-sans text-[0.92rem] leading-[1.52] text-[#F5F2EB]/76">
            Cobertura estrutural real na fabricação em Campo Limpo Paulista e
            suporte direto para {brand.region}.
          </p>
        </div>

        <div className="flex flex-col">
          <article className="border-t border-[#F5F2EB]/10 py-4 flex items-start gap-3.5">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#C5A47E]">
              <IconShield className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display font-semibold text-[1.02rem] tracking-[-0.015em] text-[#F5F2EB]">
                {guarantees.warrantyLabel}
              </h3>
              <p className="mt-1 font-sans text-[0.84rem] leading-[1.5] text-[#F5F2EB]/72">
                {guarantees.warrantySummary}
              </p>
            </div>
          </article>

          <article className="border-t border-[#F5F2EB]/10 py-4 flex items-start gap-3.5">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#C5A47E]">
              <IconWrench className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display font-semibold text-[1.02rem] tracking-[-0.015em] text-[#F5F2EB]">
                {guarantees.afterSalesLabel}
              </h3>
              <p className="mt-1 font-sans text-[0.84rem] leading-[1.5] text-[#F5F2EB]/72">
                {guarantees.afterSalesSummary}
              </p>
            </div>
          </article>
        </div>

        <div className="border-t border-[#C5A47E]/16 pt-4 flex flex-col gap-3">
          <a
            href={contact.googleRating.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("google_reviews_click", {
                location: "guarantee_mobile",
              })
            }
            className="inline-flex min-h-[40px] items-center justify-between gap-2 type-label text-[#F5F2EB]/88 active:opacity-75"
          >
            <span className="inline-flex items-center gap-2">
              <span className="text-[#C5A47E]" aria-hidden="true">
                ★
              </span>
              <span>{contact.googleRating.label.replace("5,0 ★ · ", "5,0 · ")}</span>
            </span>
            <IconArrowUpRight className="h-4 w-4 text-[#C5A47E]" />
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
            className="w-full"
          >
            {contact.ctaLabel}
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}

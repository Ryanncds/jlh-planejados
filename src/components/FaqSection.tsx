"use client";

import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LuxuryButton } from "@/components/LuxuryButton";
import { IconArrowUpRight } from "@/components/SiteIcons";
import { jlhContent } from "@/data/jlh-content";
import { HOME_FAQS } from "@/data/materials-reviews-faq";
import { SEO_LANDING_PAGES } from "@/data/seo-landing-pages";
import { trackEvent } from "@/lib/analytics";

export function FaqSection() {
  return (
    <section
      id="duvidas"
      className="relative z-20 scroll-mt-28 overflow-x-clip surface-light-ambient text-ink border-t border-[#1C1916]/10 pt-14 pb-24 lg:py-24"
    >
      <div className="container-arch">
        <div className="grid grid-cols-12 items-start gap-y-8 lg:gap-x-12">
          {/* Bloco 1: Título */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-1 lg:row-start-1">
            <h2 className="type-h2 text-ink">
              Dúvidas frequentes sobre o projeto.
            </h2>
            <p className="mt-3 type-body text-muted">
              Detalhes práticos sobre atendimento, medição técnica, marcas de
              MDF e garantia antes de solicitar seu orçamento.
            </p>
          </div>

          {/* Bloco 2: Accordion (Logo abaixo do título no mobile) */}
          <div className="col-span-12 lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:row-span-2">
            <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
          </div>

          {/* Bloco 3: CTA WhatsApp + Guias por Ambiente e Cidade */}
          <div className="col-span-12 lg:col-span-4 lg:col-start-1 lg:row-start-2 flex flex-col gap-6">
            <div>
              <LuxuryButton
                variant="light"
                size="md"
                href={jlhContent.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { location: "faq_section" })
                }
                className="w-full sm:w-auto"
              >
                Tirar dúvida no WhatsApp
              </LuxuryButton>
            </div>

            <div className="border-t border-[#1C1916]/12 pt-5 flex flex-col gap-2.5">
              <h3 className="font-display text-[0.95rem] font-semibold tracking-[-0.015em] text-ink">
                Ambientes e marcenaria em Campo Limpo Paulista e região
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                {SEO_LANDING_PAGES.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/${page.slug}`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 font-sans text-[0.875rem] font-medium text-[#7D5E3A] transition-colors duration-150 hover:text-ink"
                    >
                      <span>{page.shortLabel}</span>
                      <IconArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

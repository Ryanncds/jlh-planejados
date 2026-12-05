"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  FiveStarsIcon,
  IconArrowUp,
  IconArrowUpRight,
  IconClock,
  IconMapPin,
  IconMessage,
} from "@/components/SiteIcons";
import { scrollToMobileSection, scrollToMobileTop } from "@/components/mobile/mobileScroll";
import { jlhContent } from "@/data/jlh-content";
import { SEO_LANDING_PAGES } from "@/data/seo-landing-pages";
import { trackEvent } from "@/lib/analytics";
import { openCookieSettings } from "@/lib/consent";
import { SEASONAL_THEME } from "@/lib/seasonal";

const { contact, brand } = jlhContent;

const socials = [
  contact.socials.instagram,
  contact.socials.facebook,
  contact.socials.google,
];

const QUICK_LINKS = [
  { label: "Sobre", id: "m-sobre" },
  { label: "Ambientes", id: "m-ambientes" },
  { label: "Processo", id: "m-processo" },
  { label: "Garantia", id: "m-garantia" },
  { label: "Orçamento", id: "m-orcamento" },
] as const;

export function MobileFooter() {
  return (
    <footer
      id="m-contato"
      className="relative z-20 scroll-mt-24 surface-dark-ambient text-[#F5F2EB] pt-4 pb-[calc(env(safe-area-inset-bottom,0px)+32px)] px-5"
    >
      <div className="mx-auto max-w-[540px] flex flex-col">
        <a
          href={contact.googleRating.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("maps_click", { location: "footer_mobile" })}
          className="border-t border-[#F5F2EB]/10 py-5 flex items-start justify-between gap-3 active:opacity-80 transition-opacity duration-150"
        >
          <div className="flex items-start gap-3 min-w-0">
            <IconMapPin
              className="h-4 w-4 text-[#C5A47E] mt-1 shrink-0"
            />
            <div className="min-w-0">
              <span className="block font-display font-semibold text-[1rem] text-[#F5F2EB]">
                {contact.serviceArea}
              </span>
              <p className="mt-1 font-sans text-[0.875rem] leading-[1.52] text-[#F5F2EB]/76">
                {contact.address}
              </p>
            </div>
          </div>

          <IconArrowUpRight
            className="h-4 w-4 text-[#C5A47E] mt-1 shrink-0"
          />
        </a>

        <a
          href={contact.googleRating.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nota 5,0 nas avaliações reais da JLH Planejados no Google — abrir avaliações"
          onClick={() =>
            trackEvent("google_reviews_click", { location: "footer_mobile" })
          }
          className="border-t border-[#F5F2EB]/10 py-5 flex items-center justify-between gap-4 active:opacity-80 transition-opacity duration-150"
        >
          <div className="flex flex-col gap-2">
            {/* avoid-ai-design-ignore: IM5 */}
            <div
              className="inline-flex w-fit items-center text-[#C5A47E]"
              aria-hidden="true"
            >
              <FiveStarsIcon />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-semibold text-2xl leading-none tracking-[-0.03em] text-[#F5F2EB] tabular-nums">
                {contact.googleRating.score}
              </span>
              <span className="type-label text-[#C5A47E]">
                Avaliações reais no Google
              </span>
            </div>
          </div>
          <IconArrowUpRight className="h-4 w-4 text-[#C5A47E] shrink-0" />
        </a>

        <div className="border-t border-[#F5F2EB]/10 py-5 flex flex-col gap-4">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
            className="inline-flex min-h-[44px] items-center gap-2.5 font-display font-semibold text-[1.05rem] text-[#F5F2EB] tabular-nums active:opacity-75"
          >
            <IconMessage className="h-4 w-4 text-[#C5A47E] shrink-0" />
            <span>{contact.whatsapp}</span>
          </a>

          <div className="flex items-start gap-2.5 text-[#F5F2EB]/76">
            <IconClock className="h-4 w-4 text-[#C5A47E]/70 mt-0.5 shrink-0" />
            <p className="font-sans text-[0.875rem] leading-[1.5]">
              {contact.openingHours}
            </p>
          </div>

          <div className="border-t border-white/10 pt-4 flex flex-wrap items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("social_click", {
                    network: s.label,
                    location: "footer_mobile",
                  })
                }
                className="jlh-soc-pill"
              >
                <span>{s.label}</span>
                <IconArrowUpRight className="h-3.5 w-3.5 text-[#C5A47E]" />
              </a>
            ))}
          </div>
        </div>

        {/* Grade de Navegação Rápida */}
        <nav
          aria-label="Navegação rápida"
          className="border-t border-b border-[#F5F2EB]/10 py-4 grid grid-cols-2 gap-x-4 gap-y-1"
        >
          {QUICK_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(event) => {
                event.preventDefault();
                scrollToMobileSection(link.id);
              }}
              className="jlh-qlink-m"
            >
              <span>{link.label}</span>
              <IconArrowUpRight
                className="h-3.5 w-3.5 text-[#C5A47E]/60 shrink-0"
              />
            </a>
          ))}

          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
            className="min-h-[40px] flex items-center justify-between gap-2 font-sans text-[0.875rem] font-medium text-[#C5A47E] transition-opacity duration-150 active:opacity-75"
          >
            <span>Falar no WhatsApp</span>
            <IconArrowUpRight
              className="h-3.5 w-3.5 text-[#C5A47E] shrink-0"
            />
          </a>
        </nav>

        {/* Bloco de Assinatura da Marca em Destaque */}
        <div className="mt-6 rounded-2xl bg-[#1A1714]/75 border border-[#F5F2EB]/8 p-5 flex flex-col gap-4">
          <div className="flex items-center gap-3.5">
            <BrandLogo
              alt={brand.logo.alt}
              width={96}
              height={96}
              loading="lazy"
              quality={100}
              sizes="48px"
              className="h-12 w-12"
              imgClassName="drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[0.95rem] font-semibold tracking-[0.14em] leading-none text-[#F5F2EB]">
                {brand.shortName}
              </span>
              <span className="mt-1.5 font-sans text-[0.76rem] leading-snug text-[#C5A47E]/90">
                Marcenaria JLH · Fabricação própria
              </span>
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={scrollToMobileTop}
            className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border border-[#F5F2EB]/22 bg-transparent px-4 py-2 font-sans text-[0.8125rem] font-medium text-[#F5F2EB] transition-colors duration-200 active:border-[#C5A47E] cursor-pointer"
          >
            <span>Voltar ao topo</span>
            <IconArrowUp
              className="h-3.5 w-3.5 text-[#C5A47E] transition-transform duration-200 group-active:-translate-y-0.5"
            />
          </motion.button>
        </div>

        {SEASONAL_THEME.christmas && (
          <p className="mt-6 border-t border-[#C5A47E]/22 pt-5 font-sans text-xs leading-relaxed text-[#F5F2EB]/76">
            <span className="font-medium text-[#C5A47E]">
              {SEASONAL_THEME.greeting}
            </span>{" "}
            — {SEASONAL_THEME.footerMessage}
          </p>
        )}

        {/* Faixa de Especialidades e Regiões */}
        <nav
          aria-label="Ambientes e regiões atendidas"
          className="mt-6 border-t border-[#F5F2EB]/10 pt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-xs text-[#F5F2EB]/72"
        >
          {SEO_LANDING_PAGES.map((page) => (
            <Link
              key={page.slug}
              href={`/${page.slug}`}
              className="inline-flex min-h-[44px] items-center py-1 hover:text-[#C5A47E] transition-colors"
            >
              {page.shortLabel}
            </Link>
          ))}
        </nav>

        {/* Faixa Legal e Direitos Autorais Completa */}
        <div className="mt-6 border-t border-[#F5F2EB]/10 pt-5 flex flex-col gap-2">
          <p className="font-sans text-[0.78rem] text-[#F5F2EB]/68">
            © 2026 {brand.name}. Todos os direitos reservados.
          </p>
          <p className="font-sans text-[11px] text-[#F5F2EB]/45">
            {brand.region}.
          </p>
          <nav
            aria-label="Links legais"
            className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-sans text-[11px] text-[#F5F2EB]/55"
          >
            <Link
              href="/privacidade"
              className="inline-flex min-h-[44px] items-center py-2 hover:text-[#C5A47E] transition-colors"
            >
              Política de Privacidade
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/cookies"
              className="inline-flex min-h-[44px] items-center py-2 hover:text-[#C5A47E] transition-colors"
            >
              Política de Cookies
            </Link>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => openCookieSettings()}
              className="inline-flex min-h-[44px] items-center py-2 hover:text-[#C5A47E] transition-colors cursor-pointer"
            >
              Preferências de cookies
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}

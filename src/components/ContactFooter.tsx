"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  FiveStarsIcon,
  IconArrowUp,
  IconArrowUpRight,
  IconClock,
  IconMapPin,
  IconMessage,
} from "@/components/SiteIcons";
import { BrandLogo } from "@/components/BrandLogo";
import { BudgetBuilder } from "@/components/BudgetBuilder";
import { HairlineRule, MaskText } from "@/components/motion/EditorialMotion";
import { jlhContent } from "@/data/jlh-content";
import { SEO_LANDING_PAGES } from "@/data/seo-landing-pages";
import { trackEvent } from "@/lib/analytics";
import { openCookieSettings } from "@/lib/consent";
import { SEASONAL_THEME } from "@/lib/seasonal";
import { useEditorialReveal } from "@/lib/useEditorialReveal";

const { contact, brand, navigation } = jlhContent;

const socials = [
  contact.socials.instagram,
  contact.socials.facebook,
  contact.socials.google,
];

const cardClass =
  "group relative flex flex-col justify-between gap-6 pt-6 transition-colors duration-200 active:scale-[0.99]";

function scrollToTop() {
  if (document.documentElement.classList.contains("lenis")) {
    window.dispatchEvent(
      new CustomEvent("jlh:scroll-to", { detail: { top: 0 } })
    );
    return;
  }
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

export function ContactFooter() {
  const footerRef = useRef<HTMLElement>(null);
  useEditorialReveal(footerRef);

  return (
    <footer
      ref={footerRef}
      id={contact.id}
      className="relative z-20 scroll-mt-24 overflow-hidden surface-dark-ambient border-t border-[#C5A47E]/16 text-[#F5F2EB]"
    >
      <div className="container-arch relative z-10 section-y pb-24 lg:pb-12">
        <div className="pb-10 md:pb-12 grid grid-cols-12 items-stretch gap-y-8 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <MaskText as="h2" className="type-h2 max-w-[16ch] text-[#F5F2EB]">
                {contact.title}
              </MaskText>
              <MaskText as="p" className="type-lead mt-4 text-[#F5F2EB]/75 max-w-[42ch]">
                {contact.description}
              </MaskText>
            </div>

            <dl className="border-t border-[#F5F2EB]/12 pt-5 grid grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <dt className="type-label text-[#C5A47E]/85">Fabricação própria</dt>
                <dd className="mt-1 font-sans text-[0.875rem] text-[#F5F2EB]/82 tabular-nums">
                  Desde 2013 · Campo Limpo Paulista, SP
                </dd>
              </div>
              <div>
                <dt className="type-label text-[#C5A47E]/85">Garantia</dt>
                <dd className="mt-1 font-sans text-[0.875rem] text-[#F5F2EB]/82">
                  5+ anos e pós-venda direto
                </dd>
              </div>
              <div>
                <dt className="type-label text-[#C5A47E]/85">Prazo de entrega</dt>
                <dd className="mt-1 font-sans text-[0.875rem] text-[#F5F2EB]/82 tabular-nums">
                  {brand.deliveryTimeLabel} conforme a escala
                </dd>
              </div>
              <div>
                <dt className="type-label text-[#C5A47E]/85">Atendimento</dt>
                <dd className="mt-1 font-sans text-[0.875rem] text-[#F5F2EB]/82 tabular-nums">
                  Seg a sex · 08:00 às 18:00
                </dd>
              </div>
            </dl>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <BudgetBuilder />
          </div>
        </div>

        {/* Architectural Footer Cards */}
        <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5">
          <a
            href={contact.googleRating.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("maps_click", { location: "footer" })}
            className={cardClass}
          >
            <HairlineRule className="absolute inset-x-0 -top-px bg-[#F5F2EB]/10" />
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center text-[#C5A47E]">
                  <IconMapPin className="h-4 w-4" />
                </span>
                <IconArrowUpRight
                  className="h-4 w-4 text-[#F4F5F3]/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A47E]"
                />
              </div>

              <div>
                <span className="block type-label text-[#F4F5F3]/55">
                  Endereço e região
                </span>
                <p className="mt-2 font-display font-semibold text-base text-[#F4F5F3]">
                  {contact.serviceArea}
                </p>
                <p className="mt-1.5 type-body text-[0.9375rem] text-[#F4F5F3]/78">
                  {contact.address}
                </p>
              </div>
            </div>

            <span className="inline-flex min-h-[36px] items-center gap-1.5 type-label text-[#F4F5F3]/85 border-t border-white/10 pt-4">
              <span>Abrir no Google Maps</span>
              <IconArrowUpRight className="h-3.5 w-3.5 text-[#C5A47E]" />
            </span>
          </a>

          <a
            href={contact.googleRating.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nota 5,0 nas avaliações reais da JLH Planejados no Google — abrir avaliações"
            onClick={() =>
              trackEvent("google_reviews_click", { location: "footer" })
            }
            className={cardClass}
          >
            <HairlineRule className="absolute inset-x-0 -top-px bg-[#F5F2EB]/10" />
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div
                  className="inline-flex items-center rounded-[2px] bg-white/[0.05] border border-[#C5A47E]/25 px-3 py-1.5 text-[#C5A47E]"
                  aria-hidden="true"
                >
                  <FiveStarsIcon />
                </div>
                <IconArrowUpRight
                  className="h-4 w-4 text-[#F4F5F3]/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A47E]"
                />
              </div>

              <div>
                <span className="block type-label text-[#F4F5F3]/55">
                  Avaliação Google
                </span>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-display font-semibold text-4xl leading-none tracking-[-0.04em] text-[#F5F2EB] tabular-nums">
                    {contact.googleRating.score}
                  </span>
                  <span className="type-label text-[#C5A47E]">
                    Avaliações reais no Google
                  </span>
                </div>
                <p className="mt-2 type-body text-[0.9375rem] text-[#F4F5F3]/72">
                  Clientes atendidos em Campo Limpo Paulista, Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva.
                </p>
              </div>
            </div>

            <span className="inline-flex min-h-[36px] items-center gap-1.5 type-label text-[#F4F5F3]/85 border-t border-white/10 pt-4">
              <span>Ver avaliações no Google</span>
              <IconArrowUpRight className="h-3.5 w-3.5 text-[#C5A47E]" />
            </span>
          </a>

          <div className="relative flex flex-col justify-between gap-6 pt-6">
            <HairlineRule className="absolute inset-x-0 -top-px bg-[#F5F2EB]/10" />
            <div className="flex flex-col gap-5">
              <div>
                <span className="block type-label text-[#F4F5F3]/55">
                  Atendimento
                </span>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { location: "footer" })
                  }
                  className="mt-2 inline-flex min-h-[44px] items-center gap-2.5 font-display font-semibold text-lg text-[#F4F5F3] tabular-nums transition-colors duration-200 hover:text-[#C5A47E]"
                >
                  <IconMessage
                    className="h-4 w-4 text-[#C5A47E] shrink-0"
                  />
                  <span>{contact.whatsapp}</span>
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-[#F4F5F3]/78">
                <IconClock
                  className="h-4 w-4 text-[#F4F5F3]/55 mt-1 shrink-0"
                />
                <p className="type-body text-[0.9375rem]">
                  {contact.openingHours}
                </p>
              </div>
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
                      location: "footer",
                    })
                  }
                  className="group jlh-soc-pill"
                >
                  <span>{s.label}</span>
                  <IconArrowUpRight
                    className="h-3.5 w-3.5 text-[#F4F5F3]/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A47E]"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Fechamento Institucional */}
        <div className="mt-12 md:mt-14 border-t border-[#F5F2EB]/10 pt-10 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_auto] xl:grid-cols-[1fr_auto_1fr] items-center gap-6 xl:gap-8">
            <div className="inline-flex items-center gap-3.5 min-w-0">
              <BrandLogo
                alt={brand.logo.alt}
                width={brand.logo.width}
                height={brand.logo.height}
                loading="lazy"
                unoptimized
                className="w-12 h-12"
                imgClassName="drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
              />
              <span aria-hidden="true" className="h-8 w-px shrink-0 bg-[#C5A47E]/35" />
              <div className="flex flex-col min-w-0">
                <span className="font-display text-sm font-semibold tracking-[0.18em] text-[#F5F2EB] leading-none">
                  {brand.shortName}
                </span>
                <span className="mt-1.5 font-sans text-xs text-[#F5F2EB]/65 leading-snug">
                  Marcenaria JLH · Desde 2013 em Campo Limpo Paulista
                </span>
              </div>
            </div>

            <nav
              aria-label="Navegação rápida"
              className="flex flex-wrap items-center justify-start lg:justify-center gap-x-5 xl:gap-x-6 gap-y-2"
            >
              {navigation.items
                .filter((item) => item.href !== "#contato")
                .map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="nav-link-arch jlh-qlink-d"
                  >
                    {item.label}
                  </a>
                ))}
              <a
                href="#orcamento"
                className="nav-link-arch jlh-qlink-d"
              >
                Orçamento
              </a>
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex h-10 w-fit items-center gap-2 rounded-[2px] bg-transparent border border-[#F5F2EB]/22 px-5 font-sans text-xs font-medium uppercase tracking-[0.1em] text-[#F5F2EB] hover:border-[#C5A47E] hover:bg-[#F5F2EB]/[0.05] hover:text-[#C5A47E] transition-colors duration-300 ease-out active:scale-[0.99] cursor-pointer lg:justify-self-end"
            >
              <span>Voltar ao topo</span>
              <IconArrowUp
                className="h-3.5 w-3.5 text-[#C5A47E] transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        {SEASONAL_THEME.christmas && (
          <p className="border-t border-[#C5A47E]/20 py-4 font-sans text-xs text-[#F5F2EB]/72">
            <span className="font-medium text-[#C5A47E]">
              {SEASONAL_THEME.greeting}
            </span>{" "}
            — {SEASONAL_THEME.footerMessage}
          </p>
        )}

        {/* Guias locais e por ambiente */}
        <nav
          aria-label="Ambientes e regiões atendidas"
          className="border-t border-[#F5F2EB]/8 py-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F5F2EB]/65"
        >
          <span className="font-medium text-[#C5A47E]">
            Especialidades · Campo Limpo Paulista e região:
          </span>
          {SEO_LANDING_PAGES.map((page) => (
            <Link
              key={page.slug}
              href={`/${page.slug}`}
              className="hover:text-[#C5A47E] transition-colors duration-200"
            >
              {page.shortLabel}
            </Link>
          ))}
        </nav>

        {/* Faixa Legal / Copyright Final */}
        <div className="border-t border-[#F5F2EB]/8 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F5F2EB]/50">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p>© 2026 JLH Planejados. Todos os direitos reservados.</p>
            <nav aria-label="Links legais" className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Link
                href="/privacidade"
                className="hover:text-[#C5A47E] transition-colors duration-200"
              >
                Política de Privacidade
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                href="/cookies"
                className="hover:text-[#C5A47E] transition-colors duration-200"
              >
                Política de Cookies
              </Link>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => openCookieSettings()}
                className="hover:text-[#C5A47E] transition-colors duration-200 cursor-pointer"
              >
                Preferências de cookies
              </button>
            </nav>
          </div>
          <p>R. das Américas, 60 — Jundiaí e região (Campo Limpo Paulista, SP)</p>
        </div>
      </div>
    </footer>
  );
}

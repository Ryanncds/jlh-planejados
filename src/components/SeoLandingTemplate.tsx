import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { FaqAccordion } from "@/components/FaqAccordion";
import { buildOrganizationJsonLd } from "@/components/JsonLdSchema";
import { LuxuryButton } from "@/components/LuxuryButton";
import {
  FiveStarsIcon,
  IconArrowLeft,
  IconArrowUpRight,
} from "@/components/SiteIcons";
import { jlhContent } from "@/data/jlh-content";
import {
  GOOGLE_REVIEWS,
  HARDWARE_SYSTEMS,
  MATERIAL_SWATCHES,
  PROVENANCE_BRANDS,
} from "@/data/materials-reviews-faq";
import {
  SEO_LANDING_PAGES,
  type SeoLandingPageData,
} from "@/data/seo-landing-pages";
import { SITE_URL } from "@/lib/site-config";

export function SeoLandingTemplate({ page }: { page: SeoLandingPageData }) {
  const { brand, contact } = jlhContent;
  const heroMedia = page.gallery[0];
  const recommendedSwatches = MATERIAL_SWATCHES.filter((s) =>
    page.recommendedMaterials.includes(s.id)
  );
  const recommendedHardware =
    HARDWARE_SYSTEMS.find((h) => h.id === page.recommendedHardwareId) ??
    HARDWARE_SYSTEMS[0];
  const featuredReviews = page.reviewIndices
    .map((idx) => GOOGLE_REVIEWS[idx])
    .filter(Boolean);
  const otherPages = SEO_LANDING_PAGES.filter((p) => p.slug !== page.slug);
  const faqTopicLabel =
    page.slug === "moveis-planejados-campo-limpo-paulista"
      ? "marcenaria em Campo Limpo Paulista"
      : page.slug === "moveis-planejados-jundiai"
        ? "móveis planejados em Jundiaí"
        : page.shortLabel.toLowerCase();
  const whatsappHref = `${contact.whatsappUrl}?text=${encodeURIComponent(
    page.whatsappPrefill
  )}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.shortLabel,
            item: `${SITE_URL}/${page.slug}`,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/${page.slug}#webpage`,
        url: `${SITE_URL}/${page.slug}`,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: "pt-BR",
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "Service",
        name: page.shortLabel,
        description: page.metaDescription,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: [
          { "@type": "City", name: "Campo Limpo Paulista, SP" },
          { "@type": "City", name: "Jundiaí, SP" },
          { "@type": "City", name: "Várzea Paulista, SP" },
          { "@type": "City", name: "Itupeva, SP" },
          { "@type": "City", name: "Louveira, SP" },
          { "@type": "City", name: "Cabreúva, SP" },
        ],
        url: `${SITE_URL}/${page.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-[100svh] flex flex-col bg-[#141210] text-[#F5F2EB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Cabeçalho Institucional Limpo */}
      <header className="container-arch pt-[calc(env(safe-area-inset-top,0px)+20px)] pb-5 flex items-center justify-between gap-4 border-b border-[#F5F2EB]/10">
        <Link
          href="/"
          aria-label="JLH Planejados — voltar para a página inicial"
          className="inline-flex items-center gap-3 rounded-sm transition-opacity duration-150 hover:opacity-90"
        >
          <BrandLogo
            alt={brand.logo.alt}
            width={44}
            height={44}
            priority
            unoptimized
            className="h-11 w-11"
          />
          <span aria-hidden="true" className="h-7 w-px bg-[#C5A47E]/35" />
          <span className="flex flex-col text-left">
            <span className="font-display text-xs sm:text-[13px] font-semibold tracking-[0.18em] text-[#F5F2EB]">
              {brand.shortName}
            </span>
            <span className="mt-0.5 font-sans text-[11px] text-[#C5A47E]">
              {brand.region}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-[#F5F2EB]/22 bg-transparent px-4 font-sans text-xs font-medium text-[#F5F2EB] transition-colors duration-300 ease-out hover:border-[#F5F2EB]/70 hover:bg-[#F5F2EB]/[0.06]"
          >
            <IconArrowLeft className="h-3.5 w-3.5 text-[#C5A47E]" />
            <span>Início</span>
          </Link>

          <div className="hidden sm:block">
            <LuxuryButton
              variant="navbar"
              size="sm"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar orçamento
            </LuxuryButton>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-x-clip">
        {/* Dobra Inicial Escura (Hero Editorial) */}
        <section className="surface-dark-ambient py-12 sm:py-16 lg:py-20">
          <div className="container-arch grid grid-cols-12 items-center gap-y-10 lg:gap-x-12">
            <div className="col-span-12 lg:col-span-6 flex flex-col gap-5">
              <nav
                aria-label="Caminho de navegação"
                className="flex flex-wrap items-center gap-2 font-sans text-xs text-[#F5F2EB]/65"
              >
                <Link href="/" className="hover:text-[#C5A47E] transition-colors">
                  Início
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#C5A47E]">{page.shortLabel}</span>
              </nav>

              <h1 className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#F5F2EB] max-w-[18ch]">
                {page.h1}
              </h1>

              <p className="type-lead text-[#F5F2EB]/80 max-w-[46ch]">
                {page.lead}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <LuxuryButton
                  variant="primary"
                  size="md"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  Solicitar orçamento
                </LuxuryButton>
                <LuxuryButton
                  variant="secondary"
                  size="md"
                  icon="arrow-down-right"
                  href="#galeria-projetos"
                  className="w-full sm:w-auto"
                >
                  Ver projetos reais
                </LuxuryButton>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6">
              <div className="jlh-photo-grade relative aspect-[16/11] w-full bg-[#1C1916]">
                <Image
                  src={heroMedia.src}
                  alt={heroMedia.alt}
                  fill
                  priority
                  quality={92}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  style={{ objectPosition: heroMedia.objectPosition || "50% 50%" }}
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 font-sans text-xs text-[#F5F2EB]/65">
                {heroMedia.caption}
              </p>
            </div>
          </div>
        </section>

        {/* Bloco Claro: Especificação Técnica + Galeria Real + Materiais */}
        <section
          id="galeria-projetos"
          className="surface-light-ambient text-ink section-y"
        >
          <div className="container-arch flex flex-col gap-14">
            <div className="grid grid-cols-12 items-start gap-y-8 lg:gap-x-12">
              <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
                <h2 className="type-h2 text-ink">
                  Projeto executivo e fabricação própria em cada detalhe.
                </h2>
                {page.introParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="type-body text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {page.highlights.map((item) => (
                  <article
                    key={item.title}
                    className="border-t border-[#1C1916]/14 pt-4 flex flex-col gap-1.5"
                  >
                    <h3 className="font-display text-[1.04rem] font-semibold tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[0.9rem] leading-[1.58] text-muted">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Galeria de Projetos Reais da JLH */}
            <div className="border-t border-[#1C1916]/12 pt-10 flex flex-col gap-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-[1.5rem] sm:text-[1.85rem] font-semibold tracking-[-0.03em] text-ink">
                  Referências executadas pela JLH
                </h2>
                <Link
                  href="/#ambientes"
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-sans text-sm font-medium text-[#7D5E3A] hover:text-ink transition-colors"
                >
                  <span>Explorar todos os ambientes</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-5 px-5 pb-2 jlh-scroll-rail md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
                {page.gallery.map((media) => (
                  <figure
                    key={media.src}
                    className="w-[82vw] max-w-[336px] shrink-0 snap-start md:w-auto md:max-w-none flex flex-col gap-2.5"
                  >
                    <div className="jlh-photo-grade relative aspect-[4/3] w-full bg-[#1C1916]">
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        loading="lazy"
                        quality={92}
                        sizes="(min-width: 768px) 33vw, 82vw"
                        style={{
                          objectPosition: media.objectPosition || "50% 50%",
                        }}
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="font-sans text-[0.84rem] text-muted">
                      {media.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Materiais e Ferragens Recomendados (Uso Nominativo) */}
            <div className="border-t border-[#1C1916]/12 pt-10 grid grid-cols-12 gap-y-6 lg:gap-x-12 items-start">
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-3">
                <h2 className="font-display text-[1.45rem] font-semibold tracking-[-0.025em] text-ink">
                  Padrões de MDF e ferragens indicados
                </h2>
                <p className="font-sans text-[0.9rem] leading-[1.58] text-muted">
                  Trabalhamos com chapas 15mm/18mm ({PROVENANCE_BRANDS.boards.join(", ")})
                  e ferragens ({PROVENANCE_BRANDS.hardware.join(", ")}) adquiridas
                  junto a distribuidores especializados.
                </p>
                <Link
                  href="/#materiais"
                  className="inline-flex min-h-[44px] w-fit items-center gap-1.5 font-sans text-sm font-medium text-[#7D5E3A] underline decoration-[#7D5E3A]/40 underline-offset-4 hover:text-ink transition-colors"
                >
                  <span>Simular combinações de cores</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="col-span-12 lg:col-span-8 flex flex-col gap-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  {recommendedSwatches.map((swatch) => (
                    <div
                      key={swatch.id}
                      className="min-w-0 rounded-[6px] border border-[#1C1916]/14 bg-[#FAF8F4] p-3 flex flex-col gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-10 w-full rounded-[4px] border border-[#1C1916]/10 ${
                          swatch.family === "amadeirado"
                            ? "jlh-swatch-wood"
                            : "jlh-swatch-matte"
                        }`}
                        style={{ backgroundColor: swatch.baseHex }}
                      />
                      <div>
                        <span className="block font-sans text-[0.84rem] font-medium text-ink">
                          {swatch.name}
                        </span>
                        <span className="block font-sans text-[0.74rem] text-muted">
                          {swatch.brands}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#1C1916]/12 pt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span className="font-medium text-ink">
                    Ferragem indicada: {recommendedHardware.title}
                  </span>
                  <span className="text-muted">
                    {recommendedHardware.brands}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bloco Escuro: Avaliações Reais do Google */}
        <section className="surface-dark-ambient text-[#F5F2EB] border-t border-[#C5A47E]/16 section-y">
          <div className="container-arch flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="type-h2 text-[#F5F2EB]">
                  Nota 5,0 nas avaliações reais do Google.
                </h2>
                <p className="mt-2 font-sans text-sm text-[#F5F2EB]/72">
                  Comentários reais de clientes atendidos em Jundiaí e região.
                </p>
              </div>
              <a
                href={contact.googleRating.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-sm font-medium text-[#C5A47E] hover:text-[#E8D5B7] transition-colors"
              >
                <span>Ver 66 avaliações no Google</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 -mx-5 px-5 pb-2 jlh-scroll-rail md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible">
              {featuredReviews.map((review) => (
                <article
                  key={review.author}
                  className="w-[84vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none border-t border-[#F5F2EB]/14 pt-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <FiveStarsIcon className="h-3 w-[74px] text-[#C5A47E]" />
                      <span className="font-sans text-xs text-[#F5F2EB]/55">
                        {review.dateLabel}
                      </span>
                    </div>
                    <blockquote className="font-sans text-[0.95rem] leading-[1.64] text-[#F5F2EB]/86">
                      “{review.text}”
                    </blockquote>
                  </div>
                  <footer className="font-sans text-xs font-medium text-[#F5F2EB]">
                    {review.author} · Google Maps
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bloco Claro: Perguntas Frequentes Específicas + Links Cruzados */}
        <section className="surface-light-ambient text-ink section-y">
          <div className="container-arch grid grid-cols-12 items-start gap-y-10 lg:gap-x-12">
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-5">
              <h2 className="type-h2 text-ink">
                Dúvidas sobre {faqTopicLabel}.
              </h2>
              <p className="type-body text-muted">
                Envie sua planta ou medidas pelo WhatsApp para receber um
                atendimento técnico direto com a marcenaria.
              </p>
              <div>
                <LuxuryButton
                  variant="light"
                  size="md"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  Solicitar orçamento
                </LuxuryButton>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-8">
              <FaqAccordion items={page.faqs} idPrefix={page.slug} />
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé Institucional com Navegação Cruzada */}
      <footer className="surface-dark-ambient text-[#F5F2EB] border-t border-[#C5A47E]/16 py-10">
        <div className="container-arch flex flex-col gap-6">
          <nav
            aria-label="Outros ambientes e cidades atendidas"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F5F2EB]/72"
          >
            <span className="font-medium text-[#C5A47E]">
              Veja também:
            </span>
            {otherPages.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="inline-flex min-h-[36px] items-center hover:text-[#C5A47E] transition-colors"
              >
                {item.shortLabel}
              </Link>
            ))}
          </nav>

          <div className="border-t border-[#F5F2EB]/10 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#F5F2EB]/55">
            <span>
              © 2026 {brand.name} — {contact.address}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/" className="hover:text-[#C5A47E] transition-colors">
                Página inicial
              </Link>
              <Link
                href="/privacidade"
                className="hover:text-[#C5A47E] transition-colors"
              >
                Privacidade
              </Link>
              <Link
                href="/cookies"
                className="hover:text-[#C5A47E] transition-colors"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

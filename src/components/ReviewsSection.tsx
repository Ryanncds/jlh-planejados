"use client";

import { FiveStarsIcon, IconArrowUpRight } from "@/components/SiteIcons";
import { jlhContent } from "@/data/jlh-content";
import { GOOGLE_REVIEWS } from "@/data/materials-reviews-faq";
import { trackEvent } from "@/lib/analytics";

export function ReviewsSection() {
  const { googleRating } = jlhContent.contact;

  return (
    <section
      id="avaliacoes"
      className="relative z-20 scroll-mt-24 overflow-x-clip surface-dark-ambient text-[#F5F2EB] border-t border-[#C5A47E]/16 py-14 lg:py-24"
    >
      <div className="container-arch">
        {/* Cabeçalho Assimétrico: Headline + Credencial Real 5,0 / 66 */}
        <div className="grid grid-cols-12 items-end gap-y-6 lg:gap-x-12 pb-10 lg:pb-12">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="type-h2 text-[#F5F2EB] max-w-[18ch]">
              Avaliações reais de clientes atendidos na região.
            </h2>
            <p className="mt-3.5 type-body text-[#F5F2EB]/76">
              Comentários públicos registrados diretamente na ficha da Marcenaria
              JLH no Google Maps em Campo Limpo Paulista e Jundiaí.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-end lg:items-start xl:items-end justify-between gap-4 border-t border-[#F5F2EB]/12 pt-5 lg:border-t-0 lg:pt-0">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-[#F5F2EB] tabular-nums">
                  {googleRating.score}
                </span>
                <FiveStarsIcon className="h-3.5 w-[86px] text-[#C5A47E]" />
              </div>
              <span className="font-sans text-[0.84rem] text-[#F5F2EB]/75">
                66 avaliações públicas verificadas no Google
              </span>
            </div>

            <a
              href={googleRating.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("google_reviews_click", {
                  location: "reviews_section",
                })
              }
              className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[0.84rem] font-medium text-[#C5A47E] transition-colors duration-150 hover:text-[#E8D5B7]"
            >
              <span>Ver todas no Google</span>
              <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Dica tátil apenas no mobile antes do carrossel horizontal */}
        <p className="md:hidden mb-4 font-sans text-[0.78rem] text-[#C5A47E]">
          Deslize lateralmente para ler os 6 relatos
        </p>

        {/* Carrossel Snap Horizontal no Mobile -> Grade Editorial Aberta no Desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 -mx-5 px-5 pb-2 jlh-scroll-rail md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-10 md:gap-y-8 md:overflow-visible">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.author}
              className="w-[84vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none border-t border-[#F5F2EB]/14 pt-5 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <FiveStarsIcon className="h-3 w-[74px] text-[#C5A47E]" />
                  <span className="font-sans text-[0.75rem] text-[#F5F2EB]/55">
                    {review.dateLabel}
                  </span>
                </div>
                <blockquote className="font-sans text-[0.9375rem] leading-[1.64] text-[#F5F2EB]/86">
                  “{review.text}”
                </blockquote>
              </div>

              <footer className="flex items-center justify-between gap-3 border-t border-[#F5F2EB]/8 pt-3 font-sans text-[0.8125rem]">
                <span className="font-medium text-[#F5F2EB]">
                  {review.author}
                </span>
                <span className="text-[#C5A47E]">Avaliação no Google</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

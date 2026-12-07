import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CookiePreferencesTrigger } from "@/components/CookiePreferencesTrigger";
import { jlhContent } from "@/data/jlh-content";
import { SITE_URL } from "@/lib/site-config";

const APP_ROUTE_PATH = "/cookies";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description:
    "Entenda quais cookies utilizamos no site da JLH Planejados e gerencie suas preferências a qualquer momento.",
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
  alternates: {
    canonical: `${SITE_URL}${APP_ROUTE_PATH}`,
  },
  openGraph: {
    title: "Política de Cookies | JLH Planejados",
    description:
      "Entenda quais cookies utilizamos no site da JLH Planejados e gerencie suas preferências a qualquer momento.",
    url: `${SITE_URL}${APP_ROUTE_PATH}`,
  },
};

const COOKIE_GROUPS = [
  {
    title: "Cookies essenciais",
    badge: "Sempre ativos",
    isRequired: true,
    description:
      "Necessários para o funcionamento básico do site e para lembrar sua escolha de privacidade (armazenada em cookie próprio por até 180 dias e, em caso de dispensa temporária, na sessão).",
  },
  {
    title: "Cookies de desempenho e estatísticas",
    badge: "Opcionais",
    isRequired: false,
    description:
      "Ajudam a entender quais páginas e ambientes despertam mais interesse para melhorarmos continuamente a experiência de navegação.",
  },
  {
    title: "Cookies de publicidade",
    badge: "Opcionais",
    isRequired: false,
    description:
      "Ajudam a medir o retorno de anúncios no Google e mostrar conteúdos mais relevantes para quem procura móveis sob medida na região.",
  },
] as const;

export default function CookiesPage() {
  const { brand } = jlhContent;

  return (
    <div className="min-h-[100svh] bg-[#141210] text-[#F5F2EB] flex flex-col justify-between pt-[calc(env(safe-area-inset-top,0px)+28px)] pb-[calc(env(safe-area-inset-bottom,0px)+32px)]">
      <header className="container-arch flex items-center justify-between gap-4 border-b border-[#F5F2EB]/10 pb-6">
        <Link
          href="/"
          aria-label="JLH Planejados — voltar para a página inicial"
          className="inline-flex items-center gap-3.5 rounded-sm transition-opacity duration-200 hover:opacity-90"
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
          <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#F5F2EB] sm:text-[13px]">
            {brand.shortName}
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-[#F5F2EB]/25 bg-transparent px-4 font-sans text-xs font-medium text-[#F5F2EB] transition-colors duration-300 ease-out hover:border-[#F5F2EB]/75 hover:bg-[#F5F2EB]/[0.06]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#C5A47E]" aria-hidden="true" />
          <span>Voltar ao início</span>
        </Link>
      </header>

      <main className="container-arch py-12 sm:py-16">
        <article className="mx-auto max-w-3xl">
          <p className="type-label text-[#C5A47E]">
            Última atualização: Dezembro de 2026
          </p>
          <h1 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F2EB]">
            Política de Cookies
          </h1>
          <p className="mt-4 font-sans text-base leading-[1.68] text-[#F5F2EB]/76">
            Cookies são pequenos arquivos salvos pelo navegador para que o site
            funcione corretamente, lembre suas escolhas básicas de privacidade e
            possa oferecer uma navegação cada vez melhor. Você decide o que
            deseja autorizar.
          </p>

          <div className="mt-6">
            <CookiePreferencesTrigger />
          </div>

          <div className="mt-10 grid gap-4">
            {COOKIE_GROUPS.map((group) => (
              <section
                key={group.title}
                className="rounded-[10px] border border-[#F5F2EB]/12 bg-[#1A1714] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F5F2EB]">
                    {group.title}
                  </h2>
                  <span
                    className={
                      group.isRequired
                        ? "rounded-[2px] border border-[#C5A47E]/30 bg-[#C5A47E]/12 px-2.5 py-1 font-sans text-[0.72rem] font-medium text-[#C5A47E]"
                        : "rounded-[2px] border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.05] px-2.5 py-1 font-sans text-[0.72rem] font-medium text-[#F5F2EB]/72"
                    }
                  >
                    {group.badge}
                  </span>
                </div>
                <p className="mt-2.5 font-sans text-[0.94rem] leading-[1.65] text-[#F5F2EB]/76">
                  {group.description}
                </p>
              </section>
            ))}
          </div>

          <section className="mt-10 space-y-4 border-t border-[#F5F2EB]/10 pt-8 font-sans text-[0.95rem] leading-[1.7] text-[#F5F2EB]/78">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F2EB]">
              Como alterar suas preferências
            </h2>
            <p>
              Os cookies opcionais permanecem desativados até a sua autorização.
              Você pode mudar sua escolha a qualquer momento clicando em{" "}
              <strong className="font-medium text-[#F5F2EB]">
                Gerenciar preferências de cookies
              </strong>{" "}
              acima ou pelo link{" "}
              <strong className="font-medium text-[#F5F2EB]">
                Preferências de cookies
              </strong>{" "}
              no rodapé do site.
            </p>
            <p>
              Se preferir, você também pode gerenciar ou limpar cookies
              diretamente nas configurações do seu próprio navegador (Chrome,
              Safari, Firefox ou Edge).
            </p>
          </section>
        </article>
      </main>

      <footer className="container-arch flex flex-col gap-3 border-t border-[#F5F2EB]/10 pt-6 text-xs text-[#F5F2EB]/50 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 {brand.name}. Todos os direitos reservados.</span>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/" className="hover:text-[#C5A47E] transition-colors">
            Início
          </Link>
          <Link
            href="/privacidade"
            className="hover:text-[#C5A47E] transition-colors"
          >
            Política de Privacidade
          </Link>
        </div>
      </footer>
    </div>
  );
}

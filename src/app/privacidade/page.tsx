import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CookiePreferencesTrigger } from "@/components/CookiePreferencesTrigger";
import { jlhContent } from "@/data/jlh-content";
import { SITE_URL } from "@/lib/site-config";

const OG_IMAGE_V2 = `${SITE_URL}/images/og-jlh.jpg?v=2`;

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a JLH Planejados cuida das suas informações pessoais com transparência e respeito à LGPD — Campo Limpo Paulista, Jundiaí e região.",
  alternates: {
    canonical: "/privacidade",
  },
  openGraph: {
    title: "Política de Privacidade | JLH Planejados",
    description:
      "Como a JLH Planejados cuida das suas informações pessoais com transparência e respeito à LGPD — Campo Limpo Paulista, Jundiaí e região.",
    url: `${SITE_URL}/privacidade`,
    images: [
      {
        url: OG_IMAGE_V2,
        secureUrl: OG_IMAGE_V2,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "JLH Planejados — Móveis planejados sob medida em Jundiaí e região",
      },
    ],
  },
};

export default function PrivacidadePage() {
  const { brand, contact } = jlhContent;

  return (
    <div className="min-h-[100svh] bg-[#141210] text-[#F5F2EB] flex flex-col justify-between pt-[calc(env(safe-area-inset-top,0px)+28px)] pb-[calc(env(safe-area-inset-bottom,0px)+32px)]">
      <header className="container-arch flex items-center justify-between gap-4 border-b border-[#F5F2EB]/10 pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3.5 rounded-sm transition-opacity duration-200 hover:opacity-90"
        >
          <Image
            src={brand.logo.src}
            alt={brand.logo.alt}
            width={44}
            height={44}
            priority
            unoptimized
            className="h-11 w-11 aspect-square object-contain"
          />
          <span aria-hidden="true" className="h-7 w-px bg-[#C5A47E]/35" />
          <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#F5F2EB] sm:text-[13px]">
            {brand.shortName}
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#F5F2EB]/14 bg-[#1C1916]/80 px-4 font-sans text-xs font-medium text-[#F5F2EB] transition-colors duration-200 hover:border-[#C5A47E]/45 hover:text-[#C5A47E]"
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
            Política de Privacidade
          </h1>
          <p className="mt-4 font-sans text-base leading-[1.68] text-[#F5F2EB]/76">
            A <strong className="font-medium text-[#F5F2EB]">{brand.name}</strong>{" "}
            valoriza a sua privacidade e trata suas informações com seriedade e
            transparência, em conformidade com a Lei Geral de Proteção de Dados
            (LGPD). Aqui explicamos de forma simples o que acontece quando você
            navega pelo nosso site ou solicita um orçamento.
          </p>

          <div className="mt-10 space-y-8 border-t border-[#F5F2EB]/10 pt-8 font-sans text-[0.95rem] leading-[1.7] text-[#F5F2EB]/78">
            <section>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F2EB]">
                1. Quem somos
              </h2>
              <p className="mt-2.5">
                A <strong className="font-medium text-[#F5F2EB]">{brand.name}</strong>{" "}
                é uma marcenaria especializada em móveis planejados sob medida,
                com fabricação própria e atendimento em Campo Limpo Paulista,
                Jundiaí e região. Nossa sede fica na R. das Américas, 60 — Vila
                Chacrinha (Botujuru), Campo Limpo Paulista - SP, CEP 13238-110,
                com atendimento de segunda a sexta, das 08:00 às 18:00, pelo
                WhatsApp{" "}
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5A47E] underline decoration-[#C5A47E]/45 underline-offset-4 hover:text-[#E8D5B7]"
                >
                  {contact.whatsapp}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F2EB]">
                2. Quais informações coletamos
              </h2>
              <p className="mt-2.5">
                Nosso site não exige cadastro, login nem realiza pagamentos
                online. Coletamos apenas o mínimo necessário:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-medium text-[#F5F2EB]">
                    Dados enviados no pedido de orçamento:
                  </strong>{" "}
                  quando você decide iniciar uma conversa pelo WhatsApp,
                  compartilha voluntariamente os detalhes do seu projeto — como
                  os ambientes desejados, fase da obra, medidas, planta ou
                  observações.
                </li>
                <li>
                  <strong className="font-medium text-[#F5F2EB]">
                    Estatísticas anônimas de navegação:
                  </strong>{" "}
                  somente se você autorizar no aviso de cookies, o site registra
                  informações agregadas sobre as páginas visitadas e interações
                  gerais para entendermos o que mais interessa aos visitantes.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F2EB]">
                3. Como usamos esses dados
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-medium text-[#F5F2EB]">
                    Atendimento e orçamentos:
                  </strong>{" "}
                  para responder às suas dúvidas, agendar conversas técnicas e
                  elaborar propostas sob medida para o seu projeto.
                </li>
                <li>
                  <strong className="font-medium text-[#F5F2EB]">
                    Melhoria do site:
                  </strong>{" "}
                  quando autorizado por você, para aprimorar a navegação, a
                  velocidade e a apresentação dos nossos ambientes.
                </li>
                <li>
                  <strong className="font-medium text-[#F5F2EB]">
                    Avaliação de campanhas no Google:
                  </strong>{" "}
                  quando autorizado por você, para saber se nossos anúncios
                  estão alcançando quem busca móveis planejados na região.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F2EB]">
                4. Com quem compartilhamos
              </h2>
              <p className="mt-2.5">
                A JLH Planejados não vende, não aluga e não negocia dados de
                clientes em nenhuma hipótese. Para funcionar com segurança, o
                site conta apenas com serviços confiáveis de hospedagem que
                mantêm as páginas no ar, ferramentas de mensuração do Google
                quando autorizadas por você e o próprio WhatsApp apenas no
                momento em que você escolhe iniciar o atendimento.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#F5F2EB]">
                5. Seus direitos e como falar conosco
              </h2>
              <p className="mt-2.5">
                De acordo com a LGPD, você tem o direito de solicitar o acesso,
                a correção ou a exclusão das informações compartilhadas durante
                o atendimento, bem como alterar ou revogar sua escolha sobre
                cookies a qualquer momento. Basta falar com nossa equipe pelo
                WhatsApp oficial da JLH ou clicar no botão de preferências
                abaixo e no rodapé do site.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <CookiePreferencesTrigger />
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F5F2EB]/16 bg-[#1C1916] px-5 py-2.5 font-sans text-[0.875rem] font-medium text-[#F5F2EB] transition-colors duration-150 hover:border-[#C5A47E]/50"
                >
                  <span>Falar pelo WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C5A47E]" aria-hidden="true" />
                </a>
              </div>
            </section>
          </div>
        </article>
      </main>

      <footer className="container-arch flex flex-col gap-3 border-t border-[#F5F2EB]/10 pt-6 text-xs text-[#F5F2EB]/50 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 {brand.name}. Todos os direitos reservados.</span>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/" className="hover:text-[#C5A47E] transition-colors">
            Início
          </Link>
          <Link href="/cookies" className="hover:text-[#C5A47E] transition-colors">
            Política de Cookies
          </Link>
        </div>
      </footer>
    </div>
  );
}

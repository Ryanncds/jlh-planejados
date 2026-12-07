"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { EASE_EXPO } from "@/lib/motion";

interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: RouteErrorProps) {
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error("[JLH RouteError]", error);
    }
  }, [error]);

  return (
    <div className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#141210] text-[#F5F2EB] pt-[calc(env(safe-area-inset-top,0px)+28px)] pb-[calc(env(safe-area-inset-bottom,0px)+28px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 46% 48%, rgba(197,164,126,0.095), transparent 58%)",
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g fill="none" stroke="#C5A47E">
          <rect
            x="40"
            y="40"
            width="1360"
            height="820"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
          <line x1="220" y1="40" x2="220" y2="860" strokeOpacity="0.06" />
          <line x1="1120" y1="40" x2="1120" y2="860" strokeOpacity="0.06" />
          <line x1="40" y1="240" x2="1400" y2="240" strokeOpacity="0.055" />
          <line x1="40" y1="680" x2="1400" y2="680" strokeOpacity="0.055" />
        </g>
      </svg>

      <div className="hero-grain pointer-events-none absolute inset-0" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(env(safe-area-inset-top,0px)+16px)] left-4 h-3 w-3 border-t border-l border-[#C5A47E]/30 sm:top-6 sm:left-6"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(env(safe-area-inset-top,0px)+16px)] right-4 h-3 w-3 border-t border-r border-[#C5A47E]/30 sm:top-6 sm:right-6"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[calc(env(safe-area-inset-bottom,0px)+16px)] left-4 h-3 w-3 border-b border-l border-[#C5A47E]/30 sm:bottom-6 sm:left-6"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[calc(env(safe-area-inset-bottom,0px)+16px)] right-4 h-3 w-3 border-b border-r border-[#C5A47E]/30 sm:bottom-6 sm:right-6"
      />

      <header className="container-arch relative z-10 flex items-center justify-between">
        <Link
          href="/"
          aria-label="JLH Planejados — voltar para a página inicial"
          className="inline-flex items-center gap-3.5 rounded-sm transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#C5A47E] focus-visible:outline-offset-4"
        >
          <Image
            src={jlhContent.brand.logo.src}
            alt={jlhContent.brand.logo.alt}
            width={44}
            height={44}
            priority
            unoptimized
            className="h-11 w-11 aspect-square object-contain"
          />
          <span aria-hidden="true" className="h-7 w-px bg-[#C5A47E]/35" />
          <span className="font-display text-xs font-semibold tracking-[0.22em] text-[#F5F2EB] sm:text-[13px]">
            {jlhContent.brand.shortName}
          </span>
        </Link>

        <span className="hidden text-xs text-[#F5F2EB]/45 sm:block">
          {jlhContent.brand.region}
        </span>
      </header>

      <main className="container-arch relative z-10 my-auto py-12 sm:py-16">
        <div className="max-w-2xl">
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, ease: EASE_EXPO }}
            className="mb-7 flex w-36 origin-left items-center"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-[#C5A47E]/70 to-[#C5A47E]/15" />
            <span className="h-2 w-px bg-[#C5A47E]/50" />
          </motion.div>

          <div className="overflow-hidden">
            <motion.div
              initial={reducedMotion ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.68, delay: 0.05, ease: EASE_EXPO }}
            >
              {/* avoid-ai-design-ignore: SD5 */}
              <h1 className="font-display text-[clamp(2rem,4.6vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F2EB]">
                Algo <span className="text-[#C5A47E]">interrompeu</span> o
                carregamento.
              </h1>
            </motion.div>
          </div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_EXPO }}
            className="mt-4 max-w-[46ch] text-[0.95rem] leading-[1.6] text-[#F5F2EB]/68 sm:text-base"
          >
            Tivemos uma instabilidade momentânea ao exibir esta página. Você
            pode recarregar agora ou falar diretamente com a nossa equipe.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_EXPO }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <LuxuryButton
              type="button"
              onClick={() => reset()}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Tentar novamente
            </LuxuryButton>

            <Link
              href="/"
              className="inline-flex h-[52px] w-full items-center justify-center rounded-[2px] border border-[#F5F2EB]/25 bg-transparent px-7 text-sm font-medium tracking-[0.02em] text-[#F5F2EB] transition-colors duration-300 ease-out hover:border-[#F5F2EB]/75 hover:bg-[#F5F2EB]/[0.06] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#C5A47E] focus-visible:outline-offset-2 sm:w-auto"
            >
              Voltar ao início
            </Link>
          </motion.div>

          <p className="mt-7 text-sm text-[#F5F2EB]/55">
            Se o problema persistir,{" "}
            <a
              href={jlhContent.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#F5F2EB]/85 underline decoration-[#C5A47E]/45 underline-offset-4 transition-colors duration-200 hover:text-[#C5A47E] focus-visible:outline-2 focus-visible:outline-[#C5A47E] focus-visible:outline-offset-4"
            >
              fale direto no WhatsApp
              <span aria-hidden="true" className="text-[#C5A47E]">
                ↗
              </span>
            </a>
            .
          </p>
        </div>
      </main>

      <footer className="container-arch relative z-10 flex flex-col gap-1.5 border-t border-[#F5F2EB]/10 pt-5 text-xs text-[#F5F2EB]/45 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 JLH Planejados. Todos os direitos reservados.</span>
        <span>
          R. das Américas, 60 — Campo Limpo Paulista · seg–sex 08:00–18:00
        </span>
      </footer>
    </div>
  );
}

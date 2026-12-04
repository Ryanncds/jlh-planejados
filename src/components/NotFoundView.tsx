"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_EXPO } from "@/lib/motion";

const PARALLAX_SPRING = { stiffness: 120, damping: 24, mass: 0.8 };

const DESKTOP_SHORTCUTS = [
  { label: "Ambientes", href: "/#ambientes" },
  { label: "Processo", href: "/#processo" },
  { label: "Garantia", href: "/#garantia" },
  { label: "Orçamento", href: "/#orcamento" },
] as const;

const MOBILE_SHORTCUTS = [
  { label: "Ambientes", href: "/#m-ambientes" },
  { label: "Processo", href: "/#m-processo" },
  { label: "Garantia", href: "/#m-garantia" },
  { label: "Orçamento", href: "/#m-orcamento" },
] as const;

export function NotFoundView() {
  const reducedMotion = useReducedMotion() ?? false;
  const canParallaxRef = useRef(false);

  const haloRawX = useMotionValue(0);
  const haloRawY = useMotionValue(0);
  const haloX = useSpring(haloRawX, PARALLAX_SPRING);
  const haloY = useSpring(haloRawY, PARALLAX_SPRING);

  const planRawX = useMotionValue(0);
  const planRawY = useMotionValue(0);
  const planX = useSpring(planRawX, PARALLAX_SPRING);
  const planY = useSpring(planRawY, PARALLAX_SPRING);

  useEffect(() => {
    if (reducedMotion) {
      canParallaxRef.current = false;
      haloRawX.set(0);
      haloRawY.set(0);
      planRawX.set(0);
      planRawY.set(0);
      return;
    }

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      canParallaxRef.current = mq.matches;
      if (!mq.matches) {
        haloRawX.set(0);
        haloRawY.set(0);
        planRawX.set(0);
        planRawY.set(0);
      }
    };

    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [reducedMotion, haloRawX, haloRawY, planRawX, planRawY]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canParallaxRef.current || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;

    haloRawX.set(nx * 24);
    haloRawY.set(ny * 24);
    planRawX.set(nx * -10);
    planRawY.set(ny * -10);
  };

  const handlePointerLeave = () => {
    haloRawX.set(0);
    haloRawY.set(0);
    planRawX.set(0);
    planRawY.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#141210] text-[#F5F2EB] pt-[calc(env(safe-area-inset-top,0px)+28px)] pb-[calc(env(safe-area-inset-bottom,0px)+28px)]"
    >
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { x: haloX, y: haloY }}
        className="pointer-events-none absolute -inset-8"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 46% 48%, rgba(197,164,126,0.10), transparent 58%)",
          }}
        />
      </motion.div>

      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={reducedMotion ? undefined : { x: planX, y: planY }}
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
          <path d="M220 226 V254 M206 240 H234" strokeOpacity="0.18" />
          <path d="M1120 666 V694 M1106 680 H1134" strokeOpacity="0.18" />
        </g>
      </motion.svg>

      <div className="hero-grain pointer-events-none absolute inset-0" />

      <header className="container-arch relative z-10 flex items-center justify-between">
        <Link
          href="/"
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
        <div className="max-w-3xl">
          <div className="flex items-end gap-5 sm:gap-7">
            <div className="overflow-hidden pb-2">
              <motion.div
                initial={reducedMotion ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.72, ease: EASE_EXPO }}
              >
                <span
                  aria-hidden="true"
                  /* avoid-ai-design-ignore: C6 */
                  className="block font-display text-[clamp(6.5rem,24vw,15rem)] font-light leading-[0.86] tracking-[-0.06em] tabular-nums bg-gradient-to-b from-[#F5F2EB] via-[#C5A47E] to-[#C5A47E]/25 bg-clip-text text-transparent select-none"
                >
                  404
                </span>
              </motion.div>
            </div>

            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE_EXPO }}
              className="mb-[clamp(0.85rem,2.6vw,2rem)] flex flex-1 origin-left items-center"
            >
              <span className="h-px flex-1 bg-gradient-to-r from-[#C5A47E]/55 via-[#C5A47E]/25 to-transparent" />
              <span className="h-2 w-px bg-[#C5A47E]/45" />
            </motion.div>
          </div>

          <div className="mt-5 overflow-hidden sm:mt-6">
            <motion.div
              initial={reducedMotion ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE_EXPO }}
            >
              {/* avoid-ai-design-ignore: SD5 */}
              <h1 className="font-display text-[clamp(1.85rem,4.2vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F2EB]">
                Este ambiente{" "}
                <span className="text-[#C5A47E]">não foi encontrado.</span>
              </h1>
            </motion.div>
          </div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_EXPO }}
            className="mt-4 max-w-[42ch] text-[0.95rem] leading-[1.6] text-[#F5F2EB]/68 sm:text-base"
          >
            O endereço acessado pode ter sido alterado ou não existe mais. Volte
            à página inicial para explorar nossos projetos sob medida.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26, ease: EASE_EXPO }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <LuxuryButton
              href="/"
              variant="primary"
              size="lg"
              pulseSweep
              className="w-full sm:w-auto"
            >
              Voltar para o início
            </LuxuryButton>

            <a
              href={jlhContent.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "not_found" })
              }
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full border border-[#F5F2EB]/14 bg-[#1C1916]/80 px-6 text-[0.9375rem] font-medium text-[#F5F2EB] transition-colors duration-200 hover:border-[#C5A47E]/45 hover:bg-[#1C1916] focus-visible:outline-2 focus-visible:outline-[#C5A47E] focus-visible:outline-offset-2 sm:w-auto"
            >
              Falar no WhatsApp
              <span aria-hidden="true" className="text-[#C5A47E]">
                ↗
              </span>
            </a>
          </motion.div>

          <nav
            aria-label="Atalhos das seções"
            className="mt-10 border-t border-[#F5F2EB]/10 pt-6"
          >
            <div className="hidden flex-wrap items-center gap-x-7 gap-y-3 lg:flex">
              {DESKTOP_SHORTCUTS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link-arch text-sm text-[#F5F2EB]/60 transition-colors duration-200 hover:text-[#C5A47E] focus-visible:outline-2 focus-visible:outline-[#C5A47E] focus-visible:outline-offset-4"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:hidden">
              {MOBILE_SHORTCUTS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link-arch text-sm text-[#F5F2EB]/60 transition-colors duration-200 hover:text-[#C5A47E] focus-visible:outline-2 focus-visible:outline-[#C5A47E] focus-visible:outline-offset-4"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </main>

      <footer className="container-arch relative z-10 flex flex-col gap-1.5 border-t border-[#F5F2EB]/10 pt-5 text-xs text-[#F5F2EB]/45 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 JLH Planejados. Todos os direitos reservados.</span>
        <span>Campo Limpo Paulista · {jlhContent.brand.region}</span>
      </footer>
    </div>
  );
}

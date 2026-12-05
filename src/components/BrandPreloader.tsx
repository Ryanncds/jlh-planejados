"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/BrandLogo";
import { SawBladeIcon } from "@/components/SawBladeIcon";
import { jlhContent } from "@/data/jlh-content";
import { SEASONAL_THEME } from "@/lib/seasonal";

declare global {
  interface Window {
    __jlhPreloaderDone?: boolean;
  }
}

type PreloaderPhase = "cutting" | "splitting" | "done";

const STORAGE_KEY = "jlh_preloader_seen";
const BRAND_REVEAL_DURATION_S = 0.45;
const REGION_REVEAL_DELAY_S = 0.08;
const REGION_REVEAL_DURATION_S = 0.37;
const TRACK_REVEAL_DELAY_S = 0.12;
const TRACK_REVEAL_DURATION_S = 0.33;
const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CUT_DELAY_S = 0.35;
const CUT_DURATION_S = 1.1;
const SAW_ROTATION_DEG = 1440;
const CUT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HOLD_DURATION_MS = 200;
const SPLIT_START_MS = (CUT_DELAY_S + CUT_DURATION_S) * 1000 + HOLD_DURATION_MS;
const SPLIT_DURATION_S = 0.65;
const SPLIT_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const FALLBACK_UNMOUNT_MS = 2800;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function hasSeenPreloader() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markPreloaderSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Storage can be restricted in private browsing contexts
  }
}

function notifyPreloaderDone() {
  if (typeof window === "undefined") return;
  if (!window.__jlhPreloaderDone) {
    window.__jlhPreloaderDone = true;
    window.dispatchEvent(new CustomEvent("jlh:preloader-done"));
  }
}

export function BrandPreloader() {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<PreloaderPhase>("cutting");

  const splittingRef = useRef(false);
  const doneRef = useRef(false);

  const finishDone = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    notifyPreloaderDone();
    setPhase("done");
  }, []);

  useIsomorphicLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || hasSeenPreloader()) {
      finishDone();
      return;
    }

    const startSplit = () => {
      if (splittingRef.current || doneRef.current) return;
      splittingRef.current = true;
      markPreloaderSeen();
      notifyPreloaderDone();
      setPhase("splitting");
    };

    const splitTimer = window.setTimeout(startSplit, SPLIT_START_MS);
    const fallbackTimer = window.setTimeout(() => {
      markPreloaderSeen();
      finishDone();
    }, FALLBACK_UNMOUNT_MS);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [finishDone]);

  useEffect(() => {
    if (reducedMotion === true && !doneRef.current) {
      finishDone();
    }
  }, [reducedMotion, finishDone]);

  if (phase === "done") return null;

  const isSplitting = phase === "splitting";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[120] min-h-[100dvh] overflow-hidden select-none ${
        isSplitting ? "pointer-events-none" : "touch-none"
      }`}
    >
      {/* Painel Superior */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "-102%" : "0%" }}
        transition={{ duration: SPLIT_DURATION_S, ease: SPLIT_EASE }}
        onAnimationComplete={() => {
          if (splittingRef.current && !doneRef.current) {
            finishDone();
          }
        }}
        className="absolute inset-x-0 top-0 z-10 flex h-[calc(50%+1px)] flex-col items-center justify-end bg-[#141210] px-6 pb-8 pt-[env(safe-area-inset-top,0px)] text-center will-change-transform sm:pb-9"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 92%, rgba(197,164,126,0.08), transparent 62%)",
          }}
        />
        <div className="hero-grain pointer-events-none absolute inset-0" />

        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: BRAND_REVEAL_DURATION_S, ease: REVEAL_EASE }}
          className="relative z-10 flex flex-col items-center will-change-transform"
        >
          <BrandLogo
            alt={jlhContent.brand.logo.alt}
            width={56}
            height={56}
            loading="eager"
            unoptimized
            className="h-14 w-14"
          />
          <span className="mt-3.5 font-display text-xs font-semibold tracking-[0.26em] text-[#F5F2EB]">
            {jlhContent.brand.shortName}
          </span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: isSplitting ? 1 : 0 }}
          transition={{ duration: 0.12 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#C5A47E]/25 via-[#E8D5B7]/90 to-[#C5A47E]/25"
        />
      </motion.div>

      {/* Painel Inferior */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "102%" : "0%" }}
        transition={{ duration: SPLIT_DURATION_S, ease: SPLIT_EASE }}
        className="absolute inset-x-0 bottom-0 z-10 flex h-[calc(50%+1px)] flex-col items-center justify-start bg-[#141210] px-6 pt-8 pb-[env(safe-area-inset-bottom,0px)] text-center will-change-transform sm:pt-9"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 0%, rgba(197,164,126,0.06), transparent 58%)",
          }}
        />
        <div className="hero-grain pointer-events-none absolute inset-0" />

        <motion.span
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: REGION_REVEAL_DELAY_S,
            duration: REGION_REVEAL_DURATION_S,
            ease: REVEAL_EASE,
          }}
          className="relative z-10 font-sans text-[11px] tracking-[0.14em] text-[#F5F2EB]/45 will-change-transform"
        >
          {jlhContent.brand.region}
        </motion.span>

        {SEASONAL_THEME.christmas && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: TRACK_REVEAL_DELAY_S,
              duration: TRACK_REVEAL_DURATION_S,
              ease: REVEAL_EASE,
            }}
            className="relative z-10 mt-2 inline-flex items-center gap-1.5 font-sans text-[11px] tracking-[0.14em] text-[#C5A47E]/85"
          >
            <span aria-hidden="true">✦</span>
            <span>{SEASONAL_THEME.greeting}</span>
          </motion.span>
        )}

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: isSplitting ? 1 : 0 }}
          transition={{ duration: 0.12 }}
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#C5A47E]/25 via-[#E8D5B7]/90 to-[#C5A47E]/25"
        />
      </motion.div>

      {/* Camada Central do Corte da Serra */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isSplitting ? 0 : 1 }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-0"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: TRACK_REVEAL_DELAY_S,
            duration: TRACK_REVEAL_DURATION_S,
            ease: REVEAL_EASE,
          }}
          className="absolute inset-x-0 top-0 h-px -translate-y-1/2 bg-[#C5A47E]/[0.08]"
        />

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            delay: CUT_DELAY_S,
            duration: CUT_DURATION_S,
            ease: CUT_EASE,
          }}
          style={{ transformOrigin: "left center" }}
          className="absolute top-0 -left-[8vw] h-px w-[116vw] -translate-y-1/2 bg-gradient-to-r from-[#C5A47E]/20 via-[#C5A47E] to-[#F5F2EB] will-change-transform"
        />

        <motion.div
          initial={{ x: "-8vw" }}
          animate={{ x: "108vw" }}
          transition={{
            delay: CUT_DELAY_S,
            duration: CUT_DURATION_S,
            ease: CUT_EASE,
          }}
          className="absolute top-0 left-0 will-change-transform"
        >
          <div className="relative flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
            <span
              className="pointer-events-none absolute h-[18px] w-[18px] rounded-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(245,242,235,0.9) 0%, rgba(197,164,126,0.55) 42%, transparent 72%)",
              }}
            />
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: SAW_ROTATION_DEG }}
              transition={{
                delay: CUT_DELAY_S,
                duration: CUT_DURATION_S,
                ease: "linear",
              }}
              className="relative will-change-transform"
            >
              <SawBladeIcon
                idPrefix="preloader-saw"
                className="h-10 w-10 sm:h-[46px] sm:w-[46px]"
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

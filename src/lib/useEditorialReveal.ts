"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export type RevealPlatform = "desktop" | "mobile";

/**
 * Coreografia editorial por transform (sem opacity):
 * - [data-mask-line]: sobe de dentro de um container overflow-hidden (yPercent 105 → 0).
 * - [data-rule]: filete 1px que se desenha da esquerda para a direita (somente desktop).
 * Cada instância só ativa na plataforma correspondente e respeita prefers-reduced-motion.
 */
export function useEditorialReveal(
  scope: RefObject<HTMLElement | null>,
  platform: RevealPlatform
) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    let cancelled = false;
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reduce } = context.conditions as {
          desktop: boolean;
          reduce: boolean;
        };
        if (reduce || desktop !== (platform === "desktop")) return;

        const lines = gsap.utils
          .toArray<HTMLElement>("[data-mask-line]", root)
          .filter((el) => el.getBoundingClientRect().bottom > 0);
        const rules =
          platform === "desktop"
            ? gsap.utils
                .toArray<HTMLElement>("[data-rule]", root)
                .filter((el) => el.getBoundingClientRect().bottom > 0)
            : [];

        if (lines.length) {
          gsap.set(lines, { yPercent: 105, force3D: true });
          ScrollTrigger.batch(lines, {
            start: "top 93%",
            once: true,
            fastScrollEnd: true,
            interval: 0.08,
            batchMax: 4,
            onEnter: (batch) =>
              gsap.to(batch, {
                yPercent: 0,
                duration: 1.0,
                ease: "power4.out",
                stagger: 0.07,
                overwrite: true,
                clearProps: "transform",
              }),
          });
        }

        if (rules.length) {
          gsap.set(rules, { scaleX: 0, transformOrigin: "left center" });
          ScrollTrigger.batch(rules, {
            start: "top 96%",
            once: true,
            fastScrollEnd: true,
            interval: 0.08,
            onEnter: (batch) =>
              gsap.to(batch, {
                scaleX: 1,
                duration: 1.15,
                ease: "power3.out",
                stagger: 0.08,
                overwrite: true,
                clearProps: "transform",
              }),
          });
        }
      },
      root
    );

    const rafId = requestAnimationFrame(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      mm.revert();
    };
  }, [scope, platform]);
}

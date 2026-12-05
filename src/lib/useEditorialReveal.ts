"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export type RevealPlatform = "desktop" | "mobile";

/**
 * Coreografia editorial por transform (sem opacity):
 * - [data-mask-line]: sobe de dentro de um container overflow-hidden (yPercent 105 → 0).
 * - [data-rule]: filete 1px que se desenha da esquerda para a direita (somente desktop).
 * Cada instância só ativa na plataforma correspondente e respeita prefers-reduced-motion.
 * Carrega GSAP/ScrollTrigger dinamicamente apenas em viewport desktop (>= 1024px).
 */
export function useEditorialReveal(
  scope: RefObject<HTMLElement | null>,
  platform: RevealPlatform
) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let disposed = false;
    let setupRunId = 0;
    let teardownReveal: (() => void) | null = null;

    const shouldActivate = () =>
      !reduceQuery.matches && desktopQuery.matches === (platform === "desktop");

    const stopReveal = () => {
      setupRunId += 1;
      teardownReveal?.();
      teardownReveal = null;
    };

    const startReveal = async () => {
      if (teardownReveal || !shouldActivate()) return;
      const runId = ++setupRunId;

      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (disposed || runId !== setupRunId || !shouldActivate()) return;

      gsap.registerPlugin(ScrollTrigger);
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

      let localCancelled = false;
      const rafId = requestAnimationFrame(() => {
        if (!localCancelled && !disposed) ScrollTrigger.refresh();
      });
      document.fonts?.ready.then(() => {
        if (!localCancelled && !disposed) ScrollTrigger.refresh();
      });

      teardownReveal = () => {
        localCancelled = true;
        cancelAnimationFrame(rafId);
        mm.revert();
      };
    };

    const syncReveal = () => {
      if (shouldActivate()) {
        void startReveal();
      } else {
        stopReveal();
      }
    };

    syncReveal();
    desktopQuery.addEventListener("change", syncReveal);
    reduceQuery.addEventListener("change", syncReveal);

    return () => {
      disposed = true;
      stopReveal();
      desktopQuery.removeEventListener("change", syncReveal);
      reduceQuery.removeEventListener("change", syncReveal);
    };
  }, [scope, platform]);
}

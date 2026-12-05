"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Coreografia Soft-Close JLH para títulos, subtítulos e filetes:
 * - [data-mask-line]: sobe suavemente (24px -> 0) com power3.out dentro de [data-mask-wrap]
 *   ancorado no wrapper não deslocado, garantindo estado final 100% visível.
 * - [data-rule]: filete 1px que se desenha da esquerda para a direita.
 */
export function useEditorialReveal(
  scope: RefObject<HTMLElement | null>,
  _legacyPlatform?: "desktop" | "mobile"
) {
  useIsoLayoutEffect(() => {
    void _legacyPlatform;
    const root = scope.current;
    if (!root) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let disposed = false;
    let setupRunId = 0;
    let teardownReveal: (() => void) | null = null;

    const stopReveal = () => {
      setupRunId += 1;
      teardownReveal?.();
      teardownReveal = null;
    };

    const resetVisible = () => {
      root.querySelectorAll<HTMLElement>("[data-mask-line]").forEach((el) => {
        el.style.transform = "";
        el.style.opacity = "";
      });
      root.querySelectorAll<HTMLElement>("[data-rule]").forEach((el) => {
        el.style.transform = "";
      });
    };

    const startReveal = async () => {
      if (teardownReveal || reduceQuery.matches) {
        if (reduceQuery.matches) resetVisible();
        return;
      }

      const runId = ++setupRunId;
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (disposed || runId !== setupRunId || reduceQuery.matches) return;

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const viewportH = window.innerHeight || 900;
        const lines = gsap.utils
          .toArray<HTMLElement>("[data-mask-line]", root)
          .filter((el) => {
            const wrapper = (el.closest("[data-mask-wrap]") as HTMLElement | null) ?? el;
            const rect = wrapper.getBoundingClientRect();
            return rect.top > viewportH * 0.92;
          });

        lines.forEach((line, idx) => {
          const triggerEl =
            (line.closest("[data-mask-wrap]") as HTMLElement | null) ?? line;
          gsap.fromTo(
            line,
            { y: 24, opacity: 0, force3D: true },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              delay: (idx % 3) * 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: triggerEl,
                start: "top 88%",
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        });

        const rules = gsap.utils
          .toArray<HTMLElement>("[data-rule]", root)
          .filter((el) => el.getBoundingClientRect().top > viewportH * 0.96);

        rules.forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: rule,
                start: "top 92%",
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        });
      }, root);

      let localCancelled = false;
      const rafId = requestAnimationFrame(() => {
        if (!localCancelled && !disposed) ScrollTrigger.refresh();
      });
      const lateTimer = window.setTimeout(() => {
        if (!localCancelled && !disposed) ScrollTrigger.refresh();
      }, 250);
      document.fonts?.ready.then(() => {
        if (!localCancelled && !disposed) ScrollTrigger.refresh();
      });

      teardownReveal = () => {
        localCancelled = true;
        cancelAnimationFrame(rafId);
        window.clearTimeout(lateTimer);
        ctx.revert();
      };
    };

    const syncReveal = () => {
      if (reduceQuery.matches) {
        stopReveal();
        resetVisible();
      } else {
        void startReveal();
      }
    };

    syncReveal();
    reduceQuery.addEventListener("change", syncReveal);

    return () => {
      disposed = true;
      stopReveal();
      reduceQuery.removeEventListener("change", syncReveal);
    };
  }, [scope, _legacyPlatform]);
}

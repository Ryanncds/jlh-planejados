"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import type LenisType from "lenis";

declare global {
  interface Window {
    __jlhScrollVelocity?: number;
  }
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    window.__jlhScrollVelocity = 0;

    // Guarantee clean initial overflow state on mount (prevents stuck mobile scroll)
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const activeLocks = new Set<string>();
    let lenisInstance: LenisType | null = null;
    let teardownDesktop: (() => void) | null = null;
    let disposed = false;
    let setupRunId = 0;

    const applyLockState = () => {
      const locked = activeLocks.size > 0;
      // Never lock <html> on iOS Safari; lock only <body>
      document.documentElement.style.overflow = "";
      document.body.style.overflow = locked ? "hidden" : "";
      document.body.dataset.scrollLocked = locked ? "true" : "false";
      document.body.classList.toggle("overflow-hidden", locked);

      if (lenisInstance) {
        if (locked) lenisInstance.stop();
        else lenisInstance.start();
      }
    };

    const handleScrollLock = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      activeLocks.add(detail?.id || "default");
      applyLockState();
    };

    const handleScrollUnlock = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      if (detail?.id) {
        activeLocks.delete(detail.id);
      } else {
        activeLocks.clear();
      }
      applyLockState();
    };

    const handleScrollTo = (event: Event) => {
      const detail = (event as CustomEvent<{ top?: number }>).detail;
      const top = detail?.top;
      if (typeof top !== "number" || !Number.isFinite(top)) return;

      if (lenisInstance) {
        lenisInstance.scrollTo(top, { duration: 0.95 });
      } else {
        window.scrollTo({ top, behavior: "smooth" });
      }
    };

    window.addEventListener("jlh:scroll-lock", handleScrollLock);
    window.addEventListener("jlh:scroll-unlock", handleScrollUnlock);
    window.addEventListener("jlh:scroll-to", handleScrollTo);

    const isDesktopEligible = () =>
      !reducedMotionQuery.matches &&
      !coarsePointerQuery.matches &&
      desktopQuery.matches &&
      navigator.maxTouchPoints === 0;

    const stopDesktopSmoothScroll = () => {
      setupRunId += 1;
      teardownDesktop?.();
      teardownDesktop = null;
      window.__jlhScrollVelocity = 0;
    };

    const startDesktopSmoothScroll = async () => {
      if (teardownDesktop || !isDesktopEligible()) return;
      const runId = ++setupRunId;

      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

      if (disposed || runId !== setupRunId || !isDesktopEligible()) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });

      let lenis: LenisType | null = null;
      try {
        lenis = new Lenis({
          duration: 1.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          syncTouch: false,
          touchMultiplier: 1,
          anchors: {
            offset: -92,
          },
        });
      } catch {
        return;
      }

      lenisInstance = lenis;
      applyLockState();

      const handleLenisScroll = (event: LenisType) => {
        window.__jlhScrollVelocity = Number.isFinite(event.velocity)
          ? event.velocity
          : 0;
        ScrollTrigger.update();
      };

      lenis.on("scroll", handleLenisScroll);

      const update = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);

      let localCancelled = false;
      const rafId = requestAnimationFrame(() => {
        if (!localCancelled && !disposed) ScrollTrigger.refresh();
      });

      document.fonts?.ready.then(() => {
        if (!localCancelled && !disposed) ScrollTrigger.refresh();
      });

      teardownDesktop = () => {
        localCancelled = true;
        cancelAnimationFrame(rafId);
        lenis.off("scroll", handleLenisScroll);
        gsap.ticker.remove(update);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        lenisInstance = null;
        window.__jlhScrollVelocity = 0;
      };
    };

    const syncMode = () => {
      if (isDesktopEligible()) {
        void startDesktopSmoothScroll();
      } else {
        stopDesktopSmoothScroll();
      }
    };

    syncMode();

    desktopQuery.addEventListener("change", syncMode);
    reducedMotionQuery.addEventListener("change", syncMode);
    coarsePointerQuery.addEventListener("change", syncMode);

    return () => {
      disposed = true;
      stopDesktopSmoothScroll();
      window.removeEventListener("jlh:scroll-lock", handleScrollLock);
      window.removeEventListener("jlh:scroll-unlock", handleScrollUnlock);
      window.removeEventListener("jlh:scroll-to", handleScrollTo);
      desktopQuery.removeEventListener("change", syncMode);
      reducedMotionQuery.removeEventListener("change", syncMode);
      coarsePointerQuery.removeEventListener("change", syncMode);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      delete document.body.dataset.scrollLocked;
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

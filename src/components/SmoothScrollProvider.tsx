"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
    ScrollTrigger.config({ ignoreMobileResize: true });
    window.__jlhScrollVelocity = 0;

    // Guarantee clean initial overflow state on mount (prevents stuck mobile scroll)
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    const activeLocks = new Set<string>();
    let lenisInstance: Lenis | null = null;

    const applyLockState = () => {
      const locked = activeLocks.size > 0;
      // Never lock <html> on iOS Safari; lock only <body>
      document.documentElement.style.overflow = "";
      document.body.style.overflow = locked ? "hidden" : "";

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

    const isMobileOrTouch =
      reducedMotionQuery.matches ||
      coarsePointerQuery.matches ||
      window.innerWidth < 1024 ||
      navigator.maxTouchPoints > 0;

    if (isMobileOrTouch) {
      ScrollTrigger.refresh();
      return () => {
        window.__jlhScrollVelocity = 0;
        window.removeEventListener("jlh:scroll-lock", handleScrollLock);
        window.removeEventListener("jlh:scroll-unlock", handleScrollUnlock);
        window.removeEventListener("jlh:scroll-to", handleScrollTo);
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      };
    }

    let cancelled = false;
    let lenis: Lenis | null = null;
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
      return () => {
        window.__jlhScrollVelocity = 0;
        window.removeEventListener("jlh:scroll-lock", handleScrollLock);
        window.removeEventListener("jlh:scroll-unlock", handleScrollUnlock);
        window.removeEventListener("jlh:scroll-to", handleScrollTo);
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      };
    }
    lenisInstance = lenis;
    applyLockState();

    const handleLenisScroll = (event: Lenis) => {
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

    const rafId = requestAnimationFrame(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.__jlhScrollVelocity = 0;
        lenis.off("scroll", handleLenisScroll);
        gsap.ticker.remove(update);
        lenis.destroy();
        lenisInstance = null;
      }
    };

    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelled = true;
      window.__jlhScrollVelocity = 0;
      cancelAnimationFrame(rafId);
      window.removeEventListener("jlh:scroll-lock", handleScrollLock);
      window.removeEventListener("jlh:scroll-unlock", handleScrollUnlock);
      window.removeEventListener("jlh:scroll-to", handleScrollTo);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      lenis.off("scroll", handleLenisScroll);
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisInstance = null;
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

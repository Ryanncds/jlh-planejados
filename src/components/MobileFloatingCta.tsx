"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";

export function MobileFloatingCta() {
  const [inScrollZone, setInScrollZone] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const evaluatePosition = () => {
      rafId = 0;
      const heroEl = document.getElementById("hero");
      const targetEl =
        document.getElementById("orcamento") ||
        document.getElementById(jlhContent.contact.id);

      const passedHero = heroEl
        ? heroEl.getBoundingClientRect().bottom < -40
        : window.scrollY > window.innerHeight * 0.8;

      const beforeBudget = targetEl
        ? targetEl.getBoundingClientRect().top > window.innerHeight - 40
        : true;

      const next = passedHero && beforeBudget;
      setInScrollZone((prev) => (prev === next ? prev : next));
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluatePosition);
    };

    evaluatePosition();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    const activeLocks = new Set<string>();
    const onLock = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      activeLocks.add(detail?.id || "default");
      setScrollLocked(activeLocks.size > 0);
    };
    const onUnlock = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      if (detail?.id) {
        activeLocks.delete(detail.id);
      } else {
        activeLocks.clear();
      }
      setScrollLocked(activeLocks.size > 0);
    };

    window.addEventListener("jlh:scroll-lock", onLock);
    window.addEventListener("jlh:scroll-unlock", onUnlock);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      window.removeEventListener("jlh:scroll-lock", onLock);
      window.removeEventListener("jlh:scroll-unlock", onUnlock);
    };
  }, []);

  const visible = inScrollZone && !scrollLocked;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mobile-floating-cta"
          initial={{ y: "135%" }}
          animate={{ y: "0%" }}
          exit={{ y: "135%" }}
          transition={{ type: "spring", stiffness: 360, damping: 32 }}
          className="md:hidden fixed inset-x-4 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-40 pointer-events-none will-change-transform"
        >
          <div className="pointer-events-auto bg-[#141210]/90 backdrop-blur-xl border border-[#C5A47E]/25 rounded-full pl-5 pr-2 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.5)] flex items-center justify-between gap-3">
            <div className="min-w-0 flex flex-col">
              <span className="font-sans text-[0.75rem] font-medium text-[#F5F2EB] truncate leading-tight">
                {jlhContent.brand.shortName}
              </span>
              <span className="font-sans text-[0.6875rem] text-[#C5A47E] truncate leading-tight">
                {jlhContent.brand.region}
              </span>
            </div>

            <LuxuryButton
              variant="champagne"
              size="sm"
              href={jlhContent.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0"
            >
              {jlhContent.contact.ctaLabel}
            </LuxuryButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

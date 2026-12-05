"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { scrollToMobileSection } from "@/components/mobile/mobileScroll";
import { SEASONAL_THEME } from "@/lib/seasonal";

const TAB_SPRING = { type: "spring" as const, stiffness: 420, damping: 32 };

type NavSectionId =
  | "m-ambientes"
  | "materiais"
  | "m-garantia"
  | "m-orcamento";

interface BottomNavItem {
  id: NavSectionId;
  label: string;
  isCta?: boolean;
}

const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { id: "m-ambientes", label: "Projetos" },
  { id: "materiais", label: "Materiais" },
  { id: "m-garantia", label: "Garantia" },
  { id: "m-orcamento", label: "Orçamento", isCta: true },
];

const TRACKED_SECTION_IDS = [
  "m-sobre",
  "m-ambientes",
  "m-processo",
  "m-garantia",
  "materiais",
  "avaliacoes",
  "duvidas",
  "m-orcamento",
  "m-contato",
] as const;

export function MobileBottomBar() {
  const [inScrollZone, setInScrollZone] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const manualTargetRef = useRef<{ id: NavSectionId; until: number } | null>(
    null
  );

  useEffect(() => {
    let rafId = 0;

    const evaluatePosition = () => {
      rafId = 0;
      const heroEl = document.getElementById("m-hero");
      const budgetEl = document.getElementById("m-orcamento");
      const contatoEl = document.getElementById("m-contato");

      const passedHero = heroEl
        ? heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.25
        : window.scrollY > window.innerHeight * 0.75;

      const beforeBudget = budgetEl
        ? budgetEl.getBoundingClientRect().top > window.innerHeight * 0.88
        : true;

      const beforeFooter = contatoEl
        ? contatoEl.getBoundingClientRect().top > window.innerHeight * 0.92
        : true;

      const nextVisible = passedHero && beforeBudget && beforeFooter;
      setInScrollZone((prev) => (prev === nextVisible ? prev : nextVisible));

      const manual = manualTargetRef.current;
      if (manual && performance.now() < manual.until) {
        setActiveSection((prev) => (prev === manual.id ? prev : manual.id));
        return;
      }
      manualTargetRef.current = null;

      const triggerY = window.innerHeight * 0.34;
      let currentId: (typeof TRACKED_SECTION_IDS)[number] | null = null;

      for (const id of TRACKED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          currentId = id;
        }
      }

      const mappedActive: NavSectionId | null =
        currentId === "m-contato"
          ? "m-orcamento"
          : currentId === "m-processo"
            ? "m-ambientes"
            : currentId === "avaliacoes" ||
                currentId === "duvidas" ||
                currentId === "m-sobre" ||
                currentId === null
              ? null
              : currentId;

      setActiveSection((prev) =>
        prev === mappedActive ? prev : mappedActive
      );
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

  const handleNavigate = useCallback((id: NavSectionId) => {
    manualTargetRef.current = { id, until: performance.now() + 750 };
    setActiveSection(id);
    scrollToMobileSection(id);
  }, []);

  const visible = inScrollZone && !scrollLocked;

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          key="mobile-bottom-bar"
          aria-label="Atalhos rápidos"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom,0px)+14px)] z-[55] pointer-events-none will-change-transform"
        >
          <div
            className={`pointer-events-auto mx-auto max-w-[410px] rounded-full dock-arch !bg-[#141210]/94 border-[#F5F2EB]/14 pl-1.5 pr-1.5 py-1 flex items-center justify-between gap-1 ${
              SEASONAL_THEME.christmas ? "jlh-xmas-dock-rim" : ""
            }`}
          >
            {BOTTOM_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              if (item.isCta) {
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavigate(item.id);
                    }}
                    className={`pointer-events-auto inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#C5A47E] px-4 font-sans text-[0.75rem] font-semibold text-[#141210] transition-[transform,box-shadow] duration-200 active:scale-[0.97] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_16px_rgba(0,0,0,0.3)] ${
                      isActive ? "ring-2 ring-[#F5F2EB]/45" : ""
                    }`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigate(item.id);
                  }}
                  className={`pointer-events-auto relative inline-flex min-h-[48px] items-center justify-center rounded-full px-3 font-sans text-[0.75rem] font-medium transition-colors duration-200 active:scale-[0.98] ${
                    isActive
                      ? "text-[#F5F2EB]"
                      : "text-[#F5F2EB]/72 active:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="m-bottom-active"
                      transition={TAB_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#F5F2EB]/[0.08] border border-[#F5F2EB]/12"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

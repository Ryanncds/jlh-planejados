"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { scrollToMobileSection } from "@/components/mobile/mobileScroll";
import { EASE_STATE } from "@/lib/motion";
import { SEASONAL_THEME } from "@/lib/seasonal";
import { useViewportMode } from "@/lib/useViewportMode";

type NavSectionId =
  | "ambientes"
  | "materiais"
  | "garantia"
  | "orcamento";

interface BottomNavItem {
  id: NavSectionId;
  label: string;
  isCta?: boolean;
}

const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { id: "ambientes", label: "Projetos" },
  { id: "materiais", label: "Materiais" },
  { id: "garantia", label: "Garantia" },
  { id: "orcamento", label: "Orçamento", isCta: true },
];

const TRACKED_SECTION_IDS = [
  "sobre",
  "ambientes",
  "processo",
  "garantia",
  "materiais",
  "avaliacoes",
  "duvidas",
  "orcamento",
  "contato",
] as const;

export function MobileBottomBar() {
  const viewportMode = useViewportMode();
  const [inScrollZone, setInScrollZone] = useState(false);
  const [scrollLocked, setScrollLocked] = useState(false);
  const [cookieBannerOpen, setCookieBannerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const manualTargetRef = useRef<{ id: NavSectionId; until: number } | null>(
    null
  );

  useEffect(() => {
    if (viewportMode !== "mobile") return;
    let rafId = 0;

    const evaluatePosition = () => {
      rafId = 0;
      const heroEl = document.getElementById("hero");
      const budgetEl = document.getElementById("orcamento");
      const contatoEl = document.getElementById("contato");

      const passedHero = heroEl
        ? heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.35
        : window.scrollY > window.innerHeight * 0.68;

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
        currentId === "contato"
          ? "orcamento"
          : currentId === "processo"
            ? "ambientes"
            : currentId === "avaliacoes" ||
                currentId === "duvidas" ||
                currentId === "sobre" ||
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
    const onCookieBanner = (event: Event) => {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail;
      setCookieBannerOpen(Boolean(detail?.open));
    };

    window.addEventListener("jlh:scroll-lock", onLock);
    window.addEventListener("jlh:scroll-unlock", onUnlock);
    window.addEventListener("jlh:cookie-banner", onCookieBanner);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      window.removeEventListener("jlh:scroll-lock", onLock);
      window.removeEventListener("jlh:scroll-unlock", onUnlock);
      window.removeEventListener("jlh:cookie-banner", onCookieBanner);
    };
  }, [viewportMode]);

  const handleNavigate = useCallback((id: NavSectionId) => {
    manualTargetRef.current = { id, until: performance.now() + 750 };
    setActiveSection(id);
    scrollToMobileSection(id);
  }, []);

  if (viewportMode !== "mobile") return null;

  const visible = inScrollZone && !scrollLocked && !cookieBannerOpen;

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          key="mobile-bottom-bar"
          aria-label="Atalhos rápidos"
          initial={{ y: 72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 72, opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_STATE }}
          className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom,0px)+14px)] z-[45] pointer-events-none will-change-transform lg:hidden"
        >
          <div
            className={`pointer-events-auto mx-auto max-w-[410px] rounded-[2px] dock-arch !bg-[#141210]/94 border-[#F5F2EB]/14 pl-1.5 pr-1.5 py-1 flex items-center justify-between gap-1 ${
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
                    className={`pointer-events-auto inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[2px] bg-[#C5A47E] px-4 font-sans text-[0.75rem] font-medium text-[#141210] transition-[opacity,transform] duration-200 active:opacity-90 ${
                      isActive ? "ring-1 ring-[#F5F2EB]/45" : ""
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
                  className={`pointer-events-auto relative inline-flex min-h-[48px] items-center justify-center rounded-[2px] px-3 font-sans text-[0.75rem] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[#F5F2EB]"
                      : "text-[#F5F2EB]/72 active:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="m-bottom-active"
                      transition={{ duration: 0.25, ease: EASE_STATE }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[2px] bg-[#F5F2EB]/[0.08] border border-[#F5F2EB]/12"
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

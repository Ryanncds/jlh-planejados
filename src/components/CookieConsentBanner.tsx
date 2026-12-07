"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  applyGoogleConsentUpdate,
  OPEN_COOKIE_SETTINGS_EVENT,
  readStoredConsent,
  saveConsentPreferences,
} from "@/lib/consent";
import { EASE_SOFT_CLOSE } from "@/lib/motion";

const BANNER_APPEAR_DELAY_MS = 900;
const DISMISS_SESSION_KEY = "jlh_cookie_dismissed";

function emitCookieBannerState(open: boolean) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("jlh:cookie-banner", { detail: { open } })
  );
}

export function CookieConsentBanner() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion() ?? false;

  const [isOpen, setIsOpen] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  const openTimerRef = useRef<number | null>(null);

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    emitCookieBannerState(isOpen);
  }, [isOpen]);

  useEffect(() => {
    const stored = readStoredConsent();

    if (stored) {
      applyGoogleConsentUpdate(stored);
      return;
    }

    if (pathname === "/privacidade" || pathname === "/cookies") {
      clearOpenTimer();
      queueMicrotask(() => {
        setIsOpen(false);
        setIsCustomizing(false);
      });
      return;
    }

    try {
      if (window.sessionStorage.getItem(DISMISS_SESSION_KEY) === "1") {
        return;
      }
    } catch {
      // Storage may be restricted
    }

    clearOpenTimer();
    openTimerRef.current = window.setTimeout(() => {
      if (!readStoredConsent()) {
        setIsCustomizing(false);
        setIsOpen(true);
      }
    }, BANNER_APPEAR_DELAY_MS);

    return () => clearOpenTimer();
  }, [pathname, clearOpenTimer]);

  useEffect(() => {
    const handleOpenSettings = () => {
      clearOpenTimer();
      const stored = readStoredConsent();
      setAnalyticsEnabled(stored?.analytics ?? false);
      setMarketingEnabled(stored?.marketing ?? false);
      setIsCustomizing(true);
      setIsOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(
        OPEN_COOKIE_SETTINGS_EVENT,
        handleOpenSettings
      );
    };
  }, [clearOpenTimer]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (!readStoredConsent()) {
          try {
            window.sessionStorage.setItem(DISMISS_SESSION_KEY, "1");
          } catch {
            // Ignore storage restrictions
          }
        }
        setIsOpen(false);
        setIsCustomizing(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const commitPreferences = (analytics: boolean, marketing: boolean) => {
    saveConsentPreferences({ analytics, marketing });
    setAnalyticsEnabled(analytics);
    setMarketingEnabled(marketing);
    setIsOpen(false);
    setIsCustomizing(false);
  };

  const handleDismiss = () => {
    if (!readStoredConsent()) {
      try {
        window.sessionStorage.setItem(DISMISS_SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
    }
    setIsOpen(false);
    setIsCustomizing(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          key="jlh-cookie-banner"
          role="dialog"
          aria-modal="false"
          aria-label="Preferências de privacidade e cookies"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.32, ease: EASE_SOFT_CLOSE }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom,0px))] left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 rounded-[2px] border border-[#C5A47E]/28 bg-[#181512] p-4 sm:p-5 text-[#F5F2EB] shadow-[0_14px_34px_rgba(0,0,0,0.48)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="h-4 w-4 text-[#C5A47E] shrink-0"
                aria-hidden="true"
              />
              <span className="font-display text-[0.92rem] font-semibold tracking-[-0.01em] text-[#F5F2EB]">
                Privacidade e cookies
              </span>
            </div>

            <button
              type="button"
              aria-label="Minimizar aviso de cookies"
              onClick={handleDismiss}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-[#F5F2EB]/18 bg-transparent text-[#F5F2EB]/75 transition-colors duration-150 hover:border-[#C5A47E]/60 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-2 font-sans text-[0.8125rem] leading-[1.52] text-[#F5F2EB]/76">
            Usamos cookies essenciais para o funcionamento do site e, somente
            com sua autorização, cookies de estatísticas e publicidade. Saiba
            mais na{" "}
            <Link
              href="/privacidade"
              className="text-[#C5A47E] underline decoration-[#C5A47E]/45 underline-offset-3 hover:text-[#E8D5B7]"
            >
              Política de Privacidade
            </Link>{" "}
            e na{" "}
            <Link
              href="/cookies"
              className="text-[#C5A47E] underline decoration-[#C5A47E]/45 underline-offset-3 hover:text-[#E8D5B7]"
            >
              Política de Cookies
            </Link>
            .
          </p>

          {isCustomizing ? (
            <div className="mt-4 flex flex-col gap-3 border-t border-[#F5F2EB]/10 pt-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="block font-sans text-[0.8125rem] font-medium text-[#F5F2EB]">
                    Cookies essenciais
                  </span>
                  <span className="block font-sans text-[0.74rem] text-[#F5F2EB]/58">
                    Necessários para o site funcionar e lembrar sua escolha.
                  </span>
                </div>
                <span className="shrink-0 rounded-[2px] border border-[#C5A47E]/30 bg-[#C5A47E]/12 px-2.5 py-1 font-sans text-[0.7rem] font-medium text-[#C5A47E]">
                  Sempre ativos
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#F5F2EB]/8 pt-3">
                <div className="min-w-0">
                  <span
                    id="cookie-analytics-label"
                    className="block font-sans text-[0.8125rem] font-medium text-[#F5F2EB]"
                  >
                    Desempenho e estatísticas
                  </span>
                  <span className="block font-sans text-[0.74rem] text-[#F5F2EB]/58">
                    Ajudam a entender quais páginas e ambientes despertam mais
                    interesse.
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={analyticsEnabled}
                  aria-labelledby="cookie-analytics-label"
                  onClick={() => setAnalyticsEnabled((prev) => !prev)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-[2px] border transition-colors duration-200 cursor-pointer ${
                    analyticsEnabled
                      ? "border-[#C5A47E] bg-[#C5A47E]"
                      : "border-[#F5F2EB]/20 bg-[#F5F2EB]/10"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-5 w-5 rounded-[1px] transition-transform duration-200 ${
                      analyticsEnabled
                        ? "translate-x-6 bg-[#141210]"
                        : "translate-x-1 bg-[#F5F2EB]/85"
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#F5F2EB]/8 pt-3">
                <div className="min-w-0">
                  <span
                    id="cookie-marketing-label"
                    className="block font-sans text-[0.8125rem] font-medium text-[#F5F2EB]"
                  >
                    Publicidade
                  </span>
                  <span className="block font-sans text-[0.74rem] text-[#F5F2EB]/58">
                    Medem o retorno de anúncios no Google e mostram conteúdos
                    mais relevantes.
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={marketingEnabled}
                  aria-labelledby="cookie-marketing-label"
                  onClick={() => setMarketingEnabled((prev) => !prev)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-[2px] border transition-colors duration-200 cursor-pointer ${
                    marketingEnabled
                      ? "border-[#C5A47E] bg-[#C5A47E]"
                      : "border-[#F5F2EB]/20 bg-[#F5F2EB]/10"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-5 w-5 rounded-[1px] transition-transform duration-200 ${
                      marketingEnabled
                        ? "translate-x-6 bg-[#141210]"
                        : "translate-x-1 bg-[#F5F2EB]/85"
                    }`}
                  />
                </button>
              </div>

              <div className="mt-1 grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => commitPreferences(false, false)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] border border-[#F5F2EB]/25 bg-transparent px-3.5 py-2 font-sans text-[0.8125rem] font-medium text-[#F5F2EB] transition-colors duration-200 hover:border-[#F5F2EB]/70 hover:bg-[#F5F2EB]/[0.06] cursor-pointer"
                >
                  Apenas essenciais
                </button>
                <button
                  type="button"
                  onClick={() =>
                    commitPreferences(analyticsEnabled, marketingEnabled)
                  }
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] bg-[#C5A47E] px-3.5 py-2 font-sans text-[0.8125rem] font-medium text-[#141210] transition-colors duration-200 hover:bg-[#B5926A] cursor-pointer"
                >
                  Salvar preferências
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-3.5 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => commitPreferences(false, false)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] border border-[#F5F2EB]/25 bg-transparent px-3.5 py-2 font-sans text-[0.8125rem] font-medium text-[#F5F2EB] transition-colors duration-200 hover:border-[#F5F2EB]/70 hover:bg-[#F5F2EB]/[0.06] cursor-pointer"
                >
                  Apenas essenciais
                </button>
                <button
                  type="button"
                  onClick={() => commitPreferences(true, true)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-[2px] bg-[#C5A47E] px-3.5 py-2 font-sans text-[0.8125rem] font-medium text-[#141210] transition-colors duration-200 hover:bg-[#B5926A] cursor-pointer"
                >
                  Aceitar todos
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsCustomizing(true)}
                className="inline-flex min-h-[34px] w-fit items-center gap-1.5 self-start px-1 font-sans text-[0.78rem] font-medium text-[#C5A47E] transition-colors duration-150 hover:text-[#E8D5B7] cursor-pointer"
              >
                <SlidersHorizontal
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
                <span>Personalizar</span>
              </button>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

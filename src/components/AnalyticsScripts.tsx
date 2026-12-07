"use client";

import { useEffect } from "react";
import {
  applyGoogleConsentUpdate,
  buildGoogleConsentState,
  CONSENT_UPDATED_EVENT,
  readStoredConsent,
  type ConsentPreferences,
} from "@/lib/consent";

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;
const ADS_ID_PATTERN = /^AW-[0-9]+$/i;
const GTAG_SCRIPT_ID = "jlh-gtag-js";

function ensureGtagBootstrapped(gaId: string, adsId: string, consent: ConsentPreferences) {
  if (typeof window === "undefined") return;

  const primaryTagId = gaId || adsId;
  if (!primaryTagId) return;

  if (typeof window.gtag !== "function") {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
    window.gtag("consent", "default", {
      ...buildGoogleConsentState(consent),
      wait_for_update: 500,
    });
    window.gtag("js", new Date());
    if (gaId) {
      window.gtag("config", gaId);
    }
    if (adsId) {
      window.gtag("config", adsId);
    }
  } else {
    applyGoogleConsentUpdate(consent);
  }

  if (!document.getElementById(GTAG_SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = GTAG_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryTagId)}`;
    document.head.appendChild(script);
  }
}

export function AnalyticsScripts() {
  const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
  const rawAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() ?? "";

  const gaId = GA_ID_PATTERN.test(rawGaId) ? rawGaId : "";
  const adsId = ADS_ID_PATTERN.test(rawAdsId) ? rawAdsId : "";

  useEffect(() => {
    if (!gaId && !adsId) return;

    const syncConsent = (consent: ConsentPreferences | null) => {
      if (!consent) return;
      if (consent.analytics || consent.marketing) {
        ensureGtagBootstrapped(gaId, adsId, consent);
      } else if (typeof window.gtag === "function") {
        applyGoogleConsentUpdate(consent);
      }
    };

    syncConsent(readStoredConsent());

    const handleConsentUpdated = (event: Event) => {
      const detail = (event as CustomEvent<ConsentPreferences>).detail;
      syncConsent(detail ?? readStoredConsent());
    };

    window.addEventListener(CONSENT_UPDATED_EVENT, handleConsentUpdated);
    return () => {
      window.removeEventListener(CONSENT_UPDATED_EVENT, handleConsentUpdated);
    };
  }, [gaId, adsId]);

  return null;
}

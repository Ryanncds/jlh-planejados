export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  version: 1;
}

export const CONSENT_COOKIE_NAME = "jlh_consent_v1";
export const CONSENT_MAX_AGE_SECONDS = 15552000; // 180 dias
export const OPEN_COOKIE_SETTINGS_EVENT = "jlh:open-cookie-settings";
export const CONSENT_UPDATED_EVENT = "jlh:consent-updated";

type GtagCommand = "js" | "config" | "event" | "consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: GtagCommand,
      target: string | Date,
      params?: Record<string, unknown>
    ) => void;
  }
}

function parseConsentJson(raw: string): ConsentPreferences | null {
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (
      parsed &&
      parsed.version === 1 &&
      parsed.necessary === true &&
      typeof parsed.analytics === "boolean" &&
      typeof parsed.marketing === "boolean"
    ) {
      return {
        necessary: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt:
          typeof parsed.updatedAt === "string"
            ? parsed.updatedAt
            : new Date(0).toISOString(),
        version: 1,
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function readStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;

  try {
    const cookieParts = document.cookie ? document.cookie.split("; ") : [];
    const prefix = `${CONSENT_COOKIE_NAME}=`;
    const match = cookieParts.find((entry) => entry.startsWith(prefix));
    if (match) {
      const value = decodeURIComponent(match.slice(prefix.length));
      const parsed = parseConsentJson(value);
      if (parsed) return parsed;
    }
  } catch {
    // Ignora leitura de cookie se bloqueado pelo navegador
  }

  try {
    const rawStorage = window.localStorage.getItem(CONSENT_COOKIE_NAME);
    if (rawStorage) {
      return parseConsentJson(rawStorage);
    }
  } catch {
    // Modo privado do Safari pode restringir localStorage
  }

  return null;
}

export function buildGoogleConsentState(prefs: {
  analytics: boolean;
  marketing: boolean;
}) {
  return {
    analytics_storage: prefs.analytics ? "granted" : "denied",
    ad_storage: prefs.marketing ? "granted" : "denied",
    ad_user_data: prefs.marketing ? "granted" : "denied",
    ad_personalization: prefs.marketing ? "granted" : "denied",
  } as const;
}

export function applyGoogleConsentUpdate(prefs: {
  analytics: boolean;
  marketing: boolean;
}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("consent", "update", buildGoogleConsentState(prefs));
}

export function saveConsentPreferences(prefs: {
  analytics: boolean;
  marketing: boolean;
}): ConsentPreferences {
  const record: ConsentPreferences = {
    necessary: true,
    analytics: Boolean(prefs.analytics),
    marketing: Boolean(prefs.marketing),
    updatedAt: new Date().toISOString(),
    version: 1,
  };

  if (typeof window !== "undefined") {
    const serialized = JSON.stringify(record);

    try {
      const secureFlag =
        window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(
        serialized
      )}; path=/; max-age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
    } catch {
      // Ignora falha ao gravar cookie
    }

    try {
      window.localStorage.setItem(CONSENT_COOKIE_NAME, serialized);
    } catch {
      // Modo privado do Safari pode restringir localStorage
    }

    applyGoogleConsentUpdate(record);

    window.dispatchEvent(
      new CustomEvent<ConsentPreferences>(CONSENT_UPDATED_EVENT, {
        detail: record,
      })
    );
  }

  return record;
}

export function openCookieSettings() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}

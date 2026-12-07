import { readStoredConsent } from "@/lib/consent";

export type WhatsAppLocation =
  | "hero"
  | "hero_desktop"
  | "hero_mobile"
  | "header"
  | "process"
  | "guarantee"
  | "materials_studio"
  | "faq_section"
  | "footer"
  | "not_found"
  | "lightbox";

export type SocialNetwork = "Instagram" | "Facebook" | "Google";

export type AnalyticsEventMap = {
  whatsapp_click: {
    location: WhatsAppLocation;
  };
  budget_whatsapp_submit: {
    environments_count: number;
    has_custom_other: boolean;
    project_stage: string;
  };
  maps_click: {
    location: "footer" | "footer_desktop" | "footer_mobile";
  };
  google_reviews_click: {
    location:
      | "hero"
      | "hero_desktop"
      | "hero_mobile"
      | "guarantee"
      | "guarantee_desktop"
      | "guarantee_mobile"
      | "reviews_section"
      | "footer"
      | "footer_desktop"
      | "footer_mobile";
  };
  social_click: {
    network: SocialNetwork;
    location:
      | "hero"
      | "header_mobile"
      | "hero_desktop"
      | "hero_mobile"
      | "footer"
      | "footer_desktop"
      | "footer_mobile";
  };
};

export function trackEvent<K extends keyof AnalyticsEventMap>(
  eventName: K,
  params: AnalyticsEventMap[K]
): void {
  if (
    typeof window === "undefined" ||
    typeof window.gtag !== "function" ||
    !readStoredConsent()?.analytics
  ) {
    return;
  }

  try {
    window.gtag("event", eventName, params);
  } catch {
    // Nunca interrompe navegação externa se analytics falhar
  }
}

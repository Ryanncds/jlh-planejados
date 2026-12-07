import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SEASONAL_THEME } from "@/lib/seasonal";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#141210",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "JLH Planejados — Móveis Planejados em Jundiaí e Campo Limpo Paulista",
    template: "%s | JLH Planejados",
  },
  description:
    "Marcenaria em Campo Limpo Paulista para Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
  category: "Móveis planejados e marcenaria",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
  other: {
    "geo.region": "BR-SP",
    "geo.placename": "Campo Limpo Paulista, SP",
    "geo.position": "-23.2284874;-46.7709492",
    ICBM: "-23.2284874, -46.7709492",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-jlh.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-icon-jlh.png", type: "image/png", sizes: "180x180" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "JLH Planejados",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-season={SEASONAL_THEME.christmas ? "christmas" : undefined}
      className={`${plusJakarta.variable} ${dmSans.variable} antialiased overflow-x-clip`}
    >
      <body className="min-h-[100svh] flex flex-col bg-[#141210] text-[#F5F2EB] overflow-x-clip">
        <SmoothScrollProvider>
          {children}
          <CookieConsentBanner />
        </SmoothScrollProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { JsonLdSchema } from "@/components/JsonLdSchema";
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
const OG_IMAGE_V2 = `${SITE_URL}/images/og-jlh.jpg?v=3`;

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
  keywords: [
    "JLH Planejados",
    "Marcenaria JLH",
    "móveis planejados",
    "marcenaria sob medida",
    "móveis planejados Jundiaí",
    "móveis planejados Campo Limpo Paulista",
    "marcenaria Campo Limpo Paulista",
    "marcenaria Jundiaí",
    "móveis planejados Várzea Paulista",
    "móveis planejados Itupeva",
    "móveis planejados Louveira",
    "móveis planejados Cabreúva",
    "cozinhas planejadas",
    "áreas gourmet",
    "closets sob medida",
  ],
  category: "Móveis planejados e marcenaria",
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
    },
  },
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
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${SITE_URL}/`,
    siteName: "JLH Planejados",
    title: "JLH Planejados — Móveis Planejados em Jundiaí e Campo Limpo Paulista",
    description:
      "Marcenaria em Campo Limpo Paulista para Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
    images: [
      {
        url: OG_IMAGE_V2,
        secureUrl: OG_IMAGE_V2,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "JLH Planejados — Móveis planejados sob medida em Jundiaí e Campo Limpo Paulista",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JLH Planejados — Móveis Planejados em Jundiaí e Campo Limpo Paulista",
    description:
      "Marcenaria em Campo Limpo Paulista para Jundiaí, Várzea Paulista, Itupeva, Louveira e Cabreúva. Cozinhas, closets e áreas gourmet com 5+ anos de garantia.",
    images: [OG_IMAGE_V2],
  },
  other: {
    "geo.region": "BR-SP",
    "geo.placename": "Campo Limpo Paulista, SP",
    "geo.position": "-23.2284874;-46.7709492",
    ICBM: "-23.2284874, -46.7709492",
  },
  icons: {
    icon: [
      { url: "/icon-jlh.png?v=jlh3", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/icon-jlh.png?v=jlh3"],
    apple: [
      { url: "/apple-icon-jlh.png?v=jlh3", type: "image/png", sizes: "180x180" },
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
        <JsonLdSchema />
        <SmoothScrollProvider>
          {children}
          <CookieConsentBanner />
        </SmoothScrollProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}

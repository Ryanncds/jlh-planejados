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
const OG_IMAGE_V2 = `${SITE_URL}/images/og-jlh.jpg?v=2`;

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
      "JLH Planejados — Móveis planejados sob medida em Jundiaí e região",
    template: "%s | JLH Planejados",
  },
  description:
    "Móveis planejados sob medida com fabricação própria em Campo Limpo Paulista para Jundiaí e região. 5+ anos de garantia e pós-venda dedicado pela marcenaria.",
  keywords: [
    "JLH Planejados",
    "móveis planejados",
    "marcenaria sob medida",
    "móveis planejados Jundiaí",
    "marcenaria Campo Limpo Paulista",
    "cozinhas planejadas",
    "áreas gourmet",
    "closets sob medida",
  ],
  alternates: {
    canonical: "/",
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
    url: SITE_URL,
    siteName: "JLH Planejados",
    title: "JLH Planejados — Móveis sob medida em Jundiaí e região",
    description:
      "Fabricação própria em Campo Limpo Paulista. Cozinhas, áreas gourmet, closets e painéis sob medida com 5+ anos de garantia.",
    images: [
      {
        url: OG_IMAGE_V2,
        secureUrl: OG_IMAGE_V2,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "JLH Planejados — Móveis planejados sob medida em Jundiaí e região",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JLH Planejados — Móveis sob medida em Jundiaí e região",
    description:
      "Fabricação própria em Campo Limpo Paulista. Cozinhas, áreas gourmet, closets e painéis sob medida com 5+ anos de garantia.",
    images: [OG_IMAGE_V2],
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

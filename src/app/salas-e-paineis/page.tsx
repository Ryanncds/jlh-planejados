import {
  buildSeoPageMetadata,
  SeoLandingRoute,
} from "@/lib/seo-page-route";

const SLUG = "salas-e-paineis";

export const metadata = buildSeoPageMetadata(SLUG);

export default function SalasPaineisPage() {
  return <SeoLandingRoute slug={SLUG} />;
}

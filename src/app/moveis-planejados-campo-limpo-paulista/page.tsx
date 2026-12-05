import {
  buildSeoPageMetadata,
  SeoLandingRoute,
} from "@/lib/seo-page-route";

const SLUG = "moveis-planejados-campo-limpo-paulista";

export const metadata = buildSeoPageMetadata(SLUG);

export default function MoveisPlanejadosCampoLimpoPage() {
  return <SeoLandingRoute slug={SLUG} />;
}

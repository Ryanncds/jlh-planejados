import {
  buildSeoPageMetadata,
  SeoLandingRoute,
} from "@/lib/seo-page-route";

const SLUG = "moveis-planejados-jundiai";

export const metadata = buildSeoPageMetadata(SLUG);

export default function MoveisPlanejadosJundiaiPage() {
  return <SeoLandingRoute slug={SLUG} />;
}

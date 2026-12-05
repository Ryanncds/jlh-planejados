import {
  buildSeoPageMetadata,
  SeoLandingRoute,
} from "@/lib/seo-page-route";

const SLUG = "cozinhas-planejadas";

export const metadata = buildSeoPageMetadata(SLUG);

export default function CozinhasPlanejadasPage() {
  return <SeoLandingRoute slug={SLUG} />;
}

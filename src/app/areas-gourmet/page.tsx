import {
  buildSeoPageMetadata,
  SeoLandingRoute,
} from "@/lib/seo-page-route";

const SLUG = "areas-gourmet";

export const metadata = buildSeoPageMetadata(SLUG);

export default function AreasGourmetPage() {
  return <SeoLandingRoute slug={SLUG} />;
}

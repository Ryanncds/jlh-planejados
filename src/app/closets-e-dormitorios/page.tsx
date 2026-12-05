import {
  buildSeoPageMetadata,
  SeoLandingRoute,
} from "@/lib/seo-page-route";

const SLUG = "closets-e-dormitorios";

export const metadata = buildSeoPageMetadata(SLUG);

export default function ClosetsDormitoriosPage() {
  return <SeoLandingRoute slug={SLUG} />;
}

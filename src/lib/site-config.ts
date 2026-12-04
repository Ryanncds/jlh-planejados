export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://jlh-planejados.vercel.app"
).replace(/\/$/, "");

export const OG_IMAGE_PATH = "/images/og-jlh.jpg";
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;

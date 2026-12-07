export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.jlhplanejados.com.br"
).replace(/\/$/, "");

export const OG_IMAGE_PATH = "/images/og-jlh.jpg?v=3";
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;

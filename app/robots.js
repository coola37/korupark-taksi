import { seo } from "@/data/data";

// Statik export (output: export) için zorunlu statik üretim
export const dynamic = "force-static";

/**
 * robots.txt — tarayıcı kuralları ve sitemap adresi.
 */
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${seo.siteUrl}/sitemap.xml`,
    host: seo.siteUrl,
  };
}

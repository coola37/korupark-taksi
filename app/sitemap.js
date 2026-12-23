import { seo } from "@/data/data";

// Statik export (output: export) için zorunlu statik üretim
export const dynamic = "force-static";

/**
 * Dinamik sitemap — arama motorları için URL listesi.
 * Çok sayfalı yapıya geçince buraya yeni route'lar eklenir.
 */
export default function sitemap() {
  const base = seo.siteUrl;

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}

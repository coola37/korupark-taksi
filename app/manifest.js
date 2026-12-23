import { brand, seo } from "@/data/data";

// Statik export (output: export) için zorunlu statik üretim
export const dynamic = "force-static";

/**
 * Web App Manifest — PWA / mobil ana ekran için.
 */
export default function manifest() {
  return {
    name: brand.name,
    short_name: brand.name,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0F1A2E",
    lang: "tr",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

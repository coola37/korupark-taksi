import { IBM_Plex_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { brand, seo } from "@/data/data";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

// Gövde yazı tipi — performans için next/font ile self-host
const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm",
  display: "swap",
});

// Başlık / display yazı tipi
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// Site genelinde SEO metadata
export const metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: {
    default: seo.title,
    template: seo.titleTemplate,
  },
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: brand.name }],
  creator: brand.name,
  publisher: brand.name,
  applicationName: brand.name,
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: seo.locale,
    url: seo.siteUrl,
    siteName: brand.name,
    title: seo.title,
    description: seo.description,
    images: [
      {
        url: seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${brand.name} — güvenilir taksi durağı`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "transportation",
  // Format detection — telefon numaralarını otomatik linkleme
  formatDetection: {
    telephone: true,
    email: false,
    address: false,
  },
};

/**
 * Kök layout — HTML iskeleti, fontlar ve JSON-LD.
 */
export default function RootLayout({ children }) {
  return (
    // Font CSS değişkenlerini html'e bağla
    <html lang="tr" className={`${ibmPlex.variable} ${plusJakarta.variable}`}>
      <body>
        {/* Yapılandırılmış veri (SEO) */}
        <JsonLd />
        {children}
      </body>
    </html>
  );
}

import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import CallTaxi from "@/components/CallTaxi";
import Feedback from "@/components/Feedback";
import Footer from "@/components/Footer";
import { seo, brand } from "@/data/data";

// Ana sayfa özel metadata (layout üzerine yazar)
export const metadata = {
  title: seo.title,
  description: seo.description,
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.siteUrl,
  },
};

/**
 * Ana sayfa — Main.dc.html tasarımının Next.js karşılığı.
 * Tüm içerik data.js üzerinden gelir.
 */
export default function HomePage() {
  return (
    <>
      {/* Erişilebilirlik: içeriğe atla */}
      <a
        href="#ana"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "auto",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
        className="skip-link"
      >
        {brand.name} içeriğine geç
      </a>

      {/* Üst bilgi çubuğu */}
      <TopBar />
      {/* Ana menü */}
      <Header />
      {/* Karşılama */}
      <Hero />
      {/* Damalı ayırıcı */}
      <div className="checkered" aria-hidden="true" />
      {/* Hizmetler */}
      <Services />
      {/* Araçlar */}
      <Fleet />
      {/* Taksi çağır formu */}
      <CallTaxi />
      {/* Öneri & şikayet */}
      <Feedback />
      {/* Footer / iletişim */}
      <Footer />
    </>
  );
}

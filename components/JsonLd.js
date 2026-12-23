import { structuredData } from "@/data/data";

/**
 * Yapılandırılmış veri (JSON-LD) — arama motorları için TaxiService şeması.
 * Script olarak head/body'ye enjekte edilir; kullanıcıya görünmez.
 */
export default function JsonLd() {
  // Schema.org verisini güvenli JSON string'e çevir
  const json = JSON.stringify(structuredData);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

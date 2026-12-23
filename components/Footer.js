import {
  brand,
  contact,
  navigation,
  legalLinks,
  footer,
} from "@/data/data";

/**
 * Alt bilgi / iletişim footer'ı.
 */
export default function Footer() {
  // Navigasyondan iletişim hariç sayfa linkleri
  const pageLinks = navigation.filter((n) => n.href !== "#iletisim");

  return (
    <footer id="iletisim" className="site-footer">
      {/* Damalı şerit */}
      <div className="checkered checkered--invert" aria-hidden="true" />

      <div className="site-footer__inner">
        <div className="site-footer__grid-wrap">
          <div className="site-footer__grid">
            {/* Marka sütunu */}
            <div className="footer-brand">
              <div className="brand">
                <span className="brand__text">
                  <span className="brand__name" style={{ fontSize: 22, color: "#fff" }}>
                    {brand.name}
                  </span>
                  <span className="brand__tag footer-brand__tag">{brand.tagline}</span>
                </span>
              </div>
              <p className="footer-brand__blurb">{footer.blurb}</p>
            </div>

            {/* İletişim sütunu */}
            <div className="footer-col footer-col--contact">
              <span className="footer-col__heading">{footer.contactHeading}</span>
              {contact.phones.map((p) => (
                <a key={p.id} className="flink footer-col__phone" href={p.href}>
                  {p.display}
                </a>
              ))}
              <span className="footer-col__muted">{contact.address}</span>
              <span className="footer-col__muted">{contact.workingHours}</span>
            </div>

            {/* Sayfalar sütunu */}
            <div className="footer-col">
              <span className="footer-col__heading">{footer.pagesHeading}</span>
              {pageLinks.map((link) => (
                <a key={link.href} className="flink footer-col__link" href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>

            {/* Yasal sütunu */}
            <div className="footer-col footer-col--legal">
              <span className="footer-col__heading">{footer.legalHeading}</span>
              {legalLinks.map((link) => (
                <a key={link.label} className="flink footer-col__link" href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Telif satırı */}
          <div className="site-footer__bottom">
            <span>
              © {brand.copyrightYear} {brand.name}. Tüm hakları saklıdır.
            </span>
            <span>
              {brand.legalName} · {brand.taxInfo}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

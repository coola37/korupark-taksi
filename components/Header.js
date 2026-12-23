import { brand, navigation, headerCta } from "@/data/data";

/**
 * Ana site başlığı — logo, menü ve CTA.
 */
export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        {/* Marka / ana sayfa linki */}
        <a href="#ana" className="brand" aria-label={`${brand.name} ana sayfa`}>
          <span className="brand__text">
            <span className="brand__name">{brand.name}</span>
            <span className="brand__tag">{brand.tagline}</span>
          </span>
        </a>

        {/* Ana navigasyon */}
        <nav aria-label="Ana menü" className="site-nav">
          {navigation.map((item) => (
            <a key={item.href} className="navlink" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        {/* Taksi çağır CTA */}
        <a className="btn cta-dark" href={headerCta.href}>
          {headerCta.label}
        </a>
      </div>
    </header>
  );
}

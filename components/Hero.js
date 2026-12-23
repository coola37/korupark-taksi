import { hero, contact } from "@/data/data";
import { IconPhone, IconArrow, getHighlightIcon } from "./Icons";

/**
 * Karşılama (hero) bölümü — başlık, CTA ve hızlı çağrı kartı.
 */
export default function Hero() {
  return (
    <section id="ana" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid">
        {/* Sol metin alanı */}
        <div className="hero__content">
          <div className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            <span className="eyebrow__text eyebrow__text--yellow">{hero.eyebrow}</span>
          </div>

          <h1 id="hero-title" className="heading-display hero__title">
            {hero.title}
          </h1>

          <p className="hero__desc">{hero.description}</p>

          <div className="hero__actions">
            <a className="btn cta-yellow" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <IconArrow />
            </a>
            <a className="btn cta-outline" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        {/* Sağ: hızlı çağrı kartı */}
        <aside className="hero__card" aria-label={hero.callCard.title}>
          <div className="hero__card-head">
            <span>
              <span className="hero__card-title" style={{ display: "block" }}>
                {hero.callCard.title}
              </span>
              <span className="hero__card-sub" style={{ display: "block" }}>
                {hero.callCard.subtitle}
              </span>
            </span>
          </div>

          {/* Telefon hatları */}
          {contact.phones.map((phone, i) => (
            <a
              key={phone.id}
              href={phone.href}
              className={i > 0 ? "phone-row phone-row--border" : "phone-row"}
            >
              <span>
                <span className="phone-row__label" style={{ display: "block" }}>
                  {phone.label}
                </span>
                <span className="phone-row__num">{phone.display}</span>
              </span>
              <span className="phone-icon-btn">
                <IconPhone size={20} stroke="#0F1A2E" strokeWidth={2.2} />
              </span>
            </a>
          ))}

          <a className="more more-link" href={hero.callCard.onlineFormHref}>
            {hero.callCard.onlineFormLabel}
            <IconArrow size={16} stroke="currentColor" />
          </a>
        </aside>
      </div>

      {/* Alt vurgu satırı */}
      <div className="hero__highlights">
        {hero.highlights.map((item) => {
          // İkon bileşenini isimden seç
          const Icon = getHighlightIcon(item.icon);
          return (
            <div key={item.id} className="highlight">
              <span className="highlight__icon">
                <Icon />
              </span>
              <span>
                <span className="highlight__title" style={{ display: "block" }}>
                  {item.title}
                </span>
                <span className="highlight__text" style={{ display: "block" }}>
                  {item.text}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

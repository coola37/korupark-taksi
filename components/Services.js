import { services } from "@/data/data";
import { getServiceIcon } from "./Icons";

/**
 * Hizmetler bölümü — üç hizmet kartı.
 */
export default function Services() {
  return (
    <section
      id={services.id}
      className="section section--white"
      aria-labelledby="services-title"
    >
      <div className="section__stack">
        {/* Bölüm başlığı */}
        <div className="section__intro">
          <div className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            <span className="eyebrow__text eyebrow__text--blue">{services.eyebrow}</span>
          </div>
          <h2 id="services-title" className="heading-display section__title">
            {services.title}
          </h2>
        </div>

        {/* Hizmet kartları */}
        <div className="cards">
          {services.items.map((item) => {
            // Hizmet tipine göre ikon seç
            const Icon = getServiceIcon(item.icon);
            return (
              <article key={item.id} className="card service-card">
                <span className="service-card__icon">
                  <Icon />
                </span>
                <h3 className="service-card__title">{item.title}</h3>
                <p className="service-card__desc">{item.description}</p>
                <a className="more service-card__link" href={item.href}>
                  {item.linkLabel}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

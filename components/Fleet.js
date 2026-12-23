"use client";

import { useMemo, useState } from "react";
import { fleet } from "@/data/data";
import VehicleIllustration from "./VehicleIllustration";

/**
 * Araçlarımız bölümü — filtreleme ve araç kartları (istemci tarafı).
 */
export default function Fleet() {
  // Aktif filtre anahtarı (all | sedan | station | minivan)
  const [filter, setFilter] = useState("all");

  // Filtrelenmiş araç listesi
  const shown = useMemo(() => {
    if (filter === "all") return fleet.vehicles;
    return fleet.vehicles.filter((v) => v.type === filter);
  }, [filter]);

  // Her filtre için araç sayısı
  const counts = useMemo(() => {
    const map = { all: fleet.vehicles.length };
    fleet.filters.forEach((f) => {
      if (f.key === "all") return;
      map[f.key] = fleet.vehicles.filter((v) => v.type === f.key).length;
    });
    return map;
  }, []);

  return (
    <section
      id={fleet.id}
      className="section section--muted"
      aria-labelledby="fleet-title"
    >
      <div className="section__stack" style={{ gap: 40 }}>
        {/* Başlık + filtre chip'leri */}
        <div className="fleet-head">
          <div className="fleet-head__intro">
            <div className="eyebrow">
              <span className="eyebrow__bar" aria-hidden="true" />
              <span className="eyebrow__text eyebrow__text--blue">{fleet.eyebrow}</span>
            </div>
            <h2 id="fleet-title" className="heading-display section__title">
              {fleet.title}
            </h2>
            <p className="fleet-head__desc">{fleet.description}</p>
          </div>

          <div role="group" aria-label="Araç türü" className="filter-chips">
            {fleet.filters.map((chip) => (
              <button
                key={chip.key}
                type="button"
                className="filter-chip"
                aria-pressed={filter === chip.key}
                onClick={() => setFilter(chip.key)}
              >
                {chip.label}
                <span className="filter-chip__count">{counts[chip.key]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Araç kartları grid */}
        <div className="cards">
          {shown.map((vehicle) => (
            <article key={vehicle.no} className="card vehicle-card">
              {/* Görsel alanı */}
              <div className="vehicle-card__media">
                <span className="vehicle-card__badge">ARAÇ {vehicle.no}</span>
                <VehicleIllustration type={vehicle.type} />
                <span className="vehicle-card__placeholder">
                  {fleet.photoPlaceholder}
                </span>
              </div>

              {/* Tip + plaka */}
              <div className="vehicle-card__body-top">
                <h3 className="vehicle-card__title">{vehicle.typeLabel}</h3>
                <span className="plate" aria-label={`Plaka ${vehicle.plate}`}>
                  <span className="plate__tr">TR</span>
                  <span className="plate__num">{vehicle.plate}</span>
                </span>
              </div>

              {/* Meta bilgiler */}
              <div className="vehicle-card__meta">
                <div className="meta-row">
                  <span className="meta-row__label">Yolcu kapasitesi</span>
                  <span className="meta-row__value">{vehicle.seats}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-row__label">Sürücü</span>
                  <span className="meta-row__value">{vehicle.driver}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

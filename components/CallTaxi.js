"use client";

import { useState } from "react";
import { callTaxi, contact } from "@/data/data";
import { IconPhone, IconCheck } from "./Icons";

/**
 * Taksi çağır bölümü — çevrimiçi talep formu (istemci tarafı).
 * Form gönderimi şimdilik yerel state; sonra API'ye bağlanacak.
 */
export default function CallTaxi() {
  // Form görünür mü yoksa başarı ekranı mı
  const [sent, setSent] = useState(false);
  // Yolcu sayısı
  const [pax, setPax] = useState(1);
  // Hemen / randevulu seçimi
  const [when, setWhen] = useState("now");
  // Randevu saati
  const [time, setTime] = useState(callTaxi.form.defaultTime);
  // Form alanları
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [consent, setConsent] = useState(false);

  const f = callTaxi.form;

  // Yolcu sayısını azalt
  const decreasePax = () => setPax((n) => Math.max(f.minPax, n - 1));
  // Yolcu sayısını artır
  const increasePax = () => setPax((n) => Math.min(f.maxPax, n + 1));

  // Form gönderimi (şimdilik sadece başarı ekranına geç)
  const handleSubmit = (e) => {
    e.preventDefault();
    // Gerçek API entegrasyonu burada yapılacak
    setSent(true);
  };

  // Formu sıfırla
  const resetForm = () => {
    setSent(false);
    setPax(1);
    setWhen("now");
    setTime(f.defaultTime);
    setName("");
    setPhone("");
    setPickup("");
    setDropoff("");
    setConsent(false);
  };

  return (
    <section
      id={callTaxi.id}
      className="section section--white"
      aria-labelledby="call-title"
    >
      <div className="split">
        {/* Sol açıklama + telefonlar */}
        <div className="split__aside">
          <div className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            <span className="eyebrow__text eyebrow__text--blue">{callTaxi.eyebrow}</span>
          </div>
          <h2 id="call-title" className="heading-display section__title">
            {callTaxi.title}
          </h2>
          <p className="split__aside-desc">{callTaxi.description}</p>

          <div className="phone-box">
            {contact.phones.map((phone) => (
              <a key={phone.id} href={phone.href} className="phone-box__row">
                <span>
                  <span className="phone-row__label" style={{ display: "block" }}>
                    {phone.label}
                  </span>
                  <span className="phone-box__num">{phone.display}</span>
                </span>
                <IconPhone size={22} stroke="#2D62B3" />
              </a>
            ))}
          </div>

          <p className="aside-note">{callTaxi.urgentNote}</p>
        </div>

        {/* Sağ form paneli */}
        <div className="form-panel">
          {!sent ? (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div className="form-panel__head">
                <h3 className="form-panel__title">{f.title}</h3>
                <span className="form-panel__sub">{f.subtitle}</span>
              </div>

              {/* İletişim bilgileri */}
              <span className="form-section-label">{f.contactSection}</span>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="c-ad">
                    {f.fields.name.label}
                  </label>
                  <input
                    className="field"
                    id="c-ad"
                    type="text"
                    autoComplete="name"
                    placeholder={f.fields.name.placeholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="c-tel">
                    {f.fields.phone.label}
                  </label>
                  <input
                    className="field"
                    id="c-tel"
                    type="tel"
                    autoComplete="tel"
                    placeholder={f.fields.phone.placeholder}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Yolculuk bilgileri */}
              <span className="form-section-label form-section-label--spaced">
                {f.tripSection}
              </span>
              <div className="form-field form-field--full">
                <label className="form-label" htmlFor="c-alis">
                  {f.fields.pickup.label}
                </label>
                <input
                  className="field"
                  id="c-alis"
                  type="text"
                  placeholder={f.fields.pickup.placeholder}
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  required
                />
              </div>
              <div className="form-field form-field--full">
                <label className="form-label" htmlFor="c-varis">
                  {f.fields.dropoff.label}{" "}
                  <span className="form-label__opt">{f.fields.dropoff.optional}</span>
                </label>
                <input
                  className="field"
                  id="c-varis"
                  type="text"
                  placeholder={f.fields.dropoff.placeholder}
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                />
              </div>

              {/* Yolcu + zaman */}
              <div className="pax-when">
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span className="form-label">{f.fields.passengers}</span>
                  <div className="pax-control">
                    <button type="button" aria-label="Yolcu sayısını azalt" onClick={decreasePax}>
                      −
                    </button>
                    <span className="pax-control__value" aria-live="polite">
                      {pax}
                    </span>
                    <button type="button" aria-label="Yolcu sayısını artır" onClick={increasePax}>
                      +
                    </button>
                  </div>
                </div>

                <div className="form-field" style={{ flex: "1 1 240px" }}>
                  <span className="form-label">{f.fields.when}</span>
                  <div role="group" aria-label="Zaman" className="when-group">
                    {f.whenOptions.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        className="when-btn"
                        aria-pressed={when === opt.key}
                        onClick={() => setWhen(opt.key)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Randevu saati — sadece "later" seçiliyse */}
              {when === "later" && (
                <div className="form-field" style={{ maxWidth: 220 }}>
                  <label className="form-label" htmlFor="c-saat">
                    {f.fields.time}
                  </label>
                  <input
                    className="field"
                    id="c-saat"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                  />
                </div>
              )}

              {/* KVKK onayı */}
              <div className="consent">
                <input
                  id="c-onay"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                />
                <label htmlFor="c-onay">{f.fields.consent}</label>
              </div>

              <button className="btn submit-btn" type="submit">
                {f.submitLabel}
              </button>
            </form>
          ) : (
            /* Başarı ekranı */
            <div className="success-box">
              <span className="success-box__icon">
                <IconCheck />
              </span>
              <h3 className="success-box__title">{f.successTitle}</h3>
              <p className="success-box__text">{f.successText}</p>
              <button className="btn reset-btn" type="button" onClick={resetForm}>
                {f.resetLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

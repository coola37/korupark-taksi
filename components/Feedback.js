"use client";

import { useState } from "react";
import { feedback } from "@/data/data";
import { IconCheck, IconStar } from "./Icons";

/**
 * Öneri & şikayet bölümü — geri bildirim formu (istemci tarafı).
 */
export default function Feedback() {
  // Form gönderildi mi
  const [sent, setSent] = useState(false);
  // Aktif sekme: oneri | sikayet
  const [tab, setTab] = useState("oneri");
  // Yıldız puanı
  const [rating, setRating] = useState(0);
  // Form alanları
  const [subject, setSubject] = useState(feedback.form.subjects[0]);
  const [vehicle, setVehicle] = useState(feedback.form.vehicleOptions[0]);
  const [message, setMessage] = useState("");
  const [contactInfo, setContactInfo] = useState("");

  const f = feedback.form;
  // Sekmeye göre dinamik metinler
  const hint = f.hints[tab];
  const buttonLabel = f.buttons[tab];
  const successTitle = f.success[tab];

  // Form gönder
  const handleSubmit = (e) => {
    e.preventDefault();
    // API entegrasyonu sonra eklenecek
    setSent(true);
  };

  // Formu sıfırla
  const resetForm = () => {
    setSent(false);
    setRating(0);
    setMessage("");
    setContactInfo("");
    setSubject(f.subjects[0]);
    setVehicle(f.vehicleOptions[0]);
  };

  return (
    <section
      id={feedback.id}
      className="section section--muted"
      style={{ borderBottom: "none" }}
      aria-labelledby="feedback-title"
    >
      <div className="split">
        {/* Sol: açıklama + adımlar */}
        <div className="split__aside">
          <div className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            <span className="eyebrow__text eyebrow__text--blue">{feedback.eyebrow}</span>
          </div>
          <h2 id="feedback-title" className="heading-display section__title">
            {feedback.title}
          </h2>
          <p className="split__aside-desc" style={{ maxWidth: 460 }}>
            {feedback.description}
          </p>

          <ol className="steps">
            {feedback.steps.map((step, index) => {
              const isLast = index === feedback.steps.length - 1;
              return (
                <li key={step.step} className="step">
                  <span className="step__rail">
                    <span className="step__num">{step.step}</span>
                    {!isLast && <span className="step__line" aria-hidden="true" />}
                  </span>
                  <span className={`step__body${isLast ? " step__body--last" : ""}`}>
                    <span className="step__title">{step.title}</span>
                    <span className="step__text">{step.text}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Sağ: form paneli */}
        <div className="form-panel" style={{ boxShadow: "0 24px 50px rgba(15,26,46,.07)", gap: 20 }}>
          {!sent ? (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Öneri / şikayet sekmeleri */}
              <div role="group" aria-label="Mesaj türü" className="tab-switch">
                {f.tabs.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    className="tab-btn"
                    aria-pressed={tab === t.key}
                    onClick={() => setTab(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <p className="fb-hint">{hint}</p>

              {/* Konu + araç */}
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="f-konu">
                    {f.fields.subject}
                  </label>
                  <select
                    className="field"
                    id="f-konu"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    {f.subjects.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="f-arac">
                    {f.fields.vehicle}
                  </label>
                  <select
                    className="field"
                    id="f-arac"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                  >
                    {f.vehicleOptions.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Mesaj */}
              <div className="form-field form-field--full">
                <label className="form-label" htmlFor="f-mesaj">
                  {f.fields.message.label}
                </label>
                <textarea
                  className="field"
                  id="f-mesaj"
                  placeholder={f.fields.message.placeholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              {/* Yıldız puanı */}
              <div className="form-field form-field--full">
                <span className="form-label">{f.fields.rating}</span>
                <div role="group" aria-label="Puan" className="stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className="star-btn"
                      aria-label={`${n} yıldız`}
                      onClick={() => setRating(n)}
                    >
                      <IconStar fill={n <= rating ? "#E8A500" : "#C9CFDC"} />
                    </button>
                  ))}
                </div>
              </div>

              {/* İletişim (opsiyonel) */}
              <div className="form-field form-field--full">
                <label className="form-label" htmlFor="f-iletisim">
                  {f.fields.contact.label}{" "}
                  <span className="form-label__opt">{f.fields.contact.optional}</span>
                </label>
                <input
                  className="field"
                  id="f-iletisim"
                  type="text"
                  placeholder={f.fields.contact.placeholder}
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                />
              </div>

              <button className="btn submit-btn" type="submit">
                {buttonLabel}
              </button>
            </form>
          ) : (
            /* Başarı ekranı */
            <div className="success-box">
              <span className="success-box__icon">
                <IconCheck />
              </span>
              <h3 className="success-box__title">{successTitle}</h3>
              <p className="success-box__text">{f.success.text}</p>
              <button className="btn reset-btn" type="button" onClick={resetForm}>
                {f.success.resetLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

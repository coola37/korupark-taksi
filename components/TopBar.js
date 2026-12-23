import { contact, topBar } from "@/data/data";
import { IconPhone } from "./Icons";

/**
 * Üst bilgi çubuğu — telefon numaraları ve çalışma saatleri.
 */
export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar__inner">
        {/* Sol: çağrı numaraları */}
        <div className="topbar__group">
          {contact.phones.map((phone, i) => (
            <a key={phone.id} href={phone.href} className="topbar__phone">
              {i === 0 && <IconPhone />}
              <span className="topbar__phone-num">{phone.display}</span>
            </a>
          ))}
        </div>
        {/* Sağ: çalışma saatleri + öneri linki */}
        <div className="topbar__group">
          <span>{contact.workingHours}</span>
          <a className="flink" href={topBar.feedbackHref}>
            {topBar.feedbackLinkLabel}
          </a>
        </div>
      </div>
    </div>
  );
}

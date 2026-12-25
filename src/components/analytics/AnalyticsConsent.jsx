import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "../../hooks/useTranslation";
import { CONSENT_KEY, CONSENT_OPEN, handleContactLink, isAnalyticsPage, isCorporatePage, readConsent, saveConsent, stopAnalytics, trackPage } from "../../lib/analytics";
import "./AnalyticsConsent.css";

const COPY = {
  tr: { title: "Çerez tercihleriniz", description: "İzin verirseniz Google Analytics ile ziyaretleri, ilgi gören fuar sayfalarını, iletişim bağlantısı tıklamalarını ve başarılı iletişim taleplerini ölçeriz. Analiz çerezleri isteğe bağlıdır; reddetmeniz siteyi kullanmanızı engellemez.", policy: "Çerez Politikası", accept: "Analize izin ver", reject: "Analizi reddet" },
  en: { title: "Your cookie preferences", description: "With your permission, Google Analytics measures visits, popular exhibition pages, contact-link clicks and successful inquiries. Analytics cookies are optional; declining does not prevent you from using the website.", policy: "Cookie Policy", accept: "Allow analytics", reject: "Reject analytics" },
};

export default function AnalyticsConsent() {
  const { pathname, search } = useLocation();
  const { language } = useTranslation();
  const [choice, setChoice] = useState(readConsent);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const open = isCorporatePage(pathname) && (settingsOpen || (isAnalyticsPage(pathname) && choice === null));
  const t = COPY[language] || COPY.en;

  useEffect(() => {
    const show = () => setSettingsOpen(true);
    const sync = event => {
      if (event.key === CONSENT_KEY || event.key === null) {
        const value = readConsent();
        if (value !== "granted") stopAnalytics({ eraseCookies: true });
        setChoice(value);
      }
    };
    window.addEventListener(CONSENT_OPEN, show);
    document.addEventListener("click", handleContactLink, true);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CONSENT_OPEN, show);
      document.removeEventListener("click", handleContactLink, true);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (choice === "granted") trackPage(pathname, search);
    else stopAnalytics({ eraseCookies: true });
  }, [choice, pathname, search]);

  function decide(value) {
    const persisted = saveConsent(value);
    if (!persisted || value !== "granted") stopAnalytics({ eraseCookies: true });
    setChoice(persisted ? value : "denied");
    setSettingsOpen(false);
  }

  if (!open) return null;
  return (
    <aside className="analytics-consent" aria-label={t.title}>
      <h2>{t.title}</h2>
      <p>{t.description} <Link to="/cookie-policy">{t.policy}</Link>.</p>
      <div className="analytics-consent__actions">
        <button type="button" onClick={() => decide("denied")}>{t.reject}</button>
        <button type="button" onClick={() => decide("granted")}>{t.accept}</button>
      </div>
    </aside>
  );
}

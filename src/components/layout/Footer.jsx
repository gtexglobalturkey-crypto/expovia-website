import { Link, useLocation } from "react-router-dom";
import { NEWS_PATHS } from "../../data/news";
import { CONSENT_OPEN, isCorporatePage } from "../../lib/analytics";

import { useTranslation } from "../../hooks/useTranslation";

import logo from "../../assets/images/VIAFA-seffaf-temiz.webp";

import "./Footer.css";

function Footer() {
  const { language } = useTranslation();
  const { pathname } = useLocation();

  const currentYear = new Date().getFullYear();

  const content = {
    en: {
      about: "About",
      news: "News & Insights",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
      terms: "Terms of Use",
      rights: "All Rights Reserved.",
      footerNav: "Footer",
      preferences: "Cookie Preferences",
    },

    tr: {
      about: "Hakkımızda",
      news: "Bilgi ve Haberler",
      privacy: "Gizlilik Politikası",
      cookies: "Çerez Politikası",
      terms: "Kullanım Koşulları",
      rights: "Tüm hakları saklıdır.",
      footerNav: "Alt Bilgi",
      preferences: "Çerez Tercihleri",
    },
  };

  const t = content[language] ?? content.en;

  const links = [
    { label: t.news, to: NEWS_PATHS[language] },
    {
      label: t.about,
      to: "/about",
    },
    {
      label: t.privacy,
      to: "/privacy-policy",
    },
    {
      label: t.cookies,
      to: "/cookie-policy",
    },
    {
      label: t.terms,
      to: "/terms-of-use",
    },
  ];

  return (
    <footer className="site-footer">
      <div className="container site-footer__bar">
        <Link
          to="/"
          className="site-footer__logo-link"
          aria-label="VIAFA home"
        >
          <span className="site-footer__logo-mark">
            <img
              src={logo}
              alt="VIAFA"
              className="site-footer__logo-image"
            />
          </span>
        </Link>

        <p className="site-footer__copyright">
          © {currentYear} VIAFA · {t.rights}
        </p>

        <nav
          className="site-footer__links"
          aria-label={t.footerNav}
        >
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
          {isCorporatePage(pathname) && (
            <button type="button" className="analytics-preferences" onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN))}>
              {t.preferences}
            </button>
          )}
        </nav>
      </div>
    </footer>
  );
}

export default Footer;

import { Link } from "react-router-dom";

import { useTranslation } from "../../../hooks/useTranslation";

import {
  gemPages,
} from "../../../data/gemIndonesia2027";

// Cross-link to the other main exhibition of Indonesia Automotive &
// Logistics Week. Plain path navigation, consistent with the site's
// existing cross-page exhibition links.
function GemCrossLink({ event }) {
  const { language } = useTranslation();
  const other = event === "inapa" ? gemPages.logistics : gemPages.inapa;

  const content = {
    en: {
      label: "Concurrent Main Exhibition",
      title: other.name,
      edition: other.edition,
      description:
        "The second main exhibition of Indonesia Automotive & Logistics Week runs at the same time and venue. Explore its own sub-fairs, product groups and profiles.",
      cta: language === "tr" ? "Fuarı İncele" : "View Exhibition",
      visit: language === "tr" ? "ziyaret et" : "visit",
    },
    tr: {
      label: "Eş Zamanlı Ana Fuar",
      title: other.name,
      edition: other.edition,
      description:
        "Indonesia Automotive & Logistics Week'in ikinci ana fuarı aynı tarih ve mekânda düzenleniyor. Kendi alt fuarlarını, ürün gruplarını ve profillerini inceleyin.",
      cta: "Fuarı İncele",
      visit: "ziyaret et",
    },
  };

  const t = content[language];

  return (
    <section className="gem-crosslink section-spacing">
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {t.label}
          </p>

          <h2 lang="en">{t.title}</h2>

          <p>
            {t.description}
          </p>
        </div>

        <div className="gem-crosslink-actions">
          <Link
            to={other.path}
            className="btn btn-primary"
          >
            {t.cta}
          </Link>

          <span className="gem-crosslink-meta" lang="en">
            {t.edition} · 26–28 May 2027 · JIExpo, Jakarta
          </span>
        </div>
      </div>
    </section>
  );
}

export default GemCrossLink;

import { Link } from "react-router-dom";

import { useTranslation } from "../../../hooks/useTranslation";

import {
  gemEventFacts,
  gemEventMeta,
  gemPages,
} from "../../../data/gemIndonesia2027";

import inapaLogo from "../../../assets/exhibitions/gem/logos/inapa.png";
import logisticsLogo from "../../../assets/exhibitions/gem/logos/transport-logistics.png";

const logos = {
  inapa: inapaLogo,
  logistics: logisticsLogo,
};

// Cross-link to the other main exhibition of Indonesia Automotive &
// Logistics Week, presented as a promo card with the other fair's official
// logo, facts and a prominent review button.
function GemCrossLink({ event }) {
  const { language } = useTranslation();
  const otherKey = event === "inapa" ? "logistics" : "inapa";
  const other = gemPages[otherKey];
  const otherMeta = gemEventMeta[otherKey];

  const content = {
    en: {
      label: "Concurrent Main Exhibition",
      description:
        "The second main exhibition of Indonesia Automotive & Logistics Week runs at the same time and venue. Explore its own co-located fairs, product groups, market figures and profiles.",
      cta: language === "tr" ? "Fuarı İncele" : "View Exhibition",
    },
    tr: {
      label: "Eş Zamanlı Ana Fuar",
      description:
        "Indonesia Automotive & Logistics Week'in ikinci ana fuarı aynı tarih ve mekânda düzenleniyor. Kendi eş zamanlı fuarlarını, ürün gruplarını, pazar verilerini ve profillerini inceleyin.",
      cta: "Fuarı İncele",
    },
  };

  const t = content[language];
  const logoSuffix = language === "tr" ? "logosu" : "logo";

  return (
    <section className="gem-crosslink section-spacing">
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {t.label}
          </p>
        </div>

        <article className="gem-crosslink-card">
          <div className="gem-crosslink-logo">
            <img
              src={logos[otherKey]}
              alt={`${other.name} ${logoSuffix}`}
              width="132"
              height="96"
              loading="lazy"
            />
          </div>

          <div className="gem-crosslink-body">
            <h2 lang="en">
              {other.name}
            </h2>

            <p className="gem-crosslink-tagline" lang="en">
              {otherMeta.tagline[language]}
            </p>

            <p className="gem-crosslink-meta">
              {other.edition[language]} · {gemEventFacts.dates[language]} · Jakarta International Expo
            </p>

            <p className="gem-crosslink-description">
              {t.description}
            </p>

            <div className="gem-crosslink-actions">
              <Link
                to={other.path}
                className="btn btn-primary"
              >
                {t.cta}
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default GemCrossLink;

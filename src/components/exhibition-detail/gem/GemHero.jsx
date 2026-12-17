import { Link } from "react-router-dom";

import { useTranslation } from "../../../hooks/useTranslation";

import {
  GEM_UMBRELLA,
  gemEventFacts,
} from "../../../data/gemIndonesia2027";

import inapaLogo from "../../../assets/exhibitions/gem/logos/inapa.png";
import logisticsLogo from "../../../assets/exhibitions/gem/logos/transport-logistics.png";
import inapaBanner from "../../../assets/exhibitions/gem/gem-inapa-2027-banner.webp";
import logisticsBanner from "../../../assets/exhibitions/gem/gem-logistics-2027-banner.webp";

// Official organizer artwork: logos and 2027 banners from the event sites
// (see the source manifest in gemIndonesia2027.js). Every fact that matters
// — event name, date, venue, organizer, edition — is also rendered as HTML
// so nothing depends on text embedded in the images.
const eventConfig = {
  inapa: {
    name: "INAPA 2027",
    path: "/exhibition-detail/inapa-2027",
    edition: gemEventFacts.inapaEdition,
    logo: inapaLogo,
    banner: inapaBanner,
    label: {
      en: "Automotive Industry Exhibition",
      tr: "Otomotiv Endüstrisi Fuarı",
    },
    tagline: {
      en: "Indonesia International Auto Parts, Accessories & Equip Exhibition",
      tr: "Indonesia International Auto Parts, Accessories & Equip Exhibition",
    },
    bannerAlt: {
      en: "Official INAPA 2027 banner: 26–28 May 2027, Jakarta International Expo, with INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia and Fastener & Hardware Indonesia",
      tr: "Resmi INAPA 2027 bannerı: 26–28 Mayıs 2027, Jakarta International Expo; INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia ve Fastener & Hardware Indonesia ile birlikte",
    },
  },
  logistics: {
    name: "Transport & Logistics Indonesia 2027",
    path: "/exhibition-detail/transport-logistics-indonesia-2027",
    edition: gemEventFacts.logisticsEdition,
    logo: logisticsLogo,
    banner: logisticsBanner,
    label: {
      en: "Transport & Logistics Exhibition",
      tr: "Taşımacılık ve Lojistik Fuarı",
    },
    tagline: {
      en: "International Transport, Logistics, Equipment and Services Exhibition",
      tr: "International Transport, Logistics, Equipment and Services Exhibition",
    },
    bannerAlt: {
      en: "Official 2027 banner of Indonesia Automotive & Logistics Week: 26–28 May 2027, Jakarta International Expo",
      tr: "Indonesia Automotive & Logistics Week resmi 2027 bannerı: 26–28 Mayıs 2027, Jakarta International Expo",
    },
  },
};

function GemHero({ event }) {
  const { language } = useTranslation();
  const config = eventConfig[event];

  const content = {
    en: {
      dateLabel: "Date",
      venueLabel: "Venue",
      organizerLabel: "Organizer",
      editionLabel: "Edition",
      cta: "Request Participation Information",
      scopeAnchor: "Explore the Sub-Fairs",
    },
    tr: {
      dateLabel: "Tarih",
      venueLabel: "Mekân",
      organizerLabel: "Organizatör",
      editionLabel: "Edisyon",
      cta: "Katılım Bilgisi Talep Edin",
      scopeAnchor: "Alt Fuarları İnceleyin",
    },
  };

  const t = content[language];

  return (
    <section className="exhibition-detail-hero">
      <div className="container">
        <div className="detail-hero-grid">
          <div className="detail-hero-content">
            <p className="section-label">
              {config.label[language]}
            </p>

            <div className="gem-hero-logo">
              <img
                src={config.logo}
                alt={`${config.name} ${language === "tr" ? "logosu" : "logo"}`}
                width="132"
                height="96"
                fetchPriority="high"
              />
            </div>

            <h1 lang="en">
              {config.name}
            </h1>

            <p className="detail-hero-description" lang="en">
              {config.tagline[language]}
            </p>

            <div className="detail-meta">
              <div>
                <strong>{t.dateLabel}</strong>
                <span>{gemEventFacts.dates[language]}</span>
              </div>

              <div>
                <strong>{t.venueLabel}</strong>
                <span>{gemEventFacts.venue}</span>
              </div>

              <div>
                <strong>{t.organizerLabel}</strong>
                <span>{gemEventFacts.organizer}</span>
              </div>

              <div>
                <strong>{t.editionLabel}</strong>
                <span lang="en">{config.edition}</span>
              </div>
            </div>

            <div className="detail-hero-actions gem-hero-actions">
              <Link
                to="/contact"
                className="btn btn-primary"
              >
                {t.cta}
              </Link>

              <a
                href="#fairs"
                className="btn btn-secondary"
              >
                {t.scopeAnchor}
              </a>
            </div>
          </div>

          <figure className="gem-hero-visual">
            <img
              src={config.banner}
              alt={config.bannerAlt[language]}
              width="1600"
              height="400"
              fetchPriority="high"
            />

            <figcaption className="gem-hero-caption">
              <span lang="en">{GEM_UMBRELLA}</span>
              <strong>Jakarta · 2027</strong>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default GemHero;

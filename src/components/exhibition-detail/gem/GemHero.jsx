import { Link } from "react-router-dom";

import { useTranslation } from "../../../hooks/useTranslation";

import {
  gemEventFacts,
  gemEventMeta,
} from "../../../data/gemIndonesia2027";

import inapaLogo from "../../../assets/exhibitions/gem/logos/inapa.png";
import logisticsLogo from "../../../assets/exhibitions/gem/logos/transport-logistics.png";
import inabikeLogo from "../../../assets/exhibitions/gem/logos/inabike.png";
import tyreLogo from "../../../assets/exhibitions/gem/logos/tyre-rubber.png";
import lubeLogo from "../../../assets/exhibitions/gem/logos/lube.png";
import evLogo from "../../../assets/exhibitions/gem/logos/ev-charging.png";
import fastenerLogo from "../../../assets/exhibitions/gem/logos/fastener-hardware.png";
import forkliftLogo from "../../../assets/exhibitions/gem/logos/forklift.png";
import conMineLogo from "../../../assets/exhibitions/gem/logos/con-mine.png";
import busTruckLogo from "../../../assets/exhibitions/gem/logos/bus-truck.png";
import coldchainLogo from "../../../assets/exhibitions/gem/logos/coldchain.png";
import karoseriLogo from "../../../assets/exhibitions/gem/logos/karoseri.png";

// Official organizer artwork: logos from the event sites (see the source
// manifest in gemIndonesia2027.js). The hero shows the main fair's logo on
// the left only; the right panel lays the other five sub-fair logos of the
// same event out as a 2 + 2 + 1 grid (last row centered), never the main
// fair's own logo. heroH (px) is the render height; all rows share the same
// height so the grid stays regular (source files are whitespace-trimmed so
// padded logos still carry equal visual weight).
const mainLogos = {
  inapa: inapaLogo,
  logistics: logisticsLogo,
};

const sideLogos = {
  inapa: [
    { name: "INABIKE 2027", src: inabikeLogo, width: 509, height: 316 },
    {
      name: "Tyre & Rubber Indonesia 2027",
      src: tyreLogo,
      width: 1080,
      height: 353,
    },
    { name: "Lube Indonesia 2027", src: lubeLogo, width: 681, height: 307 },
    {
      name: "EV & Charging Indonesia 2027",
      src: evLogo,
      width: 1080,
      height: 518,
    },
    {
      name: "Fastener & Hardware Indonesia 2027",
      src: fastenerLogo,
      width: 1080,
      height: 358,
    },
  ],
  logistics: [
    {
      name: "Forklift Indonesia 2027",
      src: forkliftLogo,
      width: 842,
      height: 404,
    },
    { name: "CON-MINE 2027", src: conMineLogo, width: 1080, height: 646 },
    {
      name: "BusTruck Southeast Asia 2027",
      src: busTruckLogo,
      width: 1080,
      height: 382,
    },
    {
      name: "ColdChain & Logistics Indonesia 2027",
      src: coldchainLogo,
      width: 1080,
      height: 406,
    },
    {
      name: "Karoseri Indonesia 2027",
      src: karoseriLogo,
      width: 1920,
      height: 607,
    },
  ],
};

function GemHero({ event }) {
  const { language } = useTranslation();
  const config = gemEventMeta[event];
  const logoSuffix = language === "tr" ? "logosu" : "logo";

  const content = {
    en: {
      dateLabel: "Date",
      venueLabel: "Venue",
      organizerLabel: "Organizer",
      editionLabel: "Edition",
      cta: "Request Participation Information",
      scopeAnchor: "Explore the Co-Located Fairs",
      ctaHref: `/contact?fair=${encodeURIComponent(config.name)}`,
      sideLabel: "Co-Located Exhibitions",
    },
    tr: {
      dateLabel: "Tarih",
      venueLabel: "Mekân",
      organizerLabel: "Organizatör",
      editionLabel: "Edisyon",
      cta: "Katılım Bilgisi Talep Edin",
      scopeAnchor: "Eş Zamanlı Fuarları İnceleyin",
      ctaHref: `/contact?fair=${encodeURIComponent(config.name)}`,
      sideLabel: "Eş Zamanlı Fuarlar",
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
                src={mainLogos[event]}
                alt={`${config.name} ${logoSuffix}`}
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
                <span>{config.edition[language]}</span>
              </div>
            </div>

            <div className="detail-hero-actions gem-hero-actions">
              <Link
                to={t.ctaHref}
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

          <figure className="gem-hero-logos">
            <figcaption className="gem-hero-logos-label">
              {t.sideLabel}
            </figcaption>

            <ul className="gem-hero-logos-list">
              {sideLogos[event].map((logo) => (
                <li
                  key={logo.name}
                  style={{ "--logo-h": `${logo.heroH ?? 110}px` }}
                >
                  <img
                    src={logo.src}
                    alt={`${logo.name} ${logoSuffix}`}
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default GemHero;

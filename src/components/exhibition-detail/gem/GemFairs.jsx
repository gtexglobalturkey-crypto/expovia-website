import { Link } from "react-router-dom";

import { useTranslation } from "../../../hooks/useTranslation";

import {
  gemInapaFairs,
  gemLogisticsFairs,
} from "../../../data/gemIndonesia2027";

import inapaLogo from "../../../assets/exhibitions/gem/logos/inapa.png";
import inabikeLogo from "../../../assets/exhibitions/gem/logos/inabike.png";
import tyreLogo from "../../../assets/exhibitions/gem/logos/tyre-rubber.png";
import lubeLogo from "../../../assets/exhibitions/gem/logos/lube.png";
import evLogo from "../../../assets/exhibitions/gem/logos/ev-charging.png";
import fastenerLogo from "../../../assets/exhibitions/gem/logos/fastener-hardware.png";
import logisticsLogo from "../../../assets/exhibitions/gem/logos/transport-logistics.png";
import forkliftLogo from "../../../assets/exhibitions/gem/logos/forklift.png";
import conMineLogo from "../../../assets/exhibitions/gem/logos/con-mine.png";
import busTruckLogo from "../../../assets/exhibitions/gem/logos/bus-truck.png";
import coldchainLogo from "../../../assets/exhibitions/gem/logos/coldchain.png";
import karoseriLogo from "../../../assets/exhibitions/gem/logos/karoseri.png";

// Official organizer logos, keyed by the sub-fair ids in
// gemIndonesia2027.js. Width/height preserve each file's aspect ratio;
// logos are stored unaltered.
const fairLogos = {
  inapa: { src: inapaLogo, width: 1080, height: 836 },
  inabike: { src: inabikeLogo, width: 512, height: 512 },
  "tyre-rubber": { src: tyreLogo, width: 1080, height: 353 },
  lube: { src: lubeLogo, width: 681, height: 307 },
  "ev-charging": { src: evLogo, width: 1080, height: 518 },
  "fastener-hardware": { src: fastenerLogo, width: 1080, height: 358 },
  logistics: { src: logisticsLogo, width: 372, height: 267 },
  forklift: { src: forkliftLogo, width: 842, height: 404 },
  "con-mine": { src: conMineLogo, width: 1080, height: 646 },
  "bus-truck": { src: busTruckLogo, width: 1080, height: 382 },
  coldchain: { src: coldchainLogo, width: 1080, height: 406 },
  karoseri: { src: karoseriLogo, width: 1920, height: 607 },
};

// Branded horizontal sub-fair sections with in-page anchors. No separate
// pages are created for the sub-fairs — each card anchors here on the main
// page, and each card carries its own VIAFA inquiry link.
function GemFairs({ event }) {
  const { language } = useTranslation();
  const fairs =
    event === "inapa" ? gemInapaFairs[language] : gemLogisticsFairs[language];
  const logoSuffix = language === "tr" ? "logosu" : "logo";

  const content = {
    en: {
      label: "Co-Located Sub-Fairs",
      title: "The Sub-Fairs of the Platform",
      description:
        "Each sub-fair covers its own industry and has its own identity — explore the ones relevant to your products. All shows run at the same time and venue, so one visit covers them all.",
      navLabel: "Sub-fairs",
      productsLabel: "Main Products & Technologies",
      exhibitorsLabel: "Who Should Exhibit",
      buyersLabel: "Target Buyers",
      advantagesLabel: "Why Join This Fair",
      inquiry: "Inquiry for This Fair",
    },
    tr: {
      label: "Eş Zamanlı Alt Fuarlar",
      title: "Platformun Alt Fuarları",
      description:
        "Her alt fuar kendi endüstrisini ve kendi kimliğini kapsar — ürünlerinizle ilgili olanları inceleyin. Tüm fuarlar aynı tarih ve mekânda düzenlenir; tek ziyaret hepsini kapsar.",
      navLabel: "Alt fuarlar",
      productsLabel: "Başlıca Ürün ve Teknolojiler",
      exhibitorsLabel: "Kimler Katılmalı",
      buyersLabel: "Hedef Alıcılar",
      advantagesLabel: "Bu Fuarın Ticari Avantajları",
      inquiry: "Bu Fuar İçin Bilgi Talebi",
    },
  };

  const t = content[language];

  return (
    <section
      id="fairs"
      className="exhibition-products gem-fairs section-spacing"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {t.label}
          </p>

          <h2>{t.title}</h2>

          <p>{t.description}</p>
        </div>

        <nav
          className="gem-fair-nav"
          aria-label={t.navLabel}
        >
          {fairs.map((fair) => (
            <a
              key={fair.id}
              href={`#${fair.id}`}
              lang="en"
            >
              {fair.name}
            </a>
          ))}
        </nav>

        <div className="gem-fair-list">
          {fairs.map((fair) => {
            const inquiryHref = `/contact?fair=${encodeURIComponent(fair.name)}`;

            return (
              <article
                key={fair.id}
                id={fair.id}
                className="gem-fair-card"
              >
                <div className="gem-fair-logo-panel">
                  <img
                    src={fairLogos[fair.id].src}
                    alt={`${fair.name} ${logoSuffix}`}
                    width={fairLogos[fair.id].width}
                    height={fairLogos[fair.id].height}
                    loading="lazy"
                  />
                </div>

                <div className="gem-fair-body">
                  <h3 lang="en">
                    {fair.name}
                  </h3>

                  <p className="gem-fair-sector">
                    {fair.sector}
                  </p>

                  <p className="gem-fair-intro">
                    {fair.intro}
                  </p>

                  <div className="gem-fair-detail">
                    <h4>{t.productsLabel}</h4>

                    <ul className="gem-fair-chips">
                      {fair.products.map((product) => (
                        <li key={product}>
                          {product}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="gem-fair-columns">
                    <div className="gem-fair-detail">
                      <h4>{t.exhibitorsLabel}</h4>

                      <ul className="gem-fair-points">
                        {fair.exhibitors.map((item) => (
                          <li key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="gem-fair-detail">
                      <h4>{t.buyersLabel}</h4>

                      <ul className="gem-fair-points">
                        {fair.buyers.map((item) => (
                          <li key={item}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="gem-fair-detail">
                    <h4>{t.advantagesLabel}</h4>

                    <ul className="gem-fair-points">
                      {fair.advantages.map((item) => (
                        <li key={item}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="gem-fair-actions">
                    <Link
                      to={inquiryHref}
                      className="btn btn-secondary"
                    >
                      {t.inquiry}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default GemFairs;

import { useTranslation } from "../../../hooks/useTranslation";

import { gemMarket } from "../../../data/gemIndonesia2027";

// Indonesia market section. Qualitative points grounded in the
// organizers' published market framing; no statistics.
function GemMarket({ event }) {
  const { language } = useTranslation();
  const t = gemMarket[event][language];

  return (
    <section className="gem-market section-spacing">
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {language === "tr" ? "Pazar" : "Market"}
          </p>

          <h2>{t.title}</h2>
        </div>

        <div className="gem-market-grid">
          {t.points.map((point, index) => (
            <article
              key={point.title}
              className="overview-card"
            >
              <span className="overview-card-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3>{point.title}</h3>

                <p>{point.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GemMarket;

import { useTranslation } from "../../../hooks/useTranslation";

import { gemMarket } from "../../../data/gemIndonesia2027";

// Indonesia market section. Every figure is verified, dated and sourced in
// plain text (see the source manifest in gemIndonesia2027.js); each stat is
// tied to a commercial opportunity. No sales or investment outcomes are
// promised.
function GemMarket({ event }) {
  const { language } = useTranslation();
  const t = gemMarket[event][language];

  const content = {
    en: {
      label: "Market",
      opportunitiesTitle: "What This Means for Exhibitors",
    },
    tr: {
      label: "Pazar",
      opportunitiesTitle: "Bunun Katılımcılar İçin Anlamı",
    },
  };

  const c = content[language];

  return (
    <section
      id="market"
      className="gem-market section-spacing"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {c.label}
          </p>

          <h2>{t.title}</h2>

          <p>{t.lead}</p>
        </div>

        <div className="gem-market-stats">
          {t.stats.map((stat) => (
            <article
              key={stat.label}
              className="gem-market-stat"
            >
              <span className="gem-market-value">
                {stat.value}
              </span>

              <span className="gem-market-label">
                {stat.label}
              </span>

              <span className="gem-market-source">
                {stat.source}
              </span>
            </article>
          ))}
        </div>

        <div className="gem-market-opportunities">
          <h3>{c.opportunitiesTitle}</h3>

          <ul>
            {t.opportunities.map((item) => (
              <li key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default GemMarket;

import { useTranslation } from "../../../hooks/useTranslation";

import { gemMarket } from "../../../data/gemIndonesia2027";

// Line icons (24x24, stroke = currentColor) matched to each verified stat
// by position. The stats themselves are never altered here — figures,
// labels and sources live verbatim in gemIndonesia2027.js.
const STAT_ICONS = {
  inapa: ["truck", "bike", "bar-chart", "globe", "zap"],
  logistics: ["percent", "container", "warehouse", "tool", "snowflake"],
};

const ICON_PATHS = {
  truck: (
    <>
      <rect
        x="1"
        y="4"
        width="14"
        height="12"
        rx="1"
      />
      <polygon points="15 8 19.5 8 23 11.5 23 16 15 16 15 8" />
      <circle
        cx="6"
        cy="19"
        r="2"
      />
      <circle
        cx="18.5"
        cy="19"
        r="2"
      />
    </>
  ),
  bike: (
    <>
      <circle
        cx="5.5"
        cy="17"
        r="3.5"
      />
      <circle
        cx="18.5"
        cy="17"
        r="3.5"
      />
      <path d="M6 17 10.5 7h3.5M10.5 7l4 10M14 9h4.5" />
    </>
  ),
  "bar-chart": (
    <>
      <line
        x1="6"
        y1="20"
        x2="6"
        y2="14"
      />
      <line
        x1="12"
        y1="20"
        x2="12"
        y2="8"
      />
      <line
        x1="18"
        y1="20"
        x2="18"
        y2="4"
      />
      <line
        x1="3"
        y1="20"
        x2="21"
        y2="20"
      />
    </>
  ),
  globe: (
    <>
      <circle
        cx="12"
        cy="12"
        r="9"
      />
      <path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
    </>
  ),
  zap: (
    <polygon points="13 2 4 14 11.5 14 11 22 20 10 12.5 10 13 2" />
  ),
  percent: (
    <>
      <line
        x1="19"
        y1="5"
        x2="5"
        y2="19"
      />
      <circle
        cx="6.8"
        cy="6.8"
        r="2.6"
      />
      <circle
        cx="17.2"
        cy="17.2"
        r="2.6"
      />
    </>
  ),
  container: (
    <>
      <path d="M21 16V8l-9-5-9 5v8l9 5 9-5z" />
      <path d="M3.3 7.9 12 12.9l8.7-5M12 21.9V12.9" />
    </>
  ),
  warehouse: (
    <>
      <path d="M3 21V8.5L12 3l9 5.5V21" />
      <path d="M7.5 21v-7.5h9V21" />
      <line
        x1="3"
        y1="21"
        x2="21"
        y2="21"
      />
    </>
  ),
  tool: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  snowflake: (
    <>
      <line
        x1="12"
        y1="2"
        x2="12"
        y2="22"
      />
      <line
        x1="3.3"
        y1="7"
        x2="20.7"
        y2="17"
      />
      <line
        x1="20.7"
        y1="7"
        x2="3.3"
        y2="17"
      />
    </>
  ),
};

function StatIcon({ name }) {
  return (
    <svg
      className="gem-market-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

// Indonesia market section. Every figure is verified, dated and sourced in
// plain text (see the source manifest in gemIndonesia2027.js); each stat is
// tied to a commercial opportunity. No sales or investment outcomes are
// promised.
function GemMarket({ event }) {
  const { language } = useTranslation();
  const t = gemMarket[event][language];
  const icons = STAT_ICONS[event];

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
          {t.stats.map((stat, index) => (
            <article
              key={stat.label}
              className="gem-market-stat"
            >
              <span className="gem-market-icon-badge">
                <StatIcon name={icons[index]} />
              </span>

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
                <svg
                  className="gem-market-check"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default GemMarket;

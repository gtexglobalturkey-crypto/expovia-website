import { Link } from "react-router-dom";

import { sectors } from "../../data/sectors";
import { useTranslation } from "../../hooks/useTranslation";

function IndustriesGrid() {
  const { language } = useTranslation();

  return (
    <section
      id="industries-grid"
      className="industries-grid-section"
    >
      <div className="container">
        <div className="industries-grid">
          {sectors.map((sector) => (
            <Link
              to={`/industries/${sector.slug}`}
              className="industry-card"
              key={sector.slug}
            >
              <div className="industry-card-top">
                <span className="industry-card-number">
                  {sector.number}
                </span>

                <span
                  className="industry-card-arrow"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </div>

              <div className="industry-card-content">
                <h3>{sector.title[language]}</h3>

                <p>{sector.card[language]}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default IndustriesGrid;

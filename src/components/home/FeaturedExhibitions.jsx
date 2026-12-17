import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Car,
  Cpu,
  Factory,
  HardHat,
  Pickaxe,
  ShieldCheck,
  Truck,
  Wheat,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

import { sectors } from "../../data/sectors";
import { useTranslation } from "../../hooks/useTranslation";
import "./FeaturedExhibitions.css";

const sectorIcons = {
  car: Car,
  pickaxe: Pickaxe,
  hardhat: HardHat,
  zap: Zap,
  wheat: Wheat,
  factory: Factory,
  truck: Truck,
  shield: ShieldCheck,
  cpu: Cpu,
  briefcase: Briefcase,
};

function FeaturedExhibitions() {
  const { language } = useTranslation();
  const sectorsRef = useRef(null);
  const [sectorsVisible, setSectorsVisible] = useState(false);

  useEffect(() => {
    const node = sectorsRef.current;

    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectorsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const content = {
    en: {
      eyebrow: "Exhibition Portfolio",
      title: "International Exhibition Portfolio",
      description:
        "VIAFA is building its international exhibition portfolio and establishing partnerships with international exhibition organizers across these strategic sectors.",
    },

    tr: {
      eyebrow: "Fuar Portföyü",
      title: "Uluslararası Fuar Portföyü",
      description:
        "VIAFA, bu stratejik sektörlerde uluslararası fuar portföyünü oluşturmakta ve fuar organizatörleriyle iş birlikleri kurmaktadır.",
    },
  };

  const t = content[language];

  return (
    <section
      id="exhibitions"
      className="home-featured-exhibitions"
    >
      <div className="container">
        <div className="home-featured-exhibitions__heading">
          <div className="home-featured-exhibitions__heading-content">
            <div className="home-featured-exhibitions__eyebrow">
              <span />
              <p>{t.eyebrow}</p>
            </div>

            <h2>{t.title}</h2>
          </div>

          <div className="home-featured-exhibitions__intro">
            <p>{t.description}</p>
          </div>
        </div>

        <div
          ref={sectorsRef}
          className={`home-featured-exhibitions__sectors ${
            sectorsVisible ? "is-visible" : ""
          }`}
        >
          {sectors.map((sector) => {
            const Icon = sectorIcons[sector.icon] ?? Factory;

            return (
              <Link
                key={sector.slug}
                to={`/industries/${sector.slug}`}
                className="home-featured-exhibitions__sector-card"
              >
                <div className="home-featured-exhibitions__sector-icon">
                  <Icon
                    size={22}
                    strokeWidth={1.7}
                  />
                </div>

                <h3>{sector.title[language]}</h3>

                <p>{sector.card[language]}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedExhibitions;

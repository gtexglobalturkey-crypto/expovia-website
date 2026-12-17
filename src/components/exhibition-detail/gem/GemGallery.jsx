import { useTranslation } from "../../../hooks/useTranslation";

import inapaBanner from "../../../assets/exhibitions/gem/gem-inapa-2027-banner.webp";
import logisticsBanner from "../../../assets/exhibitions/gem/gem-logistics-2027-banner.webp";

// Official fair visuals. Only the two organizer-published 2027 banners
// are verified as current official imagery; no third-party photos are
// used (see the source manifest in gemIndonesia2027.js).
const galleryImages = {
  inapa: [
    {
      src: inapaBanner,
      width: 1600,
      height: 400,
      caption: {
        en: "Official INAPA 2027 banner — INAPA, INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia and Fastener & Hardware Indonesia",
        tr: "Resmi INAPA 2027 bannerı — INAPA, INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia ve Fastener & Hardware Indonesia",
      },
    },
    {
      src: logisticsBanner,
      width: 1600,
      height: 400,
      caption: {
        en: "Official Indonesia Automotive & Logistics Week 2027 banner",
        tr: "Resmi Indonesia Automotive & Logistics Week 2027 bannerı",
      },
    },
  ],
  logistics: [
    {
      src: logisticsBanner,
      width: 1600,
      height: 400,
      caption: {
        en: "Official Indonesia Automotive & Logistics Week 2027 banner — Transport & Logistics Indonesia, Forklift Indonesia, CON-MINE, BusTruck Southeast Asia, ColdChain & Logistics Indonesia and Karoseri Indonesia",
        tr: "Resmi Indonesia Automotive & Logistics Week 2027 bannerı — Transport & Logistics Indonesia, Forklift Indonesia, CON-MINE, BusTruck Southeast Asia, ColdChain & Logistics Indonesia ve Karoseri Indonesia",
      },
    },
    {
      src: inapaBanner,
      width: 1600,
      height: 400,
      caption: {
        en: "Official INAPA 2027 banner of the concurrent automotive platform",
        tr: "Eş zamanlı otomotiv platformunun resmi INAPA 2027 bannerı",
      },
    },
  ],
};

function GemGallery({ event }) {
  const { language } = useTranslation();

  const content = {
    en: {
      label: "Gallery",
      title: "Official Event Visuals",
    },
    tr: {
      label: "Galeri",
      title: "Resmi Etkinlik Görselleri",
    },
  };

  const t = content[language];

  return (
    <section className="gem-gallery section-spacing">
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {t.label}
          </p>

          <h2>{t.title}</h2>
        </div>

        <div className="gem-gallery-grid">
          {galleryImages[event].map((image) => (
            <figure
              key={image.src}
              className="gem-gallery-item"
            >
              <img
                src={image.src}
                alt={image.caption[language]}
                width={image.width}
                height={image.height}
                loading="lazy"
              />

              <figcaption>
                {image.caption[language]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GemGallery;

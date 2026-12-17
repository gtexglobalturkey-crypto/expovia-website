import { Link } from "react-router-dom";

import { useTranslation } from "../../hooks/useTranslation";

import securexImage from "../../assets/exhibitions/securex/securex-2027-hero.webp";
import gemInapaImage from "../../assets/exhibitions/gem/gem-inapa-2027-banner.webp";
import gemLogisticsImage from "../../assets/exhibitions/gem/gem-logistics-2027-banner.webp";

import { SECUREX_PATH } from "../../data/securexSouthAfrica2027";
import {
  CONTECH_IMAGES,
  CONTECH_PATH,
  CONTECH_VENUE,
} from "../../data/contechVietnam2027";
import {
  GEM_INAPA_PATH,
  GEM_LOGISTICS_PATH,
} from "../../data/gemIndonesia2027";

// Portfolio cards, ordered by the fairs' start dates.
function FeaturedExhibitions() {
  const { language } = useTranslation();

  const content = {
    en: {
      description:
        "The international exhibition VIAFA is currently representing for participation from Türkiye.",
      opportunityDescription:
        "An additional exhibition opportunity for companies from Türkiye. Contact VIAFA to discuss participation.",
      salesAgentDescription:
        "VIAFA is the Türkiye Sales Agent for this exhibition.",
      country: "Country",
      city: "City",
      date: "Date",
      organizer: "Organizer",
      button: "View Exhibition",

      exhibitions: [
        {
          id: 4,
          path: GEM_INAPA_PATH,
          image: gemInapaImage,
          imageAlt:
            "INAPA 2027 official banner: Indonesia International Auto Parts, Accessories & Equip Exhibition, 26–28 May 2027, Jakarta International Expo",
          name: "INAPA 2027",
          country: "Indonesia",
          city: "Jakarta",
          date: "26–28 May 2027",
          industry: "Automotive & Aftermarket",
          organizer: "GEM Indonesia",
          description:
            "Indonesia International Auto Parts, Accessories & Equip Exhibition, co-located with INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia and Fastener & Hardware Indonesia.",
        },
        {
          id: 5,
          path: GEM_LOGISTICS_PATH,
          image: gemLogisticsImage,
          imageAlt:
            "Transport & Logistics Indonesia 2027 official banner: international transport, logistics, equipment and services exhibition, 26–28 May 2027, Jakarta International Expo",
          name: "Transport & Logistics Indonesia 2027",
          country: "Indonesia",
          city: "Jakarta",
          date: "26–28 May 2027",
          industry: "Transport & Logistics",
          organizer: "GEM Indonesia",
          description:
            "International transport, logistics, equipment and services exhibition, co-located with Forklift Indonesia, CON-MINE, BusTruck Southeast Asia, ColdChain & Logistics Indonesia and Karoseri Indonesia.",
        },
        {
          id: 2,
          path: SECUREX_PATH,
          image: securexImage,
          imageLockup: true,
          imageAlt:
            "Securex South Africa 2027 integrated exhibition platform in Johannesburg: Securex South Africa, A-OSH Expo, Facilities Management Expo and Firexpo",
          name: "Securex South Africa 2027",
          country: "South Africa",
          city: "Johannesburg",
          date: "1–3 June 2027",
          industry: "Security & Safety",
          organizer: "Montgomery Group Africa",
          description:
            "Four co-located shows in one venue, covering security technology, occupational health & safety, facilities management and fire protection.",
        },
        {
          id: 3,
          path: CONTECH_PATH,
          salesAgent: true,
          image: CONTECH_IMAGES.card,
          imagePoster: true,
          fallbackKicker: "Hanoi · 2027",
          fallbackTitle: CONTECH_VENUE,
          name: "CONTECH Vietnam 2027",
          country: "Vietnam",
          city: "Hanoi",
          date: "17–19 August 2027",
          industry: "Construction & Infrastructure",
          organizer: "HADIFA",
          description:
            "Machinery, equipment, technologies, vehicles and materials for construction, mining and transport infrastructure.",
        },
      ],
    },

    tr: {
      description:
        "VIAFA'nın Türkiye'den katılım için temsilciliğini yürüttüğü uluslararası fuar.",
      opportunityDescription:
        "Türkiye'den firmalar için ek bir fuar fırsatı. Katılım için VIAFA ile iletişime geçebilirsiniz.",
      salesAgentDescription:
        "VIAFA, bu fuarın Türkiye Satış Temsilcisidir.",

      country: "Ülke",
      city: "Şehir",
      date: "Tarih",
      organizer: "Organizatör",
      button: "Fuarı İncele",

      exhibitions: [
        {
          id: 4,
          path: GEM_INAPA_PATH,
          image: gemInapaImage,
          imageAlt:
            "INAPA 2027 resmi banner'ı: Indonesia International Auto Parts, Accessories & Equip Exhibition, 26–28 Mayıs 2027, Jakarta International Expo",
          name: "INAPA 2027",
          country: "Endonezya",
          city: "Cakarta",
          date: "26–28 Mayıs 2027",
          industry: "Otomotiv ve Yan Sanayi",
          organizer: "GEM Indonesia",
          description:
            "Indonesia Automotive & Logistics Week kapsamında INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia ve Fastener & Hardware Indonesia ile eş zamanlı düzenlenen uluslararası otomotiv parça, aksesuar ve ekipman fuarı.",
        },
        {
          id: 5,
          path: GEM_LOGISTICS_PATH,
          image: gemLogisticsImage,
          imageAlt:
            "Transport & Logistics Indonesia 2027 resmi banner'ı: uluslararası taşımacılık, lojistik, ekipman ve hizmetler fuarı, 26–28 Mayıs 2027, Jakarta International Expo",
          name: "Transport & Logistics Indonesia 2027",
          country: "Endonezya",
          city: "Cakarta",
          date: "26–28 Mayıs 2027",
          industry: "Taşımacılık ve Lojistik",
          organizer: "GEM Indonesia",
          description:
            "Indonesia Automotive & Logistics Week kapsamında Forklift Indonesia, CON-MINE, BusTruck Southeast Asia, ColdChain & Logistics Indonesia ve Karoseri Indonesia ile eş zamanlı düzenlenen uluslararası taşımacılık, lojistik, ekipman ve hizmetler fuarı.",
        },
        {
          id: 2,
          path: SECUREX_PATH,
          image: securexImage,
          imageLockup: true,
          imageAlt:
            "Johannesburg'da düzenlenen Securex South Africa 2027 entegre fuar platformu: Securex South Africa, A-OSH Expo, Facilities Management Expo ve Firexpo",
          name: "Securex South Africa 2027",
          country: "Güney Afrika",
          city: "Johannesburg",
          date: "1–3 Haziran 2027",
          industry: "Güvenlik ve İş Güvenliği",
          organizer: "Montgomery Group Africa",
          description:
            "Güvenlik teknolojileri, iş sağlığı ve güvenliği, tesis yönetimi ve yangın güvenliği alanlarını aynı mekânda buluşturan dört fuar.",
        },
        {
          id: 3,
          path: CONTECH_PATH,
          salesAgent: true,
          image: CONTECH_IMAGES.card,
          imagePoster: true,
          fallbackKicker: "Hanoi · 2027",
          fallbackTitle: CONTECH_VENUE,
          name: "CONTECH Vietnam 2027",
          country: "Vietnam",
          city: "Hanoi",
          date: "17–19 Ağustos 2027",
          industry: "İnşaat ve Altyapı",
          organizer: "HADIFA",
          description:
            "İnşaat, madencilik ve ulaştırma altyapısına yönelik makine, ekipman, teknoloji, araç ve malzemeler.",
        },
      ],
    },
  };

  const t = content[language];

  const renderCard = (exhibition) => (
    <article
      key={exhibition.id}
      className="exhibition-card featured"
    >
      <div
        className={`exhibition-image${
          exhibition.imageLockup ? " exhibition-image--lockup" : ""
        }${exhibition.imagePoster ? " exhibition-image--poster" : ""}${
          exhibition.image ? "" : " exhibition-image--text"
        }`}
      >
        {exhibition.image ? (
          <img
            src={exhibition.image}
            alt={exhibition.imageAlt ?? exhibition.name}
          />
        ) : (
          // Text-first stand-in for a card without an image.
          <div
            className="exhibition-image-fallback"
            aria-hidden="true"
          >
            <span>{exhibition.fallbackKicker}</span>
            <strong>{exhibition.fallbackTitle}</strong>
          </div>
        )}

        <span className="industry-tag">
          {exhibition.industry}
        </span>
      </div>

      <div className="exhibition-content">
        <h3>{exhibition.name}</h3>

        <p className="exhibition-description">
          {exhibition.description}
        </p>

        <ul className="exhibition-meta">
          <li>
            <strong>{t.country}</strong>
            <span>{exhibition.country}</span>
          </li>

          <li>
            <strong>{t.city}</strong>
            <span>{exhibition.city}</span>
          </li>

          <li>
            <strong>{t.date}</strong>
            <span>{exhibition.date}</span>
          </li>

          <li>
            <strong>{t.organizer}</strong>
            <span>{exhibition.organizer}</span>
          </li>
        </ul>

        <Link
          to={exhibition.path}
          className="view-exhibition-btn"
        >
          {t.button}
        </Link>
      </div>
    </article>
  );

  return (
    <section className="featured-exhibitions section-spacing">
      <div className="container">
        <div className="featured-exhibitions-grid featured-exhibitions-grid--groups">
          {t.exhibitions.map((exhibition) => (
            <div
              key={exhibition.id}
              className="featured-exhibitions-group"
            >
              <p className="featured-exhibitions-intro">
                {exhibition.representationConfirmed
                  ? t.description
                  : exhibition.salesAgent
                    ? t.salesAgentDescription
                    : t.opportunityDescription}
              </p>

              {renderCard(exhibition)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedExhibitions;

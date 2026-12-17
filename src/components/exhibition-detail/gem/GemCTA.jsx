import { Link } from "react-router-dom";

import { useTranslation } from "../../../hooks/useTranslation";

import { gemEventMeta } from "../../../data/gemIndonesia2027";

import inapaWhiteLogo from "../../../assets/exhibitions/gem/logos/inapa-white.png";
import logisticsLogo from "../../../assets/exhibitions/gem/logos/transport-logistics.png";

const ctaLogos = {
  inapa: { src: inapaWhiteLogo, width: 84, height: 64, name: "INAPA" },
  logistics: {
    src: logisticsLogo,
    width: 96,
    height: 69,
    name: "Transport & Logistics Indonesia",
  },
};

// Participation & information request. Same structure and contact
// mechanism (/contact) as the other exhibition pages; the fair name is
// passed to the contact form. No prices, no stand rates, and no hall-plan
// or brochure downloads are published — those areas stay offline until the
// documents are approved.
function GemCTA({ event }) {
  const { language } = useTranslation();
  const config = gemEventMeta[event];
  const ctaLogo = ctaLogos[event];

  const content = {
    en: {
      label: "Participation & Information Request",
      title: event === "inapa"
        ? "Interested in INAPA 2027?"
        : "Interested in Transport & Logistics Indonesia 2027?",
      description:
        "Companies from Türkiye interested in exhibiting at Indonesia Automotive & Logistics Week are welcome to contact VIAFA to discuss their products, target sector and the co-located fairs relevant to them.",
      benefits: [
        "Participation Guidance",
        "Sector & Fair Fit Assessment",
        "Pre-Exhibition Guidance",
      ],
      primary: "Contact VIAFA",
      note: "Stand options, hall plans and brochures are shared privately during the inquiry process.",
    },
    tr: {
      label: "Katılım ve Bilgi Talebi",
      title: event === "inapa"
        ? "INAPA 2027 ile mi ilgileniyorsunuz?"
        : "Transport & Logistics Indonesia 2027 ile mi ilgileniyorsunuz?",
      description:
        "Indonesia Automotive & Logistics Week'e katılmayı düşünen Türkiye'deki firmalar; ürünlerini, hedef sektörlerini ve kendileriyle ilgili eş zamanlı fuarları görüşmek üzere VIAFA ile iletişime geçebilir.",
      benefits: [
        "Katılım Danışmanlığı",
        "Sektör ve Fuar Uygunluk Değerlendirmesi",
        "Fuar Öncesi Yönlendirme",
      ],
      primary: "VIAFA ile İletişime Geçin",
      note: "Stant seçenekleri, hol planları ve broşürler talep sürecinde özel olarak paylaşılır.",
    },
  };

  const t = content[language];
  const contactHref = `/contact?fair=${encodeURIComponent(config.name)}`;

  return (
    <section className="exhibition-detail-cta section-spacing">
      <div className="container">
        <div className="cta-card">
          <div
            className={`gem-cta-brand${
              event === "inapa" ? " gem-cta-brand--dark" : ""
            }`}
          >
            <img
              src={ctaLogo.src}
              alt={`${ctaLogo.name} ${language === "tr" ? "logosu" : "logo"}`}
              width={ctaLogo.width}
              height={ctaLogo.height}
              loading="lazy"
            />
          </div>

          <p className="section-label">
            {t.label}
          </p>

          <h2>{t.title}</h2>

          <p className="cta-description">
            {t.description}
          </p>

          <div className="cta-benefits">
            {t.benefits.map((benefit) => (
              <span key={benefit}>
                ✓ {benefit}
              </span>
            ))}
          </div>

          <div className="cta-actions">
            <Link
              to={contactHref}
              className="btn btn-primary"
            >
              {t.primary}
            </Link>
          </div>

          <p className="gem-cta-note">
            {t.note}
          </p>
        </div>
      </div>
    </section>
  );
}

export default GemCTA;

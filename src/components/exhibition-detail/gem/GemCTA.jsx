import { Link } from "react-router-dom";

import { useTranslation } from "../../../hooks/useTranslation";

import inapaWhiteLogo from "../../../assets/exhibitions/gem/logos/inapa-white.png";
import logisticsLogo from "../../../assets/exhibitions/gem/logos/transport-logistics.png";

// Participation & information request. Same structure and contact
// mechanism (/contact) as the other exhibition pages. No prices, no
// stand rates, and no hall-plan or brochure downloads are published —
// those areas stay offline until the documents are approved.
function GemCTA({ event }) {
  const { language } = useTranslation();

  const content = {
    en: {
      label: "Participation & Information Request",
      title:
        event === "inapa"
          ? "Interested in INAPA 2027?"
          : "Interested in Transport & Logistics Indonesia 2027?",
      description:
        "Companies from Türkiye interested in exhibiting at Indonesia Automotive & Logistics Week are welcome to contact VIAFA to discuss their products, target sector and the sub-fairs relevant to them.",
      benefits: [
        "Participation Guidance",
        "Sector & Sub-Fair Fit Assessment",
        "Pre-Exhibition Guidance",
      ],
      primary: "Contact VIAFA",
      note: "Stand options, hall plans and brochures are shared privately during the inquiry process.",
    },
    tr: {
      label: "Katılım ve Bilgi Talebi",
      title:
        event === "inapa"
          ? "INAPA 2027 ile mi ilgileniyorsunuz?"
          : "Transport & Logistics Indonesia 2027 ile mi ilgileniyorsunuz?",
      description:
        "Indonesia Automotive & Logistics Week'e katılmayı düşünen Türkiye'deki firmalar; ürünlerini, hedef sektörlerini ve kendileriyle ilgili alt fuarları görüşmek üzere VIAFA ile iletişime geçebilir.",
      benefits: [
        "Katılım Danışmanlığı",
        "Sektör ve Alt Fuar Uygunluk Değerlendirmesi",
        "Fuar Öncesi Yönlendirme",
      ],
      primary: "VIAFA ile İletişime Geçin",
      note: "Stant seçenekleri, hol planları ve broşürler talep sürecinde özel olarak paylaşılır.",
    },
  };

  const t = content[language];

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
              src={event === "inapa" ? inapaWhiteLogo : logisticsLogo}
              alt={`${event === "inapa" ? "INAPA" : "Transport & Logistics Indonesia"} ${
                language === "tr" ? "logosu" : "logo"
              }`}
              width={event === "inapa" ? 84 : 96}
              height={event === "inapa" ? 64 : 69}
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
              to="/contact"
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

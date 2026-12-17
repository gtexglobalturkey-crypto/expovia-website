import { useTranslation } from "../../../hooks/useTranslation";

import {
  GEM_UMBRELLA,
  gemEventFacts,
} from "../../../data/gemIndonesia2027";

// About-the-event section. All wording is grounded in the organizers' own
// published scope sentences (see the source manifest in
// gemIndonesia2027.js); no attendance statistics are used.
function GemAbout({ event }) {
  const { language } = useTranslation();

  const content = {
    inapa: {
      en: {
        label: "About the Exhibition",
        title: "Six Shows, One Automotive Platform",
        lead:
          "INAPA 2027 — the 16th Indonesia International Auto Parts, Accessories & Equip Exhibition — presents the latest innovations in automotive parts and components, electric vehicles, batteries, charging infrastructure, accessories, workshop equipment, lubricants, fleet management solutions, and aftermarket products.",
        secondary:
          "The exhibition is co-located with INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia and Fastener & Hardware Indonesia, bringing together the entire automotive, electric vehicle, aftermarket, tyre, lubricant and industrial supply chain under one roof — the organizer's positioning as a gateway to Indonesia's automotive ecosystem and the broader ASEAN market.",
        umbrellaLabel: "Held Within",
        umbrella: GEM_UMBRELLA,
        factsTitle: "Event Facts",
        facts: {
          edition: "16th edition of INAPA",
          dates: "26–28 May 2027",
          venue: "Jakarta International Expo (JIExpo) Kemayoran, Jakarta",
          colocated: "6 co-located shows on one platform",
        },
      },
      tr: {
        label: "Fuar Hakkında",
        title: "Altı Fuar, Tek Otomotiv Platformu",
        lead:
          "INAPA 2027 — 16. Indonesia International Auto Parts, Accessories & Equip Exhibition — otomotiv parça ve bileşenlerinde, elektrikli araçlarda, bataryalarda, şarj altyapısında, aksesuarlarda, servis ekipmanlarında, madeni yağlarda, filo yönetimi çözümlerinde ve satış sonrası ürünlerdeki en güncel yenilikleri sunuyor.",
        secondary:
          "Fuar; INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia ve Fastener & Hardware Indonesia ile aynı mekânda düzenlenerek otomotiv, elektrikli araç, aftermarket, lastik, madeni yağ ve endüstriyel tedarik zincirinin tamamını tek çatı altında topluyor. Organizatör, INAPA'yı Endonezya'nın otomotif ekosistemine ve daha geniş ASEAN pazarına açılan bir kapı olarak konumlandırıyor.",
        umbrellaLabel: "Kapsamında",
        umbrella: GEM_UMBRELLA,
        factsTitle: "Fuar Bilgileri",
        facts: {
          edition: "INAPA'nın 16. edisyonu",
          dates: "26–28 Mayıs 2027",
          venue: "Jakarta International Expo (JIExpo) Kemayoran, Jakarta",
          colocated: "Tek platformda 6 eş zamanlı fuar",
        },
      },
    },
    logistics: {
      en: {
        label: "About the Exhibition",
        title: "Six Shows, One Logistics Platform",
        lead:
          "Transport & Logistics Indonesia 2027 — the 7th Indonesia International Transport, Logistics, Equipment and Services Exhibition — is the anchor show of a platform that brings together the transport, logistics, warehousing, material handling, commercial vehicle and construction industries under one roof.",
        secondary:
          "The exhibition is co-located with Forklift Indonesia, CON-MINE, BusTruck Southeast Asia, ColdChain & Logistics Indonesia and Karoseri Indonesia, creating a comprehensive platform that connects cargo, material handling, commercial vehicles and cold chain within " + GEM_UMBRELLA + ".",
        umbrellaLabel: "Held Within",
        umbrella: GEM_UMBRELLA,
        factsTitle: "Event Facts",
        facts: {
          edition: "7th edition of Transport & Logistics Indonesia",
          dates: "26–28 May 2027",
          venue: "Jakarta International Expo (JIExpo) Kemayoran, Jakarta",
          colocated: "6 co-located shows on one platform",
        },
      },
      tr: {
        label: "Fuar Hakkında",
        title: "Altı Fuar, Tek Lojistik Platformu",
        lead:
          "Transport & Logistics Indonesia 2027 — 7. Indonesia International Transport, Logistics, Equipment and Services Exhibition — taşımacılık, lojistik, depolama, yük elleçleme, ticari araç ve inşaat endüstrilerini tek çatı altında buluşturan bir platformun ana fuarıdır.",
        secondary:
          "Fuar; Forklift Indonesia, CON-MINE, BusTruck Southeast Asia, ColdChain & Logistics Indonesia ve Karoseri Indonesia ile aynı mekânda düzenlenerek kargo, yük elleçleme, ticari araçlar ve soğuk zinciri " + GEM_UMBRELLA + " kapsamında bir araya getiren kapsamlı bir platform oluşturuyor.",
        umbrellaLabel: "Kapsamında",
        umbrella: GEM_UMBRELLA,
        factsTitle: "Fuar Bilgileri",
        facts: {
          edition: "Transport & Logistics Indonesia'nın 7. edisyonu",
          dates: "26–28 Mayıs 2027",
          venue: "Jakarta International Expo (JIExpo) Kemayoran, Jakarta",
          colocated: "Tek platformda 6 eş zamanlı fuar",
        },
      },
    },
  };

  const t = content[event][language];
  const factItems = [
    t.facts.edition,
    t.facts.dates,
    t.facts.venue,
    t.facts.colocated,
  ];

  return (
    <section
      id="overview"
      className="exhibition-overview gem-overview section-spacing"
    >
      <div className="container">
        <div className="overview-layout">
          <div className="overview-intro">
            <p className="section-label">
              {t.label}
            </p>

            <h2>{t.title}</h2>

            <p className="overview-lead">
              {t.lead}
            </p>

            <p className="overview-secondary">
              {t.secondary}
            </p>

            <p className="gem-umbrella-note">
              <strong>{t.umbrellaLabel}:</strong>{" "}
              <span lang="en">{t.umbrella}</span>
            </p>
          </div>

          <div className="overview-content-column">
            <div className="overview-why-header">
              <p className="section-label">
                {t.factsTitle}
              </p>
            </div>

            <div className="gem-facts-list">
              {factItems.map((fact) => (
                <p
                  key={fact}
                  className="gem-fact-item"
                >
                  {fact}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GemAbout;

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import SEO from "../components/seo/SEO";

import GemHero from "../components/exhibition-detail/gem/GemHero";
import GemAbout from "../components/exhibition-detail/gem/GemAbout";
import GemFairs from "../components/exhibition-detail/gem/GemFairs";
import GemProducts from "../components/exhibition-detail/gem/GemProducts";
import GemProfiles from "../components/exhibition-detail/gem/GemProfiles";
import GemMarket from "../components/exhibition-detail/gem/GemMarket";
import GemGallery from "../components/exhibition-detail/gem/GemGallery";
import GemCrossLink from "../components/exhibition-detail/gem/GemCrossLink";
import GemCTA from "../components/exhibition-detail/gem/GemCTA";

import { PAGE_TITLES } from "../config/pageTitles";
import {
  GEM_INAPA_PATH,
  GEM_LOGISTICS_PATH,
} from "../data/gemIndonesia2027";
import { useTranslation } from "../hooks/useTranslation";

import ogImage from "../assets/exhibitions/gem/gem-inapa-2027-banner.webp";

const PAGE_CONFIG = {
  inapa: {
    path: GEM_INAPA_PATH,
    titleKey: "inapa2027",
    description: {
      en: "INAPA 2027 (26–28 May 2027, Jakarta International Expo): Indonesia International Auto Parts, Accessories & Equip Exhibition, co-located with INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia and Fastener & Hardware Indonesia within Indonesia Automotive & Logistics Week. Companies from Türkiye can contact VIAFA about participation.",
      tr: "INAPA 2027 (26–28 Mayıs 2027, Jakarta International Expo): Indonesia Automotive & Logistics Week kapsamında INABIKE, Tyre & Rubber Indonesia, Lube Indonesia, EV & Charging Indonesia ve Fastener & Hardware Indonesia ile eş zamanlı düzenlenen Indonesia International Auto Parts, Accessories & Equip Exhibition. Türkiye'deki firmalar katılım konusunda VIAFA ile iletişime geçebilir.",
    },
  },
  logistics: {
    path: GEM_LOGISTICS_PATH,
    titleKey: "transportLogisticsIndonesia2027",
    description: {
      en: "Transport & Logistics Indonesia 2027 (26–28 May 2027, Jakarta International Expo): the international transport, logistics, equipment and services exhibition, co-located with Forklift Indonesia, CON-MINE, BusTruck Southeast Asia, ColdChain & Logistics Indonesia and Karoseri Indonesia within Indonesia Automotive & Logistics Week. Companies from Türkiye can contact VIAFA about participation.",
      tr: "Transport & Logistics Indonesia 2027 (26–28 Mayıs 2027, Jakarta International Expo): Indonesia Automotive & Logistics Week kapsamında Forklift Indonesia, CON-MINE, BusTruck Southeast Asia, ColdChain & Logistics Indonesia ve Karoseri Indonesia ile eş zamanlı düzenlenen uluslararası taşımacılık, lojistik, ekipman ve hizmetler fuarı. Türkiye'deki firmalar katılım konusunda VIAFA ile iletişime geçebilir.",
    },
  },
};

// Draft pages for the two GEM Indonesia 2027 main exhibitions.
// Deliberately kept out of the main exhibitions list and marked noIndex
// until the owner approves publication. No prices; no hall-plan or
// brochure download areas.
function GemIndonesia2027({ event }) {
  const { language } = useTranslation();
  const config = PAGE_CONFIG[event];

  return (
    <>
      <SEO
        title={PAGE_TITLES[config.titleKey][language]}
        description={config.description[language]}
        canonical={config.path}
        image={ogImage}
        noIndex
      />

      <Header />

      <main>
        <GemHero event={event} />

        <GemAbout event={event} />

        <GemFairs event={event} />

        <GemProducts event={event} />

        <GemProfiles event={event} />

        <GemMarket event={event} />

        <GemGallery event={event} />

        <GemCrossLink event={event} />

        <GemCTA event={event} />
      </main>

      <Footer />
    </>
  );
}

export default GemIndonesia2027;

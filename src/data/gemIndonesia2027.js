// Single source of truth for the two GEM Indonesia 2027 exhibition pages:
// /exhibition-detail/inapa-2027 and
// /exhibition-detail/transport-logistics-indonesia-2027.
//
// Both events are part of "Indonesia Automotive & Logistics Week"
// (26–28 May 2027, Jakarta International Expo, organizer GEM Indonesia).
//
// IMAGE SOURCE MANIFEST (all files under src/assets/exhibitions/gem/):
// Every file was downloaded from an official organizer domain and visually
// verified as the current (2027) official artwork before being committed.
// Logos are stored unaltered; the two banners were resized to 1600x400
// WEBP (quality 82) for web delivery.
//
// inapa.png               <- https://inapa-exhibition.net/ (official INAPA
//                            logo, file "INAPA-2.png")
// inapa-white.png         <- https://inapa-exhibition.net/ (official white
//                            INAPA variant for dark backgrounds)
// inabike.png             <- https://inapa-exhibition.net/ (INABIKE favicon,
//                            current 2027 sub-event artwork; official site:
//                            https://www.inabike.net/)
// tyre-rubber.png         <- https://tyre-indonesia.net/ ("Tyre &
//                            Rubber INDONESIA 2027" official logo, 2027-
//                            dated file; 13th edition per site)
// lube.png                <- https://lube-indonesia.net/ (Lube
//                            Indonesia official logo)
// ev-charging.png         <- https://inapa-exhibition.net/ ("EV & Charging"
//                            official full logo, file "EvCharging-1.png";
//                            official site: https://www.ev-indonesia.net/)
// fastener-hardware.png   <- https://fastenerandhardware-exhibition.net/
//                            ("Fastener & Hardware Indonesia" official logo)
// transport-logistics.png <- https://logistics-indonesia.net/ (Transport &
//                            Logistics Indonesia official logo)
// forklift.png            <- https://forklift-exhibition.net/ (Forklift
//                            Indonesia official logo, 11th edition per site)
// con-mine.png            <- https://con-mine.net/ (CON-MINE official logo,
//                            15th edition per site)
// bus-truck.png           <- https://bustrucksoutheastasia.com/ (BusTruck
//                            Southeast Asia official logo)
// coldchain.png           <- https://coldchain-logistic.com/ (ColdChain &
//                            Logistics Indonesia official logo)
// karoseri.png            <- https://karoseri-indonesia.com/ (Karoseri
//                            Indonesia official logo)
// gem-inapa-2027-banner.webp
//                         <- https://inapa-exhibition.net/ official 2027
//                            banner (confirms 26–28 May 2027, JIExpo and all
//                            six co-located INAPA-family shows)
// gem-logistics-2027-banner.webp
//                         <- https://forklift-exhibition.net/ official 2027
//                            banner (confirms "Indonesia Automotive &
//                            Logistics Week" branding and dates)
//
// Editorial rules applied to this data:
// - Sub-fair names are the official 2027 names from the organizer sites
//   (e.g. "ColdChain & Logistics Indonesia", "BusTruck Southeast Asia",
//   "CON-MINE"); they are proper nouns and stay identical in TR and EN.
// - Scope wording is grounded in the organizers' own published scope
//   sentences (INAPA: "automotive parts and components, electric vehicles,
//   batteries, charging infrastructure, accessories, workshop equipment,
//   lubricants, fleet management solutions, and aftermarket products";
//   T&L platform: "transport, logistics, warehousing, material handling,
//   commercial vehicle, and construction industries under one roof").
// - No attendance/exhibitor statistics are published: the only figures
//   found on the official pages could not be attributed to INAPA or T&L
//   themselves (they appear on the CON-MINE page), so they are omitted.

export const GEM_INAPA_PATH = "/exhibition-detail/inapa-2027";

export const GEM_LOGISTICS_PATH =
  "/exhibition-detail/transport-logistics-indonesia-2027";

// Official organizer umbrella brand, published on the 2027 banners and
// event sites. Kept in English in both languages.
export const GEM_UMBRELLA = "Indonesia Automotive & Logistics Week";

// Verified shared facts (identical for both pages, per organizer sites).
export const gemEventFacts = {
  dates: {
    en: "26–28 May 2027",
    tr: "26–28 Mayıs 2027",
  },
  venue: "Jakarta International Expo (JIExpo) Kemayoran, Jakarta, Indonesia",
  organizer: "GEM Indonesia",
  inapaEdition: "16th edition",
  logisticsEdition: "7th edition",
};

// The two main pages cross-link to each other.
export const gemPages = {
  inapa: {
    path: GEM_INAPA_PATH,
    name: "INAPA 2027",
    edition: gemEventFacts.inapaEdition,
  },
  logistics: {
    path: GEM_LOGISTICS_PATH,
    name: "Transport & Logistics Indonesia 2027",
    edition: gemEventFacts.logisticsEdition,
  },
};

// ---------------------------------------------------------------------------
// Sub-fairs shown as branded cards on the two main pages.
// Scopes follow the organizers' own published wording; see the manifest
// comments above. Show names stay in English in both languages.
// ---------------------------------------------------------------------------

export const gemInapaFairs = {
  en: [
    {
      id: "inapa",
      name: "INAPA 2027",
      sector: "Automotive Parts, Accessories & Equipment",
      description:
        "The anchor show of the platform — Indonesia International Auto Parts, Accessories & Equip Exhibition, presenting the latest innovations in automotive parts and components, workshop equipment and aftermarket products.",
    },
    {
      id: "inabike",
      name: "INABIKE 2027",
      sector: "Motorcycle Industry",
      description:
        "The motorcycle-focused show co-located with INAPA, covering parts and accessories for Indonesia's motorcycle and two-wheel market.",
    },
    {
      id: "tyre-rubber",
      name: "Tyre & Rubber Indonesia 2027",
      sector: "Tyre & Rubber",
      description:
        "The 13th Indonesia International Tyre, Rubber and Auto Part Exhibition, dedicated to tyre, rubber and related auto part industries.",
    },
    {
      id: "lube",
      name: "Lube Indonesia 2027",
      sector: "Lubricants & Fluids",
      description:
        "The lubricant-focused show of the platform, serving the lubricant segment of Indonesia's automotive and industrial supply chain.",
    },
    {
      id: "ev-charging",
      name: "EV & Charging Indonesia 2027",
      sector: "Electric Vehicle & Charging",
      description:
        "Indonesia's trade show for electric vehicle, charging and manufacturing solutions — a meeting ground for automotive manufacturers, charge point operators (CPOs) and policymakers.",
    },
    {
      id: "fastener-hardware",
      name: "Fastener & Hardware Indonesia 2027",
      sector: "Fastener, Hardware & Tools",
      description:
        "The international exhibition dedicated to the fastener, hardware and automotive tools industry.",
    },
  ],

  tr: [
    {
      id: "inapa",
      name: "INAPA 2027",
      sector: "Otomotiv Parçaları, Aksesuar ve Ekipmanları",
      description:
        "Platformun ana fuarı — Indonesia International Auto Parts, Accessories & Equip Exhibition; otomotiv parça ve bileşenlerinde, servis ekipmanlarında ve satış sonrası ürünlerdeki en güncel yenilikleri sunar.",
    },
    {
      id: "inabike",
      name: "INABIKE 2027",
      sector: "Motosiklet Endüstrisi",
      description:
        "INAPA ile aynı mekânda düzenlenen motosiklet odaklı fuar; Endonezya'nın motosiklet ve iki tekerli araç pazarı için parça ve aksesuarları kapsar.",
    },
    {
      id: "tyre-rubber",
      name: "Tyre & Rubber Indonesia 2027",
      sector: "Lastik ve Kauçuk",
      description:
        "13. Indonesia International Tyre, Rubber and Auto Part Exhibition; lastik, kauçuk ve ilgili otomotiv parça endüstrilerine odaklanır.",
    },
    {
      id: "lube",
      name: "Lube Indonesia 2027",
      sector: "Madeni Yağlar ve Akışkanlar",
      description:
        "Platformun madeni yağ odaklı fuarı; Endonezya'nın otomotiv ve endüstriyel tedarik zincirinin madeni yağ segmentine hizmet verir.",
    },
    {
      id: "ev-charging",
      name: "EV & Charging Indonesia 2027",
      sector: "Elektrikli Araç ve Şarj",
      description:
        "Endonezya'nın elektrikli araç, şarj ve üretim çözümleri fuarı; otomotiv üreticileri, şarj noktası işletmecileri (CPO) ve politika yapıcılar için buluşma noktası.",
    },
    {
      id: "fastener-hardware",
      name: "Fastener & Hardware Indonesia 2027",
      sector: "Bağlantı Elemanları, Hırdavat ve Aletler",
      description:
        "Bağlantı elemanları, hırdavat ve otomotiv aletleri endüstrisine odaklanan uluslararası fuar.",
    },
  ],
};

export const gemLogisticsFairs = {
  en: [
    {
      id: "logistics",
      name: "Transport & Logistics Indonesia 2027",
      sector: "Transport, Logistics & Supply Chain",
      description:
        "The anchor show of the platform — the Indonesia International Transport, Logistics, Equipment and Services Exhibition.",
    },
    {
      id: "forklift",
      name: "Forklift Indonesia 2027",
      sector: "Material Handling",
      description:
        "In its 11th edition, the exhibition dedicated to forklifts, cranes, equipment and parts.",
    },
    {
      id: "con-mine",
      name: "CON-MINE 2027",
      sector: "Construction & Mining Machinery",
      description:
        "In its 15th edition, the international exhibition for construction and mining machinery, equipment, vehicles, services and technology.",
    },
    {
      id: "bus-truck",
      name: "BusTruck Southeast Asia 2027",
      sector: "Bus, Truck & Commercial Vehicles",
      description:
        "The Indonesia International Bus, Coach, Truck & Component Exhibition, dedicated to the bus, truck, commercial vehicle, fleet and transportation industries in ASEAN.",
    },
    {
      id: "coldchain",
      name: "ColdChain & Logistics Indonesia 2027",
      sector: "Cold Chain & Logistics",
      description:
        "The international cold chain, logistics, equipment and services exhibition of the platform.",
    },
    {
      id: "karoseri",
      name: "Karoseri Indonesia 2027",
      sector: "Vehicle Body Manufacturing",
      description:
        "Focused on body manufacturing and its supply chain; held in conjunction with BusTruck Southeast Asia, connecting that expertise with buses, coaches, trucks, chassis and electric commercial vehicles.",
    },
  ],

  tr: [
    {
      id: "logistics",
      name: "Transport & Logistics Indonesia 2027",
      sector: "Taşımacılık, Lojistik ve Tedarik Zinciri",
      description:
        "Platformun ana fuarı — Indonesia International Transport, Logistics, Equipment and Services Exhibition.",
    },
    {
      id: "forklift",
      name: "Forklift Indonesia 2027",
      sector: "Yük Elleçleme",
      description:
        "11. edisyonuyla, forklift, vinç, ekipman ve parçalara odaklanan fuar.",
    },
    {
      id: "con-mine",
      name: "CON-MINE 2027",
      sector: "İnşaat ve Maden Makineleri",
      description:
        "15. edisyonuyla, inşaat ve maden makineleri, ekipman, araçlar, hizmetler ve teknolojilere odaklanan uluslararası fuar.",
    },
    {
      id: "bus-truck",
      name: "BusTruck Southeast Asia 2027",
      sector: "Otobüs, Kamyon ve Ticari Araçlar",
      description:
        "Indonesia International Bus, Coach, Truck & Component Exhibition; ASEAN'da otobüs, kamyon, ticari araç, filo ve taşımacılık endüstrilerine odaklanır.",
    },
    {
      id: "coldchain",
      name: "ColdChain & Logistics Indonesia 2027",
      sector: "Soğuk Zincir ve Lojistik",
      description:
        "Platformun uluslararası soğuk zincir, lojistik, ekipman ve hizmetler fuarı.",
    },
    {
      id: "karoseri",
      name: "Karoseri Indonesia 2027",
      sector: "Araç Karoseri Üretimi",
      description:
        "Karoseri üretimi ve tedarik zincirine odaklanır; BusTruck Southeast Asia ile birlikte düzenlenerek bu uzmanlığı otobüs, midibüs, kamyon, şasi ve elektrikli ticari araçlarla buluşturur.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Exhibited product groups per main page. Grounded in the organizers' own
// scope sentences (see manifest comments); nothing added beyond them.
// ---------------------------------------------------------------------------

export const gemProductGroups = {
  inapa: {
    en: [
      "Automotive parts and components",
      "Electric vehicles",
      "Batteries",
      "Charging infrastructure",
      "Automotive accessories",
      "Workshop equipment",
      "Lubricants",
      "Fleet management solutions",
      "Aftermarket products",
    ],
    tr: [
      "Otomotiv parça ve bileşenleri",
      "Elektrikli araçlar",
      "Bataryalar",
      "Şarj altyapısı",
      "Otomotiv aksesuarları",
      "Servis ve bakım ekipmanları",
      "Madeni yağlar",
      "Filo yönetimi çözümleri",
      "Satış sonrası (aftermarket) ürünler",
    ],
  },
  logistics: {
    en: [
      "Transport and freight services",
      "Logistics equipment and services",
      "Warehousing systems",
      "Material handling",
      "Forklifts, cranes and parts",
      "Commercial vehicles",
      "Cold chain equipment and services",
      "Vehicle body manufacturing (karoseri)",
      "Construction and mining machinery",
    ],
    tr: [
      "Taşımacılık ve yük hizmetleri",
      "Lojistik ekipman ve hizmetleri",
      "Depolama sistemleri",
      "Yük elleçleme",
      "Forklift, vinç ve parçaları",
      "Ticari araçlar",
      "Soğuk zincir ekipman ve hizmetleri",
      "Karoseri üretimi",
      "İnşaat ve maden makineleri",
    ],
  },
};

// Exhibitor / visitor profile sections. Qualitative only — no numbers.
export const gemProfiles = {
  inapa: {
    en: {
      exhibitor: [
        "Automotive parts and component manufacturers",
        "Accessory and aftermarket product suppliers",
        "EV, battery and charging technology companies",
        "Tyre, rubber and lubricant producers",
        "Workshop equipment and tool suppliers",
        "Fastener, hardware and automotive tool companies",
      ],
      visitor: [
        "Automotive manufacturers and tier suppliers",
        "Distributors, wholesalers and retailers",
        "Aftermarket and service networks",
        "Fleet operators and leasing companies",
        "Government agencies and industry associations",
      ],
    },
    tr: {
      exhibitor: [
        "Otomotiv parça ve bileşen üreticileri",
        "Aksesuar ve satış sonrası ürün tedarikçileri",
        "EV, batarya ve şarj teknolojisi firmaları",
        "Lastik, kauçuk ve madeni yağ üreticileri",
        "Servis ekipmanı ve alet tedarikçileri",
        "Bağlantı elemanı, hırdavat ve otomotiv aleti firmaları",
      ],
      visitor: [
        "Otomotiv üreticileri ve birinci kademe tedarikçiler",
        "Distribütör, toptancı ve perakendeciler",
        "Satış sonrası hizmet ve servis ağları",
        "Filo işletmecileri ve leasing şirketleri",
        "Kamu kurumları ve sektör dernekleri",
      ],
    },
  },
  logistics: {
    en: {
      exhibitor: [
        "Transport and freight service providers",
        "Warehousing and intralogistics system suppliers",
        "Forklift, crane and material handling manufacturers",
        "Construction and mining machinery companies",
        "Commercial vehicle, body and component manufacturers",
        "Cold chain equipment and service providers",
      ],
      visitor: [
        "Logistics service providers and freight forwarders",
        "Manufacturing and processing companies",
        "Warehousing and distribution operators",
        "Construction, mining and energy companies",
        "Fleet operators and transport companies",
      ],
    },
    tr: {
      exhibitor: [
        "Taşımacılık ve yük hizmeti sağlayıcıları",
        "Depolama ve iç lojistik sistemi tedarikçileri",
        "Forklift, vinç ve yük elleçleme üreticileri",
        "İnşaat ve maden makinesi firmaları",
        "Ticari araç, karoseri ve bileşen üreticileri",
        "Soğuk zincir ekipman ve hizmet sağlayıcıları",
      ],
      visitor: [
        "Lojistik hizmet sağlayıcıları ve taşıyıcılar",
        "Üretim ve işleme sanayi firmaları",
        "Depolama ve dağıtım işletmeleri",
        "İnşaat, maden ve enerji şirketleri",
        "Filo işletmecileri ve taşımacılık firmaları",
      ],
    },
  },
};

// Indonesia market section. Qualitative points grounded in the organizers'
// published market framing (archipelago economy, ASEAN positioning, vehicle
// fleet, government infrastructure agenda).
export const gemMarket = {
  inapa: {
    en: {
      title: "Why Indonesia Matters",
      points: [
        {
          title: "ASEAN's Largest Vehicle Market",
          description:
            "Indonesia is one of the largest automotive markets in Southeast Asia, with a vehicle fleet spanning passenger cars, motorcycles, commercial vehicles, buses and trucks.",
        },
        {
          title: "Gateway to the ASEAN Market",
          description:
            "The organizer positions INAPA as a gateway to Indonesia's dynamic automotive ecosystem and the broader ASEAN market.",
        },
        {
          title: "Aftermarket and Fleet Demand",
          description:
            "A large installed vehicle base drives continuous demand for parts, accessories, lubricants, workshop equipment and fleet management solutions.",
        },
        {
          title: "EV Transition Underway",
          description:
            "Electric vehicles, batteries and charging infrastructure are developing rapidly, supported by manufacturers, charge point operators and policymakers.",
        },
      ],
    },
    tr: {
      title: "Endonezya Neden Önemli?",
      points: [
        {
          title: "ASEAN'ın En Büyük Araç Pazarlarından Biri",
          description:
            "Endonezya, binek araçlardan motosikletlere, ticari araçlardan otobüs ve kamyonlara uzanan araç filosuyla Güneydoğu Asya'nın en büyük otomotiv pazarlarından biridir.",
        },
        {
          title: "ASEAN Pazarına Açılan Kapı",
          description:
            "Organizatör, INAPA'yı Endonezya'nın dinamik otomotif ekosistemine ve daha geniş ASEAN pazarına açılan bir kapı olarak konumlandırıyor.",
        },
        {
          title: "Aftermarket ve Filo Talebi",
          description:
            "Geniş araç parkı; parça, aksesuar, madeni yağ, servis ekipmanı ve filo yönetimi çözümlerine sürekli talep yaratır.",
        },
        {
          title: "Elektrikli Araç Geçişi",
          description:
            "Elektrikli araçlar, bataryalar ve şarj altyapısı; üreticiler, şarj noktası işletmecileri ve politika yapıcıların desteğiyle hızla gelişiyor.",
        },
      ],
    },
  },
  logistics: {
    en: {
      title: "Why Indonesia Matters",
      points: [
        {
          title: "An Archipelago That Runs on Logistics",
          description:
            "As the world's largest archipelagic state, Indonesia depends on transport, warehousing and cold chain capacity to connect production and consumption across thousands of islands.",
        },
        {
          title: "Infrastructure Investment",
          description:
            "Ongoing public and private investment in ports, roads and industrial zones keeps demand high for construction and mining machinery and transport equipment.",
        },
        {
          title: "Commercial Vehicle Ecosystem",
          description:
            "Buses, trucks and their body manufacturing (karoseri) form a substantial domestic industry, with electric commercial vehicles entering the market.",
        },
        {
          title: "Cold Chain and Modern Retail",
          description:
            "Growing food, pharmaceutical and e-commerce supply chains increase demand for cold storage, cold chain logistics and modern warehousing.",
        },
      ],
    },
    tr: {
      title: "Endonezya Neden Önemli?",
      points: [
        {
          title: "Lojistiğe Bağlı Bir Takımada",
          description:
            "Dünyanın en büyük takımada devleti olan Endonezya, binlerce adada üretim ile tüketimi buluşturmak için taşımacılık, depolama ve soğuk zincir kapasitesine bağımlıdır.",
        },
        {
          title: "Altyapı Yatırımları",
          description:
            "Liman, yol ve endüstri bölgelerine yönelik süren kamu ve özel sektör yatırımları; inşaat ve maden makineleri ile taşımacılık ekipmanına olan talebi yüksek tutuyor.",
        },
        {
          title: "Ticari Araç Ekosistemi",
          description:
            "Otobüs ve kamyonlar ile bunların karoseri üretimi önemli bir yerli endüstri oluşturuyor; elektrikli ticari araçlar da pazara girmeye başladı.",
        },
        {
          title: "Soğuk Zincir ve Modern Perakende",
          description:
            "Büyüyen gıda, ilaç ve e-ticaret tedarik zincirleri; soğuk hava deposu, soğuk zincir lojistiği ve modern depolama talebini artırıyor.",
        },
      ],
    },
  },
};

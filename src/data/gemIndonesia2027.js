// Single source of truth for the two GEM Indonesia 2027 exhibition pages:
// /exhibition-detail/inapa-2027 and
// /exhibition-detail/transport-logistics-indonesia-2027.
//
// Both events are part of "Indonesia Automotive & Logistics Week"
// (26–28 May 2027, Jakarta International Expo, organizer GEM Indonesia).
//
// ---------------------------------------------------------------------------
// IMAGE SOURCE MANIFEST (technical record; NOT shown to visitors)
// All files under src/assets/exhibitions/gem/ were downloaded from official
// organizer domains and visually verified as the current (2027) official
// artwork. Logos are stored unaltered; the two banners were resized to
// 1600x400 WEBP (quality 82).
//
// inapa.png               <- https://inapa-exhibition.net/ (official INAPA
//                            logo, file "INAPA-2.png")
// inapa-white.png         <- https://inapa-exhibition.net/ (official white
//                            INAPA variant for dark backgrounds)
// inabike.png             <- https://inapa-exhibition.net/ (INABIKE favicon,
//                            current 2027 sub-event artwork; official site:
//                            https://www.inabike.net/)
// tyre-rubber.png         <- https://tyre-indonesia.net/ ("Tyre & Rubber
//                            INDONESIA 2027" official logo, 2027-dated;
//                            13th edition per site)
// lube.png                <- https://lube-indonesia.net/ (Lube Indonesia
//                            official logo)
// ev-charging.png         <- https://inapa-exhibition.net/ ("EV & Charging"
//                            official full logo, file "EvCharging-1.png";
//                            official site: https://www.ev-indonesia.net/)
// fastener-hardware.png   <- https://fastenerandhardware-exhibition.net/
// transport-logistics.png <- https://logistics-indonesia.net/
// forklift.png            <- https://forklift-exhibition.net/ (11th edition
//                            per site)
// con-mine.png            <- https://con-mine.net/ (15th edition per site)
// bus-truck.png           <- https://bustrucksoutheastasia.com/
// coldchain.png           <- https://coldchain-logistic.com/
// karoseri.png            <- https://karoseri-indonesia.com/
// gem-inapa-2027-banner.webp
//                         <- https://inapa-exhibition.net/ official 2027
//                            banner (26–28 May 2027, JIExpo, six shows)
// gem-logistics-2027-banner.webp
//                         <- https://forklift-exhibition.net/ official 2027
//                            banner ("Indonesia Automotive & Logistics
//                            Week" branding)
//
// EDITORIAL RULES
// - Sub-fair names are the official 2027 names (proper nouns, identical in
//   TR and EN). Scopes follow the organizers' published wording plus the
//   sector starting points supplied by VIAFA; phrasing stays descriptive.
// - Edition numbers verified on organizer sites: INAPA 16th, T&L 7th,
//   Forklift 11th, CON-MINE 15th, Tyre & Rubber 13th. Others omitted.
// - No attendance/exhibitor statistics for the events are published.
// - Market statistics: verified 2024–2025 figures with year and source
//   stated in plain text (GAIKINDO, AISI, BPS, ICCT, Pelindo, JLL, HINABI,
//   Expert Market Research). No sales or investment outcomes are promised.
// ---------------------------------------------------------------------------

export const GEM_INAPA_PATH = "/exhibition-detail/inapa-2027";

export const GEM_LOGISTICS_PATH =
  "/exhibition-detail/transport-logistics-indonesia-2027";

export const GEM_UMBRELLA = "Indonesia Automotive & Logistics Week";

export const gemEventFacts = {
  dates: {
    en: "26–28 May 2027",
    tr: "26–28 Mayıs 2027",
  },
  venue: "Jakarta International Expo (JIExpo) Kemayoran, Jakarta",
  organizer: "GEM Indonesia",
};

export const gemPages = {
  inapa: {
    path: GEM_INAPA_PATH,
    name: "INAPA 2027",
    edition: { en: "16th edition", tr: "16. edisyon" },
  },
  logistics: {
    path: GEM_LOGISTICS_PATH,
    name: "Transport & Logistics Indonesia 2027",
    edition: { en: "7th edition", tr: "7. edisyon" },
  },
};

// Per-event page metadata used by hero, cross-link and CTA.
export const gemEventMeta = {
  inapa: {
    name: "INAPA 2027",
    path: GEM_INAPA_PATH,
    logo: "inapa",
    edition: gemPages.inapa.edition,
    label: {
      en: "Automotive Parts, Accessories & Equipment Exhibition",
      tr: "Otomotiv Parça, Aksesuar ve Ekipman Fuarı",
    },
    tagline: {
      en: "Indonesia International Auto Parts, Accessories & Equip Exhibition",
      tr: "Indonesia International Auto Parts, Accessories & Equip Exhibition",
    },
  },
  logistics: {
    name: "Transport & Logistics Indonesia 2027",
    path: GEM_LOGISTICS_PATH,
    logo: "logistics",
    edition: gemPages.logistics.edition,
    label: {
      en: "Transport, Logistics, Equipment & Services Exhibition",
      tr: "Taşımacılık, Lojistik, Ekipman ve Hizmetler Fuarı",
    },
    tagline: {
      en: "International Transport, Logistics, Equipment and Services Exhibition",
      tr: "International Transport, Logistics, Equipment and Services Exhibition",
    },
  },
};

// ---------------------------------------------------------------------------
// SUB-FAIRS — horizontal branded sections on each main page.
// Content fields per fair: sector, intro, products, exhibitors (which
// Turkish companies should attend), buyers (target visitor groups) and
// advantages (sector-specific commercial benefits of joining).
// ---------------------------------------------------------------------------

export const gemInapaFairs = {
  en: [
    {
      id: "inapa",
      name: "INAPA 2027",
      sector: "Automotive Parts, Accessories & Equipment",
      intro:
        "The anchor exhibition of the platform — the 16th Indonesia International Auto Parts, Accessories & Equip Exhibition. INAPA presents automotive parts and components, workshop equipment and aftermarket solutions to Indonesia's manufacturer, distributor and service networks, and is positioned by the organizer as a gateway to the wider ASEAN market.",
      products: [
        "Engine and transmission components",
        "Brake, suspension and steering systems",
        "Filters, seals and rubber-metal parts",
        "Automotive electrics and electronics",
        "Workshop and service equipment",
        "Accessories and aftermarket products",
      ],
      exhibitors: [
        "Component and spare-part manufacturers",
        "Suppliers of brake, suspension, filtration and electrical parts",
        "Workshop equipment and diagnostic tool producers",
        "Accessory and aftermarket brands seeking distributors",
      ],
      buyers: [
        "Vehicle manufacturers and tier suppliers in Indonesia",
        "Importers, distributors and parts wholesalers",
        "Service chains, fleet workshops and spare-parts retailers",
      ],
      advantages: [
        "Direct access to Indonesia's importer and distributor base under one roof",
        "A single visit covering the entire automotive aftermarket ecosystem",
        "Face-to-face qualification of potential distributors and service partners",
      ],
    },
    {
      id: "inabike",
      name: "INABIKE 2027",
      sector: "Motorcycle Parts & Two-Wheel Industry",
      intro:
        "The motorcycle-focused show co-located with INAPA. Indonesia is one of the world's largest motorcycle markets, and INABIKE brings its parts, accessory and maintenance suppliers together with the importers, distributors and service networks that keep this fleet running.",
      products: [
        "Motorcycle engine, drive and chassis parts",
        "Electrical parts, batteries and lighting",
        "Riding gear, helmets and accessories",
        "Maintenance and servicing equipment",
        "Tyres, chains, sprockets and braking parts",
        "Two-wheel technologies and tuning products",
      ],
      exhibitors: [
        "Motorcycle parts and component manufacturers",
        "Producers of accessories, apparel and helmets",
        "Maintenance equipment and tool suppliers",
        "Battery, tyre and chain manufacturers",
      ],
      buyers: [
        "Motorcycle importers and national distributors",
        "Parts wholesalers and independent retailers",
        "Authorized service networks and fleet operators",
      ],
      advantages: [
        "Entry into a market with annual motorcycle sales in the millions of units",
        "A vast, ageing two-wheel fleet generating continuous spare-part demand",
        "Direct contact with the distributors serving Indonesia's islands",
      ],
    },
    {
      id: "tyre-rubber",
      name: "Tyre & Rubber Indonesia 2027",
      sector: "Tyre, Rubber & Rubber Processing",
      intro:
        "The 13th Indonesia International Tyre, Rubber and Auto Part Exhibition. The show serves Indonesia's replacement-tyre demand and its industrial rubber base — from raw material processing to finished rubber components for the automotive and industrial sectors.",
      products: [
        "Passenger, commercial and motorcycle tyres",
        "Industrial rubber products and moulded parts",
        "Rubber processing machinery and technology",
        "Retreading materials and equipment",
        "Rubber compounds and raw materials",
        "Wheels, valves and tyre-service equipment",
      ],
      exhibitors: [
        "Tyre manufacturers and retreading suppliers",
        "Industrial rubber and rubber-metal part producers",
        "Rubber processing machinery manufacturers",
        "Raw material and compound suppliers",
      ],
      buyers: [
        "Tyre importers, distributors and retail chains",
        "Fleet and transport companies",
        "Automotive and industrial rubber-part buyers",
      ],
      advantages: [
        "A large replacement market driven by one of Asia's biggest vehicle fleets",
        "Growing local manufacturing demand for rubber components",
        "Direct matching with the distributors covering Indonesia's regions",
      ],
    },
    {
      id: "lube",
      name: "Lube Indonesia 2027",
      sector: "Lubricants, Greases & Fluids",
      intro:
        "The lubricant-focused exhibition of the platform. Lube Indonesia addresses engine oils, industrial lubricants, greases and specialty fluids for a market where a very large vehicle park and heavy industry create continuous, recurring demand.",
      products: [
        "Engine oils and driveline lubricants",
        "Industrial and hydraulic oils",
        "Greases and specialty lubricants",
        "Metalworking and process fluids",
        "Additives and base oils",
        "Packaging, blending and analysis solutions",
      ],
      exhibitors: [
        "Lubricant and grease producers",
        "Additive and base-oil suppliers",
        "Blending, packaging and laboratory equipment makers",
        "Fleet lubrication solution providers",
      ],
      buyers: [
        "Lubricant importers and distributors",
        "Fleet, mining and industrial operators",
        "Workshop chains and retail networks",
      ],
      advantages: [
        "Recurring, consumption-based demand with regular re-order cycles",
        "Direct access to distributors across automotive and industrial segments",
        "Brand-building in a market where lubricant choice is highly segmented",
      ],
    },
    {
      id: "ev-charging",
      name: "EV & Charging Indonesia 2027",
      sector: "Electric Vehicle, Charging & Battery",
      intro:
        "Indonesia's trade show for electric vehicle, charging and manufacturing solutions. The organizer positions it as a meeting ground for automotive manufacturers, charge point operators (CPOs) and policymakers — the right environment for suppliers of EV components, batteries and charging infrastructure.",
      products: [
        "Electric vehicle components and powertrains",
        "Battery cells, packs and battery management systems",
        "Charging stations and charging infrastructure",
        "Power electronics and inverters",
        "Thermal management and e-mobility software",
        "EV manufacturing and assembly solutions",
      ],
      exhibitors: [
        "EV component and power-electronics manufacturers",
        "Battery, BMS and cell-supply companies",
        "Charging hardware and network solution providers",
        "Cable, connector and thermal-management suppliers",
      ],
      buyers: [
        "Vehicle manufacturers and their purchasing teams",
        "Charge point operators and energy companies",
        "Fleet operators converting to electric vehicles",
      ],
      advantages: [
        "Early positioning in a market that crossed 100,000 annual BEV sales in 2025",
        "Access to the state-backed charging and battery investment ecosystem",
        "Direct dialogue with CPOs and policymakers shaping the market",
      ],
    },
    {
      id: "fastener-hardware",
      name: "Fastener & Hardware Indonesia 2027",
      sector: "Fastener, Hardware & Industrial Tools",
      intro:
        "The international exhibition dedicated to the fastener, hardware and automotive tools industry. Indonesia's manufacturing base — automotive, motorcycle, construction and general industry — sources its fasteners, hand tools and hardware through importers and distributors that this show gathers in one place.",
      products: [
        "Bolts, nuts, screws and washers",
        "Industrial fastening systems and special fasteners",
        "Hand tools and automotive tools",
        "Hardware and DIY product ranges",
        "Fastener manufacturing technology",
        "Surface treatment and coating solutions",
      ],
      exhibitors: [
        "Fastener manufacturers and stockists",
        "Hand-tool and automotive-tool producers",
        "Hardware brands and private-label suppliers",
        "Fastener production machinery makers",
      ],
      buyers: [
        "Industrial distributors and hardware wholesalers",
        "Automotive and motorcycle OEM supply chains",
        "Construction and manufacturing companies",
      ],
      advantages: [
        "Broad cross-industry demand from vehicles to construction",
        "Opportunity to build distributor and private-label partnerships",
        "A focused show format that pre-qualifies trade visitors",
      ],
    },
  ],

  tr: [
    {
      id: "inapa",
      name: "INAPA 2027",
      sector: "Otomotiv Parça, Aksesuar ve Ekipman",
      intro:
        "Platformun ana fuarı — 16. Indonesia International Auto Parts, Accessories & Equip Exhibition. INAPA; otomotiv parça ve bileşenlerini, servis ekipmanlarını ve satış sonrası çözümleri Endonezya'nın üretici, distribütör ve servis ağlarına sunar. Organizatör tarafından daha geniş ASEAN pazarına açılan bir kapı olarak konumlandırılır.",
      products: [
        "Motor ve aktarma organı bileşenleri",
        "Fren, süspansiyon ve direksiyon sistemleri",
        "Filtre, keçe ve kauçuk-metal parçalar",
        "Otomotiv elektrik ve elektronik sistemleri",
        "Servis ve bakım ekipmanları",
        "Aksesuar ve satış sonrası ürünler",
      ],
      exhibitors: [
        "Bileşen ve yedek parça üreticileri",
        "Fren, süspansiyon, filtre ve elektrik parçası tedarikçileri",
        "Servis ekipmanı ve arıza tespit cihazı üreticileri",
        "Distribütörlük arayan aksesuar ve aftermarket markaları",
      ],
      buyers: [
        "Endonezya'daki araç üreticileri ve birinci kademe tedarikçiler",
        "İthalatçılar, distribütörler ve parça toptancıları",
        "Servis zincirleri, filo atölyeleri ve yedek parça perakendecileri",
      ],
      advantages: [
        "Endonezya'nın ithalatçı ve distribütör tabanına tek mekânda doğrudan erişim",
        "Tüm otomotiv satış sonrası ekosistemini kapsayan tek ziyaret",
        "Potansiyel distribütör ve iş ortaqlarıyla yüz yüze ön görüşmeler",
      ],
    },
    {
      id: "inabike",
      name: "INABIKE 2027",
      sector: "Motosiklet Parçaları ve İki Tekerli Araç Endüstrisi",
      intro:
        "INAPA ile aynı mekânda düzenlenen motosiklet odaklı fuar. Endonezya, dünyanın en büyük motosiklet pazarlarından biri; INABIKE bu pazarın parça, aksesuar ve bakım tedarikçilerini filoyu ayakta tutan ithalatçılar, distribütörler ve servis ağlarıyla buluşturur.",
      products: [
        "Motosiklet motor, aktarma ve şasi parçaları",
        "Elektrik sistemleri, aküler ve aydınlatma",
        "Sürüş ekipmanları, kasklar ve aksesuarlar",
        "Bakım ve servis ekipmanları",
        "Lastik, zincir, dişli ve fren parçaları",
        "İki tekerli araç teknolojileri ve ürünleri",
      ],
      exhibitors: [
        "Motosiklet parça ve bileşen üreticileri",
        "Aksesuar, kıyafet ve kask üreticileri",
        "Bakım ekipmanı ve alet tedarikçileri",
        "Akü, lastik ve zincir üreticileri",
      ],
      buyers: [
        "Motosiklet ithalatçıları ve ulusal distribütörler",
        "Parça toptancıları ve bağımsız perakendeciler",
        "Yetkili servis ağları ve filo işletmecileri",
      ],
      advantages: [
        "Yılda milyonlarca adetlik satışa sahip bir pazara giriş",
        "Sürekli yedek parça talebi yaratan geniş ve yaşlanan iki tekerli araç parkı",
        "Endonezya'nın adalarına hizmet veren distribütörlerle doğrudan temas",
      ],
    },
    {
      id: "tyre-rubber",
      name: "Tyre & Rubber Indonesia 2027",
      sector: "Lastik, Kauçuk ve Kauçuk İşleme",
      intro:
        "13. Indonesia International Tyre, Rubber and Auto Part Exhibition. Fuar; Endonezya'nın yenileme lastiği talebini ve ham madde işlemeden otomotiv ve endüstriyel kauçuk bileşenlerine uzanan endüstriyel kauçuk üssünü bir araya getirir.",
      products: [
        "Binek, ticari araç ve motosiklet lastikleri",
        "Endüstriyel kauçuk ürünleri ve kalıp parçalar",
        "Kauçuk işleme makineleri ve teknolojileri",
        "Kaplama (retreading) malzemeleri ve ekipmanları",
        "Kauçuk karışımları ve hammaddeler",
        "Jant, valf ve lastik servis ekipmanları",
      ],
      exhibitors: [
        "Lastik üreticileri ve kaplama tedarikçileri",
        "Endüstriyel kauçuk ve kauçuk-metal parça üreticileri",
        "Kauçuk işleme makinesi üreticileri",
        "Hammadde ve karışım tedarikçileri",
      ],
      buyers: [
        "Lastik ithalatçıları, distribütörler ve perakende zincirleri",
        "Filo ve taşımacılık firmaları",
        "Otomotiv ve endüstriyel kauçuk parça alıcıları",
      ],
      advantages: [
        "Asya'nın en büyük araç filolarından birinin yarattığı büyük yenileme pazarı",
        "Kauçuk bileşene yönelik büyüyen yerli üretim talebi",
        "Bölgeleri kapsayan distribütörlerle doğrudan eşleşme",
      ],
    },
    {
      id: "lube",
      name: "Lube Indonesia 2027",
      sector: "Madeni Yağ, Gres ve Akışkanlar",
      intro:
        "Platformun madeni yağ odaklı fuarı. Lube Indonesia; çok geniş bir araç parkının ve ağır sanayinin sürekli, tekrarlayan talep yarattığı bir pazarda motor yağları, endüstriyel yağlar, gresler ve özel akışkanları ele alır.",
      products: [
        "Motor yağları ve aktarma organı yağları",
        "Endüstriyel ve hidrolik yağlar",
        "Gresler ve özel yağlayıcılar",
        "Metal işleme ve proses akışkanları",
        "Katkılar ve baz yağlar",
        "Ambalaj, karıştırma ve analiz çözümleri",
      ],
      exhibitors: [
        "Madeni yağ ve gres üreticileri",
        "Katkı ve baz yağ tedarikçileri",
        "Doldurma, ambalajlama ve laboratuvar ekipmanı üreticileri",
        "Filo yağlama çözümü sağlayıcıları",
      ],
      buyers: [
        "Madeni yağ ithalatçıları ve distribütörleri",
        "Filo, maden ve endüstriyel işletmeler",
        "Servis zincirleri ve perakende ağları",
      ],
      advantages: [
        "Düzenli yeniden sipariş döngüsüyle akan, tekrarlayan talep",
        "Otomotiv ve endüstriyel segmentlerdeki distribütörlere doğrudan erişim",
        "Madeni yağ seçiminin güçlü markaya dayandığı bir pazarda marka inşası",
      ],
    },
    {
      id: "ev-charging",
      name: "EV & Charging Indonesia 2027",
      sector: "Elektrikli Araç, Şarj ve Batarya",
      intro:
        "Endonezya'nın elektrikli araç, şarj ve üretim çözümleri fuarı. Organizatör; otomotiv üreticileri, şarj noktası işletmecileri (CPO) ve politika yapıcıları bir araya getiren bir buluşma noktası olarak konumlandırır — EV bileşeni, batarya ve şarj altyapısı tedarikçileri için doğru ortam.",
      products: [
        "Elektrikli araç bileşenleri ve güç aktarma grupları",
        "Batarya hücreleri, paketler ve batarya yönetim sistemleri",
        "Şarj istasyonları ve şarj altyapısı",
        "Güç elektroniği ve invertörler",
        "Isı yönetimi ve e-mobilite yazılımları",
        "EV üretim ve montaj çözümleri",
      ],
      exhibitors: [
        "EV bileşeni ve güç elektroniği üreticileri",
        "Batarya, BMS ve hücre tedarik firmaları",
        "Şarj donanımı ve ağ çözümü sağlayıcıları",
        "Kablo, konnektör ve ısı yönetimi tedarikçileri",
      ],
      buyers: [
        "Araç üreticileri ve satın alma ekipleri",
        "Şarj noktası işletmecileri ve enerji şirketleri",
        "Elektrikli araçlara geçen filo işletmecileri",
      ],
      advantages: [
        "2025'te yıllık BEV satışının 100.000'i aştığı bir pazarda erken konumlanma",
        "Devlet destekli şarj ve batarya yatırım ekosistemine erişim",
        "Pazarı şekillendiren CPO'lar ve politika yapıcılarla doğrudan diyalog",
      ],
    },
    {
      id: "fastener-hardware",
      name: "Fastener & Hardware Indonesia 2027",
      sector: "Bağlantı Elemanları, Hırdavat ve Endüstriyel Aletler",
      intro:
        "Bağlantı elemanları, hırdavat ve otomotiv aletleri endüstrisine odaklanan uluslararası fuar. Endonezya'nın otomotivden motosiklete, inşaattan genel sanayiye uzanan üretim üssü; bağlantı elemanı, el aleti ve hırdavat ihtiyacını bu fuarda bir araya gelen ithalatçı ve distribütörler üzerinden karşılar.",
      products: [
        "Cıvata, somun, vida ve pullar",
        "Endüstriyel bağlantı sistemleri ve özel bağlantı elemanları",
        "El aletleri ve otomotiv aletleri",
        "Hırdavat ve DIY ürün grupları",
        "Bağlantı elemanı üretim teknolojileri",
        "Yüzey işlemi ve kaplama çözümleri",
      ],
      exhibitors: [
        "Bağlantı elemanı üreticileri ve stoklu tedarikçiler",
        "El aleti ve otomotiv aleti üreticileri",
        "Hırdavat markaları ve özel üretim (private label) tedarikçileri",
        "Bağlantı elemanı üretim makinesi üreticileri",
      ],
      buyers: [
        "Endüstriyel distribütörler ve hırdavat toptancıları",
        "Otomotiv ve motosiklet OEM tedarik zincirleri",
        "İnşaat ve üretim firmaları",
      ],
      advantages: [
        "Araçtan inşaata uzanan geniş çapraz endüstri talebi",
        "Distribütörlük ve özel üretim ortaklıkları kurma fırsatı",
        "Ticari ziyaretçileri önceden filtreleyen odaklı fuar formatı",
      ],
    },
  ],
};

export const gemLogisticsFairs = {
  en: [
    {
      id: "logistics",
      name: "Transport & Logistics Indonesia 2027",
      sector: "Transport, Logistics & Supply Chain",
      intro:
        "The anchor exhibition of the platform — the 7th Indonesia International Transport, Logistics, Equipment and Services Exhibition. It serves companies building and supplying Indonesia's logistics chain: freight, warehousing, automation and supply-chain services across an archipelago where efficient distribution is a decisive cost factor.",
      products: [
        "Freight and forwarding services",
        "Warehouse systems and racking",
        "Logistics automation and software",
        "Fleet management and telematics",
        "Supply chain and distribution services",
        "Packaging and unit-load solutions",
      ],
      exhibitors: [
        "Freight forwarders and logistics service providers",
        "Warehouse system and racking manufacturers",
        "Logistics software and automation suppliers",
        "Fleet management and telematics companies",
      ],
      buyers: [
        "Manufacturers outsourcing logistics operations",
        "E-commerce and retail supply-chain teams",
        "Logistics investors and 3PL operators",
      ],
      advantages: [
        "Direct access to shippers investing in efficiency amid high national logistics costs",
        "Positioning at the center of Indonesia's logistics modernization agenda",
        "Contact with decision-makers of a rapidly growing e-commerce supply chain",
      ],
    },
    {
      id: "forklift",
      name: "Forklift Indonesia 2027",
      sector: "Material Handling & Intralogistics",
      intro:
        "In its 11th edition, the exhibition dedicated to forklifts, cranes, equipment and parts. Warehouse construction and modern logistics investment in Greater Jakarta are at record levels, and Forklift Indonesia is where buyers of handling and storage equipment meet their suppliers.",
      products: [
        "Forklifts and reach trucks",
        "Pallet trucks and stackers",
        "Attachments and forks",
        "Industrial batteries and charging systems",
        "Warehouse racking and storage equipment",
        "Loading dock and warehouse accessories",
      ],
      exhibitors: [
        "Forklift and warehouse-equipment manufacturers",
        "Attachment and spare-part suppliers",
        "Industrial battery and charger producers",
        "Racking and storage system companies",
      ],
      buyers: [
        "Warehouse and distribution center operators",
        "Manufacturing plants and ports",
        "Rental companies and material-handling dealers",
      ],
      advantages: [
        "Record warehouse absorption in Greater Jakarta translates into equipment demand",
        "A replacement and rental market with recurring purchase cycles",
        "Direct meetings with the dealers and end users who specify handling fleets",
      ],
    },
    {
      id: "con-mine",
      name: "CON-MINE 2027",
      sector: "Construction & Mining Machinery",
      intro:
        "In its 15th edition, the international exhibition for construction and mining machinery, equipment, vehicles, services and technology. Indonesia's mining output and infrastructure agenda drive sustained demand for machines, attachments and — critically for exporters — spare parts and components.",
      products: [
        "Excavators, loaders and dozers",
        "Drilling, crushing and screening equipment",
        "Trucks and mine-site vehicles",
        "Undercarriage, GET and wear parts",
        "Hydraulic components and attachments",
        "Machine service, rental and financing services",
      ],
      exhibitors: [
        "Construction and mining machinery manufacturers",
        "Spare-part and component suppliers",
        "Attachment and hydraulic equipment producers",
        "Service, rental and technology providers",
      ],
      buyers: [
        "Contractors and construction companies",
        "Mining contractors and site operators",
        "Equipment dealers and rental fleets",
      ],
      advantages: [
        "A growing machinery park that feeds a large, recurring spare-parts market",
        "Access to dealers serving mining sites across the archipelago",
        "Component and attachment supply opportunities for Turkish manufacturers",
      ],
    },
    {
      id: "bus-truck",
      name: "BusTruck Southeast Asia 2027",
      sector: "Bus, Truck & Commercial Vehicle Industry",
      intro:
        "The Indonesia International Bus, Coach, Truck & Component Exhibition — the region's dedicated platform for the bus, truck, commercial vehicle, fleet and transportation industries, connecting vehicle and component suppliers with fleet operators and bodybuilders across ASEAN.",
      products: [
        "Buses, coaches and trucks",
        "Commercial vehicle components and parts",
        "Axles, transmissions and braking systems",
        "Fleet management and telematics",
        "Trailers and superstructure equipment",
        "Service, maintenance and workshop solutions",
      ],
      exhibitors: [
        "Commercial vehicle and component manufacturers",
        "Axle, gearbox and brake system suppliers",
        "Fleet technology and telematics providers",
        "Workshop equipment and service suppliers",
      ],
      buyers: [
        "Bus and truck fleet operators",
        "Bodybuilders and vehicle converters",
        "Government transport agencies and operators",
      ],
      advantages: [
        "A commercial-vehicle ecosystem with a strong domestic bodybuilding tradition",
        "Component supply openings alongside vehicle manufacturers and bodybuilders",
        "Fleet renewal demand driven by public transport and logistics investment",
      ],
    },
    {
      id: "coldchain",
      name: "ColdChain & Logistics Indonesia 2027",
      sector: "Cold Chain, Refrigeration & Logistics",
      intro:
        "The international cold chain, logistics, equipment and services exhibition of the platform. Indonesia's food, fishery, pharmaceutical and e-commerce supply chains require modern refrigeration and temperature-controlled distribution — a market where infrastructure gaps outside Greater Jakarta are widely documented.",
      products: [
        "Cold storage construction and panels",
        "Industrial refrigeration systems",
        "Refrigerated transport and vehicles",
        "Temperature monitoring and data loggers",
        "Cold chain packaging solutions",
        "Warehouse and distribution services",
      ],
      exhibitors: [
        "Cold storage and refrigeration system manufacturers",
        "Refrigerated vehicle and trailer suppliers",
        "Monitoring, IoT and instrumentation companies",
        "Cold chain logistics service providers",
      ],
      buyers: [
        "Food, fishery and agriculture processors",
        "Pharmaceutical distributors and hospitals",
        "Retail, e-commerce and logistics operators",
      ],
      advantages: [
        "A market expanding rapidly from a low infrastructure base",
        "Clear project pipeline created by national food and pharma programs",
        "Turnkey equipment and service supply opportunities for Turkish firms",
      ],
    },
    {
      id: "karoseri",
      name: "Karoseri Indonesia 2027",
      sector: "Vehicle Body Manufacturing & Superstructures",
      intro:
        "Focused on body manufacturing and its supply chain. Held in conjunction with BusTruck Southeast Asia, it connects body-building expertise with buses, coaches, trucks, chassis, electric commercial vehicles, fleet technology and transportation solutions — at the heart of Indonesia's distinctive karoseri industry.",
      products: [
        "Bus and coach bodies",
        "Truck bodies and cargo superstructures",
        "Special-purpose vehicle bodies",
        "Body frames, panels and materials",
        "Body components, doors, windows and interiors",
        "Electric commercial vehicle conversions",
      ],
      exhibitors: [
        "Body component and panel manufacturers",
        "Frame, profile and material suppliers",
        "Door, window and interior systems producers",
        "Electric conversion technology suppliers",
      ],
      buyers: [
        "Karoseri (body) manufacturers and their purchasing teams",
        "Chassis importers and vehicle manufacturers",
        "Fleet operators specifying purpose-built vehicles",
      ],
      advantages: [
        "Direct supply links to Indonesia's large domestic bodybuilding sector",
        "Component and material demand generated by every new chassis built",
        "Positioning in the emerging electric commercial-vehicle conversion market",
      ],
    },
  ],

  tr: [
    {
      id: "logistics",
      name: "Transport & Logistics Indonesia 2027",
      sector: "Taşımacılık, Lojistik ve Tedarik Zinciri",
      intro:
        "Platformun ana fuarı — 7. Indonesia International Transport, Logistics, Equipment and Services Exhibition. Endonezya'nın lojistik zincirini kuran ve tedarik eden firmalara hizmet verir: verimli dağıtımın belirleyici maliyet faktörü olduğu bir takımadada yük taşımacılığı, depolama, otomasyon ve tedarik zinciri hizmetleri.",
      products: [
        "Yük taşımacılığı ve sevkiyat hizmetleri",
        "Depo sistemleri ve raf sistemleri",
        "Lojistik otomasyonu ve yazılımları",
        "Filo yönetimi ve telematik",
        "Tedarik zinciri ve dağıtım hizmetleri",
        "Paketleme ve birim yük çözümleri",
      ],
      exhibitors: [
        "Taşıyıcılar ve lojistik hizmet sağlayıcıları",
        "Depo sistemi ve raf üreticileri",
        "Lojistik yazılımı ve otomasyon tedarikçileri",
        "Filo yönetimi ve telematik firmaları",
      ],
      buyers: [
        "Lojistik operasyonlarını dış kaynaklı kullanan üreticiler",
        "E-ticaret ve perakende tedarik zinciri ekipleri",
        "Lojistik yatırımcıları ve 3PL işletmecileri",
      ],
      advantages: [
        "Yüksek ulusal lojistik maliyetleri karşısında verimlilik yatırımı yapan yük sahiplerine doğrudan erişim",
        "Endonezya'nın lojistik modernleşme gündeminin merkezinde konumlanma",
        "Hızla büyüyen e-ticaret tedarik zincirinin karar vericileriyle temas",
      ],
    },
    {
      id: "forklift",
      name: "Forklift Indonesia 2027",
      sector: "Yük Elleçleme ve İç Lojistik",
      intro:
        "11. edisyonuyla forklift, vinç, ekipman ve parçalara odaklanan fuar. Büyük Cakarta'da depo inşaatı ve modern lojistik yatırımı rekor seviyede; Forklift Indonesia, elleçleme ve depolama ekipmanı alıcılarının tedarikçileriyle buluştuğu mekândır.",
      products: [
        "Forkliftler ve reach truck'lar",
        "Transpaletler ve istif makineleri",
        "Ataşmanlar ve çatallar",
        "Endüstriyel aküler ve şarj sistemleri",
        "Depo raf sistemleri ve depolama ekipmanları",
        "Yükleme rampası ve depo aksesuarları",
      ],
      exhibitors: [
        "Forklift ve depo ekipmanı üreticileri",
        "Ataşman ve yedek parça tedarikçileri",
        "Endüstriyel akü ve şarj cihazı üreticileri",
        "Raf ve depolama sistemi firmaları",
      ],
      buyers: [
        "Depo ve dağıtım merkezi işletmecileri",
        "Üretim tesisleri ve limanlar",
        "Kiralama firmaları ve yük elleçleme bayileri",
      ],
      advantages: [
        "Büyük Cakarta'daki rekor depo emilimi, ekipman talebine dönüşüyor",
        "Tekrarlayan satın alma döngülerine sahip yenileme ve kiralama pazarı",
        "Elleçleme filosu belirleyen bayiler ve son kullanıcılarla doğrudan görüşmeler",
      ],
    },
    {
      id: "con-mine",
      name: "CON-MINE 2027",
      sector: "İnşaat ve Maden Makineleri",
      intro:
        "15. edisyonuyla inşaat ve madencilik makineleri, ekipman, araçlar, hizmetler ve teknolojilere odaklanan uluslararası fuar. Endonezya'nın maden üretimi ve altyapı gündemi; makine, ataşman ve — ihracatçılar için en kritiği — yedek parça ve bileşenlere yönelik sürekli talep yaratır.",
      products: [
        "Ekskavatör, yükleyici ve dozerler",
        "Delme, kırma ve eleme ekipmanları",
        "Kamyonlar ve saha araçları",
        "Palet, kesici uç (GET) ve aşınma parçaları",
        "Hidrolik bileşenler ve ataşmanlar",
        "Makine servisi, kiralama ve finansman hizmetleri",
      ],
      exhibitors: [
        "İnşaat ve maden makinesi üreticileri",
        "Yedek parça ve bileşen tedarikçileri",
        "Ataşman ve hidrolik ekipman üreticileri",
        "Servis, kiralama ve teknoloji sağlayıcıları",
      ],
      buyers: [
        "Müteahhitler ve inşaat firmaları",
        "Maden müteahhitleri ve saha işletmecileri",
        "Ekipman bayileri ve kiralama filoları",
      ],
      advantages: [
        "Büyük ve tekrarlayan bir yedek parça pazarı besleyen büyüyen makine parkı",
        "Takımada genelindeki maden sahalarına hizmet veren bayilere erişim",
        "Türk üreticileri için bileşen ve ataşman tedarik fırsatları",
      ],
    },
    {
      id: "bus-truck",
      name: "BusTruck Southeast Asia 2027",
      sector: "Otobüs, Kamyon ve Ticari Araç Endüstrisi",
      intro:
        "Indonesia International Bus, Coach, Truck & Component Exhibition — otobüs, kamyon, ticari araç, filo ve taşımacılık endüstrilerine odaklanan bölgesel platform; araç ve bileşen tedarikçilerini ASEAN genelindeki filo işletmecileri ve karoseri üreticileriyle buluşturur.",
      products: [
        "Otobüsler, midibüsler ve kamyonlar",
        "Ticari araç bileşenleri ve parçaları",
        "Akslar, şanzımanlar ve fren sistemleri",
        "Filo yönetimi ve telematik",
        "Dorseys ve üstyapı ekipmanları",
        "Servis, bakım ve atölye çözümleri",
      ],
      exhibitors: [
        "Ticari araç ve bileşen üreticileri",
        "Aks, şanzıman ve fren sistemi tedarikçileri",
        "Filo teknolojisi ve telematik sağlayıcıları",
        "Atölye ekipmanı ve servis tedarikçileri",
      ],
      buyers: [
        "Otobüs ve kamyon filo işletmecileri",
        "Karoseri üreticileri ve araç dönüştürücüler",
        "Kamu taşıma kurumları ve işletmecileri",
      ],
      advantages: [
        "Güçlü yerli karoseri geleneğine sahip bir ticari araç ekosistemi",
        "Araç üreticileri ve karoseri üreticileriyle birlikte bileşen tedarik fırsatları",
        "Toplu taşıma ve lojistik yatırımının yarattığı filo yenileme talebi",
      ],
    },
    {
      id: "coldchain",
      name: "ColdChain & Logistics Indonesia 2027",
      sector: "Soğuk Zincir, Soğutma ve Lojistik",
      intro:
        "Platformun uluslararası soğuk zincir, lojistik, ekipman ve hizmetler fuarı. Endonezya'nın gıda, balıkçılık, ilaç ve e-ticaret tedarik zincirleri; modern soğutma ve sıcaklık kontrollü dağıtım gerektirir — Büyük Cakarta dışındaki altyapı açıklarının yaygın biçimde belgelendiği bir pazar.",
      products: [
        "Soğuk hava deposu inşası ve panel sistemleri",
        "Endüstriyel soğutma sistemleri",
        "Frigorifik taşımacılık ve araçlar",
        "Sıcaklık izleme ve veri kayıt cihazları",
        "Soğuk zincir ambalaj çözümleri",
        "Depo ve dağıtım hizmetleri",
      ],
      exhibitors: [
        "Soğuk hava deposu ve soğutma sistemi üreticileri",
        "Frigorifik araç ve dorseys tedarikçileri",
        "İzleme, IoT ve enstrümantasyon firmaları",
        "Soğuk zincir lojistik hizmet sağlayıcıları",
      ],
      buyers: [
        "Gıda, balıkçılık ve tarım işleyicileri",
        "İlaç distribütörleri ve hastaneler",
        "Perakende, e-ticaret ve lojistik işletmecileri",
      ],
      advantages: [
        "Düşük altyapı tabanından hızla büyüyen bir pazar",
        "Ulusal gıda ve ilaç programlarının yarattığı net proje hattı",
        "Türk firmaları için anahtar teslim ekipman ve hizmet tedarik fırsatları",
      ],
    },
    {
      id: "karoseri",
      name: "Karoseri Indonesia 2027",
      sector: "Araç Üstyapı Üretimi ve Karoseriler",
      intro:
        "Karoseri üretimine ve tedarik zincirine odaklanır. BusTruck Southeast Asia ile birlikte düzenlenir; karoseri üretim uzmanlığını otobüsler, midibüsler, kamyonlar, şasiler, elektrikli ticari araçlar, filo teknolojisi ve taşımacılık çözümleriyle buluşturur — Endonezya'nın kendine özgü karoseri endüstrisinin tam merkezinde.",
      products: [
        "Otobüs ve midibüs karoserileri",
        "Kamyon üst yapıları ve kasa sistemleri",
        "Özel amaçlı araç üstyapıları",
        "Karoseri şaseleri, panelleri ve malzemeleri",
        "Karoseri bileşenleri, kapılar, camlar ve iç donanımlar",
        "Elektrikli ticari araç dönüşümleri",
      ],
      exhibitors: [
        "Karoseri bileşeni ve panel üreticileri",
        "Şase, profil ve malzeme tedarikçileri",
        "Kapı, cam ve iç donanım sistemi üreticileri",
        "Elektrikli dönüşüm teknolojisi tedarikçileri",
      ],
      buyers: [
        "Karoseri üreticileri ve satın alma ekipleri",
        "Şasi ithalatçıları ve araç üreticileri",
        "Özel amaçlı araç belirleyen filo işletmecileri",
      ],
      advantages: [
        "Endonezya'nın büyük yerli karoseri sektörüyle doğrudan tedarik bağları",
        "Üretilen her yeni şasinin yarattığı bileşen ve malzeme talebi",
        "Gelişmekte olan elektrikli ticari araç dönüşüm pazarında konumlanma",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// PRODUCT CATEGORIES per main page — grouped grid instead of plain lists.
// Grounded in the organizers' published scope sentences.
// ---------------------------------------------------------------------------

export const gemProductCategories = {
  inapa: [
    {
      title: { en: "Parts & Components", tr: "Parça ve Bileşenler" },
      items: {
        en: [
          "Engine and transmission parts",
          "Brake, suspension and steering systems",
          "Filters, seals and rubber-metal parts",
          "Automotive electrics and electronics",
        ],
        tr: [
          "Motor ve aktarma organı parçaları",
          "Fren, süspansiyon ve direksiyon sistemleri",
          "Filtre, keçe ve kauçuk-metal parçalar",
          "Otomotiv elektrik ve elektronik sistemleri",
        ],
      },
    },
    {
      title: { en: "EV, Battery & Charging", tr: "EV, Batarya ve Şarj" },
      items: {
        en: [
          "Electric vehicles and powertrains",
          "Batteries and battery management",
          "Charging infrastructure and stations",
          "Power electronics and components",
        ],
        tr: [
          "Elektrikli araçlar ve güç aktarma grupları",
          "Bataryalar ve batarya yönetimi",
          "Şarj altyapısı ve istasyonları",
          "Güç elektroniği ve bileşenleri",
        ],
      },
    },
    {
      title: { en: "Aftermarket, Workshop & Services", tr: "Aftermarket, Servis ve Hizmetler" },
      items: {
        en: [
          "Accessories and aftermarket products",
          "Workshop and service equipment",
          "Lubricants and fluids",
          "Fleet management solutions",
        ],
        tr: [
          "Aksesuarlar ve satış sonrası ürünler",
          "Servis ve bakım ekipmanları",
          "Madeni yağlar ve akışkanlar",
          "Filo yönetimi çözümleri",
        ],
      },
    },
  ],
  logistics: [
    {
      title: { en: "Transport & Fleet", tr: "Taşımacılık ve Filo" },
      items: {
        en: [
          "Freight and forwarding services",
          "Commercial vehicles and components",
          "Fleet management and telematics",
          "Cold chain transport",
        ],
        tr: [
          "Yük taşımacılığı ve sevkiyat hizmetleri",
          "Ticari araçlar ve bileşenleri",
          "Filo yönetimi ve telematik",
          "Soğuk zincir taşımacılığı",
        ],
      },
    },
    {
      title: { en: "Warehousing & Material Handling", tr: "Depolama ve Yük Elleçleme" },
      items: {
        en: [
          "Warehouse systems and racking",
          "Forklifts, cranes and parts",
          "Material handling equipment",
          "Loading dock solutions",
        ],
        tr: [
          "Depo sistemleri ve raf sistemleri",
          "Forklift, vinç ve parçaları",
          "Yük elleçleme ekipmanları",
          "Yükleme rampası çözümleri",
        ],
      },
    },
    {
      title: { en: "Machinery & Cold Chain", tr: "Makineler ve Soğuk Zincir" },
      items: {
        en: [
          "Construction and mining machinery",
          "Machine components and spare parts",
          "Cold storage and refrigeration",
          "Vehicle body manufacturing (karoseri)",
        ],
        tr: [
          "İnşaat ve maden makineleri",
          "Makine bileşenleri ve yedek parçalar",
          "Soğuk hava deposu ve soğutma",
          "Karoseri üretimi",
        ],
      },
    },
  ],
};

// ---------------------------------------------------------------------------
// PROFILES — exhibitor and visitor profiles, detailed and self-identifying.
// ---------------------------------------------------------------------------

export const gemProfiles = {
  inapa: {
    en: {
      exhibitor: [
        "Manufacturers of automotive parts, components and systems",
        "Suppliers of workshop equipment, tools and diagnostics",
        "Producers of tyres, rubber parts and lubricants",
        "EV, battery and charging technology companies",
        "Fastener, hardware and automotive tool brands",
        "Accessory and aftermarket companies seeking Indonesian distributors",
      ],
      visitor: [
        "Vehicle manufacturers and their purchasing organizations",
        "Parts importers, distributors and wholesalers",
        "Service networks, fleet workshops and retailers",
        "Fleet operators and leasing companies",
        "Government agencies and industry associations",
      ],
    },
    tr: {
      exhibitor: [
        "Otomotiv parça, bileşen ve sistem üreticileri",
        "Servis ekipmanı, alet ve arıza tespit cihazı tedarikçileri",
        "Lastik, kauçuk parça ve madeni yağ üreticileri",
        "EV, batarya ve şarj teknolojisi firmaları",
        "Bağlantı elemanı, hırdavat ve otomotiv aleti markaları",
        "Endonezya'da distribütör arayan aksesuar ve aftermarket firmaları",
      ],
      visitor: [
        "Araç üreticileri ve satın alma kuruluşları",
        "Parça ithalatçıları, distribütörler ve toptancılar",
        "Servis ağları, filo atölyeleri ve perakendeciler",
        "Filo işletmecileri ve leasing şirketleri",
        "Kamu kurumları ve sektör dernekleri",
      ],
    },
  },
  logistics: {
    en: {
      exhibitor: [
        "Transport, freight and logistics service providers",
        "Warehouse, racking and intralogistics system suppliers",
        "Forklift, crane and material handling manufacturers",
        "Construction and mining machinery companies",
        "Commercial vehicle, body and component manufacturers",
        "Cold chain equipment and service providers",
      ],
      visitor: [
        "Logistics service providers and freight forwarders",
        "Manufacturing, mining and energy companies",
        "Warehouse, distribution and e-commerce operators",
        "Construction contractors and equipment dealers",
        "Fleet operators and transport companies",
      ],
    },
    tr: {
      exhibitor: [
        "Taşımacılık, yük ve lojistik hizmet sağlayıcıları",
        "Depo, raf ve iç lojistik sistemi tedarikçileri",
        "Forklift, vinç ve yük elleçleme üreticileri",
        "İnşaat ve maden makinesi firmaları",
        "Ticari araç, karoseri ve bileşen üreticileri",
        "Soğuk zincir ekipman ve hizmet sağlayıcıları",
      ],
      visitor: [
        "Lojistik hizmet sağlayıcıları ve taşıyıcılar",
        "Üretim, maden ve enerji firmaları",
        "Depo, dağıtım ve e-ticaret işletmecileri",
        "İnşaat müteahhitleri ve ekipman bayileri",
        "Filo işletmecileri ve taşımacılık firmaları",
      ],
    },
  },
};

// ---------------------------------------------------------------------------
// MARKET SECTIONS — verified statistics with year and source stated in
// plain text, each tied to a commercial opportunity. No promised outcomes.
// ---------------------------------------------------------------------------

export const gemMarket = {
  inapa: {
    en: {
      title: "Why the Indonesian Automotive Market",
      lead: "Indonesia combines one of ASEAN's largest vehicle markets with a fast-developing EV ecosystem. The verified figures below indicate where the commercial openings are for parts, component and technology suppliers.",
      stats: [
        {
          value: "803,687",
          label: "New passenger and commercial vehicles sold (wholesale, 2025)",
          source: "GAIKINDO, 2025",
        },
        {
          value: "6.41M",
          label: "Motorcycles sold domestically (2025)",
          source: "AISI, 2025",
        },
        {
          value: "172.9M",
          label: "Registered motor vehicles in operation (end of 2025)",
          source: "BPS, 2025",
        },
        {
          value: "$5.35B",
          label: "Vehicle and auto-parts imports, January–June 2025 (+31% year on year)",
          source: "BPS, 2025",
        },
        {
          value: "100,000+",
          label: "Battery electric vehicles sold in a single year for the first time (2025)",
          source: "ICCT, 2025",
        },
      ],
      opportunities: [
        "A 172.9-million-vehicle fleet keeps replacement demand for parts, tyres and lubricants constant — the core of the aftermarket opportunity.",
        "Import dependence in parts and components (over $5 billion in the first half of 2025 alone) shows how open the market is to foreign suppliers.",
        "Distributor agreements built at the exhibition give access to a market of over 280 million consumers across thousands of islands.",
        "The EV transition — beyond 100,000 units in 2025 — opens a new component and charging supply chain in its early, relationship-building phase.",
      ],
    },
    tr: {
      title: "Neden Endonezya Otomotiv Pazarı?",
      lead: "Endonezya; ASEAN'ın en büyük araç pazarlarından birini, hızla gelişen bir EV ekosistemiyle birleştiriyor. Aşağıdaki doğrulanmış veriler, parça, bileşen ve teknoloji tedarikçileri için ticari açılımların nerede olduğunu gösteriyor.",
      stats: [
        {
          value: "803.687",
          label: "Satılan yeni binek ve ticari araç (toptan, 2025)",
          source: "GAIKINDO, 2025",
        },
        {
          value: "6,41 milyon",
          label: "Yurt içinde satılan motosiklet (2025)",
          source: "AISI, 2025",
        },
        {
          value: "172,9 milyon",
          label: "Trafikte kayıtlı motorlu araç (2025 sonu)",
          source: "BPS, 2025",
        },
        {
          value: "5,35 milyar $",
          label: "Araç ve otomotiv parçası ithalatı, Ocak–Haziran 2025 (+%31 yıllık)",
          source: "BPS, 2025",
        },
        {
          value: "100.000+",
          label: "Bir yılda ilk kez satılan batarya elektrikli araç (2025)",
          source: "ICCT, 2025",
        },
      ],
      opportunities: [
        "172,9 milyon araçlık filo; parça, lastik ve madeni yağda yenileme talebini sürekli tutuyor — aftermarket fırsatının çekirdeği burası.",
        "Parça ve bileşende ithalat bağımlılığı (yalnızca 2025'in ilk yarısında 5 milyar doların üzerinde) pazarın yabancı tedarikçilere ne kadar açık olduğunu gösteriyor.",
        "Fuarda kurulacak distribütörlük anlaşmaları; binlerce adada 280 milyonu aşkın tüketiciye erişim sağlıyor.",
        "2025'te 100.000 adedi aşan EV geçişi; ilişki kurma aşamasındaki yeni bir bileşen ve şarj tedarik zinciri açıyor.",
      ],
    },
  },
  logistics: {
    en: {
      title: "Why the Indonesian Logistics Market",
      lead: "High logistics costs, record warehouse construction and a national infrastructure agenda make Indonesia one of the most active logistics and machinery markets in ASEAN. The verified figures below show where suppliers fit in.",
      stats: [
        {
          value: "14.29%",
          label: "Logistics costs as a share of GDP, cited by the government — with a stated target of 8%",
          source: "Ministry of Transportation, 2024",
        },
        {
          value: "8.30M",
          label: "Container throughput at Tanjung Priok, Indonesia's main port (2025, +9.2%)",
          source: "Pelindo Regional 2, 2025",
        },
        {
          value: "489,500 m²",
          label: "Record net warehouse absorption in Greater Jakarta (2025)",
          source: "JLL, 2025",
        },
        {
          value: "4,460",
          label: "Heavy equipment units sold in the first half of 2025 (+33.7% year on year)",
          source: "HINABI, 2025",
        },
        {
          value: "$5.57B",
          label: "Estimated cold chain logistics market size (2025)",
          source: "Expert Market Research, 2025",
        },
      ],
      opportunities: [
        "The gap between 14.29% logistics costs and the 8% target is a national efficiency agenda — a direct driver of demand for warehouse systems, automation and fleet technology.",
        "Record warehouse absorption in Greater Jakarta feeds a growing material-handling and racking market.",
        "A growing heavy-equipment park (sales up by a third in early 2025) sustains a large recurring market for spare parts, attachments and components.",
        "Cold chain infrastructure gaps outside Greater Jakarta translate into turnkey equipment and service projects for international suppliers.",
      ],
    },
    tr: {
      title: "Neden Endonezya Lojistik Pazarı?",
      lead: "Yüksek lojistik maliyetleri, rekor depo inşaatı ve ulusal altyapı gündemi; Endonezya'yı ASEAN'ın en hareketli lojistik ve makine pazarlarından biri yapıyor. Aşağıdaki doğrulanmış veriler tedarikçilerin nereye uyduğunu gösteriyor.",
      stats: [
        {
          value: "%14,29",
          label: "GSYH içindeki lojistik maliyet payı (resmi açıklama) — hedef %8",
          source: "Ulaştırma Bakanlığı, 2024",
        },
        {
          value: "8,30 milyon",
          label: "Endonezya'nın ana limanı Tanjung Priok konteyner hacmi (2025, +%9,2)",
          source: "Pelindo Bölge 2, 2025",
        },
        {
          value: "489.500 m²",
          label: "Büyük Cakarta'da rekor net depo emilimi (2025)",
          source: "JLL, 2025",
        },
        {
          value: "4.460",
          label: "2025'in ilk yarısında satılan ağır ekipman adedi (+%33,7 yıllık)",
          source: "HINABI, 2025",
        },
        {
          value: "5,57 milyar $",
          label: "Tahmini soğuk zincir lojistiği pazar büyüklüğü (2025)",
          source: "Expert Market Research, 2025",
        },
      ],
      opportunities: [
        "%14,29 ile %8 hedefi arasındaki fark ulusal bir verimlilik gündemi — depo sistemleri, otomasyon ve filo teknolojisi talebinin doğrudan iticisi.",
        "Büyük Cakarta'daki rekor depo emilimi, büyüyen yük elleçleme ve raf pazarını besliyor.",
        "Büyüyen ağır ekipman parkı (satışlar 2025 başında üçte bir arttı) yedek parça, ataşman ve bileşende büyük, tekrarlayan bir pazarı ayakta tutuyor.",
        "Büyük Cakarta dışındaki soğuk zincir altyapı açıkları, uluslararası tedarikçilere anahtar teslim ekipman ve hizmet projelerine dönüşüyor.",
      ],
    },
  },
};

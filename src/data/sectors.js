// Single source of truth for VIAFA's main sector structure.
//
// Ten main sectors, each with a stable slug used by /industries/:slug.
// Each active exhibition is mapped to exactly ONE main sector and appears
// nowhere else; co-located exhibitions stay inside their main fair's own
// detail page and are never turned into separate portfolio records.
//
// Sectors without an active fair are kept deliberately: they describe the
// industries VIAFA serves and will host future exhibitions. They must never
// present fairs, organizers or dates that VIAFA does not actually represent.

import { SECUREX_PATH } from "./securexSouthAfrica2027";
import { CONTECH_PATH } from "./contechVietnam2027";
import { GEM_INAPA_PATH, GEM_LOGISTICS_PATH } from "./gemIndonesia2027";

export const sectors = [
  {
    slug: "otomotiv-ve-yan-sanayi",
    number: "01",
    icon: "car",
    activeFair: {
      path: GEM_INAPA_PATH,
      name: "INAPA 2027",
      meta: {
        tr: "26–28 Mayıs 2027 · Jakarta, Endonezya",
        en: "26–28 May 2027 · Jakarta, Indonesia",
      },
    },
    title: {
      tr: "Otomotiv ve Yan Sanayi",
      en: "Automotive & Aftermarket",
    },
    card: {
      tr: "Otomotiv parça, aksesuar ve satış sonrası hizmet fuarları.",
      en: "Auto parts, accessories and aftermarket exhibitions.",
    },
    intro: {
      tr: "Otomotiv ve yan sanayi, Türkiye'nin ihracat gelirlerinin önemli bir bölümünü oluşturan, üretim derinliği yüksek bir sektördür. VIAFA, bu sektördeki firmaların hedef pazarlardaki uluslararası fuarlarda alıcılarla buluşmasını, distribütör ve servis ağları kurmasını ve marka bilinirliğini artırmasını destekler. Katılım süreçlerinin tamamında stand planlamasından seyahat organizasyonuna kadar profesyonel danışmanlık sunar.",
      en: "Automotive and aftermarket is a high-depth manufacturing sector representing a significant share of Türkiye's export revenue. VIAFA helps companies in this sector meet buyers at international exhibitions in their target markets, build distributor and service networks and grow brand awareness. Professional guidance covers the entire participation process, from stand planning to travel logistics.",
    },
    groups: {
      tr: [
        "Motor ve aktarma organları bileşenleri",
        "Fren, süspansiyon ve direksiyon sistemleri",
        "Elektrik, elektronik ve aydınlatma ürünleri",
        "Otomotiv aksesuarları ve tuning ürünleri",
        "Yedek parça ve satış sonrası hizmetler",
        "Lastik, akü ve lubricants ürünleri",
      ],
      en: [
        "Engine and drivetrain components",
        "Brake, suspension and steering systems",
        "Automotive electrical, electronic and lighting products",
        "Accessories and tuning products",
        "Spare parts and aftermarket services",
        "Tyres, batteries and lubricants",
      ],
    },
  },
  {
    slug: "madencilik",
    number: "02",
    icon: "pickaxe",
    activeFair: null,
    title: {
      tr: "Madencilik",
      en: "Mining",
    },
    card: {
      tr: "Madencilik teknolojileri, ekipman ve tesis çözümleri.",
      en: "Mining technologies, equipment and plant solutions.",
    },
    intro: {
      tr: "Madencilik sektörü; maden çıkarma, cevher işleme ve mineral zenginleştirme süreçlerinde yüksek yatırımlı makine ve ekipman talebi üretir. VIAFA bu sektördeki üreticilerin ve tedarikçilerin, madencilik faaliyetlerinin yoğun olduğu bölgelerdeki uluslararası fuarlarda doğru alıcı kitleye ulaşması için çalışır. Hedef pazar analizi, fuar seçimi ve katılım yönetimi VIAFA'nın uzmanlık alanlarıdır.",
      en: "The mining sector generates high-investment demand for machinery and equipment across extraction, ore processing and mineral beneficiation. VIAFA works with manufacturers and suppliers in this sector to reach the right buyers at international exhibitions in regions with intensive mining activity. Target market analysis, exhibition selection and participation management are core VIAFA services.",
    },
    groups: {
      tr: [
        "Maden çıkarma ve ocak ekipmanları",
        "Kırma, öğütme ve eleme teknolojileri",
        "Cevher işleme ve zenginleştirme tesisleri",
        "Madencilik güvenlik ekipmanları",
        "Taşıma, yükleme ve nakliye sistemleri",
        "Yedek parça ve bakım hizmetleri",
      ],
      en: [
        "Extraction and open-pit equipment",
        "Crushing, grinding and screening technologies",
        "Ore processing and beneficiation plants",
        "Mining safety equipment",
        "Conveying, loading and haulage systems",
        "Spare parts and maintenance services",
      ],
    },
  },
  {
    slug: "insaat-ve-altyapi",
    number: "03",
    icon: "hardhat",
    activeFair: {
      path: CONTECH_PATH,
      name: "CONTECH Vietnam 2027",
      meta: {
        tr: "17–19 Ağustos 2027 · Hanoi, Vietnam",
        en: "17–19 August 2027 · Hanoi, Vietnam",
      },
    },
    title: {
      tr: "İnşaat ve Altyapı",
      en: "Construction & Infrastructure",
    },
    card: {
      tr: "İnşaat makineleri, yapı malzemeleri ve altyapı teknolojileri.",
      en: "Construction machinery, building materials and infrastructure technologies.",
    },
    intro: {
      tr: "İnşaat ve altyapı sektörü, kentleşme ve kamu yatırımlarının doğrudan etkisindeki, makine ve malzeme ihracatı için güçlü pazarlar sunan bir alandır. VIAFA, bu sektördeki firmaların uluslararası fuarlarda müteahhitler, distribütörler ve kiralık ekipman firmalarıyla bağlantı kurmasını sağlar. Organizatörlerle yürütülen temsilcilik ve iş birliği süreçleri, katılımcılara güvenilir ve planlanabilir bir fuar deneyimi sunar.",
      en: "Construction and infrastructure is a sector directly shaped by urbanisation and public investment, offering strong markets for machinery and materials exports. VIAFA connects companies in this sector with contractors, distributors and equipment rental companies at international exhibitions. Representation and cooperation processes managed with organizers give participants a reliable, plannable exhibition experience.",
    },
    groups: {
      tr: [
        "İnşaat makineleri ve ağır ekipman",
        "Yapı malzemeleri ve kimyasalları",
        "Altyapı ve yol yapım teknolojileri",
        "İskele, kalıp ve taşıma sistemleri",
        "Madencilik ve taşocağı ekipmanları",
        "İnşaat araçları ve üzeri ekipmanlar",
      ],
      en: [
        "Construction machinery and heavy equipment",
        "Building materials and construction chemicals",
        "Infrastructure and road-building technologies",
        "Scaffolding, formwork and lifting systems",
        "Mining and quarrying equipment",
        "Construction vehicles and body equipment",
      ],
    },
  },
  {
    slug: "enerji",
    number: "04",
    icon: "zap",
    activeFair: null,
    title: {
      tr: "Enerji",
      en: "Energy",
    },
    card: {
      tr: "Geleneksel ve yenilenebilir enerji teknolojileri.",
      en: "Conventional and renewable energy technologies.",
    },
    intro: {
      tr: "Enerji sektörü; üretim, iletim, dağıtım ve depolama alanlarında küresel dönüşümün en hızlı yaşandığı pazarlardan biridir. VIAFA, enerji üreticileri, ekipman tedarikçileri ve mühendislik firmalarının bu dönüşüme uygun uluslararası fuarlarda yer almasını destekler. Hedef pazarlardaki düzenlemeleri ve alıcı profillerini analiz ederek doğru fuar seçimini yapar.",
      en: "Energy is one of the fastest-transforming global markets across generation, transmission, distribution and storage. VIAFA supports power producers, equipment suppliers and engineering firms in taking part in international exhibitions aligned with this transformation. Target market regulations and buyer profiles are analysed to make the right exhibition choice.",
    },
    groups: {
      tr: [
        "Jeneratör ve güç sistemleri",
        "Güneş, rüzgar ve diğer yenilenebilir teknolojiler",
        "Enerji iletim ve dağıtım ekipmanları",
        "Enerji depolama çözümleri",
        "Kablolar, panolar ve şalt ekipmanları",
        "Enerji verimliliği ve ölçüm sistemleri",
      ],
      en: [
        "Generators and power systems",
        "Solar, wind and other renewable technologies",
        "Transmission and distribution equipment",
        "Energy storage solutions",
        "Cables, switchboards and switchgear",
        "Energy efficiency and metering systems",
      ],
    },
  },
  {
    slug: "gida-ve-tarim",
    number: "05",
    icon: "wheat",
    activeFair: null,
    title: {
      tr: "Gıda ve Tarım",
      en: "Food & Agriculture",
    },
    card: {
      tr: "Gıda işleme, paketleme ve tarım teknolojileri.",
      en: "Food processing, packaging and agricultural technologies.",
    },
    intro: {
      tr: "Gıda ve tarım sektörü, artan dünya nüfusu ve değişen tüketim alışkanlıklarıyla sürekli büyüyen bir pazar oluşturur. Türkiye, tarımsal üretim ve gıda işleme kapasitesiyle bu pazarda güçlü bir tedarikçi konumundadır. VIAFA, sektör firmalarının hedef ülkelerdeki gıda, tarım ve paketleme fuarlarında alıcılar ve distribütörlerle buluşmasını sağlar.",
      en: "Food and agriculture forms a continuously growing market driven by global population growth and changing consumption habits. With its agricultural production and food processing capacity, Türkiye is a strong supplier in this market. VIAFA brings sector companies together with buyers and distributors at food, agriculture and packaging exhibitions in target countries.",
    },
    groups: {
      tr: [
        "Gıda işleme ve üretim hatları",
        "Gıda paketleme makineleri ve malzemeleri",
        "Tarım makineleri ve ekipmanları",
        "Sulama ve sera teknolojileri",
        "Soğuk zincir ve gıda güvenliği çözümleri",
        "Gıda katkı maddeleri ve bileşenleri",
      ],
      en: [
        "Food processing and production lines",
        "Food packaging machinery and materials",
        "Agricultural machinery and equipment",
        "Irrigation and greenhouse technologies",
        "Cold chain and food safety solutions",
        "Food additives and ingredients",
      ],
    },
  },
  {
    slug: "endustri-ve-imalat",
    number: "06",
    icon: "factory",
    activeFair: null,
    title: {
      tr: "Endüstri ve İmalat",
      en: "Industry & Manufacturing",
    },
    card: {
      tr: "Üretim teknolojileri, CNC, otomasyon ve kaynak çözümleri.",
      en: "Production technologies, CNC, automation and welding solutions.",
    },
    intro: {
      tr: "Endüstri ve imalat sektörü, Türkiye'nin ihracat motoru konumundaki makine ve üretim teknolojileri alanını kapsar. VIAFA, üreticilerin teknoloji pazarlarındaki uluslararası fuarlarda sanayi alıcıları, entegratörler ve distribütörlerle bağlantı kurmasını sağlar. Fuar seçiminde sektörün teknoloji yoğunluğu ve alıcı beklentileri esas alınır.",
      en: "Industry and manufacturing covers the machinery and production technology field that is the engine of Türkiye's exports. VIAFA connects manufacturers with industrial buyers, integrators and distributors at international exhibitions in technology markets. Exhibition selection is based on the sector's technology intensity and buyer expectations.",
    },
    groups: {
      tr: [
        "CNC takım tezgahları ve işleme teknolojileri",
        "Kaynak, kesme ve şekillendirme teknolojileri",
        "Endüstriyel otomasyon ve robotik",
        "Hidrolik ve pnömatik bileşenler",
        "Kalıp, fikstür ve bağlantı elemanları",
        "Üretim yazılımları ve dijitalleşme çözümleri",
      ],
      en: [
        "CNC machine tools and machining technologies",
        "Welding, cutting and forming technologies",
        "Industrial automation and robotics",
        "Hydraulic and pneumatic components",
        "Moulds, fixtures and fasteners",
        "Production software and digitalisation solutions",
      ],
    },
  },
  {
    slug: "tasimacilik-ve-lojistik",
    number: "07",
    icon: "truck",
    activeFair: {
      path: GEM_LOGISTICS_PATH,
      name: "Transport & Logistics Indonesia 2027",
      meta: {
        tr: "26–28 Mayıs 2027 · Jakarta, Endonezya",
        en: "26–28 May 2027 · Jakarta, Indonesia",
      },
    },
    title: {
      tr: "Taşımacılık ve Lojistik",
      en: "Transport & Logistics",
    },
    card: {
      tr: "Taşımacılık, depolama, tedarik zinciri ve filo teknolojileri.",
      en: "Transport, warehousing, supply chain and fleet technologies.",
    },
    intro: {
      tr: "Taşımacılık ve lojistik sektörü, e-ticaretin büyümesi, liman yatırımları ve tedarik zincirlerinin yeniden yapılanmasıyla hızla büyüyen bir pazardır. VIAFA, araç üstü ekipmanlardan depo otomasyonuna uzanan geniş ürün yelpazesine sahip firmaların uluslararası fuarlarda doğru alıcılarla buluşmasını sağlar. Katılım sürecinin tüm aşamalarında operasyonel destek sunar.",
      en: "Transport and logistics is a rapidly growing market driven by e-commerce expansion, port investments and the restructuring of supply chains. VIAFA brings companies with a broad product range, from on-vehicle equipment to warehouse automation, together with the right buyers at international exhibitions. Operational support is provided at every stage of participation.",
    },
    groups: {
      tr: [
        "Ticari araçlar ve üzeri ekipmanlar",
        "Depolama ve raf sistemleri",
        "Forklift ve iç lojistik ekipmanları",
        "Tedarik zinciri ve filo yönetim yazılımları",
        "Soğuk zincir taşımacılık çözümleri",
        "Kargo, paketleme ve elleçleme sistemleri",
      ],
      en: [
        "Commercial vehicles and body equipment",
        "Warehousing and racking systems",
        "Forklifts and intralogistics equipment",
        "Supply chain and fleet management software",
        "Cold chain transport solutions",
        "Cargo, packaging and handling systems",
      ],
    },
  },
  {
    slug: "guvenlik-ve-is-guvenligi",
    number: "08",
    icon: "shield",
    activeFair: {
      path: SECUREX_PATH,
      name: "Securex South Africa 2027",
      meta: {
        tr: "1–3 Haziran 2027 · Johannesburg, Güney Afrika",
        en: "1–3 June 2027 · Johannesburg, South Africa",
      },
    },
    title: {
      tr: "Güvenlik ve İş Güvenliği",
      en: "Security & Safety",
    },
    card: {
      tr: "Güvenlik teknolojileri, İSG ve yangın güvenliği çözümleri.",
      en: "Security technology, occupational safety and fire protection solutions.",
    },
    intro: {
      tr: "Güvenlik ve iş güvenliği sektörü, düzenleyici gerekliliklerin ve kurumsal risk yönetiminin yükselişiyle istikrarlı talep üreten bir alandır. VIAFA, Türkiye'nin güçlü üretim kapasitesine sahip olduğu bu alanda, firmaların Afrika başta olmak üzere hedef pazarlardaki uluslararası fuarlarda yer almasını destekler. Organizatörlerle kurulan iş birlikleri güvenilir katılım süreçleri sağlar.",
      en: "Security and occupational safety is a sector generating steady demand, driven by regulatory requirements and rising corporate risk management. In this field where Türkiye has strong production capacity, VIAFA supports companies in taking part in international exhibitions in target markets, starting with Africa. Cooperation established with organizers provides reliable participation processes.",
    },
    groups: {
      tr: [
        "Fiziksel ve elektronik güvenlik sistemleri",
        "Kişisel koruyucu donanım (KKD)",
        "İş sağlığı ve güvenliği ürünleri",
        "Yangın algılama ve söndürme sistemleri",
        "Acil durum ve tahliye ekipmanları",
        "Tesis yönetimi ve servis çözümleri",
      ],
      en: [
        "Physical and electronic security systems",
        "Personal protective equipment (PPE)",
        "Occupational health and safety products",
        "Fire detection and suppression systems",
        "Emergency and evacuation equipment",
        "Facilities management and service solutions",
      ],
    },
  },
  {
    slug: "teknoloji",
    number: "09",
    icon: "cpu",
    activeFair: null,
    title: {
      tr: "Teknoloji",
      en: "Technology",
    },
    card: {
      tr: "Dijital çözümler, yazılım ve yenilikçi teknolojiler.",
      en: "Digital solutions, software and innovative technologies.",
    },
    intro: {
      tr: "Teknoloji sektörü, her sanayi alanının dijitalleşme ihtiyacından doğan taleple büyür. VIAFA, yazılım, donanım ve teknoloji hizmetleri üreten firmaların hedef pazarlarındaki uluslararası fuarlarda iş ortakları, yatırımcılar ve kurumsal alıcılarla bağlantı kurmasını sağlar. Fuar seçiminde sektörün hızlı değişen gündemi yakından takip edilir.",
      en: "The technology sector grows on demand arising from the digitalisation needs of every industrial field. VIAFA helps firms producing software, hardware and technology services connect with business partners, investors and corporate buyers at international exhibitions in their target markets. The sector's fast-moving agenda is closely followed in exhibition selection.",
    },
    groups: {
      tr: [
        "Kurumsal yazılım ve bulut çözümleri",
        "Yapay zeka ve veri analitiği",
        "Siber güvenlik çözümleri",
        "IoT ve bağlı cihaz teknolojileri",
        "Akıllı şehir ve dijital altyapı",
        "B2B platformlar ve e-ticaret teknolojileri",
      ],
      en: [
        "Enterprise software and cloud solutions",
        "Artificial intelligence and data analytics",
        "Cybersecurity solutions",
        "IoT and connected device technologies",
        "Smart city and digital infrastructure",
        "B2B platforms and e-commerce technologies",
      ],
    },
  },
  {
    slug: "is-hizmetleri",
    number: "10",
    icon: "briefcase",
    activeFair: null,
    title: {
      tr: "İş Hizmetleri",
      en: "Business Services",
    },
    card: {
      tr: "Danışmanlık, finans, eğitim ve kurumsal hizmetler.",
      en: "Consulting, finance, education and corporate services.",
    },
    intro: {
      tr: "İş hizmetleri sektörü, ihracatçıların ve yatırımcıların uluslararasılaşma yolculuğunda ihtiyaç duyduğu danışmanlık, finans, eğitim ve operasyonel destek hizmetlerini kapsar. VIAFA, bu alanda hizmet üreten firmaların uluslararası fuarlarda hedef müşteri segmentlerine ulaşmasını destekler. Hedef pazarın ekonomik yapısı ve alıcı davranışları değerlendirilerek doğru fuar önerilir.",
      en: "Business services covers the consulting, finance, education and operational support services that exporters and investors need on their internationalisation journey. VIAFA supports firms providing services in this field to reach target customer segments at international exhibitions. The right exhibition is recommended by evaluating the target market's economic structure and buyer behaviour.",
    },
    groups: {
      tr: [
        "Uluslararası ticaret danışmanlığı",
        "Dış ticaret finansmanı ve sigorta",
        "Eğitim ve insan kaynakları hizmetleri",
        "Lojistik ve gümrük danışmanlığı",
        "Hukuk ve uyum hizmetleri",
        "Pazar araştırma ve iş geliştirme",
      ],
      en: [
        "International trade consulting",
        "Trade finance and insurance",
        "Education and human resources services",
        "Logistics and customs consulting",
        "Legal and compliance services",
        "Market research and business development",
      ],
    },
  },
];

export function getSectorBySlug(slug) {
  return sectors.find((sector) => sector.slug === slug) ?? null;
}

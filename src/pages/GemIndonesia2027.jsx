import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SEO from "../components/seo/SEO";
import { useTranslation } from "../hooks/useTranslation";
import "./GemIndonesia2027.css";

const events = {
  inapa: {
    name: "INAPA 2027",
    slug: "inapa-2027",
    label: ["Automotive Industry Exhibition", "Otomotiv Endüstrisi Fuarı"],
    description: ["An international B2B meeting point for automotive parts, aftermarket products, equipment and mobility technologies.", "Otomotiv parçaları, satış sonrası ürünler, ekipman ve mobilite teknolojilerine yönelik uluslararası B2B buluşma noktası."],
    sectors: [
      ["automotive", "INAPA", "Automotive parts, accessories, electronics and workshop equipment.", "Otomotiv parçaları, aksesuarlar, elektronik ve servis ekipmanları."],
      ["inabike", "INABIKE", "Motorcycles, scooters, parts and accessories.", "Motosiklet, scooter, yedek parça ve aksesuarlar."],
      ["tyre-rubber", "Tyre & Rubber Indonesia", "Tyres, wheels, rubber products and manufacturing equipment.", "Lastik, jant, kauçuk ürünleri ve üretim ekipmanları."],
      ["lube", "Lube Indonesia", "Lubricants, greases, additives and maintenance products.", "Madeni yağlar, gresler, katkı maddeleri ve bakım ürünleri."],
      ["ev-charging", "EV & Charging Indonesia", "Electric vehicles, batteries and charging technologies.", "Elektrikli araçlar, bataryalar ve şarj teknolojileri."],
      ["fastener-hardware", "Fastener & Hardware Indonesia", "Fasteners, industrial hardware and related technologies.", "Bağlantı elemanları, endüstriyel hırdavat ve ilgili teknolojiler."]
    ]
  },
  logistics: {
    name: "Transport & Logistics Indonesia 2027",
    slug: "transport-logistics-indonesia-2027",
    label: ["Transport & Logistics Exhibition", "Taşımacılık ve Lojistik Fuarı"],
    description: ["An international B2B platform for transport, logistics, warehousing, material handling and related industrial technologies.", "Taşımacılık, lojistik, depolama, yük elleçleme ve ilgili endüstriyel teknolojilere yönelik uluslararası B2B platformu."],
    sectors: [
      ["logistics", "Transport & Logistics Indonesia", "Freight services, warehouse systems, automation and supply chain technologies.", "Yük taşımacılığı, depo sistemleri, otomasyon ve tedarik zinciri teknolojileri."],
      ["forklift", "Forklift Indonesia", "Forklifts, lifting equipment and material handling systems.", "Forkliftler, kaldırma ekipmanları ve yük elleçleme sistemleri."],
      ["conmine", "CONMINE", "Construction and mining machinery, heavy equipment and components.", "İnşaat ve maden makineleri, ağır ekipman ve parçaları."],
      ["cold-storage", "Cold Storage & Logistics Indonesia", "Industrial refrigeration, cold storage and cold chain logistics.", "Endüstriyel soğutma, soğuk hava depoları ve soğuk zincir lojistiği."],
      ["commercial-vehicles", "Commercial Vehicles / Karoseri", "Commercial vehicles, trailers, bodywork and vehicle-mounted equipment.", "Ticari araçlar, treylerler, karoser ve araç üstü ekipmanlar."]
    ]
  }
};

export default function GemIndonesia2027({ event }) {
  const { language } = useTranslation();
  const tr = language === "tr";
  const i = tr ? 1 : 0;
  const data = events[event];
  const other = events[event === "inapa" ? "logistics" : "inapa"];
  const cta = tr ? "Katılım Bilgisi Al" : "Request Participation Information";
  return <>
    <SEO title={data.name} description={data.description[i]} canonical={"/exhibition-detail/" + data.slug} noIndex />
    <Header />
    <main className="gem-2027">
      <section className="exhibition-detail-hero contech-hero">
        <div className="container detail-hero-grid">
          <div className="detail-hero-content">
            <p className="section-label">{data.label[i]}</p>
            <h1 lang="en">{data.name}</h1>
            <p className="detail-hero-description">{data.description[i]}</p>
            <div className="detail-meta">
              <div><strong>{tr ? "Tarih" : "Date"}</strong><span>{tr ? "26–28 Mayıs 2027" : "26–28 May 2027"}</span></div>
              <div><strong>{tr ? "Fuar Alanı" : "Venue"}</strong><span>Jakarta International Expo (JIExpo), Jakarta</span></div>
              <div><strong>{tr ? "Organizatör" : "Organizer"}</strong><span>GEM Indonesia</span></div>
            </div>
            <Link to="/contact" className="btn btn-primary">{cta}</Link>
          </div>
          <div className="gem-hero-panel">
            <p>Indonesia Automotive &amp; Logistics Week</p>
            <strong>{data.name}</strong>
            <span>Jakarta · 2027</span>
          </div>
        </div>
      </section>
      <section className="section-spacing">
        <div className="container">
          <p className="section-label">{tr ? "Fuar kapsamı" : "Exhibition scope"}</p>
          <h2>{tr ? "Sektörler ve eş zamanlı fuarlar" : "Sectors and co-located exhibitions"}</h2>
          <p>{tr ? "İlgilendiğiniz ürün grubunu seçerek ilgili sektörü inceleyin." : "Explore the sector relevant to your products."}</p>
          <nav className="gem-sector-nav" aria-label={tr ? "Sektörler" : "Sectors"}>
            {data.sectors.map(([id,name]) => <a key={id} href={"#" + id}>{name}</a>)}
          </nav>
          <div className="gem-sector-grid">
            {data.sectors.map(([id,name,en, turkish]) => <article id={id} key={id} className="gem-sector-card">
              <h3 lang="en">{name}</h3><p>{tr ? turkish : en}</p>
            </article>)}
          </div>
        </div>
      </section>
      <section className="section-spacing">
        <div className="container">
          <p className="section-label">{tr ? "Eş zamanlı ana fuar" : "Concurrent main exhibition"}</p>
          <h2>{other.name}</h2><p>{other.description[i]}</p>
          <Link to={"/exhibition-detail/" + other.slug} className="btn btn-primary">{tr ? "Fuarı İncele" : "View Exhibition"}</Link>
        </div>
      </section>
      <section className="exhibition-detail-cta section-spacing">
        <div className="container"><div className="cta-card">
          <h2>{tr ? "Katılım seçeneklerini öğrenin" : "Explore participation options"}</h2>
          <p className="cta-description">{tr ? "Stant seçenekleri, güncel yer durumu ve başvuru süreci hakkında VIAFA ile iletişime geçin." : "Contact VIAFA for booth options, current availability and application information."}</p>
          <Link to="/contact" className="btn btn-primary">{cta}</Link>
        </div></div>
      </section>
    </main>
    <Footer />
  </>;
}

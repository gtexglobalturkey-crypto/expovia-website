import { Link, useParams } from "react-router-dom";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import SEO from "../components/seo/SEO";
import NotFound from "./NotFound";

import { getSectorBySlug } from "../data/sectors";
import { useTranslation } from "../hooks/useTranslation";

import "../styles/industries/industry-detail.css";

function IndustryDetail() {
  const { sectorSlug } = useParams();
  const { language } = useTranslation();
  const sector = getSectorBySlug(sectorSlug);

  if (!sector) {
    return <NotFound />;
  }

  const title = sector.title[language];
  const fair = sector.activeFair;

  const content = {
    en: {
      label: "Industries",
      groupsTitle: "Product & Service Groups",
      groupsIntro:
        "Typical product and service groups represented at international exhibitions in this industry.",
      fairLabel: "Current Exhibition Opportunity",
      fairButton: "View Exhibition",
      noFairTitle:
        "Exhibition portfolio for this sector is being developed",
      noFairText:
        "VIAFA is expanding its international exhibition portfolio sector by sector. If your company is active in this industry and would like to be informed about exhibition opportunities in your target markets, share your products and goals with us.",
      ctaLabel: "Participate with VIAFA",
      ctaTitle: `Planning International Exhibition Participation in ${title}?`,
      ctaText:
        "VIAFA evaluates your products, target markets and commercial goals, and supports your company throughout the entire exhibition participation process.",
      ctaButton: "Contact VIAFA",
    },

    tr: {
      label: "Sektörler",
      groupsTitle: "Ürün ve Hizmet Grupları",
      groupsIntro:
        "Bu sektördeki uluslararası fuarlarda öne çıkan tipik ürün ve hizmet grupları.",
      fairLabel: "Güncel Fuar Fırsatı",
      fairButton: "Fuarı İncele",
      noFairTitle:
        "Bu sektördeki fuar portföyümüz geliştiriliyor",
      noFairText:
        "VIAFA, uluslararası fuar portföyünü sektör sektör büyütmektedir. Şirketiniz bu sektörde faaliyet gösteriyor ve hedef pazarlarınızdaki fuar fırsatlarından haberdar olmak istiyorsanız, ürünlerinizi ve hedeflerinizi bizimle paylaşın.",
      ctaLabel: "VIAFA ile Katılın",
      ctaTitle: `${title} alanında uluslararası fuar katılımı mı planlıyorsunuz?`,
      ctaText:
        "VIAFA; ürünlerinizi, hedef pazarlarınızı ve ticari hedeflerinizi değerlendirir, fuar katılım sürecinin tamamında şirketinize destek olur.",
      ctaButton: "VIAFA ile İletişime Geçin",
    },
  };

  const t = content[language];

  return (
    <>
      <SEO
        title={`${title} | VIAFA`}
        description={
          language === "tr"
            ? sector.intro.tr
            : sector.intro.en
        }
        canonical={`/industries/${sector.slug}`}
      />

      <Header />

      <main className="industry-detail-page">
        <section className="industry-detail-hero">
          <div className="container">
            <p className="section-label">{t.label}</p>

            <h1>{title}</h1>

            <p className="industry-detail-hero__intro">
              {sector.intro[language]}
            </p>
          </div>
        </section>

        <section className="industry-detail-fair">
          <div className="container">
            <p className="section-label">{t.fairLabel}</p>

            {fair ? (
              <Link
                to={fair.path}
                className="industry-detail-fair__card"
              >
                <div className="industry-detail-fair__info">
                  <h2>{fair.name}</h2>

                  <p>{fair.meta[language]}</p>
                </div>

                <span className="industry-detail-fair__button">
                  {t.fairButton}

                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            ) : (
              <div className="industry-detail-fair__card industry-detail-fair__card--empty">
                <h2>{t.noFairTitle}</h2>

                <p>{t.noFairText}</p>
              </div>
            )}
          </div>
        </section>

        <section className="industry-detail-groups">
          <div className="container">
            <h2>{t.groupsTitle}</h2>

            <p className="industry-detail-groups__intro">
              {t.groupsIntro}
            </p>

            <ul className="industry-detail-groups__grid">
              {sector.groups[language].map((group) => (
                <li key={group}>{group}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="industry-detail-cta">
          <div className="container">
            <div className="industry-detail-cta__card">
              <p className="section-label">{t.ctaLabel}</p>

              <h2>{t.ctaTitle}</h2>

              <p>{t.ctaText}</p>

              <Link
                to={`/contact?industry=${encodeURIComponent(title)}`}
                className="industry-detail-cta__button"
              >
                {t.ctaButton}

                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default IndustryDetail;

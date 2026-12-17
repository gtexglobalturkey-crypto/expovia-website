import { useTranslation } from "../../../hooks/useTranslation";

import { gemProductCategories } from "../../../data/gemIndonesia2027";

// Exhibited product groups as categorized cards, grounded in the
// organizers' published scope (see gemIndonesia2027.js).
function GemProducts({ event }) {
  const { language } = useTranslation();
  const categories = gemProductCategories[event];

  const content = {
    en: {
      label: "Exhibited Products",
      title: "Exhibited Product Groups",
      description:
        "The scope of the platform at a glance — grouped by the industries it serves.",
    },
    tr: {
      label: "Sergilenen Ürünler",
      title: "Sergilenen Ürün Grupları",
      description:
        "Platformun kapsamı tek bakışta — hizmet verdiği endüstrilere göre gruplanmış.",
    },
  };

  const t = content[language];

  return (
    <section
      id="products"
      className="gem-products section-spacing"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {t.label}
          </p>

          <h2>{t.title}</h2>

          <p>{t.description}</p>
        </div>

        <div className="gem-product-grid">
          {categories.map((category) => (
            <article
              key={category.title.en}
              className="gem-product-card"
            >
              <h3>{category.title[language]}</h3>

              <ul>
                {category.items[language].map((item) => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GemProducts;

import { useTranslation } from "../../../hooks/useTranslation";

import { gemProductGroups } from "../../../data/gemIndonesia2027";

// Exhibited product groups, grounded in the organizers' own scope
// sentences (see gemIndonesia2027.js). No items added beyond them.
function GemProducts({ event }) {
  const { language } = useTranslation();
  const groups = gemProductGroups[event][language];

  const content = {
    en: {
      label: "Exhibited Products",
      title: "Exhibited Product Groups",
      description:
        "The scope below follows the organizer's published event profile for the platform.",
    },
    tr: {
      label: "Sergilenen Ürünler",
      title: "Sergilenen Ürün Grupları",
      description:
        "Aşağıdaki kapsam, organizatörün platform için yayımladığı etkinlik profilini izler.",
    },
  };

  const t = content[language];

  return (
    <section className="gem-products section-spacing">
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {t.label}
          </p>

          <h2>{t.title}</h2>

          <p>{t.description}</p>
        </div>

        <ul className="gem-scope-list">
          {groups.map((group) => (
            <li key={group}>
              {group}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default GemProducts;

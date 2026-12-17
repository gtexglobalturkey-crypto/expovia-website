import { useTranslation } from "../../../hooks/useTranslation";

import { gemProfiles } from "../../../data/gemIndonesia2027";

// Exhibitor and visitor profile sections. Qualitative only — no
// attendance or exhibitor numbers are published.
function GemProfiles({ event }) {
  const { language } = useTranslation();
  const profiles = gemProfiles[event][language];

  const content = {
    en: {
      label: "Event Profiles",
      exhibitorTitle: "Exhibitor Profile",
      visitorTitle: "Visitor Profile",
    },
    tr: {
      label: "Etkinlik Profilleri",
      exhibitorTitle: "Katılımcı Profili",
      visitorTitle: "Ziyaretçi Profili",
    },
  };

  const t = content[language];

  return (
    <section className="gem-profiles section-spacing">
      <div className="container">
        <div className="section-header">
          <p className="section-label">
            {t.label}
          </p>
        </div>

        <div className="gem-profile-grid">
          <article className="gem-profile-card">
            <h2>{t.exhibitorTitle}</h2>

            <ul>
              {profiles.exhibitor.map((item) => (
                <li key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="gem-profile-card">
            <h2>{t.visitorTitle}</h2>

            <ul>
              {profiles.visitor.map((item) => (
                <li key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export default GemProfiles;

import {
  createContext,
  useEffect,
  useMemo,
  useState,
} from "react";

// Context and provider live together by design; splitting them only for
// react-refresh adds indirection without benefit in this app.
// eslint-disable-next-line react-refresh/only-export-components
export const LanguageContext = createContext(null);

const DEFAULT_LANGUAGE = "en";
const STORAGE_KEY = "expovia-language";

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem(STORAGE_KEY);

    if (savedLanguage === "tr" || savedLanguage === "en") {
      return savedLanguage;
    }

    return DEFAULT_LANGUAGE;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (nextLanguage) => {
    if (nextLanguage !== "en" && nextLanguage !== "tr") {
      return;
    }

    setLanguage(nextLanguage);
  };

  const value = useMemo(
    () => ({
      language,
      changeLanguage,
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
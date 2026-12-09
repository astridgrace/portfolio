import React, { createContext, useContext, useEffect, useState } from "react";
import translations from "./translations";

const STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG = "en";

const LanguageContext = createContext({
  lang: DEFAULT_LANG,
  t: translations[DEFAULT_LANG],
  toggleLang: () => {},
});

const readSavedLang = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "fr" || saved === "en" ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(readSavedLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage can be unavailable (private mode): the switch still works.
    }
  }, [lang]);

  const toggleLang = () => setLang((current) => (current === "en" ? "fr" : "en"));

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_LANGUAGE, LANGUAGES, translations } from "../data/translations";

const STORAGE_KEY = "arthurdev.lang";

const readInitialLanguage = () => {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (LANGUAGES.includes(stored)) return stored;

  const browser = window.navigator.language?.slice(0, 2);
  return LANGUAGES.includes(browser) ? browser : DEFAULT_LANGUAGE;
};

export function useLanguage() {
  const [language, setLanguageState] = useState(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const setLanguage = useCallback((next) => {
    if (LANGUAGES.includes(next)) setLanguageState(next);
  }, []);

  return { language, setLanguage, t: translations[language] };
}

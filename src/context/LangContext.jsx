import React, { createContext, useContext, useEffect, useState } from 'react';

const LangContext = createContext({
  lang: 'tr',
  setLang: () => {},
  toggleLang: () => {},
  t: (obj) => (typeof obj === 'string' ? obj : obj?.tr ?? ''),
});

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('site_lang');
      return saved === 'en' ? 'en' : 'tr';
    } catch {
      return 'tr';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('site_lang', lang);
    } catch {
      // Ignore storage errors in private mode
    }
    window.dispatchEvent(new Event('languagechange'));
  }, [lang]);

  const setLang = (next) => {
    if (next === 'tr' || next === 'en') setLangState(next);
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  const t = (val) => {
    if (val == null) return '';
    if (typeof val === 'string') return val;
    return val[lang] ?? val.tr ?? val.en ?? '';
  };

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

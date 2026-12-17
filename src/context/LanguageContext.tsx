import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'fr' | 'en';

export interface LocalizedText {
  fr: string;
  en: string;
}

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (fr: string, en: string) => string;
  pick: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('mb-lang');
      if (saved === 'fr' || saved === 'en') return saved;
    } catch {
      // ignore storage restrictions
    }
    return 'fr';
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem('mb-lang', next);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const pick = (text: LocalizedText) => (lang === 'fr' ? text.fr : text.en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};

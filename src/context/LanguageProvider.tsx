import React, { useEffect, useState } from 'react';
import { LanguageContext, type Language, type LocalizedText } from './LanguageContext';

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

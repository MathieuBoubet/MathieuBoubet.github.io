import React, { useEffect, useState } from 'react';
import { LanguageContext, type Language, type LocalizedText } from './LanguageContext';

/** Un texte commun aux deux langues est écrit à la française : 1 260 g, 143,8 MHz, 94,3 %. */
const toEnglishNumbers = (text: string) =>
  text
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/(\d)[ \u00a0\u202f](?=\d{3}(?!\d))/g, '$1,')
    .replace(/[ \u00a0\u202f]%/g, '%');

/** Espace insécable avant « : ; ? ! % » pour que le signe ne passe jamais seul à la ligne. */
const keepPunctuation = (text: string) => text.replace(/ (?=[:;?!%»])/g, '\u00a0');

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

  const t = (fr: string, en: string) => (lang === 'fr' ? keepPunctuation(fr) : en);
  const pick = (text: string | LocalizedText) =>
    typeof text === 'string' ? t(text, toEnglishNumbers(text)) : t(text.fr, text.en);
  const num = (value: string) => (lang === 'fr' ? value.replace('.', ',') : value);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, pick, num }}>
      {children}
    </LanguageContext.Provider>
  );
};

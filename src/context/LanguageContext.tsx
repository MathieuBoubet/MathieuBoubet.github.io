import { createContext, useContext } from 'react';

export type Language = 'fr' | 'en';

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (fr: string, en: string) => string;
  pick: (text: string | LocalizedText) => string;
  /** Nombre calculé (« 15.3 ») affiché avec la virgule en français. À n'utiliser qu'à l'affichage. */
  num: (value: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};

import type { Language } from '../context/LanguageContext';

const EN: Record<string, string> = {
  Jan: 'Jan',
  Fév: 'Feb',
  Mars: 'Mar',
  Avr: 'Apr',
  Juin: 'Jun',
  Juil: 'Jul',
  Août: 'Aug',
  Sept: 'Sep',
  Oct: 'Oct',
  Nov: 'Nov',
  Déc: 'Dec',
  Depuis: 'Since',
  Continu: 'Ongoing',
  'En cours': 'Ongoing',
  'BUT3 en cours': 'Year 3 in progress',
  Terminé: 'Completed',
  Obtenu: 'Awarded',
  Certifié: 'Certified',
  'Mention Bien': 'With honours',
  'DU IA': 'AI diploma',
};
const WORDS = new RegExp(
  `(${Object.keys(EN)
    .sort((a, b) => b.length - a.length)
    .join('|')})\\.?(?![\\p{L}])`,
  'gu'
);

/** Périodes et badges sont saisis en français ; cette fonction les traduit pour la version anglaise. */
export const localizeLabel = (label: string, lang: Language) =>
  lang === 'fr' ? label : label.replace(WORDS, (_, word: string) => EN[word]);

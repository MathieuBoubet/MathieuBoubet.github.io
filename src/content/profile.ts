import type { LocalizedText } from '../context/LanguageContext';

export const profile = {
  name: 'Mathieu Boubet',
  location: { fr: 'Bordeaux (Mérignac / Gradignan), France', en: 'Bordeaux, France' },
  email: 'mathieu@boubet.com',
  github: 'https://github.com/MathieuBoubet',
  linkedin: 'https://www.linkedin.com/in/mathieu-boubet/',
  portrait: '/media/portrait.webp',
  statusBadge: {
    fr: 'Stage de fin d’études dès le 12 février 2027 · 14 à 16 semaines',
    en: 'Seeking a final-year internship from February 12, 2027 · 14 to 16 weeks',
  } as LocalizedText,
  heroEyebrow: {
    fr: 'Étudiant en BUT3 GEII · Développeur web à mon compte',
    en: 'Third-year electronics student · Self-employed web developer',
  } as LocalizedText,
  heroTitleLead: {
    fr: 'Électronique embarquée,',
    en: 'Embedded hardware,',
  } as LocalizedText,
  heroTitleAccent: {
    fr: 'radio, IA et web.',
    en: 'radio, AI and web.',
  } as LocalizedText,
  heroPitch: {
    fr: "Je cherche un stage de fin d'études en électronique embarquée, radiofréquence ou instrumentation. Étudiant en 3e année de BUT GEII à Bordeaux et diplômé d'un DU en intelligence artificielle, je conçois des cartes électroniques, j'écris le code qui les anime et je mesure si ça marche.",
    en: 'I am looking for a final-year internship in embedded electronics, RF or instrumentation. I am a third-year electronics student (BUT GEII) in Bordeaux with a university diploma in artificial intelligence. I design circuit boards, write the code that runs them and measure whether they work.',
  } as LocalizedText,
  credentials: [
    {
      value: { fr: 'UTokyo IIS', en: 'UTokyo IIS' },
      label: { fr: 'Stage au Japon · carte 4 couches (avril–juin 2026)', en: 'Internship in Japan · 4-layer board (April–June 2026)' },
    },
    {
      value: { fr: 'Labo IMS', en: 'IMS laboratory' },
      label: { fr: 'Fiabilité de brasures · mesures et simulation', en: 'Solder joint reliability · measurement and simulation' },
    },
    {
      value: { fr: 'DigitalExpress EI', en: 'DigitalExpress' },
      label: { fr: 'Site national du ROF · C#, Blazor, 2 996 tests', en: 'ROF national website · C#, Blazor, 2,996 tests' },
    },
    {
      value: { fr: 'Radioamateur', en: 'Radio amateur' },
      label: { fr: 'Certificat d’opérateur · décembre 2026', en: 'Operator certificate · December 2026' },
    },
  ],
  workbenchHighlight: {
    eyebrow: { fr: 'Mon établi, à la maison', en: 'My bench at home' },
    title: {
      fr: 'Chercher la panne, changer le bon composant',
      en: 'Find the fault, replace the right component',
    },
    description: {
      fr: "J'ai monté chez moi un poste de réparation : fer à souder, air chaud, alimentation de laboratoire et multimètre. J'achète du matériel en panne (cartes graphiques, cartes mères, consoles, hi-fi), je mesure jusqu'à trouver le composant fautif, je le remplace et je teste.",
      en: 'I set up a repair bench at home: soldering iron, hot air, lab power supply and multimeter. I buy broken hardware (graphics cards, motherboards, consoles, hi-fi), measure until I find the faulty component, replace it and test.',
    },
    equipment: [
      { fr: 'Station à air chaud', en: 'Hot-air station' },
      { fr: 'Fer à souder thermorégulé', en: 'Temperature-controlled soldering iron' },
      { fr: 'Pinces fines et multimètre', en: 'Fine tweezers and multimeter' },
      { fr: 'Composants de rechange et schémas', en: 'Spare parts and schematics' },
    ],
  },
};

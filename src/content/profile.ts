import type { LocalizedText } from '../context/LanguageContext';

export const profile = {
  name: 'Mathieu Boubet',
  location: { fr: 'Bordeaux (Mérignac / Gradignan), France', en: 'Bordeaux, France' },
  email: 'mathieu@boubet.com',
  github: 'https://github.com/MathieuBoubet',
  linkedin: 'https://www.linkedin.com/in/mathieu-boubet/',
  portrait: '/media/portrait.webp',
  statusBadge: {
    fr: 'Ouvert aux opportunités de stage ingénieur · Systèmes Embarqués, RF & IA',
    en: 'Open to Engineering Internship Opportunities · Embedded Systems, RF & AI',
  } as LocalizedText,
  heroEyebrow: {
    fr: 'BUT3 GEII (ESE) · DU IA · Stage Université de Tokyo · Fondateur DigitalExpress',
    en: 'BUT3 GEII (Embedded) · AI Diploma · UTokyo Intern · DigitalExpress Founder',
  } as LocalizedText,
  heroTitleLead: {
    fr: 'Du PCB 4 couches',
    en: 'From 4-Layer PCBs',
  } as LocalizedText,
  heroTitleAccent: {
    fr: 'aux Systèmes Intelligents.',
    en: 'to Intelligent Systems.',
  } as LocalizedText,
  heroPitch: {
    fr: "Archive technique de mes réalisations matérielles et logicielles : conception PCB KiCad, radiofréquence 144 MHz & SDR, instrumentation de fiabilité, IA appliquée, IoT industriel, réparation électronique sur paillasse et développement web full-stack.",
    en: 'Technical archive of my hardware and software builds: multilayer KiCad PCBs, 144 MHz RF & SDR instrumentation, aerospace reliability testing, applied AI, industrial IoT, workbench electronics repair, and full-stack web engineering.',
  } as LocalizedText,
  credentials: [
    {
      value: 'UTokyo IIS',
      label: { fr: 'Stage Bioélectronique · PCB 4L & PhotoMOS (16,08/20)', en: 'Bioelectronics Intern · 4L PCB & PhotoMOS (16.08/20)' },
    },
    {
      value: 'Labo IMS',
      label: { fr: 'PTUT Fiabilité Brasures · 100k Monte-Carlo & PyVISA', en: 'Solder Reliability PTUT · 100k Monte-Carlo & PyVISA' },
    },
    {
      value: 'ROF × DigitalExpress',
      label: { fr: 'Développeur Web & Entrepreneur · .NET 10 / Blazor · 2 996 tests', en: 'Web Developer & Founder · .NET 10 / Blazor · 2,996 Tests' },
    },
    {
      value: 'RF & Labo',
      label: { fr: 'Habilitation Radioamateur · B0V/B1V · DU IA Validé', en: 'Amateur Radio License · B0V/B1V · AI Diploma' },
    },
  ],
  marqueeItems: [
    'Université de Tokyo · IIS / LIMMS',
    'Laboratoire IMS · Fiabilité',
    'IUT de Bordeaux · GEII ESE',
    'DU Intelligence Artificielle',
    'ROF × DigitalExpress EI',
    'MAIF · Use Case IA',
    'Habilitation Radioamateur',
    'KiCad · STM32 · ESP32 · .NET 10 · PyTorch',
  ],
  workbenchHighlight: {
    eyebrow: { fr: 'Paillasse Personnelle & Réparation', en: 'Personal Hardware Workbench & Repair' },
    title: {
      fr: 'Micro-soudure, diagnostic matériel et seconde vie électronique',
      en: 'Micro-soldering, hardware diagnostics & electronics restoration',
    },
    description: {
      fr: "En dehors des projets académiques et logiciels, j'entretiens une véritable paillasse électronique à domicile (fer à souder de précision, station à air chaud, pinces fines, alimentation de labo et stock de composants). J'achète régulièrement des équipements électroniques déclarés hors service sur eBay ou le marché de l'occasion, je réalise le diagnostic complet jusqu'au composant défaillant (court-circuit, CMS, condensateurs, bobines, connectique), je les remets en état et je les revends pleinement fonctionnels.",
      en: 'Outside academic and software projects, I run a dedicated home electronics workbench (precision soldering iron, hot-air rework station, fine tweezers, bench supply, and component stock). I regularly source faulty electronics on eBay and second-hand markets, trace failures down to the component level (shorts, SMD rework, capacitors, relays, connectors), restore them, and resell them fully operational.',
    },
    equipment: [
      { fr: 'Station à air chaud (rework CMS)', en: 'Hot-air SMD rework station' },
      { fr: 'Fer à souder thermorégulé', en: 'Temperature-controlled soldering iron' },
      { fr: 'Pinces de précision & multimètre', en: 'Precision tweezers & multimeter' },
      { fr: 'Stock CMS / traversants & rétro-ingénierie', en: 'SMD/THT stock & reverse engineering' },
    ],
  },
};

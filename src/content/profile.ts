import type { LocalizedText } from '../context/LanguageContext';

export const profile = {
  name: 'Mathieu Boubet',
  location: { fr: 'Bordeaux (Mérignac / Gradignan), France', en: 'Bordeaux, France' },
  email: 'mathieu@boubet.com',
  github: 'https://github.com/MathieuBoubet',
  linkedin: 'https://www.linkedin.com/in/mathieu-boubet/',
  portrait: '/media/portrait.webp',
  statusBadge: {
    fr: 'Recherche stage ingénieur · Systèmes Embarqués, RF & IA',
    en: 'Looking for Engineering Internship · Embedded Systems, RF & AI',
  } as LocalizedText,
  heroEyebrow: {
    fr: 'BUT3 GEII (ESE) · DU IA · Stage UTokyo · DigitalExpress EI',
    en: 'BUT3 GEII (Embedded) · AI Diploma · UTokyo Intern · DigitalExpress',
  } as LocalizedText,
  heroTitleLead: {
    fr: 'Électronique embarquée,',
    en: 'Embedded hardware,',
  } as LocalizedText,
  heroTitleAccent: {
    fr: 'RF, IA & Web.',
    en: 'RF, AI & Web.',
  } as LocalizedText,
  heroPitch: {
    fr: "Étudiant en BUT3 GEII à Bordeaux et diplômé du DU IA. Ce portfolio regroupe mes cartes PCB sous KiCad, mes projets RF et embarqués, mes travaux en laboratoire (UTokyo, IMS), mes projets IA et mes développements web (ROF, Prospect'iA).",
    en: "3rd-year Electrical Engineering (GEII) student in Bordeaux with a University Diploma in AI. This portfolio documents my KiCad PCBs, RF and embedded builds, lab work (UTokyo, IMS), AI projects, and web platforms (ROF, Prospect'iA).",
  } as LocalizedText,
  credentials: [
    {
      value: 'UTokyo IIS',
      label: { fr: 'Stage labo LIMMS · PCB 4L & PhotoMOS (Avr–Juin 2026)', en: 'LIMMS Lab Intern · 4L PCB & PhotoMOS (Apr–Jun 2026)' },
    },
    {
      value: 'Labo IMS',
      label: { fr: 'PTUT Fiabilité Brasures · 100k Monte-Carlo & PyVISA', en: 'Solder Reliability PTUT · 100k Monte-Carlo & PyVISA' },
    },
    {
      value: 'DigitalExpress EI',
      label: { fr: 'Refonte web du ROF (.NET 10 / Blazor · 2 996 tests)', en: 'ROF Web Platform Rebuild (.NET 10 / Blazor · 2,996 Tests)' },
    },
    {
      value: "Prospect'iA",
      label: { fr: 'Co-fondateur SaaS Full-Stack · FastAPI, React & CRM', en: 'SaaS Co-Founder · Full-Stack FastAPI, React & CRM' },
    },
  ],
  workbenchHighlight: {
    eyebrow: { fr: 'Paillasse Personnelle & Réparation', en: 'Home Hardware Workbench & Repair' },
    title: {
      fr: 'Micro-soudure, diagnostic matériel et réparation au composant',
      en: 'Micro-soldering, hardware diagnostics & component-level repair',
    },
    description: {
      fr: "Chez moi, j'ai monté une paillasse électronique (fer à souder thermorégulé, station à air chaud, pinces fines, alimentation de labo, multimètre et stock de composants). J'achète régulièrement du matériel en panne (cartes graphiques, cartes mères, consoles, Hi-Fi, électroménager), je cherche la panne au composant, je répare et je teste avant remise en service.",
      en: 'At home, I run an electronics repair bench (soldering iron, hot-air rework station, fine tweezers, lab power supply, multimeter, and spare components). I regularly source faulty hardware (GPUs, motherboards, consoles, Hi-Fi, appliances), trace faults to component level, repair, and test each unit.',
    },
    equipment: [
      { fr: 'Station à air chaud (rework CMS)', en: 'Hot-air SMD rework station' },
      { fr: 'Fer à souder thermorégulé', en: 'Temperature-controlled soldering iron' },
      { fr: 'Pinces fines & multimètre', en: 'Precision tweezers & multimeter' },
      { fr: 'Stock CMS / traversants & schémas', en: 'SMD/THT stock & service schematics' },
    ],
  },
};

import type { LocalizedText } from '../context/LanguageContext';

export interface JourneyItem {
  id: string;
  group: 'experience' | 'education';
  period: string;
  location: LocalizedText;
  role: LocalizedText;
  org: LocalizedText;
  badge?: string;
  summary: LocalizedText;
  details: { fr: string[]; en: string[] };
  proofSlug?: string;
}

export const journeyItems: JourneyItem[] = [
  {
    id: 'digitalexpress',
    group: 'experience',
    period: 'Depuis Déc. 2025',
    location: { fr: 'Bordeaux · Entreprise Individuelle', en: 'Bordeaux · Sole Proprietorship' },
    role: {
      fr: 'Entrepreneur & Développeur Web Indépendant',
      en: 'Founder & Independent Web Developer',
    },
    org: {
      fr: 'DigitalExpress EI · Client principal : ROF (Registre des Ostéopathes de France)',
      en: 'DigitalExpress · Main client: ROF (Registre des Ostéopathes de France)',
    },
    badge: 'En cours',
    summary: {
      fr: "Entreprise individuelle immatriculée fin décembre 2025 (RCS Bordeaux) pour concevoir des sites web et applications métier. Mission principale : refonte complète du portail national du ROF (août à décembre 2026).",
      en: 'Sole proprietorship registered in late December 2025 (Bordeaux) focused on custom websites and business web apps. Main contract: full national web portal rebuild for ROF (August–December 2026).',
    },
    details: {
      fr: [
        'Refonte du site national du ROF (487 praticiens, 31 institutions) en .NET 10 / C# / Blazor Server (août — déc. 2026).',
        'Reprise des bases historiques Microsoft Access (.mdb) vers SQL Server, paiement Stripe fractionné, éditeur de blocs riches et carte interactive Leaflet.',
        'Assistant back-office IA Gemini SSE sans envoi de données personnelles (RGPD) et suite de 2 996 tests automatisés.',
        'Gestion complète du contrat : devis, échanges client, développement, sécurité (bcrypt, anti-XSS, HSTS) et mise en ligne.',
      ],
      en: [
        'Rebuilt the national ROF portal (487 practitioners, 31 institutions) in .NET 10 / C# / Blazor Server (Aug–Dec 2026).',
        'Migrated legacy Microsoft Access (.mdb) data to SQL Server, added Stripe installment billing, rich block editor, and interactive Leaflet map.',
        'Added a back-office Gemini SSE AI assistant with PII redaction (GDPR) and 2,996 automated tests.',
        'Handled the contract end-to-end: quotes, client meetings, full-stack coding, security checks (bcrypt, anti-XSS, HSTS), and rollout.',
      ],
    },
    proofSlug: 'digitalexpress-plateforme-ia',
  },
  {
    id: 'ptut-ims',
    group: 'experience',
    period: 'Nov. — Déc. 2026',
    location: { fr: 'Laboratoire IMS · Talence', en: 'IMS Laboratory · Talence, France' },
    role: {
      fr: 'Projet Tutoré BUT3 — Instrumentation & Fiabilité Hardware',
      en: 'BUT3 Capstone — Instrumentation & Hardware Reliability',
    },
    org: { fr: 'Laboratoire IMS (Équipe Fiabilité)', en: 'IMS Laboratory (Reliability Team)' },
    badge: 'Terminé',
    summary: {
      fr: 'Modélisation électrique, simulation Monte-Carlo (100 000 cartes) et logiciel PyVISA portable pour le suivi en continu de joints de brasure en enceinte thermique (−55 °C à +180 °C).',
      en: 'Electrical modeling, 100,000-board Monte-Carlo simulation, and portable PyVISA software for in-situ solder joint monitoring (−55 °C to +180 °C).',
    },
    details: {
      fr: [
        'Mise en évidence par calcul et simulation de la chute du bus GBF (42 %) sur la configuration historique 1 612 Hz / 2 kΩ.',
        'Détermination du point optimal 75 Hz / 22 kΩ sous uSimmics SPICE : tension bus à 94,3 %, marge courant 5,5× et 0,000 % de diaphonie ratiométrique.',
        'Auto-calibration analytique à t = 0 vérifiée à 100 % sur 1,5 million d’états simulés.',
        'Application Windows 64 bits portable (Python 3.13 + PyVISA) utilisable sans installation ni droits administrateur.',
      ],
      en: [
        'Identified a 42% signal-generator bus collapse on the legacy 1,612 Hz / 2 kΩ setup.',
        'Found the 75 Hz / 22 kΩ operating point via uSimmics SPICE: 94.3% bus stability, 5.5× current margin, and 0.000% ratiometric crosstalk.',
        'Verified analytical t = 0 auto-calibration across 1.5M simulated fault states.',
        'Packaged a zero-install Windows 64-bit PyVISA acquisition app with fsync CSV logging.',
      ],
    },
    proofSlug: 'ptut-ims-brasures',
  },
  {
    id: 'utokyo-stage',
    group: 'experience',
    period: 'Avr. — Juin 2026',
    location: { fr: 'Université de Tokyo (Komaba) · Japon', en: 'The University of Tokyo (Komaba) · Japan' },
    role: {
      fr: 'Stagiaire Recherche — Électronique & Instrumentation Bioélectronique',
      en: 'Research Intern — Bioelectronic Hardware & Instrumentation',
    },
    org: { fr: 'IIS / LIMMS · Encadrement Dr. Agnès Tixier-Mita', en: 'IIS / LIMMS · Supervised by Dr. Agnès Tixier-Mita' },
    badge: '16,08 / 20',
    summary: {
      fr: 'Stage de 10 semaines (8 avril au 12 juin 2026) : refonte PCB 4 couches sous KiCad (V3.1), firmware Arduino, interface Python bilingue EN/JP et mesures d’impédance pour une matrice de transistors TFT.',
      en: '10-week lab internship (Apr 8 – Jun 12, 2026): 4-layer KiCad PCB redesign (V3.1), Arduino firmware, bilingual EN/JP Python GUI, and impedance sweeps on a TFT array.',
    },
    details: {
      fr: [
        'Routage d’un PCB 4 couches sous KiCad adapté aux mesures différentielles sur cultures cellulaires.',
        'Diagnostic de la destruction d’un multiplexeur (TMUX6209PWR) et ajout d’un relais statique opto-isolé PhotoMOS (AQY212EH) + multiplexage à diodes BAV70.',
        'Mesures en milieu salin sur impédancemètre Agilent 4294A mettant en évidence la dérive 1 MΩ → 700 kΩ en 30 min sous signal AC.',
        'Interface Python/Tkinter bilingue EN/JP avec commutation break-before-make (0,4 s) et sauvegarde continue anti-perte.',
      ],
      en: [
        'Routed a 4-layer KiCad PCB adapted for differential bioelectronic cell-culture measurements.',
        'Diagnosed a TMUX6209PWR multiplexer failure and added an opto-isolated PhotoMOS relay (AQY212EH) with BAV70 diode encoding.',
        'Ran Agilent 4294A saline impedance sweeps revealing a 1 MΩ → 700 kΩ AC ionization drift over 30 min.',
        'Built a bilingual EN/JP Python/Tkinter interface with 0.4 s break-before-make switching and crash-safe logging.',
      ],
    },
    proofSlug: 'stage-tokyo-tft',
  },
  {
    id: 'prospectia-solvia',
    group: 'experience',
    period: 'Nov. 2025 — Fév. 2026',
    location: { fr: 'Bordeaux · Projet SaaS', en: 'Bordeaux · SaaS Project' },
    role: {
      fr: 'Co-fondateur & Développeur Full-Stack (Web & Gestion Clients)',
      en: 'Co-Founder & Full-Stack Developer (Web & Client Management)',
    },
    org: { fr: "Prospect'iA / Solvia — SaaS de prospection immobilière", en: "Prospect'iA / Solvia — Real Estate Lead-Gen SaaS" },
    badge: 'Full-Stack',
    summary: {
      fr: "Développement full-stack d'une application SaaS de prospection immobilière (distincte du projet ROF) : gestion des comptes clients, campagnes automatisées, backend Python FastAPI sur VPS OVH, front React et extension Chrome.",
      en: 'Full-stack development of a real estate lead-generation SaaS (separate from ROF): client account management, automated campaigns, Python FastAPI backend on OVH VPS, React dashboard, and Chrome extension.',
    },
    details: {
      fr: [
        'Remplacement d’un workflow n8n instable par une API Python FastAPI + SQLModel + APScheduler tournant sous systemd sur VPS OVH.',
        'Gestion des utilisateurs, abonnements et campagnes via Supabase (PostgreSQL + Auth), Stripe, OpenAI, Gmail API et quotas Lobstr.io.',
        'Interface web React / TypeScript / Tailwind et extension Chrome dédiée pour récupérer les annonces et suivre les réponses clients.',
      ],
      en: [
        'Replaced fragile n8n workflows with a Python FastAPI + SQLModel + APScheduler service managed by systemd on an OVH VPS.',
        'Handled client accounts, billing, and campaigns with Supabase (PostgreSQL + Auth), Stripe, OpenAI, Gmail API, and Lobstr.io quotas.',
        'Built the React / TypeScript / Tailwind dashboard and a companion Chrome extension to capture listings and track replies.',
      ],
    },
    proofSlug: 'saas-solvia',
  },
  {
    id: 'paillasse-reparation',
    group: 'experience',
    period: 'Continu',
    location: { fr: 'Mérignac · Atelier Personnel', en: 'Bordeaux · Personal Workbench' },
    role: {
      fr: 'Réparation Électronique au Composant & Micro-Soudure',
      en: 'Component-Level Electronics Repair & Micro-Soldering',
    },
    org: { fr: 'Paillasse Électronique Personnelle', en: 'Home Electronics Workbench' },
    badge: 'Hardware',
    summary: {
      fr: 'Achat de matériel en panne (eBay, occasion), recherche de panne au composant sur paillasse (fer à souder, station à air chaud, multimètre), réparation et revente.',
      en: 'Sourcing broken electronics (eBay, second-hand), component-level fault finding on a home soldering/hot-air bench, repair, and resale.',
    },
    details: {
      fr: [
        'Réparations variées : cartes graphiques (GTX 1050 Ti AFOX, dump VBIOS 1,8 V GTX 1650 SUPER via programmateur SPI ESP32), socket carte mère AM5 LGA 1718, PS4 Slim (SMART + FW 9.00), ampli Technics SU-V2, électroménager.',
        'Restauration complète d’un flipper Bally 1992 (The Addams Family) à partir des schémas électriques WPC d’époque.',
      ],
      en: [
        'Hands-on repairs: GPUs (AFOX GTX 1050 Ti, 1.8V VBIOS dump on GTX 1650 SUPER via ESP32 SPI jig), AM5 LGA 1718 motherboard socket, PS4 Slim (SMART + FW 9.00), Technics SU-V2 amp, appliances.',
        'Full restoration of a 1992 Bally The Addams Family pinball machine using original WPC electrical schematics.',
      ],
    },
    proofSlug: 'flipper-addams-family',
  },
  // EDUCATION
  {
    id: 'but-geii',
    group: 'education',
    period: '2024 — 2027',
    location: { fr: 'IUT de Bordeaux — Gradignan (33)', en: 'IUT of Bordeaux — Gradignan, France' },
    role: {
      fr: 'BUT Génie Électrique et Informatique Industrielle · Parcours ESE',
      en: 'Bachelor of Technology (BUT) in Electrical Engineering & Industrial Computing · Embedded',
    },
    org: { fr: 'Université de Bordeaux · DUT validé (Juil. 2026)', en: 'University of Bordeaux · DUT awarded (Jul 2026)' },
    badge: 'BUT3 en cours',
    summary: {
      fr: 'Parcours Électronique et Systèmes Embarqués : conception PCB multicouches, radiofréquence, microcontrôleurs STM32/AVR, instrumentation et maintenance.',
      en: 'Electronics & Embedded Systems track: multilayer PCB layout, RF engineering, STM32/AVR microcontrollers, lab instrumentation, and maintenance.',
    },
    details: {
      fr: [
        'Résultats clés : Stage Tokyo 16,08/20 · SAE4 Radiogoniomètre 17,00/20 · Portfolio 17,00/20 · S1 classé 12/93.',
        'Projets majeurs : PTUT Labo IMS, carte CMS JRC_MJ + simavr, Station Météo STM32/LoRa, SDR IC-705/GRAVES, VNA .s1p, HB9CV 144 MHz, Robot Sumo, Kart à Hélice.',
      ],
      en: [
        'Key grades: UTokyo Internship 16.08/20 · S4 RF Direction Finder 17.00/20 · Portfolio 17.00/20 · S1 rank 12/93.',
        'Main builds: IMS Lab PTUT, JRC_MJ SMD PCB + simavr, STM32 LoRa Weather Station, IC-705/GRAVES SDR, VNA .s1p, 144 MHz HB9CV, Sumo Robot, Propeller Kart.',
      ],
    },
  },
  {
    id: 'du-ia',
    group: 'education',
    period: '2024 — Juil. 2026',
    location: { fr: 'IUT de Bordeaux · Université de Bordeaux', en: 'IUT of Bordeaux · University of Bordeaux' },
    role: {
      fr: 'Diplôme Universitaire — Intelligence Artificielle & Machine Learning',
      en: 'University Diploma — Artificial Intelligence & Machine Learning',
    },
    org: { fr: 'Diplôme délivré le 22 juillet 2026', en: 'Awarded July 22, 2026' },
    badge: 'Obtenu',
    summary: {
      fr: 'Formation appliquée en vision par ordinateur (YOLO, SAM, CNN, CLIP), apprentissage par renforcement (DQN, MPPO) et modèles VLM en local.',
      en: 'Applied coursework in Computer Vision (YOLO, SAM, CNN, CLIP), Reinforcement Learning (DQN, MPPO), and local VLM pipelines.',
    },
    details: {
      fr: [
        'Exercice final DU IA — cas type sinistres MAIF (mars–avr. 2026) : extraction OpenCV + CLIP Zero-Shot réduisant de 98,48 % les images avant YOLOv8m et Gemma 4 en local.',
        'Projet Mille Sabords (oct.–déc. 2025) : 1 000 scènes synthétiques via SAM, CNN PyTorch, Imitation Learning et agents DQN/MPPO.',
      ],
      en: [
        'AI Diploma final exercise — MAIF-style claims case (Mar–Apr 2026): OpenCV + Zero-Shot CLIP frame extractor cutting video frames by 98.48% ahead of YOLOv8m and local Gemma 4.',
        'Mille Sabords project (Oct–Dec 2025): 1,000 synthetic scenes via SAM, PyTorch CNNs, Imitation Learning, and DQN/MPPO agents.',
      ],
    },
    proofSlug: 'maif-pipeline-ia-video',
  },
  {
    id: 'certifications-hab',
    group: 'education',
    period: '2024 — Déc. 2026',
    location: { fr: 'France · ANFR & NF C 18-510', en: 'France · ANFR & NF C 18-510' },
    role: {
      fr: 'Certificat Opérateur Radioamateur & Habilitations B0V / B1V',
      en: 'Amateur Radio Operator License & B0V / B1V Electrical Clearances',
    },
    org: { fr: 'ANFR (Déc. 2026) · IUT de Bordeaux', en: 'ANFR (Dec 2026) · IUT of Bordeaux' },
    badge: 'Certifié',
    summary: {
      fr: 'Certificat d’opérateur radioamateur (réglementation & technique RF) et habilitations électriques basse tension B0V / B1V.',
      en: 'Official amateur radio operator certificate (RF law & electronics) plus low-voltage electrical safety clearances B0V / B1V.',
    },
    details: {
      fr: [
        'Examen radioamateur ANFR réussi en décembre 2026 : propagation, bilans de liaison, adaptation 50 Ω, antennes et sécurité RF.',
        'Habilitations électriques B0V et B1V obtenues en formation GEII pour le travail en laboratoire basse tension.',
      ],
      en: [
        'Passed the ANFR amateur radio exam in Dec 2026: wave propagation, link budgets, 50 Ω matching, antennas, and RF safety.',
        'B0V & B1V electrical safety clearances obtained during GEII training for low-voltage lab work.',
      ],
    },
    proofSlug: 'sdr-ic705-graves',
  },
  {
    id: 'bac-sti2d',
    group: 'education',
    period: '2023 — 2024',
    location: { fr: 'Gujan-Mestras (33)', en: 'Gujan-Mestras, France' },
    role: {
      fr: 'Baccalauréat STI2D · Option SIN',
      en: 'STI2D Technological Baccalaureate · Information & Digital Systems',
    },
    org: { fr: 'Lycée de la Mer · Gujan-Mestras', en: 'High School · Gujan-Mestras' },
    badge: 'Mention Bien',
    summary: {
      fr: 'Premiers prototypes complets en électronique, modélisation 3D Onshape, impression 3D et programmation Python / Arduino.',
      en: 'First complete builds in electronics, Onshape 3D CAD, 3D printing, and Python / Arduino programming.',
    },
    details: {
      fr: [
        'Projets réalisés : serre solaire connectée, prototype Tracteur Pulling imprimé en 3D (Onshape / Cura) et petits robots en Python.',
      ],
      en: [
        'Projects built: solar connected greenhouse, 3D-printed Pulling Tractor prototype (Onshape / Cura), and Python robotics.',
      ],
    },
  },
];

export interface InterestItem {
  id: string;
  kind: 'PRO' | 'PERSO';
  image: string;
  title: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
}

export const interestsList: InterestItem[] = [
  {
    id: 'bench-repair',
    kind: 'PRO',
    image: '/media/flipper-addams.webp',
    title: { fr: 'Paillasse & Micro-Soudure', en: 'Workbench & Micro-Soldering' },
    summary: {
      fr: 'Achat d’appareils cassés, recherche de panne au composant (air chaud / fer à souder) et remise en état.',
      en: 'Buying broken hardware, tracing faults to component level with hot-air/soldering bench, and repairing.',
    },
    detail: {
      fr: "J'ai monté ma propre paillasse de réparation avec fer à souder, station à air chaud, pinces fines et stock de composants. Chercher une panne sans schéma sur une carte mère, un GPU ou un flipper de 1992 oblige à mesurer étape par étape.",
      en: 'I maintain a home repair bench with a soldering iron, hot-air station, fine tweezers, and spare parts. Fixing undocumented motherboards, GPUs, or a 1992 Bally pinball forces methodical step-by-step probing.',
    },
  },
  {
    id: 'web-entrepreneurship',
    kind: 'PRO',
    image: '/media/digitalexpress-editor.webp',
    title: { fr: "Développement Web (DigitalExpress / Prospect'iA)", en: "Web Development (DigitalExpress / Prospect'iA)" },
    summary: {
      fr: "DigitalExpress EI (refonte nationale du ROF en .NET 10) et Prospect'iA / Solvia (SaaS FastAPI / React).",
      en: "DigitalExpress (ROF national rebuild in .NET 10) and Prospect'iA / Solvia (FastAPI / React SaaS).",
    },
    detail: {
      fr: "Deux expériences web bien distinctes : d'un côté le SaaS immobilier Prospect'iA / Solvia (gestion clients, FastAPI, React, scraping), et de l'autre mon entreprise individuelle DigitalExpress avec la refonte complète du portail du ROF en .NET 10 / Blazor.",
      en: "Two distinct web builds: the Prospect'iA / Solvia real-estate SaaS (client management, FastAPI, React, automation), and my sole proprietorship DigitalExpress delivering the full ROF portal rebuild in .NET 10 / Blazor.",
    },
  },
  {
    id: 'pcb-rf',
    kind: 'PRO',
    image: '/media/kicad-schema.webp',
    title: { fr: 'PCB Multicouches & Radioamateur', en: 'Multilayer PCBs & Amateur Radio' },
    summary: {
      fr: 'Routage KiCad 2 à 4 couches, adaptation 50 Ω au VNA et réception SDR 144 MHz.',
      en: '2- to 4-layer KiCad PCB routing, 50 Ω VNA matching, and 144 MHz SDR reception.',
    },
    detail: {
      fr: "Routage de cartes 2 à 4 couches sous KiCad (UTokyo V3.1, JRC_MJ CMS), mesures S11 au VNA, fabrication d'antennes 144 MHz et certificat d'opérateur radioamateur obtenu en décembre 2026.",
      en: 'Routing 2- to 4-layer KiCad boards (UTokyo V3.1, JRC_MJ SMD), VNA S11 sweeps, building 144 MHz antennas, and passing the amateur radio license exam in Dec 2026.',
    },
  },
  {
    id: 'low-level',
    kind: 'PRO',
    image: '/media/code-lowlevel.webp',
    title: { fr: 'Code Embarqué & Protocoles', en: 'Embedded Code & Protocols' },
    summary: {
      fr: 'C/C++, C#, Python, bus matériels (UART, I2C, SPI, CI-V, LoRa) et simulation simavr.',
      en: 'C/C++, C#, Python, hardware buses (UART, I2C, SPI, CI-V, LoRa), and simavr simulation.',
    },
    detail: {
      fr: "J'écris du C/C++, du C# et du Python pour piloter du matériel (UART, I2C, SPI, protocole binaire CI-V Icom, LoRa), tester des firmwares AVR sous simavr ou automatiser des appareils de mesure en PyVISA.",
      en: 'I write C/C++, C#, and Python to drive hardware buses (UART, I2C, SPI, binary Icom CI-V, LoRa), run AVR firmware tests in simavr, and automate bench instruments via PyVISA.',
    },
  },
  {
    id: 'running',
    kind: 'PERSO',
    image: '/media/running.webp',
    title: { fr: 'Course à Pied & Marathon', en: 'Running & Marathon' },
    summary: {
      fr: 'Entraînement régulier, objectif marathon < 3h30 et podium de catégorie aux Foulées des Vignerons.',
      en: 'Regular training, sub-3:30 marathon goal, and category podium at Les Foulées des Vignerons.',
    },
    detail: {
      fr: "Je cours régulièrement toute l'année avec un objectif marathon sous les 3h30, et je participe à des courses officielles locales (podium de catégorie aux Foulées des Vignerons).",
      en: 'I run year-round targeting a sub-3:30 marathon and regularly enter local official races (category podium at Les Foulées des Vignerons).',
    },
  },
  {
    id: 'japan-immersion',
    kind: 'PERSO',
    image: '/media/stage-tokyo-1.webp',
    title: { fr: 'Séjour à Tokyo (Japon)', en: 'Stay in Tokyo (Japan)' },
    summary: {
      fr: '10 semaines de stage en autonomie sur le campus de Komaba (Université de Tokyo).',
      en: '10-week internship living and working independently on the Komaba campus (UTokyo).',
    },
    detail: {
      fr: "Partir trois mois travailler en anglais dans un laboratoire japonais (IIS / LIMMS) m'a appris à me débrouiller seul aussi bien sur le banc de mesure que dans la vie quotidienne à Tokyo.",
      en: 'Spending three months working in English at a Japanese lab (IIS / LIMMS) meant managing both lab hardware and day-to-day life in Tokyo independently.',
    },
  },
  {
    id: 'chess-esport',
    kind: 'PERSO',
    image: '/media/market-hypixel.webp',
    title: { fr: 'Échecs & Jeux de Stratégie', en: 'Chess & Strategy Games' },
    summary: {
      fr: 'Échecs en blitz et rapide depuis plus de 5 ans, plus jeux compétitifs en équipe.',
      en: '5+ years playing blitz and rapid chess alongside competitive team strategy games.',
    },
    detail: {
      fr: "Je joue aux échecs depuis plus de 5 ans (surtout en cadence rapide et blitz) ainsi qu'à des jeux de stratégie et compétitifs en équipe.",
      en: 'I have played chess for over 5 years (mostly rapid and blitz) alongside team-based strategy and competitive games.',
    },
  },
];

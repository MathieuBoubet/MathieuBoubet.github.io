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
      fr: 'Entreprise créée fin décembre 2025 pour développer des sites et des applications métier. Mission principale : refaire le site national du ROF, d’août à décembre 2026.',
      en: 'Business started in late December 2025 to build websites and business applications. Main job: rebuilding the ROF national website, from August to December 2026.',
    },
    details: {
      fr: [
        'Site public, espace adhérent et administration dans une seule application C# / Blazor (.NET 10).',
        'Anciennes bases Access reprises dans SQL Server ; paiement Stripe en plusieurs fois et annuaire sur carte.',
        'Assistant IA pour l’administration, sans envoi de données personnelles ; 2 996 tests automatisés.',
        'Tout le contrat : devis, échanges avec le client, développement et mise en ligne.',
      ],
      en: [
        'Public site, member area and administration in a single C# / Blazor application (.NET 10).',
        'Legacy Access databases moved to SQL Server; Stripe instalments and a map directory.',
        'AI assistant for administrators, with no personal data sent; 2,996 automated tests.',
        'The whole contract: quote, client discussions, development and launch.',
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
      fr: 'Surveiller des brasures qui vieillissent entre −55 et +180 °C : modèle électrique, simulation de 100 000 cartes et logiciel de mesure.',
      en: 'Monitoring solder joints that age between −55 and +180 °C: electrical model, simulation of 100,000 boards and measurement software.',
    },
    details: {
      fr: [
        'Le réglage d’origine (1 612 Hz / 2 kΩ) surchargeait le générateur : la tension de bus tombait à 42 %.',
        'Nouveau point de mesure trouvé en simulation, 75 Hz / 22 kΩ : la tension remonte à 94,3 %.',
        'Calibration automatique au démarrage, correcte sur les 1,5 million d’états simulés.',
        'Application Windows portable (Python et PyVISA), sans installation ni droits administrateur.',
      ],
      en: [
        'The original setting (1,612 Hz / 2 kΩ) overloaded the generator: bus voltage fell to 42%.',
        'New measurement point found in simulation, 75 Hz / 22 kΩ: voltage climbs back to 94.3%.',
        'Automatic calibration at start-up, correct on all 1.5 million simulated states.',
        'Portable Windows application (Python and PyVISA), no installation or admin rights.',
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
    org: { fr: 'IIS / LIMMS · Encadrement : Pr Agnès Tixier-Mita', en: 'IIS / LIMMS · Supervised by Prof. Agnès Tixier-Mita' },
    badge: '16,08 / 20',
    summary: {
      fr: 'Dix semaines en laboratoire (8 avril au 12 juin 2026) sur la carte qui adresse une matrice de 32 × 32 transistors, destinée à l’étude de cellules cardiaques.',
      en: 'Ten weeks in the lab (April 8 to June 12, 2026) on the board that addresses a 32 × 32 transistor array built to study heart cells.',
    },
    details: {
      fr: [
        'Version 3.1 de la carte conçue et routée sous KiCad, en 4 couches.',
        'Panne expliquée (multiplexeur détruit par une erreur de mise sous tension), puis protection par relais PhotoMOS.',
        'Mesures à l’impédancemètre Agilent 4294A : l’impédance passe de 1 MΩ à 700 kΩ en 30 minutes en milieu salin.',
        'Interface de mesure en Python, en anglais et en japonais.',
      ],
      en: [
        'Version 3.1 of the board designed and routed in KiCad, on 4 layers.',
        'Failure explained (multiplexer destroyed by a power-up mistake), then protection with a PhotoMOS relay.',
        'Measurements on an Agilent 4294A impedance analyser: impedance falls from 1 MΩ to 700 kΩ over 30 minutes in saline.',
        'Measurement interface in Python, in English and Japanese.',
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
      fr: 'Développeur Full-Stack (Web & Gestion Clients)',
      en: 'Full-Stack Developer (Web & Client Management)',
    },
    org: { fr: "Prospect'iA / Solvia — SaaS de prospection immobilière", en: "Prospect'iA / Solvia — Real Estate Lead-Gen SaaS" },
    badge: 'Full-Stack',
    summary: {
      fr: 'Application de prospection immobilière : comptes clients, campagnes automatiques et suivi des réponses.',
      en: 'Real estate prospecting application: customer accounts, automated campaigns and reply tracking.',
    },
    details: {
      fr: [
        'Enchaînement n8n fragile remplacé par une API Python FastAPI, sur un serveur Linux.',
        'Comptes et abonnements avec Supabase (PostgreSQL) et Stripe.',
        'Interface React et extension Chrome.',
      ],
      en: [
        'Fragile n8n workflow replaced by a Python FastAPI service, on a Linux server.',
        'Accounts and subscriptions with Supabase (PostgreSQL) and Stripe.',
        'React interface and Chrome extension.',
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
        'Notes : stage à Tokyo 16,08/20, radiogoniomètre 17/20, portfolio 17/20 ; 12e sur 93 au premier semestre.',
        'Projets : fiabilité de brasures à l’IMS, jeu USB JRC, station météo LoRa, récepteur IC-705, antenne HB9CV, robot sumo, kart à hélice.',
      ],
      en: [
        'Grades: Tokyo internship 16.08/20, direction finder 17/20, portfolio 17/20; 12th of 93 in the first semester.',
        'Projects: solder reliability at IMS, JRC USB game, LoRa weather station, IC-705 receiver, HB9CV antenna, sumo robot, propeller kart.',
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
        'Sinistres MAIF (étude de cas) : 174 images utiles gardées sur 11 640 avant l’analyse par YOLOv8m et Gemma 4.',
        'Mille Sabords : 1 000 plateaux de dés artificiels pour entraîner la vision, puis des agents qui apprennent à jouer.',
      ],
      en: [
        'MAIF claims (case study): 174 useful frames kept out of 11,640 before analysis by YOLOv8m and Gemma 4.',
        'Mille Sabords: 1,000 artificial dice boards to train the vision, then agents that learn to play.',
      ],
    },
    proofSlug: 'maif-pipeline-ia-video',
  },
  {
    id: 'certifications-hab',
    group: 'education',
    period: 'Déc. 2026',
    location: { fr: 'France · ANFR', en: 'France · ANFR' },
    role: {
      fr: 'Certificat d’Opérateur Radioamateur',
      en: 'Amateur Radio Operator License',
    },
    org: { fr: 'ANFR · Agence Nationale des Fréquences', en: 'ANFR · National Frequency Agency' },
    badge: 'Certifié',
    summary: {
      fr: 'Certificat d’opérateur radioamateur (épreuves réglementation & technique RF).',
      en: 'Official amateur radio operator certificate (RF regulations & technical exam).',
    },
    details: {
      fr: [
        'Examen radioamateur ANFR réussi en décembre 2026 : propagation, bilans de liaison, adaptation 50 Ω, antennes et sécurité RF.',
      ],
      en: [
        'Passed the ANFR amateur radio exam in Dec 2026: wave propagation, link budgets, 50 Ω matching, antennas, and RF safety.',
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
      fr: "D'un côté Prospect'iA, une application immobilière développée en équipe (FastAPI, React). De l'autre DigitalExpress, mon entreprise individuelle, avec la refonte du site du ROF (.NET 10, Blazor).",
      en: "On one side Prospect'iA, a real estate application built as a team (FastAPI, React). On the other DigitalExpress, my own business, with the ROF website rebuild (.NET 10, Blazor).",
    },
  },
  {
    id: 'pcb-rf',
    kind: 'PRO',
    image: '/media/kicad-schema.webp',
    title: { fr: 'PCB Multicouches & Radioamateur', en: 'Multilayer PCBs & Amateur Radio' },
    summary: {
      fr: 'Routage KiCad 2 à 4 couches, adaptation 50 Ω au VNA et réception SDR 144 MHz.',
      en: '2- to 4-layer KiCad PCB routing, 50 Ω VNA matching, and 144 MHz SDR reception.',
    },
    detail: {
      fr: "Cartes de 2 à 4 couches sous KiCad, antennes 144 MHz accordées à l'analyseur de réseau, et certificat d'opérateur radioamateur obtenu en décembre 2026.",
      en: '2- to 4-layer boards in KiCad, 144 MHz antennas tuned on a network analyser, and an amateur radio operator certificate earned in December 2026.',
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
      fr: "Dix semaines à travailler en anglais dans un laboratoire japonais m'ont appris à me débrouiller seul, au banc de mesure comme dans la vie quotidienne à Tokyo.",
      en: 'Ten weeks working in English in a Japanese laboratory taught me to manage on my own, at the measurement bench and in daily life in Tokyo.',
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

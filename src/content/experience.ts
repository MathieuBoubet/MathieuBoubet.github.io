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
    period: '2025 — 2026',
    location: { fr: 'Bordeaux · Entreprise Individuelle', en: 'Bordeaux · Independent Venture' },
    role: {
      fr: 'Entrepreneur & Développeur Web Full-Stack / IA',
      en: 'Entrepreneur & Full-Stack Web / AI Developer',
    },
    org: { fr: 'DigitalExpress EI · Projet phare ROF (Registre des Ostéopathes de France)', en: 'DigitalExpress Venture · Flagship ROF National Platform' },
    badge: 'Entrepreneur',
    summary: {
      fr: "Création et pilotage de mon entreprise individuelle dédiée au développement web, aux plateformes métier sur mesure et aux solutions IA — avec pour contrat phare la refonte complète du portail national du ROF.",
      en: 'Founded and operate my own independent venture building websites, custom full-stack platforms, and AI integrations — highlighted by the full national platform rebuild for ROF (Registre des Ostéopathes de France).',
    },
    details: {
      fr: [
        'Refonte intégrale pour le ROF (Registre des Ostéopathes de France, 487 praticiens, 31 institutions) en .NET 10 / C# / Blazor Server (Clean Architecture).',
        'Migration de bases historiques Microsoft Access (.mdb) vers SQL Server de production, paiements Stripe fractionnés, éditeur de blocs riches et carte interactive géocodée.',
        'Intégration d’un assistant back-office IA Gemini SSE multi-modèles avec audit RGPD-safe sans PII et 2 996 tests automatisés verts.',
        'Pilotage entrepreneurial complet : prospection, devis, cahier des charges, relation client, sécurité (bcrypt, anti-XSS, HSTS), déploiement et maintenance.',
      ],
      en: [
        'Full national rebuild for ROF (Registre des Ostéopathes de France, 487 practitioners, 31 institutions) in .NET 10 / C# / Blazor Server (Clean Architecture).',
        'Migrated legacy Microsoft Access (.mdb) databases to production SQL Server, integrated installment Stripe billing, custom block editor, and interactive maps.',
        'Built a multi-model Gemini SSE back-office AI assistant with GDPR-safe PII redaction and 2,996 passing automated tests.',
        'End-to-end founder ownership: client discovery, quotes, specifications, security hardening (bcrypt, anti-XSS, HSTS), deployment, and maintenance.',
      ],
    },
    proofSlug: 'digitalexpress-plateforme-ia',
  },
  {
    id: 'ptut-ims',
    group: 'experience',
    period: 'Nov — Déc 2026',
    location: { fr: 'Laboratoire IMS · Talence (Partenariat Aéronautique)', en: 'IMS Laboratory · Bordeaux (Aerospace Partnership)' },
    role: {
      fr: 'Projet Tutoré BUT3 — Instrumentation & Fiabilité Hardware',
      en: 'BUT3 Capstone — Instrumentation & Hardware Reliability',
    },
    org: { fr: 'Laboratoire IMS (Équipe Fiabilité)', en: 'IMS Laboratory (Reliability Team)' },
    badge: 'Terminé',
    summary: {
      fr: 'Modélisation électrique, optimisation Monte-Carlo (100 000 cartes) et banc logiciel PyVISA portable pour le monitoring in-situ de joints de brasure (−55/+180 °C).',
      en: 'Electrical modeling, 100,000-board Monte-Carlo optimization, and zero-install portable PyVISA instrumentation suite for in-situ solder joint monitoring (−55/+180 °C).',
    },
    details: {
      fr: [
        'Audit électrique démontrant l’effondrement du bus GBF (42 %) sur la préconisation historique 1 612 Hz / 2 kΩ.',
        'Verrouillage de l’optimum 75 Hz / 22 kΩ via SPICE uSimmics et surfaces de réponse : tension bus 94,3 %, marge courant 5,5×, ratio ratiométrique à 0,000 % de diaphonie.',
        'Auto-calibration analytique à t=0 validée à 100,0000 % sur 1,5 million d’états simulés.',
        'Développement d’un package Windows 64-bit portable (Python 3.13 + PyVISA) sans installation ni droits administrateur.',
      ],
      en: [
        'Electrical audit exposing 42% signal-generator bus collapse under legacy 1,612 Hz / 2 kΩ settings.',
        'Locked 75 Hz / 22 kΩ optimum via SPICE uSimmics & 3D response surfaces: 94.3% bus stability, 5.5× current margin, 0.000% ratiometric crosstalk.',
        'Analytical t=0 auto-calibration verified at 100.0000% accuracy across 1.5M simulated states.',
        'Packaged a zero-install Windows 64-bit portable PyVISA acquisition suite with crash-safe fsync CSV logging.',
      ],
    },
    proofSlug: 'ptut-ims-brasures',
  },
  {
    id: 'utokyo-stage',
    group: 'experience',
    period: 'Avr — Juin 2026',
    location: { fr: 'Université de Tokyo (Campus Komaba) · Japon', en: 'The University of Tokyo (Komaba) · Japan' },
    role: {
      fr: 'Stagiaire Recherche — Électronique & Instrumentation Bioélectronique',
      en: 'Research Intern — Bioelectronic Hardware & Instrumentation',
    },
    org: { fr: 'IIS / LIMMS · Supervision Dr. Agnès Tixier-Mita', en: 'IIS / LIMMS · Supervised by Dr. Agnès Tixier-Mita' },
    badge: '16,08 / 20',
    summary: {
      fr: 'Conception matérielle (PCB 4 couches KiCad V3.1), firmware Arduino, IHM Python EN/JP et caractérisation d’impédance pour une matrice bioélectronique TFT.',
      en: 'Full 4-layer KiCad PCB V3.1 redesign, Arduino firmware, bilingual EN/JP Python GUI, and impedance characterization for a bioelectronic TFT array.',
    },
    details: {
      fr: [
        'Refonte complète et routage d’un PCB 4 couches sous KiCad respectant les contraintes CEM et de mesure différentielle.',
        'Diagnostic d’une destruction critique de multiplexeur (TMUX6209PWR) et ajout d’une protection galvanique PhotoMOS (AQY212EH) + multiplexage par diodes BAV70.',
        'Campagne de mesures sur analyseur d’impédance Agilent 4294A en milieu salin : mise en évidence de l’ionisation AC dynamique (1 MΩ → 700 kΩ en 30 min).',
        'Développement d’une IHM Python/Tkinter bilingue (EN/JP) avec séquençage break-before-make 0,4 s et journal BlackBox anti-crash.',
      ],
      en: [
        'Redesigned and routed a 4-layer KiCad PCB meeting EMC and differential bioelectronic measurement constraints.',
        'Diagnosed a critical TMUX6209PWR multiplexer failure and engineered opto-isolated PhotoMOS (AQY212EH) protection + BAV70 diode multiplexing.',
        'Ran Agilent 4294A precision impedance sweeps in saline medium, identifying dynamic AC ionization drift (1 MΩ → 700 kΩ over 30 min).',
        'Built a bilingual EN/JP Python/Tkinter control interface with 0.4 s break-before-make timing and crash-proof BlackBox logging.',
      ],
    },
    proofSlug: 'stage-tokyo-tft',
  },
  {
    id: 'solvia-saas',
    group: 'experience',
    period: '2025 — 2026',
    location: { fr: 'Bordeaux · Production Réelle', en: 'Bordeaux · Live Production' },
    role: {
      fr: 'Développeur Full-Stack & Backend Scraping',
      en: 'Full-Stack & Scraping Backend Developer',
    },
    org: { fr: 'Solvia — Plateforme SaaS Immobilier', en: 'Solvia — Real Estate SaaS Platform' },
    badge: 'Production',
    summary: {
      fr: 'Architecture backend Python FastAPI sur VPS OVH, gestion de quotas de scraping, extension Chrome et tableau de bord analytique pour professionnels de l’immobilier.',
      en: 'Python FastAPI backend on OVH VPS, multi-crawler scraping quota engine, Chrome extension, and real-time analytics dashboard for real estate agencies.',
    },
    details: {
      fr: [
        'Migration d’un workflow fragile vers une API Python FastAPI + SQLModel + APScheduler déployée en service systemd sur VPS OVH Ubuntu.',
        'Intégration Supabase (PostgreSQL + Auth), Stripe webhooks, OpenAI, Gmail API et gestionnaire de quotas multi-utilisateurs Lobstr.io.',
        'Développement d’une extension Chrome dédiée pour l’extraction terrain et le suivi des conversions.',
      ],
      en: [
        'Migrated automation workflows to a hardened Python FastAPI + SQLModel + APScheduler systemd service on OVH Ubuntu VPS.',
        'Integrated Supabase (PostgreSQL + Auth), Stripe webhooks, OpenAI messaging, Gmail API parsing, and Lobstr.io crawler quota balancing.',
        'Built a companion Chrome extension streamlining field lead capture and conversion tracking.',
      ],
    },
    proofSlug: 'saas-solvia',
  },
  {
    id: 'paillasse-reparation',
    group: 'experience',
    period: 'Continu',
    location: { fr: 'Atelier Personnel · Mérignac', en: 'Personal Workbench · Bordeaux' },
    role: {
      fr: 'Réparation Électronique, Micro-Soudure & Reconditionnement',
      en: 'Electronics Repair, Micro-Soldering & Refurbishment',
    },
    org: { fr: 'Paillasse Électronique Personnelle', en: 'Home Electronics Workbench' },
    badge: 'Hardware Bench',
    summary: {
      fr: 'Achat d’appareils électroniques en panne (eBay, occasion), diagnostic au composant sur paillasse (fer, air chaud, pinces, composants), remise en état et revente.',
      en: 'Sourcing faulty electronics (eBay & second-hand), component-level troubleshooting on a personal hot-air/soldering bench, repair, and resale.',
    },
    details: {
      fr: [
        'Conception d’un programmateur SPI Flash 1,8 V sur ESP32 (ponts diviseurs 1 kΩ / 1,2 kΩ) pour lecture/flash d’EEPROM VBIOS SOIC-8 (GTX 1650 SUPER).',
        'Diagnostic fin sur cartes mères AM5 (pinout LGA 1718 / MBA_DATA[14]), cartes graphiques (GTX 1050 Ti AFOX + validation GPU-Z) et consoles (PS4 Slim FW 9.00, analyse SMART).',
        'Restauration complète d’un flipper électromécanique Bally 1992 (The Addams Family) à partir des schémas WPC d’époque.',
      ],
      en: [
        'Built a custom 1.8V SPI Flash programmer on ESP32 (1 kΩ / 1.2 kΩ dividers) for SOIC-8 GPU VBIOS recovery (GTX 1650 SUPER).',
        'Component-level diagnostics on AM5 motherboards (LGA 1718 pinout / MBA_DATA[14]), GPUs (AFOX GTX 1050 Ti verified on GPU-Z), and consoles (PS4 Slim FW 9.00, SMART analysis).',
        'Complete restoration of a 1992 Bally The Addams Family pinball machine using original WPC electrical schematics.',
      ],
    },
    proofSlug: 'programmateur-spi-esp32-paillasse',
  },
  // EDUCATION
  {
    id: 'but-geii',
    group: 'education',
    period: '2024 — 2027 (BUT3 en cours)',
    location: { fr: 'IUT de Bordeaux — Gradignan (33)', en: 'IUT of Bordeaux — Gradignan, France' },
    role: {
      fr: 'BUT Génie Électrique et Informatique Industrielle · Parcours ESE',
      en: 'Bachelor of Technology (BUT) in Electrical Engineering & Industrial Computing · Embedded Systems',
    },
    org: { fr: 'Université de Bordeaux · DUT Validé', en: 'University of Bordeaux · DUT Awarded' },
    badge: 'Portfolio 17/20',
    summary: {
      fr: 'Spécialisation Électronique et Systèmes Embarqués : conception PCB multicouches, radiofréquence, STM32/AVR, instrumentation, métrologie et maintenance.',
      en: 'Embedded Systems & Electronics track: multilayer PCB design, RF engineering, STM32/AVR microcontrollers, instrumentation, metrology, and maintenance.',
    },
    details: {
      fr: [
        'DUT validé au S4 : Stage Tokyo 16,08/20 · SAE4 Radiogoniomètre 17,00/20 · Portfolio 17,00/20 · S1 Top 13 % (12/93).',
        'Projets majeurs : PTUT Labo IMS, PCB CMS JRC_MJ + simavr, Station Météo STM32/LoRa, SDR IC-705/GRAVES, VNA .s1p, Maintenance AMDEC/FTA, Packaging microélectronique, Radiogoniomètre HB9CV, Robot Sumo, Kart à Hélice.',
      ],
      en: [
        'DUT completed at S4: UTokyo Internship 16.08/20 · S4 RF Direction Finder 17.00/20 · Portfolio 17.00/20 · S1 Top 13% (12/93).',
        'Flagship projects: IMS Lab Capstone, JRC_MJ SMD PCB + simavr, STM32 LoRa Weather Station, IC-705/GRAVES SDR, VNA .s1p RF modeling, FMEA/FTA Maintenance, Microelectronic Packaging, HB9CV RF Finder, Sumo Robot.',
      ],
    },
  },
  {
    id: 'du-ia',
    group: 'education',
    period: '2024 — Juil. 2026 (Obtenu)',
    location: { fr: 'Université de Bordeaux · IUT', en: 'University of Bordeaux' },
    role: {
      fr: 'Diplôme Universitaire — Intelligence Artificielle & Machine Learning',
      en: 'University Diploma — Artificial Intelligence & Machine Learning',
    },
    org: { fr: 'Diplôme délivré le 22 juillet 2026', en: 'Awarded July 22, 2026' },
    badge: 'Validé',
    summary: {
      fr: 'Formation pratique en vision par ordinateur (YOLO, SAM, CNN, CLIP), apprentissage par renforcement (DQN, MPPO) et déploiement de pipelines VLM locaux.',
      en: 'Applied training in Computer Vision (YOLO, SAM, CNN, CLIP), Deep Reinforcement Learning (DQN, MPPO), and local VLM pipelines.',
    },
    details: {
      fr: [
        'Projet industriel final MAIF : pipeline OpenCV + CLIP Zero-Shot réduisant de 98,48 % les frames vidéo avant YOLOv8m et Gemma 4 VLM.',
        'Projet Mille Sabords : génération de 1 000 images synthétiques via SAM, CNN PyTorch, Imitation Learning et agents DQN/MPPO.',
      ],
      en: [
        'MAIF industrial use case: OpenCV + Zero-Shot CLIP extractor achieving 98.48% frame reduction ahead of YOLOv8m and local Gemma 4 VLM.',
        'Mille Sabords project: 1,000 synthetic scenes via SAM, PyTorch CNNs, Imitation Learning, and DQN/MPPO agents.',
      ],
    },
    proofSlug: 'maif-pipeline-ia-video',
  },
  {
    id: 'certifications-hab',
    group: 'education',
    period: 'Habilitations & Licences',
    location: { fr: 'France · Sécurité Électrique & Spectre RF', en: 'France · Electrical Safety & RF Spectrum' },
    role: {
      fr: 'Habilitation Radioamateur & Habilitations Électriques B0V / B1V',
      en: 'Amateur Radio Operator License & B0V / B1V Electrical Clearances',
    },
    org: { fr: 'ANFR · Norme NF C 18-510', en: 'ANFR · NF C 18-510 Standard' },
    badge: 'Certifié',
    summary: {
      fr: 'Maîtrise réglementaire et technique des transmissions radiofréquences ainsi que des interventions sécurisées en environnement électrique basse tension.',
      en: 'Regulatory and technical certification in radio-frequency transmissions alongside certified low-voltage electrical safety clearances.',
    },
    details: {
      fr: [
        'Habilitation Radioamateur : réglementation spectre RF, propagation, bilans de liaison, adaptation d’impédance et sécurité électromagnétique.',
        'Habilitations électriques B0V (Autonomie) & B1V (Exécutant au voisinage de pièces nues sous tension).',
      ],
      en: [
        'Amateur Radio License: RF spectrum regulation, wave propagation, link budgets, impedance matching, and RF safety.',
        'Electrical safety clearances B0V & B1V for low-voltage laboratory and industrial interventions.',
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
      fr: 'Baccalauréat STI2D · Option Systèmes d’Information et Numérique',
      en: 'STI2D Technological Baccalaureate · Information & Digital Systems',
    },
    org: { fr: 'Mention Bien', en: 'Graduated with Honors' },
    summary: {
      fr: 'Premiers prototypes complets mécatronique, impression 3D Onshape, systèmes solaires et programmation embarquée.',
      en: 'Early end-to-end prototypes covering mechatronics, Onshape 3D printing, solar power systems, and embedded coding.',
    },
    details: {
      fr: [
        'Projets de conception : serre solaire connectée, prototype Tracteur Pulling imprimé en 3D (Onshape/Cura) et robotique Python.',
      ],
      en: [
        'Design projects: solar-powered connected greenhouse, 3D-printed Pulling Tractor prototype (Onshape/Cura), and Python robotics.',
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
    title: { fr: 'Paillasse Perso & Micro-Soudure', en: 'Home Workbench & Micro-Soldering' },
    summary: {
      fr: 'Achat d’objets électroniques cassés (eBay), diagnostic composant, air chaud / fer à souder et revente réparés.',
      en: 'Buying broken electronics on eBay, tracing faults to component level with hot-air/soldering bench, and reselling restored.',
    },
    detail: {
      fr: "J'ai aménagé ma propre paillasse de réparation avec fer à souder, station à air chaud, pinces fines et stock de composants. Remettre sur pied des cartes non documentées ou un flipper Bally 1992 forge une vraie méthode de diagnostic matériel.",
      en: 'I maintain a personal repair bench with soldering iron, hot-air rework station, fine tweezers, and spare components. Bringing undocumented boards or a 1992 Bally pinball back to life sharpens real-world fault-finding discipline.',
    },
  },
  {
    id: 'web-entrepreneurship',
    kind: 'PRO',
    image: '/media/digitalexpress-editor.webp',
    title: { fr: 'Développement Web & Entrepreneuriat (ROF / DigitalExpress)', en: 'Web Engineering & Entrepreneurship (ROF / DigitalExpress)' },
    summary: {
      fr: 'Développeur web indépendant & entrepreneur : création de sites web, portail national ROF (.NET 10 / Blazor) et intégrations IA.',
      en: 'Independent web developer & founder: custom websites, ROF national platform (.NET 10 / Blazor), and AI integrations.',
    },
    detail: {
      fr: "Fonder DigitalExpress EI et livrer la refonte complète du ROF (Registre des Ostéopathes de France) m'a appris à dépasser le prototype : prospection, cadrage client, architecture propre, sécurité, 2 996 tests automatisés et responsabilité de mise en production.",
      en: 'Founding DigitalExpress and delivering the full ROF national portal pushed me far past prototypes into client discovery, clean architecture, security hardening, 2,996 automated tests, and production ownership.',
    },
  },
  {
    id: 'pcb-rf',
    kind: 'PRO',
    image: '/media/kicad-schema.webp',
    title: { fr: 'Routage PCB Multicouches & Radioamateur', en: 'Multilayer PCB Routing & Amateur Radio' },
    summary: {
      fr: 'Du schéma au PCB 4 couches KiCad, contraintes CEM, adaptation RF 50 Ω et écoute SDR VHF.',
      en: 'From schematic to 4-layer KiCad PCBs, EMC constraints, 50 Ω RF matching, and VHF SDR listening.',
    },
    detail: {
      fr: "Passer l'habilitation radioamateur et concevoir des cartes multicouches (UTokyo V3.1, JRC_MJ CMS) réunit exactement ce qui me passionne : la physique du signal, l'intégrité des plans de masse et les mesures réelles au VNA.",
      en: 'Earning my amateur radio certification and routing multilayer boards (UTokyo V3.1, JRC_MJ SMD) brings together what I enjoy most: signal physics, ground-plane integrity, and real VNA measurements.',
    },
  },
  {
    id: 'low-level',
    kind: 'PRO',
    image: '/media/code-lowlevel.webp',
    title: { fr: 'Développement Bas Niveau & Automatisation', en: 'Low-Level Coding & Automation' },
    summary: {
      fr: 'C/C++, C#, Python, mémoire, protocoles binaires (CI-V, UART, I2C, LoRa) et simulation cycle-accurate.',
      en: 'C/C++, C#, Python, memory internals, binary protocols (CI-V, UART, I2C, LoRa), and cycle-accurate simulation.',
    },
    detail: {
      fr: "Je code depuis mes 15 ans avec un goût marqué pour ce qui se passe près du silicium : décodage binaire, gestion mémoire, automates temps réel non-bloquants et scripts d'automatisation robustes.",
      en: 'Coding since age 15 with a strong pull toward close-to-metal engineering: binary protocol parsing, memory management, non-blocking real-time state machines, and resilient automation scripts.',
    },
  },
  {
    id: 'running',
    kind: 'PERSO',
    image: '/media/running.webp',
    title: { fr: 'Course à Pied & Marathon', en: 'Distance Running & Marathon' },
    summary: {
      fr: 'Entraînement régulier, objectif marathon < 3h30 et victoire de catégorie en course officielle.',
      en: 'Consistent endurance training, sub-3:30 marathon goal, and category win in official competition.',
    },
    detail: {
      fr: "La course de fond m'apporte une discipline quotidienne, la gestion de l'effort sur la durée et le goût de la progression mesurable — des réflexes directement transposables aux projets d'ingénierie longs.",
      en: 'Endurance running builds daily discipline, pacing under fatigue, and measurable progression — habits that carry directly into long engineering cycles.',
    },
  },
  {
    id: 'japan-immersion',
    kind: 'PERSO',
    image: '/media/stage-tokyo-1.webp',
    title: { fr: 'Immersion Internationale (Tokyo)', en: 'International Immersion (Tokyo)' },
    summary: {
      fr: 'Séjour de recherche en totale autonomie à Tokyo : adaptation culturelle, rigueur et travail en anglais.',
      en: 'Independent research stay in Tokyo: cultural adaptability, lab rigor, and daily English communication.',
    },
    detail: {
      fr: "Organiser mon séjour et intégrer un laboratoire de l'Université de Tokyo m'a appris à être immédiatement opérationnel dans un nouvel écosystème exigeant et multiculturel.",
      en: 'Organizing my stay independently and joining a University of Tokyo research lab taught me to become productive rapidly inside a demanding international environment.',
    },
  },
  {
    id: 'chess-esport',
    kind: 'PERSO',
    image: '/media/market-hypixel.webp',
    title: { fr: 'Échecs & Stratégie Temps Réel', en: 'Chess & Real-Time Strategy' },
    summary: {
      fr: 'Calcul tactique sous contrainte de temps (Blitz / Rapide) et coordination d’équipe compétitive.',
      en: 'Tactical calculation under time pressure (Blitz/Rapid) and competitive team coordination.',
    },
    detail: {
      fr: "Entre les échecs (5+ ans de pratique régulière) et les jeux compétitifs en équipe, j'entraîne la prise de décision lucide sous pression, la communication claire et l'analyse objective de mes erreurs.",
      en: 'Between 5+ years of chess and competitive team games, I practice calm decision-making under pressure, clear callouts, and objective post-game analysis.',
    },
  },
];

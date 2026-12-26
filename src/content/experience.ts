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
    location: { fr: 'Bordeaux · Entreprise individuelle', en: 'Bordeaux · Sole proprietorship' },
    role: {
      fr: 'Développeur web, à mon compte',
      en: 'Self-employed web developer',
    },
    org: {
      fr: 'DigitalExpress EI · Client principal : ROF (Registre des Ostéopathes de France)',
      en: 'DigitalExpress · Main client: ROF (Registre des Ostéopathes de France)',
    },
    badge: 'En cours',
    summary: {
      fr: 'J’ai créé mon entreprise fin décembre 2025 pour développer des sites et des applications métier. Ma mission principale : refaire le site national du ROF, d’août à décembre 2026.',
      en: 'I started my business in late December 2025 to build websites and business applications. My main contract: rebuilding the ROF national website, from August to December 2026.',
    },
    details: {
      fr: [
        'Le site public, l’espace adhérent et l’administration tiennent dans une seule application C# / Blazor (.NET 10).',
        'J’ai repris les anciennes bases Access dans SQL Server, puis ajouté le paiement Stripe en plusieurs fois et l’annuaire sur carte.',
        'L’assistant IA de l’administration ne reçoit aucune donnée personnelle, et 2 996 tests automatisés surveillent l’ensemble.',
        'Je m’occupe de tout : devis, échanges avec le client, développement et mise en ligne.',
      ],
      en: [
        'The public site, member area and administration live in a single C# / Blazor application (.NET 10).',
        'I moved the old Access databases to SQL Server, then added Stripe instalments and a map directory.',
        'The admin AI assistant receives no personal data, and 2,996 automated tests watch over the whole thing.',
        'I handle everything: quote, client discussions, development and launch.',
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
      fr: 'Projet tutoré de BUT3 — Fiabilité de cartes électroniques',
      en: 'Third-year team project — Circuit board reliability',
    },
    org: { fr: 'Laboratoire IMS, équipe Fiabilité', en: 'IMS Laboratory, Reliability team' },
    badge: 'Terminé',
    summary: {
      fr: 'Il fallait repérer une brasure qui casse entre −55 et +180 °C, sans arrêter l’essai. Je me suis appuyé sur un modèle électrique, 100 000 cartes simulées et un logiciel de mesure.',
      en: 'The task was to spot a solder joint that breaks between −55 and +180 °C, without stopping the test. I relied on an electrical model, 100,000 simulated boards and measurement software.',
    },
    details: {
      fr: [
        'Le réglage d’origine (1 612 Hz / 2 kΩ) surchargeait le générateur : la tension de bus tombait à 42 %.',
        'En simulation, j’ai trouvé un meilleur point de mesure, 75 Hz / 22 kΩ : la tension remonte à 94,3 %.',
        'Le programme se calibre tout seul au démarrage, sans erreur sur les 1,5 million d’états simulés.',
        'L’application Windows se lance sans installation ni droits administrateur.',
      ],
      en: [
        'The original setting (1,612 Hz / 2 kΩ) overloaded the generator: bus voltage fell to 42%.',
        'In simulation, I found a better measurement point, 75 Hz / 22 kΩ: voltage climbs back to 94.3%.',
        'The program calibrates itself at start-up, with no error on the 1.5 million simulated states.',
        'The Windows application runs with no installation or admin rights.',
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
      fr: 'Stage de recherche en électronique',
      en: 'Research internship in electronics',
    },
    org: { fr: 'IIS / LIMMS · Encadré par la Pr Agnès Tixier-Mita', en: 'IIS / LIMMS · Supervised by Prof. Agnès Tixier-Mita' },
    badge: '16,08 / 20',
    summary: {
      fr: 'J’ai passé dix semaines en laboratoire (8 avril au 12 juin 2026) sur la carte qui adresse une matrice de 32 × 32 transistors, destinée à l’étude de cellules cardiaques.',
      en: 'I spent ten weeks in the lab (April 8 to June 12, 2026) on the board that addresses a 32 × 32 transistor array built to study heart cells.',
    },
    details: {
      fr: [
        'J’ai conçu et routé la version 3.1 de la carte sous KiCad, en 4 couches.',
        'J’ai compris pourquoi un multiplexeur avait grillé (une erreur de mise sous tension), puis ajouté un relais PhotoMOS pour le protéger.',
        'À l’impédancemètre Agilent 4294A, l’impédance passe de 1 MΩ à 700 kΩ en 30 minutes en solution saline.',
        'J’ai écrit l’interface de mesure en Python, en anglais et en japonais.',
      ],
      en: [
        'I designed and routed version 3.1 of the board in KiCad, on 4 layers.',
        'I worked out why a multiplexer had burned out (a power-up mistake), then added a PhotoMOS relay to protect it.',
        'On an Agilent 4294A impedance analyser, impedance falls from 1 MΩ to 700 kΩ over 30 minutes in saline.',
        'I wrote the measurement interface in Python, in English and Japanese.',
      ],
    },
    proofSlug: 'stage-tokyo-tft',
  },
  {
    id: 'prospectia-solvia',
    group: 'experience',
    period: 'Nov. 2025 — Fév. 2026',
    location: { fr: 'Bordeaux · Application en ligne', en: 'Bordeaux · Online application' },
    role: {
      fr: 'Développeur full-stack',
      en: 'Full-stack developer',
    },
    org: { fr: "Prospect'iA / Solvia — Prospection immobilière", en: "Prospect'iA / Solvia — Real estate prospecting" },
    badge: 'Full-Stack',
    summary: {
      fr: 'En petite équipe, nous avons développé une application pour les agents immobiliers, avec des comptes clients, des campagnes automatiques et un suivi des réponses.',
      en: 'In a small team, we built an application for estate agents, with customer accounts, automated campaigns and reply tracking.',
    },
    details: {
      fr: [
        'Un enchaînement n8n fragile a laissé la place à une API Python (FastAPI), sur un serveur Linux.',
        'Les comptes et les abonnements passent par Supabase (PostgreSQL) et Stripe.',
        'L’application comprend aussi une interface React et une extension Chrome.',
      ],
      en: [
        'A fragile n8n workflow gave way to a Python service (FastAPI), on a Linux server.',
        'Accounts and subscriptions go through Supabase (PostgreSQL) and Stripe.',
        'The application also has a React interface and a Chrome extension.',
      ],
    },
    proofSlug: 'saas-solvia',
  },
  {
    id: 'paillasse-reparation',
    group: 'experience',
    period: 'Continu',
    location: { fr: 'Mérignac · Chez moi', en: 'Bordeaux · At home' },
    role: {
      fr: 'Réparation d’appareils électroniques',
      en: 'Electronics repair',
    },
    org: { fr: 'Mon poste de réparation', en: 'My repair bench' },
    badge: 'Hardware',
    summary: {
      fr: 'J’achète des appareils en panne (eBay, occasion), je cherche le composant fautif, je répare et je revends.',
      en: 'I buy broken devices (eBay, second-hand), look for the faulty component, repair and resell.',
    },
    details: {
      fr: [
        'Parmi les cartes graphiques, une GTX 1050 Ti et une GTX 1650 SUPER, dont j’ai relu la mémoire 1,8 V avec un ESP32. J’ai aussi eu entre les mains une carte mère AM5, une PS4 Slim, un ampli Technics SU-V2 et de l’électroménager.',
        'J’ai remis en marche un flipper Bally de 1992, The Addams Family, à partir des schémas d’époque.',
      ],
      en: [
        'The graphics cards include a GTX 1050 Ti and a GTX 1650 SUPER, whose 1.8 V memory I read back with an ESP32. I have also worked on an AM5 motherboard, a PS4 Slim, a Technics SU-V2 amp and household appliances.',
        'I brought a 1992 Bally pinball machine, The Addams Family, back to life using its original schematics.',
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
      fr: 'BUT Génie électrique et informatique industrielle · Parcours ESE',
      en: 'Bachelor of Technology (BUT) in electrical engineering and industrial computing · Embedded track',
    },
    org: { fr: 'Université de Bordeaux · DUT validé en juillet 2026', en: 'University of Bordeaux · DUT awarded in July 2026' },
    badge: 'BUT3 en cours',
    summary: {
      fr: 'J’y étudie l’électronique et les systèmes embarqués : cartes multicouches, radio, microcontrôleurs STM32 et AVR, mesure et maintenance.',
      en: 'I study electronics and embedded systems there: multilayer boards, radio, STM32 and AVR microcontrollers, measurement and maintenance.',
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
      fr: 'Diplôme universitaire — Intelligence artificielle',
      en: 'University diploma — Artificial intelligence',
    },
    org: { fr: 'Diplôme délivré le 22 juillet 2026', en: 'Awarded July 22, 2026' },
    badge: 'Obtenu',
    summary: {
      fr: 'Une formation tournée vers la pratique : reconnaissance d’images (YOLO, SAM, CLIP), IA qui apprennent à jouer (DQN, MPPO) et modèles qui tournent en local.',
      en: 'A hands-on course covering image recognition (YOLO, SAM, CLIP), AIs that learn to play games (DQN, MPPO) and models that run locally.',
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
      fr: 'Certificat d’opérateur radioamateur',
      en: 'Amateur radio operator certificate',
    },
    org: { fr: 'ANFR · Agence nationale des fréquences', en: 'ANFR · French national frequency agency' },
    badge: 'Certifié',
    summary: {
      fr: 'J’ai réussi les deux épreuves : réglementation et technique radio.',
      en: 'I passed both exams, one on regulations and one on radio technology.',
    },
    details: {
      fr: [
        'L’examen, passé en décembre 2026, porte sur la propagation des ondes, les bilans de liaison, l’adaptation à 50 Ω, les antennes et la sécurité.',
      ],
      en: [
        'The exam, taken in December 2026, covers wave propagation, link budgets, 50 Ω matching, antennas and safety.',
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
      fr: 'Bac STI2D · Option SIN',
      en: 'STI2D technological baccalaureate · Information and digital systems',
    },
    org: { fr: 'Lycée de la Mer · Gujan-Mestras', en: 'High School · Gujan-Mestras' },
    badge: 'Mention Bien',
    summary: {
      fr: 'J’y ai construit mes premiers prototypes complets, en mêlant électronique, modélisation sous Onshape, impression 3D, Python et Arduino.',
      en: 'This is where I built my first complete prototypes, combining electronics, Onshape modelling, 3D printing, Python and Arduino.',
    },
    details: {
      fr: [
        'Parmi eux, une serre solaire connectée, un tracteur de pulling imprimé en 3D et de petits robots en Python.',
      ],
      en: [
        'Among them were a connected solar greenhouse, a 3D-printed pulling tractor and small robots in Python.',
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
    title: { fr: 'Réparation et soudure', en: 'Repair and soldering' },
    summary: {
      fr: 'J’achète des appareils cassés, je cherche ce qui ne marche plus et je le répare.',
      en: 'I buy broken devices, find what no longer works and fix it.',
    },
    detail: {
      fr: 'Sans schéma, sur une carte mère ou une carte graphique, il faut mesurer étape par étape pour remonter jusqu’à la panne. Je remplace ensuite le composant au fer ou à l’air chaud, avec des pinces fines et mon stock de pièces.',
      en: 'Without a schematic, on a motherboard or a graphics card, you have to measure step by step to work back to the fault. I then replace the part with a soldering iron or hot air, using fine tweezers and my stock of spares.',
    },
  },
  {
    id: 'web-entrepreneurship',
    kind: 'PRO',
    image: '/media/digitalexpress-editor.webp',
    title: { fr: 'Développement web', en: 'Web development' },
    summary: {
      fr: "Le site du ROF avec mon entreprise, et Prospect'iA en équipe.",
      en: "The ROF website with my own business, and Prospect'iA as part of a team.",
    },
    detail: {
      fr: "Pour le ROF, je m'occupe de tout avec mon entreprise, du devis à la mise en ligne. Sur Prospect'iA, j'étais développeur dans une petite équipe.",
      en: "For the ROF, I handle everything through my own business, from the quote to the launch. On Prospect'iA, I was a developer in a small team.",
    },
  },
  {
    id: 'pcb-rf',
    kind: 'PRO',
    image: '/media/kicad-schema.webp',
    title: { fr: 'Cartes électroniques et radio', en: 'Circuit boards and radio' },
    summary: {
      fr: 'Cartes de 2 à 4 couches, antennes adaptées à 50 Ω et réception à 144 MHz.',
      en: '2- to 4-layer boards, antennas matched to 50 Ω and 144 MHz reception.',
    },
    detail: {
      fr: 'Je dessine des cartes de 2 à 4 couches sous KiCad et j’accorde des antennes 144 MHz à l’analyseur de réseau. J’ai obtenu le certificat d’opérateur radioamateur en décembre 2026.',
      en: 'I design 2- to 4-layer boards in KiCad and tune 144 MHz antennas on a network analyser. I earned my amateur radio operator certificate in December 2026.',
    },
  },
  {
    id: 'low-level',
    kind: 'PRO',
    image: '/media/code-lowlevel.webp',
    title: { fr: 'Programmer le matériel', en: 'Programming hardware' },
    summary: {
      fr: 'C/C++, C# et Python pour faire parler des cartes et des appareils.',
      en: 'C/C++, C# and Python to get boards and instruments talking.',
    },
    detail: {
      fr: 'J’écris du C/C++, du C# et du Python pour piloter du matériel (UART, I2C, SPI, LoRa, radio Icom), tester un programme AVR dans un simulateur ou automatiser des appareils de mesure.',
      en: 'I write C/C++, C# and Python to drive hardware (UART, I2C, SPI, LoRa, Icom radio), test an AVR program in a simulator or automate measuring instruments.',
    },
  },
  {
    id: 'running',
    kind: 'PERSO',
    image: '/media/running.webp',
    title: { fr: 'Course à pied', en: 'Running' },
    summary: {
      fr: 'Toute l’année, avec un objectif : un marathon en moins de 3h30.',
      en: 'All year round, with one goal: a marathon in under 3:30.',
    },
    detail: {
      fr: 'Je participe à des courses locales, avec un podium de catégorie aux Foulées des Vignerons. Mon objectif reste le marathon, en moins de 3h30.',
      en: 'I enter local races, with a category podium at Les Foulées des Vignerons. My goal is still the marathon, in under 3:30.',
    },
  },
  {
    id: 'japan-immersion',
    kind: 'PERSO',
    image: '/media/stage-tokyo-1.webp',
    title: { fr: 'Dix semaines à Tokyo', en: 'Ten weeks in Tokyo' },
    summary: {
      fr: 'Mon stage sur le campus de Komaba, à l’Université de Tokyo.',
      en: 'My internship on the Komaba campus of the University of Tokyo.',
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
    title: { fr: 'Échecs et jeux de stratégie', en: 'Chess and strategy games' },
    summary: {
      fr: 'Des parties rapides depuis plus de 5 ans, et des jeux en équipe.',
      en: 'Quick chess games for over 5 years, and team games.',
    },
    detail: {
      fr: 'Je joue aux échecs depuis plus de 5 ans, surtout en parties rapides et en blitz, et à des jeux de stratégie en équipe.',
      en: 'I have played chess for over 5 years, mostly rapid and blitz, along with team strategy games.',
    },
  },
];

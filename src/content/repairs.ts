import type { LocalizedText } from '../context/LanguageContext';

export interface RepairLogEntry {
  id: string;
  /** Nom court, pour l'établi 3D et le sommaire */
  short: LocalizedText;
  category: LocalizedText;
  title: LocalizedText;
  device: string;
  fault: LocalizedText;
  fix: LocalizedText;
  tools: LocalizedText[];
  photos?: { src: string; caption: LocalizedText }[];
}

export const benchRepairsSummary = {
  eyebrow: {
    fr: 'Chez moi, sur mon établi',
    en: 'At home, on my bench',
  },
  title: {
    fr: 'Carnet de réparations',
    en: 'Repair log',
  },
  intro: {
    fr: 'Tous les appareils de cette page étaient en panne. Pour chacun, j’explique ce qui n’allait pas et ce que j’ai fait. Quand il me manque un outil, je le fabrique, comme ce programmateur 1,8 V pour relire la mémoire d’une carte graphique.',
    en: 'Every device on this page was broken. For each one, I explain what was wrong and what I did. When I am missing a tool, I build it, like this 1.8 V programmer for reading a graphics card’s memory.',
  },
};

export const benchRepairs: RepairLogEntry[] = [
  {
    id: 'gtx-1650s-spi',
    short: { fr: 'Programmateur SPI', en: 'SPI programmer' },
    category: { fr: 'Carte graphique', en: 'Graphics card' },
    title: {
      fr: 'Un programmateur maison pour une GTX 1650 SUPER',
      en: 'A home-made programmer for a GTX 1650 SUPER',
    },
    device: 'ASUS GTX 1650 SUPER · EEPROM SOIC-8 1,8 V',
    fault: {
      fr: 'Le VBIOS de la carte était en panne. Sa mémoire fonctionne en 1,8 V : un programmateur classique, en 3,3 V, la détruirait.',
      en: 'The card’s VBIOS was faulty. Its memory runs at 1.8 V: a standard 3.3 V programmer would destroy it.',
    },
    fix: {
      fr: 'J’ai fabriqué un programmateur avec un ESP32 et des résistances de 1 kΩ et 1,2 kΩ, qui abaissent ses signaux à 1,80 V. Une pince se fixe sur la puce. J’ai relu le mégaoctet de mémoire, puis vérifié la copie bit à bit.',
      en: 'I built a programmer from an ESP32 and 1 kΩ and 1.2 kΩ resistors, which bring its signals down to 1.80 V. A clip grips the chip. I read back the megabyte of memory, then checked the copy bit by bit.',
    },
    tools: [
      { fr: 'ESP32', en: 'ESP32' },
      { fr: 'Signaux à 1,80 V', en: '1.80 V signals' },
      { fr: 'Pince SOIC-8', en: 'SOIC-8 clip' },
      { fr: 'Copie de 1 Mo', en: '1 MB copy' },
    ],
  },
  {
    id: 'gtx-1050ti',
    short: { fr: 'GTX 1050 Ti', en: 'GTX 1050 Ti' },
    category: { fr: 'Carte graphique', en: 'Graphics card' },
    title: {
      fr: 'Une GTX 1050 Ti remise en service',
      en: 'A GTX 1050 Ti back in service',
    },
    device: 'AFOX GTX 1050 Ti · GP107, 4 Go',
    fault: {
      fr: 'Je l’ai récupérée hors service.',
      en: 'It was not working when I got it.',
    },
    fix: {
      fr: 'J’ai contrôlé les alimentations, inspecté la carte, puis remis en état les composants et le refroidissement. Elle tient en charge et GPU-Z affiche ce qu’il faut : GP107, 4 Go de GDDR5, 1 392 MHz en boost.',
      en: 'I checked the power rails, inspected the board, then restored the components and the cooling. It holds under load and GPU-Z shows what it should: GP107, 4 GB of GDDR5, 1,392 MHz boost.',
    },
    tools: [
      { fr: 'Multimètre', en: 'Multimeter' },
      { fr: 'Inspection de la carte', en: 'Board inspection' },
      { fr: 'Contrôle GPU-Z', en: 'GPU-Z check' },
    ],
    photos: [
      {
        src: '/media/repair-gtx1050ti.webp',
        caption: { fr: 'La GTX 1050 Ti remise en état', en: 'The restored GTX 1050 Ti' },
      },
      {
        src: '/media/repair-gpuz.webp',
        caption: { fr: 'GPU-Z après la réparation', en: 'GPU-Z after the repair' },
      },
    ],
  },
  {
    id: 'am5-socket',
    short: { fr: 'Socket AM5', en: 'AM5 socket' },
    category: { fr: 'Carte mère', en: 'Motherboard' },
    title: {
      fr: 'Des broches tordues dans un socket AM5',
      en: 'Bent pins in an AM5 socket',
    },
    device: 'MSI PRO B650-S WIFI · Socket AM5',
    fault: {
      fr: 'Des broches du socket LGA 1718 étaient tordues : la carte ne démarrait plus et le processeur risquait un court-circuit.',
      en: 'Pins in the LGA 1718 socket were bent: the board no longer started and the processor risked a short circuit.',
    },
    fix: {
      fr: 'Avant d’y toucher, j’ai cherché à quoi servaient les broches abîmées : 3 masses en double, sans gravité, et un signal de la mémoire DDR5, indispensable. J’ai redressé les broches à l’aiguille, sous une loupe, puis testé avec une seule barrette.',
      en: 'Before touching anything, I looked up what the damaged pins did: 3 duplicate grounds, not serious, and one DDR5 memory signal, essential. I straightened the pins with a needle under a magnifier, then tested with a single memory stick.',
    },
    tools: [
      { fr: 'Plan des broches', en: 'Pin map' },
      { fr: 'Loupe', en: 'Magnifier' },
      { fr: 'Aiguille fine', en: 'Fine needle' },
    ],
  },
  {
    id: 'ps4-slim',
    short: { fr: 'PS4 Slim', en: 'PS4 Slim' },
    category: { fr: 'Console', en: 'Console' },
    title: {
      fr: 'Une PS4 Slim bloquée sur un écran noir',
      en: 'A PS4 Slim stuck on a black screen',
    },
    device: 'Sony PS4 Slim CUH-2216b · Firmware 9.00',
    fault: {
      fr: 'Je l’ai achetée en panne : écran noir et démarrage bloqué, à cause d’un disque dur défaillant.',
      en: 'I bought it broken: black screen and stuck at start-up, because of a failing hard drive.',
    },
    fix: {
      fr: 'Le disque d’origine (1 To) avait 17 160 secteurs réalloués. J’ai démonté et nettoyé la console, changé le disque et réinstallé le système officiel, version 9.00.',
      en: 'The original drive (1 TB) had 17,160 reallocated sectors. I took the console apart, cleaned it, swapped the drive and reinstalled the official system, version 9.00.',
    },
    tools: [
      { fr: 'Analyse du disque', en: 'Drive check' },
      { fr: 'Démontage complet', en: 'Full teardown' },
      { fr: 'Système 9.00', en: 'System 9.00' },
    ],
    photos: [
      {
        src: '/media/repair-ps4-top.webp',
        caption: { fr: 'La PS4 Slim nettoyée et réparée', en: 'The PS4 Slim, cleaned and repaired' },
      },
      {
        src: '/media/repair-ps4-fw900.webp',
        caption: { fr: 'Le système réinstallé, en version 9.00', en: 'The system reinstalled, on version 9.00' },
      },
    ],
  },
  {
    id: 'audio-electromech',
    short: { fr: 'Ampli et bouilloire', en: 'Amp and kettle' },
    category: { fr: 'Hi-fi et électroménager', en: 'Hi-fi and appliances' },
    title: {
      fr: 'Un ampli Technics SU-V2 et une bouilloire',
      en: 'A Technics SU-V2 amp and a kettle',
    },
    device: 'Technics SU-V2, Brandt',
    fault: {
      fr: 'La panne dépendait de l’appareil : alimentation hors service, contacts oxydés, soudures sèches ou thermostat défectueux.',
      en: 'The fault depended on the device: a dead power supply, oxidised contacts, dry solder joints or a faulty thermostat.',
    },
    fix: {
      fr: 'J’ai suivi les schémas, testé la continuité, refait les soudures et remplacé les composants fautifs, puis remis sous tension avec précaution.',
      en: 'I followed the schematics, tested continuity, redid the solder joints and replaced the faulty parts, then carefully powered up again.',
    },
    tools: [
      { fr: 'Station à air chaud', en: 'Hot-air station' },
      { fr: 'Fer 350 °C', en: '350 °C iron' },
      { fr: 'Continuité et schémas', en: 'Continuity and schematics' },
    ],
    photos: [
      {
        src: '/media/repair-kettle.webp',
        caption: { fr: 'La bouilloire après réparation', en: 'The kettle after repair' },
      },
    ],
  },
];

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
    fr: 'Paillasse Personnelle · Réparation au Composant',
    en: 'Home Workbench · Component-Level Repair',
  },
  title: {
    fr: 'Carnet de réparations',
    en: 'Repair log',
  },
  intro: {
    fr: "J'achète du matériel en panne, je mesure jusqu'à isoler le composant fautif, je répare et je teste. Quand l'outil n'existe pas, je le fabrique : par exemple un programmateur SPI 1,8 V pour relire la mémoire d'une carte graphique.",
    en: "I buy broken hardware, measure until I isolate the faulty component, repair it and test. When the tool does not exist, I build it: for instance a 1.8 V SPI programmer to read a graphics card's memory.",
  },
};

export const benchRepairs: RepairLogEntry[] = [
  {
    id: 'gtx-1650s-spi',
    short: { fr: 'Programmateur SPI', en: 'SPI programmer' },
    category: { fr: 'GPU · Outillage SPI 1,8 V', en: 'GPU · Custom 1.8V SPI Tool' },
    title: {
      fr: 'Programmateur SPI 1,8 V (ESP32) — VBIOS GTX 1650 SUPER',
      en: 'Custom 1.8V SPI Programmer (ESP32) — GTX 1650 SUPER VBIOS',
    },
    device: 'ASUS GTX 1650 SUPER · EEPROM SOIC-8 1,8 V',
    fault: {
      fr: 'VBIOS en panne. Sa mémoire SOIC-8 fonctionne en 1,8 V strict : un programmateur classique, en 3,3 V, la détruirait.',
      en: 'Faulty VBIOS. Its SOIC-8 memory runs at strictly 1.8 V: a standard 3.3 V programmer would destroy it.',
    },
    fix: {
      fr: 'Montage d’un programmateur SPI ESP32 avec ponts diviseurs 1 kΩ / 1,2 kΩ (1,80 V exact sur CS#/CLK/MOSI), pince SOIC-8 et vérification bit-à-bit du dump ROM 1 Mo (croisé CH341B).',
      en: 'Built an ESP32 VSPI programmer with exact 1 kΩ / 1.2 kΩ 1.80V level-shifting dividers, SOIC-8 clip, and 1 MB ROM dump verification.',
    },
    tools: [
      { fr: 'ESP32 VSPI', en: 'ESP32 VSPI' },
      { fr: 'Ponts 1,80 V', en: '1.80 V dividers' },
      { fr: 'Pince SOIC-8', en: 'SOIC-8 clip' },
      { fr: 'Dump 1 Mo', en: '1 MB dump' },
    ],
  },
  {
    id: 'gtx-1050ti',
    short: { fr: 'GTX 1050 Ti', en: 'GTX 1050 Ti' },
    category: { fr: 'Carte Graphique', en: 'Graphics Card' },
    title: {
      fr: 'Diagnostic & remise en service GTX 1050 Ti AFOX',
      en: 'AFOX GTX 1050 Ti Diagnostics & Restoration',
    },
    device: 'AFOX GTX 1050 Ti · GP107 4 Go GDDR5',
    fault: {
      fr: 'Carte graphique récupérée hors service.',
      en: 'Graphics card acquired in non-working condition.',
    },
    fix: {
      fr: 'Contrôle des rails d’alimentation, inspection du PCB, remise en état des composants et du refroidissement. Validation sous charge et avec GPU-Z : GP107, 4 Go GDDR5, 1 392 MHz en Boost.',
      en: 'Probed the power rails, inspected the PCB, refurbished components and cooling. Verified under load and with GPU-Z: GP107, 4 GB GDDR5, 1,392 MHz boost.',
    },
    tools: [
      { fr: 'Multimètre', en: 'Multimeter' },
      { fr: 'Inspection PCB', en: 'PCB inspection' },
      { fr: 'Validation GPU-Z', en: 'GPU-Z check' },
    ],
    photos: [
      {
        src: '/media/repair-gtx1050ti.webp',
        caption: { fr: 'GTX 1050 Ti AFOX diagnostiquée et remise en état', en: 'Restored AFOX GTX 1050 Ti on bench' },
      },
      {
        src: '/media/repair-gpuz.webp',
        caption: { fr: 'Validation complète GPU-Z après réparation', en: 'Full post-repair GPU-Z validation' },
      },
    ],
  },
  {
    id: 'am5-socket',
    short: { fr: 'Socket AM5', en: 'AM5 socket' },
    category: { fr: 'Carte Mère · Micro-mécanique', en: 'Motherboard · Micro-Rework' },
    title: {
      fr: 'Cartographie & diagnostic Socket AMD AM5 (LGA 1718)',
      en: 'AMD AM5 Socket (LGA 1718) Pinout Mapping & Repair',
    },
    device: 'MSI PRO B650-S WIFI · Socket AM5',
    fault: {
      fr: 'Pins tordus dans le socket LGA 1718 empêchant le démarrage et risquant un court-circuit CPU.',
      en: 'Bent LGA 1718 socket pins preventing POST and risking CPU short-circuit.',
    },
    fix: {
      fr: 'Cartographie pin-à-pin avant intervention : isolation de 3 pins VSS redondants vs ligne DDR5 critique MBA_DATA[14] (Canal A), redressement à l’aiguille 30G sous loupe et validation Single-Channel DIMMB2.',
      en: 'Full LGA 1718 pinmap lookup identifying 3 redundant VSS pins vs critical DDR5 MBA_DATA[14], micro-realignment under magnification, and safe DIMMB2 validation.',
    },
    tools: [
      { fr: 'Pinmap LGA 1718', en: 'LGA 1718 pinmap' },
      { fr: 'Loupe', en: 'Magnifier' },
      { fr: 'Aiguille 30G', en: '30G needle' },
    ],
  },
  {
    id: 'ps4-slim',
    short: { fr: 'PS4 Slim', en: 'PS4 Slim' },
    category: { fr: 'Console · Stockage & Firmware', en: 'Console · Storage & Firmware' },
    title: {
      fr: 'PS4 Slim (CUH-2216b) — Écran noir & réinstallation FW 9.00',
      en: 'PS4 Slim (CUH-2216b) — Black Screen & FW 9.00 Recovery',
    },
    device: 'Sony PS4 Slim CUH-2216b · Firmware 9.00',
    fault: {
      fr: 'Console achetée HS (écran noir / blocage démarrage) due à un disque dur interne défaillant.',
      en: 'Purchased broken (black screen / boot loop) caused by failing internal storage.',
    },
    fix: {
      fr: 'Analyse SMART confirmant 17 160 secteurs réalloués sur le Seagate 1 To d’origine, démontage/nettoyage complet, remplacement par disque sain et réinstallation officielle du firmware 9.00.',
      en: 'SMART diagnostics confirmed 17,160 reallocated sectors on stock 1 TB drive; full teardown/cleaning, drive swap, and clean FW 9.00 reinstallation.',
    },
    tools: [
      { fr: 'Analyse SMART', en: 'SMART analysis' },
      { fr: 'Démontage complet', en: 'Full teardown' },
      { fr: 'Recovery FW 9.00', en: 'Recovery FW 9.00' },
    ],
    photos: [
      {
        src: '/media/repair-ps4-top.webp',
        caption: { fr: 'PS4 Slim CUH-2216b diagnostiquée et remise à neuf', en: 'Refurbished PS4 Slim CUH-2216b' },
      },
      {
        src: '/media/repair-ps4-fw900.webp',
        caption: { fr: 'Système restauré et vérifié en Firmware 9.00', en: 'System restored & verified on FW 9.00' },
      },
    ],
  },
  {
    id: 'audio-electromech',
    short: { fr: 'Ampli et bouilloire', en: 'Amp and kettle' },
    category: { fr: 'Hi-Fi Vintage & Électroménager', en: 'Vintage Hi-Fi & Appliances' },
    title: {
      fr: 'Ampli Technics SU-V2 & dépannages électromécaniques',
      en: 'Technics SU-V2 Vintage Amp & Electromechanical Repairs',
    },
    device: 'Technics SU-V2 · Brandt',
    fault: {
      fr: 'Pannes d’alimentation, contacts oxydés, soudures sèches et thermostats/sécurités défectueux sur appareils grand public.',
      en: 'Power rail faults, oxidized contacts, cold solder joints, and failed thermal switches on consumer hardware.',
    },
    fix: {
      fr: 'Tests de continuité, lecture de schémas de service, réfection des soudures, remplacement de composants discrets et mise sous tension sécurisée.',
      en: 'Continuity tracing, service-manual analysis, solder reflow, discrete component swaps, and safe power-up testing.',
    },
    tools: [
      { fr: 'Station air chaud', en: 'Hot-air station' },
      { fr: 'Fer 350 °C', en: '350 °C iron' },
      { fr: 'Continuité & Schémas', en: 'Continuity & schematics' },
    ],
    photos: [
      {
        src: '/media/repair-kettle.webp',
        caption: { fr: 'Appareil électromécanique remis en service sur paillasse', en: 'Restored electromechanical appliance on home bench' },
      },
    ],
  },
];

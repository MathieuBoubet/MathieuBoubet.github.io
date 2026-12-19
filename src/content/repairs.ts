import type { LocalizedText } from '../context/LanguageContext';

export interface RepairLogEntry {
  id: string;
  category: LocalizedText;
  title: LocalizedText;
  device: string;
  fault: LocalizedText;
  fix: LocalizedText;
  tools: string[];
  photos?: { src: string; caption: LocalizedText }[];
}

export const benchRepairsSummary = {
  eyebrow: {
    fr: 'Paillasse Personnelle · Réparation au Composant',
    en: 'Home Workbench · Component-Level Repair',
  },
  title: {
    fr: 'Réparation Électronique & Diagnostics Hardware',
    en: 'Component-Level Electronics Repair & Bench Diagnostics',
  },
  intro: {
    fr: "Toute l'année sur ma paillasse personnelle (fer à souder, station à air chaud, alimentation de labo, multimètre et stock de composants CMS), j'achète du matériel en panne, j'isole la défaillance au composant, je conçois l'outillage de diagnostic quand nécessaire (ex. programmateur SPI 1,8 V) puis je remets en service et valide chaque machine.",
    en: 'Year-round on my home workbench (soldering iron, hot-air rework station, lab PSU, DMM, and SMD stock), I source faulty hardware, isolate root causes to component level, build custom diagnostic jigs when needed (such as a 1.8V SPI programmer), repair, and validate every device.',
  },
  metrics: [
    { value: 'Air Chaud', label: { fr: 'Rework CMS & micro-soudure', en: 'SMD & hot-air rework' } },
    { value: '1,80 V SPI', label: { fr: 'Outillage ESP32 sur mesure', en: 'Custom ESP32 1.8V jig' } },
    { value: 'LGA 1718', label: { fr: 'Pinout carte mère AM5', en: 'AM5 pinout tracing' } },
    { value: '100 %', label: { fr: 'Diagnostic autonome', en: 'Autonomous debugging' } },
  ],
};

export const benchRepairs: RepairLogEntry[] = [
  {
    id: 'gtx-1650s-spi',
    category: { fr: 'GPU · Outillage SPI 1,8 V', en: 'GPU · Custom 1.8V SPI Tool' },
    title: {
      fr: 'Programmateur SPI 1,8 V (ESP32) — VBIOS GTX 1650 SUPER',
      en: 'Custom 1.8V SPI Programmer (ESP32) — GTX 1650 SUPER VBIOS',
    },
    device: 'ASUS GTX 1650 SUPER · EEPROM SOIC-8 1,8 V',
    fault: {
      fr: 'Panne VBIOS sur EEPROM SOIC-8 alimentée en 1,8 V strict (détruite sous 3,3 V direct).',
      en: 'Corrupted 1.8V SOIC-8 VBIOS EEPROM (destroyed by standard 3.3V programmers).',
    },
    fix: {
      fr: 'Montage d’un programmateur SPI ESP32 avec ponts diviseurs 1 kΩ / 1,2 kΩ (1,80 V exact sur CS#/CLK/MOSI), pince SOIC-8 et vérification bit-à-bit du dump ROM 1 Mo (croisé CH341B).',
      en: 'Built an ESP32 VSPI programmer with exact 1 kΩ / 1.2 kΩ 1.80V level-shifting dividers, SOIC-8 clip, and 1 MB ROM dump verification.',
    },
    tools: ['ESP32 VSPI', 'Ponts 1,80 V', 'Pince SOIC-8', 'Dump 1 Mo'],
  },
  {
    id: 'gtx-1050ti',
    category: { fr: 'Carte Graphique', en: 'Graphics Card' },
    title: {
      fr: 'Diagnostic & remise en service GTX 1050 Ti AFOX',
      en: 'AFOX GTX 1050 Ti Diagnostics & Restoration',
    },
    device: 'AFOX GTX 1050 Ti · GP107 4 Go GDDR5',
    fault: {
      fr: 'Carte graphique récupérée HS : contrôle des rails d’alimentation, inspection PCB et remise en état thermique/composants.',
      en: 'Acquired non-working GPU: power-rail probing, PCB inspection, and component/thermal refurbishment.',
    },
    fix: {
      fr: 'Remise en service complète et validation sous charge & GPU-Z (GP107 4 Go GDDR5, horloges nominales 1 392 MHz Boost).',
      en: 'Full bench refurbishment verified under load & GPU-Z (GP107 4 GB GDDR5, nominal 1,392 MHz Boost).',
    },
    tools: ['Multimètre', 'Inspection PCB', 'Validation GPU-Z'],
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
    tools: ['Pinmap LGA 1718', 'Loupe', 'Aiguille 30G'],
  },
  {
    id: 'ps4-slim',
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
      fr: 'Analyse SMART confirmant 17 160 secteurs réalloués sur le Seagate 1 To d’origine, démontage/nettoyage complet, remplacement par disque sain et réinstallation officielle du firmware 9.00.',
      en: 'SMART diagnostics confirmed 17,160 reallocated sectors on stock 1 TB drive; full teardown/cleaning, drive swap, and clean FW 9.00 reinstallation.',
    },
    tools: ['Analyse SMART', 'Démontage complet', 'Recovery FW 9.00'],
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
    category: { fr: 'Hi-Fi Vintage & Électroménager', en: 'Vintage Hi-Fi & Appliances' },
    title: {
      fr: 'Ampli Technics SU-V2 & dépannages électromécaniques',
      en: 'Technics SU-V2 Vintage Amp & Electromechanical Repairs',
    },
    device: 'Technics SU-V2 · Petit électroménager',
    fault: {
      fr: 'Pannes d’alimentation, contacts oxydés, soudures sèches et thermostats/sécurités défectueux sur appareils grand public.',
      en: 'Power rail faults, oxidized contacts, cold solder joints, and failed thermal switches on consumer hardware.',
    },
    fix: {
      fr: 'Tests de continuité, lecture de schémas de service, réfection des soudures, remplacement de composants discrets et mise sous tension sécurisée.',
      en: 'Continuity tracing, service-manual analysis, solder reflow, discrete component swaps, and safe power-up testing.',
    },
    tools: ['Station air chaud', 'Fer 350 °C', 'Continuité & Schémas'],
    photos: [
      {
        src: '/media/repair-kettle.webp',
        caption: { fr: 'Appareil électromécanique remis en service sur paillasse', en: 'Restored electromechanical appliance on home bench' },
      },
    ],
  },
];

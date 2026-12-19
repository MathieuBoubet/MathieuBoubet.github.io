import type { LocalizedText } from '../../context/LanguageContext';
import type { ProjectEntry, ProjectPole } from './schema';
import { hardwareAndReliabilityProjects } from './hardwareAndReliability';
import { rfAndTelecomProjects } from './rfAndTelecom';
import { embeddedAndIotProjects } from './embeddedAndIot';
import { aiAndSoftwareProjects } from './aiAndSoftware';

export * from './schema';

export interface PoleMeta {
  id: ProjectPole;
  index: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
}

export const projectPoles: PoleMeta[] = [
  {
    id: 'hardware-pcb',
    index: '01',
    label: { fr: 'Recherche, Fiabilité & PCB', en: 'Research, Reliability & PCB' },
    shortLabel: { fr: 'PCB & Fiabilité', en: 'PCB & Reliability' },
    description: {
      fr: 'Cartes 4 couches KiCad, métrologie bioélectronique, fiabilité IMS, AMDEC/FTA, packaging et paillasse micro-soudure.',
      en: '4-layer KiCad PCBs, bioelectronic metrology, IMS reliability, FMEA/FTA, microelectronic packaging, and repair bench.',
    },
  },
  {
    id: 'rf-sdr',
    index: '02',
    label: { fr: 'Radiofréquence & SDR', en: 'RF & SDR Systems' },
    shortLabel: { fr: 'RF & SDR', en: 'RF & SDR' },
    description: {
      fr: 'Antennes 144 MHz HB9CV, VNA 1,3 GHz (.s1p / Smith), radar passif Wi-Fi CSI ESP32 et écoute Doppler GRAVES IC-705.',
      en: '144 MHz HB9CV antennas, 1.3 GHz VNA (.s1p / Smith), ESP32 Wi-Fi CSI passive radar, and IC-705 GRAVES Doppler SDR.',
    },
  },
  {
    id: 'embedded-iot',
    index: '03',
    label: { fr: 'Embarqué, Robotique & IoT', en: 'Embedded, Robotics & IoT' },
    shortLabel: { fr: 'Embarqué & IoT', en: 'Embedded & IoT' },
    description: {
      fr: 'STM32 LoRa, ESP32 4–20 mA IP67, robotique autonome ATmega328P, kart IR 38 kHz et asservissement solaire.',
      en: 'STM32 LoRa, ESP32 4–20 mA IP67, autonomous ATmega328P robotics, 38 kHz IR kart, and solar energy regulation.',
    },
  },
  {
    id: 'ai-software',
    index: '04',
    label: { fr: 'IA, Vision & Web Entrepreneur', en: 'AI, Vision & Production Web' },
    shortLabel: { fr: 'IA & Web Prod', en: 'AI & Prod Web' },
    description: {
      fr: 'ROF × DigitalExpress (.NET 10 / Blazor + Gemini SSE), pipelines Vision/VLM (MAIF, YOLO/SAM/RL) et SaaS FastAPI.',
      en: 'ROF × DigitalExpress (.NET 10 / Blazor + Gemini SSE), Vision/VLM pipelines (MAIF, YOLO/SAM/RL), and FastAPI SaaS.',
    },
  },
];

export const allProjects: ProjectEntry[] = [
  ...hardwareAndReliabilityProjects,
  ...rfAndTelecomProjects,
  ...embeddedAndIotProjects,
  ...aiAndSoftwareProjects,
];

export const flagshipProjects: ProjectEntry[] = allProjects.filter((p) => p.isFlagship);

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export function getPoleMeta(pole: ProjectPole): PoleMeta {
  return projectPoles.find((p) => p.id === pole) ?? projectPoles[0];
}

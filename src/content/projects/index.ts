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
      fr: 'Cartes 4 couches KiCad, métrologie bioélectronique, fiabilité aérospatiale, CMS et rétro-ingénierie.',
      en: '4-layer KiCad PCBs, bioelectronic metrology, aerospace reliability, SMD assembly, and reverse engineering.',
    },
  },
  {
    id: 'rf-sdr',
    index: '02',
    label: { fr: 'Radiofréquence & SDR', en: 'RF & SDR Systems' },
    shortLabel: { fr: 'RF & SDR', en: 'RF & SDR' },
    description: {
      fr: 'Antennes directives 144 MHz, mesures VNA S11, protocole CI-V et détection Doppler GRAVES.',
      en: '144 MHz directional antennas, VNA S11 tuning, CI-V SDR drivers, and GRAVES Doppler detection.',
    },
  },
  {
    id: 'embedded-iot',
    index: '03',
    label: { fr: 'Embarqué, Robotique & IoT', en: 'Embedded, Robotics & IoT' },
    shortLabel: { fr: 'Embarqué & IoT', en: 'Embedded & IoT' },
    description: {
      fr: 'STM32 LoRa, ESP32 4–20 mA IP67, robotique autonome ATmega328P et asservissement solaire.',
      en: 'STM32 LoRa, ESP32 4–20 mA IP67, autonomous ATmega328P robotics, and solar energy regulation.',
    },
  },
  {
    id: 'ai-software',
    index: '04',
    label: { fr: 'IA, Vision & Logiciel Prod', en: 'AI, Vision & Production Software' },
    shortLabel: { fr: 'IA & Logiciel', en: 'AI & Software' },
    description: {
      fr: 'DigitalExpress (.NET 10 + Gemini SSE), pipelines Vision/VLM (MAIF, YOLO/SAM/RL) et SaaS FastAPI.',
      en: 'DigitalExpress (.NET 10 + Gemini SSE), Vision/VLM pipelines (MAIF, YOLO/SAM/RL), and FastAPI SaaS.',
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

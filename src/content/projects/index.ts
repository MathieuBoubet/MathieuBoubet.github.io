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
    label: { fr: 'Cartes électroniques et fiabilité', en: 'Circuit boards and reliability' },
    shortLabel: { fr: 'PCB et fiabilité', en: 'PCB and reliability' },
    description: {
      fr: 'Une carte conçue à Tokyo, des brasures surveillées à l’IMS, un jeu USB et un vieux flipper.',
      en: 'A board designed in Tokyo, solder joints monitored at IMS, a USB game and an old pinball machine.',
    },
  },
  {
    id: 'rf-sdr',
    index: '02',
    label: { fr: 'Radio et mesures RF', en: 'Radio and RF measurements' },
    shortLabel: { fr: 'Radio', en: 'Radio' },
    description: {
      fr: 'Une antenne qui retrouve une balise à 144 MHz, l’écoute du radar GRAVES, la détection d’une présence par Wi-Fi et des mesures jusqu’à 1,3 GHz.',
      en: 'An antenna that finds a 144 MHz beacon, listening for the GRAVES radar, detecting presence with Wi-Fi and measurements up to 1.3 GHz.',
    },
  },
  {
    id: 'embedded-iot',
    index: '03',
    label: { fr: 'Embarqué, robotique et objets connectés', en: 'Embedded, robotics and connected devices' },
    shortLabel: { fr: 'Embarqué et IoT', en: 'Embedded and IoT' },
    description: {
      fr: 'Le niveau d’eau d’une piscine, une station météo, un robot sumo, un kart à hélice et un GPU réglé sur le soleil.',
      en: 'A pool’s water level, a weather station, a sumo robot, a propeller kart and a GPU that follows the sun.',
    },
  },
  {
    id: 'ai-software',
    index: '04',
    label: { fr: 'IA, vision et web', en: 'AI, vision and web' },
    shortLabel: { fr: 'IA et web', en: 'AI and web' },
    description: {
      fr: 'Le site du ROF, une application immobilière, des vidéos de sinistres à trier et une IA qui joue aux dés.',
      en: 'The ROF website, a real estate application, claim videos to sort and an AI that plays dice.',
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

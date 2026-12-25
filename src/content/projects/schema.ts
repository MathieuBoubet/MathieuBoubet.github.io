import type { LocalizedText } from '../../context/LanguageContext';

export type ProjectPole = 'hardware-pcb' | 'rf-sdr' | 'embedded-iot' | 'ai-software';

export type ProjectOrigin = 'SAE' | 'RECHERCHE' | 'DU_IA' | 'ENTREPRISE' | 'PERSO';

export type Model3DKind =
  | 'pcb-bio'
  | 'thermal-chamber'
  | 'pcb-jrc'
  | 'antenna-rf'
  | 'sdr-radar'
  | 'wifi-csi'
  | 'vna-analyzer'
  | 'iot-aquastat'
  | 'iot-lora'
  | 'robotics'
  | 'propeller-kart'
  | 'solar-gpu'
  | 'electromech'
  | 'bath-thermometer'
  | 'rafale-slr'
  | 'ai-vision'
  | 'pirate-dice'
  | 'game-agents'
  | 'real-estate'
  | 'market-ticker'
  | 'cloud-fullstack';

export type SimulatorKind =
  | 'tokyo-photomos'
  | 'ptut-brasures'
  | 'hb9cv-polar'
  | 'graves-waterfall'
  | 'wifi-csi-breathing'
  | 'aquastat-filter'
  | 'enphase-gpu'
  | 'lm35-analog';

export type ArchNodeLayer = 'hardware' | 'rf' | 'firmware' | 'software' | 'ai' | 'safety';

export interface ArchDiagramNode {
  id: string;
  eyebrow: string;
  title: LocalizedText;
  spec: string;
  inspector: LocalizedText;
  layer: ArchNodeLayer;
  x: number;
  y: number;
  w?: number;
  h?: number;
}

export interface ArchDiagramEdge {
  from: string;
  to: string;
  label?: string;
  tone?: 'pcb' | 'copper';
}

export interface ArchDiagramSpec {
  width: number;
  height: number;
  subtitle: LocalizedText;
  nodes: ArchDiagramNode[];
  edges: ArchDiagramEdge[];
}

export interface ProjectKpi {
  value: string;
  label: LocalizedText;
}

export interface GeiiCompetenceBlock {
  key: 'concevoir' | 'verifier' | 'implanter' | 'maintenir';
  summary: LocalizedText;
  bullets: { fr: string[]; en: string[] };
}

export interface ProjectGalleryImage {
  src: string;
  caption: LocalizedText;
}

export interface ProjectDocument {
  title: string;
  url: string;
  kind?: string;
}

export interface ProjectEntry {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  pole: ProjectPole;
  origin: ProjectOrigin;
  period: string;
  isFlagship?: boolean;
  cover: string;
  accentHex: string;
  modelKind: Model3DKind;
  stageLabel: string;
  summary: LocalizedText;
  context: LocalizedText;
  kpis: ProjectKpi[];
  tags: string[];
  tradeoffs: {
    decision: LocalizedText;
    outcome: LocalizedText;
  }[];
  geii: GeiiCompetenceBlock[];
  diagram?: ArchDiagramSpec;
  simulator?: SimulatorKind;
  gallery?: ProjectGalleryImage[];
  reflection?: LocalizedText;
  documents?: ProjectDocument[];
}

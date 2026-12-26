import raw from './meananoTop.json?raw';

/** Données tirées du fichier KiCad de la carte par scripts/export-hero-pcb.py (centièmes de millimètre). */

/** Ligne brisée : x0, y0 puis des écarts. Trois nombres seulement = un cercle (centre, rayon). */
export type Outline = number[];
export type Strokes = [width: number, lines: Outline[]][];

export type PartKind =
  | 'tssop'
  | 'cap'
  | 'res'
  | 'led'
  | 'bnc'
  | 'relay'
  | 'grove'
  | 'button'
  | 'terminal'
  | 'header'
  | 'jumper'
  | 'nano';

/** Centre et étendue des broches, position de la broche 1, face (1 = dessous). */
export type RawPart = [
  kind: PartKind,
  ref: string,
  value: string,
  x: number,
  y: number,
  spanX: number,
  spanY: number,
  pin1X: number,
  pin1Y: number,
  bottom: 0 | 1,
];

/** Face du dessus, pastilles et perçages : de quoi montrer la carte assemblée. */
export interface BoardData {
  size: [number, number];
  tracks: Strokes;
  vias: [x: number, y: number, ring: number, drill: number][];
  /** Dessus, dessous */
  smd: [x: number, y: number, w: number, h: number][][];
  through: [x: number, y: number, w: number, h: number, drill: number, round: 0 | 1][];
  holes: [x: number, y: number, ring: number, drill: number][];
  silk: Strokes;
  parts: RawPart[];
}

/** Les trois autres couches et les trajets des signaux. */
export interface InnerData {
  /** In1.Cu, In2.Cu, B.Cu */
  tracks: Strokes[];
  /** In1.Cu puis In2.Cu : contour suivi de ses trous */
  planes: Outline[][][];
  silk: Strokes;
  /** x, y, couche (0 à 3), répétés */
  signals: number[][];
}

export const parseBoardData = () => JSON.parse(raw) as BoardData;

/** À part : elles ne doivent pas retarder l'arrivée de la carte à l'écran. */
export const loadInnerData = () =>
  import('./meananoInner.json?raw').then((m) => JSON.parse(m.default) as InnerData);

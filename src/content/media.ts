/** Comment montrer chaque image dans un cadre plus petit qu'elle. Sans réglage : recadrée au centre. */
interface Framing {
  /** Affichée en entier, sur ce fond : courbes, plans, captures, tout ce qui perd son sens recadré */
  whole?: string;
  /** Point à garder visible, en `object-position` : l'objet n'est pas toujours au milieu de la photo */
  focus?: string;
}

const PAPER = '#FAF9F5';
const WHITE = '#FFFFFF';
const NIGHT = '#0F172A';
const BLACK = '#000000';

const framings: Record<string, Framing> = {
  'antenne-hb9cv': { whole: WHITE },
  'digitalexpress-editor': { whole: WHITE },
  'flipper-diagram': { whole: WHITE },
  'graves-meteor-1': { whole: WHITE },
  'graves-meteor-2': { whole: WHITE },
  'iot-enphase': { whole: WHITE },
  'jrc-pcb-bcu': { whole: BLACK },
  'jrc-pcb-fcu': { whole: BLACK },
  'jrc-sim-uart': { whole: WHITE },
  'kart-real-2': { focus: '50% 42%' },
  'logo-digitalexpress': { whole: WHITE },
  'logo-solvia': { whole: '#0E1A2B' },
  'maif-car-result': { whole: WHITE },
  'maif-extraction': { whole: WHITE },
  'maif-f1': { whole: WHITE },
  'ptut-bench-val': { whole: WHITE },
  'ptut-dynamic-detect': { whole: WHITE },
  'ptut-optim-map': { whole: WHITE },
  'ptut-oven-drift': { whole: WHITE },
  'radiogonio-hw1': { focus: '50% 30%' },
  'rafale-drill-map': { whole: WHITE },
  'rafale-implant-top': { whole: WHITE },
  'rafale-typon-top': { whole: WHITE },
  'rl-2048-curve': { whole: WHITE },
  'rof-blocs-galerie': { whole: WHITE },
  'rof-blocs-texte-image': { whole: WHITE },
  'stage-tokyo-1': { focus: '50% 38%' },
  'stage-tokyo-3': { focus: '50% 45%' },
  'sumo-cad-iso': { whole: WHITE },
  'sumo-grafcet': { whole: WHITE },
  'tdb-real': { focus: '50% 74%' },
  'tokyo-bench-pcb': { focus: '50% 88%' },
  'vna-s1p-impedance': { whole: NIGHT },
  'vna-s1p-smith': { whole: NIGHT },
  'wifi-csi-signal': { whole: NIGHT },
};

const nameOf = (src: string) => src.replace(/^.*\//, '').replace(/\.\w+$/, '');

export function getFraming(src: string): Framing {
  if (src.endsWith('.svg')) return { whole: PAPER };
  return framings[nameOf(src)] ?? {};
}

/** Versions réduites créées par `npm run vignettes`, à la racine de /media seulement. */
export function getSmallVersions(src: string): { src: string; srcSet: string } | null {
  if (!/^\/media\/[^/]+\.webp$/.test(src)) return null;
  const base = `/media/mini/${nameOf(src)}`;
  return { src: `${base}-720.webp`, srcSet: `${base}-360.webp 360w, ${base}-720.webp 720w` };
}

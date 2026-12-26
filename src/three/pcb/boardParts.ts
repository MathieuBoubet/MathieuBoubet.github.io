import * as THREE from 'three';
import { RoundedBoxGeometry } from '../core/proceduralKit';
import type { BoardData, PartKind, RawPart } from './boardData';

/**
 * Composants de la carte, modelés à la main d'après la photo de la V3.1 et les dimensions des fiches.
 * Unité : le millimètre. Chaque pièce est posée sur y = 0, à la position et sur la face lues dans KiCad.
 */

type Vec3 = [number, number, number];

const std = (color: number, roughness: number, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

/** L'environnement est atténué pour garder des plastiques bien noirs ; les métaux le compensent. */
const metal = (color: number, roughness: number, gain = 1.6) => {
  const mat = std(color, roughness, 0.98);
  mat.color.multiplyScalar(gain);
  return mat;
};

function createMaterials() {
  return {
    epoxy: std(0x111113, 0.5),
    plastic: std(0x090a0b, 0.45),
    tin: metal(0xd5d8dc, 0.28),
    nickel: metal(0xe9e6df, 0.14),
    gold: metal(0xe3b04a, 0.26, 1.5),
    green: std(0x12702c, 0.45),
    white: std(0xeceae2, 0.5),
    red: std(0x900a13, 0.42),
    blue: std(0x0f3f70, 0.42),
    ceramic: std(0xb98f62, 0.45),
    plate: std(0xb9aa9c, 0.36, 0.55),
    yellow: std(0xd8bd12, 0.5),
  };
}
type Materials = ReturnType<typeof createMaterials>;

/** Zones de la planche de dessins, en pixels : x, y, largeur, hauteur. */
const ATLAS_W = 1024;
const ATLAS_H = 768;
const ZONES = {
  nano: [0, 0, 688, 284],
  lcd: [0, 288, 720, 360],
  TMUX6208PWR: [692, 0, 132, 150],
  TMUX6209PWR: [828, 0, 132, 150],
  mcu: [864, 154, 112, 112],
  relay: [700, 156, 80, 108],
  screen: [0, 652, 600, 112],
} as const;
type Zone = keyof typeof ZONES;

const NANO_TOP = ['D12', 'D11', 'D10', 'D9', 'D8', 'D7', 'D6', 'D5', 'D4', 'D3', 'D2', 'GND', 'RST', 'RX', 'TX'];
const NANO_BOTTOM = ['D13', '3V3', 'REF', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', '5V', 'RST', 'GND', 'VIN'];

function drawAtlas(scale: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_W * scale;
  canvas.height = ATLAS_H * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);
  const inZone = (zone: Zone, draw: (w: number, h: number) => void) => {
    const [x, y, w, h] = ZONES[zone];
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    draw(w, h);
    ctx.restore();
  };
  const font = (px: number, bold = true) => {
    ctx.font = `${bold ? 'bold ' : ''}${px}px "JetBrains Mono", ui-monospace, monospace`;
  };
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  inZone('nano', (w, h) => {
    const mm = w / 43.2;
    ctx.fillStyle = '#900A13';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#8A0A12';
    ctx.lineWidth = 3;
    for (let i = 0; i < 15; i++) {
      const x = (21.6 - 17.78 + i * 2.54) * mm;
      ctx.beginPath();
      ctx.moveTo(x, 24);
      ctx.lineTo(x + 14, 78);
      ctx.moveTo(x, h - 24);
      ctx.lineTo(x + 12, h - 78);
      ctx.stroke();
    }
    font(15);
    for (let i = 0; i < 15; i++) {
      const x = (21.6 - 17.78 + i * 2.54) * mm;
      for (const [y, label, ly] of [
        [1.28 * mm, NANO_TOP[i], 44],
        [h - 1.28 * mm, NANO_BOTTOM[i], h - 44],
      ] as const) {
        ctx.fillStyle = '#D9D6CC';
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F7F3EE';
        ctx.fillText(label, x, ly);
      }
    }
  });

  inZone('lcd', (w, h) => {
    const mm = w / 80;
    ctx.fillStyle = '#0F3F70';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#184F88';
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo((27 + i * 6) * mm, 31.5 * mm);
      ctx.lineTo((29 + i * 6) * mm, 33 * mm);
      ctx.lineTo((50 + i * 4) * mm, 33 * mm);
      ctx.stroke();
    }
    ctx.fillStyle = '#EEF3F8';
    font(24);
    ctx.fillText('Grove-LCD RGB Backlight', 51 * mm, 34.6 * mm);
    font(17);
    ctx.fillText('V4.0', 67.5 * mm, 37.6 * mm);
    font(15);
    ['GND', 'VCC', 'SDA', 'SCL'].forEach((s, i) => ctx.fillText(s, 29 * mm, (31.6 + i * 2) * mm));
  });

  for (const chip of ['TMUX6208PWR', 'TMUX6209PWR'] as const) {
    inZone(chip, (w, h) => {
      ctx.fillStyle = '#131315';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#77777C';
      // Le marquage se lit dans la longueur du boîtier
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-Math.PI / 2);
      font(25);
      ctx.fillText(chip.slice(0, 8), 0, 6);
      ctx.beginPath();
      ctx.arc(h / 2 - 20, -w / 2 + 20, 7, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  inZone('mcu', (w, h) => {
    ctx.fillStyle = '#141416';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7F7F84';
    font(17);
    ctx.fillText('MEGA', w / 2, h / 2 - 11);
    ctx.fillText('328P', w / 2, h / 2 + 11);
  });
  inZone('relay', (w, h) => {
    ctx.fillStyle = '#ECEAE2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#55555A';
    font(14);
    ctx.fillText('AQY212EH', w / 2, h / 2);
    // Repère de la broche 1
    ctx.beginPath();
    ctx.arc(15, h - 17, 6, 0, Math.PI * 2);
    ctx.fill();
  });
  inZone('screen', (w, h) => {
    // Écran éteint, comme sur la photo de la V3.1
    const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
    g.addColorStop(0, '#2C473D');
    g.addColorStop(1, '#1C3129');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(8,20,15,0.07)';
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 16; col++) ctx.fillRect(24 + col * 34.6, 14 + row * 44, 28, 38);
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  tex.anisotropy = 8;
  return tex;
}

/** Petites fabriques : même géométrie réutilisée pour toutes les pièces identiques. */
class Kit {
  readonly m: Materials = createMaterials();
  readonly printed: THREE.MeshStandardMaterial;
  readonly glass: THREE.MeshStandardMaterial;
  private readonly cache = new Map<string, THREE.BufferGeometry>();

  constructor(atlasScale: number) {
    const map = drawAtlas(atlasScale);
    this.printed = new THREE.MeshStandardMaterial({ map, roughness: 0.48 });
    this.glass = new THREE.MeshStandardMaterial({ map, roughness: 0.3 });
  }

  geo<T extends THREE.BufferGeometry>(key: string, make: () => T): T {
    let g = this.cache.get(key) as T | undefined;
    if (!g) {
      g = make();
      this.cache.set(key, g);
    }
    return g;
  }

  mesh(parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, pos: Vec3, rot?: Vec3, shadow = true) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    if (rot) mesh.rotation.set(...rot);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  /** `y` est le dessous du bloc. */
  box(parent: THREE.Object3D, mat: THREE.Material, size: Vec3, pos: Vec3, radius = 0, rot?: Vec3) {
    const geo = this.geo(`b${size.join()}r${radius}`, () =>
      radius > 0 ? new RoundedBoxGeometry(...size, 1, radius) : new THREE.BoxGeometry(...size)
    );
    return this.mesh(parent, geo, mat, [pos[0], pos[1] + size[1] / 2, pos[2]], rot);
  }

  cyl(parent: THREE.Object3D, mat: THREE.Material, r: number, h: number, pos: Vec3, seg = 16, rTop = r) {
    const geo = this.geo(`c${r},${rTop},${h},${seg}`, () => new THREE.CylinderGeometry(rTop, r, h, seg));
    return this.mesh(parent, geo, mat, [pos[0], pos[1] + h / 2, pos[2]]);
  }

  print(parent: THREE.Object3D, zone: Zone, w: number, d: number, pos: Vec3, mat = this.printed) {
    const geo = this.geo(`p${zone}${w},${d}`, () => {
      const g = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2);
      const uv = g.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, ...atlasUv(zone, uv.getX(i), 1 - uv.getY(i)));
      return g;
    });
    return this.mesh(parent, geo, mat, pos, undefined, false);
  }
}

function atlasUv(zone: Zone, u: number, v: number): [number, number] {
  const [x, y, w, h] = ZONES[zone];
  return [(x + u * w) / ATLAS_W, (y + v * h) / ATLAS_H];
}

/** Patte en aile de mouette : sort du boîtier, descend, puis se pose à plat sur la pastille. */
function gullWing(width: number, reach: number, shoulder: number): THREE.BufferGeometry {
  const t = 0.14;
  const s = new THREE.Shape();
  s.moveTo(0, shoulder);
  s.lineTo(reach * 0.34, shoulder);
  s.lineTo(reach * 0.52, t);
  s.lineTo(reach, t);
  s.lineTo(reach, 0);
  s.lineTo(reach * 0.4, 0);
  s.lineTo(reach * 0.22, shoulder - t);
  s.lineTo(0, shoulder - t);
  return new THREE.ExtrudeGeometry(s, { depth: width, bevelEnabled: false }).translate(0, 0, -width / 2);
}

function tssop(k: Kit, g: THREE.Group, value: string) {
  k.box(g, k.m.epoxy, [4.4, 1.05, 5], [0, 0.12, 0], 0.14);
  k.print(g, value === 'TMUX6209PWR' ? 'TMUX6209PWR' : 'TMUX6208PWR', 4.05, 4.62, [0, 1.19, 0]);
  const lead = k.geo('tssop-lead', () => gullWing(0.24, 1.08, 0.7));
  for (let i = 0; i < 8; i++) {
    const z = (i - 3.5) * 0.65;
    k.mesh(g, lead, k.m.tin, [2.15, 0.02, z], undefined, false);
    k.mesh(g, lead, k.m.tin, [-2.15, 0.02, z], [0, Math.PI, 0], false);
  }
}

function chip0805(k: Kit, g: THREE.Group, resistor: boolean) {
  const h = resistor ? 0.5 : 0.95;
  k.box(g, resistor ? k.m.white : k.m.ceramic, [1.3, h, 1.24], [0, 0.03, 0]);
  if (resistor) k.box(g, k.m.epoxy, [1.24, 0.05, 1.1], [0, 0.03 + h, 0]);
  for (const s of [-1, 1]) k.box(g, k.m.tin, [0.42, h + 0.05, 1.28], [s * 0.82, 0.01, 0], 0.06);
  // Congé de soudure
  for (const s of [-1, 1]) k.box(g, k.m.tin, [0.3, 0.18, 1.2], [s * 1.1, 0.01, 0]);
}

function bnc(k: Kit, g: THREE.Group) {
  k.box(g, k.m.nickel, [13.2, 4.4, 13.2], [0, 0.3, 0], 0.5);
  const shell = k.geo('bnc-shell', () =>
    new THREE.LatheGeometry(
      [[6.1, 4.6], [6.1, 5.6], [4.85, 6.3], [4.85, 14.6], [4.55, 15.1], [4.15, 15.1], [4.05, 14.7], [4.05, 7], [2.4, 7]].map(
        ([r, y]) => new THREE.Vector2(r, y)
      ),
      36
    )
  );
  k.mesh(g, shell, k.m.nickel, [0, 0, 0]);
  const insulator = k.geo('bnc-insulator', () =>
    new THREE.LatheGeometry([[2.4, 7], [2.4, 12.9], [2.2, 13.1], [0.9, 13.1], [0.9, 12.4], [0, 12.4]].map(([r, y]) => new THREE.Vector2(r, y)), 24)
  );
  k.mesh(g, insulator, k.m.white, [0, 0, 0], undefined, false);
  k.cyl(g, k.m.gold, 0.66, 1.2, [0, 12.2, 0], 12);
  // Ergots de la baïonnette
  const lug = k.geo('bnc-lug', () => new THREE.CylinderGeometry(0.95, 0.95, 11.9, 12).rotateX(Math.PI / 2));
  k.mesh(g, lug, k.m.nickel, [0, 11.2, 0]);
  // L'ergot traverse : on referme l'intérieur par une bague
  k.mesh(g, k.geo('bnc-ring', () => new THREE.CylinderGeometry(4.04, 4.04, 2.4, 28, 1, true).scale(-1, 1, 1)), k.m.nickel, [0, 11.2, 0], undefined, false);
}

/** Relais PhotoMOS AQY212EH, boîtier blanc à 4 broches traversantes. Broche 1 en bas à gauche. */
function relay(k: Kit, g: THREE.Group) {
  k.box(g, k.m.white, [4.78, 3, 6.4], [0, 0.4, 0], 0.25);
  k.print(g, 'relay', 4.3, 5.8, [0, 3.42, 0]);
  for (const s of [-1, 1]) {
    for (const x of [-1.27, 1.27]) {
      k.box(g, k.m.tin, [1.2, 0.25, 0.75], [x, 1.75, s * 3.5]);
      k.box(g, k.m.tin, [1.2, 1.3, 0.25], [x, 0.7, s * 3.81]);
      k.box(g, k.m.tin, [0.5, 0.7, 0.25], [x, 0, s * 3.81]);
    }
  }
}

function pinHeader(k: Kit, g: THREE.Group, cols: number, rows: number) {
  for (let r = 0; r < rows; r++) {
    const z = (r - (rows - 1) / 2) * 2.54;
    k.box(g, k.m.plastic, [cols * 2.54 - 0.1, 2.5, 2.44], [0, 0, z], 0.32);
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * 2.54;
      k.box(g, k.m.gold, [0.64, 5.6, 0.64], [x, 2.5, z]);
      const tip = k.geo('pin-tip', () => new THREE.CylinderGeometry(0.2, 0.45, 0.5, 4, 1).rotateY(Math.PI / 4));
      k.mesh(g, tip, k.m.gold, [x, 8.35, z], undefined, false);
    }
  }
}

function button(k: Kit, g: THREE.Group) {
  k.box(g, k.m.plastic, [6, 3.3, 6], [0, 0.1, 0], 0.2);
  k.box(g, k.m.plate, [5.7, 0.3, 5.7], [0, 3.35, 0]);
  for (const x of [-2.15, 2.15]) for (const z of [-2.15, 2.15]) k.cyl(g, k.m.plastic, 0.55, 0.22, [x, 3.6, z], 10);
  k.cyl(g, k.m.plastic, 2.1, 0.25, [0, 3.6, 0], 24);
  k.cyl(g, k.m.red, 1.75, 3.2, [0, 3.7, 0], 24, 1.62);
  for (const x of [-1, 1]) for (const z of [-2.25, 2.25]) k.box(g, k.m.tin, [0.5, 1.9, 0.7], [x * 3.2, 0, z]);
}

/** `outward` : côté du bord de la carte, où entrent les fils. */
function terminal(k: Kit, g: THREE.Group, ways: number, outward: number) {
  const len = ways * 2.54 + 0.6;
  const body = k.geo(`terminal${ways}`, () => {
    const s = new THREE.Shape();
    [[-3.15, 0], [-3.15, 7.6], [-2.6, 8.4], [0.7, 8.4], [1.2, 6.4], [3.15, 5.4], [3.15, 0]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
    return new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }).translate(0, 0, -len / 2);
  });
  const inner = new THREE.Group();
  if (outward > 0) inner.rotation.y = Math.PI;
  g.add(inner);
  k.mesh(inner, body, k.m.green, [0, 0, 0]);
  for (let i = 0; i < ways; i++) {
    const z = (i - (ways - 1) / 2) * 2.54;
    k.cyl(inner, k.m.nickel, 1.08, 0.3, [-0.95, 8.25, z], 18);
    k.box(inner, k.m.plastic, [1.9, 0.06, 0.32], [-0.95, 8.54, z], 0, [0, 0.5, 0]);
    k.box(inner, k.m.plastic, [0.12, 2.6, 1.7], [-3.13, 1.7, z]);
    k.box(inner, k.m.green, [2, 1, 0.5], [2, 5.7, z + 1.27]);
  }
}

function grove(k: Kit, g: THREE.Group) {
  k.box(g, k.m.white, [5, 6.6, 10], [0, 0, 0], 0.3);
  k.box(g, k.m.white, [3.5, 9, 8.3], [0, 0, 0], 0.3);
  for (let i = 0; i < 4; i++) k.box(g, k.m.plastic, [1.4, 0.05, 1.2], [0, 9, (i - 1.5) * 2]);
}

/** Arduino Nano rouge à prise USB-C de la photo, posé sur deux supports à 15 contacts. */
function nano(k: Kit, g: THREE.Group) {
  for (const z of [-7.62, 7.62]) {
    k.box(g, k.m.plastic, [38.1, 8.5, 2.5], [0, 0, z], 0.2);
    k.box(g, k.m.plastic, [38, 2.4, 2.4], [0, 8.6, z], 0.3);
    for (let i = 0; i < 15; i++) k.cyl(g, k.m.tin, 0.62, 0.7, [(i - 7) * 2.54, 12.6, z], 8, 0.25);
  }
  const y = 12.6;
  k.box(g, k.m.red, [43.2, 1.6, 17.8], [0, 11, 0]);
  k.print(g, 'nano', 43.2, 17.8, [0, y + 0.02, 0]);
  // Prise USB-C
  k.box(g, k.m.nickel, [8.6, 3.2, 9], [-19.7, y, 0], 1.3);
  k.box(g, k.m.plastic, [0.2, 1.9, 7.4], [-24, y + 0.65, 0]);
  // ATmega328P tourné de 45°
  const mcu = new THREE.Group();
  mcu.position.set(-5.1, y, 0);
  mcu.rotation.y = Math.PI / 4;
  g.add(mcu);
  k.box(mcu, k.m.epoxy, [7, 1, 7], [0, 0.1, 0], 0.12);
  k.print(mcu, 'mcu', 6.6, 6.6, [0, 1.12, 0]);
  const lead = k.geo('tqfp-lead', () => gullWing(0.36, 1, 0.6));
  for (let side = 0; side < 4; side++) {
    const a = (side * Math.PI) / 2;
    for (let i = 0; i < 8; i++) {
      const o = (i - 3.5) * 0.8;
      k.mesh(mcu, lead, k.m.tin, [Math.cos(a) * 3.45 + Math.sin(a) * o, 0.02, -Math.sin(a) * 3.45 + Math.cos(a) * o], [0, a, 0], false);
    }
  }
  // Bouton, petits composants, prise Grove et connecteur de programmation
  k.box(g, k.m.tin, [3.4, 1.2, 4], [2.6, y, 0], 0.2);
  k.box(g, k.m.white, [2.1, 0.6, 2.5], [2.6, y + 1.2, 0], 0.25);
  k.box(g, k.m.tin, [3, 0.9, 1.3], [1.2, y, -4.6], 0.2);
  for (let i = 0; i < 4; i++) for (const x of [6.1, 7.7]) k.box(g, i % 2 ? k.m.white : k.m.tin, [1.2, 0.5, 0.75], [x, y, -3.4 + i * 1.9]);
  for (let i = 0; i < 5; i++) k.box(g, i % 2 ? k.m.epoxy : k.m.ceramic, [1.5, 0.55, 0.8], [-12.9, y, -4 + i * 1.7]);
  const plug = new THREE.Group();
  plug.position.set(12.6, y, 0);
  g.add(plug);
  k.box(plug, k.m.white, [4.9, 1, 10], [0, 0, 0]);
  for (const x of [-2.1, 2.1]) k.box(plug, k.m.white, [0.7, 6, 10], [x, 0, 0]);
  for (const z of [-4.65, 4.65]) k.box(plug, k.m.white, [4.9, 6, 0.7], [0, 0, z]);
  for (let i = 0; i < 4; i++) k.box(plug, k.m.tin, [0.6, 3.6, 0.6], [0.3, 1, (i - 1.5) * 2]);
  for (let r = 0; r < 3; r++) {
    for (const x of [16.9, 19.4]) {
      k.box(g, k.m.plastic, [2.44, 2.5, 2.44], [x, y, (r - 1) * 2.54], 0.3);
      k.box(g, k.m.tin, [0.6, 5, 0.6], [x, y + 2.5, (r - 1) * 2.54]);
    }
  }
}

/** Module Grove-LCD, tenu par quatre vis en nylon dans les trous de 2,5 mm. Repère : centre du module. */
function lcd(k: Kit, g: THREE.Group, screws: [number, number][]) {
  const y = 2.2;
  const outline = new THREE.Shape();
  const notch = 2.1;
  // Encoches arrondies du bord, visibles sur la photo
  const topNotches = [-31.2, 9.2];
  const bottomNotches = [28.4, -12.6];
  outline.moveTo(-40, -20);
  topNotches.forEach((x) => {
    outline.lineTo(x - notch, -20);
    outline.absarc(x, -20, notch, Math.PI, 0, true);
  });
  outline.lineTo(40, -20);
  outline.lineTo(40, 20);
  bottomNotches.forEach((x) => {
    outline.lineTo(x + notch, 20);
    outline.absarc(x, 20, notch, 0, Math.PI, true);
  });
  outline.lineTo(-40, 20);
  const pcb = new THREE.ExtrudeGeometry(outline, { depth: 1.6, bevelEnabled: false, curveSegments: 6 });
  // La forme est dessinée vue de dessus (y = profondeur) : on la couche à plat
  pcb.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, -1, 1.6, 0, 1, 0, 0, 0, 0, 0, 1));
  k.mesh(g, pcb, k.m.blue, [0, y, 0]);
  const face = new THREE.ShapeGeometry(outline, 6);
  const uv = face.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, ...atlasUv('lcd', (uv.getX(i) + 40) / 80, (uv.getY(i) + 20) / 40));
  face.applyMatrix4(new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1));
  // Couchée ainsi, la face regarde vers le bas : on retourne ses triangles
  const index = face.index!;
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i);
    index.setX(i, index.getX(i + 1));
    index.setX(i + 1, a);
  }
  const normal = face.attributes.normal as THREE.BufferAttribute;
  for (let i = 0; i < normal.count; i++) normal.setXYZ(i, 0, 1, 0);
  k.mesh(g, face, k.printed, [0, y + 1.63, 0], undefined, false);

  const base = y + 1.6;
  const glass: Vec3 = [-1.2, base, -4.05];
  const [bw, bd, sw, sd] = [71.8, 26.4, 65, 16.2];
  const side = (bd - sd) / 2;
  const end = (bw - sw) / 2;
  for (const s of [-1, 1]) {
    k.box(g, k.m.plastic, [bw, 7.2, side], [glass[0], base, glass[2] + (s * (bd - side)) / 2], 0.7);
    k.box(g, k.m.plastic, [end, 7.2, bd - 1], [glass[0] + (s * (bw - end)) / 2, base, glass[2]], 0.7);
    k.box(g, k.m.plastic, [bw - 3, 0.5, 1], [glass[0], base + 7, glass[2] + s * 11.2], 0.2);
  }
  k.box(g, k.m.plastic, [sw + 1, 4.6, sd + 1], [glass[0], base, glass[2]]);
  k.print(g, 'screen', sw, sd, [glass[0], base + 5.4, glass[2]], k.glass);
  k.box(g, k.m.white, [2.6, 3.4, 18.6], [36.1, base, -4.4], 0.2);

  // Prise Grove du module, couchée vers la gauche
  k.box(g, k.m.white, [9, 5.6, 10], [-18.6, base, 15.2], 0.4);
  for (let i = 0; i < 4; i++) k.box(g, k.m.tin, [1.8, 0.4, 0.7], [-13.4, base, 12.2 + i * 2]);

  for (const [x, z] of screws) {
    k.cyl(g, k.m.white, 1.9, y, [x, 0, z], 12);
    k.cyl(g, k.m.white, 2.4, 1.5, [x, base, z], 20, 2.2);
    k.box(g, k.m.plate, [4, 0.04, 0.6], [x, base + 1.5, z], 0, [0, 0.4, 0]);
    k.cyl(g, k.m.white, 1.15, 5.4, [x, -5.4, z], 10);
  }
}

/** Nappe Grove à quatre fils, de la carte au module. */
function groveCable(k: Kit, g: THREE.Group, at: (x: number, z: number) => [number, number]) {
  // x, hauteur, y de la carte
  const path: Vec3[] = [
    [6.9, 9, 77.7], [5.2, 14, 77.9], [-3, 15.5, 81.5], [-9.6, 13.5, 92], [-10.4, 11.5, 104], [-3, 11, 113.4],
    [8, 12, 114.4], [21, 13, 110.2], [31, 11.5, 106], [38, 8.6, 104.2], [41.4, 7.6, 103.8],
  ];
  const pts = path.map(([x, y, z]) => {
    const [px, pz] = at(x, z);
    return new THREE.Vector3(px, y, pz);
  });
  const wires = [k.m.plastic, k.m.red, k.m.white, k.m.yellow];
  wires.forEach((mat, i) => {
    const line = pts.map((p, n) => {
      const a = pts[Math.max(0, n - 1)];
      const b = pts[Math.min(pts.length - 1, n + 1)];
      const dir = new THREE.Vector3(b.x - a.x, 0, b.z - a.z).normalize();
      // Aux deux bouts, les fils retrouvent l'écart de 2 mm des contacts
      const last = pts.length - 1;
      const pitch = n === 0 || n === last ? 2 : 1.3;
      const o = (i - 1.5) * pitch;
      if (n === 0) return new THREE.Vector3(p.x, p.y, p.z + o);
      if (n === last) return new THREE.Vector3(p.x, p.y, p.z + o);
      // Le noir, côté masse, reste à l'intérieur de la boucle au départ comme à l'arrivée
      return new THREE.Vector3(p.x + dir.z * o * -1, p.y + (i % 2) * 0.35, p.z + dir.x * o);
    });
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line), 56, 0.62, 7);
    k.mesh(g, tube, mat, [0, 0, 0]);
  });
}

function machineScrew(k: Kit, g: THREE.Group, x: number, z: number) {
  const head = k.geo('screw-head', () =>
    new THREE.LatheGeometry([[2.8, 0], [2.8, 0.9], [2.4, 1.6], [1.5, 2.05], [0, 2.15]].map(([r, y]) => new THREE.Vector2(r, y)), 24)
  );
  k.mesh(g, head, k.m.nickel, [x, 0.03, z]);
  for (const r of [0, Math.PI / 2]) k.box(g, k.m.epoxy, [2.6, 0.3, 0.55], [x, 1.92, z], 0, [0, r + 0.6, 0]);
  k.cyl(g, k.m.nickel, 1.45, 5, [x, -5, z], 12);
}

const UNPOPULATED: ReadonlySet<PartKind> = new Set<PartKind>(['jumper']);

export interface PlacedParts {
  top: THREE.Group;
  bottom: THREE.Group;
}

/**
 * Pose tous les composants. `top` a son origine sur la face du dessus, `bottom` sur celle du dessous
 * (ses pièces pendent vers le bas).
 */
export function* placeParts(data: BoardData, atlasScale: number): Generator<void, PlacedParts> {
  const k = new Kit(atlasScale);
  const [W, H] = data.size;
  const at = (x: number, y: number): [number, number] => [(x - W / 2) / 100, (y - H / 2) / 100];
  const top = new THREE.Group();
  const bottom = new THREE.Group();
  yield;

  const build = (part: RawPart) => {
    const [kind, , value, x, y, spanX, spanY, pin1X, pin1Y, below] = part;
    const g = new THREE.Group();
    const [px, pz] = at(x, y);
    g.position.set(px, 0, pz);
    // Vue de dessous : la gauche et la droite s'échangent
    const mirror = below ? -1 : 1;
    if (below) g.rotation.z = Math.PI;
    const inner = new THREE.Group();
    g.add(inner);
    const dx = (pin1X - x) * mirror;
    switch (kind) {
      case 'tssop':
        // Broche 1 en haut à gauche quand le boîtier est à 0°
        inner.rotation.y = dx < 0 ? 0 : Math.PI;
        tssop(k, inner, value);
        break;
      case 'cap':
      case 'res':
        if (spanY > spanX) inner.rotation.y = Math.PI / 2;
        chip0805(k, inner, kind === 'res');
        break;
      case 'bnc':
        bnc(k, inner);
        break;
      case 'relay':
        inner.rotation.y = pin1Y > y ? 0 : Math.PI;
        relay(k, inner);
        break;
      case 'header':
        pinHeader(k, inner, Math.round(spanX / 254) + 1, Math.round(spanY / 254) + 1);
        break;
      case 'button':
        button(k, inner);
        break;
      case 'terminal':
        terminal(k, inner, Math.round(spanY / 254) + 1, x > W / 2 ? 1 : -1);
        break;
      case 'grove':
        grove(k, inner);
        break;
      case 'led':
        k.box(inner, k.m.white, [1, 0.45, 0.6], [0, 0.02, 0]);
        break;
      default:
        return;
    }
    (below ? bottom : top).add(g);
  };
  for (const [i, part] of data.parts.entries()) {
    build(part);
    if (i % 12 === 11) yield;
  }

  const nanoRows = data.parts.filter((p) => p[0] === 'nano');
  const nanoGroup = new THREE.Group();
  const [nx, nz] = at(nanoRows[0][3], (nanoRows[0][4] + nanoRows[1][4]) / 2);
  nanoGroup.position.set(nx, 0, nz);
  nano(k, nanoGroup);
  top.add(nanoGroup);
  yield;

  // Les quatre trous de 2,5 mm sans pastille portent l'écran : ils donnent sa position exacte
  const lcdHoles = data.holes.filter(([, , ring, drill]) => ring === 0 && drill === 250);
  const xs = lcdHoles.map((h) => h[0]);
  const ys = lcdHoles.map((h) => h[1]);
  const [lx, lz] = at((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2);
  const lcdGroup = new THREE.Group();
  lcdGroup.position.set(lx, 0, lz);
  lcd(k, lcdGroup, lcdHoles.map(([x, y]) => { const [hx, hz] = at(x, y); return [hx - lx, hz - lz]; }));
  top.add(lcdGroup);
  groveCable(k, top, (x, z) => at(x * 100, z * 100));
  data.holes.filter((h) => h[2] > 0).forEach(([x, y]) => machineScrew(k, top, ...at(x, y)));
  yield;

  // Queues des broches traversantes (avec les pièces) et soudures (sous la carte)
  const bare = new Set<string>();
  for (const [kind, , , x, y, spanX, spanY] of data.parts) {
    if (!UNPOPULATED.has(kind)) continue;
    for (const s of [-1, 1]) bare.add(`${Math.round((x + (s * spanX) / 2) / 10)},${Math.round((y + (s * spanY) / 2) / 10)}`);
  }
  const joint = new THREE.CylinderGeometry(0.26, 0.78, 1.05, 8, 1, true).rotateX(Math.PI);
  for (const [x, y, w, , drill] of data.through) {
    // Points de test (collerette de 2,8 mm) et cavaliers : trous laissés nus, comme sur la photo
    if (w >= 280 || bare.has(`${Math.round(x / 10)},${Math.round(y / 10)}`)) continue;
    const [px, pz] = at(x, y);
    const s = drill > 120 ? 1 : 0.58;
    k.box(top, k.m.tin, [s, 3.1, s], [px, -3.1, pz]);
    const mesh = k.mesh(bottom, joint, k.m.tin, [px, -0.52, pz], undefined, false);
    const f = Math.min(1.25, w / 170);
    mesh.scale.set(f, 1, f);
  }
  return { top, bottom };
}

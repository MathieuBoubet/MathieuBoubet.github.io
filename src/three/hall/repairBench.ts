import * as THREE from 'three';
import { makeCable, type StudioMaterials } from '../core/proceduralKit';
import { box, cylinder, drawTexture, place } from '../core/panelKit';
import type { ArchMaterials } from './hallArchKit';

/**
 * Établi de réparation au premier plan de l'atelier : un appareil par entrée du carnet
 * (`benchRepairs`), modelé d'après les photos de repair-*.webp et posé à côté de l'indice de sa panne.
 */
export interface RepairBench {
  group: THREE.Group;
  hitMeshes: THREE.Object3D[];
  /** `id` survolé, ou null ; l'appareil se soulève et la lampe s'avive. */
  setHover: (id: string | null, dt: number) => void;
}

const TOP = 0.74;

const std = (color: number, roughness = 0.6, metalness = 0.1) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

const screen = (key: string, text: string, bg: string, fg: string, w = 256, h = 96) =>
  new THREE.MeshBasicMaterial({
    map: drawTexture(`repair-${key}`, w, h, (ctx) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = fg;
      ctx.font = `bold ${Math.round(h * 0.56)}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, h / 2 + 3);
    }),
  });

/** Console noire en deux étages, son disque dur défectueux sorti devant elle. */
function buildPs4(m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();
  const shell = std(0x23262c, 0.7);
  const body = new THREE.Group();
  place(g, body, [0, 0.2, -0.06], [-0.32, 0, 0]);
  box(body, [0.38, 0.38, 0.03], shell, [0, 0, 0.018], undefined, 0.012);
  box(body, [0.365, 0.37, 0.026], shell, [-0.004, -0.002, -0.016], undefined, 0.01);
  box(body, [0.3, 0.004, 0.006], new THREE.MeshBasicMaterial({ color: 0x60a5fa }), [0, -0.176, 0.034]);
  cylinder(body, 0.026, 0.004, m.charcoalMatte, [0, 0.01, 0.034], [Math.PI / 2, 0, 0], 24);
  box(g, [0.3, 0.02, 0.2], m.charcoalMatte, [0, 0.01, -0.07], undefined, 0.006);

  const disk = new THREE.Group();
  place(g, disk, [-0.12, 0.012, 0.2], [0, 0.3, 0]);
  box(disk, [0.12, 0.022, 0.16], m.brushedAlu, [0, 0, 0], undefined, 0.006);
  box(disk, [0.1, 0.004, 0.11], std(0xf4f3ee, 0.8), [0, 0.0125, -0.01]);
  box(disk, [0.1, 0.002, 0.022], std(0xdc2626, 0.7), [0, 0.0155, -0.045]);

  // Manette
  const pad = new THREE.Group();
  place(g, pad, [0.09, 0.024, 0.2], [0.12, -0.2, 0]);
  const grip = std(0x30343c, 0.6);
  box(pad, [0.17, 0.034, 0.075], grip, [0, 0, 0], undefined, 0.015);
  for (const x of [-1, 1]) {
    box(pad, [0.046, 0.034, 0.12], grip, [x * 0.073, -0.003, 0.035], [0, x * 0.22, 0], 0.016);
    cylinder(pad, 0.013, 0.016, m.rubberBlack, [x * 0.033, 0.022, 0.026], undefined, 18);
    cylinder(pad, 0.017, 0.004, m.charcoalMatte, [x * 0.064, 0.018, -0.006], undefined, 18);
  }
  box(pad, [0.056, 0.004, 0.032], m.charcoalMatte, [0, 0.0175, -0.014]);
  [[0, -0.011, 0x34d399], [0.011, 0, 0xf87171], [0, 0.011, 0x60a5fa], [-0.011, 0, 0xf472b6]].forEach(([x, z, color]) => {
    cylinder(pad, 0.0042, 0.004, std(color), [0.064 + x, 0.0215, -0.006 + z], undefined, 10);
  });
  return g;
}

/** AFOX GTX 1050 Ti : carénage noir aux touches rouges, deux ventilateurs, connecteur doré. */
function buildGtx1050(m: StudioMaterials): { group: THREE.Group; fans: THREE.Group[] } {
  const g = new THREE.Group();
  const card = new THREE.Group();
  place(g, card, [0, 0.19, 0], [-0.24, 0.12, 0]);
  const plastic = std(0x1b1e24, 0.55);
  const red = std(0xc8262c, 0.5);

  box(card, [0.5, 0.27, 0.008], std(0x15181d, 0.6), [0, -0.012, -0.05]);
  box(card, [0.2, 0.02, 0.0085], m.enigGold, [-0.03, -0.155, -0.05]);
  box(card, [0.47, 0.2, 0.05], std(0x4b525d, 0.5, 0.6), [0, 0.01, -0.02]);

  const c = 0.045;
  const outline = new THREE.Shape(
    [[-0.27 + c, -0.13], [0.27 - c, -0.13], [0.27, -0.13 + c], [0.27, 0.13 - c], [0.27 - c, 0.13], [-0.27 + c, 0.13], [-0.27, 0.13 - c], [-0.27, -0.13 + c]]
      .map(([x, y]) => new THREE.Vector2(x, y))
  );
  for (const x of [-0.13, 0.13]) {
    const hole = new THREE.Path();
    hole.absarc(x, 0, 0.108, 0, Math.PI * 2, true);
    outline.holes.push(hole);
  }
  const shroud = new THREE.Mesh(
    new THREE.ExtrudeGeometry(outline, { depth: 0.032, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 1, curveSegments: 24 }),
    plastic
  );
  shroud.castShadow = true;
  place(card, shroud, [0, 0.01, 0.008]);
  box(card, [0.11, 0.013, 0.006], red, [-0.14, 0.13, 0.046]);
  box(card, [0.11, 0.013, 0.006], red, [0.14, -0.11, 0.046]);
  for (let i = -1; i <= 1; i++) box(card, [0.004, 0.2, 0.006], m.charcoalMatte, [i * 0.012, 0.01, 0.046], [0, 0, -0.35]);
  // Équerre métallique
  box(card, [0.012, 0.31, 0.11], std(0x8d949e, 0.5, 0.35), [-0.279, 0.005, -0.006]);

  const blade = std(0x2a2e36, 0.45);
  const fans = [-0.13, 0.13].map((x) => {
    const fan = new THREE.Group();
    place(card, fan, [x, 0.01, 0.026]);
    for (let i = 0; i < 9; i++) {
      const arm = new THREE.Group();
      arm.rotation.z = (i / 9) * Math.PI * 2;
      fan.add(arm);
      box(arm, [0.036, 0.066, 0.004], blade, [0.006, 0.065, 0], [0, 0.6, -0.25]);
    }
    cylinder(fan, 0.036, 0.018, std(0xa3a9b2, 0.5, 0.35), [0, 0, 0.004], [Math.PI / 2, 0, 0], 28);
    box(fan, [0.03, 0.007, 0.002], red, [0, 0.002, 0.0145]);
    return fan;
  });
  box(g, [0.36, 0.05, 0.12], m.charcoalMatte, [0, 0.025, -0.01], undefined, 0.01);
  return { group: g, fans };
}

/** Programmateur maison : ESP32 sur plaque d'essai, pince SOIC-8, multimètre à 1,80 V. */
function buildSpiTool(m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();
  const board = new THREE.Group();
  place(g, board, [-0.05, 0.07, 0.04], [0.5, 0, 0]);
  box(board, [0.3, 0.022, 0.15], std(0xf1efe8, 0.75), [0, 0, 0], undefined, 0.005);
  box(board, [0.29, 0.002, 0.004], std(0xdc2626), [0, 0.0125, -0.064]);
  box(board, [0.29, 0.002, 0.004], std(0x2563eb), [0, 0.0125, 0.064]);
  box(board, [0.15, 0.012, 0.075], std(0x16191f, 0.5), [-0.055, 0.024, 0]);
  box(board, [0.055, 0.012, 0.05], m.chromeSteel, [-0.09, 0.036, 0], undefined, 0.003);
  for (let i = 0; i < 4; i++) box(board, [0.026, 0.01, 0.009], std(0xd6b98c), [0.07, 0.018, -0.036 + i * 0.024]);
  box(g, [0.24, 0.07, 0.05], m.charcoalMatte, [-0.05, 0.035, -0.02]);

  // Mémoire lue par la pince
  box(g, [0.13, 0.01, 0.09], std(0x14532d, 0.6), [0.13, 0.012, 0.2], [0, 0.3, 0]);
  box(g, [0.034, 0.05, 0.03], std(0x1d4ed8, 0.5), [0.13, 0.042, 0.2], [0, 0.3, 0], 0.005);
  [0xef4444, 0xf59e0b, 0x22c55e, 0x3b82f6].forEach((color, i) => {
    g.add(makeCable([[0.03, 0.09 - i * 0.01, 0.02 + i * 0.018], [0.09, 0.15 - i * 0.008, 0.11], [0.122 + i * 0.005, 0.066, 0.2]], 0.0042, color));
  });

  const meter = new THREE.Group();
  place(g, meter, [0.17, 0.12, -0.08], [-0.22, -0.12, 0]);
  box(meter, [0.13, 0.23, 0.04], std(0xf2b61c, 0.55), [0, 0, 0], undefined, 0.014);
  box(meter, [0.112, 0.21, 0.012], m.charcoalMatte, [0, 0, 0.019], undefined, 0.005);
  place(meter, new THREE.Mesh(new THREE.PlaneGeometry(0.096, 0.052), screen('180v', '1.80 V', '#C7D6BD', '#15201A')), [0, 0.062, 0.0265]);
  cylinder(meter, 0.03, 0.014, m.rubberBlack, [0, -0.03, 0.03], [Math.PI / 2, 0, 0], 24);
  box(meter, [0.005, 0.026, 0.004], std(0xffffff), [0, -0.022, 0.0385]);
  return g;
}

/** Carte mère présentée debout, socket AM5 ouvert et aiguille posée devant. */
function buildMotherboard(m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();
  const board = new THREE.Group();
  place(g, board, [0, 0.225, -0.04], [-0.3, -0.1, 0]);
  const heat = std(0x5d6571, 0.55, 0.4);
  const metal = std(0x9299a3, 0.5, 0.4);
  box(board, [0.38, 0.4, 0.008], std(0x14171c, 0.6), [0, 0, 0]);
  // Socket : cadre, contacts dorés, levier
  box(board, [0.12, 0.13, 0.012], metal, [-0.035, 0.075, 0.009], undefined, 0.004);
  box(board, [0.084, 0.088, 0.006], std(0xb98a2f, 0.5, 0.45), [-0.035, 0.075, 0.014]);
  box(board, [0.026, 0.028, 0.004], m.icEpoxy, [-0.035, 0.075, 0.0165]);
  box(board, [0.004, 0.13, 0.004], m.chromeSteel, [0.034, 0.085, 0.022], [0.25, 0, 0]);
  // Dissipateurs, mémoire, connecteurs d'extension
  box(board, [0.05, 0.16, 0.04], heat, [-0.135, 0.08, 0.024], undefined, 0.006);
  box(board, [0.13, 0.036, 0.036], heat, [-0.035, 0.172, 0.022], undefined, 0.006);
  for (let i = 0; i < 4; i++) box(board, [0.009, 0.19, 0.014], i % 2 ? metal : m.icEpoxy, [0.07 + i * 0.019, 0.07, 0.011]);
  box(board, [0.21, 0.014, 0.014], metal, [-0.05, -0.05, 0.011]);
  box(board, [0.21, 0.014, 0.014], m.icEpoxy, [-0.05, -0.13, 0.011]);
  box(board, [0.13, 0.026, 0.008], heat, [-0.06, -0.09, 0.0085], undefined, 0.003);
  box(board, [0.08, 0.08, 0.016], heat, [0.12, -0.11, 0.012], undefined, 0.006);
  for (let i = 0; i < 6; i++) cylinder(board, 0.0075, 0.018, metal, [-0.095 + i * 0.022, -0.012, 0.013], [Math.PI / 2, 0, 0], 12);
  box(g, [0.26, 0.03, 0.16], m.charcoalMatte, [0, 0.015, -0.05], undefined, 0.008);
  // Aiguille de redressement
  cylinder(g, 0.009, 0.12, std(0x0ea5e9, 0.45), [0.05, 0.014, 0.2], [0, 0.4, Math.PI / 2], 14);
  cylinder(g, 0.002, 0.07, m.chromeSteel, [-0.037, 0.014, 0.237], [0, 0.4, Math.PI / 2], 6);
  return g;
}

/** Ampli hi-fi à façade aluminium et bouilloire rouge à socle réglable. */
function buildAudioAndKettle(m: StudioMaterials): THREE.Group {
  const g = new THREE.Group();
  const amp = new THREE.Group();
  place(g, amp, [-0.14, 0.095, -0.03], [0, 0.06, 0]);
  const face = std(0xc9ccd0, 0.35, 0.75);
  box(amp, [0.5, 0.15, 0.32], m.anodizedDark, [0, 0, -0.03], undefined, 0.006);
  box(amp, [0.52, 0.16, 0.02], face, [0, 0, 0.138], undefined, 0.005);
  box(amp, [0.2, 0.036, 0.004], m.icEpoxy, [-0.06, 0.035, 0.1495]);
  const led = new THREE.MeshBasicMaterial({ color: 0x4ade80 });
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 9 - row * 2; i++) box(amp, [0.013, 0.008, 0.002], led, [-0.145 + i * 0.02, 0.044 - row * 0.017, 0.1525]);
  }
  cylinder(amp, 0.043, 0.032, m.brushedAlu, [0.18, 0.012, 0.162], [Math.PI / 2, 0, 0], 32);
  box(amp, [0.004, 0.026, 0.003], m.icEpoxy, [0.18, 0.03, 0.1795]);
  for (let i = 0; i < 5; i++) cylinder(amp, 0.012, 0.018, m.brushedAlu, [-0.15 + i * 0.05, -0.035, 0.156], [Math.PI / 2, 0, 0], 16);
  box(amp, [0.028, 0.034, 0.012], m.brushedAlu, [-0.22, 0.02, 0.152], undefined, 0.003);
  for (const x of [-0.2, 0.2]) cylinder(amp, 0.022, 0.018, m.rubberBlack, [x, -0.085, 0.08], undefined, 16);

  const kettle = new THREE.Group();
  place(g, kettle, [0.27, 0, 0.03], [0, -0.35, 0]);
  const black = std(0x17191d, 0.5);
  const profile = [[0, 0.07], [0.082, 0.07], [0.092, 0.1], [0.094, 0.15], [0.086, 0.21], [0.072, 0.25], [0, 0.25]].map(([r, y]) => new THREE.Vector2(r, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 36), std(0xb5123a, 0.22, 0.55));
  body.castShadow = true;
  kettle.add(body);
  place(kettle, new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.108, 0.066, 32), black), [0, 0.034, 0]);
  const lid = new THREE.Mesh(new THREE.SphereGeometry(0.074, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), black);
  lid.scale.y = 0.5;
  place(kettle, lid, [0, 0.249, 0]);
  const spout = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.07, 4), m.chromeSteel);
  place(kettle, spout, [-0.09, 0.232, 0], [0, 0, 0.95]);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.015, 10, 28, Math.PI), black);
  handle.scale.x = 0.95;
  handle.castShadow = true;
  place(kettle, handle, [0.075, 0.175, 0], [0, 0, -Math.PI / 2]);
  const front = new THREE.Group();
  place(kettle, front, [0, 0.038, 0], [0, 0.35, 0]);
  place(front, new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.026), screen('kettle', '100', '#0B2A6B', '#7DB7FF', 128, 64)), [0, 0, 0.1015], [-0.32, 0, 0]);
  for (const x of [-0.045, 0.045]) cylinder(front, 0.008, 0.008, m.chromeSteel, [x, 0, 0.092], [Math.PI / 2 - 0.32, 0, 0], 12);
  return g;
}

export function buildRepairBench(arch: ArchMaterials, m: StudioMaterials): RepairBench {
  const group = new THREE.Group();

  // Plateau, piètement et tapis antistatique
  box(group, [2.96, 0.05, 0.84], arch.oakWood, [0, TOP - 0.025, 0], undefined, 0.01);
  for (const x of [-1.38, 1.38]) {
    for (const z of [-0.34, 0.34]) box(group, [0.06, TOP - 0.05, 0.06], arch.blackSteel, [x, (TOP - 0.05) / 2, z]);
    box(group, [0.05, 0.05, 0.62], arch.blackSteel, [x, 0.16, 0]);
  }
  for (const z of [-0.34, 0.34]) box(group, [2.7, 0.06, 0.04], arch.blackSteel, [0, TOP - 0.085, z]);
  box(group, [2.74, 0.03, 0.6], arch.oakWood, [0, 0.2, 0]);
  box(group, [2.7, 0.01, 0.7], arch.esdGreen, [0, TOP + 0.005, 0.01], undefined, 0.004);
  // Étagère basse : bacs de pièces
  [[-1.0, 0xdc2626], [-0.62, 0x2563eb], [0.66, 0xf2b61c], [1.04, 0x2563eb]].forEach(([x, color]) => {
    const bin = std(color, 0.6);
    box(group, [0.32, 0.02, 0.36], bin, [x, 0.226, 0]);
    for (const s of [-1, 1]) box(group, [0.014, 0.17, 0.36], bin, [x + s * 0.153, 0.31, 0]);
    box(group, [0.292, 0.12, 0.014], bin, [x, 0.285, 0.172]);
    box(group, [0.292, 0.17, 0.014], bin, [x, 0.31, -0.172]);
    box(group, [0.26, 0.06, 0.3], m.charcoalMatte, [x, 0.267, 0]);
  });

  const gtx = buildGtx1050(m);
  const devices = [
    { id: 'ps4-slim', x: -1.16, half: 0.24, group: buildPs4(m) },
    { id: 'gtx-1050ti', x: -0.58, half: 0.32, group: gtx.group },
    { id: 'gtx-1650s-spi', x: -0.04, half: 0.24, group: buildSpiTool(m) },
    { id: 'am5-socket', x: 0.42, half: 0.21, group: buildMotherboard(m) },
    { id: 'audio-electromech', x: 1.06, half: 0.38, group: buildAudioAndKettle(m) },
  ].map((d) => {
    place(group, d.group, [d.x, TOP + 0.011, 0]);
    return { ...d, blend: 0 };
  });

  const invisible = new THREE.MeshBasicMaterial({ visible: false });
  const hitMeshes = devices.map((d) => {
    const hit = new THREE.Mesh(new THREE.BoxGeometry(d.half * 2, 0.5, 0.8), invisible);
    hit.userData = { action: 'repair', id: d.id };
    return place(group, hit, [d.x, TOP + 0.25, 0.02]);
  });
  const tableHit = new THREE.Mesh(new THREE.BoxGeometry(2.96, TOP, 0.8), invisible);
  tableHit.userData = { action: 'repair', id: '' };
  hitMeshes.push(place(group, tableHit, [0, TOP / 2, 0]));

  // Lumière d'établi, sans ombre
  const light = new THREE.PointLight(0xffe2b8, 1.5, 3.6);
  place(group, light, [0, TOP + 1.05, 0.75]);

  let spin = 0;
  return {
    group,
    hitMeshes,
    setHover: (id, dt) => {
      let strongest = 0;
      devices.forEach((d) => {
        d.blend += ((d.id === id ? 1 : 0) - d.blend) * Math.min(1, dt * 8);
        d.group.position.y = TOP + 0.011 + d.blend * 0.05;
        strongest = Math.max(strongest, d.blend);
      });
      // La carte graphique réparée tourne quand on la regarde
      spin = dt >= 1 ? 0 : spin + dt * devices[1].blend * 16;
      gtx.fans.forEach((fan) => {
        fan.rotation.z = -spin;
      });
      light.intensity = 1.5 + strongest * 1.1;
    },
  };
}

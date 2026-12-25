import * as THREE from 'three';
import {
  addSmdPart,
  makeCable,
  makeLabelTexture,
  type StudioMaterials,
} from '../core/proceduralKit';
import { box, cylinder, drawTexture, place } from '../core/panelKit';
import type { ProceduralArtifact } from './hardwareModels';

function addLabel(
  parent: THREE.Object3D,
  lines: string[],
  w: number,
  d: number,
  pos: [number, number, number],
  colors: { bg: string; fg: string } = { bg: '#121519', fg: '#CBD5E1' }
) {
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({
      map: makeLabelTexture({ ...colors, lines, width: 256, height: Math.max(48, Math.round((256 * d) / w)) }),
    })
  );
  return place(parent, label, pos, [-Math.PI / 2, 0, 0]);
}

/** Boîtier CMS à pattes sur deux côtés. */
function addSoic(
  parent: THREE.Object3D,
  m: StudioMaterials,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  pins: number
) {
  box(parent, [w, 0.04, d], m.icEpoxy, [x, y + 0.026, z], undefined, 0.008);
  const geo = new THREE.BoxGeometry(0.035, 0.012, (d / pins) * 0.5);
  for (let i = 0; i < pins; i++) {
    for (const s of [-1, 1]) {
      place(parent, new THREE.Mesh(geo, m.chromeSteel), [x + s * (w / 2 + 0.014), y + 0.008, z - d / 2 + ((i + 0.5) * d) / pins]);
    }
  }
}

/* ============================================================================
 * STAGE UTOKYO — carte MEANano, d'après tokyo-board-schema.webp,
 * et le support de puce TFT de stage-tokyo-3.webp
 * ========================================================================== */
export function buildBioelectronicPcbModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();
  const board = new THREE.Group();
  place(group, board, [-0.34, 0, 0]);

  const W = 1.76;
  const D = 2.2;
  const Y = 0.32;
  const top = Y + 0.03;

  const face = drawTexture('meanano-top', 880, 1100, (ctx) => {
    ctx.fillStyle = '#14171C';
    ctx.fillRect(0, 0, 880, 1100);
    ctx.strokeStyle = '#262C35';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    // Pistes : barrettes → multiplexeurs → sorties, puis bus de commande vers l'Arduino
    for (let i = 0; i < 14; i++) {
      const y = 96 + i * 26;
      ctx.beginPath();
      ctx.moveTo(110, y); ctx.lineTo(180, y); ctx.lineTo(230, 120 + Math.floor(i / 3.5) * 94);
      ctx.moveTo(770, y); ctx.lineTo(700, y); ctx.lineTo(650, 120 + Math.floor(i / 3.5) * 94);
      ctx.stroke();
    }
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(300 + i * 13, 440); ctx.lineTo(300 + i * 13, 500 + i * 8); ctx.lineTo(90 + i * 13, 700 + i * 8); ctx.lineTo(90 + i * 13, 860);
      ctx.stroke();
    }
    ctx.fillStyle = '#E5E7EB';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('MEANano', 600, 40);
    ctx.font = '18px monospace';
    ctx.fillText('GNR 2026', 600, 64);
    ctx.fillText('OUTPUT', 402, 436);
    ctx.fillText('UP', 520, 838);
    ctx.fillText('DOWN', 505, 982);
    ctx.fillText('VALID', 610, 938);
    ctx.fillText('GND', 268, 1052);
    ['IC201', 'IC202', 'IC203', 'IC204'].forEach((s, i) => ctx.fillText(s, 226, 168 + i * 94));
    ['IC206', 'IC207', 'IC208', 'IC209'].forEach((s, i) => ctx.fillText(s, 596, 168 + i * 94));
  });
  const solderMask = new THREE.MeshStandardMaterial({ color: 0x14171c, roughness: 0.4, metalness: 0.12 });
  const faceMat = new THREE.MeshStandardMaterial({ map: face, roughness: 0.38, metalness: 0.12 });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.06, D), [solderMask, solderMask, faceMat, solderMask, solderMask, solderMask]);
  slab.castShadow = true;
  slab.receiveShadow = true;
  place(board, slab, [0, Y, 0]);
  for (const x of [-0.8, 0.8]) {
    for (const z of [-1.02, 1.02]) {
      cylinder(board, 0.05, 0.2, m.enigGold, [x, 0.2, z], undefined, 6);
      cylinder(board, 0.058, 0.03, m.chromeSteel, [x, top + 0.012, z]);
    }
  }

  // Barrettes 2 × 14 vers la puce et vers les alimentations
  const header = (x: number, z: number, rows: number, cols: number) => {
    box(board, [cols * 0.052 + 0.01, 0.05, rows * 0.052 + 0.01], m.icEpoxy, [x, top + 0.024, z]);
    const pin = new THREE.BoxGeometry(0.014, 0.17, 0.014);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        place(board, new THREE.Mesh(pin, m.enigGold), [x + (c - (cols - 1) / 2) * 0.052, top + 0.09, z + (r - (rows - 1) / 2) * 0.052]);
      }
    }
  };
  header(-0.74, -0.58, 14, 2);
  header(0.74, -0.58, 14, 2);
  header(0.8, 0.62, 10, 1);

  // Deux bancs de multiplexeurs avec leurs découplages
  const muxLeds: THREE.MeshBasicMaterial[] = [];
  const ledGeo = new THREE.BoxGeometry(0.05, 0.022, 0.03);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const z = -0.86 + i * 0.188;
      addSoic(board, m, s * 0.4, top, z, 0.13, 0.1, 5);
      addSmdPart(board, s * 0.55, top + 0.02, z - 0.03, m.ceramicCap, m.chromeSteel, 0.8);
      addSmdPart(board, s * 0.55, top + 0.02, z + 0.035, m.icEpoxy, m.chromeSteel, 0.8);
      const ledMat = new THREE.MeshBasicMaterial({ color: 0x14532d });
      muxLeds.push(ledMat);
      place(board, new THREE.Mesh(ledGeo, ledMat), [s * 0.27, top + 0.012, z]);
    }
  }
  addSoic(board, m, -0.14, top, -0.6, 0.12, 0.1, 5);
  addSoic(board, m, 0.17, top, -0.6, 0.12, 0.1, 5);

  // Deux connecteurs coaxiaux de sortie
  for (const z of [-0.88, -0.32]) {
    box(board, [0.2, 0.07, 0.2], m.chromeSteel, [0.01, top + 0.036, z], undefined, 0.012);
    cylinder(board, 0.078, 0.17, m.brushedAlu, [0.01, top + 0.15, z], undefined, 28);
    cylinder(board, 0.052, 0.012, m.ptfeWhite, [0.01, top + 0.237, z], undefined, 24);
    cylinder(board, 0.014, 0.03, m.enigGold, [0.01, top + 0.25, z], undefined, 10);
    for (const x of [-0.088, 0.108]) cylinder(board, 0.012, 0.05, m.chromeSteel, [x, top + 0.17, z], [0, 0, Math.PI / 2], 8);
  }

  // Relais PhotoMOS et borniers à vis
  box(board, [0.15, 0.1, 0.12], m.ptfeWhite, [0.44, top + 0.055, -0.1], undefined, 0.01);
  addLabel(board, ['AQY212EH'], 0.13, 0.05, [0.44, top + 0.107, -0.1], { bg: '#E8E8E4', fg: '#1F2937' });
  const terminal = new THREE.MeshStandardMaterial({ color: 0x1f9d4d, roughness: 0.5 });
  for (const [x, z] of [[-0.66, 0.26], [0.79, -0.1]] as const) {
    box(board, [0.13, 0.12, 0.14], terminal, [x, top + 0.06, z]);
    for (const dz of [-0.033, 0.033]) cylinder(board, 0.02, 0.012, m.chromeSteel, [x, top + 0.124, z + dz], undefined, 12);
  }

  // Module afficheur LCD 16 × 2
  const lcdBlue = new THREE.MeshStandardMaterial({ color: 0x1c5f9e, roughness: 0.4, metalness: 0.1 });
  const lcd = new THREE.Group();
  place(board, lcd, [0.12, top + 0.075, 0.22]);
  box(lcd, [1.24, 0.03, 0.56], lcdBlue, [0, 0, 0], undefined, 0.008);
  box(lcd, [1.1, 0.09, 0.38], m.icEpoxy, [0, 0.055, -0.03], undefined, 0.012);
  for (const x of [-0.58, 0.58]) for (const z of [-0.24, 0.24]) cylinder(lcd, 0.026, 0.1, m.brushedAlu, [x, -0.027, z], undefined, 12);
  const lcdScreen = new THREE.MeshBasicMaterial({
    map: drawTexture('meanano-lcd', 512, 128, (ctx) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = 'rgba(15,40,30,0.88)';
      ctx.font = 'bold 46px monospace';
      ctx.fillText('MATRICE  TFT', 24, 54);
      ctx.fillText('31 -> 32', 24, 108);
    }),
  });
  place(lcd, new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.24), lcdScreen), [0, 0.102, -0.03], [-Math.PI / 2, 0, 0]);
  addLabel(lcd, ['Grove-LCD RGB Backlight'], 0.5, 0.055, [-0.2, 0.017, 0.24], { bg: '#1C5F9E', fg: '#F8FAFC' });

  // Câble Grove quatre brins
  box(board, [0.06, 0.07, 0.12], m.ptfeWhite, [-0.72, top + 0.035, 0.02]);
  box(lcd, [0.1, 0.06, 0.12], m.ptfeWhite, [-0.55, 0.045, 0.24]);
  [0x111827, 0xdc2626, 0xf3f4f6, 0xeab308].forEach((color, i) => {
    const o = i * 0.022;
    board.add(
      makeCable([[-0.74, top + 0.07, -0.02 + o], [-0.86, top + 0.13, 0.12 + o], [-0.88 + o, top + 0.12, 0.42], [-0.7, top + 0.13, 0.52 - o], [-0.48, top + 0.12, 0.43 + o]], 0.011, color)
    );
  });

  // Arduino Nano rouge
  const nanoRed = new THREE.MeshStandardMaterial({ color: 0xc01f2e, roughness: 0.4, metalness: 0.1 });
  const nano = new THREE.Group();
  place(board, nano, [-0.44, top + 0.1, 0.82]);
  box(nano, [0.76, 0.028, 0.3], nanoRed, [0, 0, 0]);
  box(nano, [0.13, 0.055, 0.15], m.chromeSteel, [-0.37, 0.04, 0], undefined, 0.02);
  const mcu = box(nano, [0.13, 0.03, 0.13], m.icEpoxy, [-0.04, 0.03, 0]);
  mcu.rotation.y = Math.PI / 4;
  box(nano, [0.07, 0.03, 0.12], m.ptfeWhite, [0.17, 0.03, 0]);
  const nanoPin = new THREE.BoxGeometry(0.016, 0.13, 0.016);
  for (let i = 0; i < 15; i++) {
    for (const s of [-1, 1]) place(nano, new THREE.Mesh(nanoPin, m.enigGold), [-0.34 + i * 0.049, -0.03, s * 0.13]);
  }
  for (const s of [-1, 1]) box(nano, [0.74, 0.055, 0.045], m.icEpoxy, [0, -0.05, s * 0.13]);

  // Boutons UP / DOWN / VALID et diodes associées
  const buttonRed = new THREE.MeshStandardMaterial({ color: 0xb4452f, roughness: 0.5 });
  for (const [x, z] of [[0.2, 0.68], [0.2, 0.86], [0.41, 0.77]] as const) {
    box(board, [0.115, 0.05, 0.115], m.chromeSteel, [x, top + 0.026, z], undefined, 0.01);
    cylinder(board, 0.034, 0.05, buttonRed, [x, top + 0.07, z], undefined, 18);
  }
  for (let i = 0; i < 3; i++) addSmdPart(board, 0.2 + i * 0.13, top + 0.018, 1.02, m.icEpoxy, m.chromeSteel, 0.9);

  // Support de puce : circuit vert à piste en éventail, lame de verre et puits de culture
  const carrier = new THREE.Group();
  place(group, carrier, [1.14, 0, 0.34], [0, -0.16, 0]);
  const carrierFace = drawTexture('tft-carrier', 512, 512, (ctx) => {
    ctx.fillStyle = '#0B6B3A';
    ctx.fillRect(0, 0, 512, 512);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#128A4C';
    for (let s = 0; s < 4; s++) {
      ctx.save();
      ctx.translate(256, 256);
      ctx.rotate((s * Math.PI) / 2);
      for (let i = 0; i < 14; i++) {
        ctx.beginPath();
        ctx.moveTo(-182 + i * 28, -216);
        ctx.lineTo(-182 + i * 28, -190);
        ctx.lineTo(-91 + i * 14, -112);
        ctx.stroke();
        ctx.fillStyle = '#E3B341';
        ctx.beginPath();
        ctx.arc(-182 + i * 28, -220, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  });
  const carrierMat = new THREE.MeshStandardMaterial({ map: carrierFace, roughness: 0.36, metalness: 0.14 });
  const carrierPcb = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.04, 0.84), [m.pcbEmerald, m.pcbEmerald, carrierMat, m.pcbEmerald, m.pcbEmerald, m.pcbEmerald]);
  carrierPcb.castShadow = true;
  carrierPcb.receiveShadow = true;
  place(carrier, carrierPcb, [0, 0.2, 0]);
  for (const x of [-0.36, 0.36]) for (const z of [-0.36, 0.36]) cylinder(carrier, 0.035, 0.09, m.ptfeWhite, [x, 0.145, z]);
  box(carrier, [0.38, 0.018, 0.38], m.smokedGlass, [0, 0.23, 0]);
  const electrode = new THREE.BoxGeometry(0.028, 0.006, 0.028);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) place(carrier, new THREE.Mesh(electrode, m.enigGold), [(c - 1.5) * 0.055, 0.243, (r - 1.5) * 0.055]);
  const well = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.14, 36, 1, true), m.clearGlass);
  place(carrier, well, [0, 0.31, 0]);
  const medium = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165, 0.165, 0.07, 36),
    new THREE.MeshStandardMaterial({ color: 0xf2a0a8, transparent: true, opacity: 0.42, roughness: 0.08 })
  );
  place(carrier, medium, [0, 0.28, 0]);

  // Liaisons entre la puce et la barrette de la carte
  [0x111827, 0xb91c1c, 0x111827, 0xb91c1c].forEach((color, i) => {
    group.add(
      makeCable([[0.42, top + 0.14, -0.82 + i * 0.14], [0.68, 0.62, -0.62 + i * 0.12], [0.94, 0.5, -0.22 + i * 0.06], [0.88 + i * 0.13, 0.24, -0.06 + i * 0.02]], 0.014, color)
    );
  });

  const off = new THREE.Color(0x14532d);
  const on = new THREE.Color(0x4ade80);
  const tint = new THREE.Color();
  return {
    group,
    update: (elapsed) => {
      // Balayage : une voie active à la fois sur chaque banc
      const active = Math.floor(elapsed * 2.2) % 4;
      muxLeds.forEach((mat, i) => mat.color.copy(i % 4 === active ? on : off));
      lcdScreen.color.copy(tint.setHSL(0.5 + Math.sin(elapsed * 0.35) * 0.06, 0.62, 0.68));
      medium.position.y = 0.28 + Math.sin(elapsed * 1.8) * 0.003;
    },
  };
}

/* ============================================================================
 * JRC — carte carrée 80 × 80 mm, implantation de jrc-pcb-fcu.webp
 * ========================================================================== */
export function buildJrcBoardModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();
  const S = 2.2;
  const Y = 0.34;
  const top = Y + 0.032;

  const face = drawTexture('jrc-top', 1024, 1024, (ctx) => {
    ctx.fillStyle = '#075E43';
    ctx.fillRect(0, 0, 1024, 1024);
    ctx.strokeStyle = '#0E7F5C';
    ctx.lineWidth = 9;
    ctx.lineJoin = 'round';
    const routes: [number, number][][] = [
      [[200, 95], [520, 95], [545, 120], [545, 400]],
      [[660, 95], [820, 95]],
      [[110, 330], [480, 330], [505, 365]],
      [[590, 360], [760, 360], [955, 500], [955, 720]],
      [[590, 420], [700, 420], [880, 610], [880, 720]],
      [[450, 440], [330, 545], [150, 545]],
      [[450, 470], [230, 700], [230, 770]],
      [[560, 480], [650, 580], [650, 690]],
      [[600, 460], [780, 560], [860, 560]],
      [[300, 770], [600, 700], [600, 640]],
      [[480, 760], [480, 880], [560, 930], [680, 930], [720, 880]],
    ];
    routes.forEach((r) => {
      ctx.beginPath();
      r.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    });
    ctx.fillStyle = '#F1F5F9';
    ctx.font = 'bold 34px monospace';
    ctx.fillText('JRC_MJ  V3', 56, 985);
    ctx.font = '24px monospace';
    ctx.fillText('80 x 80 mm', 800, 985);
  });
  const faceMat = new THREE.MeshStandardMaterial({ map: face, roughness: 0.34, metalness: 0.16 });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(S, 0.064, S), [m.pcbDarkGreen, m.pcbDarkGreen, faceMat, m.pcbDarkGreen, m.pcbDarkGreen, m.pcbDarkGreen]);
  slab.castShadow = true;
  slab.receiveShadow = true;
  place(group, slab, [0, Y, 0]);
  for (const x of [-0.93, 0.93]) {
    for (const z of [-0.93, 0.93]) {
      cylinder(group, 0.06, 0.22, m.brushedAlu, [x, 0.2, z], undefined, 6);
      cylinder(group, 0.075, 0.03, m.chromeSteel, [x, top + 0.012, z]);
    }
  }

  // Quatre boutons traversants et leur LED RGB
  const palette = [0xef4444, 0x22c55e, 0x3b82f6, 0xf59e0b];
  const players = ([[-0.6, -0.78], [0.4, -0.78], [-0.76, -0.2], [0.58, -0.2]] as const).map(([x, z], i) => {
    box(group, [0.3, 0.12, 0.3], m.icEpoxy, [x, top + 0.06, z], undefined, 0.015);
    for (const dx of [-0.17, 0.17]) for (const dz of [-0.08, 0.08]) box(group, [0.05, 0.02, 0.03], m.chromeSteel, [x + dx, top + 0.01, z + dz]);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.105, 0.115, 0.09, 32),
      new THREE.MeshStandardMaterial({ color: palette[i], roughness: 0.42 })
    );
    cap.castShadow = true;
    place(group, cap, [x, top + 0.16, z]);
    const glow = new THREE.MeshStandardMaterial({ color: palette[i], emissive: palette[i], emissiveIntensity: 0.2, roughness: 0.3 });
    box(group, [0.11, 0.035, 0.11], m.ptfeWhite, [x + 0.26, top + 0.018, z + 0.17]);
    cylinder(group, 0.038, 0.012, glow, [x + 0.26, top + 0.04, z + 0.17], undefined, 18);
    return { cap, glow };
  });

  // ATmega328P-AU en TQFP-32
  const mcu = new THREE.Group();
  place(group, mcu, [0.02, top, -0.14]);
  box(mcu, [0.27, 0.045, 0.27], m.icEpoxy, [0, 0.032, 0], undefined, 0.008);
  const lead = new THREE.BoxGeometry(0.016, 0.012, 0.05);
  for (let side = 0; side < 4; side++) {
    const row = new THREE.Group();
    row.rotation.y = (side * Math.PI) / 2;
    for (let i = 0; i < 8; i++) place(row, new THREE.Mesh(lead, m.chromeSteel), [(i - 3.5) * 0.031, 0.01, 0.158]);
    mcu.add(row);
  }
  addLabel(mcu, ['ATMEGA', '328P-AU'], 0.22, 0.16, [0, 0.0555, 0]);

  // Pont USB-série, prise USB, quartz, buzzer, connecteur de programmation
  addSoic(group, m, 0.02, top, 0.42, 0.24, 0.3, 14);
  addLabel(group, ['CY7C', '65213'], 0.2, 0.14, [0.02, top + 0.0475, 0.42]);
  box(group, [0.36, 0.14, 0.34], m.brushedAlu, [0.02, top + 0.07, 1.0], undefined, 0.02);
  box(group, [0.27, 0.07, 0.02], m.charcoalMatte, [0.02, top + 0.07, 1.172]);
  box(group, [0.16, 0.045, 0.08], m.chromeSteel, [-0.26, top + 0.024, 0.02], undefined, 0.02);
  cylinder(group, 0.2, 0.14, m.icEpoxy, [0.62, top + 0.07, 0.62], undefined, 40);
  cylinder(group, 0.03, 0.012, m.charcoalMatte, [0.62, top + 0.142, 0.62], undefined, 16);
  box(group, [0.12, 0.05, 0.18], m.icEpoxy, [-0.52, top + 0.025, 0.66]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) box(group, [0.016, 0.17, 0.016], m.enigGold, [-0.545 + c * 0.05, top + 0.09, 0.61 + r * 0.05]);

  const passives: [number, number, boolean, number][] = [
    [-0.34, -0.22, true, 1.57], [-0.34, -0.06, true, 1.57], [0.32, -0.3, true, 0], [0.34, 0.12, false, 0],
    [-0.6, 0.18, false, 0], [-0.44, 0.24, false, 0], [-0.62, 0.34, false, 1.57], [0.46, 0.24, false, 0],
    [0.56, 0.32, true, 0], [-0.28, 0.34, true, 1.57], [-0.24, 0.62, false, 0], [0.32, 0.4, true, 1.57],
    [0.3, 0.72, false, 1.57], [-0.86, 0.22, true, 1.57], [0.86, 0.12, true, 1.57], [-0.2, 0.86, false, 1.57],
  ];
  passives.forEach(([x, z, cap, r]) => addSmdPart(group, x, top + 0.018, z, cap ? m.ceramicCap : m.icEpoxy, m.chromeSteel, 1.05, r));

  return {
    group,
    update: (elapsed) => {
      // Jeu de rapidité : une LED s'allume, le joueur correspondant appuie
      const beat = elapsed * 1.25;
      const active = [0, 2, 1, 3, 2, 0, 3, 1][Math.floor(beat) % 8];
      const phase = beat % 1;
      players.forEach(({ cap, glow }, i) => {
        const lit = i === active;
        glow.emissiveIntensity = lit ? 2.6 : 0.15;
        const press = lit && phase > 0.55 && phase < 0.8 ? 0.032 : 0;
        cap.position.y = top + 0.16 - press;
      });
    },
  };
}

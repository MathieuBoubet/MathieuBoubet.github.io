import * as THREE from 'three';
import { RoundedBoxGeometry, makeCable, type StudioMaterials } from '../core/proceduralKit';
import { box, cylinder, drawTexture, makeAtlasBox, place, type Vec3 } from '../core/panelKit';
import type { ProceduralArtifact } from './hardwareModels';

/* ============================================================================
 * MILLE SABORDS — dés de pirate filmés par une webcam, d'après mille-sabords-raw.webp
 * ========================================================================== */
type Glyph = (ctx: CanvasRenderingContext2D) => void;

const disc = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string) => {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
};

const poly = (ctx: CanvasRenderingContext2D, pts: [number, number][], fill: string) => {
  ctx.fillStyle = fill;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fill();
};

const INK = '#22252B';
/** Dessins centrés dans une case de 200 × 200. */
const DIE_GLYPHS: Glyph[] = [
  // pièce
  (ctx) => {
    disc(ctx, 0, 0, 68, '#E2703A');
    disc(ctx, 0, 0, 56, '#F0905C');
    ctx.strokeStyle = '#E2703A';
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(-26, -26); ctx.lineTo(26, 26); ctx.moveTo(26, -26); ctx.lineTo(-26, 26);
    ctx.stroke();
  },
  // diamant
  (ctx) => {
    poly(ctx, [[-64, -18], [-34, -52], [34, -52], [64, -18], [0, 62]], '#2B7FC4');
    poly(ctx, [[-22, -18], [22, -18], [0, 58]], '#8CC8F2');
    poly(ctx, [[-34, -52], [-22, -18], [0, -52]], '#5BA8E0');
    poly(ctx, [[34, -52], [22, -18], [0, -52]], '#5BA8E0');
  },
  // singe
  (ctx) => {
    disc(ctx, -52, -6, 22, INK); disc(ctx, 52, -6, 22, INK);
    disc(ctx, 0, -8, 50, INK);
    disc(ctx, -17, -16, 19, '#E9D9C3'); disc(ctx, 17, -16, 19, '#E9D9C3');
    ctx.fillStyle = '#E9D9C3';
    ctx.beginPath(); ctx.ellipse(0, 18, 34, 24, 0, 0, Math.PI * 2); ctx.fill();
    disc(ctx, -16, -14, 7, INK); disc(ctx, 16, -14, 7, INK);
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 12, 17, 0.35, Math.PI - 0.35); ctx.stroke();
  },
  // perroquet
  (ctx) => {
    ctx.fillStyle = '#2F8F4E';
    ctx.beginPath(); ctx.ellipse(-4, 8, 30, 52, 0.35, 0, Math.PI * 2); ctx.fill();
    disc(ctx, 16, -36, 26, '#2F8F4E');
    poly(ctx, [[34, -48], [62, -30], [36, -20]], '#E9A23B');
    disc(ctx, 22, -40, 6, '#FFFFFF'); disc(ctx, 23, -40, 3, INK);
    poly(ctx, [[-22, 40], [-46, 72], [-8, 54]], '#C8402F');
    ctx.fillStyle = '#C8402F';
    ctx.beginPath(); ctx.ellipse(-14, 8, 13, 34, 0.35, 0, Math.PI * 2); ctx.fill();
  },
  // tête de mort
  (ctx) => {
    disc(ctx, 0, -14, 50, INK);
    ctx.fillStyle = INK; ctx.fillRect(-28, 22, 56, 34);
    disc(ctx, -20, -12, 14, '#F5F3EE'); disc(ctx, 20, -12, 14, '#F5F3EE');
    poly(ctx, [[0, 6], [-8, 22], [8, 22]], '#F5F3EE');
    ctx.fillStyle = '#F5F3EE';
    [-15, -1, 13].forEach((x) => ctx.fillRect(x, 38, 4, 18));
  },
  // sabres
  (ctx) => {
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.scale(s, 1);
      ctx.strokeStyle = INK; ctx.lineWidth = 13; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-46, 46); ctx.quadraticCurveTo(20, 14, 50, -54); ctx.stroke();
      ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(-50, 24); ctx.lineTo(-24, 52); ctx.stroke();
      ctx.restore();
    }
  },
];

function dieAtlas(): THREE.CanvasTexture {
  return drawTexture('pirate-dice', 600, 400, (ctx) => {
    ctx.fillStyle = '#F5F3EE';
    ctx.fillRect(0, 0, 600, 400);
    DIE_GLYPHS.forEach((draw, i) => {
      ctx.save();
      ctx.translate(100 + (i % 3) * 200, 100 + Math.floor(i / 3) * 200);
      draw(ctx);
      ctx.restore();
    });
  });
}

/** Cadre de détection posé autour d'un dé. */
function makeFrame(size: number, mat: THREE.Material): THREE.Mesh {
  const s = size / 2;
  const t = 0.014;
  const shape = new THREE.Shape([new THREE.Vector2(-s, -s), new THREE.Vector2(s, -s), new THREE.Vector2(s, s), new THREE.Vector2(-s, s)]);
  const i = s - t;
  shape.holes.push(new THREE.Path([new THREE.Vector2(-i, -i), new THREE.Vector2(-i, i), new THREE.Vector2(i, i), new THREE.Vector2(i, -i)]));
  const geo = new THREE.ShapeGeometry(shape);
  geo.rotateX(-Math.PI / 2);
  return new THREE.Mesh(geo, mat);
}

export function buildPirateDiceModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Boîte du jeu : fond clair, rebord bleu nuit
  const tray = new THREE.Group();
  place(group, tray, [-0.1, 0.13, 0.16], [0, 0.3, 0]);
  const lining = new THREE.MeshStandardMaterial({ color: 0xe9e7e2, roughness: 0.9 });
  const rim = new THREE.MeshStandardMaterial({ color: 0x2b3148, roughness: 0.7 });
  box(tray, [1.9, 0.04, 1.9], lining, [0, 0.02, 0]);
  for (const s of [-1, 1]) {
    box(tray, [1.98, 0.3, 0.05], rim, [0, 0.15, s * 0.965]);
    box(tray, [0.05, 0.3, 1.98], rim, [s * 0.965, 0.15, 0]);
  }

  // Huit dés ; la première valeur est la face visible par la caméra
  const atlas = new THREE.MeshStandardMaterial({ map: dieAtlas(), roughness: 0.38, metalness: 0.02 });
  const S = 0.34;
  const rolls: [face: number, x: number, z: number, rot: number][] = [
    [3, -0.58, -0.52, 0.3], [3, -0.02, -0.6, -0.4], [2, 0.56, -0.44, 0.7], [0, -0.32, 0.02, -0.2],
    [4, 0.26, 0.04, 0.5], [5, 0.66, 0.3, -0.6], [1, -0.56, 0.56, 0.9], [3, 0.12, 0.6, 0.15],
  ];
  const tones = [0xf59e0b, 0x38bdf8, 0xa78bfa, 0x34d399, 0xf87171, 0xe5e7eb];
  const detections = rolls.map(([up, x, z, rot], i) => {
    const rest = [0, 1, 2, 3, 4, 5].filter((f) => f !== up);
    const geo = makeAtlasBox([S, S, S], 0.05, 4, 3, 2, [rest[0], rest[1], up, rest[2], rest[3], rest[4]]);
    const die = new THREE.Mesh(geo, atlas);
    die.castShadow = true;
    die.receiveShadow = true;
    place(tray, die, [x, 0.04 + S / 2, z], [0, rot, 0]);
    const frame = makeFrame(S * 1.42, new THREE.MeshBasicMaterial({ color: tones[up], side: THREE.DoubleSide }));
    place(tray, frame, [x, 0.04 + S + 0.03 + i * 0.003, z]);
    return { frame, delay: i * 0.42 };
  });

  // Webcam sur pied articulé
  cylinder(group, 0.2, 0.05, m.anodizedDark, [1.18, 0.14, -0.86], undefined, 36);
  group.add(makeCable([[1.18, 0.16, -0.86], [1.24, 0.9, -0.92], [1.02, 1.6, -0.72], [0.5, 1.88, -0.3], [-0.02, 1.86, 0.1]], 0.026, 0x1f2733));
  const cam = new THREE.Group();
  place(group, cam, [-0.1, 1.82, 0.16], [0, 0.3, 0]);
  box(cam, [0.44, 0.15, 0.17], m.icEpoxy, [0, 0, 0], undefined, 0.06);
  cylinder(cam, 0.066, 0.05, m.anodizedDark, [0, -0.09, 0], undefined, 28);
  cylinder(cam, 0.045, 0.02, m.smokedGlass, [0, -0.118, 0], undefined, 28);
  box(cam, [0.03, 0.012, 0.03], m.accentGlow, [0.15, 0.078, 0.02]);

  // Champ de vision : il part de l'objectif (y = 1,692) et couvre le fond de la boîte
  const viewMat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide });
  const view = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 1.26, 1.51, 4, 1, true), viewMat);
  place(group, view, [-0.1, 1.692 - 0.755, 0.16], [0, 0.3 + Math.PI / 4, 0]);
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(1.84, 0.03), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.75 }));
  place(tray, scan, [0, 0.45, 0], [-Math.PI / 2, 0, 0]);

  return {
    group,
    update: (elapsed) => {
      const cycle = elapsed % 7;
      scan.position.z = -0.9 + (cycle < 3.6 ? cycle / 3.6 : 1) * 1.8;
      scan.visible = cycle < 3.6;
      detections.forEach(({ frame, delay }) => {
        const age = cycle - delay;
        frame.visible = age > 0 && cycle < 6.6;
        frame.scale.setScalar(1 + Math.max(0, 0.35 - age) * 1.2);
      });
    },
  };
}

/* ============================================================================
 * AGENTS SNAKE & 2048 — d'après ia-snake-2048.webp
 * ========================================================================== */
const TILE_VALUES = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 0];
const TILE_COLORS = ['#EEE4DA', '#EDE0C8', '#F2B179', '#F59563', '#F67C5F', '#F65E3B', '#EDCF72', '#EDCC61', '#EDC850', '#EDC53F', '#EDC22E', '#5B5D66'];

function tileAtlas(): THREE.CanvasTexture {
  return drawTexture('tiles-2048', 1024, 768, (ctx) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    TILE_VALUES.forEach((v, i) => {
      const x = (i % 4) * 256;
      const y = Math.floor(i / 4) * 256;
      ctx.fillStyle = TILE_COLORS[i];
      ctx.fillRect(x, y, 256, 256);
      if (!v) return;
      ctx.fillStyle = v <= 4 ? '#6B6259' : '#FFFFFF';
      ctx.font = `bold ${v < 100 ? 124 : v < 1000 ? 100 : 78}px sans-serif`;
      ctx.fillText(String(v), x + 128, y + 136);
    });
  });
}

/** Parcours passant une fois par chaque case d'une grille 8 × 8 puis revenant au départ. */
function hamiltonianLoop(): [number, number][] {
  const path: [number, number][] = [];
  for (let r = 0; r < 8; r++) for (let c = 1; c < 8; c++) path.push([r % 2 ? 8 - c : c, r]);
  for (let r = 7; r >= 0; r--) path.push([0, r]);
  return path;
}

export function buildGameAgentsModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  const stand = (x: number, yaw: number) => {
    const g = new THREE.Group();
    place(group, g, [x, 0.72, 0.02], [0.66, yaw, 0]);
    g.rotation.order = 'YXZ';
    box(g, [1.42, 0.09, 1.42], m.anodizedDark, [0, 0, 0], undefined, 0.03);
    // Béquille arrière
    const leg = new THREE.Group();
    leg.rotation.x = -0.66;
    g.add(leg);
    for (const s of [-1, 1]) box(leg, [0.05, 0.92, 0.05], m.brushedAlu, [s * 0.42, -0.2, -0.52]);
    return g;
  };

  // --- 2048 ---
  const left = stand(-0.79, 0.2);
  const atlas = new THREE.MeshStandardMaterial({ map: tileAtlas(), roughness: 0.45, metalness: 0.02 });
  const tileGeo = (value: number) => {
    const cell = TILE_VALUES.indexOf(value);
    const plain = -cell - 1;
    return makeAtlasBox([0.29, 0.07, 0.29], 0.022, 2, 4, 3, [plain, plain, cell, plain, plain, plain]);
  };
  const cell = (c: number, r: number): Vec3 => [(c - 1.5) * 0.325, 0.085, (r - 1.5) * 0.325];
  const addTile = (value: number, c: number, r: number) => {
    const tile = new THREE.Mesh(tileGeo(value), atlas);
    tile.receiveShadow = true;
    return place(left, tile, cell(c, r));
  };
  const slot = new RoundedBoxGeometry(0.29, 0.012, 0.29, 2, 0.005);
  for (let i = 0; i < 16; i++) {
    const p = cell(i % 4, Math.floor(i / 4));
    place(left, new THREE.Mesh(slot, m.charcoalMatte), [p[0], 0.048, p[2]]);
  }
  [[4, 8, 32, 64], [256, 128, 16, 512], [8, 4, 0, 0], [64, 128, 32, 2]].forEach((row, r) =>
    row.forEach((v, c) => v && addTile(v, c, r))
  );
  // Les deux « 2 » de la troisième ligne glissent et fusionnent en « 4 »
  const mover = addTile(2, 2, 2);
  const target = addTile(2, 3, 2);
  const merged = addTile(4, 3, 2);

  // --- Snake ---
  const right = stand(0.79, -0.2);
  const C = 0.162;
  const at = (c: number, r: number): [number, number] => [(c - 3.5) * C, (r - 3.5) * C];
  box(right, [1.34, 0.012, 1.34], m.icEpoxy, [0, 0.05, 0]);
  const gridMat = new THREE.MeshBasicMaterial({ color: 0x243044 });
  for (let i = 0; i <= 8; i++) {
    const p = (i - 4) * C;
    box(right, [8 * C, 0.004, 0.006], gridMat, [0, 0.058, p]).castShadow = false;
    box(right, [0.006, 0.004, 8 * C], gridMat, [p, 0.058, 0]).castShadow = false;
  }
  const path = hamiltonianLoop();
  const LENGTH = 15;
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3f9b3a, roughness: 0.42 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0x63c04a, roughness: 0.36 });
  const segGeo = new RoundedBoxGeometry(C * 0.9, 0.085, C * 0.9, 3, 0.03);
  const body = new THREE.InstancedMesh(segGeo, bodyMat, LENGTH - 1);
  body.castShadow = true;
  body.frustumCulled = false;
  right.add(body);
  const head = new THREE.Group();
  right.add(head);
  const skull = new THREE.Mesh(new RoundedBoxGeometry(C, 0.11, C, 3, 0.04), headMat);
  skull.castShadow = true;
  head.add(skull);
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.019, 12, 10), m.icEpoxy);
    place(head, eye, [s * 0.04, 0.05, 0.05]);
  }
  const apple = new THREE.Group();
  right.add(apple);
  const appleMat = new THREE.MeshStandardMaterial({ color: 0xe02b20, emissive: 0x7f1d1d, emissiveIntensity: 0.6, roughness: 0.28 });
  apple.add(new THREE.Mesh(new THREE.SphereGeometry(0.058, 22, 16), appleMat));
  cylinder(apple, 0.007, 0.05, bodyMat, [0, 0.07, 0], [0, 0, 0.3], 8);

  const mat4 = new THREE.Matrix4();
  const locate = (s: number): [number, number, number, number] => {
    const i = Math.floor(s);
    const a = path[((i % 64) + 64) % 64];
    const b = path[(((i + 1) % 64) + 64) % 64];
    const f = s - i;
    const [x0, z0] = at(...a);
    const [x1, z1] = at(...b);
    return [x0 + (x1 - x0) * f, z0 + (z1 - z0) * f, x1 - x0, z1 - z0];
  };

  return {
    group,
    update: (elapsed) => {
      const s = elapsed * 4.2;
      const [hx, hz, dx, dz] = locate(s);
      head.position.set(hx, 0.11, hz);
      head.rotation.y = Math.atan2(dx, dz);
      for (let i = 1; i < LENGTH; i++) {
        const [x, z] = locate(s - i);
        body.setMatrixAt(i - 1, mat4.makeTranslation(x, 0.1, z));
      }
      body.instanceMatrix.needsUpdate = true;
      const next = (Math.floor(s / 13) + 1) * 13;
      const [ax, az] = locate(next);
      apple.position.set(ax, 0.12, az);
      apple.scale.setScalar(1 + Math.sin(elapsed * 5) * 0.08);

      const t = elapsed % 4;
      const slide = Math.min(1, Math.max(0, (t - 1.2) / 0.28));
      const done = t > 1.48;
      const [fromX, , z] = cell(2, 2);
      mover.position.set(fromX + slide * 0.325, 0.085, z);
      mover.visible = !done;
      target.visible = !done;
      merged.visible = done;
      merged.scale.setScalar(done ? 1 + Math.max(0, 0.22 - (t - 1.48)) * 0.9 : 1);
      const appear = Math.min(1, t / 0.2);
      mover.scale.setScalar(appear);
      target.scale.setScalar(appear);
    },
  };
}

/* ============================================================================
 * PROSPECT'IA — annonces d'un quartier suivies dans un tableau de contacts
 * ========================================================================== */
function crmTexture(): THREE.CanvasTexture {
  return drawTexture('prospect-crm', 1024, 600, (ctx) => {
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, 1024, 600);
    ctx.fillStyle = '#10213A';
    ctx.fillRect(0, 0, 1024, 74);
    ['#F87171', '#FBBF24', '#34D399'].forEach((c, i) => disc(ctx, 36 + i * 30, 37, 9, c));
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText("Prospect'iA", 140, 48);
    const columns: [string, string, number][] = [['Annonces', '#D97706', 4], ['Contactés', '#2563EB', 3], ['Réponses', '#059669', 2]];
    columns.forEach(([title, tone, cards], i) => {
      const x = 28 + i * 330;
      ctx.fillStyle = '#E8EDF3';
      ctx.fillRect(x, 98, 308, 478);
      ctx.fillStyle = tone;
      ctx.fillRect(x, 98, 308, 8);
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(title, x + 18, 146);
      for (let k = 0; k < cards; k++) {
        const y = 168 + k * 100;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x + 14, y, 280, 86);
        ctx.fillStyle = tone;
        ctx.fillRect(x + 14, y, 7, 86);
        poly(ctx, [[x + 40, y + 42], [x + 62, y + 22], [x + 84, y + 42]], '#94A3B8');
        ctx.fillRect(x + 46, y + 42, 32, 24);
        ctx.fillStyle = '#CBD5E1';
        ctx.fillRect(x + 104, y + 24, 160 - k * 14, 13);
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(x + 104, y + 50, 112 + k * 10, 11);
      }
    });
  });
}

export function buildRealEstateModel(m: StudioMaterials): ProceduralArtifact {
  const group = new THREE.Group();

  // Quartier : pelouse, rues, trottoirs
  const grass = new THREE.MeshStandardMaterial({ color: 0x5c8a56, roughness: 0.95 });
  const road = new THREE.MeshStandardMaterial({ color: 0x39414d, roughness: 0.9 });
  const kerb = new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: 0.9 });
  const line = new THREE.MeshBasicMaterial({ color: 0xe5e7eb });
  box(group, [2.5, 0.1, 1.7], m.anodizedDark, [0, 0.17, 0.22], undefined, 0.02);
  box(group, [2.42, 0.03, 1.62], grass, [0, 0.225, 0.22]);
  box(group, [2.43, 0.02, 0.3], kerb, [0, 0.239, 0.3]);
  box(group, [2.44, 0.03, 0.22], road, [0, 0.245, 0.3]);
  box(group, [0.3, 0.02, 1.63], kerb, [0.24, 0.244, 0.22]);
  box(group, [0.22, 0.03, 1.64], road, [0.24, 0.25, 0.22]);
  for (let i = 0; i < 11; i++) {
    if (Math.abs(-1.1 + i * 0.22 - 0.24) > 0.15) box(group, [0.1, 0.004, 0.014], line, [-1.1 + i * 0.22, 0.2615, 0.3]).castShadow = false;
  }

  // Maisons à toit deux pans
  const roofShape = new THREE.Shape([new THREE.Vector2(-0.5, 0), new THREE.Vector2(0.5, 0), new THREE.Vector2(0, 0.42)]);
  const walls = [0xf3ead9, 0xe7d3b8, 0xdfe5ea, 0xf0dccb].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
  const roofs = [0xa8452f, 0x6b4a3a, 0x46505e].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.75 }));
  const pane = new THREE.MeshStandardMaterial({ color: 0xffdf9a, emissive: 0xf5b041, emissiveIntensity: 0.35, roughness: 0.3 });
  const house = (x: number, z: number, w: number, h: number, d: number, style: number, facing: 1 | -1) => {
    const g = new THREE.Group();
    place(group, g, [x, 0.24, z], [0, facing > 0 ? 0 : Math.PI, 0]);
    box(g, [w, h, d], walls[style % 4], [0, h / 2, 0]);
    const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofShape, { depth: 1, bevelEnabled: false }), roofs[style % 3]);
    roof.scale.set(d * 1.2, d * 0.95, w * 1.1);
    roof.castShadow = true;
    place(g, roof, [-w * 0.55, h, 0], [0, Math.PI / 2, 0]);
    box(g, [0.055, h * 0.55, 0.01], roofs[(style + 1) % 3], [-w * 0.2, h * 0.275, d / 2 + 0.004]);
    for (const wx of [0.06, w * 0.34]) box(g, [0.06, 0.06, 0.01], pane, [wx, h * 0.56, d / 2 + 0.004]);
    box(g, [0.05, 0.15, 0.05], roofs[1], [w * 0.28, h + d * 0.3, -d * 0.14]);
  };
  house(-0.92, 0.66, 0.38, 0.22, 0.28, 0, -1);
  house(-0.36, 0.7, 0.32, 0.2, 0.26, 1, -1);
  house(0.72, 0.68, 0.42, 0.24, 0.3, 2, -1);
  house(-0.98, -0.1, 0.34, 0.24, 0.28, 3, 1);
  house(-0.42, -0.14, 0.4, 0.2, 0.28, 4, 1);
  house(0.66, -0.12, 0.34, 0.26, 0.28, 5, 1);
  house(1.04, -0.1, 0.24, 0.2, 0.26, 1, 1);

  const trunk = new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.9 });
  const leaf = new THREE.MeshStandardMaterial({ color: 0x3f7d45, roughness: 0.9 });
  for (const [x, z, s] of [[-0.66, 0.86, 1], [-0.02, 0.86, 0.85], [1.1, 0.84, 1.1], [-0.7, -0.34, 0.9], [0.02, -0.3, 1.1], [1.1, 0.5, 0.8]] as const) {
    cylinder(group, 0.014, 0.1, trunk, [x, 0.29, z], undefined, 8);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075 * s, 2), leaf);
    crown.castShadow = true;
    place(group, crown, [x, 0.38, z]);
  }

  // Tableau de suivi
  const panel = new THREE.Group();
  place(group, panel, [0, 1.12, -0.82], [-0.1, 0, 0]);
  box(panel, [1.78, 1.06, 0.06], m.anodizedDark, [0, 0, 0], undefined, 0.025);
  place(panel, new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.98), new THREE.MeshBasicMaterial({ map: crmTexture() })), [0, 0, 0.032]);
  for (const s of [-1, 1]) box(group, [0.05, 0.5, 0.05], m.brushedAlu, [s * 0.6, 0.38, -0.86]);

  // Repères des annonces détectées, puis messages envoyés vers le tableau
  const pinMat = new THREE.MeshStandardMaterial({ color: 0xe8611a, emissive: 0x9a3412, emissiveIntensity: 0.4, roughness: 0.32 });
  const spots: Vec3[] = [[-0.36, 0.74, 0.7], [0.72, 0.8, 0.68], [-0.98, 0.78, -0.1], [0.66, 0.82, -0.12]];
  const goals: Vec3[] = [[-0.5, 1.3, -0.74], [-0.5, 1.13, -0.76], [0.02, 1.3, -0.74], [0.56, 1.3, -0.74]];
  const envelope = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff1d6, emissiveIntensity: 0.4, roughness: 0.6 });
  const envelopeGeo = new THREE.BoxGeometry(0.1, 0.066, 0.01);
  const pins = spots.map((p, i) => {
    const pin = new THREE.Group();
    place(group, pin, p);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.072, 24, 18), pinMat);
    bulb.castShadow = true;
    place(pin, bulb, [0, 0.06, 0]);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 24), pinMat);
    place(pin, tip, [0, -0.032, 0], [Math.PI, 0, 0]);
    cylinder(pin, 0.03, 0.02, m.ptfeWhite, [0, 0.06, 0.066], [Math.PI / 2, 0, 0], 18);
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(p[0], p[1] + 0.1, p[2]),
      new THREE.Vector3((p[0] + goals[i][0]) / 2, 1.75, (p[2] + goals[i][2]) / 2 + 0.2),
      new THREE.Vector3(...goals[i])
    );
    const mail = new THREE.Mesh(envelopeGeo, envelope);
    group.add(mail);
    return { pin, y: p[1], curve, mail, phase: i * 0.27 };
  });

  return {
    group,
    update: (elapsed) => {
      pins.forEach(({ pin, y, curve, mail, phase }) => {
        pin.position.y = y + Math.sin(elapsed * 2 + phase * 9) * 0.03;
        const t = (elapsed * 0.24 + phase) % 1;
        const f = Math.min(1, t / 0.7);
        curve.getPoint(f * f * (3 - 2 * f), mail.position);
        mail.visible = t < 0.72;
        mail.rotation.z = Math.sin(elapsed * 3 + phase * 5) * 0.14;
      });
    },
  };
}

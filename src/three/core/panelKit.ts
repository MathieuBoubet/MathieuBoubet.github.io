import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type Vec3 = [number, number, number];
export type FaceEdge = [face: THREE.Material, edge: THREE.Material];

let mdfTexture: THREE.CanvasTexture | null = null;

function getMdfTexture(): THREE.CanvasTexture {
  if (mdfTexture) return mdfTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#CFA46C';
  ctx.fillRect(0, 0, 256, 256);
  // Fibres courtes et irrégulières ; suite pseudo-aléatoire fixe pour un rendu toujours identique
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(92,58,24,0.10)' : 'rgba(255,232,190,0.12)';
    ctx.fillRect(rnd() * 256, rnd() * 256, 6 + rnd() * 26, 1);
  }
  mdfTexture = new THREE.CanvasTexture(c);
  mdfTexture.colorSpace = THREE.SRGBColorSpace;
  mdfTexture.wrapS = mdfTexture.wrapT = THREE.RepeatWrapping;
  mdfTexture.anisotropy = 4;
  mdfTexture.userData.__cached = true;
  return mdfTexture;
}

/** Bois découpé au laser : face claire, tranche brûlée. */
export function createLaserWood(): FaceEdge {
  return [
    new THREE.MeshStandardMaterial({ map: getMdfTexture(), roughness: 0.78, metalness: 0.02 }),
    new THREE.MeshStandardMaterial({ color: 0x55351b, roughness: 0.9, metalness: 0 }),
  ];
}

/** Crénelage des bords (assemblage par tenons), vers l'intérieur d'un polygone anti-horaire. */
function crenellate(pts: THREE.Vector2[], tooth: number, depth: number): THREE.Vector2[] {
  const out: THREE.Vector2[] = [];
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length];
    const dir = b.clone().sub(a);
    const len = dir.length();
    out.push(a.clone());
    const count = Math.floor(len / tooth);
    if (count < 3) return;
    const n = count % 2 ? count : count - 1;
    dir.divideScalar(len);
    const inward = new THREE.Vector2(-dir.y, dir.x).multiplyScalar(depth);
    for (let k = 1; k < n; k++) {
      const p = a.clone().addScaledVector(dir, (k / n) * len);
      const cut = p.clone().add(inward);
      if (k % 2) out.push(p, cut);
      else out.push(cut, p);
    }
  });
  return out;
}

/**
 * Panneau plan d'épaisseur `t` passant par des points 3D coplanaires.
 * `holes` : rectangles [u, v, largeur, hauteur] mesurés depuis le premier point, le long du premier bord.
 */
export function makePanel(
  points: Vec3[],
  t: number,
  mats: FaceEdge,
  opts: { tooth?: number; holes?: [number, number, number, number][] } = {}
): THREE.Mesh {
  const p = points.map((q) => new THREE.Vector3(...q));
  const normal = new THREE.Vector3();
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length];
    normal.x += (a.y - b.y) * (a.z + b.z);
    normal.y += (a.z - b.z) * (a.x + b.x);
    normal.z += (a.x - b.x) * (a.y + b.y);
  });
  normal.normalize();
  const u = p[1].clone().sub(p[0]).normalize();
  const v = normal.clone().cross(u);
  let flat = p.map((q) => {
    const d = q.clone().sub(p[0]);
    return new THREE.Vector2(d.dot(u), d.dot(v));
  });
  if (opts.tooth) flat = crenellate(flat, opts.tooth, t);
  const shape = new THREE.Shape(flat);
  opts.holes?.forEach(([hu, hv, w, h]) => {
    shape.holes.push(
      new THREE.Path([
        new THREE.Vector2(hu, hv),
        new THREE.Vector2(hu, hv + h),
        new THREE.Vector2(hu + w, hv + h),
        new THREE.Vector2(hu + w, hv),
      ])
    );
  });
  const geo = new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false, curveSegments: 12 });
  geo.translate(0, 0, -t / 2);
  geo.applyMatrix4(new THREE.Matrix4().makeBasis(u, v, normal).setPosition(p[0]));
  const mesh = new THREE.Mesh(geo, mats);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Disque ajouré en rayons, axe le long de z. */
export function makeSpokedDisc(
  radius: number,
  thickness: number,
  spokes: number,
  mats: FaceEdge,
  opts: { rim?: number; hub?: number; spokeWidth?: number } = {}
): THREE.Mesh {
  const { rim = 0.16, hub = 0.26, spokeWidth = 0.3 } = opts;
  const shape = new THREE.Shape();
  shape.absarc(0, 0, radius, 0, Math.PI * 2, false);
  const step = (Math.PI * 2) / spokes;
  const r0 = radius * hub;
  const r1 = radius * (1 - rim);
  for (let i = 0; i < spokes; i++) {
    const a0 = i * step + step * spokeWidth * 0.5;
    const a1 = (i + 1) * step - step * spokeWidth * 0.5;
    const hole = new THREE.Path();
    hole.absarc(0, 0, r1, a0, a1, false);
    hole.absarc(0, 0, r0, a1, a0, true);
    hole.closePath();
    shape.holes.push(hole);
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 40 });
  geo.translate(0, 0, -thickness / 2);
  const mesh = new THREE.Mesh(geo, mats);
  mesh.castShadow = true;
  return mesh;
}

/** Place une pièce et l'ajoute à son parent : évite de répéter position/rotation/add. */
export function place<T extends THREE.Object3D>(
  parent: THREE.Object3D,
  obj: T,
  pos: Vec3,
  rot: Vec3 = [0, 0, 0]
): T {
  obj.position.set(...pos);
  obj.rotation.set(...rot);
  parent.add(obj);
  return obj;
}

export function box(
  parent: THREE.Object3D,
  size: Vec3,
  mat: THREE.Material,
  pos: Vec3,
  rot?: Vec3,
  radius = 0
): THREE.Mesh {
  const geo = radius
    ? new RoundedBoxGeometry(...size, 2, radius)
    : new THREE.BoxGeometry(...size);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = Math.max(...size) > 0.08;
  mesh.receiveShadow = true;
  return place(parent, mesh, pos, rot);
}

export function cylinder(
  parent: THREE.Object3D,
  radius: number,
  height: number,
  mat: THREE.Material,
  pos: Vec3,
  rot?: Vec3,
  sides = 20
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, sides), mat);
  mesh.castShadow = radius > 0.04;
  return place(parent, mesh, pos, rot);
}

/** Texture dessinée une fois puis réutilisée. */
const drawn = new Map<string, THREE.CanvasTexture>();
export function drawTexture(
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void
): THREE.CanvasTexture {
  const hit = drawn.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.userData.__cached = true;
  drawn.set(key, tex);
  return tex;
}

/**
 * Cube arrondi dont chaque face montre une case d'une planche `cols` × `rows`.
 * `cells` suit l'ordre +x, -x, +y, -y, +z, -z ; une case négative ne garde que sa couleur de fond.
 */
export function makeAtlasBox(
  size: Vec3,
  radius: number,
  segments: number,
  cols: number,
  rows: number,
  cells: number[]
): THREE.BufferGeometry {
  const geo = new RoundedBoxGeometry(...size, segments, radius);
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  geo.groups.forEach((g, face) => {
    const plain = cells[face] < 0;
    const cell = plain ? -cells[face] - 1 : cells[face];
    const cx = cell % cols;
    const cy = rows - 1 - Math.floor(cell / cols);
    for (let i = g.start; i < g.start + g.count; i++) {
      const s = plain ? 0.06 : 0.02 + uv.getX(i) * 0.96;
      const t = plain ? 0.06 : 0.02 + uv.getY(i) * 0.96;
      uv.setXY(i, (cx + s) / cols, (cy + t) / rows);
    }
  });
  geo.clearGroups();
  return geo;
}

import * as THREE from 'three';
import { bakeStaticSteps } from '../core/staticBake';
import { runSteps, yieldToMain } from '../core/scheduling';
import { createPersistentStage, type PersistentStage } from '../core/stageCache';
import { loadInnerData, parseBoardData, type InnerData } from './boardData';
import { drawBoardMasks, makeFaceMaterial, type BoardMasks, type FaceLook } from './boardMasks';
import { placeParts } from './boardParts';

/**
 * La carte MEANano V3.1 en 3D, d'après son fichier KiCad. Le repère de `board` est en millimètres :
 * x vers la droite et z vers le bas de la carte, y au-dessus. La face du dessous est à y = 0.
 */

const MM = 0.02;
/**
 * Empilage du fichier : préimprégné 0,1 mm, âme 1,24 mm, préimprégné 0,1 mm. Les deux préimprégnés
 * sont dessinés un peu plus épais pour rester visibles ; l'épaisseur totale reste 1,6 mm.
 */
const LAYER_TOP = [1.6, 1.35, 0.4, 0.15];
const LAYER_THICKNESS = [0.25, 0.95, 0.25, 0.15];
/** Écart entre deux couches séparées. */
const GAP = 38;
const MAX_SIGNALS = 16;
/** Plus clair que 1 en rouge : compense l'environnement atténué, qui n'éclaire que les métaux. */
const COPPER = new THREE.Color(0xd98a5b).multiplyScalar(1.35);

interface Face {
  mesh: THREE.Mesh;
  layer: number;
  /** Hauteur sous la face du dessus de sa couche */
  drop: number;
  /** Cachée dans l'épaisseur quand la carte est assemblée */
  inner: boolean;
}

interface Signal {
  points: { x: number; z: number; layer: number }[];
  /** Longueur cumulée, en millimètres (un passage de couche compte pour 8 mm) */
  reach: number[];
  speed: number;
  phase: number;
}

export interface HeroBoard {
  stage: PersistentStage;
  root: THREE.Group;
  /** Place les couches : 0 = assemblée, 1 = séparée */
  setExplode: (amount: number) => void;
  /** Ordre de dessin des faces translucides, de la plus lointaine à la plus proche */
  sortFaces: () => void;
  movePulses: (elapsed: number) => void;
  /** Charge et dessine les trois autres couches ; répond faux si le réseau a manqué, et peut être rappelé */
  completeLayers: () => Promise<boolean>;
  /** Vrai quand les quatre couches sont prêtes à être séparées */
  isComplete: () => boolean;
  /** Recule la caméra juste assez pour que la carte tienne dans le cadre, quel que soit son angle */
  frame: () => void;
  /** Point le plus à droite d'une couche, en fraction du cadre */
  labelAnchor: (layer: number) => { x: number; y: number };
}

/** Rectangle horizontal à la taille de la carte ; les dessins sont lus vus de dessus. */
function sheet(w: number, h: number, up: boolean): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const x = w / 2;
  const z = h / 2;
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-x, 0, -z, x, 0, -z, x, 0, z, -x, 0, z], 3));
  const n = up ? 1 : -1;
  geo.setAttribute('normal', new THREE.Float32BufferAttribute([0, n, 0, 0, n, 0, 0, n, 0, 0, n, 0], 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  geo.setIndex(up ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]);
  return geo;
}

/** Tranche de la carte : quatre bandes verticales. */
function rim(w: number, h: number, thickness: number): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(w, thickness, h).translate(0, -thickness / 2, 0);
  // Faces +x, -x, +z, -z ; le dessus et le dessous sont des feuilles à part
  const index = geo.index!;
  const kept: number[] = [];
  geo.groups.forEach((g, i) => {
    if (i === 2 || i === 3) return;
    for (let j = 0; j < g.count; j++) kept.push(index.getX(g.start + j));
  });
  geo.setIndex(kept);
  geo.clearGroups();
  return geo;
}

function buildFaces(layers: THREE.Group[], masks: BoardMasks, w: number, h: number): Face[] {
  // Pastilles étamées et vernis noir, comme sur la photo de la carte fabriquée
  const varnish = { base: 0x040507, baseOpacity: 1, baseRoughness: 0.36, copper: new THREE.Color(0xcfcfca).multiplyScalar(1.4) };
  const laminate = { base: 0x26260f, baseRoughness: 0.45, copper: COPPER };
  // Cuivre externe vu de l'intérieur : posé contre le vernis noir
  const foil = { base: 0x17181a, baseOpacity: 1, baseRoughness: 0.6, copper: COPPER };
  const looks: (FaceLook & { layer: number; drop: number; up: boolean; inner: boolean })[] = [
    { ...varnish, copperFrom: 'F', varnish: 'top', layer: 0, drop: 0, up: true, inner: false },
    { ...foil, base: 0x2b2a1e, copperFrom: 'F', layer: 0, drop: LAYER_THICKNESS[0], up: false, inner: true },
    { ...laminate, baseOpacity: 0.8, copperFrom: 'In1', side: THREE.DoubleSide, layer: 1, drop: 0, up: true, inner: true },
    { ...laminate, baseOpacity: 0.55, copperFrom: 'none', side: THREE.DoubleSide, layer: 1, drop: LAYER_THICKNESS[1], up: false, inner: true },
    { ...laminate, baseOpacity: 0.8, copperFrom: 'In2', side: THREE.DoubleSide, layer: 2, drop: 0, up: true, inner: true },
    { ...foil, base: 0x222326, copperFrom: 'B', layer: 3, drop: 0, up: true, inner: true },
    { ...varnish, copperFrom: 'B', varnish: 'bottom', layer: 3, drop: LAYER_THICKNESS[3], up: false, inner: false },
  ];
  return looks.map(({ layer, drop, up, inner, ...look }) => {
    const mesh = new THREE.Mesh(sheet(w, h, up), makeFaceMaterial(masks, look));
    mesh.position.y = -drop;
    // Seule la face du dessus reçoit l'ombre des composants qu'elle porte
    mesh.receiveShadow = layer === 0 && up;
    layers[layer].add(mesh);
    return { mesh, layer, drop, inner };
  });
}

type Bore = [x: number, z: number, drill: number];

/** Un tube par perçage métallisé, à sa place exacte ; `radius` donne son rayon d'après le diamètre percé. */
function tubes(bores: Bore[], radius: (drill: number) => number, sides: number, mat: THREE.Material): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, sides, 1, true).translate(0, 0.5, 0), mat, bores.length);
  const matrix = new THREE.Matrix4();
  bores.forEach(([x, z, drill], i) => {
    const r = radius(drill);
    mesh.setMatrixAt(i, matrix.makeScale(r, 1, r).setPosition(x, 0, z));
  });
  return mesh;
}

function readSignals(data: InnerData, at: (x: number, y: number) => [number, number]): Signal[] {
  return data.signals.map((flat, n) => {
    const points: Signal['points'] = [];
    const reach: number[] = [];
    for (let i = 0; i < flat.length; i += 3) {
      const [x, z] = at(flat[i], flat[i + 1]);
      const p = { x, z, layer: flat[i + 2] };
      const last = points[points.length - 1];
      reach.push(last ? reach[reach.length - 1] + Math.hypot(x - last.x, z - last.z) + (last.layer === p.layer ? 0 : 8) : 0);
      points.push(p);
    }
    return { points, reach, speed: 15 + (n % 3) * 3, phase: n * 0.37 };
  });
}

export async function buildHeroBoard(onContextLost: () => void): Promise<HeroBoard> {
  const constrained = window.innerWidth < 768;
  const stage = createPersistentStage({
    alpha: true,
    fov: 26,
    cameraPosition: [0, 0, 9],
    lookAt: [0, 0, 0],
    enableEnv: true,
    enableShadows: true,
    onContextLost,
  });
  const { scene, camera, renderer } = stage;
  camera.near = 2;
  camera.far = 40;
  await yieldToMain();

  const data = parseBoardData();
  const w = data.size[0] / 100;
  const h = data.size[1] / 100;
  const at = (x: number, y: number): [number, number] => [x / 100 - w / 2, y / 100 - h / 2];
  await yieldToMain();

  const masks = await runSteps(
    drawBoardMasks(data, constrained ? 6.5 : 10.5, Math.min(8, renderer.capabilities.getMaxAnisotropy())),
    () => true
  );
  for (const tex of [masks.copper, masks.bottom, masks.finish]) {
    renderer.initTexture(tex);
    await yieldToMain();
  }

  scene.environmentIntensity = 0.34;
  scene.add(new THREE.HemisphereLight(0xf8fafc, 0x1b2430, 0.45));
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(-3.2, 6.5, 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536);
  Object.assign(key.shadow.camera, { left: -2.5, right: 2.5, top: 2.5, bottom: -2.5, near: 1, far: 16 });
  key.shadow.normalBias = 0.012;
  scene.add(key);
  // Contre-jour : détache la tranche noire du fond sombre
  const rimLight = new THREE.DirectionalLight(0xbfd8ff, 1.3);
  rimLight.position.set(4, 2.4, -5);
  scene.add(rimLight);
  const under = new THREE.DirectionalLight(0xfff1dc, 1.1);
  under.position.set(1.5, -5, 3.5);
  scene.add(under);

  const root = new THREE.Group();
  scene.add(root);
  const board = new THREE.Group();
  board.scale.setScalar(MM);
  root.add(board);

  const layers = LAYER_TOP.map(() => {
    const g = new THREE.Group();
    board.add(g);
    return g;
  });
  const faces = buildFaces(layers, masks, w, h);
  const fr4 = new THREE.MeshStandardMaterial({ color: 0x9c8f5f, roughness: 0.6 });
  const varnishEdge = new THREE.MeshStandardMaterial({ color: 0x3a3b3f, roughness: 0.5 });
  layers.forEach((g, i) => g.add(new THREE.Mesh(rim(w, h, LAYER_THICKNESS[i]), i === 3 ? varnishEdge : fr4)));

  const parts = await runSteps(placeParts(data, constrained ? 0.6 : 1), () => true);
  layers[0].add(parts.top);
  parts.bottom.position.y = -LAYER_THICKNESS[3];
  layers[3].add(parts.bottom);

  const metal = new THREE.MeshStandardMaterial({ color: COPPER, metalness: 0.85, roughness: 0.34, side: THREE.DoubleSide });
  const holes: Bore[] = [
    ...data.through.map(([x, y, , , drill]): Bore => [...at(x, y), drill / 100]),
    ...data.holes.filter((hole) => hole[2] > 0).map(([x, y, , drill]): Bore => [...at(x, y), drill / 100]),
  ];
  const vias = data.vias.map(([x, y, , drill]): Bore => [...at(x, y), drill / 100]);
  // Parois des perçages, au vrai diamètre : toute l'épaisseur assemblée, l'âme seule une fois séparée
  const walls = tubes(holes, (d) => d / 2, 16, metal);
  // Liaisons entre couches séparées : affinées, sinon elles cacheraient les plans
  const links = tubes([...vias, ...holes], (d) => 0.07 + d * 0.06, 5, metal);
  board.add(walls, links);

  let signals: Signal[] = [];
  const pulses = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.72, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0x5dffc0, toneMapped: false }),
    MAX_SIGNALS
  );
  pulses.count = 0;
  pulses.frustumCulled = false;
  board.add(pulses);

  let complete = false;
  let completing: Promise<boolean> | null = null;
  const completeLayers = (): Promise<boolean> => {
    if (complete) return Promise.resolve(true);
    completing ??= loadInnerData()
      .then(async (inner) => {
        await runSteps(masks.addInner(inner), () => true);
        for (const tex of [masks.copper, masks.bottom]) {
          renderer.initTexture(tex);
          await yieldToMain();
        }
        signals = readSignals(inner, at).slice(0, MAX_SIGNALS);
        pulses.count = signals.length;
        complete = true;
        stage.wake();
        return true;
      })
      .catch(() => false)
      .finally(() => {
        completing = null;
      });
    return completing;
  };

  let explode = 0;
  const layerY = (i: number) => LAYER_TOP[i] + explode * GAP * (1.5 - i);
  const setExplode = (amount: number) => {
    explode = amount < 0.002 ? 0 : amount;
    layers.forEach((g, i) => {
      g.position.y = layerY(i);
    });
    const low = layerY(3) - LAYER_THICKNESS[3] + 0.02;
    links.position.y = low;
    links.scale.y = layerY(0) - 0.02 - low;
    links.visible = explode > 0;
    walls.position.y = explode > 0 ? layerY(1) - LAYER_THICKNESS[1] : low;
    walls.scale.y = explode > 0 ? LAYER_THICKNESS[1] : 1.56;
    faces.forEach((f) => {
      f.mesh.visible = !f.inner || explode > 0;
    });
    // Les pièces hautes sont au-dessus de la carte : on recentre l'ensemble
    board.position.y = -(0.8 + 4.5) * MM;
  };

  const eye = new THREE.Vector3();
  const sortFaces = () => {
    board.updateWorldMatrix(true, false);
    const y = board.worldToLocal(eye.copy(camera.position)).y;
    [...faces]
      .sort((a, b) => Math.abs(layerY(b.layer) - b.drop - y) - Math.abs(layerY(a.layer) - a.drop - y))
      .forEach((f, i) => {
        f.mesh.renderOrder = i + 1;
      });
  };

  const matrix = new THREE.Matrix4();
  const movePulses = (elapsed: number) => {
    signals.forEach((s, n) => {
      const total = s.reach[s.reach.length - 1];
      // Une pause entre deux passages, plus longue que le trajet n'est court
      const cycle = total + 26;
      const d = (elapsed * s.speed + s.phase * cycle) % cycle;
      if (d > total) {
        pulses.setMatrixAt(n, matrix.makeScale(0, 0, 0));
        return;
      }
      let i = 1;
      while (i < s.reach.length - 1 && s.reach[i] < d) i++;
      const a = s.points[i - 1];
      const b = s.points[i];
      const t = (d - s.reach[i - 1]) / Math.max(1e-6, s.reach[i] - s.reach[i - 1]);
      // Assemblée, les couches internes restent dans l'épaisseur ; séparée, l'impulsion est sur sa piste
      const heightOf = (layer: number) => (layer === 0 ? layerY(0) + 0.1 : THREE.MathUtils.lerp(0.8, layerY(layer), Math.min(1, explode * 4)));
      const y = THREE.MathUtils.lerp(heightOf(a.layer), heightOf(b.layer), t);
      const fade = Math.min(1, d / 3, (total - d) / 3);
      const size = Math.max(0.01, fade);
      pulses.setMatrixAt(n, matrix.makeScale(size, size, size).setPosition(a.x + (b.x - a.x) * t, y, a.z + (b.z - a.z) * t));
    });
    pulses.instanceMatrix.needsUpdate = true;
  };

  const v = new THREE.Vector3();
  const radius = Math.hypot(w, h) / 2;
  const frame = () => {
    const tanY = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const tanX = tanY * camera.aspect;
    // Le cercle balayé par les coins, en haut et en bas de l'empilage, puis le haut des pièces
    const rings: [number, number][] = [
      [layerY(3), radius],
      [layerY(0), radius],
      [layerY(0) + 15, radius * 0.8],
    ];
    const points: [number, number, number][] = [];
    for (const [y, r] of rings) {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        v.set(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(MM);
        v.y += board.position.y;
        v.applyAxisAngle(X_AXIS, root.rotation.x);
        points.push([v.x, v.y, v.z]);
      }
    }
    // Zone libre du cadre : les boutons occupent le bas, les noms des couches la droite
    const [lowEdge, highEdge, half] = [-1 + 92 / Math.max(240, renderer.domElement.clientHeight), 0.96, 0.97];
    let distance = 8;
    let lift = 0;
    for (let pass = 0; pass < 4; pass++) {
      let need = 0;
      for (const [x, y, z] of points) {
        const room = y - lift > 0 ? highEdge : -lowEdge;
        need = Math.max(need, z + Math.abs(x) / (tanX * half), z + Math.abs(y - lift) / (tanY * room));
      }
      distance = need;
      let top = -Infinity;
      let bottom = Infinity;
      for (const [, y, z] of points) {
        const s = (y - lift) / ((distance - z) * tanY);
        top = Math.max(top, s);
        bottom = Math.min(bottom, s);
      }
      lift += ((top + bottom - lowEdge - highEdge) / 2) * distance * tanY;
    }
    // La place libre à gauche passe à droite, pour les noms des couches
    const reach = Math.max(...points.map(([x, , z]) => Math.abs(x) / ((distance - z) * tanX)));
    camera.position.set(explode * Math.max(0, half - reach) * 0.9 * distance * tanX, lift, distance);
  };

  const labelAnchor = (layer: number) => {
    let best = { x: -Infinity, y: 0 };
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        v.set((sx * w) / 2, layerY(layer), (sz * h) / 2).applyMatrix4(board.matrixWorld).project(camera);
        if (v.x > best.x) best = { x: v.x, y: v.y };
      }
    }
    return { x: (best.x + 1) / 2, y: (1 - best.y) / 2 };
  };

  setExplode(0);
  await runSteps(
    bakeStaticSteps(board, (t) => {
      setExplode(t % 1);
      movePulses(t);
    }),
    () => true
  );
  setExplode(0);

  return { stage, root, setExplode, sortFaces, movePulses, completeLayers, isComplete: () => complete, frame, labelAnchor };
}

const X_AXIS = new THREE.Vector3(1, 0, 0);

import * as THREE from 'three';
import {
  RoundedBoxGeometry,
  createStudioMaterials,
  type StudioMaterials,
} from '../core/proceduralKit';
import {
  buildPinballBenchModel,
  buildThermalChamberModel,
} from '../models/hardwareModels';
import {
  buildAquaStatCabinetModel,
  buildHb9cvAntennaModel,
  buildSdrGravesModel,
} from '../models/rfAndIotModels';
import { buildAiVisionPipelineModel, buildCloudStackModel } from '../models/aiAndCloudModels';
import {
  buildBathThermometerModel,
  buildRafaleSlrModel,
  buildSolarGpuControlModel,
} from '../models/specialtyModels';
import { buildBioelectronicPcbModel } from '../models/boardModels';
import { buildPropellerKartModel, buildSumoRobotModel } from '../models/raceModels';
import type { ProjectPole } from '../../content/projects';

export type HallVariant = 'atelier' | 'shelf' | 'salon' | 'hybrid';

export interface HallZoneBinding {
  pole: ProjectPole;
  hitMeshes: THREE.Object3D[];
  /** World point where the floating HTML label anchors cleanly */
  labelAnchor: THREE.Vector3;
  /** Camera look/focus bias when hovering this zone */
  focusTarget: THREE.Vector3;
  /** Per-frame update receiving hover state (0..1 smooth blend) and elapsed time */
  onUpdate: (dt: number, elapsed: number, hoverBlend: number, reducedMotion: boolean) => void;
}

export interface BuiltHallScene {
  zones: HallZoneBinding[];
  defaultCameraPos: THREE.Vector3;
  defaultLookAt: THREE.Vector3;
  /** Optional interactive personal easter-egg meshes (e.g. clickable bookshelf with no halo) */
  secretHitMeshes?: THREE.Object3D[];
  onSecretHover?: (action: string | null, dt: number) => void;
  updateAmbient?: (dt: number, elapsed: number, reducedMotion: boolean) => void;
  /** Où accrocher l'étiquette de l'établi de réparation */
  repairLabelAnchor?: THREE.Vector3;
}

export const POLE_ACCENT_HEX: Record<ProjectPole, number> = {
  'hardware-pcb': 0x10b981,
  'rf-sdr': 0xf59e0b,
  'embedded-iot': 0x0284c7,
  'ai-software': 0x7c3aed,
};

export interface ArchMaterials {
  concreteLight: THREE.MeshStandardMaterial;
  concreteWall: THREE.MeshStandardMaterial;
  plasterWarm: THREE.MeshStandardMaterial;
  oakWood: THREE.MeshStandardMaterial;
  walnutWood: THREE.MeshStandardMaterial;
  blackSteel: THREE.MeshStandardMaterial;
  brushedAlu: THREE.MeshStandardMaterial;
  planterMat: THREE.MeshStandardMaterial;
  flutedGlass: THREE.MeshStandardMaterial;
  clearGlass: THREE.MeshStandardMaterial;
  whiteFrame: THREE.MeshStandardMaterial;
  esdGreen: THREE.MeshStandardMaterial;
}

/* ============================================================================
 * Procedural Architectural Textures (Concrete Radial Floor, Oak Parquet, Fluted Glass, Blueprints)
 * ========================================================================== */
export function makeArchitecturalConcreteFloorTexture(withSightlines = true): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  // Soft architectural concrete base (light cool slate-alabaster)
  const bg = ctx.createRadialGradient(512, 540, 40, 512, 540, 620);
  bg.addColorStop(0, '#B9C3CE');
  bg.addColorStop(0.55, '#ABB6C3');
  bg.addColorStop(1, '#98A4B3');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle concrete tile seam grid
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.24)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 1024; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  // Fine mineral grain speckles
  for (let i = 0; i < 1800; i++) {
    const x = (i * 397) % 1024;
    const y = (i * 613) % 1024;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
    ctx.fillRect(x, y, 3, 3);
  }

  if (withSightlines) {
    // Centered museum compass reticle & 4 converging architectural sightlines
    const cx = 512;
    const cy = 650;
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.58)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.stroke();

    // 4 subtle sightlines toward the 4 stations
    const targets = [
      [215, 310],
      [410, 275],
      [614, 275],
      [809, 310],
    ];
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.42)';
    ctx.lineWidth = 2.5;
    targets.forEach(([tx, ty]) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    });
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

let cachedDarkWalnutTex: THREE.CanvasTexture | null = null;

export function makeDarkWalnutFloorTexture(): THREE.CanvasTexture {
  if (cachedDarkWalnutTex) return cachedDarkWalnutTex;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#4B3321';
  ctx.fillRect(0, 0, 1024, 1024);

  const plankH = 64;
  const shades = ['#4E3522', '#422B1B', '#583C27', '#3D2718', '#523824'];
  for (let row = 0; row < 1024 / plankH; row++) {
    const y = row * plankH;
    const offset = (row % 3) * 195;
    for (let x = -offset; x < 1024; x += 340) {
      ctx.fillStyle = shades[(row * 3 + Math.abs(Math.floor(x / 100))) % shades.length];
      ctx.fillRect(x, y, 338, plankH - 2);

      // Rich walnut wood grain lines
      ctx.strokeStyle = 'rgba(24, 13, 6, 0.28)';
      ctx.lineWidth = 1.6;
      for (let g = 8; g < plankH - 6; g += 10) {
        ctx.beginPath();
        ctx.moveTo(x + 4, y + g);
        ctx.bezierCurveTo(x + 110, y + g + 2.5, x + 220, y + g - 2.5, x + 334, y + g);
        ctx.stroke();
      }
    }
    ctx.fillStyle = 'rgba(18, 10, 5, 0.55)';
    ctx.fillRect(0, y + plankH - 2, 1024, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.6, 2.6);
  tex.anisotropy = 8;
  tex.userData.__cached = true;
  cachedDarkWalnutTex = tex;
  return tex;
}

export function makeOakFloorTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#C9A882';
  ctx.fillRect(0, 0, 1024, 1024);

  const plankH = 64;
  const shades = ['#CCA981', '#C39E76', '#D2B28D', '#BD976E', '#C8A57D'];
  for (let row = 0; row < 1024 / plankH; row++) {
    const y = row * plankH;
    const offset = (row % 3) * 180;
    for (let x = -offset; x < 1024; x += 340) {
      ctx.fillStyle = shades[(row * 3 + Math.abs(Math.floor(x / 100))) % shades.length];
      ctx.fillRect(x, y, 338, plankH - 2);

      // Soft oak grain lines
      ctx.strokeStyle = 'rgba(110, 74, 42, 0.14)';
      ctx.lineWidth = 1.5;
      for (let g = 8; g < plankH - 6; g += 11) {
        ctx.beginPath();
        ctx.moveTo(x + 4, y + g);
        ctx.bezierCurveTo(x + 110, y + g + 2, x + 220, y + g - 2, x + 334, y + g);
        ctx.stroke();
      }
    }
    // Plank seam
    ctx.fillStyle = 'rgba(72, 48, 28, 0.28)';
    ctx.fillRect(0, y + plankH - 2, 1024, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.4, 2.4);
  tex.anisotropy = 8;
  return tex;
}

export function makeFlutedGlassTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  for (let x = 0; x < 256; x += 6) {
    const grad = ctx.createLinearGradient(x, 0, x + 6, 0);
    grad.addColorStop(0, 'rgba(226, 232, 240, 0.45)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.82)');
    grad.addColorStop(1, 'rgba(148, 163, 184, 0.35)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 6, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

export function makeBlueprintPrintTexture(kind: 'pcb' | 'rf' | 'iot' | 'ai'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 340;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, 256, 340);

  // Fine architectural grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1;
  for (let i = 20; i < 240; i += 20) {
    ctx.beginPath();
    ctx.moveTo(i, 24);
    ctx.lineTo(i, 290);
    ctx.stroke();
  }
  for (let j = 24; j < 290; j += 20) {
    ctx.beginPath();
    ctx.moveTo(20, j);
    ctx.lineTo(236, j);
    ctx.stroke();
  }

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;

  if (kind === 'pcb') {
    ctx.strokeRect(52, 74, 152, 130);
    ctx.strokeRect(98, 112, 60, 56);
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(52, 92 + i * 18);
      ctx.lineTo(98, 118 + i * 8);
      ctx.stroke();
    }
    ctx.fillStyle = '#10B981';
    ctx.beginPath();
    ctx.arc(178, 102, 8, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'rf') {
    // Cardioid polar plot
    ctx.beginPath();
    ctx.arc(128, 148, 72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(128, 148, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += 0.1) {
      const r = 24 + 44 * ((1 + Math.cos(a)) / 2);
      const x = 128 + Math.sin(a) * r;
      const y = 148 - Math.cos(a) * r;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  } else if (kind === 'iot') {
    // DIN cabinet schematic boxes + 4-20mA line
    ctx.strokeRect(42, 64, 172, 160);
    ctx.strokeRect(56, 82, 42, 48);
    ctx.strokeRect(108, 82, 42, 48);
    ctx.strokeRect(160, 82, 40, 48);
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(76, 130);
    ctx.lineTo(76, 180);
    ctx.lineTo(180, 180);
    ctx.stroke();
  } else {
    // Neural graph schematic
    const cols = [62, 128, 194];
    const rows = [95, 145, 195];
    ctx.strokeStyle = 'rgba(124, 58, 237, 0.55)';
    ctx.lineWidth = 1.5;
    rows.forEach((y1) => {
      rows.forEach((y2) => {
        ctx.beginPath();
        ctx.moveTo(cols[0], y1);
        ctx.lineTo(cols[1], y2);
        ctx.lineTo(cols[2], y1);
        ctx.stroke();
      });
    });
    cols.forEach((cx) => {
      rows.forEach((cy) => {
        ctx.fillStyle = '#7C3AED';
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  }

  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  const titles = {
    pcb: 'FIG 01 · PCB & FIABILITÉ',
    rf: 'FIG 02 · HB9CV 144 MHZ',
    iot: 'FIG 03 · 4-20mA / SOLAR',
    ai: 'FIG 04 · VISION & STACK',
  };
  ctx.fillText(titles[kind], 26, 314);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArchMaterials(): ArchMaterials {
  return {
    concreteLight: new THREE.MeshStandardMaterial({
      color: 0xb1bcc9,
      roughness: 0.78,
      metalness: 0.08,
    }),
    concreteWall: new THREE.MeshStandardMaterial({
      color: 0x9ea9b8,
      roughness: 0.84,
      metalness: 0.06,
    }),
    plasterWarm: new THREE.MeshStandardMaterial({
      color: 0xe3dfd7,
      roughness: 0.84,
      metalness: 0.03,
    }),
    oakWood: new THREE.MeshStandardMaterial({
      color: 0xc8a176,
      roughness: 0.58,
      metalness: 0.04,
    }),
    walnutWood: new THREE.MeshStandardMaterial({
      color: 0x7c5838,
      roughness: 0.56,
      metalness: 0.06,
    }),
    blackSteel: new THREE.MeshStandardMaterial({
      color: 0x1d232c,
      roughness: 0.36,
      metalness: 0.72,
    }),
    brushedAlu: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.28,
      metalness: 0.82,
    }),
    planterMat: new THREE.MeshStandardMaterial({
      color: 0x8c97a6,
      roughness: 0.72,
      metalness: 0.1,
    }),
    flutedGlass: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      alphaMap: makeFlutedGlassTexture(),
      transparent: true,
      opacity: 0.44,
      roughness: 0.24,
      metalness: 0.08,
      side: THREE.DoubleSide,
    }),
    clearGlass: new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.22,
      roughness: 0.06,
      metalness: 0.12,
      side: THREE.DoubleSide,
    }),
    whiteFrame: new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.5,
      metalness: 0.05,
    }),
    esdGreen: new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      roughness: 0.72,
      metalness: 0.05,
    }),
  };
}

export function enableModelShadows(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      const mat = obj.material;
      const isTransparent = Array.isArray(mat)
        ? mat.some((m) => m.transparent)
        : Boolean(mat && mat.transparent);
      const isBasic = Array.isArray(mat)
        ? mat.every((m) => m instanceof THREE.MeshBasicMaterial)
        : mat instanceof THREE.MeshBasicMaterial;
      if (!isBasic && !isTransparent) {
        obj.receiveShadow = true;
        // Skip shadow casting for tiny sub-parts (pins, SMD beads, screws) to keep shadow pass fast
        if (!obj.geometry.boundingSphere) {
          obj.geometry.computeBoundingSphere();
        }
        const radius = obj.geometry.boundingSphere?.radius ?? 0;
        if (radius >= 0.05) {
          obj.castShadow = true;
        }
      }
    }
  });
}

export function setupCozyAtelierLightingRig(scene: THREE.Scene) {
  // Warm atmospheric dusk-taupe ambient instead of flat full-bright whitewash!
  scene.background = new THREE.Color(0x201c19);
  scene.fog = new THREE.Fog(0x201c19, 17, 38);

  // CRITICAL: Dial down the bright white RoomEnvironment IBL so shadows & 3D directional shading really pop!
  // Metals (chrome, copper, RTX titanium) keep crisp reflections while walls & models get true sculpted shading.
  scene.environmentIntensity = 0.22;

  // Low warm-bounce hemisphere fill so shadowed faces stay readable without flattening shadows
  const hemi = new THREE.HemisphereLight(0xffe9cc, 0x261a12, 0.28);
  scene.add(hemi);

  // --- VISIBLE CENTRAL WARM PENDANT CEILING LIGHT FIXTURE (Focal Centerpiece at Ceiling!) ---
  const fixture = new THREE.Group();
  fixture.position.set(0.06, 4.78, 0.35);
  scene.add(fixture);

  const matteBlack = new THREE.MeshStandardMaterial({ color: 0x181c22, roughness: 0.4, metalness: 0.72 });
  const warmBrass = new THREE.MeshStandardMaterial({ color: 0xd9a05b, roughness: 0.28, metalness: 0.85 });

  // Ceiling canopy disc + slim drop rod + brushed-brass socket collar
  const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.045, 20), matteBlack);
  canopy.position.y = -0.022;
  fixture.add(canopy);

  const dropRod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.56, 12), matteBlack);
  dropRod.position.y = -0.3;
  fixture.add(dropRod);

  const brassCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 0.09, 18), warmBrass);
  brassCollar.position.y = -0.58;
  fixture.add(brassCollar);

  // Warm frosted-opal glowing central globe!
  const globeMat = new THREE.MeshStandardMaterial({
    color: 0xfff7e6,
    emissive: 0xffc875,
    emissiveIntensity: 2.2,
    roughness: 0.22,
    metalness: 0.0,
  });
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 18), globeMat);
  globe.position.y = -0.78;
  fixture.add(globe);

  // PRIMARY CENTRAL WARM PENDANT POINT LIGHT radiating 360° from the visible central pendant globe!
  // Keeps soft omni ceiling/wall bounce while delegating shadow-map projection to centralSpot below
  // (eliminating 6 cubemap shadow passes & heavy PointLight shadow shader compilation on cold boot).
  const centerWarm = new THREE.PointLight(0xffcb82, 18.5, 18.0, 1.38);
  centerWarm.position.set(0.06, 3.88, 0.35);
  centerWarm.castShadow = false;
  scene.add(centerWarm);

  // FOCUSED CENTRAL DOWNWARD WARM KEY SPOTLIGHT for crisp, tangible shadows across all benches & 3D artifacts!
  const centralSpot = new THREE.SpotLight(0xffdca8, 25.5, 18.5, Math.PI * 0.49, 0.62, 1.25);
  centralSpot.position.set(0.06, 3.92, 0.65);
  centralSpot.target.position.set(0.06, 0.72, -1.25);
  centralSpot.castShadow = true;
  centralSpot.shadow.mapSize.set(1024, 1024);
  centralSpot.shadow.camera.near = 0.8;
  centralSpot.shadow.camera.far = 16.0;
  centralSpot.shadow.bias = -0.00035;
  centralSpot.shadow.normalBias = 0.024;
  scene.add(centralSpot);
  scene.add(centralSpot.target);

  // Gentle cool dusk-blue fill from front-right so shadow troughs have rich cinematic contrast (never muddy)
  const coolFill = new THREE.DirectionalLight(0x93c5fd, 0.24);
  coolFill.position.set(6.5, 4.0, 7.5);
  scene.add(coolFill);
}

/* ============================================================================
 * Shared Architectural Lighting Rig: Soft Skylight Daylight + Diagonal Shadows
 * ========================================================================== */
export function setupDaylightArchitectureRig(
  scene: THREE.Scene,
  skyBgHex = 0x9aa5b4,
  warmTone = false
) {
  scene.background = new THREE.Color(skyBgHex);
  scene.fog = new THREE.Fog(skyBgHex, 18, 42);

  // Soft architectural skylight fill + floor bounce
  const hemi = new THREE.HemisphereLight(
    warmTone ? 0xfff8ed : 0xf1f5f9,
    warmTone ? 0x9d8a74 : 0x7b8798,
    1.18
  );
  scene.add(hemi);

  // Primary Angled Daylight Sunbeam casting soft diagonal shadows across walls & floor!
  const sun = new THREE.DirectionalLight(warmTone ? 0xfff3de : 0xffffff, 1.95);
  sun.position.set(-7.5, 11.5, 6.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 32;
  sun.shadow.camera.left = -10.5;
  sun.shadow.camera.right = 10.5;
  sun.shadow.camera.top = 8.5;
  sun.shadow.camera.bottom = -6.5;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  // Cool sky counter-fill from opposite side so shadows stay architectural, never pitch black
  const fill = new THREE.DirectionalLight(0xdbeafe, 0.55);
  fill.position.set(8, 5, 6);
  scene.add(fill);

  // Overhead skylight shadow-casting slats (creates those gorgeous diagonal sunbeam bands on the walls!)
  const slatMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  for (let i = -4; i <= 4; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 14), slatMat);
    slat.position.set(i * 2.15, 7.2, 0);
    slat.rotation.y = 0.25;
    slat.castShadow = true;
    slat.visible = true;
    scene.add(slat);
  }
}

/* ============================================================================
 * Sculpted Architectural Indoor Trees (Crimson Japanese Maple OR Emerald Ficus)
 * ========================================================================== */
export function buildIndoorTree(
  arch: ArchMaterials,
  variant: 'maple-crimson' | 'ficus-emerald'
): THREE.Group {
  const tree = new THREE.Group();

  // Matte architectural square planter + dark soil + shadow casting
  const planter = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.78, 1.18, 3, 0.04), arch.planterMat);
  planter.position.y = 0.39;
  planter.castShadow = true;
  planter.receiveShadow = true;
  tree.add(planter);

  const rim = new THREE.Mesh(new RoundedBoxGeometry(1.24, 0.06, 1.24, 2, 0.02), arch.concreteLight);
  rim.position.y = 0.79;
  tree.add(rim);

  const soil = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.04, 1.06),
    new THREE.MeshStandardMaterial({ color: 0x3b2f26, roughness: 0.95 })
  );
  soil.position.y = 0.77;
  tree.add(soil);

  // Organic curved woody trunk + 4 reaching branches
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c3d28, roughness: 0.88 });
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.76, 0),
    new THREE.Vector3(-0.08, 1.38, 0.04),
    new THREE.Vector3(0.06, 2.02, -0.04),
    new THREE.Vector3(-0.02, 2.52, 0.02),
  ]);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 14, 0.072, 8, false), barkMat);
  trunk.castShadow = true;
  tree.add(trunk);

  const branchSpecs: [number, number, number, number, number, number][] = [
    [-0.04, 1.62, 0.02, -0.62, 2.24, 0.22],
    [0.04, 1.78, -0.02, 0.64, 2.38, -0.18],
    [-0.02, 2.04, 0.02, -0.45, 2.68, -0.36],
    [0.03, 2.18, 0.0, 0.42, 2.78, 0.34],
  ];
  branchSpecs.forEach(([x0, y0, z0, x1, y1, z1]) => {
    const bc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x0, y0, z0),
      new THREE.Vector3((x0 + x1) * 0.5, (y0 + y1) * 0.54, (z0 + z1) * 0.5),
      new THREE.Vector3(x1, y1, z1),
    ]);
    const bMesh = new THREE.Mesh(new THREE.TubeGeometry(bc, 8, 0.032, 6, false), barkMat);
    bMesh.castShadow = true;
    tree.add(bMesh);
  });

  // Layered Foliage Clusters (warm crimson-scarlet Japanese maple OR lush emerald ficus)
  const palette =
    variant === 'maple-crimson'
      ? [0xb91c1c, 0xdc2626, 0x991b1b, 0xea580c]
      : [0x15803d, 0x16a34a, 0x166534, 0x22c55e];
  const leafMats = palette.map(
    (col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.65, metalness: 0.04 })
  );
  const leafGeo = new THREE.DodecahedronGeometry(0.18, 0);

  const clusterCenters: [number, number, number, number][] = [
    [-0.64, 2.28, 0.24, 1.0],
    [-0.42, 2.48, 0.16, 0.9],
    [0.64, 2.42, -0.18, 1.05],
    [0.44, 2.62, -0.12, 0.88],
    [-0.44, 2.72, -0.34, 0.92],
    [0.42, 2.82, 0.32, 0.95],
    [0.0, 2.86, 0.04, 1.15],
    [-0.18, 2.58, 0.38, 0.82],
    [0.22, 2.52, -0.36, 0.84],
    [0.0, 2.38, 0.0, 0.95],
  ];

  clusterCenters.forEach(([cx, cy, cz, sc], idx) => {
    for (let k = 0; k < 3; k++) {
      const ang = (idx * 1.7 + k * 2.1) % (Math.PI * 2);
      const puff = new THREE.Mesh(leafGeo, leafMats[(idx + k) % leafMats.length]);
      puff.position.set(
        cx + Math.cos(ang) * 0.15,
        cy + (k - 1) * 0.09,
        cz + Math.sin(ang) * 0.15
      );
      puff.scale.set(sc * (0.85 + k * 0.12), sc * 0.62, sc * (0.85 + (2 - k) * 0.1));
      puff.rotation.set(k * 0.5, ang, idx * 0.3);
      puff.castShadow = true;
      tree.add(puff);
    }
  });

  return tree;
}

/* ============================================================================
 * Overhead Industrial Ceiling Truss + Cylindrical Brushed HVAC Ducts
 * ========================================================================== */
export function buildCeilingArchitecture(arch: ArchMaterials, yBase = 4.95): THREE.Group {
  const g = new THREE.Group();

  // Horizontal Space-Frame Steel Trusses
  [-0.25, 0.35].forEach((tz) => {
    [yBase, yBase + 0.42].forEach((ty) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.055, 0.055), arch.blackSteel);
      rail.position.set(0, ty, tz);
      g.add(rail);
    });
    for (let x = -8.2; x <= 8.2; x += 0.82) {
      const vStrut = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.42, 0.032), arch.blackSteel);
      vStrut.position.set(x, yBase + 0.21, tz);
      g.add(vStrut);

      const dStrut = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.88, 0.026), arch.blackSteel);
      dStrut.position.set(x + 0.41, yBase + 0.21, tz);
      dStrut.rotation.z = Math.PI / 2.9;
      g.add(dStrut);
    }
  });

  // Symmetrical Brushed Aluminum Cylindrical HVAC Ducts running into the depth
  [-5.2, 5.2].forEach((dx) => {
    const duct = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 8.5, 24), arch.brushedAlu);
    duct.rotation.x = Math.PI / 2;
    duct.position.set(dx, yBase + 0.34, 1.8);
    g.add(duct);

    // Dark mounting strap collars around duct
    [-0.5, 1.5, 3.5].forEach((sz) => {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.02, 8, 24), arch.blackSteel);
      band.position.set(dx, yBase + 0.34, sz);
      g.add(band);
    });
  });

  return g;
}

/* ============================================================================
 * Framed Wall Blueprint Print + Gallery Bench
 * ========================================================================== */
export function buildFramedBlueprint(
  kind: 'pcb' | 'rf' | 'iot' | 'ai',
  arch: ArchMaterials,
  w = 0.62,
  h = 0.82
): THREE.Group {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new RoundedBoxGeometry(w + 0.06, h + 0.06, 0.04, 2, 0.008), arch.blackSteel);
  frame.castShadow = true;
  g.add(frame);

  const print = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: makeBlueprintPrintTexture(kind) })
  );
  print.position.z = 0.022;
  g.add(print);
  return g;
}

export function buildOakGalleryBench(arch: ArchMaterials): THREE.Group {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new RoundedBoxGeometry(1.75, 0.09, 0.56, 2, 0.015), arch.oakWood);
  top.position.y = 0.44;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  [-0.68, 0.68].forEach((lx) => {
    const leg = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.42, 0.48, 2, 0.01), arch.blackSteel);
    leg.position.set(lx, 0.21, 0);
    leg.castShadow = true;
    g.add(leg);
  });
  return g;
}

/* ============================================================================
 * Factory for Scaled Real Project 3D Artifacts (reuses our bespoke models!)
 * ========================================================================== */
export type ArtifactKey =
  | 'pcb-bio'
  | 'thermal'
  | 'pinball'
  | 'bath'
  | 'rafale'
  | 'hb9cv'
  | 'sdr'
  | 'aquastat'
  | 'sumo'
  | 'kart'
  | 'solar-gpu'
  | 'ai-neurons'
  | 'cloud-stack';

export function buildMiniatureArtifact(
  key: ArtifactKey,
  accentHex: number,
  scale: number
): { group: THREE.Group; update: (elapsed: number) => void } {
  const m: StudioMaterials = createStudioMaterials(accentHex);
  let built: { group: THREE.Group; update: (elapsed: number) => void };
  switch (key) {
    case 'pcb-bio':
      built = buildBioelectronicPcbModel(m);
      break;
    case 'thermal':
      built = buildThermalChamberModel(m);
      break;
    case 'pinball':
      built = buildPinballBenchModel(m);
      break;
    case 'bath':
      built = buildBathThermometerModel(m);
      break;
    case 'rafale':
      built = buildRafaleSlrModel(m);
      break;
    case 'hb9cv':
      built = buildHb9cvAntennaModel(m);
      break;
    case 'sdr':
      built = buildSdrGravesModel(m);
      break;
    case 'aquastat':
      built = buildAquaStatCabinetModel(m);
      break;
    case 'sumo':
      built = buildSumoRobotModel(m);
      break;
    case 'kart':
      built = buildPropellerKartModel(m);
      break;
    case 'solar-gpu':
      built = buildSolarGpuControlModel(m);
      break;
    case 'ai-neurons':
      built = buildAiVisionPipelineModel(m);
      break;
    case 'cloud-stack':
    default:
      built = buildCloudStackModel(m);
      break;
  }
  // L'atelier a son propre éclairage : une lampe de plus par maquette alourdirait tous ses shaders
  const lights: THREE.Light[] = [];
  built.group.traverse((o) => {
    if (o instanceof THREE.Light) lights.push(o);
  });
  lights.forEach((l) => l.removeFromParent());
  built.group.scale.setScalar(scale);
  return built;
}

export function buildHeaderPlaque(num: string, title: string, accentStr: string): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 88;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, c.width, c.height);

  // Crisp top color bar
  ctx.fillStyle = accentStr;
  ctx.fillRect(0, 0, c.width, 12);

  // High-contrast crisp border
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 12, c.width - 4, c.height - 14);

  // Bold high-contrast typography (ultra crisp against light walls!)
  ctx.fillStyle = '#090D14';
  ctx.font = 'bold 30px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${num} · ${title}`, c.width / 2, 53);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  return new THREE.Mesh(
    new THREE.PlaneGeometry(1.82, 0.31),
    new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
  );
}

export function buildStanchionCardTexture(num: string, title: string, accentStr: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 336;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = accentStr;
  ctx.fillRect(22, 26, 48, 8);

  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 46px "JetBrains Mono", monospace';
  ctx.fillText(num, 22, 92);

  ctx.font = 'bold 22px "JetBrains Mono", monospace';
  ctx.fillStyle = '#334155';
  ctx.fillText(title, 22, 146);

  // Decorative miniature technical lines
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(22, 184, 180, 6);
  ctx.fillRect(22, 206, 145, 6);
  ctx.fillRect(22, 228, 162, 6);
  ctx.fillRect(22, 268, 96, 6);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

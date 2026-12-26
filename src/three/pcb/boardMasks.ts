import * as THREE from 'three';
import type { BoardData, InnerData, Outline, Strokes } from './boardData';

/**
 * Dessins de la carte, tracés à l'ouverture de la page à la définition utile pour l'écran.
 * Chaque canal de couleur porte une couche : trois textures suffisent pour les quatre cuivres,
 * les perçages, les ouvertures du vernis et la sérigraphie, toujours parfaitement superposés.
 *
 *  copper : rouge F.Cu, vert In1.Cu, bleu In2.Cu
 *  bottom : rouge B.Cu, vert perçages, bleu sérigraphie du dessous
 *  finish : rouge pastilles du dessus, vert sérigraphie du dessus, bleu pastilles du dessous
 */
export interface BoardMasks {
  copper: THREE.CanvasTexture;
  bottom: THREE.CanvasTexture;
  finish: THREE.CanvasTexture;
  /** Ajoute les couches internes et celle du dessous ; à dérouler avec `runSteps`. */
  addInner: (inner: InnerData) => Generator<void, void>;
}

const RED = '#ff0000';
const GREEN = '#00ff00';
const BLUE = '#0000ff';

type Ctx = CanvasRenderingContext2D;

function makeCanvas(w: number, h: number, pxPerUnit: number): Ctx {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  // En mémoire centrale : ces dessins sont faits une fois puis envoyés à la carte graphique
  const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: true })!;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  ctx.scale(pxPerUnit, pxPerUnit);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Chaque couche s'ajoute dans son canal sans toucher aux deux autres
  ctx.globalCompositeOperation = 'lighter';
  return ctx;
}

function tracePath(ctx: Ctx, o: Outline): void {
  if (o.length === 3) {
    ctx.moveTo(o[0] + o[2], o[1]);
    ctx.arc(o[0], o[1], o[2], 0, Math.PI * 2);
    return;
  }
  let x = o[0];
  let y = o[1];
  ctx.moveTo(x, y);
  for (let i = 2; i < o.length; i += 2) {
    x += o[i];
    y += o[i + 1];
    ctx.lineTo(x, y);
  }
}

function strokeAll(ctx: Ctx, color: string, strokes: Strokes, minWidth = 0): void {
  ctx.strokeStyle = color;
  for (const [width, lines] of strokes) {
    ctx.lineWidth = Math.max(width, minWidth);
    ctx.beginPath();
    for (const line of lines) tracePath(ctx, line);
    ctx.stroke();
  }
}

function disc(ctx: Ctx, x: number, y: number, diameter: number): void {
  ctx.moveTo(x + diameter / 2, y);
  ctx.arc(x, y, diameter / 2, 0, Math.PI * 2);
}

function toTexture(ctx: Ctx, anisotropy: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(ctx.canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = false;
  tex.anisotropy = anisotropy;
  return tex;
}

/** Rend la main entre deux couches : à dérouler avec `runSteps`. */
export function* drawBoardMasks(
  data: BoardData,
  pxPerMm: number,
  anisotropy: number
): Generator<void, BoardMasks> {
  const [W, H] = data.size;
  const k = pxPerMm / 100;
  const w = Math.round(W * k);
  const h = Math.round(H * k);

  const plated = (ctx: Ctx, color: string, grow = 0) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const [x, y, pw, ph, , round] of data.through) {
      if (round) disc(ctx, x, y, pw + grow);
      else ctx.rect(x - pw / 2, y - ph / 2, pw, ph);
    }
    for (const [x, y, ring] of data.holes) if (ring) disc(ctx, x, y, ring);
    ctx.fill();
  };
  const viaRings = (ctx: Ctx, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const [x, y, ring] of data.vias) disc(ctx, x, y, ring);
    ctx.fill();
  };
  const pads = (ctx: Ctx, color: string, side: 0 | 1) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const [x, y, pw, ph] of data.smd[side]) ctx.rect(x - pw / 2, y - ph / 2, pw, ph);
    ctx.fill();
  };
  /** Le perçage d'un via retire le cuivre, dans le seul canal demandé. */
  const drillVias = (ctx: Ctx, keep: string) => {
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = keep;
    ctx.beginPath();
    for (const [x, y, , drill] of data.vias) disc(ctx, x, y, drill);
    ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
  };

  const copper = makeCanvas(w, h, k);
  strokeAll(copper, RED, data.tracks);
  for (const color of [RED, GREEN, BLUE]) {
    plated(copper, color);
    viaRings(copper, color);
  }
  pads(copper, RED, 0);
  drillVias(copper, '#000');
  const copperTex = toTexture(copper, anisotropy);
  yield;

  const bottom = makeCanvas(w, h, k);
  plated(bottom, RED);
  viaRings(bottom, RED);
  pads(bottom, RED, 1);
  drillVias(bottom, '#00ffff');
  bottom.fillStyle = GREEN;
  bottom.beginPath();
  for (const [x, y, , , drill] of data.through) disc(bottom, x, y, drill);
  for (const [x, y, , drill] of data.holes) disc(bottom, x, y, drill);
  bottom.fill();
  const bottomTex = toTexture(bottom, anisotropy);
  yield;

  const finish = makeCanvas(w, h, k);
  pads(finish, RED, 0);
  plated(finish, RED);
  pads(finish, BLUE, 1);
  plated(finish, BLUE);
  yield;
  strokeAll(finish, GREEN, data.silk, 14);

  function* addInner(inner: InnerData): Generator<void, void> {
    for (const [i, color] of [GREEN, BLUE].entries()) {
      strokeAll(copper, color, inner.tracks[i]);
      copper.fillStyle = color;
      for (const outline of inner.planes[i]) {
        copper.beginPath();
        for (const contour of outline) {
          tracePath(copper, contour);
          copper.closePath();
        }
        copper.fill('evenodd');
      }
      yield;
    }
    drillVias(copper, '#000');
    copperTex.needsUpdate = true;
    strokeAll(bottom, RED, inner.tracks[2]);
    drillVias(bottom, '#00ffff');
    strokeAll(bottom, BLUE, inner.silk, 14);
    bottomTex.needsUpdate = true;
  }

  return { copper: copperTex, bottom: bottomTex, finish: toTexture(finish, anisotropy), addInner };
}

export interface FaceLook {
  /** Quel canal lire : vecteurs (rouge, vert, bleu) à zéro sauf un */
  copperFrom: 'F' | 'In1' | 'In2' | 'B' | 'none';
  /** Face extérieure : vernis noir, sérigraphie et pastilles dorées */
  varnish?: 'top' | 'bottom';
  /** Couleur entre les cuivres, et son opacité */
  base: number;
  baseOpacity: number;
  baseRoughness: number;
  copper: THREE.Color;
  side?: THREE.Side;
}

const NONE = new THREE.Vector3();
const R = new THREE.Vector3(1, 0, 0);
const G = new THREE.Vector3(0, 1, 0);
const B = new THREE.Vector3(0, 0, 1);

/** Un seul programme graphique pour toutes les faces ; seuls ses réglages changent. */
export function makeFaceMaterial(masks: BoardMasks, look: FaceLook): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.4,
    transparent: true,
    side: look.side ?? THREE.FrontSide,
  });
  const uniforms = {
    uCopperTex: { value: masks.copper },
    uBottomTex: { value: masks.bottom },
    uFinishTex: { value: masks.finish },
    uCuA: { value: { F: R, In1: G, In2: B, B: NONE, none: NONE }[look.copperFrom] },
    uCuB: { value: look.copperFrom === 'B' ? 1 : 0 },
    uSilk: { value: new THREE.Vector2(look.varnish === 'top' ? 1 : 0, look.varnish === 'bottom' ? 1 : 0) },
    uOpen: { value: look.varnish === 'top' ? R : look.varnish === 'bottom' ? B : NONE },
    uVarnish: { value: look.varnish ? 1 : 0 },
    uBase: { value: new THREE.Color(look.base) },
    uBaseAlpha: { value: look.baseOpacity },
    uBaseRough: { value: look.baseRoughness },
    uCopper: { value: look.copper },
  };
  mat.customProgramCacheKey = () => 'meanano-face';
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vBoardUv;\nvarying vec3 vAxisX, vAxisZ;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBoardUv = uv;\nvAxisX = normalMatrix * vec3(1.0, 0.0, 0.0);\nvAxisZ = normalMatrix * vec3(0.0, 0.0, 1.0);');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec2 vBoardUv;
        uniform sampler2D uCopperTex, uBottomTex, uFinishTex;
        uniform vec3 uCuA, uOpen, uBase, uCopper;
        uniform vec2 uSilk;
        uniform float uCuB, uVarnish, uBaseAlpha, uBaseRough;
        float faceMetal, faceRough;
        varying vec3 vAxisX, vAxisZ;
        float copperAt(vec2 p) { return dot(texture2D(uCopperTex, p).rgb, uCuA) + texture2D(uBottomTex, p).r * uCuB; }`
      )
      .replace(
        '#include <map_fragment>',
        `vec3 cuTex = texture2D(uCopperTex, vBoardUv).rgb;
        vec3 boTex = texture2D(uBottomTex, vBoardUv).rgb;
        vec3 fiTex = texture2D(uFinishTex, vBoardUv).rgb;
        float cu = clamp(dot(cuTex, uCuA) + boTex.r * uCuB, 0.0, 1.0);
        float open = dot(fiTex, uOpen);
        float silk = (fiTex.g * uSilk.x + boTex.b * uSilk.y) * (1.0 - open);
        float bare = mix(cu, open, uVarnish);
        // Sous le vernis noir, le cuivre se devine : un peu plus clair et en léger relief
        vec3 ground = mix(uBase, uBase * 2.0 + vec3(0.034, 0.036, 0.041), cu * uVarnish);
        diffuseColor.rgb = mix(mix(ground, vec3(0.7, 0.72, 0.72), silk), uCopper, bare);
        diffuseColor.a = mix(uBaseAlpha, 1.0, max(bare, uVarnish)) * (1.0 - smoothstep(0.35, 0.65, boTex.g));
        if (diffuseColor.a < 0.02) discard;
        faceMetal = bare;
        faceRough = mix(mix(uBaseRough, 0.62, silk), 0.3 - 0.06 * (1.0 - uVarnish), bare);`
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = faceRough;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = faceMetal;')
      // Le vernis et la résine brillent peu : sinon le noir vire au gris vu de dessus
      .replace(
        '#include <lights_physical_fragment>',
        `#include <lights_physical_fragment>
        float dull = mix(mix(0.1, 0.4, uVarnish), 1.0, faceMetal);
        material.specularColor *= dull;
        material.specularColorBlended *= dull;
        material.specularF90 *= dull;`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        if (uVarnish > 0.5) {
          // Le vernis épouse les pistes : pente du cuivre entre deux points voisins
          vec2 step = 0.7 / vec2(textureSize(uCopperTex, 0));
          float here = copperAt(vBoardUv);
          vec2 slope = vec2(copperAt(vBoardUv + vec2(step.x, 0.0)), copperAt(vBoardUv + vec2(0.0, step.y))) - here;
          normal = normalize(normal - 0.55 * (slope.x * normalize(vAxisX) + slope.y * normalize(vAxisZ)));
        }`
      );
  };
  return mat;
}

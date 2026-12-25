import * as THREE from 'three';
import { createPersistentStage, type PersistentStage } from './stageCache';
import { createStudioMaterials } from './proceduralKit';
import { bakeStatic } from './staticBake';
import {
  buildPinballBenchModel,
  buildThermalChamberModel,
  type ProceduralArtifact,
} from '../models/hardwareModels';
import {
  buildAquaStatCabinetModel,
  buildHb9cvAntennaModel,
  buildLoRaStationModel,
  buildSdrGravesModel,
} from '../models/rfAndIotModels';
import { buildAiVisionPipelineModel, buildCloudStackModel } from '../models/aiAndCloudModels';
import {
  buildBathThermometerModel,
  buildRafaleSlrModel,
  buildSolarGpuControlModel,
} from '../models/specialtyModels';
import {
  buildMarketTickerModel,
  buildVnaAnalyzerModel,
  buildWifiCsiRadarModel,
} from '../models/expansionModels';
import { buildBioelectronicPcbModel, buildJrcBoardModel } from '../models/boardModels';
import { buildPropellerKartModel, buildSumoRobotModel } from '../models/raceModels';
import {
  buildGameAgentsModel,
  buildPirateDiceModel,
  buildRealEstateModel,
} from '../models/softwareModels';
import type { Model3DKind } from '../../content/projects/schema';

export interface CachedWorkbench {
  stage: PersistentStage;
  turntable: THREE.Group;
  artifactSlot: THREE.Group;
  rimLight: THREE.PointLight;
  glowRingMat: THREE.MeshBasicMaterial;
  models: Map<string, ProceduralArtifact>;
  compiledKeys: Set<string>;
}

/**
 * Single persistent WebGL Workbench stage + in-memory Map of every built 3D project model.
 * Switching projects inside a Pole room or opening a Case Study swaps ONLY the cached Group (<1ms),
 * without detaching the canvas, recreating WebGL contexts, rebuilding PMREM, or recompiling shaders.
 */
let cachedWorkbench: CachedWorkbench | null = null;
let stageWarmed = false;
let stageWarmPromise: Promise<void> | null = null;
const inFlightModels = new Map<string, Promise<void>>();

export function modelCacheKey(kind: Model3DKind, accentHex: string): string {
  return `${kind}:${accentHex.toLowerCase()}`;
}

export function isWorkbenchCached(): boolean {
  return cachedWorkbench !== null;
}

export function isWorkbenchModelCached(kind: Model3DKind, accentHex: string): boolean {
  return Boolean(cachedWorkbench && cachedWorkbench.models.has(modelCacheKey(kind, accentHex)));
}

export function isWorkbenchModelCompiled(kind: Model3DKind, accentHex: string): boolean {
  return Boolean(cachedWorkbench && cachedWorkbench.compiledKeys.has(modelCacheKey(kind, accentHex)));
}

/** L'antenne est longue et fine : agrandie ici seulement, sa taille dans l'atelier ne change pas. */
function enlarge(artifact: ProceduralArtifact, factor: number): ProceduralArtifact {
  artifact.group.scale.setScalar(factor);
  return artifact;
}

function buildDetailedArtifact(kind: Model3DKind, accentNum: number): ProceduralArtifact {
  const m = createStudioMaterials(accentNum);
  switch (kind) {
    case 'pcb-bio':
      return buildBioelectronicPcbModel(m);
    case 'thermal-chamber':
      return buildThermalChamberModel(m);
    case 'pcb-jrc':
      return buildJrcBoardModel(m);
    case 'antenna-rf':
      return enlarge(buildHb9cvAntennaModel(m), 1.2);
    case 'sdr-radar':
      return buildSdrGravesModel(m);
    case 'wifi-csi':
      return buildWifiCsiRadarModel(m);
    case 'vna-analyzer':
      return buildVnaAnalyzerModel(m);
    case 'iot-aquastat':
      return buildAquaStatCabinetModel(m);
    case 'iot-lora':
      return buildLoRaStationModel(m);
    case 'robotics':
      return buildSumoRobotModel(m);
    case 'propeller-kart':
      return buildPropellerKartModel(m);
    case 'solar-gpu':
      return buildSolarGpuControlModel(m);
    case 'electromech':
      return buildPinballBenchModel(m);
    case 'bath-thermometer':
      return buildBathThermometerModel(m);
    case 'rafale-slr':
      return buildRafaleSlrModel(m);
    case 'ai-vision':
      return buildAiVisionPipelineModel(m);
    case 'pirate-dice':
      return buildPirateDiceModel(m);
    case 'game-agents':
      return buildGameAgentsModel(m);
    case 'real-estate':
      return buildRealEstateModel(m);
    case 'market-ticker':
      return buildMarketTickerModel(m);
    case 'cloud-fullstack':
    default:
      return buildCloudStackModel(m);
  }
}

export function getOrCreateWorkbench(): CachedWorkbench {
  if (cachedWorkbench) return cachedWorkbench;

  const stage = createPersistentStage({
    alpha: true,
    fov: 34,
    cameraPosition: [0, 2.35, 5.1],
    lookAt: [0, 0.72, 0],
    enableEnv: true,
    enableShadows: true,
    onContextLost: () => {
      cachedWorkbench = null;
      stageWarmed = false;
      stageWarmPromise = null;
      inFlightModels.clear();
    },
  });

  const { scene } = stage;

  // 3-Point Studio Photography Lighting + Real Soft Shadows
  // Ambiance modérée : au-delà, les teintes claires (bois, plastique, papier) virent au blanc
  scene.environmentIntensity = 0.5;
  scene.add(new THREE.HemisphereLight(0xf1f5f9, 0x090d14, 0.4));

  const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.9);
  keyLight.position.set(4.5, 8.0, 5.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.camera.left = -3.2;
  keyLight.shadow.camera.right = 3.2;
  keyLight.shadow.camera.top = 3.2;
  keyLight.shadow.camera.bottom = -3.2;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.6);
  fillLight.position.set(-5, 3.2, 3.5);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0x10b981, 3.2, 12);
  rimLight.position.set(-2.8, 3.2, -3.2);
  scene.add(rimLight);

  const warmRim = new THREE.PointLight(0xf59e0b, 1.8, 10);
  warmRim.position.set(3.2, 2.0, -2.6);
  scene.add(warmRim);

  // Calibrated Dual-Tier Machined Anodized Turntable Pedestal
  const turntable = new THREE.Group();
  scene.add(turntable);

  const lowerBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.94, 2.06, 0.14, 64),
    new THREE.MeshStandardMaterial({ color: 0x0e141c, roughness: 0.42, metalness: 0.65 })
  );
  lowerBase.position.y = -0.06;
  lowerBase.receiveShadow = true;
  turntable.add(lowerBase);

  const upperPlinth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.78, 1.86, 0.12, 64),
    new THREE.MeshStandardMaterial({ color: 0x161f2b, roughness: 0.36, metalness: 0.58 })
  );
  upperPlinth.position.y = 0.05;
  upperPlinth.receiveShadow = true;
  turntable.add(upperPlinth);

  const glowRingMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
  const glowRing = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.016, 12, 72), glowRingMat);
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.y = 0.11;
  turntable.add(glowRing);

  const tickMatMajor = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });
  const tickMatMinor = new THREE.MeshBasicMaterial({ color: 0x334155 });
  const tickGeoMajor = new THREE.BoxGeometry(0.025, 0.008, 0.16);
  const tickGeoMinor = new THREE.BoxGeometry(0.014, 0.008, 0.08);
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const isMajor = i % 9 === 0;
    const tick = new THREE.Mesh(
      isMajor ? tickGeoMajor : tickGeoMinor,
      isMajor ? tickMatMajor : tickMatMinor
    );
    tick.position.set(Math.cos(a) * 1.62, 0.114, Math.sin(a) * 1.62);
    tick.rotation.y = -a;
    turntable.add(tick);
  }

  const artifactSlot = new THREE.Group();
  turntable.add(artifactSlot);

  cachedWorkbench = {
    stage,
    turntable,
    artifactSlot,
    rimLight,
    glowRingMat,
    models: new Map(),
    compiledKeys: new Set(),
  };
  return cachedWorkbench;
}

export function getOrBuildArtifact(
  wb: CachedWorkbench,
  kind: Model3DKind,
  accentHex: string
): ProceduralArtifact {
  const key = modelCacheKey(kind, accentHex);
  const hit = wb.models.get(key);
  if (hit) return hit;

  const accentNum = new THREE.Color(accentHex).getHex();
  const built = buildDetailedArtifact(kind, accentNum);
  bakeStatic(built.group, built.update);
  wb.models.set(key, built);
  return built;
}

/**
 * Pre-creates the single persistent Workbench WebGLRenderer + PMREM + Turntable
 * and compiles base lighting/turntable shaders offscreen.
 */
export function warmWorkbenchStage(): Promise<void> {
  if (stageWarmed && cachedWorkbench) return Promise.resolve();
  if (stageWarmPromise) return stageWarmPromise;

  stageWarmPromise = (async () => {
    try {
      const wb = getOrCreateWorkbench();
      await wb.stage.warmUp(480, 360);
      if (cachedWorkbench) {
        stageWarmed = true;
      }
    } catch {
      // Ignore background warmup failures
    } finally {
      stageWarmPromise = null;
    }
  })();

  return stageWarmPromise;
}

/**
 * Builds a project's 3D artifact into RAM and uploads its textures + compiles shaders
 * asynchronously against the Workbench stage WITHOUT touching the currently visible slot.
 */
export function warmWorkbenchModel(kind: Model3DKind, accentHex: string): Promise<void> {
  const key = modelCacheKey(kind, accentHex);
  if (cachedWorkbench && cachedWorkbench.compiledKeys.has(key)) {
    return Promise.resolve();
  }
  const existing = inFlightModels.get(key);
  if (existing) return existing;

  const task = (async () => {
    try {
      const wb = getOrCreateWorkbench();
      const artifact = getOrBuildArtifact(wb, kind, accentHex);
      await wb.stage.warmObject(artifact.group);
      wb.compiledKeys.add(key);
    } catch {
      // Ignore background warmup failures
    } finally {
      inFlightModels.delete(key);
    }
  })();

  inFlightModels.set(key, task);
  return task;
}

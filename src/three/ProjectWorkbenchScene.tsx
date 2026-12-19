import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { createPersistentStage, type PersistentStage } from './core/stageCache';
import { createStudioMaterials } from './core/proceduralKit';
import {
  buildBioelectronicPcbModel,
  buildJrcBoardModel,
  buildPinballBenchModel,
  buildThermalChamberModel,
  type ProceduralArtifact,
} from './models/hardwareModels';
import {
  buildAquaStatCabinetModel,
  buildHb9cvAntennaModel,
  buildLoRaStationModel,
  buildSdrGravesModel,
  buildSumoRobotModel,
} from './models/rfAndIotModels';
import { buildAiVisionPipelineModel, buildCloudStackModel } from './models/aiAndCloudModels';
import {
  buildBathThermometerModel,
  buildPropellerKartModel,
  buildRafaleSlrModel,
  buildSolarGpuControlModel,
} from './models/specialtyModels';
import {
  buildMarketTickerModel,
  buildRlGridModel,
  buildVnaAnalyzerModel,
  buildWifiCsiRadarModel,
} from './models/expansionModels';
import type { Model3DKind } from '../content/projects/schema';
import { useLanguage } from '../context/LanguageContext';
import { StageLoader } from '../components/ui/StageLoader';

interface ProjectWorkbenchSceneProps {
  modelKind: Model3DKind;
  accentHex?: string;
  label?: string;
  compact?: boolean;
  fullViewport?: boolean;
  /** Optional next project to silently pre-build in memory during idle frames */
  preloadNext?: { modelKind: Model3DKind; accentHex: string };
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
      return buildHb9cvAntennaModel(m);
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
    case 'rl-grid':
      return buildRlGridModel(m);
    case 'market-ticker':
      return buildMarketTickerModel(m);
    case 'cloud-fullstack':
    default:
      return buildCloudStackModel(m);
  }
}

interface CachedWorkbench {
  stage: PersistentStage;
  turntable: THREE.Group;
  artifactSlot: THREE.Group;
  rimLight: THREE.PointLight;
  glowRingMat: THREE.MeshBasicMaterial;
  models: Map<string, ProceduralArtifact>;
}

/**
 * Single persistent WebGL Workbench stage + in-memory Map of every built 3D project model.
 * Switching projects inside a Pole room or opening a Case Study swaps ONLY the cached Group (<2ms),
 * eliminating WebGL context recreation, PMREM cubemap rebuilds, and shader recompiles.
 */
let cachedWorkbench: CachedWorkbench | null = null;

function modelCacheKey(kind: Model3DKind, accentHex: string): string {
  return `${kind}:${accentHex.toLowerCase()}`;
}

function getOrCreateWorkbench(): CachedWorkbench {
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
    },
  });

  const { scene } = stage;

  // 3-Point Studio Photography Lighting + Real Soft Shadows
  scene.add(new THREE.HemisphereLight(0xf1f5f9, 0x090d14, 0.85));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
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
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.75);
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
  };
  return cachedWorkbench;
}

function getOrBuildArtifact(wb: CachedWorkbench, kind: Model3DKind, accentHex: string): ProceduralArtifact {
  const key = modelCacheKey(kind, accentHex);
  const hit = wb.models.get(key);
  if (hit) return hit;

  const accentNum = new THREE.Color(accentHex).getHex();
  const built = buildDetailedArtifact(kind, accentNum);
  wb.models.set(key, built);
  return built;
}

const ProjectWorkbenchScene: React.FC<ProjectWorkbenchSceneProps> = ({
  modelKind,
  accentHex = '#10B981',
  label,
  compact = false,
  fullViewport = false,
  preloadNext,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetCountRef = useRef(0);
  const fullViewportRef = useRef(fullViewport);
  const activeUpdateRef = useRef<(elapsed: number) => void>(() => {});
  const targetRef = useRef({ y: -0.38, x: 0.04, dist: 5.1, currentDist: 5.1 });

  const currentKey = modelCacheKey(modelKind, accentHex);
  const [readyKey, setReadyKey] = useState<string | null>(() =>
    cachedWorkbench && cachedWorkbench.models.has(currentKey) ? currentKey : null
  );
  const [webglFailed, setWebglFailed] = useState(false);
  const { t } = useLanguage();

  const isReady =
    readyKey === currentKey || Boolean(cachedWorkbench && cachedWorkbench.models.has(currentKey));

  useEffect(() => {
    fullViewportRef.current = fullViewport;
  }, [fullViewport]);

  // 1. Mount & attach the single persistent Workbench stage once per component lifecycle
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let bootRafId: number | null = null;
    let detachStage: (() => void) | null = null;
    let removeListeners: (() => void) | null = null;

    const mountStage = () => {
      if (cancelled) return;

      let wb: CachedWorkbench;
      try {
        wb = getOrCreateWorkbench();
      } catch {
        setWebglFailed(true);
        return;
      }

      const { stage, turntable } = wb;
      const { camera, renderer, isReducedMotion } = stage;

      let dragging = false;
      let prevX = 0;
      let prevY = 0;
      let lastReset = resetCountRef.current;

      const el = renderer.domElement;
      el.style.cursor = 'grab';
      el.style.touchAction = 'pan-y';

      const onDown = (e: PointerEvent) => {
        dragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        el.style.cursor = 'grabbing';
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        targetRef.current.y += dx * 0.0085;
        if (e.pointerType === 'mouse') {
          targetRef.current.x = Math.max(-0.32, Math.min(0.48, targetRef.current.x + dy * 0.005));
        }
      };
      const onUp = (e: PointerEvent) => {
        dragging = false;
        el.style.cursor = 'grab';
        try {
          el.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };
      const onWheel = (e: WheelEvent) => {
        if (!fullViewportRef.current && !e.ctrlKey) return;
        e.preventDefault();
        targetRef.current.dist = Math.max(3.1, Math.min(7.2, targetRef.current.dist + e.deltaY * 0.0032));
      };

      el.addEventListener('pointerdown', onDown);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onUp);
      el.addEventListener('wheel', onWheel, { passive: false });

      removeListeners = () => {
        el.removeEventListener('pointerdown', onDown);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointercancel', onUp);
        el.removeEventListener('wheel', onWheel);
      };

      // Mount active artifact before frame 0 render
      const accentColorNum = new THREE.Color(accentHex).getHex();
      wb.rimLight.color.setHex(accentColorNum);
      wb.glowRingMat.color.setHex(accentColorNum);
      const artifact = getOrBuildArtifact(wb, modelKind, accentHex);
      wb.artifactSlot.clear();
      wb.artifactSlot.add(artifact.group);
      activeUpdateRef.current = artifact.update;

      turntable.rotation.set(0.04, -0.38, 0);
      targetRef.current = { y: -0.38, x: 0.04, dist: 5.1, currentDist: 5.1 };

      detachStage = stage.attach(
        container,
        (dt, elapsed) => {
          if (resetCountRef.current !== lastReset) {
            lastReset = resetCountRef.current;
            targetRef.current.y = -0.38;
            targetRef.current.x = 0.04;
            targetRef.current.dist = 5.1;
          }
          if (!dragging && !isReducedMotion) {
            targetRef.current.y += dt * 0.22;
          }
          turntable.rotation.y += (targetRef.current.y - turntable.rotation.y) * Math.min(1, dt * 8);
          turntable.rotation.x += (targetRef.current.x - turntable.rotation.x) * Math.min(1, dt * 8);

          targetRef.current.currentDist +=
            (targetRef.current.dist - targetRef.current.currentDist) * Math.min(1, dt * 8);
          camera.position.set(0, targetRef.current.currentDist * 0.45, targetRef.current.currentDist);
          camera.lookAt(0, 0.72, 0);

          if (!isReducedMotion) {
            activeUpdateRef.current(elapsed);
          }
        },
        () => {
          if (!cancelled) {
            queueMicrotask(() => setReadyKey(modelCacheKey(modelKind, accentHex)));
          }
        }
      );
    };

    if (cachedWorkbench && cachedWorkbench.models.has(currentKey)) {
      // Warm cache hit: attach & swap immediately (<2ms)
      mountStage();
    } else {
      // Cold build: yield 1 frame so StageLoader visibly paints before Three.js builds geometry
      bootRafId = requestAnimationFrame(() => {
        bootRafId = requestAnimationFrame(mountStage);
      });
    }

    return () => {
      cancelled = true;
      if (bootRafId !== null) cancelAnimationFrame(bootRafId);
      removeListeners?.();
      detachStage?.();
    };
    // Re-attach cleanly when switching modelKind/accentHex (WebGL context & PMREM stay cached!)
  }, [modelKind, accentHex, currentKey]);

  // 2. Silently pre-build the next project's 3D model in memory during idle time
  useEffect(() => {
    if (!preloadNext || !isReady) return;
    const nextKind = preloadNext.modelKind;
    const nextAccent = preloadNext.accentHex;
    const timer = window.setTimeout(() => {
      if (!cachedWorkbench) return;
      const key = modelCacheKey(nextKind, nextAccent);
      if (!cachedWorkbench.models.has(key)) {
        try {
          getOrBuildArtifact(cachedWorkbench, nextKind, nextAccent);
        } catch {
          // ignore background prewarm failure
        }
      }
    }, 260);
    return () => window.clearTimeout(timer);
  }, [preloadNext, isReady]);

  if (webglFailed) {
    return (
      <div className="stage-grid-bg flex h-[300px] items-center justify-center rounded-xl border border-stage-border text-center font-mono text-xs text-[#9CA8B6]">
        {label || '3D Workbench'}
      </div>
    );
  }

  return (
    <div
      className={
        fullViewport
          ? 'stage-grid-bg relative h-full w-full overflow-hidden'
          : `stage-grid-bg relative w-full overflow-hidden rounded-xl border border-stage-border ${
              compact ? 'h-[340px] sm:h-[420px]' : 'h-[400px] sm:h-[480px]'
            }`
      }
    >
      <div ref={containerRef} className="h-full w-full" />

      {/* Crisp animated loading overlay on cold model build */}
      <StageLoader
        visible={!isReady}
        tone="dark"
        accentHex={accentHex}
        titleFr="Chargement du modèle 3D…"
        titleEn="Loading 3D model…"
        subtitleFr={label || 'Initialisation géométries PBR & textures'}
        subtitleEn={label || 'Initializing PBR geometries & textures'}
      />

      {!fullViewport && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex items-center justify-between gap-2 px-4">
          {label ? (
            <span className="truncate rounded-md border border-white/10 bg-[#0B0F14]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9CA8B6] backdrop-blur-sm">
              {label}
            </span>
          ) : (
            <span />
          )}

          <div className="pointer-events-auto flex items-center gap-2">
            <span className="hidden rounded-md border border-white/10 bg-[#0B0F14]/75 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9CA8B6] backdrop-blur-sm sm:inline-block">
              {t('Glisser · Orbite 360°', 'Drag · 360° Orbit')}
            </span>
            <button
              type="button"
              onClick={() => {
                resetCountRef.current += 1;
              }}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#0B0F14]/80 text-[#F4F3EE] backdrop-blur-sm transition-colors hover:border-[#10B981]"
              title={t('Réinitialiser la vue', 'Reset camera')}
              aria-label={t('Réinitialiser la vue', 'Reset camera')}
            >
              <RotateCcw size={12} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectWorkbenchScene;

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { createManagedRuntime } from './core/sceneRuntime';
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
  buildRepairBenchModel,
  buildRlGridModel,
  buildVnaAnalyzerModel,
  buildWifiCsiRadarModel,
} from './models/expansionModels';
import type { Model3DKind } from '../content/projects/schema';
import { useLanguage } from '../context/LanguageContext';

interface ProjectWorkbenchSceneProps {
  modelKind: Model3DKind;
  accentHex?: string;
  label?: string;
  compact?: boolean;
  fullViewport?: boolean;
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
    case 'repair-bench':
      return buildRepairBenchModel(m);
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

const ProjectWorkbenchScene: React.FC<ProjectWorkbenchSceneProps> = ({
  modelKind,
  accentHex = '#10B981',
  label,
  compact = false,
  fullViewport = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetCountRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let runtime: ReturnType<typeof createManagedRuntime>;
    try {
      runtime = createManagedRuntime({
        container,
        alpha: true,
        fov: 34,
        cameraPosition: [0, 2.35, 5.1],
        lookAt: [0, 0.72, 0],
        enableEnv: true,
        enableShadows: true,
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const { scene, camera, renderer, isReducedMotion } = runtime;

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

    const accentColorNum = new THREE.Color(accentHex).getHex();

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.75);
    fillLight.position.set(-5, 3.2, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(accentColorNum, 3.2, 12);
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

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.82, 0.016, 12, 72),
      new THREE.MeshBasicMaterial({ color: accentColorNum })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.11;
    turntable.add(glowRing);

    // Engraved degree calibration ticks around turntable rim
    const tickMatMajor = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });
    const tickMatMinor = new THREE.MeshBasicMaterial({ color: 0x334155 });
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const isMajor = i % 9 === 0;
      const tick = new THREE.Mesh(
        new THREE.BoxGeometry(isMajor ? 0.025 : 0.014, 0.008, isMajor ? 0.16 : 0.08),
        isMajor ? tickMatMajor : tickMatMinor
      );
      tick.position.set(Math.cos(a) * 1.62, 0.114, Math.sin(a) * 1.62);
      tick.rotation.y = -a;
      turntable.add(tick);
    }

    const { group: artifact, update } = buildDetailedArtifact(modelKind, accentColorNum);
    turntable.add(artifact);

    // Smooth Orbit Drag + Mouse-Wheel Camera Zoom
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetY = -0.38;
    let targetX = 0.04;
    let targetDist = 5.1;
    let currentDist = 5.1;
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
      targetY += dx * 0.0085;
      if (e.pointerType === 'mouse') {
        targetX = Math.max(-0.32, Math.min(0.48, targetX + dy * 0.005));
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
      // Allow zoom only inside fullViewport gallery or when holding ctrl/meta so page scrolling stays fluid
      if (!fullViewport && !e.ctrlKey) return;
      e.preventDefault();
      targetDist = Math.max(3.1, Math.min(7.2, targetDist + e.deltaY * 0.0032));
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('wheel', onWheel, { passive: false });

    runtime.start((dt, elapsed) => {
      if (resetCountRef.current !== lastReset) {
        lastReset = resetCountRef.current;
        targetY = -0.38;
        targetX = 0.04;
        targetDist = 5.1;
      }
      if (!dragging && !isReducedMotion) {
        targetY += dt * 0.22;
      }
      turntable.rotation.y += (targetY - turntable.rotation.y) * Math.min(1, dt * 8);
      turntable.rotation.x += (targetX - turntable.rotation.x) * Math.min(1, dt * 8);

      currentDist += (targetDist - currentDist) * Math.min(1, dt * 8);
      camera.position.set(0, currentDist * 0.45, currentDist);
      camera.lookAt(0, 0.72, 0);

      if (!isReducedMotion) {
        update(elapsed);
      }
    });

    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('wheel', onWheel);
      runtime.dispose();
    };
  }, [modelKind, accentHex, fullViewport]);

  if (webglFailed) {
    return (
      <div className="stage-grid-bg flex h-[300px] items-center justify-center rounded-xl border border-stage-border text-center font-mono text-xs text-[#9CA8B6]">
        {label || '3D Workbench'}
      </div>
    );
  }

  return (
    <div
      className={`stage-grid-bg relative w-full overflow-hidden ${
        fullViewport
          ? 'h-full'
          : `rounded-xl border border-stage-border ${
              compact ? 'h-[380px] sm:h-[460px]' : 'h-[380px] sm:h-[460px] lg:h-[520px]'
            }`
      }`}
    >
      <div ref={containerRef} className="h-full w-full" />

      {!fullViewport && (
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0B0F14]/82 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#D1D5DB] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentHex }} />
            {label || '3D Hardware Stage'}
          </span>

          <button
            type="button"
            onClick={() => {
              resetCountRef.current += 1;
            }}
            className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-[#0B0F14]/82 text-[#9CA8B6] backdrop-blur-sm transition-colors hover:border-white/30 hover:text-white"
            title={t('Réinitialiser l’angle', 'Reset angle')}
            aria-label={t('Réinitialiser l’angle', 'Reset angle')}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      )}

      {!fullViewport && (
        <div className="pointer-events-none absolute bottom-3 right-4 hidden font-mono text-[10px] uppercase tracking-widest text-[#9CA8B6]/80 sm:block">
          {t('Glisser pour inspecter en 3D', 'Drag to orbit 3D model')}
        </div>
      )}
    </div>
  );
};

export default ProjectWorkbenchScene;

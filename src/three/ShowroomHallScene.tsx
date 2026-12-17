import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { createManagedRuntime } from './core/sceneRuntime';
import {
  RoundedBoxGeometry,
  createStudioMaterials,
  makeLabelTexture,
} from './core/proceduralKit';
import { buildBioelectronicPcbModel } from './models/hardwareModels';
import { buildAquaStatCabinetModel, buildHb9cvAntennaModel } from './models/rfAndIotModels';
import { buildCloudStackModel } from './models/aiAndCloudModels';
import { allProjects, projectPoles, type ProjectPole } from '../content/projects';
import { useLanguage } from '../context/LanguageContext';

interface ShowroomHallSceneProps {
  onSelectPole: (pole: ProjectPole) => void;
  onSwitchToIndex: () => void;
}

const BAY_ACCENTS: Record<ProjectPole, number> = {
  'hardware-pcb': 0x10b981,
  'rf-sdr': 0xf59e0b,
  'embedded-iot': 0x38bdf8,
  'ai-software': 0xa78bfa,
};

function buildScaledDetailedBayShowcase(
  pole: ProjectPole,
  accentHex: number
): { group: THREE.Group; update?: (elapsed: number) => void } {
  const m = createStudioMaterials(accentHex);
  if (pole === 'hardware-pcb') {
    const built = buildBioelectronicPcbModel(m);
    built.group.scale.setScalar(0.44);
    return built;
  } else if (pole === 'rf-sdr') {
    const built = buildHb9cvAntennaModel(m);
    built.group.scale.setScalar(0.42);
    return built;
  } else if (pole === 'embedded-iot') {
    const built = buildAquaStatCabinetModel(m);
    built.group.scale.setScalar(0.5);
    return built;
  } else {
    const built = buildCloudStackModel(m);
    built.group.scale.setScalar(0.47);
    return built;
  }
}

const ShowroomHallScene: React.FC<ShowroomHallSceneProps> = ({
  onSelectPole,
  onSwitchToIndex,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const hoveredPoleRef = useRef<ProjectPole | null>(null);
  const [hoveredPole, setHoveredPole] = useState<ProjectPole | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const { t, pick } = useLanguage();

  useEffect(() => {
    hoveredPoleRef.current = hoveredPole;
  }, [hoveredPole]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let runtime: ReturnType<typeof createManagedRuntime>;
    try {
      runtime = createManagedRuntime({
        container,
        alpha: false,
        fov: 39,
        cameraPosition: [0, 2.08, 8.9],
        lookAt: [0, 1.48, 0],
        enableEnv: true,
        enableShadows: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const { scene, camera, renderer, isReducedMotion } = runtime;
    scene.background = new THREE.Color(0x090d12);
    scene.fog = new THREE.Fog(0x090d12, 11.5, 25);

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x090d12, 0.85));
    const overhead = new THREE.DirectionalLight(0xffffff, 1.5);
    overhead.position.set(1, 9, 6);
    scene.add(overhead);

    // Architectural Epoxy Lab Floor + Grid
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 26),
      new THREE.MeshStandardMaterial({ color: 0x0d131b, roughness: 0.44, metalness: 0.42 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const grid = new THREE.GridHelper(30, 30, 0x223244, 0x15202d);
    grid.position.y = 0.005;
    scene.add(grid);

    // Architectural Rear Lab Wall with Steel Ribbing
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x101720, roughness: 0.72, metalness: 0.25 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(26, 6.5, 0.4), wallMat);
    backWall.position.set(0, 3.25, -1.8);
    scene.add(backWall);

    // Overhead Industrial Steel Truss Assembly
    const beamMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.8 });
    [4.45, 4.78].forEach((ty) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(16, 0.1, 0.12), beamMat);
      rail.position.set(0, ty, 0.35);
      scene.add(rail);
    });
    for (let x = -7.5; x <= 7.5; x += 1.25) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.08), beamMat);
      strut.position.set(x, 4.62, 0.35);
      scene.add(strut);
    }

    const bayPositions = [-4.25, -1.42, 1.42, 4.25];
    const hitMeshes: THREE.Mesh[] = [];
    const bayEntries: {
      pole: ProjectPole;
      miniature: THREE.Group;
      update?: (elapsed: number) => void;
      spotLight: THREE.PointLight;
      glassMat: THREE.MeshPhysicalMaterial;
      coneMat: THREE.MeshBasicMaterial;
    }[] = [];

    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1b2430, roughness: 0.32, metalness: 0.76 });
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x141d28, roughness: 0.38, metalness: 0.6 });

    projectPoles.forEach((pole, idx) => {
      const bx = bayPositions[idx];
      const accent = BAY_ACCENTS[pole.id];
      const hexStr = `#${accent.toString(16).padStart(6, '0')}`;
      const bayGroup = new THREE.Group();
      bayGroup.position.set(bx, 0, -0.35);
      scene.add(bayGroup);

      // Chamfered Steel Bay Portal Frame
      const pillarGeo = new RoundedBoxGeometry(0.16, 3.6, 0.28, 2, 0.02);
      [-1.1, 1.1].forEach((px) => {
        const p = new THREE.Mesh(pillarGeo, frameMat);
        p.position.set(px, 1.8, 0.45);
        bayGroup.add(p);
      });
      const header = new THREE.Mesh(new RoundedBoxGeometry(2.36, 0.36, 0.3, 2, 0.02), frameMat);
      header.position.set(0, 3.68, 0.45);
      bayGroup.add(header);

      // Illuminated Crisp Header Plaque (`01`, `02`, `03`, `04`)
      const plaqueTex = makeLabelTexture({
        bg: '#0E1520',
        fg: '#F4F3EE',
        accent: hexStr,
        lines: [`BAY ${pole.index}`, pole.shortLabel.fr.toUpperCase()],
        width: 384,
        height: 112,
      });
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(1.88, 0.28),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaque.position.set(0, 3.68, 0.61);
      bayGroup.add(plaque);

      // Smoked Glass Bay Door + Vertical Handle Bars
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        transparent: true,
        opacity: 0.18,
        roughness: 0.12,
        metalness: 0.08,
      });
      const glassDoor = new THREE.Mesh(new THREE.PlaneGeometry(2.04, 3.38), glassMat);
      glassDoor.position.set(0, 1.72, 0.48);
      glassDoor.userData = { pole: pole.id };
      bayGroup.add(glassDoor);
      hitMeshes.push(glassDoor);

      // Interior Dual-Tier Turntable Pedestal + REAL Scaled Detailed 3D Hardware Artifact!
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.82, 0.88, 36), plinthMat);
      plinth.position.set(0, 0.44, -0.32);
      bayGroup.add(plinth);

      const plinthRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.73, 0.016, 10, 48),
        new THREE.MeshBasicMaterial({ color: accent })
      );
      plinthRing.rotation.x = Math.PI / 2;
      plinthRing.position.set(0, 0.89, -0.32);
      bayGroup.add(plinthRing);

      const showcase = buildScaledDetailedBayShowcase(pole.id, accent);
      const miniature = showcase.group;
      miniature.position.set(0, 0.9, -0.32);
      bayGroup.add(miniature);

      // Overhead Track Spotlight + Volumetric Light Cone
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.24, 16), frameMat);
      lamp.position.set(0, 4.24, 0.35);
      lamp.rotation.x = 0.22;
      bayGroup.add(lamp);

      const coneMat = new THREE.MeshBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0.055,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.05, 3.2, 24, 1, true), coneMat);
      cone.position.set(0, 2.55, -0.15);
      bayGroup.add(cone);

      const spotLight = new THREE.PointLight(accent, 4.0, 7.2);
      spotLight.position.set(0, 2.95, 0.15);
      bayGroup.add(spotLight);

      bayEntries.push({ pole: pole.id, miniature, update: showcase.update, spotLight, glassMat, coneMat });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(99, 99);
    let camTargetX = 0;
    let camTargetY = 2.08;

    const el = renderer.domElement;
    el.style.touchAction = 'pan-y';

    const updatePointer = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      camTargetX = pointer.x * 0.52;
      camTargetY = 2.08 + pointer.y * 0.16;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitPole = (hits[0]?.object?.userData?.pole as ProjectPole | undefined) ?? null;
      if (hitPole !== hoveredPoleRef.current) {
        hoveredPoleRef.current = hitPole;
        setHoveredPole(hitPole);
      }
      el.style.cursor = hitPole ? 'pointer' : 'default';
    };

    const onClick = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitPole = hits[0]?.object?.userData?.pole as ProjectPole | undefined;
      if (hitPole) onSelectPole(hitPole);
    };

    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('click', onClick);

    const updateDistForWidth = () => {
      const w = container.clientWidth;
      camera.position.z = w < 640 ? 14.5 : w < 1024 ? 11.4 : 8.9;
    };
    updateDistForWidth();
    window.addEventListener('resize', updateDistForWidth);

    runtime.start((dt, elapsed) => {
      camera.position.x += (camTargetX - camera.position.x) * Math.min(1, dt * 4);
      camera.position.y += (camTargetY - camera.position.y) * Math.min(1, dt * 4);
      camera.lookAt(0, 1.55, -0.35);

      const bayBaseYaw = [-0.26, 0.0, 0.12, -0.14];
      bayEntries.forEach((b, i) => {
        const active = hoveredPoleRef.current === b.pole;
        if (!isReducedMotion) {
          // Gentle front-facing showcase sweep so cabinet internals & laptop UI always face viewer!
          const sweep = active ? Math.sin(elapsed * 1.45) * 0.58 : Math.sin(elapsed * 0.52 + i * 1.25) * 0.34;
          b.miniature.rotation.y = bayBaseYaw[i] + sweep;
          b.update?.(elapsed);
        } else {
          b.miniature.rotation.y = bayBaseYaw[i];
        }
        const targetIntensity = active ? 8.5 : 3.8;
        b.spotLight.intensity += (targetIntensity - b.spotLight.intensity) * Math.min(1, dt * 7);
        const targetOpacity = active ? 0.05 : 0.18;
        b.glassMat.opacity += (targetOpacity - b.glassMat.opacity) * Math.min(1, dt * 7);
        const targetCone = active ? 0.11 : 0.045;
        b.coneMat.opacity += (targetCone - b.coneMat.opacity) * Math.min(1, dt * 7);
      });
    });

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('click', onClick);
      window.removeEventListener('resize', updateDistForWidth);
      runtime.dispose();
    };
  }, [onSelectPole]);

  return (
    <div className="relative h-[calc(100vh-4rem)] min-h-[540px] w-full overflow-hidden bg-[#090D12]">
      {!webglFailed && <div ref={containerRef} className="h-full w-full" />}

      {/* Top Bar */}
      <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex items-center justify-between gap-2 px-4 sm:px-6">
        <div className="inline-flex min-w-0 items-center gap-2 rounded-full border border-white/15 bg-[#0B0F14]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F4F3EE] backdrop-blur-md">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
          <span className="truncate">
            <span className="sm:hidden">{t('Hall 3D · 4 Pôles', '3D Hall · 4 Bays')}</span>
            <span className="hidden sm:inline">
              {t(
                `Hall Labo 3D · 4 Pôles · ${allProjects.length} Projets`,
                `3D Lab Showroom · 4 Galleries · ${allProjects.length} Projects`
              )}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchToIndex}
          className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0F14]/85 px-3.5 py-1.5 font-mono text-xs font-medium text-[#F4F3EE] backdrop-blur-md transition-colors hover:border-[#10B981]"
        >
          <LayoutGrid size={13} />
          {t(`Index (${allProjects.length})`, `Index (${allProjects.length})`)}
        </button>
      </div>

      {/* Bottom Interactive 4-Bay Strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#090D12] via-[#090D12]/90 to-transparent px-4 pb-6 pt-12 sm:px-8">
        <div className="mx-auto grid max-w-editorial grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {projectPoles.map((pole) => {
            const count = allProjects.filter((p) => p.pole === pole.id).length;
            const isHovered = hoveredPole === pole.id;
            const hex = `#${BAY_ACCENTS[pole.id].toString(16).padStart(6, '0')}`;
            return (
              <button
                key={pole.id}
                type="button"
                onClick={() => onSelectPole(pole.id)}
                onMouseEnter={() => setHoveredPole(pole.id)}
                onMouseLeave={() => setHoveredPole(null)}
                className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 text-left backdrop-blur-md transition-all ${
                  isHovered
                    ? 'border-white/40 bg-white/10 -translate-y-0.5'
                    : 'border-white/12 bg-[#111822]/85 hover:border-white/30'
                }`}
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#9CA8B6]">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: hex }} />
                    <span>{pole.index}</span>
                    <span>·</span>
                    <span>
                      {count} {t('projets', 'projects')}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate font-display text-sm font-bold text-[#F4F3EE] sm:text-base">
                    {pick(pole.label)}
                  </div>
                </div>
                <ArrowRight
                  size={15}
                  className="shrink-0 text-[#9CA8B6] transition-transform group-hover:translate-x-1 group-hover:text-white"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ShowroomHallScene;

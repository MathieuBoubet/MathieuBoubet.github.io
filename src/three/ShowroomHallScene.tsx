import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { createManagedRuntime } from './core/sceneRuntime';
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

function buildBayMiniature(pole: ProjectPole, accentHex: number): THREE.Group {
  const g = new THREE.Group();
  const dark = new THREE.MeshStandardMaterial({ color: 0x18212c, roughness: 0.4, metalness: 0.5 });
  const alu = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.25, metalness: 0.85 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.24, metalness: 0.9 });
  const pcb = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.3, metalness: 0.2 });
  const glow = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.4,
  });

  if (pole === 'hardware-pcb') {
    // Stacked 4-layer PCB miniature
    for (let i = 0; i < 4; i++) {
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.04, 0.68),
        i === 0 || i === 3 ? pcb : copper
      );
      plate.position.y = 0.22 + i * 0.14;
      g.add(plate);
    }
    const chip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.28), dark);
    chip.position.y = 0.69;
    g.add(chip);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.014, 10, 32), glow);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.78;
    g.add(ring);
  } else if (pole === 'rf-sdr') {
    // HB9CV directional antenna + radiation ring
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.62, 12), dark);
    mast.position.y = 0.31;
    g.add(mast);
    const boom = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.64), alu);
    boom.position.y = 0.64;
    g.add(boom);
    [-0.22, 0.22].forEach((z, idx) => {
      const el = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, idx === 0 ? 1.05 : 0.92, 10),
        alu
      );
      el.rotation.z = Math.PI / 2;
      el.position.set(0, 0.64, z);
      g.add(el);
    });
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.016, 10, 36, Math.PI), glow);
    arc.position.set(0, 0.64, 0);
    g.add(arc);
  } else if (pole === 'embedded-iot') {
    // Autonomous chassis + IoT LoRa antenna
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.28, 0.72), dark);
    body.position.y = 0.28;
    g.add(body);
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.56), pcb);
    shield.position.y = 0.45;
    g.add(shield);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.48, 10), alu);
    ant.position.set(0.24, 0.68, -0.18);
    g.add(ant);
    const pulse = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 10, 28), glow);
    pulse.rotation.x = Math.PI / 2;
    pulse.position.set(0.24, 0.88, -0.18);
    g.add(pulse);
  } else {
    // 3D Neural Tensor + Cloud Layers
    for (let i = 0; i < 4; i++) {
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(0.78 - i * 0.08, 0.06, 0.62 - i * 0.06),
        i === 3 ? glow : dark
      );
      tier.position.y = 0.18 + i * 0.19;
      g.add(tier);
    }
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.9, 0.82, 0.74)),
      new THREE.LineBasicMaterial({ color: accentHex, transparent: true, opacity: 0.55 })
    );
    wire.position.y = 0.48;
    g.add(wire);
  }

  return g;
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
        fov: 40,
        cameraPosition: [0, 2.05, 8.8],
        lookAt: [0, 1.45, 0],
        enableEnv: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const { scene, camera, renderer, isReducedMotion } = runtime;
    scene.background = new THREE.Color(0x0b0f14);
    scene.fog = new THREE.Fog(0x0b0f14, 11, 24);

    // Architectural Hall Lighting
    scene.add(new THREE.HemisphereLight(0xcbd5e1, 0x090d14, 0.7));
    const overhead = new THREE.DirectionalLight(0xf8fafc, 1.3);
    overhead.position.set(0, 9, 6);
    scene.add(overhead);

    // Calibrated Architectural Floor + Blueprint Grid
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f151d, roughness: 0.55, metalness: 0.35 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const grid = new THREE.GridHelper(28, 28, 0x1f2d3d, 0x15202d);
    grid.position.y = 0.005;
    scene.add(grid);

    // Rear Lab Wall
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x111822, roughness: 0.72, metalness: 0.25 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(24, 6.2, 0.4), wallMat);
    backWall.position.set(0, 3.1, -1.7);
    scene.add(backWall);

    // Overhead Steel Truss Beam
    const beamMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.75 });
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.14, 0.16), beamMat);
    topRail.position.set(0, 4.35, 0.35);
    scene.add(topRail);

    // 4 Illuminated 3D Lab Bays
    const bayPositions = [-4.2, -1.4, 1.4, 4.2];
    const hitMeshes: THREE.Mesh[] = [];
    const bayEntries: {
      pole: ProjectPole;
      miniature: THREE.Group;
      spotLight: THREE.PointLight;
      rimMat: THREE.MeshBasicMaterial;
      glassMat: THREE.MeshPhysicalMaterial;
    }[] = [];

    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e2631, roughness: 0.35, metalness: 0.7 });
    const plinthMat = new THREE.MeshStandardMaterial({ color: 0x161f2b, roughness: 0.42, metalness: 0.55 });

    projectPoles.forEach((pole, idx) => {
      const bx = bayPositions[idx];
      const accent = BAY_ACCENTS[pole.id];
      const bayGroup = new THREE.Group();
      bayGroup.position.set(bx, 0, -0.35);
      scene.add(bayGroup);

      // Steel Portal Frame (left, right, header)
      const pillarGeo = new THREE.BoxGeometry(0.14, 3.55, 0.24);
      [-1.08, 1.08].forEach((px) => {
        const p = new THREE.Mesh(pillarGeo, frameMat);
        p.position.set(px, 1.775, 0.45);
        bayGroup.add(p);
      });
      const header = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.22, 0.28), frameMat);
      header.position.set(0, 3.58, 0.45);
      bayGroup.add(header);

      // Glowing Accent Header Strip
      const rimMat = new THREE.MeshBasicMaterial({ color: accent });
      const strip = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.045, 0.04), rimMat);
      strip.position.set(0, 3.43, 0.59);
      bayGroup.add(strip);

      // Smoked Glass Bay Door
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        transparent: true,
        opacity: 0.22,
        roughness: 0.15,
        metalness: 0.1,
      });
      const glassDoor = new THREE.Mesh(new THREE.PlaneGeometry(2.02, 3.35), glassMat);
      glassDoor.position.set(0, 1.72, 0.48);
      glassDoor.userData = { pole: pole.id };
      bayGroup.add(glassDoor);
      hitMeshes.push(glassDoor);

      // Interior Pedestal + Rotating Hardware Miniature
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.76, 0.85, 32), plinthMat);
      plinth.position.set(0, 0.425, -0.35);
      bayGroup.add(plinth);

      const plinthRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.69, 0.015, 10, 42),
        new THREE.MeshBasicMaterial({ color: accent })
      );
      plinthRing.rotation.x = Math.PI / 2;
      plinthRing.position.set(0, 0.86, -0.35);
      bayGroup.add(plinthRing);

      const miniature = buildBayMiniature(pole.id, accent);
      miniature.position.set(0, 0.88, -0.35);
      bayGroup.add(miniature);

      // Overhead Bay Spotlight Housing + Light
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.22, 14), frameMat);
      lamp.position.set(0, 4.18, 0.35);
      lamp.rotation.x = 0.25;
      bayGroup.add(lamp);

      const spotLight = new THREE.PointLight(accent, 3.2, 6.5);
      spotLight.position.set(0, 2.95, 0.1);
      bayGroup.add(spotLight);

      bayEntries.push({ pole: pole.id, miniature, spotLight, rimMat, glassMat });
    });

    // Subtle Mouse Parallax + Raycaster Bay Click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(99, 99);
    let camTargetX = 0;
    let camTargetY = 2.05;

    const el = renderer.domElement;
    el.style.touchAction = 'pan-y';

    const updatePointer = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      camTargetX = pointer.x * 0.55;
      camTargetY = 2.05 + pointer.y * 0.18;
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

    // Responsive camera distance so all 4 bays fit nicely across desktop/tablet
    const updateFovForWidth = () => {
      const w = container.clientWidth;
      camera.position.z = w < 640 ? 14.5 : w < 1024 ? 11.2 : 8.8;
    };
    updateFovForWidth();
    window.addEventListener('resize', updateFovForWidth);

    runtime.start((dt, elapsed) => {
      camera.position.x += (camTargetX - camera.position.x) * Math.min(1, dt * 4);
      camera.position.y += (camTargetY - camera.position.y) * Math.min(1, dt * 4);
      camera.lookAt(0, 1.5, -0.35);

      bayEntries.forEach((b, i) => {
        const active = hoveredPoleRef.current === b.pole;
        if (!isReducedMotion) {
          b.miniature.rotation.y = elapsed * (active ? 0.95 : 0.35) + i * 1.1;
          b.miniature.position.y = 0.88 + Math.sin(elapsed * 1.6 + i) * 0.04;
        }
        const targetIntensity = active ? 7.0 : 3.0;
        b.spotLight.intensity += (targetIntensity - b.spotLight.intensity) * Math.min(1, dt * 7);
        const targetOpacity = active ? 0.08 : 0.24;
        b.glassMat.opacity += (targetOpacity - b.glassMat.opacity) * Math.min(1, dt * 7);
      });
    });

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('click', onClick);
      window.removeEventListener('resize', updateFovForWidth);
      runtime.dispose();
    };
  }, [onSelectPole]);

  return (
    <div className="relative h-[calc(100vh-4rem)] min-h-[540px] w-full overflow-hidden bg-[#0B0F14]">
      {!webglFailed && <div ref={containerRef} className="h-full w-full" />}

      {/* Top Bar: Clean flex layout with zero mobile overlap */}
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

      {/* Bottom Interactive 4-Bay Navigation Strip (Clickable on Desktop & Mobile!) */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/90 to-transparent px-4 pb-6 pt-12 sm:px-8">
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
                    : 'border-white/12 bg-[#111822]/80 hover:border-white/30'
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

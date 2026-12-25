import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Layers, RotateCcw } from 'lucide-react';
import { createPersistentStage, type PersistentStage } from './core/stageCache';
import {
  RoundedBoxGeometry,
  addQfpChip,
  addSmaConnector,
  addSmdPart,
  createStudioMaterials,
  makeLabelTexture,
  makePcbSurfaceTexture,
} from './core/proceduralKit';
import { useLanguage } from '../context/LanguageContext';
import { StageLoader } from '../components/ui/StageLoader';
import { bakeStatic } from './core/staticBake';
import { afterPaint, yieldToMain } from './core/scheduling';
import { warmAtelierHallWhenCalm } from './preload';

interface PulseSpec {
  mesh: THREE.Mesh;
  pts: THREE.Vector3[];
  speed: number;
  phase: number;
}

interface CachedHeroPcb {
  stage: PersistentStage;
  root: THREE.Group;
  layer1: THREE.Group;
  layer2: THREE.Group;
  layer3: THREE.Group;
  layer4: THREE.Group;
  pillarMat: THREE.MeshStandardMaterial;
  pillars: THREE.Mesh[];
  pulses: PulseSpec[];
}

let cachedHeroPcb: CachedHeroPcb | null = null;
let buildingHero: Promise<CachedHeroPcb> | null = null;

function ensureHeroPcb(): Promise<CachedHeroPcb> {
  if (cachedHeroPcb) return Promise.resolve(cachedHeroPcb);
  buildingHero ??= buildHeroPcb().finally(() => {
    buildingHero = null;
  });
  return buildingHero;
}

async function buildHeroPcb(): Promise<CachedHeroPcb> {
  const stage = createPersistentStage({
    alpha: true,
    fov: 33,
    cameraPosition: [0.1, 3.05, 5.25],
    lookAt: [0, 0.04, 0],
    enableEnv: true,
    enableShadows: true,
    onContextLost: () => {
      cachedHeroPcb = null;
    },
  });

  const { scene } = stage;
  await yieldToMain();
  const m = createStudioMaterials(0x10b981);

    // 3-Point Studio Lighting
    scene.add(new THREE.HemisphereLight(0xf8fafc, 0x0f172a, 1.0));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(5, 8.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const copperRim = new THREE.DirectionalLight(0xf59e0b, 1.5);
    copperRim.position.set(-5.5, 3.5, -4);
    scene.add(copperRim);

    const emeraldRim = new THREE.PointLight(0x10b981, 2.4, 12);
    emeraldRim.position.set(2.8, 1.6, 2.6);
    scene.add(emeraldRim);

    const root = new THREE.Group();
    root.rotation.set(0.24, -0.52, 0);
    scene.add(root);

    const boardW = 3.24;
    const boardD = 2.28;

    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const pulseCopperMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });

    // ---------------------------------------------------------
    // LAYER 1: Top Signal + High-Detail Electronic Assembly
    // ---------------------------------------------------------
    const layer1 = new THREE.Group();
    root.add(layer1);

    const topTex = makePcbSurfaceTexture({
      bg: '#064E3B',
      trace: '#10896A',
      silk: '#F8FAFC',
      title: 'MB-V3.1 · 4-LAYER ENIG',
      subtitle: 'EMBEDDED · 144 MHz RF · PHOTOMOS ISOLATION',
    });
    const topFaceMat = new THREE.MeshStandardMaterial({
      map: topTex,
      roughness: 0.3,
      metalness: 0.18,
    });
    const topSubstrate = new THREE.Mesh(new RoundedBoxGeometry(boardW, 0.058, boardD, 3, 0.018), [
      m.copper,
      m.copper,
      topFaceMat,
      m.pcbDarkGreen,
      m.copper,
      m.copper,
    ]);
    topSubstrate.castShadow = true;
    topSubstrate.receiveShadow = true;
    layer1.add(topSubstrate);

    // 4 ENIG Gold Mounting Pads with central drill holes
    const cornerOffsets: [number, number][] = [
      [-boardW / 2 + 0.17, -boardD / 2 + 0.17],
      [boardW / 2 - 0.17, -boardD / 2 + 0.17],
      [-boardW / 2 + 0.17, boardD / 2 - 0.17],
      [boardW / 2 - 0.17, boardD / 2 - 0.17],
    ];
    cornerOffsets.forEach(([cx, cz]) => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.055, 0.105, 24), m.enigGold);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(cx, 0.032, cz);
      layer1.add(ring);
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.064, 16), m.icEpoxy);
      hole.position.set(cx, 0.002, cz);
      layer1.add(hole);
    });

    // Central Laser-Etched STM32 / ARM QFP-64 Microcontroller
    addQfpChip(layer1, {
      x: -0.14,
      y: 0.03,
      z: 0.04,
      size: 0.74,
      pinsPerSide: 14,
      labelLines: ['STM32', 'ARM M4', 'MB-LAB'],
      m,
    });

    // Labeled AQY212EH PhotoMOS Opto-Isolated Relay
    const pm = new THREE.Group();
    pm.position.set(0.88, 0.03, -0.46);
    layer1.add(pm);
    const pmBody = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.14, 0.34, 3, 0.02), m.icEpoxy);
    pmBody.position.y = 0.072;
    pmBody.castShadow = true;
    pm.add(pmBody);
    const pmLabel = new THREE.Mesh(
      new THREE.PlaneGeometry(0.36, 0.24),
      new THREE.MeshBasicMaterial({
        map: makeLabelTexture({
          bg: '#121519',
          fg: '#FBBF24',
          lines: ['AQY212EH', 'PhotoMOS'],
          width: 256,
          height: 160,
        }),
      })
    );
    pmLabel.rotation.x = -Math.PI / 2;
    pmLabel.position.y = 0.144;
    pm.add(pmLabel);
    [-0.12, 0.12].forEach((px) => {
      [-0.2, 0.2].forEach((pz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.032, 0.09), m.chromeSteel);
        leg.position.set(px, 0.02, pz);
        pm.add(leg);
      });
    });

    // Precision Gold RF SMA Edge Connector with White PTFE Dielectric
    addSmaConnector(layer1, boardW / 2 + 0.02, 0.08, 0.42, 0, m);

    // Metallic USB-C Receptacle on Left-Rear Edge
    const usbc = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.11, 0.28, 3, 0.03), m.chromeSteel);
    usbc.position.set(-boardW / 2 + 0.06, 0.085, -0.58);
    usbc.castShadow = true;
    layer1.add(usbc);
    const usbcPort = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.06, 0.2, 2, 0.02), m.icEpoxy);
    usbcPort.position.set(-boardW / 2 - 0.1, 0.085, -0.58);
    layer1.add(usbcPort);

    // Shielded SMD Power Inductor (10 µH) + Twin Aluminum Electrolytic Capacitors
    const inductor = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.16, 0.28, 3, 0.03), m.charcoalMatte);
    inductor.position.set(0.46, 0.11, -0.74);
    inductor.castShadow = true;
    layer1.add(inductor);
    const indMark = new THREE.Mesh(
      new THREE.PlaneGeometry(0.2, 0.2),
      new THREE.MeshBasicMaterial({
        map: makeLabelTexture({ bg: '#1F2733', fg: '#E2E8F0', lines: ['100', '10µH'], width: 128, height: 128 }),
      })
    );
    indMark.rotation.x = -Math.PI / 2;
    indMark.position.set(0.46, 0.193, -0.74);
    layer1.add(indMark);

    [-0.58, -0.32].forEach((cx) => {
      const capBase = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.2), m.icEpoxy);
      capBase.position.set(cx, 0.045, -0.76);
      layer1.add(capBase);
      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.22, 22), m.chromeSteel);
      can.position.set(cx, 0.16, -0.76);
      can.castShadow = true;
      layer1.add(can);
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 22), m.anodizedDark);
      stripe.position.set(cx, 0.24, -0.76);
      layer1.add(stripe);
    });

    // Metallic 16 MHz Quartz Crystal Oscillator
    const xtal = new THREE.Mesh(new RoundedBoxGeometry(0.26, 0.068, 0.16, 2, 0.015), m.chromeSteel);
    xtal.position.set(-0.96, 0.064, -0.18);
    layer1.add(xtal);

    // 2x5 Gold SWD / JTAG Pin Header on Left-Front Edge
    const hdrBase = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.09, 0.68, 2, 0.015), m.icEpoxy);
    hdrBase.position.set(-1.26, 0.075, 0.34);
    layer1.add(hdrBase);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 2; c++) {
        const pin = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.24, 0.025), m.enigGold);
        pin.position.set(-1.31 + c * 0.1, 0.155, 0.1 + r * 0.12);
        layer1.add(pin);
      }
    }

    // SMD Ceramic Capacitors & Resistors Bank
    const smdBank: [number, number, boolean][] = [
      [-0.78, 0.14, false],
      [-0.78, 0.3, false],
      [-0.78, 0.46, false],
      [0.44, 0.54, true],
      [0.62, 0.54, true],
      [0.8, 0.54, true],
      [0.98, 0.54, true],
      [0.42, 0.12, true],
      [0.42, -0.04, true],
      [0.42, -0.2, false],
      [-0.08, -0.74, false],
      [0.12, -0.74, true],
    ];
    smdBank.forEach(([sx, sz, isCap]) => {
      addSmdPart(layer1, sx, 0.048, sz, isCap ? m.ceramicCap : m.icEpoxy, m.chromeSteel, 1.15);
    });

    // Raised Copper Bus Traces + Animated Signal Packets
    const tracePaths: [number, number][][] = [
      [[-0.14, 0.48], [-0.14, 0.72], [0.46, 0.72], [0.96, 0.42], [1.54, 0.42]],
      [[0.28, -0.1], [0.58, -0.1], [0.68, -0.46], [0.88, -0.46]],
      [[-0.58, 0.24], [-0.94, 0.24], [-1.14, 0.34]],
      [[-0.58, -0.18], [-0.96, -0.18]],
      [[0.12, -0.38], [0.12, -0.72], [0.76, -0.72], [0.88, -0.58]],
    ];

    const pulses: PulseSpec[] = [];

    tracePaths.forEach((path2d, idx) => {
      const pts3 = path2d.map(([x, z]) => new THREE.Vector3(x, 0.034, z));
      for (let i = 0; i < pts3.length - 1; i++) {
        const a = pts3[i];
        const b = pts3[i + 1];
        const len = a.distanceTo(b);
        const seg = new THREE.Mesh(new THREE.BoxGeometry(len, 0.008, 0.026), m.copper);
        seg.position.copy(a).add(b).multiplyScalar(0.5);
        seg.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
        layer1.add(seg);
      }

      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.034, 12, 12),
        idx % 2 === 0 ? pulseMat : pulseCopperMat
      );
      layer1.add(pulse);
      pulses.push({ mesh: pulse, pts: pts3, speed: 0.32 + idx * 0.06, phase: idx * 0.21 });
    });

    // ---------------------------------------------------------
    // LAYER 2: Internal Continuous Copper GND Plane + Stitched Vias
    // ---------------------------------------------------------
    const layer2 = new THREE.Group();
    root.add(layer2);
    const gndPlate = new THREE.Mesh(
      new RoundedBoxGeometry(boardW - 0.08, 0.028, boardD - 0.08, 2, 0.01),
      m.copper
    );
    layer2.add(gndPlate);
    const viaGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.036, 12);
    for (let vx = -1.2; vx <= 1.2; vx += 0.48) {
      for (let vz = -0.72; vz <= 0.72; vz += 0.48) {
        const via = new THREE.Mesh(viaGeo, m.enigGold);
        via.position.set(vx, 0.002, vz);
        layer2.add(via);
      }
    }

    // ---------------------------------------------------------
    // LAYER 3: Internal Split Analog/Digital Power Plane
    // ---------------------------------------------------------
    const layer3 = new THREE.Group();
    root.add(layer3);
    const fr4Mid = new THREE.Mesh(
      new RoundedBoxGeometry(boardW - 0.04, 0.032, boardD - 0.04, 2, 0.01),
      m.charcoalMatte
    );
    layer3.add(fr4Mid);
    const vccDig = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.038, boardD - 0.22), m.enigGold);
    vccDig.position.set(-0.62, 0.002, 0);
    layer3.add(vccDig);
    const vccAna = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.038, boardD - 0.22), m.copper);
    vccAna.position.set(0.92, 0.002, 0);
    layer3.add(vccAna);

    // ---------------------------------------------------------
    // LAYER 4: Bottom Signal & Return Layer
    // ---------------------------------------------------------
    const layer4 = new THREE.Group();
    root.add(layer4);
    const bottomBoard = new THREE.Mesh(
      new RoundedBoxGeometry(boardW, 0.048, boardD, 3, 0.015),
      m.pcbDarkGreen
    );
    layer4.add(bottomBoard);
    for (let i = -3; i <= 3; i++) {
      const bTrace = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.008, 0.03), m.copper);
      bTrace.position.set(0, -0.027, i * 0.22);
      layer4.add(bTrace);
    }

    // Vertical Copper Stitching Pillars (Exploded View)
    const viaPillars = new THREE.Group();
    root.add(viaPillars);
    const pillarGeo = new THREE.CylinderGeometry(0.014, 0.014, 1.0, 10);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.22,
      metalness: 0.92,
      transparent: true,
      opacity: 0,
    });
    const pillars: THREE.Mesh[] = [];
    [[-1.32, -0.82], [1.32, -0.82], [-1.32, 0.82], [1.32, 0.82], [0, 0]].forEach(([px, pz]) => {
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(px, 0, pz);
      viaPillars.add(p);
      pillars.push(p);
    });

  await yieldToMain();
  // Seuls les quatre étages, les colonnes et les impulsions bougent : le reste est fusionné
  bakeStatic(root, (t) => {
    [layer1, layer2, layer3, layer4].forEach((layer, i) => {
      layer.position.y = t * (1 + i);
    });
    pillars.forEach((p) => {
      p.scale.y = 1 + t;
    });
    pulses.forEach((p) => {
      p.mesh.position.x = t;
    });
  });

  cachedHeroPcb = {
    stage,
    root,
    layer1,
    layer2,
    layer3,
    layer4,
    pillarMat,
    pillars,
    pulses,
  };
  return cachedHeroPcb;
}

const HeroPcbScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const explodedRef = useRef(false);
  const resetSignalRef = useRef(0);
  const [exploded, setExploded] = useState(false);
  const [isReady, setIsReady] = useState<boolean>(() => cachedHeroPcb !== null);
  const [webglFailed, setWebglFailed] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let cancelBoot: (() => void) | null = null;
    let detachStage: (() => void) | null = null;
    let removeListeners: (() => void) | null = null;

    const mountHero = (cached: CachedHeroPcb) => {
      if (cancelled) return;

      const { stage, root, layer1, layer2, layer3, layer4, pillarMat, pillars, pulses } = cached;
      const { renderer, isReducedMotion } = stage;

      // Pointer drag orbit
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let targetRotY = -0.52;
      let targetRotX = 0.26;
      let currentExplode = explodedRef.current ? 1 : 0;
      let lastResetCount = resetSignalRef.current;

      const el = renderer.domElement;
      el.style.cursor = 'grab';
      el.style.touchAction = 'pan-y';

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        el.style.cursor = 'grabbing';
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };
      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        targetRotY += dx * 0.0085;
        if (e.pointerType === 'mouse') {
          targetRotX = Math.max(-0.55, Math.min(0.95, targetRotX + dy * 0.006));
        }
      };
      const onPointerUp = (e: PointerEvent) => {
        isDragging = false;
        el.style.cursor = 'grab';
        try {
          el.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };

      el.addEventListener('pointerdown', onPointerDown);
      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerup', onPointerUp);
      el.addEventListener('pointercancel', onPointerUp);

      removeListeners = () => {
        el.removeEventListener('pointerdown', onPointerDown);
        el.removeEventListener('pointermove', onPointerMove);
        el.removeEventListener('pointerup', onPointerUp);
        el.removeEventListener('pointercancel', onPointerUp);
      };

      detachStage = stage.attach(
        container,
        (dt, elapsed) => {
          if (resetSignalRef.current !== lastResetCount) {
            lastResetCount = resetSignalRef.current;
            targetRotY = -0.52;
            targetRotX = 0.26;
          }

          if (!isDragging && !isReducedMotion) {
            targetRotY += dt * 0.18;
          }

          root.rotation.y += (targetRotY - root.rotation.y) * Math.min(1, dt * 8);
          root.rotation.x += (targetRotX - root.rotation.x) * Math.min(1, dt * 8);
          root.position.y = isReducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.055;

          const goalExplode = explodedRef.current ? 1 : 0;
          currentExplode += (goalExplode - currentExplode) * Math.min(1, dt * 6.5);

          layer1.position.y = 0.075 + currentExplode * 0.56;
          layer2.position.y = 0.025 + currentExplode * 0.18;
          layer3.position.y = -0.025 - currentExplode * 0.18;
          layer4.position.y = -0.075 - currentExplode * 0.56;

          pillarMat.opacity = currentExplode * 0.76;
          const span = 0.15 + currentExplode * 1.12;
          pillars.forEach((p) => {
            p.scale.y = span;
          });

          pulses.forEach((p) => {
            const raw = isReducedMotion ? 0.5 : (elapsed * p.speed + p.phase) % 1;
            const tNorm = raw < 0 ? raw + 1 : raw;
            const totalSegs = p.pts.length - 1;
            const scaled = tNorm * totalSegs;
            const segIdx = Math.max(0, Math.min(Math.floor(scaled), totalSegs - 1));
            const segT = Math.max(0, Math.min(1, scaled - segIdx));
            p.mesh.position.lerpVectors(p.pts[segIdx], p.pts[segIdx + 1], segT);
          });
        },
        () => {
          warmAtelierHallWhenCalm();
          if (!cancelled) {
            queueMicrotask(() => setIsReady(true));
          }
        }
      );
    };

    if (cachedHeroPcb) {
      mountHero(cachedHeroPcb);
    } else {
      cancelBoot = afterPaint(() => {
        ensureHeroPcb().then(mountHero, () => {
          if (cancelled) return;
          setWebglFailed(true);
          setIsReady(true);
        });
      });
    }

    return () => {
      cancelled = true;
      cancelBoot?.();
      removeListeners?.();
      detachStage?.();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-full min-h-[300px] items-center justify-center rounded-xl border border-hairline bg-stage p-6 text-center font-mono text-xs text-[#9CA8B6]">
        {t('Aperçu PCB 4 couches (WebGL indisponible)', '4-Layer PCB Preview (WebGL unavailable)')}
      </div>
    );
  }

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-xl sm:h-[390px] lg:h-[460px]">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label={t('Carte PCB 4 couches interactive en 3D', 'Interactive 3D 4-layer PCB assembly')}
      />

      <StageLoader
        visible={!isReady}
        tone="transparent"
        accentHex="#10B981"
        titleFr="Chargement du PCB 4 couches 3D…"
        titleEn="Loading 3D 4-Layer PCB…"
        subtitleFr="Initialisation WebGL · ENIG · STM32 · PhotoMOS"
        subtitleEn="Initializing WebGL · ENIG · STM32 · PhotoMOS"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-1 flex flex-wrap items-center justify-between gap-2 px-2">
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setExploded((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
              exploded
                ? 'border-pcb bg-pcb text-white'
                : 'border-hairline bg-surface/90 text-ink backdrop-blur-sm hover:border-pcb/60'
            }`}
          >
            <Layers size={13} />
            {exploded
              ? t('Assembler 4 couches', 'Assemble 4 layers')
              : t('Vue éclatée 4 couches', 'Explode 4 layers')}
          </button>
          <button
            type="button"
            onClick={() => {
              setExploded(false);
              resetSignalRef.current += 1;
            }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-hairline bg-surface/90 text-muted backdrop-blur-sm transition-colors hover:border-pcb/60 hover:text-ink"
            title={t('Réinitialiser la vue', 'Reset camera')}
            aria-label={t('Réinitialiser la vue', 'Reset camera')}
          >
            <RotateCcw size={12} />
          </button>
        </div>

        <span className="hidden rounded border border-hairline/70 bg-paper/80 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted backdrop-blur-sm sm:inline-block">
          {t('4L ENIG · USB-C · SMA · PhotoMOS · Glisser', '4L ENIG · USB-C · SMA · PhotoMOS · Drag')}
        </span>
      </div>
    </div>
  );
};

export default HeroPcbScene;

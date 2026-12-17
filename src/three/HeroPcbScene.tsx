import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Layers, RotateCcw } from 'lucide-react';
import { createManagedRuntime } from './core/sceneRuntime';
import { useLanguage } from '../context/LanguageContext';

const HeroPcbScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const explodedRef = useRef(false);
  const resetSignalRef = useRef(0);
  const [exploded, setExploded] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let runtime: ReturnType<typeof createManagedRuntime>;
    try {
      runtime = createManagedRuntime({
        container,
        alpha: true,
        fov: 34,
        cameraPosition: [0.2, 3.1, 5.4],
        lookAt: [0, 0.05, 0],
        enableEnv: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const { scene, renderer, isReducedMotion } = runtime;

    // Studio Lighting
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x0f172a, 1.0);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const copperRim = new THREE.DirectionalLight(0xf59e0b, 1.35);
    copperRim.position.set(-5, 3, -4);
    scene.add(copperRim);

    const pcbRim = new THREE.PointLight(0x10b981, 2.2, 12);
    pcbRim.position.set(2.5, 1.5, 2.5);
    scene.add(pcbRim);

    // Master assembly group
    const root = new THREE.Group();
    root.rotation.set(0.24, -0.52, 0);
    scene.add(root);

    // Shared Materials
    const solderMaskTop = new THREE.MeshStandardMaterial({
      color: 0x064e3b,
      roughness: 0.34,
      metalness: 0.12,
    });
    const solderMaskBottom = new THREE.MeshStandardMaterial({
      color: 0x053a2d,
      roughness: 0.38,
      metalness: 0.14,
    });
    const fr4Core = new THREE.MeshStandardMaterial({
      color: 0x29352d,
      roughness: 0.65,
      metalness: 0.05,
    });
    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.24,
      metalness: 0.88,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.18,
      metalness: 0.94,
    });
    const icBlackMat = new THREE.MeshStandardMaterial({
      color: 0x111418,
      roughness: 0.42,
      metalness: 0.18,
    });
    const pinSilverMat = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      roughness: 0.22,
      metalness: 0.92,
    });
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: 0xb08968,
      roughness: 0.35,
      metalness: 0.1,
    });
    const silkscreenMat = new THREE.MeshBasicMaterial({
      color: 0xe7e5e4,
      transparent: true,
      opacity: 0.72,
    });
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
    });
    const pulseCopperMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
    });

    const boardW = 3.2;
    const boardD = 2.25;

    // -----------------------------------------
    // LAYER 1: Top Signal + Components (y = +0.06)
    // -----------------------------------------
    const layer1 = new THREE.Group();
    root.add(layer1);

    const topSubstrate = new THREE.Mesh(
      new THREE.BoxGeometry(boardW, 0.055, boardD),
      solderMaskTop
    );
    layer1.add(topSubstrate);

    // Subtle silkscreen border frame
    const frameEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(boardW - 0.14, 0.004, boardD - 0.14));
    const frameLines = new THREE.LineSegments(frameEdges, silkscreenMat);
    frameLines.position.y = 0.03;
    layer1.add(frameLines);

    // Mounting corner holes (ENIG gold rings)
    const cornerOffsets: [number, number][] = [
      [-boardW / 2 + 0.16, -boardD / 2 + 0.16],
      [boardW / 2 - 0.16, -boardD / 2 + 0.16],
      [-boardW / 2 + 0.16, boardD / 2 - 0.16],
      [boardW / 2 - 0.16, boardD / 2 - 0.16],
    ];
    const padRingGeo = new THREE.RingGeometry(0.055, 0.095, 24);
    cornerOffsets.forEach(([cx, cz]) => {
      const ring = new THREE.Mesh(padRingGeo, goldMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(cx, 0.031, cz);
      layer1.add(ring);
    });

    // Central QFP-64 Microcontroller
    const mcuGroup = new THREE.Group();
    mcuGroup.position.set(-0.15, 0.03, 0.05);
    layer1.add(mcuGroup);

    const mcuBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.09, 0.76), icBlackMat);
    mcuBody.position.y = 0.05;
    mcuGroup.add(mcuBody);

    // Pin-1 laser dot + top silkscreen mark
    const pinDot = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.01, 16), goldMat);
    pinDot.position.set(-0.26, 0.097, -0.26);
    mcuGroup.add(pinDot);

    const mcuPinGeo = new THREE.BoxGeometry(0.024, 0.022, 0.11);
    const pinsPerSide = 12;
    for (let i = 0; i < pinsPerSide; i++) {
      const offset = -0.29 + (i / (pinsPerSide - 1)) * 0.58;
      // North & South
      const pN = new THREE.Mesh(mcuPinGeo, pinSilverMat);
      pN.position.set(offset, 0.02, -0.42);
      mcuGroup.add(pN);
      const pS = new THREE.Mesh(mcuPinGeo, pinSilverMat);
      pS.position.set(offset, 0.02, 0.42);
      mcuGroup.add(pS);
      // East & West
      const pE = new THREE.Mesh(mcuPinGeo, pinSilverMat);
      pE.rotation.y = Math.PI / 2;
      pE.position.set(0.42, 0.02, offset);
      mcuGroup.add(pE);
      const pW = new THREE.Mesh(mcuPinGeo, pinSilverMat);
      pW.rotation.y = Math.PI / 2;
      pW.position.set(-0.42, 0.02, offset);
      mcuGroup.add(pW);
    }

    // PhotoMOS Opto-Isolated Relay (AQY212EH homage)
    const photoMos = new THREE.Group();
    photoMos.position.set(0.88, 0.03, -0.45);
    layer1.add(photoMos);
    const pmBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.34), icBlackMat);
    pmBody.position.y = 0.07;
    photoMos.add(pmBody);
    const pmStripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.008, 0.3), goldMat);
    pmStripe.position.set(-0.14, 0.138, 0);
    photoMos.add(pmStripe);
    [-0.12, 0.12].forEach((px) => {
      [-0.21, 0.21].forEach((pz) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.03, 0.1), pinSilverMat);
        leg.position.set(px, 0.02, pz);
        photoMos.add(leg);
      });
    });

    // Gold RF SMA Edge Connector (right edge)
    const smaGroup = new THREE.Group();
    smaGroup.position.set(boardW / 2 + 0.08, 0.08, 0.42);
    layer1.add(smaGroup);
    const smaBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.24), goldMat);
    smaBase.position.x = -0.06;
    smaGroup.add(smaBase);
    const smaBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, 0.34, 20),
      goldMat
    );
    smaBarrel.rotation.z = Math.PI / 2;
    smaBarrel.position.x = 0.16;
    smaGroup.add(smaBarrel);
    const smaCenter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.38, 12),
      pinSilverMat
    );
    smaCenter.rotation.z = Math.PI / 2;
    smaCenter.position.x = 0.17;
    smaGroup.add(smaCenter);

    // Quartz crystal oscillator (16 MHz)
    const xtal = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.065, 0.16), pinSilverMat);
    xtal.position.set(-0.98, 0.062, -0.42);
    layer1.add(xtal);

    // 2x5 Pin Header (SWD / JTAG debug) on left edge
    const headerBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.68), icBlackMat);
    headerBase.position.set(-1.26, 0.075, 0.28);
    layer1.add(headerBase);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 2; c++) {
        const hPin = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.24, 0.028), goldMat);
        hPin.position.set(-1.31 + c * 0.1, 0.15, 0.04 + r * 0.12);
        layer1.add(hPin);
      }
    }

    // SMD decoupling capacitors & resistors bank
    const smdCoords: [number, number, boolean][] = [
      [-0.78, 0.05, false],
      [-0.78, 0.22, false],
      [-0.78, -0.14, false],
      [0.45, 0.56, true],
      [0.64, 0.56, true],
      [0.83, 0.56, true],
      [0.38, -0.68, true],
      [0.56, -0.68, true],
      [-0.2, -0.72, false],
      [0.02, -0.72, false],
      [0.42, 0.12, true],
      [0.42, -0.06, true],
    ];
    smdCoords.forEach(([sx, sz, isCap]) => {
      const comp = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.045, 0.06),
        isCap ? ceramicMat : icBlackMat
      );
      comp.position.set(sx, 0.052, sz);
      layer1.add(comp);
      [-0.05, 0.05].forEach((end) => {
        const capEnd = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.048, 0.062), pinSilverMat);
        capEnd.position.set(sx + end, 0.052, sz);
        layer1.add(capEnd);
      });
    });

    // Copper PCB traces + animated signal pulses
    const tracePaths: [number, number][][] = [
      [
        [-0.15, 0.48],
        [-0.15, 0.72],
        [0.45, 0.72],
        [0.95, 0.42],
        [1.48, 0.42],
      ],
      [
        [0.28, -0.1],
        [0.58, -0.1],
        [0.68, -0.45],
        [0.88, -0.45],
      ],
      [
        [-0.58, 0.2],
        [-0.95, 0.2],
        [-1.16, 0.28],
      ],
      [
        [-0.58, -0.18],
        [-0.82, -0.42],
        [-0.98, -0.42],
      ],
      [
        [0.12, -0.38],
        [0.12, -0.68],
        [0.72, -0.68],
        [0.88, -0.55],
      ],
    ];

    interface PulseSpec {
      mesh: THREE.Mesh;
      pts: THREE.Vector3[];
      speed: number;
      phase: number;
    }
    const pulses: PulseSpec[] = [];

    tracePaths.forEach((path2d, idx) => {
      const pts3 = path2d.map(([x, z]) => new THREE.Vector3(x, 0.033, z));
      for (let i = 0; i < pts3.length - 1; i++) {
        const a = pts3[i];
        const b = pts3[i + 1];
        const len = a.distanceTo(b);
        const seg = new THREE.Mesh(new THREE.BoxGeometry(len, 0.008, 0.028), copperMat);
        seg.position.copy(a).add(b).multiplyScalar(0.5);
        seg.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
        layer1.add(seg);
      }

      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 10, 10),
        idx % 2 === 0 ? pulseMat : pulseCopperMat
      );
      layer1.add(pulse);
      pulses.push({
        mesh: pulse,
        pts: pts3,
        speed: 0.32 + idx * 0.06,
        phase: idx * 0.21,
      });
    });

    // Status LED on top-left corner
    const statusLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.05, 0.05),
      new THREE.MeshBasicMaterial({ color: 0x10b981 })
    );
    statusLed.position.set(-1.18, 0.055, -0.78);
    layer1.add(statusLed);

    // -----------------------------------------
    // LAYER 2: Internal GND Copper Plane
    // -----------------------------------------
    const layer2 = new THREE.Group();
    root.add(layer2);
    const gndPlate = new THREE.Mesh(
      new THREE.BoxGeometry(boardW - 0.08, 0.028, boardD - 0.08),
      copperMat
    );
    layer2.add(gndPlate);

    // Thermal via relief grid on GND plane
    const viaGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.036, 10);
    for (let vx = -1.2; vx <= 1.2; vx += 0.48) {
      for (let vz = -0.72; vz <= 0.72; vz += 0.48) {
        const via = new THREE.Mesh(viaGeo, goldMat);
        via.position.set(vx, 0.002, vz);
        layer2.add(via);
      }
    }

    // -----------------------------------------
    // LAYER 3: Internal Power (VCC / Analog-Digital Split)
    // -----------------------------------------
    const layer3 = new THREE.Group();
    root.add(layer3);
    const fr4Mid = new THREE.Mesh(
      new THREE.BoxGeometry(boardW - 0.04, 0.032, boardD - 0.04),
      fr4Core
    );
    layer3.add(fr4Mid);
    const vccDigital = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.038, boardD - 0.22),
      goldMat
    );
    vccDigital.position.set(-0.62, 0.002, 0);
    layer3.add(vccDigital);
    const vccAnalog = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.038, boardD - 0.22),
      copperMat
    );
    vccAnalog.position.set(0.92, 0.002, 0);
    layer3.add(vccAnalog);

    // -----------------------------------------
    // LAYER 4: Bottom Signal Layer
    // -----------------------------------------
    const layer4 = new THREE.Group();
    root.add(layer4);
    const bottomBoard = new THREE.Mesh(
      new THREE.BoxGeometry(boardW, 0.048, boardD),
      solderMaskBottom
    );
    layer4.add(bottomBoard);

    for (let i = -3; i <= 3; i++) {
      const bTrace = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.008, 0.03), copperMat);
      bTrace.position.set(0, -0.027, i * 0.22);
      layer4.add(bTrace);
    }

    // Vertical copper stitching via pillars (visible during exploded mode)
    const viaPillars = new THREE.Group();
    root.add(viaPillars);
    const pillarGeo = new THREE.CylinderGeometry(0.014, 0.014, 1.0, 8);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.25,
      metalness: 0.9,
      transparent: true,
      opacity: 0,
    });
    const pillarCoords: [number, number][] = [
      [-1.32, -0.82],
      [1.32, -0.82],
      [-1.32, 0.82],
      [1.32, 0.82],
      [0, 0],
    ];
    const pillars: THREE.Mesh[] = [];
    pillarCoords.forEach(([px, pz]) => {
      const m = new THREE.Mesh(pillarGeo, pillarMat);
      m.position.set(px, 0, pz);
      viaPillars.add(m);
      pillars.push(m);
    });

    // Pointer drag orbit (horizontal touch-safe, mouse full orbit)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.52;
    let targetRotX = 0.26;
    let currentExplode = 0;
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

    runtime.start((dt, elapsed) => {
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
      root.position.y = isReducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.06;

      // Smooth explode 4 layers
      const goalExplode = explodedRef.current ? 1 : 0;
      currentExplode += (goalExplode - currentExplode) * Math.min(1, dt * 6.5);

      layer1.position.y = 0.075 + currentExplode * 0.56;
      layer2.position.y = 0.025 + currentExplode * 0.18;
      layer3.position.y = -0.025 - currentExplode * 0.18;
      layer4.position.y = -0.075 - currentExplode * 0.56;

      pillarMat.opacity = currentExplode * 0.72;
      const span = 0.15 + currentExplode * 1.12;
      pillars.forEach((p) => {
        p.scale.y = span;
      });

      // Animate signal pulses along copper traces
      pulses.forEach((p) => {
        const raw = isReducedMotion ? 0.5 : (elapsed * p.speed + p.phase) % 1;
        const tNorm = raw < 0 ? raw + 1 : raw;
        const totalSegs = p.pts.length - 1;
        const scaled = tNorm * totalSegs;
        const segIdx = Math.max(0, Math.min(Math.floor(scaled), totalSegs - 1));
        const segT = Math.max(0, Math.min(1, scaled - segIdx));
        p.mesh.position.lerpVectors(p.pts[segIdx], p.pts[segIdx + 1], segT);
      });
    });

    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      runtime.dispose();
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
    <div className="relative h-[320px] w-full sm:h-[390px] lg:h-[460px]">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label={t('Carte PCB 4 couches interactive en 3D', 'Interactive 3D 4-layer PCB assembly')}
      />

      {/* Interactive PCB Controls */}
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
          {t('4L PCB · SMA · PhotoMOS · Glisser pour tourner', '4L PCB · SMA · PhotoMOS · Drag to orbit')}
        </span>
      </div>
    </div>
  );
};

export default HeroPcbScene;

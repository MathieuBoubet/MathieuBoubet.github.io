import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createManagedRuntime } from './core/sceneRuntime';
import { RoundedBoxGeometry, createStudioMaterials } from './core/proceduralKit';
import { StageLoader } from '../components/ui/StageLoader';

const ContactSignalScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let runtime: ReturnType<typeof createManagedRuntime>;
    try {
      runtime = createManagedRuntime({
        container,
        alpha: true,
        fov: 36,
        cameraPosition: [0, 0.55, 4.4],
        lookAt: [0, 0.15, 0],
        enableEnv: true,
        enableShadows: false,
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const { scene, renderer, isReducedMotion } = runtime;
    const m = createStudioMaterials(0x10b981);

    scene.add(new THREE.HemisphereLight(0xf8fafc, 0x090d14, 1.1));
    const key = new THREE.PointLight(0x34d399, 5.2, 16);
    key.position.set(2.5, 2.8, 3.5);
    scene.add(key);
    const warm = new THREE.PointLight(0xfbbf24, 3.8, 14);
    warm.position.set(-2.5, -1.2, 2.8);
    scene.add(warm);

    const group = new THREE.Group();
    scene.add(group);

    // Physical Anodized Bench Vector Analyzer Base Pod with BNC Connectors & Dials
    const pod = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.34, 1.35, 3, 0.04), m.anodizedDark);
    pod.position.set(0, -1.02, 0);
    group.add(pod);

    const podTrim = new THREE.Mesh(new RoundedBoxGeometry(2.44, 0.04, 1.18, 2, 0.01), m.copper);
    podTrim.position.set(0, -0.84, 0);
    group.add(podTrim);

    // Dual Gold BNC Input Jacks & Rotary Vernier Knobs on Pod Front
    [-0.92, -0.58].forEach((bx) => {
      const bnc = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 18), m.enigGold);
      bnc.rotation.x = Math.PI / 2;
      bnc.position.set(bx, -1.02, 0.7);
      group.add(bnc);
    });
    [0.58, 0.92].forEach((kx) => {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.12, 24), m.chromeSteel);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, -1.02, 0.7);
      group.add(knob);
    });

    // Floating 3D Harmonic RF / Lissajous Phase Attractor above the Analyzer Pod
    const hologram = new THREE.Group();
    hologram.position.y = 0.35;
    group.add(hologram);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.76, 0.045, 192, 18, 2, 3),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.8,
        roughness: 0.16,
        metalness: 0.82,
      })
    );
    hologram.add(knot);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.24, 0.018, 12, 72),
      m.copperGlow
    );
    ring1.rotation.x = Math.PI / 2.5;
    hologram.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.01, 10, 72),
      new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.65 })
    );
    ring2.rotation.y = Math.PI / 3;
    hologram.add(ring2);

    let pointerX = 0;
    let pointerY = 0;
    const el = renderer.domElement;
    el.style.touchAction = 'pan-y';

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    el.addEventListener('pointermove', onMove);

    let renderedOnce = false;
    runtime.start((dt, elapsed) => {
      if (!isReducedMotion) {
        knot.rotation.y = elapsed * 0.36;
        knot.rotation.x = elapsed * 0.22;
        ring1.rotation.z = -elapsed * 0.24;
        ring2.rotation.x = elapsed * 0.16;
      }
      group.rotation.y += (pointerX * 0.35 - group.rotation.y) * Math.min(1, dt * 4);
      group.rotation.x += (pointerY * 0.18 - group.rotation.x) * Math.min(1, dt * 4);
      if (!renderedOnce) {
        renderedOnce = true;
        setIsReady(true);
      }
    });

    return () => {
      el.removeEventListener('pointermove', onMove);
      runtime.dispose();
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div className="stage-grid-bg relative h-[300px] w-full overflow-hidden rounded-xl border border-stage-border sm:h-[360px]">
      <div ref={containerRef} className="h-full w-full" />
      <StageLoader
        visible={!isReady}
        tone="dark"
        accentHex="#10B981"
        titleFr="Initialisation scène RF 3D…"
        titleEn="Initializing 3D RF scene…"
        subtitleFr="Analyseur vectoriel 144 MHz"
        subtitleEn="144 MHz Vector RF Analyzer"
      />
      <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-[#9CA8B6]">
        VECTOR RF ANALYZER · 144 MHZ · PHASE LOCK
      </span>
    </div>
  );
};

export default ContactSignalScene;

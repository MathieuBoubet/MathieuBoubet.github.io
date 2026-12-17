import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createManagedRuntime } from './core/sceneRuntime';

const ContactSignalScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let runtime: ReturnType<typeof createManagedRuntime>;
    try {
      runtime = createManagedRuntime({
        container,
        alpha: true,
        fov: 38,
        cameraPosition: [0, 0.2, 4.1],
        lookAt: [0, 0, 0],
        enableEnv: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const { scene, renderer, isReducedMotion } = runtime;

    scene.add(new THREE.HemisphereLight(0xf8fafc, 0x111827, 1.3));
    const key = new THREE.PointLight(0x34d399, 5.5, 16);
    key.position.set(2.5, 2.5, 3.5);
    scene.add(key);
    const warm = new THREE.PointLight(0xfbbf24, 4.2, 16);
    warm.position.set(-2.5, -1.5, 2.8);
    scene.add(warm);

    const group = new THREE.Group();
    scene.add(group);

    // Parametric 3D Harmonic RF / Lissajous Knot
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.92, 0.065, 180, 16, 2, 3),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.72,
        roughness: 0.18,
        metalness: 0.78,
      })
    );
    group.add(knot);

    // Outer calibrated copper reticle ring
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.022, 12, 72),
      new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xb45309,
        emissiveIntensity: 0.45,
        roughness: 0.22,
        metalness: 0.88,
      })
    );
    ring1.rotation.x = Math.PI / 2.6;
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.68, 0.012, 10, 72),
      new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.7 })
    );
    ring2.rotation.y = Math.PI / 3;
    group.add(ring2);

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

    runtime.start((dt, elapsed) => {
      if (!isReducedMotion) {
        knot.rotation.y = elapsed * 0.35;
        knot.rotation.x = elapsed * 0.22;
        ring1.rotation.z = -elapsed * 0.2;
        ring2.rotation.x = elapsed * 0.14;
      }
      group.rotation.y += (pointerX * 0.4 - group.rotation.y) * Math.min(1, dt * 4);
      group.rotation.x += (pointerY * 0.25 - group.rotation.x) * Math.min(1, dt * 4);
    });

    return () => {
      el.removeEventListener('pointermove', onMove);
      runtime.dispose();
    };
  }, []);

  if (webglFailed) return null;

  return (
    <div className="stage-grid-bg relative h-[280px] w-full overflow-hidden rounded-xl border border-stage-border sm:h-[360px]">
      <div ref={containerRef} className="h-full w-full" />
      <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-[#9CA8B6]">
        RF HARMONIC · 144 MHz · PHASE LOCK
      </span>
    </div>
  );
};

export default ContactSignalScene;

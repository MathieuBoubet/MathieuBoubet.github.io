import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MIN_FRAME_MS } from './scheduling';

export interface SceneRuntimeOptions {
  container: HTMLElement;
  alpha?: boolean;
  fov?: number;
  cameraPosition?: [number, number, number];
  lookAt?: [number, number, number];
  enableEnv?: boolean;
  enableShadows?: boolean;
}

export interface ManagedRuntime {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  isReducedMotion: boolean;
  isVisible: () => boolean;
  start: (onFrame: (dt: number, elapsed: number) => void) => void;
  dispose: () => void;
}

export function createManagedRuntime(opts: SceneRuntimeOptions): ManagedRuntime {
  const {
    container,
    alpha = true,
    fov = 36,
    cameraPosition = [0, 2.2, 5.2],
    lookAt = [0, 0, 0],
    enableEnv = true,
    enableShadows = true,
  } = opts;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const isReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();

  const width = Math.max(container.clientWidth, 1);
  const height = Math.max(container.clientHeight, 1);

  const camera = new THREE.PerspectiveCamera(fov, width / height, 0.3, 120);
  camera.position.set(...cameraPosition);
  camera.lookAt(...lookAt);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha,
    powerPreference: 'high-performance',
  });

  const maxDpr = isMobile ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(width, height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (enableShadows && !isMobile) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
  }
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  let pmremGenerator: THREE.PMREMGenerator | null = null;
  let envRT: THREE.WebGLRenderTarget | null = null;

  if (enableEnv) {
    pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
  }

  let visible = true;
  let disposed = false;
  let rafId: number | null = null;
  let lastTime = performance.now();
  const startTime = lastTime;

  const resizeObserver = new ResizeObserver((entries) => {
    if (disposed) return;
    const entry = entries[0];
    if (!entry) return;
    const w = Math.max(Math.floor(entry.contentRect.width), 1);
    const h = Math.max(Math.floor(entry.contentRect.height), 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  });
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  intersectionObserver.observe(container);

  const start = (onFrame: (dt: number, elapsed: number) => void) => {
    const loop = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(loop);
      if (!visible || document.hidden) {
        lastTime = now;
        return;
      }
      if (now - lastTime < MIN_FRAME_MS) return;
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      const elapsed = Math.max(0, (now - startTime) / 1000);
      onFrame(dt, elapsed);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(loop);
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    if (rafId !== null) cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();

    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
        obj.geometry?.dispose();
        const mat = obj.material;
        if (Array.isArray(mat)) {
          mat.forEach((m) => disposeMaterial(m));
        } else if (mat) {
          disposeMaterial(mat);
        }
      }
    });

    envRT?.dispose();
    pmremGenerator?.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };

  return {
    scene,
    camera,
    renderer,
    isReducedMotion,
    isVisible: () => visible,
    start,
    dispose,
  };
}

function disposeMaterial(mat: THREE.Material) {
  const anyMat = mat as unknown as Record<string, unknown>;
  for (const key of Object.keys(anyMat)) {
    const val = anyMat[key];
    if (val instanceof THREE.Texture && !val.userData?.__cached) {
      val.dispose();
    }
  }
  mat.dispose();
}

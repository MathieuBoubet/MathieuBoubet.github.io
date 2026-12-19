import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface PersistentStageOptions {
  alpha?: boolean;
  fov?: number;
  cameraPosition?: [number, number, number];
  lookAt?: [number, number, number];
  enableEnv?: boolean;
  enableShadows?: boolean;
  onContextLost?: () => void;
}

export interface PersistentStage {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  isReducedMotion: boolean;
  /**
   * Attaches the cached WebGL canvas into a React host container, resizes immediately,
   * renders frame 0, starts the RAF loop, and returns a detach() cleanup that pauses
   * rendering at 0% CPU/GPU while keeping all GPU shaders/textures warm in memory.
   */
  attach: (
    container: HTMLElement,
    onFrame: (dt: number, elapsed: number) => void,
    onFirstRender?: () => void
  ) => () => void;
  /** Whether the canvas is currently mounted inside a visible host container */
  isAttached: () => boolean;
  /** Pre-uploads textures and asynchronously compiles GPU shaders offscreen before navigation */
  warmUp: (width?: number, height?: number) => Promise<void>;
  /** Uploads textures & compiles shaders for a standalone Object3D against this stage's lighting */
  warmObject: (obj: THREE.Object3D) => Promise<void>;
  disposePermanent: () => void;
}

function uploadObjectTextures(renderer: THREE.WebGLRenderer, root: THREE.Object3D): void {
  const seen = new Set<THREE.Texture>();
  const uploadMat = (mat: THREE.Material) => {
    const m = mat as unknown as Record<string, unknown>;
    const texKeys = ['map', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap'];
    for (const k of texKeys) {
      const val = m[k];
      if (val instanceof THREE.Texture && !seen.has(val)) {
        seen.add(val);
        renderer.initTexture(val);
      }
    }
  };

  root.traverse((node) => {
    if (node instanceof THREE.Mesh || node instanceof THREE.Points || node instanceof THREE.Line) {
      const mat = node.material;
      if (Array.isArray(mat)) {
        mat.forEach(uploadMat);
      } else if (mat) {
        uploadMat(mat);
      }
    }
  });
}

/**
 * Creates a reusable, memory-cached Three.js WebGL stage.
 * Navigating away pauses RAF (0% CPU/GPU) and detaches the canvas without destroying
 * compiled shaders, PMREM cubemaps, or procedural 3D models — making revisits instant (<5ms).
 */
export function createPersistentStage(opts: PersistentStageOptions = {}): PersistentStage {
  const {
    alpha = true,
    fov = 36,
    cameraPosition = [0, 2.2, 5.2],
    lookAt = [0, 0, 0],
    enableEnv = true,
    enableShadows = true,
    onContextLost,
  } = opts;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const isReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 16 / 9, 0.08, 120);
  camera.position.set(...cameraPosition);
  camera.lookAt(...lookAt);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha,
    powerPreference: 'high-performance',
  });

  const maxDpr = isMobile ? 1.5 : 1.75;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (enableShadows && !isMobile) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';

  let pmremGenerator: THREE.PMREMGenerator | null = null;
  let envRT: THREE.WebGLRenderTarget | null = null;

  if (enableEnv) {
    pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
  }

  let permanentlyDisposed = false;
  let activeDetach: (() => void) | null = null;
  const epochStart = performance.now();

  const handleContextLost = (e: Event) => {
    e.preventDefault();
    activeDetach?.();
    onContextLost?.();
  };
  renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

  const attach = (
    container: HTMLElement,
    onFrame: (dt: number, elapsed: number) => void,
    onFirstRender?: () => void
  ) => {
    if (permanentlyDisposed) return () => {};

    // Cleanly detach from any previous host before re-parenting
    activeDetach?.();

    const syncSize = (w: number, h: number) => {
      const safeW = Math.max(Math.floor(w), 1);
      const safeH = Math.max(Math.floor(h), 1);
      camera.aspect = safeW / safeH;
      camera.updateProjectionMatrix();
      renderer.setSize(safeW, safeH, false);
    };

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    syncSize(container.clientWidth, container.clientHeight);

    let visible = true;
    let detached = false;
    let rafId: number | null = null;
    let lastTime = performance.now();

    const resizeObserver = new ResizeObserver((entries) => {
      if (detached) return;
      const entry = entries[0];
      if (!entry) return;
      syncSize(entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    // Render frame 0 synchronously so the canvas is never blank when revealed
    const initElapsed = Math.max(0, (performance.now() - epochStart) / 1000);
    onFrame(0, initElapsed);
    renderer.render(scene, camera);
    onFirstRender?.();

    const loop = (now: number) => {
      if (detached || permanentlyDisposed) return;
      rafId = requestAnimationFrame(loop);
      if (!visible || document.hidden) {
        lastTime = now;
        return;
      }
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      const elapsed = Math.max(0, (now - epochStart) / 1000);
      onFrame(dt, elapsed);
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(loop);

    const detach = () => {
      if (detached) return;
      detached = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      if (activeDetach === detach) {
        activeDetach = null;
      }
    };

    activeDetach = detach;
    return detach;
  };

  const isAttached = () => activeDetach !== null;

  const warmUp = async (width = 640, height = 360) => {
    if (permanentlyDisposed) return;
    if (!isAttached()) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }
    uploadObjectTextures(renderer, scene);
    try {
      await renderer.compileAsync(scene, camera);
    } catch {
      if (!permanentlyDisposed) {
        renderer.compile(scene, camera);
      }
    }
    // Render 1 quiet offscreen frame so shadow maps, VAOs, and GPU pipelines are 100% resident
    if (!permanentlyDisposed && !isAttached()) {
      renderer.render(scene, camera);
    }
  };

  const warmObject = async (obj: THREE.Object3D) => {
    if (permanentlyDisposed) return;
    uploadObjectTextures(renderer, obj);
    try {
      await renderer.compileAsync(obj, camera, scene);
    } catch {
      if (!permanentlyDisposed) {
        renderer.compile(obj, camera, scene);
      }
    }
  };

  const disposePermanent = () => {
    if (permanentlyDisposed) return;
    permanentlyDisposed = true;
    activeDetach?.();
    renderer.domElement.removeEventListener('webglcontextlost', handleContextLost, false);
    envRT?.dispose();
    pmremGenerator?.dispose();
    renderer.dispose();
  };

  return {
    scene,
    camera,
    renderer,
    isReducedMotion,
    attach,
    isAttached,
    warmUp,
    warmObject,
    disposePermanent,
  };
}

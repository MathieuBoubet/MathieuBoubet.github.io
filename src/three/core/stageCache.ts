import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MIN_FRAME_MS, runSteps, waitIdle, yieldToMain } from './scheduling';

export interface PersistentStageOptions {
  alpha?: boolean;
  fov?: number;
  cameraPosition?: [number, number, number];
  lookAt?: [number, number, number];
  enableEnv?: boolean;
  enableShadows?: boolean;
  /**
   * Écart minimal entre deux recalculs des ombres. Une grande scène presque immobile n'a pas besoin
   * de les refaire à chaque image ; sans valeur, elles suivent l'image.
   */
  shadowIntervalMs?: number;
  /** La carte graphique a repris son contexte : la scène en mémoire est perdue, il faut l'oublier */
  onContextLost?: () => void;
}

export interface PersistentStage {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  isReducedMotion: boolean;
  /**
   * Attaches the cached WebGL canvas into a React host container, resizes immediately, renders
   * frame 0 as soon as the shaders are compiled (immediately once primed), starts the RAF loop,
   * and returns a detach() cleanup that pauses rendering at 0% CPU/GPU while keeping all GPU
   * shaders/textures warm in memory.
   * `onLost` est appelé si le navigateur retire la 3D pendant l'affichage : la scène est à reconstruire.
   */
  attach: (
    container: HTMLElement,
    onFrame: (dt: number, elapsed: number) => void,
    onFirstRender?: () => void,
    onLost?: () => void
  ) => () => void;
  /** Whether the canvas is currently mounted inside a visible host container */
  isAttached: () => boolean;
  /** Mouvement réduit : redessine un moment après un changement qui ne vient pas du visiteur */
  wake: () => void;
  /** To call after adding objects whose shaders were never compiled: the next attach() waits for them */
  invalidate: () => void;
  /** Pre-uploads textures and asynchronously compiles GPU shaders offscreen before navigation */
  warmUp: (width?: number, height?: number) => Promise<void>;
  /** Uploads textures & compiles shaders for a standalone Object3D against this stage's lighting */
  warmObject: (obj: THREE.Object3D) => Promise<void>;
  disposePermanent: () => void;
}

/** Mouvement réduit : durée pendant laquelle on dessine encore après une action, le temps que tout se pose. */
const SETTLE_MS = 1500;
const WAKE_EVENTS = ['pointerdown', 'pointermove', 'wheel', 'keydown', 'focusin', 'click'] as const;

const TEXTURE_SLOTS = ['map', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap'];

function* uploadTextureSteps(
  renderer: THREE.WebGLRenderer,
  root: THREE.Object3D
): Generator<void, void> {
  const textures = new Set<THREE.Texture>();
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh || node instanceof THREE.Points || node instanceof THREE.Line)) return;
    const mats: THREE.Material[] = Array.isArray(node.material) ? node.material : [node.material];
    for (const mat of mats) {
      if (!mat) continue;
      for (const slot of TEXTURE_SLOTS) {
        const tex = (mat as unknown as Record<string, unknown>)[slot];
        if (tex instanceof THREE.Texture) textures.add(tex);
      }
    }
  });
  for (const tex of textures) {
    renderer.initTexture(tex);
    yield;
  }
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
    shadowIntervalMs = 0,
    onContextLost,
  } = opts;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const isReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 16 / 9, 0.3, 120);
  camera.position.set(...cameraPosition);
  camera.lookAt(...lookAt);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha,
    powerPreference: 'high-performance',
  });

  const maxDpr = isMobile ? 1.5 : 1.75;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  // Lire le journal de compilation force à attendre le pilote : utile en développement seulement
  renderer.debug.checkShaderErrors = import.meta.env.DEV;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  if (enableShadows && !isMobile) {
    renderer.shadowMap.enabled = true;
    // PCFSoftShadowMap n'existe plus dans three : il était remplacé au premier rendu, ce qui changeait
    // la signature de tous les shaders et annulait leur compilation en arrière-plan.
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = shadowIntervalMs === 0;
    renderer.shadowMap.needsUpdate = true;
  }
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';

  let pmremGenerator: THREE.PMREMGenerator | null = null;
  let envRT: THREE.WebGLRenderTarget | null = null;

  const ensureEnvironment = () => {
    if (!enableEnv || envRT) return;
    pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
  };

  let permanentlyDisposed = false;
  let primedRevision = -1;
  let revision = 0;
  let priming: Promise<void> | null = null;

  /** Environnement, textures puis shaders, par petites tranches et sans attendre le pilote. */
  const prime = (): Promise<void> => {
    if (primedRevision === revision) return Promise.resolve();
    priming ??= (async () => {
      try {
        while (primedRevision !== revision && !permanentlyDisposed) {
          const target = revision;
          ensureEnvironment();
          await yieldToMain();
          await runSteps(uploadTextureSteps(renderer, scene), () => true);
          if (permanentlyDisposed) return;
          await renderer.compileAsync(scene, camera);
          primedRevision = target;
        }
      } finally {
        priming = null;
      }
    })();
    return priming;
  };
  let activeDetach: (() => void) | null = null;
  let activeOnLost: (() => void) | null = null;
  let activeWake: (() => void) | null = null;
  const epochStart = performance.now();

  const handleContextLost = (e: Event) => {
    e.preventDefault();
    const notifyHost = activeOnLost;
    onContextLost?.();
    disposePermanent();
    notifyHost?.();
  };
  renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

  const attach = (
    container: HTMLElement,
    onFrame: (dt: number, elapsed: number) => void,
    onFirstRender?: () => void,
    onLost?: () => void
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
    let lastShadows = 0;
    let awakeUntil = lastTime + SETTLE_MS;

    const wake = () => {
      awakeUntil = performance.now() + SETTLE_MS;
    };
    if (isReducedMotion) {
      WAKE_EVENTS.forEach((type) => window.addEventListener(type, wake, { passive: true }));
    }

    const resizeObserver = new ResizeObserver((entries) => {
      if (detached) return;
      const entry = entries[0];
      if (!entry) return;
      syncSize(entry.contentRect.width, entry.contentRect.height);
      wake();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        wake();
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const loop = (now: number) => {
      if (detached || permanentlyDisposed) return;
      rafId = requestAnimationFrame(loop);
      if (!visible || document.hidden || (isReducedMotion && now > awakeUntil)) {
        lastTime = now;
        return;
      }
      if (now - lastTime < MIN_FRAME_MS) return;
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      const elapsed = Math.max(0, (now - epochStart) / 1000);
      onFrame(dt, elapsed);
      if (shadowIntervalMs > 0 && now - lastShadows >= shadowIntervalMs) {
        lastShadows = now;
        renderer.shadowMap.needsUpdate = true;
      }
      renderer.render(scene, camera);
    };

    const begin = () => {
      if (detached || permanentlyDisposed) return;
      lastTime = performance.now();
      wake();
      renderer.shadowMap.needsUpdate = true;
      onFrame(0, Math.max(0, (lastTime - epochStart) / 1000));
      renderer.render(scene, camera);
      onFirstRender?.();
      rafId = requestAnimationFrame(loop);
    };
    if (primedRevision === revision) {
      begin();
    } else {
      // En cas d'échec de la préparation, le premier rendu compile lui-même ce qui manque
      void prime().then(begin, begin);
    }

    const detach = () => {
      if (detached) return;
      detached = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      WAKE_EVENTS.forEach((type) => window.removeEventListener(type, wake));
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      if (activeDetach === detach) {
        activeDetach = null;
        activeOnLost = null;
        activeWake = null;
      }
    };

    activeDetach = detach;
    activeWake = wake;
    activeOnLost = onLost ?? null;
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
    await prime();
    await waitIdle(400);
    // Render 1 quiet offscreen frame so shadow maps, VAOs, and GPU pipelines are 100% resident
    if (!permanentlyDisposed && !isAttached()) {
      renderer.render(scene, camera);
    }
  };

  const warmObject = async (obj: THREE.Object3D) => {
    if (permanentlyDisposed) return;
    ensureEnvironment();
    await runSteps(uploadTextureSteps(renderer, obj), () => true);
    if (permanentlyDisposed) return;
    await renderer.compileAsync(obj, camera, scene);
  };

  function disposePermanent() {
    if (permanentlyDisposed) return;
    permanentlyDisposed = true;
    activeDetach?.();
    renderer.domElement.removeEventListener('webglcontextlost', handleContextLost, false);
    envRT?.dispose();
    pmremGenerator?.dispose();
    renderer.dispose();
  }

  return {
    scene,
    camera,
    renderer,
    isReducedMotion,
    attach,
    isAttached,
    wake: () => activeWake?.(),
    invalidate: () => {
      revision += 1;
    },
    warmUp,
    warmObject,
    disposePermanent,
  };
}

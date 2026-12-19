import { createPersistentStage, type PersistentStage } from '../core/stageCache';
import { buildAtelierHall } from './buildAtelierHall';
import type { BuiltHallScene } from './hallArchKit';

export interface CachedAtelierHall {
  stage: PersistentStage;
  built: BuiltHallScene;
}

/** Module-level in-memory cache: Atelier 3D builds once per session and re-attaches in <5ms */
let cachedAtelierHall: CachedAtelierHall | null = null;
let atelierWarmed = false;
let warmPromise: Promise<void> | null = null;

export function isAtelierHallCached(): boolean {
  return cachedAtelierHall !== null;
}

export function isAtelierHallWarmed(): boolean {
  return cachedAtelierHall !== null && atelierWarmed;
}

export function getOrCreateAtelierHall(): CachedAtelierHall {
  if (cachedAtelierHall) return cachedAtelierHall;

  const stage = createPersistentStage({
    alpha: false,
    fov: 39,
    cameraPosition: [0.06, 2.38, 11.45],
    lookAt: [0.06, 1.56, -1.05],
    enableEnv: true,
    enableShadows: true,
    onContextLost: () => {
      cachedAtelierHall = null;
      atelierWarmed = false;
      warmPromise = null;
    },
  });

  const built = buildAtelierHall(stage.scene);
  cachedAtelierHall = { stage, built };
  return cachedAtelierHall;
}

/**
 * Quietly constructs the 3D Atelier Hall, uploads CanvasTextures, compiles shaders
 * asynchronously via KHR_parallel_shader_compile, and renders 1 offscreen warm-up frame
 * so navigating to /projets opens the 3D Atelier instantaneously.
 */
export function warmAtelierHall(): Promise<void> {
  if (atelierWarmed && cachedAtelierHall) return Promise.resolve();
  if (warmPromise) return warmPromise;

  warmPromise = (async () => {
    try {
      const { stage } = getOrCreateAtelierHall();
      await stage.warmUp(640, 360);
      if (cachedAtelierHall) {
        atelierWarmed = true;
      }
    } catch {
      // Ignore background warmup errors (e.g. WebGL unavailable); foreground mount handles fallback
    } finally {
      warmPromise = null;
    }
  })();

  return warmPromise;
}

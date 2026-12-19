import { allProjects, projectPoles, type Model3DKind, type ProjectPole } from '../content/projects';

interface ModelTask {
  key: string;
  modelKind: Model3DKind;
  accentHex: string;
}

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
};

type NetworkNavigator = Navigator & {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
};

let showroomChunkPrefetched = false;
let workbenchChunkPrefetched = false;
let hallWarmDone = false;
let hallWarmStarted = false;
let workbenchStageWarmDone = false;
let modelsBeforeHall = false;
let workerRunning = false;
let bgPrewarmStarted = false;
let bgStartTimer: number | null = null;
let urgentMode = false;

/**
 * Called by ShowroomHallScene once mounted directly (e.g. direct navigation to /projets)
 * so the background worker skips straight to warming the Workbench & project models.
 */
export function markAtelierHallReady(): void {
  hallWarmStarted = true;
  hallWarmDone = true;
}

const completedModelKeys = new Set<string>();
const pendingModels: ModelTask[] = [];
let defaultQueueSeeded = false;

function makeKey(kind: Model3DKind, accentHex: string): string {
  return `${kind}:${accentHex.toLowerCase()}`;
}

function isDataSaverEnabled(): boolean {
  if (typeof navigator === 'undefined') return false;
  return Boolean((navigator as NetworkNavigator).connection?.saveData);
}

function isConstrainedDevice(): boolean {
  if (typeof window === 'undefined') return true;
  const mem = (navigator as NetworkNavigator).deviceMemory;
  const isSmallScreen = window.innerWidth < 768;
  return isSmallScreen || (typeof mem === 'number' && mem < 3);
}

/**
 * Seeds a round-robin warmup list across all 4 poles so the 1st project of EVERY pole
 * warms first, followed by 2nd of every pole, etc.
 */
function ensureDefaultQueueSeeded(): void {
  if (defaultQueueSeeded) return;
  defaultQueueSeeded = true;

  const byPole = projectPoles.map((pole) => allProjects.filter((p) => p.pole === pole.id));
  const maxLen = Math.max(...byPole.map((list) => list.length));
  const seen = new Set<string>(pendingModels.map((m) => m.key));
  const maxBackgroundCount = isConstrainedDevice() ? projectPoles.length : Number.POSITIVE_INFINITY;
  let added = 0;

  for (let round = 0; round < maxLen; round++) {
    for (const list of byPole) {
      if (added >= maxBackgroundCount) return;
      const proj = list[round];
      if (!proj) continue;
      const key = makeKey(proj.modelKind, proj.accentHex);
      if (seen.has(key) || completedModelKeys.has(key)) continue;
      seen.add(key);
      pendingModels.push({ key, modelKind: proj.modelKind, accentHex: proj.accentHex });
      added++;
    }
  }
}

function enqueueFront(items: { modelKind: Model3DKind; accentHex: string }[]): void {
  // Insert in reverse so items[0] ends up at index 0 of pendingModels
  for (let i = items.length - 1; i >= 0; i--) {
    const item = items[i];
    const key = makeKey(item.modelKind, item.accentHex);
    if (completedModelKeys.has(key)) continue;
    const existingIdx = pendingModels.findIndex((m) => m.key === key);
    if (existingIdx !== -1) {
      pendingModels.splice(existingIdx, 1);
    }
    pendingModels.unshift({ key, modelKind: item.modelKind, accentHex: item.accentHex });
  }
}

function waitWhenVisible(): Promise<void> {
  if (typeof document === 'undefined' || !document.hidden) return Promise.resolve();
  return new Promise((resolve) => {
    const onVis = () => {
      if (!document.hidden) {
        document.removeEventListener('visibilitychange', onVis);
        resolve();
      }
    };
    document.addEventListener('visibilitychange', onVis);
  });
}

function waitIdleSlice(minDelayMs: number, idleTimeoutMs: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      const win = window as IdleWindow;
      if (typeof win.requestIdleCallback === 'function') {
        win.requestIdleCallback(() => resolve(), { timeout: idleTimeoutMs });
      } else {
        requestAnimationFrame(() => resolve());
      }
    }, minDelayMs);
  });
}

/**
 * Prefetches JS bundles for the 3D Showroom Hall + its cache module.
 */
export function prefetchShowroomHall(): void {
  if (!showroomChunkPrefetched) {
    showroomChunkPrefetched = true;
    void import('./ShowroomHallScene');
    void import('./hall/atelierHallCache');
  }
}

/**
 * Prefetches JS bundles for the 3D Project Workbench + its cache module.
 */
export function prefetchProjectWorkbench(): void {
  if (!workbenchChunkPrefetched) {
    workbenchChunkPrefetched = true;
    void import('./ProjectWorkbenchScene');
    void import('./core/workbenchStageCache');
  }
}

/**
 * Background cooperative worker:
 * 1. Warms the 3D Atelier Hall (WebGL + PMREM + scene + async shader compile + 1 offscreen frame)
 * 2. Warms the single persistent Workbench stage (WebGL + PMREM + Turntable)
 * 3. Progressively builds & GPU-compiles each 3D project model 1-by-1 in gentle idle slices
 *    (round-robin across poles, dynamically re-prioritized on user hover/navigation).
 */
async function runWarmupWorker(): Promise<void> {
  if (workerRunning || typeof window === 'undefined') return;
  workerRunning = true;

  try {
    prefetchShowroomHall();
    prefetchProjectWorkbench();

    // Phase 1 (default flow from Home/non-gallery pages): warm Atelier 3D Hall first
    if (!hallWarmDone && !modelsBeforeHall) {
      await waitWhenVisible();
      if (!urgentMode) {
        await waitIdleSlice(60, 900);
      }
      hallWarmStarted = true;
      const { warmAtelierHall } = await import('./hall/atelierHallCache');
      await warmAtelierHall();
      hallWarmDone = true;
    }

    // Phase 2: Persistent Workbench Stage (WebGL + PMREM + Turntable)
    if (!workbenchStageWarmDone) {
      await waitWhenVisible();
      await waitIdleSlice(urgentMode ? 24 : 120, urgentMode ? 250 : 1200);
      const { warmWorkbenchStage } = await import('./core/workbenchStageCache');
      await warmWorkbenchStage();
      workbenchStageWarmDone = true;
    }

    // Phase 3: Individual 3D Project Models (1 per idle slice, yielding to UI between every model)
    ensureDefaultQueueSeeded();
    const { warmWorkbenchModel, isWorkbenchModelCompiled } = await import(
      './core/workbenchStageCache'
    );

    let warmedInBurst = 0;
    while (pendingModels.length > 0) {
      await waitWhenVisible();
      const delay = urgentMode ? 32 : 140;
      const timeout = urgentMode ? 300 : 1400;
      await waitIdleSlice(delay, timeout);

      const next = pendingModels.shift();
      if (!next) break;
      if (completedModelKeys.has(next.key) || isWorkbenchModelCompiled(next.modelKind, next.accentHex)) {
        completedModelKeys.add(next.key);
        continue;
      }

      await warmWorkbenchModel(next.modelKind, next.accentHex);
      completedModelKeys.add(next.key);
      warmedInBurst++;

      // After warming the active pole's urgent burst on a deep-link, quietly warm Atelier Hall too
      if (modelsBeforeHall && !hallWarmDone && warmedInBurst >= 4) {
        modelsBeforeHall = false;
        urgentMode = false;
        await waitWhenVisible();
        await waitIdleSlice(160, 1200);
        hallWarmStarted = true;
        const { warmAtelierHall } = await import('./hall/atelierHallCache');
        await warmAtelierHall();
        hallWarmDone = true;
      } else if (urgentMode && warmedInBurst >= 6) {
        urgentMode = false;
      }
    }

    // Final catch-up: if Atelier Hall still wasn't warmed (e.g. small pole deep-link), warm it now
    if (!hallWarmDone) {
      modelsBeforeHall = false;
      await waitWhenVisible();
      await waitIdleSlice(160, 1200);
      hallWarmStarted = true;
      const { warmAtelierHall } = await import('./hall/atelierHallCache');
      await warmAtelierHall();
      hallWarmDone = true;
    }
  } catch {
    // Background prewarming must never crash the UI
  } finally {
    workerRunning = false;
    urgentMode = false;
  }
}

/**
 * Starts silent progressive 3D prewarming after initial page paint.
 * Safe to call from multiple components; runs once per session and shortens pending wait
 * when invoked with a smaller delay (e.g. immediately after HeroPcbScene's first render).
 */
export function startBackground3DPrewarm(opts?: { delayMs?: number }): void {
  if (typeof window === 'undefined') return;
  if (isDataSaverEnabled()) return;

  const delayMs = opts?.delayMs ?? 900;

  if (workerRunning) return;
  if (bgPrewarmStarted && bgStartTimer === null) {
    // Worker already finished earlier — only restart if new pending models were added
    if (!hallWarmDone || !workbenchStageWarmDone || pendingModels.length > 0) {
      void runWarmupWorker();
    }
    return;
  }

  // If a longer fallback timer is pending and HeroPcbScene finished early, accelerate it!
  if (bgStartTimer !== null) {
    window.clearTimeout(bgStartTimer);
    bgStartTimer = null;
  }

  bgPrewarmStarted = true;
  prefetchShowroomHall();
  prefetchProjectWorkbench();

  bgStartTimer = window.setTimeout(() => {
    bgStartTimer = null;
    void runWarmupWorker();
  }, delayMs);
}

/**
 * Legacy-compatible alias used on HomePage mount.
 */
export function prefetch3DChunksOnIdle(): void {
  startBackground3DPrewarm({ delayMs: 1100 });
}

/**
 * Triggered on hovering/focusing "Projets" / "Galerie 3D" CTA: immediately warms Atelier 3D!
 */
export function prioritizeAtelierHall(): void {
  if (typeof window === 'undefined') return;
  prefetchShowroomHall();
  prefetchProjectWorkbench();

  if (hallWarmDone) {
    startBackground3DPrewarm({ delayMs: 50 });
    return;
  }

  urgentMode = true;
  if (!hallWarmStarted) {
    hallWarmStarted = true;
    void import('./hall/atelierHallCache').then(({ warmAtelierHall }) =>
      warmAtelierHall().then(() => {
        hallWarmDone = true;
        startBackground3DPrewarm({ delayMs: 80 });
      })
    );
  }
}

/**
 * Triggered when hovering a Pole in the 3D Atelier or entering a Pole gallery room:
 * moves EVERY project in that pole to the front of the prewarm queue!
 */
export function prioritizePoleModels(pole: ProjectPole): void {
  if (typeof window === 'undefined') return;
  prefetchProjectWorkbench();

  const poleProjects = allProjects.filter((p) => p.pole === pole);
  enqueueFront(
    poleProjects.map((p) => ({
      modelKind: p.modelKind,
      accentHex: p.accentHex,
    }))
  );
  urgentMode = true;
  if (!hallWarmDone) {
    modelsBeforeHall = true;
  }

  // Kick Workbench warmup directly if Atelier isn't blocking it
  if (!workbenchStageWarmDone) {
    void import('./core/workbenchStageCache').then(({ warmWorkbenchStage }) =>
      warmWorkbenchStage().then(() => {
        workbenchStageWarmDone = true;
        if (!workerRunning) void runWarmupWorker();
      })
    );
  } else if (!workerRunning) {
    void runWarmupWorker();
  }
}

/**
 * Triggered when hovering a specific project tab, chevron, or Index card:
 * warms that exact 3D model immediately!
 */
export function prioritizeProjectModel(modelKind: Model3DKind, accentHex: string): void {
  if (typeof window === 'undefined') return;
  const key = makeKey(modelKind, accentHex);
  if (completedModelKeys.has(key)) return;

  prefetchProjectWorkbench();
  enqueueFront([{ modelKind, accentHex }]);
  urgentMode = true;

  void import('./core/workbenchStageCache').then(async ({ warmWorkbenchStage, warmWorkbenchModel }) => {
    if (!workbenchStageWarmDone) {
      await warmWorkbenchStage();
      workbenchStageWarmDone = true;
    }
    await warmWorkbenchModel(modelKind, accentHex);
    completedModelKeys.add(key);
    const idx = pendingModels.findIndex((m) => m.key === key);
    if (idx !== -1) pendingModels.splice(idx, 1);
  });
}

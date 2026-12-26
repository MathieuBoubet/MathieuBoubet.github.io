import { siteProjects } from 'virtual:site-index';
import type { Model3DKind, ProjectPole } from '../content/projects/schema';
import { waitIdle } from './core/scheduling';

/**
 * Préparation de la 3D en arrière-plan.
 *
 * - Pages de texte, sur ordinateur : seul le code est téléchargé, une fois la page chargée. L'atelier n'est construit
 *   d'avance que sur une machine confortable, après quelques secondes de calme.
 * - Survol d'un lien vers une scène 3D : la scène visée est préparée tout de suite.
 * - Dans l'atelier : un modèle par pôle, puis ceux du pôle survolé.
 */

interface ModelTask {
  modelKind: Model3DKind;
  accentHex: string;
}

type CapabilityNavigator = Navigator & {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
};

const keyOf = (m: ModelTask) => `${m.modelKind}:${m.accentHex.toLowerCase()}`;

const queue: ModelTask[] = [];
const doneModels = new Set<string>();
let queueRunning = false;
let hallTimer: number | null = null;

function isDataSaverEnabled(): boolean {
  return Boolean((navigator as CapabilityNavigator).connection?.saveData);
}

function isConstrainedDevice(): boolean {
  const mem = (navigator as CapabilityNavigator).deviceMemory;
  return (
    window.innerWidth < 768 ||
    (typeof mem === 'number' && mem < 4) ||
    (navigator.hardwareConcurrency || 8) <= 4
  );
}

function whenVisible(): Promise<void> {
  if (!document.hidden) return Promise.resolve();
  return new Promise((resolve) => {
    const onChange = () => {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', onChange);
      resolve();
    };
    document.addEventListener('visibilitychange', onChange);
  });
}

const importHallScene = () => import('./ShowroomHallScene');
const importHallCache = () => import('./hall/atelierHallCache');
const importWorkbenchScene = () => import('./ProjectWorkbenchScene');
const importWorkbenchCache = () => import('./core/workbenchStageCache');

const ignore = () => undefined;

function download3DCode(): void {
  importHallScene().catch(ignore);
  importHallCache().catch(ignore);
  importWorkbenchScene().catch(ignore);
}

/** Ouverture du menu sur téléphone : le visiteur va peut-être vers l'atelier. */
export function prefetch3DChunksNow(): void {
  if (!isDataSaverEnabled()) download3DCode();
}

/**
 * Télécharge le code des scènes 3D sans rien construire. Sur téléphone, on attend un geste
 * (ouverture du menu) : une page de texte n'a pas à coûter 217 Ko de 3D.
 */
export function prefetch3DChunksOnIdle(): void {
  if (isDataSaverEnabled() || isConstrainedDevice()) return;
  const start = () => void waitIdle(4000).then(download3DCode);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}

/** Construit l'atelier d'avance si la machine le permet et que la page est restée ouverte. */
export function warmAtelierHallWhenCalm(delayMs = 2500): void {
  if (hallTimer !== null || isDataSaverEnabled() || isConstrainedDevice()) return;
  hallTimer = window.setTimeout(() => {
    void whenVisible()
      .then(() => waitIdle(4000))
      .then(importHallCache)
      .then(({ warmAtelierHall }) => warmAtelierHall())
      .catch(ignore);
  }, delayMs);
}

/** Survol ou focus d'un lien vers l'atelier : on le prépare immédiatement. */
export function prioritizeAtelierHall(): void {
  importHallScene().catch(ignore);
  importHallCache()
    .then(({ hurryAtelierHall, warmAtelierHall }) => {
      hurryAtelierHall();
      return warmAtelierHall();
    })
    .catch(ignore);
}

async function runQueue(): Promise<void> {
  if (queueRunning) return;
  queueRunning = true;
  try {
    const { warmWorkbenchStage, warmWorkbenchModel } = await importWorkbenchCache();
    while (queue.length > 0) {
      await whenVisible();
      await waitIdle(600);
      await warmWorkbenchStage();
      const next = queue.shift();
      if (!next || doneModels.has(keyOf(next))) continue;
      await warmWorkbenchModel(next.modelKind, next.accentHex);
      doneModels.add(keyOf(next));
    }
  } catch {
    // La préparation d'avance ne doit jamais casser la page
  } finally {
    queueRunning = false;
  }
}

/** Place ces modèles en tête de file, dans l'ordre donné. */
function warmModelsNext(items: ModelTask[]): void {
  if (isDataSaverEnabled()) return;
  const fresh = items.filter((m) => !doneModels.has(keyOf(m)));
  if (fresh.length === 0) return;
  const keys = new Set(fresh.map(keyOf));
  const others = queue.filter((m) => !keys.has(keyOf(m)));
  queue.splice(0, queue.length, ...fresh, ...others);
  importWorkbenchScene().catch(ignore);
  void runQueue();
}

export function prioritizePoleModels(pole: ProjectPole): void {
  warmModelsNext(siteProjects.filter((p) => p.pole === pole));
}

export function prioritizeProjectModel(modelKind: Model3DKind, accentHex: string): void {
  warmModelsNext([{ modelKind, accentHex }]);
}

/** Depuis l'atelier : le premier projet de chaque pôle, celui qui s'ouvre au clic. */
export function warmFirstModelOfEachPole(): void {
  if (isConstrainedDevice()) return;
  const firstOfEachPole = siteProjects.filter(
    (project, i) => siteProjects.findIndex((p) => p.pole === project.pole) === i
  );
  warmModelsNext(firstOfEachPole);
}

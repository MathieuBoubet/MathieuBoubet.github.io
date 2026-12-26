import { createPersistentStage, type PersistentStage } from '../core/stageCache';
import { runSteps } from '../core/scheduling';
import { buildAtelierHallSteps } from './buildAtelierHall';
import type { BuiltHallScene } from './hallArchKit';

export interface CachedAtelierHall {
  stage: PersistentStage;
  built: BuiltHallScene;
}

/** L'atelier est construit une seule fois par visite, puis ré-attaché tel quel. */
let hall: CachedAtelierHall | null = null;
let building: Promise<CachedAtelierHall> | null = null;
let warmed = false;
let warming: Promise<void> | null = null;
let urgent = false;

export function getCachedAtelierHall(): CachedAtelierHall | null {
  return hall;
}

export function isAtelierHallWarmed(): boolean {
  return hall !== null && warmed;
}

/** Le visiteur veut l'atelier maintenant : la préparation en cours n'attend plus les temps morts. */
export function hurryAtelierHall(): void {
  urgent = true;
}

/** Construit l'atelier par petites tranches. Un seul chantier, partagé par tous les appelants. */
export function ensureAtelierHall(): Promise<CachedAtelierHall> {
  if (hall) return Promise.resolve(hall);
  building ??= (async () => {
    let stage: PersistentStage | null = null;
    let onLost: (() => void) | null = null;
    try {
      stage = createPersistentStage({
        alpha: false,
        fov: 39,
        cameraPosition: [0.06, 2.38, 11.45],
        lookAt: [0.06, 1.56, -1.05],
        enableEnv: true,
        enableShadows: true,
        shadowIntervalMs: 66,
        onContextLost: () => {
          hall = null;
          warmed = false;
          onLost?.();
        },
      });
      let lost = false;
      onLost = () => {
        lost = true;
      };
      const built = await runSteps(buildAtelierHallSteps(stage.scene), () => urgent);
      if (lost) throw new Error('Contexte WebGL perdu pendant la construction');
      hall = { stage, built };
      return hall;
    } catch (err) {
      stage?.disposePermanent();
      throw err;
    } finally {
      building = null;
    }
  })();
  return building;
}

/** Prépare entièrement l'atelier hors écran pour que /projets s'ouvre sans attente. */
export function warmAtelierHall(): Promise<void> {
  if (isAtelierHallWarmed()) return Promise.resolve();
  warming ??= (async () => {
    try {
      const { stage } = await ensureAtelierHall();
      await stage.warmUp(640, 360);
      warmed = hall !== null;
    } catch {
      // WebGL indisponible : l'affichage direct de l'atelier gère le repli
    } finally {
      warming = null;
    }
  })();
  return warming;
}

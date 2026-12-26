import React, { useEffect, useRef, useState } from 'react';
import { Layers, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { StageLoader } from '../components/ui/StageLoader';
import { afterPaint } from './core/scheduling';
import { useStageRecovery } from './core/useStageRecovery';
import { buildHeroBoard, type HeroBoard } from './pcb/buildHeroBoard';
import { warmAtelierHallWhenCalm } from './preload';

let cachedBoard: HeroBoard | null = null;
let building: Promise<HeroBoard> | null = null;

function ensureHeroBoard(): Promise<HeroBoard> {
  if (cachedBoard) return Promise.resolve(cachedBoard);
  building ??= buildHeroBoard(() => {
    cachedBoard = null;
  })
    .then((board) => (cachedBoard = board))
    .finally(() => {
      building = null;
    });
  return building;
}

const START_TURN = -0.5;
/** Assemblée, on regarde la carte d'assez haut ; séparée, plus à plat pour voir entre les couches. */
const TILT = { together: 0.86, apart: 0.44 };

/** Ce que porte chaque couche de cuivre, d'après le fichier KiCad. */
const LAYER_LABELS = [
  { full: { fr: 'signaux et composants', en: 'signals and parts' }, short: { fr: 'signaux', en: 'signals' } },
  { full: { fr: 'plan de masse', en: 'ground plane' }, short: { fr: 'masse', en: 'ground' } },
  { full: { fr: '±12 V et commandes', en: '±12 V and control lines' }, short: { fr: '±12 V', en: '±12 V' } },
  { full: { fr: 'signaux, face du dessous', en: 'signals, bottom side' }, short: { fr: 'dessous', en: 'bottom' } },
];

const HeroPcbScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const explodedRef = useRef(false);
  const resetSignalRef = useRef(0);
  const [exploded, setExploded] = useState(false);
  /** Le visiteur a demandé les couches avant la fin de leur chargement */
  const [waiting, setWaiting] = useState(false);
  const wantedRef = useRef(false);
  const [isReady, setIsReady] = useState<boolean>(() => cachedBoard !== null);
  const [webglFailed, setWebglFailed] = useState(false);
  const { t } = useLanguage();
  const { attempt, handleLost } = useStageRecovery(
    () => setIsReady(false),
    () => setWebglFailed(true)
  );

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let cancelBoot: (() => void) | null = null;
    let detachStage: (() => void) | null = null;
    let removeListeners: (() => void) | null = null;

    const mountHero = (board: HeroBoard) => {
      if (cancelled) return;

      const { stage, root } = board;
      const { renderer, isReducedMotion } = stage;

      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let targetRotY = START_TURN;
      let targetRotX = explodedRef.current && board.isComplete() ? TILT.apart : TILT.together;
      let currentExplode = explodedRef.current && board.isComplete() ? 1 : 0;
      let wasExploded = currentExplode === 1;
      let lastResetCount = resetSignalRef.current;
      root.rotation.set(targetRotX, root.rotation.y || targetRotY, 0);
      targetRotY = root.rotation.y;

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
          targetRotX = Math.max(-1.3, Math.min(1.4, targetRotX + dy * 0.006));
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

      removeListeners = () => {
        el.removeEventListener('pointerdown', onPointerDown);
        el.removeEventListener('pointermove', onPointerMove);
        el.removeEventListener('pointerup', onPointerUp);
        el.removeEventListener('pointercancel', onPointerUp);
      };

      detachStage = stage.attach(
        container,
        (dt, elapsed) => {
          const isExploded = explodedRef.current && board.isComplete();
          if (resetSignalRef.current !== lastResetCount) {
            lastResetCount = resetSignalRef.current;
            // Au plus court : la carte a pu faire plusieurs tours
            const turn = Math.PI * 2;
            root.rotation.y -= Math.round((root.rotation.y - START_TURN) / turn) * turn;
            targetRotY = START_TURN;
            targetRotX = isExploded ? TILT.apart : TILT.together;
          }
          if (isExploded !== wasExploded) {
            wasExploded = isExploded;
            targetRotX = isExploded ? TILT.apart : TILT.together;
          }

          if (!isDragging && !isReducedMotion) {
            targetRotY += dt * (isExploded ? 0.1 : 0.16);
          }

          root.rotation.y += (targetRotY - root.rotation.y) * Math.min(1, dt * 8);
          root.rotation.x += (targetRotX - root.rotation.x) * Math.min(1, dt * 6);
          root.position.y = isReducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.02;

          currentExplode += ((isExploded ? 1 : 0) - currentExplode) * Math.min(1, dt * 5);
          board.setExplode(currentExplode);
          board.frame();
          board.sortFaces();
          board.movePulses(isReducedMotion ? 2 : elapsed);

          const showLabels = currentExplode > 0.6;
          labelsRef.current.forEach((label, i) => {
            if (!label) return;
            label.style.opacity = showLabels ? '1' : '0';
            if (!showLabels) return;
            const host = label.parentElement!;
            const at = board.labelAnchor(i);
            // Le texte reste entier dans le cadre, même quand la carte occupe toute la largeur
            const x = Math.min(at.x * host.clientWidth + 6, host.clientWidth - label.offsetWidth - 4);
            label.style.transform = `translate(${x.toFixed(1)}px, ${(at.y * host.clientHeight - label.offsetHeight / 2).toFixed(1)}px)`;
          });
        },
        () => {
          void board.completeLayers().then((ok) => {
            // La 3D a été reconstruite sans ses couches : le bouton ne doit pas les dire séparées
            if (!ok && !cancelled) setExploded(false);
          });
          warmAtelierHallWhenCalm();
          if (!cancelled) {
            queueMicrotask(() => setIsReady(true));
          }
        },
        handleLost
      );
    };

    if (cachedBoard) {
      mountHero(cachedBoard);
    } else {
      cancelBoot = afterPaint(() => {
        ensureHeroBoard().then(mountHero, () => {
          if (cancelled) return;
          setWebglFailed(true);
          setIsReady(true);
        });
      });
    }

    return () => {
      cancelled = true;
      cancelBoot?.();
      removeListeners?.();
      detachStage?.();
    };
  }, [attempt, handleLost]);

  const toggleLayers = () => {
    if (exploded || waiting) {
      wantedRef.current = false;
      setWaiting(false);
      setExploded(false);
      return;
    }
    if (cachedBoard?.isComplete()) {
      setExploded(true);
      return;
    }
    wantedRef.current = true;
    setWaiting(true);
    ensureHeroBoard()
      .then((board) => board.completeLayers())
      .catch(() => false)
      .then((ok) => {
        if (!wantedRef.current) return;
        wantedRef.current = false;
        setWaiting(false);
        setExploded(ok);
      });
  };

  if (webglFailed) {
    return (
      <div className="flex h-full min-h-[300px] items-center justify-center rounded-xl border border-hairline bg-stage p-6 text-center font-mono text-xs text-[#9CA8B6]">
        {t('La carte V3.1 de mon stage à Tokyo, 4 couches (affichage 3D indisponible)', 'The V3.1 board from my Tokyo internship, 4 layers (3D view unavailable)')}
      </div>
    );
  }

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-xl sm:h-[390px] lg:h-[460px]">
      <div
        ref={containerRef}
        className="h-full w-full"
        role="img"
        aria-label={t(
          'La carte V3.1 de mon stage à Tokyo, en 3D : 4 couches à séparer et à faire tourner',
          'The V3.1 board from my Tokyo internship, in 3D: 4 layers to separate and turn'
        )}
      />

      <div className="pointer-events-none absolute inset-0" aria-hidden={!exploded}>
        {LAYER_LABELS.map((label, i) => (
          <span
            key={label.full.fr}
            ref={(node) => {
              labelsRef.current[i] = node;
            }}
            className="absolute left-0 top-0 whitespace-nowrap rounded border border-hairline/70 bg-paper/85 px-1.5 py-0.5 font-mono text-[10px] text-ink opacity-0 transition-opacity duration-300"
          >
            <b className="font-semibold">{i + 1}</b> ·{' '}
            <span className="sm:hidden">{t(label.short.fr, label.short.en)}</span>
            <span className="hidden sm:inline">{t(label.full.fr, label.full.en)}</span>
          </span>
        ))}
      </div>

      <StageLoader
        visible={!isReady}
        tone="transparent"
        accentHex="#10B981"
        titleFr="Chargement de la carte en 3D…"
        titleEn="Loading the 3D board…"
        subtitleFr="Encore un instant"
        subtitleEn="Just a moment"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-1 flex flex-wrap items-center justify-between gap-2 px-2">
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleLayers}
            aria-busy={waiting}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
              exploded
                ? 'border-pcb bg-pcb text-on-accent'
                : 'border-hairline bg-surface/90 text-ink backdrop-blur-sm hover:border-pcb/60'
            }`}
          >
            <Layers size={13} />
            {waiting
              ? t('Chargement des couches…', 'Loading the layers…')
              : exploded
              ? t('Assembler les 4 couches', 'Assemble the 4 layers')
              : t('Séparer les 4 couches', 'Separate the 4 layers')}
          </button>
          <button
            type="button"
            onClick={() => {
              wantedRef.current = false;
              setWaiting(false);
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
          {t('Ma carte de Tokyo · glissez pour tourner', 'My Tokyo board · drag to turn')}
        </span>
      </div>
    </div>
  );
};

export default HeroPcbScene;

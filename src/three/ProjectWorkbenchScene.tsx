import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  getOrBuildArtifact,
  getOrCreateWorkbench,
  isWorkbenchCached,
  isWorkbenchModelCompiled,
  modelCacheKey,
  warmWorkbenchModel,
  type CachedWorkbench,
} from './core/workbenchStageCache';
import { prioritizeProjectModel } from './preload';
import type { Model3DKind } from '../content/projects/schema';
import { useLanguage } from '../context/LanguageContext';
import { StageLoader } from '../components/ui/StageLoader';
import { afterPaint } from './core/scheduling';
import { useStageRecovery } from './core/useStageRecovery';

interface ProjectWorkbenchSceneProps {
  modelKind: Model3DKind;
  accentHex?: string;
  label?: string;
  compact?: boolean;
  fullViewport?: boolean;
  /** Optional next project to silently pre-build in memory during idle frames */
  preloadNext?: { modelKind: Model3DKind; accentHex: string };
}

const ProjectWorkbenchScene: React.FC<ProjectWorkbenchSceneProps> = ({
  modelKind,
  accentHex = '#10B981',
  label,
  compact = false,
  fullViewport = false,
  preloadNext,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetCountRef = useRef(0);
  const fullViewportRef = useRef(fullViewport);
  const activeUpdateRef = useRef<(elapsed: number) => void>(() => {});
  const targetRef = useRef({ y: -0.38, x: 0.04, dist: 5.1, currentDist: 5.1 });
  const wbRef = useRef<CachedWorkbench | null>(null);
  const stageMountedRef = useRef(false);
  const mountedKeyRef = useRef<string | null>(null);
  const activeSpecRef = useRef<{ modelKind: Model3DKind; accentHex: string }>({
    modelKind,
    accentHex,
  });

  const currentKey = modelCacheKey(modelKind, accentHex);
  const [readyKey, setReadyKey] = useState<string | null>(() =>
    isWorkbenchModelCompiled(modelKind, accentHex) ? currentKey : null
  );
  const [webglFailed, setWebglFailed] = useState(false);
  const { t } = useLanguage();
  const { attempt, handleLost } = useStageRecovery(
    () => setReadyKey(null),
    () => setWebglFailed(true)
  );

  const isReady = readyKey === currentKey || isWorkbenchModelCompiled(modelKind, accentHex);

  useEffect(() => {
    fullViewportRef.current = fullViewport;
  }, [fullViewport]);

  useEffect(() => {
    activeSpecRef.current = { modelKind, accentHex };
  }, [modelKind, accentHex]);

  // 1. Mount & attach the single persistent Workbench stage ONCE per component lifecycle
  //    (switching models inside a Pole room NEVER detaches the WebGL canvas or restarts RAF!)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let cancelBoot: (() => void) | null = null;
    let detachStage: (() => void) | null = null;
    let removeListeners: (() => void) | null = null;

    const mountStage = () => {
      if (cancelled) return;

      let wb: CachedWorkbench;
      try {
        wb = getOrCreateWorkbench();
      } catch {
        setWebglFailed(true);
        return;
      }

      wbRef.current = wb;
      const { stage, turntable } = wb;
      const { camera, renderer, isReducedMotion } = stage;

      let dragging = false;
      let prevX = 0;
      let prevY = 0;
      let lastReset = resetCountRef.current;

      const el = renderer.domElement;
      el.style.cursor = 'grab';
      el.style.touchAction = 'pan-y';

      const onDown = (e: PointerEvent) => {
        dragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        el.style.cursor = 'grabbing';
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        targetRef.current.y += dx * 0.0085;
        if (e.pointerType === 'mouse') {
          targetRef.current.x = Math.max(-0.32, Math.min(0.48, targetRef.current.x + dy * 0.005));
        }
      };
      const onUp = (e: PointerEvent) => {
        dragging = false;
        el.style.cursor = 'grab';
        try {
          el.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };
      const onWheel = (e: WheelEvent) => {
        if (!fullViewportRef.current && !e.ctrlKey) return;
        e.preventDefault();
        targetRef.current.dist = Math.max(
          3.1,
          Math.min(7.2, targetRef.current.dist + e.deltaY * 0.0032)
        );
      };

      el.addEventListener('pointerdown', onDown);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onUp);
      el.addEventListener('wheel', onWheel, { passive: false });

      removeListeners = () => {
        el.removeEventListener('pointerdown', onDown);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointercancel', onUp);
        el.removeEventListener('wheel', onWheel);
      };

      // Mount active artifact before frame 0 render
      const { modelKind: initKind, accentHex: initAccent } = activeSpecRef.current;
      const accentColorNum = new THREE.Color(initAccent).getHex();
      wb.rimLight.color.setHex(accentColorNum);
      wb.glowRingMat.color.setHex(accentColorNum);
      const artifact = getOrBuildArtifact(wb, initKind, initAccent);
      wb.artifactSlot.clear();
      wb.artifactSlot.add(artifact.group);
      const initKey = modelCacheKey(initKind, initAccent);
      if (!wb.compiledKeys.has(initKey)) stage.invalidate();
      mountedKeyRef.current = initKey;
      activeUpdateRef.current = artifact.update;

      turntable.rotation.set(0.04, -0.38, 0);
      targetRef.current = { y: -0.38, x: 0.04, dist: 5.1, currentDist: 5.1 };

      detachStage = stage.attach(
        container,
        (dt, elapsed) => {
          if (resetCountRef.current !== lastReset) {
            lastReset = resetCountRef.current;
            targetRef.current.y = -0.38;
            targetRef.current.x = 0.04;
            targetRef.current.dist = 5.1;
          }
          if (!dragging && !isReducedMotion) {
            targetRef.current.y += dt * 0.22;
          }
          turntable.rotation.y += (targetRef.current.y - turntable.rotation.y) * Math.min(1, dt * 8);
          turntable.rotation.x += (targetRef.current.x - turntable.rotation.x) * Math.min(1, dt * 8);

          targetRef.current.currentDist +=
            (targetRef.current.dist - targetRef.current.currentDist) * Math.min(1, dt * 8);
          camera.position.set(0, targetRef.current.currentDist * 0.45, targetRef.current.currentDist);
          camera.lookAt(0, 0.72, 0);

          if (!isReducedMotion) {
            activeUpdateRef.current(elapsed);
          }
        },
        () => {
          stageMountedRef.current = true;
          wb.compiledKeys.add(initKey);
          if (!cancelled) {
            queueMicrotask(() => setReadyKey(initKey));
          }
        },
        handleLost
      );
    };

    const { modelKind: k0, accentHex: a0 } = activeSpecRef.current;
    if (isWorkbenchCached() && isWorkbenchModelCompiled(k0, a0)) {
      // Warm cache hit: attach & swap synchronously (<2ms)
      mountStage();
    } else {
      // Cold build: yield 1 frame so StageLoader visibly paints before Three.js builds geometry
      cancelBoot = afterPaint(mountStage);
    }

    return () => {
      cancelled = true;
      stageMountedRef.current = false;
      mountedKeyRef.current = null;
      wbRef.current = null;
      cancelBoot?.();
      removeListeners?.();
      detachStage?.();
    };
  }, [attempt, handleLost]);

  // 2. Instant hot-swap when switching project inside an already-mounted Workbench (<1ms when prewarmed!)
  useEffect(() => {
    if (!stageMountedRef.current || !wbRef.current || mountedKeyRef.current === currentKey) return;

    let cancelled = false;
    const wb = wbRef.current;

    const applySwap = () => {
      if (cancelled || !wbRef.current) return;
      const accentColorNum = new THREE.Color(accentHex).getHex();
      wb.rimLight.color.setHex(accentColorNum);
      wb.glowRingMat.color.setHex(accentColorNum);

      const artifact = getOrBuildArtifact(wb, modelKind, accentHex);
      wb.artifactSlot.clear();
      wb.artifactSlot.add(artifact.group);
      wb.compiledKeys.add(currentKey);
      mountedKeyRef.current = currentKey;
      activeUpdateRef.current = artifact.update;

      wb.turntable.rotation.set(0.04, -0.38, 0);
      targetRef.current = { y: -0.38, x: 0.04, dist: 5.1, currentDist: 5.1 };

      // Render immediately so the new 3D model is visible on the very next paint
      wb.stage.renderer.render(wb.stage.scene, wb.stage.camera);
      queueMicrotask(() => {
        if (!cancelled) setReadyKey(currentKey);
      });
    };

    if (isWorkbenchModelCompiled(modelKind, accentHex)) {
      applySwap();
    } else {
      // Le modèle précédent continue de tourner sous le voile pendant la préparation du suivant
      void warmWorkbenchModel(modelKind, accentHex).then(applySwap);
    }

    return () => {
      cancelled = true;
    };
  }, [modelKind, accentHex, currentKey]);

  // 3. Silently prioritize the next neighbor project in memory & GPU shader cache
  useEffect(() => {
    if (!preloadNext || !isReady) return;
    const timer = window.setTimeout(() => {
      prioritizeProjectModel(preloadNext.modelKind, preloadNext.accentHex);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [preloadNext, isReady]);

  if (webglFailed) {
    return (
      <div
        className={`stage-grid-bg flex flex-col items-center justify-center gap-2 text-center text-sm text-[#B2B7BF] ${
          fullViewport ? 'h-full' : 'h-[300px] rounded-xl border border-stage-border'
        }`}
      >
        {label && <span className="font-display text-lg font-bold text-[#F4F3EE]">{label}</span>}
        {t('Le modèle 3D ne peut pas s’afficher ici pour le moment.', 'The 3D model cannot be displayed here right now.')}
      </div>
    );
  }

  return (
    <div
      className={
        fullViewport
          ? 'stage-grid-bg relative h-full w-full overflow-hidden'
          : `stage-grid-bg relative w-full overflow-hidden rounded-xl border border-stage-border ${
              compact ? 'h-[340px] sm:h-[420px]' : 'h-[400px] sm:h-[480px]'
            }`
      }
    >
      <div ref={containerRef} className="h-full w-full" />

      {/* Crisp animated loading overlay on cold model build */}
      <StageLoader
        visible={!isReady}
        tone="dark"
        accentHex={accentHex}
        titleFr="Chargement du modèle 3D…"
        titleEn="Loading the 3D model…"
        subtitleFr={label || 'Encore un instant'}
        subtitleEn={label || 'Just a moment'}
      />

      {!fullViewport && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex items-center justify-between gap-2 px-4">
          {label ? (
            <span className="truncate rounded-md border border-white/10 bg-[#0B0F14]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9CA8B6] backdrop-blur-sm">
              {label}
            </span>
          ) : (
            <span />
          )}

          <div className="pointer-events-auto flex items-center gap-2">
            <span className="hidden rounded-md border border-white/10 bg-[#0B0F14]/75 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9CA8B6] backdrop-blur-sm sm:inline-block">
              {t('Glissez pour tourner', 'Drag to turn')}
            </span>
            <button
              type="button"
              onClick={() => {
                resetCountRef.current += 1;
              }}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#0B0F14]/80 text-[#F4F3EE] backdrop-blur-sm transition-colors hover:border-[#10B981]"
              title={t('Réinitialiser la vue', 'Reset camera')}
              aria-label={t('Réinitialiser la vue', 'Reset camera')}
            >
              <RotateCcw size={12} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectWorkbenchScene;

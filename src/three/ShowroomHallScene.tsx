import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Disc3,
  Footprints,
  LayoutGrid,
  MapPin,
  Radio,
  X,
} from 'lucide-react';
import {
  ensureAtelierHall,
  getCachedAtelierHall,
  hurryAtelierHall,
  isAtelierHallWarmed,
  type CachedAtelierHall,
} from './hall/atelierHallCache';
import { afterPaint } from './core/scheduling';
import { POLE_ACCENT_HEX } from './hall/hallArchKit';
import { prioritizePoleModels, warmFirstModelOfEachPole } from './preload';
import { allProjects, projectPoles, type ProjectPole } from '../content/projects';
import { useLanguage } from '../context/LanguageContext';
import { benchRepairs } from '../content/repairs';
import { StageLoader } from '../components/ui/StageLoader';

interface ShowroomHallSceneProps {
  onSelectPole: (pole: ProjectPole) => void;
  onSwitchToIndex: () => void;
}

type SecretModalKind =
  | 'bookshelf'
  | 'radiohead'
  | 'tokyo'
  | 'radio-license'
  | 'running';

const POLE_TEASER: Record<ProjectPole, { fr: string; en: string }> = {
  'hardware-pcb': {
    fr: 'Stage Tokyo · PTUT IMS · JRC CMS · Flipper',
    en: 'Tokyo Bioelectronics · PTUT IMS · JRC SMD · Pinball',
  },
  'rf-sdr': {
    fr: 'Antenne HB9CV · Radar GRAVES · Wi-Fi CSI · VNA .s1p',
    en: '144 MHz HB9CV · GRAVES SDR · Wi-Fi CSI · VNA .s1p',
  },
  'embedded-iot': {
    fr: 'AquaStat 4-20 mA · STM32 LoRa · RTX Solaire · Sumo · Kart',
    en: 'AquaStat 4-20 mA · STM32 LoRa · Solar RTX · Sumo · Kart',
  },
  'ai-software': {
    fr: "ROF / DigitalExpress · Prospect'iA · Vision & Deep RL",
    en: "ROF / DigitalExpress · Prospect'iA · Vision & Deep RL",
  },
};

const RADIOHEAD_TOP5 = [
  { rank: '01', title: 'Jigsaw Falling Into Place', album: 'In Rainbows · 2007' },
  { rank: '02', title: 'Go Slowly', album: 'In Rainbows Disk 2 · 2007' },
  { rank: '03', title: 'Nude', album: 'In Rainbows · 2007' },
  { rank: '04', title: '(Nice Dream)', album: 'The Bends · 1995' },
  { rank: '05', title: 'Man of War', album: 'OK Computer OKNOTOK · 2017' },
];

const TOKYO_PHOTOS = [
  {
    src: '/media/stage-tokyo-1.webp',
    captionFr: 'Banc d’instrumentation bioélectronique · Campus Komaba (UTokyo)',
    captionEn: 'Bioelectronic instrumentation bench · Komaba Campus (UTokyo)',
  },
  {
    src: '/media/stage-tokyo-2.webp',
    captionFr: 'Mesures d’impédance sur matrice TFT · Agilent 4294A',
    captionEn: 'TFT array impedance sweeps · Agilent 4294A',
  },
  {
    src: '/media/stage-tokyo-3.webp',
    captionFr: 'Prototype PCB 4 couches KiCad V3.1 & carte d’interface PhotoMOS',
    captionEn: '4-layer KiCad PCB V3.1 prototype & PhotoMOS protection stage',
  },
];

const SECRET_HINT: Record<SecretModalKind, { fr: string; en: string }> = {
  bookshelf: { fr: 'Bibliothèque · Cliquer pour voir mes livres', en: 'Bookshelf · Click for favorite reads' },
  radiohead: { fr: 'Radiohead · Cliquer pour voir mon Top 5', en: 'Radiohead · Click for my Top 5 tracks' },
  tokyo: { fr: 'Mont Fuji · Cliquer pour voir mon stage au Japon', en: 'Mt. Fuji · Click for my Japan internship' },
  'radio-license': { fr: 'VHF 144 MHz · Cliquer pour mon diplôme radioamateur', en: 'VHF 144 MHz · Click for amateur radio license' },
  running: { fr: 'Course à pied · Cliquer pour Marathon & Courses', en: 'Running · Click for Marathon & Races' },
};

function isSecretKind(val: string | null | undefined): val is SecretModalKind {
  return (
    val === 'bookshelf' ||
    val === 'radiohead' ||
    val === 'tokyo' ||
    val === 'radio-license' ||
    val === 'running'
  );
}

const ShowroomHallScene: React.FC<ShowroomHallSceneProps> = ({
  onSelectPole,
  onSwitchToIndex,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoveredPoleRef = useRef<ProjectPole | null>(null);
  const hoveredSecretRef = useRef<SecretModalKind | null>(null);
  const onSelectPoleRef = useRef(onSelectPole);
  const [hoveredPole, setHoveredPole] = useState<ProjectPole | null>(null);
  const [hoveredSecret, setHoveredSecret] = useState<SecretModalKind | null>(null);
  /** Appareil survolé sur l'établi de réparation ; '' pour l'établi lui-même. */
  const hoveredRepairRef = useRef<string | null>(null);
  const [hoveredRepair, setHoveredRepair] = useState<string | null>(null);
  const repairLabelRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const navigateRef = useRef(navigate);
  const [activeModal, setActiveModal] = useState<SecretModalKind | null>(null);
  const [isReady, setIsReady] = useState<boolean>(() => isAtelierHallWarmed());
  const [webglFailed, setWebglFailed] = useState(false);
  const { t, pick } = useLanguage();

  useEffect(() => {
    onSelectPoleRef.current = onSelectPole;
  }, [onSelectPole]);

  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  useEffect(() => {
    hoveredPoleRef.current = hoveredPole;
    if (hoveredPole) {
      // Immediately prioritize pre-warming EVERY 3D model of the hovered pole before click!
      prioritizePoleModels(hoveredPole);
    }
  }, [hoveredPole]);

  useEffect(() => {
    hoveredSecretRef.current = hoveredSecret;
  }, [hoveredSecret]);

  useEffect(() => {
    if (!activeModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let cancelBoot: (() => void) | null = null;
    let detachStage: (() => void) | null = null;
    let removeListeners: (() => void) | null = null;

    const mountHall = ({ stage, built }: CachedAtelierHall) => {
      if (cancelled) return;

      const { camera, renderer, isReducedMotion } = stage;

      const allHitMeshes = built.zones.flatMap((z) => z.hitMeshes);
      const secretHitMeshes = built.secretHitMeshes ?? [];
      const hoverBlends: Record<ProjectPole, number> = {
        'hardware-pcb': 0,
        'rf-sdr': 0,
        'embedded-iot': 0,
        'ai-software': 0,
      };

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(99, 99);
      const projVec = new THREE.Vector3();

      let camBaseZ = built.defaultCameraPos.z;
      let pointerOffsetX = 0;
      let pointerOffsetY = 0;
      const currentLook = built.defaultLookAt.clone();
      const targetLook = built.defaultLookAt.clone();

      camera.position.copy(built.defaultCameraPos);
      camera.lookAt(currentLook);

      const el = renderer.domElement;
      el.style.touchAction = 'pan-y';

      const updateDistForWidth = () => {
        const w = container.clientWidth;
        const base = built.defaultCameraPos.z;
        camBaseZ = w < 640 ? base + 5.2 : w < 1024 ? base + 2.4 : base;
      };
      updateDistForWidth();
      window.addEventListener('resize', updateDistForWidth);

      // Deux passes : établi de réparation, affiches, livres et chaussures passent avant les pôles
      const pickInteractiveTarget = (): {
        repair: string | null;
        secret: SecretModalKind | null;
        pole: ProjectPole | null;
      } => {
        raycaster.setFromCamera(pointer, camera);
        const secretHits = raycaster.intersectObjects(secretHitMeshes, false);
        const hit = secretHits[0]?.object?.userData as { action?: string; id?: string } | undefined;
        if (hit?.action === 'repair') return { repair: hit.id ?? '', secret: null, pole: null };
        const secretAction = hit?.action;
        if (isSecretKind(secretAction)) {
          return { repair: null, secret: secretAction, pole: null };
        }
        const zoneHits = raycaster.intersectObjects(allHitMeshes, false);
        const zonePole = (zoneHits[0]?.object?.userData as { pole?: ProjectPole } | undefined)?.pole ?? null;
        return { repair: null, secret: null, pole: zonePole };
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
        pointerOffsetX = pointer.x * 0.52;
        pointerOffsetY = pointer.y * 0.16;

        const { repair, secret, pole } = pickInteractiveTarget();

        if (repair !== hoveredRepairRef.current) {
          hoveredRepairRef.current = repair;
          setHoveredRepair(repair);
        }
        if (secret !== hoveredSecretRef.current) {
          hoveredSecretRef.current = secret;
          setHoveredSecret(secret);
        }
        if (pole !== hoveredPoleRef.current) {
          hoveredPoleRef.current = pole;
          setHoveredPole(pole);
        }
        el.style.cursor = pole || secret || repair !== null ? 'pointer' : 'default';
      };

      const onPointerLeave = () => {
        pointerOffsetX = 0;
        pointerOffsetY = 0;
      };

      const onClick = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
        const { repair, secret, pole } = pickInteractiveTarget();
        if (repair !== null) {
          navigateRef.current(`/reparations${repair ? `#${repair}` : ''}`);
          return;
        }
        if (secret) {
          setActiveModal(secret);
          return;
        }
        if (pole) onSelectPoleRef.current(pole);
      };

      el.addEventListener('pointermove', onPointerMove);
      el.addEventListener('pointerleave', onPointerLeave);
      el.addEventListener('click', onClick);

      removeListeners = () => {
        el.removeEventListener('pointermove', onPointerMove);
        el.removeEventListener('pointerleave', onPointerLeave);
        el.removeEventListener('click', onClick);
        window.removeEventListener('resize', updateDistForWidth);
      };

      detachStage = stage.attach(
        container,
        (dt, elapsed) => {
          const activeZone = built.zones.find((z) => z.pole === hoveredPoleRef.current);

          const targetCamX =
            built.defaultCameraPos.x + pointerOffsetX + (activeZone ? activeZone.focusTarget.x * 0.14 : 0);
          const targetCamY = built.defaultCameraPos.y + pointerOffsetY;
          camera.position.x += (targetCamX - camera.position.x) * Math.min(1, dt * 3.8);
          camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 3.8);
          camera.position.z += (camBaseZ - camera.position.z) * Math.min(1, dt * 4.5);

          if (activeZone) {
            targetLook.copy(built.defaultLookAt).lerp(activeZone.focusTarget, 0.2);
          } else {
            targetLook.copy(built.defaultLookAt);
          }
          currentLook.lerp(targetLook, Math.min(1, dt * 4));
          camera.lookAt(currentLook);

          built.updateAmbient?.(dt, elapsed, isReducedMotion);
          const repair = hoveredRepairRef.current;
          built.onSecretHover?.(repair !== null ? `repair:${repair}` : hoveredSecretRef.current, dt);

          const cw = container.clientWidth;
          const ch = container.clientHeight;

          const repairLabel = repairLabelRef.current;
          if (repairLabel && built.repairLabelAnchor && cw >= 1024) {
            projVec.copy(built.repairLabelAnchor).project(camera);
            const sx = (projVec.x * 0.5 + 0.5) * cw;
            const sy = Math.min((-projVec.y * 0.5 + 0.5) * ch, ch - 40);
            repairLabel.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          }

          built.zones.forEach((zone) => {
            const isHovered = hoveredPoleRef.current === zone.pole;
            const goal = isHovered ? 1 : 0;
            hoverBlends[zone.pole] += (goal - hoverBlends[zone.pole]) * Math.min(1, dt * 6.5);
            zone.onUpdate(dt, elapsed, hoverBlends[zone.pole], isReducedMotion);

            const labelEl = labelElsRef.current[zone.pole];
            if (labelEl && cw >= 1024) {
              projVec.copy(zone.labelAnchor).project(camera);
              const sx = (projVec.x * 0.5 + 0.5) * cw;
              const sy = (-projVec.y * 0.5 + 0.5) * ch;
              labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
            }
          });
        },
        () => {
          warmFirstModelOfEachPole();
          if (!cancelled) {
            queueMicrotask(() => setIsReady(true));
          }
        }
      );
    };

    hurryAtelierHall();
    const ready = getCachedAtelierHall();
    if (ready) {
      mountHall(ready);
    } else {
      // Première visite : le voile de chargement s'affiche, puis l'atelier se construit par tranches
      cancelBoot = afterPaint(() => {
        ensureAtelierHall().then(mountHall, () => {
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
  }, []);

  const hoveredRepairEntry = benchRepairs.find((r) => r.id === hoveredRepair);

  const renderSecretIcon = (kind: SecretModalKind) => {
    switch (kind) {
      case 'bookshelf':
        return <BookOpen size={13} className="text-amber-600" />;
      case 'radiohead':
        return <Disc3 size={13} className="text-rose-600" />;
      case 'tokyo':
        return <MapPin size={13} className="text-red-600" />;
      case 'radio-license':
        return <Radio size={13} className="text-amber-600" />;
      case 'running':
        return <Footprints size={13} className="text-orange-600" />;
    }
  };

  return (
    <div className="relative h-[calc(100vh-4rem)] min-h-[560px] w-full overflow-hidden bg-[#201C19]">
      {!webglFailed && <div ref={containerRef} className="h-full w-full" />}

      {/* Crisp animated loading overlay on cold build (never an empty dark brown screen!) */}
      {!webglFailed && (
        <StageLoader
          visible={!isReady}
          tone="atelier"
          accentHex="#F59E0B"
          titleFr="Chargement de l'Atelier 3D…"
          titleEn="Loading 3D Workshop…"
          subtitleFr="Construction des 4 établis, éclairages & modèles WebGL"
          subtitleEn="Building 4 bays, lighting & WebGL models"
        />
      )}

      {/* Clean Minimalist Top Bar: Official Atelier 3D Badge + Index Toggle */}
      <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex items-center justify-between gap-2 px-4 sm:px-6">
        <div className="inline-flex min-w-0 items-center gap-2 rounded-full border border-white/15 bg-[#151210]/85 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#F4F3EE] shadow-md backdrop-blur-md">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
          <span className="truncate">
            <span className="sm:hidden">{t('Atelier 3D · 4 Pôles', '3D Workshop · 4 Bays')}</span>
            <span className="hidden sm:inline">
              {t(`Atelier 3D · ${allProjects.length} Projets`, `3D Workshop · ${allProjects.length} Projects`)}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchToIndex}
          className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#151210]/80 px-3.5 py-1.5 font-mono text-xs font-medium text-[#F4F3EE] shadow-md backdrop-blur-md transition-colors hover:border-amber-400/70 hover:bg-[#151210]"
        >
          <LayoutGrid size={13} />
          {t(`Index (${allProjects.length})`, `Index (${allProjects.length})`)}
        </button>
      </div>

      {/* DESKTOP: Ultra-Minimalist Spatial Floor Labels Projected Directly into 3D Space */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        {projectPoles.map((pole) => {
          const count = allProjects.filter((p) => p.pole === pole.id).length;
          const isHovered = hoveredPole === pole.id;
          const anyHovered = hoveredPole !== null;
          const hex = `#${POLE_ACCENT_HEX[pole.id].toString(16).padStart(6, '0')}`;
          return (
            <button
              key={pole.id}
              ref={(el) => {
                labelElsRef.current[pole.id] = el;
              }}
              type="button"
              onClick={() => onSelectPole(pole.id)}
              onMouseEnter={() => setHoveredPole(pole.id)}
              onMouseLeave={() => setHoveredPole(null)}
              style={{
                left: 0,
                top: 0,
                transform: 'translate3d(-9999px, -9999px, 0)',
              }}
              className={`pointer-events-auto absolute flex flex-col items-center text-center transition-opacity duration-300 ${
                anyHovered && !isHovered ? 'opacity-45' : 'opacity-100'
              }`}
            >
              <span
                className={`rounded-xl border px-3.5 py-2 transition-all duration-300 ${
                  isHovered
                    ? 'border-slate-900/15 bg-white/95 text-slate-900 shadow-xl backdrop-blur-md'
                    : 'border-white/15 bg-[#151210]/80 text-[#F4F3EE] shadow-md backdrop-blur-md hover:border-white/30 hover:bg-[#151210]/90'
                }`}
              >
                <span
                  className={`flex items-center justify-center gap-1.5 font-display text-sm font-bold tracking-tight ${
                    isHovered ? 'text-slate-900' : 'text-[#F4F3EE]'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: hex }} />
                  {pick(pole.shortLabel)}
                </span>
                <span
                  className={`mt-0.5 block font-mono text-[10px] font-medium uppercase tracking-widest ${
                    isHovered ? 'text-slate-600' : 'text-slate-300'
                  }`}
                >
                  {count} {t('PROJETS', 'PROJECTS')}
                </span>

                {isHovered && (
                  <span className="mt-2 flex flex-col items-center gap-2">
                    <span className="max-w-[210px] font-sans text-[11px] leading-snug text-slate-600">
                      {pick(POLE_TEASER[pole.id])}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white">
                      {t('Entrer', 'Enter')}
                      <ArrowRight size={11} />
                    </span>
                  </span>
                )}
              </span>
            </button>
          );
        })}

        <button
          ref={repairLabelRef}
          type="button"
          onClick={() => navigate('/reparations')}
          style={{ left: 0, top: 0, transform: 'translate3d(-9999px, -9999px, 0)' }}
          className={`pointer-events-auto absolute min-w-[11rem] rounded-xl border px-3.5 py-2 text-center shadow-md backdrop-blur-md transition-colors duration-300 ${
            hoveredRepair !== null
              ? 'border-slate-900/15 bg-white/95 text-slate-900'
              : 'border-white/15 bg-[#151210]/80 text-[#F4F3EE] hover:border-white/30 hover:bg-[#151210]/90'
          }`}
        >
          <span className="flex items-center justify-center gap-1.5 font-display text-sm font-bold tracking-tight">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            {hoveredRepairEntry ? pick(hoveredRepairEntry.short) : t('Réparations', 'Repairs')}
          </span>
          <span
            className={`mt-0.5 block font-mono text-[10px] font-medium uppercase tracking-widest ${
              hoveredRepair !== null ? 'text-slate-600' : 'text-slate-300'
            }`}
          >
            {hoveredRepairEntry
              ? t('Voir la panne', 'See the fault')
              : t(`${benchRepairs.length} APPAREILS`, `${benchRepairs.length} DEVICES`)}
          </span>
        </button>
      </div>

      {/* Quiet Bottom-Right Hover Hint for Interactive Personal Items */}
      {hoveredSecret && !activeModal && (
        <div className="pointer-events-none absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#151210]/90 px-4 py-2 font-mono text-[11px] font-medium text-[#F4F3EE] shadow-xl backdrop-blur-md">
          {renderSecretIcon(hoveredSecret)}
          {t(SECRET_HINT[hoveredSecret].fr, SECRET_HINT[hoveredSecret].en)}
        </div>
      )}

      {/* =====================================================================
       * PERSONAL INTERACTIVE MODALS (5 items: Bookshelf, Radiohead, Tokyo, Radio, Running)
       * =================================================================== */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          {/* 1. PERSONAL BOOKSHELF MODAL */}
          {activeModal === 'bookshelf' && (
            <div
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-900/15 bg-[#FAF9F5] p-6 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-900/8 hover:text-slate-900"
                aria-label={t('Fermer', 'Close')}
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700">
                <BookOpen size={14} />
                {t('Bibliothèque Personnelle', 'Personal Bookshelf')}
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
                {t('Mes lectures marquantes', 'My Favorite Reads')}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t(
                  'Deux lectures qui m’ont marqué, posées sur l’étagère de l’atelier.',
                  'Two books from my workshop shelf that really stood out to me.'
                )}
              </p>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-xl border border-slate-900/10 bg-white p-4 shadow-sm">
                  <span className="inline-block rounded bg-blue-950 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                    {t('Science-Fiction · Intégrale', 'Sci-Fi · Full Cycle')}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                    {t('Le Cycle des Robots (tous les tomes)', 'The Robot Series (Complete Cycle)')}
                  </h3>
                  <div className="font-mono text-xs text-slate-500">Isaac Asimov</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {t(
                      'Les Robots, Les Cavernes d’acier, Face aux feux du soleil, Les Robots de l’aube, Les Robots et l’Empire — l’exploration logique des Trois Lois, de la robotique et des systèmes intelligents.',
                      'I, Robot, The Caves of Steel, The Naked Sun, The Robots of Dawn, Robots and Empire — rigorous logical exploration of robotics, ethics, and intelligent machines.'
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-900/10 bg-white p-4 shadow-sm">
                  <span className="inline-block rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-400">
                    {t('Fiction Expérimentale · Labyrinthe', 'Experimental Fiction · Labyrinth')}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                    {t('La ', '')}
                    <span className="text-blue-600">{t('Maison', 'House')}</span>
                    {t(' des Feuilles', ' of Leaves')}
                  </h3>
                  <div className="font-mono text-xs text-slate-500">Mark Z. Danielewski</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {t(
                      'Un roman-labyrinthe vertigineux où la mise en page elle-même devient une architecture impossible et une enquête obsessionnelle.',
                      'A mind-bending typographic labyrinth where the physical architecture of the book mirrors an impossible space.'
                    )}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end border-t border-slate-900/10 pt-3 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="rounded-full bg-slate-900 px-3.5 py-1.5 text-white transition-colors hover:bg-slate-700"
                >
                  {t('Retour à l’atelier', 'Back to workshop')}
                </button>
              </div>
            </div>
          )}

          {/* 2. RADIOHEAD TOP 5 TRACKS MODAL */}
          {activeModal === 'radiohead' && (
            <div
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#101521] p-6 text-[#F4F3EE] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label={t('Fermer', 'Close')}
              >
                <X size={18} />
              </button>

              <div className="mb-4 flex gap-1.5">
                {['#EF4444', '#F97316', '#FACC15', '#10B981', '#38BDF8', '#A855F7'].map((c) => (
                  <span key={c} className="h-1 flex-1 rounded-full" style={{ backgroundColor: c }} />
                ))}
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-rose-400">
                <Disc3 size={14} />
                {t('Bande-son de l’atelier', 'Workshop Soundtrack')}
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
                Radiohead · Top 5
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {t(
                  'Mes 5 titres incontournables — en boucle pendant les sessions de routage PCB et de code.',
                  'My 5 all-time favorite tracks — on repeat during late-night PCB routing and coding sessions.'
                )}
              </p>

              <ol className="mt-5 space-y-2">
                {RADIOHEAD_TOP5.map((track) => (
                  <li
                    key={track.rank}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-mono text-xs font-bold text-amber-400">{track.rank}</span>
                      <div>
                        <div className="font-display text-sm font-semibold text-white">{track.title}</div>
                        <div className="font-mono text-[11px] text-slate-400">{track.album}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex justify-end border-t border-white/10 pt-3 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="rounded-full bg-[#F4F3EE] px-3.5 py-1.5 font-semibold text-slate-950 transition-colors hover:bg-white"
                >
                  {t('Retour à l’atelier', 'Back to workshop')}
                </button>
              </div>
            </div>
          )}

          {/* 3. STAGE AU JAPON / MONT FUJI MODAL */}
          {activeModal === 'tokyo' && (
            <div
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-900/15 bg-[#FAF9F5] p-6 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-900/8 hover:text-slate-900"
                aria-label={t('Fermer', 'Close')}
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-red-700">
                <MapPin size={14} />
                {t('Université de Tokyo · IIS / LIMMS · Avr — Juin 2026', 'The University of Tokyo · IIS / LIMMS · Apr — Jun 2026')}
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
                {t('Stage de Recherche au Japon — Tokyo', 'Research Internship in Japan — Tokyo')}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {t(
                  'Dix semaines dans un laboratoire du campus de Komaba, encadré par la Pr Agnès Tixier-Mita (note : 16,08/20). J’y ai conçu une carte 4 couches qui adresse une matrice de 32 × 32 transistors, protégé son entrée après une panne et écrit l’interface de mesure en anglais et en japonais.',
                  'Ten weeks in a laboratory on the Komaba campus, supervised by Prof. Agnès Tixier-Mita (grade: 16.08/20). I designed a 4-layer board that addresses a 32 × 32 transistor array, protected its input after a failure and wrote the measurement interface in English and Japanese.'
                )}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TOKYO_PHOTOS.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-xl border border-slate-900/10 bg-white shadow-sm"
                  >
                    <img
                      src={photo.src}
                      alt={t(photo.captionFr, photo.captionEn)}
                      className="h-36 w-full object-cover"
                    />
                    <figcaption className="p-2.5 text-[11px] leading-snug text-slate-600">
                      {t(photo.captionFr, photo.captionEn)}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-4">
                <Link
                  to="/projets/stage-tokyo-tft"
                  className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-red-700"
                >
                  {t('Ouvrir l’étude de cas Tokyo', 'Open Tokyo Case Study')}
                  <ArrowUpRight size={14} />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="rounded-full bg-slate-900 px-3.5 py-2 font-mono text-xs text-white transition-colors hover:bg-slate-700"
                >
                  {t('Retour à l’atelier', 'Back to workshop')}
                </button>
              </div>
            </div>
          )}

          {/* 4. AMATEUR RADIO LICENSE MODAL */}
          {activeModal === 'radio-license' && (
            <div
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-900/15 bg-[#FAF9F5] p-6 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-900/8 hover:text-slate-900"
                aria-label={t('Fermer', 'Close')}
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700">
                <Radio size={14} />
                {t('ANFR · Certification Officielle', 'ANFR · Official Certification')}
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
                {t('Certificat d’opérateur radioamateur', 'Amateur Radio Operator License')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(
                  'J’ai passé et obtenu mon certificat d’opérateur radioamateur (épreuves réglementation & technique RF) : physique de la propagation électromagnétique, bilans de liaison, adaptation d’impédance 50 Ω, antennes directives et sécurité RF.',
                  'I earned my official Amateur Radio Operator certificate (RF regulations & technical exam): electromagnetic wave propagation, link budgets, 50 Ω impedance matching, directional antennas, and RF safety.'
                )}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="rounded-xl border border-slate-900/10 bg-white p-3">
                  <div className="font-bold text-slate-900">HB9CV · 144 MHz</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {t('Antenne directive accordée au VNA', 'Directional antenna tuned on a VNA')}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-900/10 bg-white p-3">
                  <div className="font-bold text-slate-900">IC-705 · 143,050 MHz</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {t('Écoute du radar GRAVES', 'Listening to the GRAVES radar')}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 pt-4 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setActiveModal(null);
                    onSelectPole('rf-sdr');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-amber-700"
                >
                  {t('Explorer les projets RF & SDR', 'Explore RF & SDR Projects')}
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="rounded-full bg-slate-900 px-3.5 py-2 text-white transition-colors hover:bg-slate-700"
                >
                  {t('Fermer', 'Close')}
                </button>
              </div>
            </div>
          )}

          {/* 5. RUNNING & MARATHON MODAL */}
          {activeModal === 'running' && (
            <div
              className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-900/15 bg-[#FAF9F5] p-6 text-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 transition-colors hover:bg-slate-900/8 hover:text-slate-900"
                aria-label={t('Fermer', 'Close')}
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-orange-700">
                <Footprints size={14} />
                {t('Endurance · 42,195 km & Compétition', 'Endurance · 42.195 km & Racing')}
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900">
                {t('Course à pied & Marathon', 'Distance Running & Marathon')}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {t(
                  'Je cours régulièrement toute l’année (objectif marathon < 3h30) et je participe à des courses officielles en Gironde.',
                  'I run year-round targeting a sub-3:30 marathon and enter official local races.'
                )}
              </p>

              <figure className="mt-4 overflow-hidden rounded-xl border border-slate-900/10 bg-white shadow-sm">
                <img
                  src="/media/running.webp"
                  alt={t('Podium aux Foulées des Vignerons', 'Podium at Les Foulées des Vignerons')}
                  className="h-64 w-full bg-slate-100 object-cover"
                />
                <figcaption className="flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                    <Award size={13} className="text-orange-600" />
                    {t('Les Foulées des Vignerons · Podium catégorie', 'Les Foulées des Vignerons · Category Podium')}
                  </span>
                  <span>{t('Course officielle', 'Official Race')}</span>
                </figcaption>
              </figure>

              <div className="mt-5 flex items-center justify-end border-t border-slate-900/10 pt-3 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="rounded-full bg-slate-900 px-3.5 py-1.5 text-white transition-colors hover:bg-slate-700"
                >
                  {t('Retour à l’atelier', 'Back to workshop')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MOBILE / TABLET: Clean Compact 2x2 Floating Strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#151210]/85 via-[#151210]/35 to-transparent px-3 pb-4 pt-10 lg:hidden">
        <div className="mx-auto grid max-w-2xl grid-cols-2 gap-2">
          {projectPoles.map((pole) => {
            const count = allProjects.filter((p) => p.pole === pole.id).length;
            const hex = `#${POLE_ACCENT_HEX[pole.id].toString(16).padStart(6, '0')}`;
            return (
              <button
                key={pole.id}
                type="button"
                onClick={() => onSelectPole(pole.id)}
                className="flex items-center justify-between rounded-xl border border-white/25 bg-white/90 px-3 py-2.5 text-left shadow-sm backdrop-blur-md active:scale-[0.98]"
              >
                <div className="min-w-0 pr-1.5">
                  <div className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-wider text-slate-600">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: hex }} />
                    {pole.index} · {count}
                  </div>
                  <div className="truncate font-display text-xs font-bold text-slate-900">
                    {pick(pole.shortLabel)}
                  </div>
                </div>
                <ArrowRight size={14} className="shrink-0 text-slate-600" />
              </button>
            );
          })}
          <Link
            to="/reparations"
            className="col-span-2 flex items-center justify-between rounded-xl border border-white/25 bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-md active:scale-[0.98]"
          >
            <span className="flex items-center gap-1.5 font-display text-xs font-bold text-slate-900">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              {t(`Réparations · ${benchRepairs.length} appareils`, `Repairs · ${benchRepairs.length} devices`)}
            </span>
            <ArrowRight size={14} className="shrink-0 text-slate-600" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ShowroomHallScene;

import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { localizeLabel } from '../content/dates';
import {
  allProjects,
  flagshipProjects,
  getPoleMeta,
  projectPoles,
  type ProjectPole,
} from '../content/projects';
import { benchRepairs } from '../content/repairs';
import { ProjectTabs } from '../components/ui/ProjectTabs';
import { Photo } from '../components/ui/Photo';
import { StageLoader } from '../components/ui/StageLoader';
import {
  prioritizeAtelierHall,
  prioritizePoleModels,
  prioritizeProjectModel,
} from '../three/preload';

const ShowroomHallScene = lazy(() => import('../three/ShowroomHallScene'));
const ProjectWorkbenchScene = lazy(() => import('../three/ProjectWorkbenchScene'));

type GridFilter = 'ALL' | 'FLAGSHIP' | ProjectPole;

export const ProjectsPage: React.FC = () => {
  const { t, pick, lang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const poleParam = searchParams.get('pole') as ProjectPole | null;
  const viewParam = searchParams.get('view');

  const activePole: ProjectPole | null =
    poleParam && projectPoles.some((p) => p.id === poleParam) ? poleParam : null;

  const isIndexMode = viewParam === 'index';
  const [filterState, setFilterState] = useState<{
    pole: ProjectPole | null;
    filter: GridFilter;
  } | null>(null);
  const [roomState, setRoomState] = useState<{ pole: ProjectPole | null; index: number }>({
    pole: activePole,
    index: 0,
  });

  const gridFilter: GridFilter =
    filterState && filterState.pole === activePole ? filterState.filter : (activePole ?? 'ALL');
  const setGridFilter = (next: GridFilter) => setFilterState({ pole: activePole, filter: next });

  const roomIndex = roomState.pole === activePole ? roomState.index : 0;
  const setRoomIndex = useCallback(
    (next: number | ((prev: number) => number)) => {
      setRoomState((prev) => {
        const current = prev.pole === activePole ? prev.index : 0;
        const resolved = typeof next === 'function' ? next(current) : next;
        return { pole: activePole, index: resolved };
      });
    },
    [activePole]
  );

  const roomProjects = useMemo(() => {
    if (!activePole) return [];
    return allProjects.filter((p) => p.pole === activePole);
  }, [activePole]);

  const safeRoomIdx = Math.min(roomIndex, Math.max(roomProjects.length - 1, 0));
  const currentRoomProject = roomProjects[safeRoomIdx];

  const gridProjects = useMemo(() => {
    if (gridFilter === 'ALL') {
      return [...flagshipProjects, ...allProjects.filter((p) => !p.isFlagship)];
    }
    if (gridFilter === 'FLAGSHIP') return flagshipProjects;
    return allProjects.filter((p) => p.pole === gridFilter);
  }, [gridFilter]);

  const openPole = (pole: ProjectPole) => {
    setSearchParams({ pole });
  };

  const backToHall = () => {
    setSearchParams({});
  };

  const switchToIndex = () => {
    const next: Record<string, string> = { view: 'index' };
    if (activePole) next.pole = activePole;
    setSearchParams(next);
  };

  const switchTo3D = () => {
    if (gridFilter !== 'ALL' && gridFilter !== 'FLAGSHIP') {
      setSearchParams({ pole: gridFilter });
    } else {
      setSearchParams({});
    }
  };

  // Immediately warm EVERY 3D model in the active pole room so tab/chevron switching is instant
  useEffect(() => {
    if (activePole && !isIndexMode) {
      prioritizePoleModels(activePole);
    }
  }, [activePole, isIndexMode]);

  // Keyboard left/right inside 3D gallery room
  useEffect(() => {
    if (!activePole || isIndexMode || roomProjects.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setRoomIndex((prev) => (prev + 1) % roomProjects.length);
      } else if (e.key === 'ArrowLeft') {
        setRoomIndex((prev) => (prev - 1 + roomProjects.length) % roomProjects.length);
      } else if (e.key === 'Escape') {
        setSearchParams({});
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePole, isIndexMode, roomProjects.length, setRoomIndex, setSearchParams]);

  /* =====================================================================
   * MODE 1: FULL-VIEWPORT 3D LAB HALL (4 NAVIGABLE BAYS)
   * =================================================================== */
  if (!isIndexMode && !activePole) {
    return (
      <div className="relative h-[calc(100vh-4rem)] min-h-[560px] bg-[#181412]">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between gap-3 bg-gradient-to-b from-[#151210]/85 to-transparent px-4 pb-10 pt-4 sm:px-6">
          <div>
            <h1 className="font-display text-xl font-bold text-[#F4F3EE] sm:text-2xl">
              {t('Atelier 3D', '3D workshop')}
            </h1>
            <p className="text-xs text-[#D6D3CD] sm:text-sm">
              {t('Choisissez un établi pour voir ses projets.', 'Pick a bench to see its projects.')}
            </p>
          </div>
          <button
            type="button"
            onClick={switchToIndex}
            className="pointer-events-auto inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#F4F3EE] px-4 py-2.5 text-sm font-semibold text-[#0B0F14] shadow-lg transition-colors hover:bg-white"
          >
            <LayoutGrid size={15} />
            <span className="sm:hidden">{t(`Liste (${allProjects.length})`, `List (${allProjects.length})`)}</span>
            <span className="hidden sm:inline">
              {t(`Voir la liste des ${allProjects.length} projets`, `See the list of ${allProjects.length} projects`)}
            </span>
          </button>
        </div>

        <Suspense
          fallback={
            <StageLoader
              visible
              tone="atelier"
              accentHex="#F59E0B"
              titleFr="Chargement de l'atelier 3D…"
              titleEn="Loading the 3D workshop…"
              subtitleFr="J'allume les lumières"
              subtitleEn="Turning the lights on"
            />
          }
        >
          <ShowroomHallScene onSelectPole={openPole} />
        </Suspense>
      </div>
    );
  }

  /* =====================================================================
   * MODE 2: FULL-VIEWPORT 3D GALLERY ROOM FOR SELECTED POLE
   * =================================================================== */
  if (!isIndexMode && activePole && currentRoomProject) {
    const poleMeta = getPoleMeta(activePole);
    const prevRoomProject =
      roomProjects.length > 1
        ? roomProjects[(safeRoomIdx - 1 + roomProjects.length) % roomProjects.length]
        : undefined;
    const nextRoomProject =
      roomProjects.length > 1
        ? roomProjects[(safeRoomIdx + 1) % roomProjects.length]
        : undefined;
    return (
      <div className="relative h-[calc(100vh-4rem)] min-h-[560px] w-full overflow-hidden bg-[#0B0F14]">
        {/* Full-Bleed 3D Turntable Stage (kept warm in memory across project switches!) */}
        <Suspense
          fallback={
            <StageLoader
              visible
              tone="dark"
              accentHex={currentRoomProject.accentHex}
              titleFr="Chargement du modèle 3D…"
              titleEn="Loading the 3D model…"
              subtitleFr={currentRoomProject.stageLabel.fr}
              subtitleEn={currentRoomProject.stageLabel.en}
            />
          }
        >
          <ProjectWorkbenchScene
            modelKind={currentRoomProject.modelKind}
            accentHex={currentRoomProject.accentHex}
            label={pick(currentRoomProject.stageLabel)}
            preloadNext={
              nextRoomProject
                ? { modelKind: nextRoomProject.modelKind, accentHex: nextRoomProject.accentHex }
                : undefined
            }
            fullViewport
          />
        </Suspense>

        {/* Top Floating Bar: Single crisp row on desktop, clean 2-row on small mobile */}
        <div className="pointer-events-none absolute inset-x-0 top-4 z-40 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:flex-nowrap">
          <button
            type="button"
            onClick={backToHall}
            onMouseEnter={prioritizeAtelierHall}
            onFocus={prioritizeAtelierHall}
            className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0F14]/85 px-3.5 py-1.5 font-mono text-xs font-medium text-[#F4F3EE] backdrop-blur-md transition-colors hover:border-[#10B981]"
          >
            <ArrowLeft size={13} />
            {t('Atelier 3D', '3D workshop')}
          </button>

          {/* Clean Scrollable Tabs for ONLY the projects in this pole */}
          <ProjectTabs
            projects={roomProjects}
            activeSlug={currentRoomProject.slug}
            onSelect={setRoomIndex}
            className="pointer-events-auto order-3 w-full min-w-0 lg:order-2 lg:w-auto lg:max-w-[68%]"
          />

          <button
            type="button"
            onClick={switchToIndex}
            className="pointer-events-auto order-2 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0F14]/85 px-3.5 py-1.5 font-mono text-xs font-medium text-[#F4F3EE] backdrop-blur-md transition-colors hover:border-[#10B981] lg:order-3"
          >
            <LayoutGrid size={13} />
            {t('Liste', 'List')}
          </button>
        </div>

        {/* Side Prev / Next Chevrons */}
        {roomProjects.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setRoomIndex((prev) => (prev - 1 + roomProjects.length) % roomProjects.length)
              }
              onMouseEnter={() => {
                if (prevRoomProject) {
                  prioritizeProjectModel(prevRoomProject.modelKind, prevRoomProject.accentHex);
                }
              }}
              className="absolute left-3 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0B0F14]/80 text-[#F4F3EE] backdrop-blur-md transition-colors hover:border-[#10B981] sm:left-6"
              aria-label={t('Projet précédent', 'Previous project')}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => setRoomIndex((prev) => (prev + 1) % roomProjects.length)}
              onMouseEnter={() => {
                if (nextRoomProject) {
                  prioritizeProjectModel(nextRoomProject.modelKind, nextRoomProject.accentHex);
                }
              }}
              className="absolute right-3 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0B0F14]/80 text-[#F4F3EE] backdrop-blur-md transition-colors hover:border-[#10B981] sm:right-6"
              aria-label={t('Projet suivant', 'Next project')}
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Bottom Floating Project Plate & Open CTA */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/85 to-transparent px-4 pb-6 pt-12 sm:px-8">
          <div className="mx-auto flex max-w-editorial flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9CA8B6]">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: currentRoomProject.accentHex }}
                />
                <span>
                  {poleMeta.index} · {pick(poleMeta.label)}
                </span>
                <span>·</span>
                <span>{localizeLabel(currentRoomProject.period, lang)}</span>
                {currentRoomProject.simulator && (
                  <span className="rounded bg-[#10B981]/20 px-2 py-0.5 text-[10px] font-semibold text-[#34D399]">
                    {t('Simulateur', 'Simulator')}
                  </span>
                )}
              </div>
              <h1 className="font-display text-2xl font-bold text-[#F4F3EE] sm:text-3xl">
                {pick(currentRoomProject.title)}
              </h1>
              <p className="max-w-2xl text-sm text-[#B2B7BF]">
                {pick(currentRoomProject.subtitle)}
              </p>
            </div>

            <div className="pointer-events-auto flex items-center gap-3">
              <div className="hidden gap-2 font-mono text-xs lg:flex">
                {currentRoomProject.kpis.slice(0, 2).map((kpi, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-white/[0.12] bg-white/5 px-3 py-2 backdrop-blur-sm"
                  >
                    <div className="tabular-nums font-bold text-[#F4F3EE]">{pick(kpi.value)}</div>
                    <div className="text-[10px] text-[#9CA8B6]">{pick(kpi.label)}</div>
                  </div>
                ))}
              </div>

              <Link
                to={`/projets/${currentRoomProject.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F3EE] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#0B0F14] transition-transform hover:scale-[1.02]"
              >
                {t('Voir le projet', 'See the project')}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =====================================================================
   * MODE 3: LISTE DES PROJETS
   * =================================================================== */
  return (
    <div className="bg-paper pb-20">
      <section className="border-b border-hairline bg-surface/60">
        <div className="mx-auto max-w-editorial px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-wider text-pcb">
                {t(
                  `${allProjects.length} projets`,
                  `${allProjects.length} projects`
                )}
              </div>
              <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
                {t('Tous les projets', 'All projects')}
              </h1>
            </div>

            <button
              type="button"
              onClick={switchTo3D}
              onMouseEnter={prioritizeAtelierHall}
              onFocus={prioritizeAtelierHall}
              className="inline-flex self-start items-center gap-2 rounded-lg bg-stage px-4 py-2.5 font-mono text-xs font-semibold text-[#F4F3EE] transition-opacity hover:opacity-90 md:self-auto"
            >
              <Box size={14} className="text-[#34D399]" />
              {t('Retour à l’atelier 3D', 'Back to the 3D workshop')}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setGridFilter('ALL')}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                gridFilter === 'ALL'
                  ? 'border-ink bg-ink text-paper'
                  : 'border-hairline bg-surface text-muted hover:border-pcb/50 hover:text-ink'
              }`}
            >
              {t(`Tous (${allProjects.length})`, `All (${allProjects.length})`)}
            </button>
            <button
              type="button"
              onClick={() => setGridFilter('FLAGSHIP')}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                gridFilter === 'FLAGSHIP'
                  ? 'border-pcb bg-pcb text-on-accent'
                  : 'border-hairline bg-surface text-muted hover:border-pcb/50 hover:text-ink'
              }`}
            >
              {t(`À voir (${flagshipProjects.length})`, `Featured (${flagshipProjects.length})`)}
            </button>

            {projectPoles.map((pole) => {
              const count = allProjects.filter((p) => p.pole === pole.id).length;
              return (
                <button
                  key={pole.id}
                  type="button"
                  onClick={() => setGridFilter(pole.id)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    gridFilter === pole.id
                      ? 'border-pcb bg-pcb text-on-accent'
                      : 'border-hairline bg-surface text-muted hover:border-pcb/50 hover:text-ink'
                  }`}
                >
                  {pole.index} · {pick(pole.shortLabel)} ({count})
                </button>
              );
            })}
            <Link
              to="/reparations"
              className="inline-flex items-center gap-1.5 rounded-full border border-copper/50 px-3.5 py-1.5 font-mono text-xs font-medium text-copper transition-colors hover:bg-copper hover:text-on-accent"
            >
              {t(`Réparations (${benchRepairs.length})`, `Repairs (${benchRepairs.length})`)}
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-editorial px-4 pt-8 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridProjects.map((project) => {
            const pole = getPoleMeta(project.pole);
            return (
              <Link
                key={project.slug}
                to={`/projets/${project.slug}`}
                onMouseEnter={() => prioritizeProjectModel(project.modelKind, project.accentHex)}
                onFocus={() => prioritizeProjectModel(project.modelKind, project.accentHex)}
                className="lab-card group flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-hairline bg-stage">
                  <Photo
                    src={project.cover}
                    alt=""
                    sizes="(min-width: 1024px) 375px, (min-width: 768px) 46vw, 92vw"
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B0F14]/85 px-2.5 py-1 font-mono text-[11px] text-[#F4F3EE]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: project.accentHex }}
                    />
                    {pick(pole.shortLabel)}
                  </div>
                  <div className="absolute right-3 top-3 flex gap-1.5">
                    {project.isFlagship && (
                      <span className="rounded bg-copper px-2 py-0.5 font-mono text-[11px] font-semibold text-on-accent">
                        {t('À voir', 'Featured')}
                      </span>
                    )}
                    {project.simulator && (
                      <span className="rounded bg-pcb px-2 py-0.5 font-mono text-[11px] font-semibold text-on-accent">
                        {t('Démo', 'Demo')}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-1 font-mono text-xs text-muted">
                    {localizeLabel(project.period, lang)}
                  </div>

                  <h2 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-pcb">
                    {pick(project.title)}
                  </h2>

                  <div className="mt-2 flex-1">
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted">{pick(project.summary)}</p>
                  </div>

                  {project.kpis[0] && (
                    <p className="mt-3 font-mono text-xs text-muted">
                      <span className="tabular-nums font-semibold text-pcb">{pick(project.kpis[0].value)}</span>
                      {' · '}
                      {pick(project.kpis[0].label)}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={pick(tag)}
                          className="rounded bg-paper px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {pick(tag)}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink group-hover:text-pcb">
                      {t('Voir', 'See')} <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

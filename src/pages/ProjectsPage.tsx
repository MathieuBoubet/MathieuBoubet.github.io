import React, { Suspense, lazy, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Box, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  allProjects,
  flagshipProjects,
  getPoleMeta,
  projectPoles,
  type ProjectPole,
} from '../content/projects';

const ProjectWorkbenchScene = lazy(() => import('../three/ProjectWorkbenchScene'));

type FilterKey = 'FLAGSHIP' | 'ALL' | ProjectPole;

export const ProjectsPage: React.FC = () => {
  const { t, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialPole = searchParams.get('pole') as ProjectPole | null;
  const [filter, setFilter] = useState<FilterKey>(
    initialPole && projectPoles.some((p) => p.id === initialPole) ? initialPole : 'ALL'
  );
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'grid' : '3d'
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    if (filter === 'FLAGSHIP') return flagshipProjects;
    if (filter === 'ALL') return allProjects;
    return allProjects.filter((p) => p.pole === filter);
  }, [filter]);

  const safeIdx = Math.min(activeIndex, Math.max(filtered.length - 1, 0));
  const activeProject = filtered[safeIdx] ?? allProjects[0];

  const handleFilterChange = (next: FilterKey) => {
    setFilter(next);
    setActiveIndex(0);
    if (next === 'ALL' || next === 'FLAGSHIP') {
      searchParams.delete('pole');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ pole: next }, { replace: true });
    }
  };

  const stepProject = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + filtered.length) % filtered.length);
  };

  return (
    <div className="bg-paper pb-20">
      {/* Page Header & Controls */}
      <section className="border-b border-hairline bg-surface/60">
        <div className="mx-auto max-w-editorial px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-wider text-pcb">
                {t(
                  `Archive Projets · ${allProjects.length} Réalisations Vérifiées`,
                  `Project Archive · ${allProjects.length} Verified Builds`
                )}
              </div>
              <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
                {t('Banc d’Essai 3D & Études de Cas', '3D Hardware Workbench & Case Studies')}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {t(
                  'Basculer librement entre le plateau 3D interactif et la vue index filtrable pour inspecter chaque système matériel, RF, embarqué ou logiciel.',
                  'Switch seamlessly between the interactive 3D turntable workbench and the fast scannable index across hardware, RF, embedded, and AI/web systems.'
                )}
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="flex self-start rounded-lg border border-hairline bg-paper p-1 font-mono text-xs md:self-auto">
              <button
                type="button"
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 font-semibold transition-colors ${
                  viewMode === '3d' ? 'bg-stage text-[#F4F3EE]' : 'text-muted hover:text-ink'
                }`}
              >
                <Box size={14} />
                {t('Banc 3D', '3D Stage')}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 font-semibold transition-colors ${
                  viewMode === 'grid' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                <LayoutGrid size={14} />
                {t('Vue Index', 'Index Grid')}
              </button>
            </div>
          </div>

          {/* Pole Filter Bar */}
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleFilterChange('ALL')}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                filter === 'ALL'
                  ? 'border-ink bg-ink text-paper'
                  : 'border-hairline bg-surface text-muted hover:border-pcb/50 hover:text-ink'
              }`}
            >
              {t(`Tous (${allProjects.length})`, `All (${allProjects.length})`)}
            </button>
            <button
              type="button"
              onClick={() => handleFilterChange('FLAGSHIP')}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                filter === 'FLAGSHIP'
                  ? 'border-pcb bg-pcb text-white'
                  : 'border-hairline bg-surface text-muted hover:border-pcb/50 hover:text-ink'
              }`}
            >
              {t(`Phares (${flagshipProjects.length})`, `Flagships (${flagshipProjects.length})`)}
            </button>

            {projectPoles.map((pole) => {
              const count = allProjects.filter((p) => p.pole === pole.id).length;
              return (
                <button
                  key={pole.id}
                  type="button"
                  onClick={() => handleFilterChange(pole.id)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    filter === pole.id
                      ? 'border-pcb bg-pcb text-white'
                      : 'border-hairline bg-surface text-muted hover:border-pcb/50 hover:text-ink'
                  }`}
                >
                  {pole.index} · {pick(pole.shortLabel)} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3D WORKBENCH MODE */}
      {viewMode === '3d' && activeProject && (
        <section className="mx-auto max-w-editorial px-4 pt-8 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 3D Turntable Stage */}
            <div className="space-y-3 lg:col-span-7">
              <Suspense
                fallback={
                  <div className="stage-grid-bg flex h-[380px] items-center justify-center rounded-xl border border-stage-border font-mono text-xs text-[#9CA8B6] lg:h-[500px]">
                    {t('Chargement du modèle 3D…', 'Loading 3D artifact…')}
                  </div>
                }
              >
                <ProjectWorkbenchScene
                  key={activeProject.slug}
                  modelKind={activeProject.modelKind}
                  accentHex={activeProject.accentHex}
                  label={activeProject.stageLabel}
                />
              </Suspense>

              {/* Turntable Prev / Next + Quick Pills */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-hairline bg-surface p-2.5">
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-hairline bg-paper text-ink transition-colors hover:border-pcb"
                  aria-label={t('Projet précédent', 'Previous project')}
                >
                  <ChevronLeft size={16} />
                </button>

                <div className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto px-1">
                  {filtered.map((p, idx) => (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`shrink-0 rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                        idx === safeIdx
                          ? 'bg-ink font-semibold text-paper'
                          : 'bg-paper text-muted hover:text-ink'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')} · {pick(p.title).slice(0, 22)}
                      {pick(p.title).length > 22 ? '…' : ''}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-hairline bg-paper text-ink transition-colors hover:border-pcb"
                  aria-label={t('Projet suivant', 'Next project')}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Right Active Project Spec Sheet */}
            <div className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="rounded bg-pcb-soft px-2.5 py-1 font-semibold text-pcb">
                    {pick(getPoleMeta(activeProject.pole).label)}
                  </span>
                  <span className="text-muted">
                    {String(safeIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')} ·{' '}
                    {activeProject.period}
                  </span>
                </div>

                <div className="overflow-hidden rounded-lg border border-hairline bg-stage">
                  <img
                    src={activeProject.cover}
                    alt={pick(activeProject.title)}
                    className="h-36 w-full object-cover"
                  />
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold leading-tight text-ink">
                    {pick(activeProject.title)}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {pick(activeProject.subtitle)}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-muted">{pick(activeProject.summary)}</p>

                {/* 4 KPI Strip */}
                <div className="grid grid-cols-2 gap-2.5">
                  {activeProject.kpis.map((kpi, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-hairline bg-paper p-2.5 font-mono"
                    >
                      <div className="tabular-nums text-sm font-bold text-ink">{kpi.value}</div>
                      <div className="text-[10px] text-muted">{pick(kpi.label)}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-paper px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-4">
                <Link
                  to={`/projets/${activeProject.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
                >
                  {t("Ouvrir l'étude de cas complète", 'Open full case study')}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* EDITORIAL INDEX GRID MODE */}
      {viewMode === 'grid' && (
        <section className="mx-auto max-w-editorial px-4 pt-8 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => {
              const pole = getPoleMeta(project.pole);
              return (
                <Link
                  key={project.slug}
                  to={`/projets/${project.slug}`}
                  className="lab-card group flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface"
                >
                  <div className="relative h-44 overflow-hidden border-b border-hairline bg-stage">
                    <img
                      src={project.cover}
                      alt={pick(project.title)}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B0F14]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F4F3EE]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: project.accentHex }}
                      />
                      {pick(pole.shortLabel)}
                    </div>
                    <div className="absolute right-3 top-3 flex gap-1.5">
                      {project.isFlagship && (
                        <span className="rounded bg-copper/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                          {t('Phare', 'Flagship')}
                        </span>
                      )}
                      {project.simulator && (
                        <span className="rounded bg-pcb/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                          {t('Sim', 'Sim')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-muted">
                      <span>{project.period}</span>
                      <span className="tabular-nums font-semibold text-pcb">
                        {project.kpis[0]?.value}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold leading-snug text-ink group-hover:text-pcb transition-colors">
                      {pick(project.title)}
                    </h2>

                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                      {pick(project.summary)}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-paper px-2 py-0.5 font-mono text-[10px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink group-hover:text-pcb">
                        {t('Étude', 'Case')} <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};

import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileDown,
  Github,
  MessageSquareQuote,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { localizeLabel } from '../content/dates';
import { allProjects, getPoleMeta, getProjectBySlug } from '../content/projects';
import { InteractiveArchDiagram } from '../components/diagrams/InteractiveArchDiagram';
import { ProjectSimulator } from '../components/simulators/ProjectSimulator';
import { Lightbox } from '../components/ui/Lightbox';
import { Photo } from '../components/ui/Photo';
import { ProjectTabs } from '../components/ui/ProjectTabs';
import { StageLoader } from '../components/ui/StageLoader';
import {
  prioritizeAtelierHall,
  prioritizePoleModels,
  prioritizeProjectModel,
} from '../three/preload';

const ProjectWorkbenchScene = lazy(() => import('../three/ProjectWorkbenchScene'));

const GEII_LABELS = {
  concevoir: { fr: 'Concevoir', en: 'Design', color: 'text-pcb' },
  verifier: { fr: 'Vérifier', en: 'Verify', color: 'text-copper' },
  implanter: { fr: 'Implanter', en: 'Implement', color: 'text-sky-700 dark:text-sky-400' },
  maintenir: { fr: 'Maintenir', en: 'Maintain', color: 'text-indigo-600 dark:text-indigo-400' },
};

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, pick } = useLanguage();
  const [readProgress, setReadProgress] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; caption: string } | null>(null);

  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!project) return;
    const idx = allProjects.findIndex((p) => p.slug === project.slug);
    if (idx === -1) return;
    const next = allProjects[(idx + 1) % allProjects.length];
    const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
    const timer = window.setTimeout(() => {
      prioritizeProjectModel(next.modelKind, next.accentHex);
      prioritizeProjectModel(prev.modelKind, prev.accentHex);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [project]);

  if (!project) {
    return (
      <div className="mx-auto max-w-editorial px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-xs uppercase text-muted">404 · Project not found</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink">
          {t('Projet introuvable', 'Project not found')}
        </h1>
        <Link
          to="/projets"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-paper"
        >
          <ArrowLeft size={15} /> {t('Retour aux projets', 'Back to projects')}
        </Link>
      </div>
    );
  }

  const pole = getPoleMeta(project.pole);
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div className="bg-paper pb-20">
      {/* Le projet en quelques mots, puis son modèle 3D à côté (dessous sur téléphone) */}
      <section className="border-b border-hairline bg-stage">
        <div className="mx-auto max-w-editorial px-4 pb-6 pt-4 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center gap-x-3 font-mono text-xs text-[#9CA8B6]">
            <Link
              to={`/projets?pole=${project.pole}`}
              onMouseEnter={() => prioritizePoleModels(project.pole)}
              onFocus={() => prioritizePoleModels(project.pole)}
              className="hidden min-h-[28px] items-center sm:inline-flex gap-1.5 transition-colors hover:text-white"
            >
              <ArrowLeft size={14} /> {pick(pole.shortLabel)}
            </Link>
            <span className="hidden text-white/20 sm:inline">/</span>
            <Link
              to="/projets"
              onMouseEnter={prioritizeAtelierHall}
              onFocus={prioritizeAtelierHall}
              className="inline-flex min-h-[28px] items-center transition-colors hover:text-white"
            >
              {t('Atelier 3D', '3D workshop')}
            </Link>
            <span className="text-white/20">/</span>
            <Link
              to="/projets?view=index"
              className="inline-flex min-h-[28px] items-center transition-colors hover:text-white"
            >
              {t('Tous les projets', 'All projects')}
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
            <header className="space-y-4 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#B2B7BF]">
                <span className="rounded border border-white/15 px-2.5 py-1">
                  {localizeLabel(project.period, lang)}
                </span>
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-2.5 py-1 font-semibold text-[#F4F3EE] transition-colors hover:border-[#34D399]"
                  >
                    <Github size={13} /> {t('Voir le code', 'View the code')}
                  </a>
                )}
              </div>

              <div className="space-y-2">
                <h1 className="font-display text-3xl font-bold leading-tight text-[#F4F3EE] sm:text-4xl">
                  {pick(project.title)}
                </h1>
                <p className="font-mono text-sm text-[#9CA8B6]">{pick(project.subtitle)}</p>
              </div>

              {(project.myPart || project.team) && (
                <p className="border-l-2 border-[#34D399] pl-3 text-sm leading-relaxed text-[#D1D5DB]">
                  <span className="font-semibold text-[#F4F3EE]">
                    {project.myPart ? t('Ma part : ', 'My part: ') : t('Équipe : ', 'Team: ')}
                  </span>
                  {pick((project.myPart ?? project.team)!)}
                </p>
              )}

              <dl className="grid grid-cols-2 gap-x-5 gap-y-4 border-t border-white/10 pt-4">
                {project.kpis.map((kpi, idx) => (
                  <div key={idx} className="flex flex-col-reverse justify-end">
                    <dt className="font-mono text-xs leading-snug text-[#9CA8B6]">{pick(kpi.label)}</dt>
                    <dd className="tabular-nums font-display text-lg font-bold text-[#F4F3EE] sm:text-xl">
                      {pick(kpi.value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </header>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="relative h-[340px] w-full overflow-hidden rounded-xl border border-stage-border bg-[#0B0F14] sm:h-[420px]">
                    <StageLoader
                      visible
                      tone="dark"
                      accentHex={project.accentHex}
                      titleFr="Chargement du modèle 3D…"
                      titleEn="Loading the 3D model…"
                      subtitleFr={project.stageLabel.fr}
                      subtitleEn={project.stageLabel.en}
                    />
                  </div>
                }
              >
                <ProjectWorkbenchScene
                  modelKind={project.modelKind}
                  accentHex={project.accentHex}
                  label={pick(project.stageLabel)}
                  preloadNext={{ modelKind: nextProject.modelKind, accentHex: nextProject.accentHex }}
                  compact
                />
              </Suspense>
            </div>
          </div>

          <ProjectTabs
            projects={allProjects.filter((p) => p.pole === project.pole)}
            activeSlug={project.slug}
            className="mt-5 w-fit max-w-full"
          />
        </div>
      </section>

      {/* Sticky Sub-Nav with Reading Progress */}
      <div className="sticky top-16 z-30 border-b border-hairline bg-paper/95 backdrop-blur-md">
        <div className="no-scrollbar mx-auto flex max-w-editorial items-center gap-5 overflow-x-auto px-4 py-1.5 font-mono text-xs text-muted sm:px-6">
          <a href="#case-story" className="inline-flex min-h-[28px] shrink-0 items-center hover:text-pcb">
            01 · {t('Contexte', 'Context')}
          </a>
          {project.diagram && (
            <a href="#case-arch" className="inline-flex min-h-[28px] shrink-0 items-center hover:text-pcb">
              02 · {t('Fonctionnement', 'How it works')}
            </a>
          )}
          {project.simulator && (
            <a href="#case-sim" className="inline-flex min-h-[28px] shrink-0 items-center hover:text-pcb">
              {project.diagram ? '03' : '02'} · {t('Simulateur', 'Simulator')}
            </a>
          )}
          <a href="#case-geii" className="inline-flex min-h-[28px] shrink-0 items-center hover:text-pcb">
            {t('Choix et étapes', 'Choices and steps')}
          </a>
          {(project.gallery || project.documents) && (
            <a href="#case-proofs" className="inline-flex min-h-[28px] shrink-0 items-center hover:text-pcb">
              {t('Photos et documents', 'Photos and documents')}
            </a>
          )}
        </div>
        <div className="h-[2px] w-full bg-hairline/50">
          <div
            className="h-full bg-pcb transition-all duration-100"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      </div>

      {/* Editorial Body */}
      <article id="case-story" className="mx-auto max-w-editorial space-y-12 px-4 pt-10 sm:px-6">
        <div className="space-y-6">
          <p className="max-w-4xl text-base leading-relaxed text-ink/90 sm:text-lg">
            {pick(project.context)}
          </p>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={pick(tag)}
                className="rounded-md border border-hairline bg-surface px-2.5 py-1 font-mono text-xs text-ink"
              >
                {pick(tag)}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive SVG Architecture */}
        {project.diagram && (
          <section id="case-arch" className="scroll-mt-32">
            <InteractiveArchDiagram diagram={project.diagram} />
          </section>
        )}

        {/* Interactive Engineering Simulator */}
        {project.simulator && (
          <section id="case-sim" className="scroll-mt-32">
            <ProjectSimulator kind={project.simulator} />
          </section>
        )}

        {/* Engineering Trade-offs & GEII Blocks */}
        <section id="case-geii" className="scroll-mt-32 space-y-8">
          {/* Trade-offs */}
          {project.tradeoffs.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-ink">
                {t('Les choix importants', 'The choices that mattered')}
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.tradeoffs.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-hairline bg-surface p-5"
                  >
                    <div>
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-copper">
                        {t('Le choix', 'The choice')}
                      </div>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink">
                        {pick(item.decision)}
                      </p>
                    </div>
                    <div className="border-t border-hairline pt-3">
                      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-pcb">
                        {t('Le résultat', 'The result')}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {pick(item.outcome)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BUT GEII Competence Matrix */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t('Le travail, étape par étape', 'The work, step by step')}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.geii.map((block) => {
                const meta = GEII_LABELS[block.key];
                const bullets = lang === 'fr' ? block.bullets.fr : block.bullets.en;
                return (
                  <div
                    key={block.key}
                    className="rounded-xl border border-hairline bg-surface p-5"
                  >
                    <div className={`font-mono text-xs font-bold uppercase tracking-wider ${meta.color}`}>
                      {lang === 'fr' ? meta.fr : meta.en}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-ink">{pick(block.summary)}</p>
                    <ul className="mt-3 space-y-2">
                      {bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted">
                          <CheckCircle2 size={15} className={`mt-0.5 shrink-0 ${meta.color}`} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Gallery, Reflection & Docs */}
        <section id="case-proofs" className="scroll-mt-32 space-y-8">
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-ink">
                {t('Photos, mesures et schémas', 'Photos, measurements and schematics')}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.gallery.map((img, idx) => {
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setLightboxSrc({ src: img.src, caption: pick(img.caption) })}
                      className="group overflow-hidden rounded-xl border border-hairline bg-surface text-left transition-colors hover:border-pcb/60"
                    >
                      <div className="aspect-[3/2] overflow-hidden bg-stage">
                        <Photo
                          src={img.src}
                          alt=""
                          sizes="(min-width: 640px) 575px, 92vw"
                          className="transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-3 font-mono text-xs text-muted">{pick(img.caption)}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {project.reflection && (
            <div className="rounded-xl border border-hairline border-l-4 border-l-pcb bg-surface p-6">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-pcb">
                <MessageSquareQuote size={15} />
                {t('Ce que j’en retiens', 'What I take from it')}
              </div>
              <p className="text-sm leading-relaxed text-ink/90 sm:text-base">
                {pick(project.reflection)}
              </p>
            </div>
          )}

          {project.documents && project.documents.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-ink">
                {t('Documents du projet (PDF)', 'Project documents (PDF)')}
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.documents.map((doc) => (
                  <a
                    key={doc.url}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2.5 font-mono text-xs font-medium text-ink transition-colors hover:border-pcb hover:text-pcb"
                  >
                    <FileDown size={15} className="text-pcb" />
                    {pick(doc.title)}
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Prev / Next Navigation */}
        <nav className="grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-2">
          <Link
            to={`/projets/${prevProject.slug}`}
            onMouseEnter={() => prioritizeProjectModel(prevProject.modelKind, prevProject.accentHex)}
            onFocus={() => prioritizeProjectModel(prevProject.modelKind, prevProject.accentHex)}
            className="group rounded-xl border border-hairline bg-surface p-5 transition-colors hover:border-pcb/60"
          >
            <div className="inline-flex items-center gap-1 font-mono text-xs text-muted">
              <ArrowLeft size={13} /> {t('Projet précédent', 'Previous project')}
            </div>
            <div className="mt-1 font-display text-lg font-bold text-ink group-hover:text-pcb">
              {pick(prevProject.title)}
            </div>
          </Link>

          <Link
            to={`/projets/${nextProject.slug}`}
            onMouseEnter={() => prioritizeProjectModel(nextProject.modelKind, nextProject.accentHex)}
            onFocus={() => prioritizeProjectModel(nextProject.modelKind, nextProject.accentHex)}
            className="group rounded-xl border border-hairline bg-surface p-5 text-left transition-colors hover:border-pcb/60 sm:text-right"
          >
            <div className="inline-flex items-center gap-1 font-mono text-xs text-muted">
              {t('Projet suivant', 'Next project')} <ArrowRight size={13} />
            </div>
            <div className="mt-1 font-display text-lg font-bold text-ink group-hover:text-pcb">
              {pick(nextProject.title)}
            </div>
          </Link>
        </nav>
      </article>

      <Lightbox image={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </div>
  );
};

import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../content/profile';
import { siteProjects } from 'virtual:site-index';
import { Photo } from '../components/ui/Photo';
import { StageLoader } from '../components/ui/StageLoader';
import { InstitutionLogoMarquee } from '../components/ui/InstitutionLogoMarquee';
import { prioritizeAtelierHall, prioritizeProjectModel } from '../three/preload';

/** Un projet de carte et de mesure, un de radio, un d'embarqué : les trois domaines du stage recherché. */
const FIRST_PROJECTS = ['stage-tokyo-tft', 'radiogoniometre-hb9cv', 'robot-sumo'];

const HeroPcbScene = lazy(() => import('../three/HeroPcbScene'));

export const HomePage: React.FC = () => {
  const { lang, t, pick } = useLanguage();

  const simCount = siteProjects.filter((p) => p.hasSimulator).length;
  const firstProjects = FIRST_PROJECTS.flatMap((slug) => siteProjects.find((p) => p.slug === slug) ?? []);

  const directoryRows = [
    {
      num: '01',
      to: '/projets',
      title: { fr: 'Projets et atelier 3D', en: 'Projects and 3D workshop' },
      meta: {
        fr: `${siteProjects.length} projets, dont ${simCount} avec un simulateur à essayer`,
        en: `${siteProjects.length} projects, ${simCount} of them with a demo to try`,
      },
    },
    {
      num: '02',
      to: '/parcours',
      title: { fr: 'Parcours', en: 'Journey' },
      meta: {
        fr: 'Mon stage à Tokyo, le laboratoire IMS, mon entreprise et mes études',
        en: 'My internship in Tokyo, the IMS laboratory, my business and my studies',
      },
    },
    {
      num: '03',
      to: '/competences',
      title: { fr: 'Compétences', en: 'Skills' },
      meta: {
        fr: 'Ce que je sais faire, et les projets où je l’ai fait',
        en: 'What I can do, and the projects where I did it',
      },
    },
    {
      num: '04',
      to: '/atelier',
      title: { fr: 'Réparations et activités', en: 'Repairs and activities' },
      meta: {
        fr: 'Mes réparations, mes projets web et ce que j’aime en dehors des cours',
        en: 'My repairs, my web projects and what I enjoy outside my courses',
      },
    },
    {
      num: '05',
      to: '/contact',
      title: { fr: 'Contact', en: 'Contact' },
      meta: {
        fr: 'mathieu@boubet.com · CV FR/EN · GitHub · LinkedIn',
        en: 'mathieu@boubet.com · Resume FR/EN · GitHub · LinkedIn',
      },
    },
  ];

  return (
    <div className="bg-paper">
      {/* HERO SECTION */}
      <section className="lab-grid-bg relative border-b border-hairline">
        <div className="mx-auto max-w-editorial px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:pb-14 lg:pt-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="animate-rise space-y-6 lg:col-span-6">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-pcb/30 bg-pcb-soft px-3 py-1 font-mono text-[11px] font-medium text-pcb">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-pcb" />
                <span className="sm:hidden">
                  {t('Stage de fin d’études · dès février 2027', 'Final-year internship · from February 2027')}
                </span>
                <span className="hidden sm:inline">{pick(profile.statusBadge)}</span>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {pick(profile.heroEyebrow)}
                </p>
                <h1 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl lg:text-[3.4rem]">
                  {pick(profile.heroTitleLead)}
                  <br />
                  <span className="text-pcb">{pick(profile.heroTitleAccent)}</span>
                </h1>
              </div>

              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
                {pick(profile.heroPitch)}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/projets"
                  onMouseEnter={prioritizeAtelierHall}
                  onFocus={prioritizeAtelierHall}
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
                >
                  {t('Entrer dans l’atelier 3D', 'Enter the 3D workshop')}
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={lang === 'fr' ? '/cv_fr.pdf' : '/cv_en.pdf'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-pcb/60"
                >
                  <FileDown size={15} className="text-pcb" />
                  {t('Télécharger mon CV (FR)', 'Download my resume (EN)')}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs text-muted">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
                >
                  <Linkedin size={13} /> LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
                >
                  <Github size={13} /> GitHub
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
                >
                  <Mail size={13} /> {profile.email}
                </a>
              </div>
            </div>

            {/* Right Interactive 3D 4-Layer PCB */}
            <div className="animate-rise-delay-1 lg:col-span-6">
              <Suspense
                fallback={
                  <div className="relative h-[320px] w-full overflow-hidden rounded-xl border border-hairline bg-stage sm:h-[390px] lg:h-[460px]">
                    <StageLoader
                      visible
                      tone="transparent"
                      accentHex="#10B981"
                      titleFr="Chargement de la carte en 3D…"
                      titleEn="Loading the 3D board…"
                      subtitleFr="Encore un instant"
                      subtitleEn="Just a moment"
                    />
                  </div>
                }
              >
                <HeroPcbScene />
              </Suspense>
            </div>
          </div>

          {/* 4-COLUMN CREDENTIAL STRIP */}
          <div className="animate-rise-delay-2 mt-12 grid grid-cols-1 gap-6 border-t border-hairline pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {profile.credentials.map((cred) => (
              <div key={cred.value.fr} className="space-y-1">
                <div className="font-display text-xl font-bold text-ink">{pick(cred.value)}</div>
                <p className="font-mono text-xs leading-relaxed text-muted">{pick(cred.label)}</p>
              </div>
            ))}
          </div>

          {/* OFFICIAL INSTITUTION, LAB & VENTURE LOGO MARQUEE */}
          <InstitutionLogoMarquee />
        </div>
      </section>

      {/* Trois projets d'électronique, en photo, avant le sommaire du site */}
      <section className="mx-auto max-w-editorial px-4 pt-14 sm:px-6 sm:pt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {t('Trois projets pour commencer', 'Three projects to start with')}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {t(
                'Une carte de mesure, une antenne et un robot, avec les essais et ce qui n’a pas marché du premier coup.',
                'A measurement board, an antenna and a robot, with the tests and what did not work the first time.'
              )}
            </p>
          </div>
          <Link
            to="/projets?view=index"
            className="inline-flex min-h-[28px] items-center gap-1.5 text-sm font-semibold text-pcb hover:underline"
          >
            {t(`Voir les ${siteProjects.length} projets`, `See all ${siteProjects.length} projects`)}
            <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {firstProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projets/${project.slug}`}
              onMouseEnter={() => prioritizeProjectModel(project.modelKind, project.accentHex)}
              onFocus={() => prioritizeProjectModel(project.modelKind, project.accentHex)}
              className="lab-card group flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface"
            >
              <div className="aspect-[16/9] overflow-hidden border-b border-hairline bg-stage">
                <Photo
                  src={project.cover}
                  alt=""
                  sizes="(min-width: 768px) 375px, 92vw"
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-pcb">
                  {pick(project.title)}
                </h3>
                <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-muted">{pick(project.summary)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* NUMBERED EDITORIAL DIRECTORY (Clean multi-page navigation like a technical dossier) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-editorial px-4 sm:px-6">
          <div className="mb-6 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
            <span>{t('Explorer le site', 'Explore the site')}</span>
            <span>01 — 05</span>
          </div>
          <div className="divide-y divide-hairline border-y border-hairline">
            {directoryRows.map((row) => (
              <Link
                key={row.num}
                to={row.to}
                onMouseEnter={row.to === '/projets' ? prioritizeAtelierHall : undefined}
                onFocus={row.to === '/projets' ? prioritizeAtelierHall : undefined}
                className="group flex flex-col justify-between gap-2 py-6 transition-colors hover:bg-surface/70 sm:flex-row sm:items-center sm:px-4"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-semibold text-pcb">{row.num}</span>
                  <span className="font-display text-xl font-bold text-ink transition-colors group-hover:text-pcb sm:text-2xl">
                    {pick(row.title)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 pl-8 sm:pl-0">
                  <span className="font-mono text-xs text-muted">{pick(row.meta)}</span>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-pcb"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

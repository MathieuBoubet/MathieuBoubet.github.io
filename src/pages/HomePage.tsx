import React, { Suspense, lazy, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../content/profile';
import { allProjects } from '../content/projects';
import { StageLoader } from '../components/ui/StageLoader';
import { prefetch3DChunksOnIdle, prefetchShowroomHall } from '../three/preload';

const HeroPcbScene = lazy(() => import('../three/HeroPcbScene'));

export const HomePage: React.FC = () => {
  const { lang, t, pick } = useLanguage();

  useEffect(() => {
    prefetch3DChunksOnIdle();
  }, []);

  const simCount = allProjects.filter((p) => p.simulator).length;

  const directoryRows = [
    {
      num: '01',
      to: '/projets',
      title: { fr: 'Galerie 3D & Projets', en: '3D Gallery & Projects' },
      meta: {
        fr: `Hall 3D · 4 Pôles · ${allProjects.length} projets · ${simCount} simulateurs`,
        en: `3D Hall · 4 Galleries · ${allProjects.length} builds · ${simCount} live demos`,
      },
    },
    {
      num: '02',
      to: '/parcours',
      title: { fr: 'Parcours & Expériences', en: 'Journey & Experience' },
      meta: {
        fr: 'Stage UTokyo · Labo IMS · ROF / DigitalExpress · BUT GEII · DU IA',
        en: 'UTokyo Intern · IMS Lab · ROF / DigitalExpress · GEII · AI Diploma',
      },
    },
    {
      num: '03',
      to: '/competences',
      title: { fr: 'Compétences & Habilitations', en: 'Skills & Clearances' },
      meta: {
        fr: '4 blocs GEII · Radioamateur · B0V/B1V · Instrumentation labo',
        en: '4 GEII pillars · Amateur Radio · B0V/B1V · Lab Metrology',
      },
    },
    {
      num: '04',
      to: '/atelier',
      title: { fr: 'Atelier, Web & Intérêts', en: 'Workbench, Web & Interests' },
      meta: {
        fr: 'Paillasse micro-soudure & air chaud · Entrepreneur Web (ROF / DigitalExpress)',
        en: 'Home hot-air repair bench · Web Entrepreneur (ROF / DigitalExpress)',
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
                  {t('Recherche stage ingénieur · Embarqué, RF & IA', 'Open for Internship · Embedded, RF & AI')}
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
                  onMouseEnter={prefetchShowroomHall}
                  onFocus={prefetchShowroomHall}
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
                >
                  {t('Entrer dans la Galerie 3D', 'Enter 3D Gallery')}
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={lang === 'fr' ? '/cv_fr.pdf' : '/cv_en.pdf'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-pcb/60"
                >
                  <FileDown size={15} className="text-pcb" />
                  {t('Télécharger CV (FR)', 'Download Resume (EN)')}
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
                      titleFr="Chargement du PCB 4 couches 3D…"
                      titleEn="Loading 3D 4-Layer PCB…"
                      subtitleFr="Initialisation WebGL · ENIG · STM32 · PhotoMOS"
                      subtitleEn="Initializing WebGL · ENIG · STM32 · PhotoMOS"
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
              <div key={cred.value} className="space-y-1">
                <div className="font-display text-xl font-bold text-ink">{cred.value}</div>
                <p className="font-mono text-xs leading-relaxed text-muted">{pick(cred.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section className="border-b border-hairline bg-surface/70 py-4">
        <div className="mx-auto max-w-editorial px-4 sm:px-6">
          <div className="marquee-mask overflow-hidden">
            <div className="marquee-track items-center gap-8 font-mono text-xs uppercase tracking-wider text-muted">
              {[...profile.marqueeItems, ...profile.marqueeItems].map((item, idx) => (
                <span key={idx} className="inline-flex shrink-0 items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-copper/80" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERED EDITORIAL DIRECTORY (Clean multi-page navigation like a technical dossier) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-editorial px-4 sm:px-6">
          <div className="mb-6 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
            <span>{t('Explorer les Sections', 'Explore Sections')}</span>
            <span>01 — 05</span>
          </div>
          <div className="divide-y divide-hairline border-y border-hairline">
            {directoryRows.map((row) => (
              <Link
                key={row.num}
                to={row.to}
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

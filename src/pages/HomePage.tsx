import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FileDown,
  Github,
  Globe,
  Linkedin,
  Mail,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../content/profile';
import { allProjects, flagshipProjects, getPoleMeta } from '../content/projects';

const HeroPcbScene = lazy(() => import('../three/HeroPcbScene'));

export const HomePage: React.FC = () => {
  const { lang, t, pick } = useLanguage();

  const directoryRows = [
    {
      num: '01',
      to: '/projets',
      title: { fr: 'Projets & Banc d’Essai 3D', en: 'Projects & 3D Workbench' },
      meta: { fr: `${allProjects.length} réalisations · 4 pôles · 7 simulateurs`, en: `${allProjects.length} builds · 4 tracks · 7 interactive demos` },
    },
    {
      num: '02',
      to: '/parcours',
      title: { fr: 'Parcours, Stage Tokyo & Paillasse', en: 'Journey, UTokyo Lab & Workbench' },
      meta: { fr: 'DigitalExpress · IMS · UTokyo · BUT GEII · DU IA', en: 'DigitalExpress · IMS · UTokyo · GEII · AI Diploma' },
    },
    {
      num: '03',
      to: '/competences',
      title: { fr: 'Compétences, Labo & Habilitations', en: 'Skills, Metrology & Clearances' },
      meta: { fr: '4 blocs GEII · Radioamateur · B0V/B1V · Instrumentation', en: '4 GEII pillars · Amateur Radio · B0V/B1V · Lab Tools' },
    },
    {
      num: '04',
      to: '/contact',
      title: { fr: 'Contact & Échanges Techniques', en: 'Contact & Stage Inquiries' },
      meta: { fr: 'mathieu@boubet.com · CV FR/EN · GitHub · LinkedIn', en: 'mathieu@boubet.com · Resume FR/EN · GitHub · LinkedIn' },
    },
  ];

  return (
    <div className="bg-paper">
      {/* HERO SECTION */}
      <section className="lab-grid-bg relative border-b border-hairline">
        <div className="mx-auto max-w-editorial px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:pb-16 lg:pt-16">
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
                <h1 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl lg:text-[3.35rem]">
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
                  className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
                >
                  {t('Explorer le Labo 3D', 'Enter 3D Workbench')}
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
                  <div className="flex h-[320px] items-center justify-center rounded-xl border border-hairline bg-surface/60 font-mono text-xs text-muted sm:h-[390px] lg:h-[460px]">
                    {t('Initialisation PCB 4 couches 3D…', 'Loading 3D 4-Layer PCB…')}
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

      {/* FLAGSHIP PROJECTS PREVIEW (6 PHARES) */}
      <section className="border-b border-hairline py-16 sm:py-20">
        <div className="mx-auto max-w-editorial px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-wider text-pcb">
                {t('Sélection Technique · 6 Projets Phares', 'Featured Archive · 6 Flagship Builds')}
              </div>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {t('Réalisations clés & études de cas interactives', 'Key builds & interactive case studies')}
              </h2>
            </div>

            <Link
              to="/projets"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-pcb hover:underline"
            >
              {t(`Voir les ${allProjects.length} projets`, `Browse all ${allProjects.length} projects`)}
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {flagshipProjects.map((project) => {
              const pole = getPoleMeta(project.pole);
              return (
                <Link
                  key={project.slug}
                  to={`/projets/${project.slug}`}
                  className="lab-card group flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface"
                >
                  <div className="relative h-48 overflow-hidden border-b border-hairline bg-stage">
                    <img
                      src={project.cover}
                      alt={pick(project.title)}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B0F14]/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F4F3EE] backdrop-blur-sm">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: project.accentHex }}
                      />
                      {pick(pole.shortLabel)}
                    </div>
                    {project.simulator && (
                      <div className="absolute right-3 top-3 rounded bg-pcb/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                        {t('Démo Live', 'Live Sim')}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-muted">
                      <span>{project.period}</span>
                      <span className="tabular-nums font-semibold text-pcb">
                        {project.kpis[0]?.value}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-pcb">
                      {pick(project.title)}
                    </h3>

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
                        {t('Ouvrir', 'Open')} <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNATURE DUAL HIGHLIGHT: PERSONAL REPAIR BENCH + DIGITALEXPRESS */}
      <section className="border-b border-hairline bg-surface/50 py-16">
        <div className="mx-auto grid max-w-editorial grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2">
          {/* Home Electronics Repair Workbench */}
          <div className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-copper">
                <Wrench size={14} />
                {pick(profile.workbenchHighlight.eyebrow)}
              </div>
              <h3 className="font-display text-2xl font-bold text-ink">
                {pick(profile.workbenchHighlight.title)}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {pick(profile.workbenchHighlight.description)}
              </p>
              <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                {profile.workbenchHighlight.equipment.map((eq, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-md border border-hairline bg-paper px-3 py-2 font-mono text-xs text-ink"
                  >
                    <Cpu size={13} className="shrink-0 text-copper" />
                    <span>{pick(eq)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-hairline">
              <Link
                to="/projets/flipper-addams-family"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-copper hover:underline"
              >
                {t('Voir la restauration Flipper Bally 1992', 'Inspect 1992 Bally Pinball Restoration')}
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* DigitalExpress Web & AI Venture */}
          <div className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-pcb">
                <Globe size={14} />
                {t('Entrepreneuriat & Développement Web', 'Venture & Full-Stack Web Engineering')}
              </div>
              <h3 className="font-display text-2xl font-bold text-ink">
                {t(
                  'DigitalExpress — Entreprise dédiée aux sites web & intégrations IA',
                  'DigitalExpress — Dedicated Web & AI Engineering Company'
                )}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {t(
                  "En parallèle de mes études d'ingénierie électronique, j'ai fondé DigitalExpress (entreprise individuelle) pour concevoir et livrer des sites web modernes, des portails full-stack sécurisés (.NET 10 / Blazor, React, FastAPI) et des assistants IA RGPD-safe en production réelle.",
                  'Alongside my embedded engineering studies, I founded DigitalExpress (independent venture) to architect and ship modern websites, hardened full-stack portals (.NET 10 / Blazor, React, FastAPI), and GDPR-safe production AI assistants.'
                )}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-1 font-mono">
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="tabular-nums text-base font-bold text-pcb">2 996</div>
                  <div className="text-[10px] text-muted">{t('Tests verts', 'Green tests')}</div>
                </div>
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="tabular-nums text-base font-bold text-ink">487</div>
                  <div className="text-[10px] text-muted">{t('Praticiens', 'Practitioners')}</div>
                </div>
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="text-base font-bold text-copper">RGPD</div>
                  <div className="text-[10px] text-muted">{t('IA 0 PII', '0-PII AI')}</div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-hairline pt-4">
              <Link
                to="/projets/digitalexpress-plateforme-ia"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-pcb hover:underline"
              >
                {t('Étude de cas DigitalExpress (.NET 10)', 'DigitalExpress (.NET 10) Case Study')}
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/projets/saas-solvia"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-muted hover:text-ink"
              >
                {t('SaaS Solvia (FastAPI)', 'Solvia SaaS (FastAPI)')}
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERED EDITORIAL DIRECTORY */}
      <section className="py-16">
        <div className="mx-auto max-w-editorial px-4 sm:px-6">
          <div className="mb-6 font-mono text-xs uppercase tracking-wider text-muted">
            {t('Index du Portfolio', 'Portfolio Directory')}
          </div>
          <div className="divide-y divide-hairline border-y border-hairline">
            {directoryRows.map((row) => (
              <Link
                key={row.num}
                to={row.to}
                className="group flex flex-col justify-between gap-2 py-5 transition-colors hover:bg-surface/60 sm:flex-row sm:items-center sm:px-3"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-semibold text-pcb">{row.num}</span>
                  <span className="font-display text-lg font-bold text-ink transition-colors group-hover:text-pcb sm:text-xl">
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

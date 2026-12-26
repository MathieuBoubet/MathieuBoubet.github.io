import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { benchRepairs, benchRepairsSummary } from '../content/repairs';
import { Photo } from '../components/ui/Photo';
import { prioritizeAtelierHall } from '../three/preload';

/** Carnet de réparations : une fiche par appareil, chacune avec son adresse (`/reparations#ps4-slim`). */
export const RepairsPage: React.FC = () => {
  const { t, pick } = useLanguage();
  const { hash } = useLocation();
  const target = hash.slice(1);

  useEffect(() => {
    if (!target) return;
    // Après le retour en haut de page fait à chaque changement de page
    const frame = requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <div className="bg-paper pb-20">
      <section className="border-b border-hairline bg-surface/60">
        <div className="mx-auto max-w-editorial px-4 py-10 sm:px-6">
          <Link
            to="/projets"
            onMouseEnter={prioritizeAtelierHall}
            onFocus={prioritizeAtelierHall}
            className="inline-flex min-h-[28px] items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} /> {t("Retour à l'atelier 3D", 'Back to the 3D workshop')}
          </Link>
          <div className="mt-5 space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-copper">
              <Wrench size={14} /> {pick(benchRepairsSummary.eyebrow)}
            </div>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {pick(benchRepairsSummary.title)}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {pick(benchRepairsSummary.intro)}
            </p>
          </div>

          <nav className="mt-6 flex flex-wrap gap-2" aria-label={t('Appareils réparés', 'Repaired devices')}>
            {benchRepairs.map((r) => (
              <Link
                key={r.id}
                to={`#${r.id}`}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  r.id === target
                    ? 'border-copper bg-copper text-on-accent'
                    : 'border-hairline bg-surface text-muted hover:border-copper/60 hover:text-ink'
                }`}
              >
                {pick(r.short)}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-editorial space-y-6 px-4 pt-10 sm:px-6">
        {benchRepairs.map(({ photos, ...r }) => (
          <article
            key={r.id}
            id={r.id}
            className={`scroll-mt-24 rounded-xl border bg-surface p-6 transition-colors sm:p-8 ${
              r.id === target ? 'border-copper' : 'border-hairline'
            }`}
          >
            <div className={photos ? 'grid gap-8 lg:grid-cols-[1.5fr_1fr]' : ''}>
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-copper">
                  {pick(r.category)}
                </div>
                <h2 className="mt-2 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                  {pick(r.title)}
                </h2>
                <div className="mt-1 font-mono text-xs text-muted">{r.device}</div>

                <dl className={`mt-6 grid gap-6 ${photos ? '' : 'md:grid-cols-2'}`}>
                  <div className="border-l-2 border-copper pl-4">
                    <dt className="font-display text-sm font-bold text-ink">{t('La panne', 'The fault')}</dt>
                    <dd className="mt-1 max-w-prose text-sm leading-relaxed text-muted">{pick(r.fault)}</dd>
                  </div>
                  <div className="border-l-2 border-pcb pl-4">
                    <dt className="font-display text-sm font-bold text-ink">
                      {t("Ce que j'ai fait", 'What I did')}
                    </dt>
                    <dd className="mt-1 max-w-prose text-sm leading-relaxed text-muted">{pick(r.fix)}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {r.tools.map((tool) => (
                    <span
                      key={tool.fr}
                      className="rounded-md border border-hairline bg-paper px-2 py-1 font-mono text-[11px] text-muted"
                    >
                      {pick(tool)}
                    </span>
                  ))}
                </div>
              </div>

              {photos && (
                <div className={`grid gap-3 ${photos.length > 1 ? 'grid-cols-2' : ''}`}>
                  {photos.map((photo) => (
                    <figure key={photo.src}>
                      <a href={photo.src} target="_blank" rel="noreferrer" className="block">
                        <div
                          className={`overflow-hidden rounded-lg border border-hairline bg-paper ${
                            photos.length > 1 ? 'h-56' : 'h-72'
                          }`}
                        >
                          <Photo
                            src={photo.src}
                            alt={pick(photo.caption)}
                            sizes={photos.length > 1 ? '(min-width: 1024px) 200px, 44vw' : '(min-width: 1024px) 410px, 88vw'}
                          />
                        </div>
                      </a>
                      <figcaption className="mt-2 text-xs leading-snug text-muted">{pick(photo.caption)}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}

        <Link
          to="/projets/flipper-addams-family"
          className="group flex flex-wrap items-center justify-between gap-4 rounded-xl bg-stage p-6 text-[#F4F3EE] sm:p-8"
        >
          <span>
            <span className="block font-display text-xl font-bold">
              {t('Le plus gros chantier : un flipper Bally de 1992', 'The biggest job: a 1992 Bally pinball machine')}
            </span>
            <span className="mt-1 block text-sm text-[#B2B7BF]">
              {t('Alimentations, matrice de lampes et bobines : il a sa propre page.', 'Power supplies, lamp matrix and coils: it has its own page.')}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold">
            {t('Voir le projet', 'See the project')} <ArrowUpRight size={14} />
          </span>
        </Link>

        <Link
          to="/atelier"
          className="inline-flex min-h-[28px] items-center gap-1.5 font-mono text-xs font-semibold text-muted transition-colors hover:text-ink"
        >
          {t('Voir le matériel de mon poste de réparation', 'See the equipment on my repair bench')} <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
};

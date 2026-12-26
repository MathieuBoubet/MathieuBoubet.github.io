import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Cpu, Flame, Globe, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { interestsList, type InterestItem } from '../content/experience';
import { profile } from '../content/profile';
import { benchRepairs } from '../content/repairs';
import { Photo } from '../components/ui/Photo';

export const AtelierPage: React.FC = () => {
  const { t, pick } = useLanguage();
  const [interestTab, setInterestTab] = useState<'PRO' | 'PERSO'>('PRO');
  const [selectedInterest, setSelectedInterest] = useState<InterestItem | null>(interestsList[0]);

  const visibleInterests = interestsList.filter((i) => i.kind === interestTab);

  return (
    <div className="bg-paper pb-20">
      {/* Page Header */}
      <section className="border-b border-hairline bg-surface/60">
        <div className="mx-auto max-w-editorial px-4 py-10 sm:px-6">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-wider text-pcb">
              {t('En dehors des cours', 'Outside my courses')}
            </div>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {t('Réparations et activités', 'Repairs and activities')}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(
                'Je répare des appareils en panne, je développe des sites web et, le reste du temps, je cours ou je joue aux échecs.',
                'I repair broken devices, build websites and, the rest of the time, go running or play chess.'
              )}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-editorial space-y-12 px-4 pt-10 sm:px-6">
        {/* Dual Core Pillars: Home Workbench + DigitalExpress */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Personal Electronics Repair Workbench */}
          <div className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-copper">
                <Wrench size={14} />
                {pick(profile.workbenchHighlight.eyebrow)}
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {pick(profile.workbenchHighlight.title)}
              </h2>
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
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { src: '/media/repair-gtx1050ti.webp', id: 'gtx-1050ti', alt: { fr: 'GTX 1050 Ti réparée', en: 'Repaired GTX 1050 Ti' } },
                  { src: '/media/repair-ps4-top.webp', id: 'ps4-slim', alt: { fr: 'PS4 Slim ouverte', en: 'Opened PS4 Slim' } },
                  { src: '/media/repair-kettle.webp', id: 'audio-electromech', alt: { fr: 'Petit électroménager sur l’établi', en: 'Small appliance on the bench' } },
                ].map((thumb) => (
                  <Link
                    key={thumb.src}
                    to={`/reparations#${thumb.id}`}
                    className="overflow-hidden rounded-lg border border-hairline bg-stage text-left"
                  >
                    <div className="h-24">
                      <Photo src={thumb.src} alt={pick(thumb.alt)} sizes="180px" crop />
                    </div>
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {benchRepairs.map((r) => (
                  <Link
                    key={r.id}
                    to={`/reparations#${r.id}`}
                    className="rounded-md border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-copper/60 hover:text-ink"
                  >
                    {pick(r.short)}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-hairline pt-4">
              <Link
                to="/reparations"
                className="inline-flex items-center gap-1.5 rounded-full bg-copper/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-copper transition-colors hover:bg-copper hover:text-on-accent"
              >
                <Flame size={13} />
                {t(
                  `Ouvrir le carnet de réparations (${benchRepairs.length})`,
                  `Open the repair log (${benchRepairs.length})`
                )}
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/projets/flipper-addams-family"
                className="inline-flex min-h-[28px] items-center gap-1.5 font-mono text-xs font-semibold text-muted hover:text-ink"
              >
                {t('Flipper Bally de 1992', '1992 Bally pinball')}
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          {/* DigitalExpress Web & AI Venture */}
          <div className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-pcb">
                <Globe size={14} />
                {t('Développement web', 'Web development')}
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {t(
                  "DigitalExpress et Prospect'iA / Solvia",
                  "DigitalExpress and Prospect'iA / Solvia"
                )}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {t(
                  "Pendant le BUT, j'ai travaillé sur deux projets web. Avec mon entreprise, DigitalExpress, j'ai refait le site du ROF, dont l'annuaire compte 487 praticiens (.NET 10, Blazor). En équipe, nous avons développé Prospect'iA / Solvia, une application immobilière (FastAPI, React).",
                  "During my degree, I worked on two web projects. With my own business, DigitalExpress, I rebuilt the ROF website, whose directory lists 487 practitioners (.NET 10, Blazor). As a team, we built Prospect'iA / Solvia, a real estate application (FastAPI, React)."
                )}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-1 font-mono">
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="tabular-nums text-base font-bold text-pcb">{t('2 996', '2,996')}</div>
                  <div className="text-[11px] text-muted">{t('Tests réussis (ROF)', 'Tests passed (ROF)')}</div>
                </div>
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="tabular-nums text-base font-bold text-ink">487</div>
                  <div className="text-[11px] text-muted">{t('Praticiens (ROF)', 'Practitioners (ROF)')}</div>
                </div>
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="text-base font-bold text-copper">{t('RGPD', 'GDPR')}</div>
                  <div className="text-[11px] text-muted">{t('IA sans donnée personnelle', 'AI without personal data')}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {[
                  { src: '/media/digitalexpress-editor.webp', alt: { fr: 'Éditeur de pages du ROF', en: 'ROF page editor' } },
                  { src: '/media/rof-blocs-texte-image.webp', alt: { fr: 'Bloc texte et image du ROF', en: 'ROF text and image block' } },
                ].map((thumb) => (
                  <div key={thumb.src} className="overflow-hidden rounded-lg border border-hairline bg-stage">
                    <div className="aspect-square">
                      <Photo src={thumb.src} alt={pick(thumb.alt)} sizes="(min-width: 1024px) 245px, 44vw" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 border-t border-hairline pt-4">
              <Link
                to="/projets/digitalexpress-plateforme-ia"
                className="inline-flex min-h-[28px] items-center gap-1.5 font-mono text-xs font-semibold text-pcb hover:underline"
              >
                {t('Voir le projet du ROF', 'See the ROF project')}
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/projets/saas-solvia"
                className="inline-flex min-h-[28px] items-center gap-1.5 font-mono text-xs font-semibold text-muted hover:text-ink"
              >
                {t("Voir Prospect'iA / Solvia", "See Prospect'iA / Solvia")}
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* Interests Pro & Perso */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-pcb">
                {t('Ce que j’aime faire', 'What I enjoy')}
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {t('Centres d’intérêt', 'Interests')}
              </h2>
            </div>

            <div className="flex rounded-lg border border-hairline bg-surface p-1 font-mono text-xs">
              <button
                type="button"
                onClick={() => {
                  setInterestTab('PRO');
                  setSelectedInterest(interestsList.find((i) => i.kind === 'PRO') ?? null);
                }}
                className={`rounded-md px-3 py-1.5 font-semibold transition-colors ${
                  interestTab === 'PRO' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                {t('Technique', 'Technical')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setInterestTab('PERSO');
                  setSelectedInterest(interestsList.find((i) => i.kind === 'PERSO') ?? null);
                }}
                className={`rounded-md px-3 py-1.5 font-semibold transition-colors ${
                  interestTab === 'PERSO' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                }`}
              >
                {t('Personnel', 'Personal')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleInterests.map((item) => {
              const active = selectedInterest?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedInterest(item)}
                  className={`group overflow-hidden rounded-xl border text-left transition-all ${
                    active
                      ? 'border-pcb bg-surface ring-2 ring-pcb/25'
                      : 'border-hairline bg-surface hover:border-pcb/50'
                  }`}
                >
                  <div className="h-32 overflow-hidden bg-stage">
                    <Photo
                      src={item.image}
                      alt=""
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 46vw, 92vw"
                      crop
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-sm font-bold text-ink">{pick(item.title)}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                      {pick(item.summary)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {selectedInterest && (
            <div className="rounded-xl border border-hairline bg-surface p-5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-pcb">
                {pick(selectedInterest.title)}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {pick(selectedInterest.detail)}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Cpu, Flame, Globe, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { interestsList, type InterestItem } from '../content/experience';
import { profile } from '../content/profile';
import { benchRepairs } from '../content/repairs';
import { RepairBenchModal } from '../components/ui/RepairBenchModal';

export const AtelierPage: React.FC = () => {
  const { t, pick } = useLanguage();
  const [interestTab, setInterestTab] = useState<'PRO' | 'PERSO'>('PRO');
  const [selectedInterest, setSelectedInterest] = useState<InterestItem | null>(interestsList[0]);
  const [repairModalOpen, setRepairModalOpen] = useState(false);

  const visibleInterests = interestsList.filter((i) => i.kind === interestTab);

  return (
    <div className="bg-paper pb-20">
      {/* Page Header */}
      <section className="border-b border-hairline bg-surface/60">
        <div className="mx-auto max-w-editorial px-4 py-10 sm:px-6">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-wider text-pcb">
              {t('Paillasse Hardware · Entreprise Web · Centres d’Intérêt', 'Home Hardware Bench · Web Venture · Interests')}
            </div>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {t('Atelier Personnel, DigitalExpress & Terrain', 'Workbench, DigitalExpress & Practice')}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(
                'Ce que je construis, répare et pratique au quotidien en parallèle des projets académiques.',
                'What I build, repair, and practice outside academic coursework.'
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
                  { src: '/media/repair-gtx1050ti.webp', alt: 'GTX 1050 Ti AFOX' },
                  { src: '/media/repair-ps4-top.webp', alt: 'PS4 Slim FW 9.00' },
                  { src: '/media/repair-kettle.webp', alt: 'Électroménager / Paillasse' },
                ].map((thumb) => (
                  <button
                    key={thumb.src}
                    type="button"
                    onClick={() => setRepairModalOpen(true)}
                    className="overflow-hidden rounded-lg border border-hairline bg-stage text-left"
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      loading="lazy"
                      className="h-20 w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {benchRepairs.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRepairModalOpen(true)}
                    className="rounded-md border border-hairline bg-paper px-2 py-1 font-mono text-[10.5px] text-muted transition-colors hover:border-copper/60 hover:text-ink"
                  >
                    {pick(r.category)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-hairline pt-4">
              <button
                type="button"
                onClick={() => setRepairModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-copper/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-copper transition-colors hover:bg-copper hover:text-white"
              >
                <Flame size={13} />
                {t(
                  `Ouvrir le carnet de réparations (${benchRepairs.length})`,
                  `Open repair workbench log (${benchRepairs.length})`
                )}
                <ArrowRight size={13} />
              </button>
              <Link
                to="/projets/flipper-addams-family"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-muted hover:text-ink"
              >
                {t('Flipper Bally 1992', '1992 Bally Pinball')}
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          {/* DigitalExpress Web & AI Venture */}
          <div className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-pcb">
                <Globe size={14} />
                {t('Développement Web & Entrepreneuriat', 'Web Development & Venture')}
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {t(
                  "DigitalExpress EI (ROF) & Prospect'iA / Solvia",
                  "DigitalExpress (ROF) & Prospect'iA / Solvia"
                )}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {t(
                  "Deux projets web bien distincts menés en parallèle du BUT GEII : d'un côté DigitalExpress EI (créée fin déc. 2025) pour la refonte complète du portail du ROF (.NET 10 / Blazor, 487 praticiens), et de l'autre le SaaS immobilier Prospect'iA / Solvia (Nov. 2025 – Fév. 2026) axé full-stack web, gestion clients et automatisation (FastAPI, React, VPS OVH).",
                  "Two separate web builds completed alongside my GEII degree: DigitalExpress (registered Dec 2025) for the ROF national portal rebuild (.NET 10 / Blazor, 487 practitioners), and Prospect'iA / Solvia (Nov 2025 – Feb 2026), a full-stack real-estate SaaS with client management and automation (FastAPI, React, OVH VPS)."
                )}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-1 font-mono">
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="tabular-nums text-base font-bold text-pcb">2 996</div>
                  <div className="text-[10px] text-muted">{t('Tests ROF verts', 'Green ROF tests')}</div>
                </div>
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="tabular-nums text-base font-bold text-ink">487</div>
                  <div className="text-[10px] text-muted">{t('Praticiens ROF', 'ROF practitioners')}</div>
                </div>
                <div className="rounded-md border border-hairline bg-paper p-3">
                  <div className="text-base font-bold text-copper">RGPD</div>
                  <div className="text-[10px] text-muted">{t('IA 0 PII', '0-PII AI')}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {[
                  { src: '/media/digitalexpress-editor.webp', alt: 'ROF Editor' },
                  { src: '/media/rof-blocs-texte-image.webp', alt: 'ROF Responsive Blocks' },
                ].map((thumb) => (
                  <div key={thumb.src} className="overflow-hidden rounded-lg border border-hairline bg-stage">
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      loading="lazy"
                      className="h-20 w-full object-cover object-top transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 border-t border-hairline pt-4">
              <Link
                to="/projets/digitalexpress-plateforme-ia"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-pcb hover:underline"
              >
                {t('Projet ROF × DigitalExpress (.NET 10)', 'ROF × DigitalExpress (.NET 10) Case Study')}
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/projets/saas-solvia"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-muted hover:text-ink"
              >
                {t("Prospect'iA / Solvia (SaaS Full-Stack)", "Prospect'iA / Solvia (Full-Stack SaaS)")}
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
                {t('Terrain & Disciplines', 'Passions & Disciplines')}
              </div>
              <h2 className="font-display text-2xl font-bold text-ink">
                {t("Centres d'intérêt Pro & Perso", 'Technical & Personal Interests')}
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
                {t('Technique / Pro', 'Technical / Pro')}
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
                    <img
                      src={item.image}
                      alt={pick(item.title)}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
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

      {repairModalOpen && (
        <RepairBenchModal
          onClose={() => setRepairModalOpen(false)}
          closeLabel={{ fr: 'Fermer', en: 'Close' }}
        />
      )}
    </div>
  );
};

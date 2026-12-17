import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Cpu, Wrench } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { interestsList, journeyItems, type InterestItem } from '../content/experience';
import { profile } from '../content/profile';

export const JourneyPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    digitalexpress: true,
    'utokyo-stage': true,
  });
  const [interestTab, setInterestTab] = useState<'PRO' | 'PERSO'>('PRO');
  const [selectedInterest, setSelectedInterest] = useState<InterestItem | null>(interestsList[0]);

  const allExpanded = journeyItems.every((item) => expandedIds[item.id]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds({});
    } else {
      const next: Record<string, boolean> = {};
      journeyItems.forEach((i) => {
        next[i.id] = true;
      });
      setExpandedIds(next);
    }
  };

  const experiences = journeyItems.filter((i) => i.group === 'experience');
  const education = journeyItems.filter((i) => i.group === 'education');
  const visibleInterests = interestsList.filter((i) => i.kind === interestTab);

  const renderGroup = (title: string, count: number, items: typeof journeyItems) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{title}</h2>
        <span className="font-mono text-xs text-muted">0{count}</span>
      </div>

      <div className="divide-y divide-hairline rounded-xl border border-hairline bg-surface">
        {items.map((item) => {
          const isOpen = !!expandedIds[item.id];
          const details = lang === 'fr' ? item.details.fr : item.details.en;
          return (
            <div key={item.id} className="transition-colors">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className="flex w-full flex-col gap-3 p-5 text-left transition-colors hover:bg-paper/50 sm:flex-row sm:items-center sm:justify-between"
                aria-expanded={isOpen}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="font-semibold text-pcb">{item.period}</span>
                    <span className="text-hairline">·</span>
                    <span className="text-muted">{pick(item.location)}</span>
                    {item.badge && (
                      <span className="rounded bg-copper-soft px-2 py-0.5 text-[10px] font-semibold text-copper">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="font-display text-lg font-bold text-ink">{pick(item.role)}</div>
                  <div className="text-sm text-muted">{pick(item.org)}</div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-muted sm:self-center">
                  {t('Détails', 'Details')}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-pcb' : ''}`}
                  />
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-hairline/70 bg-paper/60 px-5 pb-5 pt-4">
                  <p className="text-sm leading-relaxed text-ink/90">{pick(item.summary)}</p>
                  <ul className="mt-3 space-y-2">
                    {details.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pcb" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  {item.proofSlug && (
                    <div className="mt-4">
                      <Link
                        to={`/projets/${item.proofSlug}`}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-pcb hover:underline"
                      >
                        {t("Ouvrir l'étude de cas associée", 'Open related case study')}
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-paper pb-20">
      {/* Header */}
      <section className="border-b border-hairline bg-surface/60">
        <div className="mx-auto flex max-w-editorial flex-col justify-between gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-wider text-pcb">
              {t('Parcours, Recherche, Entreprise & Paillasse', 'Journey, Research, Venture & Workbench')}
            </div>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {t('Expériences, Formation & Atelier', 'Experience, Education & Hardware Bench')}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(
                "Une vue synthétique et dépliable de mon parcours technique : recherche à Tokyo, fiabilité IMS, création de DigitalExpress, paillasse électronique personnelle et cursus GEII / IA.",
                'A clean, progressive-disclosure view of my engineering path: UTokyo research, IMS reliability lab, DigitalExpress venture, personal electronics bench, and GEII / AI studies.'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start rounded-lg border border-hairline bg-surface px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-pcb md:self-auto"
          >
            {allExpanded
              ? t('Tout replier', 'Collapse all')
              : t(`Tout déplier (${journeyItems.length})`, `Expand all (${journeyItems.length})`)}
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-editorial space-y-14 px-4 pt-10 sm:px-6">
        {renderGroup(
          t('Expériences, Entreprise & Laboratoires', 'Experience, Venture & Research Labs'),
          experiences.length,
          experiences
        )}

        {renderGroup(
          t('Formation, Diplômes & Habilitations', 'Education, Degrees & Clearances'),
          education.length,
          education
        )}

        {/* Personal Repair Bench Spotlight */}
        <section className="rounded-xl border border-hairline bg-surface p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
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
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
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
            <div className="overflow-hidden rounded-xl border border-hairline bg-stage lg:col-span-5">
              <img
                src="/media/flipper-addams.webp"
                alt={t('Réparation électronique et restauration', 'Electronics repair and restoration')}
                loading="lazy"
                className="h-64 w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Interests Section */}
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
    </div>
  );
};

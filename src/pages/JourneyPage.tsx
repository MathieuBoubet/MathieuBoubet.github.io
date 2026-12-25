import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { localizeLabel } from '../content/dates';
import { journeyItems } from '../content/experience';

export const JourneyPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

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
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs">
                    <span className="font-semibold text-pcb">{localizeLabel(item.period, lang)}</span>
                    <span className="text-muted/50">·</span>
                    <span className="text-muted">{pick(item.location)}</span>
                    {item.badge && (
                      <span className="rounded-md bg-copper-soft px-2 py-0.5 text-[10px] font-semibold text-copper">
                        {localizeLabel(item.badge, lang)}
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
      <section className="border-b border-hairline bg-surface/60">
        <div className="mx-auto flex max-w-editorial flex-col justify-between gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-wider text-pcb">
              {t('Expériences · Recherche · Formation', 'Experience · Research · Education')}
            </div>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {t('Parcours & Expériences', 'Journey & Experience')}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(
                'Du plus récent au plus ancien. Cliquez sur une ligne pour voir le détail et le projet associé.',
                'Most recent first. Click a line to see the details and the related project.'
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

      <div className="mx-auto max-w-editorial space-y-12 px-4 pt-10 sm:px-6">
        {renderGroup(
          t('Expériences, Entreprise & Laboratoires', 'Experience, Venture & Research Labs'),
          experiences.length,
          experiences
        )}

        {renderGroup(
          t('Formation, Diplômes & Certifications', 'Education, Degrees & Certifications'),
          education.length,
          education
        )}
      </div>
    </div>
  );
};

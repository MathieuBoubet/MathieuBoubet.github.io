import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Plus, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { dailyTools, labProofs, skillPillars } from '../content/skills';

export const SkillsPage: React.FC = () => {
  const { lang, t, pick } = useLanguage();
  const [openStacks, setOpenStacks] = useState<Record<string, boolean>>({});
  const [labOpen, setLabOpen] = useState(true);

  const toggleStack = (id: string) => {
    setOpenStacks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-paper pb-20">
      {/* Header */}
      <section className="border-b border-hairline bg-surface/60">
        <div className="mx-auto max-w-editorial px-4 py-10 sm:px-6">
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-wider text-pcb">
              {t('4 Piliers GEII · Stack Hardware/Software · Habilitations', '4 GEII Pillars · Hardware/Software Stack · Clearances')}
            </div>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {t('Compétences & Preuves de Laboratoire', 'Engineering Skills & Lab Evidence')}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(
                'Pas de barres de pourcentage arbitraires : chaque bloc de compétences renvoie directement vers des réalisations vérifiées, des mesures instrumentales et des habilitations officielles.',
                'No arbitrary percentage bars: every engineering pillar links directly to verified projects, lab instrumentation proofs, and official certifications.'
              )}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-editorial space-y-14 px-4 pt-10 sm:px-6">
        {/* 4 Engineering Pillars */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillPillars.map((pillar) => {
            const isOpen = !!openStacks[pillar.id];
            const bullets = lang === 'fr' ? pillar.coreBullets.fr : pillar.coreBullets.en;
            return (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-pcb">{pillar.index}</span>
                    <button
                      type="button"
                      onClick={() => toggleStack(pillar.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-pcb"
                    >
                      <Plus
                        size={12}
                        className={`transition-transform ${isOpen ? 'rotate-45 text-pcb' : ''}`}
                      />
                      {isOpen
                        ? t('Masquer stack', 'Hide stack')
                        : t(`Stack détaillée (${pillar.fullStack.length})`, `Full stack (${pillar.fullStack.length})`)}
                    </button>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink">{pick(pillar.title)}</h2>
                    <p className="mt-1 text-sm text-muted">{pick(pillar.tagline)}</p>
                  </div>

                  <ul className="space-y-2.5">
                    {bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pcb" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {isOpen && (
                    <div className="flex flex-wrap gap-1.5 rounded-lg border border-hairline bg-paper p-3">
                      {pillar.fullStack.map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] text-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Verified Project Evidence Links */}
                <div className="mt-6 border-t border-hairline pt-4">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                    {t('Preuves Vérifiées', 'Verified Evidence')}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pillar.evidence.map((ev) => (
                      <Link
                        key={ev.slug}
                        to={`/projets/${ev.slug}`}
                        className="inline-flex items-center gap-1 rounded-md border border-pcb/30 bg-pcb-soft px-2.5 py-1 font-mono text-xs font-medium text-pcb transition-colors hover:bg-pcb hover:text-white"
                      >
                        {pick(ev.label)}
                        <ArrowUpRight size={12} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Daily Tools Marquee */}
        <section className="space-y-4">
          <div className="font-mono text-xs uppercase tracking-wider text-muted">
            {t('Outils Hardware, RF, Embarqué, IA & Web du Quotidien', 'Daily Hardware, RF, Embedded, AI & Web Stack')}
          </div>
          <div className="marquee-mask overflow-hidden rounded-xl border border-hairline bg-surface py-4">
            <div className="marquee-track-slow items-center gap-3 px-4">
              {[...dailyTools, ...dailyTools].map((tool, idx) => (
                <span
                  key={idx}
                  className="shrink-0 rounded-md border border-hairline bg-paper px-3.5 py-2 font-mono text-xs font-medium text-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Lab Metrology, Certifications & Amateur Radio Accordion */}
        <section className="rounded-xl border border-hairline bg-surface">
          <button
            type="button"
            onClick={() => setLabOpen((prev) => !prev)}
            className="flex w-full items-center justify-between gap-4 p-6 text-left"
            aria-expanded={labOpen}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pcb-soft text-pcb">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-ink">
                  {t(
                    'Habilitations (Radioamateur, B0V/B1V) & Preuves Laboratoire',
                    'Certifications (Amateur Radio, B0V/B1V) & Lab Proofs'
                  )}
                </h2>
                <p className="font-mono text-xs text-muted">
                  {t('04 qualifications & équipements de paillasse vérifiés', '04 verified clearances & lab instrumentation proofs')}
                </p>
              </div>
            </div>
            <ChevronDown
              size={18}
              className={`shrink-0 text-muted transition-transform ${labOpen ? 'rotate-180 text-pcb' : ''}`}
            />
          </button>

          {labOpen && (
            <div className="grid grid-cols-1 gap-4 border-t border-hairline p-6 md:grid-cols-2">
              {labProofs.map((proof) => (
                <div
                  key={proof.code}
                  className="rounded-lg border border-hairline bg-paper p-4"
                >
                  <div className="font-mono text-[11px] font-semibold text-copper">{proof.code}</div>
                  <h3 className="mt-1 font-display text-base font-bold text-ink">
                    {pick(proof.title)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{pick(proof.detail)}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

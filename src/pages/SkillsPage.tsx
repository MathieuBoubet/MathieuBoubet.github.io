import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Plus, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { labProofs, skillPillars } from '../content/skills';
import { ToolsLogoMarquee } from '../components/ui/ToolsLogoMarquee';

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
              {t('Ce que je sais faire', 'What I can do')}
            </div>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {t('Compétences', 'Skills')}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(
                'Pas de jauge en pourcentage : chaque compétence renvoie aux projets où je l’ai utilisée.',
                'No percentage bars: each skill links to the projects where I used it.'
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
                      className="inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-pcb"
                    >
                      <Plus
                        size={12}
                        className={`transition-transform ${isOpen ? 'rotate-45 text-pcb' : ''}`}
                      />
                      {isOpen
                        ? t('Masquer les outils', 'Hide the tools')
                        : t(`Mes outils (${pillar.fullStack[lang].length})`, `My tools (${pillar.fullStack[lang].length})`)}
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
                      {pillar.fullStack[lang].map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-xs text-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Verified Project Evidence Links */}
                <div className="mt-6 border-t border-hairline pt-4">
                  <div className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">
                    {t('Où je m’en suis servi', 'Where I used it')}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pillar.evidence.map((ev) => (
                      <Link
                        key={ev.slug}
                        to={`/projets/${ev.slug}`}
                        className="inline-flex items-center gap-1 rounded-md border border-pcb/30 bg-pcb-soft px-2.5 py-1.5 font-mono text-xs font-medium text-pcb transition-colors hover:bg-pcb hover:text-on-accent"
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

        {/* Daily Tools Logo Marquee */}
        <ToolsLogoMarquee />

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
                    'Certificat radio, mesure et réparation',
                    'Radio certificate, measurement and repair'
                  )}
                </h2>
                <p className="font-mono text-xs text-muted">
                  {t(
                    `Ce que je peux montrer en dehors des projets`,
                    `What I can show beyond the projects`
                  )}
                </p>
              </div>
            </div>
            <ChevronDown
              size={18}
              className={`shrink-0 text-muted transition-transform ${labOpen ? 'rotate-180 text-pcb' : ''}`}
            />
          </button>

          {labOpen && (
            <div className="grid grid-cols-1 gap-4 border-t border-hairline p-6 md:grid-cols-3">
              {labProofs.map((proof) => (
                <div
                  key={proof.code}
                  className="rounded-lg border border-hairline bg-paper p-4"
                >
                  <div className="font-mono text-xs font-semibold text-copper">{proof.code}</div>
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

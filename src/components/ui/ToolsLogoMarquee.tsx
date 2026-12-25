import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { pauseOffscreen } from './pauseOffscreen';
import { dailyTools, type DailyToolIconKey } from '../../content/skills';

const ToolLogoSvg: React.FC<{ id: DailyToolIconKey }> = ({ id }) => {
  switch (id) {
    case 'kicad':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#314CB0" />
          <path d="M7 6v12h2.4v-4.6L14.2 18h3.1l-5.3-5.6L17 6h-3l-4.6 5.2V6H7z" fill="#fff" />
          <circle cx="17.5" cy="6.5" r="2" fill="#F59E0B" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            d="M11.9 2C7.6 2 8 3.9 8 3.9V6h4.2v.8H6.2S3 6.4 3 10.9s2.8 4.3 2.8 4.3h1.7v-2.1s-.1-2.8 2.8-2.8h4.5s2.5 0 2.5-2.4V4.5S17.7 2 11.9 2zm-2.3 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.3 0 3.9-1.9 3.9-1.9V18h-4.2v-.8h6S21 17.6 21 13.1s-2.8-4.3-2.8-4.3h-1.7v2.1s.1 2.8-2.8 2.8H9.2s-2.5 0-2.5 2.4v3.4S6.3 22 12.1 22zm2.3-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
          <path d="M12 6.5a5.5 5.5 0 100 11 5.5 5.5 0 004.7-2.7l-2-1.2a3.2 3.2 0 110-3.2l2-1.2A5.5 5.5 0 0012 6.5z" fill="#fff" />
          <path d="M16 11h1.2v-1.2h.9V11h1.2v.9h-1.2v1.2h-.9v-1.2H16V11z" fill="#fff" />
        </svg>
      );
    case 'dotnet':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#512BD4" />
          <text x="12" y="15.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            .NET
          </text>
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <text x="13" y="17.5" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">
            TS
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0EA5E9" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'stm32':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#03234B" />
          <text x="12" y="14.5" textAnchor="middle" fill="#38BDF8" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">
            ST
          </text>
          <path d="M5 17.5h14" stroke="#38BDF8" strokeWidth="1.4" />
        </svg>
      );
    case 'esp32':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="2.5" fill="#DC2626" />
          <path d="M8 2v3M12 2v3M16 2v3M8 19v3M12 19v3M16 19v3M2 8h3M2 12h3M2 16h3M19 8h3M19 12h3M19 16h3" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9 13.5a4 4 0 016 0M10.6 15.2a1.9 1.9 0 012.8 0" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="12" cy="10" r="1.4" fill="#fff" />
        </svg>
      );
    case 'avr':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="2" fill="#0F766E" />
          <path d="M8 2v3M12 2v3M16 2v3M8 19v3M12 19v3M16 19v3M2 8h3M2 12h3M2 16h3M19 8h3M19 12h3M19 16h3" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
          <text x="12" y="14.5" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="700" fontFamily="monospace">
            AVR
          </text>
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M13 5.5L7.5 13h4.2L11 18.5l5.5-7.5h-4.2L13 5.5z" fill="#fff" />
        </svg>
      );
    case 'pytorch':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M15.8 7.2a6.5 6.5 0 11-9.2 9.2 6.5 6.5 0 012.3-10.6l3.1-3.1"
            stroke="#EE4C2C"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="15.2" cy="5.6" r="1.6" fill="#EE4C2C" />
        </svg>
      );
    case 'opencv':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="7.2" r="3.4" stroke="#EF4444" strokeWidth="2.4" />
          <circle cx="7.4" cy="15.8" r="3.4" stroke="#22C55E" strokeWidth="2.4" />
          <circle cx="16.6" cy="15.8" r="3.4" stroke="#2563EB" strokeWidth="2.4" />
        </svg>
      );
    case 'gnuradio':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F97316" />
          <path d="M4.5 13.5c1.5-5 3-5 4.5 0s3 5 4.5 0 3-5 4.5 0 1.5 2 1.5 0" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'vna':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#D97706" strokeWidth="1.7" />
          <circle cx="14.5" cy="12" r="5" stroke="#D97706" strokeWidth="1.1" opacity="0.65" />
          <line x1="2.5" y1="12" x2="21.5" y2="12" stroke="#D97706" strokeWidth="1.1" opacity="0.65" />
          <path d="M6 15.5C9.5 7 15.5 7 18.5 11.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'proteus':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#1D4ED8" />
          <path d="M5 12h3l1.5-4 2.5 8 2-6 1.5 2H19" stroke="#FACC15" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'matlab':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path d="M3 16l5-6 4 2 5-8 4 13-6-2-4 4-3-4-5 1z" fill="#EA580C" />
          <path d="M3 16l5-6 4 2-3 5-6-1z" fill="#0284C7" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#10B981" fillOpacity="0.22" stroke="#10B981" strokeWidth="1.8" />
          <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" stroke="#10B981" strokeWidth="1.8" />
          <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="#10B981" strokeWidth="1.6" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.2" r="1.5" fill="#fff" />
          <circle cx="12" cy="15.8" r="1.5" fill="#fff" />
          <circle cx="15.8" cy="12" r="1.5" fill="#fff" />
          <path d="M12 9.7v4.6M13.1 9.3l1.7 1.7" stroke="#fff" strokeWidth="1.5" />
        </svg>
      );
  }
};

export const ToolsLogoMarquee: React.FC = () => {
  const { t, pick } = useLanguage();

  const renderCard = (tool: (typeof dailyTools)[number], key: string) => (
    <div
      key={key}
      className="flex shrink-0 items-center gap-2.5 rounded-lg border border-hairline bg-paper px-3.5 py-2 transition-colors hover:border-pcb/60"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface ring-1 ring-hairline/80">
        <ToolLogoSvg id={tool.id} />
      </span>
      <div className="leading-tight">
        <div className="font-display text-xs font-bold text-ink">{tool.name}</div>
        <div className="font-mono text-[9.5px] text-muted">{pick(tool.tag)}</div>
      </div>
    </div>
  );

  return (
    <section className="rounded-xl border border-hairline bg-surface py-4">
      <div className="mb-3 flex items-center justify-between gap-2 px-5 font-mono text-[11px] uppercase tracking-wider text-muted">
        <span>
          {t(
            'Outils Hardware, RF, Embarqué, IA & Web du Quotidien',
            'Daily Hardware, RF, Embedded, AI & Web Stack'
          )}
        </span>
        <span className="shrink-0 font-semibold text-pcb">
          {dailyTools.length} {t('outils', 'tools')}
        </span>
      </div>

      <div ref={pauseOffscreen} className="marquee-mask overflow-hidden py-1">
        <div className="marquee-track-slow items-center gap-3 px-4">
          {dailyTools.map((tool) => renderCard(tool, `a-${tool.id}`))}
          {dailyTools.map((tool) => renderCard(tool, `b-${tool.id}`))}
        </div>
      </div>
    </section>
  );
};

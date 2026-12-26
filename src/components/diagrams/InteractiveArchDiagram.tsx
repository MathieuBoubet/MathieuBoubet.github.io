import React, { useState } from 'react';
import { ArrowDown, ChevronDown, Info } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { pauseOffscreen } from '../ui/pauseOffscreen';
import type { ArchDiagramSpec, ArchNodeLayer } from '../../content/projects/schema';

interface InteractiveArchDiagramProps {
  diagram: ArchDiagramSpec;
}

const LAYER_STYLES: Record<
  ArchNodeLayer,
  { badge: string; border: string; bg: string; accent: string }
> = {
  hardware: {
    badge: 'text-pcb',
    border: 'border-pcb/35',
    bg: 'bg-pcb-soft/50',
    accent: '#059669',
  },
  rf: {
    badge: 'text-copper',
    border: 'border-copper/40',
    bg: 'bg-copper-soft/60',
    accent: '#D97706',
  },
  firmware: {
    badge: 'text-sky-700 dark:text-sky-400',
    border: 'border-sky-500/35',
    bg: 'bg-sky-500/10',
    accent: '#0284C7',
  },
  software: {
    badge: 'text-indigo-600 dark:text-indigo-400',
    border: 'border-indigo-500/35',
    bg: 'bg-indigo-500/10',
    accent: '#4F46E5',
  },
  ai: {
    badge: 'text-violet-600 dark:text-violet-400',
    border: 'border-violet-500/35',
    bg: 'bg-violet-500/10',
    accent: '#7C3AED',
  },
  safety: {
    badge: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-500/40',
    bg: 'bg-rose-500/10',
    accent: '#E11D48',
  },
};

export const InteractiveArchDiagram: React.FC<InteractiveArchDiagramProps> = ({ diagram }) => {
  const { pick, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>(diagram.nodes[0]?.id ?? '');

  const activeNode = diagram.nodes.find((n) => n.id === activeId) ?? diagram.nodes[0];

  const getNodeCenter = (id: string) => {
    const node = diagram.nodes.find((n) => n.id === id);
    if (!node) return { x: 0, y: 0, w: 176, h: 92, left: 0, right: 0, top: 0, bottom: 0 };
    const w = node.w ?? 176;
    const h = node.h ?? 92;
    return {
      x: node.x + w / 2,
      y: node.y + h / 2,
      w,
      h,
      left: node.x,
      right: node.x + w,
      top: node.y,
      bottom: node.y + h,
    };
  };

  return (
    <div
      ref={pauseOffscreen}
      className="relative z-0 isolate rounded-xl border border-hairline bg-surface p-4 sm:p-6"
    >
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-pcb" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
            {t('Comment ça marche', 'How it works')}
          </span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {pick(diagram.subtitle)}
        </span>
      </div>

      {/* Téléphone et tablette : les mêmes blocs, l'un sous l'autre ; le détail s'ouvre sous le bloc touché */}
      <ol className="lg:hidden">
        {diagram.nodes.map((node, idx) => {
          const style = LAYER_STYLES[node.layer];
          const isOpen = node.id === activeId;
          const next = diagram.nodes[idx + 1];
          const outgoing = diagram.edges.filter((edge) => edge.from === node.id);
          return (
            <li key={node.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveId(node.id)}
                className={`w-full rounded-lg border p-3.5 text-left ${
                  isOpen ? 'border-ink bg-stage text-[#F4F3EE]' : `${style.border} bg-surface text-ink`
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span>
                    <span
                      className={`block font-mono text-xs font-semibold ${isOpen ? 'text-[#34D399]' : style.badge}`}
                    >
                      {pick(node.eyebrow)}
                    </span>
                    <span className="mt-0.5 block font-display text-base font-bold leading-snug">
                      {pick(node.title)}
                    </span>
                    <span className={`mt-0.5 block font-mono text-xs ${isOpen ? 'text-[#9CA8B6]' : 'text-muted'}`}>
                      {pick(node.spec)}
                    </span>
                  </span>
                  <ChevronDown size={16} className={`mt-1 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                </span>
                {isOpen && (
                  <span className="mt-3 block border-t border-white/10 pt-3 text-sm leading-relaxed text-[#D1D5DB]">
                    {pick(node.inspector)}
                  </span>
                )}
              </button>
              {outgoing.length > 0 && (
                <ul className="space-y-1 py-2 pl-4 font-mono text-xs text-muted">
                  {outgoing.map((edge) => {
                    const target = diagram.nodes.find((n) => n.id === edge.to);
                    return (
                      <li key={`${edge.from}-${edge.to}`} className="flex items-center gap-2">
                        <ArrowDown
                          size={14}
                          className={`shrink-0 ${edge.tone === 'copper' ? 'text-copper' : 'text-pcb'}`}
                        />
                        <span>
                          {edge.label && pick(edge.label)}
                          {target && target !== next && ` → ${pick(target.title)}`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
              {outgoing.length === 0 && next && <div className="h-2" />}
            </li>
          );
        })}
      </ol>

      {/* Ordinateur : le schéma complet */}
      <div className="hidden overflow-x-auto pb-2 lg:block">
        <div
          className="relative mx-auto rounded-lg border border-hairline/70 bg-paper/70"
          style={{ width: diagram.width, height: diagram.height, minWidth: diagram.width }}
        >
          {/* SVG Signal Flow Edges */}
          <svg
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox={`0 0 ${diagram.width} ${diagram.height}`}
          >
            <defs>
              <marker
                id="arrow-pcb"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
              </marker>
              <marker
                id="arrow-copper"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706" />
              </marker>
            </defs>

            {diagram.edges.map((edge, idx) => {
              const from = getNodeCenter(edge.from);
              const to = getNodeCenter(edge.to);
              const isHighlighted = activeId === edge.from || activeId === edge.to;

              let x1 = from.right;
              let y1 = from.y;
              let x2 = to.left;
              let y2 = to.y;

              if (Math.abs(from.x - to.x) < 40) {
                x1 = from.x;
                x2 = to.x;
                if (to.y > from.y) {
                  y1 = from.bottom;
                  y2 = to.top;
                } else {
                  y1 = from.top;
                  y2 = to.bottom;
                }
              } else if (to.x < from.x) {
                x1 = from.left;
                x2 = to.right;
              }

              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              const isTightHoriz = Math.abs(x2 - x1) < 58 && Math.abs(y2 - y1) < 20;
              const labelY = isTightHoriz ? Math.max(18, Math.min(from.top, to.top) - 22) : my;
              const color = edge.tone === 'copper' ? '#D97706' : '#059669';
              const marker = edge.tone === 'copper' ? 'url(#arrow-copper)' : 'url(#arrow-pcb)';

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`}>
                  <path
                    d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={color}
                    strokeWidth={isHighlighted ? 2.4 : 1.6}
                    strokeOpacity={isHighlighted ? 0.95 : 0.45}
                    className="arch-flow"
                    markerEnd={marker}
                  />
                  {edge.label && isTightHoriz && (
                    <line
                      x1={mx}
                      y1={labelY + 9}
                      x2={mx}
                      y2={my}
                      stroke={color}
                      strokeWidth={1}
                      strokeOpacity={0.4}
                      strokeDasharray="2 2"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Elevated Edge Labels (always above cards, never clipped) */}
          <svg
            className="pointer-events-none absolute inset-0 z-30 h-full w-full"
            viewBox={`0 0 ${diagram.width} ${diagram.height}`}
          >
            {diagram.edges.map((edge, idx) => {
              if (!edge.label) return null;
              const from = getNodeCenter(edge.from);
              const to = getNodeCenter(edge.to);

              let x1 = from.right;
              let y1 = from.y;
              let x2 = to.left;
              let y2 = to.y;

              if (Math.abs(from.x - to.x) < 40) {
                x1 = from.x;
                x2 = to.x;
                if (to.y > from.y) {
                  y1 = from.bottom;
                  y2 = to.top;
                } else {
                  y1 = from.top;
                  y2 = to.bottom;
                }
              } else if (to.x < from.x) {
                x1 = from.left;
                x2 = to.right;
              }

              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              const isTightHoriz = Math.abs(x2 - x1) < 58 && Math.abs(y2 - y1) < 20;
              const labelY = isTightHoriz ? Math.max(18, Math.min(from.top, to.top) - 22) : my;
              const pillW = pick(edge.label).length * 6.2 + 14;

              return (
                <g key={`lbl-${edge.from}-${edge.to}-${idx}`} transform={`translate(${mx}, ${labelY})`}>
                  <rect
                    x={-pillW / 2}
                    y={-9}
                    width={pillW}
                    height={17}
                    rx={4}
                    fill="rgb(var(--color-surface))"
                    stroke="rgb(var(--color-hairline))"
                    strokeWidth="0.9"
                  />
                  <text
                    textAnchor="middle"
                    y={2.8}
                    className="fill-muted font-mono text-[9.5px]"
                  >
                    {pick(edge.label)}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Interactive Clickable Nodes */}
          {diagram.nodes.map((node) => {
            const style = LAYER_STYLES[node.layer];
            const isSelected = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                style={{
                  left: node.x,
                  top: node.y,
                  width: node.w ?? 176,
                  minHeight: node.h ?? 92,
                }}
                className={`absolute flex flex-col justify-between rounded-lg border p-3 text-left transition-all duration-150 focus:outline-none ${
                  isSelected
                    ? 'z-20 scale-[1.02] border-ink bg-stage text-[#F4F3EE] shadow-lg ring-2 ring-pcb/40'
                    : `z-10 ${style.border} bg-surface text-ink hover:border-ink/40`
                }`}
              >
                <div>
                  <div
                    className={`font-mono text-[9.5px] font-semibold uppercase tracking-wider ${
                      isSelected ? 'text-[#34D399]' : style.badge
                    }`}
                  >
                    {pick(node.eyebrow)}
                  </div>
                  <div className="mt-0.5 font-display text-xs font-bold leading-snug">
                    {pick(node.title)}
                  </div>
                </div>
                <div
                  className={`mt-1.5 font-mono text-[10px] leading-tight ${
                    isSelected ? 'text-[#9CA8B6]' : 'text-muted'
                  }`}
                >
                  {pick(node.spec)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inspector Readout */}
      {activeNode && (
        <div className="mt-4 hidden gap-4 rounded-lg border border-hairline bg-paper p-3.5 lg:flex lg:items-start">
          <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-pcb">
            <Info size={14} />
            {t('En détail', 'In detail')}
          </div>
          <div className="space-y-1 text-sm leading-relaxed text-ink">
            <span className="font-semibold">{pick(activeNode.title)} : </span>
            <span className="text-muted">{pick(activeNode.inspector)}</span>
          </div>
        </div>
      )}
    </div>
  );
};

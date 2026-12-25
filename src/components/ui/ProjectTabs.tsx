import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectEntry } from '../../content/projects/schema';
import { prioritizeProjectModel } from '../../three/preload';

interface ProjectTabsProps {
  projects: ProjectEntry[];
  activeSlug: string;
  /** Sans `onSelect`, chaque onglet est un lien vers la page du projet. */
  onSelect?: (index: number) => void;
  className?: string;
}

/** Liste de projets défilable à la molette, au glisser ou au doigt ; l'onglet actif reste visible. */
export const ProjectTabs: React.FC<ProjectTabsProps> = ({
  projects,
  activeSlug,
  onSelect,
  className = '',
}) => {
  const { t, pick } = useLanguage();
  const stripRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    const updateEdges = () => {
      const left = el.scrollLeft > 2;
      const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
      setEdges((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || el.scrollWidth <= el.clientWidth) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      e.preventDefault();
      el.scrollLeft += e.deltaMode === WheelEvent.DOM_DELTA_LINE ? delta * 32 : delta;
    };

    let startX: number | null = null;
    let startScroll = 0;
    let dragged = false;
    const onDown = (e: PointerEvent) => {
      dragged = false;
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      startX = e.clientX;
      startScroll = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) dragged = true;
      if (dragged) el.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      if (startX !== null && dragged && el.contains(document.activeElement)) {
        (document.activeElement as HTMLElement).blur();
      }
      startX = null;
    };
    // Un glisser ne doit pas ouvrir le projet sous le curseur
    const onClick = (e: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      e.preventDefault();
      e.stopPropagation();
    };

    const resize = new ResizeObserver(updateEdges);
    resize.observe(el);
    el.addEventListener('scroll', updateEdges, { passive: true });
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    return () => {
      resize.disconnect();
      el.removeEventListener('scroll', updateEdges);
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
    };
  }, []);

  useEffect(() => {
    const el = stripRef.current;
    const tab = el?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!el || !tab) return;
    const offset = tab.getBoundingClientRect().left - el.getBoundingClientRect().left;
    el.scrollTo({
      left: el.scrollLeft + offset - (el.clientWidth - tab.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }, [activeSlug]);

  const fade = `linear-gradient(to right, ${edges.left ? 'transparent, #000 36px' : '#000, #000'}, ${
    edges.right ? '#000 calc(100% - 36px), transparent' : '#000'
  })`;

  return (
    <nav
      aria-label={t('Projets de ce pôle', 'Projects in this bay')}
      className={`rounded-full border border-white/[0.12] bg-[#0B0F14]/85 p-1 backdrop-blur-md ${className}`}
    >
      <div
        ref={stripRef}
        className="no-scrollbar flex select-none items-center gap-1 overflow-x-auto overscroll-x-contain rounded-full"
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      >
        {projects.map((p, idx) => {
          const active = p.slug === activeSlug;
          const shared = {
            'aria-current': active,
            draggable: false,
            onMouseEnter: () => prioritizeProjectModel(p.modelKind, p.accentHex),
            onFocus: () => prioritizeProjectModel(p.modelKind, p.accentHex),
            className: `max-w-[15rem] shrink-0 truncate rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
              active
                ? 'bg-[#F4F3EE] font-semibold text-[#0B0F14]'
                : 'text-[#9CA8B6] hover:text-white'
            }`,
          };
          const label = `${String(idx + 1).padStart(2, '0')} · ${pick(p.title).split('—')[0].trim()}`;
          return onSelect ? (
            <button key={p.slug} type="button" onClick={() => onSelect(idx)} {...shared}>
              {label}
            </button>
          ) : (
            <Link key={p.slug} to={`/projets/${p.slug}`} {...shared}>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

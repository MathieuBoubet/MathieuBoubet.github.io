import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { prefetchProjectWorkbench, prefetchShowroomHall } from '../../three/preload';

const navItems = [
  { to: '/', fr: 'Accueil', en: 'Home', end: true },
  { to: '/projets', fr: 'Projets', en: 'Projects', end: false },
  { to: '/parcours', fr: 'Parcours', en: 'Journey', end: false },
  { to: '/competences', fr: 'Compétences', en: 'Skills', end: false },
  { to: '/atelier', fr: 'Atelier', en: 'Workbench', end: false },
  { to: '/contact', fr: 'Contact', en: 'Contact', end: false },
];

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const routeKey = `${location.pathname}${location.search}`;
  const [openRouteKey, setOpenRouteKey] = useState<string | null>(null);
  const mobileOpen = openRouteKey === routeKey;

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-editorial items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-ink focus:outline-none"
          aria-label="Mathieu Boubet — Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-stage font-mono text-xs font-semibold tracking-tight text-[#F4F3EE] ring-1 ring-pcb/40 transition-transform group-hover:scale-105">
            MB
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink sm:text-[15px]">
              Mathieu Boubet
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-muted sm:block">
              {t('GEII · IA · Hardware Lab', 'GEII · AI · Hardware Lab')}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onMouseEnter={
                item.to === '/projets'
                  ? () => {
                      prefetchShowroomHall();
                      prefetchProjectWorkbench();
                    }
                  : undefined
              }
              onFocus={
                item.to === '/projets'
                  ? () => {
                      prefetchShowroomHall();
                      prefetchProjectWorkbench();
                    }
                  : undefined
              }
              className={({ isActive }) =>
                `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-pcb-soft text-pcb'
                    : 'text-muted hover:bg-surface-alt/70 hover:text-ink'
                }`
              }
            >
              {t(item.fr, item.en)}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language switch */}
          <div
            className="flex items-center rounded-md border border-hairline bg-surface p-0.5 font-mono text-[11px] font-semibold"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              className={`rounded px-2 py-1 transition-colors ${
                lang === 'fr' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded px-2 py-1 transition-colors ${
                lang === 'en' ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-surface text-muted transition-colors hover:border-pcb/50 hover:text-ink"
            aria-label={t('Changer de thème', 'Toggle color theme')}
            title={t('Thème clair / sombre', 'Light / Dark bench mode')}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          {/* Direct CV button on desktop */}
          <a
            href={lang === 'fr' ? '/cv_fr.pdf' : '/cv_en.pdf'}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 font-mono text-xs font-medium text-paper transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <FileDown size={13} />
            CV
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpenRouteKey((prev) => (prev === routeKey ? null : routeKey))}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink lg:hidden"
            aria-label={mobileOpen ? t('Fermer le menu', 'Close menu') : t('Ouvrir le menu', 'Open menu')}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-paper px-4 pb-6 pt-4 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-pcb-soft text-pcb'
                      : 'text-ink hover:bg-surface-alt/70'
                  }`
                }
              >
                <span>{t(item.fr, item.en)}</span>
                <span className="font-mono text-xs text-muted">0{idx + 1}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-hairline pt-4">
            <a
              href="/cv_fr.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-lg bg-ink px-3 py-2.5 font-mono text-xs font-medium text-paper"
            >
              <FileDown size={14} />
              CV (FR)
            </a>
            <a
              href="/cv_en.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-hairline bg-surface px-3 py-2.5 font-mono text-xs font-medium text-ink"
            >
              <FileDown size={14} />
              CV (EN)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

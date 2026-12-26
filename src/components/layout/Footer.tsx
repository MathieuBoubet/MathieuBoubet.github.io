import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../content/profile';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-hairline bg-paper">
      <div className="mx-auto flex max-w-editorial flex-col gap-5 px-4 py-10 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-pcb" />
            <span className="font-display text-sm font-bold text-ink">
              Mathieu Boubet
            </span>
            <span className="font-mono text-xs text-muted">· Bordeaux, France</span>
          </div>
          <p className="font-mono text-xs text-muted">
            {t(
              'Électronique embarquée, radio, IA et web',
              'Embedded electronics, radio, AI and web'
            )}
          </p>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex shrink-0 items-center gap-1 rounded border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-pcb/50 hover:text-pcb"
          >
            <ArrowUp size={12} /> {t('Haut', 'Top')}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
          <Link to="/projets" className="inline-flex min-h-[28px] items-center transition-colors hover:text-pcb">
            {t('Projets', 'Projects')}
          </Link>
          <Link to="/parcours" className="inline-flex min-h-[28px] items-center transition-colors hover:text-pcb">
            {t('Parcours', 'Journey')}
          </Link>
          <Link to="/competences" className="inline-flex min-h-[28px] items-center transition-colors hover:text-pcb">
            {t('Compétences', 'Skills')}
          </Link>
          <Link to="/atelier" className="inline-flex min-h-[28px] items-center transition-colors hover:text-pcb">
            {t('Activités', 'Activities')}
          </Link>
          <Link to="/reparations" className="inline-flex min-h-[28px] items-center transition-colors hover:text-pcb">
            {t('Réparations', 'Repairs')}
          </Link>
          <Link to="/contact" className="inline-flex min-h-[28px] items-center transition-colors hover:text-pcb">
            Contact
          </Link>
          <span className="hidden text-hairline sm:inline">|</span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[28px] items-center gap-1 transition-colors hover:text-ink"
            aria-label="GitHub"
          >
            <Github size={14} /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[28px] items-center gap-1 transition-colors hover:text-ink"
            aria-label="LinkedIn"
          >
            <Linkedin size={14} /> LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-[28px] items-center gap-1 transition-colors hover:text-ink"
          >
            <Mail size={14} /> {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
};

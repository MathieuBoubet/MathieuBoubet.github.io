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
      <div className="mx-auto flex max-w-editorial flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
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
              'Archive technique · Électronique Embarquée, RF, IA & Web',
              'Engineering Archive · Embedded Electronics, RF, AI & Web'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted">
          <Link to="/projets" className="hover:text-pcb transition-colors">
            {t('Projets', 'Projects')}
          </Link>
          <Link to="/parcours" className="hover:text-pcb transition-colors">
            {t('Parcours', 'Journey')}
          </Link>
          <Link to="/competences" className="hover:text-pcb transition-colors">
            {t('Compétences', 'Skills')}
          </Link>
          <Link to="/atelier" className="hover:text-pcb transition-colors">
            {t('Atelier', 'Workbench')}
          </Link>
          <Link to="/reparations" className="hover:text-pcb transition-colors">
            {t('Réparations', 'Repairs')}
          </Link>
          <Link to="/contact" className="hover:text-pcb transition-colors">
            Contact
          </Link>
          <span className="text-hairline">|</span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-ink transition-colors"
            aria-label="GitHub"
          >
            <Github size={14} /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-ink transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={14} /> LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1 hover:text-ink transition-colors"
          >
            <Mail size={14} /> {profile.email}
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 rounded border border-hairline bg-surface px-2.5 py-1 text-ink transition-colors hover:border-pcb/50 hover:text-pcb"
          >
            <ArrowUp size={12} /> {t('Haut', 'Top')}
          </button>
        </div>
      </div>
    </footer>
  );
};

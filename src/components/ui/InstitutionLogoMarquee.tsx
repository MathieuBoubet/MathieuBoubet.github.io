import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { pauseOffscreen } from './pauseOffscreen';

interface LogoBadgeEntry {
  id: string;
  name: string;
  titleFr: string;
  titleEn: string;
  to: string;
  src: string;
  imgClass: string;
  /** Dark pill style for light-on-dark brands (e.g. Prospect'iA) */
  darkPill?: boolean;
  /** Optional paired wordmark next to an icon mark */
  wordmark?: { text: string; className: string };
  /** Needs light backing pill in dark mode so dark official lettering stays crisp */
  needsLightPillInDark?: boolean;
}

const INSTITUTION_LOGOS: LogoBadgeEntry[] = [
  {
    id: 'utokyo',
    name: 'The University of Tokyo',
    titleFr: 'Stage de recherche à l’Université de Tokyo (avril à juin 2026)',
    titleEn: 'Research internship at the University of Tokyo (April to June 2026)',
    to: '/projets/stage-tokyo-tft',
    src: '/media/logos/logo-utokyo.webp',
    imgClass: 'h-11 w-auto object-contain',
    needsLightPillInDark: true,
  },
  {
    id: 'utokyo-iis',
    name: 'UTokyo IIS (LIMMS)',
    titleFr: 'Institute of Industrial Science · UTokyo IIS / LIMMS',
    titleEn: 'Institute of Industrial Science · UTokyo IIS / LIMMS',
    to: '/projets/stage-tokyo-tft',
    src: '/media/logos/logo-utokyo-iis.webp',
    imgClass: 'h-11 w-auto object-contain',
    needsLightPillInDark: true,
  },
  {
    id: 'ims',
    name: 'Laboratoire IMS Bordeaux',
    titleFr: 'Projet tutoré au laboratoire IMS de Bordeaux (novembre et décembre 2026)',
    titleEn: 'Team project at the IMS laboratory in Bordeaux (November and December 2026)',
    to: '/projets/ptut-ims-brasures',
    src: '/media/logos/logo-ims-bordeaux.webp',
    imgClass: 'h-11 w-auto object-contain',
    needsLightPillInDark: true,
  },
  {
    id: 'ubordeaux',
    name: 'Université de Bordeaux',
    titleFr: 'Université de Bordeaux · BUT GEII et DU IA',
    titleEn: 'University of Bordeaux · BUT GEII and AI diploma',
    to: '/parcours',
    src: '/media/logos/logo-ubordeaux.webp',
    imgClass: 'h-8 w-auto object-contain',
    needsLightPillInDark: true,
  },
  {
    id: 'iut-geii',
    name: 'IUT de Bordeaux — GEII',
    titleFr: 'IUT de Bordeaux · Département GEII (2024–2027)',
    titleEn: 'IUT of Bordeaux · GEII Department (2024–2027)',
    to: '/parcours',
    src: '/media/logos/logo-iut-geii.webp',
    imgClass: 'h-9 w-auto object-contain',
    needsLightPillInDark: true,
  },
  {
    id: 'rof',
    name: 'Registre des Ostéopathes de France',
    titleFr: 'Refonte du site du Registre des Ostéopathes de France (août à décembre 2026)',
    titleEn: 'Website rebuild for the Registre des Ostéopathes de France (August to December 2026)',
    to: '/projets/digitalexpress-plateforme-ia',
    src: '/media/logos/logo-rof.webp',
    imgClass: 'h-11 w-auto object-contain',
    needsLightPillInDark: false,
  },
  {
    id: 'digitalexpress',
    name: 'DigitalExpress EI',
    titleFr: 'DigitalExpress, mon entreprise (depuis décembre 2025)',
    titleEn: 'DigitalExpress, my own business (since December 2025)',
    to: '/projets/digitalexpress-plateforme-ia',
    src: '/media/logos/logo-digitalexpress-mark.webp',
    imgClass: 'h-6 w-auto object-contain',
    wordmark: {
      text: 'DigitalExpress',
      className: 'font-display text-sm font-bold tracking-tight text-[#0F172A]',
    },
    needsLightPillInDark: true,
  },
  {
    id: 'prospectia',
    name: "Prospect'iA / Solvia",
    titleFr: "Prospect'iA / Solvia, application immobilière (novembre 2025 à février 2026)",
    titleEn: "Prospect'iA / Solvia, real estate application (November 2025 to February 2026)",
    to: '/projets/saas-solvia',
    src: '/media/logos/logo-prospectia.webp',
    imgClass: 'h-6 w-auto object-contain',
    darkPill: true,
    wordmark: {
      text: "Prospect'iA",
      className: 'font-display text-sm font-semibold tracking-tight text-[#38BDF8]',
    },
  },
];

export const InstitutionLogoMarquee: React.FC = () => {
  const { t } = useLanguage();

  const renderLogo = (item: LogoBadgeEntry, key: string) => {
    const label = t(item.titleFr, item.titleEn);

    if (item.darkPill) {
      return (
        <Link
          key={key}
          to={item.to}
          title={label}
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#040911] px-3 py-1.5 opacity-95 shadow-sm ring-1 ring-white/10 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:opacity-100"
        >
          <img src={item.src} alt={item.name} className={item.imgClass} loading="eager" />
          {item.wordmark && <span className={item.wordmark.className}>{item.wordmark.text}</span>}
        </Link>
      );
    }

    return (
      <Link
        key={key}
        to={item.to}
        title={label}
        className={`inline-flex shrink-0 items-center gap-2 opacity-90 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:opacity-100 ${
          item.needsLightPillInDark
            ? 'dark:rounded-lg dark:bg-[#F4F3EE]/95 dark:px-3 dark:py-1.5 dark:shadow-sm'
            : ''
        }`}
      >
        <img src={item.src} alt={item.name} className={item.imgClass} loading="eager" />
        {item.wordmark && <span className={item.wordmark.className}>{item.wordmark.text}</span>}
      </Link>
    );
  };

  return (
    <div className="mt-10 border-t border-hairline pt-6">
      <div className="mb-3 font-mono text-[10.5px] font-medium uppercase tracking-widest text-muted">
        {t('Écoles, laboratoires et entreprises', 'Schools, laboratories and companies')}
      </div>

      <div ref={pauseOffscreen} className="marquee-mask overflow-hidden py-2">
        <div className="marquee-track items-center gap-12 sm:gap-16">
          {INSTITUTION_LOGOS.map((item) => renderLogo(item, `a-${item.id}`))}
          {INSTITUTION_LOGOS.map((item) => renderLogo(item, `b-${item.id}`))}
        </div>
      </div>
    </div>
  );
};

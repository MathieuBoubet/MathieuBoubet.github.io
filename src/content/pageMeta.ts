import type { LocalizedText } from '../context/LanguageContext';
import { allProjects } from './projects';
import { benchRepairs } from './repairs';

/** Titre, description et image d'aperçu de chaque page : onglet, Google, LinkedIn, plan du site. */
export interface PageMeta {
  /** Chemin sans barre finale ; '' pour l'accueil */
  path: string;
  title: LocalizedText;
  description: LocalizedText;
  /** Nom du fichier dans /og (sans extension), créé par `npm run og` */
  image: string;
  /** Illustration reprise sur l'image d'aperçu */
  cover: string;
  /** Petite ligne au-dessus du titre sur l'image d'aperçu */
  kicker: string;
}

export const SITE_URL = 'https://mathieuboubet.github.io';
const AUTHOR = 'Mathieu Boubet';

export const homeMeta: PageMeta = {
  path: '',
  title: {
    fr: `${AUTHOR} — Électronique embarquée, RF et IA`,
    en: `${AUTHOR} — Embedded electronics, RF and AI`,
  },
  description: {
    fr: `Étudiant en BUT GEII à Bordeaux : ${allProjects.length} projets d'électronique, de radio, d'embarqué et d'IA, avec schémas, mesures et modèles 3D. Stage recherché dès février 2027.`,
    en: `Electronics student in Bordeaux: ${allProjects.length} electronics, radio, embedded and AI projects, with schematics, measurements and 3D models. Seeking an internship from February 2027.`,
  },
  image: 'accueil',
  cover: '/og/atelier-3d.jpg',
  kicker: 'BUT GEII · Stage dès février 2027',
};

const page = (path: string, title: LocalizedText, description: LocalizedText, cover: string, kicker: string): PageMeta => ({
  path,
  title: { fr: `${title.fr} — ${AUTHOR}`, en: `${title.en} — ${AUTHOR}` },
  description,
  image: path.replace('projets/', ''),
  cover,
  kicker,
});

export const pageMetas: PageMeta[] = [
  homeMeta,
  page(
    'projets',
    { fr: 'Projets et atelier 3D', en: 'Projects and 3D workshop' },
    {
      fr: `Un atelier 3D à explorer et ${allProjects.length} projets : cartes électroniques, radio, systèmes embarqués, IA et web.`,
      en: `A 3D workshop to explore and ${allProjects.length} projects: circuit boards, radio, embedded systems, AI and web.`,
    },
    '/og/atelier-3d.jpg',
    'Atelier 3D'
  ),
  page(
    'parcours',
    { fr: 'Parcours', en: 'Journey' },
    {
      fr: "Du bac STI2D au BUT GEII, avec un stage à l'Université de Tokyo, des projets de laboratoire et mon activité de développeur web.",
      en: 'From high school to my electronics degree, with an internship at the University of Tokyo, laboratory projects and my work as a web developer.',
    },
    '/media/stage-tokyo-1.webp',
    'Formation et expériences'
  ),
  page(
    'competences',
    { fr: 'Compétences', en: 'Skills' },
    {
      fr: "Électronique, radio, embarqué, IA et web : chaque compétence renvoie aux projets où je l'ai utilisée.",
      en: 'Electronics, radio, embedded, AI and web: each skill links to the projects where I used it.',
    },
    '/media/tokyo-bench-pcb.webp',
    'Chaque compétence, ses projets'
  ),
  page(
    'atelier',
    { fr: 'Réparations et activités', en: 'Repairs and activities' },
    {
      fr: 'Je répare des appareils en panne, je développe des sites web et, le reste du temps, je cours ou je joue aux échecs.',
      en: 'I repair broken devices, build websites and, the rest of the time, go running or play chess.',
    },
    '/media/repair-gtx1050ti.webp',
    'En dehors des cours'
  ),
  page(
    'reparations',
    { fr: 'Carnet de réparations', en: 'Repair log' },
    {
      fr: `${benchRepairs.length} réparations expliquées, de la panne au test final : cartes graphiques, socket AM5, PS4 Slim, ampli hi-fi.`,
      en: `${benchRepairs.length} repairs explained, from the fault to the final test: graphics cards, AM5 socket, PS4 Slim, hi-fi amplifier.`,
    },
    '/media/repair-gtx1050ti.webp',
    'La panne, puis la réparation'
  ),
  page(
    'contact',
    { fr: 'Contact', en: 'Contact' },
    {
      fr: "Je cherche un stage de fin d'études de 14 à 16 semaines, dès le 12 février 2027, en électronique embarquée, radiofréquence ou instrumentation.",
      en: 'I am looking for a 14 to 16 week final-year internship from February 12, 2027, in embedded electronics, RF or instrumentation.',
    },
    '/media/portrait.webp',
    'Stage dès le 12 février 2027'
  ),
  ...allProjects.map((p) => page(`projets/${p.slug}`, p.title, p.summary, p.cover, p.subtitle.fr)),
];

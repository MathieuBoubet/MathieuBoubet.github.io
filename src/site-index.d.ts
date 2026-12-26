/** Résumé du site calculé à la compilation (vite.config.ts), pour ne pas charger les textes partout. */
declare module 'virtual:site-index' {
  import type { LocalizedText } from './context/LanguageContext';
  import type { Model3DKind, ProjectPole } from './content/projects/schema';

  export interface SitePage {
    path: string;
    title: LocalizedText;
    description: LocalizedText;
  }
  export interface SiteProject {
    slug: string;
    title: LocalizedText;
    summary: LocalizedText;
    cover: string;
    pole: ProjectPole;
    modelKind: Model3DKind;
    accentHex: string;
    hasSimulator: boolean;
  }
  export const sitePages: SitePage[];
  export const siteProjects: SiteProject[];
}

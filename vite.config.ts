import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

import { SITE_URL, homeMeta, pageMetas, type PageMeta } from './src/content/pageMeta';
import { profile } from './src/content/profile';
import { allProjects } from './src/content/projects';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Avec la barre finale : GitHub Pages redirige vers cette adresse. */
const pageUrl = (meta: PageMeta) => `${SITE_URL}/${meta.path ? `${meta.path}/` : ''}`;

function metaTags(meta: PageMeta): string {
  const title = escapeHtml(meta.title.fr);
  const description = escapeHtml(meta.description.fr);
  const image = `${SITE_URL}/og/${meta.image}.jpg`;
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${pageUrl(meta)}" />`,
    `<meta property="og:site_name" content="Portfolio de Mathieu Boubet" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:type" content="${meta.path.startsWith('projets/') ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${pageUrl(meta)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${title}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (meta === homeMeta) {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}${profile.portrait}`,
      sameAs: [profile.linkedin, profile.github],
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(person)}</script>`);
  }
  const project = allProjects.find((p) => meta.path === `projets/${p.slug}`);
  if (project) {
    const steps = [
      { name: 'Accueil', item: `${SITE_URL}/` },
      { name: 'Projets', item: `${SITE_URL}/projets/` },
      { name: project.title.fr, item: pageUrl(meta) },
    ];
    const breadcrumb = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: steps.map((step, i) => ({ '@type': 'ListItem', position: i + 1, ...step })),
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>`);
  }
  return tags.map((tag) => `  ${tag}`).join('\n');
}

const SITE_INDEX = 'virtual:site-index';

/** Titres et couvertures seulement : le menu et l'accueil n'ont pas besoin des textes des projets. */
function siteIndex(): Plugin {
  return {
    name: 'site-index',
    resolveId: (id) => (id === SITE_INDEX ? `\0${SITE_INDEX}` : undefined),
    load(id) {
      if (id !== `\0${SITE_INDEX}`) return undefined;
      const pages = pageMetas.map(({ path: pagePath, title, description }) => ({ path: pagePath, title, description }));
      const projects = allProjects.map((p) => ({
        slug: p.slug,
        title: p.title,
        cover: p.cover,
        pole: p.pole,
        modelKind: p.modelKind,
        accentHex: p.accentHex,
        hasSimulator: Boolean(p.simulator),
      }));
      return [
        `export const sitePages = ${JSON.stringify(pages)};`,
        // Le résumé d'un projet est aussi la description de sa page : on ne l'écrit qu'une fois
        `export const siteProjects = ${JSON.stringify(projects)}.map((p) => ({ ...p, summary: sitePages.find((m) => m.path === 'projets/' + p.slug).description }));`,
      ].join('\n');
    },
  };
}

/** Fichiers à demander dès l'ouverture d'une page, sans attendre que le code principal les réclame. */
interface PagePreloads {
  page?: string;
  scene?: string;
}

function preloadsFor(meta: PageMeta): PagePreloads {
  if (meta.path === '') return { scene: 'src/three/HeroPcbScene.tsx' };
  if (meta.path === 'projets') return { page: 'src/pages/ProjectsPage.tsx', scene: 'src/three/ShowroomHallScene.tsx' };
  if (meta.path.startsWith('projets/')) {
    return { page: 'src/pages/ProjectDetailPage.tsx', scene: 'src/three/ProjectWorkbenchScene.tsx' };
  }
  const pages: Record<string, string> = {
    parcours: 'src/pages/JourneyPage.tsx',
    competences: 'src/pages/SkillsPage.tsx',
    atelier: 'src/pages/AtelierPage.tsx',
    reparations: 'src/pages/RepairsPage.tsx',
    contact: 'src/pages/ContactPage.tsx',
  };
  return { page: pages[meta.path] };
}

/** Une page HTML par adresse, avec ses propres balises, plus le plan du site pour Google. */
function githubPagesStaticRoutes(): Plugin {
  /** Fichier compilé de chaque module chargé à la demande, avec tout ce qu'il importe */
  const chunkFiles = new Map<string, string[]>();

  const preloadTags = (meta: PageMeta, html: string): string => {
    const { page, scene } = preloadsFor(meta);
    const seen = new Set<string>();
    const tags: string[] = [];
    for (const [source, priority] of [[page, ''], [scene, ' fetchpriority="low"']] as const) {
      if (!source) continue;
      const files = chunkFiles.get(source);
      if (!files) throw new Error(`Préchargement : ${source} n'est plus un module à part`);
      for (const file of files) {
        if (seen.has(file) || html.includes(`/${file}"`)) continue;
        seen.add(file);
        tags.push(`  <link rel="modulepreload" crossorigin href="/${file}"${priority} />`);
      }
    }
    return tags.join('\n');
  };

  return {
    name: 'github-pages-static-routes',
    apply: 'build',
    writeBundle(_options, bundle) {
      const collect = (file: string, into: Set<string>) => {
        const chunk = bundle[file];
        if (into.has(file) || chunk?.type !== 'chunk' || chunk.isEntry) return;
        into.add(file);
        chunk.imports.forEach((dep) => collect(dep, into));
      };
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk' || !chunk.facadeModuleId) continue;
        const files = new Set<string>();
        collect(chunk.fileName, files);
        const source = path.relative(process.cwd(), chunk.facadeModuleId).replace(/\\/g, '/');
        chunkFiles.set(source, [...files]);
      }
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtml)) return;

      const html = fs.readFileSync(indexHtml, 'utf8');
      const block = /[ \t]*<!-- Remplacé pour[^]*?<!-- meta:fin -->/;
      if (!block.test(html)) throw new Error('index.html : bloc « meta:début / meta:fin » introuvable');
      const withTags = (tags: string) => html.replace(block, () => tags);

      const mediaDir = path.join(distDir, 'media');
      for (const file of fs.readdirSync(mediaDir).filter((name) => name.endsWith('.webp'))) {
        if (!fs.existsSync(path.join(mediaDir, 'mini', file.replace('.webp', '-720.webp')))) {
          throw new Error(`Version réduite manquante pour ${file} : lancer npm run vignettes`);
        }
      }

      for (const meta of pageMetas) {
        if (!fs.existsSync(path.join(distDir, 'og', `${meta.image}.jpg`))) {
          throw new Error(`Image d'aperçu manquante pour « ${meta.image} » : lancer npm run og`);
        }
        const targetDir = path.join(distDir, meta.path);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(
          path.join(targetDir, 'index.html'),
          withTags([metaTags(meta), preloadTags(meta, html)].filter(Boolean).join('\n'))
        );
      }

      fs.writeFileSync(
        path.join(distDir, '404.html'),
        withTags(`  <title>${escapeHtml(homeMeta.title.fr)}</title>\n  <meta name="robots" content="noindex" />`)
      );
      fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
      fs.writeFileSync(
        path.join(distDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pageMetas
          .map((meta) => `  <url><loc>${pageUrl(meta)}</loc></url>`)
          .join('\n')}\n</urlset>\n`
      );
      fs.writeFileSync(
        path.join(distDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
      );
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), siteIndex(), githubPagesStaticRoutes()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-dom/client', 'react-router-dom'],
          'vendor-three': ['three'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});

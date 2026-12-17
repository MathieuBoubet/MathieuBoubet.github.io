# Portfolio — Mathieu Boubet

Portfolio d'ingénierie interactif (Électronique Embarquée, PCB 4 couches, Radiofréquence/SDR, Fiabilité, IA & Développement Web) conçu pour **PC et mobile** et hébergé directement sur **GitHub Pages** (`https://mathieuboubet.github.io/`).

## Stack Technique
- **React 19 + TypeScript + Vite 7 + React Router** (avec pré-génération statique de toutes les routes pour GitHub Pages sans erreur 404)
- **Tailwind CSS** — Direction artistique *Precision Hardware Lab* (mode clair papier technique + mode sombre paillasse + scènes 3D obsidienne)
- **Three.js (Vanilla, lazy-loaded par scène)** — PCB 4 couches éclaté en 3D, banc d'essai rotatif 3D (8 modèles matériels/systèmes procéduraux), signal RF harmonique 3D
- **Explications interactives** — Schémas d'architecture SVG cliquables (Inspecteur) + 7 simulateurs techniques live

## Commandes
```bash
npm install
npm run dev      # Serveur de développement local
npm run build    # Vérification TypeScript + build de production + routes statiques GitHub Pages
npm run preview  # Prévisualisation du build de production
```

## Ajouter un nouveau projet en 1 minute
1. Dépose une image (ou lance `node scripts/optimize-media.mjs`) dans `public/media/`.
2. Ajoute une entrée typée `ProjectEntry` dans le pôle correspondant sous `src/content/projects/` :
   - `hardwareAndReliability.ts`
   - `rfAndTelecom.ts`
   - `embeddedAndIot.ts`
   - `aiAndSoftware.ts`
3. Ajoute le slug dans `STATIC_ROUTES` de `vite.config.ts` pour la pré-génération GitHub Pages.
4. `git push` → le workflow `.github/workflows/deploy.yml` compile et publie automatiquement sur GitHub Pages.

## Déploiement sur dépôt racine (`https://mathieuboubet.github.io/`)
1. Crée (ou renomme) ton dépôt GitHub en **`MathieuBoubet.github.io`**.
2. Pousse ce projet sur `main` ou `master`.
3. Dans **Settings → Pages → Build and deployment**, sélectionne **Source : GitHub Actions**.

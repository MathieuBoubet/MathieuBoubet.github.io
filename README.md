# Portfolio — Mathieu Boubet

Portfolio d'ingénierie interactif (**Électronique Embarquée, PCB 4 couches, Radiofréquence/SDR, Fiabilité, IA & Entrepreneuriat Web**) conçu pour **PC et mobile** et hébergé sur **GitHub Pages** (`https://mathieuboubet.github.io/`).

## Stack & Fonctionnalités
- **React 19 + TypeScript 5.9 + Vite 7 + React Router 7** — pré-génération statique de toutes les routes (`STATIC_ROUTES` dans `vite.config.ts`) + `404.html` + `.nojekyll` pour GitHub Pages sans erreur 404.
- **Tailwind CSS 3** — Direction artistique *Precision Hardware Lab*, bilingue **FR / EN** et **mode clair / sombre**.
- **Three.js 0.187 (procédural PBR, lazy-loaded & mis en cache mémoire)** :
  - **PCB 4 couches éclaté 3D** interactif sur la page d'accueil (`HeroPcbScene.tsx`).
  - **Hall Atelier 3D officiel** (`ShowroomHallScene.tsx`) mis en cache en mémoire avec 4 baies de pôles cliquables, éclairage central avec ombres et **6 objets personnels interactifs** (Bibliothèque, Radiohead, Mont Fuji / Tokyo, Licence Radioamateur, Running et **Fer à souder / Paillasse de réparation**).
  - **19 modèles 3D PBR procéduraux** dédiés sur plateau tournant (`ProjectWorkbenchScene.tsx`) avec contexte WebGL persistant, cache mémoire des modèles et préchauffage en arrière-plan : bioélectronique UTokyo, enceinte thermique IMS, PCB CMS JRC_MJ, antenne HB9CV 144 MHz, radar GRAVES / IC-705, radar passif Wi-Fi CSI ESP32, VNA Planar TR1300/1, armoire AquaStat IP67, station STM32 LoRa, robot Sumo, kart à hélice, RTX Founders Edition solaire, flipper Bally WPC, thermomètre LM35, Rafale SLR, réseau neuronal 3D, grille Deep RL, terminal marché API et diorama Full-Stack ROF / DigitalExpress.
  - **Scène signal RF harmonique 3D** sur la page Contact (`ContactSignalScene.tsx`).
- **22 études de cas complètes** réparties en 4 pôles, chacune dotée d'un **schéma d'architecture SVG interactif** (Inspecteur cliquable), d'une galerie optimisée WebP et de **8 simulateurs techniques live** (PhotoMOS UTokyo, PTUT Brasures IMS, Diagramme polaire HB9CV, Waterfall GRAVES, Radar Wi-Fi CSI Respiration, Filtre anti-vagues AquaStat, Asservissement solaire Enphase ↔ GPU, Comparateurs LM35).

## Commandes
```bash
npm install
npm run dev      # Serveur de développement local
npm run lint     # Vérification ESLint (0 erreur)
npm run build    # Vérification TypeScript + build de production + routes statiques GitHub Pages
npm run preview  # Prévisualisation du build de production
```

## Ajouter un nouveau projet
1. Optimise les médias en `.webp` (ou `.svg`) dans `public/media/` et les éventuels PDF dans `public/docs/<slug>/`.
2. Ajoute une entrée typée `ProjectEntry` (FR + EN) dans le fichier du pôle correspondant sous `src/content/projects/` :
   - `hardwareAndReliability.ts`
   - `rfAndTelecom.ts`
   - `embeddedAndIot.ts`
   - `aiAndSoftware.ts`
3. Ajoute `'projets/<slug>'` dans `STATIC_ROUTES` de `vite.config.ts`.
4. `git push` → `.github/workflows/deploy.yml` compile et publie automatiquement sur `https://mathieuboubet.github.io/`.

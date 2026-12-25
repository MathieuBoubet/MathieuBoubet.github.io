import type { ProjectEntry } from './schema';

export const aiAndSoftwareProjects: ProjectEntry[] = [
  {
    slug: 'digitalexpress-plateforme-ia',
    title: {
      fr: 'ROF — Refonte du site national (DigitalExpress)',
      en: 'ROF — National website rebuild (DigitalExpress)',
    },
    subtitle: {
      fr: 'DigitalExpress EI · Client : Registre des Ostéopathes de France (ROF)',
      en: 'DigitalExpress · Client: Registre des Ostéopathes de France (ROF)',
    },
    pole: 'ai-software',
    origin: 'ENTREPRISE',
    period: 'Août — Déc. 2026',
    isFlagship: true,
    cover: '/media/digitalexpress-editor.webp',
    accentHex: '#10B981',
    modelKind: 'cloud-fullstack',
    stageLabel: 'ROF × DIGITALEXPRESS · .NET 10 BLAZOR · 2 996 TESTS',
    summary: {
      fr: "Refonte complète du site du Registre des Ostéopathes de France : annuaire de 487 praticiens sur une carte, espace adhérent, paiement en ligne et outils pour l'équipe du registre.",
      en: "A complete rebuild of the website of the French osteopaths' register: a map directory of 487 practitioners, a member area, online payment and tools for the register's staff.",
    },
    context: {
      fr: "Un contrat mené de bout en bout avec mon entreprise individuelle, DigitalExpress : devis, échanges avec le client, développement et mise en ligne. L'ancien site reposait sur des bases Access, que j'ai reprises dans SQL Server. Le nouveau réunit site public, espace adhérent et administration dans une seule application Blazor (.NET 10), couverte par 2 996 tests automatisés.",
      en: 'A contract I carried from start to finish with my own business, DigitalExpress: quote, client discussions, development and launch. The old site ran on Access databases, which I moved to SQL Server. The new one brings the public site, member area and administration into a single Blazor application (.NET 10), covered by 2,996 automated tests.',
    },
    kpis: [
      { value: '2 996', label: { fr: 'Tests automatisés', en: 'Automated tests' } },
      { value: '.NET 10', label: { fr: 'C# et Blazor Server', en: 'C# and Blazor Server' } },
      { value: '487', label: { fr: 'Praticiens dans l’annuaire', en: 'Practitioners in the directory' } },
      { value: 'Access → SQL', label: { fr: 'Reprise des anciennes données', en: 'Legacy data moved over' } },
    ],
    tags: ['.NET 10 / C#', 'Blazor Server', 'SQL Server', 'Gemini SSE IA', 'Stripe', 'xUnit (2 996 tests)'],
    tradeoffs: [
      {
        decision: {
          fr: 'Écrire mon propre client Gemini, avec un modèle de secours, et retirer les données personnelles avant tout envoi.',
          en: 'Write my own Gemini client, with a fallback model, and strip personal data before anything is sent.',
        },
        outcome: {
          fr: 'L’assistant de l’administration continue de répondre si un modèle est indisponible, et des tests vérifient qu’aucune donnée personnelle ne part.',
          en: 'The admin assistant keeps answering if a model is unavailable, and tests check that no personal data leaves the server.',
        },
      },
      {
        decision: {
          fr: 'Mots de passe hachés avec bcrypt, contrôle réel des fichiers envoyés, protection contre l’injection de scripts et HSTS.',
          en: 'Passwords hashed with bcrypt, real checks on uploaded files, script-injection protection and HSTS.',
        },
        outcome: {
          fr: 'Ces règles sont vérifiées par les tests à chaque modification, et un paiement Stripe reçu deux fois n’est compté qu’une seule.',
          en: 'Tests check these rules on every change, and a Stripe payment received twice is only counted once.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Application en couches séparées et reprise des données Access.', en: 'Layered application and migration of the Access data.' },
        bullets: {
          fr: ['Découplage strict Domain → Infrastructure → Application → Web + Tests (SQLite in-memory).', 'Annuaire géocodé Leaflet, mini-sites SEO à blocs riches, e-boutique et Stripe fractionné.'],
          en: ['Strict Domain → Infrastructure → Application → Web + xUnit isolation.', 'Geocoded Leaflet directory, rich block-editor mini-sites, e-shop, and Stripe installments.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: '2 996 tests : fonctions, sécurité et architecture.', en: '2,996 tests: features, security and architecture.' },
        bullets: {
          fr: [
            'Compilation sans avertissement et dépendances contrôlées.',
            'Tests dédiés à l’assistant IA, dont l’absence de données personnelles dans ses recherches.',
          ],
          en: [
            'Builds without warnings, dependencies checked.',
            'Dedicated tests for the AI assistant, including the absence of personal data in its searches.',
          ],
        },
      },
    ],
    diagram: {
      width: 860,
      height: 270,
      subtitle: { fr: 'CLEAN ARCHITECTURE .NET 10 · STREAMING IA RGPD-SAFE', en: '.NET 10 CLEAN ARCHITECTURE · GDPR-SAFE AI STREAM' },
      nodes: [
        {
          id: 'blazor',
          eyebrow: 'PRESENTATION',
          title: { fr: 'Blazor Server Unifié', en: 'Unified Blazor Server' },
          spec: 'Front + Adhérents + Admin',
          inspector: {
            fr: 'Interface complète : carte interactive 487 praticiens (Leaflet), éditeur de blocs SEO, e-boutique et console admin.',
            en: 'Unified web interface: interactive 487-practitioner Leaflet map, rich block editor, e-shop, and admin console.',
          },
          layer: 'software',
          x: 18,
          y: 86,
          w: 162,
        },
        {
          id: 'app',
          eyebrow: 'CLEAN CORE',
          title: { fr: 'Application & Domain', en: 'Application & Domain' },
          spec: '2 996 Tests xUnit',
          inspector: {
            fr: 'Logique métier isolée : calcul prix serveur, sécurité anti-XSS (20 sondes), bcrypt temps constant et empreinte session.',
            en: 'Isolated domain logic: server-side pricing, 20-vector XSS sanitizer, constant-time bcrypt, and session fingerprinting.',
          },
          layer: 'firmware',
          x: 236,
          y: 86,
          w: 162,
        },
        {
          id: 'ai',
          eyebrow: 'ASSISTANT IA',
          title: { fr: 'ClientGemini SSE', en: 'ClientGemini SSE' },
          spec: 'Multi-modèles · 0 PII',
          inspector: {
            fr: 'Modèle de secours si le premier ne répond pas, tri des alertes du serveur et données personnelles masquées avant tout appel.',
            en: 'Fallback model if the first does not answer, server alert triage and personal data masked before any call.',
          },
          layer: 'ai',
          x: 462,
          y: 20,
          w: 166,
          h: 84,
        },
        {
          id: 'sql',
          eyebrow: 'DATA & BILLING',
          title: { fr: 'SQL Server + Stripe', en: 'SQL Server + Stripe' },
          spec: 'Migration .mdb · Webhooks',
          inspector: {
            fr: 'Base SQL Server migrée depuis Microsoft Access (.mdb), webhooks Stripe signés et crédits idempotents.',
            en: 'Production SQL Server migrated from legacy Access (.mdb), signed Stripe webhooks, and idempotent ledgers.',
          },
          layer: 'hardware',
          x: 462,
          y: 164,
          w: 166,
          h: 84,
        },
        {
          id: 'sec',
          eyebrow: 'HARDENING',
          title: { fr: 'Sécurité & Audit', en: 'Security & Audit' },
          spec: 'HSTS · Magic Bytes',
          inspector: {
            fr: 'Rate-limiting, honeypot anti-spam, validation de fichiers par signature binaire et en-têtes stricts HSTS / SRI / nosniff.',
            en: 'Rate-limiting, anti-spam honeypot, magic-byte file verification, and strict HSTS / SRI / nosniff headers.',
          },
          layer: 'safety',
          x: 688,
          y: 86,
          w: 154,
        },
      ],
      edges: [
        { from: 'blazor', to: 'app', label: 'SignalR' },
        { from: 'app', to: 'ai', label: 'SSE / 0 PII', tone: 'copper' },
        { from: 'app', to: 'sql', label: 'EF / Stripe' },
        { from: 'ai', to: 'sec', label: 'Audit' },
        { from: 'sql', to: 'sec', label: 'Logs' },
      ],
    },
    gallery: [
      { src: '/media/digitalexpress-editor.webp', caption: { fr: 'Éditeur de blocs riches conçu sur mesure pour le portail ROF (DigitalExpress)', en: 'Custom rich block editor built for the ROF portal (DigitalExpress)' } },
      { src: '/media/rof-blocs-texte-image.webp', caption: { fr: 'Maquette & rendu responsive (PC + mobile) du bloc Texte & Image pour les mini-sites de cabinets ROF', en: 'Desktop + mobile responsive mockup of the Text & Image block for ROF practitioner mini-sites' } },
      { src: '/media/rof-blocs-galerie.webp', caption: { fr: 'Module Galerie multi-photos avec mosaïque et lightbox conçu pour les adhérents du ROF', en: 'Multi-photo Gallery module with mosaic grid and lightbox built for ROF members' } },
      { src: '/media/logo-digitalexpress.webp', caption: { fr: 'Identité DigitalExpress — Entreprise individuelle dédiée au développement web & IA', en: 'DigitalExpress identity — Independent Web & AI Engineering Venture' } },
    ],
    reflection: {
      fr: "Mon premier contrat complet. Le code n'en est qu'une partie : il faut aussi chiffrer, expliquer et tenir compte de gens qui utiliseront l'outil tous les jours.",
      en: 'My first full contract. Code is only part of it: you also have to quote, explain and think about the people who will use the tool every day.',
    },
  },
  {
    slug: 'maif-pipeline-ia-video',
    title: { fr: 'Trier des vidéos de sinistres par IA (cas MAIF)', en: 'Sorting insurance claim videos with AI (MAIF case)' },
    subtitle: { fr: 'Projet final du DU IA · OpenCV, CLIP, YOLOv8m et Gemma 4', en: 'AI diploma final project · OpenCV, CLIP, YOLOv8m and Gemma 4' },
    pole: 'ai-software',
    origin: 'DU_IA',
    period: 'Mars — Avr. 2026',
    isFlagship: true,
    cover: '/media/maif-yolo.webp',
    accentHex: '#10B981',
    modelKind: 'ai-vision',
    stageLabel: 'OPENCV + CLIP -98.48% · YOLOV8M · GEMMA 4 VLM',
    summary: {
      fr: "Une vidéo de sinistre contient des centaines d'images presque identiques. J'ai écrit l'étape qui ne garde que les plus utiles : 174 sur 11 640, sans carte graphique, avant l'analyse par des modèles plus lourds.",
      en: 'A claim video holds hundreds of nearly identical frames. I wrote the step that keeps only the useful ones, 174 out of 11,640, without a graphics card, before heavier models analyse them.',
    },
    context: {
      fr: "Projet final du DU Intelligence Artificielle, en équipe, sur un cas d'étude proposé autour des sinistres MAIF. Sur 13 vidéos (388 secondes), mon étape garde une image par seconde, écarte celles qui sont trop sombres ou trop claires, choisit la plus nette de chaque fenêtre de 2 secondes, retire les doublons, puis laisse CLIP proposer une catégorie. Le reste de l'équipe enchaîne avec un CNN, YOLOv8m et le modèle Gemma 4 en local.",
      en: 'The final project of my AI diploma, done as a team on a case study about MAIF insurance claims. Over 13 videos (388 seconds), my step keeps one frame per second, drops those too dark or too bright, picks the sharpest in each 2-second window, removes duplicates, then lets CLIP suggest a category. The rest of the team follows with a CNN, YOLOv8m and a local Gemma 4 model.',
    },
    kpis: [
      { value: '11 640 → 174', label: { fr: 'Images gardées', en: 'Frames kept' } },
      { value: '11,8 ms', label: { fr: 'Par image, sur processeur', en: 'Per frame, on CPU' } },
      { value: '13', label: { fr: 'Vidéos de test', en: 'Test videos' } },
      { value: '0,72', label: { fr: 'Score F1, dégâts des eaux', en: 'F1 score, water damage' } },
    ],
    tags: ['OpenCV', 'CLIP Zero-Shot', 'YOLOv8m', 'PyTorch CNN', 'Gemma 4 VLM', 'Python Web'],
    tradeoffs: [
      {
        decision: {
          fr: 'Trier d’abord avec des calculs simples (netteté, exposition, doublons), puis seulement appeler les gros modèles.',
          en: 'Sort first with simple computations (sharpness, exposure, duplicates), and only then call the large models.',
        },
        outcome: {
          fr: 'Six images par sinistre suffisent à Gemma 4, qui tient alors dans environ 4 Go de mémoire. Une règle évite aussi de confondre l’intérieur d’une voiture avec une pièce.',
          en: 'Six frames per claim are enough for Gemma 4, which then fits in about 4 GB of memory. A rule also avoids mistaking a car interior for a room.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Pipeline d’extraction OpenCV + pré-classification sémantique CLIP.', en: 'OpenCV keyframe extraction + semantic CLIP pre-classification.' },
        bullets: {
          fr: ['Filtrage exposition ]15, 240[, sélection de netteté par variance du Laplacien et déduplication 64×64.', 'Règle sémantique anti-biais « habitacle fermé » sur les sinistres automobiles.'],
          en: ['Exposure gating ]15, 240[, Laplacian sharpness maximization, and 64×64 perceptual dedup.', 'Semantic rule eliminating closed-cabin false triggers on vehicle videos.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Évaluation sur 13 vidéos (11 640 images).', en: 'Evaluation on 13 videos (11,640 frames).' },
        bullets: {
          fr: [
            '174 images gardées sur 11 640, en 11,8 ms par image sur processeur.',
            'Les voitures vues de l’extérieur sont toutes reconnues sur ce petit jeu ; les dégâts des eaux restent plus difficiles (F1 de 0,72).',
          ],
          en: [
            '174 frames kept out of 11,640, at 11.8 ms per frame on CPU.',
            'Cars seen from outside are all recognised on this small set; water damage remains harder (F1 of 0.72).',
          ],
        },
      },
    ],
    diagram: {
      width: 780,
      height: 210,
      subtitle: { fr: 'PIPELINE IA SINISTRES MAIF · 11 640 FRAMES → RAPPORT EXPERTISE', en: 'MAIF CLAIMS AI PIPELINE · 11,640 FRAMES → EXPERT REPORT' },
      nodes: [
        {
          id: 'extract',
          eyebrow: 'MODULE MATHIEU',
          title: { fr: 'OpenCV + CLIP Zero-Shot', en: 'OpenCV + Zero-Shot CLIP' },
          spec: '-98.48% · 11.8 ms CPU',
          inspector: {
            fr: 'Échantillonnage 1 FPS, variance du Laplacien (fenêtre 2 s), déduplication 64×64 et routage CLIP (11 640 → 174 keyframes).',
            en: '1 FPS sampling, 2 s Laplacian sharpness, 64×64 dedup, and Zero-Shot CLIP routing (11,640 → 174 keyframes).',
          },
          layer: 'ai',
          x: 20,
          y: 55,
          w: 175,
        },
        {
          id: 'cnn',
          eyebrow: 'ROUTAGE SCÈNE',
          title: { fr: 'CNN Maison / Voiture', en: 'Home / Auto CNN' },
          spec: '7 000 img · 93–99%',
          inspector: {
            fr: 'Classifieur binaire supervisé orientant automatiquement la vidéo vers les détecteurs auto ou habitation.',
            en: 'Supervised binary classifier routing clips accurately toward automotive or property damage detectors.',
          },
          layer: 'software',
          x: 222,
          y: 55,
          w: 162,
        },
        {
          id: 'yolo',
          eyebrow: 'DÉTECTION',
          title: { fr: 'YOLOv8m Dommages', en: 'YOLOv8m Damages' },
          spec: '5 000+ images annotées',
          inspector: {
            fr: 'Localisation précise par boîtes englobantes des chocs carrosserie et zones de dégâts des eaux.',
            en: 'Bounding-box localization of vehicle bodywork impacts and interior water damage.',
          },
          layer: 'rf',
          x: 412,
          y: 55,
          w: 162,
        },
        {
          id: 'vlm',
          eyebrow: 'SYNTHÈSE LOCALE',
          title: { fr: 'Gemma 4 VLM (Local)', en: 'Local Gemma 4 VLM' },
          spec: '~4 Go RAM · 6 Frames',
          inspector: {
            fr: 'Génération hors cloud d’un rapport d’expertise structuré dans l’application web à partir des 6 meilleures keyframes.',
            en: 'Privacy-preserving local VLM synthesizing a structured damage report from the top 6 keyframes.',
          },
          layer: 'hardware',
          x: 602,
          y: 55,
          w: 158,
        },
      ],
      edges: [
        { from: 'extract', to: 'cnn', label: '174 Frames', tone: 'copper' },
        { from: 'cnn', to: 'yolo', label: 'Scene Tag' },
        { from: 'yolo', to: 'vlm', label: 'Top 6 + Box', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/maif-yolo.webp', caption: { fr: 'Détection de dommages par YOLOv8m intégrée au pipeline MAIF', en: 'YOLOv8m damage detection inside the MAIF pipeline' } },
      { src: '/media/maif-extraction.webp', caption: { fr: 'Taux de réduction d’extraction par vidéo (-98,48 % global)', en: 'Per-video frame reduction rates (-98.48% overall)' } },
      { src: '/media/maif-f1.webp', caption: { fr: 'Scores F1 en classification Zero-Shot CLIP sur les catégories de sinistres', en: 'Zero-Shot CLIP F1 scores across claim damage categories' } },
      { src: '/media/maif-car-result.webp', caption: { fr: 'Exemple d’analyse visuelle sur sinistre automobile', en: 'Sample visual analysis on an automotive claim' } },
    ],
  },
  {
    slug: 'mille-sabords-vision-rl',
    title: { fr: 'Mille Sabords — Une IA qui lit les dés et joue', en: 'Mille Sabords — An AI that reads dice and plays' },
    subtitle: { fr: 'Projet du DU IA · YOLO, SAM, PyTorch et apprentissage par renforcement', en: 'AI diploma project · YOLO, SAM, PyTorch and reinforcement learning' },
    pole: 'ai-software',
    origin: 'DU_IA',
    period: 'Oct. — Déc. 2025',
    cover: '/media/mille-sabords-live.webp',
    accentHex: '#10B981',
    modelKind: 'pirate-dice',
    stageLabel: 'YOLO + SAM (1 000 SCÈNES) · PYTORCH CNN · DQN / MPPO',
    summary: {
      fr: 'Une webcam filme les huit dés du jeu de pirates Mille Sabords ; un modèle reconnaît chaque face en direct et un agent choisit quels dés relancer.',
      en: 'A webcam films the eight dice of the pirate game Mille Sabords; a model recognises each face live and an agent decides which dice to roll again.',
    },
    context: {
      fr: "Projet de semestre du DU IA, à trois. Nous n'avions que 113 photos annotées, trop peu pour entraîner un détecteur fiable. Nous avons donc découpé les dés avec SAM et composé 1 000 plateaux artificiels, déjà annotés. Ensuite, nous avons comparé plusieurs modèles de vision et deux façons d'apprendre à jouer : imiter des parties humaines, ou s'entraîner seul (DQN et MPPO).",
      en: 'A semester project for the AI diploma, by a team of three. We had only 113 labelled photos, too few to train a reliable detector. So we cut out the dice with SAM and composed 1,000 artificial boards, already labelled. We then compared several vision models and two ways of learning to play: imitating human games, or training alone (DQN and MPPO).',
    },
    kpis: [
      { value: '113 → 1 000', label: { fr: 'Images d’entraînement', en: 'Training images' } },
      { value: '6 faces', label: { fr: 'Reconnues en direct', en: 'Recognised live' } },
      { value: 'DQN / MPPO', label: { fr: 'Agents entraînés à jouer', en: 'Agents trained to play' } },
      { value: 'YOLOv8s', label: { fr: 'Détection sur webcam', en: 'Webcam detection' } },
    ],
    tags: ['YOLOv11n / v8s', 'Segment Anything (SAM)', 'PyTorch CNN', 'Imitation Learning', 'DQN / MPPO', 'Label Studio'],
    tradeoffs: [
      {
        decision: {
          fr: 'Fabriquer 1 000 plateaux de 640 × 640 à partir de 113 vraies photos.',
          en: 'Build 1,000 boards of 640 × 640 from 113 real photos.',
        },
        outcome: {
          fr: 'Environ neuf fois plus d’images sans annoter une photo de plus.',
          en: 'About nine times more images without labelling a single extra photo.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Chaîne complète perception synthétique → décision Deep RL.', en: 'End-to-end synthetic vision → Deep RL decision chain.' },
        bullets: {
          fr: ['Générateur YOLO+SAM, architectures PyTorch CounterCNN / SENet et environnements DQN/MPPO.', 'Apprentissage par imitation sur décisions humaines trackées (70 époques).'],
          en: ['YOLO+SAM synthesizer, PyTorch CounterCNN / SENet models, and DQN/MPPO policies.', 'Imitation learning trained over 70 epochs on tracked human keep/reroll actions.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Comparaison de YOLOv11n et YOLOv8s, puis essais sur vidéo.', en: 'YOLOv11n compared with YOLOv8s, then video tests.' },
        bullets: {
          fr: ['Comparaison rigoureuse détection vs crop-then-classify et validation sur flux vidéo réel.'],
          en: ['Benchmarked detector vs crop-then-classify architectures on live video feeds.'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'PIPELINE MILLE SABORDS · SAM SYNTHÉTIQUE (1 000) → YOLO / CNN → DEEP RL', en: 'MILLE SABORDS PIPELINE · SYNTHETIC SAM (1,000) → YOLO / CNN → DEEP RL' },
      nodes: [
        {
          id: 'sam',
          eyebrow: 'AUGMENTATION SAM',
          title: { fr: '1 000 Scènes SAM', en: '1,000 SAM Scenes' },
          spec: '113 réelles → ×9',
          inspector: {
            fr: 'Segmentation des 6 faces de dés (cross, diamond, monkey, parrot, skull, swords) via SAM pour composer 1 000 plateaux annotés.',
            en: 'Segmented all 6 dice faces via SAM to synthesize 1,000 automatically labeled 640×640 boards from 113 photos.',
          },
          layer: 'ai',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'yolo',
          eyebrow: 'PERCEPTION LIVE',
          title: { fr: 'YOLOv8s / v11n', en: 'YOLOv8s / v11n' },
          spec: 'Webcam Temps Réel',
          inspector: {
            fr: 'Localisation et comptage en direct des dés sur table (6 classes) comparés à des classifieurs PyTorch CounterCNN/SENet.',
            en: 'Real-time tabletop dice localization and counting (6 classes) benchmarked against PyTorch CounterCNN/SENet.',
          },
          layer: 'software',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'il',
          eyebrow: 'EXPERTISE HUMAINE',
          title: { fr: 'Imitation Learning', en: 'Imitation Learning' },
          spec: '70 époques · Keep/Roll',
          inspector: {
            fr: 'Pré-apprentissage supervisé sur parties humaines trackées pour amorcer la compréhension des combinaisons de points.',
            en: 'Supervised pre-training over tracked human keep/reroll trajectories to bootstrap game heuristics.',
          },
          layer: 'firmware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'rl',
          eyebrow: 'DÉCISION AUTONOME',
          title: { fr: 'Agents DQN / MPPO', en: 'DQN / MPPO Agents' },
          spec: 'Optimisation Score',
          inspector: {
            fr: 'Politiques Deep RL évaluant le risque « 3 têtes de mort » face à l’espérance de gain à chaque relance.',
            en: 'Deep RL policies balancing 3-skull bust risk against expected score gain on every dice reroll.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'sam', to: 'yolo', label: 'Dataset ×9', tone: 'copper' },
        { from: 'yolo', to: 'il', label: 'État 8 Dés' },
        { from: 'il', to: 'rl', label: 'Policy RL', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/mille-sabords-live.webp', caption: { fr: 'Inférence temps réel webcam : détection et comptage instantané des faces de dés (monkey: 1, parrot: 3)', en: 'Live webcam inference: real-time dice face detection and counting (monkey: 1, parrot: 3)' } },
      { src: '/media/mille-sabords-live2.webp', caption: { fr: 'Démonstration en direct sur de vrais lancers de dés', en: 'Live demo on real dice rolls' } },
      { src: '/media/mille-sabords-raw.webp', caption: { fr: 'Capture brute 1920×1080 issue du banc vidéo d’acquisition et d’annotation Label Studio', en: 'Raw 1920×1080 acquisition frame used for Label Studio annotation and SAM synthesis' } },
    ],
  },
  {
    slug: 'saas-solvia',
    title: { fr: "Prospect'iA / Solvia — Prospection immobilière", en: "Prospect'iA / Solvia — Real estate prospecting" },
    subtitle: { fr: 'Développeur full-stack · FastAPI, React, PostgreSQL et Stripe', en: 'Full-stack developer · FastAPI, React, PostgreSQL and Stripe' },
    pole: 'ai-software',
    origin: 'ENTREPRISE',
    period: 'Nov. 2025 — Fév. 2026',
    cover: '/media/saas-solvia.webp',
    accentHex: '#D97706',
    modelKind: 'real-estate',
    stageLabel: "PROSPECT'IA / SOLVIA · FASTAPI · REACT · OVH VPS",
    summary: {
      fr: 'Une application web qui aide des agents immobiliers à repérer des annonces, contacter les propriétaires et suivre leurs réponses, avec comptes clients et abonnements.',
      en: 'A web application that helps estate agents spot listings, contact owners and track their replies, with customer accounts and subscriptions.',
    },
    context: {
      fr: "J'étais développeur dans une petite équipe, de novembre 2025 à février 2026. Au départ, tout reposait sur un enchaînement n8n difficile à maintenir. Je l'ai remplacé par une API Python FastAPI, avec des tâches planifiées, sur un serveur Linux. Autour : une interface React, une base PostgreSQL (Supabase), les paiements Stripe et une extension Chrome.",
      en: 'I was a developer in a small team, from November 2025 to February 2026. At first everything relied on an n8n workflow that was hard to maintain. I replaced it with a Python FastAPI service with scheduled jobs, on a Linux server. Around it: a React interface, a PostgreSQL database (Supabase), Stripe payments and a Chrome extension.',
    },
    kpis: [
      { value: 'n8n → FastAPI', label: { fr: 'Automatisation réécrite', en: 'Automation rewritten' } },
      { value: 'Linux', label: { fr: 'Serveur en production', en: 'Production server' } },
      { value: 'Chrome', label: { fr: 'Extension dédiée', en: 'Dedicated extension' } },
      { value: 'Stripe', label: { fr: 'Abonnements clients', en: 'Customer subscriptions' } },
    ],
    tags: ['Python FastAPI', 'SQLModel', 'Supabase', 'React TypeScript', 'VPS OVH / Nginx', 'Extension Chrome'],
    tradeoffs: [
      {
        decision: {
          fr: 'Remplacer n8n par un service Python planifié, supervisé par systemd derrière Nginx.',
          en: 'Replace n8n with a scheduled Python service, supervised by systemd behind Nginx.',
        },
        outcome: {
          fr: 'Une erreur laisse une trace, le service redémarre seul et les quotas de chaque client sont suivis.',
          en: 'An error leaves a trace, the service restarts on its own and each customer’s quota is tracked.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Architecture backend FastAPI, schéma PostgreSQL et extension navigateur.', en: 'FastAPI backend architecture, PostgreSQL schema, and browser extension.' },
        bullets: {
          fr: ['Orchestration asynchrone Lobstr.io, génération de messages OpenAI et parsing des réponses Gmail API.', 'Interface React + Tailwind + Shadcn UI orientée suivi de conversions.'],
          en: ['Async Lobstr.io orchestration, OpenAI outreach drafting, and Gmail API response parsing.', 'Business-oriented React + Tailwind + Shadcn analytics dashboard.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Paiements, sessions et reprise du projet par l’équipe.', en: 'Payments, sessions and handover to the team.' },
        bullets: {
          fr: [
            'Vérification des notifications Stripe et des sessions Supabase.',
            'Documentation de déploiement remise à l’équipe.',
          ],
          en: [
            'Stripe notifications and Supabase sessions checked.',
            'Deployment documentation handed over to the team.',
          ],
        },
      },
    ],
    gallery: [
      { src: '/media/saas-solvia.webp', caption: { fr: 'Maquette du tableau de bord (données fictives)', en: 'Dashboard mock-up (fictional data)' } },
      { src: '/media/logo-solvia.webp', caption: { fr: 'Identité visuelle de la plateforme Solvia', en: 'Solvia platform visual identity' } },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'ARCHITECTURE SAAS PRODUCTION · EXTENSION CHROME ↔ FASTAPI OVH ↔ SUPABASE', en: 'PRODUCTION SAAS ARCHITECTURE · CHROME EXT ↔ OVH FASTAPI ↔ SUPABASE' },
      nodes: [
        {
          id: 'front',
          eyebrow: 'CLIENT & TERRAIN',
          title: { fr: 'React UI + Chrome Ext', en: 'React UI + Chrome Ext' },
          spec: 'Shadcn · Capture Live',
          inspector: {
            fr: 'Tableau de bord pour agences immobilières et extension Chrome qui récupère les annonces.',
            en: 'Dashboard for estate agencies and a Chrome extension that captures listings.',
          },
          layer: 'software',
          x: 20,
          y: 55,
          w: 162,
        },
        {
          id: 'api',
          eyebrow: 'VPS OVH UBUNTU',
          title: { fr: 'FastAPI + APScheduler', en: 'FastAPI + APScheduler' },
          spec: 'systemd · Nginx TLS',
          inspector: {
            fr: 'Backend Python remplaçant n8n : gestionnaire déterministe de quotas Lobstr.io (bi-crawler) et webhooks Stripe sécurisés.',
            en: 'Systemd Python backend replacing n8n with deterministic multi-tenant Lobstr.io quotas and signed Stripe webhooks.',
          },
          layer: 'firmware',
          x: 212,
          y: 55,
          w: 164,
        },
        {
          id: 'ai',
          eyebrow: 'AUTOMATION',
          title: { fr: 'OpenAI + Gmail API', en: 'OpenAI + Gmail API' },
          spec: 'Messages & Parsing',
          inspector: {
            fr: 'Génération personnalisée de messages d’approche et analyse automatisée des réponses entrantes par Gmail API.',
            en: 'Automated personalized outreach drafting via OpenAI and inbound reply classification via Gmail API.',
          },
          layer: 'ai',
          x: 406,
          y: 55,
          w: 160,
        },
        {
          id: 'db',
          eyebrow: 'DATA & BILLING',
          title: { fr: 'Supabase & Stripe', en: 'Supabase & Stripe' },
          spec: 'PostgreSQL · Auth',
          inspector: {
            fr: 'Comptes utilisateurs, connexion par Supabase et abonnements Stripe.',
            en: 'User accounts, Supabase sign-in and Stripe subscriptions.',
          },
          layer: 'safety',
          x: 596,
          y: 55,
          w: 144,
        },
      ],
      edges: [
        { from: 'front', to: 'api', label: 'HTTPS REST' },
        { from: 'api', to: 'ai', label: 'Jobs Async', tone: 'copper' },
        { from: 'api', to: 'db', label: 'SQLModel' },
      ],
    },
    reflection: {
      fr: "Ma première application avec de vrais clients. J'y ai appris qu'un outil en service demande surtout de la rigueur : des traces, des sauvegardes et des mises à jour prudentes.",
      en: 'My first application with real customers. It taught me that a live tool mostly needs discipline: logs, backups and careful updates.',
    },
  },
  {
    slug: 'agents-autonomes-ia',
    title: { fr: 'Agents pour Snake et 2048', en: 'Agents for Snake and 2048' },
    subtitle: { fr: 'DU IA · Réseau DQN, recherche de chemin et Python', en: 'AI diploma · DQN network, pathfinding and Python' },
    pole: 'ai-software',
    origin: 'DU_IA',
    period: 'DU IA · 2025',
    cover: '/media/ia-snake-2048.webp',
    accentHex: '#10B981',
    modelKind: 'game-agents',
    stageLabel: 'PYTHON · DQN · PATHFINDING',
    summary: {
      fr: "Deux jeux programmés en Python pour y faire jouer une IA : sur 2048, un réseau de neurones apprend seul en 500 parties ; sur Snake, l'agent cherche son chemin jusqu'à la pomme.",
      en: 'Two games written in Python for an AI to play: on 2048, a neural network learns by itself over 500 games; on Snake, the agent looks for a path to the apple.',
    },
    context: {
      fr: "Mes premiers essais pratiques pendant le DU IA. Pour 2048, j'ai écrit le moteur avec NumPy, l'affichage avec Pygame et un agent DQN avec TensorFlow : deux couches de 128 neurones, une mémoire de 2 000 coups et une part de hasard qui diminue au fil des parties. Les meilleures parties approchent 4 900 points, avec de fortes variations d'une partie à l'autre.",
      en: 'My first hands-on experiments during the AI diploma. For 2048, I wrote the engine with NumPy, the display with Pygame and a DQN agent with TensorFlow: two layers of 128 neurons, a memory of 2,000 moves and a share of randomness that fades over the games. The best games approach 4,900 points, with large swings from one game to the next.',
    },
    kpis: [
      { value: '500', label: { fr: 'Parties d’entraînement', en: 'Training games' } },
      { value: 'DQN', label: { fr: '2 couches de 128 neurones', en: '2 layers of 128 neurons' } },
      { value: '~4 900', label: { fr: 'Meilleurs scores à 2048', en: 'Best 2048 scores' } },
      { value: '2 jeux', label: { fr: 'Snake et 2048', en: 'Snake and 2048' } },
    ],
    tags: ['Python', 'DQN', 'TensorFlow', 'Pathfinding', 'Reinforcement Learning', 'Algorithmique'],
    tradeoffs: [
      {
        decision: {
          fr: 'Séparer les règles du jeu de l’affichage.',
          en: 'Keep the game rules separate from the display.',
        },
        outcome: {
          fr: 'L’entraînement tourne sans fenêtre, donc bien plus vite, et les règles se testent toutes seules.',
          en: 'Training runs without a window, so much faster, and the rules can be tested on their own.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Règles des jeux, récompenses et choix des coups.', en: 'Game rules, rewards and move selection.' },
        bullets: {
          fr: [
            'Moteur 2048 en NumPy, agent DQN avec réseau cible et mémoire de parties.',
            'Recherche de chemin sur la grille de Snake.',
          ],
          en: [
            'NumPy 2048 engine, DQN agent with a target network and replay memory.',
            'Pathfinding on the Snake grid.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Suivi du score et de l’erreur pendant l’entraînement.', en: 'Score and loss tracked during training.' },
        bullets: {
          fr: [
            'Règles vérifiées par des tests, poids sauvegardés toutes les 50 parties et courbes tracées à la fin.',
          ],
          en: [
            'Rules checked by tests, weights saved every 50 games and curves plotted at the end.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'BOUCLE REINFORCEMENT LEARNING · ÉTAT GRILLE → RÉSEAU DQN → RÉCOMPENSE', en: 'REINFORCEMENT LEARNING LOOP · GRID STATE → DQN POLICY → REWARD' },
      nodes: [
        {
          id: 'env',
          eyebrow: 'ENVIRONNEMENT',
          title: { fr: 'Moteur Snake / 2048', en: 'Snake / 2048 Engine' },
          spec: 'Grille Discrète Python',
          inspector: {
            fr: 'Simulation rapide découplée de l’affichage pour enchaîner 500 épisodes d’entraînement et vérifier la logique par tests unitaires.',
            en: 'UI-decoupled Python engine running 500 training episodes rapidly with unit-tested game logic.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 160,
        },
        {
          id: 'agent',
          eyebrow: 'POLITIQUE',
          title: { fr: 'Agent DQN / Heuristique', en: 'DQN / Heuristic Agent' },
          spec: 'ε-greedy · Replay Buffer',
          inspector: {
            fr: 'Réseau de neurones estimant les Q-values des 4 actions avec replay memory et décroissance ε pour équilibrer exploration et exploitation.',
            en: 'Neural network estimating Q-values across 4 actions with experience replay and decaying ε exploration.',
          },
          layer: 'ai',
          x: 210,
          y: 55,
          w: 162,
        },
        {
          id: 'reward',
          eyebrow: 'SHAPING',
          title: { fr: 'Fonction Récompense', en: 'Reward Shaping' },
          spec: 'Fusions · Survie · Loss',
          inspector: {
            fr: 'La récompense est le score gagné à chaque fusion de tuiles.',
            en: 'The reward is the score gained each time tiles merge.',
          },
          layer: 'firmware',
          x: 402,
          y: 55,
          w: 162,
        },
        {
          id: 'eval',
          eyebrow: 'BENCHMARK',
          title: { fr: 'Checkpoints & Plots', en: 'Checkpoints & Plots' },
          spec: '500 épisodes · .h5',
          inspector: {
            fr: 'Sauvegarde périodique des poids (.weights.h5) tous les 50 épisodes et suivi Matplotlib Score / Loss.',
            en: 'Periodic weight checkpointing (.weights.h5) every 50 episodes with Matplotlib Score & Loss diagnostics.',
          },
          layer: 'software',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'env', to: 'agent', label: 'State S_t' },
        { from: 'agent', to: 'reward', label: 'Action A_t', tone: 'copper' },
        { from: 'reward', to: 'eval', label: 'Score / Loss' },
      ],
    },
    gallery: [
      { src: '/media/rl-2048-curve.webp', caption: { fr: 'Courbes réelles d’entraînement DQN sur 2048 (Score par épisode jusqu’à ~4 900 pts & décroissance de la Loss sur 500 épisodes)', en: 'Actual 2048 DQN training curves (Score per episode peaking ~4,900 pts & Loss decay over 500 episodes)' } },
      { src: '/media/ia-snake-2048.webp', caption: { fr: 'Visualisation des environnements d’agents autonomes Snake & 2048', en: 'Autonomous Snake & 2048 testbed environments' } },
    ],
    reflection: {
      fr: 'Un petit projet, mais le meilleur moyen de comprendre pourquoi un agent qui apprend seul progresse de façon si irrégulière.',
      en: 'A small project, but the best way to understand why an agent that learns by itself improves so unevenly.',
    },
  },
  {
    slug: 'analyseur-marche-hypixel',
    title: { fr: "Analyser le marché d'un jeu en ligne", en: "Analysing an online game's market" },
    subtitle: { fr: 'Projet personnel · API publique, 126 jours de relevés et page web locale', en: 'Personal project · Public API, 126 days of records and a local web page' },
    pole: 'ai-software',
    origin: 'PERSO',
    period: 'Déc. 2025',
    cover: '/media/market-hypixel.webp',
    accentHex: '#D97706',
    modelKind: 'market-ticker',
    stageLabel: 'PYTHON + JS · 126 DAYS SNAPSHOTS · LIVE ARBITRAGE',
    summary: {
      fr: "Un programme relève les prix du marché d'un jeu en ligne par son API publique, garde 126 jours d'historique et classe les écarts entre prix d'achat et de vente.",
      en: "A program records an online game's market prices through its public API, keeps 126 days of history and ranks the gaps between buying and selling prices.",
    },
    context: {
      fr: 'Mon premier vrai projet logiciel. Python récupère et trie les données, une page web locale affiche les écarts et les courbes, et un script Google Sheets suit les marges.',
      en: 'My first real software project. Python fetches and sorts the data, a local web page shows gaps and curves, and a Google Sheets script tracks margins.',
    },
    kpis: [
      { value: '126 jours', label: { fr: 'De prix archivés', en: 'Of archived prices' } },
      { value: 'API REST', label: { fr: 'Données publiques du jeu', en: 'Public game data' } },
      { value: 'Python + JS', label: { fr: 'Moteur + Dashboard web', en: 'Engine + Web UI' } },
      { value: 'Tri', label: { fr: 'Par écart de prix', en: 'By price gap' } },
    ],
    tags: ['Python', 'JavaScript', 'API REST', 'Data Mining', 'Algorithmique', 'Apps Script'],
    tradeoffs: [
      {
        decision: {
          fr: 'Faire les calculs en Python et garder une page web légère pour l’affichage.',
          en: 'Do the maths in Python and keep a light web page for display.',
        },
        outcome: {
          fr: 'Les milliers d’objets du marché se parcourent sans ralentir la page.',
          en: 'Thousands of market items can be browsed without slowing the page.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Relevé des prix et calcul des marges.', en: 'Price collection and margin calculation.' },
        bullets: {
          fr: [
            'Relevés réguliers par l’API, archivés en JSON, puis tri par marge.',
          ],
          en: [
            'Regular readings through the API, archived as JSON, then sorted by margin.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Contrôle sur 126 jours de prix réels.', en: 'Checked against 126 days of real prices.' },
        bullets: {
          fr: [
            'Comparaison des opportunités signalées avec l’évolution réelle des prix.',
          ],
          en: [
            'Flagged opportunities compared with how prices actually moved.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'PIPELINE DATA ARBITRAGE · API BAZAAR JSON → MOTEUR PYTHON → DASHBOARD CHART.JS', en: 'ARBITRAGE DATA PIPELINE · BAZAAR JSON API → PYTHON ENGINE → CHART.JS UI' },
      nodes: [
        {
          id: 'api',
          eyebrow: 'FLUX EXTERNE',
          title: { fr: 'API REST Bazaar', en: 'Bazaar REST API' },
          spec: 'JSON Temps Réel',
          inspector: {
            fr: 'Extraction continue des carnets d’ordres achat/vente et volumes sur plusieurs milliers d’actifs virtuels.',
            en: 'Continuous polling of live buy/sell order books and volumes across thousands of market items.',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'archive',
          eyebrow: 'HISTORIQUE',
          title: { fr: 'Archive 126 Jours', en: '126-Day Archive' },
          spec: 'Snapshots JSON/jour',
          inspector: {
            fr: 'Série temporelle archivée sur 126 jours permettant le calcul de moyennes glissantes et la détection d’anomalies de prix.',
            en: '126-day historical snapshot dataset enabling rolling baselines and price-anomaly detection.',
          },
          layer: 'hardware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'engine',
          eyebrow: 'MOTEUR PYTHON',
          title: { fr: 'Tri & Marges Flip', en: 'Flip Margin Engine' },
          spec: 'definitions.py · ROI',
          inspector: {
            fr: 'Calcule les écarts entre achat et revente, le coût de fabrication des objets et classe le tout par volume échangé.',
            en: 'Computes gaps between buying and selling, crafting costs, and ranks everything by traded volume.',
          },
          layer: 'firmware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'ui',
          eyebrow: 'VISUALISATION',
          title: { fr: 'Dashboard Web JS', en: 'Local Web Dashboard' },
          spec: 'Chart.js + Apps Script',
          inspector: {
            fr: 'Interface locale légère alimentée en JSON/JS avec courbes d’évolution et suivi automatisé Google Sheets.',
            en: 'Lightweight local Chart.js dashboard paired with automated Google Apps Script margin sheets.',
          },
          layer: 'software',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'api', to: 'archive', label: 'JSON Feed' },
        { from: 'archive', to: 'engine', label: '126d Series', tone: 'copper' },
        { from: 'engine', to: 'ui', label: 'Top Spreads' },
      ],
    },
    gallery: [
      { src: '/media/market-hypixel.webp', caption: { fr: 'Interface locale d’analyse des spreads d’arbitrage et courbes historiques', en: 'Local arbitrage spread analyzer and historical price curves' } },
    ],
    reflection: {
      fr: "C'est avec ce projet que j'ai appris à manipuler un gros volume de données et à construire une page pour les rendre lisibles.",
      en: 'This project is where I learned to handle a large volume of data and to build a page that makes it readable.',
    },
  },
];

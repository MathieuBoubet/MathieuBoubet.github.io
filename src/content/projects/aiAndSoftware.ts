import type { ProjectEntry } from './schema';

export const aiAndSoftwareProjects: ProjectEntry[] = [
  {
    slug: 'digitalexpress-plateforme-ia',
    title: {
      fr: 'DigitalExpress — Plateforme Web Full-Stack & Assistant IA (.NET 10)',
      en: 'DigitalExpress — Full-Stack Web Platform & AI Assistant (.NET 10)',
    },
    subtitle: {
      fr: 'Entreprise Individuelle · Clean Architecture, Blazor Server, Stripe & Gemini SSE',
      en: 'Independent Venture · Clean Architecture, Blazor Server, Stripe & Gemini SSE',
    },
    pole: 'ai-software',
    origin: 'ENTREPRISE',
    period: 'Août — Déc 2026',
    isFlagship: true,
    cover: '/media/digitalexpress-editor.webp',
    accentHex: '#10B981',
    modelKind: 'cloud-fullstack',
    stageLabel: '.NET 10 BLAZOR · 2 996 TESTS · GEMINI SSE RGPD',
    summary: {
      fr: "Conception et livraison via mon entreprise DigitalExpress d'un portail national complet (487 praticiens) en .NET 10 / C# / Blazor Server : migration legacy Access → SQL Server, paiements Stripe fractionnés, éditeur de blocs, assistant back-office IA Gemini SSE RGPD-safe et 2 996 tests automatisés verts.",
      en: 'Architected and delivered via my company DigitalExpress a full national portal (487 practitioners) in .NET 10 / C# / Blazor Server: legacy Access-to-SQL Server migration, installment Stripe payments, rich block editor, GDPR-safe Gemini SSE back-office AI assistant, and 2,996 passing automated tests.',
    },
    context: {
      fr: "Projet phare de mon entreprise individuelle DigitalExpress (dédiée à la création de sites web et d'applications métier). Refonte intégrale (Front-Office public, Espace Adhérent, Back-Office admin) pour une organisation nationale professionnelle de santé (487 praticiens, 31 institutions, client anonymisé par confidentialité) avec un niveau d'exigence sécurité et tests industriels : 0 erreur de build, 0 vulnérabilité NuGet, 2 996 tests xUnit verts.",
      en: 'Flagship delivery of my independent web venture DigitalExpress. Complete end-to-end rebuild (Public Portal, Member Portal, Admin Back-Office) for a national healthcare professional organization (487 practitioners, anonymized for client confidentiality) built with industrial QA rigor: 0 build warnings, 0 vulnerable packages, and 2,996 passing xUnit tests.',
    },
    kpis: [
      { value: '2 996', label: { fr: 'Tests automatisés verts', en: 'Passing Automated Tests' } },
      { value: '.NET 10', label: { fr: 'C# · Blazor Clean Arch', en: 'C# · Blazor Clean Arch' } },
      { value: '487', label: { fr: 'Praticiens & carte Leaflet', en: 'Practitioners & Map' } },
      { value: '0 Vuln.', label: { fr: 'Audit sécurité & RGPD', en: 'Security & GDPR Audit' } },
    ],
    tags: ['.NET 10 / C#', 'Blazor Server', 'SQL Server', 'Gemini SSE IA', 'Stripe', 'xUnit (2 996 tests)'],
    tradeoffs: [
      {
        decision: {
          fr: 'Client C# Gemini streaming SSE sur mesure avec chaîne de repli multi-modèles et masquage strict des PII avant tout envoi API.',
          en: 'Custom C# Gemini SSE streaming client with multi-model fallback chain and strict PII redaction before API calls.',
        },
        outcome: {
          fr: 'Résilience face aux quotas/pannes de modèles, conformité RGPD Art. 28 stricte et couverture anti-dérive du guide back-office par tests unitaires.',
          en: 'Resilient against model rate limits, strict GDPR compliance, and unit-tested protection against back-office guide drift.',
        },
      },
      {
        decision: {
          fr: 'Durcissement sécurité complet : bcrypt temps constant, validation octets magiques, 20 sondes anti-XSS, empreinte de session et HSTS.',
          en: 'Full security hardening: constant-time bcrypt, magic-byte file checks, 20 XSS probe tests, session fingerprinting, and HSTS.',
        },
        outcome: {
          fr: 'Aucune vulnérabilité connue sur toute la chaîne, paiements Stripe idempotents et migration propre des historiques Access (.mdb).',
          en: 'Zero known vulnerabilities across dependencies, idempotent Stripe billing, and clean migration from legacy Access (.mdb).',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Clean Architecture 5 couches (.NET 10) et migration de données legacy.', en: '5-layer Clean Architecture (.NET 10) and legacy data migration.' },
        bullets: {
          fr: ['Découplage strict Domain → Infrastructure → Application → Web + Tests (SQLite in-memory).', 'Annuaire géocodé Leaflet, mini-sites SEO à blocs riches, e-boutique et Stripe fractionné.'],
          en: ['Strict Domain → Infrastructure → Application → Web + xUnit isolation.', 'Geocoded Leaflet directory, rich block-editor mini-sites, e-shop, and Stripe installments.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: '2 996 tests automatisés (fonctionnels, sécurité XSS, architecture).', en: '2,996 automated tests (functional, XSS probes, architecture).' },
        bullets: {
          fr: ['Audit complet : 0 erreur, 0 warning de compilation et 0 dépendance vulnérable.', 'Tests unitaires vérifiant l’absence de PII dans l’outil d’audit IA chercher_journal.'],
          en: ['Full audit: 0 build warnings and 0 vulnerable NuGet packages.', 'Automated tests enforcing zero PII leakage inside the AI log-audit tool.'],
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
          spec: '2 996 Tests xUnit',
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
            fr: 'Chaîne de repli multi-modèles avec cooldown adaptatif, triage d’alertes serveur et masquage RGPD strict avant tout appel externe.',
            en: 'Multi-model fallback chain with adaptive cooldown, server alert triage, and strict GDPR PII redaction.',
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
      { src: '/media/digitalexpress-editor.webp', caption: { fr: 'Éditeur de blocs riches conçu sur mesure dans le portail DigitalExpress', en: 'Custom rich block editor built inside the DigitalExpress portal' } },
      { src: '/media/logo-digitalexpress.webp', caption: { fr: 'Identité DigitalExpress — Entreprise dédiée au développement web & IA', en: 'DigitalExpress identity — Independent Web & AI Engineering Venture' } },
    ],
  },
  {
    slug: 'maif-pipeline-ia-video',
    title: { fr: 'DU IA × MAIF — Pipeline Vidéo Multi-Modèles de Sinistres', en: 'AI Diploma × MAIF — Multi-Model Insurance Video Pipeline' },
    subtitle: { fr: 'Use Case Industriel MAIF · OpenCV, CLIP Zero-Shot (-98,48 %), YOLOv8m & Gemma 4 VLM', en: 'MAIF Industrial Use Case · OpenCV, Zero-Shot CLIP (-98.48%), YOLOv8m & Gemma 4 VLM' },
    pole: 'ai-software',
    origin: 'DU_IA',
    period: 'Juin 2026',
    isFlagship: true,
    cover: '/media/maif-yolo.webp',
    accentHex: '#10B981',
    modelKind: 'ai-vision',
    stageLabel: 'OPENCV + CLIP -98.48% · YOLOV8M · GEMMA 4 VLM',
    summary: {
      fr: "Conception d'un module d'extraction intelligente de keyframes (OpenCV + CLIP Zero-Shot) réduisant de 98,48 % le volume vidéo sur CPU (11 640 → 174 images, 11,8 ms/frame) en amont d'un pipeline complet CNN + YOLOv8m + VLM local Gemma 4 pour l'assureur MAIF.",
      en: 'Engineered an intelligent keyframe extractor (OpenCV + Zero-Shot CLIP) slashing video volume by 98.48% on CPU (11,640 → 174 frames, 11.8 ms/frame) feeding a CNN + YOLOv8m + local Gemma 4 VLM claims pipeline for MAIF.',
    },
    context: {
      fr: "Projet final industriel du DU Intelligence Artificielle (Université de Bordeaux, partenaire MAIF — Équipe ALPHA). Sur 13 vidéos réelles de sinistres (388 s à 30 FPS = 11 640 frames), j'ai conçu l'étage critique d'entrée : échantillonnage 1 FPS, filtrage d'exposition, netteté par variance du Laplacien sur fenêtre glissante de 2 s, déduplication perceptuelle 64×64 et pré-classification CLIP Zero-Shot alimentant les modèles spécialisés aval.",
      en: 'Final industrial use case of the University AI Diploma (University of Bordeaux × MAIF — Team ALPHA). On 13 real claims videos (388 s @ 30 FPS = 11,640 frames), I built the ingestion stage: 1 FPS sampling, exposure filtering, 2 s sliding-window Laplacian sharpness selection, 64×64 perceptual deduplication, and Zero-Shot CLIP pre-classification feeding downstream CNN, YOLO, and local VLM stages.',
    },
    kpis: [
      { value: '-98,48 %', label: { fr: 'Réduction volume vidéo', en: 'Video Volume Reduction' } },
      { value: '11,8 ms', label: { fr: 'Décodage CPU / frame', en: 'CPU Decode / Frame' } },
      { value: '100 %', label: { fr: 'Précision auto extérieure', en: 'Exterior Car Precision' } },
      { value: '0,72 F1', label: { fr: 'Zero-shot dégâts eaux', en: 'Zero-Shot Water F1' } },
    ],
    tags: ['OpenCV', 'CLIP Zero-Shot', 'YOLOv8m', 'PyTorch CNN', 'Gemma 4 VLM', 'Python Web'],
    tradeoffs: [
      {
        decision: {
          fr: 'Filtrage multi-étages sur CPU (Laplacien + hash perceptuel 64×64 + CLIP Zero-Shot) avant d’invoquer YOLOv8m et Gemma 4 VLM.',
          en: 'Multi-stage CPU filtering (Laplacian + 64×64 perceptual dedup + Zero-Shot CLIP) ahead of YOLOv8m and Gemma 4 VLM.',
        },
        outcome: {
          fr: 'Rend l’exécution locale envisageable sans GPU serveur coûteux (~4 Go RAM pour Gemma 4 sur 6 keyframes retenues) tout en corrigeant le biais « habitacle fermé » (100 % auto extérieure).',
          en: 'Enables fully local execution (~4 GB RAM for Gemma 4 on 6 selected keyframes) while fixing closed-cabin bias (100% exterior vehicle accuracy).',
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
        summary: { fr: 'Évaluation chiffrée sur 13 vidéos réelles MAIF (11 640 frames).', en: 'Quantitative benchmark across 13 real MAIF videos (11,640 frames).' },
        bullets: {
          fr: ['11 640 → 174 keyframes (~240 Ko/JPEG), 11,8 ms/frame CPU, 100 % classification auto extérieure, F1 0,72 dégâts des eaux.'],
          en: ['11,640 → 174 keyframes (~240 KB/JPEG), 11.8 ms/frame CPU, 100% exterior auto accuracy, 0.72 water-damage F1.'],
        },
      },
    ],
    diagram: {
      width: 780,
      height: 210,
      subtitle: { fr: 'PIPELINE IA SINISTRES MAIF · 11 640 FRAMES → RAPPORT EXPERTISE', en: 'MAIF CLAIMS AI PIPELINE · 11,640 FRAMES → EXPERT REPORT' },
      nodes: [
        {
          id: 'extract',
          eyebrow: 'MODULE MATHIEU',
          title: { fr: 'OpenCV + CLIP Zero-Shot', en: 'OpenCV + Zero-Shot CLIP' },
          spec: '-98.48% · 11.8 ms CPU',
          inspector: {
            fr: 'Échantillonnage 1 FPS, variance du Laplacien (fenêtre 2 s), déduplication 64×64 et routage CLIP (11 640 → 174 keyframes).',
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
          spec: '7 000 img · 93–99%',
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
          spec: '5 000+ images annotées',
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
      { src: '/media/maif-extraction.webp', caption: { fr: 'Taux de réduction d’extraction par vidéo (-98,48 % global)', en: 'Per-video frame reduction rates (-98.48% overall)' } },
      { src: '/media/maif-f1.webp', caption: { fr: 'Scores F1 en classification Zero-Shot CLIP sur les catégories de sinistres', en: 'Zero-Shot CLIP F1 scores across claim damage categories' } },
      { src: '/media/maif-car-result.webp', caption: { fr: 'Exemple d’analyse visuelle sur sinistre automobile', en: 'Sample visual analysis on an automotive claim' } },
    ],
  },
  {
    slug: 'mille-sabords-vision-rl',
    title: { fr: 'DU IA « Mille Sabords » — Vision YOLO/SAM, CNN & Deep RL', en: 'AI Diploma "Mille Sabords" — YOLO/SAM Vision, CNN & Deep RL' },
    subtitle: { fr: 'Projet DU IA · Dataset Synthétique SAM (1 000 scènes), Imitation Learning & DQN/MPPO', en: 'AI Diploma Project · SAM Synthetic Dataset (1,000 scenes), Imitation Learning & DQN/MPPO' },
    pole: 'ai-software',
    origin: 'DU_IA',
    period: 'Mars — Avr 2026',
    cover: '/media/ia-snake-2048.webp',
    accentHex: '#10B981',
    modelKind: 'ai-vision',
    stageLabel: 'YOLO + SAM (1 000 SCÈNES) · PYTORCH CNN · DQN / MPPO',
    summary: {
      fr: "Pipeline IA complet en 5 volets pour percevoir et jouer au jeu de dés Mille Sabords : benchmark YOLOv11n/v8s, génération de 1 000 scènes synthétiques via SAM, CNN PyTorch (CounterCNN/SENet), Imitation Learning sur vidéos humaines et agents Deep RL (DQN / MPPO).",
      en: '5-stage AI pipeline perceiving and playing the Mille Sabords dice game: YOLOv11n/v8s benchmark, 1,000 synthetic scenes generated with SAM, PyTorch CNNs (CounterCNN/SENet), human Imitation Learning, and DQN/MPPO Deep RL agents.',
    },
    context: {
      fr: "Projet de fin de semestre du DU IA (Université de Bordeaux, équipe de 3). Comment passer d'un petit jeu de 113 images réelles annotées sous Label Studio à une perception temps réel webcam robuste et à une prise de décision stratégique autonome ? En combinant segmentation SAM pour synthétiser 1 000 plateaux, réseaux de substitution CNN et entraînement par renforcement DQN/MPPO.",
      en: 'End-of-semester AI Diploma capstone (team of 3). Solved the scarcity of 113 real Label Studio images by pairing SAM segmentation to synthesize 1,000 training boards, benchmarking CNN classifiers, and training both Imitation Learning and DQN/MPPO Deep RL policies.',
    },
    kpis: [
      { value: '1 000', label: { fr: 'Scènes synthétiques SAM', en: 'SAM Synthetic Scenes' } },
      { value: '5 Volets', label: { fr: 'YOLO · SAM · CNN · IL · RL', en: 'YOLO · SAM · CNN · IL · RL' } },
      { value: 'DQN / MPPO', label: { fr: 'Agents Deep RL autonomes', en: 'Autonomous Deep RL' } },
      { value: 'Temps réel', label: { fr: 'Inférence webcam YOLOv8s', en: 'Live Webcam YOLOv8s' } },
    ],
    tags: ['YOLOv11n / v8s', 'Segment Anything (SAM)', 'PyTorch CNN', 'Imitation Learning', 'DQN / MPPO', 'Label Studio'],
    tradeoffs: [
      {
        decision: {
          fr: 'Pipeline hybride YOLO + SAM générant automatiquement 1 000 plateaux synthétiques 640×640 à partir de 113 photos réelles.',
          en: 'Hybrid YOLO + SAM generator synthesizing 1,000 labeled 640×640 boards from just 113 real photographs.',
        },
        outcome: {
          fr: 'Multiplie par 9 le volume d’entraînement sans annotation manuelle supplémentaire et fiabilise la détection temps réel sur webcam.',
          en: '9× training dataset expansion with zero extra manual labeling, unlocking stable real-time webcam inference.',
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
        summary: { fr: 'Benchmark comparatif YOLOv11n vs YOLOv8s et validation vidéo.', en: 'Comparative YOLOv11n vs YOLOv8s benchmark and video tracking.' },
        bullets: {
          fr: ['Comparaison rigoureuse détection vs crop-then-classify et validation sur flux vidéo réel.'],
          en: ['Benchmarked detector vs crop-then-classify architectures on live video feeds.'],
        },
      },
    ],
  },
  {
    slug: 'saas-solvia',
    title: { fr: 'Solvia — Plateforme SaaS d’Acquisition Immobilière', en: 'Solvia — Real Estate Lead-Gen SaaS Platform' },
    subtitle: { fr: 'Production Réelle · FastAPI, Supabase, VPS OVH & Extension Chrome', en: 'Live Production · FastAPI, Supabase, OVH VPS & Chrome Extension' },
    pole: 'ai-software',
    origin: 'ENTREPRISE',
    period: '2025 — 2026',
    cover: '/media/saas-solvia.webp',
    accentHex: '#D97706',
    modelKind: 'cloud-fullstack',
    stageLabel: 'FASTAPI · SUPABASE · OVH VPS · CHROME EXT.',
    summary: {
      fr: "Plateforme SaaS complète conçue pour des professionnels de l'immobilier : backend asynchrone Python FastAPI + SQLModel déployé sous systemd sur VPS OVH, Supabase Auth/PostgreSQL, orchestration Lobstr.io, OpenAI, Gmail API, Stripe et extension Chrome dédiée.",
      en: 'Production SaaS platform built for real estate professionals: asynchronous Python FastAPI + SQLModel backend deployed via systemd on OVH VPS, Supabase Auth/PostgreSQL, Lobstr.io orchestration, OpenAI, Gmail API, Stripe billing, and a dedicated Chrome extension.',
    },
    context: {
      fr: "Développé en conditions réelles d'entreprise avec gestion de clients, sécurité et disponibilité. J'ai migré une orchestration fragile (n8n) vers un véritable backend Python FastAPI + APScheduler robuste, doté d'un gestionnaire de quotas multi-utilisateurs (bi-crawler) et d'un tableau de bord React/Shadcn UI.",
      en: 'Built in live corporate production with client SLAs, security, and billing ownership. Migrated brittle automation workflows into a resilient Python FastAPI + APScheduler backend with multi-tenant crawler quota management and a React/Shadcn analytics dashboard.',
    },
    kpis: [
      { value: 'FastAPI', label: { fr: 'Backend Python systemd', en: 'Systemd Python API' } },
      { value: 'OVH VPS', label: { fr: 'Production Linux + Nginx', en: 'Linux + Nginx Prod' } },
      { value: 'Chrome Ext.', label: { fr: 'Capture terrain dédiée', en: 'Companion Extension' } },
      { value: 'Full Pipeline', label: { fr: 'Auth · Stripe · IA · Mail', en: 'Auth · Stripe · AI · Mail' } },
    ],
    tags: ['Python FastAPI', 'SQLModel', 'Supabase', 'React TypeScript', 'VPS OVH / Nginx', 'Extension Chrome'],
    tradeoffs: [
      {
        decision: {
          fr: 'Migration hors n8n vers un service Python FastAPI + APScheduler supervisé par systemd et Nginx sur VPS OVH.',
          en: 'Migrated off n8n to a systemd-managed Python FastAPI + APScheduler backend behind Nginx on OVH VPS.',
        },
        outcome: {
          fr: 'Fiabilité production, gestion déterministe des quotas Lobstr.io (2 utilisateurs/clé) et traçabilité complète des erreurs.',
          en: 'Production reliability, deterministic Lobstr.io crawler quota balancing, and full observability.',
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
        summary: { fr: 'Résilience anti-blocage, webhooks Stripe et passation documentée.', en: 'Anti-block resilience, Stripe webhooks, and handover docs.' },
        bullets: {
          fr: ['Validation des flux temps réel, sécurité des sessions Supabase et documentation complète de déploiement OVH.'],
          en: ['Validated live conversion telemetry, Supabase session security, and full OVH deployment runbooks.'],
        },
      },
    ],
    gallery: [
      { src: '/media/saas-solvia.webp', caption: { fr: 'Interface analytique de suivi des campagnes d’acquisition Solvia', en: 'Solvia acquisition campaign analytics dashboard' } },
      { src: '/media/logo-solvia.webp', caption: { fr: 'Identité visuelle de la plateforme Solvia', en: 'Solvia platform visual identity' } },
    ],
    reflection: {
      fr: "Développement pour une véritable entité d'entreprise. Apprentissage intensif de la gestion de crise, de la relation client et de la priorisation critique des bugs. Prise de responsabilité maximale (sécurité logicielle, cadre légal) avec une résolution autonome des problèmes. Implémentation d'un pipeline complet : API, base de données, authentification, gestion des sessions et paiements sécurisés.",
      en: "Development for a real corporate entity. Intensive learning in crisis management, customer relations, and critical bug prioritization. Maximum assumption of responsibility (software security, legal framework) with autonomous problem resolution. Implementation of a complete pipeline: API, database, authentication, session management, and secure payments.",
    },
  },
  {
    slug: 'agents-autonomes-ia',
    title: { fr: 'Agents Autonomes IA — Snake & 2048', en: 'Autonomous AI Agents — Snake & 2048' },
    subtitle: { fr: 'DU IA · Q-Learning, Heuristiques & Pathfinding en Python', en: 'AI Diploma · Python Q-Learning, Heuristics & Pathfinding' },
    pole: 'ai-software',
    origin: 'DU_IA',
    period: 'DU IA · 2025',
    cover: '/media/ia-snake-2048.webp',
    accentHex: '#10B981',
    modelKind: 'ai-vision',
    stageLabel: 'PYTHON · Q-LEARNING · PATHFINDING',
    summary: {
      fr: "Banc d'expérimentation algorithmique en Python concevant des agents autonomes (Q-Learning, recherche de chemin et heuristiques) capables d'optimiser les scores sur Snake et 2048.",
      en: 'Python algorithmic testbed building autonomous Q-Learning, pathfinding, and heuristic agents maximizing scores in Snake and 2048.',
    },
    context: {
      fr: "Première mise en application directe des concepts théoriques du Diplôme Universitaire en Intelligence Artificielle : modélisation d'environnements discrets contraints, fonctions de récompense et comparaison de politiques d'exploration.",
      en: 'Direct hands-on implementation of University AI Diploma theory: constrained discrete environment modeling, reward shaping, and exploration policy benchmarking.',
    },
    kpis: [
      { value: 'Python', label: { fr: 'Environnements sur mesure', en: 'Custom Environments' } },
      { value: 'Q-Learning', label: { fr: 'Apprentissage autonome', en: 'Autonomous Policy' } },
      { value: '2 Jeux', label: { fr: 'Snake & 2048', en: 'Snake & 2048' } },
      { value: 'Temps réel', label: { fr: 'Décision optimisée', en: 'Low-Latency Decisions' } },
    ],
    tags: ['Python', 'Q-Learning', 'Pathfinding', 'Reinforcement Learning', 'Algorithmique'],
    tradeoffs: [
      {
        decision: {
          fr: 'Modélisation découplée grille/moteur permettant de comparer rapidement pathfinding déterministe et Q-Learning.',
          en: 'Decoupled grid/engine design enabling rapid A/B benchmarking between pathfinding and Q-Learning.',
        },
        outcome: {
          fr: 'Progression mesurable du score maximal et compréhension fine du compromis exploration / exploitation.',
          en: 'Measurable score progression and clear intuition around exploration/exploitation trade-offs.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Modélisation des environnements et politiques décisionnelles.', en: 'Environment modeling and decision policies.' },
        bullets: {
          fr: ['Grilles, collisions et algorithmes décisionnels (Q-Learning / Pathfinding) en Python.'],
          en: ['Grids, collision physics, and Python Q-Learning / Pathfinding policies.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Benchmark taux de victoire, score maximal et temps de calcul.', en: 'Win-rate, max-score, and compute-latency evaluation.' },
        bullets: {
          fr: ['Analyse statistique des performances et optimisation de la latence décisionnelle.'],
          en: ['Statistical benchmarking of agent policies and decision-time tuning.'],
        },
      },
    ],
    reflection: {
      fr: "Environnement de test expérimental pour éprouver différents modèles d'entraînement et architectures d'IA. Mise en application concrète et directe des concepts théoriques étudiés lors du Diplôme Universitaire en Intelligence Artificielle.",
      en: "Experimental test environment to trial different training models and AI architectures. Concrete and direct application of theoretical concepts studied during the University Diploma in Artificial Intelligence.",
    },
  },
  {
    slug: 'analyseur-marche-hypixel',
    title: { fr: 'Analyseur de Marché Temps Réel (Arbitrage API)', en: 'Real-Time Market Analyzer (API Arbitrage)' },
    subtitle: { fr: 'Projet Personnel · Flux JSON Massifs, 126 Jours d’Historique & Dashboard', en: 'Personal Project · High-Frequency JSON Streams, 126-Day History & Dashboard' },
    pole: 'ai-software',
    origin: 'PERSO',
    period: 'Projet Personnel',
    cover: '/media/market-hypixel.webp',
    accentHex: '#D97706',
    modelKind: 'cloud-fullstack',
    stageLabel: 'PYTHON + JS · 126 DAYS SNAPSHOTS · LIVE ARBITRAGE',
    summary: {
      fr: "Application Python/JavaScript scrutant en direct l'économie d'un jeu multijoueur massif (API REST Bazaar, 126 jours d'historique archivés) pour détecter automatiquement les anomalies de prix et calculer les marges d'arbitrage en temps réel.",
      en: 'Python/JavaScript application scanning a live massively multiplayer game economy (Bazaar REST API, 126 days of snapshots archived) to flag price anomalies and calculate arbitrage margins in real time.',
    },
    context: {
      fr: "Mon premier grand projet 100 % logiciel exploitant des données externes volumineuses via API REST. Il comprend un moteur de calcul Python (definitions.py, calculs/, benef/), une interface web locale de visualisation (data_flip.js) et un pipeline Google Apps Script automatisant le suivi des marges.",
      en: 'My first large 100% software build processing high-volume external REST API streams. Includes a Python computation engine, local web visualization dashboard, 126 days of archived Bazaar JSON snapshots, and Google Apps Script tracking.',
    },
    kpis: [
      { value: '126 Jours', label: { fr: 'Snapshots JSON archivés', en: 'Archived JSON Snapshots' } },
      { value: 'Temps Réel', label: { fr: 'Flux REST asynchrone', en: 'Async REST Streams' } },
      { value: 'Python + JS', label: { fr: 'Moteur + Dashboard web', en: 'Engine + Web UI' } },
      { value: 'Auto-Tri', label: { fr: 'Détection d’anomalies', en: 'Anomaly Scoring' } },
    ],
    tags: ['Python', 'JavaScript', 'API REST', 'Data Mining', 'Algorithmique', 'Apps Script'],
    tradeoffs: [
      {
        decision: {
          fr: 'Séparation entre le moteur de calcul/filtrage Python et l’interface web locale légère d’affichage des spreads.',
          en: 'Decoupled Python calculation/filtering engine from the lightweight local web spread viewer.',
        },
        outcome: {
          fr: 'Identification instantanée des écarts d’achat/revente sur des milliers d’objets sans ralentir l’interface.',
          en: 'Instant detection of buy/sell spreads across thousands of items with crisp UI responsiveness.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Traitement haute fréquence de flux JSON et calcul de marges.', en: 'High-frequency JSON stream parsing and margin modeling.' },
        bullets: {
          fr: ['Requêtes asynchrones massives sur API REST et tri algorithmique des opportunités d’arbitrage.'],
          en: ['Massive asynchronous REST polling and algorithmic ranking of arbitrage opportunities.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Validation sur 126 jours de données réelles de marché.', en: 'Validated across 126 days of real market data.' },
        bullets: {
          fr: ['Vérification de la pertinence des alertes et robustesse face aux volumes de données entrants.'],
          en: ['Verified alert accuracy and pipeline stability against incoming stream volume.'],
        },
      },
    ],
    reflection: {
      fr: "Premier développement 100% logiciel exploitant des données externes via API pour générer un avantage concurrentiel (trading en jeu). Bien que parti d'un socle de compétences limité en informatique pure, ce projet m'a forcé à assimiler des concepts avancés (Big Data, tri algorithmique) et à concevoir une interface de visualisation de données hébergée localement.",
      en: "First 100% software development exploiting external data via API to generate a competitive advantage (in-game trading). Although starting from a limited foundation in pure computing, this project forced me to assimilate advanced concepts (Big Data, algorithmic sorting) and to design a locally hosted data visualization interface.",
    },
  },
];

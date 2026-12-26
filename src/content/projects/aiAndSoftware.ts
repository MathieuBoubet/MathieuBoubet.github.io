import type { ProjectEntry } from './schema';

export const aiAndSoftwareProjects: ProjectEntry[] = [
  {
    slug: 'digitalexpress-plateforme-ia',
    title: {
      fr: 'ROF — Refonte du site national',
      en: 'ROF — National website rebuild',
    },
    subtitle: {
      fr: 'Mon entreprise, DigitalExpress · Client : Registre des Ostéopathes de France',
      en: 'My business, DigitalExpress · Client: Registre des Ostéopathes de France',
    },
    pole: 'ai-software',
    origin: 'ENTREPRISE',
    period: 'Août — Déc. 2026',
    isFlagship: true,
    cover: '/media/digitalexpress-editor.webp',
    accentHex: '#10B981',
    modelKind: 'cloud-fullstack',
    stageLabel: { fr: 'Le site du ROF', en: 'The ROF website' },
    summary: {
      fr: "J'ai refait le site du Registre des Ostéopathes de France : une carte pour trouver un praticien parmi 487, un espace pour les adhérents, le paiement en ligne et des outils pour l'équipe du registre.",
      en: "I rebuilt the website of the French osteopaths' register: a map to find one of its 487 practitioners, an area for members, online payment and tools for the register's staff.",
    },
    context: {
      fr: "Le site du Registre des Ostéopathes de France reposait encore sur des bases Access. Le registre m'en a confié la refonte, que j'ai menée de bout en bout avec mon entreprise individuelle, DigitalExpress : le devis, les échanges avec le client, le développement, puis la mise en ligne. J'ai repris les anciennes données dans SQL Server et réuni le site public, l'espace adhérent et l'administration dans une seule application Blazor (.NET 10). Elle est couverte par 2 996 tests automatisés, qui la vérifient à chaque modification.",
      en: 'The French osteopaths’ register was still running its website on Access databases. It hired me to rebuild the site, and I carried the contract from start to finish with my own business, DigitalExpress: the quote, the client discussions, the development, then the launch. I moved the old data to SQL Server and brought the public site, the member area and the administration together in a single Blazor application (.NET 10). It is covered by 2,996 automated tests, which check it on every change.',
    },
    kpis: [
      { value: '2 996', label: { fr: 'Tests automatisés', en: 'Automated tests' } },
      { value: '.NET 10', label: { fr: 'C# et Blazor Server', en: 'C# and Blazor Server' } },
      { value: '487', label: { fr: 'Praticiens dans l’annuaire', en: 'Practitioners in the directory' } },
      { value: 'Access → SQL', label: { fr: 'Reprise des anciennes données', en: 'Legacy data moved over' } },
    ],
    tags: [{ fr: '.NET 10 et C#', en: '.NET 10 and C#' }, 'Blazor Server', 'SQL Server', 'Gemini', 'Stripe', 'xUnit (2 996 tests)'],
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
          fr: 'Les tests vérifient ces règles à chaque modification. Et si Stripe signale deux fois le même paiement, il n’est compté qu’une fois.',
          en: 'Tests check these rules on every change. And if Stripe reports the same payment twice, it is only counted once.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'J’ai séparé l’application en couches et repris les données Access.', en: 'I split the application into layers and moved the Access data over.' },
        bullets: {
          fr: [
            'Les règles métier, la base de données et les pages sont séparées, et les tests tournent sur une base en mémoire.',
            'Le site comprend un annuaire sur carte, des mini-sites de praticiens, une boutique et le paiement Stripe en plusieurs fois.',
          ],
          en: [
            'Business rules, database and pages are kept apart, and tests run on an in-memory database.',
            'The site includes a map directory, practitioner mini-sites, a shop and Stripe instalments.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: '2 996 tests : fonctions, sécurité et architecture.', en: '2,996 tests: features, security and architecture.' },
        bullets: {
          fr: [
            'L’application compile sans avertissement et ses dépendances sont contrôlées.',
            'Des tests vérifient que les recherches de l’assistant IA ne contiennent aucune donnée personnelle.',
          ],
          en: [
            'The application builds without warnings and its dependencies are checked.',
            'Tests make sure the AI assistant’s searches contain no personal data.',
          ],
        },
      },
    ],
    diagram: {
      width: 860,
      height: 270,
      subtitle: { fr: 'DES PAGES À LA BASE DE DONNÉES', en: 'FROM THE PAGES TO THE DATABASE' },
      nodes: [
        {
          id: 'blazor',
          eyebrow: 'PAGES',
          title: { fr: 'Site et administration', en: 'Site and administration' },
          spec: { fr: 'Public, adhérents, admin', en: 'Public, members, admin' },
          inspector: {
            fr: 'Tout est réuni dans une seule application : la carte des 487 praticiens, l’éditeur de pages, la boutique et l’administration.',
            en: 'Everything lives in a single application: the map of 487 practitioners, the page editor, the shop and the administration.',
          },
          layer: 'software',
          x: 18,
          y: 86,
          w: 162,
        },
        {
          id: 'app',
          eyebrow: { fr: 'CŒUR', en: 'CORE' },
          title: { fr: 'Règles métier', en: 'Business rules' },
          spec: { fr: '2 996 tests', en: '2,996 tests' },
          inspector: {
            fr: 'Les prix sont calculés côté serveur. Les textes saisis sont nettoyés pour qu’on ne puisse pas y glisser de script, ce que les tests vérifient avec 20 attaques types.',
            en: 'Prices are computed on the server. Submitted text is cleaned so that nobody can slip a script into it, which the tests check with 20 typical attacks.',
          },
          layer: 'firmware',
          x: 236,
          y: 86,
          w: 162,
        },
        {
          id: 'ai',
          eyebrow: { fr: 'ASSISTANT IA', en: 'AI ASSISTANT' },
          title: { fr: 'Assistant Gemini', en: 'Gemini assistant' },
          spec: { fr: 'Sans donnée personnelle', en: 'No personal data' },
          inspector: {
            fr: 'Un modèle de secours prend le relais si le premier ne répond pas. L’assistant trie aussi les alertes du serveur, et les données personnelles sont masquées avant chaque appel.',
            en: 'A fallback model takes over if the first does not answer. The assistant also sorts server alerts, and personal data is masked before every call.',
          },
          layer: 'ai',
          x: 462,
          y: 20,
          w: 166,
          h: 84,
        },
        {
          id: 'sql',
          eyebrow: { fr: 'DONNÉES ET PAIEMENT', en: 'DATA AND PAYMENT' },
          title: { fr: 'SQL Server et Stripe', en: 'SQL Server and Stripe' },
          spec: { fr: 'Reprise des bases Access', en: 'Access data moved over' },
          inspector: {
            fr: 'Les données viennent de l’ancienne base Access. Les messages de Stripe sont signés, et un paiement reçu deux fois n’est compté qu’une fois.',
            en: 'The data comes from the old Access database. Stripe’s messages are signed, and a payment received twice is counted once.',
          },
          layer: 'hardware',
          x: 462,
          y: 164,
          w: 166,
          h: 84,
        },
        {
          id: 'sec',
          eyebrow: 'PROTECTION',
          title: { fr: 'Sécurité', en: 'Security' },
          spec: { fr: 'Fichiers et requêtes', en: 'Files and requests' },
          inspector: {
            fr: 'Le nombre de requêtes est limité, un piège attrape les robots, et le vrai type de chaque fichier envoyé est contrôlé.',
            en: 'The number of requests is limited, a trap catches bots, and the real type of every uploaded file is checked.',
          },
          layer: 'safety',
          x: 688,
          y: 86,
          w: 154,
        },
      ],
      edges: [
        { from: 'blazor', to: 'app', label: { fr: 'Temps réel', en: 'Real time' } },
        { from: 'app', to: 'ai', label: { fr: 'Texte filtré', en: 'Filtered text' }, tone: 'copper' },
        { from: 'app', to: 'sql', label: { fr: 'Données', en: 'Data' } },
        { from: 'ai', to: 'sec', label: { fr: 'Contrôle', en: 'Check' } },
        { from: 'sql', to: 'sec', label: { fr: 'Journaux', en: 'Logs' } },
      ],
    },
    gallery: [
      { src: '/media/digitalexpress-editor.webp', caption: { fr: 'Maquette du choix des blocs dans l’éditeur de pages du ROF', en: 'Mock-up of the block picker in the ROF page editor' } },
      { src: '/media/rof-blocs-texte-image.webp', caption: { fr: 'Maquette du bloc texte et image d’un mini-site de cabinet, sur ordinateur et sur mobile', en: 'Mock-up of the text and image block of a practice mini-site, on desktop and mobile' } },
      { src: '/media/rof-blocs-galerie.webp', caption: { fr: 'Maquette du bloc galerie photo : mosaïque et agrandissement au clic', en: 'Mock-up of the photo gallery block: mosaic and click to enlarge' } },
      { src: '/media/logo-digitalexpress.webp', caption: { fr: 'L’identité visuelle de DigitalExpress, mon entreprise individuelle', en: 'The visual identity of DigitalExpress, my own business' } },
    ],
    reflection: {
      fr: 'Le code n’est qu’une partie d’un contrat. Il faut aussi chiffrer, expliquer et penser aux gens qui utiliseront l’outil tous les jours.',
      en: 'Code is only part of a contract. You also have to quote, explain and think about the people who will use the tool every day.',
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
    myPart: {
      fr: 'le tri des images et le premier classement par CLIP. La suite est le travail de l’équipe.',
      en: 'the frame sorting and the first classification with CLIP. The rest is the team’s work.',
    },
    accentHex: '#10B981',
    modelKind: 'ai-vision',
    stageLabel: { fr: 'Du film au rapport de sinistre', en: 'From video to claim report' },
    summary: {
      fr: "Une vidéo de sinistre contient des centaines d'images presque identiques. J'ai écrit l'étape qui ne garde que les plus utiles : 174 sur 11 640, sans carte graphique, avant l'analyse par des modèles plus lourds.",
      en: 'A claim video holds hundreds of nearly identical frames. I wrote the step that keeps only the useful ones, 174 out of 11,640, without a graphics card, before heavier models analyse them.',
    },
    context: {
      fr: "Dans une vidéo de sinistre, des centaines d'images se ressemblent presque toutes, et un gros modèle n'a pas besoin de les voir toutes. C'est le point de départ de ce cas d'étude autour de la MAIF, traité en équipe pour le projet final du DU Intelligence Artificielle. J'ai écrit le premier tri : sur 13 vidéos (388 secondes), il prend une image par seconde, écarte celles qui sont trop sombres ou trop claires, garde la plus nette de chaque fenêtre de 2 secondes et retire les doublons. CLIP, un modèle qui rapproche images et texte, propose ensuite une catégorie. Il s'en sort bien pour les dégâts des eaux et les accidents corporels, mais très mal pour les accidents de voiture : c'est ce qui justifie les modèles spécialisés qui suivent. L'équipe prend la suite : un CNN distingue maison et voiture, YOLOv8m repère les dégâts et Gemma 4 rédige le rapport en local.",
      en: 'In a claim video, hundreds of frames look almost the same, and a large model does not need to see them all. That was the starting point of this case study about MAIF insurance claims, which we tackled as a team for the final project of the AI diploma. I wrote the first sorting step: over 13 videos (388 seconds), it takes one frame per second, drops those that are too dark or too bright, keeps the sharpest in each 2-second window and removes duplicates. CLIP, a model that matches images with text, then suggests a category. It does well on water damage and bodily injury, but very poorly on car accidents, which is why specialised models come next. The team takes it from there: a CNN tells houses from cars, YOLOv8m locates the damage and Gemma 4 writes the report locally.',
    },
    kpis: [
      { value: '11 640 → 174', label: { fr: 'Images gardées', en: 'Frames kept' } },
      { value: '11,8 ms', label: { fr: 'Par image, sur processeur', en: 'Per frame, on CPU' } },
      { value: '13', label: { fr: 'Vidéos de test', en: 'Test videos' } },
      { value: { fr: '0,11 à 0,72', en: '0.11 to 0.72' }, label: { fr: 'Score F1 de CLIP, selon le sinistre', en: 'CLIP’s F1 score, by type of claim' } },
    ],
    tags: ['OpenCV', 'CLIP', 'YOLOv8m', 'PyTorch', 'Gemma 4', 'Python'],
    tradeoffs: [
      {
        decision: {
          fr: 'Trier d’abord avec des calculs simples (netteté, exposition, doublons), puis seulement appeler les gros modèles.',
          en: 'Sort first with simple computations (sharpness, exposure, duplicates), and only then call the large models.',
        },
        outcome: {
          fr: 'Six images par sinistre suffisent à Gemma 4, qui tient alors dans environ 4 Go de mémoire.',
          en: 'Six frames per claim are enough for Gemma 4, which then fits in about 4 GB of memory.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'J’ai écrit le tri des images et la première classification par CLIP.', en: 'I wrote the frame sorting and the first classification with CLIP.' },
        bullets: {
          fr: [
            'Les images trop sombres ou trop claires sont écartées, la plus nette est gardée, puis les doublons sont retirés.',
            'Une règle évite de prendre l’intérieur d’une voiture pour une pièce.',
          ],
          en: [
            'Frames too dark or too bright are dropped, the sharpest is kept, then duplicates are removed.',
            'A rule avoids mistaking a car interior for a room.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Essai sur 13 vidéos (11 640 images).', en: 'Tested on 13 videos (11,640 frames).' },
        bullets: {
          fr: [
            '174 images gardées sur 11 640, en 11,8 ms par image sur processeur.',
            'CLIP seul est très inégal. Son score F1 (1 = parfait) : dégâts des eaux 0,72, accident corporel 0,67, fissure 0,39, bris de glace 0,33, accident de voiture 0,11.',
          ],
          en: [
            '174 frames kept out of 11,640, at 11.8 ms per frame on CPU.',
            'CLIP alone is very uneven. Its F1 score (1 = perfect): water damage 0.72, bodily injury 0.67, crack 0.39, broken glass 0.33, car accident 0.11.',
          ],
        },
      },
    ],
    diagram: {
      width: 780,
      height: 210,
      subtitle: { fr: 'DE LA VIDÉO AU RAPPORT', en: 'FROM THE VIDEO TO THE REPORT' },
      nodes: [
        {
          id: 'extract',
          eyebrow: { fr: 'MA PARTIE', en: 'MY PART' },
          title: { fr: 'OpenCV et CLIP', en: 'OpenCV and CLIP' },
          spec: { fr: '11,8 ms par image', en: '11.8 ms per frame' },
          inspector: {
            fr: 'C’est l’étape que j’ai écrite. Elle trie les images selon leur netteté et leur exposition, retire les doublons, puis CLIP propose une catégorie. Il reste 174 images sur 11 640.',
            en: 'This is the step I wrote. It sorts frames by sharpness and exposure, removes duplicates, then CLIP suggests a category. 174 frames remain out of 11,640.',
          },
          layer: 'ai',
          x: 20,
          y: 55,
          w: 175,
        },
        {
          id: 'cnn',
          eyebrow: { fr: 'AIGUILLAGE', en: 'ROUTING' },
          title: { fr: 'Maison ou voiture ?', en: 'House or car?' },
          spec: { fr: '7 000 images', en: '7,000 images' },
          inspector: {
            fr: 'Un réseau de neurones décide s’il s’agit d’une maison ou d’une voiture, pour choisir le bon détecteur.',
            en: 'A neural network decides whether it is a house or a car, to pick the right detector.',
          },
          layer: 'software',
          x: 222,
          y: 55,
          w: 162,
        },
        {
          id: 'yolo',
          eyebrow: { fr: 'DÉTECTION', en: 'DETECTION' },
          title: { fr: 'YOLOv8m', en: 'YOLOv8m' },
          spec: { fr: '5 000+ images annotées', en: '5,000+ labelled images' },
          inspector: {
            fr: 'Il encadre les chocs sur la carrosserie et les zones touchées par l’eau.',
            en: 'It draws boxes around bodywork impacts and areas hit by water.',
          },
          layer: 'rf',
          x: 412,
          y: 55,
          w: 162,
        },
        {
          id: 'vlm',
          eyebrow: { fr: 'RAPPORT', en: 'REPORT' },
          title: { fr: 'Gemma 4 en local', en: 'Local Gemma 4' },
          spec: { fr: '~4 Go · 6 images', en: '~4 GB · 6 frames' },
          inspector: {
            fr: 'Il rédige un rapport à partir des 6 meilleures images, sans passer par le cloud.',
            en: 'It writes a report from the 6 best frames, without going through the cloud.',
          },
          layer: 'hardware',
          x: 602,
          y: 55,
          w: 158,
        },
      ],
      edges: [
        { from: 'extract', to: 'cnn', label: { fr: '174 images', en: '174 frames' }, tone: 'copper' },
        { from: 'cnn', to: 'yolo', label: { fr: 'Type de scène', en: 'Scene type' } },
        { from: 'yolo', to: 'vlm', label: { fr: '6 images', en: '6 frames' }, tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/maif-yolo.webp', caption: { fr: 'Objets repérés par YOLOv8m sur les images extraites d’une vidéo', en: 'Objects spotted by YOLOv8m in frames extracted from a video' } },
      { src: '/media/maif-extraction.webp', caption: { fr: 'Part d’images gardées dans chaque vidéo : de 0,79 % à 2,50 %', en: 'Share of frames kept in each video: from 0.79% to 2.50%' } },
      { src: '/media/maif-f1.webp', caption: { fr: 'Scores F1 de CLIP par type de sinistre', en: 'CLIP’s F1 scores by type of claim' } },
      { src: '/media/maif-car-result.webp', caption: { fr: 'Deux dégâts repérés sur une voiture accidentée : le capot et le pare-chocs avant', en: 'Two areas of damage spotted on a crashed car: the bonnet and the front bumper' } },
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
    team: {
      fr: 'trois étudiants.',
      en: 'three students.',
    },
    accentHex: '#10B981',
    modelKind: 'pirate-dice',
    stageLabel: { fr: 'La webcam et les dés', en: 'The webcam and the dice' },
    summary: {
      fr: 'Une webcam filme les huit dés du jeu de pirates Mille Sabords ; un modèle reconnaît chaque face en direct et un agent choisit quels dés relancer.',
      en: 'A webcam films the eight dice of the pirate game Mille Sabords; a model recognises each face live and an agent decides which dice to roll again.',
    },
    context: {
      fr: "Dans le jeu de pirates Mille Sabords, on lance huit dés, puis on choisit lesquels relancer en évitant de tomber sur trois têtes de mort. Nous avons voulu confier ces deux tâches à une IA : lire les dés à la webcam, puis décider. C'était un projet de semestre du DU IA, mené à trois. Nous n'avions que 113 photos annotées, trop peu pour entraîner un détecteur fiable. Nous avons donc découpé les dés avec SAM, un modèle qui détoure les objets, et composé 1 000 plateaux artificiels, déjà annotés. Ensuite, nous avons comparé plusieurs modèles de vision et deux façons d'apprendre à jouer : imiter des parties humaines, ou s'entraîner seul (DQN et MPPO).",
      en: 'In the pirate game Mille Sabords, you roll eight dice, then choose which ones to roll again while avoiding three skulls. We wanted to hand both jobs to an AI: reading the dice through a webcam, then deciding. It was a semester project for the AI diploma, done by a team of three. We had only 113 labelled photos, too few to train a reliable detector. So we cut out the dice with SAM, a model that outlines objects, and composed 1,000 artificial boards, already labelled. We then compared several vision models and two ways of learning to play: imitating human games, or training alone (DQN and MPPO).',
    },
    kpis: [
      { value: '113 → 1 000', label: { fr: 'Images d’entraînement', en: 'Training images' } },
      { value: '6 faces', label: { fr: 'Reconnues en direct', en: 'Recognised live' } },
      { value: 'DQN / MPPO', label: { fr: 'Agents entraînés à jouer', en: 'Agents trained to play' } },
      { value: 'YOLOv8s', label: { fr: 'Détection sur webcam', en: 'Webcam detection' } },
    ],
    tags: [{ fr: 'YOLOv11n et v8s', en: 'YOLOv11n and v8s' }, 'SAM', 'PyTorch', 'Imitation', { fr: 'DQN et MPPO', en: 'DQN and MPPO' }, 'Label Studio'],
    tradeoffs: [
      {
        decision: {
          fr: 'Fabriquer 1 000 plateaux de 640 × 640 à partir de 113 vraies photos.',
          en: 'Build 1,000 boards of 640 × 640 from 113 real photos.',
        },
        outcome: {
          fr: 'Nous avons obtenu environ neuf fois plus d’images, sans annoter une photo de plus.',
          en: 'We ended up with about nine times more images, without labelling a single extra photo.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Des images fabriquées jusqu’à l’agent qui joue.', en: 'From made-up images to the agent that plays.' },
        bullets: {
          fr: [
            'Nous avons écrit le générateur d’images (YOLO et SAM), les réseaux CounterCNN et SENet, puis l’environnement où s’entraînent les agents DQN et MPPO.',
            'Une autre méthode apprend en imitant des décisions humaines (70 époques).',
          ],
          en: [
            'We wrote the image generator (YOLO and SAM), the CounterCNN and SENet networks, then the environment where the DQN and MPPO agents train.',
            'Another method learns by imitating human decisions (70 epochs).',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'YOLOv11n et YOLOv8s comparés, puis essayés sur vidéo.', en: 'YOLOv11n and YOLOv8s compared, then tried on video.' },
        bullets: {
          fr: [
            'Nous avons comparé deux méthodes, détecter les dés directement ou les découper puis les classer, et fait les essais sur de vraies vidéos.',
          ],
          en: [
            'We compared two methods, detecting the dice directly or cutting them out then classifying them, and tested on real videos.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DE LA PHOTO AU COUP JOUÉ', en: 'FROM THE PHOTO TO THE MOVE' },
      nodes: [
        {
          id: 'sam',
          eyebrow: { fr: 'ENTRAÎNEMENT', en: 'TRAINING' },
          title: { fr: '1 000 plateaux', en: '1,000 boards' },
          spec: { fr: '113 photos au départ', en: 'From 113 photos' },
          inspector: {
            fr: 'SAM découpe les 6 faces des dés dans nos photos. Elles servent ensuite à composer 1 000 plateaux déjà annotés.',
            en: 'SAM cuts the 6 dice faces out of our photos. They are then used to compose 1,000 boards that are already labelled.',
          },
          layer: 'ai',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'yolo',
          eyebrow: 'VISION',
          title: { fr: 'YOLOv8s / v11n', en: 'YOLOv8s / v11n' },
          spec: { fr: 'Webcam en direct', en: 'Live webcam' },
          inspector: {
            fr: 'Ils repèrent et comptent les dés en direct, avec 6 faces possibles. Nous les avons comparés à deux classifieurs, CounterCNN et SENet.',
            en: 'They find and count the dice live, with 6 possible faces. We compared them with two classifiers, CounterCNN and SENet.',
          },
          layer: 'software',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'il',
          eyebrow: { fr: 'EXEMPLES HUMAINS', en: 'HUMAN EXAMPLES' },
          title: { fr: 'Imitation', en: 'Imitation' },
          spec: { fr: '70 époques', en: '70 epochs' },
          inspector: {
            fr: 'Le modèle commence par suivre des parties humaines, pour comprendre quelles combinaisons rapportent.',
            en: 'The model starts by following human games, to understand which combinations pay off.',
          },
          layer: 'firmware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'rl',
          eyebrow: { fr: 'DÉCISION', en: 'DECISION' },
          title: { fr: 'Agents DQN / MPPO', en: 'DQN / MPPO Agents' },
          spec: { fr: 'Garder ou relancer', en: 'Keep or reroll' },
          inspector: {
            fr: 'À chaque relance, ils pèsent le gain espéré contre le risque de tomber sur 3 têtes de mort.',
            en: 'On every reroll, they weigh the expected gain against the risk of hitting 3 skulls.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'sam', to: 'yolo', label: 'Images × 9', tone: 'copper' },
        { from: 'yolo', to: 'il', label: { fr: '8 dés lus', en: '8 dice read' } },
        { from: 'il', to: 'rl', label: { fr: 'Stratégie', en: 'Strategy' }, tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/mille-sabords-live.webp', caption: { fr: 'Les dés reconnus en direct par la webcam : ici 1 singe et 3 perroquets', en: 'Dice recognised live by the webcam: here 1 monkey and 3 parrots' } },
      { src: '/media/mille-sabords-live2.webp', caption: { fr: 'Démonstration sur de vrais lancers de dés', en: 'Demo on real dice rolls' } },
      { src: '/media/mille-sabords-raw.webp', caption: { fr: 'Une image brute de la caméra (1920×1080), avant annotation', en: 'A raw camera frame (1920×1080), before labelling' } },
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
    stageLabel: { fr: "Prospect'iA / Solvia", en: "Prospect'iA / Solvia" },
    summary: {
      fr: 'Une application web qui aide des agents immobiliers à repérer des annonces, contacter les propriétaires et suivre leurs réponses, avec comptes clients et abonnements.',
      en: 'A web application that helps estate agents spot listings, contact owners and track their replies, with customer accounts and subscriptions.',
    },
    context: {
      fr: "Prospect'iA aide des agents immobiliers à repérer des annonces, à contacter les propriétaires et à suivre leurs réponses. J'y ai travaillé comme développeur dans une petite équipe, de novembre 2025 à février 2026. Au départ, tout reposait sur n8n, un outil qui enchaîne des tâches automatiques, et l'ensemble était difficile à maintenir. Je l'ai remplacé par un service Python (FastAPI) qui lance des tâches planifiées sur un serveur Linux. L'application comprend aussi une interface React, une base PostgreSQL (Supabase), les paiements Stripe et une extension Chrome.",
      en: "Prospect'iA helps estate agents spot listings, contact owners and keep track of their replies. I worked on it as a developer in a small team, from November 2025 to February 2026. At first everything relied on n8n, a tool that chains automated tasks, and the whole thing was hard to maintain. I replaced it with a Python service (FastAPI) that runs scheduled jobs on a Linux server. The application also has a React interface, a PostgreSQL database (Supabase), Stripe payments and a Chrome extension.",
    },
    kpis: [
      { value: 'n8n → FastAPI', label: { fr: 'Automatisation réécrite', en: 'Automation rewritten' } },
      { value: 'Linux', label: { fr: 'Serveur en production', en: 'Production server' } },
      { value: 'Chrome', label: { fr: 'Extension dédiée', en: 'Dedicated extension' } },
      { value: 'Stripe', label: { fr: 'Abonnements clients', en: 'Customer subscriptions' } },
    ],
    tags: ['FastAPI', 'SQLModel', 'Supabase', 'React', { fr: 'Serveur Linux', en: 'Linux server' }, { fr: 'Extension Chrome', en: 'Chrome extension' }],
    tradeoffs: [
      {
        decision: {
          fr: 'Remplacer n8n par un service Python planifié, supervisé par systemd derrière Nginx.',
          en: 'Replace n8n with a scheduled Python service, supervised by systemd behind Nginx.',
        },
        outcome: {
          fr: 'Quand une erreur survient, elle laisse une trace et le service redémarre seul. Les quotas de chaque client sont suivis eux aussi.',
          en: 'When something goes wrong, it leaves a trace and the service restarts on its own. Each customer’s quota is tracked as well.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Le serveur, la base de données et l’extension Chrome.', en: 'The server, the database and the Chrome extension.' },
        bullets: {
          fr: [
            'Le serveur lance les recherches d’annonces (Lobstr.io), prépare les messages avec OpenAI et lit les réponses par Gmail.',
            'L’interface React sert à suivre les résultats.',
          ],
          en: [
            'The server runs the listing searches (Lobstr.io), drafts messages with OpenAI and reads replies through Gmail.',
            'The React interface is used to follow the results.',
          ],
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
      { src: '/media/logo-solvia.webp', caption: { fr: 'L’identité visuelle de Solvia', en: 'Solvia’s visual identity' } },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DE L’ANNONCE À LA RÉPONSE', en: 'FROM THE LISTING TO THE REPLY' },
      nodes: [
        {
          id: 'front',
          eyebrow: { fr: 'CÔTÉ AGENCE', en: 'AGENCY SIDE' },
          title: { fr: 'React et extension Chrome', en: 'React and Chrome extension' },
          spec: { fr: 'Suivi et annonces', en: 'Tracking and listings' },
          inspector: {
            fr: 'Les agences travaillent sur un tableau de bord, et une extension Chrome récupère les annonces.',
            en: 'Agencies work from a dashboard, and a Chrome extension captures the listings.',
          },
          layer: 'software',
          x: 20,
          y: 55,
          w: 162,
        },
        {
          id: 'api',
          eyebrow: { fr: 'SERVEUR LINUX', en: 'LINUX SERVER' },
          title: { fr: 'Serveur FastAPI', en: 'FastAPI server' },
          spec: { fr: 'Nginx et systemd', en: 'Nginx and systemd' },
          inspector: {
            fr: 'C’est le programme Python qui a remplacé n8n. Il respecte le quota de chaque client et vérifie les messages de Stripe.',
            en: 'This is the Python program that replaced n8n. It respects each customer’s quota and checks Stripe’s messages.',
          },
          layer: 'firmware',
          x: 212,
          y: 55,
          w: 164,
        },
        {
          id: 'ai',
          eyebrow: 'MESSAGES',
          title: { fr: 'OpenAI et Gmail', en: 'OpenAI and Gmail' },
          spec: { fr: 'Envoi et réponses', en: 'Sending and replies' },
          inspector: {
            fr: 'OpenAI prépare les premiers messages. Le serveur lit ensuite les réponses reçues sur Gmail et les trie.',
            en: 'OpenAI drafts the first messages. The server then reads the replies received in Gmail and sorts them.',
          },
          layer: 'ai',
          x: 406,
          y: 55,
          w: 160,
        },
        {
          id: 'db',
          eyebrow: { fr: 'COMPTES', en: 'ACCOUNTS' },
          title: { fr: 'Supabase et Stripe', en: 'Supabase and Stripe' },
          spec: 'PostgreSQL',
          inspector: {
            fr: 'Supabase gère les comptes et la connexion, Stripe les abonnements.',
            en: 'Supabase handles accounts and sign-in, Stripe the subscriptions.',
          },
          layer: 'safety',
          x: 596,
          y: 55,
          w: 144,
        },
      ],
      edges: [
        { from: 'front', to: 'api', label: 'HTTPS' },
        { from: 'api', to: 'ai', label: { fr: 'Tâches', en: 'Jobs' }, tone: 'copper' },
        { from: 'api', to: 'db', label: { fr: 'Données', en: 'Data' } },
      ],
    },
    reflection: {
      fr: 'Avec de vrais clients, on ne code plus pareil. Un outil en service demande surtout de la rigueur : des traces, des sauvegardes et des mises à jour prudentes.',
      en: 'With real customers, you no longer code the same way. A live tool mostly needs discipline: logs, backups and careful updates.',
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
    stageLabel: { fr: 'Snake et 2048', en: 'Snake and 2048' },
    summary: {
      fr: "Deux jeux programmés en Python pour y faire jouer une IA : sur 2048, un réseau de neurones apprend seul en 500 parties ; sur Snake, l'agent cherche son chemin jusqu'à la pomme.",
      en: 'Two games written in Python for an AI to play: on 2048, a neural network learns by itself over 500 games; on Snake, the agent looks for a path to the apple.',
    },
    context: {
      fr: "Pendant le DU IA, j'ai fait mes premiers essais pratiques sur deux jeux que j'ai programmés moi-même, Snake et 2048. Sur Snake, l'agent cherche un chemin jusqu'à la pomme. Pour 2048, j'ai écrit le moteur avec NumPy, l'affichage avec Pygame et un agent DQN avec TensorFlow, c'est-à-dire un réseau de neurones qui apprend en jouant. Il a deux couches de 128 neurones, garde 2 000 coups en mémoire et joue de moins en moins au hasard au fil des parties. Les meilleures approchent 4 900 points, mais le score varie fortement d'une partie à l'autre.",
      en: 'During the AI diploma, I ran my first hands-on experiments on two games I programmed myself, Snake and 2048. On Snake, the agent looks for a path to the apple. For 2048, I wrote the engine with NumPy, the display with Pygame and a DQN agent with TensorFlow, in other words a neural network that learns by playing. It has two layers of 128 neurons, keeps 2,000 moves in memory and plays less and less at random as the games go by. The best games approach 4,900 points, but the score swings widely from one game to the next.',
    },
    kpis: [
      { value: '500', label: { fr: 'Parties d’entraînement', en: 'Training games' } },
      { value: 'DQN', label: { fr: '2 couches de 128 neurones', en: '2 layers of 128 neurons' } },
      { value: '~4 900', label: { fr: 'Meilleurs scores à 2048', en: 'Best 2048 scores' } },
      { value: { fr: '2 jeux', en: '2 games' }, label: { fr: 'Snake et 2048', en: 'Snake and 2048' } },
    ],
    tags: ['Python', 'DQN', 'TensorFlow', { fr: 'Recherche de chemin', en: 'Pathfinding' }, { fr: 'Apprentissage par renforcement', en: 'Reinforcement learning' }, { fr: 'Algorithmique', en: 'Algorithms' }],
    tradeoffs: [
      {
        decision: {
          fr: 'Séparer les règles du jeu de l’affichage.',
          en: 'Keep the game rules separate from the display.',
        },
        outcome: {
          fr: 'L’entraînement tourne sans ouvrir de fenêtre, donc bien plus vite, et les règles peuvent être testées à part.',
          en: 'Training runs without opening a window, so much faster, and the rules can be tested separately.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'J’ai écrit les règles des jeux et la façon dont l’IA choisit ses coups.', en: 'I wrote the game rules and the way the AI picks its moves.' },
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
      subtitle: { fr: 'JOUER, COMPTER LES POINTS, RECOMMENCER', en: 'PLAY, COUNT THE POINTS, START AGAIN' },
      nodes: [
        {
          id: 'env',
          eyebrow: { fr: 'LE JEU', en: 'THE GAME' },
          title: { fr: 'Moteur des jeux', en: 'Game engine' },
          spec: { fr: 'Grille en Python', en: 'Python grid' },
          inspector: {
            fr: 'Il tourne sans affichage, pour enchaîner 500 parties d’entraînement. Des tests vérifient les règles.',
            en: 'It runs without a display, to get through 500 training games. Tests check the rules.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 160,
        },
        {
          id: 'agent',
          eyebrow: { fr: 'LE JOUEUR', en: 'THE PLAYER' },
          title: { fr: 'Agent DQN', en: 'DQN agent' },
          spec: { fr: 'Hasard, puis expérience', en: 'Chance, then experience' },
          inspector: {
            fr: 'Un réseau de neurones note les 4 coups possibles. Au début, il joue souvent au hasard, puis de moins en moins.',
            en: 'A neural network scores the 4 possible moves. At first it often plays at random, then less and less.',
          },
          layer: 'ai',
          x: 210,
          y: 55,
          w: 162,
        },
        {
          id: 'reward',
          eyebrow: { fr: 'LES POINTS', en: 'THE POINTS' },
          title: { fr: 'Récompense', en: 'Reward' },
          spec: { fr: 'Fusions de tuiles', en: 'Tile merges' },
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
          eyebrow: { fr: 'LE SUIVI', en: 'TRACKING' },
          title: { fr: 'Sauvegardes et courbes', en: 'Saves and curves' },
          spec: { fr: '500 parties', en: '500 games' },
          inspector: {
            fr: 'Le réseau est sauvegardé toutes les 50 parties. Les courbes de score et d’erreur montrent s’il progresse.',
            en: 'The network is saved every 50 games. Score and error curves show whether it is improving.',
          },
          layer: 'software',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'env', to: 'agent', label: { fr: 'Grille', en: 'Grid' } },
        { from: 'agent', to: 'reward', label: { fr: 'Coup joué', en: 'Move' }, tone: 'copper' },
        { from: 'reward', to: 'eval', label: 'Score' },
      ],
    },
    gallery: [
      { src: '/media/rl-2048-curve.webp', caption: { fr: 'L’entraînement sur 2048 : le score de chaque partie (jusqu’à environ 4 900 points) et l’erreur du réseau, sur 500 parties', en: 'Training on 2048: the score of each game (up to about 4,900 points) and the network’s error, over 500 games' } },
      { src: '/media/ia-snake-2048.webp', caption: { fr: 'Illustration des deux jeux, Snake et 2048 (les scores affichés sont fictifs)', en: 'Illustration of the two games, Snake and 2048 (the scores shown are made up)' } },
    ],
    reflection: {
      fr: 'C’est un petit projet, mais il m’a fait comprendre pourquoi un agent qui apprend seul progresse de façon si irrégulière.',
      en: 'It is a small project, but it made me understand why an agent that learns by itself improves so unevenly.',
    },
  },
  {
    slug: 'analyseur-marche-hypixel',
    repo: 'https://github.com/MathieuBoubet/hypixel_skyblock_tool',
    title: { fr: "Analyser le marché d'un jeu en ligne", en: "Analysing an online game's market" },
    subtitle: { fr: 'Projet personnel · API publique, 126 jours de relevés et page web locale', en: 'Personal project · Public API, 126 days of records and a local web page' },
    pole: 'ai-software',
    origin: 'PERSO',
    period: 'Déc. 2025',
    cover: '/media/market-hypixel.webp',
    accentHex: '#D97706',
    modelKind: 'market-ticker',
    stageLabel: { fr: 'Les prix du marché', en: 'Market prices' },
    summary: {
      fr: "Un programme relève les prix du marché d'un jeu en ligne par son API publique, garde 126 jours d'historique et classe les écarts entre prix d'achat et de vente.",
      en: "A program records an online game's market prices through its public API, keeps 126 days of history and ranks the gaps between buying and selling prices.",
    },
    context: {
      fr: 'Sur le marché de ce jeu en ligne, plusieurs milliers d’objets s’échangent, et il est difficile de repérer à la main ceux dont les prix d’achat et de vente s’écartent le plus. J’en ai fait mon premier vrai projet logiciel. Un programme Python relève et trie les prix, une page web locale affiche les écarts et les courbes, et un script Google Sheets suit les marges. Avec 126 jours d’historique, on voit aussi si les affaires repérées étaient vraiment bonnes.',
      en: 'Several thousand items change hands on this online game’s market, and it is hard to spot by hand the ones with the widest gap between buying and selling prices. I turned that into my first real software project. A Python program records and sorts the prices, a local web page shows the gaps and curves, and a Google Sheets script tracks the margins. With 126 days of history, you can also see whether the deals it spotted were really good ones.',
    },
    kpis: [
      { value: { fr: '126 jours', en: '126 days' }, label: { fr: 'De prix archivés', en: 'Of archived prices' } },
      { value: { fr: 'API', en: 'API' }, label: { fr: 'Données publiques du jeu', en: 'Public game data' } },
      { value: 'Python + JS', label: { fr: 'Calculs et page web', en: 'Calculations and web page' } },
      { value: { fr: 'Tri', en: 'Sorted' }, label: { fr: 'Par écart de prix', en: 'By price gap' } },
    ],
    tags: ['Python', 'JavaScript', 'API', { fr: 'Analyse de données', en: 'Data analysis' }, { fr: 'Algorithmique', en: 'Algorithms' }, 'Apps Script'],
    tradeoffs: [
      {
        decision: {
          fr: 'Faire les calculs en Python et garder une page web légère pour l’affichage.',
          en: 'Do the maths in Python and keep a light web page for display.',
        },
        outcome: {
          fr: 'On parcourt les milliers d’objets du marché sans que la page ralentisse.',
          en: 'You can browse the market’s thousands of items without the page slowing down.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Relevé des prix et calcul des marges.', en: 'Price collection and margin calculation.' },
        bullets: {
          fr: [
            'Les prix sont relevés régulièrement par l’API, archivés en JSON, puis triés par marge.',
          ],
          en: [
            'Prices are collected regularly through the API, archived as JSON, then sorted by margin.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Contrôle sur 126 jours de vrais prix.', en: 'Checked against 126 days of real prices.' },
        bullets: {
          fr: [
            'Les bonnes affaires signalées sont comparées à l’évolution réelle des prix.',
          ],
          en: [
            'The good deals it flags are compared with how prices actually moved.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DU PRIX RELEVÉ À LA COURBE', en: 'FROM THE RECORDED PRICE TO THE CURVE' },
      nodes: [
        {
          id: 'api',
          eyebrow: 'SOURCE',
          title: { fr: 'API du jeu', en: 'Game API' },
          spec: { fr: 'Données JSON', en: 'JSON data' },
          inspector: {
            fr: 'Elle donne les ordres d’achat, les ordres de vente et les volumes de plusieurs milliers d’objets.',
            en: 'It gives buy orders, sell orders and volumes for several thousand items.',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'archive',
          eyebrow: { fr: 'HISTORIQUE', en: 'HISTORY' },
          title: { fr: '126 jours d’archives', en: '126-day archive' },
          spec: { fr: 'Un fichier par jour', en: 'One file per day' },
          inspector: {
            fr: 'Avec 126 jours de prix, on peut calculer des moyennes et repérer une valeur anormale.',
            en: 'With 126 days of prices, you can compute averages and spot an abnormal value.',
          },
          layer: 'hardware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'engine',
          eyebrow: { fr: 'CALCUL', en: 'CALCULATION' },
          title: { fr: 'Tri des marges', en: 'Margin sorting' },
          spec: 'Python',
          inspector: {
            fr: 'Il calcule l’écart entre achat et revente et le coût de fabrication des objets, puis classe le tout par volume échangé.',
            en: 'It works out the gap between buying and selling and the cost of crafting items, then ranks everything by traded volume.',
          },
          layer: 'firmware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'ui',
          eyebrow: { fr: 'AFFICHAGE', en: 'DISPLAY' },
          title: { fr: 'Page web locale', en: 'Local web page' },
          spec: { fr: 'Chart.js et Sheets', en: 'Chart.js and Sheets' },
          inspector: {
            fr: 'Elle affiche les courbes de prix. Un script Google Sheets suit les marges.',
            en: 'It shows the price curves. A Google Sheets script tracks the margins.',
          },
          layer: 'software',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'api', to: 'archive', label: 'JSON' },
        { from: 'archive', to: 'engine', label: { fr: '126 jours', en: '126 days' }, tone: 'copper' },
        { from: 'engine', to: 'ui', label: { fr: 'Meilleurs écarts', en: 'Best gaps' } },
      ],
    },
    gallery: [
      { src: '/media/market-hypixel.webp', caption: { fr: 'Illustration du projet : ce n’est pas une capture du programme', en: 'Project illustration: not a screenshot of the program' } },
    ],
    reflection: {
      fr: "C'est avec ce projet que j'ai appris à manipuler un gros volume de données et à construire une page pour les rendre lisibles.",
      en: 'This project is where I learned to handle a large volume of data and to build a page that makes it readable.',
    },
  },
];

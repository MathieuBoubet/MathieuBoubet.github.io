import type { ProjectEntry } from './schema';

export const rfAndTelecomProjects: ProjectEntry[] = [
  {
    slug: 'radiogoniometre-hb9cv',
    title: { fr: 'Retrouver un émetteur caché à 144 MHz', en: 'Tracking down a hidden 144 MHz transmitter' },
    subtitle: { fr: 'Radiogoniomètre à antenne HB9CV · Projet de BUT2, en binôme', en: 'Direction finder with an HB9CV antenna · Second-year project, in a pair' },
    pole: 'rf-sdr',
    origin: 'SAE',
    period: 'S4 · Jan — Mars 2026',
    isFlagship: true,
    cover: '/media/radiogonio-hw2.webp',
    team: {
      fr: 'deux étudiants, de la simulation aux essais.',
      en: 'two students, from simulation to testing.',
    },
    accentHex: '#D97706',
    modelKind: 'antenna-rf',
    stageLabel: { fr: 'L’antenne HB9CV', en: 'The HB9CV antenna' },
    summary: {
      fr: 'Une antenne directive qui permet de retrouver un émetteur caché : on la tourne, et le signal est le plus fort dans la bonne direction. Nous l’avons simulée, fabriquée, puis accordée à 143,8 MHz (notes : 16 et 17/20).',
      en: 'A directional antenna for tracking down a hidden transmitter: turn it, and the signal is strongest in the right direction. We simulated it, built it, then tuned it to 143.8 MHz (grades: 16 and 17/20).',
    },
    context: {
      fr: "Une balise émet à 144 MHz, et il faut la retrouver avec un équipement que l'on porte à la main, de moins de 1 400 g. Nous avons choisi, en binôme, une antenne HB9CV, qui capte mieux le signal devant que derrière. La simulation sous MMANA-GAL donnait 4,57 dBi de gain. Une fois construite, l'antenne résonnait pourtant à 139 MHz : ses brins étaient trop longs. Nous les avons raccourcis en suivant l'effet à l'analyseur de réseau, jusqu'à 143,8 MHz. Avec la tablette et le récepteur, l'ensemble pèse 1 260 g.",
      en: 'A beacon is transmitting at 144 MHz, and you have to find it with hand-held equipment weighing under 1,400 g. The two of us chose an HB9CV antenna, which picks up the signal better in front than behind. The MMANA-GAL simulation gave 4.57 dBi of gain. Once built, though, the antenna resonated at 139 MHz: its elements were too long. We trimmed them while watching the effect on a network analyser, until we reached 143.8 MHz. With the tablet and the receiver, the whole kit weighs 1,260 g.',
    },
    kpis: [
      { value: '139 → 143,8 MHz', label: { fr: 'Résonance, avant et après réglage', en: 'Resonance, before and after tuning' } },
      { value: '1 260 g', label: { fr: 'Équipement complet', en: 'Complete kit' } },
      { value: '4,57 dBi', label: { fr: 'Gain simulé', en: 'Simulated gain' } },
      { value: '17/20', label: { fr: 'Note de projet', en: 'Project grade' } },
    ],
    tags: [{ fr: 'Radiofréquence 144 MHz', en: '144 MHz radio' }, { fr: 'Antenne HB9CV', en: 'HB9CV antenna' }, 'MMANA-GAL', 'uSimmics', { fr: 'Analyseur de réseau', en: 'Network analyser' }, 'GNU Radio'],
    tradeoffs: [
      {
        decision: {
          fr: 'Choisir une HB9CV à 2 éléments (1,04 × 0,26 m) : le support d’une Yagi à 3 éléments aurait mesuré 83 cm, pour 60 autorisés.',
          en: 'Choose a 2-element HB9CV (1.04 × 0.26 m): the boom of a 3-element Yagi would have been 83 cm long, with 60 allowed.',
        },
        outcome: {
          fr: 'Avec la tablette et le récepteur RTL-SDR, l’équipement tient d’une main, grâce à une poignée placée au centre de gravité.',
          en: 'With the tablet and the RTL-SDR receiver, the kit can be held in one hand, thanks to a grip placed at the centre of gravity.',
        },
      },
      {
        decision: {
          fr: 'Raccourcir les brins petit à petit en mesurant à chaque étape.',
          en: 'Trim the elements little by little, measuring at each step.',
        },
        outcome: {
          fr: 'La résonance passe de 139 à 143,8 MHz, dans la plage demandée de 144 ± 2 MHz.',
          en: 'Resonance moves from 139 to 143.8 MHz, inside the required 144 ± 2 MHz range.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'L’antenne et son adaptation, d’abord simulées.', en: 'The antenna and its matching, simulated first.' },
        bullets: {
          fr: [
            'La simulation, en 12 segments, donne 4,57 dBi de gain et 7,61 dB d’écart entre l’avant et l’arrière.',
            'L’adaptation à 50 Ω se fait avec des composants courants (série E24), à 0,2 MHz près.',
          ],
          en: [
            'The simulation, with 12 segments, gives 4.57 dBi of gain and 7.61 dB between front and back.',
            'Matching to 50 Ω uses common components (E24 series), within 0.2 MHz.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Mesures à l’analyseur de réseau, diagramme de rayonnement et essais de réception.', en: 'Network analyser measurements, radiation pattern and reception tests.' },
        bullets: {
          fr: [
            'Au premier essai, l’antenne résonnait à 139 MHz ; après ajustement, à 143,8 MHz.',
            'La balise est reçue avec un RTL-SDR et GNU Radio.',
            'À refaire : les courbes d’adaptation n’ont pas été archivées, donc je ne donne pas de valeur.',
          ],
          en: [
            'On the first test, the antenna resonated at 139 MHz; after adjustment, at 143.8 MHz.',
            'The beacon is received with an RTL-SDR and GNU Radio.',
            'To redo: the matching curves were not archived, so I give no figure.',
          ],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Souder les câbles et rendre l’ensemble facile à porter.', en: 'Soldering the cables and making the kit easy to carry.' },
        bullets: {
          fr: [
            'Un câble coaxial 50 Ω à connecteurs SMA, et une crosse coulissante qui équilibre les 1 260 g.',
          ],
          en: [
            'A 50 Ω coaxial cable with SMA connectors, and a sliding stock that balances the 1,260 g.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DE L’ANTENNE À LA TABLETTE', en: 'FROM THE ANTENNA TO THE TABLET' },
      nodes: [
        {
          id: 'ant',
          eyebrow: { fr: 'ANTENNE', en: 'ANTENNA' },
          title: { fr: 'Antenne HB9CV', en: 'HB9CV antenna' },
          spec: { fr: '143,8 MHz', en: '143.8 MHz' },
          inspector: {
            fr: 'Elle a 2 éléments découpés dans du mètre ruban (1,042 m × 0,26 m). Elle reçoit mieux devant que derrière (7,61 dB d’écart), donc on sait de quel côté chercher.',
            en: 'It has 2 elements cut from tape measure (1.042 m × 0.26 m). It receives better in front than behind (7.61 dB apart), so you know which side to search.',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 165,
        },
        {
          id: 'match',
          eyebrow: { fr: 'LIAISON', en: 'LINK' },
          title: { fr: 'Adaptation', en: 'Matching' },
          spec: '50 Ω',
          inspector: {
            fr: 'La ligne de phasage et l’adaptation ont été simulées sous uSimmics, puis réglées à l’analyseur de réseau.',
            en: 'The phasing line and the matching were simulated in uSimmics, then tuned on the network analyser.',
          },
          layer: 'hardware',
          x: 215,
          y: 55,
          w: 165,
        },
        {
          id: 'sdr',
          eyebrow: { fr: 'RÉCEPTEUR', en: 'RECEIVER' },
          title: { fr: 'Récepteur RTL-SDR', en: 'RTL-SDR receiver' },
          spec: { fr: 'Clé USB', en: 'USB stick' },
          inspector: {
            fr: 'Il transforme le signal à 144 MHz en données numériques, envoyées à la tablette par USB.',
            en: 'It turns the 144 MHz signal into digital data, sent to the tablet over USB.',
          },
          layer: 'firmware',
          x: 410,
          y: 55,
          w: 160,
        },
        {
          id: 'gnuradio',
          eyebrow: { fr: 'SUR LE TERRAIN', en: 'IN THE FIELD' },
          title: { fr: 'GNU Radio (tablette)', en: 'GNU Radio (tablet)' },
          spec: { fr: 'Puissance en direct', en: 'Live power reading' },
          inspector: {
            fr: 'Il affiche en direct la puissance reçue : on tourne l’antenne jusqu’au maximum.',
            en: 'It shows the received power live: you turn the antenna until it peaks.',
          },
          layer: 'software',
          x: 598,
          y: 55,
          w: 145,
        },
      ],
      edges: [
        { from: 'ant', to: 'match', label: '144 MHz', tone: 'copper' },
        { from: 'match', to: 'sdr', label: { fr: 'Câble 50 Ω', en: '50 Ω cable' }, tone: 'copper' },
        { from: 'sdr', to: 'gnuradio', label: 'USB' },
      ],
    },
    simulator: 'hb9cv-polar',
    gallery: [
      { src: '/media/radiogonio-hw1.webp', caption: { fr: 'Le prototype fini, 1 260 g', en: 'The finished prototype, 1,260 g' } },
      { src: '/media/radiogonio-hw2.webp', caption: { fr: 'Montage mécanique, ligne de phasage et support de la tablette', en: 'Mechanical assembly, phasing line and tablet mount' } },
      { src: '/media/antenne-hb9cv.webp', caption: { fr: 'L’antenne en entier, modélisée en 3D', en: 'The whole antenna, modelled in 3D' } },
    ],
    documents: [
      { title: { fr: 'Dossier de conception', en: 'Design file (in French)' }, url: '/docs/radiogoniometre/B1_DDC_EQ108_V3.pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de vérification', en: 'Test file (in French)' }, url: '/docs/radiogoniometre/CDR_DDV_EQ108_v1.pdf', kind: 'PDF' },
      { title: { fr: 'Contrôle de fabrication', en: 'Manufacturing checklist (in French)' }, url: '/docs/radiogoniometre/CDR_LCF_Battit.docx.pdf', kind: 'PDF' },
    ],
    reflection: {
      fr: "C'est le projet qui m'a donné le goût de la radio. L'écart entre 139 MHz mesurés et 144 MHz calculés m'a montré qu'une simulation ne vaut que si on la confronte au montage réel.",
      en: 'This is the project that got me into radio. Measuring 139 MHz where we had calculated 144 showed me that a simulation is only worth something once compared with the real build.',
    },
  },
  {
    slug: 'sdr-ic705-graves',
    title: {
      fr: 'Piloter un récepteur Icom IC-705 en Python',
      en: 'Driving an Icom IC-705 radio in Python',
    },
    subtitle: {
      fr: 'Projet de BUT3 · Protocole CI-V, spectre en direct, radar GRAVES',
      en: 'Third-year project · CI-V protocol, live spectrum, GRAVES radar',
    },
    pole: 'rf-sdr',
    origin: 'SAE',
    period: 'Nov — Déc 2026',
    cover: '/media/graves-meteor-1.webp',
    accentHex: '#10B981',
    modelKind: 'sdr-radar',
    stageLabel: { fr: 'La radio IC-705', en: 'The IC-705 radio' },
    summary: {
      fr: 'Un programme Python qui règle une radio Icom IC-705 par USB, puis affiche son spectre en direct. Le but : écouter les échos du radar GRAVES sur les météores, à 143,050 MHz.',
      en: 'A Python program that sets up an Icom IC-705 radio over USB, then shows its spectrum live. The goal: listen to GRAVES radar echoes off meteors, at 143.050 MHz.',
    },
    context: {
      fr: "Le but est d'écouter les échos du radar GRAVES sur les météores avec une radio Icom IC-705 commandée depuis un PC. Cette radio parle un protocole binaire, le CI-V, que j'ai d'abord décodé à la main dans un terminal série. Chaque spectre arrive en 11 morceaux, qu'il faut remettre dans l'ordre pour obtenir 475 points. Le programme trouve maintenant seul le bon port USB, règle la fréquence et le mode, puis trace le spectre et son historique. Les captures de la galerie datent du 11 décembre 2026 : elles sont faites sur 145,050 MHz, la fréquence de test, et ne montrent pas encore d'écho.",
      en: 'The goal is to listen to GRAVES radar echoes off meteors with an Icom IC-705 radio controlled from a PC. The radio speaks a binary protocol, CI-V, which I first decoded by hand in a serial terminal. Each spectrum arrives in 11 pieces that must be put back in order to get 475 points. The program now finds the right USB port by itself, sets the frequency and mode, then plots the spectrum and its history. The captures in the gallery date from December 11, 2026: they were made on 145.050 MHz, the test frequency, and do not show an echo yet.',
    },
    kpis: [
      { value: '143,050 MHz', label: { fr: 'Fréquence du radar GRAVES', en: 'GRAVES radar frequency' } },
      { value: '475 points', label: { fr: 'Par spectre', en: 'Per spectrum' } },
      { value: { fr: '11 trames', en: '11 frames' }, label: { fr: 'À réassembler à chaque fois', en: 'To reassemble each time' } },
      { value: { fr: '115 200 bauds', en: '115,200 baud' }, label: { fr: 'Liaison USB série', en: 'USB serial link' } },
    ],
    tags: ['Icom IC-705', { fr: 'Protocole CI-V', en: 'CI-V protocol' }, 'BCD', 'Python', { fr: 'Radar GRAVES', en: 'GRAVES radar' }, { fr: 'Spectre en direct', en: 'Live spectrum' }],
    tradeoffs: [
      {
        decision: {
          fr: 'Lire la radio et afficher le spectre dans deux tâches séparées.',
          en: 'Read the radio and draw the spectrum in two separate tasks.',
        },
        outcome: {
          fr: 'Le tracé peut ralentir sans bloquer la lecture, ce qui compte pour des échos de moins d’une seconde.',
          en: 'Plotting can slow down without blocking the reading, which matters for echoes shorter than a second.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'J’ai décodé le protocole CI-V et reconstruit le spectre.', en: 'I decoded the CI-V protocol and rebuilt the spectrum.' },
        bullets: {
          fr: [
            'Les fréquences voyagent sur 5 octets, en commençant par la fin (BCD little-endian).',
            'Les 11 trames d’un balayage sont remises bout à bout pour donner 475 points.',
          ],
          en: [
            'Frequencies travel on 5 bytes, starting from the end (little-endian BCD).',
            'The 11 frames of a sweep are put back together to give 475 points.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'J’ai essayé chaque commande avec la vraie radio.', en: 'I tried every command with the real radio.' },
        bullets: {
          fr: [
            'Le programme attend que la radio confirme un réglage (0xFB) avant de passer au suivant.',
            'Les spectres sont enregistrés en image et en CSV horodaté.',
          ],
          en: [
            'The program waits for the radio to confirm a setting (0xFB) before moving on.',
            'Spectra are saved as images and time-stamped CSV files.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'RADIO IC-705 → TRAMES CI-V → SPECTRE EN DIRECT', en: 'IC-705 RADIO → CI-V FRAMES → LIVE SPECTRUM' },
      nodes: [
        {
          id: 'graves',
          eyebrow: { fr: 'DANS LE CIEL', en: 'IN THE SKY' },
          title: { fr: 'Radar GRAVES', en: 'GRAVES radar' },
          spec: { fr: '143,050 MHz', en: '143.050 MHz' },
          inspector: {
            fr: 'Les météores laissent une trace ionisée qui renvoie un instant les ondes du radar français GRAVES.',
            en: 'Meteors leave an ionised trail that briefly reflects the waves of the French GRAVES radar.',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 162,
        },
        {
          id: 'ic705',
          eyebrow: 'RADIO',
          title: { fr: 'Icom IC-705', en: 'Icom IC-705' },
          spec: { fr: 'Reliée en USB', en: 'Connected by USB' },
          inspector: {
            fr: 'La radio ouvre deux ports sur le PC. Le programme reconnaît celui des commandes et écarte celui du GPS.',
            en: 'The radio opens two ports on the PC. The program recognises the command port and ignores the GPS one.',
          },
          layer: 'hardware',
          x: 212,
          y: 55,
          w: 162,
        },
        {
          id: 'parser',
          eyebrow: { fr: 'LECTURE', en: 'READING' },
          title: { fr: 'Décodeur CI-V', en: 'CI-V decoder' },
          spec: { fr: '11 trames, 475 points', en: '11 frames, 475 points' },
          inspector: {
            fr: 'Il lit la liaison à 115 200 bauds, vérifie les confirmations (0xFB) et recolle les 11 morceaux du spectre sans bloquer l’affichage.',
            en: 'It reads the link at 115,200 baud, checks the confirmations (0xFB) and joins the 11 pieces of the spectrum without blocking the display.',
          },
          layer: 'firmware',
          x: 404,
          y: 55,
          w: 162,
        },
        {
          id: 'waterfall',
          eyebrow: { fr: 'AFFICHAGE', en: 'DISPLAY' },
          title: { fr: 'Spectre et historique', en: 'Spectrum and history' },
          spec: { fr: 'Images et CSV', en: 'Images and CSV' },
          inspector: {
            fr: 'On y voit le spectre du moment et les 100 derniers balayages, et les captures peuvent être enregistrées.',
            en: 'It shows the current spectrum and the last 100 sweeps, and captures can be saved.',
          },
          layer: 'software',
          x: 595,
          y: 55,
          w: 145,
        },
      ],
      edges: [
        { from: 'graves', to: 'ic705', label: { fr: 'Écho radio', en: 'Radio echo' }, tone: 'copper' },
        { from: 'ic705', to: 'parser', label: 'CI-V' },
        { from: 'parser', to: 'waterfall', label: '475 points' },
      ],
    },
    simulator: 'graves-waterfall',
    gallery: [
      { src: '/media/graves-meteor-1.webp', caption: { fr: 'Capture du 11 décembre 2026 sur 145,050 MHz, la fréquence de test du TP', en: 'Capture from December 11, 2026 on 145.050 MHz, the lab’s test frequency' } },
      { src: '/media/graves-meteor-2.webp', caption: { fr: 'Deuxième capture sur 145,050 MHz, enregistrée par le programme Python', en: 'Second capture on 145.050 MHz, saved by the Python program' } },
    ],
  },
  {
    slug: 'radar-wifi-csi-esp32',
    title: {
      fr: 'Détecter une présence avec le Wi-Fi',
      en: 'Detecting presence with Wi-Fi',
    },
    subtitle: {
      fr: 'Projet personnel · Deux ESP32, traitement du signal en Python',
      en: 'Personal project · Two ESP32 boards, signal processing in Python',
    },
    pole: 'rf-sdr',
    origin: 'PERSO',
    period: 'Juil 2026',
    cover: '/media/wifi-csi-signal.webp',
    accentHex: '#10B981',
    modelKind: 'wifi-csi',
    stageLabel: { fr: 'Les deux ESP32', en: 'The two ESP32 boards' },
    summary: {
      fr: 'Deux ESP32 et aucune caméra : en observant comment une personne déforme le signal Wi-Fi entre les deux, un programme Python distingue pièce vide, présence immobile et mouvement, et cherche le rythme de la respiration.',
      en: 'Two ESP32 boards and no camera: by watching how a person distorts the Wi-Fi signal between them, a Python program tells an empty room from someone still or moving, and looks for their breathing rate.',
    },
    context: {
      fr: "Une personne placée entre deux appareils Wi-Fi déforme le signal. L'idée est de s'en servir pour détecter sa présence, et même sa respiration, sans caméra. Le premier ESP32 envoie 50 paquets par seconde. Le second, placé à 2 ou 4 mètres, mesure l'état du canal radio sur 64 fréquences voisines et le transmet au PC. Un filtre garde les variations de 0,1 à 0,5 Hz, soit 6 à 30 respirations par minute, puis une FFT, un calcul qui sépare les fréquences d'un signal, trouve le rythme dominant. Cela reste une expérience : la respiration ne se lit bien que chez une personne immobile.",
      en: 'A person between two Wi-Fi devices distorts the signal. The idea is to use that to detect their presence, and even their breathing, without a camera. The first ESP32 sends 50 packets per second. The second, 2 or 4 metres away, measures the radio channel on 64 neighbouring frequencies and passes it to the PC. A filter keeps variations from 0.1 to 0.5 Hz, or 6 to 30 breaths per minute, then an FFT, a calculation that separates the frequencies in a signal, finds the dominant rate. This is still an experiment: breathing only reads well when the person stays still.',
    },
    kpis: [
      { value: '64', label: { fr: 'Fréquences voisines mesurées', en: 'Neighbouring frequencies measured' } },
      { value: { fr: '921 600 bauds', en: '921,600 baud' }, label: { fr: 'Débit vers le PC', en: 'Speed to the PC' } },
      { value: '0,1–0,5 Hz', label: { fr: 'Filtre (6 à 30 respirations/min)', en: 'Filter (6 to 30 breaths/min)' } },
      { value: { fr: '50 par seconde', en: '50 per second' }, label: { fr: 'Paquets envoyés en continu', en: 'Packets sent continuously' } },
    ],
    tags: ['Wi-Fi CSI 2,4 GHz', 'ESP32', { fr: 'Python et SciPy', en: 'Python and SciPy' }, { fr: 'Filtrage', en: 'Filtering' }, 'FFT', { fr: 'Sans caméra', en: 'No camera' }],
    tradeoffs: [
      {
        decision: {
          fr: 'Séparer la lecture du port série et l’affichage, avec une file d’attente de 2 000 mesures entre les deux.',
          en: 'Separate serial reading from display, with a queue of 2,000 readings between them.',
        },
        outcome: {
          fr: 'L’affichage ne ralentit pas la lecture, et deux seuils simples séparent pièce vide, présence immobile et mouvement.',
          en: 'The display does not slow the reading, and two simple thresholds separate empty room, still presence and movement.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Deux ESP32, et un traitement du signal en direct.', en: 'Two ESP32 boards, and live signal processing.' },
        bullets: {
          fr: [
            'Le premier ESP32 envoie des paquets UDP à 50 Hz ; le second sert de point d’accès et mesure le canal radio.',
            'En Python (SciPy, NumPy), le programme prend 200 mesures, les filtre de 0,1 à 0,5 Hz et cherche le rythme de la respiration par FFT.',
          ],
          en: [
            'The first ESP32 sends UDP packets at 50 Hz; the second acts as the access point and measures the radio channel.',
            'In Python (SciPy, NumPy), the program takes 200 readings, filters them from 0.1 to 0.5 Hz and looks for the breathing rate with an FFT.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Régler les seuils et surveiller la liaison.', en: 'Setting the thresholds and watching the link.' },
        bullets: {
          fr: [
            'Le programme note le débit utile (environ 8,5 Hz) et les paquets perdus. Je l’ai essayé pièce vide, avec une personne immobile, puis en mouvement.',
          ],
          en: [
            'The program logs the useful rate (about 8.5 Hz) and lost packets. I tried it with an empty room, someone still, then someone moving.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DU SIGNAL WI-FI À LA RESPIRATION', en: 'FROM THE WI-FI SIGNAL TO BREATHING' },
      nodes: [
        {
          id: 'tx',
          eyebrow: { fr: 'ENVOI', en: 'SENDING' },
          title: { fr: 'ESP32 émetteur', en: 'ESP32 transmitter' },
          spec: { fr: '50 paquets par seconde', en: '50 packets per second' },
          inspector: {
            fr: 'Alimenté en 5 V par une batterie, il se connecte tout seul au second ESP32 et lui envoie des paquets à 50 Hz.',
            en: 'Powered at 5 V by a battery, it connects by itself to the second ESP32 and sends it packets at 50 Hz.',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'rx',
          eyebrow: { fr: 'RÉCEPTION', en: 'RECEIVING' },
          title: { fr: 'ESP32 récepteur', en: 'ESP32 receiver' },
          spec: { fr: '64 fréquences', en: '64 frequencies' },
          inspector: {
            fr: 'Il mesure le canal radio sur 64 fréquences et la puissance reçue, puis envoie le tout au PC à 921 600 bauds.',
            en: 'It measures the radio channel on 64 frequencies and the received power, then sends everything to the PC at 921,600 baud.',
          },
          layer: 'hardware',
          x: 208,
          y: 55,
          w: 164,
        },
        {
          id: 'dsp',
          eyebrow: { fr: 'TRI', en: 'FILTERING' },
          title: { fr: 'Filtre', en: 'Filter' },
          spec: { fr: '0,1 à 0,5 Hz', en: '0.1 to 0.5 Hz' },
          inspector: {
            fr: 'Il ne garde que les mouvements lents de la poitrine (6 à 30 par minute). Le programme mesure aussi de combien le signal varie, pour repérer un mouvement.',
            en: 'It keeps only the slow movements of the chest (6 to 30 per minute). The program also measures how much the signal varies, to spot movement.',
          },
          layer: 'firmware',
          x: 402,
          y: 55,
          w: 162,
        },
        {
          id: 'fft',
          eyebrow: { fr: 'RÉSULTAT', en: 'RESULT' },
          title: { fr: 'FFT et état', en: 'FFT and status' },
          spec: { fr: 'Présence et respiration', en: 'Presence and breathing' },
          inspector: {
            fr: 'La FFT donne le nombre de respirations par minute. L’écran affiche pièce vide, présence ou mouvement.',
            en: 'The FFT gives the number of breaths per minute. The screen shows empty room, presence or movement.',
          },
          layer: 'software',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'tx', to: 'rx', label: '2,4 GHz', tone: 'copper' },
        { from: 'rx', to: 'dsp', label: 'USB' },
        { from: 'dsp', to: 'fft', label: { fr: 'Respiration', en: 'Breathing' }, tone: 'copper' },
      ],
    },
    simulator: 'wifi-csi-breathing',
    gallery: [
      { src: '/media/wifi-csi-signal.webp', caption: { fr: 'Le signal à chaque étape : canal Wi-Fi à 2,4 GHz, respiration filtrée de 0,1 à 0,5 Hz, puis pic de la FFT', en: 'The signal at each step: 2.4 GHz Wi-Fi channel, breathing filtered from 0.1 to 0.5 Hz, then the FFT peak' } },
    ],
  },
  {
    slug: 'vna-modelisation-rf-usimmics',
    title: {
      fr: 'Comportement réel des composants jusqu’à 1,3 GHz',
      en: 'How real components behave up to 1.3 GHz',
    },
    subtitle: {
      fr: 'Travaux pratiques de BUT3 · Analyseur de réseau, abaque de Smith et uSimmics',
      en: 'Third-year lab work · Network analyser, Smith chart and uSimmics',
    },
    pole: 'rf-sdr',
    origin: 'SAE',
    period: 'Nov. — Déc. 2026',
    cover: '/media/vna-s1p-impedance.webp',
    accentHex: '#D97706',
    modelKind: 'vna-analyzer',
    stageLabel: { fr: 'L’analyseur de réseau', en: 'The network analyser' },
    summary: {
      fr: "À haute fréquence, un condensateur finit par se comporter comme une bobine. J'ai mesuré cinq composants à l'analyseur de réseau, puis reproduit leur comportement réel en simulation.",
      en: 'At high frequency, a capacitor eventually behaves like a coil. I measured five components on a network analyser, then reproduced their real behaviour in simulation.',
    },
    context: {
      fr: 'À haute fréquence, un composant ne fait plus ce qu’on attend de lui : un condensateur finit par se comporter comme une bobine. Pour voir à partir de quand, j’ai mesuré cinq composants en travaux pratiques, sur un analyseur Planar TR1300/1 étalonné avant chaque série. Chacun est mesuré en 2 001 points, de 300 kHz à 1,3 GHz, puis converti en impédance sous uSimmics. On y lit la fréquence à partir de laquelle il ne joue plus son rôle, et ce qui l’explique : l’inductance de ses pattes, sa résistance et sa capacité parasites.',
      en: 'At high frequency, a component no longer does what you expect of it: a capacitor ends up behaving like a coil. To see when that happens, I measured five components in lab work, on a Planar TR1300/1 analyser calibrated before each series. Each one is measured at 2,001 points, from 300 kHz to 1.3 GHz, then converted to impedance in uSimmics. The curves show the frequency at which it stops doing its job, and what explains it: lead inductance, stray resistance and stray capacitance.',
    },
    kpis: [
      { value: '1,3 GHz', label: { fr: 'Fréquence maximale mesurée', en: 'Highest frequency measured' } },
      { value: '13,2 → 23 MHz', label: { fr: 'Limite : à pattes → sans pattes', en: 'Limit: with leads → without' } },
      { value: '242,5 MHz', label: { fr: 'Limite de la bobine', en: 'Coil limit' } },
      { value: '15,95 MHz', label: { fr: 'Résonance du quartz', en: 'Crystal resonance' } },
    ],
    tags: ['Planar TR1300/1', { fr: 'Fichiers .s1p', en: '.s1p files' }, { fr: 'Abaque de Smith', en: 'Smith chart' }, 'uSimmics', { fr: 'Étalonnage', en: 'Calibration' }, { fr: 'Résonances', en: 'Resonances' }],
    tradeoffs: [
      {
        decision: {
          fr: 'Comparer le même condensateur avec des pattes, puis monté en surface (CMS).',
          en: 'Compare the same capacitor with leads, then surface-mounted.',
        },
        outcome: {
          fr: 'Sans pattes, le condensateur reste utile jusqu’à 23 MHz au lieu de 13,2 MHz. C’est la raison concrète de placer des condensateurs CMS au plus près des puces.',
          en: 'Without leads, the capacitor stays useful up to 23 MHz instead of 13.2 MHz. That is the practical reason to place surface-mount capacitors right next to the chips.',
        },
      },
    ],
    geii: [
      {
        key: 'verifier',
        summary: { fr: 'Étalonner l’appareil avant de mesurer.', en: 'Calibrating the instrument before measuring.' },
        bullets: {
          fr: [
            'Les 3 étalons (court-circuit, circuit ouvert, 50 Ω) sont vérifiés sur l’abaque de Smith.',
            'Résonances relevées : 13,2 MHz, 23,0 MHz, 15,95 MHz, 75,4 MHz et 242,5 MHz.',
          ],
          en: [
            'The 3 standards (short, open, 50 Ω) are checked on the Smith chart.',
            'Resonances found: 13.2 MHz, 23.0 MHz, 15.95 MHz, 75.4 MHz and 242.5 MHz.',
          ],
        },
      },
      {
        key: 'concevoir',
        summary: { fr: 'Retrouver le schéma équivalent de chaque composant.', en: 'Finding the equivalent circuit of each component.' },
        bullets: {
          fr: [
            'Les 8 fichiers de mesure (300 kHz – 1,3 GHz) sont repris tels quels dans uSimmics pour identifier les composants réels.',
          ],
          en: [
            'The 8 measurement files (300 kHz – 1.3 GHz) go straight into uSimmics to identify the real components.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DE L’ÉTALONNAGE AU MODÈLE', en: 'FROM CALIBRATION TO MODEL' },
      nodes: [
        {
          id: 'sol',
          eyebrow: { fr: 'AVANT DE MESURER', en: 'BEFORE MEASURING' },
          title: { fr: 'Étalonnage à 50 Ω', en: '50 Ω calibration' },
          spec: { fr: '3 étalons', en: '3 standards' },
          inspector: {
            fr: 'Il place le point de mesure au niveau du connecteur, pour que le câble et l’appareil ne faussent pas le résultat.',
            en: 'It puts the measurement point right at the connector, so the cable and the instrument do not skew the result.',
          },
          layer: 'safety',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'vna',
          eyebrow: { fr: 'MESURE', en: 'MEASUREMENT' },
          title: { fr: 'Planar TR1300/1', en: 'Planar TR1300/1 VNA' },
          spec: { fr: 'Jusqu’à 1,3 GHz', en: 'Up to 1.3 GHz' },
          inspector: {
            fr: 'Il mesure en 2 001 points la part du signal renvoyée par chaque composant (S11). 5 composants y sont passés.',
            en: 'It measures, at 2,001 points, how much of the signal each component sends back (S11). 5 components went through it.',
          },
          layer: 'rf',
          x: 208,
          y: 55,
          w: 164,
        },
        {
          id: 's1p',
          eyebrow: { fr: 'FICHIERS', en: 'FILES' },
          title: { fr: '8 fichiers de mesure', en: '8 measurement files' },
          spec: { fr: '5 composants', en: '5 components' },
          inspector: {
            fr: 'Les données brutes servent deux fois : dans uSimmics, puis en Python pour tracer l’impédance et l’abaque de Smith.',
            en: 'The raw data is used twice: in uSimmics, then in Python to plot impedance and the Smith chart.',
          },
          layer: 'firmware',
          x: 402,
          y: 55,
          w: 162,
        },
        {
          id: 'model',
          eyebrow: { fr: 'MODÈLE', en: 'MODEL' },
          title: { fr: 'Modèle réel', en: 'Real model' },
          spec: { fr: 'Défauts compris', en: 'Flaws included' },
          inspector: {
            fr: 'Il montre à quel moment le composant change de comportement, et pourquoi préférer le montage en surface à haute fréquence.',
            en: 'It shows when the component changes behaviour, and why surface-mount is the better choice at high frequency.',
          },
          layer: 'software',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'sol', to: 'vna', label: '50 Ω' },
        { from: 'vna', to: 's1p', label: 'S11', tone: 'copper' },
        { from: 's1p', to: 'model', label: { fr: 'Impédance', en: 'Impedance' }, tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/vna-s1p-impedance.webp', caption: { fr: 'Impédance et S11 mesurés. Limites relevées : 13,2 MHz pour le condensateur à pattes, 23,0 MHz pour le CMS, 242,5 MHz pour la bobine', en: 'Measured impedance and S11. Limits found: 13.2 MHz for the leaded capacitor, 23.0 MHz for the surface-mount one, 242.5 MHz for the coil' } },
      { src: '/media/vna-s1p-smith.webp', caption: { fr: 'Abaque de Smith mesuré : les étalons (court-circuit, circuit ouvert, 50 Ω) à gauche, les composants à droite', en: 'Measured Smith chart: the standards (short, open, 50 Ω) on the left, the components on the right' } },
    ],
  },
];

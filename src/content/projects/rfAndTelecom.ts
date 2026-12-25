import type { ProjectEntry } from './schema';

export const rfAndTelecomProjects: ProjectEntry[] = [
  {
    slug: 'radiogoniometre-hb9cv',
    title: { fr: 'Radiogoniomètre 144 MHz — Antenne HB9CV', en: '144 MHz direction finder — HB9CV antenna' },
    subtitle: { fr: 'SAE S4 (BUT2 GEII · EQ108) · Antenne, VNA et GNU Radio', en: 'S4 project (BUT2 GEII · EQ108) · Antenna, VNA and GNU Radio' },
    pole: 'rf-sdr',
    origin: 'SAE',
    period: 'S4 · Jan — Mars 2026',
    isFlagship: true,
    cover: '/media/radiogonio-hw1.webp',
    accentHex: '#D97706',
    modelKind: 'antenna-rf',
    stageLabel: '144 MHZ HB9CV · 143.8 MHZ MEASURED · 17/20',
    summary: {
      fr: 'Une antenne directive qui permet de retrouver un émetteur caché : on la tourne, et le signal est le plus fort dans la bonne direction. Simulée, fabriquée, puis accordée à 143,8 MHz (notes : 16 et 17/20).',
      en: 'A directional antenna for tracking down a hidden transmitter: turn it, and the signal is strongest in the right direction. Simulated, built, then tuned to 143.8 MHz (grades: 16 and 17/20).',
    },
    context: {
      fr: "Projet de BUT2 en binôme : trouver une balise à 144 MHz avec un équipement que l'on porte à la main, de moins de 1 400 g. La simulation sous MMANA-GAL donnait 4,57 dBi de gain. Une fois construite, l'antenne résonnait pourtant à 139 MHz : ses brins étaient trop longs. Nous les avons raccourcis en suivant l'effet à l'analyseur de réseau, jusqu'à 143,8 MHz. L'ensemble pèse 1 260 g avec la tablette et le récepteur.",
      en: 'A second-year project done in a pair: find a 144 MHz beacon using hand-held equipment under 1,400 g. The MMANA-GAL simulation gave 4.57 dBi of gain. Once built, though, the antenna resonated at 139 MHz: its elements were too long. We trimmed them while watching the effect on a network analyser, down to 143.8 MHz. The whole kit weighs 1,260 g with the tablet and receiver.',
    },
    kpis: [
      { value: '139 → 143,8 MHz', label: { fr: 'Résonance corrigée au VNA', en: 'Resonance corrected on the VNA' } },
      { value: '1 260 g', label: { fr: 'Équipement complet', en: 'Complete kit' } },
      { value: '4,57 dBi', label: { fr: 'Gain simulé', en: 'Simulated gain' } },
      { value: '17/20', label: { fr: 'Note de projet', en: 'Project grade' } },
    ],
    tags: ['Radiofréquence 144 MHz', 'HB9CV', 'MMANA-GAL', 'uSimmics', 'VNA', 'GNU Radio / RTL-SDR'],
    tradeoffs: [
      {
        decision: {
          fr: 'Choisir une HB9CV à 2 éléments (1,04 × 0,26 m) : le support d’une Yagi à 3 éléments aurait mesuré 83 cm, pour 60 autorisés.',
          en: 'Choose a 2-element HB9CV (1.04 × 0.26 m): the boom of a 3-element Yagi would have been 83 cm long, with 60 allowed.',
        },
        outcome: {
          fr: 'L’équipement tient d’une main : tablette, récepteur RTL-SDR et poignée placée au centre de gravité.',
          en: 'The kit is held in one hand: tablet, RTL-SDR receiver and a grip placed at the centre of gravity.',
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
        summary: { fr: 'Dimensionnement EM MMANA-GAL et réseau d’adaptation uSimmics (E24).', en: 'MMANA-GAL EM sizing and uSimmics E24 matching network.' },
        bullets: {
          fr: ['Simulation 12 segments : gain 4,57 dBi et lobe cardioïde directif F/B 7,61 dB.', 'Adaptation d’impédance 50 Ω en composants normalisés série E24 (écart 0,2 MHz).'],
          en: ['12-segment EM simulation: 4.57 dBi gain and 7.61 dB front-to-back ratio.', '50 Ω impedance matching with standard E24 components (0.2 MHz offset).'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Mesures au VNA, diagramme de rayonnement et essais de réception.', en: 'VNA measurements, radiation pattern and reception tests.' },
        bullets: {
          fr: [
            'Défaut trouvé et corrigé : résonance à 139 MHz au premier essai, 143,8 MHz après ajustement.',
            'Réception de la balise avec un RTL-SDR et GNU Radio.',
            'À refaire : les courbes d’adaptation n’ont pas été archivées, je ne donne donc pas de valeur.',
          ],
          en: [
            'Fault found and fixed: resonance at 139 MHz on the first test, 143.8 MHz after adjustment.',
            'Beacon received with an RTL-SDR and GNU Radio.',
            'To redo: the matching curves were not archived, so I give no figure.',
          ],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Soudure SMA RF et intégration mécanique ergonomique.', en: 'RF SMA assembly and ergonomic mechanical integration.' },
        bullets: {
          fr: ['Câblage ligne coaxiale 50 Ω SMA et montage d’une crosse coulissante équilibrée (1 260 g).'],
          en: ['50 Ω SMA coaxial feedline assembly and balanced sliding stock integration (1,260 g).'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'CHAÎNE RADIOGONIOMÉTRIQUE PORTABLE · 144 MHZ', en: 'PORTABLE RF DIRECTION-FINDING CHAIN · 144 MHZ' },
      nodes: [
        {
          id: 'ant',
          eyebrow: 'CAPTEUR RF',
          title: { fr: 'Antenne HB9CV', en: 'HB9CV Antenna' },
          spec: '143.8 MHz · 4.57 dBi',
          inspector: {
            fr: '2 éléments phasés aluminium (1,042 m × 0,26 m) offrant une forte directivité cardioïde (F/B 7,61 dB) pour lever l’ambiguïté avant/arrière.',
            en: '2-element phased aluminum array (1.042 m × 0.26 m) producing a directional cardioid pattern (7.61 dB F/B).',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 165,
        },
        {
          id: 'match',
          eyebrow: 'IMPÉDANCE 50 Ω',
          title: { fr: 'Adaptation Gamma / E24', en: 'Gamma / E24 Match' },
          spec: '50 Ω · SMA',
          inspector: {
            fr: 'Ligne de phasage et adaptation simulées sous uSimmics, puis réglées au VNA.',
            en: 'Phasing line and matching simulated in uSimmics, then tuned on the VNA.',
          },
          layer: 'hardware',
          x: 215,
          y: 55,
          w: 165,
        },
        {
          id: 'sdr',
          eyebrow: 'NUMÉRISATION',
          title: { fr: 'Récepteur RTL-SDR', en: 'RTL-SDR Receiver' },
          spec: 'I/Q Baseband · USB',
          inspector: {
            fr: 'Convertit le signal VHF 144 MHz en flux numérique I/Q transmis par USB à la tablette.',
            en: 'Downconverts 144 MHz VHF energy into complex I/Q samples streamed over USB.',
          },
          layer: 'firmware',
          x: 410,
          y: 55,
          w: 160,
        },
        {
          id: 'gnuradio',
          eyebrow: 'DSP TERRAIN',
          title: { fr: 'GNU Radio (Surface)', en: 'GNU Radio (Tablet)' },
          spec: 'FFT · Azimut S-Meter',
          inspector: {
            fr: 'Flowgraph GNU Radio (code radio.grc) mesurant en direct la puissance reçue pour verrouiller l’azimut de la balise.',
            en: 'GNU Radio flowgraph tracking live received signal power on a 10" Surface tablet to lock emitter bearing.',
          },
          layer: 'software',
          x: 598,
          y: 55,
          w: 145,
        },
      ],
      edges: [
        { from: 'ant', to: 'match', label: 'RF 144M', tone: 'copper' },
        { from: 'match', to: 'sdr', label: 'Coax 50 Ω', tone: 'copper' },
        { from: 'sdr', to: 'gnuradio', label: 'I/Q USB' },
      ],
    },
    simulator: 'hb9cv-polar',
    gallery: [
      { src: '/media/radiogonio-hw1.webp', caption: { fr: 'Prototype réel du radiogoniomètre HB9CV 144 MHz (1 260 g)', en: 'Built 144 MHz HB9CV direction-finder prototype (1,260 g)' } },
      { src: '/media/radiogonio-hw2.webp', caption: { fr: 'Intégration mécanique, ligne de phasage et support tablette', en: 'Mechanical assembly, phasing line, and tablet mount' } },
      { src: '/media/antenne-hb9cv.webp', caption: { fr: 'Vue d’ensemble de l’antenne directive', en: 'Directional antenna overview' } },
    ],
    documents: [
      { title: 'DDC — Dossier de Conception', url: '/docs/radiogoniometre/B1_DDC_EQ108_V3.pdf', kind: 'PDF' },
      { title: 'DDV — Vérification VNA & Polaires', url: '/docs/radiogoniometre/CDR_DDV_EQ108_v1.pdf', kind: 'PDF' },
      { title: 'DDF — Dossier de Fabrication', url: '/docs/radiogoniometre/CDR_LCF_Battit.docx.pdf', kind: 'PDF' },
    ],
    reflection: {
      fr: "Le projet qui m'a donné le goût de la radio. L'écart entre 139 MHz mesurés et 144 MHz calculés m'a montré qu'une simulation ne vaut que si on la confronte au montage réel.",
      en: 'The project that got me into radio. Measuring 139 MHz where we had calculated 144 showed me that a simulation is only worth something once compared with the real build.',
    },
  },
  {
    slug: 'sdr-ic705-graves',
    title: {
      fr: 'Piloter un récepteur Icom IC-705 en Python',
      en: 'Driving an Icom IC-705 radio in Python',
    },
    subtitle: {
      fr: 'BUT3 S5 · Protocole CI-V, spectre en direct et réception sur 143,050 MHz',
      en: 'BUT3 S5 · CI-V protocol, live spectrum and reception on 143.050 MHz',
    },
    pole: 'rf-sdr',
    origin: 'SAE',
    period: 'Nov — Déc 2026',
    isFlagship: true,
    cover: '/media/graves-meteor-1.webp',
    accentHex: '#10B981',
    modelKind: 'sdr-radar',
    stageLabel: 'ICOM IC-705 · CI-V · 143.050 MHZ GRAVES',
    summary: {
      fr: 'Un programme Python qui règle une radio Icom IC-705 par USB, puis affiche son spectre en direct. Le but : écouter les échos du radar GRAVES sur les météores, à 143,050 MHz.',
      en: 'A Python program that sets up an Icom IC-705 radio over USB, then shows its spectrum live. The goal: listen to GRAVES radar echoes off meteors, at 143.050 MHz.',
    },
    context: {
      fr: "La radio parle un protocole binaire, le CI-V, que j'ai d'abord décodé à la main dans un terminal série. Chaque spectre arrive en 11 morceaux qu'il faut remettre dans l'ordre pour obtenir 475 points. Le programme trouve seul le bon port USB, règle la fréquence et le mode, puis trace le spectre et son historique. Les captures de la galerie ont été enregistrées le 11 décembre 2026.",
      en: 'The radio speaks a binary protocol, CI-V, which I first decoded by hand in a serial terminal. Each spectrum arrives in 11 pieces that must be put back in order to get 475 points. The program finds the right USB port by itself, sets frequency and mode, then plots the spectrum and its history. The captures in the gallery were recorded on December 11, 2026.',
    },
    kpis: [
      { value: '143,050 MHz', label: { fr: 'Fréquence du radar GRAVES', en: 'GRAVES radar frequency' } },
      { value: '475 points', label: { fr: 'Par spectre', en: 'Per spectrum' } },
      { value: '11 trames', label: { fr: 'À réassembler à chaque fois', en: 'To reassemble each time' } },
      { value: '115 200 bauds', label: { fr: 'Liaison USB série', en: 'USB serial link' } },
    ],
    tags: ['Icom IC-705', 'Protocole CI-V', 'BCD Little-Endian', 'Python Multi-Thread', 'Radar GRAVES', 'Waterfall DSP'],
    tradeoffs: [
      {
        decision: {
          fr: 'Lire la radio dans un fil d’exécution séparé de l’affichage.',
          en: 'Read the radio in a thread separate from the display.',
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
        summary: { fr: 'Décodage du protocole CI-V et reconstruction du spectre.', en: 'CI-V protocol decoding and spectrum reconstruction.' },
        bullets: {
          fr: ['Encodage/décodage fréquences et spans en BCD Little-Endian sur 5 octets.', 'Réassemblage temps réel des 11 trames 0x27 0x00 en vecteur spectral de 475 points.'],
          en: ['5-byte Little-Endian BCD frequency and span encoding/decoding.', 'Real-time reassembly of 11 0x27 0x00 CI-V packets into 475-point sweeps.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Essais avec la radio, commande par commande.', en: 'Tests with the radio, one command at a time.' },
        bullets: {
          fr: [
            'Chaque réglage est confirmé par la radio (accusé 0xFB) avant de passer au suivant.',
            'Captures du spectre enregistrées en image et en CSV horodaté.',
          ],
          en: [
            'Every setting is confirmed by the radio (0xFB acknowledgement) before moving on.',
            'Spectrum captures saved as images and time-stamped CSV files.',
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
          eyebrow: 'ÉCHO IONOSPHÈRE',
          title: { fr: 'Radar GRAVES', en: 'GRAVES Radar' },
          spec: '143.050 MHz · Doppler',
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
          eyebrow: 'TRANSCEIVER SDR',
          title: { fr: 'Icom IC-705 (0xA4)', en: 'Icom IC-705 (0xA4)' },
          spec: 'CW-R · USB COM14',
          inspector: {
            fr: 'Détection automatique PnP (VID_0C26 / PID_0036) sélectionnant le port série CI-V et rejetant le port GPS.',
            en: 'PnP auto-detection (VID_0C26 / PID_0036) isolating the CI-V serial port from the secondary GPS port.',
          },
          layer: 'hardware',
          x: 212,
          y: 55,
          w: 162,
        },
        {
          id: 'parser',
          eyebrow: 'THREAD SÉRIE',
          title: { fr: 'Décodeur CI-V BCD', en: 'CI-V BCD Parser' },
          spec: '11 paquets → 475 pts',
          inspector: {
            fr: 'Thread dédié lisant 115 200 bauds 8N1, vérifiant 0xFB et réassemblant les 11 paquets spectraux sans bloquer l’IHM.',
            en: 'Dedicated 115,200 8N1 reader verifying 0xFB ACKs and defragmenting 11 scope packets without blocking UI.',
          },
          layer: 'firmware',
          x: 404,
          y: 55,
          w: 162,
        },
        {
          id: 'waterfall',
          eyebrow: 'VISUALISATION',
          title: { fr: 'Spectre + historique', en: 'Spectrum + history' },
          spec: 'Tkinter · CSV + PNG',
          inspector: {
            fr: 'Spectre du moment et 100 derniers balayages, avec enregistrement des captures.',
            en: 'Current spectrum and the last 100 sweeps, with saved captures.',
          },
          layer: 'software',
          x: 595,
          y: 55,
          w: 145,
        },
      ],
      edges: [
        { from: 'graves', to: 'ic705', label: 'VHF Echo', tone: 'copper' },
        { from: 'ic705', to: 'parser', label: 'CI-V 115k' },
        { from: 'parser', to: 'waterfall', label: '475 pts' },
      ],
    },
    simulator: 'graves-waterfall',
    gallery: [
      { src: '/media/graves-meteor-1.webp', caption: { fr: 'Capture du 11 décembre 2026 sur 143,050 MHz', en: 'Capture from December 11, 2026 on 143.050 MHz' } },
      { src: '/media/graves-meteor-2.webp', caption: { fr: 'Deuxième capture, enregistrée par le programme Python', en: 'Second capture, saved by the Python program' } },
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
    isFlagship: true,
    cover: '/media/wifi-csi-signal.webp',
    accentHex: '#10B981',
    modelKind: 'wifi-csi',
    stageLabel: 'ESP32 TX/RX 2.4 GHZ · 64 CSI SUBCARRIERS · FFT BPM',
    summary: {
      fr: 'Deux ESP32 et aucune caméra : en observant comment une personne déforme le signal Wi-Fi entre les deux, un programme Python distingue pièce vide, présence immobile et mouvement, et cherche le rythme de la respiration.',
      en: 'Two ESP32 boards and no camera: by watching how a person distorts the Wi-Fi signal between them, a Python program tells an empty room from someone still or moving, and looks for their breathing rate.',
    },
    context: {
      fr: "Le premier ESP32 envoie 50 paquets par seconde, le second mesure l'état du canal radio sur 64 fréquences voisines et le transmet au PC. Les cartes sont à 2 ou 4 mètres l'une de l'autre. Un filtre garde les variations de 0,1 à 0,5 Hz, soit 6 à 30 respirations par minute, puis une FFT trouve le rythme dominant. C'est une expérience : la respiration ne se lit bien que si la personne reste immobile.",
      en: 'The first ESP32 sends 50 packets per second; the second measures the radio channel on 64 neighbouring frequencies and passes it to the PC. The boards sit 2 to 4 metres apart. A filter keeps variations from 0.1 to 0.5 Hz, or 6 to 30 breaths per minute, then an FFT finds the dominant rate. This is an experiment: breathing only reads well when the person stays still.',
    },
    kpis: [
      { value: '64 SC', label: { fr: 'Sous-porteuses OFDM CSI', en: 'OFDM CSI Subcarriers' } },
      { value: '921 600 bds', label: { fr: 'Flux série temps réel', en: 'Live Serial Telemetry' } },
      { value: '0,1–0,5 Hz', label: { fr: 'Filtre Butterworth (6–30 BPM)', en: 'Butterworth (6–30 BPM)' } },
      { value: '50 Hz UDP', label: { fr: 'Sondage RF continu TX→RX', en: 'Continuous TX→RX Ping' } },
    ],
    tags: ['Wi-Fi CSI 2,4 GHz', 'ESP32 TX/RX', 'DSP Python / SciPy', 'Butterworth SOS', 'FFT Respiration', 'Radar Passif'],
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
        summary: { fr: 'Liaison radio Wi-Fi CSI dédiée (TX/RX) et chaîne DSP temps réel.', en: 'Dedicated TX/RX Wi-Fi CSI link and real-time DSP chain.' },
        bullets: {
          fr: ['Firmware TX émettant un flux UDP continu à 50 Hz vers le point d’accès ESP32 RX extracteur de CSI.', 'Chaîne SciPy/NumPy : fenêtrage 200 échantillons, filtrage Butterworth 0,1–0,5 Hz et extraction FFT du pic BPM.'],
          en: ['ESP32 TX firmware streaming 50 Hz UDP bursts to an ESP32 RX Access Point dumping 64-subcarrier CSI vectors.', 'SciPy/NumPy DSP pipeline: 200-sample rolling buffer, 0.1–0.5 Hz Butterworth filter, and Hanning FFT BPM estimator.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Calibration des seuils d’état et diagnostic série bas niveau.', en: 'State threshold calibration and low-level serial diagnostics.' },
        bullets: {
          fr: ['Journalisation temps réel du débit effectif (~8,5 Hz utile), détection de paquets perdus et validation pièce vide / immobile / passage.'],
          en: ['Live logging of effective sampling rate (~8.5 Hz), packet-drop watchdog, and empty/static/motion classification validation.'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'RADAR PASSIF WI-FI 2,4 GHZ · ESP32 TX/RX → BUTTERWORTH → FFT BPM', en: '2.4 GHZ PASSIVE WI-FI RADAR · ESP32 TX/RX → BUTTERWORTH → FFT BPM' },
      nodes: [
        {
          id: 'tx',
          eyebrow: 'ÉMETTEUR RF',
          title: { fr: 'ESP32 TX (UDP)', en: 'ESP32 TX (UDP)' },
          spec: '2.4 GHz · 50 Hz',
          inspector: {
            fr: 'Se connecte automatiquement au réseau ESP32-CSI-Sensing et émet un train continu de trames UDP à 50 Hz sur batterie 5 V.',
            en: 'Auto-connects to ESP32-CSI-Sensing AP and transmits continuous 50 Hz UDP probe packets on 5 V battery.',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'rx',
          eyebrow: 'RÉCEPTEUR CSI',
          title: { fr: 'ESP32 RX (AP)', en: 'ESP32 RX (AP)' },
          spec: '64 Sous-porteuses · 921k',
          inspector: {
            fr: 'Extrait la réponse impulsionnelle complexe du canal (64 sous-porteuses OFDM) + RSSI et pousse chaque vecteur en UART 921 600 bauds.',
            en: 'Extracts complex channel response across 64 OFDM subcarriers + RSSI and streams frames over 921,600 baud UART.',
          },
          layer: 'hardware',
          x: 208,
          y: 55,
          w: 164,
        },
        {
          id: 'dsp',
          eyebrow: 'TRAITEMENT DSP',
          title: { fr: 'Butterworth SOS', en: 'Butterworth SOS' },
          spec: '0.1–0.5 Hz · 200 pts',
          inspector: {
            fr: 'Filtre passe-bande d’ordre 2 isolant les micro-mouvements thoraciques (6–30 BPM) et calculant la variance glissante σ.',
            en: '2nd-order SOS bandpass isolating chest micro-motion (6–30 BPM) alongside rolling variance σ classification.',
          },
          layer: 'firmware',
          x: 402,
          y: 55,
          w: 162,
        },
        {
          id: 'fft',
          eyebrow: 'CLASSIFICATION',
          title: { fr: 'FFT & Statut Live', en: 'FFT & Live Status' },
          spec: 'Présence · BPM',
          inspector: {
            fr: 'Transformée de Fourier rapide identifiant la fréquence respiratoire en BPM et bannière temps réel (Vide / Présence / Mouvement).',
            en: 'Fast Fourier Transform estimating breathing frequency in BPM with live room-state telemetry.',
          },
          layer: 'software',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'tx', to: 'rx', label: 'Fresnel 2.4G', tone: 'copper' },
        { from: 'rx', to: 'dsp', label: 'UART 921k' },
        { from: 'dsp', to: 'fft', label: '0.1–0.5 Hz', tone: 'copper' },
      ],
    },
    simulator: 'wifi-csi-breathing',
    gallery: [
      { src: '/media/wifi-csi-signal.webp', caption: { fr: 'Pipeline DSP Wi-Fi CSI : sous-porteuses 2,4 GHz, onde respiratoire Butterworth 0,1–0,5 Hz et pic FFT (BPM)', en: 'Wi-Fi CSI DSP pipeline: 2.4 GHz subcarriers, 0.1–0.5 Hz Butterworth breathing wave, and FFT BPM peak' } },
    ],
  },
  {
    slug: 'vna-modelisation-rf-usimmics',
    title: {
      fr: 'Comportement réel des composants jusqu’à 1,3 GHz',
      en: 'How real components behave up to 1.3 GHz',
    },
    subtitle: {
      fr: 'BUT3 GEII S5 · Analyseur de réseau, abaque de Smith et uSimmics',
      en: 'BUT3 GEII S5 · Network analyser, Smith chart and uSimmics',
    },
    pole: 'rf-sdr',
    origin: 'SAE',
    period: 'Nov. — Déc. 2026',
    cover: '/media/vna-s1p-impedance.webp',
    accentHex: '#D97706',
    modelKind: 'vna-analyzer',
    stageLabel: 'PLANAR TR1300/1 · 300 KHZ–1.3 GHZ · TOUCHSTONE .S1P',
    summary: {
      fr: "À haute fréquence, un condensateur finit par se comporter comme une bobine. J'ai mesuré cinq composants à l'analyseur de réseau, puis reproduit leur comportement réel en simulation.",
      en: 'At high frequency, a capacitor eventually behaves like a coil. I measured five components on a network analyser, then reproduced their real behaviour in simulation.',
    },
    context: {
      fr: 'Travaux pratiques de haute fréquence, sur un analyseur Planar TR1300/1 étalonné avant chaque série. Chaque composant est mesuré en 2 001 points de 300 kHz à 1,3 GHz, puis converti en impédance sous uSimmics. On y lit la fréquence à partir de laquelle il ne joue plus son rôle, et ses défauts : inductance des pattes, résistance et capacité parasites.',
      en: 'High-frequency lab work on a Planar TR1300/1 analyser, calibrated before each series. Each component is measured at 2,001 points from 300 kHz to 1.3 GHz, then converted to impedance in uSimmics. The curves show the frequency at which it stops doing its job, and its flaws: lead inductance, stray resistance and capacitance.',
    },
    kpis: [
      { value: '1,3 GHz', label: { fr: 'Balayage VNA (2 001 pts)', en: 'VNA Sweep (2,001 pts)' } },
      { value: '13,2 → 23 MHz', label: { fr: 'Limite : à pattes → en surface', en: 'Limit: leaded → surface-mount' } },
      { value: '242,5 MHz', label: { fr: 'Limite de la bobine', en: 'Coil limit' } },
      { value: '15,95 MHz', label: { fr: 'Résonance du quartz', en: 'Crystal resonance' } },
    ],
    tags: ['VNA Planar TR1300/1', 'Touchstone .s1p', 'Abaque de Smith', 'uSimmics', 'Calibrage SOL', 'SRF / ESL / EPC'],
    tradeoffs: [
      {
        decision: {
          fr: 'Comparer le même condensateur en version à pattes et en version montée en surface.',
          en: 'Compare the same capacitor in leaded and surface-mount versions.',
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
        summary: { fr: 'Calibrage SOL 50 Ω et acquisition vectorielle S11 (Re/Im).', en: '50 Ω SOL calibration and vector S11 (Re/Im) sweeps.' },
        bullets: {
          fr: ['Vérification des 3 étalons Short / Open / Load 50 Ω sur abaque de Smith.', 'Relevé des fréquences d’auto-résonance (13,2 MHz, 23,0 MHz, 15,95 MHz, 75,4 MHz, 242,5 MHz).'],
          en: ['Verified Short / Open / 50 Ω Load standards directly on the Smith Chart.', 'Extracted real self-resonant frequencies (13.2, 23.0, 15.95, 75.4, and 242.5 MHz).'],
        },
      },
      {
        key: 'concevoir',
        summary: { fr: 'Conversion stoz(S11) et identification de modèles équivalents RLC.', en: 'stoz(S11) conversion and equivalent RLC parasitic modeling.' },
        bullets: {
          fr: ['Exploitation directe des 8 fichiers Touchstone .s1p dans uSimmics (300 kHz – 1,3 GHz) pour identifier les composants réels.'],
          en: ['Imported all 8 real Touchstone .s1p datasets into uSimmics (300 kHz – 1.3 GHz) to synthesize equivalent RF models.'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'MÉTROLOGIE RF · CALIBRAGE SOL → PLANAR TR1300/1 → MODÈLES USIMMICS', en: 'RF METROLOGY · SOL CAL → PLANAR TR1300/1 → USIMMICS MODELS' },
      nodes: [
        {
          id: 'sol',
          eyebrow: 'ÉTAPE 1',
          title: { fr: 'Calibrage SOL 50 Ω', en: '50 Ω SOL Cal Kit' },
          spec: 'Short · Open · Load',
          inspector: {
            fr: 'Positionnement du plan de référence au connecteur SMA pour éliminer les erreurs systématiques de directivité et de câble.',
            en: 'Sets the measurement reference plane right at the SMA port to cancel fixture and cable phase errors.',
          },
          layer: 'safety',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'vna',
          eyebrow: 'INSTRUMENT',
          title: { fr: 'Planar TR1300/1', en: 'Planar TR1300/1 VNA' },
          spec: '300 kHz – 1.3 GHz',
          inspector: {
            fr: 'Balayage logarithmique 2 001 points mesurant le coefficient de réflexion complexe S11 (partie réelle & imaginaire) des 5 DUT.',
            en: '2,001-point logarithmic sweep measuring complex S11 reflection (Re/Im) across all 5 passive DUTs.',
          },
          layer: 'rf',
          x: 208,
          y: 55,
          w: 164,
        },
        {
          id: 's1p',
          eyebrow: 'DONNÉES .S1P',
          title: { fr: '8 Fichiers Touchstone', en: '8 Touchstone Files' },
          spec: 'CMS · THT · L · Quartz',
          inspector: {
            fr: 'Archive brute Re/Im exploitée à la fois sous uSimmics (stoz) et en post-traitement Python/NumPy pour tracer |Z(f)| et Smith.',
            en: 'Raw Re/Im Touchstone files analyzed in both uSimmics (stoz) and Python/NumPy to plot |Z(f)| and Smith trajectories.',
          },
          layer: 'firmware',
          x: 402,
          y: 55,
          w: 162,
        },
        {
          id: 'model',
          eyebrow: 'EXTRACTION',
          title: { fr: 'Modèles Parasites', en: 'Parasitic RLC Models' },
          spec: 'SRF · ESL · EPC · ESR',
          inspector: {
            fr: 'Identification des zones capacitives/inductives et choix technologique CMS pour les cartes haute fréquence.',
            en: 'Quantifies capacitive/inductive crossover points and guides SMD decoupling selection on high-speed PCBs.',
          },
          layer: 'software',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'sol', to: 'vna', label: 'Ref 50 Ω' },
        { from: 'vna', to: 's1p', label: 'S11 Re/Im', tone: 'copper' },
        { from: 's1p', to: 'model', label: 'Z = stoz(S11)', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/vna-s1p-impedance.webp', caption: { fr: 'Courbes réelles |Z(f)| et |S11| mesurées au VNA Planar TR1300/1 (SRF THT 13,2 MHz vs CMS 23,0 MHz, bobine 242,5 MHz)', en: 'Measured |Z(f)| and |S11| VNA sweeps on Planar TR1300/1 (THT SRF 13.2 MHz vs SMD 23.0 MHz, inductor 242.5 MHz)' } },
      { src: '/media/vna-s1p-smith.webp', caption: { fr: 'Abaque de Smith réel : étalons SOL 50 Ω (gauche) et trajectoires S11 CMS / THT / Bobine (droite)', en: 'Measured Smith Chart: 50 Ω SOL calibration standards (left) and SMD / THT / Inductor S11 arcs (right)' } },
    ],
  },
];

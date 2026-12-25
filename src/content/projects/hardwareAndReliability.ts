import type { ProjectEntry } from './schema';

export const hardwareAndReliabilityProjects: ProjectEntry[] = [
  {
    slug: 'stage-tokyo-tft',
    title: {
      fr: "Système d'Acquisition Bioélectronique TFT (V3.1)",
      en: 'Bioelectronic TFT Acquisition System (V3.1)',
    },
    subtitle: {
      fr: 'Stage de Recherche · Université de Tokyo (IIS / LIMMS)',
      en: 'Research Internship · The University of Tokyo (IIS / LIMMS)',
    },
    pole: 'hardware-pcb',
    origin: 'RECHERCHE',
    period: 'Avr — Juin 2026',
    isFlagship: true,
    cover: '/media/tft-matrix.webp',
    accentHex: '#10B981',
    modelKind: 'pcb-bio',
    stageLabel: 'UTOKYO IIS · 4-LAYER PCB V3.1 · PHOTOMOS',
    summary: {
      fr: "À l'Université de Tokyo, j'ai conçu et routé la version 3.1 d'une carte 4 couches qui adresse une matrice de 32 × 32 transistors TFT, destinée à l'étude de cellules cardiaques. J'ai aussi écrit le firmware Arduino et l'interface de mesure en anglais et en japonais.",
      en: 'At the University of Tokyo, I designed and routed version 3.1 of a 4-layer board that addresses a 32 × 32 TFT transistor array built to study heart cells. I also wrote the Arduino firmware and the measurement interface, in English and Japanese.',
    },
    context: {
      fr: "Stage de 10 semaines (8 avril au 12 juin 2026) à l'Institute of Industrial Science, campus de Komaba, encadré par la Pr Agnès Tixier-Mita (note : 16,08/20). La première carte n'offrait que 32 voies, alors que la matrice en demande 64 : 32 grilles et 32 lignes de lecture. Un multiplexeur avait aussi été détruit par une erreur d'ordre de mise sous tension. La version 3.1 corrige les deux : un second étage de multiplexage et un relais PhotoMOS qui isole l'entrée tant que la carte n'est pas alimentée. Elle est conçue, simulée et routée ; les essais avec cellules restent à faire.",
      en: 'A 10-week internship (April 8 to June 12, 2026) at the Institute of Industrial Science, Komaba campus, supervised by Prof. Agnès Tixier-Mita (grade: 16.08/20). The first board had only 32 channels, while the array needs 64: 32 gates and 32 readout lines. A multiplexer had also been destroyed by a power-up sequencing mistake. Version 3.1 fixes both: a second multiplexing stage, and a PhotoMOS relay that isolates the input until the board is powered. It is designed, simulated and routed; tests with cells are still to come.',
    },
    kpis: [
      { value: '4 couches', label: { fr: 'PCB KiCad, version 3.1', en: 'KiCad PCB, version 3.1' } },
      { value: '16,08/20', label: { fr: 'Note officielle S4', en: 'Official S4 Grade' } },
      { value: '1 MΩ → 700 kΩ', label: { fr: 'Dérive en milieu salin, 30 min', en: 'Drift in saline over 30 min' } },
      { value: '32 + 32', label: { fr: 'Voies grille et lecture', en: 'Gate and readout channels' } },
    ],
    tags: ['KiCad 4L', 'PhotoMOS AQY212EH', 'Agilent 4294A', 'Arduino', 'Python Tkinter', 'Bioélectronique'],
    tradeoffs: [
      {
        decision: {
          fr: 'Placer un relais opto-isolé PhotoMOS (AQY212EH) avant le premier multiplexeur.',
          en: 'Put an opto-isolated PhotoMOS relay (AQY212EH) ahead of the first multiplexer.',
        },
        outcome: {
          fr: 'Un signal appliqué trop tôt n’atteint plus le TMUX6209 : la panne qui avait détruit la première puce ne peut plus se reproduire de cette façon, et le relais fermé ne déforme pas la mesure.',
          en: 'A signal applied too early no longer reaches the TMUX6209, so the fault that destroyed the first chip cannot happen that way again, and the closed relay does not distort the measurement.',
        },
      },
      {
        decision: {
          fr: 'Lire 3 boutons sur 2 broches avec des doubles diodes BAV70, l’Arduino Nano n’ayant plus assez d’entrées.',
          en: 'Read 3 buttons on 2 pins using BAV70 dual diodes, because the Arduino Nano had run out of inputs.',
        },
        outcome: {
          fr: 'La carte garde un écran et des commandes locales, et l’interface Python enregistre chaque mesure au fil de l’eau pour ne rien perdre en cas de coupure.',
          en: 'The board keeps a screen and local controls, and the Python interface logs every measurement as it goes so nothing is lost in a crash.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: {
          fr: 'Carte 4 couches, protection de l’entrée et logiciel de commande.',
          en: '4-layer board, input protection and control software.',
        },
        bullets: {
          fr: [
            'Routage complet du PCB 4 couches (V3.1) sous KiCad adapté au protocole différentiel.',
            'Lecture de 3 boutons sur 2 broches par diodes BAV70 et pilotage firmware Arduino V3.1.',
            'Interface Python Tkinter bilingue EN/JP avec journalisation sécurisée.',
          ],
          en: [
            'Full 4-layer PCB (V3.1) routing in KiCad adapted for differential bioelectronic probing.',
            '3 buttons read on 2 pins via BAV70 diodes, driven by deterministic Arduino V3.1 firmware.',
            'Bilingual EN/JP Python Tkinter HMI with crash-safe BlackBox logging.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: {
          fr: 'Mesures d’impédance de 40 Hz à 1 MHz et essais en milieu salin.',
          en: 'Impedance measurements from 40 Hz to 1 MHz and saline tests.',
        },
        bullets: {
          fr: [
            'Mesures Agilent 4294A mettant en évidence le comportement capacitif et la baisse 1 MΩ → 700 kΩ (ionisation AC à 30 min).',
            'Caractérisation électrique de transistors TFT IGZO 4×4 (courbes Id-Vd vs Vgs en Python).',
          ],
          en: [
            'Agilent 4294A sweeps validating capacitive regime and discovering 1 MΩ → 700 kΩ AC ionization over 30 min.',
            'Electrical characterization of 4×4 IGZO TFT matrices (Id-Vd vs Vgs curves in Python).',
          ],
        },
      },
      {
        key: 'maintenir',
        summary: {
          fr: 'Panne du TMUX6209PWR expliquée, puis carte modifiée pour l’éviter.',
          en: 'TMUX6209PWR failure explained, then the board changed to avoid it.',
        },
        bullets: {
          fr: [
            'Rétro-ingénierie immédiate de la panne de séquençage et résolution du paradoxe de polarisation sans masse.',
            'Maintenance parallèle d’un microscope défectueux du laboratoire durant le réapprovisionnement CMS.',
          ],
          en: [
            'Immediate root-cause analysis of power-sequencing latch-up and floating-ground polarization paradox.',
            'Performed parallel maintenance on a faulty lab microscope while waiting for replacement SMD ICs.',
          ],
        },
      },
    ],
    diagram: {
      width: 860,
      height: 270,
      subtitle: { fr: 'CHAÎNE D’ACQUISITION DIFFÉRENTIELLE · PCB 4L V3.1', en: 'DIFFERENTIAL ACQUISITION CHAIN · 4L PCB V3.1' },
      nodes: [
        {
          id: 'gui',
          eyebrow: 'HOST SOFTWARE',
          title: { fr: 'IHM Python (EN/JP)', en: 'Python GUI (EN/JP)' },
          spec: 'Tkinter · BlackBox Log',
          inspector: {
            fr: 'Interface bilingue pilotant la séquence de commutation break-before-make (0,4 s) et enregistrant chaque campagne en temps réel.',
            en: 'Bilingual host interface orchestrating 0.4 s break-before-make switching and crash-safe data logging.',
          },
          layer: 'software',
          x: 18,
          y: 86,
          w: 162,
        },
        {
          id: 'mcu',
          eyebrow: 'FIRMWARE',
          title: { fr: 'Contrôleur Arduino', en: 'Arduino Controller' },
          spec: 'V3.1 · BAV70 Enc.',
          inspector: {
            fr: 'Pilote l’adressage des voies, décode les boutons via double diode BAV70 et verrouille l’ordre d’alimentation.',
            en: 'Controls channel addressing, decodes 3 buttons on 2 pins via BAV70 diodes, and enforces power sequencing.',
          },
          layer: 'firmware',
          x: 236,
          y: 86,
          w: 162,
        },
        {
          id: 'photomos',
          eyebrow: 'SAFETY STAGE',
          title: { fr: 'Relais PhotoMOS', en: 'PhotoMOS Isolation' },
          spec: 'AQY212EH · Opto',
          inspector: {
            fr: 'Relais ajouté sur la V3.1 : il isole l’entrée du multiplexeur TMUX6209PWR tant que les alimentations ne sont pas établies.',
            en: 'Relay added on V3.1: it isolates the TMUX6209PWR multiplexer input until the supplies are up.',
          },
          layer: 'safety',
          x: 462,
          y: 20,
          w: 166,
          h: 84,
        },
        {
          id: 'mux',
          eyebrow: '4-LAYER PCB',
          title: { fr: 'Matrice MUX + TFT', en: 'MUX + TFT Matrix' },
          spec: 'TMUX6209 · KiCad 4L',
          inspector: {
            fr: 'Routage 4 couches avec plans de masse/alimentation dédiés limitant les capacités parasites sur les électrodes bioélectroniques.',
            en: '4-layer stackup with dedicated GND/VCC planes minimizing parasitic capacitance across bioelectronic electrodes.',
          },
          layer: 'hardware',
          x: 462,
          y: 164,
          w: 166,
          h: 84,
        },
        {
          id: 'agilent',
          eyebrow: 'METROLOGY',
          title: { fr: 'Agilent 4294A', en: 'Agilent 4294A' },
          spec: 'Impedance · Saline',
          inspector: {
            fr: 'Analyseur d’impédance de précision mesurant le régime capacitif en solution saline (dérive d’ionisation AC 1 MΩ → 700 kΩ).',
            en: 'Precision impedance analyzer verifying capacitive behavior in saline fluid (1 MΩ → 700 kΩ AC ionization drift).',
          },
          layer: 'rf',
          x: 688,
          y: 86,
          w: 154,
        },
      ],
      edges: [
        { from: 'gui', to: 'mcu', label: 'UART' },
        { from: 'mcu', to: 'photomos', label: 'Ctrl', tone: 'copper' },
        { from: 'mcu', to: 'mux', label: 'Addr' },
        { from: 'photomos', to: 'mux', label: 'Iso', tone: 'copper' },
        { from: 'mux', to: 'agilent', label: 'Diff AC' },
      ],
    },
    simulator: 'tokyo-photomos',
    gallery: [
      { src: '/media/tokyo-bench-pcb.webp', caption: { fr: 'Carte bioélectronique MEANano sous tension sur paillasse à Tokyo (écran LCD TFT 31→32, alim & multimètre)', en: 'Powered MEANano bioelectronic PCB on the Tokyo lab bench (LCD showing TFT 31→32, bench PSU & DMM)' } },
      { src: '/media/tokyo-board-schema.webp', caption: { fr: 'Carte MEANano V3.1 : multiplexeurs, sorties coaxiales, écran et Arduino Nano', en: 'MEANano V3.1 board: multiplexers, coaxial outputs, display and Arduino Nano' } },
      { src: '/media/stage-tokyo-1.webp', caption: { fr: 'Banc de mesure au laboratoire IIS — Université de Tokyo (Komaba)', en: 'Lab test bench at IIS — The University of Tokyo (Komaba)' } },
      { src: '/media/stage-tokyo-2.webp', caption: { fr: 'Instrumentation Agilent 4294A et essais en milieu ionique', en: 'Agilent 4294A instrumentation and saline fluid validation' } },
      { src: '/media/tokyo-psu-12v.webp', caption: { fr: 'Alimentation symétrique ±12 V (71 mA mesurés) alimentant la chaîne d’acquisition', en: 'Symmetrical ±12 V bench supply (71 mA draw) powering the acquisition chain' } },
      { src: '/media/stage-tokyo-3.webp', caption: { fr: 'Environnement de recherche au campus de Komaba', en: 'Research environment at Komaba campus' } },
    ],
    documents: [
      { title: 'Internship Report — UTokyo IIS / LIMMS (EN)', url: '/docs/tokyo/Internship_report_UTokyo_Mathieu_Boubet.pdf', kind: 'PDF' },
    ],
  },
  {
    slug: 'ptut-ims-brasures',
    title: {
      fr: 'Monitoring In-Situ de Fiabilité de Brasures (72 Voies)',
      en: 'In-Situ Solder Joint Reliability Monitoring (72-Ch)',
    },
    subtitle: {
      fr: 'PTUT BUT3 GEII · Laboratoire IMS (Partenariat Aéronautique)',
      en: 'BUT3 Capstone · IMS Laboratory (Aerospace Partnership)',
    },
    pole: 'hardware-pcb',
    origin: 'RECHERCHE',
    period: 'Nov — Déc 2026',
    isFlagship: true,
    cover: '/media/ptut-optim-map.webp',
    accentHex: '#D97706',
    modelKind: 'thermal-chamber',
    stageLabel: 'IMS LAB · −55/+180°C · 100K MONTE-CARLO',
    summary: {
      fr: "Surveiller 72 joints de brasure pendant qu'ils vieillissent dans une enceinte entre −55 et +180 °C. J'ai cherché par simulation le meilleur point de mesure, puis écrit le logiciel qui pilote les appareils Keysight.",
      en: 'Monitoring 72 solder joints while they age in a chamber cycling between −55 and +180 °C. I used simulation to find the best measurement point, then wrote the software that drives the Keysight instruments.',
    },
    context: {
      fr: "Projet tutoré de BUT3 au laboratoire IMS, avec l'équipe Fiabilité. Les cartes de test doivent subir 3 000 cycles thermiques, soit environ 6 000 heures : il faut repérer une brasure qui casse sans arrêter l'essai. Le banc suit 120 voies résistives et 72 voies capacitives, chacune avec 15 condensateurs de 4,7 nF en parallèle. J'ai pris en charge l'analyse électrique, les simulations SPICE et Monte-Carlo et l'application Python qui lance les mesures sans installation.",
      en: 'A third-year team project at the IMS laboratory with the Reliability group. The test boards go through 3,000 thermal cycles, about 6,000 hours, so a cracking joint has to be spotted without stopping the test. The bench follows 120 resistive channels and 72 capacitive ones, each with 15 parallel 4.7 nF capacitors. I handled the electrical analysis, the SPICE and Monte-Carlo simulations, and the Python application that runs measurements with no installation.',
    },
    kpis: [
      { value: '100 000', label: { fr: 'Cartes simulées (Monte-Carlo)', en: 'Simulated boards (Monte-Carlo)' } },
      { value: '42 → 94,3 %', label: { fr: 'Tension de bus (simulée)', en: 'Bus voltage (simulated)' } },
      { value: '72 voies', label: { fr: 'Capacitives surveillées', en: 'Capacitive channels monitored' } },
      { value: '75 Hz / 22 kΩ', label: { fr: 'Point de mesure retenu', en: 'Chosen measurement point' } },
    ],
    tags: ['uSimmics SPICE', 'Monte-Carlo', 'Python PyVISA', 'Keysight 34970A', 'Fiabilité', 'Instrumentation'],
    tradeoffs: [
      {
        decision: {
          fr: 'Abandonner le réglage d’origine (1 612 Hz / 2 kΩ) pour 75 Hz / 22 kΩ.',
          en: 'Replace the original setting (1,612 Hz / 2 kΩ) with 75 Hz / 22 kΩ.',
        },
        outcome: {
          fr: 'En simulation, la tension de bus passe de 42 à 94,3 % : le générateur n’est plus surchargé. 75 Hz évite aussi le secteur et ses harmoniques (50 et 100 Hz).',
          en: 'In simulation, bus voltage rises from 42 to 94.3%: the generator is no longer overloaded. 75 Hz also stays clear of mains hum and its harmonics (50 and 100 Hz).',
        },
      },
      {
        decision: {
          fr: 'Mesurer un rapport de tensions (V_R / V_bus) et calibrer les résistances ±5 % au démarrage.',
          en: 'Measure a voltage ratio (V_R / V_bus) and calibrate the ±5% resistors at start-up.',
        },
        outcome: {
          fr: 'Une variation du bus s’annule dans le rapport, et des résistances ordinaires suffisent. Dans la simulation, les 1,5 million d’états testés sont tous identifiés correctement.',
          en: 'A bus variation cancels out in the ratio, and ordinary resistors are enough. In simulation, all 1.5 million tested states were identified correctly.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: {
          fr: 'Modèle SPICE du banc et choix du point de mesure.',
          en: 'SPICE model of the bench and choice of measurement point.',
        },
        bullets: {
          fr: [
            'Simulation SPICE (uSimmics 5.9) et surfaces de réponse 3D identifiant le point optimal 75 Hz / 22 kΩ.',
            'Conception de la méthode ratiométrique H = V_R / V_bus et d’un algorithme d’auto-calibration à t=0.',
          ],
          en: [
            'uSimmics 5.9 SPICE simulations and 3D response surfaces locking the 75 Hz / 22 kΩ optimum.',
            'Designed ratiometric H = V_R / V_bus extraction and analytical t=0 auto-calibration.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: {
          fr: 'Étude statistique et comparaison avec la paillasse.',
          en: 'Statistical study and comparison with the bench.',
        },
        bullets: {
          fr: [
            '100 000 cartes simulées : le nombre de condensateurs fissurés est retrouvé dans tous les cas simulés.',
            'Écart de −176 mV dès la première brasure fissurée, soit 20 fois le bruit simulé.',
          ],
          en: [
            '100,000 simulated boards: the number of cracked capacitors is recovered in every simulated case.',
            'A −176 mV step on the very first cracked joint, 20 times the simulated noise.',
          ],
        },
      },
      {
        key: 'implanter',
        summary: {
          fr: 'Application Windows portable pour le banc d’essai.',
          en: 'Portable Windows application for the test bench.',
        },
        bullets: {
          fr: [
            'Package autonome (Python 3.13.1 embarqué + PyVISA + ptut_core.py) utilisable sans droits admin ni Internet.',
            'Mode --simulate hors ligne et sauvegarde CSV sécurisée par flush + fsync toutes les mesures.',
          ],
          en: [
            'Self-contained bundle (embedded Python 3.13.1 + PyVISA + ptut_core.py) running with zero admin privileges.',
            'Offline --simulate mode and power-loss-safe CSV logging via flush + fsync.',
          ],
        },
      },
    ],
    diagram: {
      width: 780,
      height: 215,
      subtitle: { fr: 'BANC IN-SITU −55/+180 °C · 72 VOIES CAPACITIVES + 120 DC', en: 'IN-SITU −55/+180 °C BENCH · 72 CAPACITIVE + 120 DC CH' },
      nodes: [
        {
          id: 'gbf',
          eyebrow: 'EXCITATION',
          title: { fr: 'GBF Keysight 33220A', en: 'Keysight 33220A' },
          spec: '75 Hz · 12.9 mA rms',
          inspector: {
            fr: 'Générateur sinus à 75 Hz, loin du 50 et du 100 Hz du secteur. En simulation, la tension de bus atteint 94,3 % et le courant garde une marge de 5,5.',
            en: '75 Hz sine generator, away from the 50 and 100 Hz of the mains. In simulation, bus voltage reaches 94.3% and current keeps a 5.5× margin.',
          },
          layer: 'rf',
          x: 20,
          y: 58,
          w: 165,
        },
        {
          id: 'vt',
          eyebrow: 'ENCEINTE VRT',
          title: { fr: 'Cartes Test (−55/+180°C)', en: 'Test Boards (−55/+180°C)' },
          spec: '72×15 MLCC · R=22 kΩ',
          inspector: {
            fr: '3 000 cycles thermiques (~6 000 h) fissurant progressivement les joints de brasure des 15 condensateurs MLCC 4,7 nF par voie.',
            en: '3,000 thermal cycles (~6,000 h) progressively cracking solder joints across 15 parallel 4.7 nF MLCCs per channel.',
          },
          layer: 'hardware',
          x: 215,
          y: 58,
          w: 170,
        },
        {
          id: 'daq',
          eyebrow: 'MULTIPLEXAGE',
          title: { fr: 'Keysight 34970A/80A', en: 'Keysight 34970A/80A' },
          spec: '34901A · Filtre 20 Hz',
          inspector: {
            fr: 'Scrutation séquentielle 60 s/scan limitant l’usure des relais (~360k cycles vs limite 10⁸) tout en mesurant V_R et V_bus.',
            en: '60 s/scan polling keeping relay wear far below limits (~360k vs 10⁸ cycles) while capturing both V_R and V_bus.',
          },
          layer: 'firmware',
          x: 415,
          y: 58,
          w: 165,
        },
        {
          id: 'suite',
          eyebrow: 'PORTABLE SUITE',
          title: { fr: 'ptut_core.py (PyVISA)', en: 'ptut_core.py (PyVISA)' },
          spec: 'Auto-Cal t=0 · fsync',
          inspector: {
            fr: 'Calcul du rapport V_R / V_bus, calibration au démarrage et fichier CSV écrit au fil de l’eau pour survivre à une coupure.',
            en: 'Computes the V_R / V_bus ratio, calibrates at start-up and writes the CSV as it goes so it survives a power cut.',
          },
          layer: 'software',
          x: 608,
          y: 58,
          w: 152,
        },
      ],
      edges: [
        { from: 'gbf', to: 'vt', label: '75 Hz AC', tone: 'copper' },
        { from: 'vt', to: 'daq', label: 'V_R & V_bus' },
        { from: 'daq', to: 'suite', label: 'SCPI / GPIB' },
      ],
    },
    simulator: 'ptut-brasures',
    gallery: [
      { src: '/media/ptut-optim-map.webp', caption: { fr: 'Carte d’optimisation continue (Vpp, Imax GBF, temps de balayage) verrouillant l’optimum 75 Hz / 22 kΩ', en: 'Continuous optimization map (Vpp, GBF current, scan speed) locking the 75 Hz / 22 kΩ optimum' } },
      { src: '/media/ptut-bench-val.webp', caption: { fr: 'Validation expérimentale paillasse vs modèle analytique RC (10 Hz–1 kHz, R² = 0,99990, +0,04 % à 75 Hz)', en: 'Bench validation vs RC analytical model (10 Hz–1 kHz, R² = 0.99990, +0.04% error at 75 Hz)' } },
      { src: '/media/ptut-oven-drift.webp', caption: { fr: 'Mesures réelles en étuve (−55 °C à +180 °C) : stabilité à froid et régression thermique du substrat FR4', en: 'Thermal chamber measurements (−55 °C to +180 °C): cold stability and FR4 substrate drift regression' } },
      { src: '/media/ptut-dynamic-detect.webp', caption: { fr: 'Algorithme de détection dynamique (temps + température + dérivée) capturant cassures (+) et re-contacts (−)', en: 'Dynamic detection pipeline (time + temperature + derivative) capturing solder cracks (+) and re-contacts (−)' } },
    ],
  },
  {
    slug: 'jrc-mj-pcb-simavr',
    title: {
      fr: 'JRC — Carte de jeu USB et firmware testé sous simavr',
      en: 'JRC — USB game board with simavr-tested firmware',
    },
    subtitle: {
      fr: 'SAE S5 (BUT3 GEII · EQ14) · PCB, firmware AVR et logiciel PC',
      en: 'S5 project (BUT3 GEII · EQ14) · PCB, AVR firmware and PC software',
    },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'Sept — Déc 2026',
    cover: '/media/jrc-sim-uart.webp',
    accentHex: '#10B981',
    modelKind: 'pcb-jrc',
    stageLabel: 'KICAD V3 · 80 × 80 MM · SIMAVR · <100 MA USB',
    summary: {
      fr: "Une carte USB de 80 × 80 mm pour un jeu de rapidité à plusieurs : 4 boutons, 4 LED RGB, un buzzer et un ATmega328P. Le firmware a été testé dans un simulateur avant l'arrivée des cartes.",
      en: 'An 80 × 80 mm USB board for a multiplayer reaction game: 4 buttons, 4 RGB LEDs, a buzzer and an ATmega328P. The firmware was tested in a simulator before the boards arrived.',
    },
    context: {
      fr: "Projet de semestre 5 en équipe. La carte doit pouvoir être fabriquée à 50 exemplaires pour moins de 800 € HT et ne jamais dépasser les 100 mA d'un port USB. Elle est routée sous KiCad en 2 couches : composants montés en surface, boutons traversants pour encaisser les appuis. Pour gagner du temps, nous avons fait tourner le firmware compilé dans simavr, qui reproduit l'ATmega cycle par cycle.",
      en: 'A semester 5 team project. The board must be producible in a run of 50 for under €800 before tax, and never draw more than the 100 mA a USB port allows. It is a 2-layer KiCad layout with surface-mount parts, and through-hole buttons to take the hits. To save time, we ran the compiled firmware in simavr, which reproduces the ATmega cycle by cycle.',
    },
    kpis: [
      { value: '78,9 mA', label: { fr: 'Pire cas calculé (< 100 mA)', en: 'Computed worst case (< 100 mA)' } },
      { value: '0,78 ms', label: { fr: 'Appui → buzzer (simulé)', en: 'Press → buzzer (simulated)' } },
      { value: '21 / 21', label: { fr: 'Scénarios simavr réussis', en: 'simavr scenarios passed' } },
      { value: '~9,30 €', label: { fr: 'Coût HT par carte', en: 'Cost per board, before tax' } },
    ],
    tags: ['KiCad CMS', 'ATmega328P-AU', 'CY7C65213 USB', 'simavr', 'Python pyserial', 'Timer 2 PWM'],
    tradeoffs: [
      {
        decision: {
          fr: 'Quartz 16 MHz ±30 ppm pour le chronométrage, et condensateur de 1 µF en série avec le buzzer.',
          en: 'A 16 MHz ±30 ppm crystal for timing, and a 1 µF capacitor in series with the buzzer.',
        },
        outcome: {
          fr: '0,45 ms de dérive au plus sur une partie de 15 s, et le buzzer piézo ne reçoit jamais de courant continu.',
          en: 'At most 0.45 ms of drift over a 15 s game, and the piezo buzzer never sees direct current.',
        },
      },
      {
        decision: {
          fr: 'Exécuter le vrai fichier .hex dans simavr et modéliser la liaison série bit par bit.',
          en: 'Run the actual .hex file in simavr and model the serial link bit by bit.',
        },
        outcome: {
          fr: 'Aucune erreur sur plus de 29 000 octets simulés malgré 2,12 % d’écart de débit, et 21 scénarios vérifiés avant de souder.',
          en: 'No error over more than 29,000 simulated bytes despite a 2.12% baud-rate offset, and 21 scenarios checked before soldering.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Carte KiCad V3 pensée pour le coût, le courant et la fabrication.', en: 'KiCad V3 board designed around cost, current and manufacturing.' },
        bullets: {
          fr: [
            'Les 18 broches utiles de l’ATmega328P suffisent, sans circuit d’extension ; un CY7C65213 assure la liaison USB.',
            'Résistances LED RGB asymétriques (390 Ω / 680 Ω) équilibrant luminance et plafond 100 mA USB.',
          ],
          en: [
            'The 18 usable ATmega328P pins are enough without an I/O expander; a CY7C65213 handles the USB link.',
            'Asymmetric RGB LED resistors (390 Ω / 680 Ω) balancing white luminance under strict 100 mA USB budget.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Trois simulations reproductibles, puis essais sur la carte.', en: 'Three reproducible simulations, then tests on the board.' },
        bullets: {
          fr: [
            'Simulation cycle-accurate du .hex : latence appui → buzzer de 783,8 µs (max 798,1 µs), boucle < 100 µs.',
            'Vérification matérielle complète sur carte réelle (DDV) et banc de test Python intégré.',
          ],
          en: [
            'Cycle-accurate .hex simulation: 783.8 µs mean button-to-buzzer latency (798.1 µs max), loop < 100 µs.',
            'Complete physical verification on assembled boards plus built-in Python protocol test bench.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'ARCHITECTURE USB MULTI-CARTES · FIRMWARE NON-BLOQUANT', en: 'MULTI-BOARD USB ARCHITECTURE · NON-BLOCKING FIRMWARE' },
      nodes: [
        {
          id: 'pc',
          eyebrow: 'SUPERVISEUR PC',
          title: { fr: 'GUI Python (1–4 Joueurs)', en: 'Python GUI (1–4 Players)' },
          spec: 'pyserial · Auto-VID',
          inspector: {
            fr: 'Module central (1 165 lignes) détectant automatiquement les cartes USB (Cypress/FTDI), orchestrant les manches et offrant un mode SIMULATION.',
            en: '1,165-line central supervisor auto-detecting USB VIDs, running multi-player rounds, and offering hardware-free simulation.',
          },
          layer: 'software',
          x: 20,
          y: 55,
          w: 170,
        },
        {
          id: 'usb',
          eyebrow: 'BRIDGE CMS',
          title: { fr: 'USB-UART CY7C65213', en: 'CY7C65213 USB-UART' },
          spec: '115 200 bds · BAT54S',
          inspector: {
            fr: 'Embase USB-B latérale découplée (100 nF X7R) + double diode Schottky BAT54S fiabilisant l’auto-reset DTR.',
            en: 'Side USB-B receptacle with 100 nF X7R shield decoupling + BAT54S dual Schottky diode on DTR auto-reset.',
          },
          layer: 'hardware',
          x: 220,
          y: 55,
          w: 165,
        },
        {
          id: 'avr',
          eyebrow: 'MCU TQFP-32',
          title: { fr: 'ATmega328P-AU', en: 'ATmega328P-AU' },
          spec: '16 MHz ±30ppm · 19% Flash',
          inspector: {
            fr: 'Automate non-bloquant (0 delay(), 0 String dynamique, 354 o RAM), anti-rebond instantané sur premier front 20 ms.',
            en: 'Zero-delay, zero-heap state machine (354 B RAM), instant first-edge 20 ms debounce, EEPROM serial ID.',
          },
          layer: 'firmware',
          x: 415,
          y: 55,
          w: 160,
        },
        {
          id: 'io',
          eyebrow: 'HMI & AUDIO',
          title: { fr: '4 LEDs RGB + Buzzer', en: '4 RGB LEDs + Buzzer' },
          spec: 'Timer 2 · 78.9 mA max',
          inspector: {
            fr: '4 boutons en pull-up interne, 4 LEDs RGB CMS équilibrées et buzzer piézo piloté en matériel (OC2A + capa 1 µF DC-blocking).',
            en: '4 internal pull-up switches, 4 balanced SMD RGB LEDs, and hardware OC2A piezo driver with 1 µF DC-blocking cap.',
          },
          layer: 'safety',
          x: 602,
          y: 55,
          w: 140,
        },
      ],
      edges: [
        { from: 'pc', to: 'usb', label: 'USB 5V' },
        { from: 'usb', to: 'avr', label: 'UART 115k' },
        { from: 'avr', to: 'io', label: 'PWM / GPIO', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/jrc-sim-uart.webp', caption: { fr: 'SIM01 : Tolérance bit-à-bit du débit UART 115 200 bauds (>29 000 octets sans erreur)', en: 'SIM01: Bit-level UART 115,200 baud tolerance curve (>29,000 error-free bytes)' } },
      { src: '/media/jrc-pcb-fcu.webp', caption: { fr: 'Routage cuivre face supérieure KiCad V3 (ATmega328P-AU TQFP-32 & pont USB-UART CY7C65213)', en: 'KiCad V3 top copper routing (ATmega328P-AU TQFP-32 & CY7C65213 USB-UART bridge)' } },
      { src: '/media/jrc-pcb-bcu.webp', caption: { fr: 'Routage cuivre face inférieure, KiCad V3', en: 'Bottom copper layer, KiCad V3' } },
    ],
  },
  {
    slug: 'flipper-addams-family',
    title: {
      fr: 'Restauration Flipper Bally 1992 — The Addams Family',
      en: '1992 Bally Pinball Restoration — The Addams Family',
    },
    subtitle: {
      fr: 'Rétro-Ingénierie WPC & Paillasse Personnelle de Réparation',
      en: 'WPC Reverse Engineering & Personal Repair Workbench',
    },
    pole: 'hardware-pcb',
    origin: 'PERSO',
    period: 'Fév. 2026',
    cover: '/media/flipper-addams.webp',
    accentHex: '#D97706',
    modelKind: 'electromech',
    stageLabel: 'BALLY WPC 1992 · REVERSE ENGINEERING · REWORK',
    summary: {
      fr: "Remise en marche d'un flipper Bally de 1992, The Addams Family : lecture des schémas d'époque, recherche des pannes au multimètre et remplacement des seuls composants défectueux.",
      en: 'Bringing a 1992 Bally pinball machine, The Addams Family, back to life: reading the original schematics, tracing faults with a multimeter and replacing only the failed parts.',
    },
    context: {
      fr: "Un flipper mélange tout ce que j'ai étudié : alimentations, électronique de puissance, logique et mécanique. J'ai travaillé seul sur celui-ci, bloc par bloc : d'abord les alimentations, puis la matrice de contacts, les bobines et enfin les portes logiques.",
      en: 'A pinball machine brings together everything I have studied: power supplies, power electronics, logic and mechanics. I worked on this one alone, block by block: power supplies first, then the switch matrix, the coils and finally the logic gates.',
    },
    kpis: [
      { value: 'WPC 1992', label: { fr: 'Architecture Bally', en: 'Bally Architecture' } },
      { value: 'Seul', label: { fr: 'Du diagnostic à la remise en marche', en: 'From diagnosis to restart' } },
      { value: 'Air Chaud', label: { fr: 'Rework CMS & traversant', en: 'SMD & THT Rework' } },
      { value: 'En marche', label: { fr: 'Après réparation', en: 'After repair' } },
    ],
    tags: ['Rétro-ingénierie', 'Bally WPC', 'Micro-soudure', 'Air chaud', 'Datasheets', 'Maintenance'],
    tradeoffs: [
      {
        decision: {
          fr: 'Diagnostic systématique par isolation de sous-ensembles (alimentations, matrice switchs, bobines, portes logiques) via les schémas constructeur.',
          en: 'Systematic subsystem fault isolation (power rails, switch matrix, solenoids, logic gates) using factory WPC schematics.',
        },
        outcome: {
          fr: 'Remplacement ciblé des composants défectueux (résistances, bobines, portes logiques, soudures sèches) sans changer des cartes entières.',
          en: 'Targeted component-level replacement (resistors, coils, logic gates, cold joints) instead of costly whole-board swaps.',
        },
      },
    ],
    geii: [
      {
        key: 'verifier',
        summary: { fr: 'Analyse des schémas électriques WPC et tests de continuité.', en: 'WPC schematic analysis and continuity probing.' },
        bullets: {
          fr: [
            'Lecture approfondie des datasheets et schémas constructeur de 1992.',
            'Isolation des pannes sur cartes de puissance/commande et contrôle des continuités.',
          ],
          en: [
            'In-depth reading of 1992 manufacturer service schematics and component datasheets.',
            'Fault isolation across power/driver boards and continuity testing.',
          ],
        },
      },
      {
        key: 'maintenir',
        summary: { fr: 'Intervention matérielle et remise en tension sécurisée.', en: 'Hardware rework and verified power-up.' },
        bullets: {
          fr: [
            'Remplacement des résistances, bobines et portes logiques HS, réfection des soudures endommagées.',
            'Validation fonctionnelle complète du plateau et des séquences de jeu.',
          ],
          en: [
            'Replaced faulty resistors, solenoid coils, and logic ICs; reflowed damaged solder joints.',
            'Full functional verification of playfield solenoids and game sequences.',
          ],
        },
      },
    ],
    gallery: [
      { src: '/media/flipper-addams.webp', caption: { fr: 'Flipper Bally 1992 — The Addams Family restauré', en: 'Restored 1992 Bally — The Addams Family pinball' } },
      { src: '/media/flipper-diagram.webp', caption: { fr: 'Plan d’implantation et schéma technique WPC exploité pour le diagnostic', en: 'WPC layout diagram used during fault isolation' } },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'ARCHITECTURE ÉLECTROMÉCANIQUE BALLY WPC 1992 · DIAGNOSTIC PAR SOUS-ENSEMBLES', en: '1992 BALLY WPC ARCHITECTURE · SUBSYSTEM FAULT ISOLATION' },
      nodes: [
        {
          id: 'psu',
          eyebrow: 'ALIMENTATION',
          title: { fr: 'Power Driver WPC', en: 'WPC Power Driver' },
          spec: '+5V · +12V · +50V',
          inspector: {
            fr: 'Contrôle des rails régulés (+5 V logique, +12 V optos/switchs, +50 V bobines) et ponts redresseurs avant tout test plateau.',
            en: 'Verified regulated rails (+5V logic, +12V optos/switches, +50V solenoids) and bridge rectifiers ahead of playfield tests.',
          },
          layer: 'safety',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'cpu',
          eyebrow: 'LOGIQUE 6809',
          title: { fr: 'Carte CPU & Matrix', en: 'CPU & Switch Matrix' },
          spec: '8×8 Switchs · ULN2803',
          inspector: {
            fr: 'Lecture des schémas WPC 1992 pour isoler les défauts de lignes/colonnes de la matrice de contacts et portes logiques.',
            en: 'Traced 1992 WPC schematics to isolate switch-matrix row/column faults and logic IC failures.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'drivers',
          eyebrow: 'PUISSANCE',
          title: { fr: 'Transistors TIP102', en: 'TIP102 Driver Stage' },
          spec: 'Bobines & Fliptronics',
          inspector: {
            fr: 'Tests de continuité et remplacement ciblé des composants défaillants (résistances, soudures sèches, commande bobines).',
            en: 'Continuity tracing and targeted component replacement (resistors, cold joints, solenoid driver stages).',
          },
          layer: 'hardware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'playfield',
          eyebrow: 'ACTIONNEURS',
          title: { fr: 'Plateau & Bobines', en: 'Playfield & Coils' },
          spec: 'Batteurs · Aimants',
          inspector: {
            fr: 'Essai des séquences de jeu, des bobines et des capteurs optiques avant de refermer la caisse.',
            en: 'Game sequences, coils and optical sensors tested before closing the cabinet.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'psu', to: 'cpu', label: '+5V / +12V' },
        { from: 'cpu', to: 'drivers', label: 'Bus WPC' },
        { from: 'drivers', to: 'playfield', label: '50V Coils', tone: 'copper' },
      ],
    },
    reflection: {
      fr: "Mon premier gros dépannage en conditions réelles après deux ans de GEII. J'y ai surtout appris à ne rien remplacer avant d'avoir mesuré.",
      en: 'My first large real-world repair after two years of studies. Mostly, it taught me not to replace anything before measuring it.',
    },
  },
  {
    slug: 'thermometre-bain',
    title: { fr: 'Thermomètre de Bain Analogique (Sans MCU)', en: 'MCU-Free Analog Bath Thermometer' },
    subtitle: { fr: 'SAE S1 (BUT1 GEII) · Chaîne d’Acquisition LM35DZ', en: 'BUT1 S1 Project · LM35DZ Analog Chain' },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'S1 · 2024–2025',
    cover: '/media/tdb-real.webp',
    accentHex: '#10B981',
    modelKind: 'bath-thermometer',
    stageLabel: 'ANALOG DESIGN · LM35DZ · ZERO MCU',
    summary: {
      fr: "Un thermomètre de bain sans microcontrôleur : un capteur LM35, deux comparateurs réglés à 36 et 39 °C et trois LED indiquent si l'eau est trop froide, bonne ou trop chaude pour un enfant.",
      en: 'A bath thermometer with no microcontroller: an LM35 sensor, two comparators set at 36 and 39 °C and three LEDs show whether the water is too cold, right or too hot for a child.',
    },
    context: {
      fr: 'Mon premier projet complet de BUT1, du cahier des charges aux essais (conception 14,95/20, vérification 13,92/20). Le LM35 donne 10 mV par degré : les seuils se traduisent donc en 360 et 390 mV, à comparer avec des composants analogiques seulement.',
      en: 'My first complete first-year project, from requirements to testing (design 14.95/20, verification 13.92/20). The LM35 outputs 10 mV per degree, so the thresholds become 360 and 390 mV, compared using analogue parts only.',
    },
    kpis: [
      { value: '10 mV/°C', label: { fr: 'Linéarité LM35DZ', en: 'LM35DZ Slope' } },
      { value: '36° / 39°C', label: { fr: 'Seuils comparateurs', en: 'Comparator Thresholds' } },
      { value: '0 MCU', label: { fr: 'Logique analogique pure', en: 'Pure Analog Logic' } },
      { value: '14,95/20', label: { fr: 'Note Conception S1', en: 'S1 Design Grade' } },
    ],
    tags: ['Analogique', 'LM35DZ', 'Comparateurs AOP', 'Proteus PCB', 'Métrologie'],
    tradeoffs: [
      {
        decision: {
          fr: 'Ponts diviseurs et comparateurs plutôt qu’un microcontrôleur.',
          en: 'Voltage dividers and comparators instead of a microcontroller.',
        },
        outcome: {
          fr: 'L’indication est immédiate à la mise sous tension, il n’y a aucun programme à maintenir et la carte reste peu coûteuse.',
          en: 'The reading is there as soon as it is powered, there is no program to maintain and the board stays cheap.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Conditionnement du signal linéaire LM35DZ et seuils 360 mV / 390 mV.', en: 'LM35DZ signal conditioning and 360 mV / 390 mV thresholds.' },
        bullets: {
          fr: ['Calcul des ponts diviseurs et étage d’amplification/comparaison.', 'Saisie schématique et routage PCB sous Proteus ISIS/ARES.'],
          en: ['Sized voltage dividers and analog amplification/comparison stage.', 'Schematic capture and PCB routing in Proteus ISIS/ARES.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Validation métrologique des basculements LED.', en: 'Metrological validation of LED switching thresholds.' },
        bullets: {
          fr: ['Relevé des tensions exactes de basculement des comparateurs.', 'Validation nominale des voyants MCL034 (Bleu / Vert / Rouge).'],
          en: ['Measured exact comparator switching thresholds on lab bench.', 'Validated nominal MCL034 LED signaling (Blue / Green / Red).'],
        },
      },
    ],
    simulator: 'lm35-analog',
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'CHAÎNE ANALOGIQUE PURE SANS MCU · LM35DZ → COMPARATEURS 36°C / 39°C', en: 'MCU-FREE ANALOG CHAIN · LM35DZ → 36°C / 39°C COMPARATORS' },
      nodes: [
        {
          id: 'lm35',
          eyebrow: 'CAPTEUR LINÉAIRE',
          title: { fr: 'Capteur LM35DZ', en: 'LM35DZ Sensor' },
          spec: '10 mV/°C · 0–100°C',
          inspector: {
            fr: 'Délivre une tension strictement proportionnelle à la température de l’eau (360 mV à 36 °C, 390 mV à 39 °C).',
            en: 'Outputs a linear voltage strictly proportional to water temperature (360 mV at 36 °C, 390 mV at 39 °C).',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'amp',
          eyebrow: 'CONDITIONNEMENT',
          title: { fr: 'Amplification AOP', en: 'Op-Amp Gain Stage' },
          spec: 'Gain calibré · Ponts',
          inspector: {
            fr: 'Adapte l’impédance et amplifie le signal millivolt du capteur pour assurer une marge de bruit propre à l’entrée des comparateurs.',
            en: 'Buffers and amplifies the millivolt sensor output for clean noise margin ahead of the comparator stage.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'comp',
          eyebrow: 'LOGIQUE ANALOGIQUE',
          title: { fr: 'Comparateur Fenêtre', en: 'Window Comparator' },
          spec: 'Seuils 36°C & 39°C',
          inspector: {
            fr: 'Compare le signal conditionné aux deux références de tension calculées par ponts diviseurs pour définir 3 zones thermiques.',
            en: 'Compares conditioned voltage against dual voltage-divider references defining 3 safe/warning zones.',
          },
          layer: 'safety',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'leds',
          eyebrow: 'SIGNALISATION',
          title: { fr: 'Voyants MCL034', en: 'MCL034 Indicators' },
          spec: 'Bleu · Vert · Rouge',
          inspector: {
            fr: 'Indique instantanément eau trop froide (< 36 °C), idéale (36–39 °C) ou risque de brûlure (> 39 °C) sans code embarqué.',
            en: 'Instantly flags cold (< 36 °C), ideal (36–39 °C), or burn-risk (> 39 °C) water with zero firmware.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'lm35', to: 'amp', label: '10 mV/°C' },
        { from: 'amp', to: 'comp', label: 'V_cond' },
        { from: 'comp', to: 'leds', label: '3 Zones', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/tdb-real.webp', caption: { fr: 'Carte électronique réelle assemblée et testée', en: 'Assembled and tested physical board' } },
      { src: '/media/tdb-bench-measure.webp', caption: { fr: 'Validation métrologique sur paillasse (multimètre 4,12 V, alim de labo & fer Weller)', en: 'Lab bench metrology validation (4.12 V DMM reading, lab PSU & Weller iron)' } },
      { src: '/media/tdb-schema.webp', caption: { fr: 'Schéma d’amplification et comparaison analogique', en: 'Analog amplification and comparator schematic' } },
    ],
    reflection: {
      fr: "C'est là que j'ai appris à dimensionner des composants discrets et à écrire un dossier technique que quelqu'un d'autre peut suivre.",
      en: 'This is where I learned to size discrete components and to write a technical file someone else can follow.',
    },
    documents: [
      { title: 'CDC — Cahier des Charges V1', url: '/docs/thermometre/TDB_CDC_V1.pdf', kind: 'PDF' },
      { title: 'DDC — Dossier de Conception', url: '/docs/thermometre/Dossier De Conception (DDC).pdf', kind: 'PDF' },
      { title: 'DDV — Dossier de Vérification', url: '/docs/thermometre/DDV-Dossier De Vérification.pdf', kind: 'PDF' },
      { title: 'DDF — Dossier de Fabrication', url: '/docs/thermometre/TDB_DDF.docx.pdf', kind: 'PDF' },
    ],
  },
  {
    slug: 'rafale-slr',
    title: { fr: 'SLR — Système Sonore & Lumineux pour Rafale Miniature', en: 'SLR — Sound & Light Module for Scale Rafale' },
    subtitle: { fr: 'SAE S1 (BUT1 GEII · EQ06) · Bicarte Supercondensateur 5,4 V / 1 F', en: 'BUT1 S1 Project (EQ06) · Dual-Board Supercapacitor 5.4 V / 1 F' },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'Sept — Oct 2024',
    cover: '/media/rafale-typon-top.webp',
    accentHex: '#D97706',
    modelKind: 'rafale-slr',
    stageLabel: 'ATTINY45V · NE555P · SUPERCAP 5.4V 1F',
    summary: {
      fr: "Deux petites cartes superposées pour une maquette de Rafale : l'une imite le bruit du réacteur avec un ATtiny45, l'autre fait clignoter les feux avec un NE555. L'énergie vient d'un supercondensateur, pas d'une batterie.",
      en: 'Two small stacked boards for a model Rafale jet: one imitates the engine noise with an ATtiny45, the other flashes the lights with an NE555. Power comes from a supercapacitor instead of a battery.',
    },
    context: {
      fr: 'Premier projet matériel de BUT1, en binôme. Pour éviter une batterie LiPo dans un modèle réduit, nous avons choisi un supercondensateur de 5,4 V et 1 F, qui tient au moins 60 secondes. Le prototype a coûté 15,85 €.',
      en: 'First hardware project of my degree, done in a pair. To avoid a LiPo battery inside a scale model, we chose a 5.4 V, 1 F supercapacitor that lasts at least 60 seconds. The prototype cost €15.85.',
    },
    kpis: [
      { value: '5,4 V / 1 F', label: { fr: 'Supercondensateur', en: 'Supercapacitor' } },
      { value: '≥ 60 s', label: { fr: 'Autonomie', en: 'Run time' } },
      { value: '15,85 €', label: { fr: 'Coût du prototype', en: 'Prototype cost' } },
      { value: '2 Cartes', label: { fr: 'Son + Lumière Proteus', en: 'Sound + Light Proteus' } },
    ],
    tags: ['ATtiny45V', 'NE555P', 'LM385BZ-1.2', 'Supercondensateur', 'Proteus ISIS/ARES'],
    tradeoffs: [
      {
        decision: {
          fr: 'Mesurer la tension d’alimentation avec une référence LM385 et piloter le buzzer sur ses deux bornes.',
          en: 'Measure the supply voltage with an LM385 reference and drive the buzzer from both terminals.',
        },
        outcome: {
          fr: 'Le buzzer reçoit deux fois plus d’amplitude, ce qui garde le son audible quand le supercondensateur se vide.',
          en: 'The buzzer gets twice the swing, which keeps the sound audible as the supercapacitor runs down.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Conception bicarte Proteus (Son ATtiny45V + Strobe NE555P).', en: 'Dual-board Proteus design (ATtiny45V audio + NE555P strobe).' },
        bullets: {
          fr: ['Synthèse bruit moteur PRNG 16 bits et oscillateur astable pour feux de navigation.', 'Routage compact superposable 95×40 mm et 70×40 mm sous Proteus ARES.'],
          en: ['16-bit PRNG jet sound synthesis and astable navigation strobe circuit.', 'Compact stacked 95×40 mm and 70×40 mm layouts in Proteus ARES.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Validation autonomie supercondensateur et budget série.', en: 'Supercapacitor runtime and budget verification.' },
        bullets: {
          fr: ['Autonomie supérieure à 60 s validée sans batterie lithium.', 'Marge budgétaire supérieure à 20 % (15,85 € réel).'],
          en: ['Validated >60 s runtime without lithium cells.', 'Over 20% under budget (€15.85 actual cost).'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'BICARTE SUPERPOSÉE RAFALE SLR · SUPERCAP 5,4 V → SON ATTINY45V & STROBE NE555P', en: 'STACKED DUAL-BOARD RAFALE SLR · 5.4V SUPERCAP → ATTINY45V & NE555P' },
      nodes: [
        {
          id: 'supercap',
          eyebrow: 'ÉNERGIE SÛRE',
          title: { fr: 'Supercap 5,4 V / 1 F', en: '5.4V / 1F Supercap' },
          spec: '0 LiPo · ≥ 60 s',
          inspector: {
            fr: 'Remplace une batterie lithium, inflammable en cas de choc, et alimente les deux cartes pendant plus d’une minute.',
            en: 'Replaces a lithium battery, which can catch fire on impact, and powers both boards for over a minute.',
          },
          layer: 'safety',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'audio',
          eyebrow: 'CARTE SON 95×40',
          title: { fr: 'ATtiny45V + LM385', en: 'ATtiny45V + LM385' },
          spec: 'PRNG 16-bit · Vcc Ref',
          inspector: {
            fr: 'Synthèse numérique du bruit réacteur par registre à décalage PRNG 16 bits et suivi de décharge via référence interne 1,2 V.',
            en: '16-bit PRNG jet-engine noise synthesis with indirect Vcc discharge tracking via LM385BZ-1.2 reference.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'strobe',
          eyebrow: 'CARTE LUMIÈRE 70×40',
          title: { fr: 'Astable NE555P', en: 'NE555P Strobe' },
          spec: 'Feux Navigation LED',
          inspector: {
            fr: 'Carte superposée dédiée générant le clignotement aéronautique des feux de navigation et anticollision (Proteus ARES EQ06).',
            en: 'Stacked PCB driving realistic aviation navigation and anti-collision strobe LEDs (Proteus ARES EQ06).',
          },
          layer: 'hardware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'out',
          eyebrow: 'TRANSDUCTEURS',
          title: { fr: 'Piezo Diff. & LEDs', en: 'Diff. Piezo & LEDs' },
          spec: 'Push-Pull · 15,85 €',
          inspector: {
            fr: 'Commande différentielle doublant la pression acoustique en fin de décharge, pour un coût prototype de 15,85 €.',
            en: 'Push-pull piezo drive doubling acoustic output as supercap voltage drops, at €15.85 total BOM.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'supercap', to: 'audio', label: '5.4V→2.5V' },
        { from: 'supercap', to: 'strobe', label: 'Vcc Rail' },
        { from: 'audio', to: 'out', label: 'Push-Pull', tone: 'copper' },
        { from: 'strobe', to: 'out', label: 'Strobe' },
      ],
    },
    gallery: [
      { src: '/media/rafale-typon-top.webp', caption: { fr: 'Typon cuivre face supérieure de la carte Lumière Rafale SLR (Proteus ARES · EQ06)', en: 'Top copper PCB artwork of the Rafale SLR Light board (Proteus ARES · EQ06)' } },
      { src: '/media/rafale-implant-top.webp', caption: { fr: 'Schéma d’implantation composants dessus (NE555P, résistances et condensateurs)', en: 'Top-side component placement layout (NE555P, resistors, and capacitors)' } },
      { src: '/media/rafale-drill-map.webp', caption: { fr: 'Plan de perçage exporté pour la fabrication', en: 'Drill map exported for manufacturing' } },
    ],
  },
];

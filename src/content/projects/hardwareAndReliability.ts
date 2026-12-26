import type { ProjectEntry } from './schema';

export const hardwareAndReliabilityProjects: ProjectEntry[] = [
  {
    slug: 'stage-tokyo-tft',
    title: {
      fr: 'Carte de mesure pour cellules cardiaques',
      en: 'Measurement board for heart cells',
    },
    subtitle: {
      fr: 'Stage de recherche · Université de Tokyo (IIS / LIMMS)',
      en: 'Research internship · The University of Tokyo (IIS / LIMMS)',
    },
    pole: 'hardware-pcb',
    origin: 'RECHERCHE',
    period: 'Avr — Juin 2026',
    isFlagship: true,
    cover: '/media/tft-matrix.webp',
    myPart: {
      fr: 'la carte V3.1, son programme Arduino et l’interface Python, à partir de la première carte du laboratoire.',
      en: 'the V3.1 board, its Arduino program and the Python interface, starting from the laboratory’s first board.',
    },
    accentHex: '#10B981',
    modelKind: 'pcb-bio',
    stageLabel: { fr: 'La carte V3.1 de Tokyo', en: 'The Tokyo V3.1 board' },
    summary: {
      fr: "À l'Université de Tokyo, j'ai conçu et routé la version 3.1 d'une carte 4 couches qui adresse une matrice de 32 × 32 transistors TFT, destinée à l'étude de cellules cardiaques. J'ai aussi écrit le firmware Arduino et l'interface de mesure en anglais et en japonais.",
      en: 'At the University of Tokyo, I designed and routed version 3.1 of a 4-layer board that addresses a 32 × 32 TFT transistor array built to study heart cells. I also wrote the Arduino firmware and the measurement interface, in English and Japanese.',
    },
    context: {
      fr: "Pour étudier des cellules cardiaques, le laboratoire s'appuie sur une matrice de 32 × 32 transistors, qu'il faut pouvoir lire. La première carte n'offrait que 32 voies, alors que la matrice en demande 64 : 32 grilles et 32 lignes de lecture. Un multiplexeur, la puce qui choisit la voie à mesurer, avait aussi été détruit par une erreur d'ordre de mise sous tension. La version 3.1, celle de mon stage, reprend le principe d'adressage de cette première carte, conçue par un de mes encadrants, et corrige les deux défauts : elle ajoute un second étage de multiplexage et un relais PhotoMOS qui isole l'entrée tant que la carte n'est pas alimentée. Elle a été fabriquée, mais je ne l'ai pas testée avant la fin du stage : il reste à l'essayer, puis à mesurer de vraies cellules. Le stage a duré 10 semaines (8 avril au 12 juin 2026) à l'Institute of Industrial Science, campus de Komaba, encadré par la Pr Agnès Tixier-Mita (note : 16,08/20).",
      en: 'To study heart cells, the laboratory relies on a 32 × 32 transistor array, which has to be read out. The first board had only 32 channels, while the array needs 64: 32 gates and 32 readout lines. A multiplexer, the chip that selects the channel to measure, had also been destroyed by a power-up sequencing mistake. Version 3.1, the one from my internship, reuses the addressing principle of that first board, designed by one of my supervisors, and fixes both flaws: it adds a second multiplexing stage and a PhotoMOS relay that isolates the input until the board is powered. It was manufactured, but I had not tested it by the end of the internship: it still has to be tried out, then used to measure real cells. The internship lasted 10 weeks (April 8 to June 12, 2026) at the Institute of Industrial Science, Komaba campus, supervised by Prof. Agnès Tixier-Mita (grade: 16.08/20).',
    },
    kpis: [
      { value: { fr: '4 couches', en: '4 layers' }, label: { fr: 'PCB KiCad, version 3.1', en: 'KiCad PCB, version 3.1' } },
      { value: '16,08/20', label: { fr: 'Note du stage', en: 'Internship grade' } },
      { value: '1 MΩ → 700 kΩ', label: { fr: 'Dérive en milieu salin, 30 min', en: 'Drift in saline over 30 min' } },
      { value: '32 + 32', label: { fr: 'Voies grille et lecture', en: 'Gate and readout channels' } },
    ],
    tags: [{ fr: 'KiCad, 4 couches', en: 'KiCad, 4 layers' }, { fr: 'Relais PhotoMOS', en: 'PhotoMOS relay' }, 'Agilent 4294A', 'Arduino', 'Python', { fr: 'Bioélectronique', en: 'Bioelectronics' }],
    tradeoffs: [
      {
        decision: {
          fr: 'Placer un relais opto-isolé PhotoMOS (AQY212EH) avant le premier multiplexeur.',
          en: 'Put an opto-isolated PhotoMOS relay (AQY212EH) ahead of the first multiplexer.',
        },
        outcome: {
          fr: 'En simulation, un signal appliqué trop tôt n’atteint plus le TMUX6209, la puce détruite sur la première carte. Une fois fermé, le relais se comporte comme une simple résistance et ne déforme pas la mesure. Il reste à le vérifier sur la vraie carte.',
          en: 'In simulation, a signal applied too early no longer reaches the TMUX6209, the chip destroyed on the first board. Once closed, the relay behaves like a plain resistor and does not distort the measurement. This still has to be checked on the real board.',
        },
      },
      {
        decision: {
          fr: 'Lire 3 boutons sur 2 broches avec des doubles diodes BAV70, parce que l’Arduino Nano n’avait plus assez d’entrées.',
          en: 'Read 3 buttons on 2 pins using BAV70 dual diodes, because the Arduino Nano had run out of inputs.',
        },
        outcome: {
          fr: 'La carte garde ainsi son écran et ses commandes locales. De son côté, l’interface Python enregistre chaque commande au fil de l’eau, pour ne rien perdre en cas de plantage ou de coupure.',
          en: 'That way the board keeps its screen and local controls. The Python interface, for its part, logs every command as it goes, so nothing is lost in a crash or a power cut.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: {
          fr: 'J’ai dessiné la carte, protégé son entrée et écrit le logiciel qui la commande.',
          en: 'I designed the board, protected its input and wrote the software that drives it.',
        },
        bullets: {
          fr: [
            'J’ai routé les 4 couches de la V3.1 sous KiCad, pour des mesures différentielles.',
            'Le firmware Arduino lit 3 boutons sur 2 broches, grâce à des diodes BAV70.',
            'L’interface Python existe en anglais et en japonais, et enregistre chaque commande sans attendre.',
          ],
          en: [
            'I routed the 4 layers of V3.1 in KiCad, for differential measurements.',
            'The Arduino firmware reads 3 buttons on 2 pins, thanks to BAV70 diodes.',
            'The Python interface comes in English and Japanese, and saves every command straight away.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: {
          fr: 'J’ai mesuré l’impédance de 40 Hz à 110 MHz, puis fait des essais en solution saline.',
          en: 'I measured impedance from 40 Hz to 110 MHz, then ran tests in saline.',
        },
        bullets: {
          fr: [
            'À l’Agilent 4294A, l’ensemble se comporte comme un condensateur. En 30 minutes en solution saline, l’impédance descend de 1 MΩ à 700 kΩ.',
            'Les courbes Id-Vd des transistors TFT 4×4 sont relevées sur un analyseur B1500A.',
          ],
          en: [
            'On the Agilent 4294A, the assembly behaves like a capacitor. Over 30 minutes in saline, impedance drops from 1 MΩ to 700 kΩ.',
            'The Id-Vd curves of the 4×4 TFT transistors are measured on a B1500A analyser.',
          ],
        },
      },
      {
        key: 'maintenir',
        summary: {
          fr: 'J’ai compris pourquoi le multiplexeur TMUX6209PWR avait grillé, puis modifié la carte pour l’éviter.',
          en: 'I worked out why the TMUX6209PWR multiplexer had burned out, then changed the board to avoid it.',
        },
        bullets: {
          fr: [
            'La panne venait de l’ordre de mise sous tension : un signal arrivait avant l’alimentation.',
            'J’ai localisé la puce grillée à sa chaleur au toucher et par des tests de continuité, puis elle a été remplacée.',
          ],
          en: [
            'The fault came from the power-up order: a signal arrived before the supply.',
            'I located the burned-out chip by its heat to the touch and with continuity tests, and it was then replaced.',
          ],
        },
      },
    ],
    diagram: {
      width: 860,
      height: 270,
      subtitle: { fr: 'DE L’ORDINATEUR À LA MESURE', en: 'FROM THE COMPUTER TO THE MEASUREMENT' },
      nodes: [
        {
          id: 'gui',
          eyebrow: { fr: 'ORDINATEUR', en: 'COMPUTER' },
          title: { fr: 'Interface Python', en: 'Python interface' },
          spec: { fr: 'Anglais et japonais', en: 'English and Japanese' },
          inspector: {
            fr: 'Elle existe en anglais et en japonais et sert à choisir les voies à mesurer. Une voie est coupée avant que la suivante soit connectée (0,4 s), et chaque commande est enregistrée en direct.',
            en: 'It comes in English and Japanese and is used to pick the channels to measure. One channel is cut before the next is connected (0.4 s), and every command is saved live.',
          },
          layer: 'software',
          x: 18,
          y: 86,
          w: 162,
        },
        {
          id: 'mcu',
          eyebrow: { fr: 'COMMANDE', en: 'CONTROL' },
          title: { fr: 'Arduino Nano', en: 'Arduino Nano' },
          spec: { fr: '3 boutons, 2 broches', en: '3 buttons, 2 pins' },
          inspector: {
            fr: 'Il sélectionne la voie à lire, surveille les boutons et impose l’ordre de mise sous tension.',
            en: 'It selects the channel to read, watches the buttons and enforces the power-up order.',
          },
          layer: 'firmware',
          x: 236,
          y: 86,
          w: 162,
        },
        {
          id: 'photomos',
          eyebrow: 'PROTECTION',
          title: { fr: 'Relais PhotoMOS', en: 'PhotoMOS relay' },
          spec: 'AQY212EH',
          inspector: {
            fr: 'Ajouté sur la V3.1 : tant que la carte n’est pas alimentée, il garde l’entrée du multiplexeur TMUX6209PWR coupée.',
            en: 'Added on V3.1: until the board is powered, it keeps the TMUX6209PWR multiplexer input disconnected.',
          },
          layer: 'safety',
          x: 462,
          y: 20,
          w: 166,
          h: 84,
        },
        {
          id: 'mux',
          eyebrow: { fr: 'CARTE 4 COUCHES', en: '4-LAYER BOARD' },
          title: { fr: 'Multiplexeurs et TFT', en: 'Multiplexers and TFTs' },
          spec: 'TMUX6209',
          inspector: {
            fr: 'La carte a 4 couches, avec des plans réservés à la masse et à l’alimentation. Cela limite les capacités parasites sur les électrodes.',
            en: 'The board has 4 layers, with planes reserved for ground and power. This limits stray capacitance on the electrodes.',
          },
          layer: 'hardware',
          x: 462,
          y: 164,
          w: 166,
          h: 84,
        },
        {
          id: 'agilent',
          eyebrow: { fr: 'MESURE', en: 'MEASUREMENT' },
          title: { fr: 'Agilent 4294A', en: 'Agilent 4294A' },
          spec: { fr: 'Impédance', en: 'Impedance' },
          inspector: {
            fr: 'C’est l’appareil qui mesure l’impédance. En solution saline, elle passe de 1 MΩ à 700 kΩ.',
            en: 'This is the instrument that measures impedance. In saline, it falls from 1 MΩ to 700 kΩ.',
          },
          layer: 'rf',
          x: 688,
          y: 86,
          w: 154,
        },
      ],
      edges: [
        { from: 'gui', to: 'mcu', label: { fr: 'Liaison USB', en: 'USB link' } },
        { from: 'mcu', to: 'photomos', label: { fr: 'Marche', en: 'On/off' }, tone: 'copper' },
        { from: 'mcu', to: 'mux', label: { fr: 'Voie', en: 'Channel' } },
        { from: 'photomos', to: 'mux', label: 'Signal', tone: 'copper' },
        { from: 'mux', to: 'agilent', label: 'Signal' },
      ],
    },
    simulator: 'tokyo-photomos',
    gallery: [
      { src: '/media/tokyo-bench-pcb.webp', caption: { fr: 'La première carte MEANano sous tension, avec son écran, l’alimentation et le multimètre', en: 'The first MEANano board powered up, with its display, the power supply and the multimeter' } },
      { src: '/media/tokyo-board-schema.webp', caption: { fr: 'La carte MEANano V3.1 fabriquée : multiplexeurs, sorties coaxiales, écran et Arduino Nano', en: 'The manufactured MEANano V3.1 board: multiplexers, coaxial outputs, display and Arduino Nano' } },
      { src: '/media/stage-tokyo-1.webp', caption: { fr: 'Courbes Id-Vd d’un transistor TFT (échantillon 4×4), relevées sur un analyseur B1500A', en: 'Id-Vd curves of a TFT transistor (4×4 sample), measured on a B1500A analyser' } },
      { src: '/media/stage-tokyo-2.webp', caption: { fr: 'Une puce TFT sous les pointes de mesure, sur la station de test', en: 'A TFT chip under the measurement probes, on the probe station' } },
      { src: '/media/tokyo-psu-12v.webp', caption: { fr: 'L’alimentation ±12 V de la carte, qui consomme 71 mA', en: 'The board’s ±12 V supply, drawing 71 mA' } },
      { src: '/media/stage-tokyo-3.webp', caption: { fr: 'La matrice TFT montée sur son support, reliée par des pinces de test', en: 'The TFT array mounted on its carrier board, connected with test clips' } },
      { src: '/media/stage-tokyo-agilent.webp', caption: { fr: 'L’écran de l’Agilent 4294A pendant l’essai en solution saline, de 40 Hz à 110 MHz', en: 'The Agilent 4294A screen during the saline test, from 40 Hz to 110 MHz' } },
    ],
    documents: [
      { title: { fr: 'Rapport de stage (en anglais)', en: 'Internship report' }, url: '/docs/tokyo/Internship_report_UTokyo_Mathieu_Boubet.pdf', kind: 'PDF' },
    ],
  },
  {
    slug: 'ptut-ims-brasures',
    title: {
      fr: 'Surveiller des brasures qui vieillissent',
      en: 'Watching solder joints age',
    },
    subtitle: {
      fr: 'Projet tutoré de BUT3 · Laboratoire IMS, partenariat aéronautique',
      en: 'Third-year team project · IMS laboratory, aerospace partnership',
    },
    pole: 'hardware-pcb',
    origin: 'RECHERCHE',
    period: 'Nov — Déc 2026',
    isFlagship: true,
    cover: '/media/ptut-optim-map.webp',
    myPart: {
      fr: 'l’analyse électrique, les simulations et le logiciel Python qui pilote les mesures.',
      en: 'the electrical analysis, the simulations and the Python software that runs the measurements.',
    },
    accentHex: '#D97706',
    modelKind: 'thermal-chamber',
    stageLabel: { fr: 'Le banc de mesure de l’IMS', en: 'The IMS measurement bench' },
    summary: {
      fr: 'Des brasures vieillissent dans une enceinte, entre −55 et +180 °C, et il faut repérer celles qui cassent. J’ai cherché par simulation le meilleur point de mesure, puis écrit le logiciel qui pilote les appareils Keysight.',
      en: 'Solder joints age in a chamber cycling between −55 and +180 °C, and the ones that break must be spotted. I used simulation to find the best measurement point, then wrote the software that drives the Keysight instruments.',
    },
    context: {
      fr: "À force de passer du froid au chaud, les brasures d'une carte finissent par se fissurer. Au laboratoire IMS, l'équipe Fiabilité doit repérer celle qui casse sans arrêter un essai prévu pour 3 000 cycles thermiques, soit environ 6 000 heures. Le banc suit pour cela 120 voies résistives et 72 voies capacitives, ces dernières avec 15 condensateurs de 4,7 nF en parallèle chacune. Dans ce projet tutoré de BUT3, j'ai pris en charge l'analyse électrique, les simulations SPICE et Monte-Carlo, et l'application Python qui pilote les mesures et se lance sans installation. En simulation, la méthode ne s'est jamais trompée.",
      en: 'Move a circuit board between cold and heat often enough and its solder joints end up cracking. At the IMS laboratory, the Reliability group has to spot the one that breaks without stopping a test planned for 3,000 thermal cycles, about 6,000 hours. To do so, the bench follows 120 resistive channels and 72 capacitive ones, the latter with 15 parallel 4.7 nF capacitors each. In this third-year team project, I handled the electrical analysis, the SPICE and Monte-Carlo simulations, and the Python application, which runs the measurements and starts with no installation. In simulation, the method never got it wrong.',
    },
    kpis: [
      { value: '100 000', label: { fr: 'Cartes simulées (Monte-Carlo)', en: 'Simulated boards (Monte-Carlo)' } },
      { value: '42 → 94,3 %', label: { fr: 'Tension de bus (simulée)', en: 'Bus voltage (simulated)' } },
      { value: { fr: '72 voies', en: '72 channels' }, label: { fr: 'Capacitives surveillées', en: 'Capacitive channels monitored' } },
      { value: '75 Hz / 22 kΩ', label: { fr: 'Point de mesure retenu', en: 'Chosen measurement point' } },
    ],
    tags: ['uSimmics', 'Monte-Carlo', 'Python', 'Keysight 34970A', { fr: 'Fiabilité', en: 'Reliability' }, { fr: 'Mesure', en: 'Measurement' }],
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
          fr: 'J’ai modélisé le banc et choisi le point de mesure.',
          en: 'I modelled the bench and chose the measurement point.',
        },
        bullets: {
          fr: [
            'En simulation (uSimmics 5.9), le meilleur réglage est 75 Hz / 22 kΩ.',
            'Le programme mesure le rapport V_R / V_bus et se calibre tout seul au démarrage.',
          ],
          en: [
            'In simulation (uSimmics 5.9), the best setting is 75 Hz / 22 kΩ.',
            'The program measures the V_R / V_bus ratio and calibrates itself at start-up.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: {
          fr: 'J’ai vérifié la méthode par le calcul, puis sur la paillasse.',
          en: 'I checked the method by calculation, then on the bench.',
        },
        bullets: {
          fr: [
            'Sur 100 000 cartes simulées, le nombre de condensateurs fissurés est retrouvé à chaque fois.',
            'La première brasure fissurée fait bouger la mesure de −176 mV, soit 20 fois le bruit simulé.',
          ],
          en: [
            'Across 100,000 simulated boards, the number of cracked capacitors is recovered every time.',
            'The first cracked joint moves the reading by −176 mV, 20 times the simulated noise.',
          ],
        },
      },
      {
        key: 'implanter',
        summary: {
          fr: 'J’ai écrit une application Windows qui se lance sans installation.',
          en: 'I wrote a Windows application that runs without installation.',
        },
        bullets: {
          fr: [
            'Tout est dans le dossier, Python 3.13.1 compris : ni droits administrateur, ni Internet.',
            'Un mode simulation permet de l’essayer sans les appareils, et chaque mesure est écrite aussitôt sur le disque.',
          ],
          en: [
            'Everything is in the folder, Python 3.13.1 included: no admin rights, no Internet.',
            'A simulation mode lets you try it without the instruments, and every measurement is written to disk straight away.',
          ],
        },
      },
    ],
    diagram: {
      width: 780,
      height: 215,
      subtitle: { fr: '72 VOIES CAPACITIVES ET 120 RÉSISTIVES, DE −55 À +180 °C', en: '72 CAPACITIVE AND 120 RESISTIVE CHANNELS, −55 TO +180 °C' },
      nodes: [
        {
          id: 'gbf',
          eyebrow: 'SIGNAL',
          title: { fr: 'Générateur 33220A', en: '33220A generator' },
          spec: '75 Hz',
          inspector: {
            fr: 'Il envoie un signal sinus à 75 Hz, loin du 50 et du 100 Hz du secteur. En simulation, la tension de bus atteint 94,3 % et le courant garde une marge de 5,5.',
            en: 'It sends a 75 Hz sine wave, away from the 50 and 100 Hz of the mains. In simulation, bus voltage reaches 94.3% and current keeps a 5.5× margin.',
          },
          layer: 'rf',
          x: 20,
          y: 58,
          w: 165,
        },
        {
          id: 'vt',
          eyebrow: { fr: 'DANS L’ENCEINTE', en: 'IN THE CHAMBER' },
          title: { fr: 'Cartes de test', en: 'Test boards' },
          spec: { fr: '72 voies × 15', en: '72 channels × 15' },
          inspector: {
            fr: '3 000 cycles thermiques, soit environ 6 000 h, fissurent peu à peu les brasures. Chaque voie compte 15 condensateurs de 4,7 nF.',
            en: '3,000 thermal cycles, about 6,000 h, gradually crack the solder joints. Each channel has 15 capacitors of 4.7 nF.',
          },
          layer: 'hardware',
          x: 215,
          y: 58,
          w: 170,
        },
        {
          id: 'daq',
          eyebrow: { fr: 'MESURE', en: 'MEASUREMENT' },
          title: { fr: 'Keysight 34970A/80A', en: 'Keysight 34970A/80A' },
          spec: { fr: 'Voie après voie', en: 'Channel by channel' },
          inspector: {
            fr: 'Il lit toutes les voies en 60 s. À ce rythme, ses relais feront environ 360 000 cycles, très loin de leur limite de 10⁸.',
            en: 'It reads every channel in 60 s. At that pace, its relays will go through about 360,000 cycles, far below their 10⁸ limit.',
          },
          layer: 'firmware',
          x: 415,
          y: 58,
          w: 165,
        },
        {
          id: 'suite',
          eyebrow: { fr: 'LOGICIEL', en: 'SOFTWARE' },
          title: { fr: 'Programme Python', en: 'Python program' },
          spec: { fr: 'Calibration au départ', en: 'Calibrates at start-up' },
          inspector: {
            fr: 'Il calcule le rapport V_R / V_bus, se calibre au démarrage et écrit chaque mesure aussitôt, pour ne rien perdre en cas de coupure.',
            en: 'It computes the V_R / V_bus ratio, calibrates at start-up and writes each reading straight away, so nothing is lost in a power cut.',
          },
          layer: 'software',
          x: 608,
          y: 58,
          w: 152,
        },
      ],
      edges: [
        { from: 'gbf', to: 'vt', label: '75 Hz', tone: 'copper' },
        { from: 'vt', to: 'daq', label: { fr: '2 tensions', en: '2 voltages' } },
        { from: 'daq', to: 'suite', label: { fr: 'Mesures', en: 'Readings' } },
      ],
    },
    simulator: 'ptut-brasures',
    gallery: [
      { src: '/media/ptut-optim-map.webp', caption: { fr: 'Tension, courant et durée de balayage selon le réglage : le meilleur point est 75 Hz / 22 kΩ', en: 'Voltage, current and scan time for each setting: the best point is 75 Hz / 22 kΩ' } },
      { src: '/media/ptut-bench-val.webp', caption: { fr: 'Mesures sur paillasse comparées au modèle RC, de 10 Hz à 1 kHz (R² = 0,99990, écart de +0,04 % à 75 Hz)', en: 'Bench measurements compared with the RC model, from 10 Hz to 1 kHz (R² = 0.99990, +0.04% gap at 75 Hz)' } },
      { src: '/media/ptut-oven-drift.webp', caption: { fr: 'Résistance de trois lignes, mesurée en étuve : stable de −55 à 25 °C, elle baisse ensuite jusqu’à 180 °C', en: 'Resistance of three lines, measured in a thermal chamber: stable from −55 to 25 °C, it then falls up to 180 °C' } },
      { src: '/media/ptut-dynamic-detect.webp', caption: { fr: 'La détection combine temps, température et vitesse de variation pour repérer les cassures (+) et les re-contacts (−)', en: 'Detection combines time, temperature and rate of change to spot breaks (+) and re-contacts (−)' } },
    ],
  },
  {
    slug: 'jrc-mj-pcb-simavr',
    title: {
      fr: 'JRC — Un jeu de rapidité sur carte USB',
      en: 'JRC — A reaction game on a USB board',
    },
    subtitle: {
      fr: 'Projet d’équipe de BUT3 · Carte, firmware AVR et logiciel PC',
      en: 'Third-year team project · Board, AVR firmware and PC software',
    },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'Sept — Déc 2026',
    cover: '/media/jrc-sim-uart.webp',
    accentHex: '#10B981',
    modelKind: 'pcb-jrc',
    stageLabel: { fr: 'La carte de jeu USB', en: 'The USB game board' },
    summary: {
      fr: "Une carte USB de 80 × 80 mm pour un jeu de rapidité à plusieurs : 4 boutons, 4 LED RGB, un buzzer et un ATmega328P. Le firmware a été testé dans un simulateur avant l'arrivée des cartes.",
      en: 'An 80 × 80 mm USB board for a multiplayer reaction game: 4 buttons, 4 RGB LEDs, a buzzer and an ATmega328P. The firmware was tested in a simulator before the boards arrived.',
    },
    context: {
      fr: "Cette petite carte USB est faite pour un jeu de rapidité à plusieurs. Elle devait pouvoir être fabriquée à 50 exemplaires pour moins de 800 € HT, sans jamais dépasser les 100 mA d'un port USB. Notre équipe l'a routée sous KiCad en 2 couches, avec des composants montés en surface et des boutons traversants pour encaisser les appuis. Pour gagner du temps, nous avons essayé le programme compilé avant de recevoir les cartes, dans simavr, un simulateur qui reproduit l'ATmega cycle par cycle.",
      en: 'This small USB board is made for a multiplayer reaction game. It had to be producible in a run of 50 for under €800 before tax, without ever drawing more than the 100 mA a USB port allows. Our team laid it out in KiCad on 2 layers, with surface-mount parts, and through-hole buttons to take the hits. To save time, we tried out the compiled program before the boards arrived, in simavr, a simulator that reproduces the ATmega cycle by cycle.',
    },
    kpis: [
      { value: '78,9 mA', label: { fr: 'Pire cas calculé (< 100 mA)', en: 'Computed worst case (< 100 mA)' } },
      { value: '0,78 ms', label: { fr: 'Appui → buzzer (simulé)', en: 'Press → buzzer (simulated)' } },
      { value: '21 / 21', label: { fr: 'Scénarios simavr réussis', en: 'simavr scenarios passed' } },
      { value: '~9,30 €', label: { fr: 'Coût HT par carte', en: 'Cost per board, before tax' } },
    ],
    tags: ['KiCad', 'ATmega328P', 'USB', 'simavr', 'Python', 'Buzzer'],
    tradeoffs: [
      {
        decision: {
          fr: 'Quartz 16 MHz ±30 ppm pour le chronométrage, et condensateur de 1 µF en série avec le buzzer.',
          en: 'A 16 MHz ±30 ppm crystal for timing, and a 1 µF capacitor in series with the buzzer.',
        },
        outcome: {
          fr: 'Sur une partie de 15 s, le chronomètre dérive de 0,45 ms au plus. Quant au buzzer piézo, il ne reçoit jamais de courant continu.',
          en: 'Over a 15 s game, the timer drifts by 0.45 ms at most. As for the piezo buzzer, it never sees direct current.',
        },
      },
      {
        decision: {
          fr: 'Exécuter le vrai fichier .hex dans simavr et modéliser la liaison série bit par bit.',
          en: 'Run the actual .hex file in simavr and model the serial link bit by bit.',
        },
        outcome: {
          fr: 'Plus de 29 000 octets simulés sont passés sans erreur, malgré un écart de débit de 2,12 %. Nous avons aussi vérifié 21 scénarios avant de souder.',
          en: 'More than 29,000 simulated bytes went through without an error, despite a 2.12% baud-rate offset. We also checked 21 scenarios before soldering.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Une carte pensée pour coûter peu, consommer peu et se fabriquer facilement.', en: 'A board designed to be cheap, frugal and easy to manufacture.' },
        bullets: {
          fr: [
            'Les 18 broches utiles de l’ATmega328P suffisent, sans circuit supplémentaire ; un CY7C65213 s’occupe de l’USB.',
            'Les LED RGB ont des résistances différentes selon la couleur (390 Ω et 680 Ω) : le blanc reste équilibré et la carte sous les 100 mA de l’USB.',
          ],
          en: [
            'The 18 usable ATmega328P pins are enough, with no extra circuit; a CY7C65213 handles USB.',
            'The RGB LEDs use different resistors depending on colour (390 Ω and 680 Ω): white stays balanced and the board stays under USB’s 100 mA.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Trois simulations que l’on peut rejouer, puis des essais sur la vraie carte.', en: 'Three simulations anyone can rerun, then tests on the real board.' },
        bullets: {
          fr: [
            'Dans le simulateur, le buzzer réagit en moyenne 783,8 µs après l’appui, et 798,1 µs au pire ; la boucle dure moins de 100 µs.',
            'La vraie carte a ensuite été vérifiée point par point, avec un banc de test en Python.',
          ],
          en: [
            'In the simulator, the buzzer reacts 783.8 µs after the press on average, 798.1 µs at worst; the loop takes under 100 µs.',
            'The real board was then checked point by point, with a Python test bench.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'PLUSIEURS CARTES USB SUR UN SEUL PC', en: 'SEVERAL USB BOARDS ON ONE PC' },
      nodes: [
        {
          id: 'pc',
          eyebrow: { fr: 'SUR LE PC', en: 'ON THE PC' },
          title: { fr: 'Logiciel (1–4 joueurs)', en: 'Software (1–4 players)' },
          spec: { fr: 'Trouve les cartes seul', en: 'Finds boards by itself' },
          inspector: {
            fr: 'Écrit en Python (1 165 lignes), il repère les cartes branchées, mène les manches et peut aussi tourner sans carte, en simulation.',
            en: 'Written in Python (1,165 lines), it finds the connected boards, runs the rounds and can also work without a board, in simulation.',
          },
          layer: 'software',
          x: 20,
          y: 55,
          w: 170,
        },
        {
          id: 'usb',
          eyebrow: { fr: 'LIAISON', en: 'LINK' },
          title: { fr: 'Pont USB CY7C65213', en: 'CY7C65213 USB bridge' },
          spec: { fr: '115 200 bauds', en: '115,200 baud' },
          inspector: {
            fr: 'Il relie l’USB du PC au microcontrôleur. Une double diode BAT54S rend le redémarrage automatique plus fiable.',
            en: 'It links the PC’s USB port to the microcontroller. A BAT54S dual diode makes the automatic reset more reliable.',
          },
          layer: 'hardware',
          x: 220,
          y: 55,
          w: 165,
        },
        {
          id: 'avr',
          eyebrow: { fr: 'MICROCONTRÔLEUR', en: 'MICROCONTROLLER' },
          title: { fr: 'ATmega328P-AU', en: 'ATmega328P-AU' },
          spec: { fr: 'Quartz 16 MHz', en: '16 MHz crystal' },
          inspector: {
            fr: 'Le programme ne s’arrête jamais pour attendre, et tient dans 354 octets de mémoire vive. Un appui compte dès le premier contact, puis les rebonds sont ignorés pendant 20 ms.',
            en: 'The program never stops to wait, and fits in 354 bytes of RAM. A press counts from the first contact, then bounces are ignored for 20 ms.',
          },
          layer: 'firmware',
          x: 415,
          y: 55,
          w: 160,
        },
        {
          id: 'io',
          eyebrow: { fr: 'LUMIÈRE ET SON', en: 'LIGHT AND SOUND' },
          title: { fr: '4 LED et un buzzer', en: '4 LEDs and a buzzer' },
          spec: { fr: '78,9 mA au plus', en: '78.9 mA at most' },
          inspector: {
            fr: 'La carte réunit 4 boutons, 4 LED RGB aux couleurs équilibrées et un buzzer commandé directement par le microcontrôleur. Un condensateur de 1 µF protège le buzzer du courant continu.',
            en: 'The board carries 4 buttons, 4 RGB LEDs with balanced colours and a buzzer driven directly by the microcontroller. A 1 µF capacitor protects the buzzer from direct current.',
          },
          layer: 'safety',
          x: 602,
          y: 55,
          w: 140,
        },
      ],
      edges: [
        { from: 'pc', to: 'usb', label: 'USB' },
        { from: 'usb', to: 'avr', label: { fr: 'Série', en: 'Serial' } },
        { from: 'avr', to: 'io', label: { fr: 'Commandes', en: 'Controls' }, tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/jrc-sim-uart.webp', caption: { fr: 'Simulation de la liaison série : aucun bit faux à l’écart de débit prévu (+2,12 %)', en: 'Simulated serial link: no wrong bits at the expected baud-rate gap (+2.12%)' } },
      { src: '/media/jrc-pcb-fcu.webp', caption: { fr: 'Les pistes du dessus de la carte, exportées de KiCad', en: 'The board’s top copper layer, exported from KiCad' } },
      { src: '/media/jrc-pcb-bcu.webp', caption: { fr: 'Les pistes du dessous de la carte, exportées de KiCad', en: 'The board’s bottom copper layer, exported from KiCad' } },
    ],
  },
  {
    slug: 'flipper-addams-family',
    title: {
      fr: 'The Addams Family — Un flipper de 1992 remis en marche',
      en: 'The Addams Family — Reviving a 1992 pinball machine',
    },
    subtitle: {
      fr: 'Réparation à la maison · Flipper Bally, électronique WPC',
      en: 'Home repair · Bally pinball, WPC electronics',
    },
    pole: 'hardware-pcb',
    origin: 'PERSO',
    period: 'Fév. 2026',
    cover: '/media/flipper-addams.webp',
    accentHex: '#D97706',
    modelKind: 'electromech',
    stageLabel: { fr: 'Bobine et carte du flipper', en: 'Pinball coil and board' },
    summary: {
      fr: 'J’ai remis en marche un flipper Bally de 1992 en suivant les schémas d’époque, en cherchant les pannes au multimètre et en ne remplaçant que les composants défectueux.',
      en: 'I brought a 1992 Bally pinball machine back to life by following the original schematics, tracing faults with a multimeter and replacing only the failed parts.',
    },
    context: {
      fr: "Un flipper mélange tout ce que j'ai étudié : alimentations, électronique de puissance, logique et mécanique. Celui-ci, un Bally de 1992, était en panne. Je l'ai repris seul, bloc par bloc : d'abord les alimentations, puis la matrice de contacts, les bobines et enfin les portes logiques. Il fonctionne de nouveau.",
      en: 'A pinball machine brings together everything I have studied: power supplies, power electronics, logic and mechanics. This one, a 1992 Bally, was out of order. I worked through it alone, block by block: power supplies first, then the switch matrix, the coils and finally the logic gates. It is running again.',
    },
    kpis: [
      { value: 'WPC 1992', label: { fr: 'L’électronique du flipper', en: 'The machine’s electronics' } },
      { value: { fr: 'Seul', en: 'Alone' }, label: { fr: 'Du diagnostic à la remise en marche', en: 'From diagnosis to restart' } },
      { value: { fr: 'Air chaud', en: 'Hot air' }, label: { fr: 'Et fer à souder', en: 'And soldering iron' } },
      { value: { fr: 'En marche', en: 'Running' }, label: { fr: 'Après réparation', en: 'After repair' } },
    ],
    tags: [{ fr: 'Schémas d’époque', en: 'Original schematics' }, 'Bally WPC', { fr: 'Soudure', en: 'Soldering' }, { fr: 'Air chaud', en: 'Hot air' }, { fr: 'Fiches techniques', en: 'Datasheets' }, 'Maintenance'],
    tradeoffs: [
      {
        decision: {
          fr: 'Tester un bloc à la fois (alimentations, matrice de contacts, bobines, portes logiques), avec les schémas du constructeur.',
          en: 'Test one block at a time (power supplies, switch matrix, coils, logic gates), with the manufacturer’s schematics.',
        },
        outcome: {
          fr: 'Je n’ai remplacé que ce qui était en panne (résistances, bobines, portes logiques) et refait les soudures sèches, sans changer de carte entière.',
          en: 'I replaced only what had failed (resistors, coils, logic gates) and redid the dry solder joints, without swapping a whole board.',
        },
      },
    ],
    geii: [
      {
        key: 'verifier',
        summary: { fr: 'J’ai suivi les schémas d’époque, multimètre en main.', en: 'I followed the original schematics, multimeter in hand.' },
        bullets: {
          fr: [
            'J’ai lu en détail les schémas et les fiches techniques de 1992.',
            'J’ai localisé les pannes sur les cartes de puissance et de commande en testant la continuité.',
          ],
          en: [
            'I read the 1992 schematics and datasheets in detail.',
            'I located the faults on the power and driver boards by testing continuity.',
          ],
        },
      },
      {
        key: 'maintenir',
        summary: { fr: 'J’ai remplacé les pièces en panne, puis remis sous tension avec précaution.', en: 'I replaced the failed parts, then carefully powered it up again.' },
        bullets: {
          fr: [
            'Résistances, bobines et portes logiques changées, soudures abîmées refaites.',
            'Plateau et séquences de jeu testés au complet.',
          ],
          en: [
            'Resistors, coils and logic gates replaced, damaged solder joints redone.',
            'Playfield and game sequences fully tested.',
          ],
        },
      },
    ],
    gallery: [
      { src: '/media/flipper-addams.webp', caption: { fr: 'Les cartes électroniques du flipper The Addams Family, dans son fronton', en: 'The electronic boards of The Addams Family pinball, inside its backbox' } },
      { src: '/media/flipper-diagram.webp', caption: { fr: 'Le plan de la carte processeur WPC-89, qui m’a servi à trouver les pannes', en: 'The WPC-89 CPU board layout I used to find the faults' } },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'CHERCHER LA PANNE BLOC PAR BLOC', en: 'TRACING THE FAULT BLOCK BY BLOCK' },
      nodes: [
        {
          id: 'psu',
          eyebrow: { fr: 'ALIMENTATION', en: 'POWER SUPPLY' },
          title: { fr: 'Carte de puissance', en: 'Power driver board' },
          spec: '+5V · +12V · +50V',
          inspector: {
            fr: 'C’est le premier bloc à vérifier : le +5 V de la logique, le +12 V des capteurs et des contacts, le +50 V des bobines, sans oublier les ponts redresseurs.',
            en: 'This is the first block to check: +5 V for the logic, +12 V for the sensors and switches, +50 V for the coils, and the bridge rectifiers too.',
          },
          layer: 'safety',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'cpu',
          eyebrow: { fr: 'LOGIQUE', en: 'LOGIC' },
          title: { fr: 'Processeur et contacts', en: 'CPU and switches' },
          spec: { fr: 'Matrice 8×8', en: '8×8 matrix' },
          inspector: {
            fr: 'Avec les schémas de 1992, on retrouve la ligne ou la colonne de contacts coupée, ou la porte logique en panne.',
            en: 'With the 1992 schematics, you can find the broken switch row or column, or the failed logic gate.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'drivers',
          eyebrow: { fr: 'PUISSANCE', en: 'POWER STAGE' },
          title: { fr: 'Transistors TIP102', en: 'TIP102 transistors' },
          spec: { fr: 'Commande des bobines', en: 'Drives the coils' },
          inspector: {
            fr: 'Ils commandent les bobines. J’ai testé la continuité, remplacé les composants défaillants et refait les soudures sèches.',
            en: 'They drive the coils. I tested continuity, replaced the failed parts and redid the dry solder joints.',
          },
          layer: 'hardware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'playfield',
          eyebrow: { fr: 'EN JEU', en: 'IN PLAY' },
          title: { fr: 'Plateau et bobines', en: 'Playfield and coils' },
          spec: { fr: 'Batteurs et aimants', en: 'Flippers and magnets' },
          inspector: {
            fr: 'Séquences de jeu, bobines et capteurs optiques : tout est essayé avant de refermer la caisse.',
            en: 'Game sequences, coils and optical sensors: everything is tried before closing the cabinet.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'psu', to: 'cpu', label: { fr: '+5 et +12 V', en: '+5 and +12 V' } },
        { from: 'cpu', to: 'drivers', label: { fr: 'Bus WPC', en: 'WPC bus' } },
        { from: 'drivers', to: 'playfield', label: '50 V', tone: 'copper' },
      ],
    },
    reflection: {
      fr: 'Après deux ans de GEII, c’était une vraie panne, pas un exercice. J’y ai surtout appris à ne rien remplacer avant d’avoir mesuré.',
      en: 'After two years of studies, this was a real fault, not an exercise. Mostly, it taught me not to replace anything before measuring it.',
    },
  },
  {
    slug: 'thermometre-bain',
    title: { fr: 'Un thermomètre de bain sans microcontrôleur', en: 'A bath thermometer with no microcontroller' },
    subtitle: { fr: 'Projet d’équipe de BUT1 · Capteur LM35DZ et comparateurs', en: 'First-year team project · LM35DZ sensor and comparators' },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'S1 · 2024–2025',
    cover: '/media/tdb-real.webp',
    team: {
      fr: 'quatre étudiants, répartis en deux binômes.',
      en: 'four students, split into two pairs.',
    },
    accentHex: '#10B981',
    modelKind: 'bath-thermometer',
    stageLabel: { fr: 'Le thermomètre de bain', en: 'The bath thermometer' },
    summary: {
      fr: 'Un capteur LM35, deux comparateurs réglés à 36 et 39 °C et trois LED indiquent si l’eau du bain est trop froide, bonne ou trop chaude pour un enfant. Il n’y a aucun programme.',
      en: 'An LM35 sensor, two comparators set at 36 and 39 °C and three LEDs show whether the bath water is too cold, right or too hot for a child. There is no program at all.',
    },
    context: {
      fr: 'L’eau du bain d’un enfant ne doit être ni trop froide ni trop chaude. Ce thermomètre l’indique avec trois LED, sans aucun programme. C’est mon premier projet complet de BUT1, du cahier des charges aux essais (conception 14,95/20, vérification 13,92/20). Le capteur LM35 donne 10 mV par degré : les seuils de 36 et 39 °C deviennent donc 360 et 390 mV, à comparer avec des composants analogiques seulement.',
      en: 'A child’s bath water should be neither too cold nor too hot. This thermometer shows it with three LEDs and no program at all. It was my first complete first-year project, from requirements to testing (design 14.95/20, verification 13.92/20). The LM35 sensor outputs 10 mV per degree, so the 36 and 39 °C thresholds become 360 and 390 mV, compared using analogue parts only.',
    },
    kpis: [
      { value: '10 mV/°C', label: { fr: 'Donnés par le capteur', en: 'From the sensor' } },
      { value: '36° / 39°C', label: { fr: 'Les deux seuils', en: 'The two thresholds' } },
      { value: { fr: '0 programme', en: '0 program' }, label: { fr: 'Tout en analogique', en: 'All analogue' } },
      { value: '14,95/20', label: { fr: 'Note de conception', en: 'Design grade' } },
    ],
    tags: [{ fr: 'Analogique', en: 'Analogue' }, 'LM35DZ', { fr: 'Comparateurs', en: 'Comparators' }, 'Proteus', { fr: 'Mesure', en: 'Measurement' }],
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
        summary: { fr: 'Deux seuils à régler : 360 mV et 390 mV.', en: 'Two thresholds to set: 360 mV and 390 mV.' },
        bullets: {
          fr: [
            'Calcul des ponts diviseurs et de l’étage qui amplifie puis compare.',
            'Schéma et carte dessinés sous Proteus.',
          ],
          en: [
            'Voltage dividers worked out, along with the stage that amplifies then compares.',
            'Schematic and board drawn in Proteus.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Vérifier que chaque LED s’allume au bon moment.', en: 'Checking that each LED lights up at the right moment.' },
        bullets: {
          fr: [
            'En étuve, les LED basculent à 35,5 °C et à 37,6 °C, dans la tolérance de 5 % autour de 36 et 39 °C.',
            'Deux défauts relevés : la carte mesure 63 mm de large au lieu de 60, et la LED verte est trop faible (36,7 mcd) alors que la rouge est bien trop vive (766 mcd, pour 50 demandés).',
          ],
          en: [
            'In the oven, the LEDs switch at 35.5 °C and 37.6 °C, within the 5% tolerance around 36 and 39 °C.',
            'Two faults found: the board is 63 mm wide instead of 60, and the green LED is too dim (36.7 mcd) while the red one is far too bright (766 mcd, for 50 requested).',
          ],
        },
      },
    ],
    simulator: 'lm35-analog',
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DU CAPTEUR À LA LED, SANS PROGRAMME', en: 'FROM SENSOR TO LED, WITH NO PROGRAM' },
      nodes: [
        {
          id: 'lm35',
          eyebrow: { fr: 'CAPTEUR', en: 'SENSOR' },
          title: { fr: 'Capteur LM35DZ', en: 'LM35DZ sensor' },
          spec: { fr: '10 mV par degré', en: '10 mV per degree' },
          inspector: {
            fr: 'Sa tension suit la température de l’eau : 360 mV à 36 °C, 390 mV à 39 °C.',
            en: 'Its voltage follows the water temperature: 360 mV at 36 °C, 390 mV at 39 °C.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'amp',
          eyebrow: 'AMPLIFICATION',
          title: { fr: 'Amplificateur', en: 'Amplifier' },
          spec: { fr: 'Signal plus fort', en: 'Stronger signal' },
          inspector: {
            fr: 'Il renforce le petit signal du capteur, pour que le bruit ne fausse pas la comparaison.',
            en: 'It boosts the sensor’s small signal, so that noise does not upset the comparison.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'comp',
          eyebrow: { fr: 'COMPARAISON', en: 'COMPARISON' },
          title: { fr: 'Deux comparateurs', en: 'Two comparators' },
          spec: { fr: '36 °C et 39 °C', en: '36 °C and 39 °C' },
          inspector: {
            fr: 'Ils comparent le signal à deux tensions de référence, ce qui donne 3 zones de température.',
            en: 'They compare the signal with two reference voltages, which gives 3 temperature zones.',
          },
          layer: 'safety',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'leds',
          eyebrow: { fr: 'AFFICHAGE', en: 'DISPLAY' },
          title: { fr: 'Trois LED', en: 'Three LEDs' },
          spec: { fr: 'Bleu, vert, rouge', en: 'Blue, green, red' },
          inspector: {
            fr: 'Trop froid (< 36 °C), bon (36–39 °C) ou trop chaud (> 39 °C) : la réponse est immédiate.',
            en: 'Too cold (< 36 °C), right (36–39 °C) or too hot (> 39 °C): the answer is immediate.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'lm35', to: 'amp', label: '10 mV/°C' },
        { from: 'amp', to: 'comp', label: { fr: 'Signal amplifié', en: 'Boosted signal' } },
        { from: 'comp', to: 'leds', label: '3 zones', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/tdb-real.webp', caption: { fr: 'La carte assemblée, pendant la mesure de sa consommation : 4,12 mA', en: 'The assembled board while its current draw is measured: 4.12 mA' } },
      { src: '/media/tdb-schema.webp', caption: { fr: 'Un montage amplificateur essayé sur une plaquette de TP (R1 = 1 kΩ, R2 = 10 kΩ)', en: 'An amplifier circuit tried out on a lab training board (R1 = 1 kΩ, R2 = 10 kΩ)' } },
    ],
    reflection: {
      fr: "C'est là que j'ai appris à dimensionner des composants discrets et à écrire un dossier technique que quelqu'un d'autre peut suivre.",
      en: 'This is where I learned to size discrete components and to write a technical file someone else can follow.',
    },
    documents: [
      { title: { fr: 'Cahier des charges', en: 'Specification (in French)' }, url: '/docs/thermometre/TDB_CDC_V1.pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de conception', en: 'Design file (in French)' }, url: '/docs/thermometre/Dossier De Conception (DDC).pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de vérification', en: 'Test file (in French)' }, url: '/docs/thermometre/DDV-Dossier De Vérification.pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de fabrication', en: 'Manufacturing file (in French)' }, url: '/docs/thermometre/TDB_DDF.docx.pdf', kind: 'PDF' },
    ],
  },
  {
    slug: 'rafale-slr',
    title: { fr: 'SLR — Le son et les feux d’un Rafale miniature', en: 'SLR — Sound and lights for a model Rafale' },
    subtitle: { fr: 'Projet de première année, en binôme · Supercondensateur 5,4 V / 1 F', en: 'First-year project, in a pair · 5.4 V / 1 F supercapacitor' },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'Sept — Oct 2024',
    cover: '/media/rafale-typon-top.webp',
    accentHex: '#D97706',
    modelKind: 'rafale-slr',
    stageLabel: { fr: 'Les deux cartes du Rafale', en: 'The two Rafale boards' },
    summary: {
      fr: "Deux petites cartes superposées pour une maquette de Rafale : l'une imite le bruit du réacteur avec un ATtiny45, l'autre fait clignoter les feux avec un NE555. L'énergie vient d'un supercondensateur, pas d'une batterie.",
      en: 'Two small stacked boards for a model Rafale jet: one imitates the engine noise with an ATtiny45, the other flashes the lights with an NE555. Power comes from a supercapacitor instead of a battery.',
    },
    context: {
      fr: 'Comment donner du son et de la lumière à une maquette de Rafale sans y enfermer une batterie LiPo ? Pour ce premier projet matériel de BUT1, mené en binôme, nous avons choisi un supercondensateur de 5,4 V et 1 F. Il alimente deux petites cartes superposées, l’une pour le bruit du réacteur, l’autre pour les feux, et tient au moins 60 secondes. L’ensemble est revenu à 15,85 €, moins que le budget prévu.',
      en: 'How do you give a model Rafale sound and lights without shutting a LiPo battery inside it? For this first hardware project of my degree, done in a pair, we chose a 5.4 V, 1 F supercapacitor. It powers two small stacked boards, one for the engine noise, the other for the lights, and lasts at least 60 seconds. The whole thing came to €15.85, less than the planned budget.',
    },
    kpis: [
      { value: '5,4 V / 1 F', label: { fr: 'Supercondensateur', en: 'Supercapacitor' } },
      { value: '≥ 60 s', label: { fr: 'Autonomie', en: 'Run time' } },
      { value: '15,85 €', label: { fr: 'Coût du prototype', en: 'Prototype cost' } },
      { value: { fr: '2 cartes', en: '2 boards' }, label: { fr: 'Une pour le son, une pour les feux', en: 'One for sound, one for lights' } },
    ],
    tags: ['ATtiny45V', 'NE555P', 'LM385BZ', { fr: 'Supercondensateur', en: 'Supercapacitor' }, 'Proteus'],
    tradeoffs: [
      {
        decision: {
          fr: 'Mesurer la tension d’alimentation avec une référence LM385 et piloter le buzzer sur ses deux bornes.',
          en: 'Measure the supply voltage with an LM385 reference and drive the buzzer from both terminals.',
        },
        outcome: {
          fr: 'Le buzzer reçoit deux fois plus d’amplitude : on l’entend encore quand le supercondensateur se vide.',
          en: 'The buzzer gets twice the swing, so you can still hear it as the supercapacitor runs down.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Deux cartes : un ATtiny45V pour le son, un NE555P pour les feux.', en: 'Two boards: an ATtiny45V for sound, an NE555P for the lights.' },
        bullets: {
          fr: [
            'Le bruit du moteur vient d’une suite pseudo-aléatoire de 16 bits, les feux d’un oscillateur.',
            'Les cartes se superposent : 95×40 mm et 70×40 mm, routées sous Proteus.',
          ],
          en: [
            'The engine noise comes from a 16-bit pseudo-random sequence, the lights from an oscillator.',
            'The boards stack: 95×40 mm and 70×40 mm, routed in Proteus.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Vérifier l’autonomie et le budget.', en: 'Checking run time and budget.' },
        bullets: {
          fr: [
            'Plus de 60 s de fonctionnement, sans batterie lithium.',
            'Plus de 20 % de marge sur le budget : le prototype a coûté 15,85 €.',
          ],
          en: [
            'Over 60 s of run time, with no lithium battery.',
            'More than 20% left in the budget: the prototype cost €15.85.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'UN SUPERCONDENSATEUR, DEUX CARTES', en: 'ONE SUPERCAPACITOR, TWO BOARDS' },
      nodes: [
        {
          id: 'supercap',
          eyebrow: { fr: 'ÉNERGIE', en: 'ENERGY' },
          title: { fr: 'Supercap 5,4 V / 1 F', en: '5.4V / 1F Supercap' },
          spec: { fr: '60 s au moins', en: 'At least 60 s' },
          inspector: {
            fr: 'Il remplace une batterie lithium, inflammable en cas de choc, et alimente les deux cartes pendant plus d’une minute.',
            en: 'It replaces a lithium battery, which can catch fire on impact, and powers both boards for over a minute.',
          },
          layer: 'safety',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'audio',
          eyebrow: { fr: 'CARTE SON', en: 'SOUND BOARD' },
          title: { fr: 'ATtiny45V + LM385', en: 'ATtiny45V + LM385' },
          spec: '95×40 mm',
          inspector: {
            fr: 'Il fabrique le bruit du réacteur (une suite pseudo-aléatoire de 16 bits) et surveille la décharge grâce à une référence de 1,2 V.',
            en: 'It makes the engine noise (a 16-bit pseudo-random sequence) and tracks the discharge using a 1.2 V reference.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'strobe',
          eyebrow: { fr: 'CARTE LUMIÈRE', en: 'LIGHT BOARD' },
          title: { fr: 'NE555P pour les feux', en: 'NE555P for the lights' },
          spec: '70×40 mm',
          inspector: {
            fr: 'La deuxième carte fait clignoter les feux de navigation et d’anticollision.',
            en: 'The second board flashes the navigation and anti-collision lights.',
          },
          layer: 'hardware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'out',
          eyebrow: { fr: 'SORTIES', en: 'OUTPUTS' },
          title: { fr: 'Buzzer et LED', en: 'Buzzer and LEDs' },
          spec: { fr: 'Bruit et lumière', en: 'Noise and light' },
          inspector: {
            fr: 'Piloté sur ses deux bornes, le buzzer reste audible quand le supercondensateur se vide.',
            en: 'Driven from both terminals, the buzzer stays audible as the supercapacitor runs down.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'supercap', to: 'audio', label: '5,4 → 2,5 V' },
        { from: 'supercap', to: 'strobe', label: { fr: 'Énergie', en: 'Power' } },
        { from: 'audio', to: 'out', label: { fr: 'Son', en: 'Sound' }, tone: 'copper' },
        { from: 'strobe', to: 'out', label: { fr: 'Éclairs', en: 'Flashes' } },
      ],
    },
    gallery: [
      { src: '/media/rafale-typon-top.webp', caption: { fr: 'Les pistes de la carte lumière, face supérieure (Proteus)', en: 'The light board’s tracks, top side (Proteus)' } },
      { src: '/media/rafale-implant-top.webp', caption: { fr: 'La place des composants sur le dessus de la carte', en: 'Component positions on the top of the board' } },
      { src: '/media/rafale-drill-map.webp', caption: { fr: 'Plan de perçage exporté pour la fabrication', en: 'Drill map exported for manufacturing' } },
    ],
  },
];

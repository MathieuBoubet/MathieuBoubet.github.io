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
      fr: "Refonte complète d'un PCB 4 couches sous KiCad, ajout d'une protection galvanique PhotoMOS, firmware Arduino et IHM Python bilingue EN/JP pour caractériser une matrice bioélectronique TFT à l'Université de Tokyo.",
      en: 'Full 4-layer KiCad PCB redesign, opto-isolated PhotoMOS protection, Arduino firmware, and bilingual EN/JP Python GUI to characterize a bioelectronic TFT array at The University of Tokyo.',
    },
    context: {
      fr: "Réalisé en immersion totale au laboratoire LIMMS / IIS de l'Université de Tokyo (campus Komaba) sous la direction du Dr. Agnès Tixier-Mita (note officielle 16,08/20). En reprenant la V1 existante pour répondre aux nouvelles contraintes de mesure différentielle, j'ai redessiné l'architecture matérielle en 4 couches, résolu une panne critique de séquençage via un relais statique PhotoMOS (AQY212EH) et mené la campagne de caractérisation sur analyseur d'impédance Agilent 4294A.",
      en: 'Completed in full immersion at the LIMMS / IIS research laboratory at The University of Tokyo (Komaba campus) under Dr. Agnès Tixier-Mita (official grade 16.08/20). Building upon the V1 architecture for differential measurement constraints, I routed a new 4-layer PCB, resolved a critical power-sequencing failure using an opto-isolated PhotoMOS relay (AQY212EH), and led Agilent 4294A impedance sweeps.',
    },
    kpis: [
      { value: '4 Couches', label: { fr: 'PCB KiCad V3.1 (CEM)', en: 'KiCad V3.1 PCB (EMC)' } },
      { value: '16,08/20', label: { fr: 'Note officielle S4', en: 'Official S4 Grade' } },
      { value: '1M → 700kΩ', label: { fr: 'Ionisation AC (30 min)', en: 'AC Ionization (30 min)' } },
      { value: '0,4 s', label: { fr: 'Break-before-make', en: 'Break-before-make' } },
    ],
    tags: ['KiCad 4L', 'PhotoMOS AQY212EH', 'Agilent 4294A', 'Arduino', 'Python Tkinter', 'Bioélectronique'],
    tradeoffs: [
      {
        decision: {
          fr: 'Insertion d’un relais statique opto-isolé PhotoMOS (AQY212EH) en amont du multiplexeur TMUX6209PWR.',
          en: 'Inserted an opto-isolated PhotoMOS solid-state relay (AQY212EH) ahead of the TMUX6209PWR multiplexer.',
        },
        outcome: {
          fr: 'Isolation galvanique complète contre les erreurs de séquençage d’alimentation sans déformer la réponse capacitive mesurée à l’Agilent 4294A.',
          en: 'Full galvanic isolation against power-sequencing surges without distorting capacitive AC impedance measurements.',
        },
      },
      {
        decision: {
          fr: 'Encodage matériel 3 boutons sur 2 broches par double diode BAV70 + IHM bilingue EN/JP avec journal BlackBox.',
          en: 'Hardware 3-button encoding onto 2 pins via BAV70 dual diode + bilingual EN/JP GUI with BlackBox logger.',
        },
        outcome: {
          fr: 'Économie de broches MCU, séquençage break-before-make déterministe (0,4 s) et zéro perte de données expérimentales en cas de coupure.',
          en: 'Saved MCU GPIOs, deterministic 0.4 s break-before-make switching, and zero data loss during long lab sessions.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: {
          fr: 'Architecture matérielle 4 couches CEM, protection PhotoMOS et contrôle logiciel.',
          en: '4-layer EMC hardware architecture, PhotoMOS safety, and host GUI.',
        },
        bullets: {
          fr: [
            'Routage complet du PCB 4 couches (V3.1) sous KiCad adapté au protocole différentiel.',
            'Multiplexage optimisé par diodes BAV70 et pilotage firmware Arduino V3.1.',
            'Interface Python Tkinter bilingue EN/JP avec journalisation sécurisée.',
          ],
          en: [
            'Full 4-layer PCB (V3.1) routing in KiCad adapted for differential bioelectronic probing.',
            'Diode-multiplexed inputs (BAV70) driven by deterministic Arduino V3.1 firmware.',
            'Bilingual EN/JP Python Tkinter HMI with crash-safe BlackBox logging.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: {
          fr: 'Validation expérimentale en milieu ionique sur analyseur d’impédance de précision.',
          en: 'Experimental impedance validation in saline medium.',
        },
        bullets: {
          fr: [
            'Mesures Agilent 4294A mettant en évidence le comportement capacitif et la baisse 1 MΩ → 700 kΩ (ionisation AC à 30 min).',
            'Caractérisation électrique de transistors TFT IGZO 4×4 (courbes Id-Vd vs Vgs en Python).',
          ],
          en: [
            'Agilent 4294A sweeps validating capacitive regime and discovering 1 MΩ → 700 kΩ AC ionization over 30 min.',
            'Electrical characterization of 4×4 IGZO TFT matrices (Id-Vd vs Vgs curves in Python).',
          ],
        },
      },
      {
        key: 'maintenir',
        summary: {
          fr: 'Diagnostic de destruction TMUX6209PWR, action corrective et refonte préventive.',
          en: 'TMUX6209PWR fault diagnosis, lab support, and preventive redesign.',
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
            fr: 'Protection matérielle ajoutée sur la V3.1 pour protéger le multiplexeur TMUX6209PWR contre toute surtension sans altérer l’impédance AC.',
            en: 'Added on V3.1 to optically isolate the TMUX6209PWR multiplexer from power faults with near-zero signal distortion.',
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
            fr: 'Analyseur d’impédance de précision mesurant le régime capacitif en solution saline (dérive d’ionisation AC 1 MΩ → 700 kΩ).',
            en: 'Precision impedance analyzer verifying capacitive behavior in saline fluid (1 MΩ → 700 kΩ AC ionization drift).',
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
      { src: '/media/tokyo-board-schema.webp', caption: { fr: 'Schéma fonctionnel complet de la carte V3.1', en: 'Full functional architecture of Board V3.1' } },
      { src: '/media/stage-tokyo-1.webp', caption: { fr: 'Banc de mesure au laboratoire IIS — Université de Tokyo (Komaba)', en: 'Lab test bench at IIS — The University of Tokyo (Komaba)' } },
      { src: '/media/stage-tokyo-2.webp', caption: { fr: 'Instrumentation Agilent 4294A et essais en milieu ionique', en: 'Agilent 4294A instrumentation and saline fluid validation' } },
      { src: '/media/stage-tokyo-3.webp', caption: { fr: 'Environnement de recherche au campus de Komaba', en: 'Research environment at Komaba campus' } },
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
    period: 'Nov 2026 — Fév 2027',
    isFlagship: true,
    cover: '/media/tokyo-board-schema.webp',
    accentHex: '#D97706',
    modelKind: 'thermal-chamber',
    stageLabel: 'IMS LAB · −55/+180°C · 100K MONTE-CARLO',
    summary: {
      fr: 'Modélisation SPICE, optimisation Monte-Carlo sur 100 000 cartes, architecture anti-diaphonie (0,000 %) et suite logicielle PyVISA portable pour la surveillance en continu de joints de brasure en enceinte −55/+180 °C.',
      en: 'SPICE modeling, 100,000-board Monte-Carlo optimization, zero-crosstalk ratiometric sensing (0.000%), and portable PyVISA acquisition suite for continuous solder-joint monitoring across −55/+180 °C thermal cycling.',
    },
    context: {
      fr: "Projet Tutoré de BUT3 au Laboratoire IMS (Équipe Fiabilité) sur des cartes Véhicules de Test soumises à 3 000 cycles thermiques sévères (−55 °C à +180 °C, ~6 000 h) : 120 voies résistives DC (Keysight 34980A) et 72 voies capacitives de 15 condensateurs MLCC 4,7 nF en parallèle (Keysight 34970A/34972A + GBF 33220A). J'ai piloté l'audit électrique, la modélisation SPICE/Monte-Carlo, la suppression mathématique de la diaphonie et la livraison d'un exécutable Python/PyVISA zéro-installation.",
      en: 'BUT3 Capstone at IMS Laboratory (Reliability Group) monitoring Test Vehicle boards over 3,000 severe thermal cycles (−55 °C to +180 °C, ~6,000 h): 120 DC resistive channels (Keysight 34980A) and 72 capacitive channels of 15 parallel 4.7 nF MLCCs (Keysight 34970A/34972A + 33220A). I led electrical auditing, SPICE/Monte-Carlo modeling, ratiometric crosstalk elimination, and the zero-install PyVISA Windows suite.',
    },
    kpis: [
      { value: '100 000', label: { fr: 'Cartes Monte-Carlo', en: 'Monte-Carlo Boards' } },
      { value: '0,000 %', label: { fr: 'Diaphonie ratiométrique', en: 'Ratiometric Crosstalk' } },
      { value: '100,00 %', label: { fr: 'Auto-cal (1,5M états)', en: 'Auto-Cal (1.5M states)' } },
      { value: '75 Hz / 22 kΩ', label: { fr: 'Optimum bus 94,3 %', en: '94.3% Bus Optimum' } },
    ],
    tags: ['uSimmics SPICE', 'Monte-Carlo', 'Python PyVISA', 'Keysight 34970A', 'Fiabilité', 'Instrumentation'],
    tradeoffs: [
      {
        decision: {
          fr: 'Rejet de la préconisation historique (1 612 Hz / 2 kΩ) au profit de 75 Hz / 22 kΩ CMS ±5 %.',
          en: 'Replaced legacy 1,612 Hz / 2 kΩ recommendation with 75 Hz / 22 kΩ (±5% SMD).',
        },
        outcome: {
          fr: 'La tension de bus passe de 42 % (surcharge GBF) à 94,3 % (marge courant 5,5×), évite 50/100 Hz et protège les relais 34901A (~360k cycles vs limite 10⁸).',
          en: 'Bus voltage jumps from 42% (GBF overload) to 94.3% (5.5× current margin), avoids 50/100 Hz harmonics, and preserves 34901A relays.',
        },
      },
      {
        decision: {
          fr: 'Mesure ratiométrique H = V_R / V_bus + auto-calibration analytique des résistances ±5 % à t=0.',
          en: 'Ratiometric ratio H = V_R / V_bus plus analytical t=0 calibration of ±5% SMD resistors.',
        },
        outcome: {
          fr: 'Zéro surcoût matériel (pas besoin de résistances 0,1 % haute précision) tout en obtenant 0,000 % de dérive inter-voies et 0 erreur sur 1,5 million d’états simulés.',
          en: 'Eliminated costly 0.1% resistors while achieving 0.000% crosstalk drift and zero errors across 1.5M simulated states.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: {
          fr: 'Modélisation SPICE multiparamétrique et architecture de mesure sans diaphonie.',
          en: 'Multiparametric SPICE modeling and crosstalk-free sensing architecture.',
        },
        bullets: {
          fr: [
            'Simulation SPICE (uSimmics 5.9) et surfaces de réponse 3D identifiant le point optimal 75 Hz / 22 kΩ.',
            'Conception de la méthode ratiométrique H = V_R / V_bus et d’un algorithme d’auto-calibration à t=0.',
          ],
          en: [
            'uSimmics 5.9 SPICE simulations and 3D response surfaces locking the 75 Hz / 22 kΩ optimum.',
            'Designed ratiometric H = V_R / V_bus extraction and analytical t=0 auto-calibration.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: {
          fr: 'Preuve statistique Monte-Carlo et mode simulation hors ligne.',
          en: 'Monte-Carlo statistical proof and offline simulation mode.',
        },
        bullets: {
          fr: [
            '100 000 cartes simulées (1,5 million d’états de fissuration MLCC) : 100,0000 % de détection exacte.',
            'Validation d’un SNR de 20,2× avec pas de -176,0 mV dès la 1ère brasure fissurée.',
          ],
          en: [
            '100,000 simulated boards (1.5M MLCC crack states): 100.0000% exact crack-count identification.',
            'Validated 20.2× SNR with a clean -176.0 mV step on the very first cracked solder joint.',
          ],
        },
      },
      {
        key: 'implanter',
        summary: {
          fr: 'Suite logicielle Windows 64-bit portable clé-en-main pour le banc d’essai.',
          en: 'Zero-install Windows 64-bit portable acquisition suite for the lab bench.',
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
      subtitle: { fr: 'BANC IN-SITU −55/+180 °C · 72 VOIES CAPACITIVES + 120 DC', en: 'IN-SITU −55/+180 °C BENCH · 72 CAPACITIVE + 120 DC CH' },
      nodes: [
        {
          id: 'gbf',
          eyebrow: 'EXCITATION',
          title: { fr: 'GBF Keysight 33220A', en: 'Keysight 33220A' },
          spec: '75 Hz · 12.9 mA rms',
          inspector: {
            fr: 'Générateur sinus 75 Hz évitant strictement 50/100 Hz et garantissant 94,3 % de tension bus avec marge courant 5,5×.',
            en: '75 Hz sine source avoiding 50/100 Hz mains harmonics and keeping 94.3% bus voltage with 5.5× current margin.',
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
          spec: '72×15 MLCC · R=22 kΩ',
          inspector: {
            fr: '3 000 cycles thermiques (~6 000 h) fissurant progressivement les joints de brasure des 15 condensateurs MLCC 4,7 nF par voie.',
            en: '3,000 thermal cycles (~6,000 h) progressively cracking solder joints across 15 parallel 4.7 nF MLCCs per channel.',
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
          spec: '34901A · Filtre 20 Hz',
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
            fr: 'Calcul du ratio H = V_R / V_bus (0,000 % diaphonie), auto-calibration t=0 et archivage CSV protégé contre les coupures secteur.',
            en: 'Computes H = V_R / V_bus (0.000% crosstalk), applies t=0 calibration, and writes fsync-protected CSV logs.',
          },
          layer: 'software',
          x: 608,
          y: 58,
          w: 152,
        },
      ],
      edges: [
        { from: 'gbf', to: 'vt', label: '75 Hz AC', tone: 'copper' },
        { from: 'vt', to: 'daq', label: 'V_R & V_bus' },
        { from: 'daq', to: 'suite', label: 'SCPI / GPIB' },
      ],
    },
    simulator: 'ptut-brasures',
  },
  {
    slug: 'jrc-mj-pcb-simavr',
    title: {
      fr: 'JRC_MJ — PCB 100 % CMS & Simulation Cycle-Accurate simavr',
      en: 'JRC_MJ — 100% SMD PCB & Cycle-Accurate simavr Verification',
    },
    subtitle: {
      fr: 'SAE S5 (BUT3 GEII · EQ14) · Hardware CMS + Firmware + Superviseur PC',
      en: 'BUT3 S5 Project (EQ14) · SMD Hardware + Firmware + PC Supervisor',
    },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'Sept — Déc 2026',
    cover: '/media/jrc-sim-uart.webp',
    accentHex: '#10B981',
    modelKind: 'pcb-jrc',
    stageLabel: 'KICAD V3 100% CMS · SIMAVR 62.5 NS · <100 MA USB',
    summary: {
      fr: "Conception industrielle d'une carte 100 % CMS USB (~9,30 € HT/unité, 78,9 mA pire cas), firmware AVR non-bloquant, superviseur Python multi-joueurs et dérisquage par simulation cycle-accurate simavr (21/21 tests).",
      en: 'Industrial-grade 100% SMD USB board (~€9.30/unit, 78.9 mA worst case), non-blocking AVR firmware, multi-player Python supervisor, and cycle-accurate simavr verification (21/21 passing tests).',
    },
    context: {
      fr: "Projet de Semestre 5 (Équipe 14, IUT GEII Bordeaux) visant à concevoir une carte de jeu de rapidité collaboratif industrialisable en série de 50 unités (< 800 € HT), brasable en une passe au four à refusion, respectant strictement le plafond USB 100 mA et vérifiée avant même réception des prototypes grâce à trois bancs de simulation reproductibles.",
      en: 'Semester 5 team engineering project designing a manufacturable collaborative reaction-game board (50-unit batch < €800), single-pass reflow solderable, strictly under 100 mA USB current budget, and de-risked pre-silicon via three reproducible simulation suites.',
    },
    kpis: [
      { value: '78,9 mA', label: { fr: 'Pire cas (< 100 mA USB)', en: 'Worst-Case (<100 mA)' } },
      { value: '783,8 µs', label: { fr: 'Latence mesurée simavr', en: 'simavr Latency' } },
      { value: '21 / 21', label: { fr: 'Tests cycle-accurate', en: 'Cycle-Accurate Tests' } },
      { value: '~9,30 €', label: { fr: 'Coût unitaire HT (CMS)', en: 'Unit BOM Cost (SMD)' } },
    ],
    tags: ['KiCad CMS', 'ATmega328P-AU', 'CY7C65213 USB', 'simavr', 'Python pyserial', 'Timer 2 PWM'],
    tradeoffs: [
      {
        decision: {
          fr: 'Quartz Abracon 16 MHz ±30 ppm (capas C0G 27 pF) + condensateur série 1 µF DC-blocking sur le buzzer Timer 2.',
          en: '±30 ppm 16 MHz crystal (27 pF C0G caps) + 1 µF DC-blocking capacitor on hardware Timer 2 buzzer.',
        },
        outcome: {
          fr: 'Dérive temporelle 0,45 ms sur 15 s (33× meilleure que la spec < 0,1 %) et protection totale du piézo contre le courant continu.',
          en: '0.45 ms drift over 15 s (33× tighter than <0.1% spec) and zero DC wear on the piezo transducer.',
        },
      },
      {
        decision: {
          fr: 'Exécution directe du binaire .hex compilé dans simavr (résolution 62,5 ns) + modèle bit-à-bit USART.',
          en: 'Ran compiled .hex directly inside simavr (62.5 ns resolution) alongside bit-level USART modeling.',
        },
        outcome: {
          fr: 'Preuve de 0 erreur sur > 29 000 octets UART malgré l’écart UBRR0 (+2,12 %) et validation des 21 scénarios avant soudure.',
          en: 'Proved 0 errors over >29,000 back-to-back UART bytes despite +2.12% UBRR0 error and passed all 21 test scenarios.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Carte 100 % CMS KiCad V3 optimisée coût/courant et protocole série.', en: 'Cost/current-optimized 100% SMD KiCad V3 board and serial protocol.' },
        bullets: {
          fr: [
            '100 % des 18 GPIO utiles de l’ATmega328P-AU exploités sans extenseur I2C, pont USB-UART CY7C65213.',
            'Résistances LED RGB asymétriques (390 Ω / 680 Ω) équilibrant luminance et plafond 100 mA USB.',
          ],
          en: [
            '100% of ATmega328P-AU GPIOs utilized without I2C expanders, paired with CY7C65213 USB-UART bridge.',
            'Asymmetric RGB LED resistors (390 Ω / 680 Ω) balancing white luminance under strict 100 mA USB budget.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Dérisquage par 3 simulations reproductibles dont simavr.', en: 'De-risking via 3 reproducible simulation suites including simavr.' },
        bullets: {
          fr: [
            'Simulation cycle-accurate du .hex : latence appui → buzzer de 783,8 µs (max 798,1 µs), boucle < 100 µs.',
            'Vérification matérielle complète sur carte réelle (DDV) et banc de test Python intégré.',
          ],
          en: [
            'Cycle-accurate .hex simulation: 783.8 µs mean button-to-buzzer latency (798.1 µs max), loop < 100 µs.',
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
            fr: 'Module central (1 165 lignes) détectant automatiquement les cartes USB (Cypress/FTDI), orchestrant les manches et offrant un mode SIMULATION.',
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
          spec: '115 200 bds · BAT54S',
          inspector: {
            fr: 'Embase USB-B latérale découplée (100 nF X7R) + double diode Schottky BAT54S fiabilisant l’auto-reset DTR.',
            en: 'Side USB-B receptacle with 100 nF X7R shield decoupling + BAT54S dual Schottky diode on DTR auto-reset.',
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
          spec: '16 MHz ±30ppm · 19% Flash',
          inspector: {
            fr: 'Automate non-bloquant (0 delay(), 0 String dynamique, 354 o RAM), anti-rebond instantané sur premier front 20 ms.',
            en: 'Zero-delay, zero-heap state machine (354 B RAM), instant first-edge 20 ms debounce, EEPROM serial ID.',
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
          spec: 'Timer 2 · 78.9 mA max',
          inspector: {
            fr: '4 boutons en pull-up interne, 4 LEDs RGB CMS équilibrées et buzzer piézo piloté en matériel (OC2A + capa 1 µF DC-blocking).',
            en: '4 internal pull-up switches, 4 balanced SMD RGB LEDs, and hardware OC2A piezo driver with 1 µF DC-blocking cap.',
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
      { src: '/media/jrc-sim-uart.webp', caption: { fr: 'SIM01 : Tolérance bit-à-bit du débit UART 115 200 bauds (>29 000 octets sans erreur)', en: 'SIM01: Bit-level UART 115,200 baud tolerance curve (>29,000 error-free bytes)' } },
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
    period: 'Projet Personnel',
    cover: '/media/flipper-addams.webp',
    accentHex: '#D97706',
    modelKind: 'electromech',
    stageLabel: 'BALLY WPC 1992 · REVERSE ENGINEERING · REWORK',
    summary: {
      fr: "Diagnostic complet, lecture des schémas WPC d'époque, remplacement de composants et remise en service d'un flipper électromécanique mythique Bally 1992 — prolongé par mon activité personnelle de réparation sur paillasse.",
      en: 'Full component-level diagnostics, vintage WPC schematic tracing, soldering rework, and recommissioning of an iconic 1992 Bally pinball machine — part of my ongoing home workbench repair practice.',
    },
    context: {
      fr: "Mené en totale autonomie, ce projet m'a confronté à l'électronique de puissance et logique d'un véritable système WPC (Williams/Bally 1992, The Addams Family) à l'intersection de la mécanique et des cartes de contrôle. Il illustre aussi ce que je pratique toute l'année sur ma paillasse personnelle (fer à souder, station à air chaud, pinces et stock de composants) : acheter des appareils cassés sur eBay, isoler la panne au composant, réparer et revendre.",
      en: 'Conducted completely independently, this project tackled vintage WPC power and logic boards on an iconic 1992 Bally The Addams Family pinball machine. It mirrors my continuous hobby on my home workbench (soldering iron, hot-air station, tweezers, component stock): buying broken hardware on eBay, diagnosing faults to component level, repairing, and reselling.',
    },
    kpis: [
      { value: 'WPC 1992', label: { fr: 'Architecture Bally', en: 'Bally Architecture' } },
      { value: '100 %', label: { fr: 'Autonomie diagnostic', en: 'Autonomous Debug' } },
      { value: 'Air Chaud', label: { fr: 'Rework CMS & traversant', en: 'SMD & THT Rework' } },
      { value: 'Opérationnel', label: { fr: 'Système restauré', en: 'Restored System' } },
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
    reflection: {
      fr: "Premier projet de maintenance appliqué en condition réelle, mené en totale autonomie après deux ans de formation GEII. Résolution de dysfonctionnements complexes à l'intersection de l'électronique et de la mécanique (tests de continuité, rétro-ingénierie, lecture de schémas d'époque). C'est le projet indépendant dont je tire la plus grande fierté technique. Il confirme ma volonté d'évoluer vers la réparation de systèmes critiques si je ne me dirige pas vers le secteur de la défense.",
      en: "First applied maintenance project in real conditions, conducted in total autonomy after two years of GEII training. Resolution of complex malfunctions at the intersection of electronics and mechanics (continuity tests, reverse engineering, reading vintage schematics). This is the independent project I take the most technical pride in. It confirms my desire to evolve towards critical systems repair if I do not head towards the defense sector.",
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
      fr: "Dispositif de sécurité domestique 100 % analogique (0–100 °C) alertant des risques de brûlure infantile via capteur LM35DZ (10 mV/°C) et comparateurs calibrés à 36 °C et 39 °C.",
      en: '100% analog domestic safety device (0–100 °C) warning of child burn risks using an LM35DZ linear sensor (10 mV/°C) and hardware comparators tuned at 36 °C and 39 °C.',
    },
    context: {
      fr: "Premier cycle d'ingénierie complet en BUT1 GEII (Conception 14,95/20, Vérification 13,92/20) : dimensionnement de toute la chaîne analogique sans microcontrôleur, routage PCB sous Proteus et validation métrologique en laboratoire.",
      en: 'First complete engineering lifecycle in BUT1 GEII (Design 14.95/20, Verification 13.92/20): full MCU-free analog sizing, Proteus PCB routing, and bench metrology validation.',
    },
    kpis: [
      { value: '10 mV/°C', label: { fr: 'Linéarité LM35DZ', en: 'LM35DZ Slope' } },
      { value: '36° / 39°C', label: { fr: 'Seuils comparateurs', en: 'Comparator Thresholds' } },
      { value: '0 MCU', label: { fr: 'Logique analogique pure', en: 'Pure Analog Logic' } },
      { value: '14,95/20', label: { fr: 'Note Conception S1', en: 'S1 Design Grade' } },
    ],
    tags: ['Analogique', 'LM35DZ', 'Comparateurs AOP', 'Proteus PCB', 'Métrologie'],
    tradeoffs: [
      {
        decision: {
          fr: 'Architecture purement analogique à ponts diviseurs et comparateurs à fenêtre plutôt qu’un microcontrôleur.',
          en: 'Pure analog voltage-divider and window-comparator architecture rather than an MCU.',
        },
        outcome: {
          fr: 'Fiabilité déterministe immédiate à la mise sous tension, zéro dérive logicielle et coût minimal.',
          en: 'Instant deterministic behavior at power-on, zero firmware bugs, and ultra-low BOM cost.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Conditionnement du signal linéaire LM35DZ et seuils 360 mV / 390 mV.', en: 'LM35DZ signal conditioning and 360 mV / 390 mV thresholds.' },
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
    gallery: [
      { src: '/media/tdb-real.webp', caption: { fr: 'Carte électronique réelle assemblée et testée', en: 'Assembled and tested physical board' } },
      { src: '/media/tdb-schema.webp', caption: { fr: 'Schéma d’amplification et comparaison analogique', en: 'Analog amplification and comparator schematic' } },
    ],
    reflection: {
      fr: "Introduction à la méthodologie de projet (SAE). Acquisition des bases fondamentales en rédaction de documentation technique et en dimensionnement de composants électroniques discrets.",
      en: "Introduction to project methodology (SAE). Acquisition of fundamental basics in technical documentation writing and discrete electronic component sizing.",
    },
    documents: [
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
    cover: '/media/tdb-schema.webp',
    accentHex: '#D97706',
    modelKind: 'rafale-slr',
    stageLabel: 'ATTINY45V · NE555P · SUPERCAP 5.4V 1F',
    summary: {
      fr: "Système embarqué bicarte superposée (95×40 mm + 70×40 mm) alimenté par supercondensateur 5,4 V / 1 F générant un bruit réacteur PRNG 16 bits sur ATtiny45V et feux stroboscopiques NE555P.",
      en: 'Stacked dual-board embedded module powered by a 5.4 V / 1 F supercapacitor generating 16-bit PRNG jet noise on an ATtiny45V alongside NE555P navigation strobes.',
    },
    context: {
      fr: "Premier projet matériel complet de BUT1 GEII (binôme EQ06) : respecter la sécurité embarquée d'un modèle réduit de Rafale en remplaçant toute batterie LiPo par un supercondensateur 5,4 V / 1 F offrant ≥ 60 s d'autonomie pour un coût prototype maîtrisé de 15,85 €.",
      en: 'First complete hardware project in BUT1 GEII (Team 06): eliminating LiPo crash-fire hazard on a scale Rafale glider via a 5.4 V / 1 F supercapacitor delivering ≥ 60 s runtime at a €15.85 prototype BOM cost.',
    },
    kpis: [
      { value: '5,4 V / 1 F', label: { fr: 'Supercondensateur sûr', en: 'Safe Supercapacitor' } },
      { value: '≥ 60 s', label: { fr: 'Autonomie garantie', en: 'Guaranteed Runtime' } },
      { value: '15,85 €', label: { fr: 'Coût prototype (-20%)', en: 'Prototype Cost (-20%)' } },
      { value: '2 Cartes', label: { fr: 'Son + Lumière Proteus', en: 'Sound + Light Proteus' } },
    ],
    tags: ['ATtiny45V', 'NE555P', 'LM385BZ-1.2', 'Supercondensateur', 'Proteus ISIS/ARES'],
    tradeoffs: [
      {
        decision: {
          fr: 'Mesure indirecte de Vcc par référence interne LM385BZ-1.2 + commande push-pull différentielle du buzzer.',
          en: 'Indirect Vcc monitoring via LM385BZ-1.2 reference + differential push-pull piezo drive.',
        },
        outcome: {
          fr: 'Double l’amplitude acoustique utile même lorsque la tension du supercondensateur décroît en fin de vol.',
          en: 'Doubled effective piezo sound pressure even as supercapacitor voltage drops near end of flight.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Conception bicarte Proteus (Son ATtiny45V + Strobe NE555P).', en: 'Dual-board Proteus design (ATtiny45V audio + NE555P strobe).' },
        bullets: {
          fr: ['Synthèse bruit moteur PRNG 16 bits et oscillateur astable pour feux de navigation.', 'Routage compact superposable 95×40 mm et 70×40 mm sous Proteus ARES.'],
          en: ['16-bit PRNG jet sound synthesis and astable navigation strobe circuit.', 'Compact stacked 95×40 mm and 70×40 mm layouts in Proteus ARES.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Validation autonomie supercondensateur et budget série.', en: 'Supercapacitor runtime and budget verification.' },
        bullets: {
          fr: ['Autonomie supérieure à 60 s validée sans batterie lithium.', 'Marge budgétaire supérieure à 20 % (15,85 € réel).'],
          en: ['Validated >60 s runtime without lithium cells.', 'Over 20% under budget (€15.85 actual cost).'],
        },
      },
    ],
  },
];

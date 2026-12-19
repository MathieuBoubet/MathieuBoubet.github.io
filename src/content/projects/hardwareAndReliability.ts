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
      { src: '/media/tokyo-bench-pcb.webp', caption: { fr: 'Carte bioélectronique MEANano sous tension sur paillasse à Tokyo (écran LCD TFT 31→32, alim & multimètre)', en: 'Powered MEANano bioelectronic PCB on the Tokyo lab bench (LCD showing TFT 31→32, bench PSU & DMM)' } },
      { src: '/media/tokyo-board-schema.webp', caption: { fr: 'Schéma fonctionnel complet de la carte V3.1', en: 'Full functional architecture of Board V3.1' } },
      { src: '/media/stage-tokyo-1.webp', caption: { fr: 'Banc de mesure au laboratoire IIS — Université de Tokyo (Komaba)', en: 'Lab test bench at IIS — The University of Tokyo (Komaba)' } },
      { src: '/media/stage-tokyo-2.webp', caption: { fr: 'Instrumentation Agilent 4294A et essais en milieu ionique', en: 'Agilent 4294A instrumentation and saline fluid validation' } },
      { src: '/media/tokyo-psu-12v.webp', caption: { fr: 'Alimentation symétrique ±12 V (71 mA mesurés) alimentant la chaîne d’acquisition', en: 'Symmetrical ±12 V bench supply (71 mA draw) powering the acquisition chain' } },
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
    gallery: [
      { src: '/media/ptut-optim-map.webp', caption: { fr: 'Carte d’optimisation continue (Vpp, Imax GBF, temps de balayage) verrouillant l’optimum 75 Hz / 22 kΩ', en: 'Continuous optimization map (Vpp, GBF current, scan speed) locking the 75 Hz / 22 kΩ optimum' } },
      { src: '/media/ptut-bench-val.webp', caption: { fr: 'Validation expérimentale paillasse vs modèle analytique RC (10 Hz–1 kHz, R² = 0,99990, +0,04 % à 75 Hz)', en: 'Bench validation vs RC analytical model (10 Hz–1 kHz, R² = 0.99990, +0.04% error at 75 Hz)' } },
      { src: '/media/ptut-oven-drift.webp', caption: { fr: 'Mesures réelles en étuve (−55 °C à +180 °C) : stabilité à froid et régression thermique du substrat FR4', en: 'Thermal chamber measurements (−55 °C to +180 °C): cold stability and FR4 substrate drift regression' } },
      { src: '/media/ptut-dynamic-detect.webp', caption: { fr: 'Algorithme de détection dynamique (temps + température + dérivée) capturant cassures (+) et re-contacts (−)', en: 'Dynamic detection pipeline (time + temperature + derivative) capturing solder cracks (+) and re-contacts (−)' } },
    ],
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
      { src: '/media/jrc-pcb-fcu.webp', caption: { fr: 'Routage cuivre face supérieure KiCad V3 (ATmega328P-AU TQFP-32 & pont USB-UART CY7C65213)', en: 'KiCad V3 top copper routing (ATmega328P-AU TQFP-32 & CY7C65213 USB-UART bridge)' } },
      { src: '/media/jrc-pcb-bcu.webp', caption: { fr: 'Routage cuivre face inférieure KiCad V3 — carte 100 % CMS', en: 'KiCad V3 bottom copper routing — 100% SMD board' } },
    ],
  },
  {
    slug: 'programmateur-spi-esp32-paillasse',
    title: {
      fr: 'Programmateur SPI Flash 1,8 V (ESP32) & Diagnostics Paillasse',
      en: '1.8V SPI Flash Programmer (ESP32) & Hardware Bench Repairs',
    },
    subtitle: {
      fr: 'Paillasse Personnelle · Adaptation 3,3 V→1,8 V, Socket AM5 LGA 1718, GPU & Consoles',
      en: 'Personal Workbench · 3.3V→1.8V Level Shifting, AM5 LGA 1718, GPUs & Consoles',
    },
    pole: 'hardware-pcb',
    origin: 'PERSO',
    period: 'Août — Oct 2026',
    cover: '/media/repair-gtx1050ti.webp',
    accentHex: '#D97706',
    modelKind: 'repair-bench',
    stageLabel: 'ESP32 SPI 1.8V · AM5 LGA 1718 · GPU & PS4 REWORK',
    summary: {
      fr: "Conception d'un programmateur SPI Flash 1,8 V sur mesure à base d'ESP32 (adaptation logique 3,3 V → 1,8 V par ponts diviseurs 1 kΩ / 1,2 kΩ pour EEPROM VBIOS SOIC-8 de GTX 1650 SUPER) couplée à une série de diagnostics et remises en état documentées sur ma paillasse personnelle (carte mère AM5 MSI PRO B650-S, GTX 1050 Ti AFOX, PS4 Slim FW 9.00, ampli vintage Technics SU-V2).",
      en: 'Engineered a custom 1.8V SPI Flash programmer on ESP32 (3.3V→1.8V 1 kΩ / 1.2 kΩ resistor dividers for GTX 1650 SUPER SOIC-8 VBIOS EEPROMs) alongside documented component-level bench repairs (MSI PRO B650-S AM5 socket mapping, GTX 1050 Ti AFOX, PS4 Slim FW 9.00, vintage Technics SU-V2 amp).',
    },
    context: {
      fr: "Pour diagnostiquer et sauver une carte graphique ASUS GTX 1650 SUPER dont l'EEPROM VBIOS fonctionne en 1,8 V strict (destruction garantie sous 3,3 V direct), j'ai conçu un programmateur SPI dédié sur ESP32 avec pince SOIC-8 et vérifié l'intégrité des dumps ROM (1 Mo). En parallèle, ma paillasse d'achat/réparation/revente documente méthodiquement chaque panne : cartographie pin-à-pin du socket AMD AM5 LGA 1718 (isolation de 3 pins VSS et 1 ligne mémoire MBA_DATA[14]), analyse SMART critique (17 160 secteurs réalloués) et réinstallation FW 9.00 sur PS4 Slim, validation GPU-Z sur GTX 1050 Ti AFOX et dépannage électroménager.",
      en: 'To dump and reflash an ASUS GTX 1650 SUPER whose SOIC-8 VBIOS EEPROM runs strictly at 1.8V (destroyed by direct 3.3V GPIO), I designed an ESP32 SPI programmer with exact 1.80V voltage dividers and verified 1 MB ROM backups. Alongside it, my home bench documents full component-level diagnostics: AMD AM5 LGA 1718 pinout tracing (3 VSS + MBA_DATA[14] channel A fault), PS4 Slim SMART failure (17,160 reallocated sectors) & FW 9.00 restoration, and GTX 1050 Ti GPU-Z verification.',
    },
    kpis: [
      { value: '1,80 V', label: { fr: 'Pont SPI 3,3→1,8 V exact', en: 'Exact 3.3→1.8V SPI Bus' } },
      { value: 'LGA 1718', label: { fr: 'Cartographie pinout AM5', en: 'AM5 Pinout Diagnostics' } },
      { value: '5+ Matériels', label: { fr: 'GPU · AM5 · PS4 · Hi-Fi', en: 'GPUs · AM5 · PS4 · Hi-Fi' } },
      { value: 'Air Chaud', label: { fr: 'Micro-soudure & dumps', en: 'Hot-Air Rework & Dumps' } },
    ],
    tags: ['ESP32 SPI 1,8 V', 'VBIOS SOIC-8', 'Socket AM5 LGA 1718', 'Diagnostic GPU', 'SMART / PS4', 'Station Air Chaud'],
    tradeoffs: [
      {
        decision: {
          fr: 'Ponts diviseurs 1,0 kΩ / 1,2 kΩ sur CS#, CLK et MOSI (V_out = 3,3 × 1,2 / 2,2 = 1,80 V exact) + liaison directe MISO (V_OH 1,8 V > V_IH_min 1,6 V ESP32).',
          en: '1.0 kΩ / 1.2 kΩ resistive dividers on CS#, CLK, MOSI (exact 1.80V) with direct MISO sensing (1.8V > 1.6V ESP32 threshold).',
        },
        outcome: {
          fr: 'Protection totale de l’étage d’entrée 1,8 V de l’EEPROM VBIOS avec composants de paillasse en stock et fronts propres pour la lecture/écriture SPI.',
          en: 'Complete protection of the 1.8V VBIOS silicon using stocked bench resistors with clean SPI clock/data edges.',
        },
      },
      {
        decision: {
          fr: 'Cartographie systématique sur pinmap AM5 LGA 1718 avant toute retouche mécanique à l’aiguille 30G sous loupe.',
          en: 'Full AM5 LGA 1718 pinmap lookup before touching bent socket pins with a 30G hollow needle.',
        },
        outcome: {
          fr: 'Identification immédiate de 3 pins VSS redondants (à isoler) vs la ligne critique MBA_DATA[14] (Canal A DDR5), permettant le diagnostic Single-Channel sur DIMMB2 sans risque pour le CPU.',
          en: 'Immediately distinguished 3 redundant VSS pins from the critical MBA_DATA[14] DDR5 Channel A pin, enabling safe DIMMB2 single-channel testing.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Interface matérielle 3,3 V ↔ 1,8 V et protocole SPI Flash sur ESP32.', en: '3.3V ↔ 1.8V hardware level-shifting and ESP32 SPI Flash protocol.' },
        bullets: {
          fr: ['Dimensionnement des ponts 1 kΩ / 1,2 kΩ (1,80 V) et maintien WP#/HOLD# au rail 1,8 V.', 'Comparaison dump VBIOS ESP32 / CH341B NeoProgrammer (1 048 576 octets).'],
          en: ['Sized 1 kΩ / 1.2 kΩ dividers (1.80V) with WP#/HOLD# tied safely to the 1.8V rail.', 'Cross-checked 1,048,576-byte VBIOS dumps across ESP32 and CH341B NeoProgrammer.'],
        },
      },
      {
        key: 'maintenir',
        summary: { fr: 'Diagnostic méthodique multi-supports et validation post-réparation.', en: 'Systematic multi-device diagnostics and post-repair validation.' },
        bullets: {
          fr: ['PS4 Slim : extraction disque Seagate 1 To HS (17 160 secteurs réalloués), montage HDD sain et réinstallation FW 9.00.', 'GTX 1050 Ti AFOX remise en service et validée sous GPU-Z (GP107 4 Go GDDR5, 1 392 MHz Boost).'],
          en: ['PS4 Slim: isolated failed 1 TB HDD (17,160 reallocated sectors), swapped drive, and reinstalled FW 9.00.', 'Restored AFOX GTX 1050 Ti verified under GPU-Z (GP107 4 GB GDDR5, 1,392 MHz Boost).'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'PROGRAMMATEUR SPI 1,8 V ESP32 ↔ EEPROM VBIOS SOIC-8', en: 'ESP32 1.8V SPI PROGRAMMER ↔ SOIC-8 VBIOS EEPROM' },
      nodes: [
        {
          id: 'pc',
          eyebrow: 'POSTE DIAGNOSTIC',
          title: { fr: 'PC · Dump & Vérif', en: 'PC · Dump & Verify' },
          spec: 'ROM 1 Mo · GPU-Z',
          inspector: {
            fr: 'Pilotage série / NeoProgrammer, vérification SHA des dumps VBIOS (backup_bios.bin) et benchmarks post-réparation.',
            en: 'Serial control / NeoProgrammer, binary verification of 1 MB VBIOS dumps, and post-repair GPU-Z validation.',
          },
          layer: 'software',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'esp',
          eyebrow: 'MAÎTRE SPI 3,3 V',
          title: { fr: 'ESP32 DevKit', en: 'ESP32 DevKit' },
          spec: 'GPIO 5/18/23/19',
          inspector: {
            fr: 'Bus VSPI matériel (CS#=5, CLK=18, MOSI=23, MISO=19) fournissant une passerelle USB-SPI rapide et configurable.',
            en: 'Hardware VSPI bus (CS#=5, CLK=18, MOSI=23, MISO=19) acting as a programmable USB-to-SPI bridge.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'shift',
          eyebrow: 'ADAPTATION 1,8 V',
          title: { fr: 'Ponts 1kΩ / 1,2kΩ', en: '1kΩ / 1.2kΩ Dividers' },
          spec: '3.3 V → 1.80 V exact',
          inspector: {
            fr: 'Abaissement précis à 1,80 V des lignes CS#, CLK et MOSI pour respecter V_max = 2,0 V de l’EEPROM sans détruire la puce.',
            en: 'Steps down CS#, CLK, and MOSI to exact 1.80V to stay strictly within the 2.0V EEPROM maximum rating.',
          },
          layer: 'safety',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'soic',
          eyebrow: 'CIBLE GPU',
          title: { fr: 'EEPROM VBIOS SOIC-8', en: 'SOIC-8 VBIOS Flash' },
          spec: 'GTX 1650S · 1.8V',
          inspector: {
            fr: 'Raccordement par pince SOIC-8 (WP# et HOLD# au 1,8 V) permettant la lecture/réécriture in-circuit du firmware graphique.',
            en: 'SOIC-8 test clip connection (WP# & HOLD# tied to 1.8V) enabling in-circuit VBIOS backup and recovery.',
          },
          layer: 'hardware',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'pc', to: 'esp', label: 'USB UART' },
        { from: 'esp', to: 'shift', label: 'SPI 3.3V' },
        { from: 'shift', to: 'soic', label: 'SPI 1.80V', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/repair-gtx1050ti.webp', caption: { fr: 'Carte graphique GTX 1050 Ti AFOX diagnostiquée et remise en état sur paillasse', en: 'AFOX GTX 1050 Ti diagnosed and restored on the home workbench' } },
      { src: '/media/repair-gpuz.webp', caption: { fr: 'Validation complète sous GPU-Z après intervention (GP107 4 Go GDDR5, horloges nominales)', en: 'Full GPU-Z validation after repair (GP107 4 GB GDDR5, nominal clocks)' } },
      { src: '/media/repair-ps4-top.webp', caption: { fr: 'PS4 Slim (CUH-2216b) achetée HS (écran noir) : diagnostic SMART HDD (17 160 secteurs) et remise à neuf', en: 'Faulty PS4 Slim (CUH-2216b): HDD SMART diagnosis (17,160 bad sectors) and full refurbishment' } },
      { src: '/media/repair-ps4-fw900.webp', caption: { fr: 'Réinstallation réussie et vérification du firmware système 9.00 sur PS4 Slim', en: 'Successful system reinstallation and Firmware 9.00 verification on PS4 Slim' } },
      { src: '/media/repair-kettle.webp', caption: { fr: 'Réparation électromécanique achevée sur paillasse personnelle (remise en service et test)', en: 'Completed electromechanical appliance repair and test on home bench' } },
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
            fr: 'Validation dynamique des séquences de jeu, bobines, optos et remise en service intégrale du flipper.',
            en: 'Dynamic verification of flippers, coils, magnets, and full playfield gameplay sequences.',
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
      fr: "Premier projet de maintenance appliqué en condition réelle, mené en totale autonomie après deux ans de formation GEII. Résolution de dysfonctionnements complexes à l'intersection de l'électronique et de la mécanique (tests de continuité, rétro-ingénierie, lecture de schémas d'époque). C'est le projet indépendant dont je tire la plus grande fierté technique. Il confirme ma volonté d'évoluer vers la réparation de systèmes critiques si je ne me dirige pas vers le secteur de la défense.",
      en: "First applied maintenance project in real conditions, conducted in total autonomy after two years of GEII training. Resolution of complex malfunctions at the intersection of electronics and mechanics (continuity tests, reverse engineering, reading vintage schematics). This is the independent project I take the most technical pride in. It confirms my desire to evolve towards critical systems repair if I do not head towards the defense sector.",
    },
  },
  {
    slug: 'maintenance-amdec-fta',
    title: {
      fr: 'Ingénierie de Maintenance — AMDEC, PMP & Arbres de Défaillances',
      en: 'Maintenance & Reliability Engineering — FMEA, PMP & Fault Trees',
    },
    subtitle: {
      fr: 'BUT3 GEII S5 · Presse Industrielle Bühler & Réservoir NASA Fault Tree Handbook',
      en: 'BUT3 GEII S5 · Bühler Industrial Press & NASA Fault Tree Handbook',
    },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'Nov — Déc 2026',
    cover: '/media/maint-amdec-bulles.webp',
    accentHex: '#10B981',
    modelKind: 'thermal-chamber',
    stageLabel: '135 MODES AMDEC · PARETO / GANTT PMP · XFTA / NASA FTA',
    summary: {
      fr: "Étude complète de sûreté de fonctionnement et maintenance industrielle en 2 volets (rapport 41 pages) : analyse AMDEC de 135 modes de défaillance et plan de maintenance préventive (PMP + Gantt) sur une presse d'injection Bühler Evolution, puis modélisation probabiliste par Arbres de Défaillances (Arbre Analyst / XFTA) sur le réservoir sous pression du NASA Fault Tree Handbook.",
      en: 'Comprehensive 2-part reliability and industrial maintenance study (41-page report): 135-mode FMEA and preventive maintenance schedule (PMP + Gantt) on a Bühler Evolution injection press, followed by quantitative Fault Tree Analysis (Arbre Analyst / XFTA) on the NASA Fault Tree Handbook pressure tank.',
    },
    context: {
      fr: "Réalisé en binôme en BUT3 GEII S5 : automatisation complète par scripts Python des calculs de criticité AMDEC (Fréquence × Gravité × Non-Détection sur 5 sous-systèmes majeurs), extraction des diagrammes de Pareto et plannings PMP, puis calcul exact des coupes minimales (MCS), facteurs d'importance de Birnbaum/Fussell-Vesely et probabilité d'événement redouté (Q = 3,5×10⁻⁵ sur 8 760 h) dans Arbre Analyst / XFTA.",
      en: 'Completed in pairs during BUT3 GEII S5: Python-automated FMEA criticality scoring across 135 failure modes and 5 subsystems, Pareto/Gantt preventive scheduling, and exact Minimal Cut Set (MCS) & top-event probability analysis (Q = 3.5×10⁻⁵ over 8,760 h) in Arbre Analyst / XFTA.',
    },
    kpis: [
      { value: '135 Modes', label: { fr: 'AMDEC Presse Bühler', en: 'Bühler Press FMEA' } },
      { value: '85,7 %', label: { fr: 'Coupe critique K2 (FTA)', en: 'K2 Dominant Cut Set' } },
      { value: 'Q=3,5e-5', label: { fr: 'Probabilité rupture 8760 h', en: '8,760 h Top Failure Prob.' } },
      { value: '41 Pages', label: { fr: 'Rapport global + scripts', en: 'Full Report + Scripts' } },
    ],
    tags: ['AMDEC / FMEA', 'Plan Maintenance PMP', 'Arbres de Défaillances', 'Arbre Analyst / XFTA', 'NASA FTA', 'Python Analytics'],
    tradeoffs: [
      {
        decision: {
          fr: 'Modélisation quantitative par coupes minimales (MCS) et facteurs d’importance plutôt qu’une analyse purement qualitative.',
          en: 'Quantitative Minimal Cut Set (MCS) and importance-factor modeling over purely qualitative review.',
        },
        outcome: {
          fr: 'Met immédiatement en évidence que le relais K2 (ordre 1) concentre 85,7 % du risque global de rupture du réservoir, priorisant la redondance matérielle au meilleur coût.',
          en: 'Pinpointed that single-point relay K2 accounts for 85.7% of total pressure-tank rupture risk, directly guiding cost-effective hardware redundancy.',
        },
      },
    ],
    geii: [
      {
        key: 'maintenir',
        summary: { fr: 'AMDEC 135 modes, Pareto criticité et ordonnancement PMP.', en: '135-mode FMEA, criticality Pareto, and PMP scheduling.' },
        bullets: {
          fr: ['Hiérarchisation des 5 sous-systèmes de la presse Bühler (Unité de fermeture, Injection, Groupe pompes, Pilotage, Sécurité).', 'Construction du graphe de précédence, diagramme de Gantt et plannings hebdomadaire / mensuel / annuel.'],
          en: ['Ranked all 5 Bühler press subsystems by mean and max criticality across 135 failure modes.', 'Built precedence graph, Gantt chart, and weekly/monthly/annual preventive maintenance schedules.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Calculs probabilistes XFTA et vérification sur cas NASA.', en: 'Probabilistic XFTA computation and NASA benchmark verification.' },
        bullets: {
          fr: ['Extraction complète des coupes minimales d’ordres 1 et 2 (K2 : 85,7 %, T : 14,3 %, S·R : 0,03 %).', 'Scripts Python reproductibles générant figures, tableaux Excel et compte-rendu final vérifié.'],
          en: ['Extracted all order-1 and order-2 minimal cut sets (K2: 85.7%, T: 14.3%, S·R: 0.03%).', 'Reproducible Python pipeline generating plots, Excel workbooks, and the 41-page report.'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'SÛRETÉ DE FONCTIONNEMENT · AMDEC 135 MODES → PMP → ARBRES DE DÉFAILLANCES', en: 'RELIABILITY PIPELINE · 135-MODE FMEA → PMP → FAULT TREE ANALYSIS' },
      nodes: [
        {
          id: 'amdec',
          eyebrow: 'ANALYSE INDUCTIVE',
          title: { fr: 'AMDEC Presse Bühler', en: 'Bühler Press FMEA' },
          spec: '135 modes · 5 blocs',
          inspector: {
            fr: 'Cotation Fréquence, Gravité et Criticité sur 135 modes de défaillance et cartographie par bulles (moyF vs moyG vs moyC).',
            en: 'Scored Frequency, Severity, and Criticality across 135 failure modes with bubble-chart risk clustering.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 160,
        },
        {
          id: 'pmp',
          eyebrow: 'PLANIFICATION',
          title: { fr: 'Pareto & Gantt PMP', en: 'Pareto & PMP Gantt' },
          spec: 'Hebdo / Mensuel / An',
          inspector: {
            fr: 'Transformation des criticités majeures en gammes de maintenance préventive ordonnancées (graphe de précédence et Gantt).',
            en: 'Translated top critical items into sequenced preventive schedules with precedence graphs and Gantt timelines.',
          },
          layer: 'software',
          x: 210,
          y: 55,
          w: 160,
        },
        {
          id: 'fta',
          eyebrow: 'ANALYSE DÉDUCTIVE',
          title: { fr: 'Arbre Analyst / XFTA', en: 'Arbre Analyst / XFTA' },
          spec: 'Portes ET/OU · NASA',
          inspector: {
            fr: 'Modélisation booléenne de la rupture du réservoir sous pression (portes ET/OU, événements primaires K1, K2, S, S1, R, T).',
            en: 'Boolean fault-tree modeling of pressure tank rupture (AND/OR gates, basic events K1, K2, S, S1, R, T).',
          },
          layer: 'firmware',
          x: 400,
          y: 55,
          w: 162,
        },
        {
          id: 'mcs',
          eyebrow: 'DÉCISION SÛRETÉ',
          title: { fr: 'Coupes Minimales', en: 'Minimal Cut Sets' },
          spec: 'K2 = 85.7% · Q=3.5e-5',
          inspector: {
            fr: 'Identification des points uniques de défaillance (K2, T) guidant les recommandations de conception tolérante aux pannes.',
            en: 'Pinpointed single-point failures (K2, T) driving fault-tolerant redesign recommendations.',
          },
          layer: 'safety',
          x: 592,
          y: 55,
          w: 148,
        },
      ],
      edges: [
        { from: 'amdec', to: 'pmp', label: 'Pareto C' },
        { from: 'pmp', to: 'fta', label: 'Critiques' },
        { from: 'fta', to: 'mcs', label: 'XFTA MCS', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/maint-amdec-bulles.webp', caption: { fr: 'Cartographie AMDEC par bulles : couplage Fréquence × Gravité × Criticité des sous-systèmes Presse Bühler', en: 'FMEA bubble map: Frequency × Severity × Criticality across Bühler press subsystems' } },
      { src: '/media/maint-pareto-crit.webp', caption: { fr: 'Diagramme de Pareto des criticités moyennes guidant la priorisation du PMP', en: 'Criticality Pareto chart prioritizing preventive maintenance tasks' } },
      { src: '/media/maint-gantt-pmp.webp', caption: { fr: 'Ordonnancement Gantt des opérations de maintenance préventive', en: 'Gantt schedule for preventive maintenance operations' } },
      { src: '/media/maint-fta-tank.webp', caption: { fr: 'Arbre de défaillances (Arbre Analyst / XFTA) du réservoir sous pression NASA (Q = 3,5×10⁻⁵)', en: 'Fault Tree (Arbre Analyst / XFTA) for the NASA pressure tank case study (Q = 3.5×10⁻⁵)' } },
    ],
    documents: [
      { title: 'Compte-Rendu Global — AMDEC, PMP & Arbres de Défaillances (41 p.)', url: '/docs/maintenance/CR_global_TP1_TP2_Maintenance_S5.pdf', kind: 'PDF' },
    ],
  },
  {
    slug: 'packaging-encres-microelectronique',
    title: {
      fr: 'Électronique Imprimée & Packaging — Compatibilité Encres & Substrats',
      en: 'Printed Electronics & Packaging — Ink & Substrate Compatibility',
    },
    subtitle: {
      fr: 'BUT3 GEII S5 · Couple DuPont 5029 Ag / Loctite ABP 2288A & Budget Thermique',
      en: 'BUT3 GEII S5 · DuPont 5029 Ag / Loctite ABP 2288A & Thermal Budget',
    },
    pole: 'hardware-pcb',
    origin: 'SAE',
    period: 'Oct 2026',
    cover: '/media/packaging-thermal-budget.webp',
    accentHex: '#D97706',
    modelKind: 'pcb-jrc',
    stageLabel: 'DUPONT 5029 AG · LOCTITE ABP 2288A · 94 CONTRÔLES PY',
    summary: {
      fr: "Étude matériaux et procédés microélectroniques sur le couple encre conductrice sérigraphiée (DuPont 5029 polymère argent) + colle de report de puce (Loctite Ablestik ABP 2288A) : calcul de résistivité (37,5–62,5 µΩ·cm), démonstration d'incompatibilité thermique sur PET/PVC/ABS/PC (cuisson 175 °C sous N₂ → Polyimide obligatoire) et pipeline Python vérifiant 94 contrôles datasheet.",
      en: 'Microelectronics packaging & materials study pairing DuPont 5029 polymeric silver screen-printing ink with Loctite Ablestik ABP 2288A die-attach adhesive: resistivity modeling (37.5–62.5 µΩ·cm), thermal-budget proof requiring Polyimide over PET/PVC/ABS/PC for 175 °C N₂ curing, and a 94-check Python verification script.',
    },
    context: {
      fr: "Dans le module Packaging & Électronique Imprimée de BUT3 GEII, j'ai analysé les fiches techniques constructeur d'une pâte argent pour antennes RFID/cartes à puce (DuPont 5029) et d'une colle de report de puce souple (Loctite ABP 2288A, Tg 13 °C, cisaillement 17–22 MPa). L'analyse croisée du budget thermique et des conditions de stockage (−40 °C vs > 0 °C) démontre pourquoi seul un substrat polyimide (Tg 360 °C) ou une encre Kapton haute température rend le procédé viable.",
      en: 'In BUT3 GEII Packaging & Printed Electronics, I cross-analyzed manufacturer datasheets for a silver RFID antenna paste (DuPont 5029) and a compliant die-attach adhesive (Loctite ABP 2288A, Tg 13 °C, 17–22 MPa shear). Thermal-budget modeling and storage-window checks (−40 °C vs >0 °C) proved that only Polyimide substrates (Tg 360 °C) survive the 175 °C curing step.',
    },
    kpis: [
      { value: '175 °C N₂', label: { fr: 'Cuisson colle (90 min)', en: 'Adhesive Cure (90 min)' } },
      { value: 'Tg 360 °C', label: { fr: 'Polyimide requis', en: 'Polyimide Required' } },
      { value: '10–62 µΩ·cm', label: { fr: 'Résistivité calculée Ag', en: 'Computed Ag Resistivity' } },
      { value: '94 / 94', label: { fr: 'Contrôles auto Python', en: 'Automated Python Checks' } },
    ],
    tags: ['Packaging Microélec.', 'Sérigraphie Ag', 'DuPont 5029', 'Loctite ABP 2288A', 'Budget Thermique', 'Python QA'],
    tradeoffs: [
      {
        decision: {
          fr: 'Rejet des substrats standards de l’encre C (PET Tg 62 °C, PVC 80 °C, ABS 105 °C, PC 147 °C) face à la cuisson de la colle H à 175 °C.',
          en: 'Rejected standard Ink C substrates (PET 62 °C, PVC 80 °C, ABS 105 °C, PC 147 °C) against Adhesive H 175 °C curing.',
        },
        outcome: {
          fr: 'Recommandation argumentée du substrat Polyimide (Tg 360 °C) ou de la substitution par l’encre Kapton KA801 (jusqu’à 225 °C), évitant toute déformation en production.',
          en: 'Recommended Polyimide (Tg 360 °C) or Kapton KA801 high-temp silver paste (up to 225 °C), preventing substrate warpage during cure.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Calculs physiques (ρ, MPa, Tg) et arbitrage procédé substrat/encre.', en: 'Physical calculations (ρ, MPa, Tg) and process-window selection.' },
        bullets: {
          fr: ['Conversion résistance carrée 15–25 mΩ/□ en résistivité volumique 37,5–62,5 µΩ·cm (10–20 µΩ·cm laminé).', 'Mise en évidence de l’incompatibilité logistique de stockage (C > 0 °C vs H à −40 °C).'],
          en: ['Converted 15–25 mΩ/□ sheet resistance into 37.5–62.5 µΩ·cm bulk resistivity (10–20 µΩ·cm laminated).', 'Flagged cold-chain incompatibility (Ink C never below 0 °C vs Adhesive H stored at −40 °C).'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Contrôle qualité automatisé (94 assertions sur le PDF généré).', en: 'Automated QA suite (94 assertions on the generated PDF).' },
        bullets: {
          fr: ['Script Python vérifiant la traçabilité de chaque valeur face aux datasheets DuPont et Henkel TDS 2025.'],
          en: ['Python verification script checking every cited datasheet figure against DuPont and 2025 Henkel TDS specs.'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'PROCÉDÉ PACKAGING · SÉRIGRAPHIE ENCRE C → REPORT PUCE H → BUDGET THERMIQUE', en: 'PACKAGING FLOW · SCREEN-PRINT INK C → DIE-ATTACH H → THERMAL BUDGET' },
      nodes: [
        {
          id: 'inkc',
          eyebrow: 'ENCRE CONDUCTRICE C',
          title: { fr: 'DuPont 5029 (Ag)', en: 'DuPont 5029 (Ag)' },
          spec: '15–25 mΩ/□ · 50–130°C',
          inspector: {
            fr: 'Pâte d’argent polymère pour antennes RFID/cartes à puce : sérigraphie fine, séchage basse température (50–130 °C).',
            en: 'Polymeric silver paste for RFID/smartcard antennas: screen printing and 50–130 °C drying.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 160,
        },
        {
          id: 'glueh',
          eyebrow: 'COLLE DE PUCE H',
          title: { fr: 'Loctite ABP 2288A', en: 'Loctite ABP 2288A' },
          spec: '175 °C N₂ · 17–22 MPa',
          inspector: {
            fr: 'Colle de report de puce souple (Tg 13 °C) exigeant une rampe 30 min + palier 60 min à 175 °C sous azote et stockage −40 °C.',
            en: 'Compliant die-attach adhesive (Tg 13 °C) requiring 30 min ramp + 60 min soak at 175 °C under N₂ and −40 °C storage.',
          },
          layer: 'rf',
          x: 210,
          y: 55,
          w: 162,
        },
        {
          id: 'budget',
          eyebrow: 'ANALYSE TG',
          title: { fr: 'Budget Thermique', en: 'Thermal Budget' },
          spec: 'PET/PVC/PC KO · PI OK',
          inspector: {
            fr: 'La cuisson à 175 °C excède les Tg du PET (62 °C), PVC (80 °C), ABS (105 °C) et PC (147 °C) : seul le Polyimide (360 °C) tient.',
            en: '175 °C curing exceeds Tg of PET (62 °C), PVC (80 °C), ABS (105 °C), and PC (147 °C): only Polyimide (360 °C) survives.',
          },
          layer: 'safety',
          x: 402,
          y: 55,
          w: 160,
        },
        {
          id: 'qa',
          eyebrow: 'VALIDATION',
          title: { fr: 'Fiche & 94 Tests', en: 'Datasheet & 94 Checks' },
          spec: 'Python · PDF 1 page',
          inspector: {
            fr: 'Génération scriptée de la fiche technique synthétique vérifiée par 94 contrôles automatiques contre les TDS constructeurs.',
            en: 'Script-generated 1-page datasheet validated by 94 automated assertions against manufacturer TDS files.',
          },
          layer: 'software',
          x: 592,
          y: 55,
          w: 148,
        },
      ],
      edges: [
        { from: 'inkc', to: 'budget', label: '50–130°C' },
        { from: 'glueh', to: 'budget', label: '175°C N₂', tone: 'copper' },
        { from: 'budget', to: 'qa', label: 'PI / KA801' },
      ],
    },
    gallery: [
      { src: '/media/packaging-thermal-budget.webp', caption: { fr: 'Budget thermique comparatif : compatibilité des substrats (PET, PVC, ABS, PC, Polyimide) face à la cuisson 175 °C de la colle H', en: 'Thermal budget comparison: substrate Tg (PET, PVC, ABS, PC, Polyimide) against 175 °C curing of Adhesive H' } },
    ],
    documents: [
      { title: 'Fiche Technique Comparée — Couple C & H (DuPont 5029 / Loctite ABP 2288A)', url: '/docs/packaging/BOUBET_Mathieu_C1_C-H.pdf', kind: 'PDF' },
    ],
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
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'CHAÎNE ANALOGIQUE PURE SANS MCU · LM35DZ → COMPARATEURS 36°C / 39°C', en: 'MCU-FREE ANALOG CHAIN · LM35DZ → 36°C / 39°C COMPARATORS' },
      nodes: [
        {
          id: 'lm35',
          eyebrow: 'CAPTEUR LINÉAIRE',
          title: { fr: 'Capteur LM35DZ', en: 'LM35DZ Sensor' },
          spec: '10 mV/°C · 0–100°C',
          inspector: {
            fr: 'Délivre une tension strictement proportionnelle à la température de l’eau (360 mV à 36 °C, 390 mV à 39 °C).',
            en: 'Outputs a linear voltage strictly proportional to water temperature (360 mV at 36 °C, 390 mV at 39 °C).',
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
            fr: 'Indique instantanément eau trop froide (< 36 °C), idéale (36–39 °C) ou risque de brûlure (> 39 °C) sans code embarqué.',
            en: 'Instantly flags cold (< 36 °C), ideal (36–39 °C), or burn-risk (> 39 °C) water with zero firmware.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'lm35', to: 'amp', label: '10 mV/°C' },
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
      fr: "Introduction à la méthodologie de projet (SAE). Acquisition des bases fondamentales en rédaction de documentation technique et en dimensionnement de composants électroniques discrets.",
      en: "Introduction to project methodology (SAE). Acquisition of fundamental basics in technical documentation writing and discrete electronic component sizing.",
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
            fr: 'Remplace toute batterie lithium pour éliminer le risque d’incendie au crash tout en alimentant les deux cartes pendant plus d’une minute.',
            en: 'Eliminates LiPo crash-fire risk while sustaining both boards for over 60 seconds per fast charge.',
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
          spec: 'Push-Pull · 15,85 €',
          inspector: {
            fr: 'Commande différentielle doublant la pression acoustique en fin de décharge, pour un coût prototype de 15,85 €.',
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
      { src: '/media/rafale-drill-map.webp', caption: { fr: 'Plan de perçage industriel exporté pour la fabrication PCB', en: 'PCB drill map exported for board manufacturing' } },
    ],
  },
];

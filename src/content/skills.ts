import type { LocalizedText } from '../context/LanguageContext';

export interface SkillPillar {
  id: 'concevoir' | 'verifier' | 'implanter' | 'maintenir';
  index: string;
  title: LocalizedText;
  tagline: LocalizedText;
  coreBullets: { fr: string[]; en: string[] };
  fullStack: string[];
  evidence: { slug: string; label: LocalizedText }[];
}

export const skillPillars: SkillPillar[] = [
  {
    id: 'concevoir',
    index: '01',
    title: { fr: 'Concevoir', en: 'Design & Architect' },
    tagline: {
      fr: 'De l’analyse physique et électrique jusqu’au PCB multicouche et à l’architecture logicielle.',
      en: 'From electrical & RF physics through multilayer KiCad PCBs and clean software architectures.',
    },
    coreBullets: {
      fr: [
        'Routage PCB 4 couches & CMS haute densité (KiCad, Proteus), CEM, plans de masse et adaptation RF 50 Ω.',
        'Modélisation SPICE (uSimmics), Monte-Carlo 100k tirages, architecture Clean (.NET 10 / FastAPI) et pipelines IA.',
      ],
      en: [
        '4-layer & dense SMD PCB layout (KiCad, Proteus), EMC design, ground planes, and 50 Ω RF matching.',
        'SPICE modeling (uSimmics), 100k-board Monte-Carlo, Clean Architecture (.NET 10 / FastAPI), and AI pipelines.',
      ],
    },
    fullStack: [
      'KiCad 8 (2L / 4L CMS)',
      'Proteus ISIS / ARES',
      'uSimmics SPICE',
      'MMANA-GAL (Antennes)',
      'Clean Architecture .NET 10',
      'PyTorch / OpenCV / CLIP / YOLO',
    ],
    evidence: [
      { slug: 'stage-tokyo-tft', label: { fr: 'PCB 4L UTokyo V3.1', en: 'UTokyo 4L PCB V3.1' } },
      { slug: 'ptut-ims-brasures', label: { fr: 'PTUT Labo IMS (100k MC)', en: 'IMS Lab PTUT (100k MC)' } },
      { slug: 'digitalexpress-plateforme-ia', label: { fr: 'ROF × DigitalExpress (.NET 10)', en: 'ROF × DigitalExpress (.NET 10)' } },
      { slug: 'packaging-encres-microelectronique', label: { fr: 'Packaging DuPont / Loctite', en: 'DuPont / Loctite Packaging' } },
    ],
  },
  {
    id: 'verifier',
    index: '02',
    title: { fr: 'Vérifier & Métrologie', en: 'Verify & Metrology' },
    tagline: {
      fr: 'Validation expérimentale chiffrée : VNA, impédancemètre, simulation cycle-accurate et tests automatisés.',
      en: 'Quantitative experimental validation: VNA, impedance analyzer, cycle-accurate simulation, and automated tests.',
    },
    coreBullets: {
      fr: [
        'Instrumentation de précision : Agilent 4294A, VNA (TRVNA S11 < -10 dB), Keysight 34970A/34980A & PyVISA.',
        'Dérisquage logiciel : simulation AVR cycle-accurate (simavr), 2 996 tests xUnit automatisés et matrices de confusion IA.',
      ],
      en: [
        'Precision lab instrumentation: Agilent 4294A, VNA (S11 < -10 dB), Keysight 34970A/34980A & PyVISA.',
        'Software verification: cycle-accurate simavr tests, 2,996 automated xUnit tests, and AI confusion/F1 benchmarks.',
      ],
    },
    fullStack: [
      'Agilent 4294A (Impédance)',
      'TRVNA / Mesures S11',
      'Keysight PyVISA / SCPI',
      'simavr (62,5 ns cycle-accurate)',
      'xUnit / Tests Sécurité XSS',
      'Oscilloscope & Analyseur Logique',
    ],
    evidence: [
      { slug: 'radiogoniometre-hb9cv', label: { fr: 'Mesures VNA 143,8 MHz', en: '143.8 MHz VNA Proof' } },
      { slug: 'vna-modelisation-rf-usimmics', label: { fr: 'VNA 1,3 GHz (.s1p / Smith)', en: '1.3 GHz VNA (.s1p / Smith)' } },
      { slug: 'jrc-mj-pcb-simavr', label: { fr: '21/21 Tests simavr', en: '21/21 simavr Tests' } },
      { slug: 'maif-pipeline-ia-video', label: { fr: 'Benchmark CLIP / YOLO', en: 'CLIP / YOLO Benchmark' } },
    ],
  },
  {
    id: 'implanter',
    index: '03',
    title: { fr: 'Implanter & Intégrer', en: 'Implement & Integrate' },
    tagline: {
      fr: 'Mise en œuvre matérielle et logicielle complète : soudure CMS, armoires IP67, firmware temps réel et prod.',
      en: 'End-to-end integration: SMD assembly, IP67 enclosures, non-blocking firmware, and Linux/cloud deployment.',
    },
    coreBullets: {
      fr: [
        'Assemblage CMS/traversant, câblage d’armoires industrielles IP67 (4–20 mA / 230V), connectique RF SMA.',
        'Firmware embarqué non-bloquant (STM32 Cortex-M0, ESP32, ATmega328P, LoRa 434 MHz) et déploiement VPS Linux / systemd.',
      ],
      en: [
        'SMD/THT board assembly, IP67 industrial cabinet wiring (4–20 mA / 230V), and coaxial SMA RF integration.',
        'Non-blocking firmware (STM32 Cortex-M0, ESP32, ATmega328P, 434 MHz LoRa) and Linux VPS systemd deployment.',
      ],
    },
    fullStack: [
      'STM32 CubeMX / Keil ARM',
      'ESP32 PlatformIO / LittleFS',
      'ATmega328P / AVR C++',
      'LoRa RFM95 · I2C · SPI · UART',
      'MQTT / Node-RED / FastAPI',
      'VPS OVH / Nginx / systemd',
    ],
    evidence: [
      { slug: 'aquastat-esp32', label: { fr: 'Armoire IP67 & ESP32', en: 'IP67 Cabinet & ESP32' } },
      { slug: 'radar-wifi-csi-esp32', label: { fr: 'Radar Wi-Fi CSI ESP32', en: 'ESP32 Wi-Fi CSI Radar' } },
      { slug: 'station-meteo-stm32-lora', label: { fr: 'STM32 + LoRa + MQTT', en: 'STM32 + LoRa + MQTT' } },
      { slug: 'saas-solvia', label: { fr: 'Déploiement VPS OVH', en: 'OVH VPS Deployment' } },
    ],
  },
  {
    id: 'maintenir',
    index: '04',
    title: { fr: 'Maintenir & Diagnostiquer', en: 'Maintain & Troubleshoot' },
    tagline: {
      fr: 'Rétro-ingénierie, paillasse micro-soudure à air chaud, diagnostic composant et durcissement préventif.',
      en: 'Reverse engineering, hot-air micro-soldering bench, component-level troubleshooting, and preventive hardware protection.',
    },
    coreBullets: {
      fr: [
        'Paillasse personnelle (air chaud, fer, pinces, composants) : achat, diagnostic composant (GPU, cartes mères AM5, consoles, Hi-Fi), réparation et revente.',
        'Actions préventives matérielles (PhotoMOS AQY212EH à Tokyo, détection rupture câble 4–20 mA) et fiabilité thermique IMS.',
      ],
      en: [
        'Personal repair bench (hot-air station, soldering iron, components): sourcing, component-level repair (GPUs, AM5 motherboards, consoles, Hi-Fi), and reselling.',
        'Preventive hardware safeguards (UTokyo PhotoMOS AQY212EH, 4–20 mA cable-break interlock) and IMS thermal reliability.',
      ],
    },
    fullStack: [
      'Station Air Chaud & Rework CMS',
      'Rétro-ingénierie & Datasheets',
      'Diagnostic Courts-Circuits & SPI 1,8 V',
      'Protection Galvanique PhotoMOS',
      'Fiabilité Thermique & Contrôle',
      'Maintenance Systèmes WPC',
    ],
    evidence: [
      { slug: 'flipper-addams-family', label: { fr: 'Flipper Bally 1992 (WPC)', en: '1992 Bally Pinball (WPC)' } },
      { slug: 'stage-tokyo-tft', label: { fr: 'Correctif PhotoMOS Tokyo', en: 'UTokyo PhotoMOS Fix' } },
      { slug: 'ptut-ims-brasures', label: { fr: 'Fiabilité Brasures IMS', en: 'IMS Solder Reliability' } },
    ],
  },
];

export const dailyTools = [
  'KiCad 8',
  'C / C++',
  'Python',
  'C# / .NET 10',
  'Blazor Server',
  'TypeScript / React',
  'STM32',
  'ESP32',
  'ATmega328P',
  'uSimmics SPICE',
  'Proteus',
  'PyTorch',
  'OpenCV / YOLO / CLIP',
  'GNU Radio / SDR',
  'PyVISA / SCPI',
  'Agilent 4294A / VNA',
  'MATLAB',
  'LoRa / MQTT / Node-RED',
  'FastAPI / SQL Server',
  'Git & GitHub Actions',
];

export const labProofs = [
  {
    code: 'RF-01',
    title: { fr: 'Habilitation Radioamateur', en: 'Amateur Radio Operator License' },
    detail: {
      fr: 'Validation officielle de la réglementation radio, bilans de liaison, adaptation d’impédance et exploitation VHF/UHF (IC-705, GRAVES 143,050 MHz, HB9CV 144 MHz).',
      en: 'Official certification covering RF regulation, link budgets, impedance matching, and VHF/UHF operation (IC-705, 143.050 MHz GRAVES, 144 MHz HB9CV).',
    },
  },
  {
    code: 'EL-02',
    title: { fr: 'Habilitations Électriques B0V & B1V', en: 'Electrical Safety Clearances B0V & B1V' },
    detail: {
      fr: 'Intervention sécurisée en laboratoire et environnement basse tension au voisinage de pièces nues sous tension (NF C 18-510).',
      en: 'Certified safe operation in laboratory and low-voltage environments near live electrical conductors (NF C 18-510).',
    },
  },
  {
    code: 'LAB-03',
    title: { fr: 'Instrumentation Scientifique & Métrologie', en: 'Scientific Instrumentation & Metrology' },
    detail: {
      fr: 'Maîtrise autonome : analyseur d’impédance Agilent 4294A (Tokyo), analyseur de réseau vectoriel TRVNA (S11), centrales Keysight 34970A/34980A & GBF 33220A pilotés en PyVISA.',
      en: 'Hands-on mastery: Agilent 4294A Impedance Analyzer (UTokyo), TRVNA Vector Network Analyzer (S11), Keysight 34970A/34980A & 33220A automated via PyVISA.',
    },
  },
  {
    code: 'BENCH-04',
    title: { fr: 'Paillasse Personnelle de Réparation Électronique', en: 'Personal Electronics Repair Workbench' },
    detail: {
      fr: 'Atelier équipé à domicile (station à air chaud, fer thermorégulé, pinces CMS, multimètre, composants) pour diagnostiquer, micro-souder et remettre en circulation des appareils en panne.',
      en: 'Home bench equipped with hot-air station, soldering iron, SMD tweezers, multimeter, and components to diagnose, micro-solder, and restore faulty devices.',
    },
  },
];

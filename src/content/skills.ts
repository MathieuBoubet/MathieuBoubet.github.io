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
    title: { fr: 'Concevoir', en: 'Design' },
    tagline: {
      fr: 'Schémas électriques, routage PCB multicouches, antennes RF et architectures web / IA.',
      en: 'Schematics, multilayer PCB routing, RF antennas, and web / AI architectures.',
    },
    coreBullets: {
      fr: [
        'Routage PCB 2 à 4 couches et CMS (KiCad, Proteus), plans de masse et adaptation RF 50 Ω.',
        'Modélisation SPICE (uSimmics), Monte-Carlo, applications .NET 10 / FastAPI et pipelines IA.',
      ],
      en: [
        '2- to 4-layer SMD PCB layout (KiCad, Proteus), ground planes, and 50 Ω RF matching.',
        'SPICE modeling (uSimmics), Monte-Carlo runs, .NET 10 / FastAPI apps, and AI pipelines.',
      ],
    },
    fullStack: [
      'KiCad (2L / 4L CMS)',
      'Proteus ISIS / ARES',
      'uSimmics SPICE',
      'MMANA-GAL (Antennes)',
      '.NET 10 / Blazor',
      'PyTorch / OpenCV / CLIP / YOLO',
    ],
    evidence: [
      { slug: 'stage-tokyo-tft', label: { fr: 'PCB 4L UTokyo V3.1', en: 'UTokyo 4L PCB V3.1' } },
      { slug: 'ptut-ims-brasures', label: { fr: 'PTUT Labo IMS (100k MC)', en: 'IMS Lab PTUT (100k MC)' } },
      { slug: 'digitalexpress-plateforme-ia', label: { fr: 'ROF / DigitalExpress (.NET 10)', en: 'ROF / DigitalExpress (.NET 10)' } },
      { slug: 'packaging-encres-microelectronique', label: { fr: 'Packaging DuPont / Loctite', en: 'DuPont / Loctite Packaging' } },
    ],
  },
  {
    id: 'verifier',
    index: '02',
    title: { fr: 'Vérifier & Mesurer', en: 'Verify & Measure' },
    tagline: {
      fr: 'Mesures VNA et impédancemètre, simulation cycle-accurate et tests logiciels automatisés.',
      en: 'VNA and impedance sweeps, cycle-accurate simulation, and automated software tests.',
    },
    coreBullets: {
      fr: [
        'Bancs de mesure : Agilent 4294A, VNA (Planar TR1300/1, S11 < -10 dB), Keysight 34970A/34980A et PyVISA.',
        'Validation logicielle : simulation AVR sous simavr, 2 996 tests xUnit et benchmarks F1 / précision IA.',
      ],
      en: [
        'Bench instrumentation: Agilent 4294A, VNA (Planar TR1300/1, S11 < -10 dB), Keysight 34970A/34980A, and PyVISA.',
        'Software validation: cycle-accurate simavr tests, 2,996 xUnit tests, and AI F1/precision benchmarks.',
      ],
    },
    fullStack: [
      'Agilent 4294A (Impédance)',
      'Planar TR1300/1 VNA (.s1p)',
      'Keysight PyVISA / SCPI',
      'simavr (cycle-accurate)',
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
    title: { fr: 'Implanter & Intégrer', en: 'Build & Integrate' },
    tagline: {
      fr: 'Soudure CMS, câblage armoire IP67, firmware embarqué et déploiement Linux / VPS.',
      en: 'SMD assembly, IP67 cabinet wiring, embedded firmware, and Linux VPS deployment.',
    },
    coreBullets: {
      fr: [
        'Soudure CMS et traversant, câblage armoire IP67 (4–20 mA / 230 V), connectique coaxiale SMA.',
        'Firmware embarqué (STM32 Cortex-M0, ESP32, ATmega328P, LoRa 434 MHz) et mise en ligne VPS Linux / systemd.',
      ],
      en: [
        'SMD/THT soldering, IP67 cabinet wiring (4–20 mA / 230 V), and coaxial SMA RF cabling.',
        'Embedded firmware (STM32 Cortex-M0, ESP32, ATmega328P, 434 MHz LoRa) and Linux VPS systemd rollout.',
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
      { slug: 'saas-solvia', label: { fr: "Prospect'iA / Solvia (OVH)", en: "Prospect'iA / Solvia (OVH)" } },
    ],
  },
  {
    id: 'maintenir',
    index: '04',
    title: { fr: 'Maintenir & Réparer', en: 'Maintain & Repair' },
    tagline: {
      fr: 'Recherche de panne sur paillasse, micro-soudure à air chaud et protections matérielles.',
      en: 'Bench troubleshooting, hot-air micro-soldering, and hardware protection.',
    },
    coreBullets: {
      fr: [
        'Paillasse personnelle (air chaud, fer à souder, multimètre) : diagnostic et réparation de GPU, cartes mères AM5, consoles, Hi-Fi.',
        'Protections matérielles contre les pannes (PhotoMOS AQY212EH à Tokyo, détection rupture câble 4–20 mA) et restauration flipper WPC.',
      ],
      en: [
        'Home repair bench (hot-air station, soldering iron, multimeter): fixing GPUs, AM5 motherboards, consoles, and vintage Hi-Fi.',
        'Hardware fault protection (UTokyo PhotoMOS AQY212EH, 4–20 mA cable-break check) and 1992 WPC pinball restoration.',
      ],
    },
    fullStack: [
      'Station Air Chaud & Rework CMS',
      'Lecture de schémas & Datasheets',
      'Recherche de courts-circuits & SPI 1,8 V',
      'Protection Galvanique PhotoMOS',
      'Fiabilité Thermique (IMS)',
      'Maintenance Systèmes WPC',
    ],
    evidence: [
      { slug: 'flipper-addams-family', label: { fr: 'Flipper Bally 1992 (WPC)', en: '1992 Bally Pinball (WPC)' } },
      { slug: 'stage-tokyo-tft', label: { fr: 'Correctif PhotoMOS Tokyo', en: 'UTokyo PhotoMOS Fix' } },
      { slug: 'ptut-ims-brasures', label: { fr: 'Fiabilité Brasures IMS', en: 'IMS Solder Reliability' } },
    ],
  },
];

export type DailyToolIconKey =
  | 'kicad'
  | 'python'
  | 'cpp'
  | 'dotnet'
  | 'typescript'
  | 'react'
  | 'stm32'
  | 'esp32'
  | 'avr'
  | 'fastapi'
  | 'pytorch'
  | 'opencv'
  | 'gnuradio'
  | 'vna'
  | 'proteus'
  | 'matlab'
  | 'sql'
  | 'git';

export interface DailyToolItem {
  id: DailyToolIconKey;
  name: string;
  tag: LocalizedText;
}

export const dailyTools: DailyToolItem[] = [
  { id: 'kicad', name: 'KiCad', tag: { fr: 'PCB 2L–4L · CMS', en: '2L–4L SMD PCB' } },
  { id: 'python', name: 'Python', tag: { fr: 'DSP · IA · PyVISA', en: 'DSP · AI · PyVISA' } },
  { id: 'cpp', name: 'C / C++', tag: { fr: 'Embarqué · Temps réel', en: 'Embedded · Real-Time' } },
  { id: 'dotnet', name: 'C# / .NET 10', tag: { fr: 'Blazor · Clean Arch', en: 'Blazor · Clean Arch' } },
  { id: 'typescript', name: 'TypeScript', tag: { fr: 'Web · Interfaces', en: 'Web · Tooling' } },
  { id: 'react', name: 'React', tag: { fr: 'Vite · Tailwind', en: 'Vite · Tailwind' } },
  { id: 'stm32', name: 'STM32', tag: { fr: 'Cortex-M0 · Keil', en: 'Cortex-M0 · Keil' } },
  { id: 'esp32', name: 'ESP32', tag: { fr: 'Wi-Fi CSI · IoT', en: 'Wi-Fi CSI · IoT' } },
  { id: 'avr', name: 'ATmega328P', tag: { fr: 'AVR · simavr', en: 'AVR · simavr' } },
  { id: 'fastapi', name: 'FastAPI', tag: { fr: 'API Python · VPS', en: 'Python API · VPS' } },
  { id: 'pytorch', name: 'PyTorch', tag: { fr: 'CNN · Deep RL', en: 'CNN · Deep RL' } },
  { id: 'opencv', name: 'OpenCV / YOLO', tag: { fr: 'Vision · CLIP', en: 'Vision · CLIP' } },
  { id: 'gnuradio', name: 'GNU Radio', tag: { fr: 'SDR · 144 MHz', en: 'SDR · 144 MHz' } },
  { id: 'vna', name: 'VNA / uSimmics', tag: { fr: 'S11 · Smith · SPICE', en: 'S11 · Smith · SPICE' } },
  { id: 'proteus', name: 'Proteus', tag: { fr: 'ISIS · ARES', en: 'ISIS · ARES' } },
  { id: 'matlab', name: 'MATLAB', tag: { fr: 'Signal · Calcul', en: 'Signal · Math' } },
  { id: 'sql', name: 'SQL / Supabase', tag: { fr: 'SQL Server · Postgres', en: 'SQL Server · Postgres' } },
  { id: 'git', name: 'Git / GitHub', tag: { fr: 'CI/CD · Actions', en: 'CI/CD · Actions' } },
];

export const labProofs = [
  {
    code: 'RF-01',
    title: { fr: 'Certificat Opérateur Radioamateur (ANFR)', en: 'Amateur Radio Operator License (ANFR)' },
    detail: {
      fr: 'Obtenu en décembre 2026 : réglementation radio, bilans de liaison, adaptation 50 Ω et écoute VHF/UHF (IC-705, GRAVES 143,050 MHz, HB9CV 144 MHz).',
      en: 'Passed in December 2026: RF regulations, link budgets, 50 Ω matching, and VHF/UHF operation (IC-705, 143.050 MHz GRAVES, 144 MHz HB9CV).',
    },
  },
  {
    code: 'EL-02',
    title: { fr: 'Habilitations Électriques B0V & B1V', en: 'Electrical Safety Clearances B0V & B1V' },
    detail: {
      fr: 'Intervention sécurisée en laboratoire et environnement basse tension (norme NF C 18-510).',
      en: 'Certified safe work in laboratory and low-voltage electrical environments (NF C 18-510).',
    },
  },
  {
    code: 'LAB-03',
    title: { fr: 'Appareils de mesure en laboratoire', en: 'Lab Measurement Equipment' },
    detail: {
      fr: 'Utilisation autonome : impédancemètre Agilent 4294A (UTokyo), VNA Planar TR1300/1 (S11 / Smith), centrales Keysight 34970A/34980A et GBF 33220A pilotés en PyVISA.',
      en: 'Hands-on operation: Agilent 4294A Impedance Analyzer (UTokyo), Planar TR1300/1 VNA (S11 / Smith), Keysight 34970A/34980A & 33220A driven via PyVISA.',
    },
  },
  {
    code: 'BENCH-04',
    title: { fr: 'Paillasse personnelle de réparation', en: 'Home Electronics Repair Bench' },
    detail: {
      fr: 'Station à air chaud, fer thermorégulé, pinces CMS, multimètre et stock de composants pour dépanner et remettre en état des cartes et appareils en panne.',
      en: 'Hot-air station, temperature-controlled iron, SMD tweezers, multimeter, and spare parts for component-level repairs.',
    },
  },
];

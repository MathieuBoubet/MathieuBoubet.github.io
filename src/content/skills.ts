import type { LocalizedText } from '../context/LanguageContext';

export interface SkillPillar {
  id: 'concevoir' | 'verifier' | 'implanter' | 'maintenir';
  index: string;
  title: LocalizedText;
  tagline: LocalizedText;
  coreBullets: { fr: string[]; en: string[] };
  fullStack: { fr: string[]; en: string[] };
  evidence: { slug: string; label: LocalizedText }[];
}

export const skillPillars: SkillPillar[] = [
  {
    id: 'concevoir',
    index: '01',
    title: { fr: 'Concevoir', en: 'Design' },
    tagline: {
      fr: 'Dessiner le schéma, router la carte, calculer l’antenne ou bâtir l’application.',
      en: 'Draw the schematic, route the board, work out the antenna or build the application.',
    },
    coreBullets: {
      fr: [
        'Je dessine des cartes de 2 à 4 couches sous KiCad et Proteus, avec plans de masse et lignes radio à 50 Ω.',
        'Je fais aussi des simulations SPICE et Monte-Carlo, et je développe des applications .NET 10 ou FastAPI et des chaînes de traitement par IA.',
      ],
      en: [
        'I design 2- to 4-layer boards in KiCad and Proteus, with ground planes and 50 Ω radio lines.',
        'I also run SPICE and Monte-Carlo simulations, and build .NET 10 or FastAPI applications and AI processing chains.',
      ],
    },
    fullStack: {
      fr: [
        'KiCad (2 à 4 couches)',
        'Proteus',
        'uSimmics (SPICE)',
        'MMANA-GAL (antennes)',
        '.NET 10 / Blazor',
        'PyTorch, OpenCV, CLIP, YOLO',
      ],
      en: [
        'KiCad (2 to 4 layers)',
        'Proteus',
        'uSimmics (SPICE)',
        'MMANA-GAL (antennas)',
        '.NET 10 / Blazor',
        'PyTorch, OpenCV, CLIP, YOLO',
      ],
    },
    evidence: [
      { slug: 'stage-tokyo-tft', label: { fr: 'Carte de Tokyo', en: 'Tokyo board' } },
      { slug: 'ptut-ims-brasures', label: { fr: 'Brasures à l’IMS', en: 'Solder joints at IMS' } },
      { slug: 'digitalexpress-plateforme-ia', label: { fr: 'Site du ROF', en: 'ROF website' } },
    ],
  },
  {
    id: 'verifier',
    index: '02',
    title: { fr: 'Vérifier et mesurer', en: 'Verify and measure' },
    tagline: {
      fr: 'Mesurer, simuler et tester avant de dire que ça marche.',
      en: 'Measure, simulate and test before saying it works.',
    },
    coreBullets: {
      fr: [
        'J’utilise des appareils Agilent et Planar, et je pilote les Keysight en Python.',
        'Je teste un firmware AVR dans un simulateur, un site web avec 2 996 tests automatisés, un modèle d’IA sur des images annotées.',
      ],
      en: [
        'I use Agilent and Planar instruments, and drive the Keysight ones from Python.',
        'I test AVR firmware in a simulator, a website with 2,996 automated tests, an AI model on labelled images.',
      ],
    },
    fullStack: {
      fr: [
        'Agilent 4294A (impédance)',
        'Planar TR1300/1 (réseau)',
        'Keysight en Python (PyVISA)',
        'simavr (simulateur AVR)',
        'xUnit (tests automatisés)',
        'Oscilloscope et analyseur logique',
      ],
      en: [
        'Agilent 4294A (impedance)',
        'Planar TR1300/1 (network)',
        'Keysight from Python (PyVISA)',
        'simavr (AVR simulator)',
        'xUnit (automated tests)',
        'Oscilloscope and logic analyser',
      ],
    },
    evidence: [
      { slug: 'radiogoniometre-hb9cv', label: { fr: 'Antenne à 143,8 MHz', en: '143.8 MHz antenna' } },
      { slug: 'vna-modelisation-rf-usimmics', label: { fr: 'Composants à 1,3 GHz', en: 'Components at 1.3 GHz' } },
      { slug: 'jrc-mj-pcb-simavr', label: { fr: 'Jeu USB, 21/21 tests', en: 'USB game, 21/21 tests' } },
      { slug: 'maif-pipeline-ia-video', label: { fr: 'Tri de vidéos (MAIF)', en: 'Video sorting (MAIF)' } },
    ],
  },
  {
    id: 'implanter',
    index: '03',
    title: { fr: 'Implanter et intégrer', en: 'Build and integrate' },
    tagline: {
      fr: 'Souder, câbler, programmer, puis mettre en ligne.',
      en: 'Solder, wire, program, then put it online.',
    },
    coreBullets: {
      fr: [
        'De la soudure CMS et traversante, un coffret IP67 en 4–20 mA et 230 V, des câbles coaxiaux SMA.',
        'Des programmes pour STM32, ESP32 et ATmega328P, une liaison LoRa à 434 MHz et des serveurs Linux.',
      ],
      en: [
        'Surface-mount and through-hole soldering, an IP67 cabinet with 4–20 mA and 230 V, SMA coaxial cables.',
        'Programs for STM32, ESP32 and ATmega328P, a 434 MHz LoRa link and Linux servers.',
      ],
    },
    fullStack: {
      fr: [
        'STM32 CubeMX / Keil',
        'ESP32 (PlatformIO)',
        'ATmega328P (C++)',
        'LoRa RFM95, I2C, SPI, UART',
        'MQTT, Node-RED, FastAPI',
        'Serveur Linux (Nginx, systemd)',
      ],
      en: [
        'STM32 CubeMX / Keil',
        'ESP32 (PlatformIO)',
        'ATmega328P (C++)',
        'LoRa RFM95, I2C, SPI, UART',
        'MQTT, Node-RED, FastAPI',
        'Linux server (Nginx, systemd)',
      ],
    },
    evidence: [
      { slug: 'aquastat-esp32', label: { fr: 'Coffret de piscine', en: 'Pool cabinet' } },
      { slug: 'radar-wifi-csi-esp32', label: { fr: 'Présence par Wi-Fi', en: 'Presence by Wi-Fi' } },
      { slug: 'station-meteo-stm32-lora', label: { fr: 'Station météo', en: 'Weather station' } },
      { slug: 'saas-solvia', label: { fr: "Prospect'iA / Solvia", en: "Prospect'iA / Solvia" } },
    ],
  },
  {
    id: 'maintenir',
    index: '04',
    title: { fr: 'Maintenir et réparer', en: 'Maintain and repair' },
    tagline: {
      fr: 'Trouver la panne, changer le bon composant et éviter qu’elle revienne.',
      en: 'Find the fault, replace the right component and keep it from coming back.',
    },
    coreBullets: {
      fr: [
        'Chez moi, je répare des cartes graphiques, une carte mère AM5, des consoles et de la hi-fi, au multimètre, au fer à souder et à l’air chaud.',
        'J’ajoute des protections (relais PhotoMOS à Tokyo, contrôle du niveau sur la piscine) et j’ai remis en marche un flipper de 1992.',
      ],
      en: [
        'At home I repair graphics cards, an AM5 motherboard, consoles and hi-fi, with a multimeter, a soldering iron and hot air.',
        'I add protections (PhotoMOS relay in Tokyo, level check on the pool) and brought a 1992 pinball machine back to life.',
      ],
    },
    fullStack: {
      fr: [
        'Station à air chaud',
        'Schémas et fiches techniques',
        'Recherche de courts-circuits',
        'Mémoires SPI en 1,8 V',
        'Relais de protection PhotoMOS',
        'Électronique de flipper (WPC)',
      ],
      en: [
        'Hot-air station',
        'Schematics and datasheets',
        'Short-circuit tracing',
        '1.8 V SPI memories',
        'PhotoMOS protection relays',
        'Pinball electronics (WPC)',
      ],
    },
    evidence: [
      { slug: 'flipper-addams-family', label: { fr: 'Flipper de 1992', en: '1992 pinball' } },
      { slug: 'stage-tokyo-tft', label: { fr: 'Protection à Tokyo', en: 'Protection in Tokyo' } },
      { slug: 'ptut-ims-brasures', label: { fr: 'Brasures à l’IMS', en: 'Solder joints at IMS' } },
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
  | 'sql'
  | 'git';

export interface DailyToolItem {
  id: DailyToolIconKey;
  name: string;
  tag: LocalizedText;
}

export const dailyTools: DailyToolItem[] = [
  { id: 'kicad', name: 'KiCad', tag: { fr: 'Cartes 2 à 4 couches', en: '2- to 4-layer boards' } },
  { id: 'python', name: 'Python', tag: { fr: 'Signal · IA · Mesure', en: 'Signal · AI · Measurement' } },
  { id: 'cpp', name: 'C / C++', tag: { fr: 'Embarqué · Temps réel', en: 'Embedded · Real-Time' } },
  { id: 'dotnet', name: 'C# / .NET 10', tag: { fr: 'Blazor · Site du ROF', en: 'Blazor · ROF website' } },
  { id: 'typescript', name: 'TypeScript', tag: { fr: 'Web · Interfaces', en: 'Web · Tooling' } },
  { id: 'react', name: 'React', tag: { fr: 'Vite · Tailwind', en: 'Vite · Tailwind' } },
  { id: 'stm32', name: 'STM32', tag: { fr: 'Cortex-M0 · Keil', en: 'Cortex-M0 · Keil' } },
  { id: 'esp32', name: 'ESP32', tag: { fr: 'Wi-Fi CSI · IoT', en: 'Wi-Fi CSI · IoT' } },
  { id: 'avr', name: 'ATmega328P', tag: { fr: 'AVR · simavr', en: 'AVR · simavr' } },
  { id: 'fastapi', name: 'FastAPI', tag: { fr: 'API Python · VPS', en: 'Python API · VPS' } },
  { id: 'pytorch', name: 'PyTorch', tag: { fr: 'Vision · Jeux', en: 'Vision · Games' } },
  { id: 'opencv', name: 'OpenCV / YOLO', tag: { fr: 'Vision · CLIP', en: 'Vision · CLIP' } },
  { id: 'gnuradio', name: 'GNU Radio', tag: { fr: 'SDR · 144 MHz', en: 'SDR · 144 MHz' } },
  { id: 'vna', name: 'VNA / uSimmics', tag: { fr: 'S11 · Smith · SPICE', en: 'S11 · Smith · SPICE' } },
  { id: 'proteus', name: 'Proteus', tag: { fr: 'ISIS · ARES', en: 'ISIS · ARES' } },
  { id: 'sql', name: 'SQL / Supabase', tag: { fr: 'SQL Server · Postgres', en: 'SQL Server · Postgres' } },
  { id: 'git', name: 'Git / GitHub', tag: { fr: 'CI/CD · Actions', en: 'CI/CD · Actions' } },
];

export const labProofs = [
  {
    code: 'RF-01',
    title: { fr: 'Certificat d’opérateur radioamateur', en: 'Amateur radio operator certificate' },
    detail: {
      fr: 'Obtenu en décembre 2026 : réglementation, bilans de liaison, adaptation à 50 Ω. Côté pratique, j’ai piloté une radio IC-705 depuis un PC et travaillé avec une antenne HB9CV à 144 MHz.',
      en: 'Earned in December 2026: regulations, link budgets, 50 Ω matching. On the practical side, I have controlled an IC-705 radio from a PC and worked with a 144 MHz HB9CV antenna.',
    },
  },
  {
    code: 'LAB-02',
    title: { fr: 'Appareils de mesure', en: 'Measuring instruments' },
    detail: {
      fr: 'Je me sers seul d’un impédancemètre Agilent 4294A et d’un analyseur de réseau Planar TR1300/1. Je pilote en Python des centrales Keysight 34970A/34980A et un générateur 33220A.',
      en: 'I work on my own with an Agilent 4294A impedance analyser and a Planar TR1300/1 network analyser. I drive Keysight 34970A/34980A units and a 33220A generator from Python.',
    },
  },
  {
    code: 'BENCH-03',
    title: { fr: 'Mon poste de réparation', en: 'My repair bench' },
    detail: {
      fr: 'Air chaud, fer thermorégulé, pinces fines, multimètre et composants de rechange : de quoi remettre en état des cartes et des appareils en panne.',
      en: 'Hot air, temperature-controlled iron, fine tweezers, multimeter and spare parts: what it takes to bring broken boards and devices back.',
    },
  },
];

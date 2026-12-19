import type { ProjectEntry } from './schema';

export const embeddedAndIotProjects: ProjectEntry[] = [
  {
    slug: 'aquastat-esp32',
    title: { fr: 'AquaStat ESP32 — Régulateur & Remplissage Piscine Industriel', en: 'AquaStat ESP32 — Industrial Pool Level Controller' },
    subtitle: { fr: 'Projet Personnel · Sonde 4–20 mA, Armoire IP67 & SPA Embarquée', en: 'Personal Build · 4–20 mA Sensor, IP67 Cabinet & Embedded SPA' },
    pole: 'embedded-iot',
    origin: 'PERSO',
    period: 'Juil — Août 2026',
    cover: '/media/aquastat-cabinet.svg',
    accentHex: '#10B981',
    modelKind: 'iot-aquastat',
    stageLabel: 'ESP32 C++ · 4–20 MA TL-136 · IP67 CABINET',
    summary: {
      fr: "Système complet de régulation de niveau d'eau conçu selon les standards industriels : sonde hydrostatique 4–20 mA (TL-136), armoire IP67 rail DIN, filtrage glissant anti-vagues (< 1,5 cm sur 3 min), sécurité rupture câble et interface web SPA asynchrone hébergée sur ESP32.",
      en: 'Industrial-grade pool level controller combining a 4–20 mA hydrostatic probe (TL-136), IP67 DIN-rail cabinet, 60 s wave-variance filter (< 1.5 cm over 3 min), cable-break safety lock, and an asynchronous SPA web UI hosted directly on ESP32.',
    },
    context: {
      fr: "Conçu intégralement de la partie puissance 230 V AC / 24 V DC jusqu'au firmware C++ PlatformIO (37 KB) et à l'application web locale (http://piscine.local). Le défi majeur : distinguer une vraie évaporation d'eau des vagues générées par les baigneurs et garantir zéro risque de débordement même en cas de sonde arrachée.",
      en: 'Engineered end-to-end from the 230 V AC / 24 V DC DIN-rail cabinet to the 37 KB PlatformIO C++ firmware and local web app (http://piscine.local). Key challenge: filtering swimmer waves reliably while guaranteeing zero overflow risk even if the sensor cable is severed.',
    },
    kpis: [
      { value: '4–20 mA', label: { fr: 'Boucle industrielle TL-136', en: 'Industrial TL-136 Loop' } },
      { value: '< 1,5 cm', label: { fr: 'Seuil calme sur 180 s', en: 'Calm Threshold (180 s)' } },
      { value: '15 min', label: { fr: 'Timeout anti-débordement', en: 'Overflow Cutoff' } },
      { value: 'IP67', label: { fr: 'Armoire rail DIN 230V/24V', en: 'DIN-Rail 230V/24V Box' } },
    ],
    tags: ['ESP32 PlatformIO', 'Boucle 4–20 mA', 'ESPAsyncWebServer', 'LittleFS SPA', 'NVS / WiFi AP', 'Armoire IP67'],
    tradeoffs: [
      {
        decision: {
          fr: 'Capteur hydrostatique industriel 4–20 mA (TL-136 + HW-685) plutôt qu’un capteur ultrason ou flotteur grand public.',
          en: 'Industrial 4–20 mA hydrostatic probe (TL-136 + HW-685) instead of ultrasonic or mechanical float switches.',
        },
        outcome: {
          fr: 'Immunité totale au bruit sur grande longueur de câble et détection matérielle instantanée d’une rupture (< 0,10 V) ou court-circuit (> 3,25 V).',
          en: 'Immune to long-cable noise and provides hardware fault detection for open circuit (< 0.10 V) or short (> 3.25 V).',
        },
      },
      {
        decision: {
          fr: 'Tampon circulaire 60 s (1 Hz) + exigence de variance < 1,5 cm pendant 3 min consécutives avant ouverture de la vanne.',
          en: '60 s circular buffer (1 Hz) requiring wave variance < 1.5 cm for 3 straight minutes before opening the solenoid valve.',
        },
        outcome: {
          fr: 'Élimine 100 % des faux déclenchements pendant la baignade, couplé à un verrouillage SECURITE_VERROUILLEE à réarmement manuel.',
          en: 'Eliminates false fills during swimming while locking into SAFETY_LOCKED with manual reset on any anomaly.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Architecture électrique BT/HT IP67 et machine d’états sécurisée.', en: 'IP67 LV/HV electrical design and fail-safe state machine.' },
        bullets: {
          fr: ['Séparation 230V AC / 24V DC / 5V DC, disjoncteur différentiel 10 A / 30 mA (C), fusible rapide 1 A (F1) et masse commune 0 V DC.', 'Automate AUTO / MANUEL / SECURITE_VERROUILLEE + API REST JSON (6 endpoints) et LED mode AP secours (GPIO 2).'],
          en: ['230V AC / 24V DC / 5V DC separation, 10A/30mA Type-C RCD, 1A fast fuse (F1), and common 0 V DC ground bus.', 'AUTO / MANUAL / SAFETY_LOCKED FSM + 6 JSON REST endpoints and fallback AP LED indicator (GPIO 2).'],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Firmware C++ asynchrone + interface SPA embarquée sur LittleFS.', en: 'Async C++ firmware + embedded SPA served from LittleFS.' },
        bullets: {
          fr: ['Serveur ESPAsyncWebServer + mDNS (piscine.local) + persistance NVS Preferences, historique 300 cycles et mode AP secours (ESP32-AquaStat-AP).'],
          en: ['ESPAsyncWebServer + mDNS (piscine.local) + NVS persistent settings, 300-cycle history log, and fallback AP mode (ESP32-AquaStat-AP).'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'ACQUISITION 4–20 MA → FILTRAGE ESP32 → ÉLECTROVANNE 230V', en: '4–20 MA LOOP → ESP32 WAVE FILTER → 230V VALVE' },
      nodes: [
        {
          id: 'probe',
          eyebrow: 'CAPTEUR IMMERGÉ',
          title: { fr: 'Sonde TL-136', en: 'TL-136 Probe' },
          spec: '4–20 mA · 24 V DC',
          inspector: {
            fr: 'Capteur hydrostatique 0–1 m déporté en boucle de courant 4–20 mA résistant à l’humidité et aux parasites.',
            en: 'Submersible 0–1 m hydrostatic probe transmitting noise-immune 4–20 mA current loop.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'hw685',
          eyebrow: 'CONDITIONNEMENT',
          title: { fr: 'Module HW-685', en: 'HW-685 Converter' },
          spec: '0–3.3 V · GPIO 34',
          inspector: {
            fr: 'Conversion courant/tension calibrée ZERO (0 V @ 3,89 mA) / SPAN (3,30 V @ 20 mA) sur ADC1_CH6 avec fenêtres de défaut < 0,10 V ou > 3,25 V.',
            en: 'ZERO (0 V @ 3.89 mA) / SPAN (3.30 V @ 20 mA) calibrated I-to-V converter feeding ADC1_CH6 with < 0.10 V / > 3.25 V fault bounds.',
          },
          layer: 'safety',
          x: 208,
          y: 55,
          w: 158,
        },
        {
          id: 'esp32',
          eyebrow: 'MCU + SPA',
          title: { fr: 'ESP32 DevKit', en: 'ESP32 DevKit' },
          spec: 'Buffer 60s · LittleFS',
          inspector: {
            fr: 'Filtre les vagues (< 1,5 cm sur 180 s), exécute la machine d’états sécurisée, héberge la SPA web (6 endpoints REST, 300 cycles) et pilote la LED AP (GPIO 2).',
            en: 'Filters wave variance (< 1.5 cm over 180 s), runs the safety FSM, serves the embedded SPA (6 REST endpoints, 300 cycles), and drives the fallback AP LED (GPIO 2).',
          },
          layer: 'firmware',
          x: 396,
          y: 55,
          w: 162,
        },
        {
          id: 'valve',
          eyebrow: 'PUISSANCE 230V',
          title: { fr: 'Relais + Vanne NF', en: 'Relay + NC Valve' },
          spec: 'GPIO 25 · Max 15 min',
          inspector: {
            fr: 'Électrovanne 230 V AC normalement fermée (sécurité positive en cas de coupure courant) protégée par différentiel 30 mA.',
            en: 'Normally-closed 230 V AC solenoid valve (fail-safe closed on power loss) behind 30 mA RCD protection.',
          },
          layer: 'safety',
          x: 588,
          y: 55,
          w: 152,
        },
      ],
      edges: [
        { from: 'probe', to: 'hw685', label: '4–20 mA', tone: 'copper' },
        { from: 'hw685', to: 'esp32', label: 'ADC 1 Hz' },
        { from: 'esp32', to: 'valve', label: 'GPIO 25', tone: 'copper' },
      ],
    },
    simulator: 'aquastat-filter',
    gallery: [
      { src: '/media/aquastat-cabinet.svg', caption: { fr: 'Schéma d’implantation de l’armoire IP67 rail DIN (230 V AC / 24 V DC / 5 V DC, F1 1 A)', en: 'IP67 DIN-rail electrical cabinet layout (230 V AC / 24 V DC / 5 V DC, F1 1 A)' } },
      { src: '/media/aquastat-wiring.svg', caption: { fr: 'Schéma électrique complet vérifié sur firmware (boucle 4–20 mA, masse commune 0 V DC, GPIO 34/25/2)', en: 'Firmware-verified electrical wiring diagram (4–20 mA loop, common 0 V DC ground, GPIO 34/25/2)' } },
    ],
  },
  {
    slug: 'station-meteo-stm32-lora',
    title: { fr: 'Station Météo & CO₂ IoT — STM32 / LoRa / MQTT', en: 'IoT Weather & CO₂ Station — STM32 / LoRa / MQTT' },
    subtitle: { fr: 'BUT3 S5 · NUCLEO-F042K6, I2C CRC-8, LoRa 434 MHz & Node-RED', en: 'BUT3 S5 · NUCLEO-F042K6, I2C CRC-8, 434 MHz LoRa & Node-RED' },
    pole: 'embedded-iot',
    origin: 'SAE',
    period: 'Nov 2026',
    cover: '/media/station-meteo-lora.svg',
    accentHex: '#10B981',
    modelKind: 'iot-lora',
    stageLabel: 'STM32 CORTEX-M0 · LORA 434 MHZ · MQTT / NODE-RED',
    summary: {
      fr: "Chaîne IoT complète basse consommation : microcontrôleur STM32 Cortex-M0 lisant un BME280 et un capteur CO₂ NDIR SCD30 (vérifiés par 6× CRC-8) sur I2C1 partagé, transmission LoRa RFM95 434 MHz (37 octets) vers broker MQTT Mosquitto et dashboard temps réel Node-RED.",
      en: 'Low-power end-to-end IoT pipeline: STM32 Cortex-M0 reading BME280 and NDIR CO₂ SCD30 (6× CRC-8 verified) over shared I2C1, transmitting 37-byte 434 MHz RFM95 LoRa packets to Mosquitto MQTT and a live Node-RED dashboard.',
    },
    context: {
      fr: "Réalisé en binôme au Semestre 5 de BUT3 GEII (STM32CubeMX + Keil MDK-ARM, compilation 0 warning / 0 error). Le système combine gestion bas niveau I2C, intégrité de trames CRC-8, respect du duty-cycle ETSI (< 1 %), réveil périodique Sleep/TIM2 (10 s) et décodage flottants IEEE-754 côté Node-RED.",
      en: 'Built in pairs during BUT3 S5 (STM32CubeMX + Keil MDK-ARM, 0 warnings / 0 errors). Combines low-level shared I2C drivers, CRC-8 frame integrity, ETSI <1% duty-cycle compliance, STM32 Sleep/TIM2 wakeups (10 s), and IEEE-754 decoding in Node-RED.',
    },
    kpis: [
      { value: '434 MHz', label: { fr: 'LoRa RFM95 (ETSI <1%)', en: 'RFM95 LoRa (<1% ETSI)' } },
      { value: '37 Octets', label: { fr: 'Trame binaire IEEE-754', en: 'IEEE-754 Binary Frame' } },
      { value: '6× CRC-8', label: { fr: 'Intégrité CO₂ SCD30', en: 'SCD30 CO₂ Integrity' } },
      { value: '0 Warning', label: { fr: 'Build Keil ARMCLANG', en: 'Keil ARMCLANG Build' } },
    ],
    tags: ['STM32 Cortex-M0', 'Keil MDK-ARM', 'I2C BME280/SCD30', 'LoRa RFM95', 'MQTT Mosquitto', 'Node-RED'],
    tradeoffs: [
      {
        decision: {
          fr: 'Trame binaire compactée de 37 octets (flottants IEEE-754) + mise en sommeil STM32 Sleep réveillé par TIM2 toutes les 10 s.',
          en: 'Compact 37-byte binary payload (IEEE-754 floats) + STM32 Sleep mode woken every 10 s via TIM2 interrupt.',
        },
        outcome: {
          fr: 'Respect strict du temps d’antenne ETSI (< 1 %) et autonomie batterie chiffrée (étude comparative Sleep vs Standby).',
          en: 'Strict ETSI airtime compliance (<1%) and quantified battery budget (Sleep vs Standby analysis).',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Bus I2C1 partagé (100 kHz) + trame binaire LoRa 434 MHz.', en: 'Shared 100 kHz I2C1 bus + 434 MHz LoRa binary framing.' },
        bullets: {
          fr: ['Adressage simultané BME280 (0x77) et SCD30 CO₂ NDIR (0x61) avec contrôle CRC-8 polynôme 0x31.', 'Étude énergétique Sleep vs Standby sur NUCLEO-F042K6.'],
          en: ['Simultaneous BME280 (0x77) and NDIR CO₂ SCD30 (0x61) reads with 0x31 CRC-8 validation.', 'Power profiling comparing STM32 Sleep vs Standby modes.'],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Chaîne complète capteur → LoRa → Mosquitto → Node-RED.', en: 'End-to-end Sensor → LoRa → Mosquitto → Node-RED chain.' },
        bullets: {
          fr: ['Décodage temps réel sur topic MQTT device_18/# et visualisation graphique Node-RED.'],
          en: ['Real-time MQTT topic decoding (device_18/#) and live Node-RED telemetry dashboard.'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'CHAÎNE IOT BASSE CONSOMMATION · STM32 → LORA → MQTT', en: 'LOW-POWER IOT CHAIN · STM32 → LORA → MQTT' },
      nodes: [
        {
          id: 'sensors',
          eyebrow: 'BUS I2C1 (100 KHZ)',
          title: { fr: 'BME280 + SCD30 CO₂', en: 'BME280 + SCD30 CO₂' },
          spec: '0x77 / 0x61 · 6× CRC-8',
          inspector: {
            fr: 'Température, pression, humidité (filtre IIR 16) et mesure optique NDIR CO₂ 4,26 µm vérifiée par 6 CRC-8.',
            en: 'Temperature, pressure, humidity (IIR 16) plus 4.26 µm NDIR CO₂ frames verified with 6× CRC-8 checksums.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 162,
        },
        {
          id: 'stm32',
          eyebrow: 'ARM CORTEX-M0',
          title: { fr: 'NUCLEO-F042K6', en: 'NUCLEO-F042K6' },
          spec: 'Keil · Sleep TIM2 10s',
          inspector: {
            fr: 'Firmware C HAL compilé sans avertissement, sérialisant les mesures en 37 octets avant de repasser en mode Sleep.',
            en: 'Zero-warning C HAL firmware packing measurements into 37 bytes before returning to TIM2 Sleep mode.',
          },
          layer: 'firmware',
          x: 212,
          y: 55,
          w: 162,
        },
        {
          id: 'lora',
          eyebrow: 'LIAISON RF',
          title: { fr: 'LoRa RFM95 (SX1276)', en: 'RFM95 LoRa (SX1276)' },
          spec: '434 MHz · ETSI <1%',
          inspector: {
            fr: 'Transmission radio longue portée vers la passerelle LoRa en respectant la réglementation duty-cycle.',
            en: 'Long-range 434 MHz radio transmission to the LoRa gateway within ETSI duty-cycle limits.',
          },
          layer: 'rf',
          x: 404,
          y: 55,
          w: 162,
        },
        {
          id: 'nodered',
          eyebrow: 'SUPERVISION',
          title: { fr: 'MQTT & Node-RED', en: 'MQTT & Node-RED' },
          spec: 'Mosquitto · IEEE-754',
          inspector: {
            fr: 'Broker Mosquitto (device_18/#) alimentant un dashboard Node-RED temps réel décodant les flottants binaires.',
            en: 'Mosquitto broker feeding a live Node-RED dashboard decoding IEEE-754 binary payloads.',
          },
          layer: 'software',
          x: 595,
          y: 55,
          w: 145,
        },
      ],
      edges: [
        { from: 'sensors', to: 'stm32', label: 'I2C1' },
        { from: 'stm32', to: 'lora', label: 'SPI / 37B' },
        { from: 'lora', to: 'nodered', label: '434M → MQTT', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/station-meteo-lora.svg', caption: { fr: 'Architecture complète de la chaîne IoT STM32F042 / BME280+SCD30 / LoRa 434 MHz / MQTT Node-RED', en: 'Full IoT chain architecture: STM32F042 / BME280+SCD30 / 434 MHz LoRa / MQTT Node-RED' } },
    ],
  },
  {
    slug: 'robot-sumo',
    title: { fr: 'Robot Sumo Autonome (Dohyo)', en: 'Autonomous Sumo Combat Robot' },
    subtitle: { fr: 'SAE S3 (BUT2 GEII · EQ13) · ATmega328P, Shield KiCad & Pont en H', en: 'BUT2 S3 Project (EQ13) · ATmega328P, KiCad Shield & H-Bridge' },
    pole: 'embedded-iot',
    origin: 'SAE',
    period: 'S3 · 2025–2026',
    cover: '/media/sumo-real-1.webp',
    accentHex: '#10B981',
    modelKind: 'robotics',
    stageLabel: 'ATMEGA328P · KICAD SHIELD · HC-SR04 / CNY70',
    summary: {
      fr: "Conception mécatronique et électronique d'un robot de combat autonome : shield sur mesure routé sous KiCad, commande moteurs par pont en H PWM, détection d'adversaire par ultrasons (HC-SR04) et de bordure Dohyo par infrarouges (CNY70).",
      en: 'Mechatronic and electronic engineering of an autonomous combat robot: custom KiCad control shield, PWM H-bridge motor drive, HC-SR04 ultrasonic opponent tracking, and CNY70 IR border detection.',
    },
    context: {
      fr: "Projet de Semestre 3 en équipe de 8 (notes 14,75/20 et 14,42/20) : développer le système de puissance moteur, le routage du shield électronique (Schield_RS.kicad_pcb), l'architecture logicielle par Grafcet/interruptions et l'intégration mécanique complète.",
      en: 'Semester 3 8-person team project (grades 14.75/20 and 14.42/20): developing motor power stages, custom KiCad PCB shield, interrupt-driven Grafcet control firmware, and complete mechanical assembly.',
    },
    kpis: [
      { value: 'ATmega328P', label: { fr: 'Contrôle interruptions', en: 'Interrupt Control' } },
      { value: 'KiCad PCB', label: { fr: 'Shield commande maison', en: 'Custom Control Shield' } },
      { value: 'Équipe 8', label: { fr: 'Intégration mécatronique', en: 'Mechatronic Integration' } },
      { value: '14,75/20', label: { fr: 'Note officielle S3', en: 'Official S3 Grade' } },
    ],
    tags: ['ATmega328P', 'KiCad Shield', 'Pont en H PWM', 'HC-SR04', 'CNY70', 'Grafcet'],
    tradeoffs: [
      {
        decision: {
          fr: 'Détection de ligne blanche CNY70 gérée par interruptions matérielles prioritaires sur la poursuite ultrason.',
          en: 'White-border CNY70 detection wired to high-priority hardware interrupts overriding ultrasonic pursuit.',
        },
        outcome: {
          fr: 'Réaction d’évitement quasi instantanée empêchant toute auto-expulsion hors du Dohyo.',
          en: 'Near-instant border-avoidance reflex preventing self-ring-out during high-speed pushes.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Architecture puissance pont en H et capteurs environnement.', en: 'H-bridge power stage and sensor suite design.' },
        bullets: {
          fr: ['Intégration ATmega328P-PU, capteurs ultrasons HC-SR04 et infrarouges CNY70.', 'Modélisation comportementale par Grafcet avant codage embarqué (mainmathieuV1.ino).'],
          en: ['Integrated ATmega328P-PU, HC-SR04 ultrasonic rangefinder, and CNY70 IR edge sensors.', 'Designed Grafcet state behavior ahead of embedded C implementation.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Validation oscilloscope des signaux PWM et seuils infrarouges.', en: 'Oscilloscope PWM validation and IR threshold tuning.' },
        bullets: {
          fr: ['Contrôle des rapports cycliques PWM de commande moteur et calibration des seuils CNY70.'],
          en: ['Verified motor PWM duty cycles on oscilloscope and calibrated CNY70 edge thresholds.'],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Routage, soudure du shield KiCad et assemblage châssis.', en: 'KiCad shield assembly and mechanical integration.' },
        bullets: {
          fr: ['Fabrication et soudure du shield de commande + montage motoréducteurs et capteurs.'],
          en: ['Fabricated and soldered custom control shield + gearmotors and sensor brackets.'],
        },
      },
      {
        key: 'maintenir',
        summary: { fr: 'Fiabilisation et calibration entre les manches de combat.', en: 'Reliability checks and inter-round sensor recalibration.' },
        bullets: {
          fr: ['Nettoyage/recalibration CNY70 et contrôle structurel après chaque impact.'],
          en: ['Cleaned/recalibrated IR sensors and verified mechanical integrity after matches.'],
        },
      },
    ],
    gallery: [
      { src: '/media/sumo-real-1.webp', caption: { fr: 'Robot Sumo réel assemblé — vue avant', en: 'Assembled Sumo Robot — front view' } },
      { src: '/media/sumo-real-2.webp', caption: { fr: 'Intégration électronique du shield de commande KiCad', en: 'Custom KiCad control shield integration' } },
      { src: '/media/sumo-cad-iso.webp', caption: { fr: 'Modélisation CAO mécanique complète du châssis Sumo', en: 'Full mechanical 3D CAD assembly of the Sumo chassis' } },
      { src: '/media/sumo-verif-ir.webp', caption: { fr: 'Campagne de vérification DDV des capteurs infrarouges CNY70 en laboratoire', en: 'Lab verification (DDV) of CNY70 infrared border sensors' } },
      { src: '/media/sumo-grafcet.webp', caption: { fr: 'Grafcet de stratégie autonome implémenté sur ATmega328P', en: 'Autonomous strategy Grafcet implemented on ATmega328P' } },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'MÉCATRONIQUE AUTONOME DOHYO · CAPTEURS → ATMEGA328P → PONT EN H PWM', en: 'AUTONOMOUS DOHYO MECHATRONICS · SENSORS → ATMEGA328P → PWM H-BRIDGE' },
      nodes: [
        {
          id: 'sensors',
          eyebrow: 'PERCEPTION',
          title: { fr: 'HC-SR04 + CNY70', en: 'HC-SR04 + CNY70' },
          spec: 'Ultrason + IRQ IR',
          inspector: {
            fr: 'Télémètre ultrason pour verrouiller l’adversaire et capteurs optiques CNY70 sur interruptions prioritaires pour détecter la ligne blanche.',
            en: 'Ultrasonic opponent rangefinder paired with hardware-interrupt CNY70 optical sensors guarding the white Dohyo border.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'mcu',
          eyebrow: 'STRATÉGIE',
          title: { fr: 'ATmega328P-PU', en: 'ATmega328P-PU' },
          spec: 'Grafcet · Shield KiCad',
          inspector: {
            fr: 'Automate comportemental (mainmathieuV1.ino) implanté sur shield KiCad maison gérant recherche, charge et esquive bordure.',
            en: 'Grafcet combat state machine mounted on custom KiCad shield orchestrating search, ramming, and border evasion.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'hbridge',
          eyebrow: 'PUISSANCE',
          title: { fr: 'Pont en H PWM', en: 'PWM H-Bridge' },
          spec: 'Sens + Vitesse',
          inspector: {
            fr: 'Étage de puissance piloté en PWM validé à l’oscilloscope pour fournir le couple de poussée maximal en combat.',
            en: 'Oscilloscope-validated PWM motor power stage delivering maximum pushing torque across both tracks.',
          },
          layer: 'safety',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'motors',
          eyebrow: 'PROPULSION',
          title: { fr: 'Motoréducteurs', en: 'Gearmotors & Blade' },
          spec: 'Châssis Dohyo',
          inspector: {
            fr: 'Transmission différentielle haute adhérence et lame frontale intégrée en équipe mécatronique de 8 étudiants.',
            en: 'High-grip differential drive and front wedge integrated by an 8-student mechatronics team.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'sensors', to: 'mcu', label: 'IRQ / Echo' },
        { from: 'mcu', to: 'hbridge', label: 'PWM Dir', tone: 'copper' },
        { from: 'hbridge', to: 'motors', label: 'Couple Max', tone: 'copper' },
      ],
    },
    reflection: {
      fr: "Première approche concrète de la mécatronique et de la robotique. L'intégration matérielle croisée avec le système Arduino a exigé une communication et une structuration d'équipe rigoureuses pour éviter les conflits d'intégration entre les différentes parties du projet.",
      en: "First concrete approach to mechatronics and robotics. Cross-hardware integration with the Arduino system required rigorous team communication and structuring to prevent integration conflicts between different project parts.",
    },
    documents: [
      { title: 'CDC — Cahier des Charges EQ13', url: '/docs/robot_sumo/CDC_EQ13.pdf', kind: 'PDF' },
      { title: 'DDC — Dossier de Conception', url: '/docs/robot_sumo/B1_DDC_EQ13_V1.docx.pdf', kind: 'PDF' },
      { title: 'DDV — Dossier de Vérification', url: '/docs/robot_sumo/DDV_EQ13.docx.pdf', kind: 'PDF' },
      { title: 'DDF — Dossier de Fabrication', url: '/docs/robot_sumo/B2_DDF_EQ13.docx.pdf', kind: 'PDF' },
    ],
  },
  {
    slug: 'kart-helice',
    title: { fr: 'Kart à Hélice — Télécommande Infrarouge 38 kHz', en: 'Propeller Kart — 38 kHz Infrared Telemetry' },
    subtitle: { fr: 'SAE S2 (BUT1 GEII · EQ31) · Modulation IR, Puissance BC337 & PWM', en: 'BUT1 S2 Project (EQ31) · IR Modulation, BC337 Power & PWM' },
    pole: 'embedded-iot',
    origin: 'SAE',
    period: 'S2 · 2025',
    cover: '/media/kart-helice.webp',
    accentHex: '#D97706',
    modelKind: 'propeller-kart',
    stageLabel: 'IR 38 KHZ · BC337 POWER · 16.18/20',
    summary: {
      fr: "Système complet de télécommande émettrice et carte réceptrice pilotant direction et propulsion d'un kart à hélice jusqu'à 10 mètres par porteuse infrarouge 38 kHz (note officielle 16,18/20).",
      en: 'Complete emitter remote and receiver board controlling steering and propeller thrust up to 10 meters via a 38 kHz infrared carrier (official grade 16.18/20).',
    },
    context: {
      fr: "Premier projet d'envergure en équipe de 7 avec sous-équipes synchronisées (Conception 16,18/20, Vérification 14,84/20). J'ai développé l'étage d'émission de puissance infrarouge (transistor BC337, porteuse PWM 38 kHz) et mené la validation thermique (0,81 W max) et fréquentielle à l'oscilloscope.",
      en: 'First large 7-person synchronized team project (Design 16.18/20, Verification 14.84/20). Developed the infrared power emission stage (BC337 transistor, 38 kHz PWM carrier) and validated thermal dissipation (0.81 W max) and filter behavior via oscilloscope.',
    },
    kpis: [
      { value: '16,18/20', label: { fr: 'Note SAE 2.1 Conception', en: 'SAE 2.1 Design Grade' } },
      { value: '38 kHz', label: { fr: 'Porteuse PWM IR NEC', en: 'IR NEC PWM Carrier' } },
      { value: '10 m', label: { fr: 'Portée validée', en: 'Validated Range' } },
      { value: '0,81 W', label: { fr: 'Dissipation validée', en: 'Verified Dissipation' } },
    ],
    tags: ['ATmega328P', 'Infrarouge 38 kHz', 'Transistor BC337', 'PWM', 'Proteus PCB'],
    tradeoffs: [
      {
        decision: {
          fr: 'Amplification de courant LED IR par transistor BC337 couplée à un filtre passe-haut de réception.',
          en: 'High-current IR LED drive via BC337 transistor paired with a receiver high-pass filter.',
        },
        outcome: {
          fr: 'Rejet efficace de la lumière ambiante et portée fiable à 10 m sans dépassement thermique.',
          en: 'Clean ambient light rejection and reliable 10 m range well within thermal limits.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Étage de puissance d’émission IR 38 kHz et codage trames.', en: '38 kHz IR power emission stage and command encoding.' },
        bullets: {
          fr: ['Dimensionnement de l’étage transistor BC337 et génération porteuse PWM 38 kHz.'],
          en: ['Sized BC337 power stage and generated 38 kHz carrier PWM modulation.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Robustesse thermique (0,81 W max) et temporelle à l’oscilloscope.', en: 'Thermal (0.81 W max) and oscilloscope timing verification.' },
        bullets: {
          fr: ['Validation du filtre passe-haut et de la portée réelle de pilotage jusqu’à 10 mètres.'],
          en: ['Verified high-pass filter response and 10 m steering/propulsion telemetry.'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'TÉLÉCOMMANDE INFRAROUGE 38 KHZ · ÉMISSION BC337 → RÉCEPTION → PROPULSION', en: '38 KHZ IR TELEMETRY · BC337 EMITTER → RECEIVER → PROPULSION' },
      nodes: [
        {
          id: 'remote',
          eyebrow: 'TÉLÉCOMMANDE',
          title: { fr: 'ATmega328P + NEC', en: 'ATmega328P + NEC' },
          spec: 'Porteuse PWM 38 kHz',
          inspector: {
            fr: 'Numérise les joysticks de direction/gaz et encode les commandes en trames NEC modulées sur porteuse 38 kHz.',
            en: 'Samples steering/throttle controls and encodes NEC frames modulated onto a 38 kHz PWM carrier.',
          },
          layer: 'firmware',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'tx',
          eyebrow: 'PUISSANCE IR',
          title: { fr: 'Étage BC337 + LED', en: 'BC337 + IR LEDs' },
          spec: '0,81 W max · 10 m',
          inspector: {
            fr: 'Amplification courant LED IR par transistor NPN BC337 validée thermiquement (0,81 W) assurant une portée fiable à 10 mètres.',
            en: 'NPN BC337 high-current IR LED drive thermally validated (0.81 W) achieving clean 10-meter range.',
          },
          layer: 'rf',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'rx',
          eyebrow: 'RÉCEPTEUR KART',
          title: { fr: 'Filtre PH + Démod.', en: 'HP Filter + Demod.' },
          spec: 'Rejet lumière ambiante',
          inspector: {
            fr: 'Filtre passe-haut et démodulateur 38 kHz rejetant le bruit solaire/néon pour restituer des trames de commande sans erreur.',
            en: 'High-pass filter and 38 kHz demodulator rejecting ambient sunlight/lighting noise for clean frame recovery.',
          },
          layer: 'hardware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'act',
          eyebrow: 'ACTIONNEURS',
          title: { fr: 'ESC Hélice & Servo', en: 'Prop ESC & Servo' },
          spec: 'Direction + Poussée',
          inspector: {
            fr: 'Pilotage PWM synchronisé du variateur brushless de l’hélice arrière et du servomoteur de direction du châssis laser.',
            en: 'Synchronized PWM control of the rear brushless propeller ESC and front steering servo on the laser-cut chassis.',
          },
          layer: 'safety',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'remote', to: 'tx', label: 'NEC 38 kHz' },
        { from: 'tx', to: 'rx', label: 'IR 10 m', tone: 'copper' },
        { from: 'rx', to: 'act', label: 'PWM Servo/ESC' },
      ],
    },
    gallery: [
      { src: '/media/kart-helice.webp', caption: { fr: 'Kart à hélice réel assemblé (châssis bois découpé laser, carénage turbine, ESC et capteur IR)', en: 'Assembled laser-cut Propeller Kart (propeller duct, brushless ESC, and IR receiver)' } },
      { src: '/media/kart-cad-iso.webp', caption: { fr: 'Modélisation CAO SolidWorks 3D complète du Kart à hélice', en: 'Full SolidWorks 3D CAD model of the Propeller Kart' } },
      { src: '/media/kart-cad-top.webp', caption: { fr: 'Vue de dessus CAO SolidWorks — implantation direction et turbine', en: 'SolidWorks top view — steering linkage and propeller duct layout' } },
      { src: '/media/kart-real-2.webp', caption: { fr: 'Vue détaillée du châssis assemblé et du câblage embarqué', en: 'Detailed view of the assembled chassis and onboard wiring' } },
    ],
    documents: [
      { title: 'CDC — Cahier des Charges V2', url: '/docs/kart/KAH_CDC_V2.pdf', kind: 'PDF' },
      { title: 'DDC — Dossier de Conception', url: '/docs/kart/KAH_DDC.docx.pdf', kind: 'PDF' },
      { title: 'DDV — Dossier de Vérification', url: '/docs/kart/KAH_DDV_EQ31.docx.pdf', kind: 'PDF' },
      { title: 'DDF — Dossier de Fabrication', url: '/docs/kart/KAH_DDF.docx.pdf', kind: 'PDF' },
    ],
    reflection: {
      fr: "Premier projet d'envergure avec des responsabilités asymétriques et des équipes distinctes alignées sur un objectif commun. La gestion en sous-groupes a nécessité une synchronisation continue pour garantir l'aboutissement global. C'est également le projet ayant exigé le plus haut standard de rendus documentaires et de présentations orales.",
      en: "First large-scale project with asymmetric responsibilities and distinct teams aligned on a common goal. Sub-group management required continuous synchronization to guarantee overall success. This was also the project requiring the highest standard of documentation and oral presentations.",
    },
  },
  {
    slug: 'iot-enphase-gpu',
    title: { fr: 'IoT Green IT — Asservissement Solaire Enphase ↔ GPU', en: 'IoT Green IT — Enphase Solar ↔ GPU Load Control' },
    subtitle: { fr: 'Projet Personnel · API REST Photovoltaïque & Pilotage Matériel', en: 'Personal Project · Solar REST API & Low-Level GPU Throttling' },
    pole: 'embedded-iot',
    origin: 'PERSO',
    period: 'Projet Personnel',
    cover: '/media/iot-enphase.webp',
    accentHex: '#D97706',
    modelKind: 'solar-gpu',
    stageLabel: 'ENPHASE API · PYTHON ASYNC · GPU POWER LIMIT',
    summary: {
      fr: "Système d'asservissement énergétique en Python interrogeant en temps réel les micro-onduleurs solaires Enphase pour ajuster dynamiquement le Power Limit d'un GPU et viser un soutirage réseau de 0 kWh.",
      en: 'Real-time Python energy controller polling Enphase solar micro-inverters to dynamically adjust GPU Power Limits, targeting 0 kWh external grid consumption during sunny hours.',
    },
    context: {
      fr: "Né d'une contrainte concrète (« consommer moins d'énergie sauf si elle est gratuite »), ce projet mené selon un cycle en V complet (cahier des charges formalisé → déploiement en service Windows) interroge la passerelle Enphase Envoy, calcule le surplus photovoltaïque instantané et pilote le matériel via MSI Afterburner CLI / Nvidia SMI avec mode repli sécurisé en cas de timeout.",
      en: 'Born from a concrete rule ("consume less energy unless it is free"), built end-to-end with a formal specification document: polls the Enphase Envoy gateway, computes net solar surplus, and drives GPU power profiles via MSI Afterburner CLI / Nvidia SMI with automatic safe fallback on network timeout.',
    },
    kpis: [
      { value: '0 kWh', label: { fr: 'Cible soutirage solaire', en: 'Solar Grid Draw Target' } },
      { value: 'REST API', label: { fr: 'Micro-onduleurs Enphase', en: 'Enphase Micro-Inverters' } },
      { value: 'Fail-Safe', label: { fr: 'Bridé si perte API', en: 'Min Power on Timeout' } },
      { value: 'Cycle en V', label: { fr: 'DDC + Service Windows', en: 'Formal Spec + Service' } },
    ],
    tags: ['IoT', 'Python Async', 'API REST Enphase', 'Hardware Control', 'Green IT'],
    tradeoffs: [
      {
        decision: {
          fr: 'Mode sécurité automatique (bridage GPU au minimum) dès perte de réponse ou timeout de la passerelle Enphase.',
          en: 'Automatic fail-safe throttling to minimum GPU power limit on any Enphase API timeout.',
        },
        outcome: {
          fr: 'Garantit zéro surconsommation involontaire sur le réseau électrique en cas de coupure Wi-Fi ou nuage brusque.',
          en: 'Prevents unintended grid power spikes during Wi-Fi dropouts or sudden cloud cover.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Interfaçage API REST Enphase et pilotage bas niveau GPU.', en: 'Enphase REST API integration and low-level GPU control.' },
        bullets: {
          fr: ['Rédaction du cahier des charges complet (DDC) et traduction du surplus (W) en pourcentage Power Limit.', 'Scripts Python asynchrones pilotant les profils matériels MSI Afterburner / Nvidia SMI.'],
          en: ['Authored formal spec document translating solar delta (W) into GPU Power Limit profiles.', 'Asynchronous Python daemon controlling MSI Afterburner / Nvidia SMI profiles.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Stabilité thermique et réactivité lors de passages nuageux.', en: 'Thermal stability and cloud-drop responsiveness.' },
        bullets: {
          fr: ['Validation de la latence de bridage inférieure au cycle de rafraîchissement Enphase.'],
          en: ['Verified power-reduction latency remains strictly below the Enphase polling period.'],
        },
      },
    ],
    simulator: 'enphase-gpu',
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'ASSERVISSEMENT ÉNERGÉTIQUE GREEN IT · ENPHASE ENVOY → PYTHON → GPU POWER LIMIT', en: 'GREEN IT ENERGY LOOP · ENPHASE ENVOY → PYTHON → GPU POWER LIMIT' },
      nodes: [
        {
          id: 'pv',
          eyebrow: 'PRODUCTION PV',
          title: { fr: 'Passerelle Enphase', en: 'Enphase Envoy API' },
          spec: 'REST JSON · Surplus W',
          inspector: {
            fr: 'Interrogation locale périodique de la production photovoltaïque instantanée et de la consommation maison nette.',
            en: 'Polls real-time solar inverter production and net household power draw over local REST JSON API.',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'ctrl',
          eyebrow: 'SERVICE PYTHON',
          title: { fr: 'Régulateur Async', en: 'Async Controller' },
          spec: 'Loi P(ΔW) + Watchdog',
          inspector: {
            fr: 'Convertit le surplus solaire net en consigne Power Limit (%) avec hystérésis et timeout fail-safe en cas de perte réseau.',
            en: 'Maps net solar surplus into GPU Power Limit (%) with hysteresis and automatic fail-safe timeout on dropouts.',
          },
          layer: 'software',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'smi',
          eyebrow: 'PILOTAGE BAS NIVEAU',
          title: { fr: 'Afterburner / NVSMI', en: 'Afterburner / NVSMI' },
          spec: 'Profils 30–100 % TDP',
          inspector: {
            fr: 'Applique instantanément la limite de puissance matérielle sur le GPU sans interrompre les charges de calcul en cours.',
            en: 'Applies hardware GPU power limits dynamically without interrupting active compute workloads.',
          },
          layer: 'firmware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'gpu',
          eyebrow: 'OBJECTIF 0 KWH',
          title: { fr: 'Charge GPU Solaire', en: 'Solar-Matched GPU' },
          spec: 'Autoconsommation',
          inspector: {
            fr: 'Absorbe uniquement l’énergie solaire gratuite et se bride au minimum dès le moindre passage nuageux.',
            en: 'Absorbs surplus free solar power and throttles down immediately upon cloud cover.',
          },
          layer: 'safety',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'pv', to: 'ctrl', label: 'REST W', tone: 'copper' },
        { from: 'ctrl', to: 'smi', label: 'Power %' },
        { from: 'smi', to: 'gpu', label: 'TDP Cap', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/iot-enphase.webp', caption: { fr: 'Monitoring temps réel de l’asservissement photovoltaïque Enphase ↔ GPU', en: 'Real-time Enphase solar ↔ GPU power-limit telemetry' } },
    ],
    reflection: {
      fr: "Résolution concrète d'une problématique imposée (« consommer moins d'énergie sauf si elle est gratuite »). Prise en charge intégrale du cycle en V : de l'étude de faisabilité à la rédaction d'un cahier des charges sur-mesure, jusqu'au déploiement. C'est mon premier système logiciel abouti répondant de bout en bout à un besoin réel d'optimisation énergétique.",
      en: "Concrete resolution of an imposed problem ('consume less energy unless it is free'). Full ownership of the V-model lifecycle: from feasibility study to the drafting of a custom specification document, up to deployment. This is my first completed software system answering an end-to-end real energy optimization need.",
    },
    documents: [
      { title: 'DDC — Cahier des Charges Enphase', url: '/docs/enphase/DDC_Optimisation_Enphase.pdf', kind: 'PDF' },
    ],
  },
];

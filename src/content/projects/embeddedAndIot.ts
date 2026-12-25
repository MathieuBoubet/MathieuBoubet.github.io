import type { ProjectEntry } from './schema';

export const embeddedAndIotProjects: ProjectEntry[] = [
  {
    slug: 'aquastat-esp32',
    title: { fr: 'AquaStat — Régulateur de niveau d’eau pour piscine', en: 'AquaStat — Pool water level controller' },
    subtitle: { fr: 'Projet personnel · ESP32, sonde 4–20 mA, coffret IP67 et interface web', en: 'Personal project · ESP32, 4–20 mA probe, IP67 cabinet and web interface' },
    pole: 'embedded-iot',
    origin: 'PERSO',
    period: 'Juil. — Sept. 2026',
    cover: '/media/aquastat-cabinet.svg',
    accentHex: '#10B981',
    modelKind: 'iot-aquastat',
    stageLabel: 'ESP32 C++ · 4–20 MA TL-136 · IP67 CABINET',
    summary: {
      fr: "Un ESP32 surveille le bac tampon d'une piscine, ouvre l'arrivée d'eau quand le niveau descend sous 30 % et la ferme à 85 %. Il protège aussi la pompe, prévient par e-mail et se met à jour par Wi-Fi.",
      en: "An ESP32 watches a pool's buffer tank, opens the water supply when the level drops below 30% and closes it at 85%. It also protects the pump, sends e-mail alerts and updates over Wi-Fi.",
    },
    context: {
      fr: "J'ai tout fait, du coffret électrique 230 V / 24 V au firmware C++ et à la page web embarquée. Le système tourne sur une vraie installation, et c'est elle qui m'a appris le plus : la sonde tombait par moments à 4 % à l'arrêt de la pompe. J'ai donc remplacé la moyenne des premières versions par une médiane, qui ignore une mesure aberrante. La fermeture de la vanne ne dépend plus d'une simple minuterie : si le niveau ne monte pas d'au moins 2 cm en 15 minutes, l'eau est coupée.",
      en: 'I built all of it, from the 230 V / 24 V cabinet to the C++ firmware and the embedded web page. It runs on a real installation, which taught me the most: the probe would sometimes drop to 4% when the pump stopped. So I replaced the averaging of the early versions with a median, which ignores a single bad reading. Closing the valve no longer relies on a simple timer: if the level does not rise by at least 2 cm in 15 minutes, the water is cut off.',
    },
    kpis: [
      { value: '4–20 mA', label: { fr: 'Sonde hydrostatique TL-136', en: 'TL-136 hydrostatic probe' } },
      { value: '3 mesures', label: { fr: 'Médiane sur 15 min', en: 'Median over 15 min' } },
      { value: '2 cm / 15 min', label: { fr: 'Montée exigée, vanne ouverte', en: 'Rise required while filling' } },
      { value: '4 500 L', label: { fr: 'Limite par jour, contre les fuites', en: 'Daily limit, against leaks' } },
    ],
    tags: ['ESP32 PlatformIO', 'Boucle 4–20 mA', 'ESPAsyncWebServer', 'LittleFS SPA', 'Mise à jour Wi-Fi', 'Armoire IP67'],
    tradeoffs: [
      {
        decision: {
          fr: 'Une sonde immergée 4–20 mA plutôt qu’un capteur à ultrasons ou un flotteur.',
          en: 'A submerged 4–20 mA probe instead of an ultrasonic sensor or a float.',
        },
        outcome: {
          fr: 'Une boucle de courant supporte bien un long câble. Elle permet aussi de lire le niveau sans pièce mobile dans l’eau.',
          en: 'A current loop copes well with a long cable, and it reads the level with no moving part in the water.',
        },
      },
      {
        decision: {
          fr: 'Décider sur la médiane des 3 dernières mesures (une toutes les 5 min), puis vérifier que l’eau monte vraiment.',
          en: 'Decide on the median of the last 3 readings (one every 5 min), then check that the water really rises.',
        },
        outcome: {
          fr: 'Une mesure fausse isolée ne déclenche rien. Une arrivée d’eau fermée ou une sonde bloquée ferme la vanne pendant une heure ; au troisième échec, tout s’arrête jusqu’à une intervention.',
          en: 'A single wrong reading triggers nothing. A closed water supply or a stuck probe shuts the valve for an hour; after the third failure, everything stops until someone steps in.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Coffret 230 V / 24 V / 5 V et règles de sécurité.', en: '230 V / 24 V / 5 V cabinet and safety rules.' },
        bullets: {
          fr: [
            'Disjoncteur différentiel 30 mA, fusible 1 A sur la boucle de mesure et vanne fermée hors tension.',
            'Sous 15 % pendant 30 minutes, pompe et vanne sont coupées ; la pompe attend 5 minutes entre deux démarrages.',
            'Une tâche séparée ferme la vanne si le programme principal se fige plus de 90 secondes.',
          ],
          en: [
            '30 mA residual-current breaker, 1 A fuse on the sensing loop and a valve that closes when power is lost.',
            'Below 15% for 30 minutes, pump and valve are cut; the pump waits 5 minutes between two starts.',
            'A separate task closes the valve if the main program freezes for more than 90 seconds.',
          ],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Firmware C++, page web embarquée et mise à jour sans fil.', en: 'C++ firmware, embedded web page and wireless updates.' },
        bullets: {
          fr: [
            'Page web servie par l’ESP32 (piscine.local) : niveau, historique des 100 derniers cycles, programmes de pompe été et hiver.',
            'Deux emplacements de firmware en mémoire pour les mises à jour par Wi-Fi, validées sur l’installation le 1er septembre 2026.',
          ],
          en: [
            'Web page served by the ESP32 (piscine.local): level, history of the last 100 cycles, summer and winter pump schedules.',
            'Two firmware slots in flash for Wi-Fi updates, proven on the real installation on September 1, 2026.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'SONDE 4–20 MA → MÉDIANE ESP32 → ÉLECTROVANNE 230 V', en: '4–20 MA PROBE → ESP32 MEDIAN → 230 V VALVE' },
      nodes: [
        {
          id: 'probe',
          eyebrow: 'CAPTEUR IMMERGÉ',
          title: { fr: 'Sonde TL-136', en: 'TL-136 Probe' },
          spec: '4–20 mA · 24 V DC',
          inspector: {
            fr: 'Sonde immergée de 0 à 1 m qui transmet le niveau sous forme de courant.',
            en: 'Submerged 0–1 m probe that sends the level as a current.',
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
            fr: 'Convertit le courant en tension. Étalonné sur place : 3,85 mA hors d’eau, 11,19 mA à 1 m.',
            en: 'Turns the current into a voltage. Calibrated on site: 3.85 mA out of water, 11.19 mA at 1 m.',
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
          spec: 'Médiane ×3 · LittleFS',
          inspector: {
            fr: 'Mesure toutes les 5 min, médiane sur 3 valeurs, décisions de remplissage et page web locale.',
            en: 'One reading every 5 min, median of 3 values, filling decisions and the local web page.',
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
          spec: 'GPIO 25 · 2 cm / 15 min',
          inspector: {
            fr: 'Électrovanne fermée au repos : une coupure de courant arrête l’eau. Protégée par un différentiel de 30 mA.',
            en: 'Valve closed at rest: a power cut stops the water. Behind a 30 mA residual-current breaker.',
          },
          layer: 'safety',
          x: 588,
          y: 55,
          w: 152,
        },
      ],
      edges: [
        { from: 'probe', to: 'hw685', label: '4–20 mA', tone: 'copper' },
        { from: 'hw685', to: 'esp32', label: '0–3,3 V' },
        { from: 'esp32', to: 'valve', label: 'GPIO 25', tone: 'copper' },
      ],
    },
    simulator: 'aquastat-filter',
    gallery: [
      { src: '/media/aquastat-cabinet.svg', caption: { fr: 'Implantation du coffret IP67 sur rail DIN (première version, juillet 2026)', en: 'IP67 DIN-rail cabinet layout (first version, July 2026)' } },
      { src: '/media/aquastat-wiring.svg', caption: { fr: 'Schéma électrique de la première version (juillet 2026) : boucle 4–20 mA, relais et vanne 230 V', en: 'Wiring diagram of the first version (July 2026): 4–20 mA loop, relay and 230 V valve' } },
    ],
  },
  {
    slug: 'station-meteo-stm32-lora',
    title: { fr: 'Station Météo & CO₂ IoT — STM32 / LoRa / MQTT', en: 'IoT Weather & CO₂ Station — STM32 / LoRa / MQTT' },
    subtitle: { fr: 'BUT3 S5 · NUCLEO-F042K6, I2C CRC-8, LoRa 434 MHz & Node-RED', en: 'BUT3 S5 · NUCLEO-F042K6, I2C CRC-8, 434 MHz LoRa & Node-RED' },
    pole: 'embedded-iot',
    origin: 'SAE',
    period: 'Nov 2026',
    cover: '/media/station-meteo-lora.svg',
    accentHex: '#10B981',
    modelKind: 'iot-lora',
    stageLabel: 'STM32 CORTEX-M0 · LORA 434 MHZ · MQTT / NODE-RED',
    summary: {
      fr: 'Une station qui mesure température, humidité, pression et CO₂, puis envoie le tout par radio LoRa vers un tableau de bord Node-RED. Le cœur est un STM32 programmé en C.',
      en: 'A station that measures temperature, humidity, pressure and CO₂, then sends everything over LoRa radio to a Node-RED dashboard. At its core is an STM32 programmed in C.',
    },
    context: {
      fr: "Projet en binôme au semestre 5, avec STM32CubeMX et Keil. Les deux capteurs partagent le même bus I2C et chaque valeur du SCD30 est contrôlée par une somme CRC-8. Toutes les 10 secondes, la carte se réveille, mesure et émet une trame de 37 octets, assez courte pour respecter la limite d'émission de 1 % sur la bande des 434 MHz.",
      en: 'A semester 5 project done in a pair, using STM32CubeMX and Keil. Both sensors share one I2C bus, and every SCD30 value is checked with a CRC-8. Every 10 seconds the board wakes up, measures and sends a 37-byte frame, short enough to respect the 1% transmit limit on the 434 MHz band.',
    },
    kpis: [
      { value: '434 MHz', label: { fr: 'LoRa RFM95 (ETSI <1%)', en: 'RFM95 LoRa (<1% ETSI)' } },
      { value: '37 Octets', label: { fr: 'Trame binaire IEEE-754', en: 'IEEE-754 Binary Frame' } },
      { value: 'CRC-8', label: { fr: 'Contrôle des mesures de CO₂', en: 'CO₂ readings checked' } },
      { value: '10 s', label: { fr: 'Entre deux mesures', en: 'Between two readings' } },
    ],
    tags: ['STM32 Cortex-M0', 'Keil MDK-ARM', 'I2C BME280/SCD30', 'LoRa RFM95', 'MQTT Mosquitto', 'Node-RED'],
    tradeoffs: [
      {
        decision: {
          fr: 'Envoyer des nombres binaires (37 octets) plutôt que du texte, et endormir le STM32 entre deux mesures.',
          en: 'Send binary numbers (37 bytes) instead of text, and put the STM32 to sleep between readings.',
        },
        outcome: {
          fr: 'La radio émet moins longtemps et la carte consomme moins. Nous avons aussi comparé les modes Sleep et Standby pour estimer l’autonomie sur batterie.',
          en: 'The radio transmits for less time and the board uses less power. We also compared Sleep and Standby modes to estimate battery life.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Bus I2C1 partagé (100 kHz) + trame binaire LoRa 434 MHz.', en: 'Shared 100 kHz I2C1 bus + 434 MHz LoRa binary framing.' },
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
          spec: '434 MHz · ETSI <1%',
          inspector: {
            fr: 'Transmission radio longue portée vers la passerelle LoRa en respectant la réglementation duty-cycle.',
            en: 'Long-range 434 MHz radio transmission to the LoRa gateway within ETSI duty-cycle limits.',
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
      { src: '/media/station-meteo-lora.svg', caption: { fr: 'Architecture complète de la chaîne IoT STM32F042 / BME280+SCD30 / LoRa 434 MHz / MQTT Node-RED', en: 'Full IoT chain architecture: STM32F042 / BME280+SCD30 / 434 MHz LoRa / MQTT Node-RED' } },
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
      fr: "Un mini-robot de combat autonome de moins de 500 g : il cherche son adversaire aux ultrasons, le pousse hors du cercle et s'arrête à la ligne blanche grâce à des capteurs infrarouges.",
      en: 'An autonomous mini sumo robot weighing under 500 g: it looks for its opponent with ultrasound, pushes it out of the ring and stops at the white line using infrared sensors.',
    },
    context: {
      fr: "Projet de semestre 3 en équipe (notes : 14,75 et 14,42/20). Un ATmega328P lit trois télémètres HC-SR04 et commande deux moteurs par un pont en H DRV8833. Aux essais, un obstacle placé à 40 cm est vu à l'avant, à l'arrière et à gauche. L'autonomie calculée est de 65 minutes et le robot se coupe seul à 6,7 V pour la protéger.",
      en: 'A semester 3 team project (grades: 14.75 and 14.42/20). An ATmega328P reads three HC-SR04 rangefinders and drives two motors through a DRV8833 H-bridge. In tests, an obstacle at 40 cm is seen in front, behind and on the left. Calculated battery life is 65 minutes, and the robot shuts itself down at 6.7 V to protect it.',
    },
    kpis: [
      { value: '40 cm', label: { fr: 'Détection vérifiée', en: 'Detection checked' } },
      { value: '65 min', label: { fr: 'Autonomie calculée', en: 'Calculated battery life' } },
      { value: '< 500 g', label: { fr: 'Masse du robot', en: 'Robot weight' } },
      { value: '14,75/20', label: { fr: 'Note de conception', en: 'Design grade' } },
    ],
    tags: ['ATmega328P', 'KiCad Shield', 'Pont en H PWM', 'HC-SR04', 'CNY70', 'Grafcet'],
    tradeoffs: [
      {
        decision: {
          fr: 'Traiter la ligne blanche (capteurs CNY70) par interruption, avant la recherche de l’adversaire.',
          en: 'Handle the white line (CNY70 sensors) by interrupt, ahead of the search for the opponent.',
        },
        outcome: {
          fr: 'Le robot réagit au bord du cercle même quand il est en train de mesurer une distance.',
          en: 'The robot reacts to the edge of the ring even while it is measuring a distance.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Architecture puissance pont en H et capteurs environnement.', en: 'H-bridge power stage and sensor suite design.' },
        bullets: {
          fr: [
            'ATmega328P-PU, trois télémètres HC-SR04, capteurs de ligne CNY70 et pont en H DRV8833.',
            'Comportement décrit en Grafcet avant d’écrire le programme.',
          ],
          en: [
            'ATmega328P-PU, three HC-SR04 rangefinders, CNY70 line sensors and a DRV8833 H-bridge.',
            'Behaviour described as a Grafcet chart before writing the program.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Validation oscilloscope des signaux PWM et seuils infrarouges.', en: 'Oscilloscope PWM validation and IR threshold tuning.' },
        bullets: {
          fr: [
            'Commande des moteurs relevée à l’oscilloscope et seuils infrarouges réglés sur la piste.',
            'La balance était fausse de plusieurs centaines de grammes : l’écart a été trouvé avec un poids étalon, puis corrigé.',
          ],
          en: [
            'Motor drive signals checked on an oscilloscope, infrared thresholds tuned on the ring.',
            'The scale was off by several hundred grams: we found the error with a reference weight, then corrected it.',
          ],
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
            fr: 'Pont DRV8833 commandé en PWM, signaux vérifiés à l’oscilloscope.',
            en: 'DRV8833 bridge driven by PWM, signals checked on an oscilloscope.',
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
            fr: 'Deux roues motrices indépendantes et une lame frontale.',
            en: 'Two independently driven wheels and a front blade.',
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
      fr: "Ma première approche de la robotique. Le plus délicat n'était pas une carte ou un programme, mais de faire tenir ensemble la mécanique, l'électronique et le code de toute l'équipe.",
      en: "My first step into robotics. The hard part was not one board or one program, but making the whole team's mechanics, electronics and code fit together.",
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
    title: { fr: 'Kart à Hélice — Télécommande Infrarouge 38 kHz', en: 'Propeller Kart — 38 kHz Infrared Telemetry' },
    subtitle: { fr: 'SAE S2 (BUT1 GEII · EQ31) · Modulation IR, Puissance BC337 & PWM', en: 'BUT1 S2 Project (EQ31) · IR Modulation, BC337 Power & PWM' },
    pole: 'embedded-iot',
    origin: 'SAE',
    period: 'S2 · 2025',
    cover: '/media/kart-helice.webp',
    accentHex: '#D97706',
    modelKind: 'propeller-kart',
    stageLabel: 'IR 38 KHZ · BC337 POWER · 16.18/20',
    summary: {
      fr: "Un kart en bois découpé au laser, poussé par une hélice et piloté par télécommande infrarouge. J'ai conçu l'étage qui donne assez de puissance aux LED pour atteindre 10 mètres.",
      en: 'A laser-cut wooden kart pushed by a propeller and steered by infrared remote. I designed the stage that gives the LEDs enough power to reach 10 metres.',
    },
    context: {
      fr: "Projet de première année en équipe (conception 16,18/20, vérification 14,84/20). Chaque trame NEC porte 3 bits de vitesse et 5 bits de direction, sur une porteuse de 38 kHz. J'ai travaillé sur l'émission : un transistor BC337 fait passer plus de 200 mA en crête dans les LED. Les essais ont aussi montré des écarts : les trames partaient trop lentement, car la bibliothèque ajoutait déjà 108 ms entre deux envois, et la carte était un peu trop large.",
      en: 'A first-year team project (design 16.18/20, verification 14.84/20). Each NEC frame carries 3 speed bits and 5 steering bits on a 38 kHz carrier. I worked on the transmitter: a BC337 transistor drives peaks of over 200 mA through the LEDs. Testing also showed gaps: frames went out too slowly, because the library already added 108 ms between two of them, and the board was slightly too wide.',
    },
    kpis: [
      { value: '16,18/20', label: { fr: 'Note de conception', en: 'Design grade' } },
      { value: '38 kHz', label: { fr: 'Porteuse infrarouge (NEC)', en: 'Infrared carrier (NEC)' } },
      { value: '10 m', label: { fr: 'Réception vérifiée', en: 'Reception checked' } },
      { value: '> 200 mA', label: { fr: 'Courant crête par LED', en: 'Peak current per LED' } },
    ],
    tags: ['ATmega328P', 'Infrarouge 38 kHz', 'Transistor BC337', 'PWM', 'Proteus PCB'],
    tradeoffs: [
      {
        decision: {
          fr: 'Amplifier le courant des LED avec un transistor BC337.',
          en: 'Boost the LED current with a BC337 transistor.',
        },
        outcome: {
          fr: 'La télécommande est reçue à 10 m et le transistor reste dans ses limites (0,81 W au plus).',
          en: 'The remote is received at 10 m and the transistor stays within its limits (0.81 W at most).',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Étage de puissance d’émission IR 38 kHz et codage trames.', en: '38 kHz IR power emission stage and command encoding.' },
        bullets: {
          fr: ['Dimensionnement de l’étage transistor BC337 et génération porteuse PWM 38 kHz.'],
          en: ['Sized BC337 power stage and generated 38 kHz carrier PWM modulation.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Robustesse thermique (0,81 W max) et temporelle à l’oscilloscope.', en: 'Thermal (0.81 W max) and oscilloscope timing verification.' },
        bullets: {
          fr: [
            'Courants, tensions et trames relevés à l’oscilloscope, réception vérifiée à 10 mètres.',
            'Écart de cadence trouvé (440 ms au lieu de 333 ms), cause identifiée et délai corrigé dans le programme.',
          ],
          en: [
            'Currents, voltages and frames measured on an oscilloscope, reception checked at 10 metres.',
            'Timing gap found (440 ms instead of 333 ms), cause identified and delay corrected in the program.',
          ],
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
          spec: 'Porteuse PWM 38 kHz',
          inspector: {
            fr: 'Numérise les joysticks de direction/gaz et encode les commandes en trames NEC modulées sur porteuse 38 kHz.',
            en: 'Samples steering/throttle controls and encodes NEC frames modulated onto a 38 kHz PWM carrier.',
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
            fr: 'Transistor NPN BC337 : 0,81 W au plus, plus de 200 mA en crête dans chaque LED.',
            en: 'BC337 NPN transistor: 0.81 W at most, over 200 mA peak in each LED.',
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
            fr: 'Le récepteur ne garde que la porteuse de 38 kHz, ce qui écarte la lumière du soleil et des lampes.',
            en: 'The receiver keeps only the 38 kHz carrier, which rejects sunlight and lamps.',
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
        { from: 'remote', to: 'tx', label: 'NEC 38 kHz' },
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
      fr: "Mon premier projet avec plusieurs sous-équipes. J'ai compris qu'une interface mal définie entre deux groupes coûte plus de temps qu'un circuit difficile.",
      en: 'My first project with several sub-teams. I learned that a poorly defined interface between two groups costs more time than a difficult circuit.',
    },
  },
  {
    slug: 'iot-enphase-gpu',
    title: { fr: 'Régler un GPU sur la production solaire', en: 'Matching a GPU to solar output' },
    subtitle: { fr: 'Projet personnel · Passerelle Enphase, Python et profils de puissance', en: 'Personal project · Enphase gateway, Python and power profiles' },
    pole: 'embedded-iot',
    origin: 'PERSO',
    period: 'Déc. 2025',
    cover: '/media/iot-enphase.webp',
    accentHex: '#D97706',
    modelKind: 'solar-gpu',
    stageLabel: 'ENPHASE API · PYTHON · GPU POWER PROFILES',
    summary: {
      fr: "Un script Python lit la production des panneaux solaires de la maison et choisit le profil de puissance de la carte graphique, pour qu'elle consomme d'abord l'électricité en trop.",
      en: "A Python script reads the output of the home's solar panels and picks the graphics card's power profile, so that it uses surplus electricity first.",
    },
    context: {
      fr: "L'idée de départ : consommer moins d'énergie, sauf quand elle est gratuite. Le script interroge la passerelle Enphase sur le réseau local, calcule le surplus en tenant compte de ce que le GPU consomme déjà, garde une marge, puis lance la commande associée au palier. Tout se règle dans un fichier : seuils en watts, marge, intervalle et commandes MSI Afterburner. Prochaine étape : passer au profil minimal quand la passerelle ne répond plus ; pour l'instant, le script garde le dernier palier.",
      en: 'The starting idea: use less energy, except when it is free. The script queries the Enphase gateway on the local network, works out the surplus while accounting for what the GPU already draws, keeps a margin, then runs the command tied to that level. Everything is set in one file: watt thresholds, margin, interval and MSI Afterburner commands. Next step: drop to the lowest profile when the gateway stops responding; for now, the script keeps the last level.',
    },
    kpis: [
      { value: '0 kWh', label: { fr: 'Achat au réseau visé', en: 'Grid purchase target' } },
      { value: 'API locale', label: { fr: 'Passerelle Enphase Envoy', en: 'Enphase Envoy gateway' } },
      { value: 'Paliers', label: { fr: 'Seuils en watts réglables', en: 'Adjustable watt levels' } },
      { value: '1 fichier', label: { fr: 'Pour toute la configuration', en: 'For the whole configuration' } },
    ],
    tags: ['IoT', 'Python', 'API REST Enphase', 'Hardware Control', 'Green IT'],
    tradeoffs: [
      {
        decision: {
          fr: 'Tenir compte de la consommation estimée du palier en cours avant de calculer le surplus.',
          en: 'Add back the estimated draw of the current level before computing the surplus.',
        },
        outcome: {
          fr: 'Sans cela, le script croirait que le soleil a baissé dès qu’il allume le GPU, et l’éteindrait aussitôt.',
          en: 'Without it, the script would think the sun had faded as soon as it turned the GPU up, and turn it straight back down.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Cahier des charges, lecture de la passerelle et choix du palier.', en: 'Requirements, gateway reading and level selection.' },
        bullets: {
          fr: [
            'Cahier des charges rédigé avant le code (disponible dans les documents).',
            'Commande libre par palier : profil MSI Afterburner, prise connectée ou tout autre script.',
          ],
          en: [
            'Requirements written before the code (available in the documents).',
            'Any command per level: an MSI Afterburner profile, a smart plug or another script.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Suivi du surplus et des changements de palier.', en: 'Tracking surplus and level changes.' },
        bullets: {
          fr: [
            'Chaque passage affiche l’export, la charge estimée et la puissance disponible, pour vérifier les décisions.',
          ],
          en: [
            'Each pass prints export, estimated load and available power, so decisions can be checked.',
          ],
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
          title: { fr: 'Choix du palier', en: 'Level selection' },
          spec: 'Surplus + charge − marge',
          inspector: {
            fr: 'Calcule la puissance disponible, puis cherche le palier correspondant dans le fichier de configuration.',
            en: 'Works out the available power, then finds the matching level in the configuration file.',
          },
          layer: 'software',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'smi',
          eyebrow: 'PILOTAGE BAS NIVEAU',
          title: { fr: 'MSI Afterburner', en: 'MSI Afterburner' },
          spec: 'Profils de puissance',
          inspector: {
            fr: 'Lance le profil Afterburner associé au palier, en ligne de commande.',
            en: 'Runs the Afterburner profile tied to the level from the command line.',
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
            fr: 'La carte tourne plus vite quand les panneaux produisent trop, et ralentit quand le surplus baisse.',
            en: 'The card runs faster when the panels overproduce, and slows down as the surplus drops.',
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
      fr: "Mon premier logiciel utile au quotidien, écrit à partir d'un vrai cahier des charges. Il m'a appris à me méfier d'une boucle qui se mesure elle-même.",
      en: 'My first piece of software for everyday use, written from real requirements. It taught me to be wary of a loop that measures its own effect.',
    },
    documents: [
      { title: 'DDC — Cahier des Charges Enphase', url: '/docs/enphase/DDC_Optimisation_Enphase.pdf', kind: 'PDF' },
    ],
  },
];

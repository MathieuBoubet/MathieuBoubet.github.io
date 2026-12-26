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
    stageLabel: { fr: 'Le coffret de la piscine', en: 'The pool cabinet' },
    summary: {
      fr: "Un ESP32 surveille le bac tampon d'une piscine, ouvre l'arrivée d'eau quand le niveau descend sous 30 % et la ferme à 85 %. Il protège aussi la pompe, prévient par e-mail et se met à jour par Wi-Fi.",
      en: "An ESP32 watches a pool's buffer tank, opens the water supply when the level drops below 30% and closes it at 85%. It also protects the pump, sends e-mail alerts and updates over Wi-Fi.",
    },
    context: {
      fr: "Quand le bac tampon d'une piscine se vide, il faut rouvrir l'eau, puis penser à la refermer. AquaStat s'en charge tout seul. J'ai tout construit, du coffret électrique 230 V / 24 V au firmware C++ et à la page web embarquée. Le système tourne sur une vraie installation, et c'est elle qui m'a le plus appris : à l'arrêt de la pompe, la sonde tombait par moments à 4 %. J'ai donc remplacé la moyenne des premières versions par une médiane, qui ignore une mesure aberrante. Même prudence pour la vanne, qui ne dépend plus d'une simple minuterie : si le niveau ne monte pas d'au moins 2 cm en 15 minutes, l'eau est coupée.",
      en: 'When a pool’s buffer tank runs low, someone has to turn the water on, then remember to turn it off. AquaStat takes care of it by itself. I built all of it, from the 230 V / 24 V cabinet to the C++ firmware and the embedded web page. It runs on a real installation, and that is what taught me the most: when the pump stopped, the probe would sometimes drop to 4%. So I replaced the averaging of the early versions with a median, which ignores a single bad reading. The valve is treated with the same caution and no longer depends on a simple timer: if the level does not rise by at least 2 cm in 15 minutes, the water is cut off.',
    },
    kpis: [
      { value: '4–20 mA', label: { fr: 'Sonde de niveau immergée', en: 'Submerged level probe' } },
      { value: { fr: '3 mesures', en: '3 readings' }, label: { fr: 'Médiane sur 15 min', en: 'Median over 15 min' } },
      { value: '2 cm / 15 min', label: { fr: 'Montée exigée, vanne ouverte', en: 'Rise required while filling' } },
      { value: '4 500 L', label: { fr: 'Limite par jour, contre les fuites', en: 'Daily limit, against leaks' } },
    ],
    tags: ['ESP32', { fr: 'Boucle 4–20 mA', en: '4–20 mA loop' }, { fr: 'Page web embarquée', en: 'Built-in web page' }, 'LittleFS', { fr: 'Mise à jour Wi-Fi', en: 'Wi-Fi updates' }, { fr: 'Coffret IP67', en: 'IP67 cabinet' }],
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
          fr: 'Une mesure fausse isolée ne déclenche rien. Si l’eau ne monte pas, parce que l’arrivée est fermée ou que la sonde est bloquée, la vanne se ferme pendant une heure. Au troisième échec, tout s’arrête jusqu’à ce que quelqu’un intervienne.',
          en: 'A single wrong reading triggers nothing. If the water does not rise, because the supply is closed or the probe is stuck, the valve shuts for an hour. After the third failure, everything stops until someone steps in.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'J’ai conçu le coffret électrique et les règles de sécurité.', en: 'I designed the electrical cabinet and the safety rules.' },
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
        summary: { fr: 'J’ai écrit le firmware C++, la page web et la mise à jour sans fil.', en: 'I wrote the C++ firmware, the web page and the wireless updates.' },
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
      subtitle: { fr: 'DE LA SONDE À LA VANNE', en: 'FROM THE PROBE TO THE VALVE' },
      nodes: [
        {
          id: 'probe',
          eyebrow: { fr: 'CAPTEUR', en: 'SENSOR' },
          title: { fr: 'Sonde TL-136', en: 'TL-136 probe' },
          spec: '4–20 mA · 24 V DC',
          inspector: {
            fr: 'Plongée dans l’eau, elle mesure de 0 à 1 m et transmet le niveau sous forme de courant.',
            en: 'Sitting in the water, it measures from 0 to 1 m and sends the level as a current.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'hw685',
          eyebrow: 'CONVERSION',
          title: { fr: 'Module HW-685', en: 'HW-685 module' },
          spec: { fr: '0 à 3,3 V', en: '0 to 3.3 V' },
          inspector: {
            fr: 'Il convertit le courant en tension. Je l’ai étalonné sur place : 3,85 mA hors d’eau, 11,19 mA à 1 m.',
            en: 'It turns the current into a voltage. I calibrated it on site: 3.85 mA out of water, 11.19 mA at 1 m.',
          },
          layer: 'safety',
          x: 208,
          y: 55,
          w: 158,
        },
        {
          id: 'esp32',
          eyebrow: { fr: 'CERVEAU', en: 'BRAIN' },
          title: { fr: 'ESP32', en: 'ESP32' },
          spec: { fr: 'Médiane sur 3 mesures', en: 'Median of 3 readings' },
          inspector: {
            fr: 'Il mesure toutes les 5 min, prend la médiane de 3 valeurs, décide du remplissage et affiche la page web.',
            en: 'It measures every 5 min, takes the median of 3 values, decides when to fill and serves the web page.',
          },
          layer: 'firmware',
          x: 396,
          y: 55,
          w: 162,
        },
        {
          id: 'valve',
          eyebrow: { fr: 'PUISSANCE 230 V', en: '230 V POWER' },
          title: { fr: 'Relais et vanne', en: 'Relay and valve' },
          spec: { fr: '2 cm en 15 min', en: '2 cm in 15 min' },
          inspector: {
            fr: 'La vanne est fermée au repos : une coupure de courant arrête l’eau. Un différentiel de 30 mA protège l’ensemble.',
            en: 'The valve is closed at rest, so a power cut stops the water. A 30 mA residual-current breaker protects the whole installation.',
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
        { from: 'esp32', to: 'valve', label: { fr: 'Ordre', en: 'Command' }, tone: 'copper' },
      ],
    },
    simulator: 'aquastat-filter',
    gallery: [
      { src: '/media/aquastat-cabinet.svg', caption: { fr: 'Le plan du coffret IP67 (première version, juillet 2026)', en: 'The IP67 cabinet layout (first version, July 2026)' } },
      { src: '/media/aquastat-wiring.svg', caption: { fr: 'Schéma électrique de la première version (juillet 2026) : boucle 4–20 mA, relais et vanne 230 V', en: 'Wiring diagram of the first version (July 2026): 4–20 mA loop, relay and 230 V valve' } },
    ],
  },
  {
    slug: 'station-meteo-stm32-lora',
    title: { fr: 'Une station météo et CO₂ sans fil', en: 'A wireless weather and CO₂ station' },
    subtitle: { fr: 'Projet de BUT3, en binôme · STM32, radio LoRa et Node-RED', en: 'Third-year project, in a pair · STM32, LoRa radio and Node-RED' },
    pole: 'embedded-iot',
    origin: 'SAE',
    period: 'Nov 2026',
    cover: '/media/station-meteo-lora.svg',
    team: {
      fr: 'deux étudiants.',
      en: 'two students.',
    },
    accentHex: '#10B981',
    modelKind: 'iot-lora',
    stageLabel: { fr: 'La station météo', en: 'The weather station' },
    summary: {
      fr: 'Une station qui mesure température, humidité, pression et CO₂, puis envoie le tout par radio LoRa vers un tableau de bord Node-RED. Elle est construite autour d’un STM32 programmé en C.',
      en: 'A station that measures temperature, humidity, pressure and CO₂, then sends everything over LoRa radio to a Node-RED dashboard. It is built around an STM32 programmed in C.',
    },
    context: {
      fr: "Cette station relève la température, l'humidité, la pression et le CO₂, puis envoie le tout sans fil vers un tableau de bord. Nous l'avons réalisée en binôme au semestre 5, avec STM32CubeMX et Keil. Toutes les 10 secondes, la carte se réveille, interroge ses deux capteurs, émet un message radio et se rendort. Comme une mesure peut arriver abîmée, chaque valeur du SCD30, le capteur de CO₂, est contrôlée par une somme CRC-8. Les messages tiennent en 37 octets, ce qui les garde sous la limite d'émission de 1 % du temps sur la bande des 434 MHz.",
      en: 'This station reads temperature, humidity, pressure and CO₂, then sends everything wirelessly to a dashboard. We built it in a pair in semester 5, using STM32CubeMX and Keil. Every 10 seconds the board wakes up, reads its two sensors, sends a radio message and goes back to sleep. Since a reading can arrive corrupted, every value from the SCD30, the CO₂ sensor, is checked with a CRC-8. The messages fit in 37 bytes, which keeps them within the 1% transmit-time limit on the 434 MHz band.',
    },
    kpis: [
      { value: '434 MHz', label: { fr: 'Radio LoRa, < 1 % du temps', en: 'LoRa radio, < 1% of the time' } },
      { value: { fr: '37 octets', en: '37 bytes' }, label: { fr: 'Par envoi radio', en: 'Per radio message' } },
      { value: 'CRC-8', label: { fr: 'Contrôle des mesures de CO₂', en: 'CO₂ readings checked' } },
      { value: '10 s', label: { fr: 'Entre deux mesures', en: 'Between two readings' } },
    ],
    tags: ['STM32', 'Keil', { fr: 'BME280 et SCD30', en: 'BME280 and SCD30' }, 'LoRa RFM95', 'MQTT', 'Node-RED'],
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
        summary: { fr: 'Deux capteurs sur le même bus, et une trame radio courte.', en: 'Two sensors on the same bus, and a short radio frame.' },
        bullets: {
          fr: [
            'Le BME280 (0x77) et le SCD30 (0x61) partagent le bus I2C ; chaque valeur de CO₂ est contrôlée par un CRC-8.',
            'Nous avons comparé la consommation en mode Sleep et en mode Standby.',
          ],
          en: [
            'The BME280 (0x77) and the SCD30 (0x61) share the I2C bus; every CO₂ value is checked with a CRC-8.',
            'We compared power use in Sleep and Standby modes.',
          ],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Toute la chaîne, du capteur au tableau de bord.', en: 'The whole chain, from sensor to dashboard.' },
        bullets: {
          fr: [
            'Les trames arrivent par MQTT, puis Node-RED les décode et trace les courbes en direct.',
          ],
          en: [
            'Frames arrive over MQTT, then Node-RED decodes them and plots the curves live.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DU CAPTEUR AU TABLEAU DE BORD', en: 'FROM THE SENSOR TO THE DASHBOARD' },
      nodes: [
        {
          id: 'sensors',
          eyebrow: { fr: 'CAPTEURS', en: 'SENSORS' },
          title: { fr: 'BME280 et SCD30', en: 'BME280 and SCD30' },
          spec: { fr: 'Bus I2C, CRC-8', en: 'I2C bus, CRC-8' },
          inspector: {
            fr: 'Le premier mesure température, pression et humidité. Le second mesure le CO₂ par infrarouge.',
            en: 'The first measures temperature, pressure and humidity. The second measures CO₂ with infrared light.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 162,
        },
        {
          id: 'stm32',
          eyebrow: { fr: 'MICROCONTRÔLEUR', en: 'MICROCONTROLLER' },
          title: { fr: 'NUCLEO-F042K6', en: 'NUCLEO-F042K6' },
          spec: { fr: 'Réveil toutes les 10 s', en: 'Wakes every 10 s' },
          inspector: {
            fr: 'Programmé en C, il range les mesures dans 37 octets, les envoie, puis se rendort.',
            en: 'Programmed in C, it packs the readings into 37 bytes, sends them, then goes back to sleep.',
          },
          layer: 'firmware',
          x: 212,
          y: 55,
          w: 162,
        },
        {
          id: 'lora',
          eyebrow: 'RADIO',
          title: { fr: 'Radio LoRa RFM95', en: 'RFM95 LoRa radio' },
          spec: '434 MHz',
          inspector: {
            fr: 'Elle envoie la trame à la passerelle, sans dépasser le temps d’émission autorisé.',
            en: 'It sends the frame to the gateway, without exceeding the permitted transmit time.',
          },
          layer: 'rf',
          x: 404,
          y: 55,
          w: 162,
        },
        {
          id: 'nodered',
          eyebrow: { fr: 'AFFICHAGE', en: 'DISPLAY' },
          title: { fr: 'MQTT et Node-RED', en: 'MQTT and Node-RED' },
          spec: { fr: 'Tableau de bord', en: 'Dashboard' },
          inspector: {
            fr: 'Mosquitto reçoit les trames. Node-RED les décode et affiche le tableau de bord en direct.',
            en: 'Mosquitto receives the frames. Node-RED decodes them and shows the live dashboard.',
          },
          layer: 'software',
          x: 595,
          y: 55,
          w: 145,
        },
      ],
      edges: [
        { from: 'sensors', to: 'stm32', label: 'I2C' },
        { from: 'stm32', to: 'lora', label: { fr: '37 octets', en: '37 bytes' } },
        { from: 'lora', to: 'nodered', label: '434 MHz', tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/station-meteo-lora.svg', caption: { fr: 'Toute la chaîne : capteurs, STM32, radio LoRa à 434 MHz, puis MQTT et Node-RED', en: 'The whole chain: sensors, STM32, 434 MHz LoRa radio, then MQTT and Node-RED' } },
    ],
  },
  {
    slug: 'robot-sumo',
    title: { fr: 'Un robot sumo autonome', en: 'An autonomous sumo robot' },
    subtitle: { fr: 'Projet d’équipe de BUT2 · Arduino Uno et carte d’extension KiCad', en: 'Second-year team project · Arduino Uno and KiCad expansion board' },
    pole: 'embedded-iot',
    origin: 'SAE',
    period: 'S3 · 2025–2026',
    isFlagship: true,
    cover: '/media/sumo-essai-banc.webp',
    team: {
      fr: 'cinq étudiants.',
      en: 'five students.',
    },
    accentHex: '#10B981',
    modelKind: 'robotics',
    stageLabel: { fr: 'Le robot sumo', en: 'The sumo robot' },
    summary: {
      fr: "Un mini-robot de combat autonome de moins de 500 g : il cherche son adversaire aux ultrasons, le pousse hors du cercle et s'arrête à la ligne blanche grâce à des capteurs infrarouges.",
      en: 'An autonomous mini sumo robot weighing under 500 g: it looks for its opponent with ultrasound, pushes it out of the ring and stops at the white line using infrared sensors.',
    },
    context: {
      fr: "Dans un combat de robots sumo, il faut pousser l'adversaire hors du cercle sans en sortir soi-même. Au semestre 3, notre équipe a conçu un robot qui s'en charge seul (notes : 14,75 et 14,42/20). Une carte Arduino Uno, sur laquelle se branche la carte d'extension que nous avons dessinée, lit trois télémètres à ultrasons HC-SR04 et commande deux moteurs par un pont en H DRV8833. Aux essais, il voit un obstacle placé à 40 cm devant lui, derrière lui ou à sa gauche. L'autonomie calculée est de 65 minutes, et le robot se coupe seul à 6,7 V pour protéger sa batterie.",
      en: 'In a robot sumo match, you have to push the opponent out of the ring without leaving it yourself. In semester 3, our team designed a robot that does this on its own (grades: 14.75 and 14.42/20). An Arduino Uno, with the expansion board we designed plugged on top, reads three HC-SR04 ultrasonic rangefinders and drives two motors through a DRV8833 H-bridge. In tests, it sees an obstacle 40 cm away in front, behind or to its left. Calculated battery life is 65 minutes, and the robot shuts itself down at 6.7 V to protect its battery.',
    },
    kpis: [
      { value: '40 cm', label: { fr: 'Détection vérifiée', en: 'Detection checked' } },
      { value: '65 min', label: { fr: 'Autonomie calculée', en: 'Calculated battery life' } },
      { value: '< 500 g', label: { fr: 'Masse du robot', en: 'Robot weight' } },
      { value: '14,75/20', label: { fr: 'Note de conception', en: 'Design grade' } },
    ],
    tags: ['Arduino Uno', 'KiCad', { fr: 'Pont en H', en: 'H-bridge' }, 'HC-SR04', 'CNY70', 'Grafcet'],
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
        summary: { fr: 'Choisir les capteurs et l’étage de puissance.', en: 'Choosing the sensors and the power stage.' },
        bullets: {
          fr: [
            'Une Arduino Uno (ATmega328P-PU), trois télémètres HC-SR04, des capteurs de ligne CNY70 et un pont en H DRV8833.',
            'Nous avons décrit le comportement en Grafcet avant d’écrire le programme.',
          ],
          en: [
            'An Arduino Uno (ATmega328P-PU), three HC-SR04 rangefinders, CNY70 line sensors and a DRV8833 H-bridge.',
            'We described the behaviour as a Grafcet chart before writing the program.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Contrôler les moteurs et régler les capteurs.', en: 'Checking the motors and tuning the sensors.' },
        bullets: {
          fr: [
            'Les signaux des moteurs sont relevés à l’oscilloscope, et les seuils infrarouges réglés sur la piste.',
            'La balance était fausse de plusieurs centaines de grammes : nous l’avons vu avec un poids étalon, puis corrigé.',
          ],
          en: [
            'Motor signals are checked on an oscilloscope, and infrared thresholds tuned on the ring.',
            'The scale was off by several hundred grams: we found out with a reference weight, then corrected it.',
          ],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Souder la carte et monter le robot.', en: 'Soldering the board and building the robot.' },
        bullets: {
          fr: [
            'La carte d’extension est fabriquée et soudée, puis les moteurs et les capteurs montés sur le châssis.',
          ],
          en: [
            'The expansion board is made and soldered, then the motors and sensors mounted on the chassis.',
          ],
        },
      },
      {
        key: 'maintenir',
        summary: { fr: 'Garder le robot en état entre deux combats.', en: 'Keeping the robot in shape between fights.' },
        bullets: {
          fr: [
            'Capteurs CNY70 nettoyés et recalibrés, structure vérifiée après chaque choc.',
          ],
          en: [
            'CNY70 sensors cleaned and recalibrated, structure checked after each impact.',
          ],
        },
      },
    ],
    gallery: [
      { src: '/media/sumo-essai-banc.webp', caption: { fr: 'Le châssis du robot sur la paillasse, pendant la mesure de consommation du pont en H sous 7,4 V', en: 'The robot’s chassis on the bench, while measuring the H-bridge’s current draw at 7.4 V' } },
      { src: '/media/sumo-real-1.webp', caption: { fr: 'Mesure à l’oscilloscope : à 6,8 V, la borne SLEEP est active et les moteurs tournent', en: 'Oscilloscope check: at 6.8 V, the SLEEP pin is on and the motors run' } },
      { src: '/media/sumo-real-2.webp', caption: { fr: 'La même mesure à 6,7 V : la borne SLEEP passe à zéro et coupe les moteurs', en: 'The same check at 6.7 V: the SLEEP pin drops to zero and cuts the motors' } },
      { src: '/media/sumo-cad-iso.webp', caption: { fr: 'Le robot modélisé en 3D', en: 'The robot modelled in 3D' } },
      { src: '/media/sumo-verif-ir.webp', caption: { fr: 'Essai du départ : le robot attend le signal de la télécommande infrarouge', en: 'Start test: the robot waits for the infrared remote’s signal' } },
      { src: '/media/sumo-grafcet.webp', caption: { fr: 'L’organigramme de la stratégie du robot', en: 'The flowchart of the robot’s strategy' } },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DES CAPTEURS AUX ROUES', en: 'FROM THE SENSORS TO THE WHEELS' },
      nodes: [
        {
          id: 'sensors',
          eyebrow: { fr: 'VOIR', en: 'SEE' },
          title: { fr: 'HC-SR04 et CNY70', en: 'HC-SR04 and CNY70' },
          spec: { fr: 'Ultrasons et infrarouge', en: 'Ultrasound and infrared' },
          inspector: {
            fr: 'Les ultrasons repèrent l’adversaire. Les capteurs de ligne passent avant tout le reste : ils signalent le bord blanc du cercle.',
            en: 'Ultrasound spots the opponent. The line sensors come before everything else: they flag the white edge of the ring.',
          },
          layer: 'hardware',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'mcu',
          eyebrow: { fr: 'DÉCIDER', en: 'DECIDE' },
          title: { fr: 'Arduino Uno', en: 'Arduino Uno' },
          spec: 'ATmega328P-PU',
          inspector: {
            fr: 'Il décide : chercher, charger ou s’éloigner du bord. Les capteurs et les moteurs s’y raccordent par la carte d’extension que nous avons dessinée sous KiCad.',
            en: 'It decides whether to search, charge or back away from the edge. Sensors and motors connect to it through the expansion board we designed in KiCad.',
          },
          layer: 'firmware',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'hbridge',
          eyebrow: { fr: 'COMMANDER', en: 'DRIVE' },
          title: { fr: 'Pont en H', en: 'H-bridge' },
          spec: { fr: 'Sens et vitesse', en: 'Direction and speed' },
          inspector: {
            fr: 'Le DRV8833 dose la puissance des moteurs. Ses signaux ont été vérifiés à l’oscilloscope.',
            en: 'The DRV8833 controls how much power the motors get. Its signals were checked on an oscilloscope.',
          },
          layer: 'safety',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'motors',
          eyebrow: { fr: 'POUSSER', en: 'PUSH' },
          title: { fr: 'Moteurs et lame', en: 'Motors and blade' },
          spec: { fr: '2 roues motrices', en: '2 driven wheels' },
          inspector: {
            fr: 'Les deux roues motrices sont indépendantes, et une lame à l’avant sert à pousser.',
            en: 'The two driven wheels are independent, and a blade at the front does the pushing.',
          },
          layer: 'rf',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'sensors', to: 'mcu', label: { fr: 'Alerte', en: 'Alert' } },
        { from: 'mcu', to: 'hbridge', label: { fr: 'Sens', en: 'Direction' }, tone: 'copper' },
        { from: 'hbridge', to: 'motors', label: { fr: 'Puissance', en: 'Power' }, tone: 'copper' },
      ],
    },
    reflection: {
      fr: 'Le plus délicat n’était ni une carte ni un programme : il fallait faire tenir ensemble la mécanique, l’électronique et le code de toute l’équipe.',
      en: 'The hard part was neither a board nor a program: we had to make the whole team’s mechanics, electronics and code fit together.',
    },
    documents: [
      { title: { fr: 'Cahier des charges', en: 'Specification (in French)' }, url: '/docs/robot_sumo/CDC_EQ13.pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de conception', en: 'Design file (in French)' }, url: '/docs/robot_sumo/B1_DDC_EQ13_V1.docx.pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de vérification', en: 'Test file (in French)' }, url: '/docs/robot_sumo/DDV_EQ13.docx.pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de fabrication', en: 'Manufacturing file (in French)' }, url: '/docs/robot_sumo/B2_DDF_EQ13.docx.pdf', kind: 'PDF' },
    ],
  },
  {
    slug: 'kart-helice',
    title: { fr: 'Un kart à hélice piloté par infrarouge', en: 'A propeller kart steered by infrared' },
    subtitle: { fr: 'Projet d’équipe de BUT1 · Télécommande à 38 kHz', en: 'First-year team project · 38 kHz remote control' },
    pole: 'embedded-iot',
    origin: 'SAE',
    period: 'S2 · 2025',
    cover: '/media/kart-helice.webp',
    myPart: {
      fr: 'l’étage qui alimente les LED infrarouges, dans une équipe de six étudiants.',
      en: 'the stage that powers the infrared LEDs, in a team of six students.',
    },
    accentHex: '#D97706',
    modelKind: 'propeller-kart',
    stageLabel: { fr: 'Le kart à hélice', en: 'The propeller kart' },
    summary: {
      fr: "Un kart en bois découpé au laser, poussé par une hélice et piloté par télécommande infrarouge. J'ai travaillé sur l'étage qui alimente ses LED, conçu pour viser une portée de 10 mètres.",
      en: 'A laser-cut wooden kart pushed by a propeller and steered by infrared remote. I worked on the stage that powers its LEDs, designed for a target range of 10 metres.',
    },
    context: {
      fr: "Ce kart en bois, construit en équipe pendant la première année, avance grâce à une hélice et se pilote par télécommande infrarouge. J'ai travaillé sur l'émission : pour viser une portée de 10 mètres, la télécommande fait passer plus de 200 mA en crête dans ses LED, à l'aide d'un transistor BC337. Chaque trame NEC porte 3 bits de vitesse et 5 bits de direction, sur une porteuse de 38 kHz. Les essais ont montré deux écarts : les trames partaient trop lentement, car la bibliothèque ajoutait déjà 108 ms entre deux envois, et la largeur de la carte était hors tolérance. Le projet a été noté 16,18/20 en conception et 14,84/20 en vérification.",
      en: 'This wooden kart, built as a team in first year, is pushed by a propeller and steered by infrared remote. I worked on the transmitter: to aim for a 10-metre range, the remote drives peaks of over 200 mA through its LEDs, using a BC337 transistor. Each NEC frame carries 3 speed bits and 5 steering bits on a 38 kHz carrier. Testing turned up two deviations from the plan: frames went out too slowly, because the library already added 108 ms between two of them, and the width of the board was out of tolerance. The project was graded 16.18/20 for design and 14.84/20 for verification.',
    },
    kpis: [
      { value: '16,18/20', label: { fr: 'Note de conception', en: 'Design grade' } },
      { value: '38 kHz', label: { fr: 'Porteuse infrarouge (NEC)', en: 'Infrared carrier (NEC)' } },
      { value: '10 m', label: { fr: 'Portée visée', en: 'Target range' } },
      { value: '> 200 mA', label: { fr: 'Courant crête par LED', en: 'Peak current per LED' } },
    ],
    tags: ['ATmega328P', { fr: 'Infrarouge 38 kHz', en: '38 kHz infrared' }, { fr: 'Transistor BC337', en: 'BC337 transistor' }, 'PWM', 'Proteus'],
    tradeoffs: [
      {
        decision: {
          fr: 'Amplifier le courant des LED avec un transistor BC337.',
          en: 'Boost the LED current with a BC337 transistor.',
        },
        outcome: {
          fr: 'Les LED reçoivent le courant demandé pour viser 10 m, et le transistor reste dans ses limites (0,81 W au plus).',
          en: 'The LEDs get the current required to aim for 10 m, and the transistor stays within its limits (0.81 W at most).',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'J’ai travaillé sur l’étage qui alimente les LED infrarouges.', en: 'I worked on the stage that powers the infrared LEDs.' },
        bullets: {
          fr: [
            'Choix des composants autour du transistor BC337, et porteuse à 38 kHz générée par le microcontrôleur.',
          ],
          en: [
            'Component values worked out around the BC337 transistor, and a 38 kHz carrier generated by the microcontroller.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Vérifier que le transistor ne chauffe pas trop et que les trames partent au bon rythme.', en: 'Checking that the transistor does not overheat and that frames go out at the right pace.' },
        bullets: {
          fr: [
            'Courants, tensions et trames relevés à l’oscilloscope.',
            'Les trames partaient toutes les 440 ms au lieu de 333 ms : cause trouvée, délai corrigé dans le programme.',
          ],
          en: [
            'Currents, voltages and frames measured on an oscilloscope.',
            'Frames went out every 440 ms instead of 333 ms: cause found, delay corrected in the program.',
          ],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DE LA TÉLÉCOMMANDE À L’HÉLICE', en: 'FROM THE REMOTE TO THE PROPELLER' },
      nodes: [
        {
          id: 'remote',
          eyebrow: { fr: 'TÉLÉCOMMANDE', en: 'REMOTE' },
          title: { fr: 'ATmega328P', en: 'ATmega328P' },
          spec: { fr: 'Porteuse de 38 kHz', en: '38 kHz carrier' },
          inspector: {
            fr: 'Il lit les joysticks et code les ordres en trames NEC, sur une porteuse de 38 kHz.',
            en: 'It reads the joysticks and encodes the orders as NEC frames, on a 38 kHz carrier.',
          },
          layer: 'firmware',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'tx',
          eyebrow: { fr: 'ÉMISSION', en: 'TRANSMITTER' },
          title: { fr: 'BC337 et LED', en: 'BC337 and LEDs' },
          spec: { fr: 'Vise 10 m', en: '10 m target' },
          inspector: {
            fr: 'Le transistor fait passer plus de 200 mA en crête dans chaque LED, sans dépasser 0,81 W.',
            en: 'The transistor drives peaks of over 200 mA through each LED, without exceeding 0.81 W.',
          },
          layer: 'rf',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'rx',
          eyebrow: { fr: 'RÉCEPTION', en: 'RECEIVER' },
          title: { fr: 'Récepteur infrarouge', en: 'Infrared receiver' },
          spec: { fr: 'Écarte la lumière', en: 'Rejects ambient light' },
          inspector: {
            fr: 'Il ne garde que la porteuse de 38 kHz, ce qui écarte la lumière du soleil et des lampes.',
            en: 'It keeps only the 38 kHz carrier, which rejects sunlight and lamps.',
          },
          layer: 'hardware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'act',
          eyebrow: { fr: 'MOTEURS', en: 'MOTORS' },
          title: { fr: 'Hélice et direction', en: 'Propeller and steering' },
          spec: { fr: 'Direction et poussée', en: 'Steering and thrust' },
          inspector: {
            fr: 'Le programme règle la vitesse de l’hélice arrière et l’angle du servomoteur de direction.',
            en: 'The program sets the speed of the rear propeller and the angle of the steering servo.',
          },
          layer: 'safety',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'remote', to: 'tx', label: '38 kHz' },
        { from: 'tx', to: 'rx', label: '10 m', tone: 'copper' },
        { from: 'rx', to: 'act', label: { fr: 'Commandes', en: 'Controls' } },
      ],
    },
    gallery: [
      { src: '/media/kart-helice.webp', caption: { fr: 'Le kart assemblé : châssis en bois découpé au laser, hélice carénée et capteur infrarouge', en: 'The assembled kart: laser-cut wooden chassis, ducted propeller and infrared sensor' } },
      { src: '/media/kart-cad-iso.webp', caption: { fr: 'Le kart modélisé en 3D sous SolidWorks', en: 'The kart modelled in 3D in SolidWorks' } },
      { src: '/media/kart-cad-top.webp', caption: { fr: 'Le modèle vu de dessus : direction et hélice', en: 'The model from above: steering and propeller' } },
      { src: '/media/kart-real-2.webp', caption: { fr: 'Le châssis assemblé et son câblage', en: 'The assembled chassis and its wiring' } },
    ],
    documents: [
      { title: { fr: 'Cahier des charges', en: 'Specification (in French)' }, url: '/docs/kart/KAH_CDC_V2.pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de conception', en: 'Design file (in French)' }, url: '/docs/kart/KAH_DDC.docx.pdf', kind: 'PDF' },
      { title: { fr: 'Dossier de fabrication', en: 'Manufacturing file (in French)' }, url: '/docs/kart/KAH_DDF.docx.pdf', kind: 'PDF' },
    ],
    reflection: {
      fr: 'Nous étions répartis en plusieurs sous-équipes. J’ai compris qu’une interface mal définie entre deux groupes coûte plus de temps qu’un circuit difficile.',
      en: 'We were split into several sub-teams. I learned that a poorly defined interface between two groups costs more time than a difficult circuit.',
    },
  },
  {
    slug: 'iot-enphase-gpu',
    repo: 'https://github.com/MathieuBoubet/Enphase_automatisation',
    title: { fr: 'Régler un GPU sur la production solaire', en: 'Matching a GPU to solar output' },
    subtitle: { fr: 'Projet personnel · Passerelle Enphase, Python et profils de puissance', en: 'Personal project · Enphase gateway, Python and power profiles' },
    pole: 'embedded-iot',
    origin: 'PERSO',
    period: 'Déc. 2025',
    cover: '/media/iot-enphase.webp',
    accentHex: '#D97706',
    modelKind: 'solar-gpu',
    stageLabel: { fr: 'Le soleil et la carte graphique', en: 'The sun and the graphics card' },
    summary: {
      fr: "Un script Python lit la production des panneaux solaires de la maison et choisit le profil de puissance de la carte graphique, pour qu'elle consomme d'abord l'électricité en trop.",
      en: "A Python script reads the output of the home's solar panels and picks the graphics card's power profile, so that it uses surplus electricity first.",
    },
    context: {
      fr: "L'idée de départ tient en une phrase : consommer moins d'énergie, sauf quand elle est gratuite. Le script interroge la passerelle Enphase sur le réseau local et calcule le surplus des panneaux, en tenant compte de ce que le GPU consomme déjà. Il garde une marge, puis lance la commande associée au palier. Les seuils en watts, la marge, l'intervalle et les commandes MSI Afterburner se règlent dans un seul fichier. Il reste un point à corriger : quand la passerelle ne répond plus, le script garde le dernier palier. La prochaine étape est de le faire passer au profil minimal.",
      en: 'The starting idea fits in one sentence: use less energy, except when it is free. The script queries the Enphase gateway on the local network and works out the solar surplus, taking into account what the GPU already draws. It keeps a margin, then runs the command tied to that level. The watt thresholds, the margin, the interval and the MSI Afterburner commands are all set in one file. One thing is left to fix: when the gateway stops responding, the script keeps the last level. The next step is to make it drop to the lowest profile.',
    },
    kpis: [
      { value: '0 kWh', label: { fr: 'Achat au réseau visé', en: 'Grid purchase target' } },
      { value: { fr: 'En local', en: 'Local' }, label: { fr: 'Passerelle Enphase Envoy', en: 'Enphase Envoy gateway' } },
      { value: { fr: 'Paliers', en: 'Levels' }, label: { fr: 'Seuils en watts réglables', en: 'Adjustable watt levels' } },
      { value: { fr: '1 fichier', en: '1 file' }, label: { fr: 'Pour toute la configuration', en: 'For the whole configuration' } },
    ],
    tags: [{ fr: 'Objets connectés', en: 'Connected devices' }, 'Python', { fr: 'API Enphase', en: 'Enphase API' }, { fr: 'Carte graphique', en: 'Graphics card' }, { fr: 'Énergie solaire', en: 'Solar power' }],
    tradeoffs: [
      {
        decision: {
          fr: 'Tenir compte de la consommation estimée du palier en cours avant de calculer le surplus.',
          en: 'Add back the estimated draw of the current level before computing the surplus.',
        },
        outcome: {
          fr: 'Sans cela, le script croirait que le soleil a baissé dès qu’il accélère le GPU, et le ralentirait aussitôt.',
          en: 'Without it, the script would think the sun had faded as soon as it turned the GPU up, and turn it straight back down.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Définir le besoin, lire la passerelle, choisir le palier.', en: 'Defining the need, reading the gateway, choosing the level.' },
        bullets: {
          fr: [
            'J’ai rédigé le cahier des charges avant le code (il est dans les documents).',
            'Chaque palier lance la commande que l’on veut : un profil MSI Afterburner, une prise connectée ou un autre script.',
          ],
          en: [
            'I wrote the requirements before the code (they are in the documents).',
            'Each level runs whatever command you like: an MSI Afterburner profile, a smart plug or another script.',
          ],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Suivre le surplus et les changements de palier.', en: 'Tracking the surplus and the level changes.' },
        bullets: {
          fr: [
            'À chaque passage, le script affiche l’export, la charge estimée et la puissance disponible. On peut donc vérifier ses décisions.',
          ],
          en: [
            'On each pass, the script prints the export, the estimated load and the available power. So its decisions can be checked.',
          ],
        },
      },
    ],
    simulator: 'enphase-gpu',
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'DU SOLEIL À LA CARTE GRAPHIQUE', en: 'FROM THE SUN TO THE GRAPHICS CARD' },
      nodes: [
        {
          id: 'pv',
          eyebrow: { fr: 'PANNEAUX', en: 'PANELS' },
          title: { fr: 'Passerelle Enphase', en: 'Enphase gateway' },
          spec: { fr: 'Surplus en watts', en: 'Surplus in watts' },
          inspector: {
            fr: 'Interrogée sur le réseau local, elle donne la production des panneaux et la consommation de la maison.',
            en: "Queried over the local network, it gives the panels' output and the household consumption.",
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 158,
        },
        {
          id: 'ctrl',
          eyebrow: { fr: 'SCRIPT PYTHON', en: 'PYTHON SCRIPT' },
          title: { fr: 'Choix du palier', en: 'Level selection' },
          spec: { fr: 'Surplus, charge, marge', en: 'Surplus, load, margin' },
          inspector: {
            fr: 'Il calcule la puissance disponible, puis cherche le palier correspondant dans le fichier de configuration.',
            en: 'It works out the available power, then finds the matching level in the configuration file.',
          },
          layer: 'software',
          x: 208,
          y: 55,
          w: 162,
        },
        {
          id: 'smi',
          eyebrow: { fr: 'RÉGLAGE', en: 'SETTING' },
          title: { fr: 'MSI Afterburner', en: 'MSI Afterburner' },
          spec: { fr: 'Profils de puissance', en: 'Power profiles' },
          inspector: {
            fr: 'Le script lance le profil Afterburner associé au palier, en ligne de commande.',
            en: 'The script runs the Afterburner profile tied to the level, from the command line.',
          },
          layer: 'firmware',
          x: 400,
          y: 55,
          w: 164,
        },
        {
          id: 'gpu',
          eyebrow: { fr: 'OBJECTIF 0 KWH', en: '0 KWH TARGET' },
          title: { fr: 'Carte graphique', en: 'Graphics card' },
          spec: { fr: 'Consommer le surplus', en: 'Use the surplus' },
          inspector: {
            fr: 'Elle tourne plus vite quand les panneaux produisent trop, et ralentit quand le surplus baisse.',
            en: 'It runs faster when the panels overproduce, and slows down as the surplus drops.',
          },
          layer: 'safety',
          x: 594,
          y: 55,
          w: 146,
        },
      ],
      edges: [
        { from: 'pv', to: 'ctrl', label: 'Watts', tone: 'copper' },
        { from: 'ctrl', to: 'smi', label: { fr: 'Palier', en: 'Level' } },
        { from: 'smi', to: 'gpu', label: { fr: 'Limite', en: 'Limit' }, tone: 'copper' },
      ],
    },
    gallery: [
      { src: '/media/iot-enphase.webp', caption: { fr: 'Illustration : l’application mobile d’Enphase (écrans d’exemple de 2019, pas mon installation)', en: 'Illustration: Enphase’s mobile app (sample screens from 2019, not my installation)' } },
    ],
    reflection: {
      fr: 'Je l’ai écrit pour un vrai besoin, avec un vrai cahier des charges. Il m’a appris à me méfier d’une boucle qui mesure son propre effet.',
      en: 'I wrote it for a real need, with real requirements. It taught me to be wary of a loop that measures its own effect.',
    },
    documents: [
      { title: { fr: 'Cahier des charges', en: 'Specification (in French)' }, url: '/docs/enphase/DDC_Optimisation_Enphase.pdf', kind: 'PDF' },
    ],
  },
];

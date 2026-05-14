import { CircuitBoard, Zap, Gauge, Radio, Server, Code, Terminal, Activity, Wrench, LayoutDashboard } from 'lucide-react';

export type ProjectCategory = 'SAE' | 'INDEPENDANT';

export interface ProjectSection {
    title: string;
    titleEn?: string;
    icon: any;
    description: string;
    descriptionEn?: string;
    details: string[];
    detailsEn?: string[];
    color: string;
}

export interface Project {
    id: string;
    title: string;
    titleEn?: string;
    subtitle: string;
    subtitleEn?: string;
    category: ProjectCategory;
    description: string;
    descriptionEn?: string;
    mission: string;
    missionEn?: string;
    result: string;
    resultEn?: string;
    tags: string[];
    image: string;
    isFlagship?: boolean;
    sections: {
        concevoir?: ProjectSection;
        verifier?: ProjectSection;
        implanter?: ProjectSection;
        maintenir?: ProjectSection;
    };
}

export const projects: Project[] = [
    // --- SAE (Académiques) ---
    {
        id: 'radiogonio',
        title: 'Radiogoniomètre',
        titleEn: 'Direction Finder',
        subtitle: 'Localisation de signaux RF',
        subtitleEn: 'RF Signal Localization',
        category: 'SAE',
        description: "Système de détection de la direction d'arrivée d'ondes radiofréquences à 144 MHz.",
        descriptionEn: "Direction of arrival detection system for 144 MHz radio frequency waves.",
        mission: "Dimensionner et concevoir une antenne directive HB9CV permettant de capter les ondes à 144 MHz.",
        missionEn: "Size and design a directional HB9CV antenna to capture waves at 144 MHz.",
        result: "Validé. Analyse du gain en dB et ajustement de l'impédance pour correspondre à la fréquence de résonance.",
        resultEn: "Validated. dB gain analysis and impedance matching to fit the resonance frequency.",
        tags: ['Radiofréquence', 'Antenne HB9CV', '144 MHz'],
        image: '/antenne.jpg',
        isFlagship: true,
        sections: {
            concevoir: {
                title: 'Concevoir',
                titleEn: 'Design',
                icon: Radio,
                description: "Dimensionnement des éléments rayonnants et de l'adaptation d'impédance.",
                descriptionEn: "Sizing of radiating elements and impedance matching.",
                details: [
                    "Calculer la résonance de l'antenne HB9CV à 144 MHz.",
                    "Simuler le diagramme de rayonnement directif."
                ],
                detailsEn: [
                    "Calculate the resonance of the HB9CV antenna at 144 MHz.",
                    "Simulate the directional radiation pattern."
                ],
                color: 'text-emerald-400'
            },
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Gauge,
                description: "Validation des performances de réception.",
                descriptionEn: "Validation of reception performance.",
                details: [
                    "Valider le gain à la fréquence de résonance.",
                    "Contrôler le taux d'ondes stationnaires à l'analyseur de réseau."
                ],
                detailsEn: [
                    "Validate the gain at the resonance frequency.",
                    "Check the standing wave ratio (SWR) with a network analyzer."
                ],
                color: 'text-violet-400'
            },
            implanter: {
                title: 'Implanter',
                titleEn: 'Implement',
                icon: LayoutDashboard,
                description: "Intégration de la chaîne d'acquisition.",
                descriptionEn: "Integration of the acquisition chain.",
                details: [
                    "Souder la connectique SMA pour la ligne de transmission RF.",
                    "Câbler l'étage de filtrage au système d'analyse."
                ],
                detailsEn: [
                    "Solder SMA connectors for the RF transmission line.",
                    "Wire the filtering stage to the analysis system."
                ],
                color: 'text-amber-500'
            },
            maintenir: {
                title: 'Maintenir',
                titleEn: 'Maintain',
                icon: Wrench,
                description: "Stabilité de la réception sur le long terme.",
                descriptionEn: "Long-term reception stability.",
                details: [
                    "Proposer des solutions d'amélioration pour la réception des ondes RF.",
                    "Vérifier l'intégrité des connecteurs haute fréquence."
                ],
                detailsEn: [
                    "Propose improvement solutions for RF wave reception.",
                    "Verify the integrity of high-frequency connectors."
                ],
                color: 'text-blue-500'
            }
        }
    },
    {
        id: 'tdb',
        title: 'Thermomètre de Bain',
        titleEn: 'Bath Thermometer',
        subtitle: 'Sécurité domestique',
        subtitleEn: 'Home Safety',
        category: 'SAE',
        description: "Dispositif de sécurité (0-100°C) alertant des risques de brûlure infantile.",
        descriptionEn: "Safety device (0-100°C) warning of child burn risks.",
        mission: "Concevoir un système d'alerte visuelle pour surveiller la température de l'eau.",
        missionEn: "Design a visual alert system to monitor water temperature.",
        result: "Validé. Le système allume correctement les voyants lumineux aux températures définies (36°C et 39°C).",
        resultEn: "Validated. The system properly triggers light indicators at defined temperatures (36°C and 39°C).",
        tags: ['Analogique', 'Logique combinatoire', 'PCB', 'LM35DZ'],
        image: '/tdb.jpg',
        isFlagship: false,
        sections: {
            concevoir: {
                title: 'Concevoir',
                titleEn: 'Design',
                icon: CircuitBoard,
                description: "Architecture d'acquisition analogique (Sans MCU).",
                descriptionEn: "Analog acquisition architecture (No MCU).",
                details: [
                    "Conditionner le signal linéaire du capteur LM35DZ (10mV/°C).",
                    "Calculer les diviseurs de tension pour seuils à 36°C (360mV) et 39°C (390mV)."
                ],
                detailsEn: [
                    "Condition the linear signal from the LM35DZ sensor (10mV/°C).",
                    "Calculate voltage dividers for thresholds at 36°C (360mV) and 39°C (390mV)."
                ],
                color: 'text-emerald-400'
            },
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Gauge,
                description: "Validation de la chaîne métrologique.",
                descriptionEn: "Validation of the metrological chain.",
                details: [
                    "Mesurer les tensions de basculement des comparateurs.",
                    "Valider l'allumage nominal des LED MCL034 (Rouge, Vert, Bleu)."
                ],
                detailsEn: [
                    "Measure the switching voltages of the comparators.",
                    "Validate the nominal lighting of MCL034 LEDs (Red, Green, Blue)."
                ],
                color: 'text-violet-400'
            }
        }
    },
    {
        id: 'robot',
        title: 'Robot Sumo',
        titleEn: 'Sumo Robot',
        subtitle: 'Robotique Autonome',
        subtitleEn: 'Autonomous Robotics',
        category: 'SAE',
        description: "Robot autonome de combat (Dohyo) devant détecter et expulser un adversaire.",
        descriptionEn: "Autonomous combat robot (Dohyo) designed to detect and push out an opponent.",
        mission: "Développer le système de commande moteur et d'acquisition de l'environnement.",
        missionEn: "Develop the motor control and environment acquisition system.",
        result: "Validé. Pont en H opérationnel et réactivité des interruptions logicielles assurée.",
        resultEn: "Validated. Operational H-bridge and assured responsiveness of software interrupts.",
        tags: ['ATmega328P', 'HC-SR04', 'CNY70', 'Pont en H'],
        image: '/robot.png',
        isFlagship: false,
        sections: {
            concevoir: {
                title: 'Concevoir',
                titleEn: 'Design',
                icon: Activity,
                description: "Conception de l'architecture de contrôle et de puissance.",
                descriptionEn: "Design of control and power architecture.",
                details: [
                    "Intégrer le microcontrôleur ATmega328P-PU.",
                    "Implémenter la détection via capteurs Ultrasons et Infrarouges."
                ],
                detailsEn: [
                    "Integrate the ATmega328P-PU microcontroller.",
                    "Implement detection via Ultrasonic and Infrared sensors."
                ],
                color: 'text-emerald-400'
            },
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Gauge,
                description: "Validation des signaux de commande.",
                descriptionEn: "Validation of control signals.",
                details: [
                    "Analyser les signaux PWM de commande moteur à l'oscilloscope.",
                    "Valider les seuils de détection infrarouge."
                ],
                detailsEn: [
                    "Analyze motor control PWM signals with an oscilloscope.",
                    "Validate infrared detection thresholds."
                ],
                color: 'text-violet-400'
            },
            implanter: {
                title: 'Implanter',
                titleEn: 'Implement',
                icon: LayoutDashboard,
                description: "Fabrication et assemblage du circuit.",
                descriptionEn: "Fabrication and assembly of the circuit.",
                details: [
                    "Router et souder le shield de commande sur mesure.",
                    "Assembler la structure mécanique intégrant les motoréducteurs et les capteurs."
                ],
                detailsEn: [
                    "Route and solder the custom control shield.",
                    "Assemble the mechanical structure integrating gearmotors and sensors."
                ],
                color: 'text-amber-500'
            },
            maintenir: {
                title: 'Maintenir',
                titleEn: 'Maintain',
                icon: Wrench,
                description: "Fiabilisation des éléments d'usure.",
                descriptionEn: "Reliability of wear components.",
                details: [
                    "Nettoyer et calibrer les capteurs infrarouges entre les combats.",
                    "Vérifier l'intégrité du robot après les combats."
                ],
                detailsEn: [
                    "Clean and calibrate infrared sensors between fights.",
                    "Check the robot's integrity after matches."
                ],
                color: 'text-blue-500'
            }
        }
    },
    {
        id: 'kart',
        title: 'Kart à Hélice',
        titleEn: 'Propeller Kart',
        subtitle: 'Système de télécommande',
        subtitleEn: 'Remote Control System',
        category: 'SAE',
        description: "Système de contrôle à distance par rayonnement infrarouge pour piloter un kart à hélice.",
        descriptionEn: "Infrared remote control system to drive a propeller-powered kart.",
        mission: "Concevoir une télécommande émettrice et une carte réceptrice pour gérer la direction et la propulsion du kart.",
        missionEn: "Design an emitting remote and receiving board to manage steering and propulsion.",
        result: "Validé. Le kart reçoit et décode correctement les signaux infrarouges jusqu'à une portée de 10 mètres.",
        resultEn: "Validated. The kart correctly receives and decodes infrared signals up to 10 meters.",
        tags: ['ATmega328P', 'Infrarouge', 'PWM'],
        image: '/kah.jpg',
        isFlagship: false,
        sections: {
            concevoir: {
                title: 'Concevoir',
                titleEn: 'Design',
                icon: Zap,
                description: "Développement du module d'émission.",
                descriptionEn: "Development of the emission module.",
                details: [
                    "Concevoir le circuit de puissance d'émission IR (amplification par transistor BC337).",
                    "Générer le signal PWM porteur à 38 kHz."
                ],
                detailsEn: [
                    "Design the IR emission power circuit (BC337 transistor amplification).",
                    "Generate the 38 kHz carrier PWM signal."
                ],
                color: 'text-emerald-400'
            },
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Gauge,
                description: "Robustesse thermique et temporelle.",
                descriptionEn: "Thermal and timing robustness.",
                details: [
                    "Analyser le filtre passe-haut à l'oscilloscope.",
                    "Valider la dissipation thermique du transistor de puissance (0.81W max)."
                ],
                detailsEn: [
                    "Analyze the high-pass filter with an oscilloscope.",
                    "Validate the heat dissipation of the power transistor (0.81W max)."
                ],
                color: 'text-violet-400'
            }
        }
    },
    // --- INDÉPENDANTS (Technique / Dev) ---
    {
        id: 'flipper',
        title: 'Restauration Électromécanique',
        titleEn: 'Electromechanical Restoration',
        subtitle: 'Rétro-ingénierie & Maintenance',
        subtitleEn: 'Reverse Engineering & Maintenance',
        category: 'INDEPENDANT',
        description: "Restauration complète d'un flipper : diagnostic et remise en service d'un système électronique complexe.",
        descriptionEn: "Full pinball machine restoration: diagnostics and recommissioning of a complex electronic system.",
        mission: "Diagnostiquer et remettre en service un système électromécanique à partir de la documentation technique constructeur.",
        missionEn: "Diagnose and restore an electromechanical system using manufacturer technical documentation.",
        result: "Validé. Composants défectueux identifiés et remplacés, système de jeu opérationnel.",
        resultEn: "Validated. Defective components identified and replaced, game system operational.",
        tags: ['Rétro-ingénierie', 'Maintenance', 'Électromécanique', 'Datasheet'],
        image: '/flipper.png',
        isFlagship: false,
        sections: {
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Gauge,
                description: "Analyse des circuits et diagnostic.",
                descriptionEn: "Circuit analysis and diagnostics.",
                details: [
                    "Analyser les schémas électriques via les Datasheets constructeurs.",
                    "Isoler les pannes sur les cartes de contrôle et tester les continuités."
                ],
                detailsEn: [
                    "Analyze electrical schematics via manufacturer Datasheets.",
                    "Isolate faults on control boards and test continuities."
                ],
                color: 'text-violet-400'
            },
            maintenir: {
                title: 'Maintenir',
                titleEn: 'Maintain',
                icon: Wrench,
                description: "Intervention sur la partie matérielle.",
                descriptionEn: "Hardware intervention.",
                details: [
                    "Remplacer les composants défectueux (résistances, bobines, portes logiques).",
                    "Refaire les soudures endommagées et valider la remise en tension globale."
                ],
                detailsEn: [
                    "Replace defective components (resistors, coils, logic gates).",
                    "Redo damaged solders and validate overall power-up."
                ],
                color: 'text-blue-500'
            }
        }
    },
    {
        id: 'ia-games',
        title: 'Agents Autonomes (IA)',
        titleEn: 'Autonomous Agents (AI)',
        subtitle: 'Algorithmique & Machine Learning',
        subtitleEn: 'Algorithms & Machine Learning',
        category: 'INDEPENDANT',
        description: "Développement d'algorithmes d'Intelligence Artificielle capables de résoudre des jeux dynamiques simples (Snake, 2048).",
        descriptionEn: "Development of AI algorithms capable of solving simple dynamic games (Snake, 2048).",
        mission: "Concevoir des modèles d'IA pour interagir et optimiser des scores dans des environnements contraints.",
        missionEn: "Design AI models to interact and optimize scores in constrained environments.",
        result: "Validé. Algorithmes opérationnels démontrant une progression du score et une prise de décision autonome.",
        resultEn: "Validated. Operational algorithms demonstrating score progression and autonomous decision making.",
        tags: ['Intelligence Artificielle', 'Python', 'Algorithmique', 'Logique'],
        image: '/2048_et_snake.png',
        isFlagship: false,
        sections: {
            concevoir: {
                title: 'Concevoir',
                titleEn: 'Design',
                icon: Code,
                description: "Modélisation de l'environnement et logique décisionnelle.",
                descriptionEn: "Environment modeling and decision logic.",
                details: [
                    "Modéliser l'environnement d'apprentissage (grilles, collisions, déplacements).",
                    "Implémenter l'algorithme décisionnel en Python (Pathfinding, Q-Learning)."
                ],
                detailsEn: [
                    "Model the learning environment (grids, collisions, movements).",
                    "Implement the decision algorithm in Python (Pathfinding, Q-Learning)."
                ],
                color: 'text-emerald-400'
            },
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Gauge,
                description: "Analyse des décisions de l'IA.",
                descriptionEn: "AI decision analysis.",
                details: [
                    "Évaluer l'efficacité de l'algorithme par l'analyse du taux de victoire et du score maximal.",
                    "Optimiser le temps de calcul et les prises de décision de l'agent maximisant le score."
                ],
                detailsEn: [
                    "Evaluate algorithm effectiveness through win rate and max score analysis.",
                    "Optimize computation time and agent decision making to maximize score."
                ],
                color: 'text-violet-400'
            }
        }
    },
    {
        id: 'saas-leadgen',
        title: 'Système d\'Acquisition de Données',
        titleEn: 'Data Acquisition System',
        subtitle: 'Automatisation & Dashboard',
        subtitleEn: 'Automation & Dashboard',
        category: 'INDEPENDANT',
        description: "Plateforme d'automatisation d'extraction de données avec tableau de bord analytique intégré conçu pour les professionnels de l'immobilier.",
        descriptionEn: "Data extraction automation platform with integrated analytical dashboard designed for real estate professionals.",
        mission: "Concevoir un moteur de scraping asynchrone robuste et une interface d'analyse de campagnes d'acquisition.",
        missionEn: "Design a robust asynchronous scraping engine and an acquisition campaign analysis interface.",
        result: "Validé. Extraction massive de données réussie sans blocage et suivi des conversions en temps réel opérationnel.",
        resultEn: "Validated. Successful massive data extraction without blocking and operational real-time conversion tracking.",
        tags: ['SaaS', 'Scraping', 'Asynchrone', 'Dashboard', 'UI/UX Analytics'],
        image: '/solvia.jpg',
        isFlagship: false,
        sections: {
            concevoir: {
                title: 'Concevoir',
                titleEn: 'Design',
                icon: Code,
                description: "Architecture du moteur d'extraction et de l'interface.",
                descriptionEn: "Architecture of the extraction engine and interface.",
                details: [
                    "Développer un moteur de scraping asynchrone pour l'extraction massive de données.",
                    "Modéliser la base de données et l'interface utilisateur orientée business (Analytics)."
                ],
                detailsEn: [
                    "Develop an asynchronous scraping engine for massive data extraction.",
                    "Model the database and business-oriented user interface (Analytics)."
                ],
                color: 'text-emerald-400'
            },
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Gauge,
                description: "Validation des flux de données et conversions.",
                descriptionEn: "Validation of data flows and conversions.",
                details: [
                    "Évaluer la robustesse du scraping face aux sécurités anti-bot.",
                    "Valider la précision des métriques d'analyse et des taux de conversion affichés."
                ],
                detailsEn: [
                    "Evaluate the scraping robustness against anti-bot securities.",
                    "Validate the accuracy of analytical metrics and displayed conversion rates."
                ],
                color: 'text-violet-400'
            }
        }
    },
    {
        id: 'iot-enphase',
        title: 'IoT Green IT',
        titleEn: 'IoT Green IT',
        subtitle: 'Régulation Énergétique',
        subtitleEn: 'Energy Regulation',
        category: 'INDEPENDANT',
        description: "Système IoT de régulation de puissance de calcul matérielle synchronisé avec la production solaire.",
        descriptionEn: "IoT system for hardware computing power regulation synchronized with solar production.",
        mission: "Asservir la charge d'un GPU en fonction de la production photovoltaïque instantanée.",
        missionEn: "Control a GPU's load based on instantaneous photovoltaic production.",
        result: "Validé. Communication API fluide et ajustement dynamique de la consommation matérielle.",
        resultEn: "Validated. Seamless API communication and dynamic hardware consumption adjustment.",
        tags: ['IoT', 'Python', 'API REST', 'Domotique', 'Hardware Control'],
        image: '/enphase.png',
        isFlagship: false,
        sections: {
            concevoir: {
                title: 'Concevoir',
                titleEn: 'Design',
                icon: CircuitBoard,
                description: "Interfaçage API et contrôle matériel bas niveau.",
                descriptionEn: "API interfacing and low-level hardware control.",
                details: [
                    "Interfacer le système avec l'API des micro-onduleurs solaires Enphase.",
                    "Écrire des scripts de pilotage asynchrone pour contrôler le GPU via MSI Afterburner."
                ],
                detailsEn: [
                    "Interface the system with the Enphase solar micro-inverters API.",
                    "Write asynchronous driving scripts to control the GPU via MSI Afterburner."
                ],
                color: 'text-emerald-400'
            },
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Gauge,
                description: "Validation de la régulation énergétique.",
                descriptionEn: "Validation of energy regulation.",
                details: [
                    "Analyser la réactivité du script face aux variations de production solaire.",
                    "Contrôler la stabilité thermique et électrique du matériel informatique régulé."
                ],
                detailsEn: [
                    "Analyze script responsiveness to solar production variations.",
                    "Control the thermal and electrical stability of the regulated computing hardware."
                ],
                color: 'text-violet-400'
            }
        }
    },
    {
        id: 'fintech-arbitrage',
        title: 'Analyseur de Marché en temps réel',
        titleEn: 'Live Market Analyzer',
        subtitle: 'Data Mining & Automatisation',
        subtitleEn: 'Data Mining & Automation',
        category: 'INDEPENDANT',
        description: "Application scrutant en temps réel l'économie réelle d'un jeu vidéo multijoueur pour identifier automatiquement les meilleures opportunités d'achat et de revente d'objets.",
        descriptionEn: "Real-time application scanning the live economy of a multiplayer game to automatically identify the best buy and sell opportunities.",
        mission: "Extraire et traiter de grands volumes de données en direct (flux JSON) pour modéliser les prix et générer des alertes automatiques.",
        missionEn: "Extract and process large volumes of live data (JSON streams) to model prices and generate automatic alerts.",
        result: "Validé. Détection instantanée des anomalies de prix en direct permettant de générer un profit in-game conséquent.",
        resultEn: "Validated. Instant detection of live price anomalies, allowing to generate significant in-game profit.",
        tags: ['JavaScript', 'Python', 'Algorithmique', 'Extraction de Données', 'Big Data'],
        image: '/hypixel.png',
        isFlagship: false,
        sections: {
            concevoir: {
                title: 'Concevoir',
                titleEn: 'Design',
                icon: Server,
                description: "Traitement de données à haute fréquence.",
                descriptionEn: "High-frequency data processing.",
                details: [
                    "Gérer des requêtes de données massives et asynchrones sur une API REST publique.",
                    "Implémenter des algorithmes pour filtrer et calculer automatiquement la marge bénéficiaire potentielle."
                ],
                detailsEn: [
                    "Manage massive asynchronous data requests on a public REST API.",
                    "Implement algorithms to filter and automatically calculate potential profit margins."
                ],
                color: 'text-emerald-400'
            },
            verifier: {
                title: 'Vérifier',
                titleEn: 'Verify',
                icon: Activity,
                description: "Fiabilité des algorithmes de détection.",
                descriptionEn: "Reliability of detection algorithms.",
                details: [
                    "Valider la pertinence des alertes générées par le système par rapport aux données réelles du jeu.",
                    "Tester la robustesse de l'application face à un très grand nombre d'informations à traiter."
                ],
                detailsEn: [
                    "Validate the relevance of system-generated alerts against actual game data.",
                    "Test the application's robustness against a massive amount of incoming information."
                ],
                color: 'text-violet-400'
            }
        }
    }
];

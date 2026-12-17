import type { ProjectEntry } from './schema';

export const rfAndTelecomProjects: ProjectEntry[] = [
  {
    slug: 'radiogoniometre-hb9cv',
    title: { fr: 'Radiogoniomètre 144 MHz — Antenne Directive HB9CV', en: '144 MHz RF Direction Finder — HB9CV Antenna' },
    subtitle: { fr: 'SAE S4 (BUT2 GEII · EQ108) · Radiofréquence, VNA & GNU Radio', en: 'BUT2 S4 Project (EQ108) · RF Engineering, VNA & GNU Radio' },
    pole: 'rf-sdr',
    origin: 'SAE',
    period: 'S4 · Jan — Mars 2026',
    isFlagship: true,
    cover: '/media/radiogonio-hw1.webp',
    accentHex: '#D97706',
    modelKind: 'antenna-rf',
    stageLabel: '143.8 MHZ HB9CV · S11 < -10 DB · 17/20',
    summary: {
      fr: "Conception électromagnétique (MMANA-GAL), adaptation d'impédance (uSimmics), fabrication complète et validation VNA réelle d'une antenne directive HB9CV à 144 MHz pour la localisation d'émetteurs RF (notes 16/20 & 17/20).",
      en: 'Electromagnetic modeling (MMANA-GAL), impedance matching (uSimmics), mechanical build, and live VNA validation of a directional 144 MHz HB9CV antenna for RF emitter localization (grades 16/20 & 17/20).',
    },
    context: {
      fr: "Projet le plus exigeant de BUT2 GEII en binôme (EQ108) : localiser une balise radio à 144 MHz avec un équipement portable complet (< 1 400 g). Après modélisation 12 segments sous MMANA-GAL (gain 4,57 dBi, rapport F/B 7,61 dB), nous avons fabriqué l'antenne, ajusté physiquement sa résonance de 139 MHz à 143,8 MHz au VNA (TRVNA) et validé 14/14 exigences (S11 < -10 dB sur 143–145 MHz).",
      en: 'Most demanding BUT2 GEII project in pairs (EQ108): locate a 144 MHz beacon with a complete handheld rig (< 1,400 g). After 12-segment MMANA-GAL modeling (4.57 dBi gain, 7.61 dB F/B ratio), we built the antenna, physically tuned resonance from 139 MHz to 143.8 MHz on a VNA (TRVNA), and passed 14/14 specs (S11 < -10 dB across 143–145 MHz).',
    },
    kpis: [
      { value: '143,8 MHz', label: { fr: 'Résonance VNA réelle', en: 'Measured VNA Resonance' } },
      { value: 'S11 < -10 dB', label: { fr: 'Bande 143–145 MHz', en: '143–145 MHz Band' } },
      { value: '4,57 dBi', label: { fr: 'Gain (F/B 7,61 dB)', en: 'Gain (7.61 dB F/B)' } },
      { value: '17,00/20', label: { fr: 'Note SAE4 · 14/14 OK', en: 'SAE4 Grade · 14/14 Pass' } },
    ],
    tags: ['Radiofréquence 144 MHz', 'HB9CV', 'MMANA-GAL', 'uSimmics', 'VNA (S11)', 'GNU Radio / RTL-SDR'],
    tradeoffs: [
      {
        decision: {
          fr: 'Sélection d’une HB9CV 2 éléments phasés (1,042 m × 0,26 m) plutôt qu’une Yagi 3 éléments (0,83 m de boom).',
          en: 'Selected a 2-element phased HB9CV (1.042 m × 0.26 m) over a longer 3-element Yagi.',
        },
        outcome: {
          fr: 'Encombrement réduit et masse finale de 1 260 g (< 1 400 g) incluant tablette Surface 10", RTL-SDR et crosse équilibrée au CdG (±2 cm).',
          en: 'Compact footprint and 1,260 g total rig weight (< 1,400 g) including Surface tablet, RTL-SDR, and balanced stock (±2 cm CoG).',
        },
      },
      {
        decision: {
          fr: 'Retouche mécanique itérative des brins rayonnants mesurée en direct à l’analyseur de réseau vectoriel (TRVNA).',
          en: 'Iterative mechanical trimming of radiating elements guided by live Vector Network Analyzer sweeps.',
        },
        outcome: {
          fr: 'Recalage précis de 139 MHz vers 143,8 MHz avec adaptation 50 Ω validée (S11 < -10 dB) sur toute la bande cible.',
          en: 'Shifted resonance cleanly from 139 MHz to 143.8 MHz with verified 50 Ω match (S11 < -10 dB) across target band.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Dimensionnement EM MMANA-GAL et réseau d’adaptation uSimmics (E24).', en: 'MMANA-GAL EM sizing and uSimmics E24 matching network.' },
        bullets: {
          fr: ['Simulation 12 segments : gain 4,57 dBi et lobe cardioïde directif F/B 7,61 dB.', 'Adaptation d’impédance 50 Ω en composants normalisés série E24 (écart 0,2 MHz).'],
          en: ['12-segment EM simulation: 4.57 dBi gain and 7.61 dB front-to-back ratio.', '50 Ω impedance matching with standard E24 components (0.2 MHz offset).'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Campagne VNA (TRVNA), relevé du diagramme polaire et 14/14 exigences.', en: 'TRVNA sweeps, polar pattern verification, and 14/14 requirements.' },
        bullets: {
          fr: ['Mesure S11 < -10 dB sur [143 ; 145] MHz et recalage expérimental 139 → 143,8 MHz.', 'Validation terrain de la réception SDR sous GNU Radio.'],
          en: ['Measured S11 < -10 dB across 143–145 MHz after tuning 139 → 143.8 MHz.', 'Field reception validation via GNU Radio and RTL-SDR.'],
        },
      },
      {
        key: 'implanter',
        summary: { fr: 'Soudure SMA RF et intégration mécanique ergonomique.', en: 'RF SMA assembly and ergonomic mechanical integration.' },
        bullets: {
          fr: ['Câblage ligne coaxiale 50 Ω SMA et montage d’une crosse coulissante équilibrée (1 260 g).'],
          en: ['50 Ω SMA coaxial feedline assembly and balanced sliding stock integration (1,260 g).'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'CHAÎNE RADIOGONIOMÉTRIQUE PORTABLE · 144 MHZ', en: 'PORTABLE RF DIRECTION-FINDING CHAIN · 144 MHZ' },
      nodes: [
        {
          id: 'ant',
          eyebrow: 'CAPTEUR RF',
          title: { fr: 'Antenne HB9CV', en: 'HB9CV Antenna' },
          spec: '143.8 MHz · 4.57 dBi',
          inspector: {
            fr: '2 éléments phasés aluminium (1,042 m × 0,26 m) offrant une forte directivité cardioïde (F/B 7,61 dB) pour lever l’ambiguïté avant/arrière.',
            en: '2-element phased aluminum array (1.042 m × 0.26 m) producing a directional cardioid pattern (7.61 dB F/B).',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 165,
        },
        {
          id: 'match',
          eyebrow: 'IMPÉDANCE 50 Ω',
          title: { fr: 'Adaptation Gamma / E24', en: 'Gamma / E24 Match' },
          spec: 'S11 < -10 dB · SMA',
          inspector: {
            fr: 'Ligne de phasage et adaptation simulée sous uSimmics, vérifiée au TRVNA sur [143 ; 145] MHz.',
            en: 'Phasing line and impedance network modeled in uSimmics and verified on TRVNA across 143–145 MHz.',
          },
          layer: 'hardware',
          x: 215,
          y: 55,
          w: 165,
        },
        {
          id: 'sdr',
          eyebrow: 'NUMÉRISATION',
          title: { fr: 'Récepteur RTL-SDR', en: 'RTL-SDR Receiver' },
          spec: 'I/Q Baseband · USB',
          inspector: {
            fr: 'Convertit le signal VHF 144 MHz en flux numérique I/Q transmis par USB à la tablette.',
            en: 'Downconverts 144 MHz VHF energy into complex I/Q samples streamed over USB.',
          },
          layer: 'firmware',
          x: 410,
          y: 55,
          w: 160,
        },
        {
          id: 'gnuradio',
          eyebrow: 'DSP TERRAIN',
          title: { fr: 'GNU Radio (Surface)', en: 'GNU Radio (Tablet)' },
          spec: 'FFT · Azimut S-Meter',
          inspector: {
            fr: 'Flowgraph GNU Radio (code radio.grc) mesurant en direct la puissance reçue pour verrouiller l’azimut de la balise.',
            en: 'GNU Radio flowgraph tracking live received signal power on a 10" Surface tablet to lock emitter bearing.',
          },
          layer: 'software',
          x: 598,
          y: 55,
          w: 145,
        },
      ],
      edges: [
        { from: 'ant', to: 'match', label: 'RF 144M', tone: 'copper' },
        { from: 'match', to: 'sdr', label: 'Coax 50 Ω', tone: 'copper' },
        { from: 'sdr', to: 'gnuradio', label: 'I/Q USB' },
      ],
    },
    simulator: 'hb9cv-polar',
    gallery: [
      { src: '/media/radiogonio-hw1.webp', caption: { fr: 'Prototype réel du radiogoniomètre HB9CV 144 MHz (1 260 g)', en: 'Built 144 MHz HB9CV direction-finder prototype (1,260 g)' } },
      { src: '/media/radiogonio-hw2.webp', caption: { fr: 'Intégration mécanique, ligne de phasage et support tablette', en: 'Mechanical assembly, phasing line, and tablet mount' } },
      { src: '/media/antenne-hb9cv.webp', caption: { fr: 'Vue d’ensemble de l’antenne directive', en: 'Directional antenna overview' } },
    ],
    documents: [
      { title: 'DDC — Dossier de Conception', url: '/docs/radiogoniometre/B1_DDC_EQ108_V3.pdf', kind: 'PDF' },
      { title: 'DDV — Vérification VNA & Polaires', url: '/docs/radiogoniometre/CDR_DDV_EQ108_v1.pdf', kind: 'PDF' },
      { title: 'DDF — Dossier de Fabrication', url: '/docs/radiogoniometre/CDR_LCF_Battit.docx.pdf', kind: 'PDF' },
    ],
    reflection: {
      fr: "Projet d'ingénierie le plus complexe et critique du cursus (haute fréquence). La gestion en binôme a imposé une priorisation stricte des tâches et un haut niveau de responsabilité. Ce projet a validé mon attrait prononcé pour le domaine de la radiofréquence et s'est avéré extrêmement gratifiant à son terme.",
      en: "The most complex and critical engineering project of the curriculum (high frequency). Working in pairs imposed strict task prioritization and a high level of responsibility. This project validated my strong interest in the radio frequency domain and proved extremely rewarding upon completion.",
    },
  },
  {
    slug: 'sdr-ic705-graves',
    title: {
      fr: 'Instrumentation SDR Icom IC-705 (CI-V) & Météores GRAVES',
      en: 'Icom IC-705 SDR Instrumentation (CI-V) & GRAVES Meteors',
    },
    subtitle: {
      fr: 'BUT3 S5 · Protocole Binaire CI-V 25 FPS & Radioastronomie 143,050 MHz',
      en: 'BUT3 S5 · 25 FPS Binary CI-V Protocol & 143.050 MHz Radio Astronomy',
    },
    pole: 'rf-sdr',
    origin: 'SAE',
    period: 'Nov — Déc 2026',
    isFlagship: true,
    cover: '/media/graves-meteor-1.webp',
    accentHex: '#10B981',
    modelKind: 'sdr-radar',
    stageLabel: 'ICOM IC-705 · CI-V BCD · 18 GRAVES METEOR ECHOES',
    summary: {
      fr: "Pilotage bas niveau en Python d'un transceiver SDR Icom IC-705 via le protocole binaire CI-V (BCD Little-Endian, réassemblage 11 paquets = 475 points à 25 FPS) et capture réelle de 18 échos Doppler de météores sur le radar spatial GRAVES (143,050 MHz).",
      en: 'Low-level Python driver for an Icom IC-705 SDR over binary CI-V (Little-Endian BCD, 11-packet 475-point reassembly at 25 FPS) capturing 18 real Doppler meteor echoes off the French GRAVES space radar (143.050 MHz).',
    },
    context: {
      fr: "Dans le cadre du module d'instrumentation BUT3 S5, j'ai développé un client série USB natif multi-thread (115 200 bauds, détection PnP VID_0C26/PID_0036 discriminant le port CI-V du port GPS) capable d'afficher en temps réel le spectre et le Waterfall à 25 FPS. Accordé sur l'émetteur radar spatial français GRAVES à 143,050 MHz (CW-R, span 2,5 kHz), le système a capturé 18 véritables traînées ionisées de météores le 11 décembre 2026.",
      en: 'In BUT3 S5 instrumentation, I built a multithreaded native USB serial controller (115,200 baud, PnP VID_0C26/PID_0036 auto-detection separating CI-V from GPS ports) streaming real-time 25 FPS spectrum and Waterfall plots. Tuned to the French GRAVES space surveillance radar at 143.050 MHz (CW-R, 2.5 kHz span), it logged 18 authentic ionized meteor Doppler echoes on Dec 11, 2026.',
    },
    kpis: [
      { value: '143,050 MHz', label: { fr: 'Radar spatial GRAVES', en: 'GRAVES Space Radar' } },
      { value: '18 Échos', label: { fr: 'Météores réels capturés', en: 'Real Meteors Logged' } },
      { value: '25 FPS', label: { fr: 'Waterfall 475 pts/sweep', en: '475-pt/sweep Waterfall' } },
      { value: '115 200 bds', label: { fr: 'CI-V BCD Little-Endian', en: 'CI-V Little-Endian BCD' } },
    ],
    tags: ['Icom IC-705', 'Protocole CI-V', 'BCD Little-Endian', 'Python Multi-Thread', 'Radar GRAVES', 'Waterfall DSP'],
    tradeoffs: [
      {
        decision: {
          fr: 'Architecture Python multi-thread dédiée (thread lecture série + défragmentation 11 paquets 0x27 0x00 découplée du rendu Matplotlib/Tkinter).',
          en: 'Decoupled multithreaded Python architecture (dedicated serial reader & 11-packet 0x27 0x00 defragmenter separated from Tkinter/Matplotlib rendering).',
        },
        outcome: {
          fr: 'Aucune trame perdue à 115 200 bauds et rendu Waterfall fluide à 25 FPS indispensable pour saisir des échos Doppler brefs (< 1 s).',
          en: 'Zero dropped frames at 115,200 baud and smooth 25 FPS Waterfall rendering capable of catching sub-second meteor Doppler pings.',
        },
      },
    ],
    geii: [
      {
        key: 'concevoir',
        summary: { fr: 'Implémentation complète du protocole binaire CI-V et défragmentation spectrale.', en: 'Full binary CI-V protocol encoder/decoder and spectrum defragmentation.' },
        bullets: {
          fr: ['Encodage/décodage fréquences et spans en BCD Little-Endian sur 5 octets.', 'Réassemblage temps réel des 11 trames 0x27 0x00 en vecteur spectral de 475 points.'],
          en: ['5-byte Little-Endian BCD frequency and span encoding/decoding.', 'Real-time reassembly of 11 0x27 0x00 CI-V packets into 475-point sweeps.'],
        },
      },
      {
        key: 'verifier',
        summary: { fr: 'Campagne radioastronomique réelle sur GRAVES (36 fichiers PNG + CSV).', en: 'Live radio-astronomy campaign on GRAVES (36 PNG + CSV captures).' },
        bullets: {
          fr: ['18 échos Doppler de météores authentiques enregistrés (PNG Waterfall + données CSV horodatées).', 'Vérification stricte des acquittements matériels 0xFB lors de la séquence d’initialisation.'],
          en: ['18 real meteor Doppler echoes captured with timestamped Waterfall PNGs and CSV telemetry.', 'Strict 0xFB hardware ACK verification on every initialization command.'],
        },
      },
    ],
    diagram: {
      width: 760,
      height: 210,
      subtitle: { fr: 'PIPELINE SDR MULTI-THREAD · CI-V 0xA4 → WATERFALL 25 FPS', en: 'MULTITHREADED SDR PIPELINE · CI-V 0xA4 → 25 FPS WATERFALL' },
      nodes: [
        {
          id: 'graves',
          eyebrow: 'ÉCHO IONOSPHÈRE',
          title: { fr: 'Radar GRAVES', en: 'GRAVES Radar' },
          spec: '143.050 MHz · Doppler',
          inspector: {
            fr: 'Réflexion passive des ondes VHF du radar spatial français GRAVES sur les traînées ionisées de météores (span 2,5 kHz).',
            en: 'Passive reflection of French GRAVES VHF space radar off ionized meteor trails (2.5 kHz narrow span).',
          },
          layer: 'rf',
          x: 20,
          y: 55,
          w: 162,
        },
        {
          id: 'ic705',
          eyebrow: 'TRANSCEIVER SDR',
          title: { fr: 'Icom IC-705 (0xA4)', en: 'Icom IC-705 (0xA4)' },
          spec: 'CW-R · USB COM14',
          inspector: {
            fr: 'Détection automatique PnP (VID_0C26 / PID_0036) sélectionnant le port série CI-V et rejetant le port GPS.',
            en: 'PnP auto-detection (VID_0C26 / PID_0036) isolating the CI-V serial port from the secondary GPS port.',
          },
          layer: 'hardware',
          x: 212,
          y: 55,
          w: 162,
        },
        {
          id: 'parser',
          eyebrow: 'THREAD SÉRIE',
          title: { fr: 'Décodeur CI-V BCD', en: 'CI-V BCD Parser' },
          spec: '11 paquets → 475 pts',
          inspector: {
            fr: 'Thread dédié lisant 115 200 bauds 8N1, vérifiant 0xFB et réassemblant les 11 paquets spectraux sans bloquer l’IHM.',
            en: 'Dedicated 115,200 8N1 reader verifying 0xFB ACKs and defragmenting 11 scope packets without blocking UI.',
          },
          layer: 'firmware',
          x: 404,
          y: 55,
          w: 162,
        },
        {
          id: 'waterfall',
          eyebrow: 'VISUALISATION',
          title: { fr: 'Waterfall 25 FPS', en: '25 FPS Waterfall' },
          spec: 'Tkinter · CSV + PNG',
          inspector: {
            fr: 'Spectre instantané + spectrogramme glissant sur 100 balayages avec export automatique des captures de météores.',
            en: 'Live spectrum + rolling 100-sweep spectrogram exporting timestamped meteor Waterfall PNGs and CSVs.',
          },
          layer: 'software',
          x: 595,
          y: 55,
          w: 145,
        },
      ],
      edges: [
        { from: 'graves', to: 'ic705', label: 'VHF Echo', tone: 'copper' },
        { from: 'ic705', to: 'parser', label: 'CI-V 115k' },
        { from: 'parser', to: 'waterfall', label: '475 pts' },
      ],
    },
    simulator: 'graves-waterfall',
    gallery: [
      { src: '/media/graves-meteor-1.webp', caption: { fr: 'Capture réelle Waterfall #1 : écho Doppler de météore sur GRAVES 143,050 MHz (11/12/2026)', en: 'Real Waterfall capture #1: meteor Doppler echo on GRAVES 143.050 MHz (Dec 11, 2026)' } },
      { src: '/media/graves-meteor-2.webp', caption: { fr: 'Capture réelle Waterfall #2 : signature ionosphérique nette enregistrée par le script Python', en: 'Real Waterfall capture #2: crisp ionospheric echo recorded by the Python suite' } },
    ],
  },
];

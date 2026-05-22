import { useState, useEffect } from 'react';

import Lenis from 'lenis';
import { Linkedin, Mail, PenTool, CheckCircle2, Cpu, Github, Activity, FileText } from 'lucide-react';
import ProjectModal from './components/ProjectModal';
import ProjectCard from './components/ProjectCard';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import ExperienceModal from './components/ExperienceModal';
import { projects, type Project } from './data/projectsData';
import { useLanguage } from './context/LanguageContext';

export type Interest = {
  id: string;
  type: 'PRO' | 'PERSO';
  image: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
};

const interestsData: Interest[] = [
  // PRO
  {
    id: 'pro1', type: 'PRO', image: '/code.png',
    title: 'Programmation & Développement Bas Niveau', titleEn: 'Programming & Low-Level Development',
    description: "Je programme depuis l'âge de 15 ans, avec une prédilection pour les langages orientés objet et bas niveau (Python, C#, C++). Mon apprentissage s'est forgé par la pratique ludique, notamment via le développement de cheats pour jeux vidéo. Cette approche m'a forcé à plonger dans le fonctionnement interne des systèmes : reverse engineering, allocation mémoire, manipulation de pointeurs et injection de code. Elle m'a doté d'une solide logique algorithmique et d'une maîtrise des processus au plus près de la machine.",
    descriptionEn: "I have been programming since I was 15, with a preference for object-oriented and low-level languages (Python, C#, C++). My learning was forged through playful practice, notably by developing video game cheats. This approach forced me to dive into the internal workings of systems: reverse engineering, memory allocation, pointer manipulation, and code injection. It provided me with strong algorithmic logic and mastery of processes close to the machine."
  },
  {
    id: 'pro2', type: 'PRO', image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?q=80&w=2069&auto=format&fit=crop',
    title: 'Rétro-ingénierie & Maintenance', titleEn: 'Reverse Engineering & Maintenance',
    description: "La rétro-ingénierie et la réparation de systèmes électroniques et mécaniques (carte de flipper, robot de piscine, protocoles de communication) sont pour moi des exercices très stimulants. J'aime décortiquer le fonctionnement intime d'un équipement en panne pour identifier la cause racine et effectuer les opérations correctives adéquates. Cette pratique forge une méthodologie de diagnostic rigoureuse, une capacité de résolution de problèmes poussée, et une patience à toute épreuve face à des systèmes non documentés, tout en m'exerçant à restaurer la fiabilité d'équipements industriels et de loisir.",
    descriptionEn: "Reverse engineering and repairing electronic and mechanical systems (pinball boards, robot cleaners, communication protocols) are very stimulating exercises for me. I enjoy dissecting the intimate workings of faulty equipment to identify the root cause and perform the appropriate corrective actions. This practice builds a rigorous diagnostic methodology, strong problem-solving skills, and unfailing patience when faced with undocumented systems, while helping me to restore the reliability of industrial and leisure equipment."
  },
  {
    id: 'pro3', type: 'PRO', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop',
    title: 'Scripting & Automatisation', titleEn: 'Scripting & Automation',
    description: "Je conçois quelques scripts pour automatiser la gestion d'infrastructures et l'optimisation des ressources. Qu'il s'agisse de réguler l'énergie via des flux d'API domotiques, de configurer des systèmes d'exploitation ou de déployer des chaînes logicielles en bloc, j'aborde l'informatique avec une logique d'industrialisation et d'automatisation. Cet attrait pour le scripting développe ma rigueur dans l'application de procédures d'installation simples mais souvent chronophages, et ma capacité à éliminer les tâches répétitives pour gagner en efficacité.",
    descriptionEn: "I design several scripts to automate infrastructure management and resource optimization. Whether it involves regulating energy via home automation API streams, configuring operating systems, or deploying software chains in bulk, I approach IT with an industrialization mindset and automation. This attraction to scripting develops my rigor in applying simple but often time-consuming installation procedures and my ability to eliminate repetitive tasks to gain efficiency."
  },
  {
    id: 'pro4', type: 'PRO', image: '/kicad_schema.png',
    title: 'Conception & Routage PCB', titleEn: 'PCB Design & Routing',
    description: "Je me passionne pour la transition entre le schéma théorique d'un système et sa réalisation physique à travers la conception de circuits imprimés (PCB). Au-delà de la simple connectique, j'affectionne l'analyse des contraintes physiques du routage : l'optimisation du placement des composants, la gestion de l'intégrité des signaux, l'isolation des pistes de puissance et la conception de plans de masse pour limiter les interférences électromagnétiques (CEM). La maîtrise de KiCad me permet de concevoir des prototypes matériels fiables, qu'ils soient destinés à des architectures embarquées complexes ou à tout autre type de système électronique sur-mesure.",
    descriptionEn: "I am passionate about the transition from a system's theoretical schematic to its physical realization through Printed Circuit Board (PCB) design. Beyond simple connectivity, I enjoy analyzing the physical constraints of routing: optimizing component placement, managing signal integrity, isolating power tracks, and designing ground planes to limit electromagnetic interference (EMI). Mastering KiCad allows me to design reliable hardware prototypes, whether intended for complex embedded architectures or any other type of custom electronic system."
  },
  // PERSO
  {
    id: 'perso1', type: 'PERSO', image: '/running.jpg',
    title: 'Course à pied & Endurance', titleEn: 'Running & Endurance',
    description: "Je pratique la course à pied de manière très régulière depuis 1 an, avec pour objectif de finir un marathon en moins de 3h30. Ce qui me plaît particulièrement dans cette discipline, c'est la recherche perpétuelle de l'amélioration et le dépassement de soi au quotidien. L'entraînement forge l'endurance et la résilience : il apprend à persévérer face à la douleur physique et mentale, où l'abandon n'est jamais une option. Ma récente victoire de catégorie lors de ma plus longue course officielle est venue récompenser cet engagement. Au-delà de la condition physique, ce sport m'apporte une structure et une rigueur mentale solides, des atouts précieux qui m'accompagnent dans tous mes projets professionnels comme personnels.",
    descriptionEn: "I have been practicing endurance running on a very regular basis for the past year, with the goal of completing a marathon in under 3:30. What I particularly enjoy about this discipline is the continuous quest for self-improvement on a daily basis. Training builds endurance and resilience: it teaches you to persevere through physical and mental pain, where quitting is never an option. My recent category win in my longest official race rewarded this commitment. Beyond mere physical fitness, this sport provides me with solid structure and mental rigor, valuable assets that support me in all my professional and personal projects."
  },
  {
    id: 'perso2', type: 'PERSO', image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=2071&auto=format&fit=crop',
    title: 'Échecs & Analyse Stratégique', titleEn: 'Chess & Strategic Analysis',
    description: "Je joue aux échecs très régulièrement en ligne sur Chess.com et au sein d'un groupe d'amis depuis plus de 5 ans. Ma pratique se concentre particulièrement sur l'étude approfondie des structures d'ouvertures, le calcul tactique de variantes de jeu sous la pression du temps avec les formats Blitz et Rapide, et l'évaluation continue des positions. Ce jeu m'exerce à la prise de décision rapide et à l'analyse stratégique. Il forge une forte capacité de réflexion logique face à des situations comportant de multiples variables changeantes. Gérer son temps sous stress tout en conservant une objectivité absolue sur ses propres erreurs sont des compétences clés que le jeu m'aide à consolider.",
    descriptionEn: "I have been playing chess very regularly online on Chess.com and with a group of friends for over 5 years. My practice focuses particularly on the in-depth study of opening structures, tactical calculation of game variations under time pressure with the Blitz and Rapid formats, and continuous position evaluation. This game trains me in rapid decision-making and strategic analysis. It builds a strong capacity for logical thinking in situations with multiple changing variables. Managing time under stress while maintaining absolute objectivity regarding one's own mistakes are key skills that chess helps me consolidate."
  },
  {
    id: 'perso3', type: 'PERSO', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop',
    title: 'Immersion Internationale & Adaptabilité', titleEn: 'International Immersion & Adaptability',
    description: "Dans le cadre de mon stage de BUT, j'ai eu l'opportunité d'effectuer un séjour prolongé au Japon à Tokyo. Si l'IUT facilite la mise en relation pour le stage, j'ai dû gérer la totalité de mon voyage en parfaite autonomie. Cette immersion m'a demandé d'organiser l'intégralité de la logistique dans un environnement totalement nouveau. Au-delà du défi personnel, cette expérience m'a poussé à surmonter la barrière linguistique au quotidien et à faire preuve d'une grande flexibilité face à des contraintes culturelles radicalement différentes. Savoir s'adapter, résoudre des problèmes logistiques imprévus et s'intégrer rapidement dans un nouvel écosystème sont des atouts relationnels et managériaux essentiels que j'ai pu forger sur le terrain.",
    descriptionEn: "As part of my BUT internship, I had the opportunity to undertake an extended stay in Tokyo, Japan. While the IUT facilitated the initial internship connection, I had to manage my entire trip completely independently. This immersion required me to organize all logistics in a completely new environment. Beyond the personal challenge, this experience pushed me to overcome the daily language barrier and demonstrate great flexibility in the face of radically different cultural constraints. Knowing how to adapt, solve unforeseen logistical problems, and quickly integrate into a new ecosystem are essential interpersonal and managerial skills that I was able to forge in the field."
  },
  {
    id: 'perso4', type: 'PERSO', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop',
    title: 'E-sport & Stratégie d\'Équipe', titleEn: 'E-sports & Team Strategy',
    description: "Je pratique régulièrement le jeu vidéo en équipe sur des titres compétitifs (Rainbow Six, Overwatch, League of Legends). Cette pratique forge des compétences essentielles de communication sous pression et de prise de décision rapide. Elle m'exerce à traiter un flux important d'informations visuelles et auditives en temps réel pour opérer des choix tactiques optimaux. De plus, elle développe un leadership distribué : je suis capable d'alterner de manière fluide entre une position de commandement, pour formuler des directives stratégiques claires, et une position d'exécution rigoureuse lorsque la situation l'exige. Cette habitude d'agir de façon synchronisée face à l'imprévu constitue un véritable atout pour la conduite de projets techniques collaboratifs.",
    descriptionEn: "I regularly play team-based video games on competitive titles (Rainbow Six, Overwatch, League of Legends). This practice builds essential skills in communication under pressure and rapid decision-making. It trains me to process a lot of visual and auditory information in real-time to make optimal tactical choices. Furthermore, it develops distributed leadership: I am able to fluidly alternate between a command position, formulating clear strategic directives, and a rigorous execution role when the situation demands it. This habit of acting synchronously in the face of the unexpected is a real asset for leading collaborative technical projects."
  }
];


function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [projectFilter, setProjectFilter] = useState<'TOP6' | 'ALL' | 'SAE' | 'INDEPENDANT'>('TOP6');
  const [interestTab, setInterestTab] = useState<'PRO' | 'PERSO'>('PRO');
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Gestion du smooth scroll pour les ancres (#)
    const handleGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a[href^="#"]');
      if (target) {
        e.preventDefault();
        const href = target.getAttribute('href');
        if (href && href !== '#') {
          lenis.scrollTo(href, { offset: 0, duration: 1.5 });
        }
      }
    };

    document.addEventListener('click', handleGlobalClick);

    return () => {
      document.removeEventListener('click', handleGlobalClick);
      lenis.destroy();
    };
  }, []);

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="bg-background min-h-screen text-white font-sans selection:bg-primary/30 selection:text-white">
      {/* Navbar Fixe */}
      <nav className={`fixed w-full z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center ${scrolled ? 'bg-background/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
        <span className="text-xl font-display font-bold tracking-tighter text-white">
          Mathieu<span className="text-primary">Boubet</span>
        </span>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8">
            <a href="#presentation" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Présentation', 'About')}</a>
            <a href="#competences" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Compétences', 'Skills')}</a>
            <a href="#parcours" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Parcours', 'Education')}</a>
            <a href="#experience" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Expérience', 'Experience')}</a>
            <a href="#projets" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Projets', 'Projects')}</a>
            <a href="#interets" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Intérêts', 'Interests')}</a>
            <a href="#contact" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Contact', 'Contact')}</a>
          </div>
          <div className="flex gap-2 text-xs font-bold bg-surfaceElevated border border-white/10 rounded-full px-3 py-1.5 ml-4">
            <button onClick={() => setLang('fr')} className={`transition-colors ${lang === 'fr' ? 'text-primary' : 'text-accent/50 hover:text-white'}`}>FR</button>
            <span className="text-white/20">|</span>
            <button onClick={() => setLang('en')} className={`transition-colors ${lang === 'en' ? 'text-primary' : 'text-accent/50 hover:text-white'}`}>EN</button>
          </div>
        </div>
      </nav>

      {/* 1. Présentation (Hero avec Particules) */}
      <Hero />

      {/* 1.5 Présentation (Profil) */}
      <section id="presentation" className="py-24 bg-background relative z-10 border-t border-surfaceElevated">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-surfaceElevated shadow-glass">
                <img src="/profil.png" alt="Mathieu Boubet" className="object-cover w-full h-full" />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
              </div>
            </div>
            <div className="w-full md:w-2/3 space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white uppercase tracking-widest">
                {t('Présentation', 'About Me')}
              </h2>
              <div className="h-1 w-20 bg-primary mb-6"></div>
              <h3 className="text-2xl text-white font-light">{t('Bonjour !', 'Hello!')}</h3>
              <p className="text-accent/80 leading-relaxed text-lg font-light text-justify">
                {t(
                  "Je m'appelle Mathieu Boubet, étudiant en BUT Génie Électrique et Informatique Industrielle (GEII) complété par un DU en Intelligence Artificielle. Mon profil se situe à l'intersection exacte du matériel et du logiciel. De la conception de circuits imprimés (PCB) et la rétro-ingénierie, jusqu'au développement bas niveau ou orienté objet (C#, C++, Python) et l'intégration de systèmes complexes d'acquisition de données. J'aime comprendre le fonctionnement intime des systèmes pour les optimiser, les réparer ou les détourner. Mon objectif est de relever des défis techniques concrets et de concevoir des solutions fiables, de la carte électronique jusqu'à l'application cloud.",
                  "My name is Mathieu Boubet, a student in Electrical Engineering and Industrial Computing (GEII) complemented by a diploma in Artificial Intelligence. My profile sits at the exact intersection of hardware and software. From PCB design and reverse-engineering, to low-level or object-oriented development (C#, C++, Python) and the integration of complex data acquisition systems. I love understanding how systems work deep down to optimize, repair, or repurpose them. My goal is to tackle concrete technical challenges and design reliable solutions, from the physical board up to the cloud application."
                )}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href={lang === 'fr' ? "/cv_fr.pdf" : "/cv_en.pdf"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-surfaceElevated border border-white/10 rounded-lg text-white font-medium hover:border-primary/50 hover:bg-white/5 transition-all">
                  <FileText size={20} className="text-primary" />
                  {t('Mon CV', 'My Resume')}
                </a>
                <a href="https://www.linkedin.com/in/mathieu-boubet/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-surfaceElevated border border-white/10 rounded-lg text-white font-medium hover:border-primary/50 hover:bg-white/5 transition-all">
                  <Linkedin size={20} className="text-blue-500" />
                  LinkedIn
                </a>
                <a href="https://github.com/MathieuBoubet" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-surfaceElevated border border-white/10 rounded-lg text-white font-medium hover:border-primary/50 hover:bg-white/5 transition-all">
                  <Github size={20} className="text-white" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Compétences Clés (Bento Grid 2x2) */}
      <section id="competences" className="py-24 bg-surfaceElevated relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 uppercase tracking-widest">{t('Compétences', 'Skills')}</h2>
            <div className="h-1 w-20 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Concevoir */}
            <div className="bg-background rounded-2xl p-8 border border-white/5 group hover:border-emerald-500/30 transition-colors shadow-glass flex flex-col relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-5 scale-150 transform translate-x-1/4 translate-y-1/4">
                <PenTool size={120} />
              </div>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-500 border border-emerald-500/20">
                  <PenTool size={24} />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{t('Concevoir', 'Design')}</h3>
              </div>
              <p className="text-accent/70 font-light leading-relaxed relative z-10">
                {t(
                  "Analyse du besoin, architecture système, choix technologiques justifiés et conception de cartes électroniques.",
                  "Requirements analysis, system architecture, justified technological choices and electronic board design."
                )}
              </p>
            </div>

            {/* Vérifier */}
            <div className="bg-background rounded-2xl p-8 border border-white/5 group hover:border-violet-500/30 transition-colors shadow-glass flex flex-col relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-5 scale-150 transform translate-x-1/4 translate-y-1/4">
                <CheckCircle2 size={120} />
              </div>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="p-3 bg-violet-500/10 rounded-lg text-violet-500 border border-violet-500/20">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{t('Vérifier', 'Verify')}</h3>
              </div>
              <p className="text-accent/70 font-light leading-relaxed relative z-10">
                {t(
                  "Validation métrologique, analyse des écarts dimensionnels sur PCB, respect des plans de tests et procédures de vérification strictes.",
                  "Metrological validation, dimensional gap analysis on PCB, adherence to test plans and strict verification procedures."
                )}
              </p>
            </div>

            {/* Implanter */}
            <div className="bg-background rounded-2xl p-8 border border-white/5 group hover:border-amber-500/30 transition-colors shadow-glass flex flex-col relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-5 scale-150 transform translate-x-1/4 translate-y-1/4">
                <Cpu size={120} />
              </div>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500 border border-amber-500/20">
                  <Cpu size={24} />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{t('Implanter', 'Implement')}</h3>
              </div>
              <p className="text-accent/70 font-light leading-relaxed relative z-10">
                {t(
                  "Industrialisation prototype, soudure CMS/Traversant, câblage structuré, intégration mécanique et mise en service sur banc de test.",
                  "Prototype industrialization, SMD/Through-hole soldering, structured wiring, mechanical integration and test bench commissioning."
                )}
              </p>
            </div>

            {/* Maintenir */}
            <div className="bg-background rounded-2xl p-8 border border-white/5 group hover:border-blue-500/30 transition-colors shadow-glass flex flex-col relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-5 scale-150 transform translate-x-1/4 translate-y-1/4">
                <Activity size={120} />
              </div>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500 border border-blue-500/20">
                  <Activity size={24} />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{t('Maintenir', 'Maintain')}</h3>
              </div>
              <p className="text-accent/70 font-light leading-relaxed relative z-10">
                {t(
                  "Diagnostic de pannes, correction de dysfonctionnements matériels/logiciels, optimisation continue et maintien en condition opérationnelle.",
                  "Fault diagnosis, hardware/software malfunction correction, continuous optimization and operational maintenance."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Parcours (Timeline) */}
      <section id="parcours" className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 uppercase tracking-widest">{t('Parcours Académique', 'Academic Journey')}</h2>
            <div className="h-1 w-20 bg-primary mx-auto"></div>
          </div>
          <Timeline />
        </div>
      </section>

      {/* 3.5. Expérience */}
      <section id="experience" className="py-24 bg-surfaceElevated relative z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 uppercase tracking-widest">{t('Expérience', 'Experience')}</h2>
            <div className="h-1 w-20 bg-primary mx-auto"></div>
          </div>

          <div className="bg-background border border-white/10 rounded-2xl p-8 md:p-12 shadow-glass hover:border-primary/30 transition-all duration-500 group">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="md:w-1/3 w-full flex-shrink-0">
                <div className="aspect-video md:aspect-square rounded-xl overflow-hidden bg-slate-800 border border-slate-700 relative shadow-glass">
                  <img src="/TFT.jpg" alt="Projet TFT" className="object-cover w-full h-full opacity-70 hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none"></div>
                </div>
              </div>
              <div className="md:w-2/3 space-y-4">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-primary font-bold tracking-wider uppercase text-sm">{t('Stage Technique', 'Technical Internship')}</span>
                  <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">{t('Japon (Labo. de Recherche)', 'Japan (Research Lab)')}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">{t("Conception de Système d'Acquisition & Validation Bioélectronique", 'Acquisition System Design & Bioelectronic Validation')}</h3>
                <p className="text-accent/70 leading-relaxed font-light text-lg">
                  {t(
                    "Conception matérielle et logicielle d'un système d'acquisition de données pour une matrice bioélectronique TFT. J'ai mené le développement du firmware Arduino et de l'interface Python (Tkinter) pour piloter l'extraction des données. Face aux contraintes du protocole de mesure différentiel, j'ai pris l'initiative de redessiner entièrement l'architecture matérielle : routage complet d'un circuit multicouche (PCB 4 couches) sous KiCad, avec intégration d'un module de sécurité par relais opto-isolé (PhotoMOS) et multiplexage optimisé par diodes.",
                    "Hardware and software design of a data acquisition system for a TFT bioelectronic matrix. I led the development of the Arduino firmware and the Python interface (Tkinter) to control data extraction. Faced with the constraints of the differential measurement protocol, I took the initiative to completely redesign the hardware architecture: full routing of a multilayer circuit (4-layer PCB) in KiCad, integrating a safety module via opto-isolated relay (PhotoMOS) and optimized diode multiplexing."
                  )}
                </p>
                <ul className="space-y-2 mt-4">
                  <li className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-primary mt-1">▹</span>
                    {t("Conception et routage de la version finale d'un PCB (V3.1) adapté à de nouvelles contraintes (CEM, différentiel).", "Design and routing of the final version of a PCB (V3.1) adapted to new constraints (EMC, differential).")}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-primary mt-1">▹</span>
                    {t("Vérification et validation expérimentale en milieu ionique (Analyseur d'impédance Agilent 4294A).", "Verification and experimental validation in an ionic environment (Agilent 4294A Impedance Analyzer).")}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-primary mt-1">▹</span>
                    {t("Maintenance et diagnostic matériel (dépannage CMS, résolution de courts-circuits, ajout de sécurité PhotoMOS).", "Maintenance and hardware diagnostics (SMD troubleshooting, resolving short circuits, adding PhotoMOS security).")}
                  </li>
                </ul>
                <button
                    onClick={() => setIsExperienceModalOpen(true)}
                    className="mt-6 px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/80 transition-colors inline-flex items-center gap-2"
                >
                    {t('Explorer en détail', 'Explore in detail')}
                    <span className="text-xl leading-none">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExperienceModal 
        isOpen={isExperienceModalOpen} 
        onClose={() => setIsExperienceModalOpen(false)} 
      />

      {/* 4. Projets */}
      <section id="projets" className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 uppercase tracking-widest">{t('Projets', 'Projects')}</h2>
            <div className="h-1 w-20 bg-primary mx-auto mb-8"></div>

            {/* Filtres de Projets */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button
                onClick={() => setProjectFilter('TOP6')}
                className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 border ${projectFilter === 'TOP6' ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(var(--color-primary),0.5)]' : 'bg-surfaceElevated border-white/10 text-accent/60 hover:border-primary/50 hover:text-white'}`}
              >
                {t('Top 6', 'Top 6')}
              </button>
              <button
                onClick={() => setProjectFilter('ALL')}
                className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 border ${projectFilter === 'ALL' ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(var(--color-primary),0.5)]' : 'bg-surfaceElevated border-white/10 text-accent/60 hover:border-primary/50 hover:text-white'}`}
              >
                {t('Tous', 'All')}
              </button>
              <button
                onClick={() => setProjectFilter('SAE')}
                className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 border ${projectFilter === 'SAE' ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(var(--color-primary),0.5)]' : 'bg-surfaceElevated border-white/10 text-accent/60 hover:border-primary/50 hover:text-white'}`}
              >
                {t('Académiques', 'Academic')}
              </button>
              <button
                onClick={() => setProjectFilter('INDEPENDANT')}
                className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 border ${projectFilter === 'INDEPENDANT' ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(var(--color-primary),0.5)]' : 'bg-surfaceElevated border-white/10 text-accent/60 hover:border-primary/50 hover:text-white'}`}
              >
                {t('Personnels', 'Personal')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects
              .filter(p => {
                if (projectFilter === 'TOP6') {
                  return ['radiogonio', 'saas-leadgen', 'iot-enphase', 'flipper', 'ia-games', 'robot'].includes(p.id);
                }
                if (projectFilter === 'ALL') return true;
                return p.category === projectFilter;
              })
              // Tri pour le TOP 6 afin de mettre le projet phare en premier
              .sort((a, b) => {
                if (projectFilter === 'TOP6') {
                  if (a.isFlagship) return -1;
                  if (b.isFlagship) return 1;
                }
                return 0;
              })
              .map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onClick={handleOpenProject}
                />
              ))}
          </div>
        </div>
      </section>

      {/* 4.5 Centres d'intérêts */}
      <section id="interets" className="py-24 bg-surfaceElevated relative z-10 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 uppercase tracking-widest">{t("Centres d'intérêts", "Interests")}</h2>
            <div className="h-1 w-20 bg-primary mx-auto mb-8"></div>

            {/* Tabs */}
            <div className="flex justify-center gap-4 mb-12">
              <button
                onClick={() => setInterestTab('PRO')}
                className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 border ${interestTab === 'PRO' ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(var(--color-primary),0.5)]' : 'bg-surfaceElevated border-white/10 text-accent/60 hover:border-primary/50 hover:text-white'}`}
              >
                {t('Professionnel', 'Professional')}
              </button>
              <button
                onClick={() => setInterestTab('PERSO')}
                className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 border ${interestTab === 'PERSO' ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(var(--color-primary),0.5)]' : 'bg-surfaceElevated border-white/10 text-accent/60 hover:border-primary/50 hover:text-white'}`}
              >
                {t('Personnel', 'Personal')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {interestsData.filter(i => i.type === interestTab).map(interest => (
              <div
                key={interest.id}
                onClick={() => setSelectedInterest(interest)}
                className="group relative cursor-pointer rounded-2xl overflow-hidden aspect-square border border-white/10 shadow-glass hover:border-primary/50 transition-all duration-500"
              >
                <img src={interest.image} alt={interest.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end transform group-hover:-translate-y-2 transition-transform duration-500">
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider text-center leading-snug">
                    {lang === 'fr' ? interest.title : interest.titleEn}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Contact Footer */}
      <footer id="contact" className="py-20 bg-background relative z-10 border-t border-surfaceElevated">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">

            <div className="text-center md:text-left flex-1">
              <h3 className="text-2xl font-display font-bold text-white mb-2 uppercase tracking-widest">{t('Contact', 'Contact')}</h3>
              <p className="text-accent/60 font-light mb-4">{t('Disponibilité pour stage ou alternance.', 'Available for internship or work-study programs.')}</p>
              <div className="flex flex-col sm:flex-row gap-4 items-center md:items-start justify-center md:justify-start">
                <a href={lang === 'fr' ? "/cv_fr.pdf" : "/cv_en.pdf"} download className="px-6 py-2 bg-primary text-white font-medium rounded hover:bg-blue-600 transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                  {t('Télécharger CV', 'Download Resume')}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="https://github.com/MathieuBoubet" target="_blank" rel="noopener noreferrer" className="p-3 bg-surfaceElevated rounded border border-white/5 text-white hover:border-primary hover:text-primary transition-colors shadow-glass">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/mathieu-boubet/" target="_blank" rel="noopener noreferrer" className="p-3 bg-surfaceElevated rounded border border-white/5 text-white hover:border-primary hover:text-primary transition-colors shadow-glass">
                <Linkedin size={20} />
              </a>
              <a href="mailto:mathieu.boubet@exemple.fr" className="p-3 bg-surfaceElevated rounded border border-white/5 text-white hover:border-primary hover:text-primary transition-colors shadow-glass">
                <Mail size={20} />
              </a>
            </div>

          </div>

          <div className="text-center mt-20 text-accent/30 text-xs font-mono tracking-widest">
            © 2026 Portfolio Mathieu Boubet
          </div>
        </div>
      </footer>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={handleCloseModal}
        project={selectedProject}
      />

      {/* Modal Centres d'intérêts */}
      {selectedInterest && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSelectedInterest(null)}></div>
          <div className="relative bg-surfaceElevated border border-white/10 rounded-2xl overflow-hidden w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]">
            <button
              onClick={() => setSelectedInterest(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-primary text-white rounded-full transition-colors z-10 border border-white/20"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <div className="h-64 sm:h-80 relative overflow-hidden shrink-0 bg-slate-900">
              <img src={selectedInterest.image} alt={selectedInterest.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-surfaceElevated via-surfaceElevated/50 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <span className="text-xs font-mono text-primary uppercase tracking-widest mb-2 block">{selectedInterest.type === 'PRO' ? t('Professionnel', 'Professional') : t('Personnel', 'Personal')}</span>
                <h3 className="text-3xl font-bold text-white uppercase tracking-widest">{lang === 'fr' ? selectedInterest.title : selectedInterest.titleEn}</h3>
              </div>
            </div>
            <div className="p-8 overflow-y-auto">
              <p className="text-accent/80 font-light leading-relaxed text-justify text-lg">
                {lang === 'fr' ? selectedInterest.description : selectedInterest.descriptionEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

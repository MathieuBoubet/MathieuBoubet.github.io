import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import { Linkedin, Mail, PenTool, CheckCircle2, Cpu, Github, Activity, Target, FileText } from 'lucide-react';
import ProjectModal from './components/ProjectModal';
import ProjectCard from './components/ProjectCard';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import { projects, type Project } from './data/projectsData';
import { useLanguage } from './context/LanguageContext';

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [projectFilter, setProjectFilter] = useState<'TOP6' | 'ALL' | 'SAE' | 'INDEPENDANT'>('TOP6');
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
            <a href="#experience" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Expérience', 'Experience')}</a>
            <a href="#parcours" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Parcours', 'Education')}</a>
            <a href="#projets" className="text-sm font-medium text-accent/80 hover:text-primary transition-colors">{t('Projets', 'Projects')}</a>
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
              <h3 className="text-2xl text-white font-light">{t('Salut !', 'Hi there!')}</h3>
              <p className="text-accent/80 leading-relaxed text-lg font-light text-justify">
                {t(
                  "Je m'appelle Mathieu Boubet et je suis étudiant en BUT Génie Électrique et Informatique Industrielle (GEII), complété par un DU en Intelligence Artificielle. J'occupe aujourd'hui une position hybride entre le Hardware et le Software, travaillant notamment sur la conception de systèmes embarqués, l'exploitation de données et le développement asynchrone. Passionné par les sciences du numérique et les nouvelles technologies, j'aspire à travailler sur des projets d'ingénierie complexes et innovants afin de continuer d'élargir mon expertise technique.",
                  "My name is Mathieu Boubet and I am a student in Electrical Engineering and Industrial Computing (GEII), complemented by a University Diploma in Artificial Intelligence. Today, I hold a hybrid position between Hardware and Software, working notably on embedded systems design, data mining, and asynchronous development. Passionate about digital sciences and new technologies, I aspire to work on complex and innovative engineering projects to further expand my technical expertise."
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
                  "Analyse du besoin, architecture système, choix technologiques justifiés (LM35DZ) et conception de cartes électroniques (DCP/DCD).",
                  "Requirements analysis, system architecture, justified technological choices (LM35DZ) and electronic board design (DCP/DCD)."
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
                <div className="aspect-video md:aspect-square rounded-xl overflow-hidden bg-slate-800 border border-slate-700 relative">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-4 text-center">
                    <span className="font-mono text-sm uppercase mb-2">[{t('Espace Image', 'Image Placeholder')}]</span>
                    <span className="text-xs">{t('Photo du stage au Japon', 'Photo of Japan internship')}</span>
                  </div>
                </div>
              </div>
              <div className="md:w-2/3 space-y-4">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-primary font-bold tracking-wider uppercase text-sm">{t('Stage Technique', 'Technical Internship')}</span>
                  <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2 py-1 rounded">{t('Japon', 'Japan')}</span>
                </div>
                <h3 className="text-3xl font-bold text-white">{t('Stage en Ingénierie', 'Engineering Internship')}</h3>
                <p className="text-accent/70 leading-relaxed font-light text-lg">
                  {t(
                    "[Description à venir : Objectifs du stage, responsabilités techniques, projets réalisés sur place, immersion et adaptation aux standards industriels japonais.]",
                    "[Upcoming description: Internship goals, technical responsibilities, projects carried out on-site, immersion and adaptation to Japanese industrial standards.]"
                  )}
                </p>
                <ul className="space-y-2 mt-4">
                  <li className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-primary mt-1">▹</span>
                    {t("Immersion dans un environnement technique et culturel international.", "Immersion in an international technical and cultural environment.")}
                  </li>
                  <li className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-primary mt-1">▹</span>
                    {t("Analyse et résolution de problématiques spécifiques.", "Analysis and resolution of specific engineering problems.")}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                  return ['radiogonio', 'saas-leadgen', 'iot-enphase', 'fintech-arbitrage', 'ia-games', 'robot'].includes(p.id);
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
    </div>
  );
}

export default App;

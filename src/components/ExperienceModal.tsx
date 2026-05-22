import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Wrench, ShieldAlert, ChevronLeft, ChevronRight, Activity, Cpu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ExperienceModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const images = [
    '/stage_tokyo_1.jpg',
    '/stage_tokyo_2.jpg',
    '/stage_tokyo_3.jpg'
];

const ExperienceModal: React.FC<ExperienceModalProps> = ({ isOpen, onClose }) => {
    const { t, lang } = useLanguage();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Carousel auto-scroll
    useEffect(() => {
        if (!isOpen) return;
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [isOpen]);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6" data-lenis-prevent="true">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-background/90 backdrop-blur-md"
                />
                
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto overscroll-contain bg-surfaceElevated border border-slate-700 rounded-2xl shadow-2xl custom-scrollbar flex flex-col"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-background/50 backdrop-blur-sm rounded-full hover:bg-slate-700 transition-colors z-20"
                    >
                        <X size={24} />
                    </button>

                    {/* Header & Carousel */}
                    <div className="relative h-64 sm:h-80 lg:h-96 w-full bg-slate-900 overflow-hidden flex-shrink-0 group">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={currentImageIndex}
                                src={images[currentImageIndex]}
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 0.6, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.8 }}
                                className="absolute inset-0 w-full h-full object-cover"
                                alt={`Stage Tokyo ${currentImageIndex + 1}`}
                            />
                        </AnimatePresence>

                        <div className="absolute inset-0 bg-gradient-to-t from-surfaceElevated via-surfaceElevated/50 to-transparent" />
                        
                        {/* Carousel Controls */}
                        <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/50 hover:bg-primary/80 text-white rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all z-10">
                            <ChevronLeft size={24} />
                        </button>
                        <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/50 hover:bg-primary/80 text-white rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all z-10">
                            <ChevronRight size={24} />
                        </button>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                            {images.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(idx); }}
                                    className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-primary w-6' : 'bg-white/50 hover:bg-white/80'}`}
                                />
                            ))}
                        </div>

                        <div className="absolute bottom-0 left-0 p-6 sm:p-10 w-full z-10">
                            <div className="flex flex-wrap gap-3 mb-3">
                                <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-bold uppercase tracking-wider">
                                    {t('Stage de 2ème Année', '2nd Year Internship')}
                                </span>
                                <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-800/80 text-slate-300 border border-slate-700 rounded-full text-xs font-mono">
                                    <MapPin size={14} />
                                    {t('Université de Tokyo, Komaba', 'University of Tokyo, Komaba')}
                                </span>
                                <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-800/80 text-slate-300 border border-slate-700 rounded-full text-xs font-mono">
                                    <Calendar size={14} />
                                    {lang === 'fr' ? '8 Avril - 12 Juin' : 'April 8 - June 12'}
                                </span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2 leading-tight">
                                {t("Système d'Acquisition Bioélectronique", "Bioelectronic Acquisition System")}
                            </h2>
                            <p className="text-lg text-slate-300 font-light">
                                {t('Sous la supervision du Dr. Agnes Tixier-Mita', 'Under the supervision of Dr. Agnes Tixier-Mita')}
                            </p>
                        </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-6 sm:p-10 space-y-12">
                        
                        {/* Introduction */}
                        <div className="text-lg text-slate-300 font-light leading-relaxed">
                            <p>
                                {t(
                                    "Immersion totale au cœur d'un laboratoire de recherche de l'Université de Tokyo. Ma mission s'inscrit dans la continuité des travaux de M. N'kaoua (concepteur de la V1). J'ai repris l'architecture matérielle existante pour la modifier et concevoir sa version finale (V3.1), adaptée à de nouvelles contraintes d'acquisition. Ce projet hybride m'a confronté aux exigences de l'ingénierie concrète, mêlant développement bas niveau, conception de circuits imprimés multicouches et instrumentation scientifique poussée.",
                                    "Total immersion in a research laboratory at the University of Tokyo. My mission followed the work of Mr. N'kaoua (designer of V1). I took over the existing hardware architecture to modify it and design its final version (V3.1), adapted to new acquisition constraints. This hybrid project confronted me with the demands of concrete engineering, mixing low-level development, multilayer PCB design, and advanced scientific instrumentation."
                                )}
                            </p>
                        </div>

                        {/* Compétences GEII */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Concevoir & Intégrer */}
                            <div className="bg-background border border-slate-800 rounded-xl p-6 shadow-lg hover:border-primary/30 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                                        <Cpu size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white uppercase tracking-wider">{t('Concevoir & Intégrer', 'Design & Integrate')}</h3>
                                </div>
                                <ul className="space-y-3 text-slate-300 text-sm font-light">
                                    <li className="flex items-start gap-2">
                                        <span className="text-emerald-400 mt-1">▹</span>
                                        {t("Routage complet d'un PCB 4 couches sous KiCad, avec application stricte des normes de Compatibilité Électromagnétique (CEM).", "Complete routing of a 4-layer PCB in KiCad, strictly applying Electromagnetic Compatibility (EMC) standards.")}
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-emerald-400 mt-1">▹</span>
                                        {t("Développement d'une interface homme-machine (IHM) en Python avec Tkinter pour le pilotage et l'enregistrement de l'extraction.", "Development of a Python GUI (Tkinter) for controlling and logging the data extraction.")}
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-emerald-400 mt-1">▹</span>
                                        {t("Programmation du firmware Arduino avec implémentation d'un multiplexage optimisé par diodes (BAV70).", "Arduino firmware programming with implementation of diode-optimized multiplexing (BAV70).")}
                                    </li>
                                </ul>
                            </div>

                            {/* Vérifier & Diagnostiquer */}
                            <div className="bg-background border border-slate-800 rounded-xl p-6 shadow-lg hover:border-violet-500/30 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2 bg-violet-500/10 text-violet-400 rounded-lg">
                                        <Activity size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white uppercase tracking-wider">{t('Vérifier & Diagnostiquer', 'Verify & Diagnose')}</h3>
                                </div>
                                <ul className="space-y-3 text-slate-300 text-sm font-light">
                                    <li className="flex items-start gap-2">
                                        <span className="text-violet-400 mt-1">▹</span>
                                        {t("Campagne d'essais expérimentaux et mesures d'impédances en milieu ionique (simulation de fluide cellulaire).", "Experimental testing campaign and impedance measurements in ionic environments (simulating cellular fluid).")}
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-violet-400 mt-1">▹</span>
                                        {t("Recherche approfondie sur l'établissement du modèle équivalent des transistors TFT.", "In-depth research on establishing the equivalent model for TFT transistors.")}
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-violet-400 mt-1">▹</span>
                                        {t("Utilisation de l'analyseur d'impédance de précision Agilent 4294A pour valider le comportement strictement capacitif.", "Use of the Agilent 4294A Precision Impedance Analyzer to validate the strictly capacitive behavior.")}
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Difficultés & Résilience */}
                        <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-6 sm:p-8 hover:border-blue-500/30 transition-colors">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                                    <Wrench size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{t('Maintenir & Diagnostiquer', 'Maintain & Diagnose')}</h3>
                            </div>
                            <p className="text-slate-300 font-light mb-4">
                                {t("Au cours du projet, une erreur de séquençage de l'alimentation a entraîné la destruction critique d'un multiplexeur (TMUX6209PWR), provoquant un blocage de l'équipement pendant l'approvisionnement des pièces de rechange.", "During the project, a power sequencing error led to the critical destruction of a multiplexer (TMUX6209PWR), causing a hardware blockage while waiting for spare parts.")}
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                                <div className="p-4 bg-background/50 rounded-lg border border-blue-500/10">
                                    <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">{t('Action Corrective', 'Corrective Action')}</h4>
                                    <p className="text-sm text-slate-400 font-light">{t("Rétro-ingénierie et diagnostic immédiat de la carte. En attendant la livraison, réorientation temporaire sur l'assistance technique, notamment la maintenance d'un microscope défectueux au laboratoire.", "Immediate reverse-engineering and hardware diagnostics. While waiting for delivery, temporary pivot to technical assistance, notably the maintenance of a defective microscope in the lab.")}</p>
                                </div>
                                <div className="p-4 bg-background/50 rounded-lg border border-emerald-500/10">
                                    <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">{t('Solution Préventive', 'Preventive Solution')}</h4>
                                    <p className="text-sm text-slate-400 font-light">{t("Refonte du routage de la carte pour intégrer un module de sécurité matérielle opto-isolé robuste utilisant un relais statique PhotoMOS (AQY212EH), isolant totalement les circuits d'une surtension.", "Redesign of the PCB routing to integrate a robust opto-isolated hardware security module using a PhotoMOS solid-state relay (AQY212EH), totally isolating the circuits from overvoltage.")}</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ExperienceModal;

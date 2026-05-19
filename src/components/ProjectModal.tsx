import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, FileDown, MessageSquare } from 'lucide-react';
import type { Project } from '../data/projectsData';
import { useLanguage } from '../context/LanguageContext';

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: Project | null;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, project }) => {
    const { t, lang } = useLanguage();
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

    if (!isOpen || !project) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" data-lenis-prevent="true">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain bg-background border border-slate-700 rounded-3xl shadow-2xl custom-scrollbar"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800/50 rounded-full hover:bg-slate-800 transition-colors z-10"
                    >
                        <X size={20} />
                    </button>

                    <div className="relative h-64 bg-surface overflow-hidden">
                        {/* Background Image */}
                        {project.image && (
                            <div className="absolute inset-0">
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-40 hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                            </div>
                        )}

                        <div className="absolute bottom-0 left-0 p-8 w-full">
                            <div className="flex gap-2 mb-4">
                                {project.isFlagship && (
                                    <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                                        {t('Projet Phare', 'Flagship Project')}
                                    </span>
                                )}
                                {project.date && (
                                    <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 border border-primary/20 rounded-full">
                                        {project.date}
                                    </span>
                                )}
                                {project.tags.map(tag => (
                                    <span key={tag} className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-slate-300 uppercase bg-slate-800/50 border border-slate-700 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <h2 className="text-4xl font-bold text-white mb-2">{lang === 'en' && project.titleEn ? project.titleEn : project.title}</h2>
                            <p className="text-slate-300 max-w-2xl">{lang === 'en' && project.descriptionEn ? project.descriptionEn : project.description}</p>
                        </div>
                    </div>

                    <div className="p-8 space-y-12">

                        {/* Helper to render sections efficiently */}
                        {[project.sections.concevoir, project.sections.verifier, project.sections.implanter, project.sections.maintenir]
                            .filter((section): section is NonNullable<typeof section> => !!section) // Filter out undefined sections safety
                            .map((section, idx) => {
                                const Icon = section.icon;
                                return (
                                    <section key={idx} className="space-y-4">
                                        <div className={`flex items-center gap-3 ${section.color} mb-4`}>
                                            <Icon size={24} />
                                            <h3 className="text-2xl font-bold text-white">{lang === 'en' && section.titleEn ? section.titleEn : section.title}</h3>
                                        </div>
                                        <div className="bg-surface/50 rounded-xl p-6 border border-slate-700/50">
                                            <p className="text-slate-300 leading-relaxed mb-6 font-medium">
                                                {lang === 'en' && section.descriptionEn ? section.descriptionEn : section.description}
                                            </p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {((lang === 'en' && section.detailsEn) ? section.detailsEn : section.details).map((detail, i) => (
                                                    <div key={i} className="flex gap-3 items-start">
                                                        <div className={`mt-1 p-1 rounded-full bg-slate-900/50 ${section.color.replace('text-', 'bg-').replace('400', '500')}/10`}>
                                                            <CheckCircle2 size={12} className={section.color} />
                                                        </div>
                                                        <p className="text-sm text-slate-400">{detail}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </section>
                                );
                            })}
                            
                        {/* Personal Reflection Section */}
                        {project.reflection && (
                            <section className="space-y-4 pt-4">
                                <div className="flex items-center gap-3 text-primary mb-4">
                                    <MessageSquare size={24} />
                                    <h3 className="text-2xl font-bold text-white">
                                        {lang === 'en' ? 'Personal Notes' : 'Note Personnelle'}
                                    </h3>
                                </div>
                                <div className="bg-primary/5 rounded-xl p-6 border-l-4 border-primary">
                                    <p className="text-slate-300 leading-relaxed font-medium italic">
                                        "{lang === 'en' && project.reflectionEn ? project.reflectionEn : project.reflection}"
                                    </p>
                                </div>
                            </section>
                        )}
                            
                        {/* Project Documents Section */}
                        {project.documents && project.documents.length > 0 && (
                            <section className="space-y-4 pt-4">
                                <div className="flex items-center gap-3 text-primary mb-4">
                                    <FileDown size={24} />
                                    <h3 className="text-2xl font-bold text-white">
                                        {lang === 'en' ? 'Project Documents' : 'Documents du Projet'}
                                    </h3>
                                </div>
                                <div className="flex flex-wrap gap-4">
                                    {project.documents.map((doc, idx) => (
                                        <a
                                            key={idx}
                                            href={doc.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 bg-surface/50 hover:bg-slate-700 border border-slate-700 hover:border-primary/50 rounded-xl px-5 py-3 transition-colors duration-200"
                                        >
                                            <FileDown size={20} className="text-primary" />
                                            <span className="text-slate-200 text-sm font-medium">{doc.title}</span>
                                        </a>
                                    ))}
                                </div>
                            </section>
                        )}

                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ProjectModal;

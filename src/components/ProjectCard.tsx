import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Activity } from 'lucide-react';
import type { Project } from '../data/projectsData';
import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
    project: Project;
    onClick: (project: Project) => void;
    index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, index }) => {
    const { t, lang } = useLanguage();
    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => onClick(project)}
            className="group flex flex-col bg-surfaceElevated rounded-xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-300 cursor-pointer shadow-glass hover:shadow-glow h-full"
        >
            <figure className="relative h-56 overflow-hidden bg-background">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surfaceElevated to-transparent opacity-90" />
                
                {project.isFlagship && (
                    <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-glow z-10">
                        {t('Phare', 'Flagship')}
                    </div>
                )}
                

            </figure>

            <div className="p-6 flex flex-col flex-grow">
                <header className="mb-4">
                    <h3 className="text-xl font-display font-bold text-white group-hover:text-primary transition-colors">
                        {lang === 'en' && project.titleEn ? project.titleEn : project.title}
                    </h3>
                    <p className="text-sm font-mono text-accent/50 mt-1 uppercase tracking-wider">
                        {lang === 'en' && project.subtitleEn ? project.subtitleEn : project.subtitle}
                    </p>
                </header>

                <div className="space-y-4 mb-6 flex-grow">
                    <div>
                        <p className="text-sm text-accent/80 leading-relaxed font-light">
                            {lang === 'en' && project.descriptionEn ? project.descriptionEn : project.description}
                        </p>
                    </div>
                    
                    <div className="bg-background/50 p-3 rounded border-l-2 border-primary/50">
                        <div className="flex items-center gap-2 mb-1">
                            <Target size={14} className="text-primary" />
                            <span className="text-xs font-bold text-white uppercase tracking-wider">{t('Objectif', 'Objective')}</span>
                        </div>
                        <p className="text-sm text-accent/70 font-light leading-snug">
                            {lang === 'en' && project.missionEn ? project.missionEn : project.mission}
                        </p>
                    </div>

                    <div className="bg-background/50 p-3 rounded border-l-2 border-emerald-500/50">
                        <div className="flex items-center gap-2 mb-1">
                            <Activity size={14} className="text-emerald-500" />
                            <span className="text-xs font-bold text-white uppercase tracking-wider">{t('Résultat', 'Result')}</span>
                        </div>
                        <p className="text-sm text-accent/70 font-light leading-snug">
                            {lang === 'en' && project.resultEn ? project.resultEn : project.result}
                        </p>
                    </div>
                </div>
                
                <footer className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex gap-2">
                        {project.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="text-[10px] font-bold text-accent/60 bg-white/5 px-2 py-1 rounded">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">
                        {t('Détails', 'Details')} <ArrowRight size={16} />
                    </div>
                </footer>
            </div>
        </motion.article>
    );
};

export default ProjectCard;

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const parcoursData = [
    {
        period: "2024 — 2027 (EN COURS)",
        periodEn: "2024 — 2027 (ONGOING)",
        title: "BUT GEII • Électronique et Systèmes Embarqués",
        titleEn: "GEII Degree • Electronics and Embedded Systems",
        location: "IUT de Bordeaux",
        locationEn: "IUT of Bordeaux",
        description: "Formation théorique et technique",
        descriptionEn: "Theoretical and technical training",
    },
    {
        period: "2024 — 2026 (EN COURS)",
        periodEn: "2024 — 2026 (ONGOING)",
        title: "DU IA • Intelligence Artificielle et Apprentissage Automatique",
        titleEn: "AI Diploma • Artificial Intelligence and Machine Learning",
        location: "Diplôme Universitaire",
        locationEn: "University Diploma",
        description: "",
        descriptionEn: "",
    },
    {
        period: "2023 — 2024",
        periodEn: "2023 — 2024",
        title: "Baccalauréat STI2D • Option Systèmes Information et Numérique",
        titleEn: "STI2D High School Diploma • Information and Digital Systems",
        location: "Mention Bien",
        locationEn: "With Honors",
        description: "",
        descriptionEn: "",
    }
];

const Timeline: React.FC = () => {
    const { lang } = useLanguage();

    return (
        <div className="relative border-l-2 border-primary/30 ml-4 md:ml-1/2">
            {parcoursData.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="mb-10 ml-8 relative"
                >
                    <div className="absolute -left-[41px] top-1.5 w-5 h-5 bg-background border-4 border-primary rounded-full" />
                    
                    <div className="bg-surfaceElevated p-6 rounded-lg border border-white/10 shadow-glass">
                        <span className="text-primary font-bold text-sm mb-2 inline-block">
                            {lang === 'fr' ? item.period : item.periodEn}
                        </span>
                        <h3 className="text-xl font-bold text-white mb-2">
                            {lang === 'fr' ? item.title : item.titleEn}
                        </h3>
                        <div className="flex items-center gap-3 mb-2">
                            {index === 0 && (
                                <img src="/GEII.jpg" alt="Logo IUT de Bordeaux" className="h-8 w-auto rounded border border-slate-700/50" />
                            )}
                            <p className="text-accent/60 font-mono text-sm">{lang === 'fr' ? item.location : item.locationEn}</p>
                        </div>
                        {(item.description || item.descriptionEn) && (
                            <p className="text-slate-300 leading-relaxed font-light">
                                {lang === 'fr' ? item.description : item.descriptionEn}
                            </p>
                        )}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default Timeline;

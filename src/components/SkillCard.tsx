import React from 'react';
import { motion } from 'framer-motion';

interface SkillCardProps {
    title: string;
    description: string;
    icon: any;
    delay?: number;
    color?: string; // Gardé pour compatibilité mais ignoré dans le rendu premium
}

const SkillCard: React.FC<SkillCardProps> = ({ title, description, icon: Icon, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: delay }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="group relative p-8 rounded-2xl bg-surfaceElevated border border-white/5 shadow-glass hover:shadow-glow hover:border-white/10 transition-colors duration-smooth cursor-default overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

            <div className="relative z-10 flex flex-col items-start gap-4">
                <div className="p-3 rounded-xl bg-surface border border-white/10 shadow-glass group-hover:border-primary/30 transition-colors duration-smooth">
                    <Icon size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold text-accent group-hover:text-primary transition-colors duration-smooth">
                    {title}
                </h3>
                <p className="text-accent/60 leading-relaxed font-light text-sm">
                    {description}
                </p>
            </div>
        </motion.div>
    );
};

export default SkillCard;

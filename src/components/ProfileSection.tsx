import { motion } from 'framer-motion';
import { MapPin, Download, GraduationCap, Activity, FileText } from 'lucide-react';

const ProfileSection = () => {
    return (
        <section id="a-propos" className="container mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                {/* Left Column: Profile Card & Map */}
                <div className="lg:col-span-5 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-surface/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8"
                    >
                        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start mb-8">
                            {/* Photo Placeholder */}
                            <div className="relative group shrink-0">
                                <div className="w-32 h-32 rounded-full bg-slate-800 border-4 border-slate-700 overflow-hidden relative shadow-xl">

                                    <img
                                        src="/profile.jpg"
                                        alt="Profile Placeholder"
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    />
                                </div>
                                <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-slate-900 p-2 rounded-full border-4 border-slate-900">
                                    <GraduationCap size={18} />
                                </div>
                            </div>

                            <div className="text-center md:text-left">
                                <h2 className="text-2xl font-bold text-white mb-1">Étudiant BUT2 GEII</h2>
                                <p className="text-emerald-400 font-medium text-sm flex items-center justify-center md:justify-start gap-1">
                                    <MapPin size={14} /> IUT de Bordeaux - Gradignan
                                </p>
                            </div>
                        </div>

                        {/* Interactive Google Map Iframe */}
                        <div className="rounded-xl overflow-hidden border border-slate-700 shadow-lg mb-6 h-48 relative group">
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight={0}
                                marginWidth={0}
                                src="https://maps.google.com/maps?width=100%25&height=100%25&hl=fr&q=IUT%20de%20Bordeaux,%2015%20Rue%20Naudet,%2033170%20Gradignan+(IUT%20de%20Bordeaux)&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                                className="filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                            >
                            </iframe>
                            <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur text-xs text-white px-2 py-1 rounded border border-slate-700 pointer-events-none">
                                15 Rue Naudet
                            </div>
                        </div>

                        {/* CV Downloads */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                                <FileText size={14} /> Télécharger mon CV
                            </h3>
                            <div className="grid grid-cols-1 gap-3">
                                {/* French Version */}
                                <a
                                    href="/cv_fr.pdf"
                                    download="CV_Mathieu_BOUBET_2025.pdf"
                                    className="flex items-center justify-between p-3 bg-surface hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 rounded-xl group transition-all"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-background rounded-lg text-emerald-400 group-hover:text-emerald-300 transition-colors">
                                            <Download size={18} />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-white font-bold text-sm">Version Française</p>
                                            <p className="text-slate-500 text-xs">PDF • 2025</p>
                                        </div>
                                    </div>
                                </a>

                                {/* English Version */}
                                <a
                                    href="/cv_en.pdf"
                                    download="CV_Mathieu_BOUBET_2025_English.pdf"
                                    className="flex items-center justify-between p-3 bg-surface/50 hover:bg-surface border border-slate-700 hover:border-blue-500/50 rounded-xl group transition-all"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-background rounded-lg text-blue-400 group-hover:text-blue-300 transition-colors">
                                            <Download size={18} />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-white font-bold text-sm">English Version</p>
                                            <p className="text-slate-500 text-xs">PDF • 2025</p>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </div>

                        {/* Habilitations */}
                        <div className="mt-8 pt-6 border-t border-slate-800">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                <Activity size={14} className="text-amber-400" /> Habilitations
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs font-bold">
                                    Autonomie Électrique B0V
                                </span>
                                <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs font-bold">
                                    Exécutant Électrique B1V
                                </span>
                            </div>
                        </div>

                    </motion.div>
                </div>

                {/* Right Column: Education Timeline */}
                <div className="lg:col-span-7">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-surface/50 rounded-xl text-emerald-400 border border-slate-700">
                                <GraduationCap size={32} />
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-white">Parcours Académique</h2>
                                <p className="text-slate-400">Formation théorique et technique</p>
                            </div>
                        </div>

                        <div className="relative border-l border-slate-800 ml-3 space-y-12 py-2">
                            {/* Item 1 */}
                            <div className="relative pl-12">
                                <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                                <span className="text-emerald-400 text-sm font-bold tracking-wider mb-1 block">2024 — 2027 (EN COURS)</span>
                                <h3 className="text-xl font-bold text-white mb-1">BUT GEII • Électronique et Systèmes Embarqués</h3>
                                <div className="flex items-center gap-3 mt-2">
                                    <img src="/GEII.jpg" alt="Logo Université Bordeaux" className="h-8 w-auto rounded border border-slate-700/50" />
                                    <p className="text-slate-400 text-sm">IUT de Bordeaux</p>
                                </div>
                            </div>

                            {/* Item 2 */}
                            <div className="relative pl-12">
                                <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
                                <span className="text-violet-400 text-sm font-bold tracking-wider mb-1 block">2024 — 2026 (EN COURS)</span>
                                <h3 className="text-xl font-bold text-white mb-1">DU IA • Intelligence Artificielle et Apprentissage Automatique</h3>
                                <p className="text-slate-400 text-sm">Diplôme Universitaire</p>
                            </div>

                            {/* Item 3 */}
                            <div className="relative pl-12">
                                <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-slate-600"></div>
                                <span className="text-slate-500 text-sm font-bold tracking-wider mb-1 block">2023 — 2024</span>
                                <h3 className="text-xl font-bold text-white mb-1">Baccalauréat STI2D • Option Systèmes Information et Numérique</h3>
                                <p className="text-slate-400 text-sm">Mention Bien</p>
                            </div>
                        </div>

                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default ProfileSection;

import React, { Suspense, lazy, useState } from 'react';
import { Check, Copy, FileDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../content/profile';
import { StageLoader } from '../components/ui/StageLoader';

const ContactSignalScene = lazy(() => import('../three/ContactSignalScene'));

export const ContactPage: React.FC = () => {
  const { t, pick } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="lab-grid-bg bg-paper py-12 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* High-contrast Dark Obsidian Contact Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-stage-border bg-stage p-7 text-[#F4F3EE] sm:p-10 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={profile.portrait}
                  alt={profile.name}
                  className="h-16 w-16 rounded-full border-2 border-pcb/60 object-cover"
                />
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#34D399]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                    {t('Recherche de stage ingénieur', 'Open for Engineering Internship')}
                  </div>
                  <h1 className="font-display text-2xl font-bold text-[#F4F3EE] sm:text-3xl">
                    {t('Échanger autour d’un projet ou d’un stage', 'Connect on an Internship or Engineering Build')}
                  </h1>
                </div>
              </div>

              <p className="max-w-xl text-sm leading-relaxed text-[#B2B7BF] sm:text-base">
                {t(
                  "Ce portfolio accompagne mon CV pour montrer concrètement mes systèmes matériels, PCB, mesures RF, projets IA et applications web en production. N'hésite pas à m'écrire directement pour échanger techniquement ou discuter d'une opportunité de stage.",
                  'This archive complements my resume by showcasing tangible hardware boards, RF measurements, applied AI pipelines, and production web systems. Reach out directly for technical discussions or internship opportunities.'
                )}
              </p>

              {/* Direct Email + 1-Click Copy */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-3 text-sm font-semibold text-[#0B0F14] transition-opacity hover:opacity-90"
                >
                  <Mail size={16} />
                  {t('M’envoyer un e-mail', 'Email me')}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-3 font-mono text-xs text-[#F4F3EE] transition-colors hover:border-[#34D399]/60"
                >
                  {copied ? <Check size={14} className="text-[#34D399]" /> : <Copy size={14} />}
                  {copied ? t('Adresse copiée !', 'Email copied!') : profile.email}
                </button>
              </div>
            </div>

            {/* Bottom Links & Resumes */}
            <div className="mt-10 space-y-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap gap-3">
                <a
                  href="/cv_fr.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs text-[#F4F3EE] hover:border-[#34D399]"
                >
                  <FileDown size={14} className="text-[#34D399]" />
                  CV Français (PDF)
                </a>
                <a
                  href="/cv_en.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs text-[#F4F3EE] hover:border-[#FBBF24]"
                >
                  <FileDown size={14} className="text-[#FBBF24]" />
                  English Resume (PDF)
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#9CA8B6]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#34D399]" />
                  {pick(profile.location)}
                </span>
                <div className="flex items-center gap-4">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F4F3EE] hover:text-[#34D399]"
                  >
                    <Linkedin size={14} /> LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F4F3EE] hover:text-[#34D399]"
                  >
                    <Github size={14} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3D Harmonic RF / Lissajous Chamber */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <Suspense
              fallback={
                <div className="stage-grid-bg relative h-[300px] w-full overflow-hidden rounded-xl border border-stage-border sm:h-[360px]">
                  <StageLoader
                    visible
                    tone="dark"
                    accentHex="#10B981"
                    titleFr="Initialisation scène RF 3D…"
                    titleEn="Initializing 3D RF scene…"
                    subtitleFr="Analyseur vectoriel 144 MHz"
                    subtitleEn="144 MHz Vector RF Analyzer"
                  />
                </div>
              }
            >
              <ContactSignalScene />
            </Suspense>

            <div className="rounded-xl border border-hairline bg-surface p-5 font-mono text-xs">
              <div className="text-pcb">{t('Sujets privilégiés', 'Focus Areas')}</div>
              <p className="mt-1.5 leading-relaxed text-muted">
                {t(
                  'Systèmes embarqués · Conception PCB KiCad · Radiofréquence / SDR · Instrumentation & Fiabilité · Vision / IA embarquée · Développement Web Full-Stack.',
                  'Embedded Systems · Multilayer KiCad PCB · RF / SDR · Instrumentation & Reliability · Applied AI / Vision · Full-Stack Web Engineering.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

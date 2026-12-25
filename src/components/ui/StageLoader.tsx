import React, { useState } from 'react';
import { Box } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface StageLoaderProps {
  visible?: boolean;
  titleFr?: string;
  titleEn?: string;
  subtitleFr?: string;
  subtitleEn?: string;
  accentHex?: string;
  tone?: 'atelier' | 'dark' | 'transparent';
  className?: string;
}

/**
 * Crisp animated 3D loading overlay shown while WebGL chunks, shaders,
 * procedural PBR textures, and 3D geometries initialize.
 * Replaces empty dark/brown blank canvases with clear visual feedback.
 */
export const StageLoader: React.FC<StageLoaderProps> = ({
  visible = true,
  titleFr = 'Chargement du modèle 3D…',
  titleEn = 'Loading 3D model…',
  subtitleFr = 'Initialisation WebGL, textures & éclairages PBR',
  subtitleEn = 'Initializing WebGL, PBR textures & lighting',
  accentHex = '#10B981',
  tone = 'dark',
  className = '',
}) => {
  const { t } = useLanguage();
  // Retiré après son fondu : ses animations, même invisibles, occuperaient le navigateur en continu
  const [faded, setFaded] = useState(!visible);

  const bgClass =
    tone === 'atelier'
      ? 'bg-[#181412]/95'
      : tone === 'transparent'
        ? 'bg-stage/85 backdrop-blur-sm'
        : 'bg-[#0B0F14]/95';

  if (!visible && faded) return null;

  return (
    <div
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget) setFaded(!visible);
      }}
      aria-live="polite"
      aria-busy={visible}
      className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center p-6 transition-opacity duration-300 ${bgClass} ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {/* Subtle architectural glow */}
      <div
        className="pointer-events-none absolute h-56 w-56 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: accentHex }}
      />

      <div className="relative flex flex-col items-center gap-4 rounded-2xl border border-white/[0.12] bg-[#12161E]/90 px-7 py-6 text-center shadow-2xl backdrop-blur-md">
        {/* Dual precision orbital rings + center 3D icon */}
        <div className="relative flex h-12 w-12 items-center justify-center">
          <span
            className="absolute inset-0 animate-spin rounded-full border-2 border-white/10"
            style={{ borderTopColor: accentHex, animationDuration: '1.1s' }}
          />
          <span
            className="absolute inset-1.5 animate-spin rounded-full border border-white/10"
            style={{
              borderBottomColor: '#F59E0B',
              animationDirection: 'reverse',
              animationDuration: '1.8s',
            }}
          />
          <Box size={18} style={{ color: accentHex }} />
        </div>

        <div className="space-y-1">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F4F3EE]">
            {t(titleFr, titleEn)}
          </div>
          <div className="font-mono text-[10.5px] text-[#9CA8B6]">
            {t(subtitleFr, subtitleEn)}
          </div>
        </div>

        {/* Sleek animated progress rail */}
        <div className="h-1 w-44 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full w-1/2 animate-pulse rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${accentHex}, #F59E0B, transparent)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getFraming } from '../../content/media';

interface LightboxProps {
  image: { src: string; caption: string } | null;
  onClose: () => void;
}

/** Photo agrandie. `<dialog>` gère la touche Échap, garde le clavier à l'intérieur et rend le focus. */
export const Lightbox: React.FC<LightboxProps> = ({ image, onClose }) => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!image || !dialog) return;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      dialog.close();
    };
  }, [image]);

  if (!image) return null;
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // Un clic sur le fond a le dialogue lui-même pour cible
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={image.caption}
      className="m-auto max-h-[94vh] max-w-[min(64rem,94vw)] overflow-hidden rounded-xl border border-white/15 bg-stage p-0 backdrop:bg-[#0B0F14]/90"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-3 top-3 rounded-full bg-black/70 p-2.5 text-white transition-colors hover:bg-black"
        aria-label={t('Fermer', 'Close')}
      >
        <X size={18} />
      </button>
      <img
        src={image.src}
        alt={image.caption}
        style={{ backgroundColor: getFraming(image.src).whole }}
        className="max-h-[80vh] w-full object-contain"
      />
      <p className="border-t border-white/10 p-3 font-mono text-xs text-[#D1D5DB]">{image.caption}</p>
    </dialog>
  );
};

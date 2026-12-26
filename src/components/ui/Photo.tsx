import React from 'react';
import { getFraming, getSmallVersions } from '../../content/media';

interface PhotoProps {
  src: string;
  alt: string;
  /** Largeur d'affichage, au format de l'attribut `sizes` : le navigateur choisit le bon fichier */
  sizes: string;
  className?: string;
  /** Photo recadrée même si elle est d'habitude montrée en entier (très petits cadres) */
  crop?: boolean;
  eager?: boolean;
}

/** Image réduite à la taille du cadre, qu'elle remplit. L'original ne sert que pour l'agrandissement. */
export const Photo: React.FC<PhotoProps> = ({ src, alt, sizes, className = '', crop, eager }) => {
  const small = getSmallVersions(src);
  const { whole, focus } = getFraming(src);
  const showWhole = Boolean(whole) && !crop;
  return (
    <img
      src={small?.src ?? src}
      srcSet={small?.srcSet}
      sizes={small ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: focus, backgroundColor: showWhole ? whole : undefined }}
      className={`h-full w-full ${showWhole ? 'object-contain p-2' : 'object-cover'} ${className}`}
    />
  );
};

/**
 * `ref` à poser sur un bloc animé en CSS : ses animations s'arrêtent quand il sort de l'écran.
 * Une seule animation active, même invisible, oblige le navigateur à recalculer la page à chaque image.
 */
export function pauseOffscreen(el: HTMLElement | null): (() => void) | undefined {
  if (!el || typeof IntersectionObserver === 'undefined') return undefined;
  const observer = new IntersectionObserver((entries) => {
    const last = entries[entries.length - 1];
    el.toggleAttribute('data-offscreen', !last.isIntersecting);
  });
  observer.observe(el);
  return () => observer.disconnect();
}

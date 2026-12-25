type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
};

/**
 * Écart minimal entre deux images 3D : 60 à 100 images/s quel que soit l'écran. Sans lui, un écran
 * 144 ou 240 Hz fait dessiner deux à quatre fois plus d'images, sans gain visible.
 */
export const MIN_FRAME_MS = 9.5;

/** Rend la main au navigateur (clics, défilement, affichage) avant de continuer. */
export function yieldToMain(): Promise<void> {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
      channel.port1.close();
      resolve();
    };
    channel.port2.postMessage(null);
  });
}

/** Attend un moment où le navigateur n'a rien d'autre à faire. */
export function waitIdle(timeoutMs = 1000): Promise<void> {
  return new Promise((resolve) => {
    const win = window as IdleWindow;
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(() => resolve(), { timeout: timeoutMs });
    } else {
      window.setTimeout(resolve, 60);
    }
  });
}

/** Se résout quand le premier texte de la page est à l'écran (tout de suite s'il y est déjà). */
function firstContentPainted(): Promise<void> {
  if (
    document.hidden ||
    typeof PerformanceObserver === 'undefined' ||
    !PerformanceObserver.supportedEntryTypes?.includes('paint') ||
    performance.getEntriesByName('first-contentful-paint').length > 0
  ) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const done = () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      resolve();
    };
    const observer = new PerformanceObserver((list) => {
      if (list.getEntriesByName('first-contentful-paint').length > 0) done();
    });
    const fallback = window.setTimeout(done, 2000);
    observer.observe({ type: 'paint', buffered: true });
  });
}

/**
 * Lance `cb` une fois l'image en cours réellement affichée. Un simple requestAnimationFrame
 * s'exécute *avant* l'affichage : ouvrir WebGL à ce moment retarderait le texte de la page.
 */
export function afterPaint(cb: () => void): () => void {
  let cancelled = false;
  void firstContentPainted().then(() => {
    requestAnimationFrame(() => {
      window.setTimeout(() => {
        if (!cancelled) cb();
      }, 0);
    });
  });
  return () => {
    cancelled = true;
  };
}

/**
 * Déroule un générateur par tranches de quelques millisecondes.
 * `isUrgent` est relu à chaque tranche : une préparation en tâche de fond peut accélérer si le
 * visiteur demande la scène entre-temps.
 */
export async function runSteps<T>(
  steps: Generator<void, T>,
  isUrgent: () => boolean,
  budgetMs = 8
): Promise<T> {
  let sliceStart = performance.now();
  for (;;) {
    const step = steps.next();
    if (step.done) return step.value;
    if (performance.now() - sliceStart >= budgetMs) {
      await (isUrgent() ? yieldToMain() : waitIdle());
      sliceStart = performance.now();
    }
  }
}

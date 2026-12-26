import { useCallback, useEffect, useRef, useState } from 'react';

/** Délai avant de reconstruire : le navigateur refuse souvent un nouveau contexte tout de suite. */
const RETRY_DELAY_MS = 800;
const MAX_RETRIES = 2;

/**
 * Quand la carte graphique retire la 3D d'une page (mise en veille, pilote relancé, mémoire pleine),
 * la scène est reconstruite deux fois au plus, puis `onGiveUp` affiche le texte de remplacement.
 * `attempt` est à mettre dans les dépendances de l'effet qui monte la scène.
 */
export function useStageRecovery(onRetry: () => void, onGiveUp: () => void) {
  const [attempt, setAttempt] = useState(0);
  const retries = useRef(0);
  const timer = useRef<number | null>(null);
  const callbacks = useRef({ onRetry, onGiveUp });

  useEffect(() => {
    callbacks.current = { onRetry, onGiveUp };
  });

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    []
  );

  const handleLost = useCallback(() => {
    if (retries.current >= MAX_RETRIES) {
      callbacks.current.onGiveUp();
      return;
    }
    retries.current += 1;
    callbacks.current.onRetry();
    timer.current = window.setTimeout(() => setAttempt((n) => n + 1), RETRY_DELAY_MS);
  }, []);

  return { attempt, handleLost };
}

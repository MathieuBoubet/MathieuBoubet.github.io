let showroomPrefetched = false;
let workbenchPrefetched = false;

/**
 * Quietly prefetches lazy-loaded Three.js route chunks ahead of navigation
 * (triggered on nav hover/focus or idle callback) so entering 3D views feels instant.
 */
export function prefetchShowroomHall(): void {
  if (showroomPrefetched) return;
  showroomPrefetched = true;
  void import('./ShowroomHallScene');
}

export function prefetchProjectWorkbench(): void {
  if (workbenchPrefetched) return;
  workbenchPrefetched = true;
  void import('./ProjectWorkbenchScene');
}

export function prefetch3DChunksOnIdle(): void {
  if (typeof window === 'undefined') return;
  const run = () => {
    prefetchShowroomHall();
    prefetchProjectWorkbench();
  };
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(run, { timeout: 2800 });
  } else {
    window.setTimeout(run, 1800);
  }
}

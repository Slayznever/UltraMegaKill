const ID_SHAPE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Read the id from a `#<prefix>-<id>` hash. Returns null for any other shape.
 * The prefix is matched literally, so ids may contain hyphens (`#perso-minos-prime`).
 */
export function parseHashId(hash: string, prefix: string): string | null {
  const head = `#${prefix}-`;
  if (!hash.startsWith(head)) return null;
  const id = hash.slice(head.length);
  return ID_SHAPE.test(id) ? id : null;
}

/** Build the canonical hash for a sheet or panel id. */
export const hashFor = (prefix: string, id: string) => `#${prefix}-${id}`;

/** Rewrite the current URL hash without adding a history entry (hashchange does not fire). */
export function replaceHash(hash: string): void {
  try {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
  } catch {
    /* history blocked */
  }
}

/**
 * Land on an element at once, bypassing the global `scroll-behavior: smooth`: on a fresh
 * load the target can sit 10 000 px below and a smooth jump would crawl for seconds.
 * Then re-align while late fonts and images settle — unless the reader already scrolled.
 * Returns a cleanup function that removes the pending timers and listener.
 */
export function landOn(getElement: () => HTMLElement | null): () => void {
  let landedY = -1;
  const align = () => {
    const el = getElement();
    if (!el) return;
    if (landedY >= 0 && Math.abs(window.scrollY - landedY) > 6) return;
    el.scrollIntoView({ behavior: 'instant', block: 'start' });
    landedY = window.scrollY;
  };
  align();
  document.fonts?.ready.then(align).catch(() => {});
  window.addEventListener('load', align);
  const late = window.setTimeout(align, 1400);
  return () => {
    window.clearTimeout(late);
    window.removeEventListener('load', align);
  };
}

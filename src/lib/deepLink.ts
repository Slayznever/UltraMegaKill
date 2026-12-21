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

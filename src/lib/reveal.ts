import { useEffect } from 'react';

/** Overlays and floating controls never take part in the section reveal. */
const SKIP = '.descent-rail, .layer-modal, .dossier, .to-top, [data-no-reveal]';

/**
 * Reveal the direct blocks of each guide section as they enter the viewport, once.
 * Decorative only: blocks keep their layout and stay readable without JS, with the
 * in-site reduced-motion switch, or with the system preference. Each block stops
 * being observed as soon as it is shown.
 */
export function useSectionReveal(route: string) {
  useEffect(() => {
    if (route !== 'guide' || typeof IntersectionObserver === 'undefined') return;
    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(`main .guide-section > *:not(${SKIP})`));
    if (!nodes.length) return;
    root.classList.add('reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.01 }
    );
    nodes.forEach((node) => {
      node.classList.add('reveal-item');
      observer.observe(node);
    });
    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
      nodes.forEach((node) => node.classList.remove('reveal-item', 'is-in'));
    };
  }, [route]);
}

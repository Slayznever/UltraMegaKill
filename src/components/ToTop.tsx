import { useRef, useState, type MouseEvent } from 'react';
import { audio } from '../lib/audio';
import { replaceHash } from '../lib/deepLink';
import { useRafScroll } from '../lib/useRafScroll';
import { useUI } from '../lib/ui';

/** Floating "back to top" anchor: appears once the reader is well past the hero. */
export function ToTop() {
  const { reduced } = useUI();
  const [on, setOn] = useState(false);
  const linkRef = useRef<HTMLAnchorElement | null>(null);

  useRafScroll(() => {
    let show = window.scrollY > 1400;
    // Never sit on top of an actionable control: if a link, button or field is under the
    // floating button (even partially), hide it until the reader scrolls past it.
    const rect = linkRef.current?.getBoundingClientRect();
    if (show && rect) {
      const INSET = 4;
      const points: [number, number][] = [
        [rect.left + rect.width / 2, rect.top + rect.height / 2],
        [rect.left + INSET, rect.top + INSET],
        [rect.right - INSET, rect.top + INSET],
        [rect.left + INSET, rect.bottom - INSET],
        [rect.right - INSET, rect.bottom - INSET],
      ];
      const overControl = points.some(([x, y]) => {
        const stack = document.elementsFromPoint(x, y);
        const under = stack.find((el) => !el.closest('.to-top'));
        return Boolean(under?.closest('a[href], button, input, select, textarea, [role="button"]'));
      });
      if (overControl) show = false;
    }
    setOn(show);
  });

  const goTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    audio.click();
    replaceHash('');
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    // Hand focus to the hero so keyboard and screen-reader readers restart from the top.
    window.requestAnimationFrame(() => document.getElementById('top')?.focus({ preventScroll: true }));
  };

  return (
    <a
      ref={linkRef}
      className={`to-top${on ? ' is-on' : ''}`}
      href="#top"
      onClick={goTop}
      aria-label="Remonter en haut de la page"
      tabIndex={on ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
      <b>HAUT</b>
    </a>
  );
}

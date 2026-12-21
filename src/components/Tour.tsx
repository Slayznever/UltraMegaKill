import { useCallback, useEffect, useRef, useState } from 'react';
import { tourSteps } from '../data/tour';
import { audio } from '../lib/audio';
import { replaceHash } from '../lib/deepLink';
import { useUI } from '../lib/ui';

/** Overlays that own the Escape key while they are open. */
function overlayOpen(): boolean {
  return Boolean(document.querySelector('[aria-modal="true"], dialog[open]'));
}

/**
 * Guided tour: walks the reader through a few sections with previous / next,
 * writes each step to the URL hash, and exits cleanly (button, Escape, finish).
 */
export function Tour({ onClose }: { onClose: () => void }) {
  const { reduced } = useUI();
  const [index, setIndex] = useState(0);
  const total = tourSteps.length;
  const step = tourSteps[Math.min(index, total - 1)]!;
  const dockRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const currentIdRef = useRef(step.id);
  const restoreRaf = useRef(0);
  currentIdRef.current = step.id;

  // Remember the trigger, lock the floating controls, and restore focus on exit.
  useEffect(() => {
    const root = document.documentElement;
    window.cancelAnimationFrame(restoreRaf.current);
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    root.classList.add('tour-on');
    dockRef.current?.focus({ preventScroll: true });
    return () => {
      root.classList.remove('tour-on');
      const trigger = triggerRef.current;
      const triggerRect = trigger?.isConnected ? trigger.getBoundingClientRect() : null;
      const triggerVisible = Boolean(triggerRect && triggerRect.width > 0 && triggerRect.bottom > 0 && triggerRect.top < window.innerHeight);
      const fallback = document.getElementById(currentIdRef.current);
      const target = triggerVisible ? trigger : fallback;
      if (!target) return;
      if (!triggerVisible && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      restoreRaf.current = window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
    };
  }, []);

  // Land on the current step's section.
  useEffect(() => {
    const section = document.getElementById(step.id);
    if (!section) return;
    replaceHash(`#${step.id}`);
    section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [step.id, reduced]);

  const close = useCallback(() => {
    audio.click();
    onClose();
  }, [onClose]);

  const go = (delta: number) => {
    const next = index + delta;
    if (next < 0) return;
    audio.click();
    if (next >= total) {
      onClose();
      return;
    }
    setIndex(next);
  };

  // Follow navigation done elsewhere (side-nav, links): sync on another step, leave otherwise.
  useEffect(() => {
    const onHash = () => {
      const id = window.location.hash.slice(1);
      const next = tourSteps.findIndex((item) => item.id === id);
      if (next >= 0) setIndex(next);
      else onClose();
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [onClose]);

  // Escape leaves the tour, unless a sheet or dialog is open on top of it.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || overlayOpen()) return;
      event.preventDefault();
      audio.click();
      onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const last = index === total - 1;

  return (
    <aside className="tour-dock" role="region" aria-label="Visite guidée" ref={dockRef} tabIndex={-1}>
      <div className="tour-dock__bar">
        <span className="tour-dock__step">
          ÉTAPE {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="tour-dock__label">{step.label}</span>
        <ol className="tour-dock__dots" aria-hidden="true">
          {tourSteps.map((item, i) => (
            <li key={item.id} className={i === index ? 'is-on' : i < index ? 'is-done' : ''} />
          ))}
        </ol>
        <button type="button" className="tour-dock__quit" onClick={close}>
          <span aria-hidden="true">✕</span> QUITTER
        </button>
      </div>
      <div className="tour-dock__body">
        <div className="tour-dock__text" aria-live="polite">
          <p className="tour-dock__title">{step.title}</p>
          <p className="tour-dock__copy">{step.text}</p>
        </div>
        <div className="tour-dock__nav">
          <button
            type="button"
            className="tour-btn"
            aria-disabled={index === 0}
            aria-label="Étape précédente"
            onClick={() => go(-1)}
          >
            <span aria-hidden="true">←</span> PRÉCÉDENT
          </button>
          <button
            type="button"
            className="tour-btn tour-btn--next"
            onClick={() => go(1)}
            aria-label={last ? 'Terminer la visite guidée' : 'Étape suivante'}
          >
            {last ? 'TERMINER' : 'SUIVANT'} <span aria-hidden="true">{last ? '✓' : '→'}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

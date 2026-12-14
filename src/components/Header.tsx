import { useEffect, useRef, useState } from 'react';
import { audio } from '../lib/audio';
import { useUI } from '../lib/ui';
import { BrandSigil } from './Icons';

export function Header() {
  const { spoilers, setSpoilers, reduced, setReduced, sound, setSound } = useUI();
  const [progress, setProgress] = useState(0);
  const raf = useRef(0);
  const barRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const sync = () => document.documentElement.style.setProperty('--top', `${bar.offsetHeight}px`);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (raf.current) return;
      raf.current = window.requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
        raf.current = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf.current) window.cancelAnimationFrame(raf.current);
    };
  }, []);

  const toggleSpoilers = () => {
    audio.click();
    setSpoilers(!spoilers);
  };
  const toggleReduced = () => {
    audio.click();
    setReduced(!reduced);
  };
  const toggleSound = () => {
    setSound(!sound);
    if (!sound) {
      window.setTimeout(() => audio.click(), 40);
    }
  };

  return (
    <header className="topbar" ref={barRef}>
      <div className="topbar__inner">
        <a className="brand" href="#top" aria-label="ULTRAKILL — The Divine Machine, accueil">
          <BrandSigil className="brand__sigil" />
          <span className="brand__text">
            <span className="brand__word">ULTRAKILL</span>
            <span className="brand__sub">THE DIVINE MACHINE</span>
          </span>
        </a>
        <div className="topbar__actions">
          <button
            type="button"
            className={`switch${spoilers ? ' is-on' : ''}`}
            aria-pressed={spoilers}
            onClick={toggleSpoilers}
            title="Afficher ou masquer les révélations majeures"
          >
            <span className="switch__led" aria-hidden="true" />
            <span className="switch__short" aria-hidden="true">SPOIL.</span>
            <span className="switch__full">SPOILERS : {spoilers ? 'AFFICHÉS' : 'MASQUÉS'}</span>
          </button>
          <button
            type="button"
            className={`switch${reduced ? ' is-on' : ''}`}
            aria-pressed={reduced}
            onClick={toggleReduced}
            title="Réduire les animations"
          >
            <span className="switch__led" aria-hidden="true" />
            <span className="switch__short" aria-hidden="true">ANIM.</span>
            <span className="switch__full">ANIMATIONS : {reduced ? 'RÉDUITES' : 'NORMALES'}</span>
          </button>
          <button
            type="button"
            className={`switch${sound ? ' is-on' : ''}`}
            aria-pressed={sound}
            onClick={toggleSound}
            title="Activer ou couper les sons d'interface"
          >
            <span className="switch__led" aria-hidden="true" />
            <span className="switch__short" aria-hidden="true">SON</span>
            <span className="switch__full">SON : {sound ? 'ON' : 'OFF'}</span>
          </button>
          <a className="btn btn--red btn--sm" href="#/play" onClick={() => audio.click()}>
            JOUER <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="topbar__progress" aria-hidden="true">
        <i style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  );
}

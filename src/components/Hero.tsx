import { useEffect, useRef, useState } from 'react';
import { audio } from '../lib/audio';
import { useUI } from '../lib/ui';

function Embers() {
  const { reduced } = useUI();
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    let w = 0;
    let h = 0;
    let parts: { x: number; y: number; r: number; v: number; o: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: 44 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.7 + 0.3,
        v: Math.random() * 0.28 + 0.06,
        o: Math.random() * 0.5 + 0.15,
      }));
    };

    const draw = () => {
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.v;
        p.x += Math.sin(p.y * 0.01) * 0.12;
        if (p.y < -10) {
          p.y = h + 8;
          p.x = Math.random() * w;
        }
        ctx.globalAlpha = p.o;
        ctx.fillStyle = Math.random() > 0.75 ? '#d9a621' : '#ff3b30';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reduced]);

  return <canvas className="hero__embers" ref={ref} aria-hidden="true" />;
}

export function Hero({ onStartTour }: { onStartTour: () => void }) {
  const { reduced } = useUI();
  const [layersLeft, setLayersLeft] = useState(reduced ? 9 : 0);

  useEffect(() => {
    if (reduced) {
      setLayersLeft(9);
      return;
    }
    let value = 0;
    const timer = window.setInterval(() => {
      value += 1;
      setLayersLeft(value);
      if (value >= 9) window.clearInterval(timer);
    }, 130);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero__media" aria-hidden="true">
        <img src="img/hero-v2.webp" alt="" fetchPriority="high" />
        <div className="hero__scan" />
      </div>
      <div className="hero__fx" aria-hidden="true">
        <span className="hero__halo hero__halo--red" />
        <span className="hero__halo hero__halo--copper" />
        <span className="hero__beam" />
      </div>
      <Embers />
      <div className="hero__inner">
        <div className="hero__eyebrow">
          <span>ARCHIVE 2112</span>
          <span>ACCÈS : ENFER</span>
          <span className="hero__live">SIGNAL INSTABLE</span>
        </div>
        <p className="hero__site">ULTRAKILL — THE DIVINE MACHINE</p>
        <h1 id="hero-title" className="hero__title">
          <span>MANKIND IS DEAD.</span>
          <span className="is-blood">BLOOD IS FUEL.</span>
          <span className="is-outline">HELL IS FULL.</span>
        </h1>
        <p className="hero__sub">Un guide interactif de l'Enfer.</p>
        <div className="hero__cta">
          <a className="btn btn--red" href="#/play">
            JOUER <span aria-hidden="true">↗</span>
          </a>
          <a className="btn btn--ghost" href="#jeu">
            COMMENCER LA DESCENTE <span aria-hidden="true">↓</span>
          </a>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              audio.click();
              onStartTour();
            }}
          >
            VISITE GUIDÉE · 7 ÉTAPES <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="hero__foot">
          <div className="hero__counter" aria-live="off">
            <span className="hero__counter-num">{String(layersLeft).padStart(2, '0')}</span>
            <span>
              COUCHES
              <br />
              RESTANTES
            </span>
          </div>
          <p className="hero__disclaimer">
            Guide de fan non officiel. Aucun asset du jeu. ULTRAKILL appartient à ses créateurs.
          </p>
        </div>
      </div>
      <a className="hero__scroll" href="#jeu" aria-label="Faire défiler vers le guide">
        <span>DESCENDRE</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}

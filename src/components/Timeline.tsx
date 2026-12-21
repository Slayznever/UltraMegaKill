import { useEffect, useRef, useState } from 'react';
import { timeline } from '../data/timeline';
import { SectionHead, Spoiler } from './ui';
import { TimelineIcon } from './Icons';

export function Timeline() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState<Set<string>>(new Set());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const middle = window.innerHeight * 0.52;
        const p = (middle - rect.top) / Math.max(1, rect.height);
        setProgress(Math.min(1, Math.max(0, p)));
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>('[data-step]'));
    const observer = new IntersectionObserver(
      (entries) => {
        setInView((prev) => {
          const next = new Set(prev);
          entries.forEach((entry) => {
            if (entry.isIntersecting) next.add((entry.target as HTMLElement).dataset.step!);
          });
          return next;
        });
      },
      { rootMargin: '0px 0px -18% 0px', threshold: 0.15 }
    );
    steps.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="chronologie" className="guide-section" aria-labelledby="chronologie-title">
      <SectionHead
        id="chronologie"
        kicker="06 // LA CHRONOLOGIE"
        title={
          <>
            TOUT A COMMENCÉ
            <br />
            <span className="is-blood">PAR UNE GUERRE.</span>
          </>
        }
        intro="Huit étapes, dans l'ordre. Les faits sont datés quand le jeu donne une date. Le reste est ordonné par causalité, pas par calendrier."
        tag="FAIT"
      />

      <div className="timeline" ref={ref}>
        <div className="timeline__line" aria-hidden="true">
          <i style={{ height: `${progress * 100}%` }} />
        </div>
        <ol>
          {timeline.map((step, index) => (
            <li
              key={step.id}
              data-step={step.id}
              className={`tl-step${inView.has(step.id) ? ' is-in' : ''}`}
            >
              <div className="tl-step__marker" aria-hidden="true">
                <TimelineIcon type={step.icon} />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="tl-step__body">
                <span className="tl-step__label">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.spoiler ? <Spoiler>{step.text}</Spoiler> : step.text}</p>
                <blockquote className={step.quoteKind === 'note' ? 'is-note' : ''}>
                  <p>{step.spoiler ? <Spoiler>{step.quote}</Spoiler> : step.quote}</p>
                  <footer>
                    <cite>{step.quoteSource}</cite>
                  </footer>
                </blockquote>
                <details>
                  <summary>POUR ALLER PLUS LOIN</summary>
                  <p>{step.spoiler ? <Spoiler>{step.more}</Spoiler> : step.more}</p>
                </details>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { timeline, timelineEras } from '../data/timeline';
import { audio } from '../lib/audio';
import { useUI } from '../lib/ui';
import { SectionHead, Spoiler } from './ui';
import { TimelineIcon } from './Icons';

const eraById = (id: string) => timelineEras.find((era) => era.id === id) ?? timelineEras[0]!;

export function Timeline() {
  const { reduced } = useUI();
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
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    );
    steps.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (eraId: string) => {
    const first = timeline.find((item) => item.era === eraId);
    const target = first ? document.getElementById(`tl-${first.id}`) : null;
    if (!target) return;
    audio.click();
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section id="chronologie" className="guide-section timeline-section" aria-labelledby="chronologie-title">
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
        intro={`${timeline.length} étapes dans l'ordre, de la Final War aux Prime Souls, jusqu'à Fraud et à la couche IX encore fermée. Les faits sont datés quand le jeu donne une date ; le reste est ordonné par causalité, pas par calendrier. Chaque étape donne ses repères, ses citations et les fiches liées.`}
        tag="FAIT"
      />

      <div className="tl-nav">
        <span className="tl-nav__label">
          LIGNE DU TEMPS · {timeline.length} ÉTAPES · {timelineEras.length} ÈRES
        </span>
        <div className="tl-nav__eras" role="group" aria-label="Aller à une ère de la chronologie">
          {timelineEras.map((era) => (
            <button key={era.id} type="button" onClick={() => jumpTo(era.id)} title={era.caption}>
              <b>{era.num}</b> {era.name}
              <span aria-hidden="true">{timeline.filter((step) => step.era === era.id).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="timeline" ref={ref}>
        <div className="timeline__line" aria-hidden="true">
          <i style={{ height: `${progress * 100}%` }} />
        </div>
        <ol>
          {timeline.map((step, index) => {
            const era = eraById(step.era);
            const eraStart = index === 0 || timeline[index - 1]?.era !== step.era;
            return (
              <li
                key={step.id}
                id={`tl-${step.id}`}
                data-step={step.id}
                className={`tl-step${inView.has(step.id) ? ' is-in' : ''}${eraStart ? ' is-era-start' : ''}`}
              >
                <div className="tl-step__marker" aria-hidden="true">
                  <TimelineIcon type={step.icon} />
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="tl-step__body">
                  <div className="tl-step__head">
                    <span className="tl-step__label">{step.label}</span>
                    <span className="tl-step__era">
                      ÈRE {era.num} · {era.name}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.spoiler ? <Spoiler>{step.text}</Spoiler> : step.text}</p>
                  <div className="tl-step__marks">
                    <span className="tl-step__marks-title">REPÈRES</span>
                    <ul>
                      {step.marks.map((mark) => (
                        <li key={mark}>{step.spoiler ? <Spoiler>{mark}</Spoiler> : mark}</li>
                      ))}
                    </ul>
                  </div>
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
                  {step.links.length ? (
                    <div className="tl-step__links">
                      {step.links.map((link) => (
                        <a key={link.to} href={link.to} onClick={() => audio.click()}>
                          {link.label} <span aria-hidden="true">→</span>
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

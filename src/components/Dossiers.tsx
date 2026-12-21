import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { dossiers } from '../data/dossiers';
import type { Dossier } from '../data/types';
import { audio } from '../lib/audio';
import { useUI } from '../lib/ui';
import { CopyLink, SectionHead, Tag } from './ui';

const READ_KEY = 'uk-dossiers-lus';
const ACTIVE_KEY = 'uk-dossier-actif';

const hashForDossier = (id: string) => `#dossier-${id}`;

function activeFromHash(): number {
  const match = window.location.hash.match(/^#dossier-([a-z-]+)$/);
  if (!match) return -1;
  return dossiers.findIndex((item) => item.id === match[1]);
}

function loadStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveStored(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage blocked */
  }
}

function readList(): string[] {
  const raw = loadStored(READ_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string' && dossiers.some((d) => d.id === id));
    }
  } catch {
    /* corrupted value */
  }
  return [];
}

function readActive(): number {
  const fromHash = activeFromHash();
  if (fromHash >= 0) return fromHash;
  const index = dossiers.findIndex((d) => d.id === loadStored(ACTIVE_KEY));
  return index >= 0 ? index : 0;
}

function readingMinutes(dossier: Dossier) {
  const words = [dossier.subtitle, dossier.lead, ...dossier.body, ...dossier.facts, dossier.open]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 170));
}

const pad = (value: number) => String(value).padStart(2, '0');

export function Dossiers() {
  const { spoilers, setSpoilers, reduced } = useUI();
  const [active, setActive] = useState(readActive);
  const [read, setRead] = useState<string[]>(readList);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const readerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const focusPanelRef = useRef(false);
  const activeRef = useRef(active);
  activeRef.current = active;

  const dossier = dossiers[active] ?? dossiers[0]!;
  const locked = Boolean(dossier.spoiler) && !spoilers;
  const isRead = read.includes(dossier.id);
  const minutes = useMemo(() => readingMinutes(dossier), [dossier]);
  const readCount = dossiers.filter((item) => read.includes(item.id)).length;

  useEffect(() => {
    saveStored(READ_KEY, JSON.stringify(read));
  }, [read]);

  useEffect(() => {
    saveStored(ACTIVE_KEY, dossier.id);
  }, [dossier.id]);

  useEffect(() => {
    if (!focusPanelRef.current) return;
    focusPanelRef.current = false;
    panelRef.current?.focus({ preventScroll: true });
  }, [active, locked]);

  // Deep links: #dossier-<id> opens the matching dossier on load and on hash change.
  useEffect(() => {
    let landedY = -1;
    let late = 0;
    // 'instant' bypasses the global `scroll-behavior: smooth`: on a fresh load the page
    // can be 13 000 px above the reader and a smooth jump would crawl for seconds.
    // The re-aligns absorb layout shifts from late fonts and images, unless the reader scrolled.
    const align = () => {
      const reader = readerRef.current;
      if (!reader) return;
      if (landedY >= 0 && Math.abs(window.scrollY - landedY) > 6) return;
      reader.scrollIntoView({ behavior: 'instant', block: 'start' });
      landedY = window.scrollY;
    };
    const applyFromHash = (initial: boolean) => {
      const index = activeFromHash();
      if (index < 0) return;
      const same = activeRef.current === index;
      if (!initial && !same) focusPanelRef.current = true;
      setActive(index);
      window.requestAnimationFrame(() => {
        revealTab(index);
        if (initial) {
          align();
          document.fonts?.ready.then(align).catch(() => {});
          window.addEventListener('load', align, { once: true });
          late = window.setTimeout(align, 1400);
        } else {
          // A URL change lands at once, even if the matching dossier is already open (focus it too).
          readerRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
          if (same) panelRef.current?.focus({ preventScroll: true });
        }
      });
    };
    const onHash = () => applyFromHash(false);
    if (activeFromHash() >= 0) applyFromHash(true);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('load', align);
      window.clearTimeout(late);
    };
    // Only refs and state setters are used here; the deep link applies once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const revealTab = (index: number) => {
    const strip = tabsRef.current;
    const tab = tabRefs.current[index];
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth + 4) return;
    const left = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior: reduced ? 'auto' : 'smooth' });
  };

  const select = (index: number, options: { focus?: boolean; turn?: boolean } = {}) => {
    const total = dossiers.length;
    const next = ((index % total) + total) % total;
    if (next === active && !options.focus) return;
    if (options.turn) focusPanelRef.current = true;
    setActive(next);
    audio.click();
    const nextId = dossiers[next]?.id;
    if (nextId) {
      try {
        window.history.replaceState(null, '', hashForDossier(nextId));
      } catch {
        /* history blocked */
      }
    }
    window.requestAnimationFrame(() => {
      revealTab(next);
      if (options.focus) tabRefs.current[next]?.focus();
      if (options.turn) {
        const reader = readerRef.current;
        if (!reader) return;
        const topbar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 0;
        if (reader.getBoundingClientRect().top < topbar + 10) {
          reader.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = index + 1;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = dossiers.length - 1;
    if (next === null) return;
    event.preventDefault();
    select(next, { focus: true });
  };

  const toggleRead = () => {
    audio.click();
    setRead((prev) => (prev.includes(dossier.id) ? prev.filter((id) => id !== dossier.id) : [...prev, dossier.id]));
  };

  return (
    <section id="dossiers" className="guide-section" aria-labelledby="dossiers-title">
      <SectionHead
        id="dossiers"
        kicker="06 // LES DOSSIERS DE L'ENFER"
        title={
          <>
            SIX DOSSIERS.
            <br />
            <span className="is-blood">AUCUNE RÉPONSE FACILE.</span>
          </>
        }
        intro="Le guide rassemble des faits ; ces six textes les relient. Chaque dossier indique son niveau de preuve, ce qu'il faut retenir et ce qui reste ouvert. Deux dossiers révèlent des événements majeurs : ils attendent que les spoilers soient affichés."
      />

      <div className="ld-reader" ref={readerRef}>
        <div className="ld-side">
          <p className="ld-side__label">CHOISIR UN DOSSIER</p>
          <div className="ld-tabs" role="tablist" aria-label="Dossiers thématiques" ref={tabsRef}>
            {dossiers.map((item, index) => {
              const selected = index === active;
              const done = read.includes(item.id);
              return (
                <button
                  key={item.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`ld-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="ld-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`ld-tab${selected ? ' is-active' : ''}`}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="ld-tab__num" aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <span className="ld-tab__name">{item.title}</span>
                  <span className={`ld-tab__mark${done ? ' is-on' : ''}`} aria-hidden="true">
                    {done ? '✓' : ''}
                  </span>
                  {done ? <span className="sr-only"> (lu)</span> : null}
                </button>
              );
            })}
          </div>

          <div className="ld-progress">
            <div className="ld-progress__top" aria-live="polite">
              <span>DOSSIERS LUS</span>
              <b>
                {readCount} / {dossiers.length}
              </b>
            </div>
            <div className="ld-progress__bar" aria-hidden="true">
              {dossiers.map((item) => (
                <i key={item.id} className={read.includes(item.id) ? 'is-on' : ''} />
              ))}
            </div>
          </div>
        </div>

        <div
          ref={panelRef}
          key={dossier.id}
          id="ld-panel"
          className="ld-panel"
          role="tabpanel"
          aria-labelledby={`ld-tab-${dossier.id}`}
          tabIndex={0}
        >
          <div className="ld-panel__top">
            <span className="kicker">
              DOSSIER {pad(active + 1)} / {pad(dossiers.length)}
            </span>
            <Tag value={dossier.tag} />
            <span className="ld-panel__read">LECTURE ~{minutes} MIN</span>
          </div>
          <h3 className="ld-panel__title">{dossier.title}</h3>
          <p className="ld-panel__sub">{dossier.subtitle}</p>
          <div className="ld-panel__rule" aria-hidden="true" />

          {locked ? (
            <div className="ld-lock">
              <span className="kicker">SPOILERS MASQUÉS</span>
              <p>
                Ce dossier révèle des événements majeurs de l&apos;histoire. Active les spoilers pour le lire, ou
                passe au dossier suivant.
              </p>
              <button
                type="button"
                className="btn btn--red btn--sm"
                onClick={() => {
                  focusPanelRef.current = true;
                  setSpoilers(true);
                  audio.click();
                }}
              >
                RÉVÉLER LES SPOILERS
              </button>
            </div>
          ) : (
            <>
              <p className="ld-lead">{dossier.lead}</p>
              <div className="ld-body">
                {dossier.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              <div className="ld-facts">
                <h4>À RETENIR</h4>
                <ul>
                  {dossier.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </div>
              <div className="ld-open">
                <h4>CE QUI RESTE OUVERT</h4>
                <p>{dossier.open}</p>
              </div>
              <div className="ld-links">
                <h4>ALLER PLUS LOIN</h4>
                {dossier.links.map((link) => (
                  <a key={link.to} href={link.to} onClick={() => audio.click()}>
                    {link.label} <span aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
            </>
          )}

          <div className="ld-foot">
            <div className="ld-actions">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                disabled={active === 0}
                onClick={() => select(active - 1, { turn: true })}
              >
                <span aria-hidden="true">←</span> PRÉCÉDENT
              </button>
              <button
                type="button"
                className="btn btn--red btn--sm"
                disabled={active === dossiers.length - 1}
                onClick={() => select(active + 1, { turn: true })}
              >
                SUIVANT <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="ld-end">
              {locked ? null : (
                <button
                  type="button"
                  className={`btn btn--ghost btn--sm ld-read${isRead ? ' is-read' : ''}`}
                  aria-pressed={isRead}
                  onClick={toggleRead}
                >
                  {isRead ? '✓ LU — RETIRER' : 'MARQUER COMME LU'}
                </button>
              )}
              <CopyLink hash={hashForDossier(dossier.id)} className="btn btn--ghost btn--sm ld-copy" />
            </div>
          </div>
        </div>
      </div>

      <div className="ld-outro">
        <p>
          <b>Le simulateur n&apos;est pas le canon.</b> Le jeu relié à ce guide possède sa propre campagne originale,
          l&apos;Abîme (niveaux 30 à 39). Elle ne fait pas partie d&apos;ULTRAKILL et n&apos;entre dans aucun de ces
          dossiers.
        </p>
        <a className="btn btn--ghost btn--sm" href="#/play" onClick={() => audio.click()}>
          OUVRIR LE SIMULATEUR <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { layers } from '../data/layers';
import { audio } from '../lib/audio';
import { readBool, useBodyLock, writeBool } from '../lib/ui';
import { DescentMap } from './DescentMap';
import { SectionHead, Tag } from './ui';

const total = layers.length;

export function Layers() {
  const [selected, setSelected] = useState<number | null>(null);
  const [guided, setGuided] = useState(false);
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [railOn, setRailOn] = useState(false);
  const [flash, setFlash] = useState(false);
  const [painted, setPainted] = useState<boolean>(() => readBool('uk-layer-icons', false));
  const sectionRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const flashTimer = useRef(0);
  const layer = selected !== null ? layers[selected] : null;
  const railIndex = selected ?? visibleIndex;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const rows = Array.from(section.querySelectorAll<HTMLElement>('[data-layer-row]'));
    const sectionObserver = new IntersectionObserver(
      ([entry]) => setRailOn(entry.isIntersecting),
      { rootMargin: '-20% 0px -20% 0px' }
    );
    sectionObserver.observe(section);
    const rowObserver = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (top) {
          const index = Number((top.target as HTMLElement).dataset.layerRow);
          if (!Number.isNaN(index)) setVisibleIndex(index);
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.4, 0.8] }
    );
    rows.forEach((row) => rowObserver.observe(row));
    return () => {
      sectionObserver.disconnect();
      rowObserver.disconnect();
    };
  }, []);

  useBodyLock(selected !== null);

  // The map toggle also dresses each layer sheet with its painted icon.
  function changePainted(next: boolean) {
    setPainted(next);
    writeBool('uk-layer-icons', next);
  }

  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowDown') go(1);
      if (event.key === 'ArrowUp') go(-1);
      if (event.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const items = Array.from(
          panel.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  // Leaving the page by the hash (search result, external link, back button) while a sheet is open:
  // close the sheet silently so the destination owns the scroll and the focus.
  useEffect(() => {
    if (selected === null) return;
    const onHash = () => {
      setSelected(null);
      setGuided(false);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [selected]);

  useEffect(() => {
    if (selected === null) return;
    setFlash(true);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(false), 260);
    return () => window.clearTimeout(flashTimer.current);
  }, [selected]);

  function openLayer(index: number, mode: boolean, origin?: HTMLElement) {
    if (selected === null) lastFocus.current = origin ?? (document.activeElement as HTMLElement);
    setSelected(index);
    setGuided(mode);
    audio.layer(index);
  }

  function closeModal() {
    setSelected(null);
    setGuided(false);
    window.setTimeout(() => {
      if (lastFocus.current?.isConnected) lastFocus.current.focus();
    }, 0);
  }

  // Following a link out of the sheet: the hash change owns scroll and focus, so close silently.
  function followLink() {
    setSelected(null);
    setGuided(false);
    audio.click();
  }

  function go(dir: number) {
    if (selected === null) return;
    const next = Math.min(total - 1, Math.max(0, selected + dir));
    if (next !== selected) {
      setSelected(next);
      audio.layer(next);
    }
  }

  return (
    <section id="enfer" className="guide-section layers-section" aria-labelledby="enfer-title" ref={sectionRef}>
      <SectionHead
        id="enfer"
        kicker="05 // LES COUCHES DE L'ENFER"
        title={
          <>
            NEUF CERCLES.
            <br />
            <span className="is-blood">AUCUNE SORTIE.</span>
          </>
        }
        intro="Chaque couche est un monde, pas une salle. La carte de la descente donne la vue d'ensemble : clique une couche pour ouvrir sa fiche. La liste et la descente guidée prennent le relais, avec un son par couche."
        tag="FAIT"
      />

      <div className="descent-head">
        <p>
          De la Bouche de l'Enfer au fond du puits, la profondeur est une promesse. La couche IX n'est pas encore sortie : elle est signalée comme telle, et tout ce qui la concerne est une hypothèse.
        </p>
        <button
          type="button"
          className="btn btn--red btn--sm"
          onClick={(e) => openLayer(0, true, e.currentTarget)}
        >
          DESCENTE GUIDÉE <span aria-hidden="true">↓</span>
        </button>
      </div>

      <DescentMap painted={painted} onPaintedChange={changePainted} onOpen={(index, origin) => openLayer(index, false, origin)} />

      <ol className="layer-list">
        {layers.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              className="layer-row"
              data-layer-row={index}
              style={{ '--layer-color': item.color } as CSSProperties}
              onClick={(e) => openLayer(index, false, e.currentTarget)}
              aria-haspopup="dialog"
            >
              <span className="layer-row__rail" aria-hidden="true">
                <i />
              </span>
              <span className="layer-row__num" aria-hidden="true">{item.number}</span>
              <span className="layer-row__main">
                <span className="layer-row__title">
                  {item.name}
                  {item.status === 'À VENIR' ? <em>NON SORTIE</em> : null}
                </span>
                <span className="layer-row__sub">{item.subtitle}</span>
              </span>
              <span className="layer-row__sin">{item.sin}</span>
              <span className="layer-row__depth">{item.depth}</span>
              <span className="layer-row__go" aria-hidden="true">↗</span>
            </button>
          </li>
        ))}
      </ol>

      <p className="layer-footnote">
        <span aria-hidden="true">▸</span> Les couches I à VIII sont accessibles dans le jeu. La IX est annoncée mais non disponible.
        <br />
        <span aria-hidden="true">▸</span> Les profondeurs affichées sont symboliques : le jeu ne donne pas de valeurs.
      </p>

      <aside className={`descent-rail${railOn ? ' is-on' : ''}`} aria-label="Position dans la descente">
        <span className="descent-rail__label">DESCENTE</span>
        <div className="descent-rail__dots">
          {layers.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={railIndex === index ? 'is-active' : ''}
              style={{ '--layer-color': item.color } as CSSProperties}
              onClick={(e) => openLayer(index, false, e.currentTarget)}
              aria-label={`Couche ${item.number} — ${item.name}`}
              aria-current={railIndex === index ? 'true' : undefined}
            />
          ))}
        </div>
        <span className="descent-rail__depth">{layers[railIndex]?.depth}</span>
      </aside>

      {layer && selected !== null ? (
        <div className="layer-modal" role="presentation" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
          <div
            className={`layer-modal__panel${flash ? ' is-flash' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="layer-title"
            ref={panelRef}
            style={{ '--layer-color': layer.color } as CSSProperties}
          >
            <button ref={closeRef} type="button" className="layer-modal__close" onClick={closeModal} aria-label="Fermer la fiche de la couche">
              ✕
            </button>
            <div className="layer-modal__hero">
              <span className="layer-modal__ghost" aria-hidden="true">{layer.number}</span>
              <div className="layer-modal__hero-inner">
                <span className="layer-modal__kicker">
                  {guided ? 'DESCENTE GUIDÉE' : 'FICHE DE COUCHE'} · {String(selected).padStart(2, '0')} / {String(total - 1).padStart(2, '0')}
                </span>
                <span className="layer-modal__num">COUCHE {layer.number}</span>
                <h3 id="layer-title">{layer.name}</h3>
                <p className="layer-modal__sub">{layer.subtitle} — {layer.depth}</p>
                <div className="layer-modal__tags">
                  <Tag value={layer.status} />
                  <span className="layer-modal__sin">{layer.sin}</span>
                </div>
              </div>
            </div>

            <div className="layer-modal__body">
              <div className="layer-modal__main">
                <p className="layer-modal__summary">{layer.summary}</p>
                <div className="layer-ledger">
                  <div>
                    <span>PUNITION</span>
                    <p>{layer.punishment}</p>
                  </div>
                  <div>
                    <span>ESTHÉTIQUE</span>
                    <p>{layer.aesthetic}</p>
                  </div>
                </div>
                <div className="layer-block">
                  <h4>NIVEAUX PRINCIPAUX</h4>
                  <ul className="level-list">
                    {layer.levels.map((level) => (
                      <li key={level}>{level}</li>
                    ))}
                  </ul>
                </div>
                <div className="layer-block">
                  <h4>ENNEMIS RENCONTRÉS</h4>
                  <div className="enemy-tags">
                    {layer.enemies.map((enemy) => (
                      <span key={enemy}>{enemy}</span>
                    ))}
                  </div>
                </div>
                {layer.note ? <p className="layer-note">{layer.note}</p> : null}
                {layer.links?.length ? (
                  <div className="layer-block layer-links">
                    <h4>FICHES ET SECTIONS LIÉES</h4>
                    <div className="layer-links__row">
                      {layer.links.map((item) => (
                        <a key={item.to} href={item.to} className="layer-link" onClick={followLink}>
                          {item.label} <span aria-hidden="true">→</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
              <aside className="layer-modal__side">
                {painted && layer.iconPainted ? (
                  <figure className="layer-painted">
                    <img
                      src={layer.iconPainted}
                      alt={`Icône peinte originale : ${layer.name} — ${layer.subtitle}`}
                      width={104}
                      height={104}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>
                      <span>ICÔNE PEINTE ORIGINALE</span>
                      <b>
                        {layer.name} · {layer.subtitle}
                      </b>
                    </figcaption>
                  </figure>
                ) : null}
                <div className={`layer-boss${layer.bossImage ? ' has-art' : ''}`}>
                  {layer.bossImage ? <img src={layer.bossImage} alt="" loading="lazy" decoding="async" /> : null}
                  <span>BOSS</span>
                  <strong>{layer.boss}</strong>
                </div>
                <div className="layer-secrets">
                  <h4>SECRETS &amp; DÉTAILS</h4>
                  <ul>
                    {layer.secrets.map((secret) => (
                      <li key={secret}>{secret}</li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>

            <div className="layer-modal__foot">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => go(-1)}
                disabled={selected === 0}
              >
                ← REMONTER
              </button>
              <span className="layer-modal__progress" aria-hidden="true">
                {layers.map((item, index) => (
                  <i key={item.id} className={index === selected ? 'is-on' : ''} style={{ background: index === selected ? item.color : undefined }} />
                ))}
              </span>
              <button
                type="button"
                className="btn btn--red btn--sm"
                onClick={() => go(1)}
                disabled={selected === total - 1}
              >
                {guided ? 'DESCENDRE' : 'COUCHE SUIVANTE'} <span aria-hidden="true">↓</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

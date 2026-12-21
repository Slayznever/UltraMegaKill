import { useEffect, useMemo, useRef, useState } from 'react';
import { bosses, bossById } from '../data/bosses';
import { audio } from '../lib/audio';
import { useBodyLock } from '../lib/ui';
import { CopyLink } from './ui';

type OriginFilter = 'all' | 'game' | 'original';
type SortKey = 'descent' | 'danger' | 'name';

const origins: { value: OriginFilter; label: string }[] = [
  { value: 'all', label: 'TOUS' },
  { value: 'game', label: 'JEU RELIÉ' },
  { value: 'original', label: 'ORIGINALES' },
];

const originCounts: Record<OriginFilter, number> = {
  all: bosses.length,
  game: bosses.filter((boss) => boss.origin === 'game').length,
  original: bosses.filter((boss) => boss.origin === 'original').length,
};

function bossIdFromHash(): string | null {
  const match = window.location.hash.match(/^#boss-([a-z0-9-]+)$/);
  if (!match) return null;
  const found = bosses.find((boss) => boss.id === match[1]);
  return found ? found.id : null;
}

function Diamonds({ value }: { value: number }) {
  return (
    <span className="boss-diamonds" aria-label={`Menace ${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} className={n <= value ? 'is-on' : ''} aria-hidden="true" />
      ))}
    </span>
  );
}

export function BossGallery({ onOpen }: { onOpen: (id: string) => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(() => bossIdFromHash());
  const [origin, setOrigin] = useState<OriginFilter>('all');
  const [sort, setSort] = useState<SortKey>('descent');
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const prevHashRef = useRef('');
  const deepLinkRef = useRef(Boolean(bossIdFromHash()));
  const skipDeepFocusRef = useRef(false);
  const selected = selectedId ? bossById(selectedId) : null;

  useBodyLock(Boolean(selectedId));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedId && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!selectedId && dialog.open) {
      dialog.close();
    }
  }, [selectedId]);

  useEffect(() => {
    const onHash = () => {
      const id = bossIdFromHash();
      if (!id) {
        // Any hash that does not resolve to a boss (#dossier-…, #perso-…, a section, a malformed id)
        // closes the sheet quietly: the new URL owns scroll and focus.
        skipDeepFocusRef.current = true;
        deepLinkRef.current = false;
        setSelectedId((current) => (current ? null : current));
        return;
      }
      skipDeepFocusRef.current = false;
      prevHashRef.current = '';
      deepLinkRef.current = true;
      triggerRef.current = null;
      setSelectedId(id);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const list = useMemo(() => {
    const filtered = bosses.filter((boss) => origin === 'all' || boss.origin === origin);
    if (sort === 'name') return [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    if (sort === 'danger') {
      return [...filtered].sort((a, b) => b.danger - a.danger || a.name.localeCompare(b.name, 'fr'));
    }
    return filtered;
  }, [origin, sort]);

  const open = (id: string, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    const current = window.location.hash;
    prevHashRef.current = current.startsWith('#boss-') ? '' : current;
    deepLinkRef.current = false;
    try {
      window.history.replaceState(null, '', `#boss-${id}`);
    } catch {
      /* history blocked */
    }
    setSelectedId(id);
    audio.click();
  };

  const handleClosed = () => {
    const closedId = selectedId;
    const wasDeepLink = deepLinkRef.current;
    const skipFocus = skipDeepFocusRef.current;
    skipDeepFocusRef.current = false;
    deepLinkRef.current = false;
    setSelectedId(null);
    // Only rewrite a hash that still names a real boss; a malformed #boss-* id is ignored, as on load.
    if (bossIdFromHash()) {
      const restore = prevHashRef.current && !prevHashRef.current.startsWith('#boss-') ? prevHashRef.current : '';
      try {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${restore}`);
      } catch {
        /* history blocked */
      }
    }
    prevHashRef.current = '';
    if (wasDeepLink && closedId && !skipFocus) {
      window.requestAnimationFrame(() => {
        const card = galleryRef.current?.querySelector<HTMLButtonElement>(`.boss-card--${closedId}`);
        if (!card) return;
        // A shared URL must land at once, even when the reader opened it from the glossary far below.
        card.scrollIntoView({ behavior: 'instant', block: 'center' });
        card.focus({ preventScroll: true });
      });
    }
  };

  return (
    <div className="boss-gallery" ref={galleryRef}>
      <div className="boss-gallery__head">
        <h3 className="subhead">
          <span>GALERIE DES BOSS</span>
          <span className="subhead__note">ART DU JEU RELIÉ + ILLUSTRATIONS ORIGINALES · CLIQUER POUR AGRANDIR</span>
        </h3>
        <p>
          Onze gardiens de la descente. V2, Gabriel, Minos Prime, Sisyphus Prime et l&apos;Earthmover viennent du
          jeu web relié à ce guide ; Leviathan, Swordsmachine, Cerberus, Ferryman, Mirror Reaper et Geryon sont des
          illustrations originales. Filtre par origine, trie par menace ou par nom, puis ouvre une fiche pour
          l&apos;agrandir ; quatre boss ont aussi un dossier complet. La couche VIII (Fraud) est représentée par ses
          deux boss : Mirror Reaper en 8-2 et Geryon en 8-4.
        </p>
      </div>

      <div className="boss-tools">
        <div className="filters filters--small" role="group" aria-label="Filtrer les boss par origine">
          {origins.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={origin === item.value}
              className={origin === item.value ? 'is-active' : ''}
              onClick={() => {
                setOrigin(item.value);
                audio.click();
              }}
            >
              {item.label}
              <span>{originCounts[item.value]}</span>
            </button>
          ))}
        </div>
        <label className="sort-select">
          <span>TRIER PAR</span>
          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as SortKey);
              audio.click();
            }}
          >
            <option value="descent">Ordre de la descente</option>
            <option value="danger">Menace</option>
            <option value="name">Nom</option>
          </select>
        </label>
      </div>

      <p className="result-count boss-count" aria-live="polite">
        {list.length} BOSS AFFICHÉ{list.length > 1 ? 'S' : ''}
        {origin === 'game' ? ' · JEU RELIÉ' : origin === 'original' ? ' · ILLUSTRATIONS ORIGINALES' : ''}
      </p>

      {list.length ? (
        <div className="boss-grid">
          {list.map((boss) => {
            const index = bosses.findIndex((item) => item.id === boss.id);
            return (
              <button
                key={boss.id}
                type="button"
                className={`boss-card boss-card--${boss.id}${boss.id === 'earthmover' ? ' boss-card--wide' : ''}`}
                onClick={(event) => open(boss.id, event.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`Voir la fiche de ${boss.name}`}
              >
                <img
                  src={boss.image}
                  alt={`${boss.name} — ${boss.epithet}`}
                  width={800}
                  height={1067}
                  loading="lazy"
                  decoding="async"
                />
                <span className="boss-card__shade" aria-hidden="true" />
                <span className="boss-card__top">
                  <span>{boss.layer.split('/')[0].trim()}</span>
                  <Diamonds value={boss.danger} />
                </span>
                <span className="boss-card__body">
                  <span className="boss-card__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="boss-card__name">{boss.name}</span>
                  <span className="boss-card__epithet">{boss.epithet}</span>
                  <span className="boss-card__open">VOIR LA FICHE ↗</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <p className="empty">AUCUN BOSS NE CORRESPOND À CE FILTRE.</p>
      )}

      <dialog
        ref={dialogRef}
        className={`boss-modal${selected?.id === 'earthmover' ? ' boss-modal--wide' : ''}`}
        aria-labelledby="boss-modal-title"
        onClose={handleClosed}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {selected ? (
          <div className="boss-modal__inner">
            <button
              ref={closeRef}
              type="button"
              className="boss-modal__close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Fermer la fiche du boss"
            >
              ✕
            </button>
            <div className="boss-modal__media">
              <img
                src={selected.image}
                alt={`${selected.name} — ${selected.epithet}`}
                width={800}
                height={1067}
              />
              <span className="boss-modal__layer">{selected.layer}</span>
            </div>
            <div className="boss-modal__content">
              <span className="kicker">FICHE BOSS // {selected.level}</span>
              <h3 id="boss-modal-title">{selected.name}</h3>
              <p className="boss-modal__epithet">{selected.epithet}</p>
              <p className="boss-modal__summary">{selected.summary}</p>
              <dl className="boss-modal__meta">
                <div>
                  <dt>MENACE</dt>
                  <dd>
                    <Diamonds value={selected.danger} /> <b>{selected.danger} / 5</b>
                  </dd>
                </div>
                <div>
                  <dt>ATTAQUES</dt>
                  <dd>{selected.threat}</dd>
                </div>
                <div>
                  <dt>LIEU</dt>
                  <dd>{selected.level}</dd>
                </div>
                <div>
                  <dt>ORIGINE</dt>
                  <dd>{selected.origin === 'game' ? 'Jeu relié à ce guide' : 'Illustration originale du guide'}</dd>
                </div>
              </dl>
              <ul className="boss-modal__facts">
                {selected.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              {selected.quote ? (
                <blockquote className="boss-modal__quote">
                  <p>« {selected.quote} »</p>
                  <cite>{selected.quoteSource}</cite>
                </blockquote>
              ) : null}
              <div className="boss-modal__actions">
                {selected.characterId ? (
                  <button
                    type="button"
                    className="btn btn--red btn--sm"
                    onClick={() => {
                      skipDeepFocusRef.current = true;
                      const id = selected.characterId;
                      dialogRef.current?.close();
                      // Give the character dossier a connected trigger to restore focus to: the card
                      // (card click) or, for a deep link, the matching boss card in the gallery.
                      const back = galleryRef.current?.querySelector<HTMLButtonElement>(`.boss-card--${selected.id}`);
                      (triggerRef.current ?? back)?.focus({ preventScroll: true });
                      if (id) onOpen(id);
                    }}
                  >
                    OUVRIR LE DOSSIER COMPLET <span aria-hidden="true">↗</span>
                  </button>
                ) : (
                  <span className="boss-modal__note">
                    Pas de fiche personnage : ce boss reste dans la galerie et dans sa couche.
                  </span>
                )}
                <CopyLink hash={`#boss-${selected.id}`} className="btn btn--ghost btn--sm" />
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => dialogRef.current?.close()}
                >
                  FERMER
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

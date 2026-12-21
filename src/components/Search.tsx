import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  SEARCH_KINDS,
  SEARCH_LABELS,
  searchCounts,
  searchSite,
  type SearchFilter,
  type SearchItem,
  type SearchKind,
} from '../data/search';
import { audio } from '../lib/audio';
import { useBodyLock } from '../lib/ui';

const LIMIT = 40;

/**
 * Open a search result: the hash owns the destination, so sheets (#perso-, #boss-),
 * dossiers (#dossier-) and glossary terms (#terme-) open through their own deep links.
 * Plain sections are landed on at once and receive focus; the play route renders the
 * guide first, so the landing waits a tick for the target to exist.
 */
function goToResult(to: string) {
  const id = to.slice(1);
  const isDeepLink = /^(perso|boss|dossier|terme)-/.test(id);
  if (window.location.hash !== to) {
    window.location.hash = to;
  } else {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
  if (isDeepLink) return;
  window.setTimeout(() => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }, 90);
}

export function Search({
  open,
  onOpen,
  onClose,
  initialQuery = '',
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  /** Requête préremplie à l'ouverture (liens « rechercher » de l'arsenal). */
  initialQuery?: string;
}) {
  const [query, setQuery] = useState('');
  const initialQueryRef = useRef(initialQuery);
  initialQueryRef.current = initialQuery;
  const [filter, setFilter] = useState<SearchFilter>('all');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const returnRef = useRef<HTMLElement | null>(null);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;
  const listId = useId();
  const optionId = (index: number) => `${listId}-opt-${index}`;

  useBodyLock(open);

  // Global shortcuts: Ctrl/Cmd+K anywhere, "/" outside a text field.
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) return;
        // Works over any sheet or modal: the search takes the top layer.
        onOpenRef.current();
        return;
      }
      if (open) return;
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const target = event.target as HTMLElement | null;
        const tag = target?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
        event.preventDefault();
        onOpenRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Every opening starts from a clean query, takes the top layer above any sheet or modal,
  // and focuses the field. The previously focused element is restored on close.
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    returnRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (dialog && !dialog.open) dialog.showModal();
    setQuery(initialQueryRef.current);
    setFilter('all');
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      window.clearTimeout(timer);
      if (dialog?.open) dialog.close();
    };
  }, [open]);

  const result = useMemo(() => searchSite(query, filter, LIMIT), [query, filter]);
  const items = result.items;

  useEffect(() => {
    setActive(0);
  }, [query, filter]);

  useEffect(() => {
    if (!open) return;
    document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' });
    // optionId is derived from listId, which is stable for the component's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active, items, listId]);

  const restoreFocus = useCallback(() => {
    const previous = returnRef.current;
    window.requestAnimationFrame(() => {
      if (previous?.isConnected && previous !== document.body) previous.focus({ preventScroll: true });
      else document.querySelector<HTMLElement>('.search-trigger')?.focus({ preventScroll: true });
    });
  }, []);

  const close = useCallback(() => {
    onClose();
    restoreFocus();
  }, [onClose, restoreFocus]);

  const choose = useCallback(
    (item: SearchItem) => {
      audio.click();
      onClose();
      // The dialog closes without restoring focus: the destination takes it.
      window.requestAnimationFrame(() => goToResult(item.to));
    },
    [onClose]
  );

  const onPanelKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    // The search sits above other sheets whose Escape / arrow / Tab handlers listen on window:
    // nothing typed in the search may reach them.
    event.stopPropagation();
    if (event.key === 'Escape') {
      event.preventDefault();
      audio.click();
      close();
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!items.length) return;
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActive((index) => (index + direction + items.length) % items.length);
      return;
    }
    if ((event.key === 'Home' || event.key === 'End') && items.length && event.target === inputRef.current) {
      event.preventDefault();
      setActive(event.key === 'Home' ? 0 : items.length - 1);
      return;
    }
    if (event.key === 'Enter' && event.target === inputRef.current) {
      const item = items[active];
      if (!item) return;
      event.preventDefault();
      choose(item);
      return;
    }
    if (event.key === 'Tab') {
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  if (!open) return null;

  const indexByKey = new Map(items.map((item, index) => [item.key, index]));
  const groupKinds: SearchKind[] = [];
  for (const item of items) {
    if (!groupKinds.includes(item.kind)) groupKinds.push(item.kind);
  }
  const groups = groupKinds.map((kind) => ({ kind, entries: items.filter((item) => item.kind === kind) }));
  const trimmed = query.trim();
  const statusText =
    trimmed || filter !== 'all'
      ? `${result.total} RÉSULTAT${result.total > 1 ? 'S' : ''}${
          result.total > items.length ? ` · ${items.length} AFFICHÉS` : ''
        }`
      : `${searchCounts.section} SECTIONS · ${searchCounts.perso} FICHES PERSO · ${searchCounts.boss} FICHES BOSS · ${searchCounts.dossier} DOSSIERS · ${searchCounts.terme} TERMES`;

  return (
    <dialog
      ref={dialogRef}
      className="search-modal"
      aria-labelledby="search-title"
      onCancel={(event) => {
        // Native Escape (focus outside the panel): close the search first, never the sheet below.
        event.preventDefault();
        event.stopPropagation();
        audio.click();
        close();
      }}
      onKeyDown={onPanelKeyDown}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          audio.click();
          close();
        }
      }}
    >
      <div className="search-modal__panel" ref={panelRef}>
        <div className="search-modal__top">
          <div className="search-modal__head">
            <span className="kicker" id="search-title">
              RECHERCHE GLOBALE
            </span>
            <button
              type="button"
              className="search-modal__close"
              onClick={() => {
                audio.click();
                close();
              }}
              aria-label="Fermer la recherche"
            >
              ✕
            </button>
          </div>
          <div className="search-field">
            <span className="search-field__glyph" aria-hidden="true">
              ⌕
            </span>
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={items.length ? optionId(active) : undefined}
              aria-label="Rechercher une section, une fiche, un dossier ou un terme"
              placeholder="UN NOM, UNE IDÉE, UNE COUCHE…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
            {query ? (
              <button
                type="button"
                className="search-field__clear"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="Effacer la recherche"
              >
                ✕
              </button>
            ) : (
              <kbd className="search-field__kbd" aria-hidden="true">
                ÉCHAP
              </kbd>
            )}
          </div>
          <div className="search-filters" role="group" aria-label="Filtrer les résultats">
            {SEARCH_KINDS.map((kind) => (
              <button
                key={kind.id}
                type="button"
                className={filter === kind.id ? 'is-on' : ''}
                aria-pressed={filter === kind.id}
                onClick={() => {
                  audio.click();
                  setFilter(kind.id);
                  // Keep the keyboard in the field: arrows and Enter keep working after a filter click.
                  inputRef.current?.focus();
                }}
              >
                {kind.label}
              </button>
            ))}
          </div>
          <p className="search-status" role="status">
            {statusText}
          </p>
        </div>

        <div className="search-results" id={listId} role="listbox" aria-label="Résultats de la recherche">
          {items.length ? (
            groups.map((group) => (
              <div className="search-group" key={group.kind} role="presentation">
                <p className="search-group__label" role="presentation" aria-hidden="true">
                  {SEARCH_LABELS[group.kind]} <span>{group.entries.length}</span>
                </p>
                {group.entries.map((item) => {
                  const index = indexByKey.get(item.key) ?? 0;
                  return (
                    <div
                      key={item.key}
                      id={optionId(index)}
                      role="option"
                      aria-selected={index === active}
                      className={`search-result${index === active ? ' is-active' : ''}`}
                      onMouseDown={(event) => event.preventDefault()}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => choose(item)}
                    >
                      <span className="search-result__meta">{item.meta}</span>
                      <span className="search-result__body">
                        <span className="search-result__title">{item.title}</span>
                        <span className="search-result__sub">{item.sub}</span>
                      </span>
                      <span className="search-result__go" aria-hidden="true">
                        ↵
                      </span>
                    </div>
                  );
                })}
              </div>
            ))
          ) : (
            <div className="search-empty">
              <p>AUCUN RÉSULTAT POUR « {trimmed} ».</p>
              <p>Essaie un nom de couche, de personnage, de boss, de dossier ou un terme du lexique.</p>
            </div>
          )}
        </div>

        <div className="search-modal__foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> NAVIGUER
          </span>
          <span>
            <kbd>ENTRÉE</kbd> OUVRIR
          </span>
          <span>
            <kbd>ÉCHAP</kbd> FERMER
          </span>
          <span className="search-modal__foot-wide">
            <kbd>CTRL K</kbd> OU <kbd>/</kbd> RECHERCHER
          </span>
        </div>
      </div>
    </dialog>
  );
}

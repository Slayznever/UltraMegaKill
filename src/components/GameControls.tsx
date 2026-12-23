import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_CONTROLS,
  CONTROL_CATEGORIES,
  CONTROL_COUNT,
  CONTROL_IDS,
  controlsForDoubleInput,
  controlsForInput,
  type ControlCategory,
} from '../../game-src/src/game/controls';
import { FAMILIES } from '../../game-src/src/game/weapons/catalog';

const STORAGE_KEY = 'uk-controls-tested-v1';

function readTested(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const valid = new Set(CONTROL_IDS);
    return parsed.filter((id): id is string => typeof id === 'string' && valid.has(id));
  } catch {
    return [];
  }
}

const normalize = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ');

const haystack = (parts: string[]): string => normalize(parts.join(' '));
const compact = (value: string): string => normalize(value).replace(/\s+/g, '');

type FilterId = 'all' | ControlCategory;

/** Les 8 entrées de la roue des armes du HUD (hud.ts), dans l'ordre d'affichage : 1-5, 6, 0, B. */
const wheelEntries = FAMILIES.map((family) => ({
  id: family.id,
  index: family.index,
  key: family.key,
  code: family.code,
  label: family.id === 'arms' ? `${family.name} — POING` : family.id === 'rocket' ? 'ROCKET' : family.name,
}));

export function GameControls() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterId>('all');
  const [testMode, setTestMode] = useState(false);
  const [tested, setTested] = useState<Set<string>>(() => new Set(readTested()));
  const padRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(tested).sort()));
    } catch {
      // Stockage bloqué : la progression reste en mémoire pour la session.
    }
  }, [tested]);

  const mark = (ids: string[]): void => {
    if (!ids.length) return;
    setTested((previous) => {
      let changed = false;
      const next = new Set(previous);
      for (const id of ids) {
        if (!next.has(id)) {
          next.add(id);
          changed = true;
        }
      }
      return changed ? next : previous;
    });
  };

  const toggle = (id: string): void => {
    setTested((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Mode « je teste » : les touches et gestes réels cochent les commandes correspondantes.
  useEffect(() => {
    if (!testMode) return;
    let lastCode = '';
    let lastAt = 0;
    let lastMoveAt = 0;

    const onKey = (event: KeyboardEvent): void => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.repeat) return;
      // Entrée / Espace sur un bouton ou un lien focalisé : laisse le navigateur l'activer.
      const control = target?.closest?.('button, a, [role="button"], summary');
      if (control && (event.code === 'Enter' || event.code === 'NumpadEnter' || event.code === 'Space')) {
        return;
      }
      if (
        (event.ctrlKey || event.metaKey || event.altKey) &&
        !['ControlLeft', 'ControlRight', 'AltLeft', 'AltRight'].includes(event.code)
      ) {
        return;
      }
      const now = performance.now();
      const hit = controlsForInput(event.code);
      const double =
        event.code === lastCode && now - lastAt < 500 ? controlsForDoubleInput(event.code) : [];
      lastCode = double.length ? '' : event.code;
      lastAt = now;
      mark([...hit, ...double]);
      // N'intercepte que les touches réellement mappées (F5, F12… restent au navigateur).
      if ((hit.length || double.length) && event.code !== 'Tab' && event.code !== 'Escape') {
        event.preventDefault();
      }
    };

    const pad = padRef.current;
    const onPointerDown = (event: PointerEvent): void => {
      if (event.pointerType !== 'mouse') return;
      mark(controlsForInput(`Mouse${event.button}`));
    };
    const onWheel = (event: WheelEvent): void => {
      event.preventDefault();
      mark(controlsForInput('Wheel'));
    };
    const onContextMenu = (event: Event): void => event.preventDefault();
    const onPointerMove = (event: PointerEvent): void => {
      if (event.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastMoveAt < 300) return;
      lastMoveAt = now;
      mark(controlsForInput('MouseMove'));
    };

    window.addEventListener('keydown', onKey, true);
    pad?.addEventListener('pointerdown', onPointerDown);
    pad?.addEventListener('wheel', onWheel, { passive: false });
    pad?.addEventListener('contextmenu', onContextMenu);
    pad?.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      pad?.removeEventListener('pointerdown', onPointerDown);
      pad?.removeEventListener('wheel', onWheel);
      pad?.removeEventListener('contextmenu', onContextMenu);
      pad?.removeEventListener('pointermove', onPointerMove);
    };
  }, [testMode]);

  const queryNorm = normalize(query.trim());

  const groups = useMemo(
    () =>
      CONTROL_CATEGORIES.map((category) => {
        const entries = ALL_CONTROLS.filter((entry) => {
          if (category.id !== entry.category) return false;
          if (!queryNorm) return true;
          const text = haystack([
            entry.key,
            compact(entry.key),
            entry.keyAlt ?? '',
            compact(entry.keyAlt ?? ''),
            entry.label,
            entry.detail,
            category.label,
          ]);
          return text.includes(queryNorm);
        });
        return { ...category, entries };
      }),
    [queryNorm],
  );

  const queryCounts = useMemo(() => {
    const counts: Record<FilterId, number> = {
      all: 0,
      deplacement: 0,
      armes: 0,
      modes: 0,
      pause: 0,
      accessibilite: 0,
    };
    for (const group of groups) {
      counts[group.id] = group.entries.length;
      counts.all += group.entries.length;
    }
    return counts;
  }, [groups]);

  const visibleGroups = groups.filter(
    (group) => group.entries.length > 0 && (filter === 'all' || group.id === filter),
  );
  const visibleCount = visibleGroups.reduce((sum, group) => sum + group.entries.length, 0);
  const progress = Math.round((tested.size / CONTROL_COUNT) * 100);

  return (
    <div
      className="kbd"
      id="commandes"
      role="region"
      aria-labelledby="commandes-title"
      ref={rootRef}
      tabIndex={-1}
    >
      <div className="kbd__head">
        <p className="kicker">COMMANDES DU JEU // LUES DANS GAME-SRC</p>
        <h3 className="subhead" id="commandes-title">
          <span>COMMANDES</span>
          <span className="subhead__note">
            {ALL_CONTROLS.length} COMMANDES · FILTRE ET MODE « JE TESTE »
          </span>
        </h3>
        <p className="kbd__lead">
          Toutes les commandes du module : déplacements, armes, modes, pause, reset et accessibilité.
          Les touches par défaut, libellés, familles, modes et réglages sont lus dans{' '}
          <code>game-src/src/game/controls.ts</code>, qui assemble <code>settings.ts</code> et le
          catalogue des armes. Active <b>JE TESTE</b> puis appuie sur les touches de ton clavier : chaque
          commande essayée se coche et reste mémorisée sur cet appareil. Les commandes sans touche
          dédiée (menu pause, réglages) se cochent à la main.
        </p>
      </div>

      <div className="kbd-wheel" id="roue-armes" role="group" aria-label="Roue des armes — 8 entrées">
        <p className="kbd-wheel__title">ROUE DES ARMES (V MAINTENU) — {wheelEntries.length} ENTRÉES</p>
        <ol className="kbd-wheel__list">
          {wheelEntries.map((entry) => (
            <li key={entry.id} data-wheel-item={entry.index} data-family={entry.id} data-code={entry.code}>
              <kbd>{entry.key}</kbd>
              <span>{entry.label}</span>
            </li>
          ))}
        </ol>
        <p className="kbd-wheel__hint">
          MOLETTE : CHANGER D’ARME · RAPPUIE SUR 1-5 / 6 / 0 / B : MODE SUIVANT · 7-8-9 : BRAS DIRECT · X : BRAS SUIVANT
        </p>
      </div>

      <div className="kbd-bar">
        <div className="kbd-bar__test">
          <button
            type="button"
            className={`kbd-btn kbd-btn--test${testMode ? ' is-on' : ''}`}
            aria-pressed={testMode}
            onClick={(event) => {
              const next = !testMode;
              setTestMode(next);
              if (next) {
                // Le focus quitte le bouton : Espace peut alors cocher Saut au lieu d'arrêter le test.
                event.currentTarget.blur();
                rootRef.current?.focus({ preventScroll: true });
              }
            }}
          >
            {testMode ? '■ ARRÊTER LE TEST' : '▶ JE TESTE'}
          </button>
          <p className="kbd-bar__status" role="status" aria-live="polite">
            <b>{tested.size}</b> / {CONTROL_COUNT} essayées
          </p>
          {tested.size > 0 ? (
            <button type="button" className="kbd-btn kbd-btn--reset" onClick={() => setTested(new Set())}>
              EFFACER
            </button>
          ) : null}
        </div>
        <label className="kbd-search">
          <span className="sr-only">Filtrer les commandes</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="FILTRER : SAUT, DASH, R, ARME, PAUSE…"
            autoComplete="off"
            spellCheck={false}
          />
          {query ? (
            <button type="button" onClick={() => setQuery('')} aria-label="Effacer le filtre">
              ×
            </button>
          ) : null}
        </label>
      </div>

      <div
        className="kbd-progress"
        role="progressbar"
        aria-label="Progression du test des commandes"
        aria-valuemin={0}
        aria-valuemax={CONTROL_COUNT}
        aria-valuenow={tested.size}
        aria-valuetext={`${tested.size} commandes sur ${CONTROL_COUNT} essayées`}
      >
        <span style={{ width: `${progress}%` }} />
      </div>

      {testMode ? (
        <>
          <div
            className="kbd-pad"
            ref={padRef}
            role="group"
            aria-label="Zone de test de la souris"
            data-testid="kbd-pad"
          >
            <b>ZONE DE TEST SOURIS</b>
            <small>DÉPLACE LA SOURIS ICI · CLIC GAUCHE · CLIC DROIT · MOLETTE</small>
          </div>
          <p className="kbd-note">
            MODE TEST ACTIF — appuie sur les touches du jeu (ou marque une carte) pour les cocher. Les
            raccourcis « rappuyer sur 1–5, 6, 0 ou B » se valident par un double appui rapide. La
            progression est enregistrée dans ton navigateur.
          </p>
        </>
      ) : null}

      <div className="kbd-chips" role="group" aria-label="Filtrer par catégorie">
        <button
          type="button"
          className="kbd-chip"
          aria-pressed={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          TOUTES <span>{queryCounts.all}</span>
        </button>
        {CONTROL_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            className="kbd-chip"
            aria-pressed={filter === category.id}
            onClick={() => setFilter(category.id)}
          >
            {category.label} <span>{queryCounts[category.id]}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {visibleCount} commande{visibleCount > 1 ? 's' : ''} affichée{visibleCount > 1 ? 's' : ''}.
      </p>

      {visibleGroups.length ? (
        <div className="kbd-groups">
          {visibleGroups.map((group) => (
            <div className="kbd-group" key={group.id}>
              <div className="kbd-group__head">
                <h4>{group.label}</h4>
                <span>{group.note}</span>
              </div>
              <ul className="kbd-grid">
                {group.entries.map((entry) => {
                  const checked = tested.has(entry.id);
                  return (
                    <li key={entry.id}>
                      <article
                        className={`kbd-card${checked ? ' is-checked' : ''}`}
                        data-control={entry.id}
                        data-tested={checked ? 'true' : 'false'}
                      >
                        <div className="kbd-card__top">
                          <kbd className="kbd-card__key">{entry.key}</kbd>
                          {entry.keyAlt ? <span className="kbd-card__alt">{entry.keyAlt}</span> : null}
                          {checked ? (
                            <span className="kbd-card__done">
                              <span aria-hidden="true">✓</span> ESSAYÉE
                            </span>
                          ) : null}
                        </div>
                        <h5 className="kbd-card__label">{entry.label}</h5>
                        <p className="kbd-card__detail">{entry.detail}</p>
                        {testMode ? (
                          <button
                            type="button"
                            className="kbd-card__hit"
                            aria-pressed={checked}
                            aria-label={`${checked ? 'Retirer' : 'Marquer'} « ${entry.label} » ${
                              checked ? 'des commandes essayées' : 'comme commande essayée'
                            }`}
                            onClick={() => toggle(entry.id)}
                          />
                        ) : null}
                      </article>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="kbd-empty">
          <p>
            Aucune commande ne correspond à «{' '}
            {query.trim() || CONTROL_CATEGORIES.find((category) => category.id === filter)?.label || ''} ».
          </p>
          <button
            type="button"
            className="kbd-btn"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
          >
            RÉINITIALISER LES FILTRES
          </button>
        </div>
      )}
    </div>
  );
}

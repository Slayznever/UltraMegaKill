import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { STYLE_NAMES, StyleSystem } from '../../game-src/src/game/style/style';
import {
  STYLE_ACTION_GROUPS,
  STYLE_ACTIONS,
  STYLE_DECAY_DELAY,
  STYLE_POINT_CAP,
  STYLE_TIERS,
  type StyleAction,
} from '../data/gameStyle';
import { audio } from '../lib/audio';
import { fr, nb } from '../lib/format';

interface StyleSnapshot {
  points: number;
  rankIndex: number;
  rankName: string;
  combo: number;
  maxRankIndex: number;
  maxPoints: number;
  intensity: number;
}

const snapshot = (system: StyleSystem): StyleSnapshot => ({
  points: system.points,
  rankIndex: system.rankIndex,
  rankName: system.rankName,
  combo: system.combo,
  maxRankIndex: system.maxRankIndex,
  maxPoints: system.maxPoints,
  intensity: system.intensity(),
});

const sameSnapshot = (a: StyleSnapshot, b: StyleSnapshot): boolean =>
  a.points === b.points &&
  a.rankIndex === b.rankIndex &&
  a.combo === b.combo &&
  a.maxRankIndex === b.maxRankIndex &&
  a.maxPoints === b.maxPoints &&
  a.intensity === b.intensity;

export function StyleGaugePreview() {
  const systemRef = useRef<StyleSystem | null>(null);
  if (!systemRef.current) systemRef.current = new StyleSystem();
  const system = systemRef.current;

  const [view, setView] = useState<StyleSnapshot>(() => snapshot(system));
  const [actionId, setActionId] = useState(STYLE_ACTIONS[0]!.id);
  const [frenzy, setFrenzy] = useState(false);
  const timersRef = useRef<number[]>([]);

  const action = useMemo(
    () => STYLE_ACTIONS.find((item) => item.id === actionId) ?? STYLE_ACTIONS[0]!,
    [actionId],
  );
  const gain = action.group === 'kill' && frenzy ? action.points * 2 : action.points;

  const refresh = useCallback(() => {
    const next = snapshot(system);
    setView((previous) => (sameSnapshot(previous, next) ? previous : next));
  }, [system]);

  const clearChain = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  // Le vrai StyleSystem tourne en direct : décroissance après 2,4 s, combo et rang réels.
  // La boucle ne tourne que lorsque la jauge a des points ou un combo à faire retomber.
  const running = view.points > 0 || view.combo > 0;
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      system.update(dt);
      refresh();
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [running, system, refresh]);

  useEffect(
    () => () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
    },
    [],
  );

  const addOnce = (chosen: StyleAction, isFrenzy: boolean): void => {
    const points = chosen.group === 'kill' && isFrenzy ? chosen.points * 2 : chosen.points;
    system.add(points);
    refresh();
  };

  const handleApply = (): void => {
    clearChain();
    addOnce(action, frenzy);
    audio.click();
  };

  const handleChain = (): void => {
    clearChain();
    audio.click();
    for (let step = 0; step < 5; step++) {
      const id = window.setTimeout(() => {
        addOnce(action, frenzy);
      }, step * 200);
      timersRef.current.push(id);
    }
  };

  const handleDamage = (): void => {
    clearChain();
    system.damagePenalty();
    refresh();
    audio.click();
  };

  const handleReset = (): void => {
    clearChain();
    system.reset();
    refresh();
    audio.click();
  };

  const tier = STYLE_TIERS[view.rankIndex] ?? STYLE_TIERS[0]!;
  const nextTier = STYLE_TIERS[view.rankIndex + 1] ?? null;
  const pointsToNext = nextTier ? Math.max(0, Math.ceil(nextTier.min - view.points)) : null;
  const pct = Math.max(0, Math.min(100, (view.points / STYLE_POINT_CAP) * 100));
  const maxRankName = STYLE_NAMES[view.maxRankIndex] ?? STYLE_NAMES[0];

  return (
    <div
      className="gsy-preview"
      id="style-preview"
      data-points={view.points.toFixed(2)}
      data-rank-index={view.rankIndex}
      data-rank-name={view.rankName}
      data-fill={pct.toFixed(2)}
    >
      <div className="gsy-preview__readout">
        <div className="gsy-preview__rank">
          <span>RANG ACTUEL</span>
          <b id="style-rank" data-rank-index={view.rankIndex}>
            {view.rankName}
          </b>
          <small>
            RANG {view.rankIndex + 1} / {STYLE_NAMES.length} · INTENSITÉ MUSICALE {fr(view.intensity)}
          </small>
        </div>
        <div className="gsy-preview__points">
          <span>POINTS DE STYLE</span>
          <b id="style-value">{nb(Math.floor(view.points))}</b>
          <small>
            / {nb(STYLE_POINT_CAP)} PTS · MAX {nb(Math.floor(view.maxPoints))}
          </small>
        </div>
      </div>

      <div
        className="gsy-gauge"
        id="style-gauge"
        role="progressbar"
        aria-label="Jauge de style"
        aria-valuemin={0}
        aria-valuemax={STYLE_POINT_CAP}
        aria-valuenow={Math.round(view.points)}
        aria-valuetext={`${Math.round(view.points)} points, rang ${view.rankName}`}
      >
        <div className="gsy-gauge__fill" id="style-gauge-fill" style={{ width: `${pct}%` }} />
        {STYLE_TIERS.slice(1).map((item) => (
          <span
            key={item.index}
            className="gsy-gauge__tick"
            style={{ left: `${(item.min / STYLE_POINT_CAP) * 100}%` }}
            title={`${item.name} — ${item.min} pts`}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="gsy-gauge__scale" aria-hidden="true">
        <span>0</span>
        {STYLE_TIERS.slice(1).map((item) => (
          <span
            key={item.index}
            className={item.min % 500 === 0 ? 'is-major' : undefined}
            style={{ left: `${(item.min / STYLE_POINT_CAP) * 100}%` }}
          >
            {item.min}
          </span>
        ))}
      </div>

      <p className="gsy-preview__next" id="style-next">
        {nextTier && pointsToNext !== null
          ? `${nb(pointsToNext)} PTS AVANT ${nextTier.name} (SEUIL ${nb(nextTier.min)})`
          : 'RANG MAXIMUM ATTEINT — ULTRAKILL'}
      </p>
      <dl className="gsy-preview__meta">
        <div>
          <dt>COMBO</dt>
          <dd id="style-combo">×{view.combo}</dd>
        </div>
        <div>
          <dt>MEILLEUR RANG ATTEINT</dt>
          <dd id="style-max-rank">{maxRankName}</dd>
        </div>
        <div>
          <dt>RETOMBÉE</dt>
          <dd id="style-decay">
            −{tier.decayRate} PTS/S APRÈS {fr(STYLE_DECAY_DELAY)} S SANS ACTION
          </dd>
        </div>
      </dl>

      <div className="gsy-preview__controls">
        <div className="gsy-preview__field">
          <label htmlFor="style-action-select">CHOISIS UNE ACTION</label>
          <select
            id="style-action-select"
            value={actionId}
            onChange={(event) => {
              clearChain();
              setActionId(event.target.value);
            }}
          >
            {STYLE_ACTION_GROUPS.map((group) => (
              <optgroup key={group.id} label={group.label}>
                {STYLE_ACTIONS.filter((item) => item.group === group.id).map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label} · +{item.points} PTS
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <label className="gsy-preview__frenzy" htmlFor="style-frenzy">
          <input
            id="style-frenzy"
            type="checkbox"
            checked={frenzy}
            onChange={(event) => {
              clearChain();
              setFrenzy(event.target.checked);
            }}
          />
          <span>FRÉNÉSIE DE SANG (×2 SUR LES KILLS)</span>
        </label>

        <p className="gsy-preview__selected" id="style-selected">
          {action.label} : <b>+{gain} PTS</b> — {action.detail}
        </p>

        <div className="gsy-preview__buttons">
          <button type="button" className="gsy-btn gsy-btn--primary" id="style-apply" onClick={handleApply}>
            APPLIQUER +{gain} PTS
          </button>
          <button type="button" className="gsy-btn" id="style-chain" onClick={handleChain}>
            ENCHAÎNER ×5
          </button>
          <button type="button" className="gsy-btn" id="style-damage" onClick={handleDamage}>
            DÉGÂT ENCAISSÉ ×0,72
          </button>
          <button type="button" className="gsy-btn" id="style-reset" onClick={handleReset}>
            RÉINITIALISER
          </button>
        </div>
        <p className="gsy-preview__hint">
          L’aperçu exécute le vrai <code>StyleSystem</code> de game-src : chaque clic passe par{' '}
          <code>add()</code>, <code>update(dt)</code> fait retomber la jauge après 2,4 s sans action et{' '}
          <code>damagePenalty()</code> applique la pénalité de dégât.
        </p>
      </div>
    </div>
  );
}

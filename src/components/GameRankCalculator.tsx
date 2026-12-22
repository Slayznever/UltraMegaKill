import { useMemo, useRef, useState } from 'react';
import {
  MUTATORS,
  mutatorMultiplier,
  type MutatorDef,
  type MutatorId,
} from '../../game-src/src/game/challenges';
import { DAILY_MODS } from '../../game-src/src/game/dailyMods';
import { fmtTime } from '../../game-src/src/game/engine/mathx';
import { NG_PLUS, RUSH_GRADES, nextRushRank, rushGrade } from '../../game-src/src/game/ranking';
import { RIFT_TIERS, riftGrade, riftTier, riftTierHint } from '../../game-src/src/game/riftRules';
import {
  SCORE_PRESETS,
  riftBossBonus,
  roundScoreGain,
  scoreGains,
  type ScorePreset,
} from '../../game-src/src/game/scoreRules';
import { audio } from '../lib/audio';

type Mode = 'rush' | 'survival' | 'daily' | 'rift';
type ScoreKind = 'base' | 'final';

interface GainRow {
  id: number;
  label: string;
  baseText: string;
}

const MODES: { id: Mode; label: string; note: string }[] = [
  { id: 'rush', label: 'BOSS RUSH', note: 'Mutateurs colonne Boss Rush · Nouveau Jeu + ×1,25.' },
  { id: 'survival', label: 'SURVIE', note: 'Mutateurs colonne Survie · Nouveau Jeu + ×1,25.' },
  { id: 'daily', label: 'DÉFI DU JOUR', note: 'Mutateurs et Nouveau Jeu + ignorés · modificateur du jour.' },
  {
    id: 'rift',
    label: 'FAILLE',
    note: 'Score ×1 · sans mutateurs ni Nouveau Jeu + · paliers I à III : bonus de secteur et de boss et seuils de rang distincts (v1.11).',
  },
];

// Échelle croissante dérivée de RUSH_GRADES (game-src) : C en dessous de B, puis B, A, S, P.
const SCALE: { rank: string; min: number }[] = [
  { rank: 'C', min: 0 },
  ...[...RUSH_GRADES].reverse().map(([rank, min]) => ({ rank, min })),
];

const B_THRESHOLD = RUSH_GRADES.find(([rank]) => rank === 'B')?.[1] ?? 0;
const P_THRESHOLD = RUSH_GRADES.find(([rank]) => rank === 'P')?.[1] ?? 0;

interface NextRank {
  rank: string;
  min: number;
  points: number;
}

/** Rang suivant en FAILLE : barème propre au palier choisi (riftThresholds dans game-src). */
function nextRiftRank(score: number, thresholds: { b: number; a: number; s: number; p: number }): NextRank | null {
  const ladder: [string, number][] = [
    ['B', thresholds.b],
    ['A', thresholds.a],
    ['S', thresholds.s],
    ['P', thresholds.p],
  ];
  for (const [rank, min] of ladder) {
    if (score < min) return { rank, min, points: min - score };
  }
  return null;
}

const DEFAULT_GAINS: Omit<GainRow, 'id'>[] = [
  { label: 'BOSS DE NIVEAU', baseText: '5000' },
  { label: 'BOSS DE NIVEAU', baseText: '5000' },
  { label: 'NIVEAU TERMINÉ', baseText: '2000' },
  { label: 'CRÂNE D’OR', baseText: '1000' },
];

const nb = (value: number): string => String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const fr = (value: number): string => String(Math.round(value * 100) / 100).replace('.', ',');
// Multiplicateur appliqué affiché avec toute sa précision (produit NG+ × mutateurs : jusqu'à 4 décimales).
const fm = (value: number): string => String(Math.round(value * 10000) / 10000).replace('.', ',');

function parseScore(raw: string): number | null {
  const cleaned = raw.trim().replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
  if (!cleaned) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

function parseTime(raw: string): number | null {
  const cleaned = raw.trim().replace(',', '.');
  if (!cleaned) return null;
  if (/^\d+(?:\.\d+)?$/.test(cleaned)) return Number(cleaned);
  const parts = cleaned.split(':');
  if (parts.length < 2 || parts.length > 3) return null;
  const nums = parts.map(Number);
  if (nums.some((part) => !Number.isFinite(part) || part < 0)) return null;
  if (parts.length === 2) {
    if (nums[1]! >= 60) return null;
    return nums[0]! * 60 + nums[1]!;
  }
  if (nums[1]! >= 60 || nums[2]! >= 60) return null;
  return nums[0]! * 3600 + nums[1]! * 60 + nums[2]!;
}

function thresholdFor(rank: string): number {
  return RUSH_GRADES.find(([letter]) => letter === rank)?.[1] ?? 0;
}

export function GameRankCalculator() {
  const [mode, setMode] = useState<Mode>('rush');
  const [scoreKind, setScoreKind] = useState<ScoreKind>('base');
  const [finalText, setFinalText] = useState('30000');
  const [timeText, setTimeText] = useState('08:00');
  const [selected, setSelected] = useState<Set<MutatorId>>(() => new Set());
  const [ngPlus, setNgPlus] = useState(false);
  const [dailyModId, setDailyModId] = useState(DAILY_MODS[0]!.id);
  const [riftTierId, setRiftTierId] = useState(1);
  const [gains, setGains] = useState<GainRow[]>(() => DEFAULT_GAINS.map((gain, index) => ({ id: index + 1, ...gain })));
  const [gainDraft, setGainDraft] = useState('');
  const nextGainId = useRef(DEFAULT_GAINS.length + 1);

  const modeInfo = MODES.find((item) => item.id === mode) ?? MODES[0]!;
  const isRift = mode === 'rift';
  const riftDef = riftTier(riftTierId);
  const thresholds = isRift ? riftDef.thresholds : { b: B_THRESHOLD, a: thresholdFor('A'), s: thresholdFor('S'), p: P_THRESHOLD };
  const scale: { rank: string; min: number }[] = isRift
    ? [
        { rank: 'C', min: 0 },
        { rank: 'B', min: thresholds.b },
        { rank: 'A', min: thresholds.a },
        { rank: 'S', min: thresholds.s },
        { rank: 'P', min: thresholds.p },
      ]
    : SCALE;
  const bThreshold = thresholds.b;
  const pThreshold = thresholds.p;
  const thresholdOf = (letter: string): number =>
    letter === 'B' ? thresholds.b : letter === 'A' ? thresholds.a : letter === 'S' ? thresholds.s : thresholds.p;
  const timeSeconds = parseTime(timeText);
  const timeDisplay = timeText.trim() === '' ? '—' : timeSeconds === null ? 'INVALIDE' : fmtTime(timeSeconds);

  const dailyMod = DAILY_MODS.find((item) => item.id === dailyModId) ?? DAILY_MODS[0]!;
  const activeIds = useMemo(
    () =>
      mode === 'daily' || mode === 'rift'
        ? []
        : MUTATORS.filter((item) => selected.has(item.id)).map((item) => item.id),
    [mode, selected],
  );

  const modeMultFor = (def: MutatorDef): number =>
    mode === 'rush' ? def.rushMult : mode === 'survival' ? def.survivalMult : 1;

  const mutMult =
    mode === 'daily' || mode === 'rift' ? 1 : mutatorMultiplier(activeIds, mode === 'rush', mode === 'survival');
  const ngMult = mode === 'daily' || mode === 'rift' || !ngPlus ? 1 : NG_PLUS.score;
  const configuredMult = mode === 'daily' ? dailyMod.score : mode === 'rift' ? 1 : ngMult * mutMult;
  const appliedMult = scoreKind === 'final' ? 1 : configuredMult;

  const parsedFinal = scoreKind === 'final' ? parseScore(finalText) : null;
  const parsedGains = gains.map((gain) => ({ ...gain, base: parseScore(gain.baseText) }));
  const validGains = parsedGains.filter((gain): gain is GainRow & { base: number } => gain.base !== null);
  const invalidGains = parsedGains.length - validGains.length;
  const gainsScore = useMemo(
    () => scoreGains(validGains.map((gain) => gain.base), appliedMult),
    [gains, appliedMult], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const ready = scoreKind === 'final' ? parsedFinal !== null : validGains.length > 0;
  const finalScore = scoreKind === 'final' ? (parsedFinal ?? 0) : gainsScore.total;
  const singleRound = scoreKind === 'final' ? (parsedFinal ?? 0) : gainsScore.singleRound;
  const roundDiff = finalScore - singleRound;
  const rank = ready ? (isRift ? riftGrade(finalScore, riftDef.tier) : rushGrade(finalScore)) : null;
  const next = ready ? (isRift ? nextRiftRank(finalScore, thresholds) : nextRushRank(finalScore)) : null;

  const lower = rank === null || rank === 'C' ? 0 : thresholdOf(rank);
  const ratio = !ready
    ? 0
    : next === null
      ? 1
      : Math.max(0, Math.min(1, (finalScore - lower) / Math.max(1, next.min - lower)));

  const activeDetails: string[] = [];
  if (mode === 'daily') {
    activeDetails.push(`${dailyMod.name} (score ×${fr(dailyMod.score)})`);
  } else if (mode !== 'rift') {
    if (ngPlus) activeDetails.push(`Nouveau Jeu + ×${fr(NG_PLUS.score)}`);
    for (const def of MUTATORS) {
      if (!selected.has(def.id)) continue;
      const effective = modeMultFor(def);
      activeDetails.push(
        effective === 1 ? `${def.name} (sans effet dans ce mode)` : `${def.name} ×${fr(effective)}`,
      );
    }
  }
  const ignoredInMode =
    mode !== 'daily' &&
    mode !== 'rift' &&
    MUTATORS.some((def) => selected.has(def.id) && modeMultFor(def) === 1);

  const multDetail =
    mode === 'rift'
      ? `Aucun multiplicateur en FAILLE : score ×1, sans mutateurs ni Nouveau Jeu +. Palier ${riftDef.label.replace('PALIER ', '')} : bonus de secteur et de boss ×${fr(riftDef.bonusMul)} avant arrondi.`
      : scoreKind === 'final'
        ? `Score final saisi : ×1 appliqué (multiplicateurs configurés : ×${fm(configuredMult)}).`
        : activeDetails.length
          ? `Multiplicateur ×${fm(configuredMult)} appliqué à chaque gain = ${activeDetails.join(' × ')}.`
          : 'Aucun multiplicateur actif : ×1 appliqué à chaque gain.';

  const addGain = (label: string, baseText: string): void => {
    const id = nextGainId.current++;
    setGains((previous) => [...previous, { id, label, baseText }]);
  };

  // En FAILLE, le bonus du boss est déjà multiplié par le palier dans game.ts avant awardPoints().
  const presetBase = (preset: ScorePreset): number =>
    preset.id === 'rift' ? riftBossBonus(isRift ? riftDef.bonusMul : 1) : preset.base;
  const presetLabel = (preset: ScorePreset): string =>
    preset.id === 'rift' && isRift ? `${preset.label} · ${riftDef.label}` : preset.label;

  const addPreset = (preset: ScorePreset): void => {
    audio.click();
    addGain(presetLabel(preset), String(presetBase(preset)));
  };

  const addCustomGain = (): void => {
    const parsed = parseScore(gainDraft);
    if (parsed === null) return;
    audio.click();
    addGain('GAIN PERSONNALISÉ', gainDraft.trim());
    setGainDraft('');
  };

  const removeGain = (id: number): void => {
    audio.click();
    setGains((previous) => previous.filter((gain) => gain.id !== id));
  };

  const updateGain = (id: number, baseText: string): void => {
    setGains((previous) => previous.map((gain) => (gain.id === id ? { ...gain, baseText } : gain)));
  };

  const toggleMutator = (id: MutatorId): void => {
    audio.click();
    setSelected((previous) => {
      const nextSet = new Set(previous);
      if (nextSet.has(id)) nextSet.delete(id);
      else nextSet.add(id);
      return nextSet;
    });
  };

  const reset = (): void => {
    audio.click();
    setMode('rush');
    setScoreKind('base');
    setFinalText('30000');
    setTimeText('08:00');
    setSelected(new Set());
    setNgPlus(false);
    setDailyModId(DAILY_MODS[0]!.id);
    setRiftTierId(1);
    setGainDraft('');
    setGains(DEFAULT_GAINS.map((gain) => ({ id: nextGainId.current++, ...gain })));
  };

  return (
    <div className="grk" id="calculateur-rang" role="region" aria-labelledby="grk-title">
      <div className="grk__head">
        <p className="kicker">RANGS // CALCULATEUR GAME-SRC</p>
        <h3 className="grk__title" id="grk-title">
          TON SCORE.
          <br />
          <span className="is-blood">TON RANG RÉEL.</span>
        </h3>
        <p className="grk__lead">
          Entre le détail des gains de ta run (boss, niveau, crâne, énigme…) : chaque gain est arrondi séparément
          comme dans <code>awardPoints()</code> (<code>roundScoreGain(base, multiplicateur)</code>), puis les
          points sont additionnés. Le rang obtenu (C, B, A, S ou P) et les points restants pour le rang suivant
          utilisent les vrais seuils de <code>game-src/src/game/ranking.ts</code> (<code>RUSH_GRADES</code> et{' '}
          <code>rushGrade</code>) et, en FAILLE, ceux de <code>riftRules.ts</code> (<code>RIFT_TIERS</code> et{' '}
          <code>riftGrade</code> selon le palier I, II ou III), ainsi que les multiplicateurs réels des mutateurs
          (<code>challenges.ts</code>), du Nouveau Jeu + (<code>NG_PLUS.score</code>) et du Défi du jour
          (<code>dailyMods.ts</code>). Le mode « score final » reste disponible si tu connais déjà le score
          affiché à la fin du run.
        </p>
      </div>

      <div className="grk__grid">
        <form
          className="grk-form"
          aria-label="Paramètres du calculateur de rang"
          onSubmit={(event) => {
            event.preventDefault();
            if (scoreKind === 'base') addCustomGain();
          }}
        >
          <fieldset className="grk-fieldset">
            <legend>MODE DE JEU</legend>
            <div className="grk-chips" role="group" aria-label="Mode de jeu">
              {MODES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`grk-chip${mode === item.id ? ' is-active' : ''}`}
                  aria-pressed={mode === item.id}
                  onClick={() => {
                    setMode(item.id);
                    audio.click();
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="grk-hint">{modeInfo.note}</p>
          </fieldset>

          <fieldset className="grk-fieldset">
            <legend>SCORE SAISI</legend>
            <div className="grk-chips" role="group" aria-label="Type de score saisi">
              <button
                type="button"
                className={`grk-chip${scoreKind === 'base' ? ' is-active' : ''}`}
                aria-pressed={scoreKind === 'base'}
                onClick={() => {
                  setScoreKind('base');
                  audio.click();
                }}
              >
                DÉTAIL DES GAINS
              </button>
              <button
                type="button"
                className={`grk-chip${scoreKind === 'final' ? ' is-active' : ''}`}
                aria-pressed={scoreKind === 'final'}
                onClick={() => {
                  setScoreKind('final');
                  audio.click();
                }}
              >
                SCORE FINAL
              </button>
            </div>
            <p className="grk-hint">
              {mode === 'daily' || mode === 'rift'
                ? 'Dans ce mode, les gains de base et le score final donnent le même résultat (×1) : saisis le score affiché à la fin du run.'
                : '« Détail des gains » applique les multiplicateurs à chaque gain de base, arrondi par arrondi. « Score final » prend le score tel qu’affiché à la fin du run, sans le multiplier.'}
            </p>
          </fieldset>

          {mode === 'daily' ? (
            <div className="grk-field grk-field--select">
              <label htmlFor="rank-daily-mod">MODIFICATEUR DU JOUR</label>
              <select
                id="rank-daily-mod"
                name="rank-daily-mod"
                value={dailyModId}
                disabled={scoreKind === 'final'}
                onChange={(event) => {
                  setDailyModId(event.target.value);
                  audio.click();
                }}
              >
                {DAILY_MODS.map((mod) => (
                  <option key={mod.id} value={mod.id}>
                    {mod.name} · score ×{fr(mod.score)}
                  </option>
                ))}
              </select>
              <p className="grk-hint">
                Le Défi du jour ignore les mutateurs et le Nouveau Jeu + : seul ce modificateur multiplie le
                score (×2 pour Ruée d’or).
              </p>
            </div>
          ) : null}

          <div className="grk-inputs">
            <label className="grk-field" htmlFor="rank-time">
              <span>TEMPS DU RUN (MM:SS)</span>
              <input
                id="rank-time"
                name="rank-time"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="08:00"
                value={timeText}
                onChange={(event) => setTimeText(event.target.value)}
                aria-describedby="rank-time-hint"
              />
            </label>
            {scoreKind === 'final' ? (
              <label className="grk-field" htmlFor="rank-score">
                <span>SCORE FINAL (POINTS)</span>
                <input
                  id="rank-score"
                  name="rank-score"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="30 000"
                  value={finalText}
                  onChange={(event) => setFinalText(event.target.value)}
                  aria-describedby="rank-score-hint"
                />
              </label>
            ) : null}
          </div>
          <p className="grk-hint" id="rank-time-hint">
            MM:SS ou secondes. Le temps est affiché dans le récapitulatif et n’entre pas dans le rang ; il sert aux
            départages des classements locaux (voir la note).
          </p>
          {scoreKind === 'final' ? (
            <p className="grk-hint" id="rank-score-hint">
              Score affiché à la fin du run : aucun multiplicateur n’est réappliqué. Repasse en « détail des gains
              » pour simuler les gains arrondis un par un.
            </p>
          ) : null}

          {scoreKind === 'base' ? (
            <fieldset className="grk-fieldset grk-gains">
              <legend>GAINS DE BASE DE LA RUN (ARRONDIS UN PAR UN)</legend>
              {gains.length > 0 ? (
                <ul className="grk-gain-list" id="rank-gain-list">
                  {parsedGains.map((row, index) => {
                    const points = row.base === null ? null : roundScoreGain(row.base, appliedMult);
                    return (
                      <li
                        key={row.id}
                        className={`grk-gain${row.base === null ? ' is-invalid' : ''}`}
                        data-gain-id={row.id}
                      >
                        <span className="grk-gain__label">{row.label}</span>
                        <input
                          className="grk-gain__base"
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          value={row.baseText}
                          aria-label={`Gain de base ${index + 1} : ${row.label}`}
                          onChange={(event) => updateGain(row.id, event.target.value)}
                        />
                        <span className="grk-gain__arrow" aria-hidden="true">
                          →
                        </span>
                        <span className="grk-gain__pts" data-pts={points ?? ''}>
                          {points === null ? '—' : `${nb(points)} PTS`}
                        </span>
                        <button
                          type="button"
                          className="grk-gain__remove"
                          aria-label={`Retirer le gain ${index + 1} (${row.label})`}
                          onClick={() => removeGain(row.id)}
                        >
                          ×
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="grk-empty" id="rank-gain-empty">
                  Aucun gain dans la liste : clique un préréglage du jeu ou ajoute un gain personnalisé.
                </p>
              )}
              {invalidGains > 0 ? (
                <p className="grk-warn" id="rank-gain-warn" role="status">
                  {invalidGains} gain{invalidGains > 1 ? 's' : ''} ignoré{invalidGains > 1 ? 's' : ''} : saisis un
                  nombre positif dans chaque ligne.
                </p>
              ) : null}

              <div className="grk-presets">
                <span className="grk-presets__label">AJOUTER UN GAIN DU JEU</span>
                <div className="grk-presets__list" role="group" aria-label="Préréglages de gains du jeu">
                  {SCORE_PRESETS.map((preset) => {
                    const base = presetBase(preset);
                    const label = presetLabel(preset);
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        className="grk-preset"
                        data-preset={preset.id}
                        data-base={base}
                        onClick={() => addPreset(preset)}
                      >
                        <b>{label}</b>
                        <span>+{nb(base)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grk-gain-add">
                <label className="grk-field" htmlFor="rank-gain-add">
                  <span>GAIN PERSONNALISÉ (POINTS)</span>
                  <input
                    id="rank-gain-add"
                    name="rank-gain-add"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="Ex. 2500"
                    value={gainDraft}
                    onChange={(event) => setGainDraft(event.target.value)}
                  />
                </label>
                <button
                  type="button"
                  className="grk-add"
                  id="rank-gain-add-btn"
                  disabled={parseScore(gainDraft) === null}
                  onClick={addCustomGain}
                >
                  AJOUTER
                </button>
              </div>
              <p className="grk-hint">
                Chaque ligne est un gain de base arrondi séparément : <code>Math.round(base × multiplicateur)</code>,
                puis le jeu additionne les points arrondis. Aucun arrondi n’est refait sur le total.
              </p>
            </fieldset>
          ) : null}

          {mode !== 'daily' && mode !== 'rift' ? (
            <fieldset className="grk-fieldset">
              <legend>MUTATEURS ET NOUVEAU JEU +</legend>
              <ul className="grk-muts">
                {MUTATORS.map((def) => {
                  const effective = modeMultFor(def);
                  return (
                    <li key={def.id}>
                      <label className={`grk-check${effective === 1 ? ' is-inert' : ''}`}>
                        <input
                          type="checkbox"
                          checked={selected.has(def.id)}
                          disabled={scoreKind === 'final'}
                          onChange={() => toggleMutator(def.id)}
                        />
                        <span>
                          <b>{def.name}</b>
                          <small>
                            {def.short} · score ×{fr(effective)}
                            {effective === 1 ? ' (sans effet dans ce mode)' : ''}
                          </small>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              <label className="grk-check grk-check--ng">
                <input
                  id="rank-ngplus"
                  type="checkbox"
                  checked={ngPlus}
                  disabled={scoreKind === 'final'}
                  onChange={() => {
                    setNgPlus((value) => !value);
                    audio.click();
                  }}
                />
                <span>
                  <b>NOUVEAU JEU +</b>
                  <small>Score ×{fr(NG_PLUS.score)}</small>
                </span>
              </label>
            </fieldset>
          ) : mode === 'rift' ? (
            <div className="grk-field grk-field--select">
              <label htmlFor="rank-rift-tier">PALIER DE LA FAILLE</label>
              <select
                id="rank-rift-tier"
                name="rank-rift-tier"
                value={riftTierId}
                onChange={(event) => {
                  setRiftTierId(Number(event.target.value));
                  audio.click();
                }}
              >
                {RIFT_TIERS.map((t) => (
                  <option key={t.tier} value={t.tier}>
                    {t.label} · bonus ×{fr(t.bonusMul)}
                  </option>
                ))}
              </select>
              <p className="grk-hint">
                {riftTierHint(riftDef.tier)}. La FAILLE joue sans mutateurs ni Nouveau Jeu + (score ×1) : le palier
                multiplie seulement les bonus de secteur et de boss avant arrondi (le préréglage BOSS FAILLE suit le
                palier choisi) et fixe les seuils de rang. Le classement local garde le meilleur score par graine et
                par palier.
              </p>
            </div>
          ) : null}

          {scoreKind === 'final' ? (
            <p className="grk-hint grk-hint--strong">
              Score final saisi : aucun multiplicateur n’est réappliqué. Repasse en « détail des gains » pour
              simuler les gains de base un par un.
            </p>
          ) : null}
          {ignoredInMode && scoreKind === 'base' ? (
            <p className="grk-hint">Un mutateur coché est sans effet dans ce mode : il compte ×1.</p>
          ) : null}

          <button type="button" className="grk-reset" onClick={reset}>
            RÉINITIALISER L’EXEMPLE
          </button>
        </form>

        <div
          className="grk-result"
          id="rank-result"
          role="region"
          aria-label="Résultat du calculateur de rang"
          aria-live="polite"
        >
          {ready && rank ? (
            <>
              <div className="grk-result__top">
                <div>
                  <span className="grk-result__kicker">
                    RANG OBTENU · {modeInfo.label}
                    {isRift ? ` · ${riftDef.label}` : ''}
                  </span>
                  <p className="grk-result__line">
                    {scoreKind === 'base' ? 'SCORE FINAL (SOMME DES GAINS ARRONDIS)' : 'SCORE FINAL'}{' '}
                    <b id="rank-final-score">{nb(finalScore)} PTS</b>
                  </p>
                </div>
                <b
                  className={`grk-letter grk-letter--${rank.toLowerCase()}`}
                  id="rank-letter"
                  data-rank={rank}
                  aria-label={`Rang ${rank}`}
                >
                  {rank}
                </b>
              </div>
              <div className="grk-progress" aria-hidden="true">
                <i style={{ width: `${Math.round(ratio * 100)}%` }} />
              </div>
              <p className="grk-next" id="rank-next">
                {next ? (
                  <>
                    IL TE RESTE <b>{next.points === 1 ? '1 PT' : `${nb(next.points)} PTS`}</b> POUR LE RANG{' '}
                    <b>{next.rank}</b> <small>(SEUIL {nb(next.min)} PTS)</small>.
                  </>
                ) : (
                  <>RANG MAXIMAL ATTEINT — AUCUN RANG AU-DESSUS DE {nb(pThreshold)} PTS.</>
                )}
              </p>
              <dl className="grk-recap">
                <div>
                  <dt>TEMPS DU RUN</dt>
                  <dd id="rank-time-value">{timeDisplay}</dd>
                </div>
                <div>
                  <dt>MULTIPLICATEUR APPLIQUÉ</dt>
                  <dd id="rank-mult">×{fm(appliedMult)}</dd>
                </div>
                <div>
                  <dt>SEUIL DU RANG {rank}</dt>
                  <dd>{rank === 'C' ? `MOINS DE ${nb(bThreshold)} PTS` : `≥ ${nb(thresholdOf(rank))} PTS`}</dd>
                </div>
                {scoreKind === 'base' ? (
                  <div>
                    <dt>SOMME DES GAINS DE BASE</dt>
                    <dd id="rank-base-total">{nb(gainsScore.baseTotal)} PTS</dd>
                  </div>
                ) : null}
              </dl>

              {scoreKind === 'base' ? (
                <>
                  <div className="grk-round" id="rank-round-compare">
                    <p>
                      <b>ARRONDI UNIQUE DU TOTAL</b> (comparaison) : <span>{nb(singleRound)} PTS</span> · écart{' '}
                      <b id="rank-round-diff">
                        {roundDiff > 0 ? '+' : ''}
                        {nb(roundDiff)} PT{Math.abs(roundDiff) > 1 ? 'S' : ''}
                      </b>
                      .
                    </p>
                    <p>
                      Le jeu arrondit chaque gain séparément : <b id="rank-exact-total">{nb(finalScore)} PTS</b> au
                      total, sans réarrondir.
                    </p>
                  </div>
                  <ol className="grk-gains-detail" id="rank-gains-detail" aria-label="Détail des gains arrondis">
                    {validGains.map((gain, index) => {
                      const points = roundScoreGain(gain.base, appliedMult);
                      return (
                        <li key={gain.id} data-detail-id={gain.id}>
                          <span className="grk-gains-detail__label">
                            {index + 1}. {gain.label}
                          </span>
                          <span className="grk-gains-detail__calc">
                            {nb(gain.base)} × {fm(appliedMult)} → <b>{nb(points)} pts</b>
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </>
              ) : null}

              <p className="grk-detail" id="rank-mult-detail">
                {multDetail}
              </p>
              {timeText.trim() !== '' && timeSeconds === null ? (
                <p className="grk-warn" role="status">
                  TEMPS ILLISIBLE : écris MM:SS (exemple 08:00) ou un nombre de secondes.
                </p>
              ) : null}
            </>
          ) : (
            <>
              <p className="grk-empty" id="rank-empty">
                {scoreKind === 'final'
                  ? 'Entre un score positif pour obtenir ton rang et les points restants jusqu’au rang suivant.'
                  : 'Ajoute au moins un gain de base valide pour obtenir ton rang et les points restants jusqu’au rang suivant.'}
              </p>
              {timeText.trim() !== '' && timeSeconds === null ? (
                <p className="grk-warn" role="status">
                  TEMPS ILLISIBLE : écris MM:SS (exemple 08:00) ou un nombre de secondes.
                </p>
              ) : null}
            </>
          )}
        </div>
      </div>

      <div className="grk-ref">
        <div>
          <h4>ÉCHELLE DES RANGS</h4>
          <ol className="grk-scale" aria-label="Seuils de score des rangs">
            {scale.map((item) => (
              <li key={item.rank} className={rank === item.rank ? 'is-active' : ''}>
                <b>{item.rank}</b>
                <span>{item.rank === 'C' ? `MOINS DE ${nb(bThreshold)} PTS` : `≥ ${nb(item.min)} PTS`}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grk-notes">
          <p>
            <b>FORMULE DU JEU</b> chaque gain = <code>round(gain de base × multiplicateur)</code>, score final =
            somme de ces gains arrondis, puis rang ={' '}
            {isRift ? (
              <>
                <code>riftGrade(score, palier)</code> — {riftDef.label} : C &lt; {nb(bThreshold)} · B ≥{' '}
                {nb(thresholds.b)} · A ≥ {nb(thresholds.a)} · S ≥ {nb(thresholds.s)} · P ≥{' '}
                {nb(thresholds.p)} points.
              </>
            ) : (
              <>
                <code>rushGrade(score)</code> : C &lt; {nb(bThreshold)} · B ≥ {nb(thresholds.b)} · A ≥{' '}
                {nb(thresholds.a)} · S ≥ {nb(thresholds.s)} · P ≥ {nb(thresholds.p)} points.
              </>
            )}
          </p>
          <p>
            <b>ARRONDI PAR GAIN</b> le jeu arrondit chaque gain séparément dans <code>awardPoints()</code> et
            additionne les points déjà arrondis. Le bloc « arrondi unique du total » n’est qu’une comparaison :
            il peut différer de quelques points, le score réel est toujours la somme des gains arrondis.
          </p>
          <p>
            <b>LE TEMPS</b> n’entre pas dans le rang du Boss Rush, de la Survie, du Défi du jour ni de la FAILLE.
            Il ne sert qu’aux départages des classements locaux : au Boss Rush, score puis temps ; en Survie,
            score, vagues puis temps ; en FAILLE, meilleur score par graine avec faille scellée, secteurs puis
            temps. Le Défi du jour n’a pas de classement de runs, seulement le meilleur score du jour. La note des
            niveaux est une autre formule (temps, kills, morts, et style au Prélude), détaillée dans le panneau
            suivant.
          </p>
          <p>
            <b>MUTATEURS</b> le multiplicateur est le produit des coefficients actifs, arrondi à deux décimales
            (<code>challenges.ts</code>) : « Une seule vie » ne compte pas en Boss Rush ni en Survie, « Boss
            enragés » ne compte pas en Survie ; le Défi du jour et la FAILLE ignorent mutateurs et Nouveau Jeu +
            (score ×1).
          </p>
          <p className="grk-source">
            Valeurs lues dans game-src : <code>scoreRules.ts</code> (constantes des gains, bonus de palier, vague,
            secteur et boss de FAILLE, <code>roundScoreGain</code>), <code>ranking.ts</code> (RUSH_GRADES,
            rushGrade, nextRushRank, NG_PLUS.score), <code>riftRules.ts</code> (RIFT_TIERS, riftTier, riftGrade),
            <code>challenges.ts</code> (MUTATORS, mutatorMultiplier), <code>dailyMods.ts</code> (DAILY_MODS). Le
            jeu et le guide partagent les mêmes modules d’arrondi et de paliers.
          </p>
        </div>
      </div>
    </div>
  );
}

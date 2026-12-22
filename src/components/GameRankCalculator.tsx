import { useMemo, useState } from 'react';
import {
  MUTATORS,
  mutatorMultiplier,
  type MutatorDef,
  type MutatorId,
} from '../../game-src/src/game/challenges';
import { DAILY_MODS } from '../../game-src/src/game/dailyMods';
import { fmtTime } from '../../game-src/src/game/engine/mathx';
import { NG_PLUS, RUSH_GRADES, nextRushRank, rushGrade } from '../../game-src/src/game/ranking';
import { audio } from '../lib/audio';

type Mode = 'rush' | 'survival' | 'daily' | 'rift';
type ScoreKind = 'base' | 'final';

const MODES: { id: Mode; label: string; note: string }[] = [
  { id: 'rush', label: 'BOSS RUSH', note: 'Mutateurs colonne Boss Rush · Nouveau Jeu + ×1,25.' },
  { id: 'survival', label: 'SURVIE', note: 'Mutateurs colonne Survie · Nouveau Jeu + ×1,25.' },
  { id: 'daily', label: 'DÉFI DU JOUR', note: 'Mutateurs et Nouveau Jeu + ignorés · modificateur du jour.' },
  { id: 'rift', label: 'FAILLE', note: 'Score ×1 · sans mutateurs ni Nouveau Jeu + · rang rushGrade (v1.10).' },
];

// Échelle croissante dérivée de RUSH_GRADES (game-src) : C en dessous de B, puis B, A, S, P.
const SCALE: { rank: string; min: number }[] = [
  { rank: 'C', min: 0 },
  ...[...RUSH_GRADES].reverse().map(([rank, min]) => ({ rank, min })),
];

const B_THRESHOLD = RUSH_GRADES.find(([rank]) => rank === 'B')?.[1] ?? 0;
const P_THRESHOLD = RUSH_GRADES.find(([rank]) => rank === 'P')?.[1] ?? 0;

const nb = (value: number): string => String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const fr = (value: number): string => String(Math.round(value * 100) / 100).replace('.', ',');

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
  const [scoreText, setScoreText] = useState('30000');
  const [timeText, setTimeText] = useState('08:00');
  const [selected, setSelected] = useState<Set<MutatorId>>(() => new Set());
  const [ngPlus, setNgPlus] = useState(false);
  const [dailyModId, setDailyModId] = useState(DAILY_MODS[0]!.id);

  const modeInfo = MODES.find((item) => item.id === mode) ?? MODES[0]!;
  const parsedScore = parseScore(scoreText);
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

  const finalScore = parsedScore === null ? 0 : Math.round(parsedScore * appliedMult);
  const rank = parsedScore === null ? null : rushGrade(finalScore);
  const next = parsedScore === null ? null : nextRushRank(finalScore);

  const lower = rank === null || rank === 'C' ? 0 : thresholdFor(rank);
  const ratio =
    parsedScore === null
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
      ? 'Aucun multiplicateur en FAILLE : score ×1, sans mutateurs ni Nouveau Jeu +.'
      : scoreKind === 'final'
        ? `Score final saisi : ×1 appliqué (multiplicateurs configurés : ×${fr(configuredMult)}).`
        : activeDetails.length
          ? `Multiplicateur ×${fr(configuredMult)} = ${activeDetails.join(' × ')}.`
          : 'Aucun multiplicateur actif : ×1.';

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
    setScoreText('30000');
    setTimeText('08:00');
    setSelected(new Set());
    setNgPlus(false);
    setDailyModId(DAILY_MODS[0]!.id);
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
          Entre ton score et ton temps de run. Le site calcule le rang obtenu (C, B, A, S ou P) et les points
          qu’il reste à faire pour le rang suivant avec les vrais seuils de{' '}
          <code>game-src/src/game/ranking.ts</code> (<code>RUSH_GRADES</code> et <code>rushGrade</code>), et
          les multiplicateurs réels des mutateurs (<code>challenges.ts</code>), du Nouveau Jeu + (
          <code>NG_PLUS.score</code>) et du Défi du jour (<code>dailyMods.ts</code>).
        </p>
      </div>

      <div className="grk__grid">
        <form
          className="grk-form"
          aria-label="Paramètres du calculateur de rang"
          onSubmit={(event) => event.preventDefault()}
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

          <div className="grk-inputs">
            <label className="grk-field" htmlFor="rank-score">
              <span>SCORE (POINTS)</span>
              <input
                id="rank-score"
                name="rank-score"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="30 000"
                value={scoreText}
                onChange={(event) => setScoreText(event.target.value)}
                aria-describedby="rank-score-hint"
              />
            </label>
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
          </div>
          <p className="grk-hint" id="rank-score-hint">
            Points gagnés avant multiplicateurs, ou score affiché en fin de run si tu choisis « score final ».
            Le jeu arrondit chaque gain séparément ; ici le total est arrondi une fois (écart possible de
            quelques points).
          </p>
          <p className="grk-hint" id="rank-time-hint">
            MM:SS ou secondes. Le temps est affiché dans le récapitulatif et n’entre pas dans le rang ; il
            sert aux départages des classements locaux (voir la note).
          </p>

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
                POINTS DE BASE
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
                ? 'Dans ce mode, « points de base » et « score final » donnent le même résultat (×1) : saisis le score affiché à la fin du run.'
                : '« Points de base » applique les multiplicateurs cochés ci-dessous. « Score final » prend le score tel qu’affiché à la fin du run, sans le multiplier.'}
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
          ) : mode === 'rift' ? (
            <p className="grk-hint">
              La FAILLE joue sans mutateurs ni Nouveau Jeu + : le score saisi est déjà le score final (×1).
              Le classement local garde le meilleur score par graine.
            </p>
          ) : (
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
          )}

          {scoreKind === 'final' ? (
            <p className="grk-hint grk-hint--strong">
              Score final saisi : aucun multiplicateur n’est réappliqué. Repasse en « points de base » pour
              simuler les mutateurs et le Nouveau Jeu +.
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
          {parsedScore !== null && rank ? (
            <>
              <div className="grk-result__top">
                <div>
                  <span className="grk-result__kicker">RANG OBTENU · {modeInfo.label}</span>
                  <p className="grk-result__line">
                    SCORE FINAL <b id="rank-final-score">{nb(finalScore)} PTS</b>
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
                    <b>{next.rank}</b> {' '}
                    <small>(SEUIL {nb(next.min)} PTS)</small>.
                  </>
                ) : (
                  <>RANG MAXIMAL ATTEINT — AUCUN RANG AU-DESSUS DE {nb(P_THRESHOLD)} PTS.</>
                )}
              </p>
              <dl className="grk-recap">
                <div>
                  <dt>TEMPS DU RUN</dt>
                  <dd id="rank-time-value">{timeDisplay}</dd>
                </div>
                <div>
                  <dt>MULTIPLICATEUR APPLIQUÉ</dt>
                  <dd id="rank-mult">×{fr(appliedMult)}</dd>
                </div>
                <div>
                  <dt>SEUIL DU RANG {rank}</dt>
                  <dd>{rank === 'C' ? `MOINS DE ${nb(B_THRESHOLD)} PTS` : `≥ ${nb(thresholdFor(rank))} PTS`}</dd>
                </div>
              </dl>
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
                Entre un score positif pour obtenir ton rang et les points restants jusqu’au rang suivant.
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
            {SCALE.map((item) => (
              <li key={item.rank} className={rank === item.rank ? 'is-active' : ''}>
                <b>{item.rank}</b>
                <span>{item.rank === 'C' ? `MOINS DE ${nb(B_THRESHOLD)} PTS` : `≥ ${nb(item.min)} PTS`}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grk-notes">
          <p>
            <b>FORMULE DU JEU</b> score final = round(score × multiplicateur), puis rang = rushGrade(score) :
            C &lt; {nb(B_THRESHOLD)} · B ≥ {nb(B_THRESHOLD)} · A ≥ {nb(thresholdFor('A'))} · S ≥{' '}
            {nb(thresholdFor('S'))} · P ≥ {nb(P_THRESHOLD)} points.
          </p>
          <p>
            <b>LE TEMPS</b> n’entre pas dans le rang du Boss Rush, de la Survie, du Défi du jour ni de la
            FAILLE. Il ne sert qu’aux départages des classements locaux : au Boss Rush, score puis temps ; en
            Survie, score, vagues puis temps ; en FAILLE, meilleur score par graine avec faille scellée,
            secteurs puis temps. Le Défi du jour n’a pas de classement de runs, seulement le meilleur score du
            jour. La note des niveaux de la campagne est une autre formule (temps, kills, morts, et style au
            Prélude).
          </p>
          <p>
            <b>MUTATEURS</b> le multiplicateur est le produit des coefficients actifs, arrondi à deux
            décimales (<code>challenges.ts</code>) : « Une seule vie » ne compte pas en Boss Rush ni en Survie,
            « Boss enragés » ne compte pas en Survie ; le Défi du jour et la FAILLE ignorent mutateurs et
            Nouveau Jeu + (score ×1).
          </p>
          <p className="grk-source">
            Valeurs lues dans game-src : <code>ranking.ts</code> (RUSH_GRADES, rushGrade, nextRushRank,
            NG_PLUS.score), <code>challenges.ts</code> (MUTATORS, mutatorMultiplier), <code>dailyMods.ts</code>{' '}
            (DAILY_MODS). Le jeu arrondit chaque gain séparément ; le calculateur arrondit le score final une
            fois.
          </p>
        </div>
      </div>
    </div>
  );
}

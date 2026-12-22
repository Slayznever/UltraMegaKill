import { useMemo, useState } from 'react';
import { fmtTime } from '../../game-src/src/game/engine/mathx';
import {
  NORMAL_GRADE_RULES,
  NORMAL_GRADE_WEIGHTS,
  PRELUDE_GRADE_RULES,
  PRELUDE_GRADE_WEIGHTS,
  levelGrade,
  normalTimeThresholds,
  type GradeCriterionKey,
  type GradeLetter,
} from '../../game-src/src/game/levelGrade';
import { LEVEL_COUNT, LEVEL_META, levelHasSecret } from '../../game-src/src/game/levels';
import { STYLE_NAMES } from '../../game-src/src/game/style/style';
import { audio } from '../lib/audio';

// Le panneau simule la note réelle d'un niveau avec les formules partagées de game-src.
// Total d'ennemis fixe de la simulation : 20 (les seuils de pourcentage tombent juste).
const SIM_TOTAL_KILLS = 20;

const pct = (ratio: number): string => `${Math.round(ratio * 1000) / 10}`.replace('.', ',');
const nf = (value: number): string => String(value).replace('.', ',');

function secretLabel(level: number): string {
  if (level === 0) return 'REGISTRE SECRET';
  if (level === 40) return 'NEF SECRÈTE';
  return 'CRÂNE D’OR';
}

function weightLabel(weight: number): string {
  if (weight === 0) return 'POIDS 0';
  if (Math.abs(weight - 1 / 3) < 0.001) return 'POIDS 1/3';
  if (Math.abs(weight - 0.25) < 0.001) return 'POIDS 1/4';
  return `POIDS ${weight}`;
}

function gradeList(grades: GradeLetter[]): string {
  return grades.join(' · ');
}

export function GameGradePanel() {
  const [level, setLevel] = useState(1);
  const [time, setTime] = useState(300);
  const [kills, setKills] = useState(SIM_TOTAL_KILLS);
  const [deaths, setDeaths] = useState(0);
  const [styleRank, setStyleRank] = useState(7);
  const [skull, setSkull] = useState(false);

  const meta = LEVEL_META[level] ?? LEVEL_META[0]!;
  const isPrelude = level === 0;
  const hasSecret = levelHasSecret(level);
  const lastLevelCode = LEVEL_META[LEVEL_META.length - 1]?.code ?? '';
  const secretLevelCount = LEVEL_META.filter((item) => levelHasSecret(item.index)).length;
  const noSecretCodes = LEVEL_META.filter((item) => !levelHasSecret(item.index))
    .map((item) => item.code)
    .join(', ');
  const timeThresholds = normalTimeThresholds(level);
  const result = useMemo(
    () =>
      levelGrade(level, {
        time,
        kills,
        total: SIM_TOTAL_KILLS,
        styleMaxRankIndex: styleRank,
        deaths,
      }),
    [level, time, kills, deaths, styleRank],
  );
  const parts = new Map<GradeCriterionKey, GradeLetter>(result.parts.map((part) => [part.key, part.grade]));
  const killRatio = kills / SIM_TOTAL_KILLS;
  const normalWeights = NORMAL_GRADE_WEIGHTS;
  const preludeWeights = PRELUDE_GRADE_WEIGHTS;
  const timeWeight = isPrelude ? preludeWeights.time : normalWeights.time;
  const killWeight = isPrelude ? preludeWeights.kills : normalWeights.kills;
  const styleWeight = isPrelude ? preludeWeights.style : normalWeights.style;
  const deathWeight = isPrelude ? preludeWeights.deaths : normalWeights.deaths;
  const avgText = `${Math.round(result.avg * 100) / 100}`.replace('.', ',');

  const timeDetail = isPrelude
    ? `S < ${fmtTime(PRELUDE_GRADE_RULES.time.s)} · A < ${fmtTime(PRELUDE_GRADE_RULES.time.a)} · B < ${fmtTime(PRELUDE_GRADE_RULES.time.b)} · C < ${fmtTime(PRELUDE_GRADE_RULES.time.c)} · D au-delà`
    : `S ≤ ${fmtTime(timeThresholds.s)} · A ≤ ${fmtTime(timeThresholds.a)} · B ≤ ${fmtTime(timeThresholds.b)} · C au-delà`;
  const killDetail = isPrelude
    ? `S ≥ ${pct(PRELUDE_GRADE_RULES.kills.s)} % · A ≥ ${pct(PRELUDE_GRADE_RULES.kills.a)} % · B ≥ ${pct(PRELUDE_GRADE_RULES.kills.b)} % · C ≥ ${pct(PRELUDE_GRADE_RULES.kills.c)} % · D sinon`
    : `S ≥ ${pct(NORMAL_GRADE_RULES.kills.s)} % · A ≥ ${pct(NORMAL_GRADE_RULES.kills.a)} % · B ≥ ${pct(NORMAL_GRADE_RULES.kills.b)} % · C sinon`;
  const styleDetail = isPrelude
    ? `S ${STYLE_NAMES[PRELUDE_GRADE_RULES.styleIndex.s]} · A ${STYLE_NAMES[PRELUDE_GRADE_RULES.styleIndex.a]} · B ${STYLE_NAMES[PRELUDE_GRADE_RULES.styleIndex.b]} · C dès ${STYLE_NAMES[PRELUDE_GRADE_RULES.styleIndex.c]} · D sinon`
    : 'Ignoré dans la note d’un niveau normal (poids 0).';
  const deathDetail = isPrelude
    ? `S 0 · A ≤ ${PRELUDE_GRADE_RULES.deaths.a} · B ≤ ${PRELUDE_GRADE_RULES.deaths.b} · C ≤ ${PRELUDE_GRADE_RULES.deaths.c} · D au-delà`
    : `S ${NORMAL_GRADE_RULES.deaths.s} · A ${NORMAL_GRADE_RULES.deaths.a} · B ${NORMAL_GRADE_RULES.deaths.b} · C ${NORMAL_GRADE_RULES.deaths.b + 1} ou plus`;
  const secretText = !hasSecret
    ? `Aucun secret dans ce niveau : ${secretLevelCount} niveaux sur ${LEVEL_COUNT} en ont un.`
    : skull
      ? `Trouvé (${secretLabel(level)}) : +1 secret au musée, aucun effet sur la note.`
      : `Non trouvé (${secretLabel(level)}) : n’entre pas dans la note, +1 secret au musée seulement.`;

  const rows: {
    key: GradeCriterionKey | 'secret';
    title: string;
    weight: string;
    grade: string;
    detail: string;
    active: boolean;
  }[] = [
    {
      key: 'time',
      title: 'TEMPS',
      weight: weightLabel(timeWeight),
      grade: parts.get('time') ?? '—',
      detail: `${fmtTime(time)} → ${timeDetail}`,
      active: true,
    },
    {
      key: 'kills',
      title: 'KILLS',
      weight: weightLabel(killWeight),
      grade: parts.get('kills') ?? '—',
      detail: `${kills}/${SIM_TOTAL_KILLS} ennemis (${Math.round(killRatio * 100)} %) → ${killDetail}`,
      active: true,
    },
    {
      key: 'style',
      title: 'STYLE',
      weight: weightLabel(styleWeight),
      grade: isPrelude ? (parts.get('style') ?? '—') : '—',
      detail: `${isPrelude ? `${STYLE_NAMES[styleRank] ?? STYLE_NAMES[0]} · ` : ''}${styleDetail}`,
      active: isPrelude,
    },
    {
      key: 'deaths',
      title: 'MORTS',
      weight: weightLabel(deathWeight),
      grade: parts.get('deaths') ?? '—',
      detail: `${deaths} mort${deaths > 1 ? 's' : ''} → ${deathDetail}`,
      active: true,
    },
    {
      key: 'secret',
      title: 'CRÂNE D’OR / SECRET',
      weight: weightLabel(0),
      grade: 'HORS NOTE',
      detail: secretText,
      active: false,
    },
  ];

  return (
    <div className="ggr" id="detail-note-niveaux" role="region" aria-labelledby="ggr-title">
      <div className="grk__head glv__head">
        <p className="kicker">NOTES // DÉTAIL GAME-SRC</p>
        <h3 className="grk__title glv__title" id="ggr-title">
          COMMENT LE JEU
          <br />
          <span className="is-blood">NOTE CHAQUE NIVEAU.</span>
        </h3>
        <p className="grk__lead glv__lead">
          Déplace les curseurs : le site applique la vraie formule de{' '}
          <code>game-src/src/game/levelGrade.ts</code>, partagée avec <code>game.ts</code>. Un niveau normal
          (1-02 à {lastLevelCode}) note le temps, les kills et les morts à poids égal. Le Prélude (1-01) ajoute le style
          et réserve le rang P aux quatre critères S avec zéro mort. Le crâne d’or n’entre jamais dans la
          note : il compte seulement comme secret du musée.
        </p>
      </div>

      <div className="ggr__grid">
        <form className="grk-form ggr-form" aria-label="Simulation de la note d’un niveau" onSubmit={(event) => event.preventDefault()}>
          <div className="grk-field grk-field--select">
            <label htmlFor="grade-level">NIVEAU SIMULÉ</label>
            <select
              id="grade-level"
              name="grade-level"
              value={level}
              onChange={(event) => {
                setLevel(Number(event.target.value));
                audio.click();
              }}
            >
              {LEVEL_META.map((item) => (
                <option key={item.index} value={item.index}>
                  {item.code} — {item.name}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="grk-fieldset ggr-sliders">
            <legend>CURSEURS DE LA RUN</legend>

            <label className="ggr-slider" htmlFor="grade-time">
              <span className="ggr-slider__top">
                <b>TEMPS</b>
                <output htmlFor="grade-time" id="grade-time-value">
                  {fmtTime(time)}
                </output>
              </span>
              <input
                id="grade-time"
                type="range"
                min={30}
                max={720}
                step={1}
                value={time}
                onChange={(event) => setTime(Number(event.target.value))}
              />
            </label>

            <label className="ggr-slider" htmlFor="grade-kills">
              <span className="ggr-slider__top">
                <b>KILLS</b>
                <output htmlFor="grade-kills" id="grade-kills-value">
                  {kills}/{SIM_TOTAL_KILLS} · {Math.round(killRatio * 100)} %
                </output>
              </span>
              <input
                id="grade-kills"
                type="range"
                min={0}
                max={SIM_TOTAL_KILLS}
                step={1}
                value={kills}
                onChange={(event) => setKills(Number(event.target.value))}
              />
            </label>

            <label className={`ggr-slider${isPrelude ? '' : ' is-disabled'}`} htmlFor="grade-style">
              <span className="ggr-slider__top">
                <b>STYLE MAX</b>
                <output htmlFor="grade-style" id="grade-style-value">
                  {STYLE_NAMES[styleRank] ?? STYLE_NAMES[0]}
                </output>
              </span>
              <input
                id="grade-style"
                type="range"
                min={0}
                max={7}
                step={1}
                value={styleRank}
                disabled={!isPrelude}
                onChange={(event) => setStyleRank(Number(event.target.value))}
              />
              <small className="ggr-slider__note">
                {isPrelude ? 'Critère du Prélude uniquement (poids 1/4).' : 'Réservé au Prélude (1-01) : poids 0 ici.'}
              </small>
            </label>

            <label className="ggr-slider" htmlFor="grade-deaths">
              <span className="ggr-slider__top">
                <b>MORTS</b>
                <output htmlFor="grade-deaths" id="grade-deaths-value">
                  {deaths}
                </output>
              </span>
              <input
                id="grade-deaths"
                type="range"
                min={0}
                max={10}
                step={1}
                value={deaths}
                onChange={(event) => setDeaths(Number(event.target.value))}
              />
            </label>
          </fieldset>

          <label className={`grk-check ggr-skull${hasSecret ? '' : ' is-inert'}`}>
            <input
              id="grade-skull"
              type="checkbox"
              checked={skull}
              disabled={!hasSecret}
              onChange={() => {
                setSkull((value) => !value);
                audio.click();
              }}
            />
            <span>
              <b>CRÂNE D’OR / SECRET TROUVÉ</b>
              <small>
                {hasSecret
                  ? `${secretLabel(level)} · poids 0 dans la note · +1 secret au musée`
                  : 'Aucun secret dans ce niveau'}
              </small>
            </span>
          </label>
        </form>

        <div className="ggr-result" role="region" aria-label="Note simulée du niveau" aria-live="polite">
          <div className="ggr-result__top">
            <div>
              <span className="grk-result__kicker">
                NOTE OBTENUE · {meta.code} {meta.name}
              </span>
              <p className="ggr-result__mode" id="grade-mode">
                {isPrelude ? 'FORMULE PRÉLUDE · 4 CRITÈRES · POSSIBLE P' : 'FORMULE NIVEAU NORMAL · 3 CRITÈRES'}
              </p>
            </div>
            <b
              className={`grk-letter ggr-letter grk-letter--${result.grade.toLowerCase()}`}
              id="grade-letter"
              data-grade={result.grade}
              aria-label={`Note ${result.grade}`}
            >
              {result.grade}
            </b>
          </div>

          <p className="ggr-summary" id="grade-summary">
            {result.perfect ? (
              <>
                <b>PARFAIT.</b> Les 4 critères sont S et le niveau est fini sans mourir : le jeu donne P.
              </>
            ) : isPrelude ? (
              <>
                Moyenne des 4 critères : <b id="grade-avg">{avgText} / 4</b> (S ≥ {nf(PRELUDE_GRADE_RULES.avg.s)} · A ≥{' '}
                {nf(PRELUDE_GRADE_RULES.avg.a)} · B ≥ {nf(PRELUDE_GRADE_RULES.avg.b)} · C ≥{' '}
                {nf(PRELUDE_GRADE_RULES.avg.c)} · sinon D). P exige 4 S et 0 mort.
              </>
            ) : (
              <>
                Moyenne des 3 critères : <b id="grade-avg">{avgText} / 4</b> (S ≥ {nf(NORMAL_GRADE_RULES.avg.s)} · A ≥{' '}
                {nf(NORMAL_GRADE_RULES.avg.a)} · B ≥ {nf(NORMAL_GRADE_RULES.avg.b)} · sinon C). Un S exige temps S,
                kills S et zéro mort.
              </>
            )}
          </p>

          <ul className="ggr-rows" aria-label="Détail des critères de la note">
            {rows.map((row) => (
              <li
                key={row.key}
                className={`ggr-row${row.active ? '' : ' is-off'}${row.key === 'secret' ? ' ggr-row--secret' : ''}`}
                data-criterion={row.key}
              >
                <span className="ggr-row__title">
                  <b>{row.title}</b>
                  <small>{row.weight}</small>
                </span>
                <span className="ggr-row__grade" data-grade={row.grade} aria-label={`Note ${row.grade}`}>
                  {row.grade}
                </span>
                <span className="ggr-row__detail">{row.detail}</span>
              </li>
            ))}
          </ul>

          <p className="grk-source ggr-source">
            Note au-dessus de chaque critère : indice P=5, S=4, A=3, B=2, C=1, D=0. Les poids et seuils sont lus
            dans <code>levelGrade.ts</code> et <code>ranking.ts</code> ; la cible du S en temps vient de{' '}
            <code>trialTargetTime(level)</code> (<code>challenges.ts</code>).
          </p>
        </div>
      </div>

      <div className="ggr-thresholds">
        <h4>RAPPEL DES SEUILS — {isPrelude ? 'PRÉLUDE (1-01)' : `NIVEAU NORMAL (${meta.code})`}</h4>
        <ul>
          <li>
            <b>TEMPS · {weightLabel(timeWeight)} :</b>{' '}
            {isPrelude
              ? `S < ${fmtTime(PRELUDE_GRADE_RULES.time.s)} · A < ${fmtTime(PRELUDE_GRADE_RULES.time.a)} · B < ${fmtTime(PRELUDE_GRADE_RULES.time.b)} · C < ${fmtTime(PRELUDE_GRADE_RULES.time.c)} · D au-delà.`
              : `S ≤ ${fmtTime(timeThresholds.s)} (temps cible Contre la montre) · A ≤ ${fmtTime(timeThresholds.a)} · B ≤ ${fmtTime(timeThresholds.b)} · C au-delà. Formule : A = ${NORMAL_GRADE_RULES.timeABase} + ${NORMAL_GRADE_RULES.timeAStep} × slot, B = ${NORMAL_GRADE_RULES.timeBBase} + ${NORMAL_GRADE_RULES.timeBStep} × slot (slot 0 à 9).`}
          </li>
          <li>
            <b>KILLS · {weightLabel(killWeight)} :</b>{' '}
            {isPrelude
              ? `S ≥ ${pct(PRELUDE_GRADE_RULES.kills.s)} % · A ≥ ${pct(PRELUDE_GRADE_RULES.kills.a)} % · B ≥ ${pct(PRELUDE_GRADE_RULES.kills.b)} % · C ≥ ${pct(PRELUDE_GRADE_RULES.kills.c)} % · D en dessous.`
              : `S ≥ ${pct(NORMAL_GRADE_RULES.kills.s)} % · A ≥ ${pct(NORMAL_GRADE_RULES.kills.a)} % · B ≥ ${pct(NORMAL_GRADE_RULES.kills.b)} % · C en dessous.`}
          </li>
          {isPrelude ? (
            <li>
              <b>STYLE · {weightLabel(styleWeight)} :</b> S {STYLE_NAMES[PRELUDE_GRADE_RULES.styleIndex.s]} · A ≥{' '}
              {STYLE_NAMES[PRELUDE_GRADE_RULES.styleIndex.a]} · B ≥ {STYLE_NAMES[PRELUDE_GRADE_RULES.styleIndex.b]} · C dès{' '}
              {STYLE_NAMES[PRELUDE_GRADE_RULES.styleIndex.c]} · D en dessous.
            </li>
          ) : (
            <li>
              <b>STYLE · POIDS 0 :</b> ignoré dans la note d’un niveau normal.
            </li>
          )}
          <li>
            <b>MORTS · {weightLabel(deathWeight)} :</b>{' '}
            {isPrelude
              ? `S ${PRELUDE_GRADE_RULES.deaths.s} · A ≤ ${PRELUDE_GRADE_RULES.deaths.a} · B ≤ ${PRELUDE_GRADE_RULES.deaths.b} · C ≤ ${PRELUDE_GRADE_RULES.deaths.c} · D au-delà.`
              : `S ${NORMAL_GRADE_RULES.deaths.s} · A ${NORMAL_GRADE_RULES.deaths.a} · B ${NORMAL_GRADE_RULES.deaths.b} · C ${NORMAL_GRADE_RULES.deaths.b + 1} ou plus.`}
          </li>
          {isPrelude ? (
            <li>
              <b>NOTE FINALE :</b> moyenne des 4 indices ÷ 4 ; S ≥ {nf(PRELUDE_GRADE_RULES.avg.s)} · A ≥{' '}
              {nf(PRELUDE_GRADE_RULES.avg.a)} · B ≥ {nf(PRELUDE_GRADE_RULES.avg.b)} · C ≥ {nf(PRELUDE_GRADE_RULES.avg.c)} · D en
              dessous. P si les 4 critères sont S et zéro mort.
            </li>
          ) : (
            <li>
              <b>NOTE FINALE :</b> moyenne des 3 indices ÷ 3 ; S ≥ {nf(NORMAL_GRADE_RULES.avg.s)} · A ≥{' '}
              {nf(NORMAL_GRADE_RULES.avg.a)} · B ≥ {nf(NORMAL_GRADE_RULES.avg.b)} · C en dessous.
            </li>
          )}
          <li>
            <b>CRÂNE D’OR / SECRET · POIDS 0 :</b> n’entre jamais dans la note. Compte +1 secret au musée dans les{' '}
            {secretLevelCount} niveaux sur {LEVEL_COUNT} qui en ont un. Seuls {noSecretCodes} n’en ont pas.
          </li>
        </ul>
        <p className="ggr-source">
          Seuils et poids lus dans <code>game-src/src/game/levelGrade.ts</code> : {gradeList(['S', 'A', 'B', 'C', 'D'])}{' '}
          sont les seules notes possibles d’un critère, P n’existe qu’au Prélude. Simulation sur 20 ennemis pour
          les kills.
        </p>
      </div>
    </div>
  );
}

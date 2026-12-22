// Note des niveaux : temps, kills, morts et style au Prélude.
// Module pur, partagé par game.ts et par le guide (panneau « détail de la note »).

import { fmtTime } from './engine/mathx';
import { trialTargetTime } from './challenges';
import { LEVELS_PER_CHAPTER } from './levels';
import { avgLetter, gradeIndex } from './ranking';
import { STYLE_NAMES } from './style/style';

export type GradeLetter = 'P' | 'S' | 'A' | 'B' | 'C' | 'D';
export type GradeCriterionKey = 'time' | 'kills' | 'style' | 'deaths';

export interface GradePart {
  key: GradeCriterionKey;
  grade: GradeLetter;
}

export interface LevelGradeResult {
  mode: 'prelude' | 'normal';
  grade: GradeLetter;
  perfect: boolean;
  /** Moyenne des indices de critères (0 à 4). */
  avg: number;
  parts: GradePart[];
  breakdown: string[];
  styleRankName?: string;
}

/** Poids des critères dans la note : 1/3 chacun hors Prélude, 1/4 au Prélude. Le crâne ne pèse jamais. */
export const NORMAL_GRADE_WEIGHTS = { time: 1 / 3, kills: 1 / 3, style: 0, deaths: 1 / 3, secret: 0 } as const;
export const PRELUDE_GRADE_WEIGHTS = { time: 0.25, kills: 0.25, style: 0.25, deaths: 0.25, secret: 0 } as const;

/** Seuils des niveaux normaux (1-02 à 5-10). */
export const NORMAL_GRADE_RULES = {
  /** Le S en temps vaut trialTargetTime(level) ; A = 190 + slot×14 ; B = 300 + slot×18 ; sinon C. */
  timeABase: 190,
  timeAStep: 14,
  timeBBase: 300,
  timeBStep: 18,
  kills: { s: 0.85, a: 0.65, b: 0.45 },
  deaths: { s: 0, a: 1, b: 2 },
  avg: { s: 3.85, a: 2.6, b: 1.6 },
} as const;

/** Seuils du Prélude (1-01) : temps strictement inférieur, style, kills et morts en paliers. */
export const PRELUDE_GRADE_RULES = {
  time: { s: 360, a: 480, b: 600, c: 720 },
  kills: { s: 0.999, a: 0.9, b: 0.75, c: 0.5 },
  styleIndex: { s: 7, a: 6, b: 5, c: 2 },
  deaths: { s: 0, a: 1, b: 2, c: 4 },
  avg: { s: 3.6, a: 2.6, b: 1.6, c: 0.8 },
} as const;

export interface NormalTimeThresholds {
  /** Temps cible Contre la montre : seuil du S. */
  s: number;
  a: number;
  b: number;
}

export function normalTimeThresholds(level: number): NormalTimeThresholds {
  const slot = ((level % LEVELS_PER_CHAPTER) + LEVELS_PER_CHAPTER) % LEVELS_PER_CHAPTER;
  return {
    s: trialTargetTime(level),
    a: NORMAL_GRADE_RULES.timeABase + slot * NORMAL_GRADE_RULES.timeAStep,
    b: NORMAL_GRADE_RULES.timeBBase + slot * NORMAL_GRADE_RULES.timeBStep,
  };
}

export function normalTimeGrade(level: number, time: number): GradeLetter {
  const t = normalTimeThresholds(level);
  return time <= t.s ? 'S' : time <= t.a ? 'A' : time <= t.b ? 'B' : 'C';
}

export function normalKillGrade(kills: number, total: number): GradeLetter {
  const ratio = total > 0 ? kills / total : 1;
  const r = NORMAL_GRADE_RULES.kills;
  return ratio >= r.s ? 'S' : ratio >= r.a ? 'A' : ratio >= r.b ? 'B' : 'C';
}

export function normalDeathGrade(deaths: number): GradeLetter {
  const r = NORMAL_GRADE_RULES.deaths;
  return deaths === r.s ? 'S' : deaths === r.a ? 'A' : deaths === r.b ? 'B' : 'C';
}

export function preludeTimeGrade(time: number): GradeLetter {
  const r = PRELUDE_GRADE_RULES.time;
  return time < r.s ? 'S' : time < r.a ? 'A' : time < r.b ? 'B' : time < r.c ? 'C' : 'D';
}

export function preludeKillGrade(kills: number, total: number): GradeLetter {
  const ratio = total > 0 ? kills / total : 1;
  const r = PRELUDE_GRADE_RULES.kills;
  return ratio >= r.s ? 'S' : ratio >= r.a ? 'A' : ratio >= r.b ? 'B' : ratio >= r.c ? 'C' : 'D';
}

export function preludeStyleGrade(styleMaxRankIndex: number): GradeLetter {
  const r = PRELUDE_GRADE_RULES.styleIndex;
  return styleMaxRankIndex >= r.s ? 'S' : styleMaxRankIndex >= r.a ? 'A' : styleMaxRankIndex >= r.b ? 'B' : styleMaxRankIndex >= r.c ? 'C' : 'D';
}

export function preludeDeathGrade(deaths: number): GradeLetter {
  const r = PRELUDE_GRADE_RULES.deaths;
  return deaths <= r.s ? 'S' : deaths <= r.a ? 'A' : deaths <= r.b ? 'B' : deaths <= r.c ? 'C' : 'D';
}

export interface NormalLevelGradeInput {
  time: number;
  kills: number;
  total: number;
  deaths: number;
}

/** Note d'un niveau normal (1-02 à 5-10) : temps, éliminations et morts. */
export function normalLevelGrade(level: number, input: NormalLevelGradeInput): LevelGradeResult {
  const timeGrade = normalTimeGrade(level, input.time);
  const killGrade = normalKillGrade(input.kills, input.total);
  const deathGrade = normalDeathGrade(input.deaths);
  const avg = (gradeIndex(timeGrade) + gradeIndex(killGrade) + gradeIndex(deathGrade)) / 3;
  const r = NORMAL_GRADE_RULES.avg;
  // Sur trois critères, un S exige la perfection : temps, éliminations et zéro mort.
  const grade: GradeLetter = avg >= r.s ? 'S' : avg >= r.a ? 'A' : avg >= r.b ? 'B' : 'C';
  return {
    mode: 'normal',
    grade,
    perfect: false,
    avg,
    parts: [
      { key: 'time', grade: timeGrade },
      { key: 'kills', grade: killGrade },
      { key: 'deaths', grade: deathGrade },
    ],
    breakdown: [
      `TEMPS ${fmtTime(input.time)} → ${timeGrade}`,
      `KILLS ${input.kills}/${input.total} → ${killGrade}`,
      `MORTS ${input.deaths} → ${deathGrade}`,
    ],
  };
}

export interface PreludeGradeInput {
  time: number;
  kills: number;
  total: number;
  styleMaxRankIndex: number;
  deaths: number;
}

/** Note du Prélude (1-01) : temps, éliminations, style et morts ; P si les quatre critères sont S et zéro mort. */
export function preludeGrade(input: PreludeGradeInput): LevelGradeResult {
  const timeGrade = preludeTimeGrade(input.time);
  const killsGrade = preludeKillGrade(input.kills, input.total);
  const styleGrade = preludeStyleGrade(input.styleMaxRankIndex);
  const deathGrade = preludeDeathGrade(input.deaths);
  const avg = (gradeIndex(timeGrade) + gradeIndex(killsGrade) + gradeIndex(styleGrade) + gradeIndex(deathGrade)) / 4;
  const perfect = timeGrade === 'S' && killsGrade === 'S' && styleGrade === 'S' && input.deaths === 0;
  const grade: GradeLetter = (perfect ? 'P' : avgLetter(avg)) as GradeLetter;
  const styleRankName = STYLE_NAMES[input.styleMaxRankIndex] ?? STYLE_NAMES[0];
  return {
    mode: 'prelude',
    grade,
    perfect,
    avg,
    parts: [
      { key: 'time', grade: timeGrade },
      { key: 'kills', grade: killsGrade },
      { key: 'style', grade: styleGrade },
      { key: 'deaths', grade: deathGrade },
    ],
    breakdown: [
      `TEMPS ${fmtTime(input.time)} → ${timeGrade}`,
      `KILLS ${input.kills}/${input.total} → ${killsGrade}`,
      `STYLE ${styleRankName} → ${styleGrade}`,
      `MORTS ${input.deaths} → ${deathGrade}`,
    ],
    styleRankName,
  };
}

export interface LevelGradeInput extends NormalLevelGradeInput {
  styleMaxRankIndex?: number;
}

/** Note réelle d'un niveau du jeu : Prélude à part, niveaux normaux sinon. */
export function levelGrade(level: number, input: LevelGradeInput): LevelGradeResult {
  if (level === 0) {
    return preludeGrade({
      time: input.time,
      kills: input.kills,
      total: input.total,
      styleMaxRankIndex: input.styleMaxRankIndex ?? 0,
      deaths: input.deaths,
    });
  }
  return normalLevelGrade(level, input);
}

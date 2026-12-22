// Barème et arrondi des gains de score : constantes pures partagées par game.ts et le guide.
// Le jeu arrondit chaque gain séparément : points += Math.round(gain de base × multiplicateur).

/** Boss de niveau vaincu (hors boss secret). */
export const LEVEL_BOSS_POINTS = 5000;
/** Boss secret de la nef du Panthéon. */
export const SECRET_BOSS_POINTS = 10000;
/** Registre secret du Prélude. */
export const SECRET_REGISTRE_POINTS = 500;
/** Crâne d'or d'une zone procédurale. */
export const GOLDEN_SKULL_POINTS = 1000;
/** Énigme résolue : le boss gardien s'éveille. */
export const PUZZLE_SOLVED_POINTS = 1000;
/** Niveau terminé. */
export const LEVEL_COMPLETE_POINTS = 2000;
/** Boss d'une faille vaincu. */
export const RIFT_BOSS_POINTS = 8000;

/** Bonus d'un boss de Boss Rush ou du Défi du jour, selon le palier. */
export function rushBossBonus(tier: number): number {
  return 1500 * tier + 500;
}

/** Bonus d'une vague de Survie nettoyée (le numéro de vague commence à 1). */
export function survivalWaveBonus(wave: number): number {
  return 250 * wave + 150;
}

/** Bonus d'un secteur de FAILLE nettoyé (`sectorIndex` : 0, 1 ou 2), selon le multiplicateur du palier. */
export function riftSectorBonus(sectorIndex: number, bonusMul = 1): number {
  return Math.round((600 + 400 * (sectorIndex + 1)) * bonusMul);
}

/** Bonus du boss d'une FAILLE vaincue, selon le multiplicateur du palier. */
export function riftBossBonus(bonusMul = 1): number {
  return RIFT_BOSS_POINTS * bonusMul;
}

/** Arrondi d'un gain, comme awardPoints() dans game.ts. */
export function roundScoreGain(base: number, mult: number): number {
  return Math.round(base * mult);
}

export interface ScoredGain {
  base: number;
  points: number;
}

export interface GainsScore {
  gains: ScoredGain[];
  /** Somme des gains arrondis un par un : le score réel du jeu. */
  total: number;
  baseTotal: number;
  /** Ce que donnerait un arrondi unique du total (uniquement pour comparaison). */
  singleRound: number;
}

/** Simule une suite de gains de base avec un même multiplicateur, chacun arrondi séparément. */
export function scoreGains(bases: number[], mult: number): GainsScore {
  const gains = bases.map((base) => ({ base, points: roundScoreGain(base, mult) }));
  const baseTotal = bases.reduce((sum, base) => sum + base, 0);
  return {
    gains,
    total: gains.reduce((sum, gain) => sum + gain.points, 0),
    baseTotal,
    singleRound: roundScoreGain(baseTotal, mult),
  };
}

export interface ScorePreset {
  id: string;
  label: string;
  base: number;
}

/** Gains typiques du jeu, calculés depuis les constantes ci-dessus. */
export const SCORE_PRESETS: ScorePreset[] = [
  { id: 'boss', label: 'BOSS DE NIVEAU', base: LEVEL_BOSS_POINTS },
  { id: 'level', label: 'NIVEAU TERMINÉ', base: LEVEL_COMPLETE_POINTS },
  { id: 'skull', label: 'CRÂNE D’OR', base: GOLDEN_SKULL_POINTS },
  { id: 'puzzle', label: 'ÉNIGME RÉSOLUE', base: PUZZLE_SOLVED_POINTS },
  { id: 'registre', label: 'REGISTRE SECRET', base: SECRET_REGISTRE_POINTS },
  { id: 'rush3', label: 'BOSS RUSH · PALIER 3', base: rushBossBonus(3) },
  { id: 'wave10', label: 'SURVIE · VAGUE 10', base: survivalWaveBonus(10) },
  { id: 'rift', label: 'BOSS FAILLE', base: RIFT_BOSS_POINTS },
];

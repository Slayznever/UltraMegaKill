// Roster du bestiaire du module de jeu : lu dans game-src/src/game/enemyRoster.ts, le
// module pur partagé par le jeu (stats de la table CFG, IA, fiche d'espèce, musée) et par
// le guide (bestiaire du module). Rien n'est recopié à la main ici.

import {
  ENEMY_ROSTER,
  ENEMY_ROSTER_BY_TYPE,
  ENEMY_ROSTER_STATS,
  NEW_ENEMY_TYPES,
  V118_ENEMY_TYPES,
  V121_ENEMY_TYPES,
  V122_ENEMY_TYPES,
  V124_ENEMY_TYPES,
  V126_ENEMY_TYPES,
  V127_ENEMY_TYPES,
  V129_ENEMY_TYPES,
  V131_ENEMY_TYPES,
  V132_ENEMY_TYPES,
  V142_ENEMY_TYPES,
  V143_ENEMY_TYPES,
  V144_ENEMY_TYPES,
  V146_ENEMY_TYPES,
  V147_ENEMY_TYPES,
  V148_ENEMY_TYPES,
  V151_ENEMY_TYPES,
  V153_ENEMY_TYPES,
  V154_ENEMY_TYPES,
  V155_ENEMY_TYPES,
  V158_ENEMY_TYPES,
  V159_ENEMY_TYPES,
  V160_ENEMY_TYPES,
  V161_ENEMY_TYPES,
  V163_ENEMY_TYPES,
  V164_ENEMY_TYPES,
  V165_ENEMY_TYPES,
  V166_ENEMY_TYPES,
  V167_ENEMY_TYPES,
  V168_ENEMY_TYPES,
  V169_ENEMY_TYPES,
  V170_ENEMY_TYPES,
  V172_ENEMY_TYPES,
  V173_ENEMY_TYPES,
  V174_ENEMY_TYPES,
  V175_ENEMY_TYPES,
  V176_ENEMY_TYPES,
  V177_ENEMY_TYPES,
  V178_ENEMY_TYPES,
  V179_ENEMY_TYPES,
  V180_ENEMY_TYPES,
  V186_ENEMY_TYPES,
  V189_ENEMY_TYPES,
  V190_ENEMY_TYPES,
  V191_ENEMY_TYPES,
  V188_ENEMY_TYPES,
  V187_ENEMY_TYPES,
  V185_ENEMY_TYPES,
  V184_ENEMY_TYPES,
  V183_ENEMY_TYPES,
  V182_ENEMY_TYPES,
  V181_ENEMY_TYPES,
  ROSTER_CHAPTER_NAMES,
  chaptersForEnemy,
  type EnemyRosterEntry,
  type RegularEnemyType,
} from '../../game-src/src/game/enemyRoster';

export {
  ENEMY_ROSTER,
  ENEMY_ROSTER_BY_TYPE,
  ENEMY_ROSTER_STATS,
  NEW_ENEMY_TYPES,
  V118_ENEMY_TYPES,
  V121_ENEMY_TYPES,
  V122_ENEMY_TYPES,
  V124_ENEMY_TYPES,
  V126_ENEMY_TYPES,
  V127_ENEMY_TYPES,
  V129_ENEMY_TYPES,
  V131_ENEMY_TYPES,
  V132_ENEMY_TYPES,
  V142_ENEMY_TYPES,
  V143_ENEMY_TYPES,
  V144_ENEMY_TYPES,
  V146_ENEMY_TYPES,
  V147_ENEMY_TYPES,
  V148_ENEMY_TYPES,
  V151_ENEMY_TYPES,
  V153_ENEMY_TYPES,
  V154_ENEMY_TYPES,
  V155_ENEMY_TYPES,
  V158_ENEMY_TYPES,
  V159_ENEMY_TYPES,
  V160_ENEMY_TYPES,
  V161_ENEMY_TYPES,
  V163_ENEMY_TYPES,
  V164_ENEMY_TYPES,
  V165_ENEMY_TYPES,
  V166_ENEMY_TYPES,
  V167_ENEMY_TYPES,
  V168_ENEMY_TYPES,
  V169_ENEMY_TYPES,
  V170_ENEMY_TYPES,
  V172_ENEMY_TYPES,
  V173_ENEMY_TYPES,
  V174_ENEMY_TYPES,
  V175_ENEMY_TYPES,
  V176_ENEMY_TYPES,
  V177_ENEMY_TYPES,
  V178_ENEMY_TYPES,
  V179_ENEMY_TYPES,
  V180_ENEMY_TYPES,
  V186_ENEMY_TYPES,
  V189_ENEMY_TYPES,
  V190_ENEMY_TYPES,
  V191_ENEMY_TYPES,
  V188_ENEMY_TYPES,
  V187_ENEMY_TYPES,
  V185_ENEMY_TYPES,
  V184_ENEMY_TYPES,
  V183_ENEMY_TYPES,
  V182_ENEMY_TYPES,
  V181_ENEMY_TYPES,
  ROSTER_CHAPTER_NAMES,
  chaptersForEnemy,
};
export type { EnemyRosterEntry, RegularEnemyType };

/** Fichier source unique du roster, affiché dans le guide. */
export const ROSTER_SOURCE = 'game-src/src/game/enemyRoster.ts';

/** Libellé d'apparition d'une espèce (« dès 1-01 »). */
export function rosterSinceLabel(entry: EnemyRosterEntry): string {
  return `dès ${entry.since}`;
}

/** Libellé de la vague de Survie où l'espèce rejoint le réservoir. */
export function rosterSurvivalLabel(entry: EnemyRosterEntry): string {
  return entry.survivalWave > 0 ? `vague ${entry.survivalWave}` : 'vague 1';
}

/** Chapitres (0..6) où l'espèce peut apparaître, sous forme de noms lisibles. */
export function rosterChapters(entry: EnemyRosterEntry): string[] {
  return chaptersForEnemy(entry.type).map((ch) => ROSTER_CHAPTER_NAMES[ch] ?? '');
}

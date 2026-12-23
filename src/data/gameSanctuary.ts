// Données du SANCTUAIRE lues dans game-src/src/game/sanctuary.ts : les 11 améliorations
// (dont LANCE-CUIVRE — DÉGÂTS depuis la v1.25), leurs coûts et effets, le barème d'éclats
// et des exemples calculés par les fonctions du jeu.

import {
  SHARD_MODE_BASE,
  SHARD_RANK_MULT,
  UPGRADES,
  UPGRADE_CAP,
  UPGRADE_COSTS,
  sanctuaryEffects,
  shardBase,
  shardGain,
  spentOn,
  spentTotal,
  upgradeCost,
  upgradeValueText,
  type ShardMode,
  type ShardRun,
  type UpgradeId,
} from '../../game-src/src/game/sanctuary';

export const SANCTUARY_CAP = UPGRADE_CAP;
export const SANCTUARY_COSTS: readonly number[] = [...UPGRADE_COSTS];
export const SANCTUARY_TOTAL_PER_UPGRADE = UPGRADE_COSTS.reduce((sum, cost) => sum + cost, 0);

const allMaxLevels = Object.fromEntries(UPGRADES.map((upgrade) => [upgrade.id, UPGRADE_CAP])) as Record<UpgradeId, number>;

export const SANCTUARY_STATS = {
  count: UPGRADES.length,
  cap: UPGRADE_CAP,
  perUpgradeMax: SANCTUARY_TOTAL_PER_UPGRADE,
  allMax: spentTotal(allMaxLevels),
  shardMulAtMax: sanctuaryEffects({ shards: UPGRADE_CAP }).shardMul,
};

export interface SanctuaryUpgradeRow {
  id: UpgradeId;
  name: string;
  desc: string;
  weaponFamily?: number;
  maxCost: number;
  maxValue: string;
  levels: {
    level: number;
    cost: number;
    spent: number;
    value: string;
  }[];
}

export const SANCTUARY_UPGRADES: SanctuaryUpgradeRow[] = UPGRADES.map((upgrade) => ({
  id: upgrade.id,
  name: upgrade.name,
  desc: upgrade.desc,
  weaponFamily: upgrade.weaponFamily,
  maxCost: spentOn(upgrade.id, UPGRADE_CAP),
  maxValue: upgradeValueText(upgrade.id, UPGRADE_CAP),
  levels: Array.from({ length: UPGRADE_CAP }, (_, index) => {
    const level = index + 1;
    return {
      level,
      cost: upgradeCost(upgrade.id, index) ?? 0,
      spent: spentOn(upgrade.id, level),
      value: upgradeValueText(upgrade.id, level),
    };
  }),
}));

export const SANCTUARY_UPGRADE_BY_ID = new Map(SANCTUARY_UPGRADES.map((upgrade) => [upgrade.id, upgrade]));

export interface ShardModeRow {
  mode: ShardMode;
  label: string;
  base: number;
  rule: string;
  grade: string;
}

export const SHARD_MODE_ORDER: ShardMode[] = [
  'level',
  'ngplus',
  'rush',
  'daily',
  'survival',
  'rift',
  'arena',
  'secret',
  'trial',
];

const SHARD_MODE_INFO: Record<ShardMode, { label: string; rule: string; grade: string }> = {
  level: { label: 'NIVEAU', rule: 'Base × multiplicateur du rang.', grade: 'C · B · A · S · P' },
  ngplus: { label: 'NOUVEAU JEU +', rule: 'Base × multiplicateur du rang.', grade: 'C · B · A · S · P' },
  rush: { label: 'BOSS RUSH', rule: 'Base + 2 par boss vaincu (0 si aucun boss), × rang.', grade: 'C · B · A · S · P' },
  daily: { label: 'DÉFI DU JOUR', rule: 'Base + 2 par boss vaincu (0 si aucun boss), × rang.', grade: 'C · B · A · S · P' },
  survival: { label: 'SURVIE', rule: 'Base + 1 par vague terminée (0 si aucune vague), × rang.', grade: 'C · B · A · S · P' },
  rift: { label: 'FAILLE', rule: 'Base × palier (1 à 3 ; 0 si aucun secteur nettoyé), × rang.', grade: 'C · B · A · S · P' },
  arena: { label: 'ARÈNE', rule: 'Base + 2 par boss vaincu (0 si aucun boss), × rang.', grade: 'C · B · A · S · P' },
  secret: { label: 'BOSS SECRET', rule: '40 éclats si rang ★, sinon 0. Pas de multiplicateur de rang.', grade: '★' },
  trial: { label: 'ÉPREUVE', rule: '2 éclats si ✓, sinon 0.', grade: '✓ · ✗' },
};

export const SHARD_MODES: ShardModeRow[] = SHARD_MODE_ORDER.map((mode) => ({
  mode,
  label: SHARD_MODE_INFO[mode].label,
  base: SHARD_MODE_BASE[mode],
  rule: SHARD_MODE_INFO[mode].rule,
  grade: SHARD_MODE_INFO[mode].grade,
}));

export const SHARD_RANKS: { grade: string; mult: number }[] = Object.entries(SHARD_RANK_MULT).map(([grade, mult]) => ({
  grade,
  mult,
}));

export interface ShardExample {
  label: string;
  run: ShardRun;
  base: number;
  withShardMax: number;
}

const shardMulMax = sanctuaryEffects({ shards: UPGRADE_CAP }).shardMul;

const SHARD_EXAMPLE_RUNS: { label: string; run: ShardRun }[] = [
  { label: 'Niveau · rang C', run: { kind: 'level', grade: 'C' } },
  { label: 'Niveau · rang S', run: { kind: 'level', grade: 'S' } },
  { label: 'Niveau · rang P', run: { kind: 'level', grade: 'P' } },
  { label: 'NOUVEAU JEU + · rang A', run: { kind: 'ngplus', grade: 'A' } },
  { label: 'Boss Rush · rang A · 3 boss', run: { kind: 'rush', grade: 'A', bosses: 3 } },
  { label: 'Boss Rush · rang P · 0 boss', run: { kind: 'rush', grade: 'P', bosses: 0 } },
  { label: 'Survie · rang B · 10 vagues', run: { kind: 'survival', grade: 'B', waves: 10 } },
  { label: 'Faille · rang S · palier III · 3 secteurs', run: { kind: 'rift', grade: 'S', tier: 3, sectors: 3 } },
  { label: 'Faille · rang S · palier I · 0 secteur', run: { kind: 'rift', grade: 'S', tier: 1, sectors: 0 } },
  { label: 'Arène · rang P · 5 boss', run: { kind: 'arena', grade: 'P', bosses: 5 } },
  { label: 'Boss secret · ★', run: { kind: 'secret', grade: '★' } },
  { label: 'Épreuve · ✓', run: { kind: 'trial', grade: '✓' } },
  { label: 'Épreuve · ✗', run: { kind: 'trial', grade: '✗' } },
];

/** Exemples calculés par shardBase() et shardGain() avec le multiplicateur du niveau 5. */
export const SHARD_EXAMPLES: ShardExample[] = SHARD_EXAMPLE_RUNS.map(({ label, run }) => ({
  label,
  run,
  base: shardBase(run),
  withShardMax: shardGain(run, shardMulMax),
}));

export const SHARD_FORMULA = {
  base: 'shardBase(run) = Math.round(base du mode × multiplicateur du rang), après les bonus de progression.',
  gain: 'shardGain(run, shardMul) = Math.round(base × max(1, multiplicateur « gain d’éclats » du sanctuaire)).',
  shardUpgrade: 'GAIN D’ÉCLATS : +10 % par niveau, soit ×1,5 au niveau 5.',
  noPlay: 'Les éclats se gagnent uniquement en jouant : aucun achat réel, et 0 éclat sans progression réelle dans le run.',
};

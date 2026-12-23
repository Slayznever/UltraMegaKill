// Sanctuaire : améliorations permanentes achetées avec des éclats gagnés en jouant (jamais payants).
// Module pur (aucun import three ni localStorage) : définitions, coûts, effets, gain d'éclats par mode et rang.
import { FAMILY_NAMES } from './weapons/catalog';

/** Niveau maximum de chaque amélioration. */
export const UPGRADE_CAP = 5;
/** Coût en éclats de chaque niveau (du niveau 1 au niveau 5). */
export const UPGRADE_COSTS = [15, 30, 50, 80, 120] as const;

export type UpgradeId =
  | 'vitality'
  | 'parry'
  | 'speed'
  | 'shards'
  | 'revolver'
  | 'shotgun'
  | 'nailgun'
  | 'railcannon'
  | 'rocket'
  | 'arc'
  | 'copper';

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  desc: string;
  /** Famille d'arme améliorée (0..6) ; absent pour les améliorations générales. */
  weaponFamily?: number;
}

/** Les améliorations du sanctuaire : quatre générales, puis une par famille d'arme à feu. */
export const UPGRADES: UpgradeDef[] = [
  { id: 'vitality', name: 'VIE MAXIMALE', desc: '+10 PV maximum par niveau.' },
  { id: 'parry', name: 'RECHARGE DE PARADE', desc: 'Recharge de la parade et des bras −8 % par niveau.' },
  { id: 'speed', name: 'VITESSE DE DÉPLACEMENT', desc: 'Vitesse de marche et de course +4 % par niveau.' },
  { id: 'shards', name: 'GAIN D’ÉCLATS', desc: 'Éclats gagnés en fin de run +10 % par niveau.' },
  { id: 'revolver', name: 'REVOLVER — DÉGÂTS', desc: 'Dégâts du revolver +6 % par niveau.', weaponFamily: 0 },
  { id: 'shotgun', name: 'SHOTGUN — DÉGÂTS', desc: 'Dégâts du shotgun +6 % par niveau.', weaponFamily: 1 },
  { id: 'nailgun', name: 'NAILGUN — DÉGÂTS', desc: 'Dégâts du nailgun +6 % par niveau.', weaponFamily: 2 },
  { id: 'railcannon', name: 'RAILCANNON — DÉGÂTS', desc: 'Dégâts de la railcannon +6 % par niveau.', weaponFamily: 3 },
  { id: 'rocket', name: 'ROCKET LAUNCHER — DÉGÂTS', desc: 'Dégâts du rocket launcher +6 % par niveau.', weaponFamily: 4 },
  { id: 'arc', name: 'ARC — DÉGÂTS', desc: 'Dégâts du canon à arcs +6 % par niveau.', weaponFamily: 5 },
  { id: 'copper', name: 'LANCE-CUIVRE — DÉGÂTS', desc: 'Dégâts du lance-cuivre +6 % par niveau.', weaponFamily: 6 },
];

/** Sauvegarde locale du sanctuaire : éclats disponibles, total gagné et niveaux achetés. */
export interface SanctuarySave {
  /** Éclats disponibles (gagnés uniquement en jouant, jamais payants). */
  shards: number;
  /** Total d'éclats gagnés depuis la dernière réinitialisation de la sauvegarde. */
  earned: number;
  /** Niveau acheté par amélioration (0 à UPGRADE_CAP). */
  levels: Record<UpgradeId, number>;
}

export function emptySanctuary(): SanctuarySave {
  const levels = {} as Record<UpgradeId, number>;
  for (const u of UPGRADES) levels[u.id] = 0;
  return { shards: 0, earned: 0, levels };
}

export function upgradeDef(id: string): UpgradeDef | undefined {
  return UPGRADES.find((u) => u.id === id);
}

/** Niveau valide (0 à UPGRADE_CAP) d'une amélioration. */
export function upgradeLevel(levels: Partial<Record<UpgradeId, number>>, id: UpgradeId): number {
  const v = levels[id];
  return typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(UPGRADE_CAP, Math.floor(v))) : 0;
}

/** Coût du prochain niveau, ou null si l'amélioration est au plafond. */
export function upgradeCost(id: UpgradeId, level: number): number | null {
  if (!upgradeDef(id)) return null;
  const lv = Math.max(0, Math.floor(level));
  return lv >= UPGRADE_CAP ? null : UPGRADE_COSTS[lv]!;
}

/** Éclats dépensés pour une amélioration à un niveau donné. */
export function spentOn(id: UpgradeId, level: number): number {
  const lv = upgradeLevel({ [id]: level } as Partial<Record<UpgradeId, number>>, id);
  let sum = 0;
  for (let i = 0; i < lv; i++) sum += UPGRADE_COSTS[i]!;
  return sum;
}

/** Total des éclats dépensés dans toutes les améliorations (rendus par la réinitialisation). */
export function spentTotal(levels: Partial<Record<UpgradeId, number>>): number {
  let sum = 0;
  for (const u of UPGRADES) sum += spentOn(u.id, upgradeLevel(levels, u.id));
  return sum;
}

export interface BuyResult {
  ok: boolean;
  save: SanctuarySave;
  reason?: 'unknown' | 'max' | 'shards';
  /** Coût du niveau acheté (ou du niveau visé si refusé). */
  cost: number;
  /** Éclats manquants quand le joueur n'a pas assez d'éclats. */
  missing: number;
  level: number;
}

/** Achète un niveau d'amélioration ; refuse au plafond ou quand les éclats manquent. */
export function buyUpgrade(save: SanctuarySave, id: UpgradeId): BuyResult {
  const def = upgradeDef(id);
  const cur = upgradeLevel(save.levels, id);
  if (!def) return { ok: false, save, reason: 'unknown', cost: 0, missing: 0, level: cur };
  const cost = upgradeCost(id, cur);
  if (cost === null) return { ok: false, save, reason: 'max', cost: 0, missing: 0, level: cur };
  if (save.shards < cost) {
    return { ok: false, save, reason: 'shards', cost, missing: cost - save.shards, level: cur };
  }
  const next: SanctuarySave = {
    shards: save.shards - cost,
    earned: save.earned,
    levels: { ...emptySanctuary().levels, ...save.levels, [id]: cur + 1 },
  };
  return { ok: true, save: next, cost, missing: 0, level: cur + 1 };
}

/** Réinitialise toutes les améliorations et rend les éclats dépensés (le total gagné ne change pas). */
export function resetUpgrades(save: SanctuarySave): { save: SanctuarySave; refunded: number } {
  const refunded = spentTotal(save.levels);
  if (refunded <= 0) return { save, refunded: 0 };
  return { save: { shards: save.shards + refunded, earned: save.earned, levels: emptySanctuary().levels }, refunded };
}

/** Ajoute des éclats gagnés en fin de run. */
export function addSanctuaryShards(save: SanctuarySave, amount: number): SanctuarySave {
  const gain = Math.max(0, Math.floor(Number.isFinite(amount) ? amount : 0));
  if (gain <= 0) return save;
  return { ...save, shards: save.shards + gain, earned: save.earned + gain };
}

// ------------------------------------------------------------ EFFETS DES AMÉLIORATIONS
export interface SanctuaryEffects {
  /** PV maximum en plus (base 100). */
  maxHealthBonus: number;
  /** Multiplicateur de vitesse de déplacement (1 = base). */
  speedMul: number;
  /** Multiplicateur de recharge de la parade et des bras (1 = base). */
  parryCdMul: number;
  /** Multiplicateur des éclats gagnés en fin de run (1 = base). */
  shardMul: number;
  /** Multiplicateur de dégâts par famille d'arme (index 0..5 ; index 6 = bras, toujours 1). */
  weaponDamage: number[];
}

/** Effets cumulés des améliorations achetées. */
export function sanctuaryEffects(levels: Partial<Record<UpgradeId, number>>): SanctuaryEffects {
  const lv = (id: UpgradeId): number => upgradeLevel(levels, id);
  const weaponDamage = [1, 1, 1, 1, 1, 1, 1, 1];
  for (const u of UPGRADES) {
    if (u.weaponFamily !== undefined) weaponDamage[u.weaponFamily] = 1 + 0.06 * lv(u.id);
  }
  return {
    maxHealthBonus: 10 * lv('vitality'),
    speedMul: 1 + 0.04 * lv('speed'),
    parryCdMul: 1 - 0.08 * lv('parry'),
    shardMul: 1 + 0.1 * lv('shards'),
    weaponDamage,
  };
}

/** Effet actuel d'une amélioration, lisible dans le menu. */
export function upgradeValueText(id: UpgradeId, level: number): string {
  const lv = upgradeLevel({ [id]: level } as Partial<Record<UpgradeId, number>>, id);
  if (lv <= 0) return 'AUCUN BONUS';
  switch (id) {
    case 'vitality':
      return `VIE +${10 * lv} PV`;
    case 'parry':
      return `PARADE −${8 * lv} %`;
    case 'speed':
      return `VITESSE +${4 * lv} %`;
    case 'shards':
      return `ÉCLATS +${10 * lv} %`;
    default: {
      const fam = upgradeDef(id)?.weaponFamily;
      const name = fam !== undefined ? FAMILY_NAMES[fam] ?? 'ARME' : 'ARME';
      return `${name} +${6 * lv} % DÉGÂTS`;
    }
  }
}

/** Lignes des bonus actifs (menu, pause) ; vide si aucune amélioration n'est achetée. */
export function sanctuaryBonusLines(effects: SanctuaryEffects): string[] {
  const lines: string[] = [];
  if (effects.maxHealthBonus > 0) lines.push(`VIE +${effects.maxHealthBonus} PV`);
  const parry = Math.round((1 - effects.parryCdMul) * 100);
  if (parry > 0) lines.push(`PARADE −${parry} %`);
  const speed = Math.round((effects.speedMul - 1) * 100);
  if (speed > 0) lines.push(`VITESSE +${speed} %`);
  const shards = Math.round((effects.shardMul - 1) * 100);
  if (shards > 0) lines.push(`ÉCLATS +${shards} %`);
  for (let f = 0; f < 7; f++) {
    const dmg = Math.round(((effects.weaponDamage[f] ?? 1) - 1) * 100);
    if (dmg > 0) lines.push(`${FAMILY_NAMES[f] ?? 'ARME'} +${dmg} %`);
  }
  return lines;
}

// ------------------------------------------------------------ ÉCLATS GAGNÉS EN FIN DE RUN
export type ShardMode = 'level' | 'ngplus' | 'rush' | 'daily' | 'survival' | 'rift' | 'arena' | 'secret' | 'trial';

export interface ShardRun {
  kind: ShardMode;
  /** Rang obtenu : C, B, A, S, P (ou ★ pour le boss secret, ✓ / ✗ pour une épreuve). */
  grade: string;
  /** Boss vaincus (Rush, défi du jour, arène). */
  bosses?: number;
  /** Vagues terminées (Survie). */
  waves?: number;
  /** Palier de FAILLE (1 à 3). */
  tier?: number;
  /** Secteurs nettoyés (FAILLE) : aucun éclat sans au moins un secteur. */
  sectors?: number;
}

/** Multiplicateur d'éclats selon le rang : les paliers hauts se méritent. */
export const SHARD_RANK_MULT: Record<string, number> = { C: 1, B: 1.5, A: 2, S: 3, P: 4 };

/** Base d'éclats par mode (avant rang, bonus de progression et gain d'éclats du sanctuaire). */
export const SHARD_MODE_BASE: Record<ShardMode, number> = {
  level: 4,
  ngplus: 8,
  rush: 3,
  daily: 4,
  survival: 3,
  rift: 5,
  arena: 3,
  secret: 40,
  trial: 2,
};

/** Éclats de base d'un run selon le mode et le rang (sans le bonus « gain d'éclats »). */
export function shardBase(run: ShardRun): number {
  if (run.grade === '✗' || run.grade === '') return 0;
  if (run.kind === 'secret') return run.grade === '★' ? SHARD_MODE_BASE.secret : 0;
  if (run.kind === 'trial') return run.grade === '✓' ? SHARD_MODE_BASE.trial : 0;
  const base0 = SHARD_MODE_BASE[run.kind] ?? 0;
  const mult = SHARD_RANK_MULT[run.grade] ?? 1;
  let base = base0;
  // Les éclats se gagnent en jouant : pas de prime sans progression réelle dans le run.
  if (run.kind === 'rush' || run.kind === 'daily' || run.kind === 'arena') {
    const bosses = Math.max(0, Math.floor(run.bosses ?? 0));
    if (bosses <= 0) return 0;
    base += 2 * bosses;
  }
  if (run.kind === 'survival') {
    const waves = Math.max(0, Math.floor(run.waves ?? 0));
    if (waves <= 0) return 0;
    base += waves;
  }
  if (run.kind === 'rift') {
    const sectors = Math.max(0, Math.floor(run.sectors ?? 0));
    if (sectors <= 0) return 0;
    base *= Math.max(1, Math.min(3, Math.floor(run.tier ?? 1)));
  }
  return Math.round(base * mult);
}

/** Éclats gagnés en fin de run, bonus « gain d'éclats » du sanctuaire compris. */
export function shardGain(run: ShardRun, shardMul = 1): number {
  const base = shardBase(run);
  if (base <= 0) return 0;
  return Math.round(base * Math.max(1, shardMul));
}

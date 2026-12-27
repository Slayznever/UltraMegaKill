// Boss par type d'attaque réel (v1.25) et par archétype : les 70 boss du module de jeu
// triés sur le champ `attackType` lu dans bossData.ts (tir, mêlée, zone, invocation, mixte ;
// « controle » = téléportation, présent chez les 70 mais jamais dominant), puis par `kind`
// (l'archétype de bossRoster.ts). Rien n'est deviné : le type vient du code de combat du jeu
// (boucle commune, motif propre de l'archétype, phase 2, invocations).

import {
  ATTACK_TYPES,
  ATTACK_TYPE_HINTS,
  ATTACK_TYPE_LABELS,
  ATTACK_TYPE_NOTE,
  bossAttackOdds,
  bossAttackTypeCounts,
  type AttackType,
} from '../../game-src/src/game/bossData';
import { ROOM_BOSSES, type RoomBossDef } from '../../game-src/src/game/bossData';
import { gameBossDetails, type GameBossDetail } from './gameBosses';
import { BOSS_ARCHETYPE_LABELS } from './gameLevels';
import type { BossKind } from '../../game-src/src/game/bossRoster';

export { ATTACK_TYPES, ATTACK_TYPE_HINTS, ATTACK_TYPE_LABELS, ATTACK_TYPE_NOTE };

export const BOSS_ATTACK_TYPES_NOTE = ATTACK_TYPE_NOTE;

/** Nombre de boss de niveau par type d'attaque résumé (70 boss de niveau, bossAttackTypeCounts de bossData.ts). */
export const BOSS_ATTACK_TYPE_COUNTS: Record<AttackType, number> = bossAttackTypeCounts();

/** Nombre de boss de salle par type d'attaque résumé (ROOM_BOSSES, v1.26–v1.30). */
export const ROOM_BOSS_TYPE_COUNTS: Record<AttackType, number> = ATTACK_TYPES.reduce(
  (acc, type) => {
    acc[type] = ROOM_BOSSES.filter((def) => def.attackType === type).length;
    return acc;
  },
  { tir: 0, melee: 0, zone: 0, invocation: 0, controle: 0, mixte: 0 } as Record<AttackType, number>,
);

/** Total par type d'attaque : 70 boss de niveau + 10 boss de salle. */
export const BOSS_ATTACK_TYPE_TOTAL_COUNTS: Record<AttackType, number> = ATTACK_TYPES.reduce(
  (acc, type) => {
    acc[type] = BOSS_ATTACK_TYPE_COUNTS[type] + ROOM_BOSS_TYPE_COUNTS[type];
    return acc;
  },
  { tir: 0, melee: 0, zone: 0, invocation: 0, controle: 0, mixte: 0 } as Record<AttackType, number>,
);

export interface BossAttackTypeGroup {
  type: AttackType;
  label: string;
  hint: string;
  /** Boss de niveau + boss de salle de ce type. */
  count: number;
  /** Boss de niveau (gameBossDetails). */
  bosses: GameBossDetail[];
  /** Boss de salle (ROOM_BOSSES, v1.26–v1.30). */
  roomBosses: RoomBossDef[];
}

/** Les types d'attaque résumé, dans l'ordre d'affichage (tir, mêlée, zone, invocation, contrôle, mixte) : 70 boss de niveau + 10 boss de salle. */
export const BOSS_ATTACK_TYPE_GROUPS: BossAttackTypeGroup[] = ATTACK_TYPES.map((type) => {
  const bosses = gameBossDetails.filter((boss) => boss.attackType === type);
  const roomBosses = ROOM_BOSSES.filter((def) => def.attackType === type);
  return {
    type,
    label: ATTACK_TYPE_LABELS[type],
    hint: ATTACK_TYPE_HINTS[type],
    count: bosses.length + roomBosses.length,
    bosses,
    roomBosses,
  } satisfies BossAttackTypeGroup;
});

export const BOSS_ATTACK_TYPE_STATS = {
  /** 70 boss de niveau + 13 boss de salle = 83. */
  bosses: BOSS_ATTACK_TYPE_GROUPS.reduce((sum, group) => sum + group.count, 0),
  levelBosses: gameBossDetails.length,
  roomBosses: ROOM_BOSSES.length,
  /** Somme des six types résumé : doit faire 83 (70 + 13). */
  sum: ATTACK_TYPES.reduce((sum, type) => sum + BOSS_ATTACK_TYPE_TOTAL_COUNTS[type], 0),
  /** Total par type (boss de niveau + boss de salle). */
  counts: BOSS_ATTACK_TYPE_TOTAL_COUNTS,
  /** Boss de niveau seuls (bossAttackTypeCounts de bossData.ts). */
  levelCounts: BOSS_ATTACK_TYPE_COUNTS,
  /** Boss de salle seuls (ROOM_BOSSES). */
  roomCounts: ROOM_BOSS_TYPE_COUNTS,
  /** Catégories réellement exécutées chez au moins un boss (hors « mixte », réservé au type résumé). */
  usedCategories: ATTACK_TYPES.filter(
    (type) =>
      type !== 'mixte' &&
      (gameBossDetails.some((boss) => boss.attackTypes.includes(type)) ||
        ROOM_BOSSES.some((def) => def.attackTypes.includes(type))),
  ),
  /** Nombre de boss (niveau + salle) chez qui la catégorie est exécutée (attackTypes). */
  categoryCounts: Object.fromEntries(
    ATTACK_TYPES.filter((type) => type !== 'mixte').map((type) => [
      type,
      gameBossDetails.filter((boss) => boss.attackTypes.includes(type)).length +
        ROOM_BOSSES.filter((def) => def.attackTypes.includes(type)).length,
    ]),
  ) as Record<Exclude<AttackType, 'mixte'>, number>,
  /** Nombre de boss de niveau seuls chez qui la catégorie est exécutée (attackTypes). */
  levelCategoryCounts: Object.fromEntries(
    ATTACK_TYPES.filter((type) => type !== 'mixte').map((type) => [
      type,
      gameBossDetails.filter((boss) => boss.attackTypes.includes(type)).length,
    ]),
  ) as Record<Exclude<AttackType, 'mixte'>, number>,
  /** Avec les boss de salle, LE LIEN (7-06) est le seul boss dont « controle » est le type résumé. */
  controleAsMain: BOSS_ATTACK_TYPE_TOTAL_COUNTS.controle,
  /** Dans les 70 boss de niveau seuls, aucun n'a « controle » comme type résumé. */
  levelControleAsMain: BOSS_ATTACK_TYPE_COUNTS.controle,
};

export interface BossArchetypeGroup {
  kind: BossKind;
  label: string;
  count: number;
  bosses: GameBossDetail[];
  /** Le motif de phase 2 propre à l'archétype (BOSS_PATTERNS), quand il existe. */
  patternLabel: string;
  patternSummary: string;
  /** Nouveaux archétypes (titan, oracle, duelliste v1.16 ; inquisiteur v1.18 ; horloge, machine v1.19 ; métamorphe, invocateur v1.24). */
  newcomers: number;
}

const orderKinds: BossKind[] = [
  'metamorphe',
  'invocateur',
  'boss',
  'warden',
  'hive',
  'choir',
  'miser',
  'crucible',
  'wyrm',
  'titan',
  'oracle',
  'duelliste',
  'inquisiteur',
  'horloge',
  'machine',
  'secret',
];

export const BOSS_ARCHETYPE_GROUPS: BossArchetypeGroup[] = orderKinds
  .map((kind) => {
    const bosses = gameBossDetails.filter((boss) => boss.kind === kind);
    if (bosses.length === 0) return null;
    const first = bosses[0]!;
    return {
      kind,
      label: BOSS_ARCHETYPE_LABELS[kind],
      count: bosses.length,
      bosses,
      patternLabel: first.pattern.label,
      patternSummary: first.pattern.summary,
      newcomers: bosses.filter((boss) => boss.newcomer).length,
    } satisfies BossArchetypeGroup;
  })
  .filter((group): group is BossArchetypeGroup => group !== null);

export const BOSS_ARCHETYPE_STATS = {
  kinds: BOSS_ARCHETYPE_GROUPS.length,
  bosses: BOSS_ARCHETYPE_GROUPS.reduce((sum, group) => sum + group.count, 0),
  metamorphs: BOSS_ARCHETYPE_GROUPS.find((group) => group.kind === 'metamorphe')?.count ?? 0,
  invokers: BOSS_ARCHETYPE_GROUPS.find((group) => group.kind === 'invocateur')?.count ?? 0,
};

/** Ce que chaque BossDef fournit réellement pour les trois attaques (chiffres lus dans bossData.ts). */
export const BOSS_ATTACK_PROFILES = gameBossDetails.map((boss) => ({
  slug: boss.slug,
  name: boss.name,
  levelCode: boss.levelCode,
  archetype: boss.archetype,
  attackType: boss.attackType,
  attackTypes: boss.attackTypes,
  odds: bossAttackOdds(boss.kind),
  melee: boss.attacks.rush,
  volley: boss.attacks.volley,
  rain: boss.attacks.rain,
}));

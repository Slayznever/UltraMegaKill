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
import { gameBossDetails, type GameBossDetail } from './gameBosses';
import { BOSS_ARCHETYPE_LABELS } from './gameLevels';
import type { BossKind } from '../../game-src/src/game/bossRoster';

export { ATTACK_TYPES, ATTACK_TYPE_HINTS, ATTACK_TYPE_LABELS, ATTACK_TYPE_NOTE };

export const BOSS_ATTACK_TYPES_NOTE = ATTACK_TYPE_NOTE;

/** Nombre de boss par type d'attaque résumé (70 boss de niveau). */
export const BOSS_ATTACK_TYPE_COUNTS: Record<AttackType, number> = bossAttackTypeCounts();

export interface BossAttackTypeGroup {
  type: AttackType;
  label: string;
  hint: string;
  count: number;
  bosses: GameBossDetail[];
}

/** Les types d'attaque résumé, dans l'ordre d'affichage (tir, mêlée, zone, invocation, contrôle, mixte). */
export const BOSS_ATTACK_TYPE_GROUPS: BossAttackTypeGroup[] = ATTACK_TYPES.map((type) => {
  const bosses = gameBossDetails.filter((boss) => boss.attackType === type);
  return {
    type,
    label: ATTACK_TYPE_LABELS[type],
    hint: ATTACK_TYPE_HINTS[type],
    count: bosses.length,
    bosses,
  } satisfies BossAttackTypeGroup;
});

export const BOSS_ATTACK_TYPE_STATS = {
  bosses: BOSS_ATTACK_TYPE_GROUPS.reduce((sum, group) => sum + group.count, 0),
  /** Somme des six types résumé : doit faire 70. */
  sum: ATTACK_TYPES.reduce((sum, type) => sum + BOSS_ATTACK_TYPE_COUNTS[type], 0),
  counts: BOSS_ATTACK_TYPE_COUNTS,
  /** Catégories réellement exécutées chez au moins un boss (hors « mixte », réservé au type résumé). */
  usedCategories: ATTACK_TYPES.filter(
    (type) => type !== 'mixte' && gameBossDetails.some((boss) => boss.attackTypes.includes(type)),
  ),
  /** Nombre de boss chez qui la catégorie est exécutée (attackTypes). */
  categoryCounts: Object.fromEntries(
    ATTACK_TYPES.filter((type) => type !== 'mixte').map((type) => [
      type,
      gameBossDetails.filter((boss) => boss.attackTypes.includes(type)).length,
    ]),
  ) as Record<Exclude<AttackType, 'mixte'>, number>,
  /** Aucun boss n'a « controle » comme type résumé : la téléportation est un complément chez les 70. */
  controleAsMain: BOSS_ATTACK_TYPE_COUNTS.controle,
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

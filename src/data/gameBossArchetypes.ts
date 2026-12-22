// Boss par archétype : les 70 boss du module de jeu triés par `kind` (l'archétype réel
// lu dans bossRoster.ts / bossData.ts), avec leur nombre et un lien vers leur fiche.
// game-src ne range PAS les boss en « tir / mêlée / zone » : chaque BossDef a les trois
// attaques chiffrées (ruée, volée, pluie de phase 2). On ne devine donc aucune catégorie
// absente : la page l'écrit et montre les vrais nombres.

import { gameBossDetails, type GameBossDetail } from './gameBosses';
import { BOSS_ARCHETYPE_LABELS } from './gameLevels';
import type { BossKind } from '../../game-src/src/game/bossRoster';

export const BOSS_ATTACK_TYPES_NOTE =
  'game-src ne classe pas les boss en « tir », « mêlée » ou « zone » : c’est une donnée absente du jeu. Chaque boss (BOSS_DEFS de bossData.ts) possède au contraire les trois attaques chiffrées — une ruée de mêlée (attackDamage, dashSpeed, armement, parade), une volée de projectiles parables (volleyCount, volleyDamage) et une pluie de phase 2 (rainCount, rainDamage, rainRadius) — avec leurs probabilités respectives. La page trie donc sur le vrai champ `kind` (archétype) et affiche ces trois jeux de valeurs sans inventer de type.';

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
  /** Types « tir / mêlée / zone » : absents de game-src, donc pas de compte inventé. */
  missingAttackTypes: ['tir', 'mêlée', 'zone'] as const,
};

/** Ce que chaque BossDef fournit réellement pour les trois attaques (chiffres lus dans bossData.ts). */
export const BOSS_ATTACK_PROFILES = gameBossDetails.map((boss) => ({
  slug: boss.slug,
  name: boss.name,
  levelCode: boss.levelCode,
  archetype: boss.archetype,
  melee: boss.attacks.rush,
  volley: boss.attacks.volley,
  rain: boss.attacks.rain,
}));

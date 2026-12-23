// Fiches détaillées des 70 boss du module de jeu : nom, chapitre, niveau, PV,
// motifs d'attaque et phase 2. Tout est lu dans game-src (bossData.ts, bossRoster.ts,
// levels.ts) via bossForLevel(), BOSS_SPECIALS et gameBosses ; rien n'est recopié.

import {
  ATTACK_TYPE_LABELS,
  bossAttackOdds,
  bossForLevel,
  bossPattern,
  BOSS_SPECIALS,
  type AttackType,
  type BossAttackOdds,
  type BossDef,
  type BossSpecial,
} from '../../game-src/src/game/bossData';
import { NEW_BOSS_KINDS, V118_BOSS_KINDS, V119_BOSS_KINDS, V124_BOSS_KINDS, type BossKind } from '../../game-src/src/game/bossRoster';
import { gameBosses, gameLevels } from './gameLevels';

export interface GameBossAttacks {
  rush: {
    damage: number;
    dashSpeed: number;
    windup: number;
    parryWindow: number;
    cooldown1: number;
    cooldown2: number;
  };
  volley: {
    count: number;
    kind: 'orb' | 'sword';
    spread: number;
    speed: number;
    damage: number;
    cooldown1: number;
    cooldown2: number;
  };
  rain: {
    count: number;
    kind: 'orb' | 'sword';
    speed: number;
    damage: number;
    radius: number;
    interval: [number, number];
  };
  teleport: {
    radius: number;
    cooldown1: number;
    cooldown2: number;
  };
}

export interface GameBossPhase2 {
  title: string;
  line: string;
  special: BossSpecial;
}

export interface GameBossDetail {
  slug: string;
  name: string;
  subtitle: string;
  kind: BossKind;
  archetype: string;
  levelIndex: number;
  levelCode: string;
  levelName: string;
  levelSubtitle: string;
  chapterId: number;
  chapterName: string;
  chapterSubtitle: string;
  chapterColor: string;
  hp: number;
  /** Type d'attaque résumé lu dans bossData.ts (v1.25) : tir, mêlée, zone, invocation, contrôle ou mixte. */
  attackType: AttackType;
  /** Libellé affichable du type résumé (« Tir », « Mêlée », ..., « Mixte »). */
  attackTypeLabel: string;
  /** Toutes les catégories d'attaque réellement exécutées en jeu, triées de la plus importante à la moins importante (jamais « mixte »). */
  attackTypes: AttackType[];
  attackTypeLabels: string[];
  /** Phrase courte : ce que le boss fait vraiment en combat (nombres réels). */
  attackSummary: string;
  /** Probabilités de la boucle commune d'attaque (tir / mêlée / contrôle). */
  attackOdds: BossAttackOdds;
  attacks: GameBossAttacks;
  phase2: GameBossPhase2 | null;
  /** Motif d'attaque propre à l'archétype (FRAPPE SISMIQUE, DÉCRET RADIANT, DANSE DES LAMES...). */
  pattern: {
    id: string;
    label: string;
    summary: string;
    phase2: string;
  };
  /** Nouvel archétype de boss (titan, oracle, duelliste en v1.16 ; inquisiteur en v1.18 ; horloge, machine en v1.19 ; métamorphe, invocateur en v1.24). */
  newcomer: boolean;
  wave: 'v1.16' | 'v1.18' | 'v1.19' | 'v1.24' | null;
  guideBossId?: string;
}

export interface GameBossChapter {
  id: number;
  name: string;
  subtitle: string;
  count: number;
}

const toAttacks = (def: BossDef): GameBossAttacks => ({
  rush: {
    damage: def.attackDamage,
    dashSpeed: def.dashSpeed,
    windup: def.windup,
    parryWindow: def.parryWindow,
    cooldown1: def.attackCd1,
    cooldown2: def.attackCd2,
  },
  volley: {
    count: def.volleyCount,
    kind: def.volleyKind,
    spread: def.volleySpread,
    speed: def.volleySpeed,
    damage: def.volleyDamage,
    cooldown1: def.volleyCd1,
    cooldown2: def.volleyCd2,
  },
  rain: {
    count: def.rainCount,
    kind: def.rainKind,
    speed: def.rainSpeed,
    damage: def.rainDamage,
    radius: def.rainRadius,
    interval: [def.rainInterval[0], def.rainInterval[1]],
  },
  teleport: {
    radius: def.teleportR,
    cooldown1: def.teleportCd1,
    cooldown2: def.teleportCd2,
  },
});

export const gameBossDetails: GameBossDetail[] = gameBosses.map((sheet) => {
  const firstLevel = sheet.levels[0]!;
  const row = gameLevels.find((item) => item.index === firstLevel.index)!;
  const def = bossForLevel(firstLevel.index);
  const special = BOSS_SPECIALS[def.kind];
  const pattern = bossPattern(def.kind);
  const phase2: GameBossPhase2 | null =
    def.phase2Title && def.phase2Line && special
      ? { title: def.phase2Title, line: def.phase2Line, special }
      : null;
  const attackTypes = [...def.attackTypes];
  return {
    slug: sheet.slug,
    name: def.name,
    subtitle: def.subtitle,
    kind: def.kind,
    archetype: sheet.archetype,
    levelIndex: firstLevel.index,
    levelCode: row.code,
    levelName: row.name,
    levelSubtitle: row.subtitle,
    chapterId: row.chapterId,
    chapterName: row.chapterName,
    chapterSubtitle: row.chapterSubtitle,
    chapterColor: row.chapterColor,
    hp: def.hp,
    attackType: def.attackType,
    attackTypeLabel: ATTACK_TYPE_LABELS[def.attackType],
    attackTypes,
    attackTypeLabels: attackTypes.map((type) => ATTACK_TYPE_LABELS[type]),
    attackSummary: def.attackSummary,
    attackOdds: bossAttackOdds(def.kind),
    attacks: toAttacks(def),
    phase2,
    pattern: { id: pattern.pattern, label: pattern.label, summary: pattern.summary, phase2: pattern.phase2 },
    newcomer:
      NEW_BOSS_KINDS.includes(def.kind as (typeof NEW_BOSS_KINDS)[number]) ||
      V118_BOSS_KINDS.includes(def.kind as (typeof V118_BOSS_KINDS)[number]) ||
      V119_BOSS_KINDS.includes(def.kind as (typeof V119_BOSS_KINDS)[number]) ||
      V124_BOSS_KINDS.includes(def.kind as (typeof V124_BOSS_KINDS)[number]),
    wave: V124_BOSS_KINDS.includes(def.kind as (typeof V124_BOSS_KINDS)[number])
      ? 'v1.24'
      : V119_BOSS_KINDS.includes(def.kind as (typeof V119_BOSS_KINDS)[number])
      ? 'v1.19'
      : V118_BOSS_KINDS.includes(def.kind as (typeof V118_BOSS_KINDS)[number])
        ? 'v1.18'
        : NEW_BOSS_KINDS.includes(def.kind as (typeof NEW_BOSS_KINDS)[number])
          ? 'v1.16'
          : null,
    guideBossId: sheet.guideBossId,
  };
});

/** Chapitres des 70 boss, dans l'ordre de la descente, avec leur nombre de fiches. */
export const gameBossChapters: GameBossChapter[] = [];
for (const boss of gameBossDetails) {
  let chapter = gameBossChapters.find((item) => item.id === boss.chapterId);
  if (!chapter) {
    chapter = {
      id: boss.chapterId,
      name: boss.chapterName,
      subtitle: boss.chapterSubtitle,
      count: 0,
    };
    gameBossChapters.push(chapter);
  }
  chapter.count++;
}

export const gameBossStats = {
  total: gameBossDetails.length,
  chapters: gameBossChapters.length,
  withPhase2: gameBossDetails.filter((boss) => boss.phase2 !== null).length,
  newcomers: gameBossDetails.filter((boss) => boss.newcomer).length,
};

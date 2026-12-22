// Fiches détaillées des 50 boss du module de jeu : nom, chapitre, niveau, PV,
// motifs d'attaque et phase 2. Tout est lu dans game-src (bosses.ts, bossRoster.ts,
// levels.ts) via bossForLevel(), BOSS_SPECIALS et gameBosses ; rien n'est recopié.

import { bossForLevel, BOSS_SPECIALS, type BossDef, type BossSpecial } from '../../game-src/src/game/enemies/bosses';
import type { BossKind } from '../../game-src/src/game/bossRoster';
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
  attacks: GameBossAttacks;
  phase2: GameBossPhase2 | null;
  guideBossId?: string;
}

export interface GameBossChapter {
  id: number;
  name: string;
  subtitle: string;
  color: string;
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
  const phase2: GameBossPhase2 | null =
    def.phase2Title && def.phase2Line && special
      ? { title: def.phase2Title, line: def.phase2Line, special }
      : null;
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
    attacks: toAttacks(def),
    phase2,
    guideBossId: sheet.guideBossId,
  };
});

/** Chapitres des 50 boss, dans l'ordre de la descente, avec leur nombre de fiches. */
export const gameBossChapters: GameBossChapter[] = [];
for (const boss of gameBossDetails) {
  let chapter = gameBossChapters.find((item) => item.id === boss.chapterId);
  if (!chapter) {
    chapter = {
      id: boss.chapterId,
      name: boss.chapterName,
      subtitle: boss.chapterSubtitle,
      color: boss.chapterColor,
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
  minHp: Math.min(...gameBossDetails.map((boss) => boss.hp)),
  maxHp: Math.max(...gameBossDetails.map((boss) => boss.hp)),
};

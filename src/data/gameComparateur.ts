// Données du comparateur (#comparateur) : uniquement ce que game-src contient déjà, via les
// modules du site. Gardiens de salle : GUARDIANS (src/data/gameGuardians.ts, lu dans
// game-src/src/game/bossData.ts et levels.ts). Espèces : ENEMY_ROSTER
// (game-src/src/game/enemyRoster.ts) joint à SPECIES_LEVELS (src/data/gameSpeciesLevels.ts,
// régénéré depuis level.ts et game.ts) pour les niveaux forcés connus du site. Dispositions de
// salle : LAYOUT_ROWS / LAYOUT_TOTAL / LAYOUT_CHAPTERS (src/data/layoutsIndex.ts, lus dans
// gameLayouts.ts, régénéré depuis game-src/src/game/level/level.ts : ROOM_LAYOUT_NAMES, roomLayoutFor).
import { GUARDIANS, GUARDIAN_COUNT, guardianHaystack, type GuardianRow } from './gameGuardians';
import {
  LAYOUT_CHAPTERS,
  LAYOUT_ROWS,
  LAYOUT_TOTAL,
  layoutHaystack,
  type LayoutRow,
} from './layoutsIndex';
import {
  ENEMY_ROSTER,
  ROSTER_CHAPTER_NAMES,
  chaptersForEnemy,
  type EnemyRosterEntry,
} from './gameRoster';
import { SPECIES_LEVELS, type SpeciesLevelRow } from './gameSpeciesLevels';

export interface ComparatorSpeciesRow {
  /** Type technique de enemyRoster.ts (« seve », « etoupe »…), ancre #comparateur-espece-<type>. */
  type: string;
  name: string;
  role: string;
  tag: string;
  hp: number;
  speed: number;
  radius: number;
  height: number;
  points: number;
  heal: number;
  /** Champ `ranged` de enemyRoster.ts : 0 = aucune portée de tir renseignée, > 0 = portée renseignée. */
  ranged: number;
  /** Filtre TYPE du comparateur : d’après `ranged` (0 = contact, > 0 = à distance). */
  combat: 'contact' | 'distance';
  /** Chapitres affichés (1 à 7) où l’espèce peut apparaître (chaptersForEnemy). */
  chapters: number[];
  firstChapter: number;
  firstName: string;
  /** Niveaux où une carte forcée impose l’espèce (SPECIES_LEVELS.forcedLevels). */
  forcedLevels: string[];
  haystack: string;
}

const LEVELS_BY_TYPE = new Map(SPECIES_LEVELS.map((row) => [row.type, row]));

const speciesRow = (entry: EnemyRosterEntry, levels: SpeciesLevelRow | undefined): ComparatorSpeciesRow => {
  const indices = chaptersForEnemy(entry.type);
  const chapters = indices.map((index) => index + 1);
  const firstChapter = chapters[0] ?? entry.fromChapter + 1;
  const forcedLevels = levels?.forcedLevels ?? [];
  return {
    type: entry.type,
    name: entry.name,
    role: entry.role,
    tag: entry.tag,
    hp: entry.hp,
    speed: entry.speed,
    radius: entry.radius,
    height: entry.height,
    points: entry.points,
    heal: entry.heal,
    ranged: entry.ranged,
    combat: entry.ranged > 0 ? 'distance' : 'contact',
    chapters,
    firstChapter,
    firstName: ROSTER_CHAPTER_NAMES[firstChapter - 1] ?? `CHAPITRE ${firstChapter}`,
    forcedLevels,
    haystack: [
      entry.name,
      entry.type,
      entry.role,
      entry.tag,
      `chapitre ${firstChapter}`,
      ROSTER_CHAPTER_NAMES[firstChapter - 1] ?? '',
      ...forcedLevels,
      `${entry.hp} pv`,
      `${entry.points} points`,
    ].join(' '),
  };
};

export const COMPARATOR_SPECIES: ComparatorSpeciesRow[] = ENEMY_ROSTER.map((entry) =>
  speciesRow(entry, LEVELS_BY_TYPE.get(entry.type)),
);

export const COMPARATOR_GUARDIANS: GuardianRow[] = GUARDIANS;

export const COMPARATOR_LAYOUTS: LayoutRow[] = LAYOUT_ROWS;

export const COMPARATOR_LAYOUT_CHAPTERS: { id: number; number: number; name: string }[] = LAYOUT_CHAPTERS;

export const COMPARATOR_STATS = {
  guardians: GUARDIAN_COUNT,
  species: COMPARATOR_SPECIES.length,
  layouts: LAYOUT_TOTAL,
} as const;

/** Chapitres affichés des gardiens de salle (numéro et nom, triés). */
export const COMPARATOR_GUARDIAN_CHAPTERS: { number: number; name: string }[] = [
  ...new Map(COMPARATOR_GUARDIANS.map((row) => [row.chapter, row.chapterName])).entries(),
]
  .sort((a, b) => a[0] - b[0])
  .map(([number, name]) => ({ number, name }));

/** Chapitres affichés (1 à 7) où au moins une espèce peut apparaître. */
export const COMPARATOR_SPECIES_CHAPTERS: { number: number; name: string }[] = ROSTER_CHAPTER_NAMES.map(
  (name, index) => ({ number: index + 1, name }),
).filter((chapter) => COMPARATOR_SPECIES.some((row) => row.chapters.includes(chapter.number)));

export const COMPARATOR_SOURCE =
  `game-src/src/game/bossData.ts (ROOM_BOSSES), game-src/src/game/levels.ts (LEVEL_META, CHAPTERS), game-src/src/game/enemyRoster.ts (ENEMY_ROSTER), src/data/gameSpeciesLevels.ts (niveaux forcés) et src/data/gameLayouts.ts (GAME_LAYOUTS, GAME_LAYOUT_COUNT = ${LAYOUT_TOTAL})`;

export const comparatorGuardianHaystack = guardianHaystack;
export const comparatorLayoutHaystack = layoutHaystack;

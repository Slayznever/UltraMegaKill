// Index des dispositions de salle pour la page #dispositions : tout vient de gameLayouts.ts
// (régénéré depuis level.ts : ROOM_LAYOUT_NAMES, roomLayoutFor) et des noms de niveau
// de LEVEL_META (via gameLevels). Aucune description de décor n’est ajoutée ici.

import { GAME_LAYOUT_COUNT, GAME_LAYOUTS } from './gameLayouts';
import { gameLevels } from './gameLevels';

export interface LayoutLevelRow {
  code: string;
  name: string;
  chapterId: number;
  chapterName: string;
}

export interface LayoutChapterRow {
  id: number;
  number: number;
  name: string;
}

export interface LayoutRow {
  id: string;
  name: string;
  levels: LayoutLevelRow[];
  chapters: LayoutChapterRow[];
}

const levelByCode = new Map(gameLevels.map((level) => [level.code, level]));

export const LAYOUT_ROWS: LayoutRow[] = GAME_LAYOUTS.map((layout) => {
  const levels: LayoutLevelRow[] = layout.levels
    .map((code) => levelByCode.get(code))
    .filter((level): level is (typeof gameLevels)[number] => Boolean(level))
    .map((level) => ({
      code: level.code,
      name: level.name,
      chapterId: level.chapterId,
      chapterName: level.chapterName,
    }))
    .sort((a, b) => a.code.localeCompare(b.code));

  const chapterIds = [...new Set(levels.map((level) => level.chapterId))].sort((a, b) => a - b);
  const chapters: LayoutChapterRow[] = chapterIds.map((id) => ({
    id,
    number: id + 1,
    name: levels.find((level) => level.chapterId === id)?.chapterName ?? '',
  }));

  return { id: layout.id, name: layout.name, levels, chapters };
});

export const LAYOUT_TOTAL = GAME_LAYOUT_COUNT;
export const LAYOUT_UNUSED = LAYOUT_ROWS.filter((row) => row.levels.length === 0).length;

export const LAYOUT_CHAPTERS: LayoutChapterRow[] = (() => {
  const byId = new Map<number, LayoutChapterRow>();
  for (const row of LAYOUT_ROWS) {
    for (const chapter of row.chapters) {
      if (!byId.has(chapter.id)) byId.set(chapter.id, chapter);
    }
  }
  return [...byId.values()].sort((a, b) => a.number - b.number);
})();

export const LAYOUTS_BY_ID = new Map(LAYOUT_ROWS.map((row) => [row.id, row]));

export function layoutHaystack(row: LayoutRow): string {
  return [
    row.name,
    row.id,
    ...row.chapters.map((chapter) => `${chapter.number} ${chapter.name}`),
    ...row.levels.map((level) => `${level.code} ${level.name}`),
  ].join(' ');
}

export const layoutLevelLabel = (level: LayoutLevelRow): string => `${level.code} ${level.name}`;

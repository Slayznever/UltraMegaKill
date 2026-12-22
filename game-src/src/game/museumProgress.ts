// Progression du musée : mêmes compteurs que museumCounts() dans game.ts,
// calculés à partir des sauvegardes réelles (records de niveaux, musée, Rush, défi).
// Module pur partagé par le jeu et par la carte de progression du guide.

import { CHAPTERS, LEVEL_META, LEVEL_COUNT, levelHasSecret } from './levels';
import type { MuseumState } from './museum';
import { DAILY_MEDALS, RUSH_MEDALS, type DailyState, type ProgressMap, type RushBest } from './settings';

export interface MuseumSummaryInput {
  progress: ProgressMap;
  ngProgress: ProgressMap;
  mutProgress: ProgressMap;
  museum: MuseumState;
  rushBest: RushBest;
  daily: DailyState;
}

export interface ChapterProgress {
  id: number;
  name: string;
  subtitle: string;
  color: number;
  /** Niveaux terminés en records normaux. */
  cleared: number;
  total: number;
  skulls: number;
  skullTotal: number;
  defeated: number;
  seen: number;
}

export interface MuseumSummary {
  seen: number;
  defeated: number;
  skulls: number;
  skullTotal: number;
  rushMedals: number;
  dailyMedals: number;
  medals: number;
  medalMax: number;
  cleared: number;
  ngCleared: number;
  top: number;
  perfect: number;
  kills: number;
  deaths: number;
  bestTime: number;
  pct: number;
  complete: boolean;
  /** Objectifs de complétion encore manquants (somme des écarts aux cinq compteurs). */
  missing: number;
  chapters: ChapterProgress[];
}

export function computeMuseumSummary(input: MuseumSummaryInput): MuseumSummary {
  const { progress, ngProgress, mutProgress, museum, rushBest, daily } = input;
  const seen = new Set<number>(museum.seen);
  const defeated = new Set<number>(museum.defeated);
  for (const meta of LEVEL_META) {
    const key = String(meta.index);
    if (progress[key] || ngProgress[key] || mutProgress[key]) {
      defeated.add(meta.index);
      seen.add(meta.index);
    }
  }

  let cleared = 0;
  let ngCleared = 0;
  let top = 0;
  let perfect = 0;
  let bestTime = 0;
  let skullsFound = 0;
  const chapterCleared = new Map<number, number>();
  const chapterSkulls = new Map<number, number>();
  const chapterDefeated = new Map<number, number>();
  const chapterSeen = new Map<number, number>();
  const chapterSkullTotal = new Map<number, number>();

  for (const meta of LEVEL_META) {
    const key = String(meta.index);
    const rec = progress[key];
    if (rec) {
      cleared++;
      if (rec.grade === 'S' || rec.grade === 'P') top++;
      if (rec.grade === 'P') perfect++;
      const chrono = rec.bestTime && rec.bestTime > 0 ? Math.min(rec.time, rec.bestTime) : rec.time;
      if (bestTime === 0 || chrono < bestTime) bestTime = chrono;
      chapterCleared.set(meta.chapter, (chapterCleared.get(meta.chapter) ?? 0) + 1);
    }
    if (ngProgress[key]) ngCleared++;
    const hasSkull = Boolean(progress[key]?.secret || ngProgress[key]?.secret || mutProgress[key]?.secret);
    if (hasSkull) {
      skullsFound++;
      chapterSkulls.set(meta.chapter, (chapterSkulls.get(meta.chapter) ?? 0) + 1);
    }
    if (levelHasSecret(meta.index)) {
      chapterSkullTotal.set(meta.chapter, (chapterSkullTotal.get(meta.chapter) ?? 0) + 1);
    }
    if (defeated.has(meta.index)) chapterDefeated.set(meta.chapter, (chapterDefeated.get(meta.chapter) ?? 0) + 1);
    if (seen.has(meta.index)) chapterSeen.set(meta.chapter, (chapterSeen.get(meta.chapter) ?? 0) + 1);
  }

  const skullTotal = LEVEL_META.filter((meta) => levelHasSecret(meta.index)).length;
  // Plafonné au nombre de secrets existants (une sauvegarde modifiée ne peut pas dépasser 47).
  const skulls = Math.min(skullsFound, skullTotal);
  const rushMedals = RUSH_MEDALS.filter((medal) => rushBest.medals.includes(medal.id)).length;
  const dailyMedals = DAILY_MEDALS.filter((medal) => daily.medals.includes(medal.id)).length;
  const medalMax = RUSH_MEDALS.length + DAILY_MEDALS.length;
  const complete =
    defeated.size >= LEVEL_COUNT &&
    skulls >= skullTotal &&
    cleared >= LEVEL_COUNT &&
    rushMedals >= RUSH_MEDALS.length &&
    dailyMedals >= DAILY_MEDALS.length;
  const ratios = [
    defeated.size / LEVEL_COUNT,
    skulls / Math.max(1, skullTotal),
    cleared / LEVEL_COUNT,
    rushMedals / RUSH_MEDALS.length,
    dailyMedals / DAILY_MEDALS.length,
  ];
  const raw = Math.round((ratios.reduce((sum, ratio) => sum + ratio, 0) / ratios.length) * 100);
  const pct = complete ? 100 : Math.min(99, raw);
  const missing =
    Math.max(0, LEVEL_COUNT - defeated.size) +
    Math.max(0, skullTotal - skulls) +
    Math.max(0, LEVEL_COUNT - cleared) +
    Math.max(0, RUSH_MEDALS.length - rushMedals) +
    Math.max(0, DAILY_MEDALS.length - dailyMedals);

  const chapters: ChapterProgress[] = CHAPTERS.map((chapter) => {
    const total = LEVEL_META.filter((meta) => meta.chapter === chapter.id).length;
    return {
      id: chapter.id,
      name: chapter.name,
      subtitle: chapter.subtitle,
      color: chapter.color,
      cleared: chapterCleared.get(chapter.id) ?? 0,
      total,
      skulls: Math.min(chapterSkulls.get(chapter.id) ?? 0, chapterSkullTotal.get(chapter.id) ?? 0),
      skullTotal: chapterSkullTotal.get(chapter.id) ?? 0,
      defeated: chapterDefeated.get(chapter.id) ?? 0,
      seen: chapterSeen.get(chapter.id) ?? 0,
    };
  });

  return {
    seen: seen.size,
    defeated: defeated.size,
    skulls,
    skullTotal,
    rushMedals,
    dailyMedals,
    medals: rushMedals + dailyMedals,
    medalMax,
    cleared,
    ngCleared,
    top,
    perfect,
    kills: museum.kills,
    deaths: museum.deaths,
    bestTime,
    pct,
    complete,
    missing,
    chapters,
  };
}

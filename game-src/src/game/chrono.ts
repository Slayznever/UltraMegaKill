// CHRONOS — les 3 meilleurs temps de chaque niveau et de chaque catégorie
// (normal, NG+, mutateurs), avec la note obtenue et le fantôme de chaque record.
// Module pur, sans DOM : settings.ts, game.ts et le guide du site lisent ces règles.

import { MIRROR_FORMAT, type MirrorCategory } from './mirrorData';

export type ChronoCategory = MirrorCategory;

/** Seule nouvelle clé de sauvegarde de la v1.15 (les clés existantes sont conservées). */
export const CHRONO_KEY = 'bloodisfuel.chronos.v1';
/** Nombre de temps gardés par niveau et par catégorie. */
export const CHRONO_LIMIT = 3;
export const CHRONO_CATEGORIES: ChronoCategory[] = ['normal', 'ngplus', 'mut'];

export const CHRONO_LABELS: Record<ChronoCategory, string> = {
  normal: 'NORMAL',
  ngplus: 'NG+',
  mut: 'MUTATEURS',
};

export const CHRONO_GRADES = ['P', 'S', 'A', 'B', 'C', 'D'] as const;

export interface ChronoEntry {
  /** Temps réalisé en secondes. */
  time: number;
  /** Rang obtenu (note du niveau) : P, S, A, B, C ou D. */
  grade: string;
  /** Date d'enregistrement (ms) ; 0 pour un record repris de l'ancienne sauvegarde. */
  date: number;
  /** Code BFG2 du fantôme de CE record. Absent pour le rang #1 : son fantôme vit dans GHOST_KEY. */
  ghost?: string;
  /** Mutateurs appliqués pendant ce run (catégories mutateurs, ou NG+ avec mutateurs). */
  mutators?: string[];
  /** Le run a été joué en Nouveau Jeu +. */
  ng?: boolean;
}

export type ChronoMap = Record<string, ChronoEntry[]>;

export interface ChronoStore {
  normal: ChronoMap;
  ngplus: ChronoMap;
  mut: ChronoMap;
}

export function emptyChronos(): ChronoStore {
  return { normal: {}, ngplus: {}, mut: {} };
}

export function chronoGradeRank(grade: string): number {
  const i = (CHRONO_GRADES as readonly string[]).indexOf(grade);
  return i < 0 ? CHRONO_GRADES.length : i;
}

function cleanGrade(grade: unknown): string {
  return typeof grade === 'string' && (CHRONO_GRADES as readonly string[]).includes(grade) ? grade : 'D';
}

function cleanMutators(src: unknown): string[] | undefined {
  if (!Array.isArray(src)) return undefined;
  const ids = src.filter((id): id is string => typeof id === 'string' && /^[a-z0-9_-]{1,24}$/.test(id)).slice(0, 12);
  return ids.length > 0 ? ids : undefined;
}

function cleanEntry(src: unknown): ChronoEntry | null {
  if (!src || typeof src !== 'object' || Array.isArray(src)) return null;
  const raw = src as Record<string, unknown>;
  const time = typeof raw.time === 'number' && Number.isFinite(raw.time) ? raw.time : 0;
  if (time <= 0 || time > 36000) return null;
  const entry: ChronoEntry = {
    time: Math.round(time * 1000) / 1000,
    grade: cleanGrade(raw.grade),
    date: typeof raw.date === 'number' && Number.isFinite(raw.date) && raw.date > 0 ? Math.floor(raw.date) : 0,
  };
  if (typeof raw.ghost === 'string' && raw.ghost.startsWith(MIRROR_FORMAT.codePrefix)) entry.ghost = raw.ghost;
  const mutators = cleanMutators(raw.mutators);
  if (mutators) entry.mutators = mutators;
  if (raw.ng === true) entry.ng = true;
  return entry;
}

/** Relit une sauvegarde CHRONOS (défensive : 3 entrées maximum, temps uniques, fantômes au bon préfixe). */
export function parseChronoStore(raw: unknown): ChronoStore {
  const out = emptyChronos();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  const src = raw as Record<string, unknown>;
  for (const cat of CHRONO_CATEGORIES) {
    const mapSrc = src[cat];
    if (!mapSrc || typeof mapSrc !== 'object' || Array.isArray(mapSrc)) continue;
    for (const [key, list] of Object.entries(mapSrc as Record<string, unknown>)) {
      if (!/^\d+$/.test(key) || !Array.isArray(list)) continue;
      const entries: ChronoEntry[] = [];
      for (const item of list) {
        const entry = cleanEntry(item);
        if (!entry) continue;
        if (entries.some((e) => Math.abs(e.time - entry.time) < 0.0005)) continue;
        entries.push(entry);
      }
      entries.sort((a, b) => a.time - b.time || chronoGradeRank(a.grade) - chronoGradeRank(b.grade));
      if (entries.length > 0) out[cat][key] = entries.slice(0, CHRONO_LIMIT);
    }
  }
  return out;
}

/** Copie sans les fantômes secondaires (#2 / #3) : repli quand le stockage est plein. */
export function stripChronoGhosts(store: ChronoStore): ChronoStore {
  const out = emptyChronos();
  for (const cat of CHRONO_CATEGORIES) {
    for (const [key, list] of Object.entries(store[cat])) {
      out[cat][key] = list.map((e) => {
        const { ghost: _ghost, ...rest } = e;
        return rest;
      });
    }
  }
  return out;
}

export interface ChronoRun {
  time: number;
  grade: string;
  date: number;
  /** Code du fantôme de ce run (null si l'enregistrement n'a pas produit de fantôme). */
  ghost: string | null;
  /** Vrai si le fantôme de la catégorie (GHOST_KEY) vient d'être remplacé par ce run. */
  newBestGhost: boolean;
  /** Ancien code du fantôme de la catégorie : il redescend avec l'ancien record #1. */
  prevGhost: string | null;
  mutators?: string[];
  ng?: boolean;
}

export interface ChronoResult {
  store: ChronoStore;
  /** Top 3 à jour (vide si le run sort du classement). */
  entries: ChronoEntry[];
  /** Rang (1 à 3) du run dans la catégorie, 0 s'il sort du top 3. */
  rank: number;
  /** Vrai si la liste du niveau a changé. */
  changed: boolean;
}

/**
 * Ajoute un run au top 3 d'un niveau dans une catégorie.
 * Un seul temps par valeur (à la ms près) : un doublon garde la meilleure note.
 * Le fantôme du #1 vit dans GHOST_KEY ; quand un nouveau #1 arrive (newBestGhost), l'ancien #1
 * emporte son ancien fantôme (prevGhost) dans son entrée devenue #2. Un run #2 / #3 garde
 * son propre code dans son entrée (ghost).
 */
export function recordChronoRun(store: ChronoStore, category: ChronoCategory, level: number, run: ChronoRun): ChronoResult {
  const key = String(level);
  const prevList = (store[category][key] ?? []).slice();
  const time = Math.round(run.time * 1000) / 1000;
  if (!Number.isFinite(time) || time <= 0) return { store, entries: prevList, rank: 0, changed: false };
  const entries: ChronoEntry[] = prevList.map((e) => ({ ...e }));
  let changed = false;

  // Le fantôme #1 vient d'être remplacé : l'ancien #1 (devenu #2) récupère l'ancien code.
  if (run.newBestGhost && entries.length > 0) {
    const first = entries.reduce((a, b) => (a.time <= b.time ? a : b));
    if (!first.ghost && run.prevGhost) {
      first.ghost = run.prevGhost;
      changed = true;
    }
  }

  const existing = entries.find((e) => Math.abs(e.time - time) < 0.0005);
  if (existing) {
    const betterGrade = chronoGradeRank(run.grade) < chronoGradeRank(existing.grade);
    if (betterGrade) {
      existing.grade = cleanGrade(run.grade);
      changed = true;
    }
    if (run.newBestGhost) {
      delete existing.ghost;
      changed = true;
    } else if (run.ghost && !existing.ghost) {
      existing.ghost = run.ghost;
      changed = true;
    }
    if (run.mutators && run.mutators.length > 0) existing.mutators = run.mutators.slice();
    if (run.ng) existing.ng = true;
    entries.sort((a, b) => a.time - b.time || chronoGradeRank(a.grade) - chronoGradeRank(b.grade));
    const rank = entries.indexOf(existing) + 1;
    return { store: changed ? { ...store, [category]: { ...store[category], [key]: entries.slice(0, CHRONO_LIMIT) } } : store, entries: entries.slice(0, CHRONO_LIMIT), rank, changed };
  }

  const entry: ChronoEntry = { time, grade: cleanGrade(run.grade), date: Math.max(0, Math.floor(run.date)) };
  if (!run.newBestGhost && run.ghost) entry.ghost = run.ghost;
  if (run.mutators && run.mutators.length > 0) entry.mutators = run.mutators.slice();
  if (run.ng) entry.ng = true;
  entries.push(entry);
  entries.sort((a, b) => a.time - b.time || chronoGradeRank(a.grade) - chronoGradeRank(b.grade));
  const idx = entries.indexOf(entry);
  if (idx >= CHRONO_LIMIT) {
    // Le run sort du top 3 : rien ne change (sauf un éventuel déplacement de fantôme, impossible ici).
    return changed
      ? { store: { ...store, [category]: { ...store[category], [key]: entries.slice(0, CHRONO_LIMIT) } }, entries: entries.slice(0, CHRONO_LIMIT), rank: 0, changed }
      : { store, entries: prevList, rank: 0, changed: false };
  }
  changed = true;
  const top = entries.slice(0, CHRONO_LIMIT);
  // Le #1 n'embarque pas de fantôme quand il vient d'être enregistré dans GHOST_KEY.
  const first = top[0];
  if (first && run.newBestGhost && first === entry && first.ghost) delete first.ghost;
  return { store: { ...store, [category]: { ...store[category], [key]: top } }, entries: top, rank: idx + 1, changed };
}

/**
 * Code du fantôme à rejouer pour un rang donné : le code embarqué dans l'entrée s'il existe,
 * sinon (rang #1) le fantôme de la catégorie dans GHOST_KEY.
 */
export function chronoEntryGhost(
  entry: ChronoEntry | undefined,
  rank: number,
  categoryBestGhost: string | undefined,
): string | undefined {
  if (!entry) return undefined;
  if (entry.ghost) return entry.ghost;
  return rank === 1 ? categoryBestGhost : undefined;
}

/** Nombre total de temps enregistrés dans une catégorie. */
export function countChronoRecords(store: ChronoStore, category: ChronoCategory): number {
  let n = 0;
  for (const list of Object.values(store[category])) n += list.length;
  return n;
}

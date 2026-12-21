// Musée : collection persistante du joueur (boss rencontrés et vaincus, compteurs de carrière).
// Les crânes, notes, temps et médailles sont dérivés des autres sauvegardes (progression, Rush, défi).
// Module sans état : lecture et écriture défensives de localStorage, fonctions pures.

import { LEVEL_COUNT } from './level/level';

export const MUSEUM_KEY = 'bloodisfuel.museum.v1';

export interface MuseumState {
  /** Index (0..49) des boss rencontrés au moins une fois (niveau, Rush ou défi du jour). */
  seen: number[];
  /** Index (0..49) des boss vaincus au moins une fois (niveau, Rush ou défi du jour). */
  defeated: number[];
  /** Ennemis tués (hors salle d'entraînement). */
  kills: number;
  /** Morts du joueur (hors salle d'entraînement). */
  deaths: number;
}

export function emptyMuseum(): MuseumState {
  return { seen: [], defeated: [], kills: 0, deaths: 0 };
}

function validLevels(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const out = new Set<number>();
  for (const v of value) {
    if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < LEVEL_COUNT) out.add(v);
  }
  return [...out].sort((a, b) => a - b);
}

export function loadMuseum(): MuseumState {
  try {
    const raw = localStorage.getItem(MUSEUM_KEY);
    if (!raw) return emptyMuseum();
    const p = JSON.parse(raw) as Partial<MuseumState>;
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const seen = validLevels(p.seen);
    const defeated = validLevels(p.defeated);
    // Un boss vaincu a forcément été rencontré (sauvegarde ancienne ou modifiée à la main).
    for (const l of defeated) if (!seen.includes(l)) seen.push(l);
    seen.sort((a, b) => a - b);
    return { seen, defeated, kills: num(p.kills), deaths: num(p.deaths) };
  } catch {
    return emptyMuseum();
  }
}

export function saveMuseum(state: MuseumState): void {
  try {
    localStorage.setItem(MUSEUM_KEY, JSON.stringify(state));
  } catch {
    // Stockage bloqué : la collection reste en mémoire.
  }
}

/** Marque un boss comme rencontré. Retourne le même état s'il l'était déjà. */
export function markBossSeen(state: MuseumState, level: number): MuseumState {
  if (level < 0 || level >= LEVEL_COUNT || state.seen.includes(level)) return state;
  return { ...state, seen: [...state.seen, level].sort((a, b) => a - b) };
}

/** Marque un boss comme vaincu (et rencontré). Retourne le même état s'il l'était déjà. */
export function markBossDefeated(state: MuseumState, level: number): MuseumState {
  if (level < 0 || level >= LEVEL_COUNT) return state;
  const seen = state.seen.includes(level) ? state.seen : [...state.seen, level].sort((a, b) => a - b);
  const defeated = state.defeated.includes(level) ? state.defeated : [...state.defeated, level].sort((a, b) => a - b);
  if (seen === state.seen && defeated === state.defeated) return state;
  return { ...state, seen, defeated };
}

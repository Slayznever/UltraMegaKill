import { LEVEL_COUNT } from './level/level';
import type { DailyState } from './settings';

// Défi du jour : plan tiré pour une date (5 boss + un modificateur), série de jours consécutifs
// et meilleur score du jour. Fonctions pures, sans état : la persistance est dans settings.ts.
export const DAILY_BOSS_COUNT = 5;

export interface DailyMod {
  id: string;
  name: string;
  /** Multiplicateur des PV des boss (1 = normal). */
  hp: number;
  /** Multiplicateur de vitesse des boss (1 = normal). */
  speed: number;
  /** Multiplicateur de score (1 = normal). */
  score: number;
  /** Soin rendu par boss vaincu (1 = +40 PV, 0 = aucun). */
  heal: number;
}

/** Modificateur neutre (hors défi du jour) : aucun effet. */
export const NEUTRAL_MOD: DailyMod = { id: 'none', name: '', hp: 1, speed: 1, score: 1, heal: 1 };

export const DAILY_MODS: DailyMod[] = [
  { id: 'hp', name: 'COLOSSES — PV DES BOSS ×1,5', hp: 1.5, speed: 1, score: 1, heal: 1 },
  { id: 'speed', name: 'TURBO — VITESSE DES BOSS ×1,15', hp: 1, speed: 1.15, score: 1, heal: 1 },
  { id: 'score', name: 'RUÉE D’OR — SCORE ×2', hp: 1, speed: 1, score: 2, heal: 1 },
  { id: 'noheal', name: 'SOIF DE SANG — AUCUN SOIN DE BOSS', hp: 1, speed: 1, score: 1, heal: 0 },
];

export interface DailyPlan {
  /** Date AAAA-MM-JJ du tirage. */
  key: string;
  /** Numéro du défi (affiché « DÉFI N°… »). */
  number: number;
  mod: DailyMod;
  /** Index des 5 niveaux dont les boss sont imposés. */
  bosses: number[];
}

// Date locale au format AAAA-MM-JJ (le défi change à minuit, heure du joueur).
export function localDateKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Veille d'une date AAAA-MM-JJ (pour la série de jours consécutifs).
export function previousDateKey(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  if (!y || !m || !d) return '';
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() - 1);
  return localDateKey(date);
}

function hashText(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Tirage déterministe du défi d'une date : 5 boss distincts parmi les 50 (chapitres 1 à 5) + un modificateur.
export function dailyPlanFor(key: string): DailyPlan {
  let seed = hashText(`bloodisfuel-daily-${key}`) || 1;
  const rnd = (): number => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const pool = Array.from({ length: LEVEL_COUNT }, (_, i) => i);
  const bosses: number[] = [];
  for (let i = 0; i < DAILY_BOSS_COUNT; i++) {
    const j = i + Math.floor(rnd() * (pool.length - i));
    const keep = pool[i]!;
    pool[i] = pool[j]!;
    pool[j] = keep;
    bosses.push(pool[i]!);
  }
  const mod = DAILY_MODS[Math.floor(rnd() * DAILY_MODS.length)] ?? NEUTRAL_MOD;
  return { key, number: (hashText(key) % 900) + 1, mod, bosses };
}

// Série affichée pour la date `key` : nulle si le dernier jour compté date de plus d'hier.
export function dailyStreakFor(state: DailyState, key = localDateKey()): number {
  return state.lastDate === key || state.lastDate === previousDateKey(key) ? state.streak : 0;
}

// Meilleur score enregistré pour la date `key` (0 si rien n'a été enregistré ce jour-là).
export function dailyBestFor(state: DailyState, key = localDateKey()): { score: number; bosses: number; time: number } {
  if (state.todayDate !== key) return { score: 0, bosses: 0, time: 0 };
  return { score: state.todayScore, bosses: state.todayBosses, time: state.todayTime };
}

// Musée : collection persistante du joueur (boss rencontrés et vaincus, compteurs de carrière).
// Les crânes, notes, temps et médailles sont dérivés des autres sauvegardes (progression, Rush, défi).
// Module sans état : lecture et écriture défensives de localStorage, fonctions pures.

import { LEVEL_COUNT } from './levels';
import {
  ATTACK_TYPE_LABELS,
  ROOM_BOSSES,
  bossAttackInfo,
  bossForLevel,
  type AttackType,
  type BossAttackInfo,
  type RoomBossDef,
} from './bossData';

export const MUSEUM_KEY = 'bloodisfuel.museum.v1';

export interface MuseumState {
  /** Index (0..59) des boss rencontrés au moins une fois (niveau, Rush ou défi du jour). */
  seen: number[];
  /** Index (0..59) des boss vaincus au moins une fois (niveau, Rush ou défi du jour). */
  defeated: number[];
  /** Ennemis tués (hors salle d'entraînement). */
  kills: number;
  /** Morts du joueur (hors salle d'entraînement). */
  deaths: number;
  /** v1.26 — Boss de salle (ROOM_BOSSES) rencontrés, index 0..7 (huit gardiens depuis la v1.34). */
  roomSeen: number[];
  /** v1.26 — Boss de salle vaincus, index 0..7 (huit gardiens depuis la v1.34). */
  roomDefeated: number[];
}

export function emptyMuseum(): MuseumState {
  return { seen: [], defeated: [], kills: 0, deaths: 0, roomSeen: [], roomDefeated: [] };
}

function validRoom(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const out = new Set<number>();
  for (const v of value) {
    if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < ROOM_BOSSES.length) out.add(v);
  }
  return [...out].sort((a, b) => a - b);
}

/** v1.26 — Marque un boss de salle (index ROOM_BOSSES) comme rencontré ou vaincu. */
export function markRoomBoss(state: MuseumState, index: number, kind: 'seen' | 'defeated'): MuseumState {
  if (index < 0 || index >= ROOM_BOSSES.length) return state;
  const roomSeen = state.roomSeen.includes(index) ? state.roomSeen : [...state.roomSeen, index].sort((a, b) => a - b);
  const roomDefeated =
    kind !== 'defeated' || state.roomDefeated.includes(index)
      ? state.roomDefeated
      : [...state.roomDefeated, index].sort((a, b) => a - b);
  if (roomSeen === state.roomSeen && roomDefeated === state.roomDefeated) return state;
  return { ...state, roomSeen, roomDefeated };
}

/** v1.26 — Fiche du musée pour un boss de salle : type d'attaque et libellés lus dans ROOM_BOSSES. */
export interface MuseumRoomBoss {
  index: number;
  def: RoomBossDef;
  seen: boolean;
  defeated: boolean;
  attackLabel: string;
  attackTypeLabels: string[];
}

export function museumRoomBosses(state: MuseumState): MuseumRoomBoss[] {
  return ROOM_BOSSES.map((def, index) => ({
    index,
    def,
    seen: state.roomSeen.includes(index),
    defeated: state.roomDefeated.includes(index),
    attackLabel: ATTACK_TYPE_LABELS[def.attackType],
    attackTypeLabels: def.attackTypes.map((t) => ATTACK_TYPE_LABELS[t]),
  }));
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
    const roomSeen = validRoom(p.roomSeen);
    const roomDefeated = validRoom(p.roomDefeated);
    for (const r of roomDefeated) if (!roomSeen.includes(r)) roomSeen.push(r);
    roomSeen.sort((a, b) => a - b);
    return { seen, defeated, kills: num(p.kills), deaths: num(p.deaths), roomSeen, roomDefeated };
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

// ------------------------------------------------------- type d'attaque (v1.25)
// Fiche du musée pour un boss de niveau : le type d'attaque lu dans bossData.ts (BOSS_DEFS via
// bossForLevel) est exposé tel quel, sans recalcul côté HUD. Le musée n'affiche le type et la
// phrase d'attaque que pour un boss déjà rencontré (état « seen » ou « defeated »).

export interface MuseumBossAttack {
  level: number;
  name: string;
  /** Type résumé : tir, melee, zone, invocation, controle ou mixte. */
  attackType: AttackType;
  /** Libellé affichable du type résumé (« Tir », « Mêlée », ..., « Mixte »). */
  attackLabel: string;
  /** Catégories réellement exécutées en combat, de la plus importante à la moins importante. */
  attackTypes: AttackType[];
  /** Libellés affichables des catégories, dans le même ordre. */
  attackTypeLabels: string[];
  /** Phrase courte : ce que le boss fait réellement en combat. */
  attackSummary: string;
  /** Détail complet (probabilités de la boucle commune comprises). */
  info: BossAttackInfo;
}

/** Fiche d'attaque du boss d'un niveau (0..69) pour le musée. */
export function museumBossAttack(level: number): MuseumBossAttack {
  const lvl = Math.max(0, Math.min(LEVEL_COUNT - 1, Math.floor(level)));
  const def = bossForLevel(lvl);
  const info = bossAttackInfo(def.kind);
  return {
    level: lvl,
    name: def.name,
    attackType: info.attackType,
    attackLabel: info.attackLabel,
    attackTypes: info.attackTypes,
    attackTypeLabels: info.attackTypeLabels,
    attackSummary: info.attackSummary,
    info,
  };
}

/** Les 70 fiches d'attaque des boss de niveau, dans l'ordre de la descente. */
export function museumBossAttacks(): MuseumBossAttack[] {
  const out: MuseumBossAttack[] = [];
  for (let level = 0; level < LEVEL_COUNT; level++) out.push(museumBossAttack(level));
  return out;
}

/** Nombre de boss par type d'attaque résumé (musée, guide). */
export function museumAttackTypeCounts(): Record<AttackType, number> {
  const counts: Record<AttackType, number> = { tir: 0, melee: 0, zone: 0, invocation: 0, controle: 0, mixte: 0 };
  for (const entry of museumBossAttacks()) counts[entry.attackType]++;
  return counts;
}

export const MUSEUM_ATTACK_LABELS = ATTACK_TYPE_LABELS;

// Modèle pur du calculateur de rang : types, constantes, parseurs et formats.
// Le composant et ses sous-composants ne gardent que l'état et l'affichage.
import type { MutatorDef, MutatorId } from '../../game-src/src/game/challenges';
import { NG_PLUS, RUSH_GRADES } from '../../game-src/src/game/ranking';
import { riftRankScale, type RiftTierDef } from '../../game-src/src/game/riftRules';
import type { ScorePreset } from '../../game-src/src/game/scoreRules';
import { fm, fr, nb } from './format';

export type RankMode = 'rush' | 'survival' | 'daily' | 'rift';
export type ScoreKind = 'base' | 'final';

export interface GainRow {
  id: number;
  label: string;
  baseText: string;
}

export interface ParsedGain extends GainRow {
  base: number | null;
}

export interface ValidGain extends GainRow {
  base: number;
}

export interface RankThresholds {
  b: number;
  a: number;
  s: number;
  p: number;
}

export interface RankScaleItem {
  rank: string;
  min: number;
}

export interface RankNext {
  rank: string;
  min: number;
  points: number;
}

export interface RankModeDef {
  id: RankMode;
  label: string;
  note: string;
}

export const MODES: RankModeDef[] = [
  { id: 'rush', label: 'BOSS RUSH', note: 'Mutateurs colonne Boss Rush · Nouveau Jeu + ×1,25.' },
  { id: 'survival', label: 'SURVIE', note: 'Mutateurs colonne Survie · Nouveau Jeu + ×1,25.' },
  { id: 'daily', label: 'DÉFI DU JOUR', note: 'Mutateurs et Nouveau Jeu + ignorés · modificateur du jour.' },
  {
    id: 'rift',
    label: 'FAILLE',
    note: 'Score ×1 · sans mutateurs ni Nouveau Jeu + · paliers I à III : bonus de secteur et de boss et seuils de rang distincts (lus dans riftRules.ts).',
  },
];

// Échelle croissante dérivée de RUSH_GRADES (game-src) : C en dessous de B, puis B, A, S, P.
export const RUSH_SCALE: RankScaleItem[] = [
  { rank: 'C', min: 0 },
  ...[...RUSH_GRADES].reverse().map(([rank, min]) => ({ rank, min })),
];

export const B_THRESHOLD = RUSH_GRADES.find(([rank]) => rank === 'B')?.[1] ?? 0;
export const P_THRESHOLD = RUSH_GRADES.find(([rank]) => rank === 'P')?.[1] ?? 0;

export const DEFAULT_GAINS: Omit<GainRow, 'id'>[] = [
  { label: 'BOSS DE NIVEAU', baseText: '5000' },
  { label: 'BOSS DE NIVEAU', baseText: '5000' },
  { label: 'NIVEAU TERMINÉ', baseText: '2000' },
  { label: 'CRÂNE D’OR', baseText: '1000' },
];

export { NG_PLUS, RUSH_GRADES, fm, fr, nb };
export type { MutatorDef, MutatorId, RiftTierDef, ScorePreset };

export function parseScore(raw: string): number | null {
  const cleaned = raw.trim().replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
  if (!cleaned) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

export function parseTime(raw: string): number | null {
  const cleaned = raw.trim().replace(',', '.');
  if (!cleaned) return null;
  if (/^\d+(?:\.\d+)?$/.test(cleaned)) return Number(cleaned);
  const parts = cleaned.split(':');
  if (parts.length < 2 || parts.length > 3) return null;
  const nums = parts.map(Number);
  if (nums.some((part) => !Number.isFinite(part) || part < 0)) return null;
  if (parts.length === 2) {
    if (nums[1]! >= 60) return null;
    return nums[0]! * 60 + nums[1]!;
  }
  if (nums[1]! >= 60 || nums[2]! >= 60) return null;
  return nums[0]! * 3600 + nums[1]! * 60 + nums[2]!;
}

export function thresholdFor(rank: string): number {
  return RUSH_GRADES.find(([letter]) => letter === rank)?.[1] ?? 0;
}

export function thresholdsForMode(isRift: boolean, riftDef: RiftTierDef): RankThresholds {
  return isRift ? riftDef.thresholds : { b: B_THRESHOLD, a: thresholdFor('A'), s: thresholdFor('S'), p: P_THRESHOLD };
}

export function scaleForMode(isRift: boolean, riftDef: RiftTierDef): RankScaleItem[] {
  return isRift ? riftRankScale(riftDef.tier) : RUSH_SCALE;
}

export function thresholdIn(thresholds: RankThresholds, letter: string): number {
  return letter === 'B'
    ? thresholds.b
    : letter === 'A'
      ? thresholds.a
      : letter === 'S'
        ? thresholds.s
        : thresholds.p;
}

export function effectiveMutatorMult(def: MutatorDef, mode: RankMode): number {
  return mode === 'rush' ? def.rushMult : mode === 'survival' ? def.survivalMult : 1;
}

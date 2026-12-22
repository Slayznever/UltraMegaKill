// Paliers de la FAILLE : règles pures partagées par rift.ts (jeu) et le guide.
// Aucun import three.js ici : le guide peut lire les paliers et les seuils de rang.

// Trois paliers choisis avant le run : mêmes graine, secteurs et boss, mais hostiles plus
// nombreux et plus résistants, boss renforcé, bonus de score plus élevés et seuils de rang distincts.
export type RiftTier = 1 | 2 | 3;

export interface RiftTierDef {
  tier: RiftTier;
  label: string;
  /** Multiplicateur de PV des hostiles des secteurs. */
  hpMul: number;
  /** Hostiles supplémentaires par secteur. */
  extra: number;
  /** Emplacements d'élite supplémentaires par secteur. */
  eliteBonus: number;
  /** Multiplicateur de PV du boss de la graine. */
  bossHpMul: number;
  /** Multiplicateur des bonus de score (secteur nettoyé et boss). */
  bonusMul: number;
  thresholds: { b: number; a: number; s: number; p: number };
}

export const RIFT_TIERS: RiftTierDef[] = [
  {
    tier: 1,
    label: 'PALIER I',
    hpMul: 1,
    extra: 0,
    eliteBonus: 0,
    bossHpMul: 1,
    bonusMul: 1,
    thresholds: { b: 12000, a: 30000, s: 65000, p: 150000 },
  },
  {
    tier: 2,
    label: 'PALIER II',
    hpMul: 1.2,
    extra: 1,
    eliteBonus: 1,
    bossHpMul: 1.2,
    bonusMul: 2,
    thresholds: { b: 20000, a: 50000, s: 105000, p: 235000 },
  },
  {
    tier: 3,
    label: 'PALIER III',
    hpMul: 1.45,
    extra: 2,
    eliteBonus: 2,
    bossHpMul: 1.45,
    bonusMul: 3,
    thresholds: { b: 28000, a: 70000, s: 145000, p: 320000 },
  },
];

/** Définition du palier (1 à 3) ; toute valeur invalide retombe sur le palier I. */
export function riftTier(tier: number): RiftTierDef {
  const t = Math.floor(Number(tier));
  return RIFT_TIERS.find((x) => x.tier === t) ?? RIFT_TIERS[0]!;
}

export function riftTierLabel(tier: number): string {
  return riftTier(tier).label;
}

function fmtMul(n: number): string {
  return String(Math.round(n * 100) / 100).replace('.', ',');
}

/** Description courte du palier : multiplicateurs de PV, hostiles en plus et boss. */
export function riftTierHint(tier: number): string {
  const t = riftTier(tier);
  if (t.tier === 1) return 'HOSTILES DE BASE · BOSS À PV RÉDUITS · BONUS ×1';
  return `HOSTILES ×${fmtMul(t.hpMul)} PV · +${t.extra} HOSTILE${t.extra > 1 ? 'S' : ''} PAR SECTEUR · BOSS ×${fmtMul(t.bossHpMul)} PV · BONUS ×${t.bonusMul}`;
}

/** Rang d'un run de FAILLE selon le barème de score propre au palier. */
export function riftGrade(score: number, tier: number): string {
  const th = riftTier(tier).thresholds;
  if (score >= th.p) return 'P';
  if (score >= th.s) return 'S';
  if (score >= th.a) return 'A';
  if (score >= th.b) return 'B';
  return 'C';
}

export interface RiftNextRank {
  rank: 'B' | 'A' | 'S' | 'P';
  min: number;
  points: number;
}

/** Rang suivant et points restants en FAILLE, selon les seuils du palier choisi. */
export function nextRiftRank(score: number, tier: number): RiftNextRank | null {
  const th = riftTier(tier).thresholds;
  const ladder: [RiftNextRank['rank'], number][] = [
    ['B', th.b],
    ['A', th.a],
    ['S', th.s],
    ['P', th.p],
  ];
  for (const [rank, min] of ladder) {
    if (score < min) return { rank, min, points: min - score };
  }
  return null;
}

/** Échelle C/B/A/S/P d'un palier de FAILLE, pour le rappel des seuils du guide. */
export function riftRankScale(tier: number): { rank: 'C' | 'B' | 'A' | 'S' | 'P'; min: number }[] {
  const th = riftTier(tier).thresholds;
  return [
    { rank: 'C', min: 0 },
    { rank: 'B', min: th.b },
    { rank: 'A', min: th.a },
    { rank: 'S', min: th.s },
    { rank: 'P', min: th.p },
  ];
}

/** Formule du rang affichée sous la note de fin de FAILLE (seuils du palier). */
export function riftGradeNote(tier: number): string {
  const t = riftTier(tier);
  const th = t.thresholds;
  return `RANG DE LA FAILLE — ${t.label} : C &lt; ${th.b} · B ≥ ${th.b} · A ≥ ${th.a} · S ≥ ${th.s} · P ≥ ${th.p} PTS`;
}

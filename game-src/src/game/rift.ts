import { bossForLevel, type BossDef } from './enemies/bosses';
import type { EnemyType } from './enemies/enemies';

/**
 * Mode FAILLE : 3 secteurs puis un boss, entièrement générés à partir d'une graine de 30 bits.
 * La graine s'écrit en code court de 6 caractères (base 32 de Crockford : ni I, ni L, ni O, ni U)
 * pour être partagée et rejouer exactement la même faille. Aucun Math.random ici : tout vient de la graine.
 */
export const RIFT_SECTORS = 3;
export const RIFT_CODE_LEN = 6;
/** 32^6 = 2^30 : une graine par code court. */
export const RIFT_SEED_MAX = 2 ** 30;
const RIFT_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
/** Les 10 espèces de tous les chapitres (hors cible d'entraînement et boss). */
const RIFT_POOL: EnemyType[] = [
  'filth',
  'stray',
  'schism',
  'streetcleaner',
  'malicious',
  'cerberus',
  'soldier',
  'drone',
  'sentry',
  'croise',
];
const RIFT_SECTOR_NAMES = [
  'LES FOSSES',
  'LA FONDERIE',
  'LE CLOAQUE',
  'LA SALLE DES CHAÎNES',
  'LE PONT D’OS',
  'LA NEF ROUILLÉE',
  'LE PUITS SANS FOND',
  'LE JARDIN DE CENDRES',
  'LE CŒUR DE LA FAILLE',
  'LA GRILLE',
  'LES MARCHES ROUGES',
  'L’ANTICHAMBRE DU TRÔNE',
];

export interface RiftEnemy {
  type: EnemyType;
  elite: boolean;
  hpMul: number;
  /** Angle et rayon de spawn autour du centre de l'arène (relatifs, pour rester déterministes). */
  ang: number;
  rad: number;
}

export interface RiftSector {
  name: string;
  enemies: RiftEnemy[];
}

export interface RiftPlan {
  seed: number;
  code: string;
  /** Palier de difficulté choisi avant le run (1 à 3). */
  tier: RiftTier;
  sectors: RiftSector[];
  bossLevel: number;
  bossKind: BossDef['kind'];
  bossName: string;
  bossHpMul: number;
}

// --------------------------------------------------- Paliers de difficulté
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
    thresholds: { b: 18000, a: 45000, s: 90000, p: 200000 },
  },
  {
    tier: 3,
    label: 'PALIER III',
    hpMul: 1.45,
    extra: 2,
    eliteBonus: 2,
    bossHpMul: 1.45,
    bonusMul: 3,
    thresholds: { b: 25000, a: 60000, s: 120000, p: 260000 },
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

/** Formule du rang affichée sous la note de fin de FAILLE (seuils du palier). */
export function riftGradeNote(tier: number): string {
  const t = riftTier(tier);
  const th = t.thresholds;
  return `RANG DE LA FAILLE — ${t.label} : C &lt; ${th.b} · B ≥ ${th.b} · A ≥ ${th.a} · S ≥ ${th.s} · P ≥ ${th.p} PTS`;
}

// Générateur pseudo-aléatoire déterministe (mulberry32) : même graine = même faille.
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return (): number => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(rng: () => number, list: readonly T[]): T[] {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}

/** Code court normalisé (majuscules, tirets et espaces retirés, lettres ambiguës ramenées à leur chiffre). */
function normalizeRiftCode(raw: string): string | null {
  const cleaned = raw
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1')
    .replace(/U/g, 'V');
  if (cleaned.length !== RIFT_CODE_LEN) return null;
  for (const ch of cleaned) {
    if (!RIFT_ALPHABET.includes(ch)) return null;
  }
  return cleaned;
}

/** Code court → graine. Renvoie null si le code est invalide. */
export function parseRiftCode(raw: string): { code: string; seed: number } | null {
  const code = normalizeRiftCode(raw);
  if (!code) return null;
  let seed = 0;
  for (const ch of code) seed = seed * 32 + RIFT_ALPHABET.indexOf(ch);
  return { code, seed };
}

/** Graine → code court (6 caractères, complété par des zéros à gauche). */
export function riftSeedToCode(seed: number): string {
  let n = Math.max(0, Math.floor(seed)) % RIFT_SEED_MAX;
  let out = '';
  for (let i = 0; i < RIFT_CODE_LEN; i++) {
    out = RIFT_ALPHABET[n % 32]! + out;
    n = Math.floor(n / 32);
  }
  return out;
}

export function randomRiftSeed(): number {
  return Math.floor(Math.random() * RIFT_SEED_MAX);
}

/** Génère la faille complète à partir de la graine : 3 secteurs (tous les chapitres) puis le boss tiré.
 *  Le palier (1 à 3) garde les mêmes types, noms et boss ; il renforce PV, effectifs et élites. */
export function generateRift(seed: number, tier: number = 1): RiftPlan {
  const s = Math.max(0, Math.floor(seed)) % RIFT_SEED_MAX;
  const tierDef = riftTier(tier);
  const rng = mulberry32((s ^ 0x9e3779b9) >>> 0);
  const order = shuffle(rng, RIFT_POOL);
  const names = shuffle(rng, RIFT_SECTOR_NAMES);
  const sectors: RiftSector[] = [];
  for (let sec = 0; sec < RIFT_SECTORS; sec++) {
    // Effectif croissant : 4-5, 5-6, 6-7 hostiles.
    const count = 4 + sec + Math.floor(rng() * 2);
    // Les 10 espèces du jeu sont réparties sur les 3 secteurs (4 + 4 + 2, complétées au hasard dans le réservoir).
    const types: EnemyType[] = [];
    if (sec === 0) types.push(...order.slice(0, 4));
    else if (sec === 1) types.push(...order.slice(4, 8));
    else {
      types.push(order[8]!, order[9]!);
      for (const t of shuffle(rng, RIFT_POOL)) {
        if (types.length >= 4) break;
        if (!types.includes(t)) types.push(t);
      }
    }
    while (types.length < count) types.push(RIFT_POOL[Math.floor(rng() * RIFT_POOL.length)] ?? 'filth');
    const mixed = shuffle(rng, types);
    const enemies: RiftEnemy[] = [];
    const eliteMax = 1 + sec;
    let elites = 0;
    for (let i = 0; i < mixed.length; i++) {
      const hpMul = Math.round((0.85 + sec * 0.25 + rng() * 0.15) * 100) / 100;
      let elite = false;
      if (i > 0 && elites < eliteMax && rng() < 0.1 + sec * 0.08) {
        elite = true;
        elites++;
      }
      enemies.push({
        type: mixed[i]!,
        elite,
        hpMul,
        ang: (i / mixed.length) * Math.PI * 2 + sec * 0.6,
        rad: 9.5 + (i % 3) * 1.7,
      });
    }
    sectors.push({ name: names[sec] ?? 'SECTEUR', enemies });
  }
  const bossLevel = Math.floor(rng() * 50);
  const def = bossForLevel(bossLevel);
  let bossHpMul = Math.round((0.7 + rng() * 0.2) * 100) / 100;
  // Paliers II et III : hostiles en plus (tirés après le boss pour ne pas changer la graine), PV renforcés, élites et boss.
  if (tierDef.tier > 1) {
    const enh = mulberry32((s ^ (0x51ed270b * tierDef.tier)) >>> 0);
    for (let sec = 0; sec < sectors.length; sec++) {
      const sector = sectors[sec]!;
      const base = sector.enemies;
      const total = base.length + tierDef.extra;
      const extras: RiftEnemy[] = [];
      let extraElites = 0;
      for (let j = 0; j < tierDef.extra; j++) {
        const idx = base.length + j;
        const type = RIFT_POOL[Math.floor(enh() * RIFT_POOL.length)] ?? 'filth';
        const hpMul = Math.round((0.85 + sec * 0.25 + enh() * 0.15) * tierDef.hpMul * 100) / 100;
        let elite = false;
        if (extraElites < tierDef.eliteBonus && enh() < 0.3 + sec * 0.1) {
          elite = true;
          extraElites++;
        }
        extras.push({
          type,
          elite,
          hpMul,
          ang: (idx / total) * Math.PI * 2 + sec * 0.6,
          rad: 9.5 + (idx % 3) * 1.7,
        });
      }
      sector.enemies = [
        ...base.map((e, i) => ({
          ...e,
          hpMul: Math.round(e.hpMul * tierDef.hpMul * 100) / 100,
          ang: (i / total) * Math.PI * 2 + sec * 0.6,
        })),
        ...extras,
      ];
    }
    bossHpMul = Math.round(bossHpMul * tierDef.bossHpMul * 100) / 100;
  }
  return {
    seed: s,
    code: riftSeedToCode(s),
    tier: tierDef.tier,
    sectors,
    bossLevel,
    bossKind: def.kind,
    bossName: def.name,
    bossHpMul,
  };
}

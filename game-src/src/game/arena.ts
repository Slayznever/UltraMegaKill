// Arène personnalisée : 1 à 5 boss parmi les 60, dans l'ordre choisi, avec mutateurs.
// Un code court de 14 caractères (base 32 de Crockford, groupé XXXX-XXXX-XXXX-XX) encode :
//   - la graine (6 caractères, 30 bits) qui tire les emplacements « aléatoires » ;
//   - le nombre de boss (1 caractère, 1 à 5) ;
//   - le masque des mutateurs (1 caractère, 5 bits) ;
//   - la séquence des boss (6 caractères, base 61 : 0..59 = niveau du boss, 60 = aléatoire).
// Aucun Math.random dans le décodage : même code = même arène, même tirage des boss aléatoires.
import { bossIdentityForLevel } from './bossRoster';
import { LEVEL_META, LEVEL_COUNT } from './levels';
import { MUTATORS, type MutatorId } from './challenges';

export const ARENA_MAX_BOSSES = 5;
/** Valeur d'emplacement « boss aléatoire » (les niveaux de boss vont de 0 à 59). */
export const ARENA_WILDCARD = LEVEL_COUNT;
export const ARENA_CODE_LEN = 14;
export const ARENA_SEED_MAX = 2 ** 30;
const ARENA_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const SLOT_BASE = ARENA_WILDCARD + 1; // 61
const SLOT_PACK_MAX = SLOT_BASE ** ARENA_MAX_BOSSES; // 61^5

/** Brouillon d'arène : graine, boss dans l'ordre (0..59 ou 60 = aléatoire) et mutateurs. */
export interface ArenaDraft {
  seed: number;
  slots: number[];
  mutators: MutatorId[];
}

/** Arène résolue : chaque emplacement aléatoire est tiré par la graine, sans doublon. */
export interface ArenaPlan {
  code: string;
  seed: number;
  slots: number[];
  /** Niveaux des boss dans l'ordre de l'arène (0..59). */
  bosses: number[];
  mutators: MutatorId[];
  total: number;
}

export interface ArenaBossOption {
  level: number;
  code: string;
  name: string;
  chapter: number;
}

/** Les 60 boss sélectionnables (un par niveau), dans l'ordre de la campagne. */
export const ARENA_BOSSES: ArenaBossOption[] = LEVEL_META.map((m) => ({
  level: m.index,
  code: m.code,
  name: bossIdentityForLevel(m.index).name,
  chapter: m.chapter,
}));

export function randomArenaSeed(): number {
  return Math.floor(Math.random() * ARENA_SEED_MAX);
}

/** Brouillon par défaut : trois boss aléatoires, sans mutateur. */
export function emptyArenaDraft(): ArenaDraft {
  return { seed: randomArenaSeed(), slots: [ARENA_WILDCARD, ARENA_WILDCARD, ARENA_WILDCARD], mutators: [] };
}

// Générateur pseudo-aléatoire déterministe (mulberry32) : même graine = même tirage.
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

/** Générateur déterministe dérivé de la graine d'arène (arme imposée, etc.). */
export function arenaRng(seed: number): () => number {
  return mulberry32((Math.max(0, Math.floor(seed)) % ARENA_SEED_MAX) ^ 0x2f6e2b1d);
}

function base32(value: number, len: number): string {
  let n = Math.max(0, Math.floor(value));
  let out = '';
  for (let i = 0; i < len; i++) {
    out = ARENA_ALPHABET[n % 32]! + out;
    n = Math.floor(n / 32);
  }
  return out;
}

function formatArenaCode(raw: string): string {
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}-${raw.slice(12, 14)}`;
}

/** Nettoie une liste d'emplacements : 5 maximum, valeurs 0..59 sans doublon, 60 = aléatoire. */
export function sanitizeArenaSlots(raw: readonly unknown[]): number[] {
  const out: number[] = [];
  const used = new Set<number>();
  for (const v of raw) {
    if (out.length >= ARENA_MAX_BOSSES) break;
    if (typeof v !== 'number' || !Number.isFinite(v)) continue;
    const n = Math.floor(v);
    if (n === ARENA_WILDCARD) {
      out.push(ARENA_WILDCARD);
    } else if (n >= 0 && n < LEVEL_COUNT && !used.has(n)) {
      used.add(n);
      out.push(n);
    }
  }
  return out;
}

/** Nettoie une liste de mutateurs : ids connus, sans doublon, dans l'ordre de MUTATORS. */
export function sanitizeArenaMutators(raw: readonly unknown[]): MutatorId[] {
  const ids = new Set(raw.filter((v): v is string => typeof v === 'string'));
  return MUTATORS.filter((m) => ids.has(m.id)).map((m) => m.id);
}

/** Code court d'une arène (14 caractères utiles, groupés XXXX-XXXX-XXXX-XX). */
export function arenaCode(seed: number, slots: readonly number[], mutators: readonly MutatorId[]): string {
  const s = Math.max(0, Math.floor(Number.isFinite(seed) ? seed : 0)) % ARENA_SEED_MAX;
  const seq = sanitizeArenaSlots(slots);
  const list = seq.length > 0 ? seq : [ARENA_WILDCARD];
  const muts = sanitizeArenaMutators(mutators);
  let pack = 0;
  for (let i = 0; i < list.length; i++) pack += list[i]! * SLOT_BASE ** i;
  let mask = 0;
  for (let i = 0; i < MUTATORS.length && i < 5; i++) {
    if (muts.includes(MUTATORS[i]!.id)) mask |= 1 << i;
  }
  const raw = base32(s, 6) + ARENA_ALPHABET[list.length % 32]! + ARENA_ALPHABET[mask % 32]! + base32(pack, 6);
  return formatArenaCode(raw);
}

/** Code court → arène (graine, emplacements, mutateurs). Renvoie null si le code est invalide. */
export function parseArenaCode(raw: string): { code: string; seed: number; slots: number[]; mutators: MutatorId[] } | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1')
    .replace(/U/g, 'V');
  if (cleaned.length !== ARENA_CODE_LEN) return null;
  const digits: number[] = [];
  for (const ch of cleaned) {
    const d = ARENA_ALPHABET.indexOf(ch);
    if (d < 0) return null;
    digits.push(d);
  }
  let seed = 0;
  for (let i = 0; i < 6; i++) seed = seed * 32 + digits[i]!;
  const count = digits[6]!;
  if (count < 1 || count > ARENA_MAX_BOSSES) return null;
  const mask = digits[7]!;
  if (mask >= 1 << Math.min(5, MUTATORS.length)) return null;
  let pack = 0;
  for (let i = 8; i < 14; i++) pack = pack * 32 + digits[i]!;
  if (pack >= SLOT_PACK_MAX) return null;
  const slots: number[] = [];
  const used = new Set<number>();
  let rest = pack;
  for (let i = 0; i < ARENA_MAX_BOSSES; i++) {
    const d = rest % SLOT_BASE;
    rest = Math.floor(rest / SLOT_BASE);
    if (i >= count) {
      if (d !== 0) return null;
      continue;
    }
    if (d === ARENA_WILDCARD) {
      slots.push(ARENA_WILDCARD);
    } else if (d < LEVEL_COUNT && !used.has(d)) {
      used.add(d);
      slots.push(d);
    } else {
      return null;
    }
  }
  if (rest !== 0 || slots.length !== count) return null;
  const mutators = MUTATORS.filter((_, i) => (mask & (1 << i)) !== 0).map((m) => m.id);
  return { code: formatArenaCode(cleaned), seed, slots, mutators };
}

/** Résout une arène : les emplacements fixes gardent leur boss, les aléatoires sont tirés par la graine. */
export function resolveArena(seed: number, slots: readonly number[], mutators: readonly MutatorId[]): ArenaPlan {
  const s = Math.max(0, Math.floor(Number.isFinite(seed) ? seed : 0)) % ARENA_SEED_MAX;
  const cleanSlots = sanitizeArenaSlots(slots);
  const seq = cleanSlots.length > 0 ? cleanSlots : [ARENA_WILDCARD];
  const cleanMuts = sanitizeArenaMutators(mutators);
  const code = arenaCode(s, seq, cleanMuts);
  const used = new Set<number>(seq.filter((v) => v < LEVEL_COUNT));
  const rng = arenaRng(s);
  const bosses: number[] = [];
  for (const v of seq) {
    if (v < LEVEL_COUNT) {
      bosses.push(v);
      continue;
    }
    const pool: number[] = [];
    for (let l = 0; l < LEVEL_COUNT; l++) if (!used.has(l)) pool.push(l);
    const pick = pool[Math.floor(rng() * pool.length)] ?? pool[0] ?? 0;
    used.add(pick);
    bosses.push(pick);
  }
  return { code, seed: s, slots: seq, bosses, mutators: cleanMuts, total: seq.length };
}

/** Exemple de code valide (utilisé dans les messages d'aide). */
export const ARENA_EXAMPLE_CODE = arenaCode(240518, [0, ARENA_WILDCARD, 49], ['fast']);

// Barème de rang de l'arène (score total, multiplicateur de mutateurs compris).
export const ARENA_GRADE_THRESHOLDS = { b: 15000, a: 40000, s: 80000, p: 160000 } as const;

export function arenaGrade(score: number): string {
  if (score >= ARENA_GRADE_THRESHOLDS.p) return 'P';
  if (score >= ARENA_GRADE_THRESHOLDS.s) return 'S';
  if (score >= ARENA_GRADE_THRESHOLDS.a) return 'A';
  if (score >= ARENA_GRADE_THRESHOLDS.b) return 'B';
  return 'C';
}

export function arenaGradeNote(): string {
  const th = ARENA_GRADE_THRESHOLDS;
  return `RANG DE L’ARÈNE : C &lt; ${th.b} · B ≥ ${th.b} · A ≥ ${th.a} · S ≥ ${th.s} · P ≥ ${th.p} PTS`;
}


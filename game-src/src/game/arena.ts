// Arène personnalisée : 1 à 5 boss parmi les 70, dans l'ordre choisi, avec mutateurs.
// Un code court de 14 caractères (base 32 de Crockford, groupé XXXX-XXXX-XXXX-XX) encode :
//   - la graine (6 caractères, 30 bits) qui tire les emplacements « aléatoires » ;
//   - le nombre de boss (1 à 5, 3 bits bas), le marqueur de format v1.24 (bit 3) et le bit 30 de la séquence (bit 4) ;
//   - le masque des mutateurs (1 caractère, 5 bits) ;
//   - la séquence des boss : 6 caractères base 32 pour les 30 bits bas d'un entier de 31 bits,
//     en base 71 (0..69 = niveau du boss, 70 = aléatoire) : 71^5 = 1 804 229 351 < 2^31.
//     (La base 61 tenait sur 30 bits ; la base 71 déborde de 1 bit, rangé dans le chiffre du nombre de boss.)
// Compatible avec les codes base 61 déjà publiés (chiffre 6 = 1..5, marqueur absent) : ils sont relus en base 61
// et leur ancien aléatoire (60) devient le nouvel aléatoire (70). Un code relu est réécrit au format v1.24.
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
const SLOT_BASE = ARENA_WILDCARD + 1; // 71
const SLOT_PACK_MAX = SLOT_BASE ** ARENA_MAX_BOSSES; // 71^5 = 1 804 229 351 < 2^31
/** Bits de la séquence rangés dans les 6 derniers caractères ; le bit 30 va dans le chiffre du nombre de boss. */
const PACK_LOW_BITS = 30;
const PACK_LOW_MASK = 2 ** PACK_LOW_BITS - 1;
/** Marqueur du format v1.24 (base 71) dans le chiffre 6 ; les codes base 61 historiques ne l'ont pas. */
const FORMAT_V124 = 8;
/** Base et aléatoire des codes historiques (60 niveaux de boss). */
const OLD_SLOT_BASE = 61;
const OLD_WILDCARD = 60;
const OLD_SLOT_PACK_MAX = OLD_SLOT_BASE ** ARENA_MAX_BOSSES;

/** Brouillon d'arène : graine, boss dans l'ordre (0..69 ou 70 = aléatoire) et mutateurs. */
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
  /** Niveaux des boss dans l'ordre de l'arène (0..69). */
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

/** Les 70 boss sélectionnables (un par niveau), dans l'ordre de la campagne. */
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

/** Nettoie une liste d'emplacements : 5 maximum, valeurs 0..69 sans doublon, 70 = aléatoire. */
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
  // Chiffre 6 : nombre de boss (bits 0-2) + marqueur v1.24 (bit 3) + bit 30 de la séquence (bit 4).
  const countDigit = list.length | FORMAT_V124 | ((pack >> PACK_LOW_BITS) << 4);
  const raw = base32(s, 6) + ARENA_ALPHABET[countDigit % 32]! + ARENA_ALPHABET[mask % 32]! + base32(pack & PACK_LOW_MASK, 6);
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
  // Chiffre 6 sans marqueur (1..5) : code base 61 historique (les 6 derniers caractères portent l'entier
  // sur 30 bits, 60 = aléatoire). Chiffre 6 avec marqueur (bit 3) : code v1.24, bit 30 de la séquence dans
  // le bit 4 et 30 bits bas dans les 6 derniers caractères.
  const countDigit = digits[6]!;
  const oldStyle = (countDigit & FORMAT_V124) === 0;
  if (oldStyle && countDigit > ARENA_MAX_BOSSES) return null;
  const count = oldStyle ? countDigit : countDigit & 7;
  const packHigh = oldStyle ? 0 : (countDigit >> 4) & 1;
  if (count < 1 || count > ARENA_MAX_BOSSES) return null;
  const mask = digits[7]!;
  if (mask >= 1 << Math.min(5, MUTATORS.length)) return null;
  let pack = 0;
  for (let i = 8; i < 14; i++) pack = pack * 32 + digits[i]!;
  if (oldStyle) {
    if (pack >= OLD_SLOT_PACK_MAX) return null;
  } else {
    pack += packHigh * 2 ** PACK_LOW_BITS;
    if (pack >= SLOT_PACK_MAX) return null;
  }
  const slots: number[] = [];
  const used = new Set<number>();
  const base = oldStyle ? OLD_SLOT_BASE : SLOT_BASE;
  const wildcard = oldStyle ? OLD_WILDCARD : ARENA_WILDCARD;
  let rest = pack;
  for (let i = 0; i < ARENA_MAX_BOSSES; i++) {
    const d = rest % base;
    rest = Math.floor(rest / base);
    if (i >= count) {
      if (d !== 0) return null;
      continue;
    }
    if (d === wildcard) {
      slots.push(ARENA_WILDCARD);
    } else if (d < base && d < LEVEL_COUNT && !used.has(d)) {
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


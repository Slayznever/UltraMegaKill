// Réglages persistants du joueur (localStorage). Module partagé par le jeu et l'interface.

import { MUTATORS, TRIALS_KEY, type MutatorId } from './challenges';
import { HUNT_KEY } from './hunt';
import { emptyArenaDraft, parseArenaCode, sanitizeArenaMutators, sanitizeArenaSlots, type ArenaDraft } from './arena';
import { UPGRADES, UPGRADE_CAP, emptySanctuary, type SanctuarySave } from './sanctuary';
import { CHRONO_KEY, emptyChronos, parseChronoStore, type ChronoStore } from './chrono';
import { GHOST_CODE_PREFIX } from './mirror';

export type Quality = 'low' | 'medium' | 'high';
export type Layout = 'qwerty' | 'qwertz' | 'azerty';

export type ActionName =
  | 'forward'
  | 'back'
  | 'left'
  | 'right'
  | 'jump'
  | 'dash'
  | 'slide'
  | 'slam'
  | 'arm'
  | 'whiplash'
  | 'variant'
  | 'wheel'
  | 'pause'
  | 'stats';

export interface Settings {
  sensitivity: number; // multiplicateur souris 0.2 → 3
  volume: number; // volume général 0 → 1
  musicVolume: number; // musique 0 → 1
  quality: Quality;
  shake: number; // secousse caméra 0 → 100
  fov: number; // champ de vision 70 → 110
  invertY: boolean;
  layout: Layout;
  showFps: boolean;
  /** Mouvements réduits : coupe les secousses caméra et les animations d'interface (suit aussi le réglage système). */
  reducedMotion: boolean;
  bindings: Record<ActionName, string>;
}

export const STORAGE_KEY = 'bloodisfuel.settings.v1';

// Déplacement en codes physiques (KeyboardEvent.code) : la croix WASD est à la
// même position sur QWERTY et QWERTZ, et porte les lettres ZQSD sur AZERTY.
export const MOVEMENT_PRESET: Record<'forward' | 'back' | 'left' | 'right', string> = {
  forward: 'KeyW',
  back: 'KeyS',
  left: 'KeyA',
  right: 'KeyD',
};

const DEFAULT_BINDINGS: Record<ActionName, string> = {
  ...MOVEMENT_PRESET,
  jump: 'Space',
  dash: 'ShiftLeft',
  slide: 'ControlLeft',
  slam: 'KeyC',
  arm: 'KeyF',
  whiplash: 'KeyE',
  variant: 'KeyR',
  wheel: 'KeyV',
  pause: 'Escape',
  stats: 'Tab',
};

/**
 * Qualité par défaut quand le joueur n'a encore rien choisi : « bas » sur mobile, tablette et
 * machines modestes (peu de cœurs ou de mémoire), « moyen » ailleurs. Le joueur peut toujours
 * forcer BAS / MOYEN / HAUT dans les options : son choix est mémorisé et prime sur la détection.
 */
export function detectDefaultQuality(): Quality {
  try {
    if (typeof navigator === 'undefined') return 'medium';
    const nav = navigator as Navigator & { deviceMemory?: number };
    const ua = nav.userAgent || '';
    const mobileUa = /Android|iPhone|iPad|iPod|Mobile|Silk|Opera Mini|IEMobile|Kindle/i.test(ua);
    const iPadOs = nav.platform === 'MacIntel' && (nav.maxTouchPoints ?? 0) > 1;
    const coarse =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    const mem = typeof nav.deviceMemory === 'number' && Number.isFinite(nav.deviceMemory) ? nav.deviceMemory : undefined;
    const cores =
      typeof nav.hardwareConcurrency === 'number' && Number.isFinite(nav.hardwareConcurrency)
        ? nav.hardwareConcurrency
        : undefined;
    if (mobileUa || iPadOs || coarse) return 'low';
    if ((mem !== undefined && mem <= 2) || (cores !== undefined && cores <= 2)) return 'low';
    return 'medium';
  } catch {
    return 'medium';
  }
}

export function defaultSettings(layout: Layout = 'qwerty', quality: Quality = detectDefaultQuality()): Settings {
  return {
    sensitivity: 1,
    volume: 0.8,
    musicVolume: 0.5,
    quality,
    shake: 100,
    fov: 90,
    invertY: false,
    layout,
    showFps: false,
    reducedMotion: false,
    bindings: { ...DEFAULT_BINDINGS },
  };
}

/** Raccourcis fixes de l'interface, non remappables (partagés avec le guide). */
export const SHORTCUT_CODES = {
  pause: 'KeyP',
  fps: 'F3',
} as const;

/** Définition des curseurs de l'onglet RÉGLAGES : libellés, bornes, pas et unité. */
export interface SettingSliderDef {
  id: 'sensitivity' | 'volume' | 'musicVolume' | 'shake' | 'fov';
  label: string;
  min: number;
  max: number;
  step: number;
  suffix: string;
  /** 100 pour les volumes stockés en 0→1 et affichés en pourcentage. */
  scale: number;
}

export const SETTINGS_SLIDERS: SettingSliderDef[] = [
  { id: 'sensitivity', label: 'SENSIBILITÉ SOURIS', min: 0.2, max: 3, step: 0.05, suffix: '×', scale: 1 },
  { id: 'volume', label: 'VOLUME GÉNÉRAL', min: 0, max: 100, step: 1, suffix: '%', scale: 100 },
  { id: 'musicVolume', label: 'VOLUME MUSIQUE', min: 0, max: 100, step: 1, suffix: '%', scale: 100 },
  { id: 'shake', label: 'SECOUSSE CAMÉRA', min: 0, max: 100, step: 5, suffix: '%', scale: 1 },
  { id: 'fov', label: 'CHAMP DE VISION', min: 70, max: 110, step: 1, suffix: '°', scale: 1 },
];

export const QUALITY_OPTIONS: { value: Quality; label: string }[] = [
  { value: 'low', label: 'BAS' },
  { value: 'medium', label: 'MOYEN' },
  { value: 'high', label: 'HAUT' },
];

export const LAYOUT_OPTIONS: { value: Layout; label: string }[] = [
  { value: 'qwerty', label: 'QWERTY (WASD)' },
  { value: 'qwertz', label: 'QWERTZ (WASD)' },
  { value: 'azerty', label: 'AZERTY (ZQSD)' },
];

export const SETTING_LABELS = {
  quality: 'QUALITÉ GRAPHIQUE',
  layout: 'DISPOSITION CLAVIER',
  invertY: 'INVERSER L’AXE Y',
  showFps: `COMPTEUR FPS (${SHORTCUT_CODES.fps})`,
  reducedMotion: 'MOUVEMENTS RÉDUITS (SECOUSSE, ANIMATIONS)',
};

/** Valeur affichée dans RÉGLAGES pour un curseur (volumes convertis en %). */
export function sliderValue(settings: Settings, def: SettingSliderDef): number {
  const raw = settings[def.id];
  return def.scale === 1 ? raw : Math.round(raw * def.scale);
}

function clampNum(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

// Fusion défensive : une sauvegarde ancienne ou corrompue ne doit jamais casser le jeu.
export function parseLayout(value: unknown): Layout {
  return value === 'azerty' || value === 'qwertz' ? value : 'qwerty';
}

export function normalizeSettings(raw: unknown): Settings {
  const base = defaultSettings();
  if (!raw || typeof raw !== 'object') return base;
  const src = raw as Partial<Settings>;
  const layout = parseLayout(src.layout);
  const base2 = defaultSettings(layout);
  const quality: Quality =
    src.quality === 'low' || src.quality === 'high' || src.quality === 'medium' ? src.quality : detectDefaultQuality();
  const bindings = { ...base2.bindings };
  if (src.bindings && typeof src.bindings === 'object') {
    for (const key of Object.keys(bindings) as ActionName[]) {
      const value = (src.bindings as Record<string, unknown>)[key];
      if (typeof value === 'string' && value.length > 1) bindings[key] = value;
    }
  }
  // Ancien préréglage AZERTY : les codes KeyZ/KeyQ ne correspondaient pas aux
  // touches Z/Q d’un clavier AZERTY et bloquaient W/A/S/D sur QWERTY/QWERTZ.
  // On le migre une fois vers la croix WASD physique (QWERTY par défaut).
  const legacyAzerty =
    layout !== 'qwertz' &&
    bindings.forward === 'KeyZ' &&
    bindings.left === 'KeyQ' &&
    bindings.back === 'KeyS' &&
    bindings.right === 'KeyD';
  if (legacyAzerty) Object.assign(bindings, MOVEMENT_PRESET);
  return {
    sensitivity: clampNum(src.sensitivity, 0.2, 3, 1),
    volume: clampNum(src.volume, 0, 1, 0.8),
    musicVolume: clampNum(src.musicVolume, 0, 1, 0.5),
    quality,
    shake: clampNum(src.shake, 0, 100, 100),
    fov: clampNum(src.fov, 70, 110, 90),
    invertY: src.invertY === true,
    layout: legacyAzerty ? 'qwerty' : layout,
    showFps: src.showFps === true,
    reducedMotion: src.reducedMotion === true,
    bindings,
  };
}

// ------------------------------------------------------ Progression des niveaux
export interface LevelRecord {
  grade: string;
  time: number;
  clears: number;
  /** Crâne d'or trouvé au moins une fois dans ce niveau. */
  secret?: boolean;
  /** Meilleur temps jamais réalisé sur ce niveau (indépendant de la note). */
  bestTime?: number;
}

export type ProgressMap = Record<string, LevelRecord>;

export const PROGRESS_KEY = 'bloodisfuel.progress.v1';
export const NGPLUS_KEY = 'bloodisfuel.ngplus.v1';
/** Records du Nouveau Jeu +, séparés des records normaux. */
export const NGPROGRESS_KEY = 'bloodisfuel.progress.ngplus.v1';
/** Records des runs avec mutateurs de difficulté (notes, meilleurs temps, crânes), séparés des records normaux. */
export const MUTPROGRESS_KEY = 'bloodisfuel.progress.mutators.v1';
/** Faille (mode à graine) : meilleur score par graine et par palier, dernier code et dernier palier joués. */
export const RIFT_KEY = 'bloodisfuel.rift.v1';
/** Meilleur score du Boss Rush, médailles et classement local (mode après la fin). */
export const RUSH_KEY = 'bloodisfuel.bossrush.v1';
/** Défi du jour : meilleur score du jour et série de jours consécutifs. */
export const DAILY_KEY = 'bloodisfuel.daily.v1';

/** Entrée du classement local du Boss Rush. */
export interface RushRun {
  score: number;
  bosses: number;
  tier: number;
  time: number;
  /** Run joué en Nouveau Jeu + (score ×1,25). */
  ng: boolean;
  /** Date d'enregistrement (ms). */
  date: number;
  /** Multiplicateur des mutateurs de difficulté du run (absent ou 1 = aucun). */
  mut?: number;
}

/** Médaille décernée pour un palier atteint dans le Boss Rush. */
export interface RushMedalDef {
  id: string;
  name: string;
  tier: number;
}

// Médailles du Boss Rush : une par cap franchi (palier = 1 + boss vaincus / 3).
export const RUSH_MEDALS: RushMedalDef[] = [
  { id: 'bronze', name: 'BRONZE', tier: 2 },
  { id: 'silver', name: 'ARGENT', tier: 4 },
  { id: 'gold', name: 'OR', tier: 6 },
  { id: 'platinum', name: 'PLATINE', tier: 8 },
  { id: 'legend', name: 'LÉGENDE', tier: 10 },
];

// Médailles du défi du jour (un palier par boss) : bronze au 2e boss (1 vaincu), argent au 4e (3 vaincus), or à 5/5 (palier 6).
// Suivies séparément de celles du Boss Rush ; le menu affiche aussi le total commun.
export const DAILY_MEDALS: RushMedalDef[] = RUSH_MEDALS.filter((m) => m.tier <= 6);

/** Nombre de runs gardés dans le classement local global. */
export const RUSH_RUNS_MAX = 5;
/** Nombre de runs gardés par palier dans le classement local par palier. */
export const RUSH_TIER_RUNS_MAX = 3;

export interface RushBest {
  score: number;
  bosses: number;
  tier: number;
  time: number;
  /** Ids des médailles du Boss Rush déjà gagnées en run normal (les médailles du défi du jour sont dans DailyState). */
  medals: string[];
  /** Ids des médailles du Boss Rush gagnées en run avec mutateurs : séparées des médailles normales. */
  mutMedals: string[];
  /** Classement local : les meilleurs runs sans mutateurs, du meilleur au moins bon. */
  runs: RushRun[];
  /** Classement local par palier : pour chaque palier atteint (clé = numéro), ses 3 meilleurs runs sans mutateurs. */
  tierBest: Record<string, RushRun[]>;
  /** Records des runs joués avec mutateurs de difficulté (classement et records séparés des runs normaux). */
  mutScore: number;
  mutBosses: number;
  mutTier: number;
  mutTime: number;
  mutRuns: RushRun[];
  mutTierBest: Record<string, RushRun[]>;
}

export function emptyRushBest(): RushBest {
  return {
    score: 0,
    bosses: 0,
    tier: 0,
    time: 0,
    medals: [],
    mutMedals: [],
    runs: [],
    tierBest: {},
    mutScore: 0,
    mutBosses: 0,
    mutTier: 0,
    mutTime: 0,
    mutRuns: [],
    mutTierBest: {},
  };
}

function tierKey(tier: number): string {
  return String(Math.max(1, Math.floor(tier)));
}

// Ordre du classement local : score décroissant, puis temps croissant, puis boss vaincus.
function compareRuns(a: RushRun, b: RushRun): number {
  return b.score - a.score || a.time - b.time || b.bosses - a.bosses;
}

// Ajoute un run au classement local (5 runs maximum).
export function pushRushRun(runs: RushRun[], run: RushRun): RushRun[] {
  return [...runs, run].sort(compareRuns).slice(0, RUSH_RUNS_MAX);
}

// Rang local (1 = premier) qu'occuperait un run dans le classement, sans le modifier.
export function rushRunRank(runs: RushRun[], run: RushRun): number {
  return [...runs, run].sort(compareRuns).indexOf(run) + 1;
}

// Ajoute un run au classement local de son palier (3 runs maximum par palier).
export function pushTierRun(tierBest: Record<string, RushRun[]>, run: RushRun): Record<string, RushRun[]> {
  const key = tierKey(run.tier);
  return { ...tierBest, [key]: [...(tierBest[key] ?? []), run].sort(compareRuns).slice(0, RUSH_TIER_RUNS_MAX) };
}

// Rang local (1 = premier) qu'occuperait un run dans le classement de son palier, sans le modifier.
export function tierRunRank(tierBest: Record<string, RushRun[]>, run: RushRun): number {
  const key = tierKey(run.tier);
  return [...(tierBest[key] ?? []), run].sort(compareRuns).indexOf(run) + 1;
}

// Paliers présents dans le classement par palier, du plus haut au plus bas.
export function tierBoardKeys(tierBest: Record<string, RushRun[]>): string[] {
  return Object.keys(tierBest)
    .filter((k) => (tierBest[k]?.length ?? 0) > 0)
    .sort((a, b) => Number(b) - Number(a));
}

// Lecture défensive d'une carte de records (normale ou Nouveau Jeu +).
function loadMap(key: string): ProgressMap {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: ProgressMap = {};
    for (const [k, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') continue;
      const rec = value as Partial<LevelRecord>;
      if (typeof rec.grade !== 'string' || !/^[PSABCD]$/.test(rec.grade)) continue;
      if (typeof rec.time !== 'number' || !Number.isFinite(rec.time)) continue;
      const time = Math.max(0, rec.time);
      const bestTime =
        typeof rec.bestTime === 'number' && Number.isFinite(rec.bestTime) && rec.bestTime > 0
          ? Math.min(time, Math.max(0, rec.bestTime))
          : time;
      out[k] = {
        grade: rec.grade,
        time,
        clears: typeof rec.clears === 'number' && Number.isFinite(rec.clears) ? Math.max(1, Math.floor(rec.clears)) : 1,
        secret: rec.secret === true,
        bestTime,
      };
    }
    return out;
  } catch {
    return {};
  }
}

function saveMap(key: string, progress: ProgressMap): void {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    // Stockage plein ou bloqué : la progression reste en mémoire.
  }
}

/** LANCE-CUIVRE ramassé dans la salle cachée du 7-01 (déblocage permanent, clé locale propre). */
const COPPER_KEY = 'bloodisfuel.copper.v1';

export function loadCopperUnlocked(): boolean {
  try {
    return localStorage.getItem(COPPER_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveCopperUnlocked(on: boolean): void {
  try {
    if (on) localStorage.setItem(COPPER_KEY, '1');
    else localStorage.removeItem(COPPER_KEY);
  } catch {
    // Stockage plein ou bloqué : le déblocage reste en mémoire.
  }
}

export function loadProgress(): ProgressMap {
  return loadMap(PROGRESS_KEY);
}

export function saveProgress(progress: ProgressMap): void {
  saveMap(PROGRESS_KEY, progress);
}

export function loadNgProgress(): ProgressMap {
  return loadMap(NGPROGRESS_KEY);
}

export function saveNgProgress(progress: ProgressMap): void {
  saveMap(NGPROGRESS_KEY, progress);
}

export function loadMutProgress(): ProgressMap {
  return loadMap(MUTPROGRESS_KEY);
}

export function saveMutProgress(progress: ProgressMap): void {
  saveMap(MUTPROGRESS_KEY, progress);
}

// Meilleur score du Boss Rush : une sauvegarde absente, ancienne (sans médailles ni classement) ou corrompue reste lisible.
// Les runs avec mutateurs sont rangés à part (records, top 5 et classement par palier séparés des runs normaux) ;
// une ancienne sauvegarde qui les mêlait encore dans `runs` est répartie au chargement.
export function loadRushBest(): RushBest {
  try {
    const raw = localStorage.getItem(RUSH_KEY);
    if (!raw) return emptyRushBest();
    const p = JSON.parse(raw) as Partial<RushBest>;
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const time = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, v) : 0);
    const medals = Array.isArray(p.medals)
      ? Array.from(new Set(p.medals.filter((m): m is string => typeof m === 'string' && RUSH_MEDALS.some((d) => d.id === m))))
      : [];
    // Médailles des runs avec mutateurs : séparées ; une ancienne sauvegarde sans ce champ n'en a aucune.
    const mutMedals = Array.isArray(p.mutMedals)
      ? Array.from(new Set(p.mutMedals.filter((m): m is string => typeof m === 'string' && RUSH_MEDALS.some((d) => d.id === m))))
      : [];
    const mutOf = (v: unknown): number | undefined => (typeof v === 'number' && Number.isFinite(v) && v > 1 ? Math.round(v * 100) / 100 : undefined);
    const parseRun = (r: Partial<RushRun> | undefined | null, tierOverride?: number): RushRun | null => {
      if (!r || typeof r !== 'object') return null;
      return {
        score: num(r.score),
        bosses: num(r.bosses),
        tier: tierOverride ?? num(r.tier),
        time: time(r.time),
        ng: r.ng === true,
        date: num(r.date),
        mut: mutOf(r.mut),
      };
    };
    const normalRuns: RushRun[] = [];
    const mutRuns: RushRun[] = [];
    const isMut = (r: RushRun): boolean => r.mut !== undefined && r.mut > 1;
    if (Array.isArray(p.runs)) {
      for (const r of p.runs as Partial<RushRun>[]) {
        const run = parseRun(r);
        if (run) (isMut(run) ? mutRuns : normalRuns).push(run);
      }
    }
    // Classement mutateurs séparé (sauvegardes v1.9 et suivantes) ; les runs sans multiplicateur marqué y restent acceptés.
    if (Array.isArray(p.mutRuns)) {
      for (const r of p.mutRuns as Partial<RushRun>[]) {
        const run = parseRun(r);
        if (run) mutRuns.push(run);
      }
    }
    // Classements par palier : relus tels quels s'ils existent, sinon reconstruits depuis les runs déjà gardés.
    let tierBest: Record<string, RushRun[]> = {};
    let mutTierBest: Record<string, RushRun[]> = {};
    const storedTier = p.tierBest && typeof p.tierBest === 'object' && !Array.isArray(p.tierBest) ? (p.tierBest as Record<string, unknown>) : null;
    if (storedTier) {
      for (const [k, list] of Object.entries(storedTier)) {
        if (!/^\d+$/.test(k) || !Array.isArray(list)) continue;
        for (const r of list as Partial<RushRun>[]) {
          const run = parseRun(r, Number(k));
          if (!run) continue;
          if (isMut(run)) mutTierBest = pushTierRun(mutTierBest, run);
          else tierBest = pushTierRun(tierBest, run);
        }
      }
    } else {
      for (const r of normalRuns) tierBest = pushTierRun(tierBest, r);
      for (const r of mutRuns) mutTierBest = pushTierRun(mutTierBest, r);
    }
    if (p.mutTierBest && typeof p.mutTierBest === 'object' && !Array.isArray(p.mutTierBest)) {
      for (const [k, list] of Object.entries(p.mutTierBest as Record<string, unknown>)) {
        if (!/^\d+$/.test(k) || !Array.isArray(list)) continue;
        for (const r of list as Partial<RushRun>[]) {
          const run = parseRun(r, Number(k));
          if (run) mutTierBest = pushTierRun(mutTierBest, run);
        }
      }
    }
    normalRuns.sort(compareRuns);
    mutRuns.sort(compareRuns);
    let score = num(p.score);
    let bosses = num(p.bosses);
    let tier = num(p.tier);
    let bestTime = time(p.time);
    let mutScore = num(p.mutScore);
    let mutBosses = num(p.mutBosses);
    let mutTier = num(p.mutTier);
    let mutTime = time(p.mutTime);
    const topMut = mutRuns[0];
    if (topMut && (topMut.score > mutScore || (topMut.score === mutScore && topMut.bosses > mutBosses))) {
      mutScore = topMut.score;
      mutBosses = topMut.bosses;
      mutTier = topMut.tier;
      mutTime = topMut.time;
    }
    if (mutRuns.length > 0) {
      // Le record normal ne peut pas dépasser le meilleur run normal : au-delà, il vient d'un run mutateur
      // (ancienne sauvegarde qui mêlait les deux) → on le crédite au classement mutateurs.
      const topNormal = normalRuns[0];
      const normalCeiling = topNormal ? topNormal.score : 0;
      if (score > normalCeiling) {
        if (score >= mutScore) {
          mutScore = score;
          mutBosses = bosses;
          mutTier = tier;
          mutTime = bestTime;
        }
        score = normalCeiling;
        bosses = topNormal ? topNormal.bosses : 0;
        tier = topNormal ? topNormal.tier : 0;
        bestTime = topNormal ? topNormal.time : 0;
      }
    }
    return {
      score,
      bosses,
      tier,
      time: bestTime,
      medals,
      mutMedals,
      runs: normalRuns.slice(0, RUSH_RUNS_MAX),
      tierBest,
      mutScore,
      mutBosses,
      mutTier,
      mutTime,
      mutRuns: mutRuns.slice(0, RUSH_RUNS_MAX),
      mutTierBest,
    };
  } catch {
    return emptyRushBest();
  }
}

export function saveRushBest(best: RushBest): void {
  try {
    localStorage.setItem(RUSH_KEY, JSON.stringify(best));
  } catch {
    // Stockage bloqué : le record reste en mémoire.
  }
}

// ------------------------------------------------------ Survie à vagues
/** Survie à vagues : records et classements locaux (runs normaux et runs avec mutateurs séparés). */
export const SURVIVAL_KEY = 'bloodisfuel.survival.v1';

/** Entrée du classement local de la Survie. */
export interface SurvivalRun {
  score: number;
  /** Vagues terminées. */
  wave: number;
  /** Palier atteint (1 + vagues terminées / 3). */
  tier: number;
  kills: number;
  time: number;
  ng: boolean;
  date: number;
  /** Multiplicateur des mutateurs de difficulté du run (absent ou 1 = aucun). */
  mut?: number;
}

/** Nombre de runs gardés dans chaque classement local de la Survie. */
export const SURVIVAL_RUNS_MAX = 5;

export interface SurvivalBest {
  /** Records des runs sans mutateurs. */
  score: number;
  wave: number;
  tier: number;
  time: number;
  /** Records des runs avec mutateurs (classement séparé). */
  mutScore: number;
  mutWave: number;
  mutTier: number;
  mutTime: number;
  runs: SurvivalRun[];
  mutRuns: SurvivalRun[];
}

export function emptySurvival(): SurvivalBest {
  return { score: 0, wave: 0, tier: 0, time: 0, mutScore: 0, mutWave: 0, mutTier: 0, mutTime: 0, runs: [], mutRuns: [] };
}

// Ordre du classement de la Survie : score décroissant, puis vagues terminées, puis temps croissant.
function compareSurvivalRuns(a: SurvivalRun, b: SurvivalRun): number {
  return b.score - a.score || b.wave - a.wave || a.time - b.time;
}

// Ajoute un run au classement local de la Survie (5 runs maximum).
export function pushSurvivalRun(runs: SurvivalRun[], run: SurvivalRun): SurvivalRun[] {
  return [...runs, run].sort(compareSurvivalRuns).slice(0, SURVIVAL_RUNS_MAX);
}

// Rang local (1 = premier) qu'occuperait un run dans le classement de la Survie, sans le modifier.
export function survivalRunRank(runs: SurvivalRun[], run: SurvivalRun): number {
  return [...runs, run].sort(compareSurvivalRuns).indexOf(run) + 1;
}

export function loadSurvival(): SurvivalBest {
  try {
    const raw = localStorage.getItem(SURVIVAL_KEY);
    if (!raw) return emptySurvival();
    const p = JSON.parse(raw) as Partial<SurvivalBest>;
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const time = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, v) : 0);
    const mutOf = (v: unknown): number | undefined => (typeof v === 'number' && Number.isFinite(v) && v > 1 ? Math.round(v * 100) / 100 : undefined);
    const readRuns = (src: unknown, forceMut: boolean): SurvivalRun[] => {
      const out: SurvivalRun[] = [];
      if (!Array.isArray(src)) return out;
      for (const r of src as Partial<SurvivalRun>[]) {
        if (!r || typeof r !== 'object') continue;
        out.push({
          score: num(r.score),
          wave: num(r.wave),
          tier: num(r.tier),
          kills: num(r.kills),
          time: time(r.time),
          ng: r.ng === true,
          date: num(r.date),
          mut: forceMut ? mutOf(r.mut) : undefined,
        });
      }
      return out;
    };
    const runs = readRuns(p.runs, false).sort(compareSurvivalRuns);
    const mutRuns = readRuns(p.mutRuns, true).sort(compareSurvivalRuns);
    return {
      score: num(p.score),
      wave: num(p.wave),
      tier: num(p.tier),
      time: time(p.time),
      mutScore: num(p.mutScore),
      mutWave: num(p.mutWave),
      mutTier: num(p.mutTier),
      mutTime: time(p.mutTime),
      runs: runs.slice(0, SURVIVAL_RUNS_MAX),
      mutRuns: mutRuns.slice(0, SURVIVAL_RUNS_MAX),
    };
  } catch {
    return emptySurvival();
  }
}

export function saveSurvival(best: SurvivalBest): void {
  try {
    localStorage.setItem(SURVIVAL_KEY, JSON.stringify(best));
  } catch {
    // Stockage bloqué : le record reste en mémoire.
  }
}

// ------------------------------------------------------ Boss secret
/** Boss secret : victoires et meilleur temps (débloqué seulement par un musée complet à 100 %). */
export const SECRET_KEY = 'bloodisfuel.secret.v1';

export interface SecretState {
  won: boolean;
  wins: number;
  bestTime: number;
}

export function emptySecret(): SecretState {
  return { won: false, wins: 0, bestTime: 0 };
}

export function loadSecret(): SecretState {
  try {
    const raw = localStorage.getItem(SECRET_KEY);
    if (!raw) return emptySecret();
    const p = JSON.parse(raw) as Partial<SecretState>;
    const wins = typeof p.wins === 'number' && Number.isFinite(p.wins) ? Math.max(0, Math.floor(p.wins)) : 0;
    const best = typeof p.bestTime === 'number' && Number.isFinite(p.bestTime) ? Math.max(0, p.bestTime) : 0;
    return { won: wins > 0 || p.won === true, wins, bestTime: best };
  } catch {
    return emptySecret();
  }
}

export function saveSecret(secret: SecretState): void {
  try {
    localStorage.setItem(SECRET_KEY, JSON.stringify(secret));
  } catch {
    // Stockage bloqué : le résultat reste en mémoire.
  }
}

/** Défi du jour : meilleur score du jour, série de jours consécutifs joués et médailles gagnées. */
export interface DailyState {
  /** Date (AAAA-MM-JJ, heure locale) du dernier jour compté pour la série. */
  lastDate: string;
  streak: number;
  /** Date du meilleur score du jour enregistré. */
  todayDate: string;
  todayScore: number;
  todayBosses: number;
  todayTime: number;
  /** Ids des médailles du défi du jour déjà gagnées (séparées de celles du Boss Rush). */
  medals: string[];
}

export function emptyDaily(): DailyState {
  return { lastDate: '', streak: 0, todayDate: '', todayScore: 0, todayBosses: 0, todayTime: 0, medals: [] };
}

export function loadDaily(): DailyState {
  try {
    const raw = localStorage.getItem(DAILY_KEY);
    if (!raw) return emptyDaily();
    const p = JSON.parse(raw) as Partial<DailyState>;
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const medals = Array.isArray(p.medals)
      ? Array.from(new Set(p.medals.filter((m): m is string => typeof m === 'string' && DAILY_MEDALS.some((d) => d.id === m))))
      : [];
    return {
      lastDate: typeof p.lastDate === 'string' ? p.lastDate : '',
      streak: num(p.streak),
      todayDate: typeof p.todayDate === 'string' ? p.todayDate : '',
      todayScore: num(p.todayScore),
      todayBosses: num(p.todayBosses),
      todayTime: typeof p.todayTime === 'number' && Number.isFinite(p.todayTime) ? Math.max(0, p.todayTime) : 0,
      medals,
    };
  } catch {
    return emptyDaily();
  }
}

export function saveDaily(daily: DailyState): void {
  try {
    localStorage.setItem(DAILY_KEY, JSON.stringify(daily));
  } catch {
    // Stockage bloqué : le résultat reste en mémoire.
  }
}

// Nouveau Jeu + : débloqué quand les 40 niveaux de base sont terminés, gardé d'une session à l'autre.
export function loadNgPlus(): boolean {
  try {
    return localStorage.getItem(NGPLUS_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveNgPlus(on: boolean): void {
  try {
    if (on) localStorage.setItem(NGPLUS_KEY, '1');
    else localStorage.removeItem(NGPLUS_KEY);
  } catch {
    // Stockage bloqué : le mode reste en mémoire.
  }
}

const GRADE_RANK: Record<string, number> = { D: 0, C: 1, B: 2, A: 3, S: 4, P: 5 };

export function gradeRank(grade: string): number {
  return GRADE_RANK[grade] ?? 0;
}

// ------------------------------------------------------ FAILLE (mode à graine)
/** Meilleur résultat enregistré sur une graine de FAILLE pour un palier (clé = code:palier). */
export interface RiftRecord {
  code: string;
  seed: number;
  /** Palier de difficulté (1 à 3). */
  tier: number;
  score: number;
  /** Secteurs nettoyés (0 à 3). */
  sectors: number;
  /** Boss de la graine vaincu (faille scellée). */
  boss: boolean;
  cleared: boolean;
  time: number;
  kills: number;
  date: number;
  /** Nombre de runs joués sur cette graine et ce palier. */
  runs: number;
}

export interface RiftSave {
  /** Meilleur score par graine et par palier (clé = « CODE:PALIER », ex. « K7M2QX:2 »). */
  best: Record<string, RiftRecord>;
  /** Dernier code joué : proposé pour rejouer ou partager. */
  lastCode: string;
  /** Dernier palier joué (1 à 3), celui du dernier code enregistré. */
  lastTier: number;
  /** Palier armé dans le menu avant le prochain run (1 à 3), préférence mémorisée distincte du dernier palier joué. */
  armedTier: number;
}

export function emptyRift(): RiftSave {
  return { best: {}, lastCode: '', lastTier: 1, armedTier: 1 };
}

/** Clé de sauvegarde d'une graine pour un palier donné. */
function riftKey(code: string, tier: number): string {
  const t = tier === 2 ? 2 : tier === 3 ? 3 : 1;
  return `${code}:${t}`;
}

/** Meilleur résultat d'une graine pour un palier (undefined si jamais joué). */
export function riftBestFor(save: RiftSave, code: string, tier: number): RiftRecord | undefined {
  return save.best[riftKey(code, tier)];
}

// Ordre du classement FAILLE : score décroissant, faille scellée d'abord, secteurs, puis temps croissant.
function compareRift(a: RiftRecord, b: RiftRecord): number {
  return (
    b.score - a.score ||
    Number(b.cleared) - Number(a.cleared) ||
    b.sectors - a.sectors ||
    a.time - b.time
  );
}

/** Graines classées (pour un palier précis si fourni) : la meilleure d'abord. */
export function riftRanked(save: RiftSave, tier?: number): RiftRecord[] {
  const list = Object.values(save.best);
  const filtered = tier === undefined ? list : list.filter((r) => r.tier === (tier === 2 ? 2 : tier === 3 ? 3 : 1));
  return filtered.sort(compareRift);
}

/** Enregistre un run de FAILLE : garde le meilleur score de la graine pour ce palier et compte les runs. */
export function recordRiftRun(
  save: RiftSave,
  rec: RiftRecord,
): { save: RiftSave; improved: boolean; rank: number; best: RiftRecord; tierCount: number } {
  const t = rec.tier === 2 ? 2 : rec.tier === 3 ? 3 : 1;
  const key = riftKey(rec.code, t);
  const prev = save.best[key];
  const better = !prev || compareRift(rec, prev) < 0;
  const entry: RiftRecord = better
    ? { ...rec, tier: t, runs: (prev?.runs ?? 0) + 1 }
    : { ...prev!, runs: (prev?.runs ?? 0) + 1 };
  const best = { ...save.best, [key]: entry };
  const next: RiftSave = {
    best,
    lastCode: rec.code,
    lastTier: t,
    armedTier: save.armedTier === 2 || save.armedTier === 3 ? save.armedTier : t,
  };
  const ranked = riftRanked(next, t);
  const idx = ranked.findIndex((r) => r.code === rec.code && r.tier === t);
  return {
    save: next,
    improved: better && rec.score > 0,
    rank: idx >= 0 ? idx + 1 : ranked.length,
    best: entry,
    tierCount: ranked.length,
  };
}

export function loadRift(): RiftSave {
  try {
    const raw = localStorage.getItem(RIFT_KEY);
    if (!raw) return emptyRift();
    const parsed = JSON.parse(raw) as Partial<RiftSave>;
    const best: Record<string, RiftRecord> = {};
    const src = parsed.best && typeof parsed.best === 'object' && !Array.isArray(parsed.best) ? parsed.best : {};
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const time = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, v) : 0);
    for (const [key, value] of Object.entries(src as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') continue;
      // Anciennes sauvegardes (clé = code seul) : le palier I est supposé.
      const m = /^([0-9A-Z]{6})(?::([123]))?$/.exec(key);
      if (!m) continue;
      const code = m[1]!;
      const r = value as Partial<RiftRecord>;
      const rawTier = m[2] ? Number(m[2]) : num(r.tier) || 1;
      const tier = rawTier === 2 ? 2 : rawTier === 3 ? 3 : 1;
      const rec: RiftRecord = {
        code,
        seed: num(r.seed),
        tier,
        score: num(r.score),
        sectors: Math.min(3, num(r.sectors)),
        boss: r.boss === true,
        cleared: r.cleared === true || r.boss === true,
        time: time(r.time),
        kills: num(r.kills),
        date: num(r.date),
        runs: Math.max(1, num(r.runs) || 1),
      };
      const k = riftKey(code, tier);
      const prev = best[k];
      if (!prev || compareRift(rec, prev) < 0) best[k] = rec;
    }
    const records = Object.values(best);
    const last = typeof parsed.lastCode === 'string' && records.some((r) => r.code === parsed.lastCode) ? parsed.lastCode : '';
    const lastTierRaw = num(parsed.lastTier);
    const lastTier = lastTierRaw === 2 || lastTierRaw === 3
      ? lastTierRaw
      : last === ''
        ? 1
        : best[riftKey(last, 1)]
          ? 1
          : records.find((r) => r.code === last)?.tier ?? 1;
    // Palier armé dans le menu : préférence distincte du dernier palier joué, mémorisée même sans aucun run.
    const armedRaw = num(parsed.armedTier);
    const armedTier = armedRaw === 2 || armedRaw === 3 ? armedRaw : 1;
    return { best, lastCode: last, lastTier, armedTier };
  } catch {
    return emptyRift();
  }
}

export function saveRift(save: RiftSave): void {
  try {
    localStorage.setItem(RIFT_KEY, JSON.stringify(save));
  } catch {
    // Stockage bloqué : le record reste en mémoire.
  }
}

// ------------------------------------------------------ ARÈNE PERSONNALISÉE
/** Meilleur résultat enregistré sur une arène (clé = code court de l'arène). */
export const ARENA_KEY = 'bloodisfuel.arena.v1';
export interface ArenaRecord {
  code: string;
  seed: number;
  score: number;
  /** Boss vaincus dans l'arène. */
  bosses: number;
  /** Nombre total de boss de l'arène (1 à 5). */
  total: number;
  /** Tous les boss de l'arène vaincus. */
  cleared: boolean;
  time: number;
  kills: number;
  date: number;
  /** Nombre de runs joués sur ce code. */
  runs: number;
  /** Multiplicateur des mutateurs de l'arène (1 = aucun). */
  mut: number;
}

export interface ArenaSave {
  /** Meilleur score par code d'arène. */
  best: Record<string, ArenaRecord>;
  /** Dernier code joué : proposé pour rejouer ou partager. */
  lastCode: string;
  /** Brouillon du générateur : graine, boss dans l'ordre et mutateurs. */
  draft: ArenaDraft;
}

export function emptyArena(): ArenaSave {
  return { best: {}, lastCode: '', draft: emptyArenaDraft() };
}

/** Meilleur résultat d'un code d'arène (undefined si jamais joué). */
export function arenaBestFor(save: ArenaSave, code: string): ArenaRecord | undefined {
  return save.best[code];
}

// Ordre du classement des arènes : score décroissant, arène scellée d'abord, boss vaincus, puis temps croissant.
function compareArena(a: ArenaRecord, b: ArenaRecord): number {
  return (
    b.score - a.score ||
    Number(b.cleared) - Number(a.cleared) ||
    b.bosses - a.bosses ||
    a.time - b.time
  );
}

/** Arènes classées d'une catégorie : sans mutateurs (mut <= 1) ou avec mutateurs (mut > 1). */
export function arenaRankedBy(save: ArenaSave, mutated: boolean): ArenaRecord[] {
  return Object.values(save.best)
    .filter((r) => (r.mut > 1) === mutated)
    .sort(compareArena);
}

/** Enregistre un run d'arène : garde le meilleur score du code et compte les runs. */
export function recordArenaRun(
  save: ArenaSave,
  rec: ArenaRecord,
): { save: ArenaSave; improved: boolean; rank: number; best: ArenaRecord; count: number } {
  const code = parseArenaCode(rec.code)?.code ?? rec.code;
  const prev = save.best[code];
  const clean: ArenaRecord = { ...rec, code };
  const better = !prev || compareArena(clean, prev) < 0;
  const entry: ArenaRecord = better
    ? { ...clean, runs: (prev?.runs ?? 0) + 1 }
    : { ...prev!, runs: (prev?.runs ?? 0) + 1 };
  const next: ArenaSave = {
    best: { ...save.best, [code]: entry },
    lastCode: code,
    draft: save.draft,
  };
  // Classement local séparé : sans mutateurs d'un côté, avec mutateurs de l'autre.
  const ranked = arenaRankedBy(next, clean.mut > 1);
  const idx = ranked.findIndex((r) => r.code === code);
  return { save: next, improved: better && rec.score > 0, rank: idx >= 0 ? idx + 1 : ranked.length, best: entry, count: ranked.length };
}

export function loadArena(): ArenaSave {
  try {
    const raw = localStorage.getItem(ARENA_KEY);
    if (!raw) return emptyArena();
    const parsed = JSON.parse(raw) as Partial<ArenaSave>;
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const time = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, v) : 0);
    const best: Record<string, ArenaRecord> = {};
    const src = parsed.best && typeof parsed.best === 'object' && !Array.isArray(parsed.best) ? parsed.best : {};
    for (const [key, value] of Object.entries(src as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') continue;
      const p = parseArenaCode(key);
      if (!p) continue;
      const r = value as Partial<ArenaRecord>;
      const mutRaw = typeof r.mut === 'number' && Number.isFinite(r.mut) && r.mut > 1 ? Math.round(r.mut * 100) / 100 : 1;
      const total = Math.max(1, Math.min(p.slots.length, num(r.total) || p.slots.length));
      const rec: ArenaRecord = {
        code: p.code,
        seed: num(r.seed),
        score: num(r.score),
        bosses: Math.min(total, num(r.bosses)),
        total,
        cleared: r.cleared === true,
        time: time(r.time),
        kills: num(r.kills),
        date: num(r.date),
        runs: Math.max(1, num(r.runs) || 1),
        mut: mutRaw,
      };
      const prev = best[p.code];
      if (!prev || compareArena(rec, prev) < 0) best[p.code] = rec;
    }
    const lastRaw = typeof parsed.lastCode === 'string' ? parseArenaCode(parsed.lastCode)?.code ?? '' : '';
    const lastCode = lastRaw && best[lastRaw] ? lastRaw : '';
    // Brouillon : relu s'il est valide, sinon trois boss aléatoires.
    const d = parsed.draft && typeof parsed.draft === 'object' ? (parsed.draft as Partial<ArenaDraft>) : null;
    const seedOk = d && typeof d.seed === 'number' && Number.isFinite(d.seed) && d.seed >= 0 ? Math.floor(d.seed) % 2 ** 30 : -1;
    const slots = d && Array.isArray(d.slots) ? sanitizeArenaSlots(d.slots) : [];
    const mutators = d && Array.isArray(d.mutators) ? sanitizeArenaMutators(d.mutators) : [];
    const draft: ArenaDraft = seedOk >= 0 && slots.length > 0 ? { seed: seedOk, slots, mutators } : emptyArenaDraft();
    return { best, lastCode, draft };
  } catch {
    return emptyArena();
  }
}

export function saveArena(save: ArenaSave): void {
  try {
    localStorage.setItem(ARENA_KEY, JSON.stringify(save));
  } catch {
    // Stockage bloqué : le record reste en mémoire.
  }
}

// ------------------------------------------------------ SANCTUAIRE
/** Sauvegarde locale du sanctuaire : éclats gagnés en jouant et améliorations permanentes. */
export const SANCTUARY_KEY = 'bloodisfuel.sanctuary.v1';

/** Relit la sauvegarde du sanctuaire (défensive : éclats et niveaux bornés). */
export function loadSanctuary(): SanctuarySave {
  try {
    const raw = localStorage.getItem(SANCTUARY_KEY);
    if (!raw) return emptySanctuary();
    const parsed = JSON.parse(raw) as Partial<SanctuarySave>;
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    const fresh = emptySanctuary();
    const src = parsed.levels && typeof parsed.levels === 'object' && !Array.isArray(parsed.levels) ? (parsed.levels as Record<string, unknown>) : {};
    for (const u of UPGRADES) {
      const v = src[u.id];
      fresh.levels[u.id] = Math.min(UPGRADE_CAP, typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    }
    const shards = num(parsed.shards);
    return { shards, earned: Math.max(num(parsed.earned), shards), levels: fresh.levels };
  } catch {
    return emptySanctuary();
  }
}

export function saveSanctuary(save: SanctuarySave): void {
  try {
    localStorage.setItem(SANCTUARY_KEY, JSON.stringify(save));
  } catch {
    // Stockage bloqué : les éclats restent en mémoire.
  }
}

// ------------------------------------------------------ MIROIR (fantômes du meilleur temps)
/** Fantômes encodés par catégorie de records (normal, NG+, mutateurs) et par niveau. */
export const GHOST_KEY = 'bloodisfuel.ghost.v1';
/** Préférences MIROIR : fantôme masqué (H) et duel contre le fantôme (pause), mémorisées séparément des records. */
export const MIRROR_KEY = 'bloodisfuel.mirror.v1';
export { CHRONO_KEY } from './chrono';

export interface GhostStore {
  normal: Record<string, string>;
  ngplus: Record<string, string>;
  mut: Record<string, string>;
}

export function emptyGhosts(): GhostStore {
  return { normal: {}, ngplus: {}, mut: {} };
}

function cleanGhostMap(src: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!src || typeof src !== 'object' || Array.isArray(src)) return out;
  for (const [key, value] of Object.entries(src as Record<string, unknown>)) {
    if (!/^\d+$/.test(key) || typeof value !== 'string' || !value.startsWith(GHOST_CODE_PREFIX)) continue;
    out[key] = value;
  }
  return out;
}

/** Relit les fantômes sauvegardés (défensif : seules les chaînes encodées par niveau sont gardées). */
export function loadGhosts(): GhostStore {
  try {
    const raw = localStorage.getItem(GHOST_KEY);
    if (!raw) return emptyGhosts();
    const parsed = JSON.parse(raw) as Partial<GhostStore>;
    return { normal: cleanGhostMap(parsed.normal), ngplus: cleanGhostMap(parsed.ngplus), mut: cleanGhostMap(parsed.mut) };
  } catch {
    return emptyGhosts();
  }
}

export function saveGhosts(store: GhostStore): boolean {
  try {
    localStorage.setItem(GHOST_KEY, JSON.stringify(store));
    return true;
  } catch {
    // Stockage plein ou bloqué : les fantômes restent en mémoire pour la session.
    return false;
  }
}

export interface MirrorPrefs {
  /** Fantôme masqué (bouton du HUD ou touche H). */
  hidden: boolean;
  /** Duel contre le fantôme (option de la pause) : le fantôme devient un rival visible. */
  duel: boolean;
}

/** Relit les préférences MIROIR ; les sauvegardes v1.14 sans `duel` restent valides. */
export function loadMirrorPrefs(): MirrorPrefs {
  try {
    const raw = localStorage.getItem(MIRROR_KEY);
    if (!raw) return { hidden: false, duel: false };
    const parsed = JSON.parse(raw) as { hidden?: unknown; duel?: unknown };
    return { hidden: parsed.hidden === true, duel: parsed.duel === true };
  } catch {
    return { hidden: false, duel: false };
  }
}

export function saveMirrorPrefs(prefs: MirrorPrefs): void {
  try {
    localStorage.setItem(MIRROR_KEY, JSON.stringify({ hidden: prefs.hidden === true, duel: prefs.duel === true }));
  } catch {
    // Stockage bloqué : la préférence reste en mémoire pour la session.
  }
}

// ------------------------------------------------------ CHRONOS (top 3 des temps par niveau)
/** Relit le tableau des records personnels (3 meilleurs temps par niveau et par catégorie). */
export function loadChronos(): ChronoStore {
  try {
    const raw = localStorage.getItem(CHRONO_KEY);
    if (!raw) return emptyChronos();
    return parseChronoStore(JSON.parse(raw) as unknown);
  } catch {
    return emptyChronos();
  }
}

export function saveChronos(store: ChronoStore): boolean {
  try {
    localStorage.setItem(CHRONO_KEY, JSON.stringify(store));
    return true;
  } catch {
    // Stockage plein ou bloqué : le tableau reste en mémoire pour la session.
    return false;
  }
}

// Efface les records de niveau (normaux, Nouveau Jeu + et mutateurs), le déblocage du Nouveau Jeu +, le Boss Rush, les épreuves, la FAILLE, l'arène personnalisée, le sanctuaire, les fantômes MIROIR et le carnet de chasse.
// Les mutateurs choisis sont une préférence de difficulté : ils restent mémorisés.
export function resetProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(NGPLUS_KEY);
    localStorage.removeItem(NGPROGRESS_KEY);
    localStorage.removeItem(MUTPROGRESS_KEY);
    localStorage.removeItem(RUSH_KEY);
    localStorage.removeItem(DAILY_KEY);
    localStorage.removeItem(TRIALS_KEY);
    localStorage.removeItem(SURVIVAL_KEY);
    localStorage.removeItem(SECRET_KEY);
    localStorage.removeItem(RIFT_KEY);
    localStorage.removeItem(ARENA_KEY);
    localStorage.removeItem(SANCTUARY_KEY); // sanctuaire : éclats et améliorations permanentes
    localStorage.removeItem(GHOST_KEY); // miroir : fantômes du meilleur temps
    localStorage.removeItem(CHRONO_KEY); // chronos : top 3 des temps par niveau et par catégorie
    localStorage.removeItem(HUNT_KEY);
  } catch {
    // Stockage bloqué : rien à effacer.
  }
}

// Enregistre un niveau terminé : garde la meilleure note et le meilleur temps.
// `save` choisit la carte de destination : saveProgress (records normaux), saveNgProgress (records NG+) ou saveMutProgress (records mutateurs).
export function recordProgress(
  progress: ProgressMap,
  level: number,
  grade: string,
  time: number,
  secretFound = false,
  save: (map: ProgressMap) => void = saveProgress,
): { map: ProgressMap; record: boolean; newSecret: boolean; bestTime: number; timeRecord: boolean } {
  const key = String(level);
  const prev = progress[key];
  const newSecret = secretFound && !prev?.secret;
  // Un nouveau record = meilleure note ou meilleur temps ; un premier crâne d'or est signalé à part.
  const record = !prev || gradeRank(grade) > gradeRank(prev.grade) || (gradeRank(grade) === gradeRank(prev.grade) && time < prev.time);
  let bestGrade = grade;
  let bestTime = time;
  if (prev) {
    if (gradeRank(prev.grade) > gradeRank(grade)) {
      bestGrade = prev.grade;
      bestTime = prev.time;
    } else if (gradeRank(prev.grade) === gradeRank(grade)) {
      bestTime = Math.min(prev.time, time);
    }
  }
  // Chrono du niveau : le meilleur temps est suivi séparément de la note (une meilleure note plus lente ne l'efface pas).
  const prevBestTime = prev ? (prev.bestTime && prev.bestTime > 0 ? Math.min(prev.time, prev.bestTime) : prev.time) : 0;
  const chronoBest = !prev ? time : Math.min(prevBestTime, time);
  const timeRecord = !prev || time < prevBestTime;
  const map: ProgressMap = {
    ...progress,
    [key]: {
      grade: bestGrade,
      time: bestTime,
      clears: (prev?.clears ?? 0) + 1,
      secret: Boolean(prev?.secret || secretFound),
      bestTime: chronoBest,
    },
  };
  save(map);
  return { map, record, newSecret, bestTime: chronoBest, timeRecord };
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSettings();
    return normalizeSettings(JSON.parse(raw) as unknown);
  } catch {
    return defaultSettings();
  }
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Stockage plein ou bloqué : le jeu continue avec les réglages en mémoire.
  }
}

export function resetSettings(): Settings {
  const fresh = defaultSettings();
  saveSettings(fresh);
  return fresh;
}

export function actionLabel(action: ActionName): string {
  const labels: Record<ActionName, string> = {
    forward: 'Avancer',
    back: 'Reculer',
    left: 'Gauche',
    right: 'Droite',
    jump: 'Saut / double saut',
    dash: 'Dash',
    slide: 'Glissade',
    slam: 'Ground slam',
    arm: 'Bras / parry',
    whiplash: 'Whiplash',
    variant: 'Mode de l’arme (ou rappuyer sur sa touche)',
    wheel: 'Afficher la roue d’armes (maintenir)',
    pause: 'Pause',
    stats: 'Statistiques',
  };
  return labels[action];
}

// Lettres dont la position physique diffère selon la disposition.
const LAYOUT_LETTERS: Record<Exclude<Layout, 'qwerty'>, Record<string, string>> = {
  azerty: {
    KeyQ: 'A',
    KeyW: 'Z',
    KeyA: 'Q',
    KeyZ: 'W',
  },
  qwertz: {
    KeyY: 'Z',
    KeyZ: 'Y',
  },
};

// Disposition à retenir après une touche remappée : un Y/Z inversé par rapport
// au code physique révèle un clavier QWERTZ resté sur le réglage QWERTY.
export function resolveRemapLayout(layout: Layout, code: string, key: string): Layout {
  if (layout !== 'qwerty' || key.length !== 1) return layout;
  const lower = key.toLowerCase();
  const qwertzSwap = (code === 'KeyY' && lower === 'z') || (code === 'KeyZ' && lower === 'y');
  return qwertzSwap ? 'qwertz' : layout;
}

// Nom lisible d'un code clavier pour le panneau de commandes.
export function keyLabel(code: string, layout: Layout = 'qwerty'): string {
  if (layout !== 'qwerty') {
    const layoutLetter = LAYOUT_LETTERS[layout][code];
    if (layoutLetter) return layoutLetter;
  }
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  const named: Record<string, string> = {
    Space: 'ESPACE',
    ShiftLeft: 'MAJ G',
    ShiftRight: 'MAJ D',
    ControlLeft: 'CTRL G',
    ControlRight: 'CTRL D',
    AltLeft: 'ALT G',
    Escape: 'ÉCHAP',
    Tab: 'TAB',
    ArrowUp: '↑',
    ArrowDown: '↓',
    ArrowLeft: '←',
    ArrowRight: '→',
    Semicolon: ';',
    KeyC: 'C',
  };
  return named[code] ?? code.toUpperCase();
}

// Libellé des quatre touches de déplacement, dans l’ordre WASD/ZQSD.
export function movementKeyLabel(bindings: Record<ActionName, string>, layout: Layout = 'qwerty'): string {
  return [bindings.forward, bindings.left, bindings.back, bindings.right]
    .map((code) => keyLabel(code, layout))
    .join(' ');
}

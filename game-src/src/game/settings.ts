// Réglages persistants du joueur (localStorage). Module partagé par le jeu et l'interface.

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

export function defaultSettings(layout: Layout = 'qwerty'): Settings {
  return {
    sensitivity: 1,
    volume: 0.8,
    musicVolume: 0.5,
    quality: 'medium',
    shake: 100,
    fov: 90,
    invertY: false,
    layout,
    showFps: false,
    bindings: { ...DEFAULT_BINDINGS },
  };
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
    src.quality === 'low' || src.quality === 'high' || src.quality === 'medium' ? src.quality : 'medium';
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
}

export type ProgressMap = Record<string, LevelRecord>;

export const PROGRESS_KEY = 'bloodisfuel.progress.v1';
export const NGPLUS_KEY = 'bloodisfuel.ngplus.v1';
/** Records du Nouveau Jeu +, séparés des records normaux. */
export const NGPROGRESS_KEY = 'bloodisfuel.progress.ngplus.v1';
/** Meilleur score du Boss Rush (mode après la fin). */
export const RUSH_KEY = 'bloodisfuel.bossrush.v1';

export interface RushBest {
  score: number;
  bosses: number;
  tier: number;
  time: number;
}

const EMPTY_RUSH: RushBest = { score: 0, bosses: 0, tier: 0, time: 0 };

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
      out[k] = {
        grade: rec.grade,
        time: Math.max(0, rec.time),
        clears: typeof rec.clears === 'number' && Number.isFinite(rec.clears) ? Math.max(1, Math.floor(rec.clears)) : 1,
        secret: rec.secret === true,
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

// Meilleur score du Boss Rush : une sauvegarde absente ou corrompue retombe sur zéro.
export function loadRushBest(): RushBest {
  try {
    const raw = localStorage.getItem(RUSH_KEY);
    if (!raw) return { ...EMPTY_RUSH };
    const p = JSON.parse(raw) as Partial<RushBest>;
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    return { score: num(p.score), bosses: num(p.bosses), tier: num(p.tier), time: typeof p.time === 'number' && Number.isFinite(p.time) ? Math.max(0, p.time) : 0 };
  } catch {
    return { ...EMPTY_RUSH };
  }
}

export function saveRushBest(best: RushBest): void {
  try {
    localStorage.setItem(RUSH_KEY, JSON.stringify(best));
  } catch {
    // Stockage bloqué : le record reste en mémoire.
  }
}

// Nouveau Jeu + : débloqué quand les 40 niveaux sont terminés, gardé d'une session à l'autre.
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

// Efface les records de niveau (normaux et Nouveau Jeu +), le déblocage du Nouveau Jeu + et le Boss Rush.
export function resetProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(NGPLUS_KEY);
    localStorage.removeItem(NGPROGRESS_KEY);
    localStorage.removeItem(RUSH_KEY);
  } catch {
    // Stockage bloqué : rien à effacer.
  }
}

// Enregistre un niveau terminé : garde la meilleure note et le meilleur temps.
// `save` choisit la carte de destination : saveProgress (records normaux) ou saveNgProgress (records NG+).
export function recordProgress(
  progress: ProgressMap,
  level: number,
  grade: string,
  time: number,
  secretFound = false,
  save: (map: ProgressMap) => void = saveProgress,
): { map: ProgressMap; record: boolean; newSecret: boolean } {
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
  const map: ProgressMap = {
    ...progress,
    [key]: { grade: bestGrade, time: bestTime, clears: (prev?.clears ?? 0) + 1, secret: Boolean(prev?.secret || secretFound) },
  };
  save(map);
  return { map, record, newSecret };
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

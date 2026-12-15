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
    variant: 'Variante d’arme',
    wheel: 'Roue d’armes (maintenir)',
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

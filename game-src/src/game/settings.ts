// Réglages persistants du joueur (localStorage). Module partagé par le jeu et l'interface.

export type Quality = 'low' | 'medium' | 'high';
export type Layout = 'azerty' | 'qwerty';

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

const AZERTY: Record<ActionName, string> = {
  forward: 'KeyZ',
  back: 'KeyS',
  left: 'KeyQ',
  right: 'KeyD',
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

const QWERTY: Record<ActionName, string> = {
  forward: 'KeyW',
  back: 'KeyS',
  left: 'KeyA',
  right: 'KeyD',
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

export function defaultSettings(layout: Layout = 'azerty'): Settings {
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
    bindings: layout === 'azerty' ? { ...AZERTY } : { ...QWERTY },
  };
}

function clampNum(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

// Fusion défensive : une sauvegarde ancienne ou corrompue ne doit jamais casser le jeu.
export function normalizeSettings(raw: unknown): Settings {
  const base = defaultSettings();
  if (!raw || typeof raw !== 'object') return base;
  const src = raw as Partial<Settings>;
  const layout: Layout = src.layout === 'qwerty' ? 'qwerty' : 'azerty';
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
  return {
    sensitivity: clampNum(src.sensitivity, 0.2, 3, 1),
    volume: clampNum(src.volume, 0, 1, 0.8),
    musicVolume: clampNum(src.musicVolume, 0, 1, 0.5),
    quality,
    shake: clampNum(src.shake, 0, 100, 100),
    fov: clampNum(src.fov, 70, 110, 90),
    invertY: src.invertY === true,
    layout,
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

// Nom lisible d'un code clavier pour le panneau de commandes.
export function keyLabel(code: string): string {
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

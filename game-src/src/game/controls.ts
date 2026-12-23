// Catalogue des commandes du jeu, lu par le guide. Module pur, sans three ni DOM.
// Les libellés, touches par défaut et réglages viennent de settings.ts ; les familles,
// modes et bras viennent du catalogue des armes.

import {
  LAYOUT_OPTIONS,
  QUALITY_OPTIONS,
  SETTINGS_SLIDERS,
  SETTING_LABELS,
  SHORTCUT_CODES,
  actionLabel,
  defaultSettings,
  keyLabel,
  movementKeyLabel,
  sliderValue,
  type ActionName,
  type SettingSliderDef,
} from './settings';
import { ARM_DIRECT_CODES, ARM_NEXT_CODE, ARMS, FAMILIES, WEAPONS } from './weapons/catalog';

export type ControlCategory = 'deplacement' | 'armes' | 'modes' | 'pause' | 'accessibilite';

export interface ControlCategoryDef {
  id: ControlCategory;
  label: string;
  note: string;
}

export const CONTROL_CATEGORIES: ControlCategoryDef[] = [
  { id: 'deplacement', label: 'DÉPLACEMENTS', note: 'BOUGER, VISER, SAUTER, DASHER' },
  { id: 'armes', label: 'ARMES', note: 'FAMILLES, BRAS, SOURIS' },
  { id: 'modes', label: 'MODES', note: 'CHANGER DE MODE OU DE BRAS' },
  { id: 'pause', label: 'PAUSE & RESET', note: 'PAUSE, STATS, MENU' },
  { id: 'accessibilite', label: 'ACCESSIBILITÉ', note: 'RÉGLAGES ET CONFORTS' },
];

export interface ControlEntry {
  id: string;
  category: ControlCategory;
  /** Touche ou geste affiché dans la pastille. */
  key: string;
  /** Précision de disposition (ex. ZQSD sur AZERTY). */
  keyAlt?: string;
  label: string;
  detail: string;
  /** Codes KeyboardEvent.code ou gestes souris qui cochent l'entrée en mode « je teste ». */
  inputs: string[];
  /** Codes dont le double appui coche l'entrée (raccourci « rappuyer sur la touche »). */
  doubleInputs?: string[];
}

const base = defaultSettings('qwerty');
const bindings = base.bindings;
const action = (name: ActionName): string => keyLabel(bindings[name], 'qwerty');
const fr = (value: number): string => String(Math.round(value * 1000) / 1000).replace('.', ',');
const unit = (value: number, suffix: string): string =>
  suffix === '%' ? `${fr(value)} %` : `${fr(value)}${suffix}`;
const sentence = (label: string): string => label.charAt(0) + label.slice(1).toLowerCase();

const familyKey = (id: string): string => FAMILIES.find((family) => family.id === id)?.key ?? '';
const tapKeysLabel = `${FAMILIES[0]!.key}–${FAMILIES[4]!.key} / ${familyKey('copper')} / ${familyKey('arc')} / ${familyKey('arms')} ×2`;

const sliderDef = (id: SettingSliderDef['id']): SettingSliderDef => {
  const def = SETTINGS_SLIDERS.find((slider) => slider.id === id);
  if (!def) throw new Error(`Curseur de réglage introuvable : ${id}`);
  return def;
};

/** Carte de réglage sans touche dédiée : se coche à la main une fois essayée en jeu. */
const settingEntry = (id: string, label: string, detail: string): ControlEntry => ({
  id,
  category: 'accessibilite',
  key: 'RÉGLAGES',
  label,
  detail,
  inputs: [],
});

/** Carte d'action du menu pause, sans touche dédiée. */
const menuEntry = (id: string, label: string, detail: string): ControlEntry => ({
  id,
  category: 'pause',
  key: 'MENU PAUSE',
  label,
  detail,
  inputs: [],
});

const familyEntries: ControlEntry[] = FAMILIES.map((family) => {
  const modes = WEAPONS.filter((weapon) => weapon.family === family.index).map((weapon) => weapon.name);
  if (family.id === 'arms') {
    return {
      id: 'family-arms',
      category: 'armes',
      key: family.key,
      label: family.name,
      detail: `Bras / poing. Rappuyer sur ${family.key} : bras suivant. Bras disponibles : ${ARMS.map((arm) => arm.name).join(' · ')}.`,
      inputs: [family.code],
    };
  }
  const intro =
    family.id === 'arc'
      ? 'Canon à éclairs.'
      : family.id === 'copper'
        ? 'Lance-cuivre du chapitre 7 (6e arme à feu). Verrouillé en campagne jusqu’à la salle cachée du 7-01 ; offert en Arène, Survie, FAILLE, Boss Rush, défi du jour et coop.'
        : `Famille ${family.index + 1}.`;
  return {
    id: `family-${family.id}`,
    category: 'armes',
    key: family.key,
    label: family.name,
    detail: `${intro} Modes : ${modes.join(' · ')}. Rappuyer sur ${family.key} : mode suivant.`,
    inputs: [family.code],
  };
});

const armEntries: ControlEntry[] = ARMS.map((arm, index) => {
  const code = ARM_DIRECT_CODES[index]!;
  return {
    id: `arm-${arm.slug}`,
    category: 'armes',
    key: code.slice(5),
    label: arm.name,
    detail: `Choix direct du bras. ${arm.desc}`,
    inputs: [code],
  };
});

export const ALL_CONTROLS: ControlEntry[] = [
  // ------------------------------------------------------------ DÉPLACEMENTS
  {
    id: 'move',
    category: 'deplacement',
    key: movementKeyLabel(bindings, 'qwerty'),
    keyAlt: 'ZQSD sur AZERTY',
    label: 'Se déplacer',
    detail:
      'Avancer, reculer, gauche, droite. Même position physique sur QWERTY/QWERTZ (WASD) et AZERTY (ZQSD) ; la disposition clavier règle les libellés et remet ces quatre touches.',
    inputs: [bindings.forward, bindings.back, bindings.left, bindings.right],
  },
  {
    id: 'aim',
    category: 'deplacement',
    key: 'SOURIS',
    label: 'Viser',
    detail: 'Viser à la souris. En jeu, la souris est verrouillée : Échap ou REPRENDRE la libère.',
    inputs: ['MouseMove'],
  },
  {
    id: 'jump',
    category: 'deplacement',
    key: action('jump'),
    label: actionLabel('jump'),
    detail: 'Sauter, puis resauter en l’air pour le double saut. Contre un mur, le saut mural relance V1.',
    inputs: [bindings.jump],
  },
  {
    id: 'dash',
    category: 'deplacement',
    key: action('dash'),
    label: actionLabel('dash'),
    detail: 'Dash court avec une brève invincibilité ; les charges se rechargent seules.',
    inputs: [bindings.dash],
  },
  {
    id: 'slide',
    category: 'deplacement',
    key: action('slide'),
    label: actionLabel('slide'),
    detail: 'Glissade au sol : plus bas, plus vite, passe sous certains projectiles.',
    inputs: [bindings.slide],
  },
  {
    id: 'slam',
    category: 'deplacement',
    key: action('slam'),
    label: actionLabel('slam'),
    detail: 'En l’air uniquement : chute verticale qui explose à l’impact et repousse les ennemis.',
    inputs: [bindings.slam],
  },
  {
    id: 'arm',
    category: 'deplacement',
    key: action('arm'),
    label: actionLabel('arm'),
    detail:
      'Frappe avec le bras équipé. Bien timing = parade : renvoie les projectiles et les attaques au contact.',
    inputs: [bindings.arm],
  },
  {
    id: 'whiplash',
    category: 'deplacement',
    key: action('whiplash'),
    label: actionLabel('whiplash'),
    detail:
      'Grappin dédié : attire un ennemi léger ou tire V1 vers un point d’accroche. Déclenche le bras Whiplash même s’il n’est pas équipé.',
    inputs: [bindings.whiplash],
  },

  // ------------------------------------------------------------------ ARMES
  ...familyEntries,
  ...armEntries,
  {
    id: 'fire',
    category: 'armes',
    key: 'CLIC GAUCHE',
    label: 'Tir / coup de poing',
    detail:
      'Tire avec l’arme équipée ; en famille BRAS, frappe au corps à corps (maintenir répète les coups).',
    inputs: ['Mouse0'],
  },
  {
    id: 'alt-fire',
    category: 'armes',
    key: 'CLIC DROIT',
    label: 'Tir alternatif',
    detail:
      'Déclenche le mode alternatif de l’arme (ou du bras) ; maintenir pour le laser continu du Jackhammer.',
    inputs: ['Mouse2'],
  },
  {
    id: 'mouse-wheel',
    category: 'armes',
    key: 'MOLETTE',
    label: 'Changer d’arme',
    detail: 'Fait défiler les familles d’armes. Roue maintenue avec V : parcourt la roue d’armes.',
    inputs: ['Wheel'],
  },

  // ------------------------------------------------------------------ MODES
  {
    id: 'variant',
    category: 'modes',
    key: action('variant'),
    label: 'Mode suivant',
    detail:
      'Passe au mode suivant de la famille équipée. Raccourci équivalent : rappuyer sur la touche de l’arme tenue (1–5, 6, 0 ou B).',
    inputs: [bindings.variant],
  },
  {
    id: 'variant-tap',
    category: 'modes',
    key: tapKeysLabel,
    label: 'Mode suivant (raccourci)',
    detail: 'Rappuyer sur la touche de la famille déjà équipée passe au mode suivant.',
    inputs: [],
    doubleInputs: FAMILIES.map((family) => family.code),
  },
  {
    id: 'wheel',
    category: 'modes',
    key: `${action('wheel')} MAINT.`,
    label: actionLabel('wheel'),
    detail:
      'Maintenir V affiche la roue d’armes ; la molette change alors de famille et relâcher referme la roue.',
    inputs: [bindings.wheel],
  },
  {
    id: 'arm-next',
    category: 'modes',
    key: ARM_NEXT_CODE.slice(3),
    label: 'Bras suivant',
    detail: `Fait défiler les bras : ${ARMS.map((arm) => arm.name).join(' → ')}.`,
    inputs: [ARM_NEXT_CODE],
  },

  // ----------------------------------------------------------- PAUSE & RESET
  {
    id: 'pause',
    category: 'pause',
    key: action('pause'),
    label: actionLabel('pause'),
    detail:
      'En pause : reprend et reverrouille la souris. En jeu : libère la souris, ce qui met la pause automatiquement.',
    inputs: [bindings.pause],
  },
  {
    id: 'pause-p',
    category: 'pause',
    key: keyLabel(SHORTCUT_CODES.pause, 'qwerty'),
    label: 'Pause (raccourci)',
    detail: 'Met la partie en pause pendant un niveau, en plus d’Échap.',
    inputs: [SHORTCUT_CODES.pause],
  },
  {
    id: 'stats',
    category: 'pause',
    key: action('stats'),
    label: actionLabel('stats'),
    detail:
      'En jeu : met en pause et ouvre l’onglet STATISTIQUES. En pause : reprend la partie.',
    inputs: [bindings.stats],
  },
  menuEntry(
    'menu-remap',
    'Remapper les touches',
    'Onglet COMMANDES du menu pause : les 14 actions remappables (avancer, reculer, gauche, droite, saut, dash, glissade, ground slam, bras, whiplash, mode, roue, pause, statistiques) se réassignent en cliquant sur une action puis en appuyant sur la nouvelle touche.',
  ),
  menuEntry(
    'menu-fullscreen',
    'Plein écran',
    'Bouton PLEIN ÉCRAN du menu pause (ou QUITTER LE PLEIN ÉCRAN).',
  ),
  menuEntry(
    'menu-restart',
    'Recommencer le niveau',
    'Bouton RECOMMENCER LE NIVEAU du menu pause : relance le niveau en cours (absent en salle d’entraînement).',
  ),
  menuEntry(
    'menu-reset',
    'Réinitialiser la sauvegarde',
    'Bouton RÉINITIALISER LA SAUVEGARDE : efface les réglages et les records de niveau, jamais une partie en cours.',
  ),
  menuEntry(
    'menu-quit',
    'Quitter vers le site',
    'Bouton QUITTER VERS LE SITE : referme le jeu et revient au guide.',
  ),

  // ----------------------------------------------------------- ACCESSIBILITÉ
  {
    id: 'fps',
    category: 'accessibilite',
    key: keyLabel(SHORTCUT_CODES.fps, 'qwerty'),
    label: 'Compteur FPS',
    detail: `Affiche ou masque le compteur de FPS (même réglage que ${SETTING_LABELS.showFps} dans RÉGLAGES).`,
    inputs: [SHORTCUT_CODES.fps],
  },
  settingEntry(
    'reduced-motion',
    'Mouvements réduits',
    `Réglage « ${SETTING_LABELS.reducedMotion} » : coupe les secousses caméra et les animations d’interface ; suit aussi le réglage système.`,
  ),
  settingEntry(
    'shake',
    sentence(sliderDef('shake').label),
    (() => {
      const def = sliderDef('shake');
      return `Curseur de ${unit(def.min, def.suffix)} à ${unit(def.max, def.suffix)} (défaut ${unit(sliderValue(base, def), def.suffix)}).`;
    })(),
  ),
  settingEntry(
    'fov',
    sentence(sliderDef('fov').label),
    (() => {
      const def = sliderDef('fov');
      return `Curseur de ${unit(def.min, def.suffix)} à ${unit(def.max, def.suffix)} (défaut ${unit(sliderValue(base, def), def.suffix)}).`;
    })(),
  ),
  settingEntry(
    'invert-y',
    'Inverser l’axe Y',
    'Case à cocher : inverse le mouvement vertical de la souris (désactivé par défaut).',
  ),
  settingEntry(
    'layout',
    sentence(SETTING_LABELS.layout),
    `${LAYOUT_OPTIONS.map((option) => option.label).join(', ')} : règle les libellés (dont Y et Z sur QWERTZ) et remet les quatre touches de déplacement.`,
  ),
  settingEntry(
    'sensitivity',
    sentence(sliderDef('sensitivity').label),
    (() => {
      const def = sliderDef('sensitivity');
      return `Curseur de ${unit(def.min, def.suffix)} à ${unit(def.max, def.suffix)} (défaut ${unit(sliderValue(base, def), def.suffix)}).`;
    })(),
  ),
  settingEntry(
    'volume',
    sentence(sliderDef('volume').label),
    (() => {
      const def = sliderDef('volume');
      return `Curseur de ${unit(def.min, def.suffix)} à ${unit(def.max, def.suffix)} (défaut ${unit(sliderValue(base, def), def.suffix)}).`;
    })(),
  ),
  settingEntry(
    'music',
    sentence(sliderDef('musicVolume').label),
    (() => {
      const def = sliderDef('musicVolume');
      return `Curseur de ${unit(def.min, def.suffix)} à ${unit(def.max, def.suffix)} (défaut ${unit(sliderValue(base, def), def.suffix)}).`;
    })(),
  ),
  settingEntry(
    'quality',
    sentence(SETTING_LABELS.quality),
    `${QUALITY_OPTIONS.map((option) => option.label).join(', ')} (défaut : ${
      QUALITY_OPTIONS.find((option) => option.value === base.quality)?.label ?? base.quality
    }). Qualité basse = résolution interne réduite pour les machines modestes.`,
  ),
];

export const CONTROL_COUNT = ALL_CONTROLS.length;
export const CONTROL_IDS: string[] = ALL_CONTROLS.map((entry) => entry.id);

/** Entrées cochées par un appui simple (code clavier ou geste souris). */
export function controlsForInput(token: string): string[] {
  return ALL_CONTROLS.filter((entry) => entry.inputs.includes(token)).map((entry) => entry.id);
}

/** Entrées cochées par un double appui rapide sur une même touche. */
export function controlsForDoubleInput(code: string): string[] {
  return ALL_CONTROLS.filter((entry) => entry.doubleInputs?.includes(code)).map((entry) => entry.id);
}

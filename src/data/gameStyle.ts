// Données de la jauge de STYLE lues dans game-src/src/game/style/style.ts et
// game-src/src/game/game.ts. Les paliers, noms de rang, plafond et taux de
// décroissance sont mesurés en exécutant la vraie classe StyleSystem.

import { STYLE_NAMES, STYLE_THRESHOLDS, StyleSystem } from '../../game-src/src/game/style/style';

/** Plafond réel de points : mesuré en poussant un StyleSystem neuf à son maximum. */
export const STYLE_POINT_CAP = (() => {
  const probe = new StyleSystem();
  probe.add(1e9);
  return probe.points;
})();

/** Délai d'inactivité avant la décroissance (style.ts, update : `this.idle > 2.4`). */
export const STYLE_DECAY_DELAY = 2.4;

export interface StyleTier {
  index: number;
  name: string;
  /** Premier nombre de points où le StyleSystem réel renvoie ce rang. */
  min: number;
  /** Premier point du rang suivant, ou null pour ULTRAKILL. */
  next: number | null;
  /** Points perdus par seconde après le délai d'inactivité (formule de style.ts). */
  decayRate: number;
}

/** Taux de décroissance mesuré sur le vrai StyleSystem : on laisse l'inactivité dépasser 2,4 s puis on mesure 1 s. */
function probeDecayRate(points: number): number {
  const probe = new StyleSystem();
  probe.add(points);
  probe.update(STYLE_DECAY_DELAY);
  probe.update(0.05);
  const before = probe.points;
  probe.update(1);
  return Math.round(before - probe.points);
}

function probeTiers(): StyleTier[] {
  const probe = new StyleSystem();
  const firstPoints: number[] = [];
  for (let points = 0; points <= STYLE_POINT_CAP; points++) {
    probe.points = points;
    const index = probe.rankIndex;
    if (firstPoints[index] === undefined) firstPoints[index] = points;
  }
  return STYLE_NAMES.map((name, index) => {
    const min = firstPoints[index] ?? 0;
    const next = index + 1 < STYLE_NAMES.length ? firstPoints[index + 1] ?? null : null;
    return {
      index,
      name,
      min,
      next,
      decayRate: probeDecayRate(Math.min(STYLE_POINT_CAP - 50, min + 50)),
    };
  });
}

/** Les 8 rangs dans l'ordre du jeu, avec leurs seuils effectifs et leur décroissance. */
export const STYLE_TIERS: StyleTier[] = probeTiers();

/** Table source brute, affichée pour transparence à côté des seuils effectifs mesurés. */
export const STYLE_RAW_THRESHOLDS: readonly number[] = [...STYLE_THRESHOLDS];

export type StyleActionGroup = 'kill' | 'survie' | 'boss' | 'exploration';

export const STYLE_ACTION_GROUPS: { id: StyleActionGroup; label: string; note: string }[] = [
  {
    id: 'kill',
    label: 'KILL ET BONUS DE KILL',
    note: 'Gain total du kill, doublé par la frénésie de sang (12 s, toutes les 52 à 68 s de jeu).',
  },
  {
    id: 'survie',
    label: 'SURVIE ET SANG',
    note: 'Soins, sang au sol et bonus de sang.',
  },
  {
    id: 'boss',
    label: 'BOSS, VAGUES ET ARÈNES',
    note: 'Récompenses de fin de combat et de progression.',
  },
  {
    id: 'exploration',
    label: 'EXPLORATION ET SECRETS',
    note: 'Crânes, énigmes et fin de niveau.',
  },
];

export interface StyleAction {
  id: string;
  label: string;
  points: number;
  detail: string;
  group: StyleActionGroup;
}

/** Chaque gain réel de style lu dans game.ts (les bonus de kill sont agrégés dans styleGain), avec son montant exact. */
export const STYLE_ACTIONS: StyleAction[] = [
  { id: 'kill', label: 'KILL', points: 30, group: 'kill', detail: 'Chaque ennemi tué (base avant bonus).' },
  { id: 'headshot', label: 'TIR À LA TÊTE', points: 20, group: 'kill', detail: 'Kill avec un tir à la tête.' },
  { id: 'airshot', label: 'AIRSHOT', points: 20, group: 'kill', detail: 'Kill pendant que le joueur est en l’air.' },
  { id: 'slideshot', label: 'SLIDESHOT', points: 20, group: 'kill', detail: 'Kill pendant une glissade.' },
  { id: 'dashshot', label: 'DASHSHOT', points: 20, group: 'kill', detail: 'Kill moins de 0,9 s après un dash.' },
  { id: 'reflect', label: 'REFLECT', points: 40, group: 'kill', detail: 'Kill par renvoi de projectile.' },
  { id: 'environment', label: 'ENVIRONNEMENT', points: 30, group: 'kill', detail: 'Kill par l’environnement.' },
  { id: 'multikill', label: 'MULTIKILL', points: 40, group: 'kill', detail: '2e kill et suivants à moins de 0,6 s d’intervalle.' },
  { id: 'elite', label: 'ÉLITE', points: 60, group: 'kill', detail: 'Kill d’un ennemi élite.' },
  { id: 'blood-fuel', label: 'BLOOD FUEL', points: 10, group: 'survie', detail: 'Soin au sang supérieur à 3 PV en tuant un ennemi.' },
  { id: 'clutch', label: 'CLUTCH', points: 25, group: 'survie', detail: 'Le joueur reste à 8 PV ou moins après un kill.' },
  { id: 'heal', label: 'SOIN', points: 10, group: 'survie', detail: 'Tout soin effectif d’au moins 4 PV (checkpoint, boss, etc.).' },
  { id: 'blood-pool', label: 'SANG AU SOL', points: 6, group: 'survie', detail: 'Toutes les 1,1 s passées dans une flaque de sang.' },
  { id: 'boss-enrage', label: 'DERNIER SOUFFLE', points: 40, group: 'boss', detail: 'Le boss s’enrage sous 20 % de PV en phase 2 (55 % avec le mutateur boss enragés).' },
  { id: 'boss-special', label: 'MOTIF DE PHASE 2', points: 25, group: 'boss', detail: 'Déclenchement du motif spécial propre à l’archétype du boss.' },
  { id: 'boss-level', label: 'BOSS DE NIVEAU', points: 300, group: 'boss', detail: 'Boss d’un niveau tué (y compris le boss secret).' },
  { id: 'boss-rush', label: 'BOSS DE BOSS RUSH / DÉFI DU JOUR', points: 250, group: 'boss', detail: 'Chaque boss vaincu en Boss Rush ou dans le défi du jour.' },
  { id: 'boss-rift', label: 'BOSS DE FAILLE', points: 300, group: 'boss', detail: 'Boss de la graine vaincu : la faille est scellée.' },
  { id: 'boss-arena', label: 'BOSS D’ARÈNE', points: 250, group: 'boss', detail: 'Chaque boss vaincu dans une arène personnalisée.' },
  { id: 'survival-wave', label: 'VAGUE DE SURVIE', points: 80, group: 'boss', detail: 'Vague nettoyée en Survie.' },
  { id: 'arena-cleared', label: 'ARÈNE NETTOYÉE', points: 60, group: 'boss', detail: 'Toutes les vagues d’une arène de niveau nettoyées.' },
  { id: 'secret', label: 'SECRET — REGISTRE DE LA MINE', points: 80, group: 'exploration', detail: 'Secret trouvé (hors Boss Rush).' },
  { id: 'golden-skull', label: 'CRÂNE D’OR', points: 90, group: 'exploration', detail: 'Crâne d’or ramassé sur une plateforme secrète (hors Boss Rush).' },
  { id: 'golden-hunter', label: 'CHASSEUR D’OR', points: 120, group: 'exploration', detail: 'Dernier crâne d’or de la chasse complète, en plus des 90.' },
  { id: 'golden-seal', label: 'SCEAU OU CAISSE DORÉE', points: 15, group: 'exploration', detail: 'Chaque sceau doré touché ou tir sur la caisse dorée.' },
  { id: 'golden-unlock', label: 'CAGE OU CAISSE OUVERTE', points: 30, group: 'exploration', detail: 'Cage dorée ouverte ou caisse dorée brisée.' },
  { id: 'puzzle', label: 'ÉNIGME RÉSOLUE', points: 120, group: 'exploration', detail: 'Interrupteurs de l’énigme activés : un boss s’éveille.' },
  { id: 'level-complete', label: 'NIVEAU TERMINÉ', points: 200, group: 'exploration', detail: 'Fin d’un niveau (hors Boss Rush).' },
];

/** Popups affichés par weapons.ts via hud.stylePopup() sans appel à StyleSystem.add(). */
export const STYLE_POPUP_ONLY: { label: string; points: string }[] = [
  { label: 'RICOCHET', points: '+20 × chaîne' },
  { label: 'PUMP CHARGE JUMP', points: '+15' },
  { label: 'CHAÎNE ÉLECTRIQUE', points: '+25' },
  { label: 'AIMANT', points: '+15' },
  { label: 'EXPLOSION MULTIPLE', points: '+30 × impacts' },
  { label: 'PARRY / PARRY + REFLECT', points: '+45' },
  { label: 'KNUCKLEBLASTER', points: '+15' },
  { label: 'BOULE DE FEU', points: '+40' },
];

export const STYLE_RULES = {
  add: 'add(points) ajoute les points, plafonne à 2 200, remet le délai d’inactivité à zéro, relance le combo (4 s) et incrémente le compteur de combo.',
  decay: 'Après 2,4 s sans action, update(dt) retire 26 + rang × 34 points par seconde. Le rang ne modifie jamais les dégâts : il pilote le HUD, le son et les 4 couches musicales (intensité = rang / 7).',
  combo: 'Le combo retombe à zéro après 4 s sans action. Un kill au-dessus de 1 500 points rappelle add(0) pour relancer le délai d’inactivité.',
  damage: 'Dégât encaissé : les points sont multipliés par 0,72 et le combo est remis à zéro.',
  death: 'Mort du joueur : les points sont multipliés par 0,4.',
  thresholdsNote:
    'Seuils mesurés en balayant le vrai StyleSystem : CHAOTIC commence à 300 points. La table source STYLE_THRESHOLDS commence par 200, mais rankIndex reste à 0 (DESTRUCTIVE) tant que les points sont inférieurs à 300.',
};

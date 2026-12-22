// Données de la jauge de STYLE : rangs, seuils, règles et liste des gains sont lus
// directement dans le module pur partagé game-src/src/game/style/styleData.ts (le même
// que celui importé par le jeu : StyleSystem, game.ts et weapons.ts). Rien n'est recopié ici.
// Seuls les seuils effectifs et la décroissance sont mesurés en exécutant le vrai StyleSystem.

import { STYLE_NAMES, STYLE_THRESHOLDS, StyleSystem } from '../../game-src/src/game/style/style';
import {
  STYLE_GAINS,
  STYLE_GROUPS,
  STYLE_RULE_DATA,
  STYLE_RULES,
  type StyleGainDef,
  type StyleGainGroup,
  type StyleGroupDef,
} from '../../game-src/src/game/style/styleData';

export { STYLE_GAINS, STYLE_GROUPS, STYLE_RULES } from '../../game-src/src/game/style/styleData';
export type { StyleGainDef, StyleGainGroup, StyleGroupDef } from '../../game-src/src/game/style/styleData';

/** Alias historiques utilisés par l'aperçu animé et la recherche. */
export const STYLE_ACTION_GROUPS: StyleGroupDef[] = STYLE_GROUPS;
export const STYLE_ACTIONS: StyleGainDef[] = STYLE_GAINS;
export type StyleActionGroup = StyleGainGroup;
export type StyleAction = StyleGainDef;

/** Plafond réel de points : mesuré en poussant un StyleSystem neuf à son maximum. */
export const STYLE_POINT_CAP = (() => {
  const probe = new StyleSystem();
  probe.add(1e9);
  return probe.points;
})();

/** Délai d'inactivité avant la décroissance, lu dans le module partagé. */
export const STYLE_DECAY_DELAY = STYLE_RULE_DATA.decayDelay;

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

/** Taux de décroissance mesuré sur le vrai StyleSystem : on laisse l'inactivité dépasser le délai puis on mesure 1 s. */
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

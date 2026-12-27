// VAGUE 61 — raccourci lisible de la v1.48 : les deux captures réelles du build
// v1.48.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src :
// enemyRoster.ts, enemies.ts, level/level.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V148_CAPTURE_IDS = ['v148-coulee', 'v148-prieure'] as const;

export const V148_SHOTS = V148_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.48 introuvable : ${id}`);
  return capture;
});

export const V148_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'QUATRE NOUVELLES ESPÈCES (56 → 60 AU ROSTER)',
    text: 'enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts — une espèce par chapitre 5, 6 et 7, plus une quatrième répartie sur les trois. LA PRIEURE (chapitre 5, 34 PV, 2,9 m/s) : elle ne frappe jamais ; toutes les 3,2 à 3,8 s, elle arme 0,9 s (cercle doré) puis soigne 12 PV jusqu’à deux alliés dans 9 m, sans se soigner elle-même. LE VOLANT (chapitre 6, 62 PV, 1,4 m/s) : il arme 0,9 s (rayon turquoise de 14 m, direction verrouillée), puis son rayon fait un tour complet en 1,2 s — 12 dégâts et une poussée, une seule fois par tour ; le moyeu est sûr sous 1,3 m. LE SCELLEUR (chapitre 7, 42 PV, 3,2 m/s) : il arme 0,7 s puis pose un sceau de 1,0 m de rayon sous les pieds du joueur ; rester dedans 1,5 s l’efface, en sortir le fait éclater (12 dégâts). LA COULÉE (chapitres 5 à 7, 70 PV, 2,0 m/s) : limace de métal qui laisse une traînée de cuivre fondu (3,2 s au sol, 4 dégâts toutes les 0,6 s) et s’écrase sous 2,0 m (0,55 s de télégraphe, 9 dégâts dans 2,2 m). 60 espèces au total ; chaque télégraphe dure au moins 0,55 s.',
  },
  {
    num: '02',
    title: 'PLACEMENT EN DUR, POOLS ET SURVIE',
    text: 'level/level.ts : LA PRIEURE en 5-02, 5-03, 5-06 et 5-07 ; LE VOLANT en 6-02, 6-04, 6-05 et 6-08 ; LE SCELLEUR en 7-02, 7-04, 7-07 et 7-08 ; LA COULÉE en 5-04, 6-06, 7-01 et 7-09. Aucun niveau à gardien de salle (5-05, 5-09, 6-03, 6-07, 6-09, 7-03, 7-06) ni niveau de fin de chapitre n’est touché. Chaque niveau porte un SECOND emplacement imposé : même effectif, un emplacement existant change de type, les placements v1.46 et v1.47 sont conservés. Pools dès le 2e palier (paliers 2 à 5) : LA PRIEURE dans le chapitre 5, LE VOLANT dans le chapitre 6, LE SCELLEUR dans le chapitre 7, LA COULÉE dans les trois à partir du 3e palier ; Survie : LA COULÉE à la vague 12, LA PRIEURE et LE VOLANT à la vague 14, LE SCELLEUR à la vague 16 ; carnet de chasse et musée relus dans enemyRoster.ts (60 espèces).',
  },
  {
    num: '03',
    title: 'TÉLÉGRAPHES AU SOL, HÔTE ET INVITÉ',
    text: 'enemies.ts (groundRings) : LA PRIEURE — cercle doré qui grandit autour d’elle pendant 0,9 s ; LE VOLANT — quatre cercles turquoise le long du rayon armé puis en rotation (la direction tourne à chaque image) plus le moyeu sûr de 1,3 m ; LE SCELLEUR — cercle doré de 1,0 m à l’endroit du sceau pendant 1,5 s ; LA COULÉE — un cercle orange de 0,85 m par tache de métal fondu, et le cercle rouge de 2,2 m de son écrasement (0,55 s). Ces anneaux passent par le même canal que les autres télégraphes (tg du snapshot coop) : l’invité les voit comme l’hôte. Coop UMK-XXXX, direct, rien d’enregistré : inchangé.',
  },
  {
    num: '04',
    title: 'ÉQUILIBRAGE : AUCUN CHIFFRE EXISTANT TOUCHÉ',
    text: 'PV, dégâts, seuils, cadence et vitesse des 56 espèces déjà présentes, des 70 boss de niveau et des 13 gardiens de salle restent ceux de la v1.47.0. Les seuls chiffres neufs sont ceux des quatre espèces ajoutées et de leurs attaques. 83 boss (70 de niveau + 13 gardiens), 13 gardiens de salle, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes, 70 niveaux, 7 chapitres, version 1.48.0.',
  },
];

// Chiffres de trame relevés sur le build v1.48.0 en 6-06 HAUTE, même protocole que la v1.47.
export const V148_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '19,9 ms',
  p95: '24,7 ms de p95',
  calls: '247 appels',
  tris: '106 578 triangles',
  programs: '73 programmes',
  before:
    'v1.47 lot 4 (vague 60) : 8,3 ms / 12,6 ms · 93 appels · 80 916 triangles · 56 programmes ; v1.46 (vague 58) : 10,7 ms / 23,7 ms · 293 appels · 93 486 triangles · 54 programmes',
  machine: 'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 9 ennemis vivants, 1 passe',
};

// VAGUE 64 — raccourci lisible de la v1.51 : la capture réelle du build v1.51.0
// (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src : enemyRoster.ts,
// enemies.ts, level/level.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V151_CAPTURE_IDS = ['v151-fosses'] as const;

export const V151_SHOTS = V151_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.51 introuvable : ${id}`);
  return capture;
});

export const V151_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'QUATRE NOUVELLES ESPÈCES (60 → 64 AU ROSTER)',
    text: 'enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts — une espèce par chapitre 4, 5, 6 et 7. LE RÉPÉTEUR (chapitre 4, 30 PV, 3,6 m/s) : il garde 8 à 14 m, télégraphie 0,8 s (cercle violet de 2,0 m de rayon qui marque la position que le joueur occupait il y a 1,2 s), puis une orbe en cloche tombe là 0,95 s plus tard : 12 dégâts dans 2,0 m, non parable. Il diffère du JETEUR, qui verrouille la position actuelle du joueur. LE PERFORATEUR (chapitre 5, 30 PV, 3,2 m/s) : il garde 9 à 15 m et n’a pas besoin de ligne de vue, télégraphie 0,75 s (cercle ivoire à ses pieds), puis lance une orbe lente non parable (10 dégâts, 12 m/s, 1,85 s de vol, 22 m) qui traverse murs, piliers et couverts sans s’arrêter. Il diffère du REMPART et de la LUCARNE, dont l’orbe est arrêté par le décor ou sort d’une ouverture. L’ACCUMULATEUR (chapitre 6, 34 PV, 3,4 m/s) : il garde 9 à 15 m, télégraphie 0,75 s (cercle ambre à ses pieds, d’autant plus grand que sa salve est forte), puis tire une salve d’orbes parables (6 dégâts chacune, 17 m/s, une toutes les 0,14 s) : 1 orbe au premier tir, puis 2, 3, 4 et 5 au plus, et le compte ne redescend jamais. Il diffère du RAFALE, qui tire toujours trois orbes. LE GRAVEUR (chapitre 7, 36 PV, 3,0 m/s) : il garde 8 à 14 m, télégraphie 0,9 s en gravant au sol une croix de cuivre centrée sur la position verrouillée du joueur (deux traits perpendiculaires de 9 m, 1,8 m de large, dessinés par neuf cercles), puis les traits éclatent : 12 dégâts si le joueur reste sur l’un d’eux, non parable. Il diffère du PENDU et du JETEUR, qui frappent un cercle, pas une croix. 64 espèces au total.',
  },
  {
    num: '02',
    title: 'PLACEMENT EN DUR, POOLS ET SURVIE',
    text: 'level/level.ts : LE RÉPÉTEUR en 4-02, 4-04, 4-07 et 4-09 ; LE PERFORATEUR en 5-02, 5-04, 5-06 et 5-08 ; L’ACCUMULATEUR en 6-02, 6-04, 6-05 et 6-08 ; LE GRAVEUR en 7-04, 7-05, 7-07 et 7-09. Aucun niveau à gardien de salle (4-05, 4-08, 5-05, 5-09, 6-03, 6-07, 6-09, 7-03, 7-06) ni niveau de fin de chapitre (4-10, 5-10, 6-10, 7-10) n’est touché ; la 6-06 (55) ne reçoit aucune espèce v1.51 imposée. Chaque niveau porte un TROISIÈME emplacement imposé (même effectif : un emplacement existant change de type ; les placements v1.46, v1.47 et v1.48 sont conservés). Pools : l’espèce neuve de chaque chapitre entre dans le pool de son chapitre aux paliers 2 à 5 (stage 1 à 4 ; dès le 4e niveau : 4-04, 5-04, 6-04, 7-04), comme les espèces v1.48 ; conséquence en 6-06 : un emplacement tiré au sort change de type (GUETTEUR → BOURRON), sans aucune des quatre espèces neuves. Survie : LE RÉPÉTEUR à la vague 12, LE PERFORATEUR et L’ACCUMULATEUR à la vague 14, LE GRAVEUR à la vague 16 ; carnet de chasse et musée relus dans enemyRoster.ts (64 espèces).',
  },
  {
    num: '03',
    title: 'TÉLÉGRAPHES AU SOL, HÔTE ET INVITÉ',
    text: 'enemies.ts (groundRings) : LE RÉPÉTEUR — cercle violet de 2,0 m de rayon sur la position du joueur il y a 1,2 s ; LE PERFORATEUR — cercle ivoire à ses pieds qui grandit de 0,9 à 1,6 m pendant 0,75 s ; L’ACCUMULATEUR — cercle ambre à ses pieds, rayon 0,8 m + 0,26 m par orbe de la salve (1,06 m à la première, 2,10 m à la cinquième) ; LE GRAVEUR — croix de cuivre de neuf cercles de 0,9 m (cinq le long d’un axe, quatre sur l’axe perpendiculaire) centrée sur la position verrouillée, pendant 0,9 s. Ces anneaux passent par le même canal que les autres télégraphes (tg du snapshot coop, porté de 6 à 10 anneaux par ennemi côté invité, sur un pool borné de 28 anneaux réutilisés) : l’invité les voit comme l’hôte. Coop UMK-XXXX, direct, rien d’enregistré : inchangé.',
  },
  {
    num: '04',
    title: 'ÉQUILIBRAGE : AUCUN CHIFFRE EXISTANT TOUCHÉ',
    text: 'PV, dégâts, seuils, cadence et vitesse des 60 espèces déjà présentes, des 70 boss de niveau et des 14 gardiens de salle restent ceux de la v1.50.0 ; dispositions, ambiances et armes inchangées. Les seuls chiffres neufs sont ceux des quatre espèces ajoutées et de leurs attaques. 84 boss (70 de niveau + 14 gardiens), 14 gardiens de salle, 24 dispositions, 10 ambiances, musée 14/14, 57 crânes, 70 niveaux, 7 chapitres, version 1.51.0.',
  },
];

// Chiffres de trame relevés sur le build v1.51.0 en 6-06 HAUTE, même protocole que la v1.50.
export const V151_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '12,7 ms',
  p95: '16,6 ms de p95',
  calls: '230 appels',
  tris: '98 382 triangles',
  programs: '53 programmes',
  before:
    'v1.50 (vague 63) : 10,3 ms / 12,6 ms · 245 appels · 100 314 triangles · 53 programmes (9 ennemis vivants) ; v1.49 (vague 62) : 9,0 ms / 15,1 ms · 244 appels · 100 206 triangles · 71 programmes',
  machine: 'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 9 ennemis vivants, 1 passe',
};

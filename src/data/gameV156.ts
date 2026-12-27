// VAGUE 66 — raccourci lisible de la v1.56 : les deux captures réelles du build v1.56.0
// (déjà dans GAME_CAPTURES) et les vrais chiffres de la trame 6-06 HAUTE appariée.

import { GAME_CAPTURES } from './gameCaptures';

export const V156_CAPTURE_IDS = ['v156-a', 'v156-b'] as const;

export const V156_SHOTS = V156_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.56 introuvable : ${id}`);
  return capture;
});

export const V156_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE TEMPS PARTAIT DE LA MATRICE MONDE DE TOUS LES OBJETS DU NIVEAU, RECOMPOSÉE À CHAQUE TRAME',
    text: 'Relevé sur le build v1.55.0 (60be8ec) en 6-06 HAUTE : trois.js r170, scène de 16 436 objets, dont un groupe de niveau à 10 198 enfants directs et 15 982 descendants, 15 727 avec matrixAutoUpdate = true. Object3D.updateMatrixWorld force la recomposition dès qu’un objet a matrixAutoUpdate : chaque trame recomposait donc les 15 727 matrices, mesuré à 3,9 à 5,2 ms sur g.scene.updateMatrixWorld() (set 5,1 ms). Le budget processeur (update + rendu) était là, pas dans le fill : à 16×16 comme à 1440×900 le rendu restait au même coût, et gl.finish ne montrait aucune attente GPU ; 218 à 235 appels de dessin, 53 programmes, 8 lumières. Un diag temporaire par famille d’objets et un profile(24, 6) sur la scène 6-06 tenue à l’arrêt (même graine, 12 vivants) ont servi de base ; ce diag a été retiré avant le build publié.',
  },
  {
    num: '02',
    title: 'GEL DES MATRICES STATIQUES DU NIVEAU (level.ts, mergeStaticGeometry)',
    text: 'Après la fusion statique, level/level.ts fait un updateMatrixWorld(true) puis construit l’ensemble des arbres mobiles (spinners, swings, bobs) et des objets protégés ; tous les autres descendants du groupe de niveau reçoivent matrixAutoUpdate = false et matrixWorldAutoUpdate = false, et group.matrixAutoUpdate = false. Les sous-arbres mobiles et protégés ne sont pas gelés (three r170 ne multiplie matrixWorld que si matrixWorldAutoUpdate est vrai) : ils continuent de tourner et de se balancer. Résultat mesuré : g.scene.updateMatrixWorld() passe de 5,1–5,2 ms à 1,1–1,2 ms sur 6-06 HAUTE. Aucun objet retiré, aucun matériau changé, aucun appel de dessin supprimé. Réserve relevée à la relecture : les crânes en or (c.mesh) et l’objet de lore secret (secretObject) sont protégés par mark() seul (level.ts lignes 4836 et 4854) et non markTree() ; leurs enfants reçoivent matrixWorldAutoUpdate = false et ne suivent plus la rotation du parent (les crânes d’or et l’objet de lore ne tournent plus à l’écran, effet visuel seulement ; détail dans #lecture-v156), game-src non modifié.',
  },
  {
    num: '03',
    title: 'ENNEMIS : PLUS D’ALLOCATION PAR TYPE ET PAR TRAME, SORTIE IMMÉDIATE SI LE TYPE N’EST PAS VISIBLE (enemies.ts, TypeVisuals.update)',
    text: 'enemies.ts (TypeVisuals.update) : les drapeaux de visibilité sont posés d’abord, puis « if (!show) return; » sort avant toute allocation. Les six objets temporaires (Matrix4, Quaternion, Vector3) créés à chaque type et à chaque trame (70 types) sont hoistés au niveau module (VIS_M, VIS_Q, VIS_E, VIS_S, VIS_P, VIS_SM, VIS_SQ) : plus de new par type et par trame.',
  },
  {
    num: '04',
    title: 'PARTICULES : LES TAMPONS NE SONT ENVOYÉS QUE SI UNE PARTICULE A BOUGÉ (fx.ts, update)',
    text: 'fx.ts : trois drapeaux (bloodDirty, sparkDirty, steamDirty) ; les tampons de position blood (1400 particules), sparks (400) et steam (220) ne sont marqués needsUpdate que si une particule de ce lot a bougé dans la trame. Avant, 1400×3 + 400×3 + 220×3 flottants étaient réaffichés au GPU chaque trame, même sans une seule goutte ou étincelle active. Même rendu, mêmes particules.',
  },
  {
    num: '05',
    title: 'HALOS, JETS DE VAPEUR ET FUMÉES : INDEX PAR NIVEAU, SEUL LE NIVEAU ACTIF EST PARCOURU (level.ts)',
    text: 'level/level.ts : trois index construits à la demande (glowsByLevel, jetsByLevel, smokeByLevel) ; updateLightAndGlowBudget, la boucle des jets de vapeur et celle des évents de fumée ne parcourent plus que les entrées du niveau actif (les sprites des autres niveaux sont déjà masqués par setActiveLevel / setQuality). Mêmes budgets de halos, mêmes jets, mêmes fumées.',
  },
  {
    num: '06',
    title: 'AUCUN CHIFFRE D’ÉQUILIBRAGE TOUCHÉ, RENDU VISIBLE IDENTIQUE',
    text: 'Aucune valeur de dégâts, PV, vitesse, seuil, pool, disposition, ambiance, shader ou qualité n’est modifiée ; coop UMK-XXXX, gardiens, 70 niveaux, 70 espèces, 26 dispositions, 10 ambiances et 57 crânes restent ceux de la v1.55.0. Les deux captures v156-a (6-06 HAUTE) et v156-b (5-03 HAUTE avec LE PESE-OR) montrent le rendu du build v1.56.0 : décor complet, néons, halos, anneaux, arme, ennemies et cadavres inchangés.',
  },
];

// Chiffres de trame relevés sur 6-06 LE CARILLON en HAUTE, protocole apparié (même graine 20261227, même liste de vivants, même machine).
export const V156_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '12,3 ms',
  p95: '20,4 ms de p95',
  calls: '235 appels',
  tris: '53 programmes',
  before:
    'v1.55.0 (60be8ec) appariée, 3 passes : 15,0 ms / 19,0 ms · 17,6 ms / 23,6 ms · 15,1 ms / 19,5 ms (médiane des passes 15,1 ms / 19,5 ms, update 3,9 à 4,7 ms, scène 9,6 à 10,6 ms, updateMatrixWorld 2,1 à 5,2 ms, 218 à 235 appels)',
  after:
    'v1.56.0, 4 passes : 11,4 ms / 22,4 ms · 14,9 ms / 25,5 ms · 12,9 ms / 17,7 ms · 11,7 ms / 18,4 ms (médiane des passes 12,3 ms / 20,4 ms, update 3,2 à 3,8 ms, scène 7,6 à 9,2 ms, updateMatrixWorld 1,1 à 1,2 ms, 99 120 triangles sur la passe à 218 appels, 53 programmes, 8 lumières)',
  machine:
    'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6) sur onglet neuf ; graine Math.random = 20261227 avant g.applyQuality(« high ») et g.begin(55) ; 140 pas de marche de z = 6 à z = −10 puis 100 pas sur place ; 12 vivants au départ (LA COULÉE, MARTYR, SOLDIER, SCHISM, SOUDEUR, MALICIOUS FACE, BASCULEUR, TISSEUR, CROCHETEUR, HARPON ×2, SENTRY), 11 à la fin (MARTYR tombé), identiques dans les deux builds ; 3 passes avant (v1.55 en ligne) et 4 passes après (v1.56 en prévisualisation locale), en alternance',
};

// VAGUE 66 — raccourci lisible de la v1.53 : les deux captures réelles du build v1.53.0
// (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src : enemyRoster.ts,
// enemies.ts, level/level.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V153_CAPTURE_IDS = ['v153-a', 'v153-b'] as const;

export const V153_SHOTS = V153_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.53 introuvable : ${id}`);
  return capture;
});

export const V153_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'DEUX ESPÈCES NEUVES (64 → 66) : LE BALAYEUR (CHAPITRE 6) ET LA CLOISON (CHAPITRE 7)',
    text: 'enemyRoster.ts : EnemyType gagne « balayeur » et « cloison », le roster passe de 64 à 66 entrées, vague « v1.53 » (V153_ENEMY_TYPES, ENEMY_ROSTER_STATS.v153 = 2). LE BALAYEUR est une machine de LA MACHINE-MONDE (chapitre 6, ambiance CŒUR DE CUIVRE) : il ne tire pas, il envoie un rideau de courant de 28 m de large qui balaie la salle. LA CLOISON est une ouvrière de LA PORTE DE CUIVRE (chapitre 7, ambiance SEUIL DE CUIVRE) : elle ne blesse pas, elle dresse un mur de cuivre de 2,6 m sur 1,9 m qui coupe la ligne de vue. enemyModels.ts et enemySprites.ts : deux modèles voxel neufs (BALAYEUR turquoise, CLOISON cuivre), mêmes matériaux et mêmes halos que les autres espèces.',
  },
  {
    num: '02',
    title: 'LE BALAYEUR — RIDEAU DE COURANT DE 28 m QUI BALAIE LA SALLE',
    text: 'enemies.ts (aiBalayeur ; CFG.balayeur dans enemyRoster.ts) : 36 PV, 2,6 m/s, rayon 0,7 m, hauteur 2,2 m. Il garde 8 à 14 m du joueur (avance au-delà de 14 m, recule sous 8 m, orbite à mi-vitesse entre les deux). Toutes les 2,8 à 3,6 s, dès que le joueur est à moins de 20 m et à vue, il s’arrête et télégraphie 0,9 s : six cercles turquoise (0x7af0e0) de 1,3 m de rayon, alignés à sa ligne de départ (centres à ±1,6, ±4,8 et ±8 m de son axe). Puis un rideau de 28 m de large (±14 m) part de cette ligne et balaie la salle vers +z (du côté de l’entrée) à 9,5 m/s pendant 3,2 s, soit 30,4 m : 12 dégâts quand le rideau traverse le joueur (|z joueur − z rideau| ≤ 0,6 m, |x joueur − x balayeur| ≤ 14 m, |y joueur − y balayeur| < 2,0 m), non parable, un seul coup par rideau ; un dash (dashing) passe au travers. Il reste immobile pendant les 3,2 s, puis recharge 2,8 à 3,6 s. En Survie : vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Le plus proche est LE CLAIRON (onde en anneau de 18 m centrée sur lui, 2,4 s, 9 dégâts, qui se saute au dash ou au saut) : LE BALAYEUR n’étend pas un anneau autour de lui, il fait translater un mur droit de 28 m sur 30,4 m — on recule devant lui ou on le traverse au dash. Un saut simple monte à 2,56 m (12,4 m/s, gravité 30 m/s²) : au sommet, le rideau ne touche pas (> 2,0 m d’écart vertical), il ne frappe que sous 2,0 m ; le dash reste la traversée sûre.',
  },
  {
    num: '03',
    title: 'LA CLOISON — UN MUR DE CUIVRE DE 2,6 m SUR 1,9 m QUI COUPE LA LIGNE DE VUE',
    text: 'enemies.ts (aiCloison, dropCloison, releaseCloison, updateCloisons, ensureCloisonPool ; CFG.cloison) : 38 PV, 2,8 m/s, rayon 0,66 m, hauteur 2,15 m. Elle ne frappe pas et n’inflige aucun dégât direct. Elle garde 7 à 13 m du joueur. Toutes les 2,2 à 3,0 s, dès que le joueur est entre 5 et 16 m, à vue, et qu’elle n’a pas déjà une cloison debout, elle s’arrête et télégraphie 0,9 s : un cercle cuivre (0xffb050) de 1,4 m de rayon marque le point de pose, à 2,6 m devant elle sur la ligne vers le joueur, l’axe de la cloison perpendiculaire à cette ligne. À la fin des 0,9 s, si le joueur n’est pas à moins de 1,6 m du point de pose et que le sol est libre, une cloison de cuivre de 2,6 m de large, 1,9 m de haut et 0,3 m d’épaisseur est dressée (boîte solide du monde, tag « cloison » ; mesh BoxGeometry, MeshLambert 0xb8742e) et reste 6 s. Elle arrête les tirs du joueur (raycast) comme ceux des autres ennemis et coupe la ligne de vue (canSee) ; si LA CLOISON meurt, sa cloison tombe. Pendant qu’elle tient, LA CLOISON glisse de côté (0,45× sa vitesse) sans avancer et n’en pose pas une seconde : au moins 6 s entre deux poses. Pool de 8 cloisons réutilisées. En Survie : vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18). Les plus proches sont LE PAVIOS (grand pavois porté qui bloque les tirs de face et de flanc, cassé par trois coups dans le dos) et LE REMPART (pavois porté devant lui, qui bloque les tirs légers de face et s’ouvre après son tir) : leur bouclier est porté et ne protège que leur porteur ; LA CLOISON dresse un mur libre dans la salle, à 2,6 m devant elle, qui ne blesse pas mais coupe la ligne de vue dans les deux sens pendant 6 s.',
  },
  {
    num: '04',
    title: 'PLACEMENT, POOLS, SURVIE, TÉLÉGRAPHES HÔTE ET INVITÉ',
    text: 'level/level.ts : V153_FORCED pose LE BALAYEUR en 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE et 6-08 LA DYNAMO, et LA CLOISON en 7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-07 LE LABYRINTHE D’ÉTAIN et 7-08 LA FORGE DES PORTES (quatrième emplacement imposé par niveau, à (p.x − 0,5 ; −5,5) ; les niveaux à gardien de salle, les fins de chapitre et la 6-06 restent sans espèce v1.53 imposée). V153_POOL_CHAPTER ajoute chaque espèce au pool de son chapitre aux paliers 2 à 5 (stage 1 à 4) : le stage vaut plancher((n − 1)/2) pour le slot n du niveau, donc le premier niveau servi est 6-04 (slot 3, stage 1) et 7-04 ; 6-03 et 7-03 (slot 2) restent au stage 0. game.ts : Survie, vague 14 pour LE BALAYEUR (2 dès la vague 16), vague 16 pour LA CLOISON (2 dès la vague 18). enemies.ts : groundRings dessine les télégraphes des deux espèces — six cercles turquoise pour LE BALAYEUR (à sa ligne puis au front mobile pendant le balayage), un cercle cuivre pour LA CLOISON — pour l’hôte (updateSalleWarnings, pool salleRings borné à 40 anneaux, masqué en qualité BAS) ET pour l’invité (champ tg du snapshot, 10 anneaux au plus par ennemi, 40 au total, updateRemoteRings). Coop : les télégraphes des deux espèces arrivent à l’invité dans le champ tg (affichage seul, 10 anneaux au plus par ennemi, 40 au total) et les cloisons actives dans le champ cl (netSnapshotCloisons / netApplyCloisons, affichage seul chez l’invité ; la boîte solide n’existe que chez l’hôte). Une session entre deux vraies machines n’a jamais été faite. Aucun chiffre d’équilibrage existant touché : 66 espèces, 85 boss, 15 gardiens, 25 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres.',
  },
];

// Chiffres de trame relevés sur le build v1.53.0 en 6-06 HAUTE, même protocole que la v1.52.
export const V153_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '10,7 ms',
  p95: '15,3 ms de p95',
  calls: '244 appels',
  tris: '105 688 triangles',
  programs: '53 programmes',
  before:
    'v1.52 (vague 65) : 12,5 ms / 17,1 ms · 231 appels · 98 978 triangles · 53 programmes (9 ennemis vivants) ; v1.51 (vague 64) : 12,7 ms / 16,6 ms · 230 appels · 98 382 triangles · 53 programmes',
  machine:
    'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 12 ennemis vivants (scène différente de la v1.52 : le pool du chapitre 6 reçoit LE BALAYEUR), 1 passe (update 2,6 ms, rendu 8,0 ms)',
};

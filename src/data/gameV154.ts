// VAGUE 66 — raccourci lisible de la v1.54 : les deux captures réelles du build v1.54.0
// (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src : enemyRoster.ts,
// enemies.ts, level/level.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V154_CAPTURE_IDS = ['v154-a', 'v154-b'] as const;

export const V154_SHOTS = V154_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.54 introuvable : ${id}`);
  return capture;
});

export const V154_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'DEUX ESPÈCES NEUVES (66 → 68) : LE MIROIR (CHAPITRE 2) ET LA LOUPE (CHAPITRE 3)',
    text: 'enemyRoster.ts : EnemyType gagne « miroir » et « loupe », le roster passe de 66 à 68 entrées, vague « v1.54 » (V154_ENEMY_TYPES, ENEMY_ROSTER_STATS.v154 = 2). LE MIROIR est un automate de LE COFFRE (chapitre 2, ambiance HEURE BLEUE) : il lève une glace qui renvoie les tirs légers de face en orbe dorée parable. LA LOUPE est une fournaise de LA FOURNAISE (chapitre 3, ambiance CŒUR DE BRAISE) : elle verrouille un foyer au sol sous le joueur, qui brûle si on reste dedans. enemyModels.ts et enemySprites.ts : deux modèles voxel neufs (MIROIR laiton, LOUPE fonte). Aucun chiffre d’équilibrage existant n’est modifié.',
  },
  {
    num: '02',
    title: 'LE MIROIR — GLACE LEVÉE 1,3 s : LES TIRS LÉGERS DE FACE REPARTENT EN ORBE PARABLE',
    text: 'enemies.ts (aiMiroir, miroirReflect, takeDamage ; CFG.miroir) : 34 PV, 3,2 m/s, rayon 0,58 m, hauteur 2,05 m. Il garde 9 à 14 m du joueur (orbite à mi-vitesse, 1,6 m/s) et, toutes les 2,8 à 3,6 s, sous 18 m et à vue, s’arrête et télégraphie 0,9 s : un cercle doré (0xffd870) à ses pieds, qui grandit de 0,9 à 1,5 m, et trois cercles dorés (0xffd870) de 0,7 m de rayon à 2,5, 5,0 et 7,5 m de lui sur la ligne vers le joueur. Puis il tient sa glace 1,3 s (un cercle doré de 1,2 m à ses pieds) : les tirs légers venant de face (produit scalaire direction du MIROIR · direction du tir < −0,2) ne le blessent pas et repartent vers le joueur en orbe dorée (0xffe9a0) parable de 7 dégâts à 18 m/s, une seule par 0,2 s. Passent toujours : explosion, railcannon, corps à corps, environnement, renvoi, arc, fouet (whiplash), flancs et dos, et un MIROIR étourdi. En Survie : vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14). Le plus proche est LE REMPART, dont le pavois bloque les tirs légers de face sans rien renvoyer ; le BOUCLIER ne protège que son flanc droit.',
  },
  {
    num: '03',
    title: 'LA LOUPE — UN FOYER ORANGE DE 2,4 m SOUS LE JOUEUR, 12 DÉGÂTS SI TU RESTES, ÉTEINT SI TU SORS',
    text: 'enemies.ts (aiLoupe, damagePlayer, groundRings ; CFG.loupe) : 40 PV, 3,0 m/s, rayon 0,6 m, hauteur 2,0 m. Elle garde 9 à 14 m du joueur (orbite à mi-vitesse, 1,5 m/s) et, toutes les 2,8 à 3,6 s, entre 5 et 18 m et à vue, s’arrête, verrouille la position du joueur et télégraphie 0,9 s : un cercle orange (0xff9a40) de 2,4 m de rayon au sol autour de ce point. Si le joueur sort des 2,4 m (distance horizontale) avant la fin, le foyer s’éteint sans blesser et elle récupère 0,5 s. S’il reste dedans jusqu’au bout, le foyer éclate : 12 dégâts non parables et une secousse de 0,2 ; elle reste immobile 0,3 s de plus, puis recharge 2,8 à 3,6 s. Seule la distance horizontale compte : un saut ne sort pas du cercle. En Survie : vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14). Le plus proche est LE SCELLEUR, qui pose un sceau de 1,0 m sous le joueur et inflige 12 dégâts avec la règle inverse (rester dedans l’efface, en sortir le fait éclater).',
  },
  {
    num: '04',
    title: 'PLACEMENT, POOLS, SURVIE, TÉLÉGRAPHES HÔTE ET INVITÉ, COOP',
    text: 'level/level.ts : V154_FORCED pose LE MIROIR en 2-03 COFFRE-FORT 02, 2-04 LE GRAND LIVRE, 2-05 ARCHIVES FROIDES et 2-08 LA CHAMBRE FORTE, et LA LOUPE en 3-02 LES BRAISES, 3-04 SOUFFLET 03, 3-05 LA COULÉE et 3-08 SCORIES (cinquième emplacement imposé par niveau, à (p.x + 2,5 ; −5,5) ; les niveaux à gardien de salle et les fins de chapitre restent sans espèce v1.54 imposée). V154_POOL_CHAPTER ajoute chaque espèce au pool de son chapitre aux paliers 2 à 5 (stage 1 à 4) : le stage vaut plancher((n − 1)/2) pour l’emplacement n du niveau, donc le premier niveau servi par le pool est 2-04 (slot 3, stage 1) et 3-04 ; 2-02, 2-03, 3-02 et 3-03 (slots 1 et 2) restent au stage 0. game.ts : Survie, vague 12 pour les deux espèces (2 au plus jusqu’à la vague 13, 3 dès la vague 14). enemies.ts (groundRings) : les anneaux du MIROIR (cercle doré à ses pieds 0,9 → 1,5 m et trois cercles de 0,7 m à 2,5 / 5,0 / 7,5 m ; cercle doré de 1,2 m pendant la glace) et le cercle orange de LA LOUPE (0xff9a40, 2,4 m au point verrouillé) sortent de la même fonction pour l’hôte (updateSalleWarnings, pool salleRings borné à 40 anneaux, masqué en qualité BAS) et pour l’invité, par le canal tg du snapshot coop (affichage seul, 10 anneaux au plus par ennemi, 40 au total, updateRemoteRings). L’orbe renvoyée par LE MIROIR est un projectile de l’hôte (spawnProjectile, 7 dégâts, 18 m/s, parable, orbe 0xffe9a0), diffusé dans le champ pr des orbes ennemies (netSnapshotProjectiles / netApplyProjectiles) : l’invité la voit comme toute orbe ennemie. La décision du renvoi, les dégâts du renvoi et ceux du foyer de LA LOUPE sont calculés chez l’hôte seulement (takeDamage et damagePlayer ne tournent que chez l’hôte) ; jamais regardé dans une session à deux vraies machines. Compteurs relus : 68 espèces, 85 boss, 15 gardiens, musée 15/15, 25 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres.',
  },
];

// Chiffres de trame relevés sur le build v1.54.0 en 6-06 HAUTE, même protocole que la v1.53.
export const V154_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '11,6 ms',
  p95: '17,0 ms de p95',
  calls: '244 appels',
  tris: '105 688 triangles',
  programs: '53 programmes',
  before:
    'v1.53 (vague 66) : 10,7 ms / 15,3 ms · 244 appels · 105 688 triangles · 53 programmes (12 ennemis vivants, update 2,6 ms, rendu 8,0 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 12 ennemis vivants (scène non appariée : les vivants de fin diffèrent de la v1.53), 1 passe (update 2,6 ms, rendu 8,8 ms)',
};

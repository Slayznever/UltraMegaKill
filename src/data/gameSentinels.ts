// SENTINELLES (mini-boss de salle, v1.22 et v1.23) : chiffres lus dans
// game-src/src/game/enemies/enemies.ts (CFG.sentinelle, aiSentinelle, aiSentinelleTireuse) et
// game-src/src/game/game.ts (SENTINEL_LEVELS, onSentinelleKilled, carnet de chasse).
// enemyRoster.ts le confirme : la SENTINELLE n'est pas une espèce du bestiaire (hors des 23).

export const SENTINEL_SOURCE = 'game-src/src/game/enemies/enemies.ts';

export const SENTINEL_STATS = {
  hp: 180,
  speed: 2.4,
  points: 1200,
  shards: 4,
  heal: 40,
  goldenChance: 0.35,
  bar: 'barre de vie à son nom (comme un boss, quand aucun boss n’est actif)',
};

export interface SentinelVariant {
  id: 'brute' | 'tireuse';
  name: string;
  wave: string;
  levels: string[];
  rule: string;
  attacks: { name: string; windup: string; text: string }[];
}

export const SENTINEL_VARIANTS: SentinelVariant[] = [
  {
    id: 'brute',
    name: 'SENTINELLE',
    wave: 'v1.22',
    levels: ['3-03', '3-07', '4-04', '4-08', '5-04', '5-08', '6-04', '6-08'],
    rule: 'Brute de mêlée massive : elle avance, recule sous 4 m, tourne autour du joueur entre 4 et 8 m et n’attaque que si elle voit le joueur à moins de 14 m.',
    attacks: [
      {
        name: 'FRAPPE SISMIQUE',
        windup: '0,9 s',
        text: 'Deux anneaux de choc successifs autour d’elle (le second 0,45 s après le premier), 14 dégâts chacun : sauter ou dasher.',
      },
      {
        name: 'SALVE EN ÉVENTAIL',
        windup: '0,8 s',
        text: 'Cinq orbes lents parables en éventail, 11 dégâts chacun : parer ou s’écarter.',
      },
    ],
  },
  {
    id: 'tireuse',
    name: 'SENTINELLE TIREUSE',
    wave: 'v1.23',
    levels: ['3-06', '4-06', '5-06', '6-05'],
    rule: 'Variante à distance (teinte cuivre) : elle recule sous 9 m, avance au-delà de 14 m, tourne entre les deux et n’attaque que si elle voit le joueur à moins de 18 m.',
    attacks: [
      {
        name: 'VISÉE PERFORANTE',
        windup: '0,9 s',
        text: 'Un trait et un anneau se resserrent sur le point verrouillé, puis un projectile rapide parable part à 12 dégâts : bouger ou parer.',
      },
      {
        name: 'PLUIE DE BOULETS',
        windup: '0,8 s',
        text: 'Trois cercles au sol autour du joueur, puis trois orbes parables tombent du plafond à 0,22 s d’écart, 8 dégâts chacune.',
      },
    ],
  },
];

export const SENTINEL_NOTE =
  'Les sentinelles sont des mini-boss de salle des chapitres 3 à 6, et non des boss de fin de niveau. Elles ne remplacent pas le boss, ne bloquent pas le portail et ne comptent pas dans les 23 espèces du bestiaire ; elles comptent bien au carnet de chasse (objectif BRISE-SENTINELLE : en vaincre 6, compteur des sentinelles suivi par le jeu). À leur mort : 4 éclats de sanctuaire, une chance de crâne d’or (35 % si le niveau en cache un), sinon un soin de +40 PV, et les points d’une élite. En coop, la récompense passe HORS CLASSEMENT (soin +40 PV, aucun éclat ni crâne) et la sentinelle est diffusée aux deux joueurs.';

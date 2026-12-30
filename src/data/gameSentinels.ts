// SENTINELLES (mini-boss de salle, v1.22, v1.23 et v1.24) : chiffres lus dans
// game-src/src/game/enemies/enemies.ts (CFG.sentinelle, aiSentinelle, aiSentinelleTireuse, aiSentinelleZone) et
// game-src/src/game/game.ts (SENTINEL_LEVELS, onSentinelleKilled, carnet de chasse).
// enemyRoster.ts le confirme : la SENTINELLE n'est pas une espèce du bestiaire (hors des 32 en v1.28).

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
  id: 'brute' | 'tireuse' | 'zone';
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
  {
    id: 'zone',
    name: 'SENTINELLE ZONE',
    wave: 'v1.24',
    levels: ['6-03', '6-09', '7-02', '7-05', '7-08', '7-10'],
    rule: 'Troisième type (teinte vert-de-gris) : elle garde 7 à 12 m, tourne autour du joueur et télégraphie un point verrouillé (la position du joueur, ramenée à 8 m au plus d’elle) avant d’y poser un champ de force temporaire.',
    attacks: [
      {
        name: 'CHAMP DE FORCE',
        windup: '0,9 s',
        text: 'Un cercle de 2,6 m s’allume 0,9 s au point verrouillé (la position du joueur, ramenée à 8 m au plus d’elle, si elle la voit à moins de 16 m), puis reste actif 4 s : 6 dégâts toutes les 0,6 s et vitesse du joueur ×0,65 tant qu’il reste dedans. Deux champs actifs au plus, 1,8 à 2,6 s entre deux poses : il faut bouger. Aucun obstacle : le champ ne bloque ni les déplacements ni le portail, et il ne compte pas comme décor. À sa mort : 4 éclats de sanctuaire, +40 PV ou crâne d’or selon la règle commune.',
      },
    ],
  },
];

export const SENTINEL_NOTE =
  'Les sentinelles sont des mini-boss de salle des chapitres 3 à 7, et non des boss de fin de niveau. Elles ne remplacent pas le boss, ne bloquent pas le portail et ne comptent pas dans les 151 espèces du bestiaire (v1.93) ; elles comptent bien au carnet de chasse (objectif BRISE-SENTINELLE : en vaincre 6, compteur des sentinelles suivi par le jeu). À leur mort : 4 éclats de sanctuaire, une chance de crâne d’or (35 % si le niveau en cache un), sinon un soin de +40 PV, et les points d’une élite. Depuis la v1.24, il existe trois types : la brute de mêlée, la TIREUSE à distance et la ZONE, qui pose un champ de force temporaire sans jamais bloquer le portail. En coop, la récompense passe HORS CLASSEMENT (soin +40 PV, aucun éclat ni crâne), les trois types sont diffusés aux deux joueurs et leurs télégraphes au sol sont dessinés chez l’invité (ZONE comprise : cercle d’alerte puis anneaux des champs actifs).';

// VAGUE 64 — lecture de la v1.51.0 : chaque chiffre et chaque règle viennent de game-src
// (enemyRoster.ts : repeteur, perforateur, accumulateur, graveur, 64 espèces ; enemies.ts : aiRepeteur,
// aiPerforateur, aiAccumulateur, accumulateurShot, aiGraveur, recordPlayer, playerPast, groundRings ;
// level/level.ts : V151_FORCED, V151_POOL_CHAPTER ; game.ts : survivalPool, survivalCap). La trame est
// la mesure de la vague 64 (tableau #render-perf-v151-table).

export interface V151SpeciesReading {
  id: string;
  name: string;
  hp: string;
  role: string;
  /** Ce qu'elle fait (comportement et chiffres lus dans le code). */
  does: string;
  /** Comment on la contre. */
  counter: string;
  /** Niveaux où elle est posée en dur (V151_FORCED), pool de chapitre et Survie. */
  where: string;
  /** En quoi elle diffère de l'espèce la plus proche. */
  close: string;
  /** Fichiers et fonctions relus dans game-src. */
  source: string;
}

export const V151_SPECIES_READING: V151SpeciesReading[] = [
  {
    id: 'repeteur',
    name: 'LE RÉPÉTEUR',
    hp: '30 PV',
    role: 'Tireur à retard : frappe ton passé',
    does: 'Tireur de L’ABÎME (chapitre 4). Il garde 8 à 14 m du joueur (il avance au-delà de 14 m, recule sous 8 m), tourne autour de lui entre les deux à 3,6 m/s, s’arrête et télégraphie 0,8 s : un cercle violet de 2,0 m de rayon marque la position que le joueur occupait il y a 1,2 s. À la fin des 0,8 s, une orbe en cloche (0,95 s de vol) tombe sur cette position : 12 dégâts dans 2,0 m, non parable. Le cercle suit le passé du joueur : il te rattrape si tu t’arrêtes ou si tu reviens en arrière. Recharge 3,0 à 3,8 s.',
    counter: 'Continue d’avancer dans la même direction pendant les 0,8 s : le cercle est ton passé et reste derrière toi. Ne t’arrête pas et ne reviens pas sur tes pas.',
    where: '4-02, 4-04, 4-07 et 4-09 (posé en dur, V151_FORCED, troisième emplacement imposé par niveau) ; pool du chapitre 4 dès le 1er palier (paliers 1 à 4) ; en Survie à la vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14).',
    close: 'Le plus proche est le JETEUR (même famille : orbe en cloche non parable, 12 dégâts, 2,0 à 2,2 m). Le JETEUR verrouille la position actuelle du joueur au début de l’armement ; LE RÉPÉTEUR verrouille la position que le joueur occupait 1,2 s plus tôt.',
    source: 'enemyRoster.ts (repeteur) ; enemies.ts (aiRepeteur, recordPlayer, playerPast, dropLob, groundRings) ; level.ts (V151_FORCED, V151_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'perforateur',
    name: 'LE PERFORATEUR',
    hp: '30 PV',
    role: 'Tireur dont l’orbe traverse les murs et les couverts',
    does: 'Tireur du PANTHÉON (chapitre 5). Il garde 9 à 15 m (il avance au-delà de 15 m, recule sous 9 m) à 3,2 m/s et n’a pas besoin de ligne de vue : il arme dès que le joueur est à moins de 16 m, même derrière un mur. Il télégraphie 0,75 s (cercle ivoire à ses pieds), puis lance une orbe lente (12 m/s, 10 dégâts, non parable) qui traverse tous les murs, piliers et couverts sans s’arrêter pendant 1,85 s, soit 22 m. Recharge 2,8 à 3,6 s.',
    counter: 'Le couvert ne te protège pas : ne reste pas dans l’axe. L’orbe est lente et ne se pare pas : un pas de côté suffit.',
    where: '5-02, 5-04, 5-06 et 5-08 (posé en dur, V151_FORCED, troisième emplacement imposé par niveau) ; pool du chapitre 5 dès le 1er palier (paliers 1 à 4) ; en Survie à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    close: 'Les plus proches sont le REMPART (orbe rapide non parée derrière un pavois) et la LUCARNE (tir qui sort d’une ouverture). Le REMPART est arrêté par le décor ; la LUCARNE tire depuis un point choisi sur le flanc du joueur ; LE PERFORATEUR tire depuis son corps, sans ligne de vue, et traverse tout le décor sur 22 m.',
    source: 'enemyRoster.ts (perforateur) ; enemies.ts (aiPerforateur, spawnProjectile, updateProjectiles : champ pierce) ; level.ts (V151_FORCED, V151_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'accumulateur',
    name: 'L’ACCUMULATEUR',
    hp: '34 PV',
    role: 'Tireur à salve qui grossit à chaque tir',
    does: 'Tireur de LA MACHINE-MONDE (chapitre 6). Il garde 9 à 15 m du joueur à 3,4 m/s, s’arrête et télégraphie 0,75 s (cercle ambre à ses pieds, d’autant plus grand que sa salve est forte : 1,06 m à la première, 2,10 m à la cinquième). À la fin des 0,75 s, il tire une salve d’orbes parables (6 dégâts chacune, 17 m/s, une orbe toutes les 0,14 s). La première salve compte 1 orbe, la deuxième 2, puis 3, 4 et 5 au maximum : le compte ne redescend jamais. Recharge 2,6 à 3,4 s.',
    counter: 'Coupe-le vite : sa salve monte à cinq orbes et n’en redescend plus. Chaque orbe se pare ou s’esquive d’un pas ; recharge entre deux salves.',
    where: '6-02, 6-04, 6-05 et 6-08 (posé en dur, V151_FORCED, troisième emplacement imposé par niveau) ; pool du chapitre 6 dès le 1er palier (paliers 1 à 4) ; en Survie à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    close: 'Le plus proche est le RAFALE (orbes parables, 17 m/s, télégraphe 0,8 s à ses pieds). Le RAFALE tire toujours trois orbes de 5 dégâts (0,16 s d’écart) ; L’ACCUMULATEUR en tire 1, puis 2, 3, 4 et 5 (0,14 s d’écart), et sa salve ne redescend jamais.',
    source: 'enemyRoster.ts (accumulateur) ; enemies.ts (aiAccumulateur, accumulateurShot, groundRings) ; level.ts (V151_FORCED, V151_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'graveur',
    name: 'LE GRAVEUR',
    hp: '36 PV',
    role: 'Grave une croix de cuivre au sol',
    does: 'Graveur de LA PORTE DE CUIVRE (chapitre 7). Il garde 8 à 14 m du joueur à 3,0 m/s, s’arrête, verrouille la position du joueur et télégraphie 0,9 s en gravant au sol une croix de cuivre centrée sur cette position : deux traits perpendiculaires de 9 m chacun (le long des axes de la salle), 1,8 m de large, dessinés par neuf cercles de 0,9 m. À la fin des 0,9 s, les traits éclatent : 12 dégâts si le joueur reste sur l’un d’eux, non parable. Les quatre coins, en diagonale, sont sûrs. Recharge 2,8 à 3,6 s.',
    counter: 'Ne reste pas sur l’axe : le centre et les deux traits sont mortels. Un pas en diagonale, dans un des quatre coins, te met à l’abri.',
    where: '7-04, 7-05, 7-07 et 7-09 (posé en dur, V151_FORCED, troisième emplacement imposé par niveau) ; pool du chapitre 7 dès le 1er palier (paliers 1 à 4) ; en Survie à la vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    close: 'Les plus proches sont le PENDU (chute dans un cercle de 2,2 m) et le JETEUR (orbe en cloche dans un cercle). Tous deux frappent un cercle ; LE GRAVEUR frappe une croix de 9 m sur 1,8 m : rester sur l’un des deux axes blesse, un pas en diagonale met à l’abri.',
    source: 'enemyRoster.ts (graveur) ; enemies.ts (aiGraveur, groundRings) ; level.ts (V151_FORCED, V151_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap).',
  },
];

export interface V151MechanicsReading {
  id: string;
  name: string;
  stats: [string, string][];
}

export const V151_MECHANICS_READING: V151MechanicsReading[] = [
  {
    id: 'repeteur',
    name: 'LE RÉPÉTEUR',
    stats: [
      ['PV', '30'],
      ['VITESSE', '3,6 m/s'],
      ['TÉLÉGRAPHE', '0,8 s (cercle violet de 2,0 m sur le passé du joueur, 1,2 s plus tôt)'],
      ['TIR', 'orbe en cloche, 0,95 s de vol, 12 dégâts dans 2,0 m, non parable'],
      ['CADENCE', '3,0 à 3,8 s'],
      ['GARDE', '8 à 14 m'],
      ['SURVIE', 'vague 12 (2, puis 3 dès la vague 14)'],
    ],
  },
  {
    id: 'perforateur',
    name: 'LE PERFORATEUR',
    stats: [
      ['PV', '30'],
      ['VITESSE', '3,2 m/s'],
      ['TÉLÉGRAPHE', '0,75 s (cercle ivoire à ses pieds, 0,9 → 1,6 m)'],
      ['ORBE', '10 dégâts, 12 m/s, 1,85 s de vol (22 m), non parable'],
      ['TRAVERSE', 'murs, piliers et couverts (champ pierce), tire sans ligne de vue sous 16 m'],
      ['CADENCE', '2,8 à 3,6 s'],
      ['GARDE', '9 à 15 m'],
      ['SURVIE', 'vague 14 (1, puis 2 dès la vague 16)'],
    ],
  },
  {
    id: 'accumulateur',
    name: 'L’ACCUMULATEUR',
    stats: [
      ['PV', '34'],
      ['VITESSE', '3,4 m/s'],
      ['TÉLÉGRAPHE', '0,75 s (cercle ambre 0,8 m + 0,26 m par orbe de la salve)'],
      ['SALVE', '1, 2, 3, 4 puis 5 orbes, jamais moins'],
      ['ORBE', '6 dégâts, 17 m/s, parable, une toutes les 0,14 s'],
      ['CADENCE', '2,6 à 3,4 s'],
      ['GARDE', '9 à 15 m'],
      ['SURVIE', 'vague 14 (1, puis 2 dès la vague 16)'],
    ],
  },
  {
    id: 'graveur',
    name: 'LE GRAVEUR',
    stats: [
      ['PV', '36'],
      ['VITESSE', '3,0 m/s'],
      ['TÉLÉGRAPHE', '0,9 s (croix de cuivre au sol : neuf cercles de 0,9 m)'],
      ['CROIX', 'deux traits perpendiculaires de 9 m, 1,8 m de large, position verrouillée au début'],
      ['DÉGÂTS', '12 si le joueur reste sur l’un des traits, non parable'],
      ['ABRI', 'les quatre coins, en diagonale'],
      ['CADENCE', '2,8 à 3,6 s'],
      ['GARDE', '8 à 14 m'],
      ['SURVIE', 'vague 16 (1, puis 2 dès la vague 18)'],
    ],
  },
];

export const V151_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '64 (enemyRoster.ts, 60 avant la v1.51 : LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR, LE GRAVEUR)'],
  ['BOSS', '84 au total : 70 boss de niveau + 14 gardiens de salle'],
  ['GARDIENS DE SALLE', '14 (ROOM_BOSSES, aucun gardien neuf en v1.51)'],
  ['DISPOSITIONS DE SALLE', '24 (ROOM_LAYOUT_NAMES, aucune disposition neuve en v1.51)'],
  ['AMBIANCES', '10 (7 ambiances de chapitre + AUBE DE CUIVRE + NUIT DE BRAISES ÉTOUFFÉES + REFLUX DE CUIVRE)'],
  ['MUSÉE', '14/14 gardiens de salle'],
  ['CRÂNES D’OR', '57 (levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CHAPITRES', '7 (LE PRÉLUDE à LA PORTE DE CUIVRE)'],
];

export const V151_PERF_READING = {
  title: 'LA TRAME DE LA v1.51 (6-06 HAUTE) — 12,7 ms, SOUS LE BUDGET DE 13 ms',
  text: '6-06 HAUTE, profil 24/6 sur onglet neuf, 9 ennemis vivants, une seule passe : 12,7 ms de médiane / 16,6 ms de p95, 230 appels, 98 382 triangles, 53 programmes (update 2,9 ms, rendu 9,6 ms). La v1.50 donnait 10,3 ms / 12,6 ms, 245 appels, 100 314 triangles, 53 programmes, 9 vivants. Les quatre espèces neuves ne sont PAS en cause : aucune des quatre n’apparaît en 6-06. La seule différence de scène vient du pool du chapitre 6, qui reçoit L’ACCUMULATEUR : un emplacement tiré au sort change de type (GUETTEUR → BOURRON), d’où 230 appels au lieu de 245 et 98 382 triangles au lieu de 100 314 (−1 932) ; ce changement de type n’est pas isolé du reste de la mesure.',
  frank:
    'Franchement : l’écart de +2,4 ms sur la médiane et de +4,0 ms sur le p95 est celui de deux passes uniques dans un navigateur cloud (Chromium, ANGLE Metal Apple M4 Pro, 1440×900), pas d’une comparaison appariée sur la machine d’un joueur ; la scène mesurée n’est pas strictement identique (un emplacement GUETTEUR → BOURRON). La médiane reste sous le budget de 13 ms, le p95 le dépasse (16,6 ms) comme à la v1.50 (12,6 ms de p95 pour 10,3 ms de médiane). Aucun décor n’a été retiré, aucun shader ajouté, la 6-06 garde sa disposition et son ambiance CŒUR DE CUIVRE.',
  source: 'Mesure de la vague 64 ; protocole dans gameV151Render.ts ; tableau #render-perf-v151-table.',
};

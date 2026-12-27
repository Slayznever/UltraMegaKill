// VAGUE 61 — lecture de la v1.48.0 : chaque chiffre et chaque règle viennent de game-src
// (enemyRoster.ts : prieure, volant, sceleur, coulee, 60 espèces ; enemies.ts : aiPrieure,
// aiVolant, aiSceleur, aiCoulee, updateTrails ; level/level.ts : V148_FORCED, V148_POOL_CHAPTER ;
// game.ts : survivalPool, survivalCap). La trame est la mesure publiée du chat jeu
// (commit b9f0fe3, tableau #render-perf-v148-table), pas une nouvelle mesure.

export interface V148SpeciesReading {
  id: string;
  name: string;
  hp: string;
  role: string;
  /** Ce qu'elle fait (comportement et chiffres lus dans le code). */
  does: string;
  /** Comment on la contre. */
  counter: string;
  /** Niveaux où elle est posée en dur (V148_FORCED), pool de chapitre et Survie. */
  where: string;
  /** Fichiers et fonctions relus dans game-src. */
  source: string;
}

export const V148_SPECIES_READING: V148SpeciesReading[] = [
  {
    id: 'prieure',
    name: 'LA PRIEURE',
    hp: '34 PV',
    role: 'Prieure dorée qui soigne les autres',
    does: 'Elle ne frappe jamais. Elle garde ses distances : elle avance si le joueur est à plus de 13 m, recule s’il est à moins de 8 m, et tourne autour de lui entre les deux, à 2,9 m/s. Toutes les 3,2 à 3,8 s, elle s’arrête, lève les mains 0,9 s (cercle doré à ses pieds), puis soigne 12 PV jusqu’à deux alliés vivants dans 9 m, sans dépasser leur maximum. Elle ne se soigne jamais elle-même et ne soigne pas les gardiens de salle. Un coup reçu pendant les 0,9 s ne l’interrompt pas. Seule, elle n’a aucune action offensive.',
    counter: 'Tue-la d’abord : sans elle, les autres ne récupèrent plus rien. Son soin est petit (12 PV) et elle ne se soigne pas elle-même.',
    where: '5-02, 5-03, 5-06 et 5-07 (posée en dur, V148_FORCED, un second emplacement imposé par niveau) ; pool du chapitre 5 (paliers 2 à 5, dès le 2e niveau 5-02) ; en Survie à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    source: 'enemyRoster.ts (prieure) ; enemies.ts (aiPrieure) ; level.ts (V148_FORCED, V148_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'volant',
    name: 'LE VOLANT',
    hp: '62 PV',
    role: 'Volant d’engrenage à rayon tournant',
    does: 'Immobile la plupart du temps, il roule vers le joueur à 1,4 m/s quand il est à plus de 12 m. Toutes les 3,0 à 3,8 s, il arme 0,9 s : un rayon turquoise de 14 m au sol, dont la direction est verrouillée vers le joueur au début de l’armement. Puis son rayon fait un tour complet en 1,2 s : 12 dégâts et une poussée de 10, une seule fois par tour. Il ne porte ni à moins de 1,3 m du moyeu ni au-delà de 14 m.',
    counter: 'Recule à plus de 14 m, ou colle-toi au volant (moins de 1,3 m : le moyeu ne blesse pas). Sinon, décale-toi pendant les 0,9 s d’armement : le rayon part dans la direction verrouillée et tourne à vitesse fixe.',
    where: '6-02, 6-04, 6-05 et 6-08 (posé en dur, V148_FORCED) ; pool du chapitre 6 (paliers 2 à 5, dès le 2e niveau 6-02) ; en Survie à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    source: 'enemyRoster.ts (volant) ; enemies.ts (aiVolant) ; level.ts (V148_FORCED, V148_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'sceleur',
    name: 'LE SCELLEUR',
    hp: '42 PV',
    role: 'Pose un sceau de cuivre sous le joueur',
    does: 'Il garde 9 à 14 m du joueur (il avance au-delà de 14 m, recule sous 9 m) à 3,2 m/s. Toutes les 3,2 à 4,0 s, il arme 0,7 s (cercle cuivré à ses pieds), puis pose un sceau de 1,0 m de rayon sous les pieds du joueur : la position est prise à la fin de l’armement, pas au début. Le sceau attend 1,5 s. Si le joueur sort du cercle avant la fin, le sceau éclate : 12 dégâts. S’il reste dedans jusqu’au bout, le sceau s’efface sans rien faire. Un seul sceau à la fois, recharge 3,2 à 4,0 s.',
    counter: 'Reste dans le cercle doré 1,5 s : le sceau s’efface. Ou tue le sceleur pendant qu’il arme.',
    where: '7-02, 7-04, 7-07 et 7-08 (posé en dur, V148_FORCED) ; pool du chapitre 7 (paliers 2 à 5, dès le 2e niveau 7-02) ; en Survie à la vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18).',
    source: 'enemyRoster.ts (sceleur) ; enemies.ts (aiSceleur) ; level.ts (V148_FORCED, V148_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'coulee',
    name: 'LA COULÉE',
    hp: '70 PV',
    role: 'Limace de métal qui laisse une traînée brûlante',
    does: 'Limace de métal, elle rampe vers le joueur à 2,0 m/s et laisse derrière elle une tache de cuivre fondu tous les 0,45 s (8 taches au plus) : chacune reste 3,2 s au sol, avec un rayon de 0,85 m (1,7 m de large). Marcher dedans brûle : 4 dégâts toutes les 0,6 s tant qu’on y reste. À moins de 2,0 m, elle s’écrase : 0,55 s de télégraphe (cercle rouge de 2,2 m), puis 9 dégâts dans le cercle, et elle ne laisse plus de traînée pendant 0,9 s. Recharge 1,6 à 2,2 s.',
    counter: 'Ne marche pas dans la traînée orange : contourne-la ou attends 3 s. Elle est lente : recule et tire. Son écrasement se lit 0,55 s à l’avance.',
    where: '5-04, 6-06, 7-01 et 7-09 (posée en dur, V148_FORCED) ; pools des chapitres 5, 6 et 7 (paliers 3 à 5 (stage 2 à 4), dès le 6e niveau de chaque chapitre (5-06, 6-06, 7-06)) ; en Survie dès la vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14).',
    source: 'enemyRoster.ts (coulee) ; enemies.ts (aiCoulee, updateTrails) ; level.ts (V148_FORCED, V148_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap).',
  },
];

export interface V148MechanicsReading {
  id: string;
  name: string;
  stats: [string, string][];
}

export const V148_MECHANICS_READING: V148MechanicsReading[] = [
  {
    id: 'prieure',
    name: 'LA PRIEURE',
    stats: [
      ['PV', '34'],
      ['VITESSE', '2,9 m/s'],
      ['TÉLÉGRAPHE', '0,9 s'],
      ['SOIN', '12 PV sur deux alliés dans 9 m, jamais elle-même'],
      ['CADENCE', '3,2 à 3,8 s'],
      ['GARDE', '8 à 13 m'],
      ['SURVIE', 'vague 14 (1, puis 2 dès la vague 16)'],
    ],
  },
  {
    id: 'volant',
    name: 'LE VOLANT',
    stats: [
      ['PV', '62'],
      ['VITESSE', '1,4 m/s (au-delà de 12 m)'],
      ['TÉLÉGRAPHE', '0,9 s, direction verrouillée'],
      ['RAYON', '14 m, un tour complet en 1,2 s'],
      ['DÉGÂTS', '12 + poussée de 10, une fois par tour'],
      ['SÛR', 'sous 1,3 m du moyeu et au-delà de 14 m'],
      ['CADENCE', '3,0 à 3,8 s'],
      ['SURVIE', 'vague 14 (1, puis 2 dès la vague 16)'],
    ],
  },
  {
    id: 'sceleur',
    name: 'LE SCELLEUR',
    stats: [
      ['PV', '42'],
      ['VITESSE', '3,2 m/s'],
      ['ARMEMENT', '0,7 s, position prise à la fin'],
      ['SCEAU', '1,0 m de rayon, 1,5 s d’attente'],
      ['DEDANS', 'il s’efface sans rien faire'],
      ['SORTIE', '12 dégâts'],
      ['CADENCE', '3,2 à 4,0 s, un seul sceau à la fois'],
      ['GARDE', '9 à 14 m'],
      ['SURVIE', 'vague 16 (1, puis 2 dès la vague 18)'],
    ],
  },
  {
    id: 'coulee',
    name: 'LA COULÉE',
    stats: [
      ['PV', '70'],
      ['VITESSE', '2,0 m/s'],
      ['TRAÎNÉE', '3,2 s au sol, une tache tous les 0,45 s, 8 au plus'],
      ['BRÛLURE', '4 dégâts toutes les 0,6 s'],
      ['ÉCRASEMENT', 'sous 2,0 m, télégraphe 0,55 s'],
      ['DÉGÂTS', '9 dans un cercle de 2,2 m'],
      ['APRÈS', '0,9 s sans traînée, recharge 1,6 à 2,2 s'],
      ['SURVIE', 'vague 12 (2, puis 3 dès la vague 14)'],
    ],
  },
];

export const V148_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '60 (enemyRoster.ts, 56 avant la v1.48 : LA PRIEURE, LE VOLANT, LE SCELLEUR, LA COULÉE)'],
  ['BOSS', '83 au total : 70 boss de niveau + 13 gardiens de salle'],
  ['GARDIENS DE SALLE', '13 (ROOM_BOSSES, aucun gardien neuf en v1.48)'],
  ['DISPOSITIONS DE SALLE', '21 (ROOM_LAYOUT_NAMES, aucune disposition neuve en v1.48)'],
  ['AMBIANCES', '9 (7 ambiances de chapitre + AUBE DE CUIVRE + NUIT DE BRAISES ÉTOUFFÉES)'],
  ['MUSÉE', '13/13 gardiens de salle'],
  ['CRÂNES D’OR', '57 (levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CHAPITRES', '7 (LE PRÉLUDE à LA PORTE DE CUIVRE)'],
];

export const V148_PERF_READING = {
  title: 'LA TRAME DE LA v1.48 (6-06 HAUTE) — LE BUDGET DE 13 ms EST DÉPASSÉ',
  text: '6-06 HAUTE, profil 24/6, 9 ennemis vivants, une seule passe : 19,9 ms de médiane / 24,7 ms de p95, 247 appels, 106 578 triangles, 73 programmes (update 6,7 ms, rendu 13,3 ms). C’est la mesure publiée par le chat jeu. Elle dépasse le budget de 13 ms et elle est à 19,9 ms contre 8,3 ms au lot 4 de la v1.47 (12,6 ms de p95, 93 appels, 80 916 triangles, 56 programmes, 12 vivants).',
  frank:
    'Franchement : cette mesure n’a pas été rejouée (le navigateur cloud a cessé de répondre après la première passe), et l’état mesuré n’est pas le même que celui du lot 4 : 9 ennemis vivants au lieu de 12, mais 247 appels au lieu de 93 et 106 578 triangles au lieu de 80 916. C’est une passe unique dans un navigateur cloud (Chromium, ANGLE Metal Apple M4 Pro, 1440×900), pas la machine d’un joueur. Sur ce chiffre, le budget de 13 ms n’est pas tenu ; aucun décor n’a été retiré pour gagner de la trame et le code de la 6-06 n’a pas changé.',
  source: 'Mesure publiée de la vague 61 (commit b9f0fe3) ; protocole dans gameV148Render.ts ; tableau #render-perf-v148-table.',
};

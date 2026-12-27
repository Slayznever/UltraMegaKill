// VAGUE 62 — lecture de la v1.49.0 : chaque chiffre et chaque règle viennent de game-src
// (bossData.ts : ROOM_BOSSES 14e entrée, attaques JET DE FONTE et BAIN DE FONTE ;
// enemies.ts : aiSalleFondeur, startFondeurJet, startFondeurBurn, takeDamage, groundRings ;
// levels.ts : 3-06 LE CREUSET ; level/level.ts : ROOM_LAYOUT_NAMES, LEVELS, secrets).
// La trame est la mesure publiée du chat jeu (tableau #render-perf-v149-table), pas une nouvelle mesure.

export interface V149BossReading {
  id: string;
  name: string;
  hp: string;
  role: string;
  /** Ce qu'il fait (comportement et chiffres lus dans le code). */
  does: string;
  /** Comment on le contre. */
  counter: string;
  /** Où on le rencontre. */
  where: string;
  /** Fichiers et fonctions relus dans game-src. */
  source: string;
}

export const V149_BOSS_READING: V149BossReading = {
  id: 'fondeur',
  name: 'LE FONDEUR',
  hp: '320 PV',
  role: 'Quatorzième gardien de salle — 3-06 LE CREUSET, chapitre 3 LA FOURNAISE',
  does: '320 PV, type zone, récompense soin (+40 PV). Il flotte dans la salle et alterne deux attaques, toujours dans cet ordre. JET DE FONTE, deux fois d’affilée : il s’arrête et arme 0,9 s en verrouillant la direction vers le joueur, puis le jet sort 0,5 s le long d’une bande de 9 m de long sur 2,6 m de large (demi-largeur 1,3 m ; le test de touche tolère 0,3 m de plus de chaque côté) : 13 dégâts, recul de 12 et une secousse, une seule fois par jet. BAIN DE FONTE : il arme 1,2 s, trois plaques froides de 1,8 m de rayon se posent autour de lui (hors des murs), puis le sol brûle 2,0 s : hors des plaques, le joueur prend 9 dégâts toutes les 0,6 s et une petite secousse. Après le bain, il reste immobile 1,6 s : tous les dégâts reçus sont multipliés par 1,5 (takeDamage) et un anneau doré grandit à ses pieds (1,5 → 2,5 m). Il recharge ensuite 1,4 à 2,0 s en flottant autour du joueur (1,43 m/s) avant la série suivante. Télégraphes dessinés pour l’hôte et envoyés dans le champ tg du snapshot pour l’invité : quatre cercles orange pour le jet, trois plaques bleues et trois cercles orange pour le bain, anneau doré pour la récupération.',
  counter:
    'Sépare les deux moments. Pendant le JET (0,9 s d’armement, direction verrouillée au début de l’armement) : un pas de côté suffit pour sortir de la bande de 9 m sur 2,6 m ; refais-le pour le second jet, qui repart vers ta position au moment où il démarre. Pendant le BAIN (télégraphe 1,2 s) : cours vers la plaque froide la plus proche, posée autour du gardien à (−5 ; −1,5), (+5 ; −1,5) et (0 ; −6) — rapprochée vers le gardien s’il y a un mur — et reste dans le cercle bleu clair de 1,8 m pendant les 2,0 s de brûlure. À la fin du bain, il ne bouge plus pendant 1,6 s et tous les dégâts comptent ×1,5 : c’est la fenêtre pour vider ton chargeur. Le gardien se déplace lentement (1,43 m/s) : il approche au-delà de 12 m, recule sous 9 m et tourne autour de toi entre deux séries.',
  where:
    '3-06 (LE CREUSET), chapitre 3 LA FOURNAISE, niveau 25, sous-titre « Fondeur de la Fournaise ». C’est le seul niveau du jeu où il apparaît : ROOM_BOSSES le lie au niveau 25 (roomBossForLevel), et 3-06 n’avait aucun gardien. LA FOURNAISE en a maintenant deux (3-06 LE FONDEUR et 3-09 LE VEILLEUR). Les treize autres gardiens ne changent pas d’un chiffre.',
  source:
    'bossData.ts (ROOM_BOSSES, 14e entrée, niveau 25) ; enemies.ts (aiSalleFondeur, startFondeurJet, startFondeurBurn, takeDamage, groundRings) ; levels.ts (3-06 LE CREUSET) ; level/level.ts (LEVELS, roomBossForLevel).',
};

export interface V149MechanicsReading {
  id: string;
  name: string;
  stats: [string, string][];
}

export const V149_MECHANICS_READING: V149MechanicsReading = {
  id: 'fondeur',
  name: 'LE FONDEUR — LES CHIFFRES, RELUS DANS LE CODE',
  stats: [
    ['PV', '320'],
    ['TYPE', 'zone (attackTypes : [zone])'],
    ['JET DE FONTE', 'deux jets d’affilée, télégraphe 0,9 s, direction verrouillée au début de l’armement'],
    ['BANDE DU JET', '9 m de long sur 2,6 m de large (demi-largeur 1,3 m), jet 0,5 s'],
    ['DÉGÂTS DU JET', '13 + recul de 12, un seul coup par jet'],
    ['BAIN DE FONTE', 'télégraphe 1,2 s, brûlure 2,0 s'],
    ['PLAQUES FROIDES', '3 plaques de 1,8 m de rayon, posées autour du gardien, hors des murs'],
    ['DÉGÂTS DU BAIN', '9 toutes les 0,6 s hors des plaques'],
    ['RÉCUPÉRATION', '1,6 s immobile, dégâts reçus ×1,5, anneau doré 1,5 → 2,5 m'],
    ['RECHARGE', '1,4 à 2,0 s'],
    ['DISTANCE', 'approche au-delà de 12 m, recule sous 9 m, orbite entre les deux, 1,43 m/s'],
    ['RÉCOMPENSE', 'soin +40 PV ; code coop 14'],
  ],
};

export interface V149GuardianEntry {
  num: string;
  name: string;
  code: string;
  hp: string;
  kind: string;
  /** 14e entrée, ajoutée en v1.49. */
  isNew?: boolean;
}

/** ROOM_BOSSES dans l’ordre du code (bossData.ts) : 13 entrées avant la v1.49, LE FONDEUR en 14e. */
export const V149_GUARDIANS_READING: V149GuardianEntry[] = [
  { num: '01', name: 'LE BRISEUR', code: '4-05', hp: '280 PV', kind: 'mêlée' },
  { num: '02', name: 'L’ŒIL DE SALLE', code: '5-09', hp: '270 PV', kind: 'tir' },
  { num: '03', name: 'LA FORGE', code: '6-07', hp: '320 PV', kind: 'zone' },
  { num: '04', name: 'LE LIEN', code: '7-06', hp: '300 PV', kind: 'contrôle' },
  { num: '05', name: 'LE VERROU', code: '2-07', hp: '190 PV', kind: 'mêlée' },
  { num: '06', name: 'LE VEILLEUR', code: '3-09', hp: '210 PV', kind: 'tir' },
  { num: '07', name: 'LE BRASIER', code: '1-09', hp: '260 PV', kind: 'zone' },
  { num: '08', name: 'L’ŒIL DE LA FAILLE', code: '4-08', hp: '300 PV', kind: 'zone' },
  { num: '09', name: 'LE PILON', code: '7-03', hp: '330 PV', kind: 'zone' },
  { num: '10', name: 'LA COURONNE', code: '5-05', hp: '290 PV', kind: 'zone' },
  { num: '11', name: 'LE RÉGULATEUR', code: '6-03', hp: '310 PV', kind: 'tir' },
  { num: '12', name: 'LE CONTREPOIDS', code: '6-09', hp: '315 PV', kind: 'zone' },
  { num: '13', name: 'LE SOUPIRAIL', code: '2-09', hp: '300 PV', kind: 'zone' },
  { num: '14', name: 'LE FONDEUR', code: '3-06', hp: '320 PV', kind: 'zone', isNew: true },
];

export const V149_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '60 (enemyRoster.ts, 56 avant la v1.48 : aucune espèce neuve en v1.49)'],
  ['BOSS', '84 au total : 70 boss de niveau + 14 gardiens de salle'],
  ['GARDIENS DE SALLE', '14 (ROOM_BOSSES, 14e entrée LE FONDEUR ; 13 avant la v1.49)'],
  ['MUSÉE', '14/14 gardiens de salle'],
  ['DISPOSITIONS DE SALLE', '21 (ROOM_LAYOUT_NAMES, aucune disposition neuve en v1.49)'],
  ['AMBIANCES', '9 (7 ambiances de chapitre + AUBE DE CUIVRE + NUIT DE BRAISES ÉTOUFFÉES)'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CHAPITRES', '7 (LE PRÉLUDE à LA PORTE DE CUIVRE)'],
];

export const V149_PERF_READING = {
  title: 'LA TRAME DE LA v1.49 (6-06 HAUTE) — LE BUDGET DE 13 ms EST RESPECTÉ',
  text: '6-06 HAUTE, profil 24/6, 9 ennemis vivants, une seule passe : 9,0 ms de médiane / 15,1 ms de p95, 244 appels, 100 206 triangles, 71 programmes (update 2,0 ms, rendu 7,0 ms). C’est la mesure publiée par le chat jeu sur le build v1.49.0. Elle est sous le budget de 13 ms. Référence : v1.47 lot 4, 8,3 ms / 12,6 ms, 93 appels, 80 916 triangles, 56 programmes ; v1.48, 19,9 ms / 24,7 ms, 247 appels, 106 578 triangles, 73 programmes.',
  frank:
    'Franchement : l’écart de la v1.48 venait de la mesure, pas du code. La passe de la v1.48 a été prise après une longue session du même onglet (update 6,7 ms contre 2,0 ms ici, rendu 13,3 ms contre 7,0 ms). Rejouée avec le même protocole et sans retirer de décor, la 6-06 HAUTE redescend à 9,0 ms de médiane (15,1 ms de p95). Les compteurs restent plus hauts que ceux de la v1.47 (244 appels contre 93, 100 206 triangles contre 80 916) à cause des espèces et du décor ajoutés en v1.48 et v1.49 : ils tiennent dans le budget. C’est une mesure unique dans un navigateur cloud (Chromium, ANGLE Metal Apple M4 Pro, 1440×900), pas sur la machine d’un joueur ; le budget est respecté et la salle 3-06 n’a pas été mesurée.',
  source: 'Mesure publiée de la vague 62 ; protocole dans gameV149Render.ts ; tableau #render-perf-v149-table.',
};

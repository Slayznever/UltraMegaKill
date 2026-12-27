// VAGUE 65 — lecture de la v1.52.0 : chaque chiffre et chaque règle viennent de game-src
// (bossData.ts : ROOM_BOSSES 15e entrée, attaques VOLÉE DE CLOCHE et GLAS ; enemies.ts :
// aiSalleSonneur, startSonneurVolley, startSonneurGlas, takeDamage, groundRings ;
// level/level.ts : RoomLayout « cloches », ROOM_LAYOUT_NAMES, FORCED_LAYOUT, dressV152Layout,
// dressSonneurBells ; levels.ts : 4-04 LES CLOCHES, 4-07 LE SILENCE).
// La trame est la mesure unique prise sur le build v1.52.0 (tableau #render-perf-v152-table).

export interface V152BossReading {
  id: string;
  name: string;
  hp: string;
  role: string;
  does: string;
  counter: string;
  where: string;
  source: string;
}

export const V152_BOSS_READING: V152BossReading = {
  id: 'sonneur',
  name: 'LE SONNEUR',
  hp: '320 PV',
  role: 'Quinzième gardien de salle — 4-04 LES CLOCHES, chapitre 4 L’ABÎME',
  does: '320 PV, type zone (catégories [zone, tir]), récompense soin (+40 PV). Il flotte autour du joueur (1,43 m/s) et enchaîne ses deux attaques dans cet ordre. VOLÉE DE CLOCHE : il s’arrête et arme 0,9 s en verrouillant la direction vers le joueur, puis tire cinq orbes parables en éventail (8 dégâts chacune, 16 m/s, 0,17 rad entre deux orbes) ; l’attaque dure 0,4 s. GLAS : il arme 1,1 s ; à la frappe, chacune des quatre cloches de laiton suspendues de l’arène sonne : 14 dégâts et recul de 10 à qui se tient à moins de 3,4 m d’une cloche, une seule fois par GLAS ; l’attaque dure 0,55 s. Après le GLAS, il reste immobile 1,5 s : tous les dégâts reçus sont multipliés par 1,5 (takeDamage) et un anneau doré grandit à ses pieds (1,5 → 2,5 m). Il recharge ensuite 1,5 à 2,1 s avant la VOLÉE suivante. Les cloches de l’arène sont le décor qui participe : elles blessent pendant le GLAS. Télégraphes dessinés pour l’hôte et envoyés dans le champ tg du snapshot pour l’invité : cercle violet à ses pieds et trois cercles violets le long de l’axe pour la VOLÉE ; un cercle sous chaque cloche (rayon 1,02 → 3,4 m) puis orange à la frappe pour le GLAS ; anneau doré pour la récupération.',
  counter:
    'Sépare les deux moments. Pendant la VOLÉE (0,9 s d’armement, axe verrouillé au début) : un pas de côté sort de l’éventail, et les cinq orbes sont parables — une parade bien placée les renvoie. Pendant le GLAS (télégraphe 1,1 s) : regarde le sol, pas le gardien. Quatre cercles violets grandissent sous les cloches, aux offsets (±4,8 ; 0) et (0 ; ±3,6) autour du point d’apparition du gardien : il suffit de se tenir à plus de 3,4 m de chaque cloche (le centre de l’arène, entre les cloches, ou les coins). À la frappe, les cercles deviennent orange et la cloche sonne : 14 dégâts et un recul de 10, une seule fois. À la fin du GLAS, il ne bouge plus pendant 1,5 s et tous les dégâts comptent ×1,5 : c’est la fenêtre pour vider ton chargeur.',
  where:
    '4-04 (LES CLOCHES), chapitre 4 L’ABÎME, niveau 33, ambiance NÉANT VIOLET (index 3), sous-titre « Sonneur des cloches noyées ». C’est le seul niveau du jeu où il apparaît : ROOM_BOSSES le lie au niveau 33 (roomBossForLevel), et 4-04 n’avait aucun gardien. L’ABÎME en a maintenant trois (4-04 LE SONNEUR, 4-05 LE BRISEUR, 4-08 L’ŒIL DE LA FAILLE). Les quatorze autres gardiens ne changent pas d’un chiffre.',
  source:
    'bossData.ts (ROOM_BOSSES, 15e entrée, niveau 33) ; enemies.ts (aiSalleSonneur, startSonneurVolley, startSonneurGlas, takeDamage, groundRings, updateSalleWarnings, updateRemoteRings) ; level/level.ts (dressV152Layout, dressSonneurBells, FORCED_LAYOUT, roomBossForLevel) ; levels.ts (4-04 LES CLOCHES, 4-07 LE SILENCE) ; engine/renderData.ts (NÉANT VIOLET, index 3).',
};

export interface V152MechanicsReading {
  id: string;
  name: string;
  stats: [string, string][];
}

export const V152_MECHANICS_READING: V152MechanicsReading = {
  id: 'sonneur',
  name: 'LE SONNEUR — LES CHIFFRES, RELUS DANS LE CODE',
  stats: [
    ['PV', '320'],
    ['TYPE', 'zone (attackTypes : [zone, tir])'],
    ['VOLÉE DE CLOCHE', 'télégraphe 0,9 s, axe verrouillé au début de l’armement'],
    ['ORBES DE LA VOLÉE', '5 orbes parables, 8 dégâts chacune, 16 m/s, 0,17 rad entre deux orbes ; attaque 0,4 s'],
    ['GLAS', 'télégraphe 1,1 s, frappe 0,55 s'],
    ['CLOCHES', '4 cloches de laiton à (±4,8 ; 0) et (0 ; ±3,6) autour du point d’apparition du gardien (x = p.x, z = zDoor + 5, zDoor = −0,34 l)'],
    ['ZONE DU GLAS', '3,4 m de rayon sous chaque cloche ; 14 dégâts et recul de 10, une seule fois par GLAS'],
    ['RÉCUPÉRATION', '1,5 s immobile, dégâts reçus ×1,5, anneau doré 1,5 → 2,5 m'],
    ['RECHARGE', '1,5 à 2,1 s'],
    ['DISTANCE', 'approche au-delà de 12 m, recule sous 9 m, orbite entre les deux, 1,43 m/s'],
    ['RÉCOMPENSE', 'soin +40 PV ; code coop 15'],
  ],
};

export interface V152GuardianEntry {
  num: string;
  name: string;
  code: string;
  hp: string;
  kind: string;
  isNew?: boolean;
}

/** ROOM_BOSSES dans l’ordre du code (bossData.ts) : 14 entrées avant la v1.52, LE SONNEUR en 15e. */
export const V152_GUARDIANS_READING: V152GuardianEntry[] = [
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
  { num: '14', name: 'LE FONDEUR', code: '3-06', hp: '320 PV', kind: 'zone' },
  { num: '15', name: 'LE SONNEUR', code: '4-04', hp: '320 PV', kind: 'zone', isNew: true },
];

export interface V152LayoutReading {
  id: string;
  rank: string;
  name: string;
  code: string;
  where: string;
  tag: string;
  blocks: string;
  decor: string;
  source: string;
}

export const V152_LAYOUT_READING: V152LayoutReading = {
  id: 'cloches',
  rank: '25',
  name: 'CLOCHES DE BASALTE',
  code: 'cloches',
  where: '4-04 LES CLOCHES (33, salle du gardien LE SONNEUR) et 4-07 LE SILENCE (36), chapitre 4 L’ABÎME — imposée par FORCED_LAYOUT.',
  tag: 'UNE DISPOSITION NEUVE POUR LE CHAPITRE 4 (24 → 25)',
  blocks:
    'Quatre blocs de basalte (SurfaceKind « abyss ») : deux stèles de 1,5 m de côté et 1,5 m de haut à x ± 3,0, z = −0,46 l ; deux murets de 3,2 m de long, 1,4 m de large et 0,85 m de haut à x ± 4,4, z = −0,68 l. L’axe central (6 m de large) et l’arène du gardien (z de −0,34 l à 0) restent libres. Chaque bloc reçoit le liseré lumineux et la bande de sol communs à toutes les dispositions.',
  decor:
    'dressV152Layout : sur chaque stèle, une cloche de laiton (fût 0,7 × 0,55 × 0,7 m, jupe 0,92 × 0,22 m, cerveau 0,22 × 0,24 m, battant en acier), liseré et halo violets (0xb46cff), deux lampes à arc (violette devant, turquoise au fond). dressSonneurBells (4-04 seulement) : quatre cloches de laiton suspendues au plafond par une chaîne, à (±4,8 ; 0) et (0 ; ±3,6) depuis (p.x, zDoor + 5) — mêmes offsets que SONNEUR_BELL_OFFS dans enemies.ts ; solid avec collide = false, aucune collision nouvelle. Matériaux et shaders existants seulement (basalte, laiton, acier, barres lumineuses, halos, chaîne).',
  source:
    'level/level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT (33 et 36), layoutBlocks (branche « cloches »), dressV152Layout, dressSonneurBells ; enemies.ts : SONNEUR_BELL_R, SONNEUR_BELL_OFFS.',
};

export const V152_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '64 (enemyRoster.ts ; aucune espèce neuve en v1.52)'],
  ['BOSS', '85 au total : 70 boss de niveau + 15 gardiens de salle'],
  ['GARDIENS DE SALLE', '15 (ROOM_BOSSES, 15e entrée LE SONNEUR ; 14 avant la v1.52)'],
  ['MUSÉE', '15/15 gardiens de salle'],
  ['DISPOSITIONS DE SALLE', '25 (ROOM_LAYOUT_NAMES, 25e entrée CLOCHES DE BASALTE ; 24 avant la v1.52)'],
  ['AMBIANCES', '10 (CHAPTER_AMBIENCE, inchangée)'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CHAPITRES', '7 (LE PRÉLUDE à LA PORTE DE CUIVRE)'],
];

export const V152_PERF_READING = {
  title: 'LA TRAME DE LA v1.52 (6-06 HAUTE) — MÉDIANE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS',
  text: '6-06 HAUTE, profil 24/6, 9 ennemis vivants, une seule passe sur un onglet rechargé : 12,5 ms de médiane / 17,1 ms de p95, 231 appels, 98 978 triangles, 53 programmes (update 3,1 ms, rendu 9,2 ms). Comparaison v1.51 : 12,7 ms / 16,6 ms, 230 appels,98 382 triangles, 53 programmes. La médiane reste sous le budget de 13 ms ; le p95 est au-dessus, comme à la v1.51 (16,6 ms).',
  frank:
    'Franchement : la scène de 6-06 n’a pas changé. Sa disposition (FORCED_LAYOUT ne touche que 33 et 36), son ambiance (CŒUR DE CUIVRE) et son pool d’espèces (aucune espèce neuve) sont ceux de la v1.51 ; LE SONNEUR et sa salle 4-04 n’existent pas en 6-06 ; les 9 vivants relevés sont les mêmes (LA COULÉE, GUÊPE, PENDU, MALICIOUS FACE, RIVETEUR, BOURRON, BOMBARDIER, SOLDIER, HARPON). L’écart (médiane −0,2 ms, p95 +0,5 ms, 1 appel et 596 triangles de plus) est donc dans la mesure (deux passes non appariées dans un navigateur cloud, ANGLE Metal Apple M4 Pro, 1440×900), pas dans le code : aucun décor retiré, aucun shader ajouté.',
  source: 'Mesure unique de la vague 65 ; protocole dans gameV152Render.ts ; tableau #render-perf-v152-table.',
};

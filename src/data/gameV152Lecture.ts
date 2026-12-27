// VAGUE 66 — lecture de la v1.52.0 refaite en fiches lisibles (style de la lecture v1.51) :
// chaque chiffre et chaque règle viennent de game-src (bossData.ts : ROOM_BOSSES 15e entrée,
// attaques VOLÉE DE CLOCHE et GLAS ; enemies.ts : aiSalleSonneur, startSonneurVolley,
// startSonneurGlas, takeDamage, groundRings, SONNEUR_BELL_R, SONNEUR_BELL_OFFS ;
// level/level.ts : RoomLayout « cloches », ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks,
// dressV152Layout, dressSonneurBells ; levels.ts : 4-04 LES CLOCHES, 4-07 LE SILENCE ;
// engine/renderData.ts : CHAPTER_AMBIENCE index 3 = NÉANT VIOLET).
// La trame est la mesure unique prise sur le build v1.52.0 (tableau #render-perf-v152-table).
// Texte de la vague 65 relu contre game-src : noms de niveaux, ambiance et chiffres exacts
// (320 PV, 0,9 s / 5 orbes / 8 dégâts / 16 m/s / 0,17 rad, 1,1 s / 4 cloches / 3,4 m / 14 dégâts /
// recul 10, récupération 1,5 s à ×1,5, recharge 1,5 à 2,1 s, 1,43 m/s, coop 15, 12,5 / 17,1 ms).

export interface V152SheetReading {
  id: string;
  name: string;
  badge: string;
  chapter: string;
  role: string;
  meta: string;
  /** Libellés et textes des fiches (CE QU'IL FAIT / COMMENT LE CONTRE / OÙ ON LE RENCONTRE / ...). */
  fields: { label: string; text: string; highlight?: boolean }[];
  source: string;
}

export const V152_BOSS_READING: V152SheetReading = {
  id: 'sonneur',
  name: 'LE SONNEUR',
  badge: '320 PV',
  chapter: 'CHAPITRE 4 — L’ABÎME',
  role: 'Quinzième gardien de salle : l’arène des cloches',
  meta: 'Type zone + tir · soin +40 PV · code coop 15 · niveau 33 = 4-04 LES CLOCHES',
  fields: [
    {
      label: 'CE QU’IL FAIT',
      text: 'Quinzième gardien de salle (ROOM_BOSSES, 15e entrée, id « sonneur », sous-titre « Sonneur des cloches noyées ») : 320 PV, type zone, catégories [zone, tir], récompense soin +40 PV, code coop 15. Il flotte autour du joueur à 1,43 m/s (approche au-delà de 12 m, recule sous 9 m, orbite entre les deux) et n’attaque que sous 26 m. Deux attaques, toujours dans cet ordre. VOLÉE DE CLOCHE : il s’arrête et arme 0,9 s en verrouillant la direction vers le joueur, puis tire cinq orbes parables en éventail (8 dégâts chacune, 16 m/s, 0,17 rad entre deux orbes, écart de −2 à +2) ; l’attaque dure 0,4 s. GLAS : il arme 1,1 s ; à la frappe, chacune des quatre cloches de laiton suspendues de l’arène sonne : 14 dégâts et un recul de 10 à qui se tient à moins de 3,4 m d’une cloche, une seule fois par GLAS ; l’attaque dure 0,55 s. Puis RÉCUPÉRATION : il reste immobile 1,5 s, tous les dégâts reçus sont multipliés par 1,5 (takeDamage) et un anneau doré grandit à ses pieds (1,5 → 2,5 m). Il recharge ensuite 1,5 à 2,1 s avant la VOLÉE suivante. Télégraphes au sol pour l’hôte (updateSalleWarnings) et pour l’invité (champ tg du snapshot, updateRemoteRings) : cercle violet à ses pieds (1,0 → 2,0 m) et trois cercles violets de 0,9 m à 4, 8 et 12 m le long de l’axe verrouillé pour la VOLÉE ; un cercle violet sous chacune des quatre cloches, rayon 1,02 → 3,4 m, puis orange à la frappe pour le GLAS ; anneau doré pour la récupération.',
    },
    {
      label: 'COMMENT LE CONTRE',
      text: 'Sépare les deux moments. Pendant la VOLÉE (0,9 s d’armement, axe verrouillé au début) : un pas de côté sort de l’éventail, et les cinq orbes sont parables — une parade bien placée les renvoie. Pendant le GLAS (télégraphe 1,1 s) : regarde le sol, pas le gardien. Quatre cercles violets grandissent sous les cloches, à (±4,8 ; 0) et (0 ; ±3,6) autour du point d’apparition du gardien : il suffit de se tenir à plus de 3,4 m de chaque cloche (le centre de l’arène, entre les cloches, ou les coins). À la frappe, les cercles deviennent orange et la cloche sonne : 14 dégâts et un recul de 10, une seule fois. Les stèles de CLOCHES DE BASALTE, derrière la herse, servent de couvertures basses contre les orbes. À la fin du GLAS, il ne bouge plus pendant 1,5 s et tous les dégâts comptent ×1,5 : c’est la fenêtre pour vider ton chargeur.',
    },
    {
      label: 'OÙ ON LE RENCONTRE',
      text: '4-04 (LES CLOCHES), chapitre 4 L’ABÎME, niveau 33, ambiance NÉANT VIOLET (CHAPTER_AMBIENCE, index 3). C’est le seul niveau du jeu où il apparaît : ROOM_BOSSES le lie au niveau 33 (roomBossForLevel). 4-04 n’avait aucun gardien ; L’ABÎME en a maintenant trois (4-04 LE SONNEUR, 4-05 LE BRISEUR, 4-08 L’ŒIL DE LA FAILLE). Musée 15/15, boss 85 (70 de niveau + 15 gardiens) ; les quatorze autres gardiens ne changent pas d’un chiffre.',
    },
    {
      label: 'CE QUI LE DIFFÈRE DES 14 AUTRES GARDIENS',
      text: 'Les plus proches sont L’ŒIL DE SALLE (5-09, 270 PV, type tir) pour la salve et LA FORGE, LE PILON, LA COURONNE ou LE BRASIER pour la zone au sol. L’ŒIL DE SALLE tire sa SALVE en 0,6 s (cinq orbes parables, 8 dégâts chacune) et sa VISÉE est une seule orbe rapide à 20 m/s pour 14 dégâts ; LE SONNEUR arme sa VOLÉE 0,9 s (cinq orbes parables, 8 dégâts chacune, 16 m/s), puis son GLAS ne suit pas le joueur : les quatre cercles sont fixés sous les quatre cloches de l’arène, autour de son point d’apparition (±4,8 ; 0) et (0 ; ±3,6), rayon 3,4 m, pour 14 dégâts et un recul de 10. Les zones des autres gardiens sont tracées soit autour du gardien (FENDRE du BRISEUR 3,2 m, COUP DE PILON 8,5 m, ANNEAU de LA FORGE 9,5 m), soit autour du joueur (PLUIE de LA FORGE, BRAISES du BRASIER, PLUIE DE CUIVRE du PILON, PLUIE D’OR de LA COURONNE), soit tirées dans la salle (CHARGE du CONTREPOIDS) ; les cloches du SONNEUR, elles, sont le décor de son arène. Enfin, sa salle est la seule du chapitre 4, avec 4-07 LE SILENCE, à porter la disposition neuve CLOCHES DE BASALTE.',
      highlight: true,
    },
  ],
  source:
    'bossData.ts (ROOM_BOSSES, 15e entrée, niveau 33) ; enemies.ts (aiSalleSonneur, startSonneurVolley, startSonneurGlas, takeDamage, groundRings, updateSalleWarnings, updateRemoteRings, SONNEUR_BELL_R, SONNEUR_BELL_OFFS) ; level/level.ts (dressV152Layout, dressSonneurBells, FORCED_LAYOUT, roomBossForLevel) ; levels.ts (4-04 LES CLOCHES, 4-07 LE SILENCE) ; engine/renderData.ts (CHAPTER_AMBIENCE index 3 : NÉANT VIOLET).',
};

export const V152_LAYOUT_READING: V152SheetReading = {
  id: 'cloches',
  name: 'CLOCHES DE BASALTE',
  badge: '25 / 25',
  chapter: 'CHAPITRE 4 — L’ABÎME',
  role: 'Disposition de salle neuve : quatre blocs de basalte et des cloches de laiton',
  meta: 'Imposée par FORCED_LAYOUT en 4-04 LES CLOCHES (33) et 4-07 LE SILENCE (36)',
  fields: [
    {
      label: 'CE QU’ELLE FAIT',
      text: '25e disposition de salle (level/level.ts : RoomLayout « cloches », ROOM_LAYOUT_NAMES « CLOCHES DE BASALTE » ; 24 avant la v1.52). Quatre blocs de basalte (SurfaceKind « abyss ») : deux stèles de 1,5 m de côté et 1,5 m de haut à x ± 3,0, z = −0,46 l ; deux murets de 3,2 m de long, 1,4 m de large et 0,85 m de haut à x ± 4,4, z = −0,68 l. L’axe central (6 m de large) et l’arène du gardien (z de −0,34 l à 0) restent libres. Les blocs ont une collision et servent de couvertures basses contre les orbes ; chaque bloc reçoit le liseré lumineux et la bande de sol communs à toutes les dispositions.',
    },
    {
      label: 'OÙ ON LA RENCONTRE',
      text: '4-04 LES CLOCHES (33, salle du gardien LE SONNEUR) et 4-07 LE SILENCE (36), chapitre 4 L’ABÎME — imposée dans ces deux niveaux par FORCED_LAYOUT. Les 24 autres dispositions et la 6-06 gardent leur décor et leur tirage.',
    },
    {
      label: 'DÉCOR ET CLOCHES DE LAITON',
      text: 'dressV152Layout : sur chaque stèle, une cloche de laiton (fût 0,7 × 0,55 × 0,7 m, jupe 0,92 × 0,22 m, cerveau 0,22 × 0,24 m, battant en acier), liseré et halo violets (0xb46cff), deux lampes à arc (violette devant, turquoise au fond). dressSonneurBells (4-04 seulement) : quatre cloches de laiton suspendues au plafond par une chaîne, à (±4,8 ; 0) et (0 ; ±3,6) depuis (p.x, zDoor + 5), zDoor = −0,34 l — les mêmes offsets que SONNEUR_BELL_OFFS dans enemies.ts ; solid avec collide = false, aucune collision nouvelle. Matériaux et shaders existants seulement (basalte, laiton, acier, barres lumineuses, halos, chaîne).',
    },
  ],
  source:
    'level/level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT (33 et 36), layoutBlocks (branche « cloches »), dressV152Layout, dressSonneurBells ; enemies.ts : SONNEUR_BELL_R = 3,4 m, SONNEUR_BELL_OFFS.',
};

export interface V152MechanicsReading {
  id: string;
  name: string;
  stats: [string, string][];
}

export const V152_MECHANICS_READING: V152MechanicsReading[] = [
  {
    id: 'sonneur',
    name: 'LE SONNEUR',
    stats: [
      ['PV', '320'],
      ['TYPE', 'zone (attackTypes : [zone, tir])'],
      ['RÉCOMPENSE', 'soin +40 PV ; code coop 15'],
      ['VOLÉE DE CLOCHE', 'télégraphe 0,9 s, axe verrouillé au début de l’armement'],
      ['ORBES DE LA VOLÉE', '5 orbes parables, 8 dégâts chacune, 16 m/s, 0,17 rad entre deux orbes ; attaque 0,4 s'],
      ['GLAS', 'télégraphe 1,1 s, frappe 0,55 s'],
      ['CLOCHES', '4 cloches de laiton à (±4,8 ; 0) et (0 ; ±3,6) autour du point d’apparition du gardien (x = p.x, z = zDoor + 5, zDoor = −0,34 l)'],
      ['ZONE DU GLAS', '3,4 m de rayon sous chaque cloche ; 14 dégâts et recul de 10, une seule fois par GLAS'],
      ['RÉCUPÉRATION', '1,5 s immobile, dégâts reçus ×1,5, anneau doré 1,5 → 2,5 m'],
      ['RECHARGE', '1,5 à 2,1 s'],
      ['DISTANCE', 'approche au-delà de 12 m, recule sous 9 m, orbite entre les deux, 1,43 m/s ; attaque sous 26 m'],
      ['TÉLÉGRAPHES', 'hôte (updateSalleWarnings) et invité (champ tg, updateRemoteRings), 10 anneaux au plus par ennemi'],
    ],
  },
  {
    id: 'cloches',
    name: 'CLOCHES DE BASALTE',
    stats: [
      ['RANG', '25 / 25 (ROOM_LAYOUT_NAMES ; 24 avant la v1.52)'],
      ['STATUT', 'imposée par FORCED_LAYOUT : 33 (4-04 LES CLOCHES) et 36 (4-07 LE SILENCE)'],
      ['BLOCS', '4 blocs de basalte (SurfaceKind « abyss ») : 2 stèles de 1,5 × 1,5 × 1,5 m à x ± 3,0, z = −0,46 l ; 2 murets de 1,4 × 0,85 × 3,2 m à x ± 4,4, z = −0,68 l'],
      ['ARÈNE', 'axe central de 6 m et arène du gardien (z de −0,34 l à 0) libres ; blocs avec collision, couvertures basses contre les orbes'],
      ['CLOCHES SUR STÈLES', 'une cloche de laiton par stèle : fût 0,7 × 0,55 × 0,7 m, jupe 0,92 × 0,22 m, cerveau 0,22 × 0,24 m, battant en acier ; liseré et halo violets 0xb46cff'],
      ['CLOCHES SUSPENDUES', '4-04 seulement (dressSonneurBells) : 4 cloches de laiton par chaîne à (±4,8 ; 0) et (0 ; ±3,6) depuis (p.x, zDoor + 5) ; collide = false, aucune collision nouvelle'],
      ['LAMPES', 'deux lampes à arc : violette devant, turquoise au fond'],
      ['MATÉRIAUX', 'existants seulement (basalte, laiton, acier, barres lumineuses, halos, chaîne) ; aucun shader neuf'],
    ],
  },
];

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
  title: 'LA TRAME DE LA v1.52 (6-06 HAUTE) — 12,5 ms DE MÉDIANE SOUS 13 ms, 17,1 ms DE p95 AU-DESSUS',
  text: '6-06 HAUTE, profil profile(24, 6) sur onglet rechargé, 9 ennemis vivants, une seule passe : 12,5 ms de médiane / 17,1 ms de p95, 231 appels, 98 978 triangles, 53 programmes (update 3,1 ms, rendu 9,2 ms). Comparaison v1.51 : 12,7 ms / 16,6 ms, 230 appels, 98 382 triangles, 53 programmes. La médiane reste sous le budget de 13 ms ; le p95 est au-dessus.',
  frank:
    'Franchement : l’écart est dans la mesure, pas dans le code. La scène de 6-06 n’a pas changé : sa disposition (FORCED_LAYOUT ne touche que 33 et 36), son ambiance (CŒUR DE CUIVRE) et son pool d’espèces (aucune espèce neuve en v1.52) sont ceux de la v1.51 ; LE SONNEUR et sa salle 4-04 n’existent pas en 6-06 ; les 9 vivants relevés sont les mêmes (LA COULÉE, GUÊPE, PENDU, MALICIOUS FACE, RIVETEUR, BOURRON, BOMBARDIER, SOLDIER, HARPON). Médiane −0,2 ms, p95 +0,5 ms, 1 appel et 596 triangles de plus : deux passes non appariées dans un navigateur cloud (Chromium, ANGLE Metal Apple M4 Pro, 1440×900), aucun décor retiré, aucun shader ajouté.',
  source: 'Mesure publiée de la vague 65 ; protocole dans gameV152Render.ts ; tableau #render-perf-v152-table.',
};

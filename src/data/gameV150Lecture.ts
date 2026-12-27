// VAGUE 63 — lecture de la v1.50.0 : chaque chiffre et chaque règle viennent de game-src
// (level/level.ts : RoomLayout, ROOM_LAYOUT_NAMES 24 entrées, FORCED_LAYOUT, layoutBlocks,
// dressV150Layout ; engine/renderData.ts : CHAPTER_AMBIENCE, ambienceIndexForLevel ;
// levels.ts : CHAPTER_LEVEL_NAMES, LEVEL_META, levelHasSecret ; version.ts : 1.50.0).
// Deux écarts relevés dans le code face aux commentaires de la v1.50 :
//   1. FORCED_LAYOUT[46] = « jube » porte sur 5-07, qui s'appelle LE TRÔNE VIDE (LES MARCHES D'OR
//      est 5-08) ;
//   2. ambienceIndexForLevel renvoie REFLUX DE CUIVRE (index 9) pour les slots 2 et 9 du chapitre 7
//      (ch === 6) sur des index 0-based : index 62 = 7-03 et index 69 = 7-10. 7-02 (61) et 7-09 (68)
//      gardent SEUIL DE CUIVRE (index 6).
// La trame est la mesure publiée de la v1.50 pour la 6-06 HAUTE, pas une nouvelle mesure.

export interface V150SalleReading {
  id: string;
  /** Rang dans ROOM_LAYOUT_NAMES (22e, 23e, 24e). */
  rank: string;
  name: string;
  code: string;
  /** Index 0-based du niveau dans LEVEL_META (= niveau - 1). */
  index: string;
  levelName: string;
  chapter: string;
  ambience: string;
  tag: string;
  /** Ce que la salle impose (géométrie et collisions lues dans layoutBlocks). */
  imposes: string;
  /** Comment on y survit. */
  survit: string;
  /** Où on la rencontre. */
  rencontre: string;
  numbers: [string, string][];
  source: string;
}

export const V150_SALLES_READING: V150SalleReading[] = [
  {
    id: 'jube',
    rank: '22',
    name: 'JUBÉ DES ORANTS',
    code: '5-07',
    index: 'index 46',
    levelName: 'LE TRÔNE VIDE',
    chapter: 'CHAPITRE 5 — LE PANTHÉON',
    ambience: 'AURORE D’IVOIRE (index 4, ambiance du chapitre)',
    tag: 'DEUX NIVEAUX RELIÉS, ALLÉE DE 2,8 m',
    imposes:
      'Deux niveaux reliés. Deux galeries latérales surélevées de 0,9 m (3,4 m de large, à x ± (w − 1,9), de z = −0,46 l à −0,82 l) longent les murs, et une tribune du fond de 0,9 m (2,2 m de profondeur, largeur (w − 1,9) × 2, z = −0,82 l) relie les deux galeries : on monte par les galeries ou par la tribune. Au sol, quatre balustrades de marbre de 1,6 × 1,35 × 0,7 m, à x ± 2,2 m et z = −0,34 l et −0,52 l, coupent la nef en deux rangées : ce sont des couvertures basses de 1,35 m, pas des murs. Entre les deux balustrades de chaque rangée, l’allée centrale reste libre sur 2,8 m. Tous ces blocs sont solides (solid) et taillés dans le marbre.',
    survit:
      'Traverse par l’allée centrale de 2,8 m, ouverte de bout en bout, et sers-toi des deux rangées de balustrades (z = −0,34 l et −0,52 l) comme couvertures basses : passe d’une rangée à l’autre dès qu’un tir te cherche. Pour prendre la hauteur, monte sur une galerie (0,9 m) ou par la tribune du fond : la tribune relie les deux galeries et fait passer d’un côté à l’autre sans redescendre dans la nef. Les blocs de 0,9 m et de 1,35 m sont pleins : ils arrêtent les tirs bas et les ennemis au sol ; en haut d’une galerie, tu vois la nef par-dessus les balustrades.',
    rencontre:
      '5-07 (LE TRÔNE VIDE), chapitre 5 LE PANTHÉON, index 46. FORCED_LAYOUT[46] = « jube » : c’est le seul niveau qui porte la disposition. Ce n’est ni un niveau à gardien de salle ni une fin de chapitre, et 6-06 (la salle de trame) reste sur sa disposition. Ambiance : AURORE D’IVOIRE (index 4), l’ambiance de son chapitre. Correction relue dans le code : le commentaire de FORCED_LAYOUT nomme LES MARCHES D’OR ; l’index 46 est 5-07, LE TRÔNE VIDE (LES MARCHES D’OR est 5-08).',
    numbers: [
      ['GALERIES', '2 latérales, 0,9 m de haut, 3,4 m de large, z de −0,46 l à −0,82 l, à x ± (w − 1,9)'],
      ['TRIBUNE', '0,9 m de haut, 2,2 m de profondeur, largeur (w − 1,9) × 2, z = −0,82 l ; relie les deux galeries'],
      ['BALUSTRADES', '4, marbre, 1,6 × 1,35 × 0,7 m, à x ± 2,2 m, z = −0,34 l et −0,52 l'],
      ['ALLÉE CENTRALE', '2,8 m libres entre les balustrades (x de −1,4 m à +1,4 m)'],
      ['MATIÈRE', 'marbre pour les blocs (solid) ; décor marbre, laiton et or'],
      ['NIVEAU', '5-07 LE TRÔNE VIDE (index 46) — FORCED_LAYOUT[46] = « jube »'],
      ['AMBIANCE', 'AURORE D’IVOIRE (index 4)'],
    ],
    source:
      'level/level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV150Layout ; levels.ts : CHAPTER_LEVEL_NAMES ; engine/renderData.ts : ambienceIndexForLevel.',
  },
  {
    id: 'tremie',
    rank: '23',
    name: 'TRÉMIE DES ROUAGES',
    code: '6-02',
    index: 'index 51',
    levelName: 'LES GRANDS ROUAGES',
    chapter: 'CHAPITRE 6 — LA MACHINE-MONDE',
    ambience: 'CŒUR DE CUIVRE (index 5, ambiance du chapitre)',
    tag: 'DEUX PASSERELLES DE 1,9 m',
    imposes:
      'Une tranchée de 0,95 m de haut et 3,4 m de profondeur barre la salle en travers, à z = −0,5 l, en trois blocs : deux blocs latéraux qui vont de |x| = 3,0 m jusqu’aux murs, et un bloc central de 2,2 m de large. Il ne reste que deux passerelles de 1,9 m de large, centrées à x ± 2,05 m. Deux piliers de rouages de 2,0 × 1,6 × 2,0 m, à x ± (w − 2,8) et z = −0,78 l, couvrent l’arrière de la salle. C’est une salle de goulets : le passage tombe à 1,9 m de large, et deux flux qui se croisent n’ont pas la place. Les blocs sont solides (solid), en acier.',
    survit:
      'Choisis ta passerelle tôt (celle de gauche ou celle de droite, x ± 2,05 m) et traverse sans t’arrêter : 1,9 m de large sur 3,4 m de profondeur, c’est court, mais on n’y esquive pas. N’entre pas sur une passerelle avec une vague ou des projectiles déjà annoncés : attends l’ouverture ou nettoie d’abord depuis le bord de la tranchée. Une fois de l’autre côté, sers-toi des deux piliers de rouages (1,6 m de haut) comme couvertures. Les blocs de la tranchée (0,95 m) sont pleins : ils arrêtent les tirs bas, ils ne se franchissent pas.',
    rencontre:
      '6-02 (LES GRANDS ROUAGES), chapitre 6 LA MACHINE-MONDE, index 51. FORCED_LAYOUT[51] = « tremie » : un seul niveau. Hors niveau à gardien de salle et hors fin de chapitre ; 6-06 (la salle de trame) reste sur sa disposition. Ambiance : CŒUR DE CUIVRE (index 5), l’ambiance de son chapitre.',
    numbers: [
      ['TRANCHÉE', '0,95 m de haut, 3,4 m de profondeur, à z = −0,5 l'],
      ['BLOCS', '3 : deux latéraux de |x| = 3,0 m au mur, un central de 2,2 m'],
      ['PASSERELLES', '2, de 1,9 m de large, centrées à x ± 2,05 m'],
      ['PILIERS', '2 piliers de rouages, 2,0 × 1,6 × 2,0 m, à x ± (w − 2,8), z = −0,78 l'],
      ['MATIÈRE', 'acier pour les blocs (solid) ; décor plaques noires mates, turquoise et cuivre'],
      ['NIVEAU', '6-02 LES GRANDS ROUAGES (index 51) — FORCED_LAYOUT[51] = « tremie »'],
      ['AMBIANCE', 'CŒUR DE CUIVRE (index 5)'],
    ],
    source:
      'level/level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV150Layout ; levels.ts : CHAPTER_LEVEL_NAMES ; engine/renderData.ts : ambienceIndexForLevel.',
  },
  {
    id: 'pont',
    rank: '24',
    name: 'PONT DE CUIVRE',
    code: '7-09',
    index: 'index 68',
    levelName: 'LE GRAND PASSAGE',
    chapter: 'CHAPITRE 7 — LA PORTE DE CUIVRE',
    ambience: 'SEUIL DE CUIVRE (index 6) — le code donne REFLUX DE CUIVRE à 7-03 et 7-10 (voir la fiche)',
    tag: 'UNE SEULE PASSERELLE DE 2,6 m',
    imposes:
      'Une seule traversée. Une tranchée de 0,9 m de haut occupe la travée centrale, de z = −0,31 l à −0,73 l, en deux blocs qui vont de |x| = 1,3 m jusqu’aux murs de chaque côté. Il ne reste qu’une passerelle, de 2,6 m de large, au centre (x de −1,3 m à +1,3 m). Deux piliers de cuivre de 1,8 × 1,6 × 1,8 m, à x ± 2,8 m et z = −0,86 l, couvrent la sortie du pont. Plus large que les passerelles de la TRÉMIE (2,6 m contre 1,9 m), mais unique : tout le monde passe par la même bande de 2,6 m. Les blocs sont solides (solid), en laiton.',
    survit:
      'La traversée est unique : engage-toi quand la voie est libre et ne t’arrête pas au milieu de la passerelle de 2,6 m. Tiens l’axe : les blocs de la tranchée (0,9 m) sont pleins, et une poussée latérale peut te faire descendre du pont. Après le pont, sers-toi des piliers de cuivre (x ± 2,8 m, z = −0,86 l, 1,6 m de haut) comme couvertures de sortie. Les deux tranchées latérales sont solides : elles arrêtent les tirs bas des deux côtés.',
    rencontre:
      '7-09 (LE GRAND PASSAGE), chapitre 7 LA PORTE DE CUIVRE, index 68. FORCED_LAYOUT[68] = « pont » : un seul niveau. Hors gardien de salle et hors fin de chapitre. Ambiance relue dans le code : 7-09 (index 68, slot 8) garde SEUIL DE CUIVRE (index 6) ; ambienceIndexForLevel renvoie REFLUX DE CUIVRE (index 9) pour les index 62 (7-03) et 69 (7-10). Voir la fiche REFLUX DE CUIVRE ci-dessous.',
    numbers: [
      ['TRANCHÉE', '0,9 m de haut, de z = −0,31 l à −0,73 l, de |x| = 1,3 m au mur'],
      ['PASSERELLE', '1 seule, 2,6 m de large, au centre (x de −1,3 m à +1,3 m)'],
      ['PILIERS', '2 piliers de cuivre, 1,8 × 1,6 × 1,8 m, à x ± 2,8 m, z = −0,86 l'],
      ['MATIÈRE', 'laiton pour les blocs (solid) ; décor cuivre, vert-de-gris et patine'],
      ['NIVEAU', '7-09 LE GRAND PASSAGE (index 68) — FORCED_LAYOUT[68] = « pont »'],
      ['AMBIANCE', 'SEUIL DE CUIVRE (index 6) ; REFLUX DE CUIVRE = index 9, code : 7-03 et 7-10'],
    ],
    source:
      'level/level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV150Layout ; levels.ts : CHAPTER_LEVEL_NAMES ; engine/renderData.ts : ambienceIndexForLevel.',
  },
];

export interface V150AmbienceReading {
  id: string;
  name: string;
  index: string;
  role: string;
  imposes: string;
  survit: string;
  where: string;
  numbers: [string, string][];
  source: string;
}

export const V150_AMBIANCE_READING: V150AmbienceReading = {
  id: 'reflux-cuivre',
  name: 'REFLUX DE CUIVRE',
  index: 'CHAPTER_AMBIENCE[9]',
  role: 'Dixième ambiance — propre au chapitre 7 (index 9), après NUIT DE BRAISES ÉTOUFFÉES',
  imposes:
    'Une brume vert-de-gris dense et froide (0x0e2622, densité 0,017), plus dense que SEUIL DE CUIVRE (0,012). La lumière est froide : ambiante 0x88b0a8 (0,68), hémisphérique 0x9ad8c4 / 0x1a140c (0,8), soleil de cuivre pâle 0xffc080 (0,66) ; un contre-jour cuivré chaud 0xffa050 (0,5) est placé à l’opposé du soleil ; lampe 0xffe6c8 (14). Le dôme prend un horizon de patine 0x3a9a86, un zénith 0x06222a, un soleil 0xffc890 et 0,72 d’étoiles ; l’air porte des moucherons 0x9fe8cc. L’étalonnage tire les ombres vers le vert-bleu ([0,86, 1,02, 1,1]) et les hautes lumières vers le cuivre ([1,12, 1,02, 0,86]) : exposition 0,8, contraste 1,2, saturation 1,08, bloom 0,56 (seuil 0,82), vignette 0,72.',
  survit:
    'La brume à 0,017 et la vignette à 0,72 mangent les détails au loin : lis les lueurs et les liserés (turquoise, cuivre, patine) plutôt que les silhouettes. Le contre-jour 0xffa050 placé derrière la scène détache les bords éclairés : un ennemi à contre-jour se lit à son contour. Les surfaces de cuivre ressortent en hautes lumières ; les ombres restent froides. Rien n’est ajouté au décor ni aux collisions par l’ambiance : elle ne change que la lumière, la brume, le dôme, l’air et l’étalonnage.',
  where:
    'Index 9 de CHAPTER_AMBIENCE, la dixième entrée du tableau. ambienceIndexForLevel la renvoie pour le chapitre 7 (ch === 6) aux slots 2 et 9, sur des index de niveau 0-based : index 62 (7-03, LA FONTE DES CLOCHES) et index 69 (7-10, LA PORTE DE CUIVRE). Correction relue dans le code : le commentaire de renderData.ts et la section v1.50 annoncent 7-02 et 7-09 ; or 7-02 = index 61 (slot 1) et 7-09 = index 68 (slot 8), qui gardent SEUIL DE CUIVRE (index 6). CHAPTER_AMBIENCE_COUNT reste 7 (les sept ambiances historiques, une par chapitre) ; le tableau CHAPTER_AMBIENCE compte 10 entrées, d’où « 10 ambiances ».',
  numbers: [
    ['BRUME', '0x0e2622, densité 0,017 (SEUIL DE CUIVRE : 0,012) ; fond 0x081614'],
    ['LUMIÈRE', 'ambiante 0x88b0a8 (0,68) ; hémisphérique 0x9ad8c4 / 0x1a140c (0,8) ; soleil 0xffc080 (0,66) ; contre-jour 0xffa050 (0,5) ; lampe 0xffe6c8 (14)'],
    ['DÔME ET AIR', 'zénith 0x06222a, horizon 0x3a9a86, nadir 0x081412, soleil 0xffc890, 0,72 d’étoiles ; moucherons 0x9fe8cc (taille 0,062, montée 0,2)'],
    ['ENVIRONNEMENT PBR', '0x2a8a7a / 0x0a1614 / 0xffb060'],
    ['ÉTALONNAGE', 'exposition 0,8 ; contraste 1,2 ; saturation 1,08 ; bloom 0,56 (seuil 0,82) ; vignette 0,72 ; grain 0,05 ; traînée 0,12 ; courbe 0,22'],
    ['TEINTES', 'teinte [0,92, 1,04, 1] ; ombres [0,86, 1,02, 1,1] ; hautes lumières [1,12, 1,02, 0,86] ; halo [0,7, 1, 0,9]'],
    ['TABLEAU', 'CHAPTER_AMBIENCE[9], 10 entrées ; CHAPTER_AMBIENCE_COUNT = 7'],
    ['NIVEAUX (CODE)', 'index 62 (7-03) et 69 (7-10) ; 7-02 et 7-09 gardent SEUIL DE CUIVRE (index 6)'],
  ],
  source:
    'engine/renderData.ts : CHAPTER_AMBIENCE, CHAPTER_AMBIENCE_COUNT, ambienceForChapter, ambienceIndexForLevel ; levels.ts : LEVEL_META (codes et index) ; game.ts : updatePost → ambienceIndexForLevel(this.currentLevel).',
};

export const V150_COUNTERS_READING: [string, string][] = [
  ['DISPOSITIONS DE SALLE', '24 (ROOM_LAYOUT_NAMES, 21 avant la v1.50 : +3 — JUBÉ DES ORANTS, TRÉMIE DES ROUAGES, PONT DE CUIVRE)'],
  ['AMBIANCES', '10 (CHAPTER_AMBIENCE : 7 ambiances de chapitre + AUBE DE CUIVRE + NUIT DE BRAISES ÉTOUFFÉES + REFLUX DE CUIVRE)'],
  ['BOSS', '84 au total : 70 boss de niveau + 14 gardiens de salle'],
  ['GARDIENS DE SALLE', '14 (ROOM_BOSSES ; aucun nouveau gardien en v1.50)'],
  ['MUSÉE', '14/14 gardiens de salle'],
  ['ESPÈCES', '60 (enemyRoster.ts ; aucune espèce neuve en v1.50)'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CHAPITRES', '7 (LE PRÉLUDE à LA PORTE DE CUIVRE)'],
];

export const V150_PERF_READING = {
  title: 'LA TRAME DE LA v1.50 (6-06 HAUTE) — LE BUDGET DE 13 ms EST RESPECTÉ',
  text: '6-06 HAUTE : 10,3 ms de médiane / 12,6 ms de p95, 245 appels, 100 314 triangles, 53 programmes. C’est la mesure publiée de la v1.50. Elle est sous le budget de 13 ms. Référence v1.49 : 9,0 ms de médiane / 15,1 ms de p95, 244 appels, 100 206 triangles.',
  frank:
    'Franchement : l’écart avec la v1.49 est dans la mesure, et la 6-06 n’a pas changé. La salle 6-06 garde sa disposition (GALERIES DE CONDUITES), son ambiance (CŒUR DE CUIVRE), ses espèces et tout son décor ; les trois salles neuves sont en 5-07, 6-02 et 7-09. Entre les deux mesures, la médiane passe de 9,0 à 10,3 ms, le p95 de 15,1 à 12,6 ms, les appels de 244 à 245 et les triangles de 100 206 à 100 314 (+108, soit +0,1 %). Aucun décor n’a été retiré, aucun shader n’a été ajouté. C’est une mesure unique sur 6-06 ; les salles neuves n’ont pas été mesurées une par une.',
  source: 'Mesure publiée de la vague 63 ; protocole dans gameV150Render.ts ; tableau #render-perf-v150-table.',
};

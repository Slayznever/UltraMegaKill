// VAGUE 60 — lecture de la v1.47.0 : chaque chiffre et chaque règle viennent de game-src
// (enemyRoster.ts ; enemies.ts : aiRepiqueur, aiSoufflerie, aiClou, clouBoom, aiTisserand,
// updateWires, aiSalleSoupirail, startSoupirailBreath, addSoupirailPuddle, updateSoupirail, takeDamage ;
// bossData.ts : ROOM_BOSSES ; level/level.ts : V147_FORCED, V147_POOL_CHAPTER, FORCED_LAYOUT,
// roomLayoutFor, layoutBlocks, dressV147Layout, dressV147bLayout ; engine/renderData.ts :
// CHAPTER_AMBIENCE, ambienceIndexForLevel ; game.ts : Survie). Les chiffres de trame viennent
// de la mesure publiée de la vague 60 (commit bf307f2, tableau #render-perf-v147-table).

export interface V147SpeciesReading {
  id: string;
  name: string;
  hp: string;
  role: string;
  /** Ce qu'elle fait (comportement et chiffres lus dans le code). */
  does: string;
  /** Comment on la contre. */
  counter: string;
  /** Niveaux où elle est posée en dur (level.ts, V147_FORCED), pool et Survie. */
  where: string;
  /** Fichiers et fonctions relus dans game-src. */
  source: string;
}

export const V147_SPECIES_READING: V147SpeciesReading[] = [
  {
    id: 'repiqueur',
    name: 'REPIQUEUR',
    hp: '26 PV',
    role: 'Crabe des murs et des piliers',
    does: 'Il se déplace en crabe, de côté, le long des murs et des piliers, collé à la surface la plus proche (il reste au sol : le moteur ne lui fait pas grimper les murs), à 3,0 m/s ; au-delà de 12 m il avance aussi vers le joueur. Toutes les 1,6 à 2,2 s, à moins de 16 m et avec ligne de vue, il télégraphie 0,45 s (cercle vert pâle à ses pieds), puis tire un petit trait droit et lent : 5 dégâts, 16 m/s. Un coup au corps à corps ou un tir le décroche : il tombe au sol et reste 1 s sans riposter avant de remonter. En Survie, il arrive à la vague 12 (2 au plus jusqu’à la vague 15, 3 dès la vague 16).',
    counter: 'Un tir ou une touche au corps à corps le décroche : il reste 1 s au sol, sans riposter, offert aux coups. Sinon, un pas de côté suffit : le trait est droit et lent (16 m/s).',
    where: '1-02, 1-03, 1-04 et 1-06 (posé en dur dans level.ts, V147_FORCED) ; aussi dans le pool du chapitre 1 (paliers 2 à 5 (stage 1 à 4), dès le 4e niveau (1-04)) et en Survie à la vague 12.',
    source: 'enemyRoster.ts (repiqueur) ; enemies.ts (aiRepiqueur, takeDamage) ; level.ts (V147_FORCED, V147_POOL_CHAPTER) ; game.ts (Survie).',
  },
  {
    id: 'soufflerie',
    name: 'LA SOUFFLERIE',
    hp: '48 PV',
    role: 'Souffle de vapeur en cône',
    does: 'Immobile la plupart du temps, elle se traîne vers le joueur à 1,8 m/s quand il est à plus de 11 m. À moins de 12 m, elle gonfle 0,9 s : sa bouche s’illumine et un télégraphe en cône au sol est orienté vers le joueur au début de l’armement ; elle ne peut pas se retourner pendant ce temps. Puis elle envoie un cône de vapeur brûlante de 9 m de long sur 11 m de large (12 m/s) : 8 dégâts et une poussée qui repousse le joueur. Recharge 2,4 à 3,0 s. En Survie, elle arrive à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Passe sur les flancs : elle ne peut pas se retourner pendant les 0,9 s, le cône reste verrouillé sur sa direction de départ. Ou attaque-la pendant qu’elle gonfle : elle reste immobile 0,9 s.',
    where: '2-02, 2-03, 2-04 et 2-06 (posé en dur, V147_FORCED) ; aussi dans le pool du chapitre 2 (paliers 2 à 5 (stage 1 à 4), dès le 4e niveau (2-04)) et en Survie à la vague 14.',
    source: 'enemyRoster.ts (soufflerie) ; enemies.ts (aiSoufflerie) ; level.ts (V147_FORCED, V147_POOL_CHAPTER) ; game.ts (Survie).',
  },
  {
    id: 'clou',
    name: 'LE CLOU',
    hp: '22 PV',
    role: 'Chargeur qui se fait sauter',
    does: 'Il court droit sur le joueur à 5,2 m/s. À moins de 2 m, il se plante au sol et télégraphie 0,8 s (cercle rouge de 2,6 m), puis explose : 18 dégâts dans le cercle, et il meurt (sans butin ni compteur de kill). Tué avant de se planter, il ne fait rien ; il n’a pas d’autre attaque. En Survie, il arrive à la vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14).',
    counter: 'Tue-le pendant sa course, ou sors du cercle rouge de 2,6 m avant la fin des 0,8 s.',
    where: '3-02, 3-03, 3-04 et 3-06 (posé en dur, V147_FORCED) ; aussi dans le pool du chapitre 3 (paliers 2 à 5 (stage 1 à 4), dès le 4e niveau (3-04)) et en Survie à la vague 12.',
    source: 'enemyRoster.ts (clou) ; enemies.ts (aiClou, clouBoom) ; level.ts (V147_FORCED, V147_POOL_CHAPTER) ; game.ts (Survie).',
  },
  {
    id: 'tisserand',
    name: 'LE TISSERAND',
    hp: '56 PV',
    role: 'Fil coupant mur à mur',
    does: 'Il se poste à 7 à 12 m, s’immobilise et tend un fil entre deux murs de la salle : 2,5 s pour le poser, avec un télégraphe lumineux le long du trajet. Traverser le fil coupe : 7 dégâts, et le joueur est ralenti de moitié pendant 1,5 s. Deux fils au maximum (il les pose entre 5 et 14 m), en plus de sa marche à 2,6 m/s ; tous les fils tombent quand il meurt. En Survie, il arrive à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16).',
    counter: 'Tue-le vite : ses fils tombent avec lui. Sinon, passe par un endroit de la salle où il n’y a pas de fil, ou saute par-dessus.',
    where: '4-02, 4-03, 4-04 et 4-06 (posé en dur, V147_FORCED) ; aussi dans le pool du chapitre 4 (paliers 2 à 5 (stage 1 à 4), dès le 4e niveau (4-04)) et en Survie à la vague 14.',
    source: 'enemyRoster.ts (tisserand) ; enemies.ts (aiTisserand, updateWires) ; level.ts (V147_FORCED, V147_POOL_CHAPTER) ; game.ts (Survie).',
  },
];

export const V147_SOUPIRAIL_READING = {
  id: 'soupirail',
  name: 'LE SOUPIRAIL',
  subtitle: 'Soufflets de froid du Coffre',
  facts: [
    ['SALLE', '2-09 (niveau 18), LE COFFRE — 13e entrée de ROOM_BOSSES, code de variante coop 13'],
    ['FORCE', '300 PV, type zone, récompense soin +40 PV, herse de salle comme les douze autres gardiens'],
    ['MUSÉE', '13/13 gardiens de salle ; 83 boss au total (70 de niveau + 13 de salle)'],
  ] as [string, string][],
  attacks: [
    {
      name: 'SOUFFLE DE GIVRE',
      text: 'Trois bouches de ventilation fixes autour du gardien crachent à tour de rôle. Pour chaque bouche : télégraphe 1,0 s (cône bleu clair au sol, verrouillé vers le joueur), puis le froid sort pendant 0,5 s — cône de 12 m de long sur 11 m de large, 14 dégâts et fort recul (18), un seul coup par souffle. Les trois bouches tirent l’une après l’autre avant la récupération.',
    },
    {
      name: 'FLAQUE DE GIVRE',
      text: 'Là où le cône est passé, une flaque de givre reste 6 s (deux cercles : rayon 3,3 à 6,5 m puis 4,3 à 10 m de la bouche ; trois flaques au plus). Dedans, la vitesse du joueur est divisée par deux (×0,5), sans dégât.',
    },
  ],
  window:
    'Fenêtre de récupération : 1,4 s après les trois bouches. Il s’ouvre alors et prend 1,5 fois les dégâts (×1,5). Recharge ensuite 1,6 à 2,2 s avant la série suivante ; il arme dès que le joueur est à moins de 26 m et flotte autour de lui (garde 9 à 12 m).',
  counter:
    'Sors du cône pendant le télégraphe de 1,0 s (le cône est verrouillé) et évite les flaques de givre qui ralentissent. Frappe pendant la récupération de 1,4 s où il prend 1,5 fois les dégâts.',
  source:
    'bossData.ts (ROOM_BOSSES, soupirail) ; enemies.ts (aiSalleSoupirail, startSoupirailBreath, addSoupirailPuddle, updateSoupirail, takeDamage) ; museum.ts (markRoomBoss).',
};

export interface V147LayoutReading {
  id: string;
  name: string;
  rooms: string;
  /** Ce qu'on voit dans la salle (dressV147Layout / dressV147bLayout, layoutBlocks). */
  sees: string;
  /** Sol et couverts (layoutBlocks). */
  floor: string;
  /** Ennemi ou gardien posé dans ces salles (V147_FORCED, V146_FORCED, ROOM_BOSSES). */
  lives: string;
}

export const V147_LAYOUTS_READING: V147LayoutReading[] = [
  {
    id: 'nef',
    name: 'NEF DES GALERIES',
    rooms: '1-02, 1-04, 2-05, 3-08, 3-10 et 4-05 (imposée en 1-04 et 3-08, tirée du sac des chapitres 1 à 4 pour les autres)',
    sees: 'Deux galeries basses (0,85 m) le long des murs, quatre piliers hauts (2,5 m) dans la nef, quatre grands arcs, deux puits de lumière froids tombant sur l’axe, colonnes engagées, corniches à liseré, câbles tendus et lanternes de chaîne dans l’axe, brume basse sous les galeries.',
    floor: 'L’axe central (4,5 m) et l’arène du gardien restent libres.',
    lives: 'REPIQUEUR posé en dur en 1-02 et en 1-04 ; 1-04 prend l’ambiance AUBE DE CUIVRE. Aucun gardien de salle dans cette disposition.',
  },
  {
    id: 'cour',
    name: 'COUR DES PILIERS',
    rooms: '2-02, 3-02 et 4-09 (imposée en 2-02 et 4-09, tirée du sac pour 3-02)',
    sees: 'Une grille de neuf piliers (3 × 3) hauts de 2,3 m avec chapiteaux, socles et liserés, des colliers de lumière sur certains piliers, des guirlandes de câbles entre les rangées, deux lanternes tendues au-dessus des allées et une corniche d’enceinte sur les murs.',
    floor: 'Couloirs de 3,9 m entre les colonnes ; l’arène du gardien reste vide.',
    lives: 'LA SOUFFLERIE posée en dur en 2-02, LE CLOU en 3-02. Aucun gardien de salle dans cette disposition.',
  },
  {
    id: 'cuves',
    name: 'HALLE AUX CUVES',
    rooms: '1-08, 2-08, 2-09, 3-04, 3-06 et 4-02 (imposée en 2-08 et 3-04, tirée du sac pour les autres)',
    sees: 'Deux rangées de trois cuves de fer de 2,6 m de diamètre sur 3,0 m de haut, à triple cerclage, couvercle luisant et anneau de chauffe, avec riser jusqu’au plafond, buée montante, conduites de liaison le long des murs, une lampe à arc au-dessus de l’allée et des bandes de danger au sol.',
    floor: 'Allée centrale (6,6 m) et bas-côtés libres.',
    lives: 'LE CLOU posé en dur en 3-04 et 3-06, LE TISSERAND en 4-02 ; en 2-09 vit LE SOUPIRAIL, treizième gardien de salle. 2-08 et 3-04 prennent respectivement AUBE DE CUIVRE et NUIT DE BRAISES ÉTOUFFÉES.',
  },
  {
    id: 'puits',
    name: 'PUITS DES PASSERELLES',
    rooms: '1-06, 2-07, 3-07, 4-03 et 4-10 (imposée en 1-06 et 4-03, tirée du sac pour les autres)',
    sees: 'Quatre regards sombres (1,95 m de côté, 0,95 m de haut) autour d’une croix de passerelles de 1,9 m de large : plaques noires au-dessus du vide, cadre d’acier et lueur froide des profondeurs, garde-corps à feu au sommet, poutres de rive, chaînes et lanternes, faisceau du plafond sur le puits et brume froide.',
    floor: 'On traverse le puits en croix sur les deux passerelles.',
    lives: 'REPIQUEUR posé en dur en 1-06, LE TISSERAND en 4-03 ; en 2-07 vit LE VERROU, gardien de salle. 4-03 prend NUIT DE BRAISES ÉTOUFFÉES.',
  },
  {
    id: 'rotonde',
    name: 'ROTONDE DES STATUES',
    rooms: '5-04, 5-05 et 5-08 (imposée en 5-04 et 5-08 ; le Panthéon remplace un pilier de son sac par la rotonde, qui sort en 5-05)',
    sees: 'Une estrade de marbre surélevée de 0,55 m à marches aux deux extrémités et liseré d’or, six colonnes de marbre de 2,5 m autour d’un obélisque d’or de 4,2 m, chapiteaux et colliers d’or, lustre annulaire à six cierges, deux arcs dorés et un puits de lumière sur l’estrade, marbre et or du Panthéon.',
    floor: 'On monte sur l’estrade par les deux extrémités ; l’arène du gardien reste libre.',
    lives: 'BASCULEUR posé en dur en 5-04, PORTE-SCEAU en 5-08 ; en 5-05 vit LA COURONNE, gardien de salle.',
  },
  {
    id: 'conduites',
    name: 'GALERIES DE CONDUITES',
    rooms: '6-04, 6-08, 6-09, 7-04, 7-06 et 7-08 (imposée en 6-04, 6-08, 7-04 et 7-08 ; entrée du sac de la Machine-Monde et de la Porte de Cuivre, qui sort en 6-09 et 7-06)',
    sees: 'Deux galeries latérales surélevées de 1,15 m avec garde-corps à poteaux et liserés turquoise, quatre piles de conduites de 2,2 m à brides et manomètres luisants, un collecteur central bas de 0,95 m, des grands collecteurs muraux à colliers, des traverses de conduites au plafond, deux lampes à arc et de la buée qui monte des piles.',
    floor: 'On saute le collecteur central ; l’axe et l’arène du gardien restent libres.',
    lives: 'PORTE-SCEAU posé en dur en 6-04 ; en 6-09 vit LE CONTREPOIDS, en 7-06 LE LIEN (gardiens de salle). Fonte, cuivre et turquoise de la Machine-Monde et de la Porte de Cuivre.',
  },
];

export const V147_AMBIENCES_READING = [
  {
    id: 'aube-cuivre',
    name: 'AUBE DE CUIVRE',
    levels: '1-04, 1-08, 2-03, 2-05, 2-08 et 2-10',
    text: 'Index 7 de CHAPTER_AMBIENCE. Ciel vert-de-gris (0x0e3240), horizon de cuivre (0xe08a5a), contre-jour cyan (0x4fe0c8), brume 0x10282a de densité 0,014, étoiles 0,28, exposition 0,86, poussière en suspension (airKind dust).',
    lives: '1-04 (NEF DES GALERIES, REPIQUEUR en dur), 1-08 et 2-08 (HALLE AUX CUVES), 2-03 (salle ouverte, LA SOUFFLERIE en dur), 2-05 (NEF DES GALERIES), 2-10 (SALLE DES COFFRES).',
  },
  {
    id: 'braises-etouffees',
    name: 'NUIT DE BRAISES ÉTOUFFÉES',
    levels: '3-03, 3-04, 3-06, 3-08, 3-10, 4-03, 4-07 et 4-10',
    text: 'Index 8 de CHAPTER_AMBIENCE. Nuit étoilée (0,85), horizon 0x6a2a18, exposition 0,74, saturation 0,90, brume 0x1c1112 de densité 0,019, contre-jour 0xff5a2a, braises lentes (airKind embers).',
    lives: '3-03, 3-04 et 3-06 (LE CLOU en dur, dont 3-04 et 3-06 en HALLE AUX CUVES), 3-08 et 3-10 (NEF DES GALERIES), 4-03 et 4-10 (PUITS DES PASSERELLES, LE TISSERAND en dur en 4-03), 4-07 (ÎLOTS SÉPARÉS).',
  },
] as const;

export const V147_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '56 (enemyRoster.ts, 52 avant la v1.47)'],
  ['BOSS', '83 au total : 70 boss de niveau + 13 gardiens de salle'],
  ['GARDIENS DE SALLE', '13 (ROOM_BOSSES, LE SOUPIRAIL est le 13e)'],
  ['DISPOSITIONS DE SALLE', '21 (ROOM_LAYOUT_NAMES, 19 avant le lot 4)'],
  ['AMBIANCES', '9 (7 ambiances de chapitre + AUBE DE CUIVRE + NUIT DE BRAISES ÉTOUFFÉES)'],
  ['MUSÉE', '13/13 gardiens de salle'],
  ['CRÂNES D’OR', '57 (levels.ts)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
];

export const V147_PERF_READING = {
  title: 'LA TRAME DU LOT 4 (6-06 HAUTE)',
  text: '6-06 HAUTE, profil 24/6, 12 ennemis vivants : 8,3 ms de médiane / 12,6 ms de p95, 93 appels, 80 916 triangles, 56 programmes. Lot 3 (même protocole) : 9,2 ms / 11,4 ms, 93 appels, 75 996 triangles. v1.46 (protocole 16/6) : 10,7 ms / 23,7 ms, 293 appels, 93 486 triangles, 54 programmes.',
  cloud:
    'Ces chiffres viennent d’un navigateur cloud (Chromium, ANGLE Metal Apple M4 Pro, 1440×900), pas de la machine d’un joueur. Ce sont trois passes distinctes : la médiane baisse (10,7 → 9,2 → 8,3 ms) mais les triangles bougent (93 486 → 75 996 → 80 916) sans changement du code de la 6-06. Aucun gain n’est revendiqué ; seule la tenue sous la référence v1.46 est constatée.',
  source: 'Tableau #render-perf-v147-table (mesure publiée de la vague 60, commit bf307f2) ; protocole dans gameV147Render.ts.',
};

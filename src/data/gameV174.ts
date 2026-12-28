// v1.74.0 : deux nouvelles espèces (LA BRIDE 98e, LA CHAPELLE 99e ; 97 → 99), un 23e gardien
// de salle (LE TREUIL, 1-03 LE CONVOYEUR, LE PRÉLUDE, 290 PV, soin +40 PV, code coop 23 ;
// musée 22/22 → 23/23) et une 40e disposition de salle (LE CALVAIRE, 4-08 LES NOYÉS et 7-03 LA FONTE DES CLOCHES).
// Réparations : commentaire de la fiche de LE BATTANT (v1.73), 8 apparitions forcées v1.67–v1.69 qui chevauchaient une
// caisse ou un baril, 2 paires trop serrées (LE BÛCHER / L’AURÉOLE en 6-02, LE VITRAIL / LE DÉDOUBLÉ en 2-03) et
// 2 voisinages trop courts (LE BÛCHER / LE PISTEUR en 3-05, LE TOURNIQUET / LE BOURRON en 4-06).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts. Légendes des captures écrites après ouverture des images.

export interface V174Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V174_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LA BRIDE — 98e ESPÈCE, 46 PV, NE PAS DASHER PENDANT SON ARMEMENT',
    text:
      'enemyRoster.ts (type bride, vague v1.74) : 46 PV, 3,4 m/s, rayon 0,58 m, hauteur 1,85 m, couleur 0xd85a78, cadavre 0x5a1e2e, soin 20, 490 points, chapitre 5 = LE PANTHÉON, première apparition en 5-02 LES COLONNES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiBride) : elle garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s un cercle rose 0xff5a8a à liseré sombre verrouillé sur la position du joueur au début de l’armement, qui grandit de 0,8 à 4,6 m. À la fin des 1,1 s, 10 dégâts non parables une seule fois si tu es dans le cercle (distance au point verrouillé ≤ 4,6 m, |Δy| < 2,6 m) OU si tu as dashé pendant l’armement à 16 m ou moins d’elle (BRIDE_DASH_RANGE = 16, distance ≤ 16 m) : sortir du cercle à pied est le seul contre. Frappe 0,35 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Placement forcé : 5-02 LES COLONNES (41, à p.x − 8,0), 5-07 LE TRÔNE VIDE (46), 6-05 L’HORLOGE MÈRE (54) et 7-05 LA SALLE DES SERRURES (64), à (p.x + 7,8 ; −8,5).',
  },
  {
    num: '02',
    title: 'LA CHAPELLE — 99e ESPÈCE, 56 PV, TOUT LE GRAND CERCLE EST LÉTAL SAUF LE PETIT CERCLE VERT',
    text:
      'enemyRoster.ts (type chapelle, vague v1.74) : 56 PV, 3,3 m/s, rayon 0,60 m, hauteur 2,00 m, couleur 0xb0a0e8, cadavre 0x40386a, soin 22, 560 points, chapitre 5 = LE PANTHÉON, première apparition en 5-04 LA NEF BLANCHE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiChapelle) : elle garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 1,4 s un grand cercle rouge 0xff5a7a centré sur elle, qui grandit de 0,8 à 15,0 m, et un petit cercle vert 0x7dffb0 de 0,8 à 1,7 m placé à 6,0 m d’elle (chapelleRefuge : douze directions dans l’ordre entrée (0°), fond (180°), +x (90°), −x (−90°), puis les obliques 30°, −30°, 150°, −150°, 60°, −60°, 120°, −120° ; une direction est retenue si le point est à z ≤ −1,0 et libre avec 1,5 m de marge, sinon le refuge se replie à 6,0 m vers le fond). À la fin des 1,4 s, 12 dégâts non parables une seule fois si tu es dans le grand cercle (distance à elle ≤ 15,0 m, |Δy| < 2,6 m) sans être dans le petit (distance à son centre > 1,7 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Placement forcé : 5-04 LA NEF BLANCHE (43), 6-08 LA DYNAMO (57) et 7-02 LES PASSAGES (61) à (p.x − 7,8 ; −8,5), 7-09 LE GRAND PASSAGE (68) à (p.x − 4,6 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE TREUIL — 23e GARDIEN DE SALLE, 1-03 LE CONVOYEUR (LE PRÉLUDE), 290 PV',
    text:
      'bossData.ts (ROOM_BOSSES, id treuil, chapitre 1 = LE PRÉLUDE, niveau 2 = 1-03 LE CONVOYEUR) : 290 PV, type zone, soin +40 PV, 1 500 points (CFG.salle), code coop 23. enemies.ts (aiSalleTreuil) : quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur) et le gardien surgit à (x ; zDoor + 5 m) ; il garde 8 à 13 m à 0,55 × la vitesse de CFG.salle. DEUX ATTAQUES ALTERNÉES. LA CORDE (nextAtk 1, premier armement) : armement 1,0 s, six cercles bleu acier 0x8ad8ff à liseré sombre de 1,4 m (ils grandissent de 0,8 à 1,4 m), centrés à 3,6 m de lui tous les 60° ; 12 dégâts non parables si tu restes dans un des six cercles (distance au centre ≤ 1,4 m, |Δy| < 2,6 m) ; un cercle dont le centre est au-delà de la herse (z < zDoor + 0,55) ou à z > −0,4, ou dans un solide (marge 0,2 m), est écarté : ni dessiné ni blessant ; le centre (à 2,2 m de lui ou moins) et l’extérieur (à plus de 5,0 m) ne craignent rien. LA MANILLE (nextAtk 0) : armement 0,95 s, un cercle 0x8ad8ff de 2,6 m centré sous lui (1,8 → 2,6 m) et un cercle de 3,0 m sur la position du joueur verrouillée au début de l’armement (1,6 → 3,0 m) ; 13 dégâts non parables si tu es dans l’un des deux à la fin (|Δy| < 2,6 m). Frappe 0,35 s, récupération 1,3 s (dégâts subis ×1,5), recharge 1,5 à 2,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné. LE PRÉLUDE passe de deux à trois gardiens (1-03 LE TREUIL, 1-06 LE FOURCHEUR, 1-09 LE BRASIER).',
  },
  {
    num: '04',
    title: 'LE CALVAIRE — 40e DISPOSITION, 4-08 LES NOYÉS ET 7-03 LA FONTE DES CLOCHES',
    text:
      'level/level.ts (RoomLayout calvaire, layoutBlocks) : une croix de cinq blocs SOLIDES au centre de la salle, à z = −0,56 × longueur : un noyau de 2,2 m de côté sur 0,95 m de haut et quatre bras de 2,7 m sur 1,5 m (1,6 m de haut) placés à 2,45 m du centre sur les quatre côtés ; le bord intérieur des bras touche le noyau (2,45 − 1,35 = 1,10 m = demi-noyau) : la croix s’étend de 1,1 à 3,8 m du centre, soit 7,6 m d’un bout à l’autre. Deux niveaux seulement l’utilisent : 4-08 LES NOYÉS (37, L’ABÎME, x 2616, largeur 11, longueur 32, zDoor = −10,88, zc = −17,92) et 7-03 LA FONTE DES CLOCHES (62, LA PORTE DE CUIVRE, x 5256, largeur 10, longueur 32, zDoor = −10,88, zc = −17,92). Dans les deux salles, la croix est derrière la herse et laisse 1,7 m de passage de chaque côté en 4-08 et 1,2 m en 7-03 entre l’extrémité des bras et les murs. Décor non solide (dressV174Layout) : liserés d’or en croix sur le noyau (1,9 m) et sur la crête des quatre bras (2,5 m), halos braise au bout des bras et au-dessus du noyau, faisceau d’ivoire, arche de marbre, brume dorée, deux lampes. En 4-08, L’ŒIL DE LA FAILLE du décor est au fond de l’arène, devant la herse (zDoor + 0,9 = −9,98) ; la croix, elle, est derrière la herse (z −17,92).',
  },
  {
    num: '05',
    title: 'RÉPARATIONS : COMMENTAIRE DE LA FICHE DE LE BATTANT, 8 CHEVAUCHEMENTS DE CAISSE OU DE BARIL, 2 PAIRES ET 2 VOISINAGES TROP SERRÉS',
    text:
      'enemies.ts (en-tête des gardiens de salle) : la ligne de la v1.73 (LE BATTANT) annonçait « chapitre 6 (LA MACHINE-MONDE, index 5) en 7-04 » ; elle dit maintenant « chapitre 7 (LA PORTE DE CUIVRE, index 6) en 7-04 LE PONT DE LAMES (niveau 63) », comme bossData.ts. L’ÉQUERRE (v1.70) annonce « chapitre 6 (LA MACHINE-MONDE, index 5) en 6-02 LES GRANDS ROUAGES (niveau 51) » : c’est exact (bossData.ts : chapter 5, level 51), rien n’est changé pour elle. level/level.ts (apparitions forcées v1.67, v1.68, v1.69) : LE PROJECTEUR de 1-03 (2), 2-05 (14) et 3-03 (22) chevauchait un baril à +8,9 → −6,3, −4,0, −8,0 ; LE VITRAIL de 2-03 (12) chevauchait un baril et LE DÉDOUBLÉ voisin (0,1 m) → −6,0, et celui de 3-07 (26) chevauchait deux caisses → +6,6 ; LE BÛCHER de 2-04 (13) chevauchait un baril → −8,0 ; LE DÉDOUBLÉ de 2-03 (12) chevauchait le même baril → −4,0, et celui de 3-07 (26) chevauchait deux caisses → +5,0 ; LE BÛCHER de 6-02 (51) était à 0,2 m de L’AURÉOLE → −8,0 ; LE BÛCHER de 3-05 (24) était à 0,8 m du PISTEUR → −8,0 ; LE TOURNIQUET de 4-06 (35) était à 1,0 m du BOURRON (−0,99 ; −9,5) → −5,5. Même z (−5,5 ou −8,5), mêmes types, mêmes effectifs : aucun chiffre de jeu ne change.',
  },
];

// Légendes relues image par image (captures 1440×900 du build v1.74.0). Seuls les niveaux et
// les noms qui apparaissent réellement sur l’image sont cités : « LA BRIDE » est écrit sur le
// panneau du fond de v174-a ; v174-b et v174-c ne montrent ni nom de niveau ni nom d’espèce.
export const V174_SHOTS: V174Shot[] = [
  {
    id: 'v174-a',
    src: 'img/captures/v174-a.webp',
    title: 'LA BRIDE — SALLE CLAIRE À PANNEAUX BLEUS BORDÉS D’OR (v1.74.0)',
    legend:
      'Salle claire vue à la première personne, 1440×900. À gauche, grands panneaux bleu nuit à rivets dans des cadres d’or, bandeaux jaunes et pilier blanc à base dorée ; au sol, une plinthe à bandes jaune et noir. Au centre, près du pilier, un robot voxel rose lumineux : tête carrée rose et rose clair, deux bras magenta levés de chaque côté de la tête, torse rouge sombre à carré rose luisant, jambes grises. Au fond au centre, un panneau sombre porte le texte « LA BRIDE ». Sur le sol, un grand anneau rose vif à liseré sombre passe au premier plan, coupé par les bords gauche et bas, et une dalle rose translucide est posée au premier plan. À droite : engrenages dorés au mur, grand bloc blanc, caisses brunes, écran cyan et chapiteaux dorés ; au plafond, poutres claires, lampes et anneau lumineux. HUD : TEMPS 0:07, KILLS 8, SECRETS 0/1, MORTS 0, POINTS 366 ; consigne « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. » ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. La capture montre le télégraphe en cours (anneau rose et dalle rose), pas un impact ni un PV perdu.',
    alt: 'Capture v1.74-a : salle claire à panneaux bleus bordés d’or ; au centre un robot voxel rose vif (tête carrée rose, bras magenta levés, torse sombre à carré rose luisant) ; panneau « LA BRIDE » au fond ; grand anneau rose vif au sol et dalle rose translucide au premier plan ; plinthe jaune et noire à gauche ; engrenages dorés et bloc blanc à droite ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v174-b',
    src: 'img/captures/v174-b.webp',
    title: 'SALLE RONDE SOMBRE : GRAND ANNEAU ROSE ET PETIT ANNEAU VERT AU SOL (v1.74.0)',
    legend:
      'Salle ronde sombre, vue à la première personne, 1440×900. Au centre, au fond dans une ouverture éclairée, une silhouette voxel claire se tient debout sur un socle sombre : tête blanche lumineuse, corps clair, bras clairs ; au-dessus d’elle, un petit panneau vert et une niche éclairée de vert. Sur le sol, un très grand anneau rose vif à liseré sombre couvre le pourtour de la salle et passe au premier plan ; un petit anneau vert menthe clair est posé au centre au premier plan, avec une ligne verte qui descend vers le bord bas de l’image. Décor : murs sombres à panneaux vert-de-gris et bandes lumineuses vertes, poutres et tuyaux cuivre au plafond avec lampes vertes, engrenages verts suspendus aux murs à gauche et à droite, rangées de blocs bruns le long des murs, sol de dalles olive. HUD : TEMPS 0:03, KILLS 10, SECRETS 1/1, MORTS 0, POINTS 949 ; consigne « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. » ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. La capture montre les deux anneaux pendant l’armement, pas un impact ni un PV perdu.',
    alt: 'Capture v1.74-b : salle ronde sombre à panneaux vert-de-gris et lampes vertes ; au fond, dans une ouverture éclairée, une silhouette voxel claire sur un socle sombre ; au sol un très grand anneau rose vif à liseré sombre et, au premier plan, un petit anneau vert menthe avec une ligne verte ; engrenages verts aux murs ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v174-c',
    src: 'img/captures/v174-c.webp',
    title: 'SALLE À NÉONS CYAN ET VIOLETS : STRUCTURE SOMBRE À CRÊTE D’OR ET ÉCRAN ROSE (v1.74.0)',
    legend:
      'Salle sombre à néons cyan et violets, vue à la première personne, 1440×900. Au centre, sur une moquette ronde rouge sombre, une structure de blocs sombres : un bloc central à dessus doré (le réticule de visée est dessus) et, de part et d’autre, deux blocs plus hauts dont la crête porte une longue barre d’or ; derrière, un cadre violet et une niche dorée avec un écran rose marqué d’un carré sombre, surmontés d’un panneau vert pâle et d’un faisceau doré qui descend du plafond. Le sol noir est constellé de points colorés ; une ligne verte et une ligne violette convergent vers la structure. Murs et plafond : bandes néon cyan et violettes, écrans cyan, panneaux à graphismes orange encadrés d’or à droite. HUD : TEMPS 0:03, KILLS 13, MORTS 0, POINTS 1142 ; consigne « ACTIVE LES SCEAUX DANS L’ORDRE : ORANGE → VERT-DE-GRIS → CUIVRE. » ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. Les deux autres bras de la croix ne sont pas visibles : le bloc central et le panneau les masquent.',
    alt: 'Capture v1.74-c : salle sombre à néons cyan et violets ; au centre sur une moquette rouge ronde, un bloc sombre à dessus doré et deux blocs plus hauts à crête dorée formant une longue barre d’or ; derrière, niche dorée et écran rose à carré sombre, panneau vert pâle et faisceau doré ; sol noir pointillé de couleurs ; panneaux orange à droite ; revolver gris-bleu au premier plan à droite.',
  },
];

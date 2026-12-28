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
      'enemyRoster.ts (type bride, vague v1.74) : 46 PV, 3,4 m/s, rayon 0,58 m, hauteur 1,85 m, couleur 0xd85a78, cadavre 0x5a1e2e, soin 20, 490 points, chapitre 5 = LE PANTHÉON, première apparition en 5-02 LES COLONNES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiBride) : elle garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s un cercle rose 0xff5a8a à liseré sombre verrouillé sur la position du joueur au début de l’armement, qui grandit de 0,8 à 4,6 m. À la fin des 1,1 s, 10 dégâts non parables une seule fois si tu es dans le cercle (distance au point verrouillé ≤ 4,6 m, |Δy| < 2,6 m) OU si tu as dashé pendant l’armement à 16 m ou moins d’elle (BRIDE_DASH_RANGE) : sortir du cercle à pied est le seul contre. Frappe 0,35 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Placement forcé : 5-02 LES COLONNES (41, à p.x − 8,0), 5-07 LE TRÔNE VIDE (46), 6-05 L’HORLOGE MÈRE (54) et 7-05 LA SALLE DES SERRURES (64), à (p.x + 7,8 ; −8,5).',
  },
  {
    num: '02',
    title: 'LA CHAPELLE — 99e ESPÈCE, 56 PV, TOUT LE GRAND CERCLE EST LÉTAL SAUF LE PETIT CERCLE VERT',
    text:
      'enemyRoster.ts (type chapelle, vague v1.74) : 56 PV, 3,3 m/s, rayon 0,60 m, hauteur 2,00 m, couleur 0xb0a0e8, cadavre 0x40386a, soin 22, 560 points, chapitre 5 = LE PANTHÉON, première apparition en 5-04 LA NEF BLANCHE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiChapelle) : elle garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 1,4 s un grand cercle rouge 0xff5a7a centré sur elle, qui grandit de 0,8 à 15,0 m, et un petit cercle vert 0x7dffb0 de 0,8 à 1,7 m placé à 6,0 m d’elle (chapelleRefuge : douze directions dans l’ordre entrée (0°), fond (180°), +x (90°), −x (−90°), puis les obliques ±30°, ±150°, ±60°, ±120° ; une direction est retenue si le point est à z ≤ −1,0 et libre avec 1,5 m de marge, sinon le refuge se replie à 6,0 m vers le fond). À la fin des 1,4 s, 12 dégâts non parables une seule fois si tu es dans le grand cercle (distance à elle ≤ 15,0 m) sans être dans le petit (distance à son centre > 1,7 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Placement forcé : 5-04 LA NEF BLANCHE (43), 6-08 LA DYNAMO (57) et 7-02 LES PASSAGES (61) à (p.x − 7,8 ; −8,5), 7-09 LE GRAND PASSAGE (68) à (p.x − 4,6 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE TREUIL — 23e GARDIEN DE SALLE, 1-03 LE CONVOYEUR (LE PRÉLUDE), 290 PV',
    text:
      'bossData.ts (ROOM_BOSSES, id treuil, chapitre 1 = LE PRÉLUDE, niveau 2 = 1-03 LE CONVOYEUR) : 290 PV, type zone, soin +40 PV, 1 500 points (CFG.salle), code coop 23. enemies.ts (aiSalleTreuil) : quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur) et le gardien surgit à (x ; zDoor + 5 m) ; il garde 0,55 × la vitesse de CFG.salle. DEUX ATTAQUES ALTERNÉES. LA CORDE (nextAtk 1, premier armement) : armement 1,0 s, six cercles bleu acier 0x8ad8ff à liseré sombre de 1,4 m (ils grandissent de 0,8 à 1,4 m), centrés à 3,6 m de lui tous les 60° ; 12 dégâts non parables si tu restes dans un des six cercles (distance au centre ≤ 1,4 m, |Δy| < 2,6 m) ; les cercles hors salle, au-delà de la herse ou dans un solide sont écartés (ni dessinés ni blessants) ; le centre (à 2,2 m de lui ou moins) et l’extérieur (à plus de 5,0 m) ne craignent rien. LA MANILLE (nextAtk 0) : armement 0,95 s, un cercle 0x8ad8ff de 2,6 m centré sous lui (1,8 → 2,6 m) et un cercle de 3,0 m sur la position du joueur verrouillée au début de l’armement (1,6 → 3,0 m) ; 13 dégâts non parables si tu es dans l’un des deux à la fin. Frappe 0,35 s, récupération 1,3 s (dégâts ×1,5), recharge 1,5 à 2,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné. LE PRÉLUDE passe de deux à trois gardiens (1-03 LE TREUIL, 1-06 LE FOURCHEUR, 1-09 LE BRASIER).',
  },
  {
    num: '04',
    title: 'LE CALVAIRE — 40e DISPOSITION, 4-08 LES NOYÉS ET 7-03 LA FONTE DES CLOCHES',
    text:
      'level/level.ts (RoomLayout calvaire, layoutBlocks) : une croix solide au centre de la salle, à z = −0,56 × longueur : un noyau de 2,2 m de côté sur 0,95 m de haut et quatre bras de 2,7 m sur 1,5 m (1,6 m de haut) placés à 2,45 m du centre sur les quatre côtés (chacun laisse un jeu de 0,25 m avec le noyau) : cinq blocs, la croix s’étend de 1,1 à 3,8 m du centre, soit 7,6 m d’un bout à l’autre. Deux niveaux seulement l’utilisent : 4-08 LES NOYÉS (37, L’ABÎME, x 2616, longueur 32, zc = −17,92) et 7-03 LA FONTE DES CLOCHES (62, LA PORTE DE CUIVRE, x 5256, longueur 32, zc = −17,92). Décor non solide (dressV174Layout) : liserés d’or en croix sur le noyau (1,9 m) et sur la crête des quatre bras (2,5 m), halos braise au bout des bras et au-dessus du noyau, faisceau d’ivoire, arche de marbre, brume dorée, deux lampes. En 4-08, L’ŒIL DE LA FAILLE occupe le centre de l’arène et masque en partie la croix ; la croix, elle, est au-delà (z −17,92).',
  },
  {
    num: '05',
    title: 'RÉPARATIONS : COMMENTAIRE DE LA FICHE DE LE BATTANT, 8 CHEVAUCHEMENTS DE CAISSE OU DE BARIL, 2 PAIRES ET 2 VOISINAGES TROP SERRÉS',
    text:
      'enemies.ts (en-tête des gardiens de salle) : la ligne de la v1.73 (LE BATTANT) annonçait « chapitre 6 (LA MACHINE-MONDE, index 5) en 7-04 » ; elle dit maintenant « chapitre 7 (LA PORTE DE CUIVRE, index 6) en 7-04 LE PONT DE LAMES (niveau 63) », comme bossData.ts. L’ÉQUERRE (v1.70) annonce « chapitre 6 (LA MACHINE-MONDE, index 5) en 6-02 LES GRANDS ROUAGES (niveau 51) » : c’est exact (bossData.ts : chapter 5, level 51), rien n’est changé pour elle. level/level.ts (apparitions forcées v1.67, v1.68, v1.69) : LE PROJECTEUR de 1-03 (2), 2-05 (14) et 3-03 (22) chevauchait un baril à +8,9 → −6,3, −4,0, −8,0 ; LE VITRAIL de 2-03 (12) chevauchait un baril et LE DÉDOUBLÉ voisin (0,1 m) → −6,0, et celui de 3-07 (26) chevauchait deux caisses → +6,6 ; LE BÛCHER de 2-04 (13) chevauchait un baril → −8,0 ; LE DÉDOUBLÉ de 2-03 (12) chevauchait le même baril → −4,0, et celui de 3-07 (26) chevauchait deux caisses → +5,0 ; LE BÛCHER de 6-02 (51) était à 0,2 m de L’AURÉOLE → −8,0 ; LE BÛCHER de 3-05 (24) était à 0,8 m du PISTEUR → −8,0 ; LE TOURNIQUET de 4-06 (35) était à 1,0 m du BOURRON (−0,99 ; −9,5) → −5,5. Même z (−5,5 ou −8,5), mêmes types, mêmes effectifs : aucun chiffre de jeu ne change.',
  },
];

export const V174_SHOTS: V174Shot[] = [
  {
    id: 'v174-a',
    src: 'img/captures/v174-a.webp',
    title: 'LA BRIDE ET SON CERCLE VERROUILLÉ ROSE — 5-02 LES COLONNES (v1.74.0)',
    legend:
      'Salle de 5-02 LES COLONNES (LE PANTHÉON), vue à la première personne, 1440×900. Au centre, à environ 6 m, LA BRIDE : silhouette voxel à tête carrée rose vif luisante, torse sombre à liserés roses, bras et mains roses, jambes sombres. Sur le sol, le cercle verrouillé rose 0xff5a8a à liseré sombre : sa large bande passe au premier plan, coupée par le bord gauche et par le bord bas de l’image, et entoure le joueur (rayon 3,33 m lu au script à 0,73 s des 1,1 s d’armement, pour 4,6 m à la fin) ; un carré rose translucide est posé au sol autour d’elle. Décor : grande nef claire à piliers et moulures dorées, plafond bleu nuit à poutres et lampes blanches, murs à panneaux bleu nuit cerclés de rose à gauche, grand engrenage doré au mur à droite, caisses et panneaux rouge sombre derrière lui, panneau sombre à texte jaune au fond au centre, sol sombre luisant à reflets dorés. HUD : TEMPS 0:07, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 566 ; consigne « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. » ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. La capture montre le télégraphe en cours, pas un impact ni un PV perdu.',
    alt: 'Capture v1.74-a : nef claire à piliers dorés de 5-02 LES COLONNES ; au centre LA BRIDE, silhouette voxel à tête carrée rose vif et torse sombre à liserés roses ; au sol la large bande rose à liseré sombre du cercle verrouillé passe au premier plan ; carré rose translucide au sol ; grand engrenage doré à droite ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v174-b',
    src: 'img/captures/v174-b.webp',
    title: 'LA CHAPELLE, SON GRAND CERCLE ROSE ET LE PETIT REFUGE VERT — 7-02 LES PASSAGES (v1.74.0)',
    legend:
      'Salle de 7-02 LES PASSAGES (LA PORTE DE CUIVRE), vue à la première personne, 1440×900. Au centre, à une dizaine de mètres, LA CHAPELLE : petite silhouette voxel pâle, tête blanche lumineuse à halo rose, corps lavande et vert pâle, debout sur un socle sombre à dessus rose ; derrière elle, un panneau sombre à traits violets. Sur le sol, deux cercles du télégraphe : le grand cercle rose 0xff5a7a à liseré sombre, dont la bande passe au premier plan à environ 1,5 m devant le joueur et dont l’intérieur couvre tout le sol autour de la chapelle (rayon 8,58 m lu au script à 0,77 s des 1,4 s d’armement, pour 15,0 m à la fin) ; et le petit refuge vert menthe 0x7dffb0, un anneau clair d’environ 1,3 m de rayon posé sur le sol devant le joueur, à 4 m environ, avec une traînée verte translucide qui descend vers le bord bas de l’image. Décor : murs vert-de-gris à rangées de niches lumineuses vertes, poutres et tuyaux cuivre au plafond, deux grands engrenages verts au fond à gauche et à droite, sol sombre luisant. HUD : TEMPS 0:03, KILLS 1, SECRETS 1/1, MORTS 0, POINTS 949 ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. La capture montre les deux cercles pendant l’armement, pas un impact ni un PV perdu.',
    alt: 'Capture v1.74-b : salle vert-de-gris de 7-02 LES PASSAGES ; au centre LA CHAPELLE, petite silhouette voxel pâle à tête blanche lumineuse sur un socle ; au sol la bande rose à liseré sombre du grand cercle au premier plan et le petit anneau vert menthe devant le joueur ; engrenages verts au fond ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v174-c',
    src: 'img/captures/v174-c.webp',
    title: 'LE CALVAIRE, 40e DISPOSITION : LA CROIX DE PIERRE SOMBRE À CRÊTE D’OR — 7-03 LA FONTE DES CLOCHES (v1.74.0)',
    legend:
      'Salle de 7-03 LA FONTE DES CLOCHES (LA PORTE DE CUIVRE), vue à la première personne, 1440×900. Au centre, à une dizaine de mètres, la croix du CALVAIRE : le noyau, bloc sombre de 2,2 m dont le dessus porte la croix de lumière dorée (le réticule de visée est dessus), et de part et d’autre les deux bras latéraux, blocs sombres plus hauts que lui, dont la crête porte un liseré doré qui se lit comme une longue barre d’or en travers de l’image. Derrière le noyau, un haut panneau sombre à carré rose luisant, surmonté d’un panneau vert pâle, et un fin faisceau doré qui descend du plafond jusqu’à la croix. Le sol porte un grand disque rouge sombre sous la croix, avec une ligne magenta et une ligne cyan qui y convergent. Décor : salle sombre à néons cyan, violets et verts, grandes dalles de sol sombres à reflets, estrade basse à gauche, grands panneaux à graphismes orange sur le mur de droite, plafond vert pâle à caissons et poutres. HUD : TEMPS 0:03, KILLS 13, MORTS 0, POINTS 1142 ; consigne « ACTIVE LES SCEAUX DANS L’ORDRE : ORANGE → VERT-DE-GRIS → CUIVRE. » ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. Les deux autres bras de la croix (celui vers le joueur et celui du fond) sont masqués par le noyau et le panneau. La capture montre la croix telle qu’elle apparaît en arrivant, pas son franchissement.',
    alt: 'Capture v1.74-c : salle sombre à néons cyan et violets de 7-03 LA FONTE DES CLOCHES ; au centre la croix du CALVAIRE, noyau sombre à dessus doré et deux bras sombres à crête dorée formant une longue barre d’or ; panneau à carré rose luisant derrière le noyau ; disque rouge sombre au sol ; panneaux orange au mur de droite ; revolver gris-bleu au premier plan à droite.',
  },
];

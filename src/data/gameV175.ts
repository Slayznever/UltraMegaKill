// v1.75.0 : deux nouvelles espèces (L’ÉTAU 100e, L’ARGUS 101e ; 99 → 101), un 24e gardien
// de salle (LE LINGOT, 3-08 SCORIES, LA FOURNAISE, 300 PV, soin +40 PV, code coop 24 ;
// musée 23/23 → 24/24) et une 41e disposition de salle (LES ORGUES, 2-09 SERRURE D’OR et
// 6-07 LE PILON). Correction de commentaire seulement : le jeu de 0,25 m de LE CALVAIRE
// (les bras touchent le noyau, 2,45 − 1,35 = 1,10 m = demi-noyau).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts. Légendes des captures écrites après ouverture des images.

export interface V175Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V175_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'L’ÉTAU — 100e ESPÈCE, 54 PV, DEUX CERCLES FIXES SUR TES FLANCS',
    text:
      'enemyRoster.ts (type etau, vague v1.75) : 54 PV, 3,1 m/s, rayon 0,60 m, hauteur 1,95 m, headY 1,70, headR 0,33, couleur 0xe0b048, cadavre 0x5a4418, soin 21, 530 points, chapitre 2 = LE COFFRE (fromChapter 1), première apparition en 2-02 SALLE DES COMPTES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiEtau, etauPair) : il garde 8 à 13 m à vue ; depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s deux cercles or 0xffc85a à liseré sombre de rayon FIXE 2,8 m (ETAU_R), centrés de part et d’autre du point verrouillé (ta position au début de l’armement) sur la perpendiculaire à l’axe lui → joueur, à 2,2 m (ETAU_OFF) du point verrouillé : les deux disques se recouvrent au centre et forment une barre transversale de 10,0 m de large ; le rayon ne bouge pas. À la fin des 1,0 s, 11 dégâts non parables une seule fois si tu es dans l’un des deux cercles valides (distance au centre ≤ 2,8 m, |Δy| < 2,6 m ; un cercle dont le centre est à plus de 4,45 m derrière le point d’apparition de L’ÉTAU, à z > −0,4 ou dans un solide à 0,2 m près est écarté). On l’évite en avançant vers lui ou en reculant loin de lui le long de l’axe (à 1,75 m du point verrouillé sur l’axe, hors des disques), pas de côté. Frappe 0,35 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Placement forcé : 2-02 SALLE DES COMPTES (11) et 3-02 LES BRAISES (21) à (p.x + 6,0 ; −8,5), 4-03 LE LAC NOIR (32) à (p.x − 8,0 ; −8,5).',
  },
  {
    num: '02',
    title: 'L’ARGUS — 101e ESPÈCE, 52 PV, CERCLE FIXE VERROUILLÉ QUI NE FRAPPE QU’À VUE INTACTE',
    text:
      'enemyRoster.ts (type argus, vague v1.75) : 52 PV, 3,2 m/s, rayon 0,58 m, hauteur 1,90 m, headY 1,66, headR 0,32, couleur 0x58c8e8, cadavre 0x1c4450, soin 21, 520 points, chapitre 1 = LE PRÉLUDE (fromChapter 0), première apparition en 1-04 SALLE DES PISTONS, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiArgus) : il garde 8 à 13 m à vue ; depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,1 s un cercle cyan 0x58c8e8 à liseré sombre de rayon FIXE 4,6 m (ARGUS_R) verrouillé sur ta position au début de l’armement ; le rayon ne bouge pas. À la fin des 1,1 s, 10 dégâts non parables une seule fois si tu es dans le cercle (distance au point verrouillé ≤ 4,6 m, |Δy| < 2,6 m) ET si la ligne de vue est intacte (canSee) : un solide entre lui et toi annule le coup. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. Placement forcé : 1-04 SALLE DES PISTONS (3) à (p.x + 3,0 ; −8,5), 5-03 LE CHŒUR DE MARBRE (42) à (p.x + 6,5 ; −8,5), 7-02 LES PASSAGES (61) à (p.x + 8,5 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE LINGOT — 24e GARDIEN DE SALLE, 3-08 SCORIES (LA FOURNAISE), 300 PV, LA COULÉE',
    text:
      'bossData.ts (ROOM_BOSSES, id lingot, chapitre 2 = LA FOURNAISE, niveau 27 = 3-08 SCORIES) : 300 PV, type zone, soin +40 PV, 1 500 points (CFG.salle), code coop 24. enemies.ts (aiSalleLingot) : quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur = −10,2 en 3-08, longueur 30) et LE LINGOT surgit à (x ; zDoor + 5 m) = (1968 ; −5,2) ; il garde 8 à 13 m à 0,55 × la vitesse de CFG.salle. UNE SEULE ATTAQUE, télégraphiée : LA COULÉE — un cercle or 0xffb050 à liseré sombre de rayon FIXE 4,2 m (LINGOT_R) verrouillé sur la position du joueur au début de l’armement, pendant 1,1 s (LINGOT_WINDUP) ; le rayon ne bouge pas ; 12 dégâts non parables si tu es dans le cercle à la fin (distance au point verrouillé ≤ 4,2 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 1,3 s (dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,6 à 2,2 s. À sa mort, la herse se rouvre et le soin +40 PV est donné. LA FOURNAISE passe de trois à quatre gardiens (3-04 LE TAMBOUR, 3-06 LE FONDEUR, 3-08 LE LINGOT, 3-09 LE VEILLEUR) ; les sept chapitres comptent 3 (LE PRÉLUDE, LE COFFRE, LE PANTHÉON, LA PORTE DE CUIVRE) et 4 (LA FOURNAISE, L’ABÎME, LA MACHINE-MONDE) gardiens.',
  },
  {
    num: '04',
    title: 'LES ORGUES — 41e DISPOSITION, 2-09 SERRURE D’OR ET 6-07 LE PILON',
    text:
      'level/level.ts (RoomLayout orgues, layoutBlocks) : une rangée de six tuyaux de pierre SOLIDES jointifs, 1,2 m de large chacun, 1,4 m de profondeur (base y = 0), en travers de la salle à z = −0,56 × longueur, centrés à dx = −3,0, −1,8, −0,6, +0,6, +1,8 et +3,0 m, de hauteurs en gradins 1,4 / 2,0 / 2,6 / 2,6 / 2,0 / 1,4 m : la rangée fait 7,2 m de large, avec 1,4 m jusqu’au mur en salle de 10 m et 2,4 m en salle de 12 m. Deux niveaux seulement l’utilisent : 2-09 SERRURE D’OR (18, LE COFFRE, x 1392, largeur 10, longueur 32, gardien LE SOUPIRAIL, zDoor = −10,88, zc = −17,92) et 6-07 LE PILON (56, LA MACHINE-MONDE, x 4896, largeur 12, longueur 28, gardien LA FORGE, zDoor = −9,52, zc = −15,68). Les deux salles sont à gardien de salle : les six tuyaux sont derrière la herse, l’arène reste libre. Décor non solide (dressV175Layout) : liseré d’or 0xffd870 sur la crête de chacun des six tuyaux, liseré d’ivoire sur la face avant, halos or, lanterne d’ivoire au-dessus du tuyau central (halo et faisceau), arche de cuivre, brume dorée basse, deux lampes à arc.',
  },
  {
    num: '05',
    title: 'CORRECTION DE COMMENTAIRE SEULEMENT : LE CALVAIRE N’A PAS DE JEU DE 0,25 m, LES BRAS TOUCHENT LE NOYAU',
    text:
      'level/level.ts (commentaire de layoutBlocks, disposition calvaire, v1.74) : le commentaire annonçait « chacun laisse un jeu de 0,25 m avec le noyau ». Les bras sont centrés à 2,45 m du centre et mesurent 2,7 m de long, soit 1,35 m de demi-longueur : leur bord intérieur est à 2,45 − 1,35 = 1,10 m du centre, exactement le demi-noyau (2,2 / 2 = 1,10 m). Les bras touchent donc le noyau, sans jeu : la croix est un bloc continu de 1,1 à 3,8 m du centre, soit 7,6 m d’un bout à l’autre. Le commentaire dit maintenant que chaque bras touche le noyau (2,45 − 1,35 = 1,10 m = demi-noyau) et que la croix forme un bloc continu. Aucune valeur, aucune boîte, aucun comportement ne change : les cinq blocs de 4-08 LES NOYÉS et 7-03 LA FONTE DES CLOCHES restent ceux de la v1.74.0.',
  },
];

// Captures 1440×900 du build v1.75.0, ouvertes et regardées avant rédaction des légendes.
export const V175_SHOTS: V175Shot[] = [
  {
    id: 'v175-a',
    src: 'img/captures/v175-a.webp',
    title: 'DEUX DISQUES D’OR QUI SE RECOUVRENT AU SOL, ROBOT DORÉ AU BOUT DE LA PASSERELLE (v1.75.0)',
    legend:
      'Salle sombre à néons cyan et violets, vue à la première personne, 1440×900. Au premier plan, deux grands disques d’or à liseré sombre se recouvrent au centre : leurs arcs forment une large bande dorée qui traverse le bas de l’image, et leur recouvrement dessine un fer de lance doré au centre, marqué d’un fin losange cyan. Une passerelle à rambarde rose mène au fond vers une porte sombre ; au-dessus d’elle, un arc rose ouvert entoure un losange cyan, et un carré rose pend au-dessus de la porte. Au bout de la passerelle se tient un robot voxel doré : tête carrée dorée à deux yeux clairs, deux grands bras en blocs dorés relevés de part et d’autre du corps, anneau clair à ses pieds. Décor : murs noirs à lignes néon cyan, rouges et violettes, deux écrans cyan allumés à gauche et à droite, piliers sombres à chapeau cyan, blocs sombres à bordure dorée au premier plan. HUD : TEMPS 0:05, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0 ; consigne « TROUVE L’ORDRE DES SCEAUX — CHAQUE ERREUR ROMPT LA SÉQUENCE. » ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. La capture montre les deux disques fixes au sol, pas un impact ni un PV perdu. Aucun nom d’espèce ni de niveau n’est écrit dans l’image.',
    alt: 'Capture v1.75-a : salle sombre à néons cyan et violets ; au premier plan, deux grands disques d’or à liseré sombre qui se recouvrent en une large bande dorée barrant le bas de l’image, avec un fin losange cyan au centre ; au fond, une passerelle à rambarde rose mène à une porte sombre sous un arc rose et un losange cyan, avec au centre un robot voxel doré à tête carrée et deux grands bras dorés relevés ; écrans cyan et blocs à bordure dorée ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v175-b',
    src: 'img/captures/v175-b.webp',
    title: 'UN GRAND ANNEAU CYAN AU SOL, UN ROBOT BLANC DANS LA PORTE ÉCLAIRÉE SOUS LE PANNEAU « SALLE DES PISTONS » (v1.75.0)',
    legend:
      'Salle de pierre brune chaude, vue à la première personne, 1440×900. Un grand anneau cyan à liseré sombre occupe le sol : son arc traverse le bas de l’image de gauche à droite. Au centre du sol, un disque rouge sombre cerclé de rouge porte une ligne jaune qui mène à la porte du fond. Au fond, dans l’embrasure d’une porte éclairée de blanc chaud, un robot voxel blanc-argent se tient debout sur un socle bas : tête carrée claire, corps et bras blancs, jambes claires, petit bloc corail au côté droit de la tête ; à gauche du robot, un cube jaune luisant. Au-dessus de la porte, un panneau sombre à cadre clair porte le texte « SALLE DES PISTONS ». De part et d’autre de la porte, deux gros blocs sombres ; sur les murs de gros blocs de pierre, des appliques orange luisantes et, à gauche, un néon vert en diagonale ; à droite, un panneau cyan lumineux. HUD : TEMPS 0:05, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0 ; consigne « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. » ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. La capture montre le cercle fixe cyan au sol, pas un impact ni un PV perdu. Le seul nom écrit est celui du panneau, « SALLE DES PISTONS ».',
    alt: 'Capture v1.75-b : salle de pierre brune à appliques orange et néon vert ; un grand anneau cyan à liseré sombre sur le sol, un disque rouge sombre au centre avec une ligne jaune ; au fond, dans une porte éclairée, un robot voxel blanc-argent à tête carrée sur un socle bas, un cube jaune luisant à sa gauche ; au-dessus de la porte, le panneau « SALLE DES PISTONS » ; panneau cyan à droite ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v175-c',
    src: 'img/captures/v175-c.webp',
    title: 'LE LINGOT — « LINGOT DE SCORIES · 300 PV · TYPE ZONE · SOIN +40 PV » : GRAND ANNEAU OR AU SOL (v1.75.0)',
    legend:
      'Salle rouge sombre à veines luisantes, vue à la première personne, 1440×900. En haut au centre, la barre de boss : « LE LINGOT », « PHASE 1 ». Au centre, un grand panneau de présentation écrit « LE LINGOT — LINGOT DE SCORIES » et, en dessous, « 300 PV · TYPE ZONE · SOIN +40 PV » ; en bas, le bandeau « LE LINGOT — BOSS DE SALLE · LA HERSE TOMBE ». Sur le sol, un très grand anneau or à liseré sombre entoure le joueur et passe au premier plan, de gauche à droite ; un fin anneau clair marque les pieds du joueur. Devant, au centre, un robot voxel doré à grosse tête carrée et large buste or déborde du panneau ; juste devant lui se tient un robot voxel blanc translucide (le fantôme du miroir) ; à droite, un petit robot voxel crème à deux yeux luisants, devant un bloc clair à bord orange et flanc rouge ; à gauche, un petit robot voxel vert à deux yeux cyan ; un panneau jaune incliné sur le mur à droite et un losange orange sur le mur à gauche. HUD : TEMPS 0:05, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 10 ; « MIROIR — RETARD −5,5 S » et « MASQUER LE FANTÔME (H) » ; « PORTE DU SAS — RETARD −3,9 S » ; SANTÉ 100, DASH 3/3, BRAS FEEDBACKER ; REVOLVER PIERCER, PRÉCIS, 6/6. La capture montre l’anneau or fixe au sol, pas un impact ni un PV perdu. Le nom « LE LINGOT » est écrit par les panneaux de l’image.',
    alt: 'Capture v1.75-c : salle rouge sombre à veines luisantes ; barre de boss « LE LINGOT — PHASE 1 » ; panneau « LE LINGOT — LINGOT DE SCORIES · 300 PV · TYPE ZONE · SOIN +40 PV » ; bandeau « LE LINGOT — BOSS DE SALLE · LA HERSE TOMBE » ; grand anneau or au sol autour du joueur ; au centre, un robot voxel doré à grosse tête carrée derrière un robot voxel blanc translucide ; petit robot crème à droite devant un bloc clair à flanc rouge, petit robot vert à gauche ; revolver gris-bleu au premier plan à droite.',
  },
];

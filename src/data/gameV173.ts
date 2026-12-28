// v1.73.0 : deux nouvelles espèces (LE CRIBLE 96e, L’ENTONNOIR 97e ; 95 → 97), un 22e gardien
// de salle (LE BATTANT, 7-04 LE PONT DE LAMES, LA PORTE DE CUIVRE, 295 PV, soin +40 PV, code coop 22 ;
// musée 21/21 → 22/22) et une 39e disposition de salle (LE PEIGNE, 2-10 LE BUTIN et 6-10 LE CŒUR DE LA MACHINE).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, version.ts. Légendes des captures écrites après ouverture des images.

export interface V173Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V173_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE CRIBLE — 96e ESPÈCE, 54 PV, HUIT CERCLES ET UNE SEULE CASE CREUSE',
    text:
      'enemyRoster.ts (type crible, vague v1.73) : 54 PV, 3,3 m/s, rayon 0,60 m, hauteur 1,95 m, couleur 0xe0a84a, cadavre 0x4a3620, soin 22, 540 points, chapitre 1 = LE PRÉLUDE, depuis 1-02 LES CENDRES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiCrible) : il garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,2 s une grille de 3 × 3 cases centrée sur la position du joueur verrouillée au début de l’armement : huit cercles ocre 0xffc24a à liseré sombre, centrés à 2,4 m les uns des autres (de −2,4 à +2,4 m autour du point verrouillé), dont le rayon grandit de 0,8 à 1,2 m. La neuvième case, tirée au hasard à chaque armement (nextAtk, 0 à 8), reste creuse et n’est pas dessinée. À la fin des 1,2 s, 9 dégâts non parables une seule fois si tu es dans une des huit cases pleines (distance au centre d’un cercle ≤ 1,2 m, |Δy| < 2,6 m) ; la case creuse et tout ce qui est hors de la grille ne craignent rien. Frappe 0,3 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Placement forcé : 1-02 LES CENDRES (niveau 1), 3-03 LE CREUSET (22) et 7-07 LE LABYRINTHE D’ÉTAIN (66), à (p.x + 6,0 ; −8,5). Dans le bestiaire, L’AURÉOLE dessine une couronne de deux cercles au même point ; ici huit cercles en grille et un trou.',
  },
  {
    num: '02',
    title: 'L’ENTONNOIR — 97e ESPÈCE, 50 PV, SON FRONT REVIENT DE 9 M VERS LUI',
    text:
      'enemyRoster.ts (type entonnoir, vague v1.73) : 50 PV, 3,2 m/s, rayon 0,62 m, hauteur 1,85 m, couleur 0x4ae0c8, cadavre 0x1c4a44, soin 21, 520 points, chapitre 4 = L’ABÎME, depuis 4-03 LE LAC NOIR, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiEntonnoir) : il garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle turquoise 0x4ae0c8 à liseré sombre sous lui, qui grandit de 0,8 à 9,0 m. À la fin des 1,0 s, un front repart de 9,0 m et se referme vers lui jusqu’à 2,4 m (ENTONNOIR_WAVE_R1) en 1,8 s (3,67 m/s) : 12 dégâts non parables, une seule touche par attaque, si le front passe sur toi (|distance au gardien − rayon du front| ≤ 0,6 m, |Δy| < 2,6 m). À moins de 1,8 m de lui (2,4 − 0,6), ou à l’intérieur du front, rien ne t’atteint : cours vers lui, laisse-le te dépasser. Frappe 1,8 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Placement forcé : 4-03 LE LAC NOIR (32), 5-06 LA COURONNE (45) et 7-08 LA FORGE DES PORTES (67), à (p.x − 6,0 ; −8,5). C’est l’inverse d’un anneau à esquiver : reculer ne sert à rien.',
  },
  {
    num: '03',
    title: 'LE BATTANT — 22e GARDIEN DE SALLE, 7-04 LE PONT DE LAMES (LA PORTE DE CUIVRE)',
    text:
      'bossData.ts (ROOM_BOSSES, id battant, chapitre 6 = 7e chapitre LA PORTE DE CUIVRE, niveau 63 = 7-04 LE PONT DE LAMES) : 295 PV, type zone, soin +40 PV, 1 500 points (CFG.salle), code coop 22. game.ts (updateRoomBoss) : quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur) et le gardien surgit à (x ; zDoor + 5 m). enemies.ts (aiSalleBattant) : DEUX TEMPS au même point verrouillé, lockX / lockZ posés au début du premier armement. LA LAME : armement 0,95 s, cinq cercles orange-rouge 0xff8a5a à liseré sombre de 1,3 m, centrés à 2,2, 4,7, 7,2, 9,7 et 12,2 m du gardien le long de la direction vers ta position verrouillée (cercles immobiles) ; 11 dégâts non parables si tu restes dans un cercle (distance au centre ≤ 1,3 m, |Δy| < 2,6 m) ; les cercles dont le centre tombe côté herse (sous spawnPoint.z − 5,0 + 0,55), côté entrée (pz > −0,4) ou dans un bloc ne comptent pas et ne se dessinent pas. Puis LE BATTANT : armement 0,9 s, un grand cercle 0xff8a5a centré sur le même point verrouillé, qui grandit de 1,2 à 3,2 m ; 14 dégâts non parables si tu es dans le cercle à la fin (|Δy| < 2,6 m). Frappe 0,35 s, récupération 1,3 s (dégâts ×1,5), recharge 1,4 à 1,9 s ; il garde 8 à 13 m. À sa mort, la herse se rouvre et le soin +40 PV est donné. LA PORTE DE CUIVRE passe de deux à trois gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-06 LE LIEN).',
  },
  {
    num: '04',
    title: 'LE PEIGNE — 39e DISPOSITION, 2-10 LE BUTIN ET 6-10 LE CŒUR DE LA MACHINE',
    text:
      'level/level.ts (RoomLayout peigne, layoutBlocks) : cinq dents solides de 0,6 m × 2,2 m × 1,2 m (base y = 0), à z = −0,56 × longueur, décalées de dx = −3,8, −1,9, 0, +1,9 et +3,8 m autour du centre de la salle : passages de 1,3 m entre les dents. Deux niveaux seulement l’utilisent : 2-10 LE BUTIN (19, LE COFFRE) et 6-10 LE CŒUR DE LA MACHINE (59, LA MACHINE-MONDE). En 2-10 (x 1464, largeur 11, longueur 28) : zc = −15,68, dents de z −16,28 à −15,08, 1,4 m entre chaque dent extérieure et le mur ; en 6-10 (x 5112, largeur 10, longueur 30) : zc = −16,8, 0,9 m entre chaque dent extérieure et le mur. Décor non solide (dressV173Layout) : liseré cuivré 0xffb86a au sommet de chacune des cinq dents, halo crème 0xfff0d0 au-dessus de la dent centrale (halo et faisceau), arche au plafond, brume basse cuivrée et deux lampes à arc.',
  },
  {
    num: '05',
    title: 'COOP : TÉLÉGRAPHES tg PAR LE SNAPSHOT EXISTANT, VARIANTE 22 DU GARDIEN',
    text:
      'enemies.ts, netSnapshotEnemies / netApplyEnemies : aucun champ réseau nouveau, aucun changement du net ; les télégraphes passent par le champ tg du snapshot existant (0 à 18 cercles par ennemi). LE CRIBLE : jusqu’à 8 cercles 0xffc24a par tg pendant son armement. L’ENTONNOIR : 1 cercle 0x4ae0c8 pendant l’armement, puis 1 cercle qui se referme de 9,0 à 2,4 m pendant le front. LE BATTANT : 5 cercles 0xff8a5a au plus au tempo 1 puis 1 cercle au tempo 2, et 1 anneau doré 0xffe08a pendant sa récupération, par tg ; variante 22 du gardien dans le champ v (roomBossVariantCode : 22 → battant), nom dans n. En coop, les PV passent à ×1,5 côté hôte (setCoopHostMode) : LE BATTANT 443 PV (round(295 × 1,5)), LE CRIBLE 81 PV, L’ENTONNOIR 75 PV.',
  },
];

export const V173_SHOTS: V173Shot[] = [
  {
    id: 'v173-a',
    src: 'img/captures/v173-a.webp',
    title: 'LE CRIBLE ET SA GRILLE DE HUIT ANNEAUX AU SOL — 1-02 LES CENDRES (v1.73.0)',
    legend:
      'Salle de 1-02 LES CENDRES (LE PRÉLUDE), vue à la première personne, 1440×900. Salle rouge sombre aux murs de rouille ; en haut à gauche, le cartouche « LES CENDRES » au-dessus d’une machine à plaque orange. Au sol, huit anneaux jaune ocre à liseré noir (les cercles 0xffc24a du code, rayon 0,8 → 1,2 m) dessinent la grille de 3 × 3 : un grand anneau coupé par le bas de l’image, un à gauche au premier plan, un à droite coupé par l’arme, trois au milieu et deux au fond ; au centre-gauche, une case sombre cerclée de noir reste sans anneau jaune : c’est la case creuse. À gauche, trois flammes jaunes se dressent sur un anneau, près d’un pilier noir à chapiteau orange. Au fond au centre, dans une colonne de lumière, LE CRIBLE : petit ennemi cubique orange-ambre à corps en barreaux empilés, de face. Au fond à droite, un gardien sombre debout dans une colonne de lumière claire. Au premier plan à droite, l’arme gris-rouille du joueur. La capture montre la grille dessinée, pas un impact ni un PV perdu.',
    alt: 'Capture v1.73-a : salle rouge sombre de 1-02 LES CENDRES ; au sol huit anneaux jaune ocre à liseré noir en grille, une case sombre sans anneau au centre-gauche ; trois flammes jaunes à gauche ; au fond au centre LE CRIBLE, petit ennemi orangé en barreaux, dans une colonne de lumière ; au fond à droite un gardien sombre dans une colonne de lumière ; cartouche « LES CENDRES » en haut à gauche ; arme gris-rouille au premier plan à droite.',
  },
  {
    id: 'v173-b',
    src: 'img/captures/v173-b.webp',
    title: 'LE BATTANT, 22e GARDIEN DE SALLE, ET SES ANNEAUX ORANGE AU SOL — 7-04 LE PONT DE LAMES (v1.73.0)',
    legend:
      'Salle de 7-04 LE PONT DE LAMES (LA PORTE DE CUIVRE), vue à la première personne, 1440×900. Salle vert-de-gris à murs rivetés, deux piliers sombres. Au centre, LE BATTANT : grand gardien voxel orange-ambre à tête carrée et deux yeux blancs, buste carré à cœur lumineux pâle, bras courts, jambes à bandes sombres, de face ; il se tient sur un disque jaune pâle au sol, avec un petit arc jaune à sa droite et un éclat lumineux cyan près de son bras. Devant lui, deux anneaux orange à liseré noir — un au centre, un grand coupé par le bas à gauche — traversés par une longue ligne verte qui va jusqu’à ses pieds. Le télégraphe du code compte cinq cercles 0xff8a5a de 1,3 m au premier temps (LA LAME) puis un cercle de 1,2 → 3,2 m au second (LE BATTANT) : l’image n’en montre que deux, les autres sont hors champ ou masqués. Décor : roue dentée dorée au mur à gauche, barres orange horizontales le long du mur gauche et suspendues au plafond, caisses de bois au sol à gauche, colonne de lumière pâle au bord droit. Au premier plan à droite, l’arme gris-vert du joueur. La capture montre le gardien et des anneaux au sol, pas un impact ni la herse.',
    alt: 'Capture v1.73-b : salle vert-de-gris de 7-04 LE PONT DE LAMES ; au centre LE BATTANT, grand gardien voxel orange-ambre à cœur lumineux au torse, sur un disque jaune pâle ; devant lui deux anneaux orange à liseré noir traversés par une ligne verte ; roue dentée dorée et barres orange à gauche ; arme gris-vert au premier plan à droite.',
  },
  {
    id: 'v173-c',
    src: 'img/captures/v173-c.webp',
    title: 'LE PEIGNE, 39e DISPOSITION : LES DENTS SOUS LA COLONNE DE LUMIÈRE — 2-10 LE BUTIN (v1.73.0)',
    legend:
      'Salle de 2-10 LE BUTIN (LE COFFRE), vue à la première personne, 1440×900. Au centre, la rangée de dents hautes et sombres du PEIGNE — blocs de pierre gris-noir à pieds rayés jaune et noir, sommet souligné de cuivre — qui barrent la salle : quatre sont visibles sur les cinq du code, une à gauche, une au centre gauche sous un panneau holographique orange (cercle et triangle), une au centre et une à droite de celle-ci, la cinquième masquée ou hors champ. Une grande colonne de lumière bleu pâle descend du plafond sur la rangée. Derrière les dents au fond, un gardien clair. Décor : salle bleu nuit à murs à panneaux et grilles, poutres du plafond portant des tubes néon cyan et jaune, roue dentée dorée au mur à droite, grand bloc orange à droite, caisses de bois à gauche. Au sol, un grand disque translucide rouge-brun bordeaux couvre le premier plan, avec un arc jaune coupé par le bas de l’image. Au premier plan à droite, l’arme gris-vert du joueur. La capture montre la rangée telle qu’elle apparaît en arrivant, pas le franchissement des passages ni la sortie.',
    alt: 'Capture v1.73-c : grande salle bleu nuit de 2-10 LE BUTIN ; au centre une rangée de dents hautes et sombres à pieds zébrés jaune et noir, sommet cuivré, sous une grande colonne de lumière bleu pâle ; panneau holographique orange au-dessus d’une dent ; gardien clair au fond derrière les dents ; roue dentée dorée à droite ; tubes néon cyan et jaune au plafond ; sol bordeaux et grand disque translucide rouge-brun au premier plan ; arme gris-vert au premier plan à droite.',
  },
];

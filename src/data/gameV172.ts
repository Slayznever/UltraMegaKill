// v1.72.0 : deux nouvelles espèces (LE VERGLAS 94e, LA VOÛTE 95e ; 93 → 95), un 21e gardien
// de salle (LE MOULIN, 2-06 LE PÉAGE, LE COFFRE, 300 PV, soin +40 PV, code coop 21 ; musée 20/20 → 21/21)
// et une 38e disposition de salle (L’ÉCHIQUIER, 3-06 et 5-05 : cinq piliers bas solides derrière la herse).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts. Légendes des captures écrites après ouverture des images.

export interface V172Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V172_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE VERGLAS — 94e ESPÈCE, 38 PV, IL GÈLE LE DASH 3,0 s SANS DÉGÂT',
    text:
      'enemyRoster.ts (type verglas, vague v1.72) : 38 PV, 3,6 m/s, rayon 0,58 m, hauteur 1,85 m, couleur 0xbfe8ff, cadavre 0x3a5266, soin 20, 480 points, chapitres 5 à 7, première apparition en 5-02 LES COLONNES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiVerglas) : il garde 7 à 12 m à vue ; depuis 4 à 14 m et à vue, il s’arrête et télégraphie 0,9 s un cercle bleu pâle 0xaef0ff à liseré sombre qui grandit de 0,9 à 2,4 m autour de la position du joueur verrouillée au début de l’armement (le cercle ne suit plus le joueur). À la fin des 0,9 s, aucun dégât : si tu es dans le cercle, ton dash est gelé 3,0 s (player.applyIce : le dash est refusé ; marcher, sauter, tirer et parer restent possibles ; les charges reprennent leur recharge normale). Puis frappe 0,35 s, récupération 0,6 s, recharge 2,4 à 3,2 s. Placement en dur : 5-02 LES COLONNES (niveau 41), 6-05 L’HORLOGE MÈRE (54) et 7-07 LE LABYRINTHE D’ÉTAIN (66), à (p.x + 4,5 ; −8,5). LA GLU (v1.70) est la plus proche : elle aussi pose une zone au sol sans dégât, mais elle ralentit le déplacement de moitié pendant 3,5 s au lieu d’interdire le dash.',
  },
  {
    num: '02',
    title: 'LA VOÛTE — 95e ESPÈCE, 34 PV, SON ONDE NE BLESSE QUE CE QUI EST EN L’AIR',
    text:
      'enemyRoster.ts (type voute, vague v1.72) : 34 PV, 3,4 m/s, rayon 0,60 m, hauteur 2,0 m, couleur 0xd0b0e8, cadavre 0x453055, soin 20, 500 points, chapitres 5 à 7, première apparition en 5-07 LE TRÔNE VIDE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiVoute) : elle garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, elle s’arrête et télégraphie 0,9 s un cercle rose-lilas 0xe0b0f0 à liseré sombre sous elle, de 0,8 à 1,8 m. À la fin des 0,9 s, une onde part de ses pieds et balaie la salle de 1,5 à 14,5 m en 0,8 s (16,25 m/s) : 11 dégâts non parables, une seule touche par onde, seulement si la cible est en l’air au passage du front (joueur : !grounded ; coéquipier : plus de 0,6 m et moins de 3,0 m au-dessus d’elle) et à moins de 1,2 m du front (|distance − rayon| ≤ 1,2 m). Au sol, l’onde passe sans rien faire. Frappe 0,8 s, récupération 0,7 s, recharge 2,6 à 3,4 s. Placement en dur : 5-07 LE TRÔNE VIDE (46), 6-08 LA DYNAMO (57) et 7-08 LA FORGE DES PORTES (67), à (p.x − 4,5 ; −8,5). LE CARILLON et LE CLAIRON sont les plus proches (anneau qui s’étend, esquivé en sautant ou en dashant) : ici c’est l’inverse, sauter ou être en l’air blesse, rester au sol protège.',
  },
  {
    num: '03',
    title: 'LE MOULIN — 21e GARDIEN DE SALLE, 2-06 LE PÉAGE (LE COFFRE)',
    text:
      'bossData.ts (ROOM_BOSSES, id moulin, chapitre 2 LE COFFRE, niveau 15 = 2-06 LE PÉAGE) : 300 PV, type zone, soin +40 PV, 1 500 points (CFG.salle), code coop 21. enemies.ts (aiSalleMoulin) : quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur) et le gardien surgit à (x ; zDoor + 5 m). Un seul motif, LES AILES : armement 1,0 s avec deux ailes opposées (180°) de 10 m, chacune en cinq cercles ambre 0xffd05a de 1,0 m (centres à 1, 3, 5, 7 et 9 m), alignées sur la direction du joueur et immobiles ; puis rotation de 2,4 s à 1,2 rad/s (environ 165°) autour du gardien, 12 dégâts non parables une seule fois par rotation si un cercle te touche (distance au centre ≤ 1,0 m, |Δy| < 2,6 m) ; les cercles au-delà de la herse ou dans un bloc ne comptent pas et ne se dessinent pas ; récupération 1,3 s (anneau doré 0xffe08a au sol, dégâts ×1,5), recharge 1,3 à 1,8 s ; il garde 8 à 13 m. À sa mort, la herse se rouvre et le soin +40 PV est donné ; en coop, l’invité le reçoit aussi. LE COFFRE passe de deux à trois gardiens ; les six autres chapitres comptent 2, 3, 4, 3, 4 et 2 gardiens. L’ÉQUERRE est la plus proche (cercles alignés sur un axe) : ici deux ailes tournent autour du gardien au lieu de rester sur un axe.',
  },
  {
    num: '04',
    title: 'L’ÉCHIQUIER — 38e DISPOSITION, 3-06 MÉTAL EN FUSION ET 5-05 LES GRANDES ORGUES',
    text:
      'level/level.ts (RoomLayout echiquier, layoutBlocks) : cinq piliers bas de pierre de 0,95 m de haut et 1,9 m de côté, aux quatre coins et au centre d’un damier de 8,3 m de côté centré à z = −0,56 × longueur (soit z = −0,56 l ± 3,2 m), couloirs de 1,3 m entre les blocs. Les cinq blocs sont solides et tous derrière la herse (zDoor = −0,34 l) : le sas d’entrée et l’arène du gardien restent libres. Deux niveaux seulement l’utilisent : 3-06 MÉTAL EN FUSION (25, gardien LE FONDEUR) et 5-05 LES GRANDES ORGUES (44, gardienne LA COURONNE). Décor non solide (dressV172Layout) : liseré turquoise 0x9ae0d0 au sommet de chaque pilier, lanterne crème 0xffe6b0 au-dessus du pilier central, quatre halos pâles aux coins, arche, brume basse, deux lampes.',
  },
  {
    num: '05',
    title: 'COOP : TÉLÉGRAPHES tg (10 CERCLES AU PLUS, PLAFOND 18) ET GEL DU DASH PAR gi',
    text:
      'enemies.ts, netSnapshotEnemies / netApplyEnemies : les télégraphes des trois nouveautés passent par le champ tg du snapshot, plafonné à 18 cercles (inchangé). LE VERGLAS : 1 cercle 0xaef0ff pendant son armement. LA VOÛTE : 1 cercle 0xe0b0f0 pendant l’armement, puis 1 cercle qui grandit de 1,5 à 14,5 m pendant l’onde. LE MOULIN : jusqu’à 10 cercles 0xffd05a pendant l’armement et la rotation (moins si un bloc ou la herse en coupe un), et 1 anneau doré 0xffe08a pendant sa récupération. Champs nouveaux : gi = secondes de gel du dash restantes du VERGLAS pour l’invité (l’invité appelle player.applyIce) ; variante 21 du gardien dans le champ v (LE MOULIN, nom dans n). Les PV des trois nouveautés passent à ×1,5 en coop côté hôte : LE MOULIN 450 PV, LE VERGLAS 57 PV, LA VOÛTE 51 PV. Les dégâts au coéquipier de LA VOÛTE (partner) et du MOULIN (partnerSweep) sont calculés par l’hôte.',
  },
];

export const V172_SHOTS: V172Shot[] = [
  {
    id: 'v172-a',
    src: 'img/captures/v172-a.webp',
    title: 'LE VERGLAS ET SON CERCLE DE GEL AU SOL — 5-02 LES COLONNES (v1.72.0)',
    legend:
      'Salle de 5-02 LES COLONNES (LE PANTHÉON), vue à la première personne, 1440×900. Au centre, LE VERGLAS : silhouette cubique bleu-violet, crête de barres rose pâle sur la tête, deux yeux blancs luisants, panneau de torse bleu foncé, de face, entre deux caisses rouge sombre. Au premier plan, coupé par le bas de l’image, le haut d’un large disque bleu pâle cerclé d’un épais anneau noir : le télégraphe du gel, centré sur le joueur (cercle 0xaef0ff de 0,9 à 2,4 m dans le code). Au sol à gauche, un disque sombre cerclé de jaune pâle. Décor : colonnes ivoire à chapiteaux, murs bleu nuit à panneaux, poutres sombres à liserés jaunes au plafond, deux barres dorées sur le mur du fond, deux lanternes à tubes roses, jaunes et cyan, rosace dorée à centre turquoise au fond à gauche, plateforme claire à gauche avec un bloc turquoise, deux caisses rouge sombre de part et d’autre du VERGLAS. Au premier plan à droite, le revolver gris-bleu du joueur ; au bord droit, un cartouche coupé où l’on lit « LES COL… ». La capture ne montre ni un dash tenté, ni le gel du dash.',
    alt: 'Capture v1.72-a : salle de 5-02 LES COLONNES, colonnes ivoire et murs bleu nuit ; au centre LE VERGLAS, silhouette cubique bleu-violet à crête rose pâle et yeux blancs, entre deux caisses rouge sombre ; au premier plan, le haut d’un large disque bleu pâle cerclé de noir ; revolver au premier plan à droite.',
  },
  {
    id: 'v172-b',
    src: 'img/captures/v172-b.webp',
    title: 'LE MOULIN, 21e GARDIEN DE SALLE, ET LES ANNEAUX DE SES AILES — 2-06 LE PÉAGE (v1.72.0)',
    legend:
      'Salle de 2-06 LE PÉAGE (LE COFFRE), vue à la première personne, 1440×900. Au centre, dans une travée encadrée de deux piliers sombres à motifs, LE MOULIN : gardien cubique gris, couronne dorée à trois pointes, deux yeux blancs, carré jaune pâle lumineux au torse, épaulettes, ceinture et pieds dorés, genoux gris clair. À ses pieds et devant lui, des anneaux jaune ambre à liseré noir : six sont visibles, alignés en diagonale du fond à gauche jusqu’au premier plan à droite (le dernier coupé par le revolver), avec des arcs visibles derrière ses pieds. Le télégraphe du code compte deux ailes opposées de cinq cercles 0xffd05a, soit dix au plus : l’image n’en montre que six, le reste est hors champ ou masqué. Sol de métal sombre et luisant ; au premier plan, une zone rouge bordée de bandes jaune et noir ; néons cyan au plafond, lampe blanc-jaune au-dessus du gardien, écran bleu à gauche. Au premier plan à droite, le revolver gris-bleu du joueur. La capture montre le gardien et ses anneaux, pas un impact ni la herse.',
    alt: 'Capture v1.72-b : travée sombre de 2-06 LE PÉAGE ; au centre LE MOULIN, gardien cubique gris à couronne, épaulettes, ceinture et pieds dorés, carré jaune pâle lumineux au torse ; devant lui des anneaux jaune ambre à liseré noir au sol ; zone rouge à bandes jaune et noir au premier plan ; revolver à droite.',
  },
];

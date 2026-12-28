// VAGUE 77 — v1.72.0 : deux nouvelles espèces (LE VERGLAS 0xbfe8ff, LA VOÛTE 0xd0b0e8 ; 93 → 95), un 21e gardien
// de salle (LE MOULIN, 2-06 LE PÉAGE, LE COFFRE, 300 PV, soin +40 PV, code coop 21 ; musée 20/20 → 21/21) et une
// 38e disposition de salle (L’ÉCHIQUIER, 3-06 et 5-05 : cinq piliers bas solides derrière la herse).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié.
// Chiffres relus dans game-src/src/game (enemies/enemies.ts, enemyRoster.ts, bossData.ts, level/level.ts, game.ts, version.ts).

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
    title: 'LE VERGLAS — 94e ESPÈCE, IL GELE LE DASH SANS RIEN BRISER',
    text:
      'enemyRoster.ts, enemyRosterStats : type verglas, 38 PV, 3,6 m/s, rayon 0,58 m, hauteur 1,85 m (tête à 1,60 m, rayon 0,32 m), couleur 0xbfe8ff, cadavre 0x3a5266, soin 20, 480 points, dès le chapitre 4 et la 5-02, vague de Survie 12. enemies.ts, aiVerglas : il garde 7 à 12 m, armement 0,9 s avec UN cercle 0xaef0ff qui grandit de 0,9 à 2,4 m autour de la position du joueur verrouillée au début de l’armement (le cercle ne le suit plus), aucun dégât ; si le joueur est dans le cercle à la fermeture, il subit un gel du dash de 3,0 s (player.applyIce : le dash est refusé, la marche reste entière), puis frappe 0,35 s, récupération 0,6 s, recharge 2,4 à 3,2 s. Placement forcé : 5-02 LES COLONNES (41), 6-05 L’HORLOGE MÈRE (54), 7-07 LE LABYRINTHE D’ÉTAIN (66), à (p.x + 4,5 ; −8,5). LA GLU (v1.70) est la plus proche : elle aussi pose une zone au sol sans blesser, mais elle ralentit le déplacement (×0,5) au lieu d’interdire le dash.',
  },
  {
    num: '02',
    title: 'LA VOÛTE — 95e ESPÈCE, ELLE NE TOUCHE QUE CE QUI EST EN L’AIR',
    text:
      'enemyRoster.ts : type voute, 34 PV, 3,4 m/s, rayon 0,60 m, hauteur 2,0 m (tête à 1,72 m, rayon 0,34 m), couleur 0xd0b0e8, cadavre 0x453055, soin 20, 500 points, dès le chapitre 4 et la 5-07, vague de Survie 12. enemies.ts, aiVoute : armement 0,9 s avec un cercle 0xe0b0f0 sous elle (0,8 → 1,8 m), puis une onde qui part de 1,5 m et va jusqu’à 14,5 m en 0,8 s (16,25 m/s) ; 11 dégâts, une seule fois, uniquement si la cible est en l’air (joueur : !grounded ; coéquipier : 0,6 m < Δy < 3,0 m) et si |distance − rayon de l’onde| ≤ 1,2 m ; récupération 0,7 s, recharge 2,6 à 3,4 s. Placement forcé : 5-07 LE TRÔNE VIDE (46), 6-08 LA DYNAMO (57), 7-08 LA FORGE DES PORTES (67), à (p.x − 4,5 ; −8,5). LE CARILLON et LE CLAIRON sont les plus proches (anneau qui s’étend, esquivé en sautant ou en dashant) : ici c’est l’inverse, sauter ou être en l’air blesse, rester au sol protège.',
  },
  {
    num: '03',
    title: 'LE MOULIN — 21e GARDIEN DE SALLE, 2-06 LE PÉAGE (LE COFFRE)',
    text:
      'bossData.ts, ROOM_BOSSES (id moulin, chapitre 1, niveau 15) : 300 PV, type zone, soin +40 PV, 1 500 points, code coop 21. enemies.ts, aiSalleMoulin : LES AILES — armement 1,0 s avec deux ailes opposées (180°) de 10 m, chacune en cinq cercles ambre 0xffd05a de 1,0 m (centres à 1, 3, 5, 7 et 9 m), alignées sur la direction du joueur et immobiles ; puis rotation de 2,4 s à 1,2 rad/s (environ 165°) autour du gardien, 12 dégâts une seule fois par rotation (sweepHit), cercles coupés par la herse et les blocs ; récupération 1,3 s (anneau doré 0xffe08a au sol, dégâts ×1,5), recharge 1,3 à 1,8 s ; il garde 8 à 13 m. LE COFFRE passe de deux à trois gardiens (les six autres chapitres : 2, 3, 4, 3, 4, 2). L’ÉQUERRE est la plus proche (cercles alignés qui télégraphient une bande) : ici deux ailes tournent autour du gardien au lieu de rester sur un axe.',
  },
  {
    num: '04',
    title: 'L’ÉCHIQUIER — 38e DISPOSITION, 3-06 MÉTAL EN FUSION ET 5-05 LES GRANDES ORGUES',
    text:
      'level/level.ts, layoutBlocks (branche echiquier) : cinq piliers bas de pierre de 0,95 m de haut et 1,9 m de côté, aux quatre coins et au centre d’un damier de 8,3 m de côté centré à z = −0,56 × longueur (soit z = −0,56 l ± 3,2 m), couloirs de 1,3 m entre les blocs ; les cinq blocs sont solides et lus par le code du niveau (layoutBlocks). Ils sont tous derrière la herse (z < −0,34 l) : le sas d’entrée et l’arène du gardien de salle restent libres (LE FONDEUR en 3-06, LA COURONNE en 5-05). Décor non solide (dressV172Layout) : liseré turquoise 0x9ae0d0 au sommet de chaque pilier, lanterne crème 0xffe6b0 au-dessus du pilier central, quatre halos pâles aux coins, arche, brume basse, deux lampes. Aucun autre niveau ne l’utilise.',
  },
  {
    num: '05',
    title: 'TÉLÉGRAPHES ET COOP : 10 CERCLES AU PLUS, LE PLAFOND DE 18 SUFFIT',
    text:
      'enemies.ts, netSnapshotEnemies / netApplyEnemies : les télégraphes des trois nouveautés passent par le champ tg du snapshot (plafond 18, inchangé) — LE VERGLAS 1 cercle (0xaef0ff), LA VOÛTE 1 cercle (0xe0b0f0), LE MOULIN jusqu’à 10 cercles (0xffd05a, 9 si un bloc ou la herse en coupe un), et 1 cercle doré 0xffe08a pendant sa récupération. Marge restante : 8 cercles. Champs nouveaux : gi (secondes de gel du dash restantes du VERGLAS, l’invité applique player.applyIce), variante 21 du gardien dans le champ v (LE MOULIN, nom dans n), variante « voute » autorisée en attaque côté invité. Rien de nouveau n’est calculé seulement chez l’hôte : les cercles de l’invité viennent de tg, son gel de gi, les dégâts au coéquipier (VOÛTE, MOULIN) sont calculés par l’hôte (partner, partnerSweep).',
  },
  {
    num: '06',
    title: 'SURVIE : LE VERGLAS ET LA VOÛTE ENTRENT À LA VAGUE 12',
    text:
      'game.ts, survivalPool et survivalCap : LE VERGLAS et LA VOÛTE rejoignent le pool de la Survie à la vague 12, plafonnés à 1 chacun (2 dès la vague 16), comme LA GLU. Aucun autre tirage de la Survie ne change (mêmes seuils, mêmes pools). Les deux espèces sont aussi posées en dur dans trois niveaux chacune, aux chapitres 5 à 7, hors niveaux à gardien de salle, hors fins de chapitre et hors 6-06.',
  },
];

export const V172_SHOTS: V172Shot[] = [
  {
    id: 'v172-a',
    src: 'img/captures/v172-a.webp',
    title: 'LE VERGLAS ET SON CERCLE DE GEL AU SOL — 5-02 LES COLONNES (v1.72.0)',
    legend:
      'Salle de 5-02 LES COLONNES (LE PANTHÉON, disposition COULOIR DES MARTYRS), build v1.72.0, solo, vue à la première personne, 1440×900. Au centre, LE VERGLAS : silhouette cubique bleu-violet pâle, tête carrée, deux yeux blancs luisants, de face, à environ 8 m. Au premier plan, coupé par le bas de l’image, un large anneau bleu pâle à liseré sombre (le télégraphe du gel, rayon 1,73 m au relevé, centré sur le joueur). Au sol à gauche, un disque sombre cerclé de clair. Décor : colonnes ivoire à chapiteaux, murs bleu nuit à panneaux, poutres sombres au plafond, structure et barrière jaune, deux lanternes à tubes colorés et une rosace dorée au fond à gauche, caisses rouge sombre et boîtes claires de part et d’autre du gardien, plateforme claire à gauche. Au premier plan à droite, le revolver gris-bleu du joueur ; au bord droit, un cartouche coupé « LES COL… ».',
    alt: 'Capture v1.72-a : salle de 5-02 LES COLONNES, colonnes ivoire et murs bleu nuit ; au centre LE VERGLAS, silhouette cubique bleu-violet pâle aux yeux blancs ; au premier plan un large anneau bleu pâle au sol ; revolver au premier plan à droite.',
  },
  {
    id: 'v172-b',
    src: 'img/captures/v172-b.webp',
    title: 'LE MOULIN, 21e GARDIEN DE SALLE, EN PLEINE ROTATION DE SES AILES — 2-06 LE PÉAGE (v1.72.0)',
    legend:
      'Salle de 2-06 LE PÉAGE (LE COFFRE), build v1.72.0, solo, vue à la première personne, 1440×900. Au centre, dans une travée encadrée de deux piliers sombres à motifs, LE MOULIN : gardien cubique gris clair et doré, tête à trois pointes dorées, deux yeux clairs, carré lumineux au torse, bras et jambes gris foncé. À ses pieds et devant lui, des anneaux jaune ambre à liseré sombre (neuf au relevé) forment deux files opposées qui balaient le sol, de la gauche du couloir jusqu’au premier plan à droite. Sol de métal sombre et luisant ; au premier plan, une zone rouge bordée de bandes jaune et noir ; néons cyan au plafond, lampe blanc-jaune au-dessus du gardien, écran bleu à gauche. Au premier plan à droite, le revolver gris-bleu du joueur.',
    alt: 'Capture v1.72-b : travée sombre de 2-06 LE PÉAGE ; au centre LE MOULIN, gardien cubique gris et doré à tête dorée ; à ses pieds des anneaux jaune ambre au sol en deux files ; zone rouge à bandes jaune et noir au premier plan ; revolver à droite.',
  },
];

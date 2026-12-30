// Captures réelles du module de jeu (BLOOD IS FUEL), prises en 1440×900 puis
// converties en WebP. Chaque capture porte son titre, sa légende et son texte alternatif.

import { CHAPTERS, LEVELS_PER_CHAPTER } from '../../game-src/src/game/levels';
import { V180_SHOTS } from './gameV180';
import { V186_SHOTS } from './gameV186';
import { V191_SHOTS } from './gameV191';
import { V196_SHOTS } from './gameV196';
import { V195_SHOTS } from './gameV195';
import { V194_SHOTS } from './gameV194';
import { V193_SHOTS } from './gameV193';
import { V192_SHOTS } from './gameV192';
import { V190_SHOTS } from './gameV190';
import { V189_SHOTS } from './gameV189';
import { V188_SHOTS } from './gameV188';
import { V187_SHOTS } from './gameV187';
import { V185_SHOTS } from './gameV185';
import { V184_SHOTS } from './gameV184';
import { V183_SHOTS } from './gameV183';
import { V182_SHOTS } from './gameV182';
import { V181_SHOTS } from './gameV181';
import { V179_SHOTS } from './gameV179';
import { V178_SHOTS } from './gameV178';
import { V177_SHOTS } from './gameV177';
import { V176_SHOTS } from './gameV176';
import { V175_SHOTS } from './gameV175';
import { V174_SHOTS } from './gameV174';

export interface GameCapture {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

const CAPTURES: GameCapture[] = [
  ...V196_SHOTS,
  ...V195_SHOTS,
  ...V194_SHOTS,
  ...V193_SHOTS,
  ...V192_SHOTS,
  ...V191_SHOTS,
  ...V190_SHOTS,
  ...V189_SHOTS,
  ...V188_SHOTS,
  ...V187_SHOTS,
  ...V186_SHOTS,
  ...V180_SHOTS,
  ...V185_SHOTS,
  ...V184_SHOTS,
  ...V183_SHOTS,
  ...V182_SHOTS,
  ...V181_SHOTS,
  ...V179_SHOTS,
  ...V178_SHOTS,
  ...V177_SHOTS,
  ...V176_SHOTS,
  ...V175_SHOTS,
  ...V174_SHOTS,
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
  {
    id: 'v171-a',
    src: 'img/captures/v171-a.webp',
    title: 'L’ÉQUERRE, TÉLÉGRAPHE DE DIAGONALE, DEUX JOUEURS — 6-02 LES GRANDS ROUAGES (v1.71.0)',
    legend:
      'Salle de 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), build v1.71.0, coop à deux, vue de l’hôte à la première personne. Au sol, des anneaux vert lime vif à liseré sombre dessinent une croix en X : l’armement de DIAGONALE de L’ÉQUERRE. À droite, au fond, L’ÉQUERRE : grand gardien cubique vert lime à tête carrée, bras et jambes sombres, de face. À gauche, au premier plan, l’avatar de l’invité : silhouette cubique sombre à épaules et pieds sombres, bandes jaunes et orange sur le torse et la tête. Au bas à droite, le revolver du joueur. Décor : grands engrenages verts et gris au fond et à droite, cône blanc à gauche, plaques sombres et petits objets colorés au sol, éclaboussures rouges au sol et sur le mur de droite.',
    alt: 'Capture v1.71-a : coop à deux dans la salle sombre de 6-02 LES GRANDS ROUAGES ; au sol, des anneaux vert lime en croix en X ; au fond à droite, L’ÉQUERRE, gardien cubique vert lime ; à gauche, l’avatar cubique sombre à bandes jaunes et orange de l’invité ; revolver au premier plan à droite ; grands engrenages verts et gris.',
  },
  {
    id: 'v171-b',
    src: 'img/captures/v171-b.webp',
    title: 'L’ÉQUERRE ET SON TÉLÉGRAPHE D’AXE, DEUX JOUEURS — 6-02 LES GRANDS ROUAGES (v1.71.0)',
    legend:
      'Salle de 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), build v1.71.0, coop à deux, vue de l’hôte à la première personne. Au centre, tout proche, L’ÉQUERRE : grand gardien cubique vert lime à tête carrée, deux yeux sombres, bras et jambes sombres, de face. À ses pieds, au premier plan, un anneau vert lime vif à liseré sombre : l’armement d’AXE. À droite, l’avatar de l’invité : silhouette cubique sombre à bandes jaunes et orange, de profil. Au bas à droite, le revolver du joueur. Décor : grands engrenages verts et gris au fond, plaques sombres au sol, éclats et traînées brunes au sol et sur les murs.',
    alt: 'Capture v1.71-b : coop à deux dans la salle sombre de 6-02 LES GRANDS ROUAGES ; au centre, tout proche, L’ÉQUERRE, gardien cubique vert lime ; à ses pieds, un anneau vert lime vif au sol ; à droite, l’avatar cubique sombre à bandes jaunes et orange de l’invité ; revolver au premier plan à droite ; engrenages verts et gris au fond.',
  },
  {
    id: 'v170-a',
    src: 'img/captures/v170-a.webp',
    title: 'L’ÉQUERRE ET SES BANDES — 6-02 LES GRANDS ROUAGES (v1.70.0)',
    legend:
      'Salle de 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), build v1.70.0, vue à la première personne, salle sans autres ennemis. Au centre, L’ÉQUERRE de face : grand bonhomme cubique jaune pâle, tête carrée à deux yeux carrés jaune clair lumineux et petit relief crénelé sur le dessus, épaules et avant-bras en cubes jaune pâle, buste jaune pâle à panneau central plus vif, bassin beige-gris, jambes gris-bleu à protège-tibias jaune pâle. Au sol, des anneaux jaune-vert vif à liseré noir alignés sur deux axes perpendiculaires passant sous le joueur : ils s’éloignent à gauche, à droite et au premier plan. Des ellipses noires au sol portent de petits objets colorés (bleu, rose, violet, jaune) ; caisse rouillée contre le mur à gauche, caisses gris-brun au pied de la porte à droite ; derrière le gardien, une porte rouge et une ouverture orange au plafond ; revolver du joueur au bas à droite.',
    alt: 'Capture v1.70-a : vue à la première personne dans la salle sombre aux murs vert-de-gris de 6-02 LES GRANDS ROUAGES ; au centre, L’ÉQUERRE, grand gardien cubique jaune pâle de face, yeux carrés jaune clair, épaules larges, jambes gris-bleu à protège-tibias jaune pâle ; au sol, des anneaux jaune-vert vif à liseré noir sur deux axes perpendiculaires ; objets colorés sur ellipses noires ; porte rouge et ouverture orange derrière lui ; revolver au premier plan à droite.',
  },
  {
    id: 'v170-b',
    src: 'img/captures/v170-b.webp',
    title: 'LA GLU ET SA FLAQUE — 7-05 LA SALLE DES SERRURES (v1.70.0)',
    legend:
      'Salle de 7-05 LA SALLE DES SERRURES (LA PORTE DE CUIVRE), build v1.70.0, vue à la première personne, seule LA GLU dans la salle. Au centre : LA GLU, petite créature jaune vif rayonnante — tête sombre à deux yeux carrés blancs et à pointe lumineuse au sommet, corps jaune vif à cadre sombre, socle bas jaune pâle. Au premier plan, l’arc d’un large anneau jaune vif à liseré noir et une zone claire jaune pâle sous les pieds du joueur ; revolver du joueur au bas à droite. Décor : grand engrenage orange au centre du mur du fond, engrenages verts à gauche, conduites orange, colonne sombre à droite de LA GLU, caisson sombre à plots jaunes à gauche, bloc vert sombre au premier plan à gauche, et au bord droit le panneau de l’enseigne (on lit « LA SALLE DE… », coupé par le bord).',
    alt: 'Capture v1.70-b : vue à la première personne dans 7-05 LA SALLE DES SERRURES ; au centre, LA GLU, petite créature jaune vif lumineuse à deux yeux carrés blancs et pointe claire sur la tête ; au premier plan, un grand anneau jaune vif à liseré noir et une zone claire au sol ; engrenage orange au mur, engrenages verts à gauche, caisson sombre à plots jaunes ; revolver au premier plan à droite.',
  },
  {
    id: 'v170-c',
    src: 'img/captures/v170-c.webp',
    title: 'LE CLOÎTRE — 6-09 LE VERROU (v1.70.0)',
    legend:
      'Salle de 6-09 LE VERROU (LA MACHINE-MONDE), build v1.70.0, vue à la première personne depuis l’entrée, salle sans ennemis et herse levée pour la capture. Au centre, LE CLOÎTRE : deux segments de mur bas sombres à bandeau cyan sur le dessus et à traits jaunes et noirs au pied, de part et d’autre d’une porte centrale ; par l’ouverture, le sol rouge brique de la cour et, au fond, le socle central gris-bleu à dessus doré sur bandes jaunes et noires, sous un faisceau pâle, puis les deux segments du mur du fond à bandeau cyan. Enseigne LE VERROU dans un cadre doré et carré lumineux pâle au centre du mur du fond, engrenages turquoise à gauche et à droite, anneaux orange au sol de chaque côté, quelques petits objets colorés, revolver du joueur au bas à droite, faisceau de lumière blanche au bord droit.',
    alt: 'Capture v1.70-c : vue à la première personne dans 6-09 LE VERROU ; au centre, LE CLOÎTRE, murs bas sombres à bandeau cyan et à traits jaunes et noirs autour d’une cour au sol rouge brique avec socle central gris-bleu à dessus doré ; enseigne LE VERROU au fond ; anneaux orange au sol ; revolver au premier plan à droite.',
  },
  {
    id: 'v169-a',
    src: 'img/captures/v169-a.webp',
    title: 'LA TRAPPE ET SON CERCLE ROSE — 4-02 LES FOSSES (v1.69.0)',
    legend:
      'Salle de 4-02 LES FOSSES (L’ABÎME), build v1.69.0, vue à la première personne depuis le sas d’entrée. Salle bleu-violet à murs de panneaux étoilés (points cyan et bleus, lignes magenta), plafond sombre à panneaux cyan et bandes roses ; à gauche, une tour de caissons bleu sombre à fenêtres cyan, un carré jaune en suspension, un engrenage cyan, un cube rose et des cônes rose-violet, un cube jaune à barreaux sombres ; à droite, un pylône bleu sombre à panneaux cyan, un losange jaune, un cube cyan, des caisses brunes et un petit cône rose ; au fond, l’enseigne « LES FOSSES » en lettres claires sur panneau à cadre rose, un cadre carré cyan à disque sombre et losange jaune au-dessus d’un rectangle rose, une porte à cadre orangé et un cône de lumière pâle. Au centre, à 9 m environ : LA TRAPPE, petite et basse — corps bleu-violet sombre à large bande rose vif lumineuse en haut du battant, trois dents rose pâle en dessous, petite tête sombre surmontée de deux yeux carrés roses, quatre pattes courtes ; c’est la seule espèce de la salle (les autres ont été retirées par script pour la capture). Au bas de l’image, le télégraphe : la moitié visible d’un grand disque rose vif à liseré sombre, centré sur le joueur hors cadre, resté vif parce qu’il n’a pas bougé. Le revolver gris-bleu du joueur est au premier plan à droite. Ni HUD ni texte d’interface (hors l’enseigne).',
    alt: 'Capture v1.69-a : vue à la première personne dans la salle bleu-violet à murs étoilés de 4-02 LES FOSSES ; au centre, LA TRAPPE, corps bleu-violet sombre à bande rose vif, trois dents rose pâle et petite tête à deux yeux carrés roses ; demi-disque rose vif au bas de l’image ; piliers bleu sombre à fenêtres cyan, carré jaune et engrenage cyan à gauche, caisses brunes à droite ; enseigne LES FOSSES, cadre cyan et porte à cadre orangé au fond ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v169-b',
    src: 'img/captures/v169-b.webp',
    title: 'LE TOURNIQUET ET SON BOUCLIER — 4-06 SANS FOND (v1.69.0)',
    legend:
      'Salle de 4-06 SANS FOND (L’ABÎME), build v1.69.0, vue à la première personne depuis le sas d’entrée. Même style de salle bleu-violet à murs de panneaux étoilés, plafond sombre à panneaux cyan et bandes roses ; à gauche, une tour de caissons bleu sombre à fenêtres cyan, une pile de caissons à panneaux roses, un carré jaune en suspension, un engrenage cyan, un cube rose-violet et des cônes rose-violet sur une caisse brune ; à droite, de grands panneaux cyan sur la paroi, un pylône bleu à carré jaune et fenêtre cyan, des caisses brunes et des volutes de brume pâle au sol ; au fond, l’enseigne « SANS FOND » en lettres claires sur panneau à cadre rose, un cadre carré cyan à cercles et losange jaune au-dessus d’une estrade à marches sombres bordées de clair, cernée d’un arc rose au sol, et un cône de lumière pâle. Au centre : LE TOURNIQUET — socle bleu sombre, grand bouclier cubique bleu royal tourné vers le joueur à carré central lavande pâle presque blanc, deux lueurs carrées lavande pâle sur les flancs et une lanterne lavande pâle au sommet ; c’est la seule espèce de la salle (les autres ont été retirées par script pour la capture). Aucun télégraphe au sol : pas de cercle bleu 0x58c8ff, le bouclier est levé ; un grand disque pâle cerclé de violet est tracé au sol autour de lui. Le revolver gris-bleu du joueur est au premier plan à droite. Ni HUD ni texte d’interface (hors l’enseigne).',
    alt: 'Capture v1.69-b : vue à la première personne dans la salle bleu-violet à murs étoilés de 4-06 SANS FOND ; au centre, LE TOURNIQUET, bouclier cubique bleu royal à carré central lavande pâle presque blanc, deux lueurs carrées lavande pâle sur les flancs et lanterne lavande pâle au sommet, sur socle bleu sombre ; grand disque pâle au sol autour de lui, aucun télégraphe ; enseigne SANS FOND, cadre cyan et estrade à marches au fond ; caissons bleu sombre à panneaux roses et carré jaune à gauche, grands panneaux cyan et caisses brunes à droite ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v169-c',
    src: 'img/captures/v169-c.webp',
    title: 'LA CAGE — 4-05 LE LABYRINTHE (v1.69.0)',
    legend:
      'Salle de 4-05 LE LABYRINTHE (L’ABÎME), build v1.69.0, vue à la première personne depuis l’arène, salle vide d’ennemis. Salle bleu nuit à murs et sol étoilés (points cyan et bleus, lignes magenta), plafond sombre à barres cyan et roses ; au fond, l’enseigne « LE LABYRINTHE » en lettres claires sur panneau à cadre cyan et ligne rose, un cadre rose-violet à carré rose vif (le portail), un cône de lumière violette descendant du plafond jusqu’au bloc central. Au premier plan, LA CAGE : de part et d’autre du cadre, deux montants massifs bleu nuit à texture étoilée (1,3 m de côté, 2,6 m de haut) à socle à bandes de danger jaune et noir ; entre eux, le bloc bas central de 0,95 m, face bleu nuit étoilée à bande de danger jaune et noir à la base, dessus entièrement éclairé d’ambre pâle ; derrière, les deux montants du fond encadrent l’ouverture vers le portail ; au-dessus, la couronne de la cage, cadre carré de barres ambre lumineuses à 2,78 m (barre avant, barres latérales et barre arrière visibles), et un fin trait ambre vertical qui descend du plafond au-dessus du bloc central. Le sol autour de la cage est rouge-maroon étoilé de lignes roses et cyan. Le revolver bleu du joueur, à panneaux clairs, est au premier plan à droite. Ni HUD ni texte d’interface (hors l’enseigne).',
    alt: 'Capture v1.69-c : vue à la première personne dans la salle bleu nuit à sol et murs étoilés de 4-05 LE LABYRINTHE ; au premier plan, LA CAGE, deux montants bleu nuit massifs à texture étoilée et socle à bandes jaune et noir de part et d’autre, bloc bas central à face étoilée et dessus ambre pâle ; cadre carré de barres ambre au-dessus et fin trait ambre vertical ; cône de lumière violette, enseigne LE LABYRINTHE à cadre cyan et carré rose du portail au fond ; sol rouge-maroon étoilé ; revolver bleu à panneaux clairs au premier plan à droite.',
  },
  {
    id: 'v168-a',
    src: 'img/captures/v168-a.webp',
    title: 'LE BÛCHER ET SON MUR DE FEU — 1-05 LE DÉTROIT (v1.68.0)',
    legend: 'Salle de 1-05 LE DÉTROIT (LE PRÉLUDE), build v1.68.0, vue à la première personne. Salle rouge : murs de grands panneaux d’acier rouge rivetés, poutres sombres, tuyaux et rampes orange ; à gauche, un comptoir à petit écran bleu clair, des caisses orange empilées et une petite sphère claire lumineuse ; au fond, un pilier orange vif. Au centre, LE BÛCHER : petit fourneau cubique brun-rouge sombre devant le pilier orange, panneau avant orange vif à cœur jaune-orange et deux carrés jaunes au-dessus, deux lueurs jaunes à ses angles hauts, une fenêtre claire sur son flanc droit, une flamme orange à chaque coin bas, de petits anneaux clairs à ses pieds. Devant lui, à même le sol, son mur de feu : au premier plan, de grands arcs jaune-orange cerclés de noir qui se chevauchent et sortent du cadre par le bas ; entre le joueur et le BÛCHER, une large nappe rouge sombre translucide sur le sol rouge sombre, avec des éclats rouges épars. Au premier plan à droite, le revolver gris-bleu à panneaux cyan clair, pointé vers le BÛCHER. Ni HUD ni texte d’interface.',
    alt: 'Capture v1.68-a : vue à la première personne dans la salle rouge à panneaux rivetés de 1-05 LE DÉTROIT ; au centre, LE BÛCHER, petit fourneau cubique brun-rouge à panneau avant orange vif et cœur jaune-orange, lueurs jaunes aux angles hauts et flammes orange aux coins bas, devant un pilier orange vif ; au sol, un large disque rouge sombre translucide et, au premier plan, de grands arcs jaune-orange cerclés de noir ; comptoir à écran bleu et caisses orange à gauche ; revolver gris-bleu à panneaux cyan au premier plan à droite.',
  },
  {
    id: 'v168-b',
    src: 'img/captures/v168-b.webp',
    title: 'LE DÉDOUBLÉ ET SA COPIE — 5-02 LES COLONNES (v1.68.0)',
    legend: 'Salle de 5-02 LES COLONNES (LE PANTHÉON), build v1.68.0, vue à la première personne. Salle dorée : mur de casiers d’acier sombre à points clairs et liseré jaune à gauche, colonnes et poutres crème, engrenage doré et bandes néon rose et blanches derrière la colonne centrale, mur à motifs hexagonaux dorés et enseigne néon rose à couronne à droite ; plus à droite, le mur crème porte l’enseigne sombre « LES COLONNES » et un cadran rond crème et jaune, avec un cube orange en haut et des bandes jaune et noir au-dessus d’une ouverture ; le sol est en dalles brun-jaune, avec une zone rouge au fond à droite ; le revolver gris-bleu à panneaux cyan clair est au premier plan à droite, pointé vers la gauche. Devant une colonne crème sur socle carré à bandes jaune et noir, deux petites créatures cubiques vert menthe : l’une à gauche de la colonne, à demi cachée derrière elle, panneaux vert menthe lumineux ; l’autre à droite du socle, à deux lueurs vert-blanc en visière et lueur menthe, près du cylindre sombre surmonté d’un cube rose ; un anneau blanc est tracé au sol autour de chacune d’elles, et un large rectangle rose translucide couvre le sol devant la colonne.',
    alt: 'Capture v1.68-b : vue à la première personne dans la salle dorée de 5-02 LES COLONNES ; devant une colonne crème sur socle à bandes jaune et noir, deux petites créatures cubiques vert menthe, l’une à demi cachée à gauche de la colonne, l’autre à deux lueurs en visière à droite du socle, chacune dans un anneau blanc au sol ; large rectangle rose translucide devant la colonne, cube rose sur cylindre sombre, engrenage doré, néon rose, enseigne LES COLONNES et cadran rond au mur ; revolver gris-bleu à panneaux cyan au premier plan à droite.',
  },
  {
    id: 'v168-c',
    src: 'img/captures/v168-c.webp',
    title: 'L’ENCLUME — 2-07 CHAMBRE 404 (v1.68.0)',
    legend: 'Salle de 2-07 CHAMBRE 404 (LE COFFRE), build v1.68.0, vue à la première personne. Salle bleue : murs de panneaux bleu sombre à rivets, plafond à bandes cyan clair et barres jaunes, grand cylindre bleu à bandes cyan sur base sombre et casiers bleus à gauche, engrenage jaune, panneau jaune et ligne jaune au sol à droite. Au centre, L’ENCLUME : un bloc bas bleu sombre à liseré jaune (le socle, 0,95 m) devant un bloc plus haut (2,3 m) à panneau encadré et emblème rond jaune à losange, éclairé par un cône de lumière blanche descendant d’une lampe du plafond ; de part et d’autre, deux blocs bas bleu sombre à liseré clair (les bigorneaux), à demi masqués par les créatures ; le bloc du fond est caché derrière l’enclume. Autour : une créature à tête cubique jaune vif et torse à croix jaune à gauche du socle ; à droite, une petite créature violette lumineuse et une créature à tête dorée et torse brun-orangé près des caisses orange ; au bord droit, une grande créature crème à visière rouge ; au sol, un grand disque rouge translucide autour du socle, une ligne jaune et un grand arc jaune au premier plan ; le revolver bleu à panneaux cyan clair est au premier plan à droite, pointé vers la gauche.',
    alt: 'Capture v1.68-c : vue à la première personne dans la salle bleue de 2-07 CHAMBRE 404 ; au centre, L’ENCLUME, socle bas bleu sombre à liseré jaune devant un bloc de 2,3 m à panneau encadré et emblème rond jaune à losange sous un cône de lumière blanche, blocs bas bleu sombre de part et d’autre ; créature à tête jaune vif à gauche, créature violette et créature à tête dorée à droite, grande créature crème à visière rouge au bord droit ; disque rouge translucide et grand arc jaune au sol ; cylindre bleu à bandes cyan à gauche ; revolver bleu à panneaux cyan au premier plan à droite.',
  },
  {
    id: 'v167-a',
    src: 'img/captures/v167-a.webp',
    title: 'LE PROJECTEUR — 2-05 ARCHIVES FROIDES (v1.67.0)',
    legend: 'Salle de 2-05 ARCHIVES FROIDES (LE COFFRE), build v1.67.0, vue à la première personne. Salle vert-bleu sombre à murs de casiers d’acier : grilles de petits panneaux sombres à points clairs sur les murs de gauche, du fond et de droite ; plafond sombre à poutres et traverses de cadre, avec des barres lumineuses jaunes et bleues ; à gauche, un engrenage orange au mur, des panneaux et des caisses jaunes, un petit écran cyan lumineux et un long comptoir bas éclairé d’orange ; au sol, dalles vert-gris. Au centre, LE PROJECTEUR : un luminaire orange sur un bras et un mât sombres, torse orange et tête jaune vif très lumineuse, posé sur un bloc de cuivre (caisse de cuivre rivetée) ; à ses pieds, un petit objet sombre et un autre bloc de cuivre à droite. Un long trait jaune-blanc traverse toute l’image à mi-hauteur, de la gauche jusqu’au PROJECTEUR. Au premier plan à gauche, un grand anneau rose-rouge (cercle sombre à large bord rose-rouge) au sol, et une bande jaune au bord gauche. En bas à droite, l’arme bleu-vert du joueur, pointée vers le PROJECTEUR. Ni HUD ni texte d’interface.',
    alt: 'Capture v1.67-a : vue à la première personne dans la salle vert-bleu sombre à casiers d’acier de 2-05 ARCHIVES FROIDES ; au centre, LE PROJECTEUR, luminaire orange sur un bras sombre, torse orange et tête jaune vif très lumineuse, posé sur un bloc de cuivre ; un long trait jaune-blanc traverse toute l’image à mi-hauteur ; grand anneau rose-rouge au sol à gauche, engrenage orange et panneaux jaunes à gauche, cubes de cuivre, arme bleu-vert en bas à droite.',
  },
  {
    id: 'v167-b',
    src: 'img/captures/v167-b.webp',
    title: 'LE VITRAIL ET SA BULLE — 2-03 COFFRE-FORT 02 (v1.67.0)',
    legend: 'Salle de 2-03 COFFRE-FORT 02 (LE COFFRE), build v1.67.0, vue à la première personne. Salle verte à faisceaux de lumière cyan en biais : deux grands cônes de lumière cyan-vert descendent du plafond, de haut à droite vers le sol ; plafond sombre à poutres avec des barres jaunes ; murs de panneaux sombres à gauche et au centre, casiers de cuivre à bandes lumineuses bleues et panneau de mosaïque jaune au mur à gauche. Au centre, LE VITRAIL, silhouette violet pâle (torse et tête clairs et lumineux) debout dans une bulle violette translucide (demi-sphère à bord rose) ; un allié vert, avec un feu orange, se tient à l’intérieur de la bulle, à sa gauche ; la bulle repose sur un anneau rose au sol. À droite, l’enseigne rose « COFFRE-FORT 02 » en capitales claires sur panneau à cadre rose, avec un engrenage jaune au-dessous ; en haut à droite, un engrenage jaune et un disque doré lumineux ; plus bas à droite, des blocs orange-rouge et un segment d’anneau rose au sol. À gauche de la bulle, des cubes de cuivre empilés sur un socle sombre et un petit cube jaune. En bas à droite, l’arme bleu-vert du joueur, pointée vers le VITRAIL. Ni HUD ni texte d’interface (hors l’enseigne).',
    alt: 'Capture v1.67-b : vue à la première personne dans la salle verte à faisceaux de lumière cyan en biais de 2-03 COFFRE-FORT 02 ; au centre, LE VITRAIL, silhouette violet pâle, debout dans une bulle violette translucide avec un allié vert à l’intérieur ; enseigne rose COFFRE-FORT 02 à droite, engrenage jaune et disque doré en haut à droite, anneau rose au sol, cubes de cuivre, arme bleu-vert en bas à droite.',
  },
  {
    id: 'v167-c',
    src: 'img/captures/v167-c.webp',
    title: 'LE CARROUSEL — 5-08 LES MARCHES D’OR (v1.67.0)',
    legend: 'Salle de 5-08 LES MARCHES D’OR (LE PANTHÉON), build v1.67.0, vue à la première personne. Salle dorée : murs sombres à grilles de panneaux, poutres, consoles et barres jaune doré, barres lumineuses jaunes ; à gauche, un engrenage jaune et un disque doré en haut, des caisses et panneaux dorés, un bloc de cuivre, une boîte rose lumineuse ; au sol, dalles brun-or à lignes jaunes et blanches. Au centre, LE CARROUSEL, grand robot cubique rose vif (torse cubique rose, tête rose à deux yeux orange sur bandeau sombre, bras sombres, base brune) ; devant lui, trois grands anneaux rose vif au sol, à gauche, au centre et à droite ; autour, d’autres espèces : un robot jaune pâle à visage carré clair au centre, un robot jaune à tête sombre à gauche, un robot turquoise à carré cyan lumineux à droite, un robot jaune à tête carrée sombre à l’extrême droite. En bas à droite, l’arme gris-bleu du joueur, pointée vers le CARROUSEL. Ni HUD ni texte d’interface.',
    alt: 'Capture v1.67-c : vue à la première personne dans la salle dorée de 5-08 LES MARCHES D’OR ; au centre, LE CARROUSEL, grand robot cubique rose vif à tête rose et yeux orange ; trois grands anneaux rose vif au sol devant lui ; d’autres espèces autour (robot jaune pâle à visage carré clair, robot jaune à gauche, robot turquoise à carré cyan lumineux, robot jaune à l’extrême droite) ; engrenage jaune et disque doré à gauche, arme gris-bleu en bas à droite.',
  },
  {
    id: 'v166-a',
    src: 'img/captures/v166-a.webp',
    title: 'L’AURÉOLE — 1-04 SALLE DES PISTONS (v1.66.0)',
    legend: 'Salle de 1-04 SALLE DES PISTONS (LE PRÉLUDE), build v1.66.0, vue à la première personne. Salle rouge-brun : à droite, un grand mur de panneaux de cuivre rivetés ; à gauche et au centre, une rangée de colonnes claires à chapiteaux ; au fond, un mur de briques rouges et des filets lumineux jaunes horizontaux ; plafond sombre à poutres et tubes ; au sol, dalles vert-gris. À gauche, un petit écran bleu vif sur un support, un emblème orange au fond à gauche et un long comptoir bas sombre. Au centre, L’AURÉOLE, petit personnage doré sur un socle sombre, torse et tête lumineux dorés. Au premier plan, un très grand arc jaune vif à liseré noir (la couronne creuse de son télégraphe) traverse toute la largeur de l’image en bas ; l’arme bleu-vert du joueur est tenue en bas à droite. Ni HUD ni texte d’interface.',
    alt: 'Capture v1.66-a : vue à la première personne dans la salle rouge-brun de 1-04 SALLE DES PISTONS ; au centre, L’AURÉOLE, petit personnage doré sur socle sombre, torse et tête lumineux ; un très grand arc jaune vif à liseré noir au premier plan ; colonnes claires à chapiteaux à gauche, panneaux de cuivre rivetés à droite, petit écran bleu vif à gauche, emblème orange au fond à gauche, arme bleu-vert en bas à droite.',
  },
  {
    id: 'v166-b',
    src: 'img/captures/v166-b.webp',
    title: 'LE DEVIN — 1-07 LES FOURCHES (v1.66.0)',
    legend: 'Salle de 1-07 LES FOURCHES (LE PRÉLUDE), build v1.66.0, vue à la première personne. Salle rouge sang : mur de tôle rouge rivetée à gauche, mur de briques rouges au fond, colonnes sombres, plafond à poutres sombres et barres lumineuses orange et blanches en haut à droite ; au sol, dalles orange-brun à bandes sombres et bordure jaune rayée à droite. Debout à gauche du centre, LE DEVIN, silhouette gris-clair à visière cyan et torse cyan, avec un petit cube cyan lumineux à côté de lui. Devant lui, un pilier noir ; au mur du fond à droite, un engrenage orange lumineux ; à droite, des blocs orange, un triangle orange et de grands cubes de pierre. Au premier plan, le bord d’un grand disque cyan pâle à bord sombre (le cercle de son télégraphe) est coupé par le bas de l’image ; l’arme grise du joueur est tenue en bas à droite. Ni HUD ni texte d’interface.',
    alt: 'Capture v1.66-b : vue à la première personne dans la salle rouge sang de 1-07 LES FOURCHES ; LE DEVIN, silhouette gris-clair à visière cyan et torse cyan, debout à gauche du centre avec un petit cube cyan lumineux à côté de lui ; pilier noir devant lui, engrenage orange lumineux au fond, blocs orange, triangle orange et grands cubes de pierre à droite ; bord d’un grand disque cyan pâle à bord sombre coupé par le bas de l’image, arme grise en bas à droite.',
  },
  {
    id: 'v165-a',
    src: 'img/captures/v165-a.webp',
    title: 'LE PISTEUR — 1-02 LES CENDRES (v1.65.0)',
    legend: 'Salle rouge et rouille de 1-02 LES CENDRES, build v1.65.0, vue à la première personne. Plafond sombre à poutres et longs tubes orange-rouge, anneau lumineux orange au plafond à gauche ; murs de tôle et de briques rouge sombre à colonnes foncées et néons orange ; au sol, dalles brun-rouge, lignes de guidage jaune-orange et bande jaune rayée en bas à droite. À gauche : une porte de métal sombre à cadre orange, surmontée d’un grand emblème jaune à trois pointes qui éclaire un disque orange au sol ; au-dessus, l’enseigne « LES CENDRES » en capitales claires sur panneau sombre à cadre orange, en partie masquée par une lampe orange suspendue ; devant, un bloc de couvert gris foncé à reflets. Au fond, à gauche de l’axe : un petit écran bleu et un petit personnage orange-rouge debout près du mur. Au centre : LE PISTEUR, petit et de face, tête sombre à deux yeux rose vif, panneau carré rose lumineux au torse, bras et mains rose, jambes sombres. À droite : un grand pilier riveté rouge au premier plan, un panneau mural de métal sombre à rangées de rivets clairs avec une lampe ronde blanc-chaud ; au premier plan à droite, le fusil brun-rouge à accents cyan pâle du joueur, pointé vers la gauche. Au premier plan, un très grand arc rose-magenta à liseré noir (le télégraphe du PISTEUR) traverse le bas de l’image en passant devant le joueur et derrière le fusil. Ni HUD ni texte d’interface (hors l’enseigne). Capture prise en 1440×900.',
    alt: 'Capture v1.65-a : vue à la première personne dans la salle rouge de 1-02 LES CENDRES ; au centre, LE PISTEUR rose-magenta à tête sombre, deux yeux rose vif et panneau rose lumineux au torse ; au premier plan, un très grand arc magenta à liseré noir ; à gauche, une porte sombre à emblème jaune à trois pointes et l’enseigne LES CENDRES en partie masquée par une lampe orange ; à droite, un pilier riveté rouge, un panneau de métal sombre à rivets et le fusil du joueur.',
  },
  {
    id: 'v165-b',
    src: 'img/captures/v165-b.webp',
    title: 'L’ÉVENTAIL — 1-03 LE CONVOYEUR (v1.65.0)',
    legend: 'Salle rouge et rouille de 1-03 LE CONVOYEUR, build v1.65.0, vue à la première personne. Plafond sombre à poutres rouges, longs tubes et barres lumineuses orange-jaune, traverse rouge en diagonale ; à gauche, un grand pilier riveté rouge au premier plan et, derrière, un panneau mural de métal sombre à rivets clairs avec une lampe ronde blanc-chaud ; au plafond, un petit panneau sombre à carré orange. Au centre gauche : L’ÉVENTAIL, petit et de face, tête et haut du corps vert-jaune lumineux, bras et jambes verts, debout près d’un montant rouge ; au-dessus et à droite de lui, sur le mur de briques rouge, un engrenage orange lumineux avec un cube jaune-vert, et des cubes rouges empilés à côté. À droite : en haut, l’enseigne « LE CONVOYEUR » en capitales claires sur panneau sombre (sous-titre illisible), avec une frise de petits triangles clairs et un losange jaune ; dessous, un emblème jaune lumineux à trois pointes sur panneau sombre, un cube jaune lumineux sur un socle, une lampe jaune en forme de lanterne ; au centre droite, un long comptoir bas sombre à engrenage orange sur sa face, surmonté d’une barre lumineuse orange-rouge et précédé d’une borne sombre à liseré clair. Au sol, dalles brun-rouge à lignes orange. Au premier plan : trois grands arcs vert vif à liseré noir (les cercles de l’éventail de L’ÉVENTAIL) — un coin en bas à gauche, un très grand au centre sous le joueur, un à droite ; à droite, le fusil brun-rouge à accents cyan pâle du joueur, teinté par la lumière rouge, pointé vers la gauche. Ni HUD ni texte d’interface (hors l’enseigne). Capture prise en 1440×900.',
    alt: 'Capture v1.65-b : vue à la première personne dans la salle rouge de 1-03 LE CONVOYEUR ; au centre gauche, L’ÉVENTAIL vert-jaune lumineux ; au premier plan, trois grands arcs vert vif à liseré noir ; à droite, l’enseigne LE CONVOYEUR en haut, un comptoir sombre à engrenage orange, un cube jaune lumineux et un emblème jaune ; à gauche, un pilier riveté rouge et un panneau de métal sombre à rivets.',
  },
  {
    id: 'v164-a',
    src: 'img/captures/v164-a.webp',
    title:
      "ESPÈCE v1.64 — 2-05 ARCHIVES FROIDES (LE COFFRE) : L’ÉCHO DE FACE SUR LE TAPIS ROUGE, L’EMBLÈME DORÉ AU FOND, SON GRAND ANNEAU CYAN DE TÉLÉGRAPHE AU PREMIER PLAN ET LES TROIS GRADINS À GAUCHE",
    legend:
      "Salle de 2-05 ARCHIVES FROIDES (LE COFFRE), build v1.64.0, disposition L’AMPHITHÉÂTRE. Salle bleu-vert sombre : murs de panneaux bleu-vert foncé à cadre sombre et rangées de rivets clairs, liseré vert-jaune sous les poutres, plafond à caissons orange-brun dans une grille bleu-vert sombre, traverses et poutres sombres, néons (longue barre bleu-cyan, fines lignes jaune-orange), rails orange-brun le long des murs ; deux grands faisceaux de lumière pâle descendus du plafond sur le centre ; au plafond, un grand lustre en anneau doré (petit chevron au sommet, lampe cyan pâle au centre) ; une fine ligne cyan tendue en travers de la salle. Au fond, dans l’axe : un grand panneau d’emblème en métal gris brossé, encadré de deux barres dorées (haut et bas) et de deux lampes cyan verticales, avec plots sombres aux coins hauts ; dessus, un grand anneau doré, un disque doré en amande (œil) au centre et deux traits pâles en diagonale ; au-dessus du panneau, une enseigne orange saumon en deux bandes, dont la ligne de texte, en petits blocs cyan sombre, est illisible ; devant l’emblème, un cube rouge vif et un socle sombre en arche, entouré de petits cubes rouge-orange épars et d’un anneau doré au sol ; une ligne dorée court au sol dans l’axe. À gauche, les trois gradins de L’AMPHITHÉÂTRE : trois marches d’acier sombre (bleu-noir), chacune à barre dorée au nez, la plus basse la plus large et la plus proche, la plus haute la plus courte ; au premier plan à gauche, le couvert bas sombre, à peine éclairé. Au sol, un grand tapis circulaire rouge sombre à bordure orange, au centre de la salle. À droite : un grand engrenage doré sur le mur sombre (coupé par le bord), une enseigne murale bleu nuit à carré jaune et trait jaune, un panneau rectangulaire jaune vif, un rail orange-brun, une barre bleu-cyan, des caisses brun-orange et, au premier plan à droite, le pistolet mitrailleur gris-vert du joueur. Au centre, L’ÉCHO, de face, debout sur le tapis rouge, légèrement à gauche de l’axe de l’emblème : sous la lumière chaude de la salle, tête et épaules ocre-tan, deux yeux cyan vifs, petits blocs lumineux cyan et blancs au sommet du crâne ; grand panneau cyan au torse, deux panneaux cyan au ventre, embouts lumineux cyan pâle aux mains ; jambes et pieds gris-bleu. Au premier plan, le grand anneau cyan pâle à liseré noir de son télégraphe (rayon en cours de croissance, jusqu’à 2,7 m) tracé au sol autour du joueur et coupé par le bord bas. Ni HUD ni texte d’interface (hors l’enseigne illisible). Capture prise en 1440×900.",
    alt: "Salle bleu-vert sombre de 2-05 ARCHIVES FROIDES en v1.64, disposition L’AMPHITHÉTRE : au centre, sur un grand tapis circulaire rouge à bordure orange, L’ÉCHO de face, tête et épaules ocre-tan sous la lumière chaude, deux yeux cyan, petits blocs lumineux au sommet du crâne, grand panneau cyan au torse et deux panneaux cyan au ventre, embouts lumineux aux mains, jambes gris-bleu ; au fond, un panneau d’emblème en métal gris à anneau doré, disque doré en amande et deux traits pâles, avec un cube rouge vif et un socle sombre à cubes rouge-orange ; à gauche, les trois gradins d’acier sombre à barre dorée ; à droite, un engrenage doré, une enseigne bleu nuit à carré jaune, un panneau jaune vif et des caisses ; au premier plan, un grand anneau cyan pâle à liseré noir autour du joueur et le pistolet mitrailleur gris-vert.",
  },
  {
    id: 'v164-b',
    src: 'img/captures/v164-b.webp',
    title:
      "ESPÈCE v1.64 — 3-02 LES BRAISES (LA FOURNAISE) : L’ÉCUEIL DE FACE DANS L’ENCADREMENT DE LA PORTE « LES BRAISES », LES TROIS GRADINS À GAUCHE, SON GRAND ANNEAU BLEU-GRIS PÂLE AU PREMIER PLAN",
    legend:
      "Salle de 3-02 LES BRAISES (LA FOURNAISE), build v1.64.0, disposition L’AMPHITHÉÂTRE. Salle rouge de la Fournaise : murs de lave sombre à craquelures rouge-orange incandescentes, piliers et traverses presque noirs, plafond sombre à poutres rouges et néons jaune-orange, deux grands faisceaux de lumière pâle-chaude descendus du plafond, une fine arcade dorée tendue en travers de la salle et un double arc pâle au-dessus de la porte. Au fond, dans l’axe : une porte éclairée à cadre orange pâle vif, surmontée de l’enseigne « LES BRAISES » (capitales orange en blocs sur panneau presque noir, liserés pâles en haut et en bas) ; une ligne jaune-orange court au sol dans l’axe. À gauche, les trois gradins de L’AMPHITHÉÂTRE : trois marches brun-rouge de plus en plus hautes et de plus en plus courtes vers le fond, chacune à barre jaune-orange vif au nez ; plus à gauche, caisses et panneaux rouge sombre, néons rouge-orange, et au premier plan à gauche le couvert bas sombre à panneaux rouge-orange. À droite : piliers brun-rouge, grands panneaux plats orange vif et jaune pâle sur le mur, caisses brun-rouge, et un bloc bas sombre au premier plan. Au centre, dans l’encadrement de la porte : L’ÉCUEIL, de face ; la lumière rouge de la salle teinte sa pierre en rose-violet : tête rose à calotte claire et lumineuse au sommet, deux yeux rose pâle luisants, épaulières roses à pics sombres, une petite fente claire au torse au-dessus d’une barre claire plus large, torse violet-gris, socle gris plus sombre. Au premier plan : son grand anneau bleu-gris très pâle à liseré noir (le cercle de L’ÉCUEIL, rayon 3,0 m) qui entoure le joueur et remplit le bas de l’image ; à l’intérieur, le sol de lave rouge avec un anneau orange pâle près de la bordure et un disque rouge sombre au centre. Au premier plan à droite, le pistolet mitrailleur du joueur, rosé par la lumière. Ni HUD ni texte d’interface (hors l’enseigne). Capture prise en 1440×900.",
    alt: "Salle rouge de lave de 3-02 LES BRAISES en v1.64, disposition L’AMPHITHÉÂTRE : au centre, dans l’encadrement orange pâle de la porte sous l’enseigne LES BRAISES, L’ÉCUEIL de face, pierre teintée rose-violet par la lumière rouge, calotte claire lumineuse au sommet, deux yeux rose pâle, épaulières roses à pics sombres, fente et barre claires au torse ; à gauche, les trois gradins brun-rouge à barre jaune-orange vif et le couvert bas sombre ; à droite, panneaux orange vif et jaune pâle, caisses brun-rouge ; au premier plan, un grand anneau bleu-gris très pâle à liseré noir autour du joueur, sur le sol de lave rouge, et le pistolet mitrailleur rosé.",
  },
  {
    id: 'v163-a',
    src: 'img/captures/v163-a.webp',
    title: 'ESPÈCE v1.63 — 2-03 COFFRE-FORT 02 (LE COFFRE) : LE PIVOT DE FACE, SON ANNEAU MAGENTA À SES PIEDS ET LE GRAND CERCLE MAGENTA DE SON TÉLÉGRAPHE AU PREMIER PLAN',
    legend:
      'Salle de 2-03 COFFRE-FORT 02 (LE COFFRE), build v1.63.0, disposition BELVÉDÈRE SUR PILOTIS. Salle bleu-vert sombre : murs de panneaux métalliques à points clairs et rivets, plage turquoise sur le mur gauche, plafond sombre à traverses et néons (barres orange en haut, barre cyan au centre, fine arche claire), larges faisceaux de lumière pâle translucides en travers de la salle. Au fond, l’enseigne « COFFRE-FORT 02 » : panneau noir à bandes orange en haut et en bas, lettres cyan pâle, petite seconde ligne « NIVEAU 2-03 // TROIS SCEAUX » ; juste en dessous, un emblème dans un panneau bleu-vert à cadre cyan : anneau d’or, disque d’or central et deux traits pâles en diagonale. À gauche, un grand cube d’acier gris-vert à colonnes de rivets et couronnement clair (la tour du belvédère : 2,3 m de collision, 2,56 m de décor) ; derrière lui, caisses brunes à dessus orange et petit luminaire jaune ; à droite, barres bleues horizontales, grand panneau jaune vif, long liseré jaune pâle et, au premier plan, un bloc d’acier sombre (couvert) coupé par le bord droit. Au centre, LE PIVOT, de face à quelques mètres : croix voxel lavande-grise, socle et colonne à renforts, barre transversale violette à embouts magenta lumineux, tête claire à bandeau sombre et deux yeux magenta, petit luminaire magenta-blanc au sommet ; debout dans un anneau magenta 0xe060ff de 1,3 m à liseré sombre, sur un disque sombre. Au premier plan, le grand cercle magenta 0xe060ff à liseré sombre de son télégraphe (rayon en cours de croissance, jusqu’à 2,9 m), tracé autour du joueur et coupé par le bord bas ; un large anneau orange au sol passe à l’intérieur. Au sol, des débris rouges (cubes et éclats) éparpillés ; au premier plan à droite, le pistolet mitrailleur gris-vert du joueur (crosse claire à trous, chargeur). Ni HUD ni texte d’interface (hors l’enseigne). Capture prise en 1440×900.',
    alt: 'Salle bleu-vert sombre de 2-03 COFFRE-FORT 02 en v1.63, disposition BELVÉDÈRE SUR PILOTIS : au centre, sous l’enseigne COFFRE-FORT 02 à bandes orange et son emblème d’or, LE PIVOT, croix voxel lavande-grise à barre violette et embouts magenta, tête à deux yeux magenta et luminaire au sommet, debout dans un anneau magenta au sol ; au premier plan, un grand cercle magenta à liseré sombre autour du joueur et un large anneau orange au sol ; grand cube d’acier gris-vert à couronnement clair (tour du belvédère) à gauche, caisses brunes derrière, barres bleues, panneau jaune vif et liseré jaune pâle à droite, débris rouges au sol, pistolet mitrailleur du joueur au premier plan à droite.',
  },
  {
    id: 'v163-b',
    src: 'img/captures/v163-b.webp',
    title: 'ESPÈCE v1.63 — 1-08 LE VENTRE (LE PRÉLUDE) : L’ENTRAVE DE FACE, SA CHAÎNE VERTE TENDUE JUSQU’AU JOUEUR ET SON GRAND CERCLE VERT AU PREMIER PLAN',
    legend:
      'Salle de 1-08 LE VENTRE (LE PRÉLUDE), build v1.63.0, disposition BELVÉDÈRE SUR PILOTIS. Salle rouge-brun : murs de panneaux bruns à rivets, plafond sombre à traverses et néons orange, mince arche orange en travers du haut, plage cyan sur le mur gauche, petit luminaire jaune pâle ; à gauche, caisses brunes et jaunes empilées, un grand cube d’acier gris-vert à colonnes de rivets et bandes de danger jaune et noir à sa base (un couvert du belvédère), et, au premier plan à gauche, un tas vert-noir de débris sur le sol. À droite, un comptoir sombre à arête claire, un écran cyan lumineux, une étagère à barres orange, un grand engrenage décoratif orange en haut du mur, un montant sombre à luminaire jaune ; au sol, de petits cubes rouges. Au fond, la sortie : linteau orange, rangée de pointes ivoire pendantes, cadre sombre, panneau sombre à lettres claires en partie masquées et illisible. Au centre, L’ENTRAVE, de face à quelques mètres : casque voxel vert-noir à deux yeux verts lumineux et luminaire vert-blanc au sommet, épaules vert clair, torse vert à panneaux gris-vert, bras verts, main droite sombre, main gauche luisante verte ; un carré jaune vif juste derrière son épaule droite. De son torse part un trait vert très vif, cœur presque blanc, qui descend jusqu’au bord bas de l’image, vers le joueur. Au premier plan, le grand cercle vert 0x6aff9a à liseré sombre de la chaîne (2,6 m de rayon, autour du joueur, coupé par le bord bas) ; un large anneau orange au sol passe à l’extérieur. Un bloc sombre est coupé par le bord bas au centre-droit ; à droite, l’arme grise du joueur. Ni HUD ni texte d’interface (l’enseigne du fond est illisible). Capture prise en 1440×900.',
    alt: 'Salle rouge-brun de 1-08 LE VENTRE en v1.63, disposition BELVÉDÈRE SUR PILOTIS : au centre, L’ENTRAVE, voxel vert sombre à casque vert-noir, deux yeux verts lumineux et luminaire vert-blanc au sommet, épaules vert clair, main gauche luisante ; un trait vert très vif part de son torse et descend jusqu’au joueur ; au premier plan, un grand cercle vert à liseré sombre autour du joueur et un large anneau orange au sol ; grand cube d’acier gris-vert à bandes de danger au socle à gauche, tas vert-noir de débris au premier plan à gauche, caisses brunes et jaunes empilées, sortie au fond sous un linteau orange à rangée de pointes ivoire ; comptoir, écran cyan, engrenage orange et luminaire jaune à droite, cubes rouges au sol, arme grise du joueur au premier plan à droite.',
  },
  {
    id: 'v162-a',
    src: 'img/captures/v162-a.webp',
    title: 'GARDIEN v1.62 — 1-06 LES FOURCHES (LE PRÉLUDE) : LE FOURCHEUR DE FACE ET LES CERCLES ROUGES DE SON TÉLÉGRAPHE AU SOL',
    legend:
      'Salle de 1-06 LES FOURCHES (LE PRÉLUDE), build v1.62.0. Salle rouge sombre : murs de panneaux rouges à lignes de rivets et points clairs ; en haut à gauche, un grand engrenage orange à anneau et moyeu sombre ; sur le mur gauche, une petite lampe carrée jaune pâle, un rang de bandeaux rouge-orange et, sur un socle sombre, un bloc rouge vif lumineux ; à droite, piliers de briques rouges, bandeaux rouges et plateforme de briques au sol ; au centre gauche, des caisses sombres vert-noir, dont l’une à dessus orange lumineux et une autre à deux petits feux verts ; plafond et mur du fond sombres à points de rivets ; sol de grandes plaques rouge-brun à taches sombres. Au centre, LE FOURCHEUR, de face, à quelques mètres : robot voxel rouge-pourpre (teinte de corps 1,85 ; 0,55 ; 0,62), tête rouge sombre à deux yeux orange lumineux et deux montants sur le dessus, carré orange lumineux au torse, bande orange à la taille, bras et jambes rouge-pourpre, pieds orange, debout sur un socle sombre. À ses pieds et autour de lui, les cercles rouges 0xff5a6a à liseré sombre de son télégraphe FOURCHE, au sol : un anneau autour de son socle (caché en partie par lui), un anneau près des caisses vertes à sa gauche, une grande ellipse au premier plan à gauche et un grand anneau au premier plan à droite, coupé par le bord de l’image. Au premier plan, une grande dalle jaune-orange très claire qui masque le bas de l’image, et, à droite, le revolver gris du joueur. Ni HUD ni texte d’interface. Capture prise en 1440×900.',
    alt: 'Salle rouge sombre de 1-06 LES FOURCHES en v1.62 : au centre, LE FOURCHEUR, robot voxel rouge-pourpre à carré orange lumineux au torse et deux yeux orange, de face, debout sur un socle sombre ; autour de lui, les cercles rouges à liseré sombre de son télégraphe au sol, dont une grande ellipse au premier plan à gauche et un grand anneau au premier plan à droite ; engrenage orange, bloc rouge lumineux et petite lampe jaune pâle au mur gauche, caisses vert-noir à gauche, piliers de briques rouges à droite, grande dalle jaune-orange et revolver du joueur au premier plan.',
  },
  {
    id: 'v162-b',
    src: 'img/captures/v162-b.webp',
    title: 'DANGER v1.62 — 5-07 LE TRÔNE VIDE (LE PANTHÉON) : LA DALLE À POINTES ACTIVE, SES NEUF PIQUETS DE FER DANS LEUR ANNEAU ROUGE',
    legend:
      'Salle de 5-07 LE TRÔNE VIDE (LE PANTHÉON), build v1.62.0. Salle claire et dorée : colonnes et garde-corps ivoire, murs de fond à panneaux bleu nuit à points clairs, grand engrenage décoratif doré à moyeu sombre en haut à droite, un grand anneau jaune suspendu au plafond, bandeaux et rambardes dorés, un écran cyan lumineux sur un comptoir à droite, un escalier à gauche, sol de grandes plaques beige-olive ; au fond, la porte de sortie claire à cadre jaune sous un panneau sombre à cadre jaune portant « LE TRÔNE VIDE » en lettres claires (blanc-jaune), en partie masqué par l’anneau suspendu, avec une seconde ligne de petit texte clair illisible. Au centre, la DALLE À POINTES en état actif : neuf piquets de fer sombres à pointe claire (cônes, grille 3 × 3) sortis dans un anneau rouge vif 0xff4a5a posé sur le sol ; petits cubes rouges éparpillés autour et un tas sombre derrière les piquets. Au premier plan à droite, un bloc rouge sombre et le revolver gris à lignes cyan du joueur. Ni HUD ni texte d’interface (hors l’enseigne). Capture prise en 1440×900.',
    alt: 'Salle claire et dorée de 5-07 LE TRÔNE VIDE en v1.62 : au centre, la dalle à pointes active, neuf piquets de fer sombres à pointe claire dans un anneau rouge vif au sol, petits cubes rouges autour ; colonnes et garde-corps ivoire, murs à panneaux bleu nuit à points clairs, engrenage doré en haut à droite, écran cyan, porte de sortie sous le panneau LE TRÔNE VIDE en lettres claires et le grand anneau jaune suspendu, bloc rouge sombre et revolver du joueur au premier plan.',
  },
  {
    id: 'v161-a',
    src: 'img/captures/v161-a.webp',
    title: 'ESPÈCE v1.61 — 7-02 LES PASSAGES (LA PORTE DE CUIVRE) : LE PHARE DE FACE, SA LENTILLE CYAN ET LES CERCLES DE SON TÉLÉGRAPHE AU SOL',
    legend:
      'Couloir de 7-02 LES PASSAGES (LA PORTE DE CUIVRE), build v1.61.0. Murs de panneaux de métal vert-de-gris sombre, couverts de petits points clairs et de rivets ; grande plage éclairée en cyan pâle sur le mur de gauche, lueur vert-cyan sur le mur de droite ; plafond sombre ; sol de grandes plaques vert-de-gris à lignes de rivets, liserés jaune-orangé le long des murs. Au fond, la chambre rouge-orange : cadre rouge vif, grille de lampes orange au plafond, anneau de lampe orange au centre du plafond, tuyaux lumineux orange suspendus à droite, machines et consoles sur les flancs, bouffées de fumée pâle près du sol ; au-dessus de la sortie, un panneau SOMBRE à bord clair et à deux lignes de texte clair illisible. Au centre de la chambre, LE PHARE, de face, à quelques mètres : pieds, jambes et corps rouge-orange (éclairés par la salle), grand panneau carré cyan-blanc lumineux (sa lentille) dans un cadre orange à sa tête, deux ailettes verticales claires de part et d’autre et deux petits feux cyan au-dessus ; il est debout sur un anneau jaune pâle au sol et sur un disque rouge-orange de la chambre, ombre sombre sous ses pieds. Au sol devant le joueur : un disque rouge-orange vif cerclé de sombre, sur lequel est posé un anneau cyan vif, et, tout autour de l’emplacement du joueur au premier plan, un grand anneau cyan vif coupé par le bord bas de l’image (les cinq cercles du télégraphe de LE PHARE s’échelonnent sur l’axe de 2,5 à 14,5 m de lui ; les autres sont derrière le joueur). Arme du joueur (revolver gris-vert) au premier plan à droite. Ni HUD ni texte d’interface (sauf l’enseigne illisible). Capture prise en 1440×900.',
    alt: 'Couloir vert-de-gris sombre de 7-02 LES PASSAGES en v1.61 : au fond, dans la chambre rouge-orange éclairée de lampes et de tuyaux orange, LE PHARE, de face, corps rouge-orange et grand panneau carré cyan-blanc lumineux (sa lentille) dans un cadre orange, ailettes verticales claires de part et d’autre, debout sur un anneau jaune pâle et un disque rouge-orange ; au-dessus de lui, un panneau sombre à bord clair et texte clair illisible ; au sol devant le joueur, un disque rouge-orange vif portant un anneau cyan vif et, au premier plan, un grand anneau cyan vif autour du joueur ; sol vert-de-gris à liserés jaune-orangé, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v161-b',
    src: 'img/captures/v161-b.webp',
    title: 'SALLE v1.61 — 3-05 LA COULÉE (LA FOURNAISE) : LA 29e DISPOSITION REMPARTS CROISÉS, SES DEUX REMPARTS, SON MUR CENTRAL ET SES DEUX COUVERTS',
    legend:
      'Salle de 3-05 LA COULÉE (LA FOURNAISE), build v1.61.0, disposition REMPARTS CROISÉS. Murs rouge sombre couverts de veines rouge-orange lumineuses, plafond sombre à poutres et néons jaune-vert, grand anneau jaune-vert suspendu au plafond (coupé par le bord haut) et longue barre jaune-vert en travers du haut de l’image ; sol rouge sombre à veines orange et lignes jaune-vert. Au premier plan, deux couverts bas sombres (1,8 m de côté, 0,95 m de haut) à bandeau jaune-vert sur le dessus, à gauche et à droite de l’axe ; le couvert gauche porte des bandes d’avertissement jaune et noir à sa base ; entre eux, un anneau gris pâle au sol (coupé par le bord bas) et un second anneau pâle derrière le couvert de droite. Au fond, dans l’axe, le mur haut central (4,2 m de large, 2,4 m de haut) fait écran devant la sortie : panneau sombre portant l’enseigne « LA COULÉE » en lettres claires, et, juste en dessous, la porte éclairée jaune-vert dont le mur masque le bas. À droite, le rempart haut (1,60 m) et ses trois degrés sombres qui descendent vers le premier plan ; à gauche, le rempart bas (0,95 m) apparaît comme une plateforme sombre surélevée, ses deux degrés masqués par le couvert gauche ; lampe carrée rouge et jaune sur le mur de droite ; petit cube clair à visage sombre sur une table à gauche. Arme du joueur (revolver sombre) au premier plan à droite. Ni HUD ni texte d’interface (hors l’enseigne « LA COULÉE »). Capture prise en 1440×900.',
    alt: 'Salle rouge sombre de 3-05 LA COULÉE en v1.61, disposition REMPARTS CROISÉS : au premier plan, deux couverts bas sombres à bandeau jaune-vert de part et d’autre de l’axe, le gauche à bandes d’avertissement jaune et noir ; au fond, le mur haut central sous l’enseigne « LA COULÉE » en lettres claires, avec la porte éclairée jaune-vert juste en dessous ; à droite, le rempart haut de 1,60 m et ses trois degrés ; à gauche, le rempart bas de 0,95 m ; murs à veines rouge-orange, plafond à néons jaune-vert et anneau jaune-vert suspendu, sol à veines orange, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v160-a',
    src: 'img/captures/v160-a.webp',
    title: 'ESPÈCE v1.60 — 4-02 LES FOSSES (L’ABÎME) : LE MORTIER DANS SA SALLE ET L’ARC AMBRE DE SON TÉLÉGRAPHE AU PREMIER PLAN',
    legend:
      'Salle de 4-02 LES FOSSES (L’ABÎME), build v1.60.0. Couloir bleu nuit : murs de panneaux sombres couverts de petits points bleus alignés en colonnes, grandes zones éclairées en cyan sur les deux murs (la plus vive à droite), liserés violets au bord du sol, sol de dalles bleu sombre à reflets cyan et violets, plafond sombre. Devant le joueur, un disque rouge vif cerclé de sombre posé dans le sol ; au premier plan, tout en bas, un large arc jaune d’or à liseré noir : le cercle du télégraphe de LE MORTIER, tracé autour de l’emplacement du joueur (son centre est sous le bord bas de l’image). Au fond, la chambre : arche rouge sombre, bande lumineuse magenta sur son linteau, deux piliers bleu nuit à pointe cyan, tuyaux néon blancs et lampe blanche ronde au plafond, panneau sombre à cadre blanc et texte blanc illisible. Dans la chambre rouge et rose, LE MORTIER : large socle magenta sombre, caisse violette à panneau violet clair, long fût violet qui monte derrière elle et se termine par une bouche pâle, deux points clairs aux coins de la caisse ; deux arcs rose néon sur les parois ; petite cage jaune à barreaux à gauche ; losange jaune sur le pilier de droite ; panneau noir à bord rose sur le mur de droite, coupé par le bord de l’image ; arme du joueur (revolver bleu-gris) au premier plan à droite. Ni HUD ni texte d’interface (sauf le panneau illisible de la salle). Capture prise en 1440×900.',
    alt: 'Salle bleu nuit de 4-02 LES FOSSES en v1.60 : au fond, dans une chambre rouge et magenta sous une arche rouge à bande magenta, LE MORTIER, voxel violet à large socle sombre, caisse violette et long fût violet à bouche pâle ; au premier plan, un large arc jaune d’or à liseré noir autour du joueur (son télégraphe) et un disque rouge vif au sol ; murs de panneaux à points bleus éclairés en cyan, liserés violets, losange jaune à droite, panneau noir à bord rose, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v160-b',
    src: 'img/captures/v160-b.webp',
    title: 'ESPÈCE v1.60 — 5-02 LES COLONNES (LE PANTHÉON) : LE CHANTRE, SON CERCLE DORÉ AU SOL ET LES ALLIÉS PROCHES',
    legend:
      'Salle de 5-02 LES COLONNES (LE PANTHÉON), build v1.60.0. Couloir à murs de panneaux presque noirs (bleu nuit à gauche, olive sombre à droite) couverts de petits points dorés en colonnes, haut du mur gauche éclairé en bleu, plafond brun sombre, liserés jaunes au bord du sol, sol sombre à longue traînée de reflet doré. Au fond, la chambre : arche rouge sombre, bande lumineuse jaune sur son linteau, piliers bleu nuit pointés de doré avec deux lampes pâles aux coins ; à l’intérieur, anneaux néon dorés au plafond, panneau à grille dorée à gauche, lampe claire, panneau sombre à cadre doré et texte doré illisible, et une grande flamme dorée éclatante. LE CHANTRE se tient au centre, sous cette flamme (le halo et la flamme de son bras levé, grossis par le halo lumineux) : robe ivoire évasée, haut du corps sombre, épaules dorées ; devant lui, une coupe de marbre crème sur piédestal à trois raies blanches. À gauche, un robot voxel ivoire à panneau doré et cœur clair lumineux au torse, une caisse basse rouge-brun et une caisse ivoire ; à droite, un boîtier ivoire à marques rouges « X XX » sous une petite plaque jaune, un ennemi voxel ivoire à deux yeux carrés noirs coupé par le bord droit et une colonne rouge sombre. Au sol : un grand anneau jaune doré à liseré sombre autour de la chambre (le cercle du chant, rayon déjà large) et un petit anneau doré à liseré sombre à droite, autour de la base d’un ennemi ; un disque rouge vif cerclé de sombre devant le joueur. Panneau noir à lettres dorées coupé au bord droit ; arme du joueur au premier plan à droite. Ni HUD ni texte d’interface (hors panneaux illisibles). Capture prise en 1440×900.',
    alt: 'Salle rouge et or de 5-02 LES COLONNES en v1.60 : au centre de la chambre, LE CHANTRE, robe ivoire, épaules dorées, sous une grande flamme dorée éclatante, derrière une coupe de marbre crème ; à gauche, un robot voxel ivoire à panneau doré et cœur clair, une caisse ivoire ; à droite, un boîtier ivoire à marques rouges et un ennemi ivoire à deux yeux carrés noirs ; au sol, un grand anneau jaune doré à liseré sombre autour de la chambre et un petit anneau doré à droite ; couloir sombre à points et liserés dorés, arche rouge à bande jaune au fond, disque rouge vif au sol, panneau noir à lettres dorées au bord droit, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v159-a',
    src: 'img/captures/v159-a.webp',
    title: 'ESPÈCE v1.59 — 3-03 LE CREUSET (LA FOURNAISE) : LE BOUTOIR DE FACE ET LE COULOIR DE CERCLES ROUGES DE SON TÉLÉGRAPHE',
    legend:
      'Salle de 3-03 LE CREUSET (LA FOURNAISE), build v1.59.0 : LE BOUTOIR de face au centre, robot voxel brun cuivre et rouille, torse carré à carré orange lumineux cerclé de sombre, tête à large front clair et deux lampes orange, bras rectangulaires à poings sombres ; deux volutes de vapeur blanche montent à ses flancs. De lui jusqu’au joueur, une file de grands cercles rouges à liseré noir (le couloir de son télégraphe) et une ligne jaune au sol dans l’axe ; deux cercles rouges sont visibles, un au premier plan autour du joueur, un autre plus loin vers LE BOUTOIR. Murs rouge sombre couverts de veines rouge-orange, plafond sombre barré de poutres et de néons orange, un grand anneau jaune suspendu au plafond (coupé par le bord haut de l’image) et de petites particules pâles, panneau rouge sur le mur de droite, porte à cadre sombre laissant voir une grille jaune-vert au fond, surmontée d’un panneau rouge à marques blanches, blocs et plateaux sombres sur les deux flancs, à gauche un bloc noir à barre jaune terminée par un cube jaune, sol veiné orange, arme du joueur au premier plan à droite. Ni HUD ni texte d’interface à l’écran. Capture prise en 1440×900.',
    alt: 'Salle rouge sombre de 3-03 LE CREUSET en v1.59 : au centre, LE BOUTOIR, robot voxel brun cuivre et rouille à carré orange lumineux au torse et deux lampes orange sur la tête, fait face au joueur ; de lui jusqu’au joueur, des grands cercles rouges à liseré noir au sol traversés par une ligne jaune ; murs à veines rouge-orange, plafond sombre à poutres et néons orange avec un grand anneau jaune, panneau rouge à droite, porte à cadre sombre et grille jaune-vert au fond, blocs sombres sur les flancs, bloc noir à barre et cube jaunes à gauche, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v159-b',
    src: 'img/captures/v159-b.webp',
    title: 'ESPÈCE v1.59 — 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE) : LA RONDE ET LE GRAND CERCLE VIOLET DE SON TROISIÈME BATTEMENT AU PREMIER PLAN',
    legend:
      'Salle de 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), build v1.59.0 : LA RONDE au centre-gauche, automate voxel violet à jupe et torse sombres, épaules lilas, tête violet sombre surmontée d’une cloche lilas, un cône de lumière pâle derrière elle ; au premier plan, un grand anneau rose pâle à liseré noir entoure l’emplacement du joueur ; un anneau orange se voit au sol devant le joueur, entre elle et lui. Rouages turquoise sur les murs de gauche et de droite, toit vitré turquoise pâle à gauche, plafond orange traversé de poutres sombres et de néons turquoise à droite, écran turquoise à droite, porte à cadre jaune et panneau noir à marques blanches au fond, bande lumineuse jaune au-dessus de la porte, caisse brun-rouille à gauche, socles noirs à liseré jaune et au chant cyan, tapis rouge devant la porte, sol de grandes dalles gris-vert, arme du joueur au premier plan à droite. Ni HUD ni texte d’interface à l’écran. Capture prise en 1440×900.',
    alt: 'Salle turquoise et cuivre de 6-02 LES GRANDS ROUAGES en v1.59 : au centre-gauche, LA RONDE, automate voxel violet à épaules et cloche lilas ; au premier plan, un grand anneau rose pâle à liseré noir autour du joueur et un anneau orange au sol devant lui ; rouages turquoise aux murs, toit vitré turquoise pâle à gauche, plafond orange à poutres à droite, écran turquoise, porte à cadre jaune au fond, caisse brun-rouille à gauche, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v158-a',
    src: 'img/captures/v158-a.webp',
    title: 'ESPÈCE v1.58 — 7-02 LES PASSAGES (LA PORTE DE CUIVRE) : L’ENRAYEUR DE FACE ET L’ARC DE SON CERCLE BLEU AU PREMIER PLAN',
    legend:
      'Salle de 7-02 LES PASSAGES (LA PORTE DE CUIVRE), build v1.58.0 : L’ENRAYEUR de face au centre, petit robot voxel cuivre et orange, carré cyan lumineux au torse, deux yeux bleus et une lampe bleue au-dessus de la tête, un éclat cyan à sa main gauche. Au premier plan, l’arc du grand cercle bleu clair à liseré sombre de son télégraphe (0x6ab8ff, de 2,0 à 3,0 m de rayon) passe devant le joueur. À gauche, un grand bloc noir riveté à bande jaune au pied et des caisses cuivre ; engrenage cuivre en haut à gauche, porte rouge sombre surmontée d’une barre orange au fond, anneau orange au sol à droite, murs de plaques vert-de-gris, sol brun, arme du joueur au premier plan à droite. Ni HUD ni texte d’interface à l’écran. Capture prise en 1440×900.',
    alt: 'Salle sombre de 7-02 LES PASSAGES en v1.58 : au centre, L’ENRAYEUR, petit robot voxel cuivre et orange à carré cyan au torse et yeux bleus, fait face au joueur ; au premier plan, l’arc d’un grand cercle bleu clair à liseré sombre devant le joueur ; bloc noir à bande jaune et caisses à gauche, engrenage cuivre en haut à gauche, porte rouge sombre au fond, anneau orange au sol à droite, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v158-b',
    src: 'img/captures/v158-b.webp',
    title: 'SALLE v1.58 — 4-06 SANS FOND (L’ABÎME) : LA 27e DISPOSITION ESTRADE DES NOYÉS, DEUX PILIERS À CHAPEAU TURQUOISE ET DEUX DEGRÉS',
    legend:
      'Salle de 4-06 SANS FOND (L’ABÎME), build v1.58.0, disposition ESTRADE DES NOYÉS : au centre, une estrade sombre surélevée, atteinte par des degrés aux nez soulignés de barres turquoise ; deux piliers sombres carrés à chapeau turquoise se dressent sur l’estrade. Derrière, une porte à cadre magenta avec panneau magenta, un losange jaune pâle en suspension et un panneau clair à texte blanc au-dessus. À gauche, un cylindre jaune-orange lumineux et un bloc sombre à liseré cyan ; à droite, un écran cyan et une caisse brune. Murs bleu nuit étoilés, néons turquoise, violet et magenta, faisceau violet depuis le plafond, engrenage cyan en haut à gauche, anneau violet au sol au premier plan, tache magenta au sol à gauche, arme du joueur au premier plan à droite. Ni HUD ni texte d’interface à l’écran. Capture prise en 1440×900.',
    alt: 'Salle sombre bleu nuit de 4-06 SANS FOND en v1.58 : au centre, l’estrade sombre de la disposition ESTRADE DES NOYÉS, deux piliers carrés à chapeau turquoise, degrés à nez turquoise devant ; porte à cadre magenta et losange jaune pâle au fond ; cylindre jaune-orange lumineux à gauche, écran cyan à droite ; engrenage cyan en haut à gauche, faisceau violet, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v157-a',
    src: 'img/captures/v157-a.webp',
    title: 'GARDIEN v1.57 — 3-04 SOUFFLET 03 (LA FOURNAISE, NUIT DE BRAISES ÉTOUFFÉES) : LE TAMBOUR DE FACE ET LES DEUX ANNEAUX AU SOL',
    legend:
      'Salle de 3-04 SOUFFLET 03 (LA FOURNAISE), build v1.57.0 : LE TAMBOUR, grand robot voxel ambre (panneaux plus clairs sur le torse, les épaules et les jambes, deux yeux pâles), fait face au joueur au centre de l’image. Au sol, deux anneaux jaune vif : l’un autour de ses pieds, l’autre, plus grand, au premier plan autour de l’emplacement du joueur. Murs rouge sombre couverts de veines rouge-orange, sol de braises avec traînées et étincelles, porte sombre derrière le gardien avec une lampe rouge et de petits rectangles blancs, structure noire à bande jaune à gauche, arme du joueur au premier plan à droite. Ni HUD ni texte à l’écran. Capture prise en 1440×900.',
    alt: 'Salle rouge sombre de 3-04 SOUFFLET 03 en v1.57 : au centre, LE TAMBOUR, grand robot voxel ambre, fait face au joueur ; un anneau jaune vif entoure ses pieds et un second, plus grand, entoure le joueur au premier plan ; murs à veines rouge-orange, sol de braises, arme du joueur au premier plan à droite.',
  },
  {
    id: 'v157-b',
    src: 'img/captures/v157-b.webp',
    title: 'SALLE v1.57 — 3-04 SOUFFLET 03 (LA FOURNAISE) : LE TAMBOUR DE PRÈS ET LA HERSE FERMÉE AU FOND',
    legend:
      'Salle de 3-04 SOUFFLET 03 (LA FOURNAISE), build v1.57.0 : LE TAMBOUR vu de tout près sur la gauche (torse et jambes ambre à panneaux clairs, deux yeux pâles, un éclat bleu derrière lui) ; au fond, la herse fermée : une grande plaque d’acier sombre et rivetée, avec un reflet clair au centre ; au sol devant le joueur, un anneau sombre ; sol de braises rouge-orange, mur de droite éclairé de veines et d’étincelles jaunes, plafond noir barré d’une bande jaune, arme du joueur au premier plan à droite. Ni HUD ni texte à l’écran. Capture prise en 1440×900.',
    alt: 'Salle rouge sombre de 3-04 SOUFFLET 03 en v1.57 : LE TAMBOUR, robot voxel ambre, vu de près à gauche ; au fond, la plaque d’acier sombre et rivetée de la herse fermée avec un reflet clair au centre ; anneau sombre au sol devant le joueur ; sol de braises et arme du joueur au premier plan à droite.',
  },
  {
    id: 'v156-a',
    src: 'img/captures/v156-a.webp',
    title: 'TRAME v1.56 — 6-06 LE CARILLON (LA MACHINE-MONDE, CŒUR DE CUIVRE), HAUTE : RENDU INCHANGÉ APRÈS LE GEL DES MATRICES STATIQUES',
    legend:
      'Salle de 6-06 LE CARILLON dans LA MACHINE-MONDE, build v1.56.0, qualité HAUTE : colonnes sombres à dalles turquoise, néons turquoise et orange au plafond, deux anneaux turquoise tracés au sol de part et d’autre, bandes jaunes et noires au sol, ennemis voxel bleus devant, losanges jaunes en suspension, socles et caisses au fond, cônes lumineux orange au premier plan à gauche, arme du joueur au premier plan à droite. Vue prise dans le canvas de jeu (g.captureFrame()).',
    alt: 'Salle de 6-06 LE CARILLON en v1.56 : colonnes sombres à dalles turquoise, néons turquoise et orange au plafond, deux anneaux turquoise au sol, bandes jaunes et noires, ennemis voxel bleus devant, losanges jaunes en suspension, cônes lumineux orange au premier plan à gauche et l’arme du joueur au premier plan à droite.',
  },
  {
    id: 'v156-b',
    src: 'img/captures/v156-b.webp',
    title: 'TRAME v1.56 — 5-03 LE CHŒUR DE MARBRE (LE PANTHÉON, AURORE D’IVOIRE), HAUTE : TERRASSES DE MARBRE ET LE PESE-OR, RENDU INCHANGÉ',
    legend:
      'Salle de 5-03 LE CHŒUR DE MARBRE dans LE PANTHÉON, build v1.56.0, qualité HAUTE, disposition TERRASSES DE MARBRE : au premier plan, une balance voxel jaune ; derrière, un socle de marbre blanc lumineux portant l’enseigne LE CHŒUR DE MARBRE et une grande machine voxel grise à œil rouge ; un ennemi voxel rose à gauche et un voxel turquoise à droite ; terrasses et balustrades de marbre clair des deux côtés, colonnes dorées, vitraux colorés à droite, mur bleu sombre à gauche, plafond à arches dorées ; arme du joueur au premier plan à droite. Vue prise dans le canvas de jeu (g.captureFrame()).',
    alt: 'Salle de 5-03 LE CHŒUR DE MARBRE en v1.56 : au premier plan une balance voxel jaune, derrière un socle de marbre blanc lumineux portant l’enseigne LE CHŒUR DE MARBRE et une grande machine voxel grise à œil rouge, un ennemi voxel rose à gauche et un voxel turquoise à droite, des terrasses et balustrades de marbre clair, des colonnes dorées, des vitraux colorés, un plafond à arches dorées et l’arme du joueur au premier plan à droite.',
  },
  {
    id: 'v155-a',
    src: 'img/captures/v155-a.webp',
    title: 'ESPÈCES v1.55 — 5-03 LE CHŒUR DE MARBRE (LE PANTHÉON, AURORE D’IVOIRE) : LE PESE-OR, TERRASSES DE MARBRE ET LES DEUX CERCLES JAUNE-VERT',
    legend:
      'Salle de 5-03 LE CHŒUR DE MARBRE dans LE PANTHÉON, build v1.55.0, ambiance AURORE D’IVOIRE, disposition TERRASSES DE MARBRE : LE PESE-OR (balance voxel dorée, au centre, devant l’enseigne LE CHŒUR DE MARBRE) en plein armement. Au sol, le grand cercle jaune-vert (0xf4ff4a), doublé de son liseré sombre, entoure le joueur au premier plan ; un petit cercle jaune-vert marque le point verrouillé, plus loin devant lui. Deux terrasses de marbre à trois degrés et deux balustrades blanches encadrent la nef, liserés d’or sur le nez des marches. Arme du joueur au premier plan. Vue prise dans le canvas de jeu (g.captureFrame()).',
    alt: 'Salle dorée de 5-03 LE CHŒUR DE MARBRE en v1.55 : au centre, devant l’enseigne du fond, une balance voxel dorée sur son socle ; au sol, un grand anneau jaune-vert bordé de sombre entoure le joueur au premier plan et un petit anneau jaune-vert est tracé plus loin devant lui ; de part et d’autre, deux terrasses de marbre à degrés et deux balustrades blanches ; le revolver du joueur au premier plan.',
  },
  {
    id: 'v155-b',
    src: 'img/captures/v155-b.webp',
    title: 'ESPÈCES v1.55 — 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE, CŒUR DE CUIVRE) : LA SOUPAPE ET LES DEUX CERCLES MAGENTA',
    legend:
      'Salle de 6-02 LES GRANDS ROUAGES dans LA MACHINE-MONDE, build v1.55.0, ambiance CŒUR DE CUIVRE, disposition TRÉMIE : LA SOUPAPE (voxel gris à œil magenta, au centre, sur le bloc central surélevé devant l’enseigne LES GRANDS ROUAGES) en plein armement. Au sol, devant le joueur resté en dehors, un grand cercle magenta (0xff3ad0) et un petit cercle magenta concentrique (la buse), chacun doublé de son liseré sombre. Deux plateformes basses encadrent la salle, bandeaux turquoise au plafond, arme du joueur au premier plan. Vue prise dans le canvas de jeu (g.captureFrame()).',
    alt: 'Salle de 6-02 LES GRANDS ROUAGES en v1.55 : au centre, sur le bloc central surélevé, un ennemi voxel gris à œil magenta ; au sol devant le joueur, un grand anneau magenta bordé de sombre et un petit anneau magenta concentrique ; deux plateformes basses de part et d’autre, l’enseigne LES GRANDS ROUAGES au fond, le revolver du joueur au premier plan.',
  },
  {
    id: 'v154-a',
    src: 'img/captures/v154-a.webp',
    title: 'ESPÈCES v1.54 — 2-03 COFFRE-FORT 02 (LE COFFRE, HEURE BLEUE) : LE MIROIR ET LA FILE DE CERCLES DORÉS',
    legend:
      'Salle de 2-03 COFFRE-FORT 02 dans LE COFFRE, build v1.54.0, ambiance HEURE BLEUE : LE MIROIR (petit voxel de laiton, au fond, au centre) en plein armement ; au sol, une file de cercles dorés (0xffd870) part de ses pieds vers le joueur, du plus petit près de lui au plus grand au premier plan. Tapis rouge au centre, caisses éclairées d’orange à droite, tableau orange au mur du fond, arme du joueur au premier plan. Vue prise dans le canvas de jeu.',
    alt: 'Salle bleu sombre de 2-03 COFFRE-FORT 02 en v1.54 : un petit ennemi voxel de laiton au fond au centre, une file de cercles dorés tracés au sol entre lui et le joueur, un tapis rouge, des caisses éclairées d’orange à droite, l’arme du joueur au premier plan.',
  },
  {
    id: 'v154-b',
    src: 'img/captures/v154-b.webp',
    title: 'ESPÈCES v1.54 — 3-02 LES BRAISES (LA FOURNAISE, CŒUR DE BRAISE) : LA LOUPE ET L’ARC ORANGE AU SOL',
    legend:
      'Salle de 3-02 LES BRAISES dans LA FOURNAISE, build v1.54.0, ambiance CŒUR DE BRAISE : LA LOUPE (petit voxel orange, au centre, devant la porte du fond) en plein armement ; au sol, l’arc orange du grand cercle tracé autour du joueur passe au premier plan. Parois à veines de braise, caisses sombres à gauche et à droite, lueurs jaunes près de la porte, arme du joueur au premier plan. Vue prise dans le canvas de jeu.',
    alt: 'Salle rouge et orange à veines de braise de 3-02 LES BRAISES en v1.54 : un petit ennemi voxel orange au centre devant une porte rouge, un grand arc orange tracé au sol au premier plan, des caisses sombres de part et d’autre, l’arme du joueur au premier plan.',
  },
  {
    id: 'v153-a',
    src: 'img/captures/v153-a.webp',
    title: 'ESPÈCES v1.53 — 6-02 LES GRANDS ROUAGES : LE BALAYEUR ET SON TÉLÉGRAPHE DE RIDEAU DE COURANT SOUS CŒUR DE CUIVRE',
    legend:
      'Salle de 6-02 (LES GRANDS ROUAGES) dans LA MACHINE-MONDE, build v1.53.0, ambiance CŒUR DE CUIVRE (index 5) : LE BALAYEUR (voxel turquoise, au centre, sa barre de vie au-dessus de lui) en plein télégraphe. Au sol, les six cercles turquoise (0x7af0e0) de 1,3 m de rayon sont alignés sur une ligne perpendiculaire à son axe, à ± 1,6, ± 4,8 et ± 8 m ; ceux des extrémités sont coupés par le bord de l’image. Deux grands engrenages dorés aux murs, néons turquoise au plafond, le revolver du joueur au premier plan. Vue prise dans le canvas de jeu (g.captureFrame()).',
    alt: 'Salle dorée de 6-02 LES GRANDS ROUAGES en v1.53 : un ennemi voxel turquoise debout au centre devant des engrenages, des cercles turquoise tracés au sol de part et d’autre de lui, le revolver du joueur au premier plan.',
  },
  {
    id: 'v153-b',
    src: 'img/captures/v153-b.webp',
    title: 'ESPÈCES v1.53 — 7-04 LE PONT DE LAMES : LA CLOISON ET SA CLOISON DE CUIVRE SOUS SEUIL DE CUIVRE',
    legend:
      'Salle de 7-04 (LE PONT DE LAMES) dans LA PORTE DE CUIVRE, build v1.53.0, ambiance SEUIL DE CUIVRE (index 6) : LA CLOISON (voxel cuivre, au centre) et sa cloison de cuivre dressée (2,6 m de large, 1,9 m de haut, 0,3 m d’épaisseur, à droite). Au sol, devant la cloison, le cercle cuivre (0xffb050) de 1,4 m de rayon marque le point de pose. Poutres et liserés cuivrés, lueurs vertes et turquoise de la salle, le revolver du joueur au premier plan. Vue prise dans le canvas de jeu (g.captureFrame()).',
    alt: 'Salle de 7-04 LE PONT DE LAMES en v1.53 : un ennemi voxel cuivre au centre, un grand mur de cuivre bas à droite avec un cercle cuivre au sol devant lui, le revolver du joueur au premier plan.',
  },
  {
    id: 'v152-sonneur',
    src: 'img/captures/v152-sonneur.webp',
    title: 'GARDIEN DE SALLE v1.52 — 4-04 LES CLOCHES : LE SONNEUR ET LE TÉLÉGRAPHE DU GLAS SOUS NÉANT VIOLET',
    legend:
      'Salle de 4-04 (LES CLOCHES) dans L’ABÎME, build v1.52.0, ambiance NÉANT VIOLET (index 3) : LE SONNEUR (modèle de salle violet, à gauche) en plein télégraphe du GLAS. Au sol, les grands cercles violets sont les zones de 3,4 m sous les cloches de laiton suspendues au plafond par une chaîne : le cercle grandit pendant les 1,1 s d’armement, puis chaque cloche sonne (14 dégâts et recul à moins de 3,4 m d’une cloche). Un TISSERAND du niveau se tient au centre de l’image. Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle violette de 4-04 LES CLOCHES en v1.52 : un grand gardien voxel violet à gauche, des cloches de laiton suspendues au plafond, de grands cercles violets tracés au sol, un ennemi plus petit au centre, le joueur et son revolver au premier plan.',
  },
  {
    id: 'v152-sonneur-recover',
    src: 'img/captures/v152-sonneur-recover.webp',
    title: 'GARDIEN DE SALLE v1.52 — 4-04 LES CLOCHES : LA RÉCUPÉRATION DU SONNEUR (1,5 s, DÉGÂTS ×1,5)',
    legend:
      'Salle de 4-04 (LES CLOCHES) dans L’ABÎME, build v1.52.0, ambiance NÉANT VIOLET (index 3) : LE SONNEUR pendant sa récupération de 1,5 s après le GLAS — il ne bouge plus, un anneau doré grandit à ses pieds (1,5 m à 2,5 m) et tous les dégâts reçus sont multipliés par 1,5. Les cloches de laiton de l’arène pendent au plafond ; un TISSERAND du niveau se tient à côté de lui. Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle violette de 4-04 en v1.52 : le gardien voxel violet debout dans l’arène avec un anneau doré au sol autour de ses pieds, cloches de laiton suspendues au-dessus, un ennemi plus petit à sa droite, le joueur et son revolver au premier plan.',
  },
  {
    id: 'v151-fosses',
    src: 'img/captures/v151-fosses.webp',
    title: 'ESPÈCES v1.51 — 4-02 LES FOSSES : LE RÉPÉTEUR ET L’ACCUMULATEUR EN PLEIN TÉLÉGRAPHE SOUS NÉANT VIOLET',
    legend:
      'Salle de 4-02 (LES FOSSES) dans L’ABÎME, build v1.51.0, ambiance NÉANT VIOLET (index 3) : LE RÉPÉTEUR (grand voxel violet, au centre) et L’ACCUMULATEUR (voxel ambre, à sa droite) en pleine télé­graphe. Au sol, le grand cercle violet de 2,0 m de rayon est la cible du RÉPÉTEUR : la position que le joueur occupait 1,2 s plus tôt, juste devant lui ; l’orbe en cloche tombera là 0,95 s plus tard (12 dégâts dans le cercle). L’ACCUMULATEUR arme son cercle ambre (0,8 m + 0,26 m par orbe de sa salve). Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle violette de 4-02 LES FOSSES en v1.51 : un grand ennemi voxel violet et un ennemi voxel ambre debout dans la nef, un grand cercle violet tracé au sol devant eux, le joueur et son revolver au premier plan.',
  },
  {
    id: 'v150-jube',
    src: 'img/captures/v150-jube.webp',
    title: 'SALLE v1.50 — 5-07 LE TRÔNE VIDE : JUBÉ DES ORANTS, DEUX NIVEAUX DE MARBRE SOUS AURORE D’IVOIRE',
    legend:
      'Salle de 5-07 (LE TRÔNE VIDE) dans LE PANTHÉON, build v1.50.0 : nouvelle disposition JUBÉ DES ORANTS — galeries latérales surélevées de 0,9 m reliées par la tribune du fond, quatre balustrades de marbre de 1,35 m dans la nef, garde-corps à poteaux, urns lumineuses, autel à liseré d’or, pilastres de marbre, grands arcs et faisceaux de lumière sous l’ambiance AURORE D’IVOIRE. Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle 5-07 du PANTHÉON en v1.50 : nef de marbre clair et d’or avec balustrades de marbre au centre, tribune à rambarde et autel lumineux au fond, arcs et faisceaux dorés, le joueur et son arme au premier plan.',
  },
  {
    id: 'v150-pont',
    src: 'img/captures/v150-pont.webp',
    title: 'SALLE v1.50 — 7-09 LE GRAND PASSAGE : PONT DE CUIVRE SOUS SEUIL DE CUIVRE',
    legend:
      'Salle de 7-09 (LE GRAND PASSAGE) dans LA PORTE DE CUIVRE, build v1.50.0 : nouvelle disposition PONT DE CUIVRE — une seule passerelle de 2,6 m à rives de cuivre et bandes de danger franchit la tranchée, garde-fous bas ajourés, chapiteaux à lanterne aux deux extrémités, lueurs vert-de-gris et brume dans la tranchée, chaînes à lanterne au-dessus du pont ; ambiance SEUIL DE CUIVRE (index 6). La dixième ambiance REFLUX DE CUIVRE (index 9 : brume dense 0x0e2622, horizon de patine, contre-jour cuivré) est donnée par le code à 7-03 et 7-10, pas à 7-09. Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle 7-09 de LA PORTE DE CUIVRE en v1.50 : passerelle étroite bordée de cuivre et de bandes jaunes au-dessus d’une tranchée vert-de-gris, lanternes sur poteaux, brume verte et ennemis de part et d’autre, le joueur et son arme au premier plan.',
  },
  {
    id: 'v149-fondeur',
    src: 'img/captures/v149-fondeur.webp',
    title: 'GARDIEN DE SALLE v1.49 — 3-06 LA FOURNAISE : LE FONDEUR ET SON BAIN DE FONTE',
    legend:
      'Salle de 3-06 (LE CREUSET) dans LA FOURNAISE, build v1.49.0 : LE FONDEUR, gardien de fonte et de cuivre (corps clair, visière orange, épaulières et poings chauffés), en pleine attaque BAIN DE FONTE — le sol brûle, le grand cercle orange de la fournaise et les gerbes de feu se dressent devant lui ; le joueur, en vue première personne, tient son arme. Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle rouge de 3-06 dans LA FOURNAISE en v1.49 : un gardien cubique clair à visière orange et poings luisants, devant des flammes jaunes et un grand cercle orange au sol, le joueur et son arme au premier plan.',
  },
  {
    id: 'v149-fondeur-recover',
    src: 'img/captures/v149-fondeur-recover.webp',
    title: 'GARDIEN DE SALLE v1.49 — 3-06 LA FOURNAISE : LA FENÊTRE DE RÉCUPÉRATION DU FONDEUR',
    legend:
      'Salle de 3-06 (LE CREUSET) dans LA FOURNAISE, build v1.49.0 : LE FONDEUR pendant sa récupération de 1,6 s après le bain de fonte — il s’ouvre, dégâts ×1,5, et un anneau doré grandit à ses pieds ; le joueur peut tirer. Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle rouge de 3-06 en v1.49 : le gardien à visière orange vu de près par le joueur, arme au premier plan, pendant sa phase de récupération.',
  },
  {
    id: 'v148-coulee',
    src: 'img/captures/v148-coulee.webp',
    title: 'NOUVELLE ESPÈCE v1.48 — 5-04 LE PANTHÉON : LA COULÉE',
    legend:
      'Salle de 5-04 dans LE PANTHÉON, build v1.48.0 : LA COULÉE au premier plan, limace de métal fondu au dos de scories cuivrées et au ventre incandescent, dans la salle dorée du Panthéon (colonnes de marbre à chapiteaux dorés, engrenage d’or au mur, bannières, banquettes de bois). Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle 5-04 du PANTHÉON en v1.48 : au premier plan une limace de métal orange vif aux yeux luisants, devant une salle de colonnes de marbre et d’or, un ennemi violet à bouclier et une sentinelle bleue au fond.',
  },
  {
    id: 'v148-prieure',
    src: 'img/captures/v148-prieure.webp',
    title: 'NOUVELLE ESPÈCE v1.48 — 5-02 LE PANTHÉON : LA PRIEURE ET SON CERCLE DE SOIN',
    legend:
      'Salle de 5-02 dans LE PANTHÉON, build v1.48.0 : LA PRIEURE, prieure d’or et de marbre (robe claire, voile doré, auréole dressée derrière la tête, mains levées), au centre de son cercle de soin blanc-doré pendant ses 0,9 s d’armement. Vue prise dans le canvas de jeu, sans HUD.',
    alt: 'Salle 5-02 du PANTHÉON en v1.48 : au centre, une silhouette d’or et de marbre les bras levés dans un anneau clair au sol, entourée de colonnes de marbre, de bannières rouges et d’un engrenage d’or mural.',
  },
  {
    id: 'v147-nef',
    src: 'img/captures/v147-nef.webp',
    title: 'SALLE v1.47 — 1-04 LE PRÉLUDE : NEF DES GALERIES SOUS AUBE DE CUIVRE',
    legend:
      'Salle de 1-04 dans LE PRÉLUDE, build v1.47.0, ambiance AUBE DE CUIVRE (index 7) : nouvelle disposition NEF DES GALERIES — deux galeries basses le long des murs, quatre piliers hauts, grands arcs de la nef, corniches à liseré, lanternes à chaîne et deux puits de lumière froids. Le sol et les piliers prennent la lumière verte-de-gris de l’ambiance, les liserés restent cuivrés.',
    alt: 'Salle 1-04 du PRÉLUDE en v1.47 : longue nef haute aux piliers de chaque côté, galeries basses sur les flancs, arcs et corniches lumineuses, lanterne suspendue dans l’axe, sous une lumière froide vert-de-gris à reflets cuivrés.',
  },
  {
    id: 'v147-cuves',
    src: 'img/captures/v147-cuves.webp',
    title: 'SALLE ET AMBIANCE v1.47 — 3-04 LA FOURNAISE : HALLE AUX CUVES SOUS NUIT DE BRAISES ÉTOUFFÉES',
    legend:
      'Salle de 3-04 dans LA FOURNAISE, build v1.47.0, ambiance NUIT DE BRAISES ÉTOUFFÉES (index 8) : nouvelle disposition HALLE AUX CUVES — deux rangées de trois grosses cuves de fer à couvercle luisant et anneau de chauffe encadrent une allée centrale de 6,6 m. Nuit étoilée, braises lentes, fumée dense et exposition basse donnent une salle rouge sombre, sans lumière franche.',
    alt: 'Salle 3-04 de LA FOURNAISE en v1.47 : deux rangées de gros cylindres sombres aux couvercles orangés luisants de part et d’autre d’une allée centrale, dans une brume rouge sombre piquée de braises montantes.',
  },
  {
    id: 'v147-rotonde',
    src: 'img/captures/v147-rotonde.webp',
    title: 'SALLE v1.47 — 5-04 LE PANTHÉON : ROTONDE DES STATUES',
    legend:
      'Salle de 5-04 dans LE PANTHÉON, build v1.47.0 : nouvelle disposition ROTONDE DES STATUES — estrade centrale surélevée de 0,55 m, six colonnes de marbre de 2,5 m autour d’un obélisque d’or de 4,2 m, lustre annulaire à six cierges et deux arcs dorés. Marbre, or et vitraux du chapitre 5.',
    alt: 'Salle 5-04 du PANTHÉON en v1.47 : estrade de marbre surélevée au centre de la nef, colonnes de marbre à chapiteaux dorés, obélisque d’or sous un lustre annulaire, vitraux colorés sur les murs latéraux et bande rouge au sol devant l’estrade.',
  },
  {
    id: 'v147-conduites',
    src: 'img/captures/v147-conduites.webp',
    title: 'SALLE v1.47 — 6-04 LA MACHINE-MONDE : GALERIES DE CONDUITES',
    legend:
      'Salle de 6-04 dans LA MACHINE-MONDE, build v1.47.0 : nouvelle disposition GALERIES DE CONDUITES — deux galeries latérales surélevées de 1,15 m avec garde-corps, quatre piles de conduites de 2,2 m à brides et manomètres turquoise, collecteur central bas de 0,95 m que l’on saute, collecteurs muraux et traverses de conduites au plafond. Fonte, cuivre et turquoise du chapitre 6.',
    alt: 'Salle 6-04 de LA MACHINE-MONDE en v1.47 : halle de fonte à grandes roues dentées dorées au mur, piles de conduites verticales à liserés turquoise, galeries latérales surélevées et tubes traversant le plafond.',
  },
  {
    id: 'v146-especes',
    src: 'img/captures/v146-especes.webp',
    title: 'ESPÈCES v1.46 — 5-02 LE PANTHÉON : RIVETEUR, PORTE-SCEAU, BASCULEUR ET CLAIRON',
    legend:
      'Salle de 5-02 dans LE PANTHÉON, build v1.46.0 : les quatre nouvelles espèces réunies face à la caméra — RIVETEUR (tourelle claire à cœur lumineux, au premier plan), PORTE-SCEAU (vert à tablette d’or), BASCULEUR (violet) et CLAIRON (vert-laiton à pavillon) — avec leurs cercles de télégraphe au sol.',
    alt: 'Salle 5-02 de LE PANTHÉON en v1.46 : les quatre nouvelles espèces debout dans un couloir rouge, RIVETEUR clair au premier plan avec sa capsule lumineuse, PORTE-SCEAU vert, BASCULEUR violet et CLAIRON jaune-vert, et des cercles de télégraphe bleu clair sur le sol.',
  },
  {
    id: 'v146-contrepoids',
    src: 'img/captures/v146-contrepoids.webp',
    title: 'GARDIEN v1.46 — 6-09 LA MACHINE-MONDE : LE CONTREPOIDS, TÉLÉGRAPHE DU BALAYAGE',
    legend:
      'Salle de 6-09 dans LA MACHINE-MONDE, build v1.46.0 : LE CONTREPOIDS (315 PV, douzième gardien de salle) pendant le télégraphe de 0,9 s de son BALAYAGE — la bande au sol traverse toute la largeur de la nef avant que le poids ne passe (16 dégâts au passage).',
    alt: 'Salle 6-09 de LA MACHINE-MONDE en v1.46 : LE CONTREPOIDS, grand gardien de salle cuivré, debout sous sa barre de vie rouge, avec la bande de télégraphe claire et les cercles au sol devant lui, deux grands rouages dorés sur les murs.',
  },
  {
    id: 'v146-air',
    src: 'img/captures/v146-air.webp',
    title: 'AIR v1.46 — LA VIE DANS L’AIR : MOUCHERONS DE CUIVRE',
    legend:
      'Build v1.46.0 : une famille de particules par ambiance, un seul nuage de 180 points par salle. Ici les moucherons de cuivre des chapitres 6 et 7 (0xe8a55a / 0xd8964c) qui tournoient et scintillent dans la lumière de LA MACHINE-MONDE.',
    alt: 'Salle de LA MACHINE-MONDE en v1.46 : de petits points cuivrés lumineux en suspension dans l’air de la salle, visibles sur les murs sombres et le sol.',
  },
  {
    id: 'v146-arme',
    src: 'img/captures/v146-arme.webp',
    title: 'ARME v1.46 — REVOLVER PIERCER : MÉTAL SOMBRE, RAYURES ET FENTE BLEUE',
    legend:
      'Build v1.46.0 : le revolver PIERCER en main face à une paroi claire de 7-03 — métal plus sombre, usure et rayures calculées dans le shader, reflets teintés par le métal, fente et voyant bleus à émission baissée pour ressortir sans brûler. Même shader pour toutes les armes de main, aucun triangle en plus.',
    alt: 'Vue à la première personne en v1.46 : le revolver PIERCER sombre et rayé tenu en main droite, fente bleue lumineuse le long du canon, devant un mur clair éclairé ; HUD REVOLVER PIERCER en bas à droite.',
  },
  {
    id: 'v145-nuit',
    src: 'img/captures/v145-nuit.webp',
    title: 'LUMIÈRE v1.45 — 6-02 LA MACHINE-MONDE : LES TROIS ESPÈCES PROCHES, NETTES',
    legend:
      'Salle de 6-02 dans LA MACHINE-MONDE après la v1.45 : les trois espèces proches de la caméra ne brûlent plus — LE CROCHETEUR (orange, à gauche), LE BOURRON (rose, au centre) et LE GUETTEUR (violet, derrière) gardent leurs volumes, leurs faces et leurs couleurs. Bloom réduit de 55 % au plus fort sur les pixels très clairs, halation réduite de 72 %, épaulement doux des hautes lumières avant ACES et halo additif réduit de 55 % près d’une source : l’ambiance turquoise et cuivre de la salle est conservée.',
    alt: 'Salle 6-02 de LA MACHINE-MONDE après la v1.45 : dans la lumière turquoise de la salle, LE CROCHETEUR orange et LE BOURRON rose se tiennent à quelques mètres de la caméra, LE GUETTEUR violet derrière eux ; les modèles sont nets et détaillés, rouages dorés muraux, revolver PIERCER au premier plan.',
  },
  {
    id: 'v145-decor',
    src: 'img/captures/v145-decor.webp',
    title: 'DÉCOR v1.45 — 7-05 LA PORTE DE CUIVRE : ENGRENAGES DE CUIVRE',
    legend:
      'Salle de 7-05 (LA SALLE DES SERRURES) dans LA PORTE DE CUIVRE après la v1.45 : nouvelle disposition ENGRENAGES DE CUIVRE — quatre socles bas à rouage (1,9 × 1,15 × 1,9 m) en losange, chacun surmonté d’un rouage de cuivre horizontal, deux buses de vapeur et deux lampes à arc cuivrées en plus du relief du chapitre (linteaux, grilles de cuivre, grands rouages muraux). La nef centrale et les passages latéraux restent libres ; les socles ont une collision propre.',
    alt: 'Salle 7-05 de LA PORTE DE CUIVRE après la v1.45 : dans une lumière cuivre et turquoise, quatre socles bas à rouage de cuivre (dont deux au premier plan à gauche et à droite), buses de vapeur, grands rouages dorés sur les murs, barreaux et linteaux de cuivre au plafond, revolver PIERCER au premier plan.',
  },
  {
    id: 'v145-garde',
    src: 'img/captures/v145-garde.webp',
    title: 'GARDIEN v1.45 — 7-03 LA PORTE DE CUIVRE : LE PILON EN GARDE, MARQUE AU SOL',
    legend:
      'Salle de 7-03 dans LA PORTE DE CUIVRE après la v1.45 : LE PILON (330 PV, boss de salle du chapitre 7) en pleine préventive du COUP DE PILON — son anneau au sol de 8,5 m est dessiné pendant 0,85 s avant l’impact, chez l’hôte comme chez l’invité en coop (snapshot des anneaux de télégraphe). Barre de vie « LE PILON — PHASE 1 », décor de cuivre et rouages dorés de la salle.',
    alt: 'Salle 7-03 de LA PORTE DE CUIVRE après la v1.45 : LE PILON, gardien de salle orange et cuivre debout au centre face au joueur, barre de vie rouge « LE PILON » en haut de l’écran, anneau de télégraphe doré au sol autour de lui, grands rouages dorés muraux, revolver PIERCER au premier plan.',
  },
  {
    id: 'v144-relief',
    src: 'img/captures/v144-relief.webp',
    title: 'RELIEF v1.44 — 5-02 LE PANTHÉON : ARCUTURES ET STATUES EN NICHE',
    legend:
      'Salle de 5-02 dans LE PANTHÉON après la v1.44 : relief propre au chapitre posé par le générateur de salle — arcatures murales (deux pilastres d’ivoire à base et chapiteau d’or, archivolte en blocs, clé dorée) et niches à statue (cadre d’ivoire en saillie, fond sombre doré, statue à socle d’or, robe, épaules, tête et couronne, barre lumineuse et halo doré, bandes « danger » au sol), posées hors herse, hors blocs et hors coins à crâne. Aucune collision ajoutée ici : arcatures et statues sont décoratives.',
    alt: 'Salle 5-02 du chapitre 5 LE PANTHÉON après la v1.44 : murs de marbre clair et panneaux sombres, arcatures murales à pilastres d’ivoire et chapiteaux d’or, niches à statue dorée avec halo, bandes « danger » au sol, rouages dorés muraux, revolver PIERCER au premier plan.',
  },
  {
    id: 'v144-especes',
    src: 'img/captures/v144-especes.webp',
    title: 'ESPÈCES v1.44 — 6-02 LA MACHINE-MONDE : GUETTEUR, BOURRON ET CROCHETEUR (CAPTURE REFAITE EN v1.45)',
    legend:
      'Capture refaite après la correction de lumière v1.45 (bloom et halo réduits sur les surfaces proches très claires) : les trois espèces ne brûlent plus. Salle de 6-02 dans LA MACHINE-MONDE après la v1.44 : les trois nouvelles espèces réunies devant les conduites (trois tuyaux à colliers, boîtiers de jonction à lueur turquoise) et la passerelle technique à caillebotis — GUETTEUR à gauche (tireur à couvert, lueur bleue), BOURRON au centre (chargeur au sac, qui se divise en deux BOURRONS MINEURS à sa mort) et CROCHETEUR à droite (crochet qui colle au joueur et l’empêche de reculer).',
    alt: 'Salle 6-02 de LA MACHINE-MONDE après la v1.44 : murs de tôles et d’acier, conduites à colliers et boîtiers à lueur turquoise, passerelle technique en caillebotis avec garde-corps ; au centre, les trois nouvelles espèces GUETTEUR (à gauche), BOURRON (au centre) et CROCHETEUR (à droite).',
  },
  {
    id: 'v144-regulateur',
    src: 'img/captures/v144-regulateur.webp',
    title: 'BOSS v1.44 — 6-03 LA MACHINE-MONDE : LE RÉGULATEUR, ONZIÈME BOSS DE SALLE',
    legend:
      'Salle de 6-03 dans LA MACHINE-MONDE après la v1.44 : LE RÉGULATEUR, onzième boss de salle (310 PV, type tir, catégories tir + mêlée), gardien teinté turquoise, face au joueur ; barre de vie « LE RÉGULATEUR — PHASE 1 » en haut de l’écran, décor de la Machine-Monde (conduites, passerelles techniques, boîtiers à lueur turquoise) et style DESTRUCTIVE.',
    alt: 'Salle 6-03 de LA MACHINE-MONDE après la v1.44 : LE RÉGULATEUR, boss de salle teinté turquoise debout au centre, barre de vie rouge « LE RÉGULATEUR » en haut de l’écran, conduites et passerelle technique le long des murs, revolver PIERCER au premier plan.',
  },
  {
    id: 'v143-relief',
    src: 'img/captures/v143-relief.webp',
    title: 'RELIEF v1.43 — 1-07 : CORNICHES, TUYAUX, NICHE À LAMPE, SEUILS ET POUTRES',
    legend:
      'Salle de 1-07 dans LE PRÉLUDE après la v1.43 : vrai relief posé par le générateur de salle sur les murs de rouille — corniche à 2,75 m (segments de 4,4 m à liseré d’acier et consoles), deux tuyaux qui courent le long du mur, niche murale à lampe orange (cadre en saillie, fond sombre, halo), seuil et platine d’acier au sol, poutres secondaires et sablières au plafond. La seule collision ajoutée est celle des corniches.',
    alt: 'Salle 1-07 du chapitre 1 LE PRÉLUDE après la v1.43 : murs de rouille, corniche en acier à liseré clair et consoles le long du mur de droite, deux tuyaux horizontaux, niche murale à lampe orange avec halo, plaque de seuil en acier au sol à gauche, poutres et traverses au plafond, revolver PIERCER au premier plan.',
  },
  {
    id: 'v143-especes',
    src: 'img/captures/v143-especes.webp',
    title: 'ESPÈCES v1.43 — 2-03 : BONDISSEUR, LUCARNE ET TENAILLE DANS LE COFFRE-FORT',
    legend:
      'Salle de 2-03 dans LE COFFRE après la v1.43 : les trois nouvelles espèces réunies devant le décor enrichi — TENAILLE à gauche (pince-bouclier sur le flanc), LUCARNE au centre (tireuse à ouverture, lueur violette) et BONDISSEUR à droite (sauteur vert) ; derrière elles, niches murales à lampe dorée, corniches à liseré d’or, tuyaux, grilles en fonte et cadres d’acier au sol, liernes et sablières au plafond, enseigne COFFRE-FORT 02.',
    alt: 'Salle 2-03 COFFRE-FORT 02 du chapitre 2 LE COFFRE après la v1.43 : murs de tuiles bleues à cadres dorés, niches murales à lampe jaune, corniches et tuyaux le long des murs, grilles et plaques d’acier au sol, poutres au plafond ; au centre, les trois nouvelles espèces TENAILLE (pince-bouclier à gauche), LUCARNE (lueur violette) et BONDISSEUR (vert, à droite).',
  },
  {
    id: 'v143-couronne',
    src: 'img/captures/v143-couronne.webp',
    title: 'BOSS v1.43 — 5-05 LE PANTHÉON : LA COURONNE, DIXIÈME BOSS DE SALLE',
    legend:
      'Salle de 5-05 dans LE PANTHÉON après la v1.43 : LA COURONNE, dixième boss de salle (290 PV, type zone), gardien doré à couronne et cœur lumineux, face au joueur ; barre de vie « LA COURONNE — PHASE 1 » en haut de l’écran, décor du Panthéon (colonnes d’or, corniches, niches à lampe jaune, tuyaux, poutres) et style DESTRUCTIVE.',
    alt: 'Salle 5-05 du chapitre 5 LE PANTHÉON après la v1.43 : LA COURONNE, boss de salle doré à couronne et torse lumineux, debout au centre devant un bloc sombre, barre de vie rouge « LA COURONNE » en haut de l’écran, colonnes dorées, niche à lampe jaune et étagère murale à gauche, revolver PIERCER au premier plan.',
  },
  {
    id: 'menu',
    src: 'img/captures/menu.webp',
    title: 'MENU DES NIVEAUX',
    legend: `Le menu du module : ${CHAPTERS.length} chapitres de ${LEVELS_PER_CHAPTER} niveaux, médailles Boss Rush, défi du jour, salle d’entraînement, mutateurs, épreuves et choix du bras (1 · FEEDBACKER, 2 · KNUCKLEBLASTER, 3 · WHIPLASH).`,
    alt: `Menu des niveaux de BLOOD IS FUEL : onglets des ${CHAPTERS.length} chapitres, grille des niveaux 1-01 à 1-10, boutons défi du jour, musée et salle d’entraînement, choix du bras et mutateurs.`,
  },
  {
    id: 'prelude',
    src: 'img/captures/prelude.webp',
    title: '1-01 — PRELUDE',
    legend:
      'Le premier niveau : HUD (santé, dash, chrono, kills, secrets), jauge de style DESTRUCTIVE, revolver PIERCER et bandeau des commandes du tutoriel.',
    alt: 'Capture du niveau 1-01 PRELUDE : couloir sombre éclairé de rouge, revolver PIERCER au premier plan, HUD en bas et bandeau des commandes du tutoriel.',
  },
  {
    id: 'action',
    src: 'img/captures/action.webp',
    title: 'EN MOUVEMENT',
    legend:
      'Dans le couloir de 1-01 : le portail rouge de sortie, la lampe de V1 et le rappel des commandes en bas de l’écran.',
    alt: 'Capture en mouvement dans le couloir rouge de 1-01 : murs de briques, portail rouge au fond, arme PIERCER et rappel des commandes en bas de l’écran.',
  },
  {
    id: 'entrainement',
    src: 'img/captures/entrainement.webp',
    title: 'SALLE D’ENTRAÎNEMENT',
    legend:
      'La salle d’entraînement : cibles mobiles, arme libre, aucune mort ni score, et le rappel complet des touches (WASD, souris, saut, dash, glissade, slam, poing, whiplash, armes, ARC, molette, roue).',
    alt: 'Salle d’entraînement de BLOOD IS FUEL : cibles rouges et blanches sur mât, piliers de pierre, revolver PIERCER et bandeau complet des commandes en bas de l’écran.',
  },
  {
    id: 'pause',
    src: 'img/captures/pause.webp',
    title: 'PAUSE',
    legend:
      'Le menu pause (touche P ou Échap) : reprendre, plein écran, réglages, commandes, statistiques (Tab), recommencer le niveau, réinitialiser la sauvegarde, quitter vers le site.',
    alt: 'Menu pause du jeu : onglets PRINCIPAL, RÉGLAGES, COMMANDES et STATS, boutons REPRENDRE, PLEIN ÉCRAN, RÉGLAGES, COMMANDES, STATISTIQUES (TAB), RECOMMENCER LE NIVEAU, RÉINITIALISER LA SAUVEGARDE et QUITTER VERS LE SITE.',
  },
  {
    id: 'v129-ch1-prelude',
    src: 'img/captures/v129-ch1-prelude.webp',
    title: 'SAS D’ENTRÉE — CHAPITRE 1, LE PRÉLUDE',
    legend:
      'Le sas d’entrée coloré du chapitre 1 LE PRÉLUDE (v1.29) : tôle et nervures rouges, liserés rouges au sol, enseigne SECTEUR 01 // PRELUDE // ACCÈS au mur droit, revolver PIERCER au premier plan.',
    alt: 'Sas d’entrée rouge du chapitre 1 LE PRÉLUDE : couloir de tôle rouge, enseigne SECTEUR 01 // PRELUDE // ACCÈS au mur, revolver PIERCER au premier plan.',
  },
  {
    id: 'v129-ch2-coffre',
    src: 'img/captures/v129-ch2-coffre.webp',
    title: 'SAS D’ENTRÉE — CHAPITRE 2, LE COFFRE',
    legend:
      'Le sas d’entrée coloré du chapitre 2 LE COFFRE (v1.29) : porte et liserés éclairés en bleu froid, enseigne LE COFFRE // SECTEUR 02 // ACCÈS au fond, revolver PIERCER au premier plan.',
    alt: 'Sas d’entrée bleu froid du chapitre 2 LE COFFRE : couloir de tôle rouge-orangé, porte éclairée en bleu et enseigne LE COFFRE au fond, revolver PIERCER au premier plan.',
  },
  {
    id: 'v129-ch3-fournaise',
    src: 'img/captures/v129-ch3-fournaise.webp',
    title: 'SAS D’ENTRÉE — CHAPITRE 3, LA FOURNAISE',
    legend:
      'Le sas d’entrée coloré du chapitre 3 LA FOURNAISE (v1.29) : lumière de braise, tôle et liserés orange, enseigne LA FOURNAISE // SECTEUR 03 // ACCÈS au fond, revolver PIERCER au premier plan.',
    alt: 'Sas d’entrée orange braise du chapitre 3 LA FOURNAISE : couloir de tôle rouge, liserés orange au sol et enseigne LA FOURNAISE au fond, revolver PIERCER au premier plan.',
  },
  {
    id: 'v130-ch1-prelude',
    src: 'img/captures/v130-ch1-prelude.webp',
    title: 'CÔTES ET GUEULE — CHAPITRE 1, 1-03 LE CONVOYEUR',
    legend:
      'Vue de près du décor 3D du chapitre 1 LE PRÉLUDE (v1.30) : côtes de pierre rougeoyantes en arcs empilés le long des deux parois, gueule aux sept crocs au-dessus du passage du fond, bande de danger et engrenage au sol, revolver PIERCER au premier plan.',
    alt: 'Salle rouge du chapitre 1 LE PRÉLUDE en 1-03 : côtes de pierre en blocs empilés sur les deux parois, gueule aux crocs blancs au-dessus du passage au fond, bande de danger jaune et revolver PIERCER au premier plan.',
  },
  {
    id: 'v130-ch2-coffre',
    src: 'img/captures/v130-ch2-coffre.webp',
    title: 'PORTE DE COFFRE — CHAPITRE 2, 2-05 ARCHIVES FROIDES',
    legend:
      'Vue de près du décor 3D du chapitre 2 LE COFFRE (v1.30) : porte de coffre monumentale au fond (disque d’acier, bague et barres de laiton, molette), casiers muraux et lueurs d’or, lingots au sol et faisceau de lumière bleu froid qui tombe du plafond.',
    alt: 'Salle bleutée du chapitre 2 LE COFFRE en 2-05 : porte de coffre ronde en acier et laiton au fond, casiers le long des parois, lingots au sol, faisceau bleu froid et revolver PIERCER au premier plan.',
  },
  {
    id: 'v130-ch3-fournaise',
    src: 'img/captures/v130-ch3-fournaise.webp',
    title: 'BOUCHES DE FOUR ET GRILLES — CHAPITRE 3, 3-04 SOUFFLET 03',
    legend:
      'Vue de près du décor 3D du chapitre 3 LA FOURNAISE (v1.30) : parois à veines de braise, bouche de four allumée et sa grille orange sur la droite, bande de danger au pied du mur, sol de lave et piliers de la salle, revolver PIERCER au premier plan.',
    alt: 'Salle du chapitre 3 LA FOURNAISE en 3-04 : parois couvertes de veines de braise, bouche de four à grille orange allumée sur le mur droit, sol de lave, piliers et revolver PIERCER au premier plan.',
  },
  {
    id: 'v131-ch4-abime',
    src: 'img/captures/v131-ch4-abime.webp',
    title: 'OGIVES ET CRISTAUX — CHAPITRE 4, 4-03',
    legend:
      'Vue du décor 3D du chapitre 4 L’ABÎME (v1.31) : ogives brisées d’obsidienne à liserés turquoise et violet le long des deux parois, grappes de cristaux de faille au sol (violet à gauche, cyan à droite), veines de faille au sol, plafond à lampes cyan et violette, bande de danger et flaque de sang, revolver PIERCER au premier plan.',
    alt: 'Salle violette et turquoise du chapitre 4 L’ABÎME en 4-03 : parois d’obsidienne à lignes turquoise et violette, cristaux lumineux violet et cyan au sol, veines au sol, lampes cyan et violette au plafond, bande de danger et revolver PIERCER au premier plan.',
  },
  {
    id: 'v131-ch5-pantheon',
    src: 'img/captures/v131-ch5-pantheon.webp',
    title: 'VITRAUX ET NEF — CHAPITRE 5, 5-05',
    legend:
      'Vue du décor 3D du chapitre 5 LE PANTHÉON (v1.31) : vitraux cintrés rose, or et turquoise à meneaux d’or sur les deux parois, poutres et lampes dorées au plafond, liserés d’or et d’ivoire au sol vers la herse, sceau doré dans l’ouverture du fond, bandes de danger et flaque de sang, revolver PIERCER au premier plan.',
    alt: 'Nef du chapitre 5 LE PANTHÉON en 5-05 : vitraux lumineux rose, or et turquoise sur les deux murs, plafond à poutres et lampes dorées, liserés d’or et d’ivoire au sol vers la porte du fond, bande de danger et revolver PIERCER au premier plan.',
  },
  {
    id: 'v132-rempart',
    src: 'img/captures/v132-rempart.webp',
    title: 'REMPART ET SON PAVOIS — CHAPITRE 5, 5-08',
    legend:
      'Vue en jeu du REMPART (v1.32) dans LE PANTHÉON en 5-08 : armure d’acier bleu et grand pavois frontal levé, à foyer bleu et fente de visée, face au joueur dans une salle à colonnes d’ivoire, vitraux colorés et bannières pourpres, herse dorée au fond ; autre ennemi à gauche et revolver PIERCER au premier plan.',
    alt: 'Salle dorée du chapitre 5 LE PANTHÉON en 5-08 : le REMPART de face derrière son grand pavois frontal gris-bleu à foyer bleu, colonnes d’ivoire, vitraux colorés, bannières pourpres et herse dorée au fond, revolver PIERCER au premier plan.',
  },
  {
    id: 'v132-ventouse',
    src: 'img/captures/v132-ventouse.webp',
    title: 'VENTOUSE — CHAPITRE 5, 5-03',
    legend:
      'Vue en jeu de la VENTOUSE (v1.32) dans LE PANTHÉON en 5-03 : bête rampante vert acide vue de face au sol, ventouse frontale carrée et lueur de mèche sur le dos, sur un cercle de danger orange au sol ; carillon et autre ennemi au fond, colonnes d’ivoire, vitraux, bannières et herse dorée, revolver PIERCER au premier plan.',
    alt: 'Salle du chapitre 5 LE PANTHÉON en 5-03 : la VENTOUSE rampante vert-jaune de face au sol, large ventouse carrée sur le front, sur un cercle de danger orange, carillon blanc et ennemi rouge au fond, colonnes d’ivoire et vitraux, revolver PIERCER au premier plan.',
  },
  {
    id: 'commandes',
    src: 'img/captures/commandes.webp',
    title: 'COMMANDES EN PAUSE',
    legend:
      'L’onglet COMMANDES du menu pause : les 14 actions remappables (W, S, A, D, ESPACE, MAJ G, CTRL G, C, F, E, R, V, ÉCHAP, TAB) et la note des raccourcis souris et armes.',
    alt: 'Onglet COMMANDES du menu pause : grille des 14 actions remappables avec leur touche et note des raccourcis souris, armes et bras.',
  },
  {
    id: 'v133-coop-creer',
    src: 'img/captures/v133-coop-creer.webp',
    title: 'COOP v1.33 — CRÉER UNE PARTIE (CODE UMK-6PDY)',
    legend:
      'L’écran CRÉER UNE PARTIE de la coop v1.33 sur mobile étroit : le code court UMK-6PDY affiché en très gros, le bouton ⧉ COPIER LE CODE et l’état EN ATTENTE DU COÉQUIPIER… qui se met à jour tout seul dès que l’invité a rejoint.',
    alt: 'Écran COOP de BLOOD IS FUEL v1.33, écran CRÉER UNE PARTIE : gros code UMK-6PDY au centre, bouton COPIER LE CODE et message EN ATTENTE DU COÉQUIPIER, boutons RETOUR et ANNULER en bas.',
  },
  {
    id: 'v133-coop-rejoindre',
    src: 'img/captures/v133-coop-rejoindre.webp',
    title: 'COOP v1.33 — REJOINDRE UNE PARTIE',
    legend:
      'L’écran REJOINDRE UNE PARTIE de la coop v1.33 : un seul champ (majuscules automatiques, espaces et tirets acceptés, Entrée valide), un seul bouton ▶ REJOINDRE et le rappel du format UMK-4F7K.',
    alt: 'Écran COOP de BLOOD IS FUEL v1.33, écran REJOINDRE UNE PARTIE : titre ENTRER LE CODE, champ unique de saisie du code, bouton REJOINDRE et exemple UMK-4F7K.',
  },
  {
    id: 'v134-faille-regard',
    src: 'img/captures/v134-faille-regard.webp',
    title: 'L’ŒIL DE LA FAILLE — TÉLÉGRAPHE DU REGARD (4-08)',
    legend:
      'Le gardien de 4-08 en plein télégraphe du REGARD (v1.34) : l’ŒIL DE LA FAILLE du décor, paupières ouvertes, anneau d’obsidienne, liseré violet et prunelle cyan décalée par le balayage ; au sol, les quatre cercles cyan dessinent la bande de 2,6 m verrouillée à la hauteur du joueur, le marqueur blanc la balaie de gauche à droite, et la LENTILLE DE FAILLE (cristal cyan sur socle d’obsidienne) attend d’être brisée à droite ; revolver PIERCER au premier plan.',
    alt: 'Salle de 4-08 du chapitre 4 L’ABÎME : L’ŒIL DE LA FAILLE ouvert au fond (anneaux violet et blanc, prunelle cyan, halo), quatre grands cercles cyan au sol et un marqueur blanc, cristal cyan de la LENTILLE DE FAILLE sur son socle à droite, revolver PIERCER au premier plan.',
  },
  {
    id: 'v134-faille-aveugle',
    src: 'img/captures/v134-faille-aveugle.webp',
    title: 'L’ŒIL DE LA FAILLE — APRÈS L’AVEUGLEMENT (4-08)',
    legend:
      'Le même gardien après l’aveuglement (v1.34) : la LENTILLE DE FAILLE a été brisée (le cristal a disparu, traces de l’explosion à droite), les paupières se sont refermées en boule sombre dans l’anneau violet, la prunelle est éteinte, le halo est coupé et les cercles du sol ont disparu — c’est la fenêtre de 6 s où tous les dégâts passent.',
    alt: 'Salle de 4-08 du chapitre 4 L’ABÎME : L’ŒIL DE LA FAILLE aveuglé, disque noir des paupières closes dans un anneau violet, sans halo ni cercles au sol, socle de la lentille vide à droite avec des traces sombres, revolver PIERCER au premier plan.',
  },
  {
    id: 'v142-pantheon',
    src: 'img/captures/v142-pantheon.webp',
    title: 'CONTENU v1.42 — 5-02 LE PANTHÉON : VITRAIL, RIDEAUX DE CUIVRE, SOUDEUR ET MARTELEUR',
    legend:
      'Après la vague v1.42 dans 5-02 LES COLONNES : tôles bleues du chapitre 5 enrichies (ouïes de ventilation, visserie de cadre, éclats de peinture), grand vitrail qui palpite sur le mur de droite, rouages dorés, piliers de marbre, et les deux nouvelles espèces au centre — le SOUDEUR (combinaison turquoise, masque clair, bouteille de gaz dans le dos) et le MARTELEUR (colosse de laiton, masse levée).',
    alt: 'Salle 5-02 LES COLONNES du chapitre 5 LE PANTHÉON après la v1.42 : murs de tôles bleues à ouïes et visserie, vitrail coloré et grand cercle lumineux à droite, rouages dorés, piliers de marbre, SOUDEUR turquoise et MARTELEUR de laiton au centre, revolver PIERCER au premier plan à droite.',
  },
  {
    id: 'v142-machine',
    src: 'img/captures/v142-machine.webp',
    title: 'CONTENU v1.42 — 6-02 LA MACHINE-MONDE : CÂBLES PENDANTS, ROUAGES ET NÉONS',
    legend:
      'Après la vague v1.42 dans 6-02 LES GRANDS ROUAGES : câbles d’alimentation qui pendent du plafond et se balancent, rouages muraux dorés et turquoise, néons cyan qui grésillent, murs de tôles enrichis de cordons soudés et de rivets, sol d’acier à reflets.',
    alt: 'Salle 6-02 LES GRANDS ROUAGES du chapitre 6 LA MACHINE-MONDE après la v1.42 : grands rouages dorés au mur de droite, câbles noirs suspendus au plafond avec fiche de cuivre, néons cyan qui clignotent, murs de tôles bleu-gris rivetées, robot adverse au centre, revolver PIERCER au premier plan.',
  },
  {
    id: 'v142-pilon',
    src: 'img/captures/v142-pilon.webp',
    title: 'CONTENU v1.42 — 7-03 LA CHAUDIÈRE : LE PILON, NOUVEAU BOSS DE SALLE',
    legend:
      'Après la vague v1.42 dans 7-03 LA CHAUDIÈRE : LE PILON, neuvième boss de salle (330 PV), colossal personnage de laiton et d’acier à cœur lumineux, face au joueur devant la herse ; rideau de cuivre suspendu en haut, néons verts et cuivrés qui clignotent sur les murs, sol et murs du chapitre 7 aux détails de laiton enrichis (martelage, vert-de-gris, arêtes polies).',
    alt: 'Salle 7-03 LA CHAUDIÈRE du chapitre 7 LA PORTE DE CUIVRE après la v1.42 : LE PILON, boss de salle de laiton à torse large, casque à fente lumineuse et masse à la main, barre de vie « LE PILON » en haut, rideau de cuivre au plafond, néons verts et cuivrés sur les murs, sol de laiton martelé, revolver PIERCER au premier plan.',
  },
  {
    id: 'v141-pantheon',
    src: 'img/captures/v141-pantheon.webp',
    title: 'MARCHE VISUELLE — 5-01 LE PANTHÉON (SALLE CLAIRE)',
    legend:
      'Après la marche v1.41 dans le sas de 5-01 LE PANTHÉON : halation chaude autour des lampes dorées, panneaux d’acier aux cordons de soudure et micro-impacts plus lisibles, brume basse un peu plus présente qui prend la teinte de l’air du chapitre, reflet animé sur le canon du revolver PIERCER, grain plus discret dans les lumières, HUD à panneaux.',
    alt: 'Sas clair du chapitre 5 LE PANTHÉON en 5-01 après la v1.41 : murs d’acier bleu aux cordons de soudure et rivets visibles, lampes dorées au plafond à halo chaud, faisceau de lumière poussiéreux, sol réfléchissant à lignes jaunes, porte rouge au fond, revolver PIERCER au premier plan à droite, HUD à panneaux en bas.',
  },
  {
    id: 'v141-abime',
    src: 'img/captures/v141-abime.webp',
    title: 'MARCHE VISUELLE — 4-01 L’ABÎME (SALLE SOMBRE)',
    legend:
      'Après la marche v1.41 dans le sas de 4-01 L’ABÎME : rangées de rivets le long des joints des panneaux violets, halation rouge-orangée sur les veines et néons, brume basse plus dense et teintée de l’air de l’Abîme, particules d’air scintillantes, sol bleu et violet à reflet central, revolver PIERCER aux reflets violets, bandeau 4-01 — L’ABÎME.',
    alt: 'Sas sombre du chapitre 4 L’ABÎME en 4-01 après la v1.41 : parois d’obsidienne à veines violettes et rangées de rivets, panneaux cyan au halo chaud, faisceau de lumière poussiéreux, sol réfléchissant bleu et violet, porte rouge au fond, revolver PIERCER aux reflets violets au premier plan à droite, HUD en bas.',
  },
  {
    id: 'v141-combat',
    src: 'img/captures/v141-combat.webp',
    title: 'MARCHE VISUELLE — 1-03 LE CONVOYEUR, COMBAT ET EFFETS',
    legend:
      'Après la marche v1.41 dans 1-03 LE CONVOYEUR : rouille des murs du Prélude enrichie (rangées de rivets aux joints, éclats de peinture, griffures), halation chaude autour de l’explosion, de la traçante et des impacts, fumée du canon, anneaux de choc au sol, braises montantes, revolver PIERCER aux reflets cuivrés.',
    alt: 'Salle rouge du chapitre 1 LE PRÉLUDE en 1-03 LE CONVOYEUR après la v1.41 : murs de rouille à rangées de rivets et éclats de peinture, explosion orange au centre avec halo chaud, anneaux de choc au sol, traçante vers la porte, étincelles sur les murs gauche et droit, fumée du canon, revolver PIERCER aux reflets cuivrés au premier plan à droite.',
  },
  {
    id: 'v140-pantheon',
    src: 'img/captures/v140-pantheon.webp',
    title: 'FINITION VISUELLE — 5-01 LE PANTHÉON (SALLE CLAIRE)',
    legend:
      'Après la finition v1.40 dans le sas de 5-01 LE PANTHÉON : halo des lampes plus doux, reflet animé sur le canon du revolver PIERCER, reflets d’acier qui respirent, particules d’air scintillantes, aberration et vignette ajustées, HUD à panneaux.',
    alt: 'Sas clair du chapitre 5 LE PANTHÉON en 5-01 après la v1.40 : murs d’acier bleu, lampes dorées au plafond avec un halo plus doux, faisceau de lumière poussiéreux, sol réfléchissant à lignes jaunes, porte rouge au fond, revolver PIERCER au premier plan à droite, HUD à panneaux en bas.',
  },
  {
    id: 'v140-abime',
    src: 'img/captures/v140-abime.webp',
    title: 'FINITION VISUELLE — 4-01 L’ABÎME (SALLE SOMBRE)',
    legend:
      'Après la finition v1.40 dans le sas de 4-01 L’ABÎME : reflets violets de l’arme, halo des veines lumineuses adouci, poussière du faisceau qui scintille, coins de l’écran un peu plus creusés, sol bleu et violet à reflet central, bandeau 4-01 — L’ABÎME.',
    alt: 'Sas sombre du chapitre 4 L’ABÎME en 4-01 après la v1.40 : parois d’obsidienne à veines violettes, panneaux cyan au halo adouci, faisceau de lumière poussiéreux, sol réfléchissant bleu et violet, porte rouge au fond, revolver PIERCER aux reflets violets au premier plan à droite, HUD en bas.',
  },
  {
    id: 'v140-combat',
    src: 'img/captures/v140-combat.webp',
    title: 'FINITION VISUELLE — 1-04 SALLE DES PISTONS, COMBAT ET EFFETS',
    legend:
      'Après la finition v1.40 dans la salle des pistons de 1-04 : étalonnage braise, halo des hautes lumières plus doux avec traînée horizontale, explosion et anneaux de choc, traçante, éclat de bouche, gerbes d’étincelles sur les deux murs, braises montantes et poussière dans le faisceau, revolver PIERCER aux reflets cuivrés.',
    alt: 'Salle rouge du chapitre 1 LE PRÉLUDE en 1-04 SALLE DES PISTONS après la v1.40 : explosion orange au centre avec anneau de choc au sol, traçante vers la porte, éclat de bouche, étincelles sur les murs gauche et droit, braises au pied des murs, revolver PIERCER aux reflets cuivrés au premier plan à droite.',
  },
  {
    id: 'v139-pantheon',
    src: 'img/captures/v139-pantheon.webp',
    title: 'MARCHE VISUELLE — 5-01 LE PANTHÉON (SALLE CLAIRE)',
    legend:
      'Après la marche visuelle v1.39 dans le sas de 5-01 LE PANTHÉON : arme PIERCER un peu plus grande dans le coin inférieur droit, reflets d’acier réglés sur la lumière du chapitre, halo et lampes qui vacillent, poussière dans le faisceau de lumière, sol à reflets et HUD à panneaux.',
    alt: 'Sas clair du chapitre 5 LE PANTHÉON en 5-01 après la v1.39 : murs d’acier bleu à panneaux et rivets, faisceau de lumière poussiéreux, lampes dorées au plafond, sol réfléchissant à lignes jaunes, porte rouge au fond, revolver PIERCER agrandi au premier plan à droite, HUD à panneaux en bas.',
  },
  {
    id: 'v139-abime',
    src: 'img/captures/v139-abime.webp',
    title: 'MARCHE VISUELLE — 4-01 L’ABÎME (SALLE SOMBRE)',
    legend:
      'Après la marche visuelle v1.39 dans le sas de 4-01 L’ABÎME : reflets de l’arme teintés de violet par la lumière du chapitre, veines lumineuses des parois, poussière du faisceau turquoise, sol bleu et violet à reflet central, bandeau du niveau 4-01 — L’ABÎME.',
    alt: 'Sas sombre du chapitre 4 L’ABÎME en 4-01 après la v1.39 : parois d’obsidienne à veines violettes, panneaux lumineux cyan, faisceau de lumière poussiéreux, sol réfléchissant bleu et violet, porte rouge au fond, revolver PIERCER aux reflets violets au premier plan à droite, HUD à panneaux en bas.',
  },
  {
    id: 'v139-combat',
    src: 'img/captures/v139-combat.webp',
    title: 'MARCHE VISUELLE — 1-03 LE CONVOYEUR, COMBAT ET EFFETS',
    legend:
      'Après la marche visuelle v1.39 dans 1-03 LE CONVOYEUR : étalonnage braise, arme aux reflets cuivre plus grande à droite, explosion et anneau de choc, traçante, éclat de bouche, gerbes d’étincelles et impacts sur les murs et le sol, braises montantes au pied des murs, ennemi FILTH à gauche.',
    alt: 'Salle rouge du chapitre 1 LE PRÉLUDE en 1-03 après la v1.39 : explosion orange au centre avec anneau de choc, traçante vers la porte, éclat de bouche, étincelles et impacts sur les murs gauche et droit, ennemi FILTH à gauche, revolver PIERCER aux reflets cuivrés au premier plan à droite.',
  },
  {
    id: 'v138-pantheon',
    src: 'img/captures/v138-pantheon.webp',
    title: 'MARCHE VISUELLE — 5-01 LE PANTHÉON (SALLE CLAIRE)',
    legend:
      'Après la marche visuelle v1.38 dans le sas de 5-01 LE PANTHÉON : étalonnage ivoire sur les hautes lumières et ombres froides, courbe en S plus dense, halo doré teinté et traînée anamorphique horizontale sur les lampes et la porte rouge, contre-jour bleu pâle sur le mur gauche, reflets du sol, HUD à panneaux en dégradé.',
    alt: 'Sas clair du chapitre 5 LE PANTHÉON en 5-01 après la v1.38 : murs d’acier bleu à panneaux et rivets en relief, lampes dorées au plafond avec une traînée lumineuse horizontale, contre-jour bleu pâle à gauche, sol réfléchissant à lignes jaunes, porte rouge au fond, revolver PIERCER au premier plan, HUD à panneaux en bas.',
  },
  {
    id: 'v138-abime',
    src: 'img/captures/v138-abime.webp',
    title: 'MARCHE VISUELLE — 4-01 L’ABÎME (SALLE SOMBRE)',
    legend:
      'Après la marche visuelle v1.38 dans le sas de 4-01 L’ABÎME : virage ombres violettes et hautes lumières cyan propre au chapitre, veines lumineuses des parois qui pulsent avec une traînée turquoise horizontale, sol bleu et violet, reflet central sur le sas éclairé, poussière violette et bandeau du niveau 4-01 — L’ABÎME.',
    alt: 'Sas sombre du chapitre 4 L’ABÎME en 4-01 après la v1.38 : parois d’obsidienne à veines violettes en relief, panneaux lumineux cyan avec traînée horizontale, sol réfléchissant bleu et violet, porte rouge éclairée au fond, titre 4-01 — L’ABÎME, revolver PIERCER au premier plan, HUD à panneaux en bas.',
  },
  {
    id: 'v138-combat',
    src: 'img/captures/v138-combat.webp',
    title: 'MARCHE VISUELLE — 1-03 LE CONVOYEUR, COMBAT ET EFFETS',
    legend:
      'Après la marche visuelle v1.38 dans 1-03 LE CONVOYEUR : étalonnage braise (ombres lie-de-vin, hautes lumières orange), éclair de bouche avec traînée anamorphique, explosion et anneau de choc au centre, traçantes, gerbes d’étincelles et marques d’impact sombres avec volutes de fumée sur les deux murs et le sol, ennemi FILTH devant la porte.',
    alt: 'Salle rouge du chapitre 1 LE PRÉLUDE en 1-03 après la v1.38 : explosion orange au centre avec anneau de choc, deux traçantes vers la porte, éclat de bouche en étoile à droite, gerbes d’étincelles et impacts lumineux avec fumée sur les murs gauche et droit, ennemi FILTH devant la porte, revolver PIERCER au premier plan.',
  },
  {
    id: 'v137-pantheon',
    src: 'img/captures/v137-pantheon.webp',
    title: 'MARCHE VISUELLE — 5-01 LE PANTHÉON (SALLE CLAIRE)',
    legend:
      'Après la marche visuelle v1.37 dans le sas de 5-01 LE PANTHÉON : panneaux d’acier à joints et rivets en vrai relief (cartes de normales), contre-jour bleu pâle sur le mur gauche, plafond chauffé par les lampes dorées, sol réfléchissant, HUD à panneaux en dégradé et segments de vie en relief.',
    alt: 'Sas clair du chapitre 5 LE PANTHÉON en 5-01 après la v1.37 : murs d’acier bleu à panneaux et rivets en relief, contre-jour bleu pâle à gauche, lumières dorées au plafond, sol réfléchissant à lignes jaunes, porte rouge au fond, revolver PIERCER au premier plan, HUD à panneaux en bas.',
  },
  {
    id: 'v137-abime',
    src: 'img/captures/v137-abime.webp',
    title: 'MARCHE VISUELLE — 4-01 L’ABÎME (SALLE SOMBRE)',
    legend:
      'Après la marche visuelle v1.37 dans le sas de 4-01 L’ABÎME : contre-jour turquoise sur la paroi droite, reflets violets sur le sol mouillé, panneaux d’obsidienne à réseau de veines en relief, brume basse et poussière violette du chapitre.',
    alt: 'Sas sombre du chapitre 4 L’ABÎME en 4-01 après la v1.37 : parois d’obsidienne à veines violettes en relief, contre-jour turquoise à droite, sol réfléchissant bleu et violet, porte claire au fond, revolver PIERCER au premier plan, HUD à panneaux en bas.',
  },
  {
    id: 'v137-combat',
    src: 'img/captures/v137-combat.webp',
    title: 'MARCHE VISUELLE — 1-03 LE CONVOYEUR, COMBAT ET EFFETS',
    legend:
      'Après la marche visuelle v1.37 dans 1-03 LE CONVOYEUR : explosion à cœur chaud et anneau de choc au centre, traçante fine, gerbes d’étincelles et impacts lumineux sur les deux murs, reflets orangés sur le sol, panneaux de tôle à joints et rivets en relief, HUD à panneaux en dégradé.',
    alt: 'Salle rouge du chapitre 1 LE PRÉLUDE en 1-03 après la v1.37 : explosion orange et jaune au centre avec anneau de choc au sol, traçante lumineuse vers la porte, étincelles et impacts brillants sur les murs gauche et droit, murs de tôle à rivets en relief, revolver PIERCER au premier plan.',
  },
  {
    id: 'v136-pantheon',
    src: 'img/captures/v136-pantheon.webp',
    title: 'REFONTE VISUELLE — 5-01 LE PANTHÉON (APRÈS)',
    legend:
      'Après la refonte visuelle v1.36 dans le sas de 5-01 LE PANTHÉON : reflets plus nets sur les panneaux d’acier, contraste et saturation rehaussés, poussière dorée de l’ambiance, HUD à zones séparées (panneau rouge pour santé, dash et bras, panneau acier pour l’arme) et segments de vie plus lisibles.',
    alt: 'Sas du chapitre 5 LE PANTHÉON en 5-01 après la v1.36 : murs d’acier sombre à reflets bleutés, sol réfléchissant, lignes jaunes et porte rouge au fond, panneaux du HUD séparés en bas, revolver PIERCER au premier plan.',
  },
  {
    id: 'v136-abime',
    src: 'img/captures/v136-abime.webp',
    title: 'REFONTE VISUELLE — 4-01 L’ABÎME (APRÈS)',
    legend:
      'Après la refonte visuelle v1.36 dans le sas de 4-01 L’ABÎME : ogives d’obsidienne plus contrastées, reflets violets et turquoise plus nets, particules violettes de l’ambiance, halos du décor qui respirent, HUD à panneaux séparés.',
    alt: 'Sas sombre du chapitre 4 L’ABÎME en 4-01 après la v1.36 : parois d’obsidienne à reflets violets et turquoise, sol réfléchissant, porte claire au fond, panneaux du HUD séparés en bas, revolver PIERCER au premier plan.',
  },
  {
    id: 'v136-combat',
    src: 'img/captures/v136-combat.webp',
    title: 'REFONTE VISUELLE — 1-03 LE CONVOYEUR, COMBAT ET EFFETS (APRÈS)',
    legend:
      'Après la refonte visuelle v1.36 dans 1-03 LE CONVOYEUR : explosion à cœur blanc-chaud et anneau de choc, traçantes plus épaisses, gerbes d’étincelles colorées par arme sur les murs, éclat d’impact à droite, canon et crosse du revolver plus polis, braises de la Fournaise et HUD à panneaux séparés.',
    alt: 'Salle rouge du chapitre 1 LE PRÉLUDE en 1-03 après la v1.36 : explosion orange et jaune au centre avec anneau de choc au sol, traçante lumineuse, étincelles sur le mur gauche, impact brillant sur le mur droit, revolver PIERCER au premier plan.',
  },
];

/** Les captures v1.96 ouvrent la galerie, puis les v1.95, puis les v1.94, les v1.90, les v1.89, les v1.88, les v1.87, les v1.86, les v1.85, les v1.84, les v1.83, les v1.82, les v1.81, les v1.80, puis les v1.79, les v1.78, les v1.77, puis les v1.76, puis les v1.75, les v1.74, les v1.73, les v1.72, v1.70, v1.69, v1.68, v1.67, v1.66, v1.65, v1.64, v1.63, v1.62, v1.61, v1.60, v1.59, v1.58, v1.57, v1.56, v1.55, v1.54, v1.53, v1.52, v1.51, v1.50, v1.49, v1.48, v1.47 et le reste dans l’ordre existant. */
/** Les captures v1.88 ouvrent la galerie, puis les v1.87, les v1.86, les v1.85, les v1.84, les v1.83, les v1.82, les v1.81, les v1.80, puis les v1.79, les v1.78, les v1.77, puis les v1.76, puis les v1.75, les v1.74, les v1.73, les v1.72, v1.70, v1.69, v1.68, v1.67, v1.66, v1.65, v1.64, v1.63, v1.62, v1.61, v1.60, v1.59, v1.58, v1.57, v1.56, v1.55, v1.54, v1.53, v1.52, v1.51, v1.50, v1.49, v1.48, v1.47 et le reste dans l’ordre existant. */
export const GAME_CAPTURES: GameCapture[] = [
  ...CAPTURES.filter((capture) => capture.id.startsWith('v196-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v195-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v194-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v190-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v189-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v188-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v187-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v186-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v185-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v184-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v183-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v182-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v181-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v180-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v179-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v178-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v177-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v176-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v175-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v174-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v173-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v172-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v171-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v170-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v169-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v168-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v167-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v166-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v165-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v164-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v163-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v162-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v161-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v160-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v159-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v158-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v157-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v156-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v155-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v154-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v153-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v152-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v151-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v150-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v149-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v148-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v147-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v146-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v145-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v144-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v143-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v142-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v141-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v140-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v139-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v138-')),
  ...CAPTURES.filter((capture) => capture.id.startsWith('v137-')),
  ...CAPTURES.filter(
    (capture) =>
      !capture.id.startsWith('v196-') &&
      !capture.id.startsWith('v195-') &&
      !capture.id.startsWith('v194-') &&
      !capture.id.startsWith('v167-') &&
      !capture.id.startsWith('v166-') &&
      !capture.id.startsWith('v165-') &&
      !capture.id.startsWith('v164-') &&
      !capture.id.startsWith('v163-') &&
      !capture.id.startsWith('v162-') &&
      !capture.id.startsWith('v161-') &&
      !capture.id.startsWith('v160-') &&
      !capture.id.startsWith('v159-') &&
      !capture.id.startsWith('v158-') &&
      !capture.id.startsWith('v157-') &&
      !capture.id.startsWith('v156-') &&
      !capture.id.startsWith('v155-') &&
      !capture.id.startsWith('v154-') &&
      !capture.id.startsWith('v153-') &&
      !capture.id.startsWith('v152-') &&
      !capture.id.startsWith('v151-') &&
      !capture.id.startsWith('v150-') &&
      !capture.id.startsWith('v149-') &&
      !capture.id.startsWith('v148-') &&
      !capture.id.startsWith('v147-') &&
      !capture.id.startsWith('v146-') &&
      !capture.id.startsWith('v145-') &&
      !capture.id.startsWith('v144-') &&
      !capture.id.startsWith('v143-') &&
      !capture.id.startsWith('v142-') &&
      !capture.id.startsWith('v141-') &&
      !capture.id.startsWith('v140-') &&
      !capture.id.startsWith('v139-') &&
      !capture.id.startsWith('v138-') &&
      !capture.id.startsWith('v137-'),
  ),
];

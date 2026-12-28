// v1.73.0 : deux nouvelles espèces (LE CRIBLE 96e, L’ENTONNOIR 97e ; 95 → 97), un 22e gardien
// de salle (LE BATTANT, 7-04 LE PONT DE LAMES, LA PORTE DE CUIVRE, 295 PV, soin +40 PV, code coop 22 ;
// musée 21/21 → 22/22) et une 39e disposition de salle (LE PEIGNE, 2-10 LE BUTIN et 6-10 LE CŒUR DE LA MACHINE).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts. Légendes des captures écrites après ouverture des images.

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
      'enemyRoster.ts (type crible, vague v1.73) : 54 PV, 3,3 m/s, rayon 0,60 m, hauteur 1,95 m, couleur 0xe0a84a, cadavre 0x4a3620, soin 22, 540 points, chapitre 1 = LE PRÉLUDE, première apparition en 1-02 LES CENDRES, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiCrible) : il garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,2 s une grille de 3 × 3 cases centrée sur la position du joueur verrouillée au début de l’armement : huit cercles ocre 0xffc24a à liseré sombre, centrés à 2,4 m les uns des autres (de −2,4 à +2,4 m autour du point verrouillé), dont le rayon grandit de 0,8 à 1,2 m. La neuvième case, tirée au hasard à chaque armement (nextAtk, 0 à 8), reste creuse et n’est pas dessinée. À la fin des 1,2 s, 9 dégâts non parables une seule fois si tu es dans une des huit cases pleines (distance au centre d’un cercle ≤ 1,2 m, |Δy| < 2,6 m) ; la case creuse et tout ce qui est hors de la grille ne craignent rien. Frappe 0,3 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Placement forcé : 1-02 LES CENDRES (niveau 1), 3-03 LE CREUSET (22) et 7-07 LE LABYRINTHE D’ÉTAIN (66), à (p.x + 6,0 ; −8,5). L’AURÉOLE est la plus proche : un seul cercle au sol ; ici huit cercles et un trou.',
  },
  {
    num: '02',
    title: 'L’ENTONNOIR — 97e ESPÈCE, 50 PV, SON FRONT REVIENT DE 9 M VERS LUI',
    text:
      'enemyRoster.ts (type entonnoir, vague v1.73) : 50 PV, 3,2 m/s, rayon 0,62 m, hauteur 1,85 m, couleur 0x4ae0c8, cadavre 0x1c4a44, soin 21, 520 points, chapitre 4 = L’ABÎME, première apparition en 4-03 LE LAC NOIR, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiEntonnoir) : il garde 8 à 13 m à vue ; depuis 4 à 14 m et à vue, il s’arrête et télégraphie 1,0 s un cercle turquoise 0x4ae0c8 à liseré sombre sous lui, qui grandit de 0,8 à 9,0 m. À la fin des 1,0 s, un front repart de 9,0 m et se referme vers lui jusqu’à 2,4 m en 1,8 s (3,67 m/s) : 12 dégâts non parables, une seule touche par attaque, si le front passe sur toi (|distance au gardien − rayon du front| ≤ 0,6 m, |Δy| < 2,6 m). À moins de 1,8 m de lui (2,4 − 0,6), ou à l’intérieur du front, rien ne t’atteint : cours vers lui, laisse-le te dépasser. Frappe 1,8 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Placement forcé : 4-03 LE LAC NOIR (32), 5-06 LA COURONNE (45) et 7-08 LA FORGE DES PORTES (67), à (p.x − 6,0 ; −8,5). C’est l’inverse d’un anneau à esquiver : reculer ne sert à rien.',
  },
  {
    num: '03',
    title: 'LE BATTANT — 22e GARDIEN DE SALLE, 7-04 LE PONT DE LAMES (LA PORTE DE CUIVRE)',
    text:
      'bossData.ts (ROOM_BOSSES, id battant, chapitre 7 = LA PORTE DE CUIVRE, niveau 63 = 7-04 LE PONT DE LAMES) : 295 PV, type zone, soin +40 PV, 1 500 points (CFG.salle), code coop 22. enemies.ts (aiSalleBattant) : quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur) et le gardien surgit à (x ; zDoor + 5 m). DEUX TEMPS au même point verrouillé, lockX / lockZ posés au début du premier armement. LA LAME : armement 0,95 s, cinq cercles orange-rouge 0xff8a5a à liseré sombre de 1,3 m, centrés à 2,2, 4,7, 7,2, 9,7 et 12,2 m du gardien le long de la direction vers ta position verrouillée (cercles immobiles) ; 11 dégâts non parables si tu restes dans un cercle (distance au centre ≤ 1,3 m, |Δy| < 2,6 m) ; les cercles au-delà de la herse, hors du sol ou dans un bloc ne comptent pas et ne se dessinent pas. Puis LE BATTANT : armement 0,9 s, un grand cercle 0xff8a5a centré sur le même point verrouillé, qui grandit de 1,2 à 3,2 m ; 14 dégâts non parables si tu es dans le cercle à la fin (|Δy| < 2,6 m). Frappe 0,35 s, récupération 1,3 s (dégâts ×1,5), recharge 1,4 à 1,9 s ; il garde 8 à 13 m. À sa mort, la herse se rouvre et le soin +40 PV est donné. LA PORTE DE CUIVRE passe de deux à trois gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-06 LE LIEN).',
  },
  {
    num: '04',
    title: 'LE PEIGNE — 39e DISPOSITION, 2-10 LE BUTIN ET 6-10 LE CŒUR DE LA MACHINE',
    text:
      'level/level.ts (RoomLayout peigne, layoutBlocks) : cinq dents solides de 0,6 m × 2,2 m × 1,2 m (base y = 0), à z = −0,56 × longueur, décalées de dx = −3,8, −1,9, 0, +1,9 et +3,8 m autour du centre de la salle : passages de 1,3 m entre les dents. Deux niveaux seulement l’utilisent : 2-10 LE BUTIN (19, LE COFFRE) et 6-10 LE CŒUR DE LA MACHINE (59, LA MACHINE-MONDE). En 2-10 (x 1464, longueur 28) : zc = −15,68, dents de z −16,28 à −15,08 ; en 6-10 (x 5112) : zc = −16,8. Décor non solide (dressV173Layout) : pieds zébrés jaune et noir des dents, colonne de lumière au-dessus de la rangée, halos. Vérifié en 2-10 : les cinq dents bloquent droit à z −14,70, la marche par le passage à x0 + 0,95 passe jusqu’à z −17,48 ; le niveau 19 a été joué jusqu’au portail (gardien LA LITANIE, 218 PV, vaincu).',
  },
  {
    num: '05',
    title: 'COOP : TÉLÉGRAPHES tg PAR LE SNAPSHOT EXISTANT, VARIANTE 22 DU GARDIEN',
    text:
      'enemies.ts, netSnapshotEnemies / netApplyEnemies : aucun champ réseau nouveau, aucun changement du net. LE CRIBLE : jusqu’à 8 cercles 0xffc24a par le champ tg pendant son armement. L’ENTONNOIR : 1 cercle 0x4ae0c8 pendant l’armement, puis 1 cercle qui se referme de 9,0 à 2,4 m pendant le front. LE BATTANT : 5 cercles 0xff8a5a au plus au tempo 1 puis 1 cercle au tempo 2, par tg ; variante 22 du gardien dans le champ v (LE BATTANT, nom dans n) ; PV ×1,5 côté hôte : 443 PV (round(295 × 1,5)). Vérifié en vraie session à deux pages du build v1.73.0 avec la liaison locale de test ?test=1&local=1 (BroadcastChannel), pas PeerJS/WebRTC : LE CRIBLE en 1-02, l’invité reçoit 8 cercles tg (rayon 1,0 → 1,17) et 81/81 PV ; L’ENTONNOIR en 4-03, l’invité reçoit tg 0x4ae0c8 (5,72 puis 7,9 en attaque), 75/75 PV, 1 anneau visible ; LE BATTANT en 7-04, l’invité voit la variante « battant », le nom « LE BATTANT », 443 PV, tg 2 cercles 0xff8a5a (r 1,11) puis 1 cercle (r 3,05), 2 puis 1 anneaux visibles.',
  },
];

export const V173_SHOTS: V173Shot[] = [
  {
    id: 'v173-a',
    src: 'img/captures/v173-a.webp',
    title: 'LE CRIBLE ET SA GRILLE DE HUIT ANNEAUX AU SOL — 1-02 LES CENDRES (v1.73.0)',
    legend:
      'Salle de 1-02 LES CENDRES (LE PRÉLUDE), vue à la première personne, 1440×900. Au fond au centre, LE CRIBLE : petit ennemi cubique orange-ambre à corps en barreaux empilés, de face, dans une ouverture claire. Au sol, huit anneaux jaune vif à liseré noir (les cercles 0xffc24a du code, rayon 0,8 → 1,2 m) dessinent la grille de 3 × 3 : un grand anneau coupé par le bas de l’image, un à gauche au premier plan, un à droite coupé par l’arme, puis trois au milieu et deux au fond ; au centre-gauche, une case sombre cerclée de noir reste sans anneau jaune : c’est la case creuse, la seule où l’on ne craint rien. Décor : murs et piliers de rouille rouge sombre, sol de plaques brunes, cartouche « LES CENDRES » en haut à gauche sur une machine, paquet d’éclats jaunes pointus au sol à gauche, porte ouverte éclairée en bleu-vert au fond à gauche, caisses et panneaux clairs au fond à droite, arêtes jaune et noir à droite. Au premier plan à droite, l’arme du joueur, rougeâtre. La capture montre la grille complète dessinée, pas un impact ni un PV perdu.',
    alt: 'Capture v1.73-a : salle de 1-02 LES CENDRES, murs de rouille rouge sombre ; au sol huit anneaux jaune vif à liseré noir disposés en grille, une case sombre sans anneau au centre-gauche ; au fond au centre LE CRIBLE, petit ennemi orangé en barreaux ; cartouche « LES CENDRES » en haut à gauche ; arme du joueur au premier plan à droite.',
  },
  {
    id: 'v173-b',
    src: 'img/captures/v173-b.webp',
    title: 'LE BATTANT, 22e GARDIEN DE SALLE, ET SES CERCLES ORANGE AU SOL — 7-04 LE PONT DE LAMES (v1.73.0)',
    legend:
      'Salle de 7-04 LE PONT DE LAMES (LA PORTE DE CUIVRE), vue à la première personne, 1440×900. Au centre, LE BATTANT : gardien cubique orange-ambre, tête carrée à deux yeux clairs, carré lumineux pâle au torse, épaules et bras courts, jambes à bandes sombres, de face ; un halo cyan brille derrière son bras droit. À ses pieds, un disque jaune pâle au sol et un petit arc jaune. Devant lui, des cercles orange à liseré noir, traversés par un fin trait cyan-vert : un grand coupé par le bas à gauche, un au centre, un autre à gauche au fond près des caisses. Le télégraphe du code compte cinq cercles 0xff8a5a de 1,3 m au tempo 1 (LA LAME) puis un cercle de 1,2 → 3,2 m au tempo 2 (LE BATTANT) : l’image n’en montre que trois, les autres sont hors champ ou masqués. Décor : murs de métal vert-noir à rivets, deux piliers sombres, grand engrenage orange-jaune au mur à gauche, faisceaux de barres orange suspendus au plafond, caisses et fûts brun-rouge à gauche. Au premier plan à droite, l’arme gris-vert du joueur. La capture montre le gardien et des cercles au sol, pas un impact ni la herse.',
    alt: 'Capture v1.73-b : salle vert-noir de 7-04 LE PONT DE LAMES ; au centre LE BATTANT, gardien cubique orange-ambre à carré clair au torse ; devant lui des cercles orange à liseré noir traversés d’un trait cyan-vert ; grand engrenage orange au mur à gauche ; arme gris-vert au premier plan à droite.',
  },
  {
    id: 'v173-c',
    src: 'img/captures/v173-c.webp',
    title: 'LE PEIGNE, 39e DISPOSITION : LES DENTS SOUS LA COLONNE DE LUMIÈRE — 2-10 LE BUTIN (v1.73.0)',
    legend:
      'Salle de 2-10 LE BUTIN (LE COFFRE), vue à la première personne, 1440×900. Au centre, rangée de dents sombres — blocs de pierre gris-noir à pieds rayés jaune et noir — qui barrent la salle : quatre sont visibles sur les cinq du code, une à gauche, une au centre gauche sous un panneau holographique orange (cercle et triangle), une au centre et une à droite de celle-ci, les autres masquées ou hors champ. Une large colonne de lumière bleu pâle descend du plafond sur la rangée. Décor : murs bleu nuit à panneaux et grilles, poutres du plafond portant des tubes néon cyan et jaune, engrenage jaune au mur à droite, grand bloc orange à droite et silhouette orange claire derrière les dents, caisses de bois à gauche. Au sol, un grand disque translucide rouge-brun cerclé de bleu couvre le premier plan, avec un arc jaune coupé par le bas de l’image. Au premier plan à droite, l’arme gris-vert du joueur. La capture montre la rangée telle qu’elle apparaît en arrivant, pas le franchissement des passages ni la sortie.',
    alt: 'Capture v1.73-c : grande salle bleu nuit de 2-10 LE BUTIN ; au centre une rangée de dents sombres à pieds zébrés jaune et noir sous une colonne de lumière bleu pâle ; panneau holographique orange au-dessus d’une dent ; tubes néon cyan et jaune au plafond ; grand disque rouge-brun translucide au sol ; arme gris-vert au premier plan à droite.',
  },
];

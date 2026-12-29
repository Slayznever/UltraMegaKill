// v1.76.0 : deux nouvelles espèces (LES CISEAUX 102e, LA GIRANDOLE 103e ; 101 → 103), un 25e gardien
// de salle (LE RESSORT, 2-08 LA CHAMBRE FORTE, LE COFFRE, 260 PV, soin +40 PV, code coop 25 ;
// musée 24/24 → 25/25) et une 42e disposition de salle (LES STALLES, 3-03 LE CREUSET et 5-06 LA COURONNE).
// Vérification de commentaire : LE CALVAIRE est déjà corrigé depuis la v1.75 (les bras touchent le noyau,
// 2,45 − 1,35 = 1,10 m = demi-noyau) ; rien d’autre n’est corrigé.
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts. Légendes des captures écrites après ouverture des images.

export interface V176Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V176_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LES CISEAUX — 102e ESPÈCE, 50 PV, DEUX CERCLES CROISÉS : SEUL LE RECOUVREMENT FRAPPE',
    text:
      'enemyRoster.ts (type ciseaux, vague v1.76) : 50 PV, 3,0 m/s, rayon 0,56 m, hauteur 1,90 m, headY 1,66, headR 0,32, couleur 0x9a6ae0, cadavre 0x3c2a66, soin 21, 540 points, chapitre 2 = LE COFFRE (fromChapter 1), première apparition en 2-04 LE GRAND LIVRE, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiCiseaux, ciseauxPair) : ils gardent 8 à 13 m à vue ; depuis 5 à 14 m et à vue, ils s’arrêtent et télégraphient 1,1 s (CISEAUX_WINDUP) deux cercles violets 0x9a6ae0 à liseré sombre de rayon FIXE 3,0 m (CISEAUX_R) : le premier centré sur le point verrouillé (lockX / lockZ, ta position au début de l’armement), le second centré à 1,6 m (CISEAUX_OFF) de ce point sur l’axe qui va d’eux à toi, donc derrière toi, plus loin d’eux. Le rayon ne bouge pas : les deux disques se recouvrent en une lentille. À la fin des 1,1 s, 11 dégâts non parables une seule fois si tu es dans les DEUX cercles à la fois (distance à chacun des deux centres ≤ 3,0 m, |Δy| < 2,6 m) : être dans un seul des deux ne suffit pas à te protéger si tu restes dans la lentille. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. Placement forcé : 2-04 LE GRAND LIVRE (13) et 7-08 LA FORGE DES PORTES (67) à (p.x + 7,0 ; −8,5), 4-06 SANS FOND (35) à (p.x − 7,0 ; −8,5).',
  },
  {
    num: '02',
    title: 'LA GIRANDOLE — 103e ESPÈCE, 48 PV, TROIS DISQUES QUI TOURNENT AUTOUR DE TOI',
    text:
      'enemyRoster.ts (type girandole, vague v1.76) : 48 PV, 3,1 m/s, rayon 0,58 m, hauteur 1,92 m, headY 1,68, headR 0,31, couleur 0xff9a3c, cadavre 0x5a2c10, soin 22, 550 points, chapitre 1 = LE PRÉLUDE (fromChapter 0), première apparition en 1-05 LE DÉTROIT, vague de Survie 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). enemies.ts (aiGirandole, girandoleCentres) : elle garde 8 à 13 m à vue ; depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s (GIRANDOLE_WINDUP) trois disques orange 0xff9a3c à liseré sombre de rayon FIXE 1,5 m (GIRANDOLE_R), centrés à 3,0 m (GIRANDOLE_OFF) du point verrouillé (ta position au début de l’armement), à 120° l’un de l’autre ; ils tournent autour du point verrouillé à 60°/s (GIRANDOLE_SPIN = π/3 rad/s) pendant l’armement, puis se figent. À la fin des 1,1 s, 12 dégâts non parables une seule fois si tu es dans l’un des trois disques (distance à un centre ≤ 1,5 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s. Placement forcé : 1-05 LE DÉTROIT (4) à (p.x + 6,0 ; −8,5), 3-05 LA COULÉE (24) à (p.x − 6,5 ; −8,5), 5-06 LA COURONNE (45) à (p.x + 6,5 ; −8,5).',
  },
  {
    num: '03',
    title: 'LE RESSORT — 25e GARDIEN DE SALLE, 2-08 LA CHAMBRE FORTE (LE COFFRE), 260 PV, LA POUTRE',
    text:
      'bossData.ts (ROOM_BOSSES, id ressort, chapitre 2 = LE COFFRE (indice 1), niveau 17 = 2-08 LA CHAMBRE FORTE) : 260 PV, type zone, soin +40 PV, 1 500 points (CFG.salle), code coop 25. enemies.ts (aiSalleRessort) : quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur = −10,88 en 2-08, longueur 32) et LE RESSORT surgit à (x ; zDoor + 5 m) = (1320 ; −5,88) ; il garde 8 à 13 m à 0,55 × la vitesse de CFG.salle. UNE SEULE ATTAQUE, télégraphiée : LA POUTRE — une bande acier 0xa0c8ff à liseré sombre de 2,4 m de large (RESSORT_HALF = 1,2 m de part et d’autre de l’axe) et de 14,0 m de long (RESSORT_LEN), tendue de lui vers ta position verrouillée au début de l’armement (lockX / lockZ), pendant 1,1 s (RESSORT_WINDUP) ; six cercles d’acier 0xa0c8ff de 1,4 m (RESSORT_MARK_R) la marquent au sol, centrés de 1,2 à 13,2 m de lui (pas de 2,4 m). À la fin des 1,1 s, 13 dégâts non parables si tu es dans la bande (à 1,2 m ou moins de l’axe, entre lui et 14,0 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 1,3 s (dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,6 à 2,2 s. À sa mort, la herse se rouvre et le soin +40 PV est donné. LE COFFRE passe de trois à quatre gardiens (2-06 LE MOULIN, 2-07 LE VERROU, 2-08 LE RESSORT, 2-09 LE SOUPIRAIL) ; les sept chapitres comptent 3 (LE PRÉLUDE, LE PANTHÉON, LA PORTE DE CUIVRE) et 4 (LE COFFRE, LA FOURNAISE, L’ABÎME, LA MACHINE-MONDE) gardiens.',
  },
  {
    num: '04',
    title: 'LES STALLES — 42e DISPOSITION, 3-03 LE CREUSET ET 5-06 LA COURONNE',
    text:
      'level/level.ts (RoomLayout stalles, layoutBlocks) : deux rangées de trois blocs de pierre SOLIDES face à face, 1,4 m de large, 2,0 m de profondeur, 1,9 m de haut (base y = 0), à x = x + 2,4 et x − 2,4 m, à z = −0,50 l, −0,65 l et −0,80 l : allée centrale de 3,4 m (x de −1,7 à +1,7 m), passages latéraux de 6,9 m (salle de 10 m), 7,9 m (salle de 11 m) ou 8,9 m (salle de 12 m), jeux de 2,2 m (l = 28), 2,5 m (l = 30) ou 2,8 m (l = 32) entre deux blocs d’une même rangée. Deux niveaux seulement l’utilisent : 3-03 LE CREUSET (22, LA FOURNAISE, x 1608, largeur 10, longueur 28, hauteur 9, sans gardien de salle) et 5-06 LA COURONNE (45, LE PANTHÉON, x 4176, largeur 12, longueur 28, hauteur 10, sans gardien de salle). Dans les deux salles, les six blocs sont derrière z = −0,34 l (herse à −9,52) : le premier bloc est à 4,48 m derrière la herse, l’arène reste libre. Décor non solide (dressV176Layout) : liseré d’or 0xffd870 sur la crête de chacun des six blocs, liseré d’ivoire sur la face vers l’allée, halos or, lanterne d’ivoire dans l’allée centrale (halo et faisceau), arche d’acier, brume dorée basse, deux lampes à arc.',
  },
  {
    num: '05',
    title: 'VÉRIFICATION DE COMMENTAIRE : LE CALVAIRE EST DÉJÀ CORRIGÉ DEPUIS LA v1.75, RIEN D’AUTRE N’EST CORRIGÉ',
    text:
      'level/level.ts (commentaire de layoutBlocks, disposition calvaire, v1.74) : le commentaire dit maintenant, depuis la v1.75.0, que chaque bras touche le noyau (2,45 − 1,35 = 1,10 m = demi-noyau) et que la croix forme un bloc continu de 1,1 à 3,8 m du centre, soit 7,6 m d’un bout à l’autre. Il est relu et confirmé dans le code de la v1.76.0 ; aucune autre correction de commentaire n’a été trouvée ni faite en chemin. Aucune valeur, aucune boîte, aucun comportement ne change : les cinq blocs de 4-08 LES NOYÉS et 7-03 LA FONTE DES CLOCHES restent ceux de la v1.74.0.',
  },
];

// Captures 1440×900 du build v1.76.0 (canvas 3D seul, sans HUD), ouvertes et regardées avant rédaction des légendes.
export const V176_SHOTS: V176Shot[] = [
  {
    id: 'v176-a',
    src: 'img/captures/v176-a.webp',
    title: 'DEUX GRANDS ANNEAUX VIOLETS QUI SE RECOUVRENT AU SOL, ROBOT VIOLET AU FOND DEVANT LE PORTAIL (v1.76.0)',
    legend:
      'Salle sombre violette, vue à la première personne, 1440×900, sans HUD (image du canvas 3D seul). Au sol, deux grands anneaux violets à liseré sombre se recouvrent : l’anneau le plus proche occupe tout le bas de l’image, le second passe juste derrière lui, et leur recouvrement dessine une lentille sombre au centre. Ses bords gauche et droit sont coupés par le cadre. Au fond, au centre, un robot voxel violet se tient debout devant le portail, sous un panneau sombre dont le texte est trop petit pour être lu. Décor : plafond à poutres avec bandes lumineuses vert-cyan, murs couverts de motifs étoilés et de cadres, un losange jaune incliné sur le mur à gauche, des néons cyan et violets à gauche et à droite du fond, un cube jaune posé au sol à gauche du portail. Au premier plan à droite, un revolver gris-vert tenu à deux mains. La capture montre les deux anneaux violets au sol, pas un impact ni un PV perdu ; aucun nom d’espèce ni de niveau n’est lisible dans l’image.',
    alt: 'Capture v1.76-a : salle sombre violette ; au sol, deux grands anneaux violets à liseré sombre qui se recouvrent, l’un au premier plan barrant le bas de l’image, l’autre juste derrière, avec une lentille sombre au centre ; au fond, un robot voxel violet debout devant le portail sous un panneau au texte illisible ; plafond à poutres et bandes vert-cyan, losange jaune à gauche, néons cyan et violets, cube jaune au sol ; revolver gris-vert au premier plan à droite.',
  },
  {
    id: 'v176-b',
    src: 'img/captures/v176-b.webp',
    title: 'TROIS ANNEAUX ORANGE AU SOL, ROBOT ORANGE AU FOND SOUS LE PANNEAU « FONDERIE 09 » (v1.76.0)',
    legend:
      'Salle rouge-brun chaude, vue à la première personne, 1440×900, sans HUD (image du canvas 3D seul). Trois anneaux orange à liseré sombre sont posés au sol : un grand au premier plan à gauche, dont l’arc passe devant le joueur ; un deuxième plus loin, au milieu à gauche ; un troisième à droite, en partie caché par l’arme. Au fond, au centre, un petit robot voxel orange se tient debout dans l’embrasure du portail, sous un panneau sombre à cadre clair qui porte le texte « FONDERIE 09 ». Décor : murs et piliers de plaques brun-rouge à rivets, plafond bas à poutres et longues bandes orange, deux néons orange en diagonale au-dessus du fond, caisse basse et bloc clair à gauche, petit écran bleu allumé à droite, bande de sol jaune et noire au premier plan, reflet cyan sur le sol à gauche. Au premier plan à droite, un revolver gris-bleu. La capture montre les trois anneaux orange au sol pendant l’armement, pas un impact ni un PV perdu. Le seul nom écrit est celui du panneau, « FONDERIE 09 ».',
    alt: 'Capture v1.76-b : salle rouge-brun à murs et piliers de plaques à rivets ; trois anneaux orange à liseré sombre au sol, un grand au premier plan à gauche, un au milieu à gauche, un à droite derrière l’arme ; au fond, un petit robot voxel orange debout devant le portail, sous le panneau « FONDERIE 09 » ; bandes orange au plafond, néons orange en diagonale, écran bleu à droite, sol jaune et noir au premier plan ; revolver gris-bleu au premier plan à droite.',
  },
  {
    id: 'v176-c',
    src: 'img/captures/v176-c.webp',
    title: 'UNE CHAÎNE D’ANNEAUX CLAIRS DU ROBOT JUSQU’AU PREMIER PLAN, GRAND ROBOT GRIS À TÊTE JAUNE AU CENTRE (v1.76.0)',
    legend:
      'Salle vert-noir à murs quadrillés, vue à la première personne, 1440×900, sans HUD (image du canvas 3D seul). Au centre, un grand robot voxel gris clair se tient debout, de face : large buste et larges épaules gris, jambes grises, tête carrée grise surmontée de trois blocs jaunes ; un anneau orange entoure ses pieds, et une flaque bleu clair s’étend au sol à sa gauche. De lui jusqu’au premier plan court une chaîne d’anneaux clairs à liseré sombre, alignés en ligne droite : les plus lointains sont petits, les plus proches remplissent le bas de l’image et forment un couloir droit jusqu’au joueur. Une ligne jaune continue traverse le sol de part en part au milieu de ce couloir. Décor : grand mur du fond à grille sombre, murs latéraux couverts de cases lumineuses et de lignes bleues et orange, deux écrans cyan allumés à gauche, un cube jaune en haut à gauche, une caisse jaune et un cylindre cyan surmonté d’un disque bleu à droite. Au premier plan à droite, un revolver gris-vert. La capture montre la bande télégraphiée au sol, pas un impact ni un PV perdu ; aucun nom d’espèce ni de niveau n’est lisible dans l’image.',
    alt: 'Capture v1.76-c : salle vert-noir à murs quadrillés ; au centre, un grand robot voxel gris clair à large buste et tête carrée surmontée de trois blocs jaunes, debout dans un anneau orange ; du robot jusqu’au premier plan, une chaîne d’anneaux clairs à liseré sombre alignés en couloir droit ; ligne jaune continue au milieu du sol ; mur du fond à grille sombre, écrans cyan et cube jaune à gauche, caisse jaune et cylindre cyan à droite ; revolver gris-vert au premier plan à droite.',
  },
];

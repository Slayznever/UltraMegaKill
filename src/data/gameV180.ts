// v1.80.0 : deux nouvelles espèces (LE FILET 110e, LE VAN 111e ; 109 → 111), un 29e gardien de salle
// (LE MASSICOT, 3-05 LA COULÉE, LA FOURNAISE, 310 PV, type Zone, soin +40 PV, code coop 29 ; musée 29/29)
// et une 46e disposition de salle (LE CROISILLON, 5-09 LE SANCTUAIRE et 7-10 LA PORTE DE CUIVRE),
// plus une passe visuelle (modèles voxel de LE FILET, LE VAN et LE MASSICOT, télégraphes au sol,
// effets d'impact et de mort).
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Légendes des captures écrites après ouverture des images (captures 1440×900 avec le HUD du jeu).

export interface V180Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V180_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title:
      'LE FILET — 110e ESPÈCE, 48 PV, CERCLE TRAQUEUR INDIGO 0x8a7aff DE RAYON FIXE 2,6 m QUI GLISSE VERS TOI À 2,6 m/s PENDANT 1,1 s : 11 DÉGÂTS',
    text:
      'enemyRoster.ts (type filet, vague v1.80) : 48 PV, 3,0 m/s, rayon 0,60 m, hauteur 2,0 m, tête 1,72 / 0,32 m, couleur 0x8a7aff, cadavre 0x2a2450, soin 21, 545 points. enemies.ts (aiFilet) : un cercle traqueur indigo 0x8a7aff à liseré sombre, de rayon FIXE 2,6 m (FILET_R), est posé sur ta position au début de l’armement (lockX / lockZ). Pendant les 1,1 s de l’armement (FILET_WINDUP), le CENTRE du cercle glisse vers toi à 2,6 m/s (FILET_TRACK), en ligne droite, puis s’arrête. À la fin, 11 dégâts non parables (FILET_DMG) si tu es dans le cercle (distance au centre mobile ≤ 2,6 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s. Contre : le cercle va moins vite que ta course ; un pas de côté ou un dash le sème. Forcé en 2-03 COFFRE-FORT 02, 4-03 LE LAC NOIR et 6-08 LA DYNAMO ; Survie à partir de la vague 12.',
  },
  {
    num: '02',
    title:
      'LE VAN — 111e ESPÈCE, 54 PV, TÉLÉGRAPHE 1,0 s D’UN CERCLE FUCHSIA 0xff6ad8 DE 0,9 m, PUIS ANNEAU DE 0,9 À 5,6 m EN 0,9 s : 12 DÉGÂTS AU PASSAGE',
    text:
      'enemyRoster.ts (type van, vague v1.80) : 54 PV, 2,9 m/s, rayon 0,66 m, hauteur 2,12 m, tête 1,78 / 0,34 m, couleur 0xff6ad8, cadavre 0x4a1648, soin 22, 555 points. enemies.ts (aiVan) : télégraphe 1,0 s (VAN_WINDUP) d’un petit cercle fuchsia 0xff6ad8 à liseré sombre de 0,9 m (VAN_R0) à ses pieds ; puis un anneau qui grandit de 0,9 à 5,6 m (VAN_R1) en 0,9 s (VAN_T) et blesse AU PASSAGE : 12 dégâts non parables (VAN_DMG), une fois par lâcher, si ta distance à lui est à 0,55 m près du rayon courant (|distance − rayon| ≤ 0,55 m, |Δy| < 2,6 m). Récupération 0,9 s (VAN_RECOVER), recharge 2,8 à 3,6 s. Contre : dash vers lui après le passage, ou reste au-delà de 5,6 m ; sauter ne suffit pas. Forcé en 3-02 LES BRAISES, 5-02 LES COLONNES et 7-07 LE LABYRINTHE D’ÉTAIN ; Survie à partir de la vague 12.',
  },
  {
    num: '03',
    title:
      'LE MASSICOT — 29e GARDIEN DE SALLE, 3-05 LA COULÉE (LA FOURNAISE), 310 PV, TYPE ZONE, SOIN +40 PV : LE COULOIR PUIS LE POINÇON',
    text:
      'bossData.ts (ROOM_BOSSES, id massicot) : chapitre 3 LA FOURNAISE (le champ chapter: 2 du code est un index à partir de 0 ; le site affiche le numéro du chapitre), niveau 24 = 3-05 LA COULÉE, 310 PV, type Zone (attackType « zone »), soin +40 PV, code coop 29. enemies.ts (aiSalleMassicot) : LE COULOIR — deux rangées parallèles de quatre cercles cuivre 0xffb050 de 1,5 m, à 2,4 m de part et d’autre de l’axe gardien → ta position verrouillée, de 2,5 à 13,6 m, télégraphe 1,0 s, 13 dégâts ; le couloir central sous 0,9 m de l’axe et l’extérieur au-delà de 3,9 m sont sûrs. LE POINÇON — un cercle cuivre 0xffb050 de 3,2 m centré sur ta position, télégraphe 0,9 s, 15 dégâts. Récupération 1,4 s (dégâts subis ×1,5), recharge 1,5 à 2,0 s. Répartition réelle des 29 gardiens par chapitre : 4 / 4 / 5 / 4 / 4 / 4 / 4 (LA FOURNAISE en a cinq, les six autres chapitres quatre) ; musée 29/29.',
  },
  {
    num: '04',
    title:
      'LE CROISILLON — 46e DISPOSITION, CROIX SOLIDE AU CENTRE ET QUATRE COUVERTS BAS : 5-09 LE SANCTUAIRE ET 7-10 LA PORTE DE CUIVRE',
    text:
      'level/level.ts (RoomLayout croisillon, ROOM_LAYOUT_NAMES.croisillon = « LE CROISILLON », 46e ; FORCED_LAYOUT 48 et 69) : croix solide de deux murs de 6,0 × 2,4 × 0,8 m et 0,8 × 2,4 × 6,0 m au centre de la salle (z = −0,56 l), plus quatre couverts bas de 1,6 × 0,95 × 1,6 m à ± 3,2 m (z = −0,46 l et −0,76 l) ; 6 blocs solides au total. Active en 48 = 5-09 LE SANCTUAIRE et 69 = 7-10 LA PORTE DE CUIVRE. Les autres dispositions gardent leurs deux niveaux (LE PEIGNE reste en 19 et 59) ; HERSES DE CUIVRE n’est plus tirée par aucun niveau. Décor non solide (dressV180Layout) : liserés de cuivre sur la croix, halos orange aux quatre bras, liserés et couronnements des quatre couverts, halo au cœur de la croix, arche d’acier, brume basse et deux lampes à arc.',
  },
  {
    num: '05',
    title:
      'PASSE VISUELLE : MODÈLES VOXEL DE LE FILET, DU VAN ET DU MASSICOT, TÉLÉGRAPHES AU SOL, EFFETS D’IMPACT ET DE MORT',
    text:
      'engine/enemyModels.ts : LE FILET reçoit un modèle voxel dédié (tisseur de toile indigo : socle et pattes sombres, ventre et buste indigo, tête à masque clair et deux yeux blancs, deux bras portant un cadre de toile à montants luisants, échevaux croisés devant et capteur dorsal lumineux) ; LE VAN un modèle voxel (vanneur fuchsia : socle et pieds de fer sombre, tambour et caisse fuchsia, grille d’aérations luisantes devant, tête à deux yeux clairs, deux bras à pales, grand éventail dorsal à rayons et moyeu de lumière) ; LE MASSICOT un modèle dédié MASSICOT_BOSS (massicot de fonte et de cuivre : socle et patins sombres, bâti de fonte à deux montants, table de coupe claire, grand couteau de cuivre à tranchant luisant, tête à œil unique braise, deux bras à lames courtes), exporté à part et dessiné par un pool dédié (massicotVis) ; les autres gardiens gardent le modèle SALLE. engine/enemySprites.ts : LE FILET et LE VAN entrent dans NORMAL_SPRITE_TYPES et NORMAL_GLOW (halos 0x241c4a et 0x3a1236). Télégraphes au sol (groundRings / tg) : LE FILET 1 cercle indigo 0x8a7aff de 2,6 m au point verrouillé mobile pendant 1,1 s ; LE VAN 1 cercle fuchsia 0xff6ad8 de 0,9 m pendant l’armement puis l’anneau qui s’agrandit de 0,9 à 5,6 m en 0,9 s ; LE MASSICOT LE COULOIR (huit cercles cuivre 0xffb050 de 1,5 m en deux rangées parallèles décalées de 2,4 m de l’axe) pendant 1,0 s, LE POINÇON (un cercle cuivre 0xffb050 de 3,2 m au point verrouillé) pendant 0,9 s, et 1 anneau doré 0xffe08a en récupération. Effets d’impact : à la frappe, anneau (fx.ring) du rayon, vapeur (fx.steam), son « slam » (plus grave si la frappe touche) ; pour LE MASSICOT, un anneau par cercle du COULOIR ou un anneau de 3,2 m pour LE POINÇON. Effets de mort : cadavres voxel des deux espèces et du gardien (couleurs de cadavre 0x2a2450 pour LE FILET, 0x4a1648 pour LE VAN), avec les effets de mort communs du jeu (gerbe, éclat, onde de choc, poussière et cendre ; pour un gardien, double onde, éclairs et explosion) ; la v1.80 n’ajoute aucun nouvel effet de mort.',
  },
];

// Captures 1440×900 du build v1.80.0 (page du jeu avec son HUD), ouvertes et regardées avant rédaction des légendes.
export const V180_SHOTS: V180Shot[] = [
  {
    id: 'v180-a',
    src: 'img/captures/v180-a.webp',
    title: 'LE FILET, CRÉATURE VOXEL VIOLETTE À TÊTE ROSE VIF, ET SON GRAND CERCLE INDIGO/MAGENTA AU SOL — 2-03 COFFRE-FORT 02 (v1.80.0)',
    legend:
      'Salle bleue, cuivre et orange vue à la première personne, 1440×900, avec le HUD du jeu. En haut au centre, la consigne « ACTIVE LES SCEAUX DANS L’ORDRE : JAUNE → BLEU → ROUGE. ». À droite, sur un socle de briques cuivre, se tient une créature voxel violette à tête rose vif (deux yeux clairs, bras écartés, corps violet). Au premier plan, un grand cercle indigo et magenta à liseré sombre est tracé au sol et occupe le bas de l’image. Au fond, dans une colonne de lumière claire, le panneau « COFFRE-FORT 02 » surmonté du code 2-03. Au centre, un petit ennemi voxel vert près d’un socle noir ; à gauche, des structures et caisses orange, un panneau clair et des anneaux jaunes au sol ; au plafond, des néons bleus et des hexagones jaunes ; à droite, des caisses et un bloc vert lumineux. Au premier plan à droite, le revolver PIERCER. HUD : en haut à gauche « TEMPS 0:02 », « KILLS 0 · SECRETS 0/1 », « MORTS 0 · POINTS 0 » ; à droite « DESTRUCTIVE — STYLE » ; en bas à gauche « SANTÉ 100 », « DASH » et « FEEDBACKER » (avec « 2 CHANGER ») ; en bas à droite « REVOLVER PIERCER », « PRÉCIS. ALT. · RAYON TRAVERSANT CHARGÉ. » ; au bas de l’image, le bandeau « NIVEAU 2-03 — COFFRE-FORT 02 ». La capture montre la créature debout sur son socle et le grand cercle au sol, pas un impact ni un PV perdu.',
    alt: 'Capture v180-a : salle bleue, cuivre et orange avec le HUD du jeu ; consigne « ACTIVE LES SCEAUX DANS L’ORDRE : JAUNE → BLEU → ROUGE. » en haut ; à droite, créature voxel violette à tête rose vif sur un socle de briques cuivre ; au premier plan, grand cercle indigo et magenta à liseré sombre au sol ; au fond, panneau « COFFRE-FORT 02 » dans une colonne de lumière ; petit ennemi voxel vert au centre ; HUD TEMPS 0:02, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0, SANTÉ 100, FEEDBACKER, DESTRUCTIVE, REVOLVER PIERCER, bandeau « NIVEAU 2-03 — COFFRE-FORT 02 ».',
  },
  {
    id: 'v180-b',
    src: 'img/captures/v180-b.webp',
    title: 'LE MASSICOT, GARDIEN VOXEL DE CUIVRE ET D’ORANGE, FACE AU JOUEUR DANS 3-05 LA COULÉE, CERCLES CUIVRE AU SOL (v1.80.0)',
    legend:
      'Salle rouge et orange vue à la première personne, 1440×900, avec le HUD du jeu : sol rouge incandescent strié de veines claires, murs sombres, thème de la coulée de cuivre. Au centre, debout, LE MASSICOT : robot voxel orange et cuivre à tête carrée à deux yeux clairs, torse orange à panneau clair, bras tendus vers l’avant à pointes orange. À gauche, un robot voxel sombre à tablette bleue, puis de petits robots orange et jaune ; à droite, un robot voxel rose vif à carré clair sur le torse. Au sol, plusieurs grands cercles cuivre/jaune à liseré noir : deux à gauche, un à droite, un grand au premier plan ; des lignes jaunes partent du centre. Au centre de l’image, le dialogue « LE MASSICOT — MASSICOT DE LA COULÉE » et, juste dessous, « 310 PV · TYPE ZONE · SOIN +40 PV ». En haut au centre, la barre du boss « LE MASSICOT » avec « PHASE 1 ». Au premier plan à droite, le revolver PIERCER. HUD : en haut à gauche « TEMPS 0:06 », « KILLS 0 · SECRETS 0/1 », « MORTS 0 · POINTS 0 » ; à droite « DESTRUCTIVE — STYLE » ; en bas à gauche « SANTÉ 58 », « DASH » et « FEEDBACKER » (avec « 2 CHANGER ») ; en bas à droite « REVOLVER PIERCER », « PRÉCIS. ALT. · RAYON TRAVERSANT CHARGÉ. » ; au bas de l’image, le bandeau du niveau, en partie masqué par l’arme. La capture montre le gardien et les cercles cuivre au sol, pas un impact.',
    alt: 'Capture v180-b : salle rouge et orange à sol incandescent avec le HUD du jeu ; au centre, robot voxel orange et cuivre à tête carrée et deux yeux clairs, bras tendus à pointes orange (LE MASSICOT) ; à gauche un robot sombre à tablette bleue et de petits robots orange et jaune, à droite un robot rose vif à carré clair ; grands cercles cuivre/jaune à liseré noir au sol ; dialogue « LE MASSICOT — MASSICOT DE LA COULÉE », « 310 PV · TYPE ZONE · SOIN +40 PV » ; barre du boss « LE MASSICOT » et « PHASE 1 » ; HUD TEMPS 0:06, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0, SANTÉ 58, FEEDBACKER, DESTRUCTIVE, REVOLVER PIERCER.',
  },
  {
    id: 'v180-c',
    src: 'img/captures/v180-c.webp',
    title: 'LA CROIX SOMBRE ET LES DEUX COUVERTS DE DEVANT DANS 7-10 LA PORTE DE CUIVRE — LE CROISILLON (v1.80.0)',
    legend:
      'Salle vert-de-gris, cuivre et or vue à la première personne, 1440×900, avec le HUD du jeu. En haut au centre, la barre du boss de niveau « SENTINELLE ZONE » avec « PHASE 1 ». Au centre de l’image, le titre « 7-10 — LA PORTE DE CUIVRE » et le sous-titre « THE COPPER GATE · LE CROISILLON ». Au centre de la salle, un bloc cruciforme sombre se dresse devant une lueur claire ; de part et d’autre, deux couverts bas sombres à plaque claire sont placés en avant. Le sol est de cuivre brun-vert, avec de grands anneaux à liseré doré à gauche et à droite et une ligne claire qui mène au fond. Un petit ennemi voxel clair se tient près du centre. Aux murs, des rouages verts lumineux à gauche et à droite, des silhouettes de robots voxel à droite, une dalle jaune en haut à droite ; des tubes et des poutres cuivre traversent le plafond sombre. Au premier plan à droite, le revolver PIERCER. HUD : en haut à gauche « TEMPS 0:00 », « KILLS 0 · SECRETS 0/1 », « MORTS 0 · POINTS 0 » ; à droite « DESTRUCTIVE — STYLE » ; en bas à gauche « SANTÉ 100 », « DASH » et « FEEDBACKER » (avec « 2 CHANGER ») ; en bas à droite « REVOLVER PIERCER », « PRÉCIS. ALT. · RAYON TRAVERSANT CHARGÉ. » ; au bas de l’image, le bandeau « NIVEAU 7-10 — LA PORTE DE CUIVRE ». La capture montre la salle au début du niveau, avec la croix et les deux couverts de devant, pas un impact ni un PV perdu.',
    alt: 'Capture v180-c : salle vert-de-gris et cuivre avec le HUD du jeu ; barre du boss « SENTINELLE ZONE » et « PHASE 1 » en haut ; titre « 7-10 — LA PORTE DE CUIVRE », sous-titre « THE COPPER GATE · LE CROISILLON » ; au centre, bloc cruciforme sombre devant une lueur claire ; deux couverts bas sombres à plaque claire de part et d’autre ; sol de cuivre avec grands anneaux à liseré doré à gauche et à droite ; petit ennemi voxel clair près du centre ; rouages verts aux murs ; HUD TEMPS 0:00, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0, SANTÉ 100, FEEDBACKER, DESTRUCTIVE, REVOLVER PIERCER, bandeau « NIVEAU 7-10 — LA PORTE DE CUIVRE ».',
  },
];

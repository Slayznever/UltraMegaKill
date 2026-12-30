// v1.95.0 : trois nouvelles espèces (LE COFFRE 152e, LE GLAS 153e, LE PANTHÉON 154e ; 151 → 154),
// un 44e gardien de salle (LE REMOUS, 4-09 LA DERNIÈRE PORTE, 300 PV, type zone, soin +40 PV, code coop 44 ;
// musée 43/43 → 44/44), une 61e disposition de salle (LE CHANDELIER, 3-08 SCORIES et 5-04 LA NEF BLANCHE) et
// une passe d’arène (deux braseros allumés aux deux angles opposés du carré de 7,0 m, dans les 44 arènes de gardien).
// Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant n’est modifié ; aucun décor retiré.
// Chiffres relus dans game-src/src/game : enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts.
// Captures 1440×900 avec le HUD du jeu ; légendes relues sur les images avant publication.

export interface V195Shot {
  id: string;
  src: string;
  title: string;
  legend: string;
  alt: string;
}

export const V195_SHOTS: V195Shot[] = [
  {
    id: 'v195-a',
    src: 'img/captures/v195-a.webp',
    title: '2-02 SALLE DES COMPTES — LE COFFRE (152e ESPÈCE, COFFRE-FORT VOXEL BLEU) SOUS LE RÉTICULE ; CARTE « NOUVELLE ESPÈCE — LE COFFRE » ; DERRIÈRE LA HERSE, LA CITERNE (62e DISPOSITION)',
    legend:
      'Salle de 2-02 SALLE DES COMPTES (LE COFFRE, chapitre 2, niveau 11, disposition LA CITERNE, 62e disposition), build v1.96.0, vue à la première personne, HUD du jeu, 1440×900. Au centre, sous le réticule, LE COFFRE (152e espèce) : coffre-fort voxel bleu à serrure et poignée claires. À gauche, la carte « NOUVELLE ESPÈCE — LE COFFRE », avec l’accroche du code : « LE COFFRE — DISQUE 0X5AC8FF DE 3,4 M, 1,4 S, 15 DÉGÂTS : VISE LE DISQUE ET TIRE PENDANT L’ARMEMENT POUR LE BRISER ». Titre en haut : « 2-02 — SALLE DES COMPTES », sous-titre « THE LEDGER · LA CITERNE ». Derrière la herse, la 62e disposition, à z = −0,56 l : la cuve centrale solide (3,0 × 0,8 × 3,0 m) à liseré d’eau 0x6ad8ff et 0xe8f8ff avec halo d’eau, et de part et d’autre les deux auges basses (1,4 × 0,6 × 3,4 m) à x ∓ 3,4 m, liserées de cuivre 0xffb050 avec halo de cuivre. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, « PRÉCIS. ALT : RAYON TRAVERSANT CHARGÉ. », objectif « ACTIVE LES SCEAUX DANS L’ORDRE : ROUGE → JAUNE → BLEU. », TEMPS 0:00, KILLS 0, SECRETS 0/1, MORTS 0, POINTS 0, « DESTRUCTIVE » à droite. Remplace l’ancienne capture v195-a qui montrait LE GLAS avec la carte « NOUVELLE ESPÈCE — LE CHAROGNARD », espèce de la v1.84.',
    alt: 'Capture v195-a refaite en v1.96.0 : 2-02 SALLE DES COMPTES, LA CITERNE derrière la herse ; au centre, sous le réticule, LE COFFRE, coffre-fort voxel bleu ; carte « NOUVELLE ESPÈCE — LE COFFRE » à gauche ; HUD SANTÉ 100, REVOLVER PIERCER.',
  },
  {
    id: 'v195-b',
    src: 'img/captures/v195-b.webp',
    title: '4-09 LA DERNIÈRE PORTE — LE REMOUS, 44e GARDIEN DE SALLE (300 PV, TYPE ZONE, SOIN +40 PV) : BARRE « LE REMOUS · PHASE 1 », ANNEAU MAGENTA 0xb46cff DE 3,6 m À SES PIEDS, SCEAU D’ARÈNE DORÉ ET LES DEUX BRASEROS ALLUMÉS',
    legend:
      'Arène de 4-09 LA DERNIÈRE PORTE (L’ABÎME, chapitre 4, niveau 38, disposition LA COUR), build v1.95.0, vue à la première personne, HUD du jeu, 1440×900. En haut au centre, la barre du gardien : « LE REMOUS », jauge rouge, « PHASE 1 ». Au centre, LE REMOUS, 44e gardien de salle : tourbillon voxel de basalte violet (REMOUS_BOSS, 27 blocs), anneaux violets, moyeu clair et œil pâle. Autour de lui, au sol, l’anneau magenta 0xb46cff de 3,6 m de rayon : télégraphe de son attaque LE REMOUS (1,0 s d’armement, 13 dégâts dans les 3,6 m), en cours au moment de la prise. Au sol, le carré doré 0xffd27a du sceau d’arène (7,0 m de côté). Les deux braseros allumés ajoutés par la v1.95 sont aux deux angles opposés du carré : celui de gauche, derrière le gardien (petite flamme orange), et celui de droite, au premier plan (grande flamme orange et jaune pâle). Carte « NOUVELLE ESPÈCE — MALICIOUS FACE » à gauche. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, « PRÉCIS. ALT : RAYON TRAVERSANT CHARGÉ. », TEMPS 0:07, KILLS 11, SECRETS 0/1, MORTS 0, POINTS 659.',
    alt: 'Capture v1.95-b : LE REMOUS, 44e gardien de salle, tourbillon voxel violet ; barre « LE REMOUS », PHASE 1, en haut ; anneau magenta 0xb46cff de 3,6 m autour de lui ; sceau d’arène doré au sol ; braseros allumés à gauche derrière lui et à droite au premier plan ; HUD SANTÉ 100, REVOLVER PIERCER.',
  },
  {
    id: 'v195-c',
    src: 'img/captures/v195-c.webp',
    title: '3-08 SCORIES — LE CHANDELIER, 61e DISPOSITION (SLAG · LE CHANDELIER) : FÛT DE PIERRE 1,2 × 2,6 × 1,2 m À BARRE D’OR 0xffe08a AU SOMMET, DEUX COUPES BASSES 2,0 × 0,9 × 2,0 m À x ∓ 3,4 m, DERRIÈRE LA HERSE',
    legend:
      'Salle de 3-08 SCORIES (LA FOURNAISE, chapitre 3, niveau 27, disposition LE CHANDELIER, gardien LE LINGOT), build v1.95.0, vue à la première personne, HUD du jeu, 1440×900. Titre en haut : « 3-08 — SCORIES », sous-titre « SLAG · LE CHANDELIER ». Devant, derrière la herse, les trois volumes solides de la 61e disposition, à z = −0,56 l : au centre le fût de pierre (1,2 m de large, 2,6 m de haut, 1,2 m de long) dont le sommet porte une barre lumineuse carrée d’or 0xffe08a de 1,0 m (vue en losange) et un halo doré ; de part et d’autre les deux coupes basses (2,0 × 0,9 × 2,0 m) à x − 3,4 m et x + 3,4 m, liserées de cuivre 0xffb050 au sommet (y = 0,94 m) avec un halo de cuivre. Salle rouge de la Fournaise, brume chaude et particules dorées en suspension. Au sol, les barres dorées 0xffd27a du sceau d’arène de 3-08 (gardien existant LE LINGOT) et, à gauche, le cercle or 0xffb050 à liseré sombre de 4,2 m de LE LINGOT (LA COULÉE, gardien existant). Carte « NOUVELLE ESPÈCE — SOLDIER » à gauche. HUD : SANTÉ 100, DASH 3 plots, BRAS FEEDBACKER, REVOLVER PIERCER, objectif « TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS. », TEMPS 0:00, KILLS 9, SECRETS 0/1, MORTS 0, POINTS 710, « MULTIKILL ×9 +40 » au centre en bas.',
    alt: 'Capture v1.95-c : 3-08 SCORIES, titre « SLAG · LE CHANDELIER » ; au centre le fût de pierre à losange d’or, de part et d’autre les deux coupes basses à liseré de cuivre ; sol rouge de la Fournaise, barres dorées du sceau d’arène ; HUD SANTÉ 100, REVOLVER PIERCER.',
  },
];

export const V195_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE COFFRE — 152e ESPÈCE, 48 PV, 2,3 m/s, DISQUE 0x5ac8ff DE 3,4 m, 1,4 s, 15 DÉGÂTS : VISE LE CENTRE DU DISQUE ET TIRE PENDANT L’ARMEMENT POUR LE BRISER',
    text:
      'enemyRoster.ts (type coffre, vague v1.95) : 48 PV, 2,3 m/s, rayon 0,58 m, hauteur 1,90 m, headY 1,60, headR 0,29, couleur 0x5ac8ff, cadavre 0x1c3a4a, soin 20, 545 points, chapitre 2 = LE COFFRE (fromChapter 1), première apparition en 2-02 SALLE DES COMPTES, vague de Survie 12. enemies.ts (aiCoffre, COFFRE_R = 3,4 m, COFFRE_WINDUP = 1,4 s, COFFRE_DMG = 15, COFFRE_DEFUSE_RANGE = 16 m, COFFRE_AIM_COS = cos 12°, COFFRE_STRIKE = 0,35 s, COFFRE_RECOVER = 0,9 s) : il garde 9 à 14 m à vue et orbite entre les deux ; depuis 5 à 14 m, à vue et recharge finie (2,8 à 3,6 s), il s’arrête et télégraphie 1,4 s un disque 0x5ac8ff de 3,4 m au point verrouillé (ta position au début de l’armement). Pendant ces 1,4 s, le disque peut être brisé : au premier tir du joueur (player.shotSeq) dont le regard, à cet instant, pointe vers le centre du disque à 12° près ET à 16 m au plus, le disque se brise sans blesser. Sinon, à la fin : 15 dégâts non parables dans les 3,4 m (|Δy| < 2,6 m). Modèle voxel COFFRE (18 blocs), sprite et halo dans NORMAL_SPRITE_TYPES / NORMAL_GLOW. Forcé en 2-02 SALLE DES COMPTES (x + 2,2), 2-05 ARCHIVES FROIDES (−4,8), 2-06 LE PÉAGE (0) et 2-10 LE BUTIN (x + 2,2), à z = −8,5. En coop, l’hôte calcule pour tous : le disque sort par groundRings (champ tg du snapshot) et se brise de la même façon.',
  },
  {
    num: '02',
    title: 'LE GLAS — 153e ESPÈCE, 46 PV, 2,2 m/s, LOSANGE 0xc0a0ff DE 5,4 m DE DIAGONALE (2,7 m SUR CHAQUE AXE), 1,25 s, 16 DÉGÂTS : LES COINS DU CARRÉ DE 5,4 m SONT SÛRS',
    text:
      'enemyRoster.ts (type glas, vague v1.95) : 46 PV, 2,2 m/s, rayon 0,58 m, hauteur 1,90 m, headY 1,60, headR 0,29, couleur 0xc0a0ff, cadavre 0x2a1c44, soin 21, 555 points, chapitre 4 = L’ABÎME (fromChapter 3), première apparition en 4-02 LES FOSSES, vague de Survie 12. enemies.ts (aiGlas, GLAS_HALF = 2,7 m, GLAS_WINDUP = 1,25 s, GLAS_DMG = 16, GLAS_STRIKE = 0,35 s, GLAS_RECOVER = 0,9 s) : il garde 9 à 14 m à vue (2,2 m/s) ; depuis 5 à 14 m, à vue et recharge finie (2,6 à 3,4 s), il s’arrête et télégraphie 1,25 s un losange 0xc0a0ff de 5,4 m de diagonale (2,7 m du centre sur chaque axe) centré sur ta position au début de l’armement ; le télégraphe est un cadre carré de 3,8 m de côté tourné de 45° (7e champ = 3 dans groundRings, rayon 1,91 m). À la fin : 16 dégâts non parables à la cible encore dans le losange (|Δx| + |Δz| ≤ 2,7 m, |Δy| < 2,6 m) : les coins du carré circonscrit (2,7 m sur x ET 2,7 m sur z) sont sûrs. Modèle voxel GLAS (17 blocs : cloche de L’Abîme à rebord 0xc0a0ff, plaque avant à lueur pâle, jupe évasée). Forcé en 4-02 LES FOSSES (x + 6,0), 4-03 LE LAC NOIR (x + 0,2), 4-09 LA DERNIÈRE PORTE (x + 0,2) et 4-10 LE CŒUR DE L’ABÎME (x + 0,2), à z = −8,5. En coop, l’hôte calcule pour tous ; le cadre carré sort par groundRings (champ tg) et le cadre est tourné de 45° chez l’invité aussi.',
  },
  {
    num: '03',
    title: 'LE PANTHÉON — 154e ESPÈCE, 56 PV, 2,6 m/s, ONDE D’ORGUEIL : DISQUE 0xffe08a DE 4,0 m, 1,3 s, 16 DÉGÂTS — GLISSE (GLISSADE) AU MOMENT DE LA FRAPPE POUR PASSER DESSOUS',
    text:
      'enemyRoster.ts (type pantheon, vague v1.95) : 56 PV, 2,6 m/s, rayon 0,60 m, hauteur 2,00 m, headY 1,72, headR 0,30, couleur 0xffe08a, cadavre 0x3a2e14, soin 23, 560 points, chapitre 5 = LE PANTHÉON (fromChapter 4), première apparition en 5-02 LES COLONNES, vague de Survie 12. enemies.ts (aiPantheon, PANTHEON_R = 4,0 m, PANTHEON_WINDUP = 1,3 s, PANTHEON_DMG = 16, PANTHEON_STRIKE = 0,35 s, PANTHEON_RECOVER = 0,9 s) : elle garde 9 à 14 m à vue ; depuis 5 à 14 m, à vue et recharge finie (3,0 à 3,8 s), elle s’arrête et télégraphie 1,3 s un disque 0xffe08a de 4,0 m centré sur ta position au début de l’armement. À la fin : 16 dégâts non parables à toute cible encore dans les 4,0 m (|Δy| < 2,6 m), SAUF au joueur en glissade (player.sliding vrai) au moment de la frappe : l’onde passe au-dessus de lui. La glissade est une action d’esquive à déclencher juste avant la frappe, pas une sortie de la zone. Modèle voxel PANTHEON (18 blocs : statue de marbre doré, couronne de laurier rayonnante, paume levée, socle à deux degrés). Forcée en 5-02 LES COLONNES (x + 2,2), 5-03 LE CHŒUR DE MARBRE (−4,8), 5-07 LE TRÔNE VIDE (x + 2,2) et 5-10 L’ŒIL DE DIEU (x + 2,2), à z = −8,5. En coop, l’hôte calcule pour tous, disque par groundRings.',
  },
  {
    num: '04',
    title: 'LE REMOUS — 44e GARDIEN DE SALLE, 4-09 LA DERNIÈRE PORTE (CHAPITRE 4 L’ABÎME), 300 PV, TYPE ZONE : LA NOYADE (DISQUE 0x7a4cd8 DE 4,2 m AU POINT VERROUILLÉ, 1,3 s, 16 DÉGÂTS) ET LE REMOUS (DISQUE 0xb46cff DE 3,6 m AUTOUR DE LUI, 1,0 s, 13 DÉGÂTS), RÉCUPÉRATION 1,4 s À ×1,5 APRÈS CHAQUE ATTAQUE',
    text:
      'bossData.ts (ROOM_BOSSES, id remous) : LE REMOUS, sous-titre « Le tourbillon de la Dernière Porte », 44e et dernière entrée de ROOM_BOSSES, 6e gardien du chapitre 4 L’ABÎME (champ chapter = 3, indice 3, donc chapitre 4), niveau 38 = 4-09 LA DERNIÈRE PORTE, 300 PV, type zone (attackTypes zone), soin +40 PV. Répartition des 44 gardiens : 5/5/6/6/5/7/10. enemies.ts (aiSalleRemous, REMOUS_BOSS 27 blocs, pool remousVis, code coop 44, ROOM_BOSS_NAMES.remous = REMOUS) : LES DEUX ATTAQUES ALTERNENT (patternCount 0 puis 1), toutes deux non parables et tracées au sol (groundRings, champ tg en coop) — 1) LA NOYADE : 1,3 s (REMOUS_LOCK_WINDUP), disque 0x7a4cd8 de 4,2 m (REMOUS_LOCK_R) au point verrouillé (ta position au début de l’armement) ; à la fin, 16 dégâts (REMOUS_LOCK_DMG) dans les 4,2 m (|Δy| < 2,6 m) : sors des 4,2 m ; 2) LE REMOUS : 1,0 s (REMOUS_SELF_WINDUP), disque 0xb46cff de 3,6 m (REMOUS_SELF_R) centré sur lui ; à la fin, 13 dégâts (REMOUS_SELF_DMG) dans les 3,6 m : recule hors des 3,6 m. Frappe 0,35 s (REMOUS_STRIKE), puis récupération de 1,4 s (REMOUS_RECOVER) : pendant cette fenêtre ses dégâts subis sont multipliés par 1,5 et un anneau doré grandit de 1,5 à 2,5 m à ses pieds ; recharge 2,0 à 2,8 s ; il garde 8 à 13 m à 0,5 × CFG.salle.speed et attaque à moins de 26 m. À sa mort : la herse se lève (setRoomDoorClosed(false)), soin +40 PV (player.heal(40, false) — et +40 à l’invité en coop hôte), entrée du musée (44/44, code 44). Compteurs : 44 gardiens (5/5/6/6/5/7/10), 114 boss (70 de niveau + 44 de salle).',
  },
  {
    num: '05',
    title: 'LE CHANDELIER — 61e DISPOSITION : FÛT CENTRAL 1,2 × 2,6 × 1,2 m À (x ; cz), DEUX COUPES BASSES 2,0 × 0,9 × 2,0 m À (x ∓ 3,4 ; cz ± 1,8), TROIS VOLUMES SOLIDES DERRIÈRE LA HERSE, EN 3-08 SCORIES ET 5-04 LA NEF BLANCHE',
    text:
      'level/level.ts (RoomLayout chandelier, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 27 et 43, layoutBlocks, dressV195Layout), levels.ts (ROOM_LAYOUT_COUNT = 61) : 61e disposition, LE CHANDELIER. La 3-08 SCORIES (27) quitte LA NEF (qui reste à la 1-04 SALLE DES PISTONS, 3) et la 5-04 LA NEF BLANCHE (43) quitte LA ROTONDE (qui reste à la 5-08 LES MARCHES D’OR, 47) ; LA COUR reste en 4-09 LA DERNIÈRE PORTE. Trois volumes SOLIDES derrière la herse, à z = cz = −0,56 l : le fût central (1,2 m de large, 2,6 m de haut, 1,2 m de long) à (x ; cz) ; les deux coupes basses (2,0 × 0,9 × 2,0 m) à (x − 3,4 ; cz + 1,8) et (x + 3,4 ; cz − 1,8). Deux jours de 1,8 m entre le fût et chaque coupe, deux couloirs de flanc de plus de 2,7 m (salle de 10 à 12 m de large) et un passage central derrière le fût ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres : le décor le plus avancé s’arrête au-delà de la herse. Dressage (dressV195Layout) : barre lumineuse carrée d’or 0xffe08a de 1,0 m au sommet du fût (y = 2,64 m), barres de cuivre 0xffb050 de 1,8 m au sommet des deux coupes (y = 0,94 m), trois halos (or au fût, cuivre aux coupes), brume basse ; aucune lampe dynamique en plus. Cheminement vérifié par parcours en largeur sur les 3-08 (11 × 30 m) et 5-04 (11 × 32 m) : tous les points de l’arène, des flancs, des jours et de l’arrière du fût sont atteints ; la sortie reste atteignable à pied.',
  },
  {
    num: '06',
    title: 'PASSE D’ARÈNE 3D — LES ARÈNES RESPIRENT : DEUX BRASEROS ALLUMÉS AUX DEUX ANGLES OPPOSÉS DU CARRÉ DE 7,0 m, DANS LES 44 ARÈNES DE GARDIEN DE SALLE, SANS DÉCOR RETIRÉ NI LAMPE EN PLUS',
    text:
      'level/level.ts (bloc if (roomBossForLevel(info.index)), après le sceau d’arène 0xffd27a de la v1.94, conservé tel quel) : un seul ajout de décor, commun aux 44 arènes de gardien de salle (les 43 gardiens précédents et LE REMOUS) — DEUX BRASEROS ALLUMÉS, posés en diagonale aux deux angles du carré de 7,0 m : (x − 3,5 ; sealZ − 3,5) et (x + 3,5 ; sealZ + 3,5), où sealZ = zDoor + 5,0 et zDoor = −0,34 l. Chaque brasero : piédestal et cuve de fer (base 0,46 × 0,10 × 0,46 m, fût 0,22 × 0,90 × 0,22 m, cuve 0,72 × 0,28 × 0,72 m, decoMat 0x2e2620, décor non solide), braise 0xff8a3a (lightBar 0,5 × 0,06 × 0,5 m à y = 1,2 m), deux flammes en cônes additifs (cône extérieur ambre 0xffa050, cône intérieur pâle 0xfff0c0) qui vacillent par pulsers, et un halo additif 0xffa050 (addGlow). Rien d’autre ; aucune lampe dynamique en plus (pas de PointLight) : les 8 lampes restent 8 ; aucun décor existant n’est retiré. Contrôle de trame (profile(24, 6), qualité medium, 1440×900, navigateur cloud, ANGLE Metal sur Apple M4 Pro) : arène de 4-09 LA DERNIÈRE PORTE, LE REMOUS en combat — médiane 31,8 ms au total, p95 43,8 ms, 276 appels, 95 794 triangles, 8 lampes. Les 8 lampes sont identiques à la v1.94 ; aucun décor retiré, aucune qualité baissée.',
  },
];

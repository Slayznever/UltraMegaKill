// VAGUE 73 — lecture de la v1.59.0 (commit jeu be12ec1, site 9c61519) : ce qui change, ce qui est
// vérifié dans game-src, ce qui ne l'est pas, verdict, et les corrections apportées au texte site
// du chat jeu (légendes des captures v159-a et v159-b réécrites d'après les images, position du
// muret de COULOIR DES MARTYRS, dispositions antérieures de 5-02 et 5-06).
// Relu le 2026-12-27 dans enemies/enemies.ts, enemyRoster.ts, level/level.ts, levels.ts,
// engine/enemyModels.ts, game.ts, version.ts et src/data/gameLayouts.ts
// (game-src non modifié par ce lot de site).

export interface V159Check {
  id: string;
  num: string;
  name: string;
  chapter: string;
  hp: string;
  role: string;
  speed: string;
  /** Ce que le chat jeu annonce. */
  does: string;
  /** Ce que dit le code, relu. */
  counter: string;
  /** Errata, réserve ou ce qui n'est pas vérifié. */
  where: string;
  /** Verdict, affiché comme champ séparé. */
  close: string;
  source: string;
}

export const V159_VERDICT = {
  intro:
    'Chaque chiffre et chaque nom ci-dessous sont relus dans game-src (version 1.59.0, commit be12ec1) : enemies/enemies.ts, enemyRoster.ts, level/level.ts, levels.ts, engine/enemyModels.ts, game.ts, version.ts, et src/data/gameLayouts.ts pour les dispositions. La v1.59.0 est un lot de contenu seul : deux espèces (LE BOUTOIR 73e, LA RONDE 74e), une 28e disposition (COULOIR DES MARTYRS), aucun chiffre existant touché. Tous les chiffres, noms, couleurs, dimensions et compteurs annoncés par le chat jeu sont justes. Quatre points de rédaction ont été corrigés ici : les légendes des captures v159-a et v159-b (réécrites d’après les images), la position du muret dans la fiche COULOIR DES MARTYRS, et les dispositions que 5-02 et 5-06 avaient avant la v1.59.',
  verified:
    'VÉRIFIÉ PAR LECTURE DU CODE : levels.ts : 3-03 LE CREUSET, 3-05 LA COULÉE, 3-07 LE MARTEAU, 3-08 SCORIES (LA FOURNAISE) ; 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE, 6-08 LA DYNAMO (LA MACHINE-MONDE) ; 5-02 LES COLONNES et 5-06 LA COURONNE (LE PANTHÉON). enemyRoster.ts : 74 entrées, LE BOUTOIR 73e (52 PV, 3,0 m/s, rayon 0,66, hauteur 2,2, headY 1,94, headR 0,34, couleur 0xb0543a, cadavre 0x4a2418, soin 22, 540 points, fromChapter 2, since 3-03, survivalWave 12) et LA RONDE 74e (44 PV, 2,9 m/s, rayon 0,6, hauteur 2,05, headY 1,64, headR 0,32, couleur 0x7a6ab0, cadavre 0x2c2448, soin 22, 560 points, fromChapter 5, since 6-02, survivalWave 12). enemies.ts : aiBoutoir (spawn 0,45 s ; garde 8 à 14 m ; arme quand 5 ≤ dist < 16 m et canSee ; armement 0,95 s ; axe verrouillé weighX/weighZ ; charge 19 m/s, fin si mur, chargeDist > 16 ou stateTime > 1,4 s ; coup unique à dist < 1,9 m : damagePlayer(15), poussée 12, addShake(0,36) ; récupération 1,0 s ; recharge rand(3,0 ; 3,8) ; groundRings : six cercles 0xff5a3c, 6e champ tg = 1, centrés à 2,4 + 2,6·(i − 1) m, rayon 1,0 + k·0,5 m) et aiRonde (garde 9 à 14 m ; arme quand 5 ≤ dist < 15 m et canSee ; windup 0,95 s, cercle 0xc9a0ff tg = 1, rayon 1,4 → 2,4 m à lockX/lockZ ; à la fin : joueur à 2,4 m ou moins du point verrouillé → damagePlayer(8) + addShake(0,12), sinon clic ; nextAtk 0 → 1 → 2, re-verrouillage sur la position courante ; après le 3e : état attack 0,35 s (immobile), recharge rand(3,0 ; 3,8)). game.ts : pool Survie vague ≥ 12, plafond 1 jusqu’à la vague 15, 2 dès la vague 16. level.ts : V159_FORCED 22, 24, 26, 27 (LE BOUTOIR) et 51, 53, 54, 57 (LA RONDE), huitième emplacement à (p.x − 4,0 ; −5,5) ; V159_POOL_CHAPTER [[2, boutoir, 1], [5, ronde, 1]] (paliers 2 à 5, c’est-à-dire index de stage 1 à 4) ; RoomLayout martyr, ROOM_LAYOUT_NAMES.martyrs = « COULOIR DES MARTYRS », FORCED_LAYOUT 41 et 45 ; layoutBlocks : huit blocs solides (marbre) ; dressV159Layout : tout en collide = false, or 0xffd870, ivoire 0xfff2d8 ; src/data/gameLayouts.ts : 28 dispositions, martyrs → 5-02, 5-06. version.ts : GAME_VERSION 1.59.0, GAME_UPDATED 2026-12-27. Compteurs : 74 espèces, 28 dispositions, 70 niveaux, 70 boss de niveau, 16 gardiens de salle, 86 boss, 57 crânes, 10 ambiances, musée 16/16 (les compteurs autres que les espèces et les dispositions sont inchangés depuis la v1.58 et n’ont pas été touchés par le lot).',
  notVerified:
    'NON VÉRIFIÉ : aucune partie jouée à la main ; les relevés « contrôlés en jeu » du chat jeu (armement 1,717 → 2,667 s, charge 16,15 m, 100 → 85 PV ; trois coups de 8 à 2,733, 3,683 et 4,633 s, 100 → 76 PV ; recharges 3,58 et 3,66 s ; positions imposées (1604 ; −5,5) en 3-03, (4532 ; −5,5) en 6-02, etc. ; traversée de 5-02 à pied jusqu’au portail, LE PORTIER DU CIEL tué, « NIVEAU TERMINÉ » ; LE BOUTOIR tué en 81 images, LA RONDE en 65 images ; instantané coop avec tg présent pour les deux espèces) viennent du chat jeu et n’ont pas été rejoués ici ; la trame 6-06 HAUTE (11,4 ms / 16,0 ms sur une seule passe, navigateur cloud ANGLE Metal Apple M4 Pro, 1440×900, graine 20261227) est celle annoncée par le chat jeu et n’a pas été rejouée ici ; le ressenti (lisibilité du couloir rouge en LA FOURNAISE, des cercles violets en LA MACHINE-MONDE, équilibrage des deux espèces, intérêt de combat de COULOIR DES MARTYRS en 5-02 et 5-06) n’est pas testé ; la coop à deux machines réelles n’est pas testée ; les légendes des captures sont écrites d’après les images, pas d’après une nouvelle capture.',
  errata:
    'CORRECTIONS AU TEXTE SITE DU CHAT JEU (aucun chiffre faux) : (1) Légende v159-a : le texte annonçait « deux disques jaunes cerclés d’orange » alors que l’image ne montre qu’un seul grand anneau jaune, coupé par le bord haut ; « bras à pinces » n’est pas visible (le modèle BOUTOIR, enemyModels.ts, a des étaux aux poings, barre lumineuse 0xff5a3c, pas de pinces) ; la « caisse noire à bande jaune » est un bloc noir à barre jaune terminée par un cube jaune ; le fond montre une porte à cadre sombre laissant voir une grille jaune-vert, surmontée d’un panneau rouge à marques blanches ; les blocs des flancs sont sombres, pas gris. (2) Légende v159-b : « banderoles claires pendues en hauteur » est faux : ce sont les pans d’un toit vitré turquoise pâle (verrière) à gauche, le plafond orange à poutres à droite ; « tête-cloche plus claire, barre lumineuse » est imprécis : tête violet sombre surmontée d’une cloche lilas, épaules lilas, torse et jupe sombres ; l’anneau du premier plan est rose-lilas pâle ; une caisse brun-rouille est à gauche. (3) Fiche COULOIR DES MARTYRS : le muret (3,2 × 0,95 × 0,8) est à x − 4,0 m, z = −0,80 l, c’est-à-dire derrière le couloir, à 4 m à gauche du centre, et non sur le flanc gauche (le flanc gauche est à x − (w − 2,2), où sont les deux blocs de couvert) ; le commentaire de level.ts dit « sur le flanc gauche à x − 4,0 m », le site suit maintenant la géométrie. (4) « Avant la v1.59, ni 5-02 ni 5-06 n’avaient de disposition imposée » est exact mais incomplet : 5-02 était tirée en COULOIR CENTRAL et 5-06 en SALLE OUVERTE, et toutes deux sortent de ces listes dans src/data/gameLayouts.ts. Le reste de l’annonce (noms, PV, vitesses, rayons, hauteurs, couleurs, gardes 8-14 m et 9-14 m, armement 5-16 m et 5-15 m, télégraphes 0,95 s, cercles, dégâts 15 et 8, secousses 0,36 et 0,12, poussée 12, récupération 1,0 s, 0,35 s, recharges 3,0-3,8 s, Survie vague 12 et plafond 2 dès la vague 16, huit blocs solides et dimensions, décor collide = false, compteurs, version) est juste.',
  verdict:
    'VERDICT : le lot jeu est conforme à ce qui est annoncé. LE BOUTOIR et LA RONDE sont relus attaque par attaque, COULOIR DES MARTYRS bloc par bloc, aucun chiffre existant touché, compteurs justes (74 espèces, 28 dispositions, 86 boss, musée 16/16). La trame 6-06 HAUTE est une non-régression sur une seule passe, pas un gain, et le texte le dit : la salle 6-06 garde sa disposition et son décor, mais le pool du chapitre 6 reçoit LA RONDE, donc son tirage aléatoire peut changer (12 vivants au départ, 10 à la fin dans cette passe contre 12 et 11 en v1.58). Les corrections portent sur les légendes des captures et deux précisions de rédaction, pas sur les chiffres. À juger en jeu manuel.',
};

export const V159_CHECKS: V159Check[] = [
  {
    id: 'boutoir',
    num: '01',
    name: 'LE BOUTOIR — CHARGE EN COULOIR, CHAPITRE 3 (LA FOURNAISE)',
    chapter: 'enemyRoster.ts (73e espèce) et enemies/enemies.ts — niveaux 3-03 LE CREUSET, 3-05 LA COULÉE, 3-07 LE MARTEAU, 3-08 SCORIES',
    hp: '52 PV',
    role: 'Garde 8 à 14 m ; couloir rouge 0xff5a3c de six cercles 1,0 → 1,5 m sur 16 m ; charge 19 m/s, 15 dégâts non parables à 1,9 m ou moins',
    speed: 'Télégraphe 0,95 s · charge 1,4 s au plus · récupération 1,0 s · recharge 3,0 à 3,8 s · 3,0 m/s · Survie vague 12',
    does:
      'Annonce : 52 PV, 3,0 m/s, rayon 0,66, hauteur 2,2, headY 1,94, headR 0,34, couleur 0xb0543a, cadavre 0x4a2418, soin 22, 540 points ; 3-03, 3-05, 3-07, 3-08 ; garde 8-14 m, armement 5-16 m, télégraphe 0,95 s, couloir rouge 0xff5a3c, six cercles 1,0 → 1,5 m à 2,4 / 5,0 / 7,6 / 10,2 / 12,8 / 15,4 m, charge 19 m/s sur 16 m, 15 dégâts non parables à moins de 1,9 m (une fois), poussée 12, secousse 0,36, récupération 1,0 s, recharge 3,0-3,8 s, pool chapitre 3 paliers 2-5, Survie vague 12.',
    counter:
      'Relu : enemyRoster.ts type « boutoir », nom LE BOUTOIR, rôle « Charge en couloir : verrouille une voie droite », tag « LE BOUTOIR — UN COULOIR ROUGE DROIT DEVANT TOI : SORS-EN PENDANT LES 0,95 s », 52 PV, speed 3.0, radius 0.66, height 2.2, headY 1.94, headR 0.34, couleur 0xb0543a, cadavre 0x4a2418, heal 22, points 540, fromChapter 2, since 3-03, survivalWave 12, wave v1.59, newcomer. levels.ts : 3-03 LE CREUSET, 3-05 LA COULÉE, 3-07 LE MARTEAU, 3-08 SCORIES. level.ts : V159_FORCED 22, 24, 26, 27 → boutoir (huitième emplacement imposé à (p.x − 4,0 ; −5,5), même effectif : un emplacement existant change de type) ; V159_POOL_CHAPTER [2, boutoir, 1] : pool du chapitre 3 (index 2) aux stages 1 à 4, soit paliers 2 à 5. game.ts : survivalPool ajoute boutoir à la vague 12 (wave >= 12) ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16. enemies.ts : aiBoutoir — spawn 0,45 s ; garde 8 à 14 m (approche au-delà de 14 m, recule sous 8 m, orbite à ×0,5) ; arme quand attackCd ≤ 0, 5 ≤ dist < 16 et canSee : lockX/lockZ = position du joueur, weighX/weighZ = direction normalisée ennemi → joueur verrouillée, yaw figé ; windup 0,95 s (telegraph = 0,95, immobile) ; groundRings (e.type boutoir, state windup) : k = min(1, stateTime / 0,95), six cercles i = 1..6 centrés à d = 2,4 + (i − 1)·2,6 = 2,4 / 5,0 / 7,6 / 10,2 / 12,8 / 15,4 m le long de (weighX, weighZ), rayon 1,0 + k·0,5 → 1,0 à 1,5 m, couleur 0xff5a3c, 6e champ tg = 1 (liseré sombre 0x10140a côté rendu) ; à 0,95 s : état attack, vel = weigh × 19, chargeDist = 0, chargeHit = false ; pendant la charge : il ne tourne plus (yaw = direction de la vitesse), chargeDist += 19·dt, coup unique si !chargeHit et dist < 1,9 → chargeHit = true, damagePlayer(15), player.vel += direction × 12, addShake(0,36) ; fin si mur touché, chargeDist > 16 ou stateTime > 1,4 s → recover ; recover : immobile, vulnérable, fin à stateTime > 1,0 s → chase, attackCd = rand(3,0 ; 3,8). Modèle voxel BOUTOIR (enemyModels.ts) : jambes de fer, torse de fonte rougie 0xb0543a, plaque de poitrine plus claire 0xe0784a, carré avant sombre à carré lumineux 0xff5a3c, étaux aux poings à barre lumineuse, tête sombre à plaque frontale, deux lampes 0xff5a3c, deux cornes en V à pointe claire 0xffc080, cheminée de braise dans le dos. Halo 0x3a160c (enemySprites.ts).',
    where:
      'Rien à corriger sur les chiffres. Précisions : la portée de la charge est testée par chargeDist > 16 (cumul de 19·dt, donc un rien au-delà de 16 m) et plafonnée par stateTime > 1,4 s (26,6 m) ; le coup est testé sur la distance ennemi → joueur (dist < 1,9) à chaque pas de la charge, une seule fois ; « poussée 12 » est une vitesse ajoutée au joueur (player.vel += direction × 12), pas une distance. Non testé en jeu manuel ; relevés du chat jeu non rejoués ici.',
    close: 'VÉRIFIÉ PAR LECTURE. À JUGER EN JEU MANUEL.',
    source: 'enemyRoster.ts (entrée boutoir) ; enemies.ts (aiBoutoir, groundRings, clear, FAMILY_GLOW) ; level.ts (V159_FORCED, V159_POOL_CHAPTER, generatedSpawns) ; game.ts (survivalPool, survivalCap) ; levels.ts ; engine/enemyModels.ts (BOUTOIR) ; engine/enemySprites.ts (NORMAL_GLOW).',
  },
  {
    id: 'ronde',
    num: '02',
    name: 'LA RONDE — TRIPLE VERROU, CHAPITRE 6 (LA MACHINE-MONDE)',
    chapter: 'enemyRoster.ts (74e espèce) et enemies/enemies.ts — niveaux 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE, 6-08 LA DYNAMO',
    hp: '44 PV',
    role: 'Garde 9 à 14 m ; trois cercles violets 0xc9a0ff de 1,4 → 2,4 m, 0,95 s chacun, 8 dégâts non parables par cercle',
    speed: '0,35 s après le 3e cercle · recharge 3,0 à 3,8 s · 2,9 m/s · Survie vague 12',
    does:
      'Annonce : 44 PV, 2,9 m/s, rayon 0,6, hauteur 2,05, headY 1,64, headR 0,32, couleur 0x7a6ab0, cadavre 0x2c2448, soin 22, 560 points ; 6-02, 6-04, 6-05, 6-08 ; garde 9-14 m, armement 5-15 m, trois cercles violets 0xc9a0ff rayon 1,4 → 2,4 m, 0,95 s chacun, 8 dégâts non parables par cercle, verrou reposé sur le joueur à chaque battement, 0,35 s puis recharge 3,0-3,8 s, mêmes règles de pool et de Survie.',
    counter:
      'Relu : enemyRoster.ts type « ronde », nom LA RONDE, rôle « Triple verrou : trois cercles sous tes pieds, un par 0,95 s », tag « LA RONDE — TROIS CERCLES SOUS TES PIEDS, UN PAR 0,95 s : BOUGE SANS ARRÊT », 44 PV, speed 2.9, radius 0.6, height 2.05, headY 1.64, headR 0.32, couleur 0x7a6ab0, cadavre 0x2c2448, heal 22, points 560, fromChapter 5, since 6-02, survivalWave 12, wave v1.59, newcomer. levels.ts : 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE, 6-08 LA DYNAMO. level.ts : V159_FORCED 51, 53, 54, 57 → ronde (huitième emplacement à (p.x − 4,0 ; −5,5)) ; V159_POOL_CHAPTER [5, ronde, 1] : pool du chapitre 6 (index 5) aux stages 1 à 4 (paliers 2 à 5). game.ts : survivalPool à la vague 12 ; survivalCap 1 jusqu’à la vague 15, 2 dès la vague 16. enemies.ts : aiRonde — spawn 0,45 s ; garde 9 à 14 m (approche au-delà de 14 m, recule sous 9 m, orbite à ×0,5) ; arme quand attackCd ≤ 0, 5 ≤ dist < 15 et canSee : lockX/lockZ = position du joueur, nextAtk = 0 ; windup 0,95 s (telegraph = 0,95, immobile) ; groundRings (e.type ronde, state windup) : k = min(1, stateTime / 0,95), un seul cercle au point verrouillé (lockX, lockZ), rayon 1,4 + k·1,0 → 1,4 à 2,4 m, couleur 0xc9a0ff, 6e champ tg = 1 ; à la fin des 0,95 s : inCircle = distance au sol (x, z) joueur → point verrouillé ≤ 2,4 ; si oui et joueur vivant : damagePlayer(8) + addShake(0,12), sinon clic ; nextAtk += 1 ; si nextAtk ≥ 3 : nextAtk = 0, état attack, stateTime = 0, attackCd = rand(3,0 ; 3,8) ; sinon lockX/lockZ = position courante du joueur, stateTime = 0 (le battement suivant repart pour 0,95 s) ; état attack : immobile, 0,35 s, puis chase et attackCd = rand(3,0 ; 3,8) (le dernier tirage est celui qui compte). Modèle voxel RONDE (enemyModels.ts) : jupe de fer 0x2c2448, cadran à trois lampes violettes 0xc9a0ff (les trois temps) au bas du torse, torse 0x7a6ab0, épaules 0xa898e0, deux bras-balanciers à contrepoids, tête sombre à deux lampes 0xf0e0ff, cloche lilas 0xa898e0 à pointe lumineuse 0xc9a0ff. Halo 0x24143c (enemySprites.ts).',
    where:
      'Rien à corriger sur les chiffres. Précisions : la distance du cercle est mesurée au sol (x, z) ; la ronde ne bouge pas pendant les trois battements ni pendant les 0,35 s ; le rayon grandit de 1,4 à 2,4 m pendant chaque armement (k = stateTime / 0,95). Le pool du chapitre 6 reçoit LA RONDE dès le palier 2, donc le tirage de la 6-06 (sans espèce v1.59 imposée) peut changer. Non testé en jeu manuel ; relevés du chat jeu non rejoués ici.',
    close: 'VÉRIFIÉ PAR LECTURE. À JUGER EN JEU MANUEL.',
    source: 'enemyRoster.ts (entrée ronde) ; enemies.ts (aiRonde, groundRings, clear, FAMILY_GLOW) ; level.ts (V159_FORCED, V159_POOL_CHAPTER, generatedSpawns) ; game.ts (survivalPool, survivalCap) ; levels.ts ; engine/enemyModels.ts (RONDE) ; engine/enemySprites.ts (NORMAL_GLOW).',
  },
  {
    id: 'martyrs',
    num: '03',
    name: 'COULOIR DES MARTYRS — 28e DISPOSITION DE SALLE, CHAPITRE 5 (LE PANTHÉON)',
    chapter: 'level/level.ts (RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV159Layout) — 5-02 LES COLONNES (niveau 41) et 5-06 LA COURONNE (niveau 45)',
    hp: '8 blocs solides',
    role: 'Couloir central de 3,6 m (deux murs 1,15 m), muret 3,2 × 0,95 m, galerie 2,8 × 0,95 m à deux degrés 0,64 / 0,32 m, deux blocs de couvert 1,6 × 0,95 m',
    speed: 'FORCED_LAYOUT 41 et 45 · 28e disposition (27 → 28) · décor collide = false',
    does:
      'Annonce : 28e disposition « martyrs », marbre, sur 5-02 LES COLONNES (41) et 5-06 LA COURONNE (45) ; huit blocs solides dans layoutBlocks (2 murs 0,8 × 1,15 × 0,30 l à x ± 2,2 pour un couloir de 3,6 m, muret 3,2 × 0,95 × 0,8, galerie 2,8 × 0,95 × 0,30 l + 2 degrés 2,8 × 0,64 × 0,9 et 2,8 × 0,32 × 0,9, 2 blocs 1,6 × 0,95 × 1,6), décor de dressV159Layout en collide = false ; gameLayouts.ts régénéré à 28.',
    counter:
      'Relu : RoomLayout gagne « martyrs », ROOM_LAYOUT_NAMES.martyrs = « COULOIR DES MARTYRS », FORCED_LAYOUT 41 (5-02) et 45 (5-06) ; 28 dispositions dans ROOM_LAYOUT_NAMES et GAME_LAYOUT_COUNT. Ni 5-02 ni 5-06 n’a de gardien de salle (les gardiens du Panthéon sont 5-05 et 5-09). layoutBlocks, huit blocs (solid, matière « marble », collision) : (1-2) deux murs 0,8 × 1,15 × 0,30 l à x ± 2,2, centre z = −0,57 l → de z = −0,42 l à −0,72 l, couloir libre de 3,6 m entre eux, ouvert aux deux bouts ; (3) muret 3,2 × 0,95 × 0,8 à x − 4,0, z = −0,80 l ; (4) galerie 2,8 × 0,95 × 0,30 l à gx = x + (w − 1,8), z = −0,58 l (de −0,43 l à −0,73 l) ; (5-6) deux degrés 2,8 × 0,64 × 0,9 à z = zf + 0,5 et 2,8 × 0,32 × 0,9 à z = zf + 1,4, avec zf = −0,43 l (le 0,32 m est le plus près de l’entrée, le 0,64 m contre la galerie) ; (7-8) deux blocs 1,6 × 0,95 × 1,6 à lx = x − (w − 2,2), z = −0,46 l et −0,70 l. dressV159Layout (level.ts) : tablettes de marbre et liserés posés avec collide = false ; or 0xffd870, ivoire 0xfff2d8, marbre ; poteaux à urne lumineuse aux extrémités des murs, garde-corps de la galerie, piliers de salle engagés à x ± (w − 0,55) aux z = −0,46 l et −0,70 l, arche de marbre sur le couloir, faisceau froid, brume dorée, deux lampes à arc ; aucun shader neuf. src/data/gameLayouts.ts : 28 dispositions, martyrs → 5-02, 5-06 ; 5-02 sort de la liste « couloir » (COULOIR CENTRAL, reste 1-10 et 7-07) et 5-06 sort de la liste « standard » (SALLE OUVERTE, reste 1-05, 2-03, 4-08, 5-09, 6-03, 7-03). La 6-06 (machinerie) n’est pas touchée par cette disposition.',
    where:
      'À CORRIGER (rédaction) : le texte de la carte 03 disait « un muret … sur le flanc gauche, à x − 4,0 m » ; x − 4,0 est à 4 m à gauche du centre de la salle, derrière le couloir (z = −0,80 l), alors que le flanc gauche est à x − (w − 2,2), où sont les deux blocs de couvert. Le commentaire de level.ts emploie la même formule (« sur le flanc gauche à x − 4,0 m ») ; le site suit maintenant la géométrie. Ajout : 5-02 était tirée en COULOIR CENTRAL et 5-06 en SALLE OUVERTE avant la v1.59. Précision : « l’arène du gardien (z de −0,34 l à 0) reste libre » est la formule commune aux dispositions ; 5-02 et 5-06 n’ont pas de gardien de salle. Non vérifié : le ressenti de combat (couloir de 3,6 m, couverts de 1,15 m, galerie de 0,95 m et ses degrés, ligne de vue) et les coordonnées « contrôlées en jeu » par le chat jeu (traversée de 5-02 à pied, x 3888, z de 9 à −29,47) ne sont pas revérifiés ici.',
    close: 'VÉRIFIÉ PAR LECTURE, RÉDACTION CORRIGÉE SUR DEUX POINTS.',
    source: 'level/level.ts (RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV159Layout) ; src/data/gameLayouts.ts ; scripts/generate-layouts.mjs ; levels.ts (5-02, 5-06).',
  },
  {
    id: 'trame',
    num: '04',
    name: 'TRAME 6-06 HAUTE : NON-RÉGRESSION SUR UNE PASSE, BUDGET 13 ms, LE POOL DU CHAPITRE 6 REÇOIT LA RONDE',
    chapter: '6-06 LE CARILLON, qualité haute, profile(24, 6), navigateur cloud Chromium ANGLE Metal Apple M4 Pro, 1440×900, graine 20261227',
    hp: '11,4 ms / 16,0 ms',
    role: '249 appels, 98 620 triangles, 53 programmes, 8 lumières, 12 vivants au départ, 10 à la fin',
    speed: 'v1.58 : 9,1 ms / 19,2 ms (226 appels, 99 788 triangles, 52 programmes, 8 lumières, 12 vivants au départ, 11 à la fin) · budget 13 ms',
    does:
      'Annonce : 6-06 HAUTE v1.59 = 11,4 ms de médiane / 16,0 ms de p95 sur une seule passe (249 appels, 98 620 triangles, 53 programmes, 8 lumières, 12 vivants au départ, 10 à la fin) contre 9,1 / 19,2 en v1.58 ; budget publié 13 ms ; présentée comme non-régression et pas comme un gain ; la 6-06 garde sa disposition, mais le pool du chapitre 6 reçoit LA RONDE, donc son tirage peut changer.',
    counter:
      'Relu : la 6-06 (55) n’est touchée ni par FORCED_LAYOUT (41 et 45 seulement), ni par V159_FORCED (22, 24, 26, 27, 51, 53, 54, 57), ni par V159_POOL_CHAPTER pour sa disposition ; mais le chapitre 6 (index 5) reçoit LA RONDE aux stages 1 à 4, et la 6-06 (stage 4 du chapitre) tire ses ennemis dans CHAPTER_POOLS : son tirage aléatoire peut donc changer (c’est écrit dans le texte du site, dans #v159 et dans #design-v159). Le stock de vivants diffère (12 → 10 contre 12 → 11 en v1.58), ce qui explique une part de l’écart des compteurs (249 / 98 620 / 53 contre 226 / 99 788 / 52) : la scène n’est pas identique. Le budget de trame publié depuis la v1.56 est 13 ms ; 11,4 ms est sous 13 ms, le p95 (16,0 ms) est au-dessus, comme en v1.58 (19,2 ms). Le chat jeu ne parle pas de gain et le site non plus.',
    where:
      'Non refait ici : la mesure est celle du chat jeu (une seule passe de chaque côté, 24 images de profile, une seule salle, une seule graine) ; détail par phase non relu : update 3,2 ms, scène 8,4 ms, rendu 8,6 ms (ces trois totaux ne s’additionnent pas à la médiane : ce sont trois phases mesurées séparément). Les salles 3-03, 5-02 et 6-02 ne sont pas profilées. À lire comme une non-régression sous budget, pas comme un gain.',
    close: 'NON REFAIT ICI. NON-RÉGRESSION SOUS BUDGET DE 13 ms, PAS UN GAIN ; TIRAGE DE LA 6-06 SUSCEPTIBLE DE CHANGER.',
    source: 'gameV159Render.ts (RENDER_PERF_V159) ; gameV159.ts (V159_PERF) ; #render-perf-v159-table ; level/level.ts (FORCED_LAYOUT, V159_FORCED, V159_POOL_CHAPTER, CHAPTER_POOLS) ; annonce du chat jeu (be12ec1, 9c61519).',
  },
];

export const V159_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '74 (enemyRoster.ts : 72 de la v1.58 + LE BOUTOIR 73e + LA RONDE 74e)'],
  ['DISPOSITIONS DE SALLE', '28 (ROOM_LAYOUT_NAMES, GAME_LAYOUT_COUNT : 27 + COULOIR DES MARTYRS)'],
  ['BOSS', '86 au total : 70 boss de niveau + 16 gardiens de salle'],
  ['GARDIENS DE SALLE', '16 (inchangé depuis la v1.57 ; non touché par la v1.59)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CRÂNES D’OR', '57 (inchangé ; levels.ts non touché par la v1.59)'],
  ['MUSÉE', '0/16 à 16/16 gardiens de salle'],
  ['AMBIANCES', '10 (inchangé ; 7 de chapitre + 3 hors chapitre)'],
  ['BUDGET DE TRAME', '13 ms (v1.56, v1.57, v1.58, v1.59)'],
  ['VERSION DU MODULE', 'GAME_VERSION 1.59.0, GAME_UPDATED 2026-12-27 (version.ts)'],
];

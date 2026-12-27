// VAGUE 66 — lecture de la v1.58.0 (commits 2fb828b jeu, 78f107c site, b5b8854 journal) :
// ce qui change, ce qui est vérifié dans game-src, ce qui ne l'est pas, verdict, et les corrections
// apportées au texte site du chat jeu (budget de trame 13 ms et non 14, collisions de l'estrade,
// crânes verrouillés 27 sur 57 dont 5-03 oublié, fenêtre de déclenchement des deux espèces,
// légendes des captures v158-a et v158-b réécrites d'après les images).
// Relu le 2026-12-27 dans enemies/enemies.ts, enemyRoster.ts, level/level.ts, levels.ts,
// bossData.ts, engine/enemyModels.ts, engine/enemySprites.ts, engine/mathx.ts, game.ts, version.ts
// (game-src non modifié par ce lot de site).

export interface V158Check {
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

export const V158_VERDICT = {
  intro:
    'Chaque chiffre et chaque nom ci-dessous sont relus dans game-src (version 1.58.0, commit 2fb828b) : enemies/enemies.ts, enemyRoster.ts, level/level.ts, levels.ts, bossData.ts, engine/enemyModels.ts, engine/enemySprites.ts, engine/mathx.ts, game.ts et version.ts. La v1.58.0 corrige deux points de la v1.57 (nom du niveau 23, contrôle markTree), ajoute deux espèces et une 27e disposition de salle ; aucun chiffre d’équilibrage existant n’est touché. Le texte site écrit par le chat jeu est juste dans l’ensemble ; six points ont été corrigés ici (liste dans ERRATA ET CORRECTIONS).',
  verified:
    'VÉRIFIÉ PAR LECTURE DU CODE : levels.ts : niveau 23 = 3-04 SOUFFLET 03 (LA FOURNAISE), niveau 33 = 4-04 LES CLOCHES (L’ABÎME) ; bossData.ts : lignes 1503 et 1803 corrigées (« chapitre 3, 3-04 SOUFFLET 03 »), plus aucune occurrence de « 3-04 LES CLOCHES » dans game-src. enemyRoster.ts : 72 entrées, L’ENRAYEUR 71e (40 PV, 3,2 m/s, rayon 0,62, hauteur 2,25, headY 1,86, headR 0,3, couleur 0x9a6a3a, soin 22, 530 points, fromChapter 6, since 7-02) et LE SUINTEMENT 72e (48 PV, 2,8 m/s, rayon 0,66, hauteur 1,9, headY 1,54, headR 0,32, couleur 0x5a8a52, soin 22, 560 points, fromChapter 3, since 4-02), tous deux wave v1.58. enemies.ts : aiEnrayeur (garde 8 à 14 m, déclenchement à 5 ≤ dist < 15 m et en vue, armement 0,95 s, cercle bleu 0x6ab8ff à liseré sombre (6e champ tg = 1) de 2,0 à 3,0 m au point verrouillé, frappe : joueur à 3,0 m ou moins du point verrouillé → damagePlayer(8), addShake(0,18), gripSlowT = 3,0 → vitesse ×0,45 dans zoneFieldSlow ; hors du cercle, simple clic ; recharge rand(2,8 ; 3,6) ; état d’attaque 0,3 s) et aiSuintement (garde 9 à 15 m, déclenchement à 6 ≤ dist < 16 m et en vue, armement 0,95 s, cercle vert 0x9aff6a à liseré sombre de 1,4 à 2,4 m, puis flaque enregistrée dans enemy.puddles (x, z, 2,4, 0, 0, 0, 4,5) ; updateSuintement décrémente la durée, retire la flaque à 0 et infligé damagePlayer(8) toutes les 0,6 s (poolCd par ennemi) tant que le joueur est à 2,4 m ou moins au sol, sans test de hauteur ; recharge rand(3,2 ; 4,0) ; état d’attaque 0,4 s). game.ts : survivalPool ajoute les deux espèces à la vague 18 ; survivalCap : 1 au plus jusqu’à la vague 19, 2 dès la vague 20. level.ts : V158_FORCED 31, 32, 35, 38 (4-02, 4-03, 4-06, 4-09) pour LE SUINTEMENT et 61, 64, 67, 68 (7-02, 7-05, 7-08, 7-09) pour L’ENRAYEUR, septième emplacement à (p.x + 4,0 ; −5,5) ; V158_POOL_CHAPTER : LE SUINTEMENT au pool du chapitre 4 (index 3), L’ENRAYEUR au pool du chapitre 7 (index 6), paliers 2 à 5 ; le chapitre 6 (LA MACHINE-MONDE) et la 6-06 ne sont pas touchés. ESTRADE DES NOYÉS : RoomLayout « estrade », ROOM_LAYOUT_NAMES.estrade, FORCED_LAYOUT 31 (4-02 LES FOSSES) et 35 (4-06 SANS FOND), layoutBlocks (neuf blocs solides : estrade 5,6 × 0,55 × 5,6 à z = −0,52 l ; deux piliers 1,0 × 2,1 × 1,0 à x ± 1,75 ; deux degrés de 3,6 m de large, 0,28 m à cz + 4,15 et 0,42 m à cz + 3,25 ; quatre blocs de couvert 1,8 × 0,95 × 1,8 à x ± (w − 2,2), z = −0,36 l et −0,74 l), dressV158Layout (décor collide = false : tablettes de basalte « abyss », barres turquoise 0x45f0d0 et pâle 0xcfc0ee, halos, brume, faisceau, arche, deux lampes à arc, piliers de salle). src/data/gameLayouts.ts : 27 dispositions, estrade → 4-02 et 4-06 (4-02 était HALLE AUX CUVES, 4-06 était GALERIES SURÉLEVÉES). markTree : level.ts ligne 4933 markTree(c.mesh), ligne 4952 markTree(this.secretObject) ; c.mesh.rotation.y += dt * 1,6 ; secretObject.rotation.y += dt * 0,6 et position.y = sin(time * 1,4) × 0,08 ; un seul secretObject dans tout le code (ligne 4625, Prélude). version.ts : GAME_VERSION 1.58.0, GAME_UPDATED 2026-12-27. Compteurs : 72 espèces, 27 dispositions, 70 niveaux, 70 boss de niveau, 16 gardiens, 86 boss au total, 57 crânes, 10 ambiances, musée 16/16 ([ROOM_BOSSES.length]). Captures : v158-a et v158-b regardées en 1440×900, légendes réécrites d’après les pixels.',
  notVerified:
    'NON VÉRIFIÉ : le relevé des matrices (2-02, 3-02, 5-04, 6-04, 7-02 : m0 1 → 0,5735, m8 0 → 0,8192 en 0,6 s ; Prélude : groupe y 0,0466 → −0,0173, m0 0,4713 → 0,1304, m8 0,882 → 0,9915) vient du chat jeu et n’a pas été rejoué par ce lot de site ; il ne couvre que 5 crânes sans défi sur 57 (les 27 crânes à défi ne tournent pas tant qu’ils sont verrouillés et n’ont pas été contrôlés en rotation) ; la trame 6-06 HAUTE (9,1 ms / 19,2 ms sur une seule passe, navigateur cloud ANGLE Metal Apple M4 Pro, 1440×900, graine 20261227) est celle annoncée par le chat jeu et n’a pas été rejouée ici ; aucun essai manuel de L’ENRAYEUR ni de LE SUINTEMENT (fenêtre de 0,95 s à l’écran, poids réel du frein ×0,45 pendant 3,0 s, flaque de 4,5 s, lisibilité des cercles dans les salles sombres des chapitres 4 et 7, équilibrage), ni de ESTRADE DES NOYÉS (relief, couverts, ligne de vue) ; les coordonnées « contrôlées en jeu » du chat jeu (apparition à x 2188 en 4-02, x 5188 en 7-02 ; estrade à x 2184, z −16,64) ne sont pas revérifiées ici ; la coop à deux machines réelles n’est pas testée.',
  errata:
    'ERRATA ET CORRECTIONS AU TEXTE SITE DU CHAT JEU (1) Budget de trame : le chat jeu écrivait « sous 14 ms » et budget 14 ; le budget publié en v1.56 et v1.57 est 13 ms : rétabli à 13 ms (9,1 ms est sous 13 ms). (2) ESTRADE DES NOYÉS : « aucune collision nouvelle » était faux ; les neuf blocs de layoutBlocks (estrade, deux piliers, deux degrés, quatre blocs de couvert) sont solides ; seul le décor de dressV158Layout est posé avec collide = false. (3) Crânes verrouillés : le chat jeu donnait 41, 45, 47, 63, 65, 67, 69 (chapitres 5 et 7) ; il manquait 42 (5-03, caisse), et les crânes à défi existent dans tous les chapitres : 27 des 57 crânes d’après levels.ts (secretVariantFor + levelHasSecret : 12 cages, 12 caisses, 2 engrenages, 1 herse de cuivre) — chapitre 5 : 41, 42, 45, 47 ; chapitre 7 : 63, 65, 67, 69. (4) Fenêtre de déclenchement : la garde est bien 8 à 14 m (L’ENRAYEUR) et 9 à 15 m (LE SUINTEMENT), mais l’attaque s’arme dès 5 à 15 m (respectivement 6 à 16 m) et en ligne de vue (canSee) ; ce n’était pas dit. (5) Légendes des captures : v158-a ne montre pas « deux lampes bleues en tête » seules mais deux yeux bleus, une lampe bleue au-dessus de la tête et un carré cyan au torse ; « environ 7 m » n’est pas lisible sur l’image et a été retiré ; v158-b ne montre pas clairement les quatre blocs de couvert ni de « socle lumineux » mais deux piliers sombres à chapeau turquoise, des degrés à nez turquoise, une porte à cadre magenta avec panneau magenta, un losange jaune pâle en suspension, un panneau clair à texte blanc au-dessus, un cylindre jaune-orange lumineux à gauche et un écran cyan à droite. (6) Coquille « controllé » corrigée en « contrôlé ». Le reste de l’annonce (noms, PV, vitesses, télégraphes 0,95 s, rayons, couleurs, 4,5 s, 0,6 s, recharges, vague 18, 27e disposition, compteurs, version) est juste.',
  verdict:
    'VERDICT : le lot jeu est conforme à ce qui est annoncé : erratum 3-04 SOUFFLET 03 corrigé dans bossData.ts (lignes 1503 et 1803), markTree confirmé par lecture (et par matrices sur 5 crânes sans défi), L’ENRAYEUR et LE SUINTEMENT relus attaque par attaque, ESTRADE DES NOYÉS relue bloc par bloc, aucun chiffre existant touché. La trame 6-06 HAUTE est une non-régression sur une seule passe, pas un gain : la salle 6-06 n’est pas touchée par le lot. Le texte site du chat jeu a été corrigé sur six points. À juger en jeu manuel.',
};

export const V158_CHECKS: V158Check[] = [
  {
    id: 'errata-marktree',
    num: '01',
    name: 'ERRATA — LE NIVEAU 23 EST 3-04 SOUFFLET 03 ; markTree REVÉRIFIÉ SUR 5 CRÂNES ET LE PRÉLUDE',
    chapter: 'levels.ts, bossData.ts (lignes 1503 et 1803), level/level.ts (markTree, collectibles, secretObject)',
    hp: '5 crânes sans défi + le Prélude',
    role: 'Niveau 23 = 3-04 SOUFFLET 03 ; LES CLOCHES = niveau 33 = 4-04 (L’ABÎME, LE SONNEUR)',
    speed: 'm0 1 → 0,5735 · m8 0 → 0,8192 · rotation 0,96 rad en 0,6 s',
    does:
      'Annonce : le chat jeu corrige le nom du niveau 23 dans bossData.ts (commentaires lignes 1503 et 1803) ; le contrôle markTree est refait par matrices sur 2-02, 3-02, 5-04, 6-04 et 7-02 (m0 1 → 0,5735, m8 0 → 0,8192), les crânes verrouillés des chapitres 5 et 7 ne tournent pas tant qu’ils sont verrouillés (41, 45, 47, 63, 65, 67, 69), et l’objet de lore n’existe qu’au Prélude.',
    counter:
      'Relu : levels.ts, niveau 23 = SOUFFLET 03 (chapitre 3, LA FOURNAISE), niveau 33 = LES CLOCHES (chapitre 4, L’ABÎME). bossData.ts : ligne 1503 « La v1.57 ajoute LE TAMBOUR (chapitre 3, 3-04 SOUFFLET 03) », ligne 1803 « LA FOURNAISE a un troisième gardien (chapitre 3, 3-04 SOUFFLET 03) — LE TAMBOUR » ; plus aucune occurrence de « 3-04 LES CLOCHES » dans game-src, et les « LES CLOCHES » restants parlent tous de 4-04 (nom du niveau 33, LE SONNEUR, la disposition cloches). Piège du correctif : 0,6 s × 1,6 rad/s = 0,96 rad, cos = 0,5735, sin = 0,8192 : le relevé est cohérent avec c.mesh.rotation.y += dt * 1,6. Les cinq crânes mesurés sont sans défi (nacelle ou plateforme). Les crânes à défi (cage, caisse, herse de cuivre, engrenage) ne tournent pas tant que le défi n’est pas fait : level.ts sort de la boucle (continue) quand c.locked && ch, avant c.mesh.rotation.y += dt * 1,6. Calcul depuis levels.ts (secretVariantFor + levelHasSecret, mulberry32) : 27 des 57 crânes portent un défi (12 cages, 12 caisses, 2 engrenages, 1 herse), dans tous les chapitres ; chapitre 5 : 5-02 (41, caisse), 5-03 (42, caisse), 5-06 (45, cage), 5-08 (47, cage) ; chapitre 7 : 7-04 (63, caisse), 7-06 (65, cage), 7-08 (67, herse), 7-10 (69, engrenage). Objet de lore : un seul secretObject dans le code (level.ts ligne 4625, posé au niveau 0, le Prélude), rotation 0,6 rad/s et oscillation ±0,08 m ; relevé du Prélude cohérent (0,36 rad en 0,6 s : cos = 0,1304, sin = 0,9915).',
    where:
      'ERRATUM : la liste du chat jeu (41, 45, 47, 63, 65, 67, 69) oubliait 42 (5-03) et laissait croire que seuls les chapitres 5 et 7 ont des crânes verrouillés ; il y en a dans tous les chapitres (27 sur 57). Non vérifié : le relevé des matrices vient du chat jeu, il n’a pas été rejoué ici, et les 27 crânes à défi ne sont pas contrôlés en rotation.',
    close: 'VÉRIFIÉ PAR LECTURE (noms, commentaires, 27 crânes à défi) ; RELEVÉ DE MATRICES NON REFAIT ICI.',
    source: 'levels.ts (CHAPTER_LEVEL_NAMES, LEVEL_META, levelHasSecret, secretVariantFor, mulberry32) ; bossData.ts lignes 1503 et 1803 ; level/level.ts (addSkull, setActiveLevel, unlockSecret, update, markTree, secretObject) ; engine/mathx.ts (mulberry32).',
  },
  {
    id: 'enrayeur',
    num: '02',
    name: 'L’ENRAYEUR — FREIN DE CUIVRE, CHAPITRE 7 (LA PORTE DE CUIVRE)',
    chapter: 'enemyRoster.ts (71e espèce) et enemies/enemies.ts — niveau 7-02 LES PASSAGES, 7-05, 7-08, 7-09',
    hp: '40 PV',
    role: 'Garde 8 à 14 m ; cercle bleu 0x6ab8ff de 2,0 à 3,0 m ; 8 dégâts non parables et vitesse ×0,45 pendant 3,0 s',
    speed: 'Télégraphe 0,95 s · recharge 2,8 à 3,6 s · 3,2 m/s · Survie vague 18',
    does:
      'Annonce : 40 PV, 3,2 m/s, garde 8 à 14 m, télégraphe 0,95 s, cercle de 2,0 à 3,0 m, couleur 0x6ab8ff, 8 dégâts non parables, ralentissement ×0,45 pendant 3,0 s, recharge 2,8 à 3,6 s, Survie vague 18, en 7-02, 7-05, 7-08, 7-09.',
    counter:
      'Relu : enemyRoster.ts type « enrayeur », nom L’ENRAYEUR, rôle « Frein de cuivre : ralentit tes jambes », 40 PV, speed 3.2, radius 0,62, height 2,25, headY 1,86, headR 0,3, couleur 0x9a6a3a, cadavre 0x4a3018, heal 22, points 530, fromChapter 6, since 7-02, wave v1.58. level.ts : V158_FORCED 61, 64, 67, 68 (7-02, 7-05, 7-08, 7-09), septième emplacement à (p.x + 4,0 ; −5,5) ; pool du chapitre 7 (index 6) aux paliers 2 à 5. game.ts : survivalPool à la vague 18 ; survivalCap 1 jusqu’à la vague 19, 2 dès la vague 20. enemies.ts : aiEnrayeur — garde 8 à 14 m (approche au-delà de 14 m, recule sous 8 m, orbite à ×0,5 entre les deux) ; arme son attaque quand le joueur est à 5 m ou plus et à moins de 15 m, et en vue (canSee). Pendant 0,95 s : cercle bleu 0x6ab8ff à liseré sombre (6e champ tg = 1) de 2,0 à 3,0 m au point verrouillé. À la fin : joueur à 3,0 m ou moins du point verrouillé → damagePlayer(8), addShake(0,18), gripSlowT = 3,0 (vitesse ×0,45 dans zoneFieldSlow, décrément dans updateWires, remis à 0 dans clear()) ; hors du cercle → simple clic. Recharge rand(2,8 ; 3,6), état d’attaque 0,3 s. Halo 0x16283a (enemySprites.ts), modèle voxel ENRAYEUR (enemyModels.ts).',
    where:
      'À corriger par rapport au chat jeu : la garde 8 à 14 m est la distance tenue, mais le déclenchement de l’attaque se fait dès 5 à 15 m en vue (pas seulement de 8 à 14 m). Équilibrage réel non testé en jeu manuel ; coop à deux machines non testée.',
    close: 'VÉRIFIÉ PAR LECTURE. À juger en jeu manuel.',
    source: 'enemyRoster.ts (entrée enrayeur) ; enemies.ts (aiEnrayeur, groundRings, zoneFieldSlow, updateWires, clear, FAMILY_GLOW) ; level.ts (V158_FORCED, V158_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap) ; engine/enemyModels.ts (ENRAYEUR) ; engine/enemySprites.ts (NORMAL_GLOW).',
  },
  {
    id: 'suintement',
    num: '03',
    name: 'LE SUINTEMENT — FLAQUE VIVANTE, CHAPITRE 4 (L’ABÎME)',
    chapter: 'enemyRoster.ts (72e espèce) et enemies/enemies.ts — niveau 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-06 SANS FOND, 4-09',
    hp: '48 PV',
    role: 'Garde 9 à 15 m ; cercle vert 0x9aff6a de 1,4 à 2,4 m puis flaque de 2,4 m pendant 4,5 s, 8 dégâts toutes les 0,6 s',
    speed: 'Télégraphe 0,95 s · recharge 3,2 à 4,0 s · 2,8 m/s · Survie vague 18',
    does:
      'Annonce : 48 PV, 2,8 m/s, garde 9 à 15 m, télégraphe 0,95 s, cercle de 1,4 à 2,4 m, couleur 0x9aff6a, flaque de 2,4 m pendant 4,5 s, 8 dégâts toutes les 0,6 s, recharge 3,2 à 4,0 s, Survie vague 18, en 4-02, 4-03 LE LAC NOIR, 4-06, 4-09.',
    counter:
      'Relu : enemyRoster.ts type « suintement », nom LE SUINTEMENT, rôle « Flaque vivante : laisse un cercle qui brûle », 48 PV, speed 2.8, radius 0,66, height 1,9, headY 1,54, headR 0,32, couleur 0x5a8a52, cadavre 0x1c2c1c, heal 22, points 560, fromChapter 3, since 4-02, wave v1.58. level.ts : V158_FORCED 31, 32, 35, 38 (4-02, 4-03, 4-06, 4-09), septième emplacement à (p.x + 4,0 ; −5,5) ; pool du chapitre 4 (index 3) aux paliers 2 à 5. game.ts : Survie à la vague 18, plafond 1 jusqu’à la vague 19, 2 dès la vague 20. enemies.ts : aiSuintement — garde 9 à 15 m (approche au-delà de 15 m, recule sous 9 m, orbite à ×0,5) ; arme son attaque quand le joueur est à 6 m ou plus et à moins de 16 m, et en vue. Pendant 0,95 s : cercle vert 0x9aff6a à liseré sombre (6e champ tg = 1) de 1,4 à 2,4 m au point verrouillé. À la fin : la flaque est enregistrée dans enemy.puddles (lockX, lockZ, 2,4, 0, 0, 0, 4,5), dessinée par les anneaux au sol (couleur pâle 0xd8ffb0 sous 0,8 s restante) ; updateSuintement décrémente la durée, retire la flaque à 0 et infligé damagePlayer(8) + addShake(0,14) quand le joueur est à 2,4 m ou moins au sol, puis pose poolCd = 0,6 : le premier coup tombe dès l’entrée dans la flaque, puis un toutes les 0,6 s tant qu’on y reste. La distance est au sol (x, z) : sauter ne suffit pas. Le délai poolCd est porté par l’ennemi (une seule de ses flaques frappe à la fois). Recharge rand(3,2 ; 4,0), état d’attaque 0,4 s. Halo 0x1c3a14 (enemySprites.ts), modèle voxel SUINTEMENT (enemyModels.ts).',
    where:
      'À corriger par rapport au chat jeu : la garde 9 à 15 m est la distance tenue, mais le déclenchement se fait dès 6 à 16 m en vue. Le tableau puddles est le même champ que celui du SOUPIRAIL, mais les boucles de givre et de dessin du SOUPIRAIL sont gardées par variant === « soupirail » : aucune interaction. Équilibrage réel et flaque (4,5 s, 0,6 s) non testés en jeu manuel.',
    close: 'VÉRIFIÉ PAR LECTURE. À juger en jeu manuel.',
    source: 'enemyRoster.ts (entrée suintement) ; enemies.ts (aiSuintement, updateSuintement, groundRings, zoneFieldSlow, FAMILY_GLOW, poolCd) ; level.ts (V158_FORCED, V158_POOL_CHAPTER) ; game.ts (survivalPool, survivalCap) ; engine/enemyModels.ts (SUINTEMENT) ; engine/enemySprites.ts (NORMAL_GLOW).',
  },
  {
    id: 'estrade',
    num: '04',
    name: 'ESTRADE DES NOYÉS — 27e DISPOSITION DE SALLE, CHAPITRE 4 (L’ABÎME)',
    chapter: 'level/level.ts (RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV158Layout) — 4-02 LES FOSSES et 4-06 SANS FOND',
    hp: '9 blocs solides',
    role: 'Estrade 5,6 × 0,55 m, deux piliers 2,1 m, deux degrés 0,28 / 0,42 m, quatre blocs de couvert 1,8 × 0,95 m',
    speed: 'FORCED_LAYOUT 31 et 35 · 27e disposition (26 → 27)',
    does:
      'Annonce : 27e disposition de type « estrade », imposée en 4-02 et 4-06 ; estrade 5,6 × 0,55 m, piliers 2,1 m, degrés 0,28 / 0,42 m, quatre blocs de couvert 1,8 × 0,95 m ; « aucune collision nouvelle et aucun shader neuf » ; la 6-06 garde son décor.',
    counter:
      'Relu : RoomLayout gagne « estrade », ROOM_LAYOUT_NAMES.estrade = « ESTRADE DES NOYÉS », FORCED_LAYOUT 31 (4-02) et 35 (4-06) ; 27 dispositions dans ROOM_LAYOUT_NAMES et GAME_LAYOUT_COUNT. layoutBlocks, neuf blocs (solid, collision) : estrade 5,6 × 0,55 × 5,6 à z = −0,52 l ; deux piliers 1,0 × 2,1 × 1,0 à x ± 1,75 ; deux degrés de 3,6 m de large (0,28 m à cz + 4,15, 0,42 m à cz + 3,25) ; quatre blocs de couvert 1,8 × 0,95 × 1,8 à x ± (w − 2,2), z = −0,36 l et −0,74 l ; matière « abyss ». dressV158Layout : tablettes et liserés (solid avec collide = false), barres lumineuses turquoise 0x45f0d0 et pâle 0xcfc0ee, halos, brume basse, faisceau froid, arche de basalte, deux lampes à arc, piliers de salle : aucun shader neuf, aucune collision de décor. src/data/gameLayouts.ts : 27 dispositions, estrade → 4-02, 4-06 ; 4-02 était tirée en HALLE AUX CUVES et 4-06 en GALERIES SURÉLEVÉES avant la v1.58, et sortent de ces deux listes. La 6-06 (55) garde sa disposition (machinerie) et son pool : le chapitre 6 n’est pas touché par V158_POOL_CHAPTER (chapitres 4 et 7 seulement). L’axe central (entrée → estrade) et l’arène du gardien (z de −0,34 l à 0) restent libres. Ce que la disposition change au combat : l’estrade et ses deux degrés donnent du relief au centre de la salle (on monte dessus, les deux piliers de 2,1 m coupent la ligne de vue et servent de couvert, on domine l’arène depuis le haut) ; les quatre blocs bas de 0,95 m sur les flancs coupent les tirs rasants sur les côtés.',
    where:
      'À CORRIGER : « aucune collision nouvelle » est faux. Les neuf blocs de layoutBlocks sont solides ; seule la couche de décor de dressV158Layout est sans collision (collide = false). Non vérifié : le ressenti de combat (relief, couverts, ligne de vue) n’est pas testé en jeu manuel ; les coordonnées « contrôlées en jeu » par le chat jeu (estrade à x 2184, z −16,64 ; piliers 2182,25 et 2185,75 ; blocs 2176,2, z −11,52) ne sont pas revérifiées ici.',
    close: 'VÉRIFIÉ PAR LECTURE, À UNE PHRASE PRÈS (collisions) CORRIGÉE SUR LE SITE.',
    source: 'level/level.ts (RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV158Layout, V158_POOL_CHAPTER) ; src/data/gameLayouts.ts ; scripts/generate-layouts.mjs.',
  },
  {
    id: 'trame',
    num: '05',
    name: 'TRAME 6-06 HAUTE : NON-RÉGRESSION SUR UNE PASSE, PAS UN GAIN',
    chapter: '6-06 LE CARILLON, qualité haute, profile(24, 6), navigateur cloud Chromium ANGLE Metal Apple M4, 1440×900, graine 20261227',
    hp: '9,1 ms / 19,2 ms',
    role: '226 appels, 99 788 triangles, 52 programmes, 8 lumières, 12 vivants au départ, 11 à la fin (MARTYR tombé)',
    speed: 'v1.57 : 14,7 ms / 18,9 ms (236 appels, 101 492 triangles, 55 programmes, 8 lumières) · budget 13 ms',
    does:
      'Annonce : 6-06 HAUTE v1.58 = 9,1 ms de médiane / 19,2 ms de p95 sur une seule passe (226 appels, 99 788 triangles, 52 programmes, 8 lumières), contre 14,7 / 18,9 en v1.57 ; la salle n’est pas touchée par le lot. Le chat jeu écrivait « sous 14 ms ».',
    counter:
      'Relu : la 6-06 (55) n’est touchée ni par FORCED_LAYOUT (31 et 35 seulement), ni par V158_FORCED (31, 32, 35, 38, 61, 64, 67, 68), ni par V158_POOL_CHAPTER (chapitres 4 et 7 : index 3 et 6 ; le chapitre 6, index 5, n’est pas touché). L’écart de compteurs (226 / 99 788 / 52 contre 236 / 101 492 / 55) vient de la scène vivante (actions, projectiles, effets actifs), pas d’un gain de code. Le budget de trame publié en v1.56 et v1.57 est 13 ms : le budget « 14 ms » du chat jeu est une coquille, rétabli à 13 ms ; 9,1 ms est sous 13 ms.',
    where:
      'Une seule passe de chaque côté, pas quatre ; la médiane baisse de 5,6 ms et le p95 monte de 0,3 ms sur cette passe unique : aucun gain de code n’est démontré, c’est une mesure de non-régression. La mesure n’a pas été rejouée par ce lot de site. Détail du chat jeu non relu : update 3,2 ms, scène 5,6 ms, rendu 5,9 ms.',
    close:
      'NON REFAIT ICI. À LIRE COMME UNE NON-RÉGRESSION, PAS COMME UN GAIN.',
    source: 'gameV158Render.ts (RENDER_PERF_V158) ; #render-perf-v158-table ; level/level.ts (FORCED_LAYOUT, V158_FORCED, V158_POOL_CHAPTER) ; annonce du chat jeu (2fb828b, 78f107c).',
  },
];

export const V158_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '72 (enemyRoster.ts : 70 de la v1.57 + L’ENRAYEUR 71e + LE SUINTEMENT 72e)'],
  ['DISPOSITIONS DE SALLE', '27 (ROOM_LAYOUT_NAMES, GAME_LAYOUT_COUNT : 26 + ESTRADE DES NOYÉS)'],
  ['BOSS', '86 au total : 70 boss de niveau + 16 gardiens de salle'],
  ['GARDIENS DE SALLE', '16 (ROOM_BOSSES, inchangé depuis la v1.57)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts), dont 27 à défi (secretVariantFor)'],
  ['MUSÉE', '0/16 à 16/16 gardiens de salle (borné par ROOM_BOSSES.length)'],
  ['AMBIANCES', '10 (CHAPTER_AMBIENCE : 7 de chapitre + 3 hors chapitre)'],
  ['BUDGET DE TRAME', '13 ms (v1.56, v1.57, v1.58)'],
  ['VERSION DU MODULE', 'GAME_VERSION 1.58.0, GAME_UPDATED 2026-12-27 (version.ts)'],
];

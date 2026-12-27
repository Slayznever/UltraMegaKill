// VAGUE 66 — lecture v1.58 (errata du niveau 23 et du contrôle markTree, L'ENRAYEUR, LE SUINTEMENT,
// 27e disposition ESTRADE DES NOYÉS) et tableau trame 6-06 HAUTE v1.57.0 → v1.58.0 (non-régression).

export interface PerfV158Row {
  code: string;
  mark?: string;
  /** v1.57.0 : une passe seedée, 1440×900, 12 vivants au départ / 11 à la fin. */
  v157: { median: number; p95: number; calls: number; programs: number; lights: number; tris: number; passes: number };
  /** v1.58.0 : une passe seedée, 1440×900, 12 vivants au départ / 11 à la fin. */
  v158: { median: number; p95: number; calls: number; programs: number; lights: number; tris: number; passes: number };
}

export const RENDER_PERF_V158 = {
  version: 'v1.58',
  measured: true,
  budget: 14,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900, un profile(24, 6).',
  protocol:
    'Onglet du jeu rechargé : ▶ JOUER, g.applyQuality(« high »), boucle rAF coupée, Math.random remplacé par la graine 20261227, g.begin(55) (6-06 LE CARILLON), 140 pas de marche de z = 6 à z = −10 (1/60 s), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. Liste des vivants : 12 au départ, 11 à la fin (MARTYR tombé), même liste que la mesure v1.56. Une seule passe après le lot.',
  before:
    'v1.57.0 (1 passe) : 14,7 ms de médiane / 18,9 ms de p95 ; 236 appels, 101 492 triangles, 55 programmes, 8 lumières, ombres actives.',
  after:
    'v1.58.0 (1 passe) : 9,1 ms de médiane / 19,2 ms de p95 ; update 3,2 ms, scène 5,6 ms, rendu 5,9 ms ; 226 appels, 99 788 triangles, 52 programmes, 8 lumières, ombres actives.',
  note:
    'Lecture : la médiane est 5,6 ms en dessous de la passe v1.57 (14,7 ms) et sous le budget de 14 ms ; le p95 est 0,3 ms au-dessus (19,2 contre 18,9 ms). Le code du lot ne touche pas 6-06 (ni pool ni disposition imposée ; la 6-06 garde son décor et son tirage) : l’écart de compteurs (226 appels, 99 788 triangles, 52 programmes contre 236, 101 492 et 55 ; mêmes 12 vivants au départ et 11 à la fin) vient de la scène vivante (actions, projectiles, effets actifs) et de l’hôte, pas d’un gain de code. C’est une mesure de non-régression, pas un gain.',
  caveat:
    'Une seule passe après le lot, sur navigateur cloud (ANGLE Metal Apple M4 Pro), pas sur la machine d’un joueur ; une seule salle profilée (6-06 LE CARILLON en HAUTE), une seule graine. Les salles 7-02 (L’ENRAYEUR), 4-06 (ESTRADE DES NOYÉS) et 4-02 n’ont été contrôlées qu’au pas-à-pas et en capture, pas profilées.',
  levels: [
    {
      code: '6-06',
      mark: 'LE CARILLON',
      v157: { median: 14.7, p95: 18.9, calls: 236, programs: 55, lights: 8, tris: 101492, passes: 1 },
      v158: { median: 9.1, p95: 19.2, calls: 226, programs: 52, lights: 8, tris: 99788, passes: 1 },
    },
  ] as PerfV158Row[],
};

export const DESIGN_V158 = {
  resume:
    'v1.58.0 sur main : deux errata, deux espèces neuves et une 27e disposition. Errata : le niveau 23 est 3-04 SOUFFLET 03 (LES CLOCHES = niveau 33 = 4-04, L’ABÎME, LE SONNEUR), commentaires de bossData.ts corrigés ; le contrôle markTree est revérifié par matrices sur quatre autres crânes d’or (2-02, 3-02, 5-04, 7-02) et l’objet de lore, unique et au Prélude, est remesuré. Espèces (70 → 72) : L’ENRAYEUR en LA PORTE DE CUIVRE (7-02, 7-05, 7-08, 7-09 ; 40 PV, 3,2 m/s ; télégraphe 0,95 s, cercle bleu 0x6ab8ff de 2,0 à 3,0 m, puis 8 dégâts non parables et vitesse ×0,45 pendant 3,0 s ; recharge 2,8 à 3,6 s) et LE SUINTEMENT en L’ABÎME (4-02, 4-03, 4-06, 4-09 ; 48 PV, 2,8 m/s ; télégraphe 0,95 s, cercle vert 0x9aff6a de 1,4 à 2,4 m, puis flaque de 2,4 m pendant 4,5 s, 8 dégâts non parables toutes les 0,6 s ; recharge 3,2 à 4,0 s) ; tous deux en Survie vague 18. Disposition : ESTRADE DES NOYÉS, 27e, en 4-02 et 4-06. Compteurs : 72 espèces, 27 dispositions, 70 niveaux, 70 boss, 16 gardiens, 86 boss au total, 57 crânes, 10 ambiances, musée 16/16. Trame 6-06 HAUTE sur une passe : 9,1 ms / 19,2 ms, sous 14 ms. Version 1.58.0.',
  errataNom:
    'levels.ts : niveau 23 = 3-04 SOUFFLET 03 (LA FOURNAISE, NUIT DE BRAISES ÉTOUFFÉES) ; niveau 33 = 4-04 LES CLOCHES (L’ABÎME, LE SONNEUR). Corrections dans game-src : bossData.ts ligne 1503 (commentaire de liste : 3-04 SOUFFLET 03) et ligne 1803 (commentaire de l’entrée tambour : « LA FOURNAISE a un troisième gardien (chapitre 3, 3-04 SOUFFLET 03) — LE TAMBOUR », au lieu de « L’Abîme … 3-04 LES CLOCHES ») ; enemies.ts (commentaire de l’entrée tambour) disait déjà 3-04 SOUFFLET 03. Recherche « LES CLOCHES » et « SOUFFLET » relue : les autres occurrences de LES CLOCHES dans game-src concernent 4-04, LE SONNEUR, la FONTE DES CLOCHES ou la disposition cloches et sont justes. Champs chapter: 2 et level: 23 de l’entrée tambour inchangés.',
  errataMatrices:
    'Relevé sur le build v1.58.0 (window.__bfGame, boucle rAF coupée, g.begin(niveau), 0,6 s de level.update, level.group.updateMatrixWorld(true), matrice monde d’un enfant du crâne avant / après) : crânes d’or débloqués de 2-02 (11), 3-02 LES BRAISES (21), 5-04 LA NEF BLANCHE (43), 6-04 (53) et 7-02 LES PASSAGES (61) — rotation du parent 0 → 0,96 rad, m0 1 → 0,5735, m8 0 → 0,8192 dans les cinq cas. Les crânes verrouillés des chapitres 5 et 7 (41, 45, 47, 63, 65, 67, 69) ont un défi (c.challenge) et leur maillage ne tourne pas tant qu’ils sont verrouillés. Objet de lore : un seul dans tout le code (level.ts ligne 4625, this.secretObject, niveau 0 = Prélude) — il n’existe pas d’objet de lore sur un autre niveau ; remesuré sur le Prélude : enfant localY 1,55 fixe, groupe y 0,0466 → −0,0173, enfant y monde 1,5966 → 1,5327, m0 0,4713 → 0,1304, m8 0,882 → 0,9915 en 0,6 s.',
  enrayeur:
    'enemyRoster.ts : type « enrayeur », nom L’ENRAYEUR, rôle « Frein de cuivre : ralentit tes jambes », 40 PV, 3,2 m/s, rayon 0,62, hauteur 2,25, headY 1,86, headR 0,3, couleur 0x9a6a3a, cadavre 0x4a3018, soin 22, 530 points, nouveau en v1.58. level.ts : V158_FORCED 61, 64, 67, 68 (7-02, 7-05, 7-08, 7-09), pool du chapitre 7 (index 6) au palier 2 à 5 ; game.ts : Survie vague 18 (pool à partir de la vague 18, 1 au plus jusqu’à la vague 19, 2 dès la vague 20). enemies.ts : aiEnrayeur, garde 8 à 14 m, état d’armement 0,95 s, cercle bleu 0x6ab8ff à liseré sombre (6e champ tg = 1) de 2,0 à 3,0 m au point verrouillé ; à la fin, joueur à 3,0 m ou moins du point verrouillé : 8 dégâts non parables, secousse 0,18, gripSlowT = 3,0 (vitesse ×0,45 dans zoneFieldSlow, décrémenté dans updateWires, remis à 0 dans clear()) ; sinon clic ; recharge 2,8 à 3,6 s ; état d’attaque 0,3 s. Modèle voxel : engine/enemyModels.ts (ENRAYEUR) ; halo : engine/enemySprites.ts (0x16283a).',
  suintement:
    'enemyRoster.ts : type « suintement », nom LE SUINTEMENT, rôle « Flaque vivante : laisse un cercle qui brûle », 48 PV, 2,8 m/s, rayon 0,66, hauteur 1,9, headY 1,54, headR 0,32, couleur 0x5a8a52, cadavre 0x1c2c1c, soin 22, 560 points, nouveau en v1.58. level.ts : V158_FORCED 31, 32, 35, 38 (4-02, 4-03, 4-06, 4-09), pool du chapitre 4 (index 3) au palier 2 à 5 ; game.ts : Survie vague 18 (même règle de plafond). enemies.ts : aiSuintement, garde 9 à 15 m, état d’armement 0,95 s, cercle vert 0x9aff6a à liseré sombre (6e champ tg = 1) de 1,4 à 2,4 m ; à la fin, flaque persistante enregistrée dans enemy.puddles (x, z, 2,4, 0, 0, 0, 4,5) et dessinée par les anneaux au sol, updateSuintement décrémente la durée et inflige 8 dégâts non parables toutes les 0,6 s (poolCd) tant que le joueur est à 2,4 m ou moins au sol ; la flaque disparaît au bout de 4,5 s ; recharge 3,2 à 4,0 s ; état d’attaque 0,4 s. Modèle voxel : engine/enemyModels.ts (SUINTEMENT) ; halo : engine/enemySprites.ts (0x1c3a14).',
  placement:
    'level.ts : V158_POOL_CHAPTER = [[3, « suintement », 1], [6, « enrayeur », 1]] (paliers 2 à 5) ; chaque niveau forcé reçoit un septième emplacement imposé à (p.x + 4,0 ; −5,5), sans écraser les placements des v1.46 à v1.55 ; la 6-06 (55) reste sans espèce v1.58 imposée, son pool de chapitre 6 est inchangé. Contrôlé en jeu : LE SUINTEMENT apparaît à x 2188, z −5,5 en 4-02 (31) et L’ENRAYEUR à x 5188, z −5,5 en 7-02 (61).',
  estrade:
    'level.ts : RoomLayout « estrade », ROOM_LAYOUT_NAMES.estrade = « ESTRADE DES NOYÉS », FORCED_LAYOUT 31 (4-02 LES FOSSES) et 35 (4-06 SANS FOND) — 4-03 (32) garde CLOCHES DE BASALTE. layoutBlocks : estrade de basalte 5,6 × 0,55 × 5,6 à z = −0,52 l ; deux piliers 1,0 × 2,1 × 1,0 à x ± 1,75 ; deux degrés de 3,6 m de large (0,28 m à cz + 4,15 et 0,42 m à cz + 3,25) ; quatre blocs de couvert 1,8 × 0,95 × 1,8 à x ± (w − 2,2), z = −0,36 l et −0,74 l ; kind « abyss ». dressV158Layout : tablettes de basalte « abyss », barres lumineuses turquoise 0x45f0d0 et pâle 0xcfc0ee, halos, faisceau froid, brume, arche de basalte, deux lampes à arc, piliers de salle existants ; aucun shader neuf. Contrôlé en jeu en 4-02 : estrade 5,6 × 0,55 × 5,6 à x 2184, z −16,64 ; piliers à 2182,25 et 2185,75 ; blocs à 2176,2, z −11,52. scripts/generate-layouts.mjs régénéré : 27 dispositions, estrade → 4-02, 4-06.',
  equilibrage:
    'AUCUN PV, DÉGÂT, SEUIL, CADENCE NI VITESSE EXISTANT MODIFIÉ : les 70 espèces de la v1.57, les 70 boss de niveau, les 16 gardiens de salle (LE TAMBOUR compris), les armes, la Survie, les dispositions et les ambiances antérieures restent ceux de la v1.57.0. Seuls ajouts : L’ENRAYEUR (40 PV, 8 dégâts, ×0,45 pendant 3,0 s, recharge 2,8 à 3,6 s, garde 8 à 14 m, télégraphe 0,95 s), LE SUINTEMENT (48 PV, 8 dégâts toutes les 0,6 s, flaque 4,5 s, recharge 3,2 à 4,0 s, garde 9 à 15 m, télégraphe 0,95 s) et ESTRADE DES NOYÉS. Ces chiffres sont un choix de lot, à juger en jeu manuel. Compteurs : 72 espèces, 27 dispositions, 70 niveaux, 70 boss de niveau, 16 gardiens, 86 boss au total, 57 crânes, 10 ambiances, 7 chapitres, musée 16/16.',
  coop:
    'Aucune ligne de coop spécifique ajoutée : les deux espèces voyagent dans le même instantané d’ennemis que les autres (l’hôte fait autorité ; l’invité reçoit l’état et les télégraphes au sol par le champ tg — cercle de L’ENRAYEUR pendant l’armement, cercle puis flaques du SUINTEMENT). Le parcours UMK-XXXX et les gardiens de salle ne changent pas. Non testé à deux machines réelles.',
  version:
    'GAME_VERSION = 1.58.0, GAME_UPDATED = 2026-12-27 (version.ts). Guide : section #v158, bloc #design-v158, tableau #render-perf-v158-table, captures v158-a (L’ENRAYEUR en 7-02, cercle bleu autour du joueur) et v158-b (4-06, ESTRADE DES NOYÉS), galerie (v158-a et v158-b en tête, liseré latest), recherche, journal VAGUE 66. Le bestiaire et les dispositions lisent le code : 72 espèces, 27 dispositions, 16 gardiens, 86 boss, musée 16/16.',
  perf:
    'Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe : 9,1 ms de médiane / 19,2 ms de p95, update 3,2 ms, scène 5,6 ms, rendu 5,9 ms, 226 appels, 99 788 triangles, 52 programmes, 8 lumières, 12 vivants au départ, 11 à la fin (MARTYR tombé). Référence v1.57.0 (1 passe) : 14,7 ms / 18,9 ms, 236 appels, 101 492 triangles, 55 programmes. La médiane reste sous 14 ms ; le p95 est 0,3 ms au-dessus. La scène 6-06 n’est pas touchée par le lot : c’est une non-régression mesurée, pas un gain de code.',
  captures:
    'v158-a : 7-02 LES PASSAGES (LA PORTE DE CUIVRE), L’ENRAYEUR de face au centre (robot voxel cuivre à moyeu de poitrine bleu et deux lampes bleues), cercle bleu clair à liseré sombre du télégraphe (0x6ab8ff) autour de la position verrouillée du joueur au premier plan, salle sombre à plaques vert-de-gris, engrenage cuivre en haut à gauche, bloc noir à bandes jaunes, porte rouge au fond, arme du joueur à droite, ni HUD ni texte. v158-b : 4-06 SANS FOND (L’ABÎME), ESTRADE DES NOYÉS : estrade de basalte sombre à deux piliers à liseré turquoise, deux degrés turquoise devant, blocs de couvert à couronnement pâle sur les flancs, salle aux néons turquoise, violet et magenta, arme du joueur à droite, ni HUD ni texte. 1440×900 et version 720, WebP dans public/img/captures. Légendes écrites d’après l’image seule.',
  limites:
    'À juger en jeu manuel : équilibrage réel de L’ENRAYEUR (durée du frein ×0,45 pendant 3,0 s, portée de garde 8 à 14 m, recharge 2,8 à 3,6 s) et de LE SUINTEMENT (flaque 4,5 s, 8 dégâts toutes les 0,6 s, recharge 3,2 à 4,0 s), lisibilité de leurs télégraphes dans les salles sombres des chapitres 4 et 7, intérêt de combat de ESTRADE DES NOYÉS en 4-02 et 4-06. Rotation des crânes d’or et oscillation du lore vérifiées par matrices sur 5 crânes débloqués (2-02, 3-02, 5-04, 6-04, 7-02) et le Prélude seulement ; les 57 crânes n’ont pas été contrôlés un par un, et l’objet de lore n’existe qu’au Prélude. Coop à deux machines réelles non testé, comme depuis la v1.33.1. Trame mesurée sur une seule passe, navigateur cloud (ANGLE Metal Apple M4 Pro).',
};

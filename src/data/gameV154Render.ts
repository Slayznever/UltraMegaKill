// VAGUE 66 — lecture v1.54 (LE MIROIR, LA LOUPE) et tableau trame 6-06 HAUTE
// (mesure unique du build v1.54.0, même protocole que la v1.53).

export interface PerfV154Row {
  code: string;
  mark?: string;
  /** Build v1.53.0 (vague 66) : référence publiée, profile(24, 6), 1440×900, 12 vivants. */
  v153: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.54.0 (vague 66) : profile(24, 6), 1440×900, 12 vivants, une seule passe. */
  v154: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V154 = {
  version: 'v1.54',
  measured: true,
  budget: 13,
  medianUnderBudget: true,
  p95OverBudget: true,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul, onglet rechargé avant la mesure.',
  protocol:
    'Build v1.54.0 servi par le serveur de développement Vite, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), état « playing », 140 pas de marche de z = 6 jusqu’à z = −10 (1/60 s, PV du joueur maintenus à 100), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. 12 ennemis vivants, une seule passe.',
  before:
    'v1.53.0 (vague 66, référence publiée) : 10,7 ms de médiane / 15,3 ms de p95, 244 appels, 105 688 triangles, 53 programmes (update 2,6 ms, rendu 8,0 ms), 12 ennemis vivants, 8 lumières. v1.52.0 : 12,5 ms / 17,1 ms · 231 appels · 98 978 triangles · 53 programmes.',
  after:
    'v1.54.0 (vague 66, ce chiffre) : 11,6 ms de médiane / 17,0 ms de p95, 244 appels, 105 688 triangles, 53 programmes (update 2,6 ms, rendu 8,8 ms : scène 8,6 ms, bloom 0,1 ms, composition 0,1 ms, FXAA 0), 12 ennemis vivants, 8 lumières.',
  note:
    'LA MÉDIANE EST SOUS LE BUDGET DE 13 ms (11,6 ms contre 10,7 ms à la v1.53) ET LE p95 EST À 17,0 ms, AU-DESSUS DU BUDGET (15,3 ms à la v1.53). LA SCÈNE DE 6-06 (55) N’EST PAS MODIFIÉE PAR LA v1.54 : aucune espèce v1.54 n’entre dans le pool du chapitre 6 (LE MIROIR est au chapitre 2, LA LOUPE au chapitre 3), V154_FORCED ne touche pas la 6-06 et V148_FORCED y pose toujours LA COULÉE ; 12 ennemis au départ, parmi LA COULÉE, GUÊPE, SOLDIER, DRONE, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON ×2 et SENTRY. La mesure n’est PAS appariée : pendant les 240 pas du profil, le DRONE a explosé et le TISSEUR a invoqué un FILTH, si bien que les 12 vivants relevés à la fin du profil diffèrent de ceux de la v1.53 — LA COULÉE, GUÊPE, SOLDIER, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON ×2, SENTRY et FILTH (contre LA COULÉE, GUÊPE, SOLDIER, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON, SENTRY et FILTH ×2 à la v1.53). Les compteurs de dessin relevés (244 appels, 105 688 triangles, 53 programmes) sont identiques à la v1.53 ; l’écart de temps (+0,9 ms de médiane, +1,7 ms de p95) est dans la mesure (une passe par build, update 2,6 → 2,6 ms, rendu 8,0 → 8,8 ms), pas dans une scène ou un shader neuf.',
  caveat:
    'Mesure unique dans un navigateur cloud (ANGLE Metal), pas sur la machine d’un joueur ; deux passes à deux builds différents, même protocole. Les salles 2-03, 2-04, 2-05, 2-08, 3-02, 3-04, 3-05 et 3-08 où vivent les deux espèces neuves n’ont pas été mesurées.',
  levels: [
    {
      code: '6-06',
      mark: 'LE CARILLON',
      v153: { median: 10.7, p95: 15.3, calls: 244, tris: 105688, programs: 53 },
      v154: { median: 11.6, p95: 17.0, calls: 244, tris: 105688, programs: 53 },
    },
  ] as PerfV154Row[],
};

export const V154_SHOTS = [
  {
    id: 'v154-a',
    src: 'img/captures/v154-a.webp',
    alt: 'Salle bleu sombre de 2-03 COFFRE-FORT 02 en v1.54 : un petit ennemi voxel de laiton au fond au centre, une file de cercles dorés tracés au sol entre lui et le joueur, un tapis rouge, des caisses éclairées d’orange à droite, l’arme du joueur au premier plan.',
    title: 'v154-a — 2-03 COFFRE-FORT 02 (LE COFFRE, HEURE BLEUE)',
    legend:
      'Salle de 2-03 COFFRE-FORT 02 (LE COFFRE, HEURE BLEUE), build v1.54.0 : LE MIROIR (petit voxel de laiton, au fond, au centre) en plein armement ; au sol, une file de cercles dorés (0xffd870) entre lui et le joueur, du plus petit près de lui au plus grand au premier plan.',
  },
  {
    id: 'v154-b',
    src: 'img/captures/v154-b.webp',
    alt: 'Salle rouge et orange à veines de braise de 3-02 LES BRAISES en v1.54 : un petit ennemi voxel orange au centre devant une porte rouge, un grand arc orange tracé au sol au premier plan, des caisses sombres de part et d’autre, l’arme du joueur au premier plan.',
    title: 'v154-b — 3-02 LES BRAISES (LA FOURNAISE, CŒUR DE BRAISE)',
    legend:
      'Salle de 3-02 LES BRAISES (LA FOURNAISE, CŒUR DE BRAISE), build v1.54.0 : LA LOUPE (petit voxel orange, au centre, devant la porte du fond) en plein armement ; au sol, l’arc orange du grand cercle tracé autour du joueur passe au premier plan.',
  },
] as const;

export const DESIGN_V154 = {
  resume:
    'v1.54.0 sur main : deux espèces neuves d’ennemis, 66 → 68 — LE MIROIR en LE COFFRE (chapitre 2, 2-03 COFFRE-FORT 02), qui lève une glace et renvoie les tirs légers en orbe parable, et LA LOUPE en LA FOURNAISE (chapitre 3, 3-02 LES BRAISES), qui verrouille un foyer au sol là où se tient le joueur : rester dedans 0,9 s brûle, en sortir l’éteint. Aucun chiffre d’équilibrage existant modifié : PV, dégâts, seuils, cadence, vitesse et prix des 66 autres espèces, des 85 boss (70 de niveau + 15 gardiens) et du joueur restent ceux de la v1.53.0 ; le coop UMK-XXXX (direct, rien d’enregistré), les 25 dispositions et les 10 ambiances sont inchangés. 68 espèces, 85 boss, 15 gardiens de salle, musée 15/15, 25 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. Le jeu passe en 1.54.0.',
  especes:
    'enemyRoster.ts (EnemyType, ENEMY_ROSTER 66 → 68, vague « v1.54 », V154_ENEMY_TYPES, ENEMY_ROSTER_STATS.v154 = 2), enemyModels.ts (MIROIR, LOUPE) et enemySprites.ts (NORMAL_SPRITE_TYPES, NORMAL_GLOW) : LE MIROIR — 34 PV, 3,2 m/s, rayon 0,58 m, hauteur 2,05 m, couleur 0xc8b060, cadavre 0x5a4a1e, soin 20, 480 points, since 2-03, chapitre 2 (LE COFFRE) ; LA LOUPE — 40 PV, 3,0 m/s, rayon 0,6 m, hauteur 2,0 m, couleur 0xe07a30, cadavre 0x5a2c12, soin 22, 500 points, since 3-02, chapitre 3 (LA FOURNAISE). Deux familles de comportement neuves dans enemies.ts : aiMiroir (avec miroirReflect et une branche de takeDamage) et aiLoupe. Stats dans les plages relues dans enemyRoster.ts pour les espèces des chapitres 1 à 3 (fromChapter 0 à 2 : 32 espèces, PV de 4 à 55, vitesse de 0 à 9 m/s, rayon de 0,35 à 1,05 m, hauteur de 0,9 à 2,6 m) ; elles sont à juger par Luca en jeu manuel.',
  placement:
    'level/level.ts : V154_FORCED — LE MIROIR en 2-03 COFFRE-FORT 02 (12), 2-04 LE GRAND LIVRE (13), 2-05 ARCHIVES FROIDES (14) et 2-08 LA CHAMBRE FORTE (17) ; LA LOUPE en 3-02 LES BRAISES (21), 3-04 SOUFFLET 03 (23), 3-05 LA COULÉE (24) et 3-08 SCORIES (27). Chaque niveau porte un cinquième emplacement imposé à (p.x + 2,5 ; −5,5), sans effacer les placements v1.46 à v1.53 ; les niveaux à gardien de salle ou à sentinelle (2-07 CHAMBRE 404, 2-09 SERRURE D’OR, 3-03 LE CREUSET, 3-06 MÉTAL EN FUSION, 3-07 LE MARTEAU, 3-09 LA CHEMINÉE) et les fins de chapitre (2-10 LE BUTIN, 3-10 CŒUR DU FOUR) restent sans espèce v1.54 imposée. V154_POOL_CHAPTER ajoute LE MIROIR au pool du chapitre 2 et LA LOUPE au pool du chapitre 3 aux paliers 2 à 5 (stage 1 à 4) ; le stage vaut plancher((n − 1)/2) pour l’emplacement n du niveau, donc le premier niveau servi par le pool est 2-04 (slot 3) et 3-04, et 2-02, 2-03, 3-02, 3-03 (stage 0) restent hors pool. Ambiances relues dans renderData.ts : chapitre 2 LE COFFRE = HEURE BLEUE (index 1), chapitre 3 LA FOURNAISE = CŒUR DE BRAISE (index 2).',
  survie:
    'game.ts : survivalPool ajoute « miroir » et « loupe » à partir de la vague 12 ; survivalCap : 2 au plus jusqu’à la vague 13, 3 dès la vague 14 pour les deux. Le reste de la Survie (autres espèces, paliers, plafonds) n’est pas touché.',
  telegraphes:
    'enemies.ts (groundRings) : LE MIROIR — pendant l’armement (0,9 s), un cercle doré 0xffd870 à ses pieds (rayon 0,9 → 1,5 m) et trois cercles dorés 0xffd870 de 0,7 m de rayon, centres à 2,5, 5,0 et 7,5 m de lui sur la ligne vers le joueur ; pendant que la glace est levée (1,3 s), un cercle doré 0xffd870 de 1,2 m à ses pieds. LA LOUPE — pendant l’armement (0,9 s), un cercle orange 0xff9a40 de 2,4 m de rayon au point verrouillé (position du joueur au début de l’armement, sol lu par world.groundAt). Ces anneaux sortent de la même fonction pour l’hôte (updateSalleWarnings, pool salleRings borné à 40 anneaux, masqué en qualité BAS) et pour l’invité (champ tg du snapshot coop, 10 anneaux au plus par ennemi, 40 au total, updateRemoteRings) : l’hôte comme l’invité voient les télégraphes. L’orbe renvoyée par LE MIROIR passe par spawnProjectile (7 dégâts, 18 m/s, parable, orbe 0xffe9a0) : elle sort dans le champ pr du snapshot coop (netSnapshotProjectiles / netApplyProjectiles), donc l’invité la voit comme toute orbe ennemie. Ce qui reste côté hôte seulement : la décision du renvoi et les dégâts (takeDamage et damagePlayer ne tournent que chez l’hôte ; l’invité ne calcule ni les dégâts du renvoi ni ceux du foyer de LA LOUPE).',
  equilibrage:
    'AUCUN CHIFFRE EXISTANT TOUCHÉ : PV, dégâts, seuils, cadence, vitesse, portée et prix des 66 autres espèces, des 70 boss de niveau, des 15 gardiens de salle et du joueur restent ceux de la v1.53.0. Seuls chiffres neufs : LE MIROIR (34 PV, 3,2 m/s, garde 9 à 14 m, télégraphe 0,9 s, glace levée 1,3 s, orbe renvoyée 7 dégâts parables à 18 m/s, une seule par 0,2 s, explosion/railcannon/corps à corps/environnement/renvoi/arc/fouet, flancs et dos passent toujours, recharge 2,8 à 3,6 s) et LA LOUPE (40 PV, 3,0 m/s, garde 9 à 14 m, télégraphe 0,9 s, foyer de 2,4 m de rayon jugé en distance horizontale, 12 dégâts non parables si le joueur reste dans le cercle jusqu’au bout, foyer éteint sans dégât s’il en sort avant, récupération 0,5 s alors, recharge 2,8 à 3,6 s). Retombée sur l’existant : les pools des chapitres 2 et 3 reçoivent une espèce de plus, donc le tirage des salles 2-02 à 2-10 et 3-02 à 3-10 change ; la 6-06 n’est pas concernée.',
  version:
    'version.ts : GAME_VERSION passe de 1.53.0 à 1.54.0 (GAME_UPDATED 2026-12-27). Côté site : ce bloc #design-v154, son tableau #render-perf-v154-table, la section #v154, la lecture #lecture-v154 (fiches LE MIROIR et LA LOUPE, panneau des chiffres, compteur 68 espèces, trame 6-06 HAUTE), les captures v154-a et v154-b en tête de galerie avec liseré latest, les mots-clés de recherche et les commits réels de la v1.54 dans la VAGUE 66 du journal. Captures : public/img/captures/v154-a.webp et v154-b.webp (plus leurs versions 720). Compteurs relus dans le code : 68 espèces (enemyRoster.ts), 85 boss (70 de niveau + 15 gardiens), 15 gardiens de salle, musée 15/15, 25 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. Dans le jeu, le compteur « ESPÈCES VUES » du menu lit ENEMY_ROSTER.length (68) ; le musée compte les boss et le carnet de chasse ses 30 objectifs, aucun des deux ne compte les espèces.',
  perf:
    'Voir le tableau trame v1.54 ci-dessous : 11,6 ms de médiane / 17,0 ms de p95 sur 6-06 en HAUTE (update 2,6 ms, rendu 8,8 ms), 244 appels, 105 688 triangles, 53 programmes, 8 lumières, navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, profile(24, 6), 12 ennemis vivants, une seule passe. La médiane est sous le budget de 13 ms ; le p95 est au-dessus (17,0 ms). La scène de 6-06 n’est pas modifiée par la v1.54 (pool du chapitre 6 et liste imposée inchangés, 12 premiers ennemis identiques) ; les compteurs de dessin sont identiques à la v1.53 et l’écart de temps (+0,9 ms de médiane, +1,7 ms de p95) est dans la mesure.',
  captures:
    'Deux vues 1440×900 du build v1.54.0 prises dans le canvas de jeu (g.captureFrame()), aussi en 720×450 : v154-a — 2-03 COFFRE-FORT 02 (LE COFFRE, ambiance HEURE BLEUE) : LE MIROIR (voxel de laiton, au centre) en plein armement, une file de cercles dorés 0xffd870 au sol entre lui et le joueur. v154-b — 3-02 LES BRAISES (LA FOURNAISE, ambiance CŒUR DE BRAISE) : LA LOUPE (voxel de fonte à lentille orange, au centre) en plein armement, l’arc orange 0xff9a40 du cercle tracé au sol autour du joueur.',
  limites:
    'La jouabilité réelle n’a pas été éprouvée en jeu manuel : les deux espèces ont été contrôlées au pas-à-pas dans le moteur sur le build v1.54.0 (LE MIROIR en 2-03 : armement 0,9 s, quatre anneaux hôte, glace levée 1,3 s, tir léger de face renvoyé en orbe 7 dégâts / 18 m/s / parable sans blesser le MIROIR, second tir immédiat non renvoyé, coup au corps à corps et tir dans le dos qui blessent, retour en recharge 2,8 à 3,6 s ; LA LOUPE en 3-02 : armement 0,9 s, un anneau hôte au point verrouillé, 12 dégâts bruts si le joueur reste dans le cercle, foyer éteint sans dégât et récupération 0,5 s s’il en sort, retour en recharge 2,8 à 3,6 s ; boucle de jeu réelle 4 s en 2-03 et 5 s en 3-02 avec l’espèce vivante, 0 erreur console), sans combat complet jusqu’à la mort ni partie de Survie. Le coop à deux machines réelles n’a pas été joué : le canal tg (identique aux vagues précédentes) et le champ pr des orbes n’ont pas été regardés dans une partie à deux ; le renvoi et les dégâts restent calculés chez l’hôte. La mesure de trame est une passe unique dans un navigateur cloud ; les salles 2-03, 2-04, 2-05, 2-08, 3-02, 3-04, 3-05 et 3-08 n’ont pas été mesurées ; le site a été contrôlé en 1440 et 390 px, pas le jeu en 390 px.',
};

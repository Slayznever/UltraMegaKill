// VAGUE 64 — lecture v1.51 et tableau trame 6-06 HAUTE (mesure unique du build v1.51.0, même protocole que la vague 63).

export interface PerfV151Row {
  code: string;
  mark?: string;
  /** Build v1.50.0 (vague 63) : référence publiée, profile(24, 6), 1440×900, 9 vivants. */
  v150: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.51.0 (vague 64) : profile(24, 6), 1440×900, 9 vivants, une seule passe. */
  v151: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V151 = {
  version: 'v1.51',
  measured: true,
  budget: 13,
  medianUnderBudget: true,
  p95OverBudget: true,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul, onglet neuf.',
  protocol:
    'Build de production v1.51.0 servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), état « playing », 140 pas de marche de z = 6 jusqu’à z = −10 (1/60 s, PV du joueur maintenus à 100), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. 9 ennemis vivants, une seule passe.',
  before:
    'v1.50.0 (vague 63, référence publiée) : 10,3 ms de médiane / 12,6 ms de p95, 245 appels, 100 314 triangles, 53 programmes (update 3,5 ms, rendu 6,5 ms), 9 ennemis vivants. v1.49.0 : 9,0 ms / 15,1 ms · 244 appels · 100 206 triangles · 71 programmes.',
  after:
    'v1.51.0 (vague 64, ce chiffre) : 12,7 ms de médiane / 16,6 ms de p95, 230 appels, 98 382 triangles, 53 programmes (update 2,9 ms, rendu 9,6 ms), 9 ennemis vivants, 8 lumières.',
  note:
    'LA MÉDIANE RESTE SOUS LE BUDGET DE 13 ms (12,7 ms, contre 10,3 ms à la v1.50) ; le p95 monte à 16,6 ms et passe au-dessus du budget, contre 12,6 ms à la v1.50 (sous le budget). Les quatre espèces neuves ne sont PAS en cause : aucune des quatre n’apparaît en 6-06 (types vivants relevés pendant la mesure : LA COULÉE, GUÊPE, PENDU, MALICIOUS FACE, RIVETEUR, BOURRON, BOMBARDIER, SOLDIER, HARPON). La seule différence de scène vient du pool du chapitre 6, qui reçoit L’ACCUMULATEUR : un emplacement tiré au sort change de type (GUETTEUR → BOURRON), d’où 230 appels au lieu de 245 et 98 382 triangles au lieu de 100 314. Aucun décor n’a été retiré, aucun shader ajouté, la 6-06 garde sa disposition et son ambiance CŒUR DE CUIVRE.',
  caveat:
    'Mesure unique dans un navigateur cloud (ANGLE Metal), pas sur la machine d’un joueur ; la scène mesurée n’est pas strictement identique à celle de la v1.50 (un emplacement GUETTEUR → BOURRON) et les deux passes ne sont pas appariées. Les salles où vivent les quatre espèces neuves n’ont pas été mesurées une par une.',
  levels: [
    {
      code: '6-06',
      mark: 'LE CARILLON',
      v150: { median: 10.3, p95: 12.6, calls: 245, tris: 100314, programs: 53 },
      v151: { median: 12.7, p95: 16.6, calls: 230, tris: 98382, programs: 53 },
    },
  ] as PerfV151Row[],
};

export const DESIGN_V151 = {
  resume:
    'v1.51.0 sur main, un seul chantier : quatre espèces neuves (60 → 64) pour les chapitres 4 à 7, une par chapitre. Aucun chiffre d’équilibrage existant modifié : PV, dégâts, seuils, cadence, vitesse des 60 espèces déjà présentes, des 70 boss de niveau et des 14 gardiens de salle restent ceux de la v1.50.0 ; dispositions, ambiances et armes inchangées. Coop UMK-XXXX (direct, rien d’enregistré). 64 espèces, 84 boss (70 de niveau + 14 gardiens), 14 gardiens de salle, 24 dispositions, 10 ambiances, musée 14/14, 57 crânes, 70 niveaux, 7 chapitres.',
  especes:
    'enemyRoster.ts (entrées LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR, LE GRAVEUR ; 64 espèces au total), enemies.ts (aiRepeteur, aiPerforateur, aiAccumulateur, accumulateurShot, aiGraveur, recordPlayer, playerPast ; champ pierce des projectiles), enemyModels.ts (quatre modèles voxel), enemySprites.ts (types et halos). LE RÉPÉTEUR (chapitre 4, 4-02) : 30 PV, 3,6 m/s, rayon 0,56 m, hauteur 2,0 m, 470 points. Il garde 8 à 14 m ; toutes les 3,0 à 3,8 s il s’arrête et télégraphie 0,8 s (cercle violet de 2,0 m de rayon sur la position que le joueur occupait il y a 1,2 s), puis une orbe en cloche (0,95 s de vol) tombe là : 12 dégâts dans 2,0 m, non parable. Le plus proche est LE JETEUR, qui verrouille la position actuelle du joueur. LE PERFORATEUR (chapitre 5, 5-02) : 30 PV, 3,2 m/s, rayon 0,58 m, hauteur 2,05 m, 490 points. Il garde 9 à 15 m et n’a pas besoin de ligne de vue (moins de 16 m) ; toutes les 2,8 à 3,6 s il télégraphie 0,75 s (cercle ivoire à ses pieds, 0,9 → 1,6 m), puis lance une orbe non parable (10 dégâts, 12 m/s, 1,85 s de vol, 22 m) qui traverse murs, piliers et couverts. Les plus proches sont LE REMPART et LA LUCARNE. L’ACCUMULATEUR (chapitre 6, 6-02) : 34 PV, 3,4 m/s, rayon 0,58 m, hauteur 2,05 m, 520 points. Il garde 9 à 15 m ; toutes les 2,6 à 3,4 s il télégraphie 0,75 s (cercle ambre 0,8 m + 0,26 m par orbe de la salve), puis tire une salve d’orbes parables (6 dégâts, 17 m/s, une toutes les 0,14 s) : 1 orbe au premier tir, puis 2, 3, 4 et 5 au plus, et le compte ne redescend jamais. Le plus proche est LE RAFALE, qui tire toujours trois orbes. LE GRAVEUR (chapitre 7, 7-04) : 36 PV, 3,0 m/s, rayon 0,6 m, hauteur 2,1 m, 530 points. Il garde 8 à 14 m ; toutes les 2,8 à 3,6 s il verrouille la position du joueur et télégraphie 0,9 s en gravant une croix de cuivre (deux traits perpendiculaires de 9 m, 1,8 m de large, neuf cercles de 0,9 m), puis les traits éclatent : 12 dégâts si le joueur reste sur l’un d’eux, non parable ; les quatre coins sont sûrs. Les plus proches sont LE PENDU et LE JETEUR, qui frappent un cercle.',
  placement:
    'level/level.ts : pool de chaque chapitre aux paliers 2 à 5 (stage 1 à 4 ; dès le 4e niveau, 4-04, 5-04, 6-04, 7-04 ; le stage vaut plancher((n − 1)/2) pour l’emplacement n, donc 4-03, 5-03, 6-03 et 7-03 restent au stage 0) pour l’espèce neuve de son chapitre (V151_POOL_CHAPTER, first = 1). Placement en dur (V151_FORCED, un troisième emplacement imposé par niveau, même effectif, placements v1.46, v1.47 et v1.48 conservés) : 4-02, 4-04, 4-07 et 4-09 pour LE RÉPÉTEUR ; 5-02, 5-04, 5-06 et 5-08 pour LE PERFORATEUR ; 6-02, 6-04, 6-05 et 6-08 pour L’ACCUMULATEUR ; 7-04, 7-05, 7-07 et 7-09 pour LE GRAVEUR. Aucun niveau à gardien de salle (4-05, 4-08, 5-05, 5-09, 6-03, 6-07, 6-09, 7-03, 7-06) ni niveau de fin de chapitre (4-10, 5-10, 6-10, 7-10) n’est touché ; 6-06 (55) ne reçoit aucune espèce v1.51 imposée. Conséquence du pool du chapitre 6 en 6-06 : un emplacement tiré au sort change de type (GUETTEUR → BOURRON).',
  survie:
    'game.ts : survivalPool et survivalCap — LE RÉPÉTEUR rejoint la Survie à la vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14), LE PERFORATEUR et L’ACCUMULATEUR à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16), LE GRAVEUR à la vague 16 (1 jusqu’à la vague 17, 2 dès la vague 18). Carnet de chasse et compteurs du musée relus dans enemyRoster.ts (64 espèces, 14 gardiens, 84 boss).',
  telegraphes:
    'enemies.ts (groundRings) : cercle violet de 2,0 m de rayon du RÉPÉTEUR sur le passé du joueur (1,2 s plus tôt) ; cercle ivoire du PERFORATEUR à ses pieds, 0,9 → 1,6 m ; cercle ambre de l’ACCUMULATEUR, 0,8 m + 0,26 m par orbe (1,06 à 2,10 m) ; croix de cuivre du GRAVEUR, neuf cercles de 0,9 m centrés sur la position verrouillée. Ces anneaux partent dans le même canal tg que les autres télégraphes du snapshot coop (porté de 6 à 10 anneaux par ennemi côté invité, sur un pool borné de 28 anneaux réutilisés) : l’invité les voit comme l’hôte. Les dégâts ne s’appliquent que chez l’hôte (netGuest).',
  version:
    'version.ts : GAME_VERSION passe de 1.50.0 à 1.51.0. Le site ajoute la section #v151, le bloc #design-v151, le tableau #render-perf-v151-table, les compteurs (64 espèces, 84 boss, 14 gardiens, 24 dispositions, 10 ambiances, musée 14/14, 57 crânes) et la capture v151-fosses (1440×900 et 720×450).',
  perf:
    'Voir le tableau trame v1.51 ci-dessous : 12,7 ms de médiane / 16,6 ms de p95 sur 6-06 en HAUTE (update 2,9 ms, rendu 9,6 ms), 230 appels, 98 382 triangles, 53 programmes, navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, profile(24, 6), 9 ennemis vivants, une seule passe. La médiane reste sous le budget de 13 ms (12,7 ms) ; le p95 monte à 16,6 ms et le dépasse, contre 12,6 ms à la v1.50. Les quatre espèces neuves ne sont pas en cause : aucune n’apparaît en 6-06. Contre la v1.50 (10,3 ms / 12,6 ms · 245 appels · 100 314 triangles · 53 programmes), l’écart de scène vient du pool du chapitre 6 (un emplacement GUETTEUR → BOURRON) ; aucun décor retiré, aucun shader ajouté.',
  captures:
    'Une vue 1440×900 du build v1.51.0 prise dans le canvas de jeu (sans HUD), aussi en 720×450 : v151-fosses (4-02 LES FOSSES dans L’ABÎME, ambiance NÉANT VIOLET) — LE RÉPÉTEUR (violet, au centre) et L’ACCUMULATEUR (ambre, à sa droite) en pleine télégraphe, le cercle violet du RÉPÉTEUR tracé au sol sur le passé du joueur.',
  limites:
    'les collisions et la jouabilité réelle des quatre espèces neuves n’ont pas été éprouvées en jeu manuel : le télégraphe, le tir et les dégâts ont été contrôlés au pas-à-pas dans le moteur (RÉPÉTEUR : 0,8 s puis orbe en cloche ; PERFORATEUR : orbe non parable de 10 dégâts, 12 m/s, 1,85 s de vol, champ pierce, 10 dégâts au joueur ; ACCUMULATEUR : salves 1, 2, 3, 4, 5 ; GRAVEUR : 12 dégâts sur l’axe, 0 hors de l’axe), sans combat complet jusqu’à la mort ; le télégraphe côté invité coop n’a pas été regardé en partie à deux (même canal tg que les autres espèces, non rouvert) ; la mesure de trame est une passe unique (12,7 ms) dans un navigateur cloud ; le 390×844 du site a été contrôlé (0 erreur console), pas le jeu en 390 px.',
};

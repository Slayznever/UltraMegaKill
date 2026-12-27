// VAGUE 61 — lecture v1.48 et tableau trame 6-06 HAUTE (mesure unique du build v1.48.0, même protocole que la vague 60).

export interface PerfV148Row {
  code: string;
  mark?: string;
  /** Build v1.47.0 lot 4 (vague 60) : référence publiée, profile(24, 6), 1440×900, 12 vivants. */
  v147: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.48.0 (vague 61) : profile(24, 6), 1440×900, 9 vivants, une seule passe. */
  v148: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V148 = {
  version: 'v1.48',
  measured: true,
  budget: 13,
  overBudget: true,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même famille de poste que les lignes v1.47, passe distincte : le chiffre n’est pas une comparaison appariée.',
  protocol:
    'Build de production v1.48.0 servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), état « playing », 140 pas de marche de z = 6 jusqu’à z = −10 (1/60 s, PV du joueur maintenus à 100), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. 9 ennemis vivants, une seule passe.',
  before:
    'v1.47.0 lot 4 (vague 60, référence publiée) : 8,3 ms de médiane / 12,6 ms de p95, 93 appels, 80 916 triangles, 56 programmes, 12 ennemis vivants. v1.46.0 : 10,7 ms / 23,7 ms · 293 appels · 93 486 triangles · 54 programmes.',
  after:
    'v1.48.0 (vague 61, ce chiffre) : 19,9 ms de médiane / 24,7 ms de p95, 247 appels, 106 578 triangles, 73 programmes (update 6,7 ms, rendu 13,3 ms), 9 ennemis vivants.',
  note:
    'LE BUDGET DE 13 ms EST DÉPASSÉ : 19,9 ms de médiane (24,7 ms de p95) contre 8,3 ms / 12,6 ms au lot 4. Ce chiffre est celui d’une passe unique dans un navigateur cloud, avec 9 ennemis vivants (12 au lot 4) mais 247 appels et 106 578 triangles (93 et 80 916 au lot 4) : l’état exact de la scène diffère de la mesure v1.47, et la part de la variance du poste cloud n’est pas isolée. Aucun décor n’a été retiré pour gagner de la trame ; le code de la 6-06 et les chiffres d’équilibrage n’ont pas changé.',
  caveat:
    'Mesure non rejouée (le navigateur cloud a cessé de répondre après la première passe). La mesure vient d’un navigateur cloud (ANGLE Metal), pas de la machine d’un joueur. Les salles où vivent les quatre espèces neuves n’ont pas été mesurées une par une.',
  levels: [
    {
      code: '6-06',
      mark: 'LA SALLE DES ROUAGES',
      v147: { median: 8.3, p95: 12.6, calls: 93, tris: 80916, programs: 56 },
      v148: { median: 19.9, p95: 24.7, calls: 247, tris: 106578, programs: 73 },
    },
  ] as PerfV148Row[],
};

export const DESIGN_V148 = {
  resume:
    'v1.48.0 sur main, un seul chantier : quatre espèces neuves (56 → 60) pour les chapitres 5 à 7, une par chapitre et une quatrième répartie sur les trois. Aucun chiffre d’équilibrage existant modifié : PV, dégâts, seuils, cadence, vitesse des 56 espèces déjà présentes, des 70 boss de niveau et des 13 gardiens de salle restent ceux de la v1.47.0. Coop UMK-XXXX (direct, rien d’enregistré) et télégraphes des gardiens côté hôte et côté invité inchangés. 60 espèces, 83 boss (70 de niveau + 13 gardiens), 13 gardiens de salle, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes, 70 niveaux, 7 chapitres.',
  especes:
    'enemyRoster.ts (entrées LA PRIEURE, LE VOLANT, LE SCELLEUR, LA COULÉE ; 60 espèces au total), enemies.ts (aiPrieure, aiVolant, aiSceleur, aiCoulee, updateTrails), enemyModels.ts (quatre modèles voxel), enemySprites.ts (types et halos). LA PRIEURE (chapitre 5, niveau de base 5-02) : 34 PV, 2,9 m/s, rayon 0,55 m, hauteur 1,95 m, 420 points, soin 18. Elle ne frappe jamais ; elle garde 8 à 13 m du joueur ; toutes les 3,2 à 3,8 s elle arme 0,9 s (cercle doré 0,9 → 1,8 m) puis soigne 12 PV jusqu’à deux alliés vivants dans 9 m, sans dépasser leur maximum, jamais elle-même ni un gardien. LE VOLANT (chapitre 6, 6-02) : 62 PV, 1,4 m/s, rayon 0,7 m, hauteur 2,2 m, 600 points, soin 30. À plus de 12 m il roule vers le joueur ; toutes les 3,0 à 3,8 s il arme 0,9 s (rayon turquoise de 14 m, 4 cercles au sol, direction verrouillée vers le joueur), puis le rayon fait un tour complet en 1,2 s : 12 dégâts et une poussée de 10, une seule fois par tour ; sous 1,3 m du moyeu et au-delà de 14 m, il ne porte pas. LE SCELLEUR (chapitre 7, 7-02) : 42 PV, 3,2 m/s, rayon 0,56 m, hauteur 1,9 m, 460 points, soin 20. Il garde 9 à 14 m ; toutes les 3,2 à 4,0 s il arme 0,7 s, puis pose un sceau de 1,0 m de rayon sous les pieds du joueur à la fin de l’armement ; le sceau dure 1,5 s : rester dans le cercle l’efface, en sortir le fait éclater (12 dégâts) ; un seul sceau à la fois. LA COULÉE (chapitres 5 à 7, 5-04) : 70 PV, 2,0 m/s, rayon 0,75 m, hauteur 1,5 m, 480 points, soin 26. Elle rampe vers le joueur et laisse une tache de métal fondu tous les 0,45 s (8 taches au plus, chacune 3,2 s au sol, rayon 0,85 m) : 4 dégâts toutes les 0,6 s tant qu’on reste dessus ; sous 2,0 m elle écrase au sol : 0,55 s de télégraphe (cercle rouge de 2,2 m), puis 9 dégâts dans le cercle et 0,9 s sans traînée. Chaque télégraphe dure au moins 0,55 s.',
  placement:
    'level/level.ts : pools des chapitres 5 à 7 dès le 2e palier pour LA PRIEURE (chapitre 5), LE VOLANT (chapitre 6) et LE SCELLEUR (chapitre 7), LA COULÉE dans les trois à partir du 3e palier. Placement en dur (V148_FORCED, un second emplacement imposé par niveau, même effectif, placements v1.46 et v1.47 conservés) : 5-02, 5-03, 5-06, 5-07 pour LA PRIEURE ; 6-02, 6-04, 6-05, 6-08 pour LE VOLANT ; 7-02, 7-04, 7-07, 7-08 pour LE SCELLEUR ; 5-04, 6-06, 7-01, 7-09 pour LA COULÉE. Aucun niveau à gardien de salle (5-05, 5-09, 6-03, 6-07, 6-09, 7-03, 7-06) ni niveau de fin de chapitre (5-10, 6-10, 7-10) n’est touché.',
  survie:
    'game.ts : survivalPool et survivalCap — LA COULÉE rejoint la Survie à la vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14), LA PRIEURE et LE VOLANT à la vague 14 (1 au plus jusqu’à la vague 15, 2 dès la vague 16), LE SCELLEUR à la vague 16 (1 jusqu’à la vague 17, 2 dès la vague 18). Carnet de chasse et compteurs du musée relus dans enemyRoster.ts (60 espèces, 13 gardiens, 83 boss).',
  telegraphes:
    'enemies.ts (groundRings) : cercle doré de LA PRIEURE (0,9 → 1,8 m) ; rayon turquoise de LE VOLANT (quatre cercles de 0,6 m le long des 14 m, en rotation pendant le tour, plus le moyeu de 1,3 m) ; sceau doré de 1,0 m de LE SCELLEUR ; taches orange de 0,85 m de LA COULÉE et cercle rouge de 2,2 m de son écrasement. Ces anneaux partent dans le même canal tg que les autres télégraphes du snapshot coop : l’invité les voit comme l’hôte. Les dégâts, la poussée, le soin et le ralentissement ne s’appliquent que chez l’hôte (netGuest).',
  version:
    'version.ts : GAME_VERSION passe de 1.47.0 à 1.48.0 (GAME_UPDATED 2026-12-27). Le site ajoute la section #v148, le bloc #design-v148, le tableau #render-perf-v148-table, les compteurs (60 espèces, 83 boss, 13 gardiens, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes) et les captures v148-coulee et v148-prieure (1440×900 et 720×450).',
  perf:
    'Voir le tableau trame v1.48 ci-dessous : 19,9 ms de médiane / 24,7 ms de p95 sur 6-06 en HAUTE (update 6,7 ms, rendu 13,3 ms), 247 appels, 106 578 triangles, 73 programmes, navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, profile(24, 6), 9 ennemis vivants, une seule passe. LE BUDGET DE 13 ms EST DÉPASSÉ face à la référence v1.47 lot 4 (8,3 ms / 12,6 ms · 93 appels · 80 916 triangles · 56 programmes, 12 vivants) ; aucun décor n’a été retiré pour gagner de la trame et le code de la 6-06 n’a pas changé.',
  captures:
    'Deux vues 1440×900 du build v1.48.0 prises dans le canvas de jeu (sans HUD), chacune aussi en 720×450 : v148-coulee (5-04, LA COULÉE au premier plan dans la salle dorée du Panthéon) et v148-prieure (5-02, LA PRIEURE et son cercle de soin dans la même salle).',
  limites:
    'les collisions et la jouabilité réelle des quatre espèces neuves n’ont pas été éprouvées en jeu manuel : seul le rendu depuis la position de départ des niveaux imposés a été contrôlé (aucun blocage, 0 erreur console) ; aucun combat contre LA PRIEURE, LE VOLANT, LE SCELLEUR ou LA COULÉE n’a été joué jusqu’à la mort ; le télégraphe côté invité coop n’a pas été regardé en partie à deux (même canal tg que les autres espèces, non rouvert) ; la mesure de trame est une passe unique (19,9 ms) dans un navigateur cloud, non rejouée ; le 390×844 n’a pas été rejoué sur le build v1.48.',
};

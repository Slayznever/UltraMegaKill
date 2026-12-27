// VAGUE 66 — lecture v1.53 (LE BALAYEUR, LA CLOISON) et tableau trame 6-06 HAUTE
// (mesure unique du build v1.53.0, même protocole que la vague 65).

export interface PerfV153Row {
  code: string;
  mark?: string;
  /** Build v1.52.0 (vague 65) : référence publiée, profile(24, 6), 1440×900, 9 vivants. */
  v152: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.53.0 (vague 66) : profile(24, 6), 1440×900, 12 vivants, une seule passe. */
  v153: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V153 = {
  version: 'v1.53',
  measured: true,
  budget: 13,
  medianUnderBudget: true,
  p95OverBudget: true,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul, onglet rechargé avant la mesure.',
  protocol:
    'Build de production v1.53.0 servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), état « playing », 140 pas de marche de z = 6 jusqu’à z = −10 (1/60 s, PV du joueur maintenus à 100), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. 12 ennemis vivants, une seule passe.',
  before:
    'v1.52.0 (vague 65, référence publiée) : 12,5 ms de médiane / 17,1 ms de p95, 231 appels, 98 978 triangles, 53 programmes (update 3,1 ms, rendu 9,2 ms), 9 ennemis vivants, 8 lumières. v1.51.0 : 12,7 ms / 16,6 ms · 230 appels · 98 382 triangles · 53 programmes.',
  after:
    'v1.53.0 (vague 66, ce chiffre) : 10,7 ms de médiane / 15,3 ms de p95, 244 appels, 105 688 triangles, 53 programmes (update 2,6 ms, rendu 8,0 ms), 12 ennemis vivants, 8 lumières.',
  note:
    'LA MÉDIANE EST SOUS LE BUDGET DE 13 ms (10,7 ms contre 12,5 ms à la v1.52) ET LE p95 EST À 15,3 ms, AU-DESSUS DU BUDGET (17,1 ms à la v1.52). LA SCÈNE DE 6-06 (55) A CHANGÉ DE TIRAGE : le pool du chapitre 6 reçoit LE BALAYEUR aux paliers 2 à 5, et la 6-06 (55, slot 5) est au stage 2 ; le tirage au sort des onze emplacements donne donc d’autres types qu’à la v1.52. Les 12 vivants relevés sont LA COULÉE, GUÊPE, SOLDIER, SOUDEUR, MALICIOUS FACE, PORTE-SCEAU, TISSEUR, CROCHETEUR, HARPON, SENTRY et FILTH en double ; à la v1.52 c’étaient LA COULÉE, GUÊPE, PENDU, MALICIOUS FACE, RIVETEUR, BOURRON, BOMBARDIER, SOLDIER, HARPON. LE BALAYEUR n’est pas parmi les vivants. La disposition (FORCED_LAYOUT inchangé), l’ambiance (CŒUR DE CUIVRE) et le décor sont les mêmes ; l’écart de scène (12 vivants au lieu de 9, 244 appels au lieu de 231, 105 688 triangles au lieu de 98 978, +6 710) vient de ce tirage, pas d’un décor ou d’un shader neuf.',
  caveat:
    'Mesure unique dans un navigateur cloud (ANGLE Metal), pas sur la machine d’un joueur ; deux passes non appariées (v1.52 et v1.53) sur deux tirages différents de la même salle. Les salles 6-02 et 7-04 où vivent les deux espèces neuves n’ont pas été mesurées.',
  levels: [
    {
      code: '6-06',
      mark: 'LE CARILLON',
      v152: { median: 12.5, p95: 17.1, calls: 231, tris: 98978, programs: 53 },
      v153: { median: 10.7, p95: 15.3, calls: 244, tris: 105688, programs: 53 },
    },
  ] as PerfV153Row[],
};

export const DESIGN_V153 = {
  resume:
    'v1.53.0 sur main : deux espèces neuves d’ennemis, 64 → 66 — LE BALAYEUR en LA MACHINE-MONDE (chapitre 6, 6-02 LES GRANDS ROUAGES), un rideau de courant de 28 m de large qui balaie la salle, et LA CLOISON en LA PORTE DE CUIVRE (chapitre 7, 7-02 LES PASSAGES), qui dresse un mur de cuivre de 2,6 m sur 1,9 m coupant la ligne de vue. Aucun chiffre d’équilibrage existant modifié : PV, dégâts, seuils, cadence, vitesse des 64 autres espèces, des 85 boss (70 de niveau + 15 gardiens) et du joueur restent ceux de la v1.52.0 ; les 25 dispositions, les 10 ambiances, les armes et le coop UMK-XXXX (direct, rien d’enregistré) sont inchangés. 66 espèces, 85 boss, 15 gardiens de salle, musée 15/15, 25 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. Le jeu passe en 1.53.0.',
  especes:
    'enemyRoster.ts (EnemyType, ENEMY_ROSTER 64 → 66, vague « v1.53 », V153_ENEMY_TYPES, ENEMY_ROSTER_STATS.v153 = 2), enemyModels.ts (BALAYEUR, CLOISON) et enemySprites.ts (NORMAL_SPRITE_TYPES, NORMAL_GLOW) : LE BALAYEUR, 36 PV, 2,6 m/s, rayon 0,7 m, hauteur 2,2 m, couleur 0x4fe0d0, cadavre 0x1c4a48, soin 22, 520 points, since 6-02, chapitre 6 ; LA CLOISON, 38 PV, 2,8 m/s, rayon 0,66 m, hauteur 2,15 m, couleur 0xc8843a, cadavre 0x5a3418, soin 22, 520 points, since 7-02, chapitre 7. Deux familles de comportement neuves dans enemies.ts : aiBalayeur, aiCloison. Dans enemyRoster.ts, les espèces qui commencent au chapitre 6 (fromChapter 5) vont de 22 à 62 PV et de 1,4 à 5,8 m/s ; celles qui commencent au chapitre 7 (fromChapter 6) vont de 28 à 42 PV et de 2,8 à 4,2 m/s : LE BALAYEUR (36 PV, 2,6 m/s) et LA CLOISON (38 PV, 2,8 m/s) tombent dans ces plages. Elles sont à juger par Luca en jeu manuel.',
  placement:
    'level/level.ts : V153_FORCED — LE BALAYEUR en 6-02 LES GRANDS ROUAGES (51), 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L’HORLOGE MÈRE (54) et 6-08 LA DYNAMO (57) ; LA CLOISON en 7-02 LES PASSAGES (61), 7-04 LE PONT DE LAMES (63), 7-07 LE LABYRINTHE D’ÉTAIN (66) et 7-08 LA FORGE DES PORTES (67). Chaque niveau porte un quatrième emplacement imposé à (p.x − 0,5 ; −5,5), sans effacer les placements v1.46 à v1.51 ; les niveaux à gardien de salle (6-03, 6-07, 6-09, 7-03, 7-06), les fins de chapitre (6-10, 7-10) et la 6-06 (55), salle de trame, restent sans espèce v1.53 imposée. V153_POOL_CHAPTER ajoute LE BALAYEUR au pool du chapitre 6 et LA CLOISON au pool du chapitre 7 aux paliers 2 à 5 (stage 1 à 4) ; le stage vaut plancher((n − 1)/2) pour le slot n, donc le premier niveau servi est 6-04 (slot 3) et 7-04, et 6-03 / 7-03 (slot 2) restent au stage 0. Ambiances relues dans renderData.ts : chapitre 6 = CŒUR DE CUIVRE (index 5), chapitre 7 = SEUIL DE CUIVRE (index 6).',
  survie:
    'game.ts : survivalPool ajoute « balayeur » à partir de la vague 14 et « cloison » à partir de la vague 16 ; survivalCap : LE BALAYEUR 1 au plus jusqu’à la vague 15 puis 2 dès la vague 16 ; LA CLOISON 1 au plus jusqu’à la vague 17 puis 2 dès la vague 18. Le reste de la Survie (autres espèces, paliers, plafonds) n’est pas touché.',
  telegraphes:
    'enemies.ts (groundRings) : LE BALAYEUR — six cercles turquoise 0x7af0e0 de 1,3 m de rayon, centres à x ± 1,6, ± 4,8 et ± 8 m de son axe, à sa ligne de départ pendant l’armement (0,9 s) puis au front mobile (lockZ + stateTime × 9,5 m/s) pendant le balayage (3,2 s) ; LA CLOISON — un cercle cuivre 0xffb050 de 1,4 m de rayon au point de pose (2,6 m devant elle, sur la ligne vers le joueur) pendant l’armement (0,9 s). Ces anneaux sortent de la même fonction pour l’hôte (updateSalleWarnings, pool salleRings borné à 40 anneaux, masqué en qualité BAS) et pour l’invité (champ tg du snapshot coop, 10 anneaux au plus par ennemi, 40 au total, updateRemoteRings) : l’hôte comme l’invité voient les télégraphes, en affichage seul chez l’invité. Coop, côté invité : les cloisons de cuivre dressées par l’hôte arrivent dans le champ cl du snapshot (netSnapshotCloisons : x, y, z, largeur x, largeur z par cloison ; netApplyCloisons, affichage seul : l’invité voit le mesh, la boîte solide n’existe que chez l’hôte). Une session coop entre deux vraies machines n’a jamais été faite.',
  equilibrage:
    'AUCUN CHIFFRE EXISTANT TOUCHÉ : PV, dégâts, seuils, cadence, vitesse et portée des 64 autres espèces, des 70 boss de niveau, des 15 gardiens de salle et du joueur restent ceux de la v1.52.0. Seuls chiffres neufs : LE BALAYEUR (36 PV, 2,6 m/s, télégraphe 0,9 s, rideau 28 m de large à 9,5 m/s pendant 3,2 s, 12 dégâts, non parable, un coup par rideau, recharge 2,8 à 3,6 s) et LA CLOISON (38 PV, 2,8 m/s, télégraphe 0,9 s, cloison 2,6 × 1,9 × 0,3 m pendant 6 s, aucun dégât, recharge 2,2 à 3,0 s, une cloison à la fois, pool de 8). La seule retombée sur l’existant : le pool du chapitre 6 reçoit LE BALAYEUR, donc le tirage de la 6-06 change (voir la trame).',
  version:
    'version.ts : GAME_VERSION passe de 1.52.0 à 1.53.0. Le site ajoute la section #v153, la lecture #lecture-v153, le bloc #design-v153, le tableau #render-perf-v153-table, les captures v153-a et v153-b, la VAGUE 66 du journal, les mots-clés v1.53 et les compteurs relus dans le code : 66 espèces, 85 boss, 70 niveaux, 57 crânes, 25 dispositions, 10 ambiances.',
  perf:
    'Voir le tableau trame v1.53 ci-dessous : 10,7 ms de médiane / 15,3 ms de p95 sur 6-06 en HAUTE (update 2,6 ms, rendu 8,0 ms), 244 appels, 105 688 triangles, 53 programmes, navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, profile(24, 6), 12 ennemis vivants, une seule passe. La médiane est sous le budget de 13 ms (10,7 ms contre 12,5 ms à la v1.52) ; le p95 est 15,3 ms (17,1 ms à la v1.52). La scène de 6-06 n’a pas le même tirage qu’à la v1.52 (le pool du chapitre 6 reçoit LE BALAYEUR, 12 vivants au lieu de 9, +13 appels, +6 710 triangles) : l’écart de temps ne peut pas être attribué au code.',
  captures:
    'Deux vues 1440×900 du build v1.53.0 prises dans le canvas de jeu (g.captureFrame()), aussi en 720×450 : v153-a — 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE, ambiance CŒUR DE CUIVRE) : LE BALAYEUR (voxel turquoise, au centre) en plein télégraphe, six cercles turquoise 0x7af0e0 de 1,3 m au sol sur une ligne perpendiculaire à son axe, les cercles des extrémités coupés par le bord de l’image. v153-b — 7-04 LE PONT DE LAMES (LA PORTE DE CUIVRE, ambiance SEUIL DE CUIVRE) : LA CLOISON (voxel cuivre, au centre) et sa cloison de cuivre dressée (2,6 m × 1,9 m × 0,3 m, à droite), avec le cercle cuivre 0xffb050 de 1,4 m au point de pose, dans le coin inférieur droit.',
  limites:
    'La jouabilité réelle n’a pas été éprouvée en jeu manuel : les deux espèces ont été contrôlées au pas-à-pas dans le moteur sur le build v1.53.0 (LE BALAYEUR en 6-02 : armement 0,9 s, six anneaux hôte, passage en balayage, 12 dégâts bruts une seule fois par rideau, dash qui passe, retour en recharge à 3,2 s ; LA CLOISON en 7-04 : armement 0,9 s, un anneau hôte, cloison 2,6 × 1,9 × 0,3 m solide au tag « cloison », raycast bloqué, canSee faux, cloison retirée après 6 s ; boucle de jeu réelle 6 s en 6-02 avec LE BALAYEUR vivant, 0 erreur console), sans combat complet jusqu’à la mort ni partie de Survie. Le coop à deux machines réelles n’a pas été joué : le canal tg (identique aux vagues précédentes) et le nouveau champ cl des cloisons n’ont pas été regardés dans une partie à deux ; la boîte solide de la cloison n’existe que chez l’hôte (l’invité voit le mesh). La mesure de trame est une passe unique dans un navigateur cloud, sur un tirage différent de la v1.52 ; les salles 6-02 et 7-04 n’ont pas été mesurées ; le site a été contrôlé en 1440 et 390 px, pas le jeu en 390 px.',
};

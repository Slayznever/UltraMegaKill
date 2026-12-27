// VAGUE 58 — lecture v1.46 et tableau trame 6-06 HAUTE (mesure refaite avec le protocole de la v1.45).

export interface PerfV146Row {
  code: string;
  mark?: string;
  /** Build v1.45.0 (HAUT, 1440×900, profile(16, 6), vague d'ennemis réveillée) — mesure publiée v1.45. */
  v145: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.46.0 (HAUT, 1440×900, profile(16, 6), vague d'ennemis réveillée) — mesure de la vague 58. */
  v146: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V146 = {
  version: 'v1.46',
  measured: true,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même famille de poste que la ligne v1.45, mais passe de mesure distincte : le chiffre n’est pas une comparaison de machines.',
  protocol:
    'Build de production v1.46.0 servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), 100 pas de simulation à 1/60 s avec PV du joueur maintenus à 100, 12 ennemis vivants au départ et pendant la mesure, puis g.profile(16, 6) sur la scène rendue.',
  before:
    'v1.45.0 (mesure publiée, même protocole) : 13,5 ms de médiane / 18,5 ms de p95, 314 appels de dessin, 95 956 triangles, 51 programmes.',
  after:
    'v1.46.0 (vague 58, même protocole) : 10,7 ms de médiane / 23,7 ms de p95, 293 appels de dessin, 93 486 triangles, 54 programmes (update 2,5 ms, scène 8,1 ms, bloom 0,1 ms, rendu 8,2 ms).',
  note:
    'Les deux lignes viennent de deux passes cloud différentes : la médiane baisse (10,7 contre 13,5 ms) mais le p95 monte (23,7 contre 18,5 ms). Ce ne sont pas deux mesures appariées sur un même poste ; aucune conclusion de gain ou de perte n’est tirée. On rapporte le chiffre brut de la v1.46 et son environnement.',
  caveat:
    'Le budget de 14 ms de la v1.45 n’est pas un critère de cette vague : aucune baisse de qualité n’a été faite (mêmes réglages HAUTE). La mesure vient d’un navigateur cloud (ANGLE Metal), pas de la machine d’un joueur.',
  levels: [
    { code: '6-06', mark: 'LA SALLE DES ROUAGES', v145: { median: 13.5, p95: 18.5, calls: 314, tris: 95956, programs: 51 }, v146: { median: 10.7, p95: 23.7, calls: 293, tris: 93486, programs: 54 } },
  ] as PerfV146Row[],
};

export const DESIGN_V146 = {
  resume:
    'v1.46.0, en quatre lots sur main : quatre espèces (lot 1), LE CONTREPOIDS douzième gardien de salle (lot 2), le métal des armes et la vie dans l’air (lot 3), puis les captures, la trame, la version et la publication (lot 4). Aucun dégât, PV, cadence, seuil ni hitbox existants modifiés ; aucune dépendance ajoutée.',
  especes:
    'enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts : RIVETEUR 40 PV (tourelle, 5-02, rafale de trois orbes, 7 dégâts chacune, 19 m/s, télégraphe 0,6 s, recharge 2,2 à 2,9 s) ; PORTE-SCEAU 34 PV (5-03, ne tire pas, sceau sur deux alliés dans 6 m qui absorbe 14 dégâts de tirs légers) ; BASCULEUR 30 PV (5-04, téléportation à 2,4 m dans le dos, télégraphe 0,55 s, 9 dégâts dans 3,3 m, récupération 1,4 s) ; CLAIRON 28 PV (5-05, garde 8 à 13 m, télégraphe 0,7 s, onde en anneau de 18 m à 7,5 m/s sur 2,4 s, 9 dégâts au passage, recharge 2,6 à 3,4 s). Toutes en Survie vague 12, au musée et au carnet. Roster : 52 espèces.',
  boss:
    'bossData.ts (ROOM_BOSSES, 12e entrée) et enemies.ts : LE CONTREPOIDS, « Poids suspendu de la Machine-Monde », chapitre 6, niveau 58 = 6-09, 315 PV, type zone, soin +40 PV, code de variante coop 12. BALAYAGE : télégraphe 0,9 s, bande au sol sur toute la largeur de la nef, 16 dégâts au passage. CHARGE : télégraphe 0,7 s, quatre cercles, quatre poids du plafond, 12 dégâts chacun. La Machine-Monde a trois gardiens (6-03, 6-07, 6-09) ; 12 gardiens de salle, 82 boss (70 de niveau + 12 de salle), musée 12/12.',
  armes:
    'engine/weaponModels.ts (MAT_FRAG et makeMats) : métal de base plus sombre par matériau, usure et rayures calculées dans le fragment shader (aucun triangle en plus), spéculaire plus serré et teinté par le métal, parties émissives colorées par arme (accentGlow 1,75 → 1,1, lens 2,2 → 1,5, facteur 1,5 → 1,0) sans toucher au bloom général. Aucun chiffre d’arme modifié.',
  air:
    'engine/renderData.ts et engine/ambience.ts : une famille de particules d’air par chapitre, un seul nuage de 180 points (un appel de dessin) — braises montantes aux chapitres 1 et 3, poussière en suspension aux chapitres 4 et 5 (et poussière froide au chapitre 2), moucherons de cuivre aux chapitres 6 et 7. Masquées et non mises à jour en qualité BAS (game.ts, applyQuality).',
  version:
    'version.ts : GAME_VERSION passe de 1.45.0 à 1.46.0 (GAME_UPDATED 2026-12-27). Le site ajoute la section #v146, la lecture #design-v146, le tableau #render-perf-v146-table, les compteurs (52 espèces, 82 boss, 12 gardiens, musée 12/12) et les captures v146-especes, v146-contrepoids, v146-air et v146-arme.',
  perf:
    'Voir le tableau trame v1.46 ci-dessous : 10,7 ms de médiane / 23,7 ms de p95 sur 6-06 en HAUTE avec la vague d’ennemis réveillée (12 vivants), 293 appels, 93 486 triangles, 54 programmes, navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, profile(16, 6). Repère v1.45 : 13,5 ms / 18,5 ms, 314 appels, 95 956 triangles, 51 programmes. Deux passes distinctes : aucun gain ni perte n’est revendiqué.',
  captures:
    'Quatre vues 1440×900 du build v1.46.0 en WebP, chacune aussi en 720×450 : v146-especes (5-02, les quatre nouvelles espèces et leurs cercles au sol), v146-contrepoids (6-09, LE CONTREPOIDS pendant le télégraphe du BALAYAGE), v146-air (les moucherons de cuivre de LA MACHINE-MONDE), v146-arme (le revolver PIERCER face à une paroi claire).',
  limites:
    'les particules d’air sont masquées en qualité BAS ; le rendu à l’écran des trois familles dans tous les chapitres n’a pas été regardé une par une (seule la famille de cuivre du chapitre 6 est en capture) ; les autres armes que le revolver n’ont pas été regardées en capture, mais partagent le même shader et le même matériau ; la trame vient d’un navigateur cloud (ANGLE Metal Apple M4 Pro), pas de la machine d’un joueur.',
};

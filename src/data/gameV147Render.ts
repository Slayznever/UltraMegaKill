// VAGUE 60 — lecture v1.47 et tableau trame 6-06 HAUTE (mesure refaite avec le protocole du lot 3).

export interface PerfV147Row {
  code: string;
  mark?: string;
  /** Build v1.46.0 (HAUT, 1440×900, profile(16, 6), vague d'ennemis réveillée) — mesure publiée vague 58. */
  v146: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.47.0, lot 3 (HAUT, 1440×900, profile(24, 6), 100 pas, 12 vivants) — mesure de la vague 59. */
  v147a: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.47.0, lot 4 (HAUT, 1440×900, profile(24, 6), 100 pas, 12 vivants) — mesure de la vague 60. */
  v147b: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V147 = {
  version: 'v1.47',
  measured: true,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même famille de poste que les lignes v1.46 et lot 3, passes distinctes : le chiffre n’est pas une comparaison de machines.',
  protocol:
    'Build de production v1.47.0 servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), 6 pas d’entrée puis marche jusqu’à z = −10 (vague réveillée), 100 pas de simulation à 1/60 s avec PV du joueur maintenus à 100, 12 ennemis vivants, puis g.profile(24, 6) sur la scène rendue.',
  before:
    'v1.46.0 (vague 58, profile(16, 6)) : 10,7 ms de médiane / 23,7 ms de p95, 293 appels de dessin, 93 486 triangles, 54 programmes. Référence à ne pas dépasser.',
  after:
    'v1.47.0 lot 3 (vague 59, profile(24, 6)) : 9,2 ms de médiane / 11,4 ms de p95, 93 appels, 75 996 triangles. v1.47.0 lot 4 (vague 60, ce chiffre, profile(24, 6)) : 8,3 ms de médiane / 12,6 ms de p95, 93 appels de dessin, 80 916 triangles, 56 programmes (update 1,5 ms, rendu 6,7 ms).',
  note:
    'Les trois lignes viennent de passes cloud différentes (protocole 16, 6 puis 24, 6) : la médiane baisse (10,7 → 9,2 → 8,3 ms) mais les triangles bougent (93 486 → 75 996 → 80 916) sans changement du code de la 6-06. Ce ne sont pas des mesures appariées ; aucun gain n’est revendiqué, seule la tenue du budget est constatée : les trois chiffres restent sous la référence v1.46.',
  caveat:
    'La mesure vient d’un navigateur cloud (ANGLE Metal), pas de la machine d’un joueur. Les salles neuves des chapitres 5 à 7 n’ont pas été mesurées une par une ; elles n’ajoutent que des pièces fusionnées par matériau au build.',
  levels: [
    {
      code: '6-06',
      mark: 'LA SALLE DES ROUAGES',
      v146: { median: 10.7, p95: 23.7, calls: 293, tris: 93486, programs: 54 },
      v147a: { median: 9.2, p95: 11.4, calls: 93, tris: 75996, programs: 0 },
      v147b: { median: 8.3, p95: 12.6, calls: 93, tris: 80916, programs: 56 },
    },
  ] as PerfV147Row[],
};

export const DESIGN_V147 = {
  resume:
    'v1.47.0, en quatre lots sur main : quatre espèces (lot 1), LE SOUPIRAIL treizième gardien de salle en 2-09 (lot 2), quatre dispositions et deux ambiances neuves pour les chapitres 1 à 4 (lot 3), puis deux dispositions neuves pour les chapitres 5 à 7, les captures, la trame, la version et la publication (lot 4). Aucun chiffre d’équilibrage existant modifié (PV, dégâts, seuils, cadence, vitesse), coop UMK-XXXX intact, télégraphes des gardiens côté hôte et côté invité intacts.',
  especes:
    'enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts : REPIQUEUR 26 PV (3,0 m/s, longe murs et piliers, télégraphe 0,45 s, trait 5 dégâts à 16 m/s, décroché 1 s par tout coup) ; LA SOUFFLERIE 48 PV (1,8 m/s, gonfle 0,9 s, cône de 9 m sur 11 m, 8 dégâts + poussée) ; LE CLOU 22 PV (5,2 m/s, se plante à moins de 2 m, télégraphe 0,8 s, cercle 2,6 m, explose à 18 dégâts et meurt) ; LE TISSERAND 56 PV (2,6 m/s, fil mur à mur en 2,5 s, 7 dégâts + vitesse ÷2 pendant 1,5 s, deux fils au maximum). Une espèce par pool de chapitre 1 à 4 (paliers 2 à 5), niveaux imposés, Survie vagues 12 et 14. Roster : 56 espèces.',
  boss:
    'bossData.ts (ROOM_BOSSES, 13e entrée) et enemies.ts : LE SOUPIRAIL, « Soufflets de froid du Coffre », chapitre 2, niveau 18 = 2-09, 300 PV, type zone, soin +40 PV, code de variante coop 13. Trois bouches fixes ; télégraphe 1,0 s, souffle 0,5 s, cône 12 m × 11 m, 14 dégâts, recul 18, un coup par souffle ; flaque de givre 6 s (vitesse ×0,5, sans dégât) ; récupération 1,4 s à ×1,5 ; recharge 1,6 à 2,2 s. 13 gardiens de salle, 83 boss (70 de niveau + 13 de salle), musée 13/13, 57 crânes.',
  salles14:
    'level/level.ts : NEF DES GALERIES (1-02, 1-04, 2-05, 3-08, 3-10, 4-05), COUR DES PILIERS (2-02, 3-02, 4-09), HALLE AUX CUVES (1-08, 2-08, 2-09, 3-04, 3-06, 4-02), PUITS DES PASSERELLES (1-06, 2-07, 3-07, 4-03, 4-10) — blocs de couverture avec collision, décor et lumières fusionnés au build (dressV147Layout) ; nouveau sac de tirage pour les chapitres 1 à 4 ; 21 dispositions au total avec le lot 4.',
  salles57:
    'level/level.ts : ROTONDE DES STATUES (Panthéon — estrade 0,55 m, six colonnes de 2,5 m, obélisque d’or 4,2 m, lustre, arcs dorés) en 5-04, 5-08 et 5-05 (LA COURONNE) ; GALERIES DE CONDUITES (Machine-Monde et Porte de Cuivre — galeries latérales de 1,15 m, quatre piles de conduites de 2,2 m, collecteur bas de 0,95 m, collecteurs muraux et traverses) en 6-04, 6-08, 6-09 (LE CONTREPOIDS), 7-04, 7-06 (LE LIEN) et 7-08. TURBINES JUMELLES (6-05) et ENGRENAGES DE CUIVRE (7-05) inchangées. 21 dispositions de salle.',
  ambiances:
    'engine/renderData.ts et engine/ambience.ts : AUBE DE CUIVRE (index 7 — ciel vert-de-gris 0x0e3240, horizon de cuivre 0xe08a5a, contre-jour cyan 0x4fe0c8, brume 0x10282a densité 0,014, poussière froide) et NUIT DE BRAISES ÉTOUFFÉES (index 8 — nuit étoilée 0,85, horizon 0x6a2a18, exposition 0,74, saturation 0,90, brume 0x1c1112 densité 0,019, braises lentes). 9 ambiances au total ; les sept ambiances de chapitre restent intactes.',
  version:
    'version.ts : GAME_VERSION passe de 1.46.0 à 1.47.0 (GAME_UPDATED 2026-12-27). Le site ajoute la section #v147, le bloc #design-v147, le tableau #render-perf-v147-table, les compteurs (56 espèces, 83 boss, 13 gardiens, 21 dispositions, 9 ambiances, musée 13/13, 57 crânes) et les captures v147-nef, v147-cuves, v147-rotonde et v147-conduites.',
  perf:
    'Voir le tableau trame v1.47 ci-dessous : 8,3 ms de médiane / 12,6 ms de p95 sur 6-06 en HAUTE avec la vague réveillée (12 vivants), 93 appels, 80 916 triangles, 56 programmes, navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, profile(24, 6). Repères : lot 3 9,2 ms / 11,4 ms · 93 appels · 75 996 triangles ; v1.46 10,7 ms / 23,7 ms · 293 appels · 93 486 triangles · 54 programmes. Passes distinctes : aucun gain revendiqué, budget tenu.',
  captures:
    'Quatre vues 1440×900 du build v1.47.0 en WebP, chacune aussi en 720×450 : v147-nef (1-04, NEF DES GALERIES sous AUBE DE CUIVRE), v147-cuves (3-04, HALLE AUX CUVES sous NUIT DE BRAISES ÉTOUFFÉES), v147-rotonde (5-04, ROTONDE DES STATUES, LE PANTHEON), v147-conduites (6-04, GALERIES DE CONDUITES, LA MACHINE-MONDE).',
  limites:
    'les collisions et la jouabilité réelle des six salles neuves n’ont pas été parcourues en jeu manuel (rendu depuis la position de départ, pas de blocage constaté, 0 erreur console) ; les gardiens des chapitres 5 à 7 n’ont été vus actifs que dans ROTONDE DES STATUES (LA COURONNE 5-05, 290/290 PV) et GALERIES DE CONDUITES (LE CONTREPOIDS 6-09, 315/315 PV), pas jusqu’à leur mort ; la trame vient d’un navigateur cloud, et les salles neuves des chapitres 5 à 7 n’ont pas été mesurées une par une.',
};

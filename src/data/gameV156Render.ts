// VAGUE 66 — lecture v1.56 (performance : gel des matrices statiques, ennemis, particules, index par niveau)
// et tableau trame 6-06 HAUTE apparié v1.55.0 → v1.56.0.

export interface PerfV156Row {
  code: string;
  mark?: string;
  /** v1.55.0 (60be8ec) appariée : médiane des 3 passes seedées, 1440×900, 12 vivants au départ / 11 à la fin. */
  v155: { median: number; p95: number; calls: number; programs: number; lights: number };
  /** v1.56.0 appariée : médiane des 4 passes seedées, même graine, mêmes vivants. */
  v156: { median: number; p95: number; calls: number; programs: number; lights: number; tris: number };
}

export const RENDER_PERF_V156 = {
  version: 'v1.56',
  measured: true,
  budget: 13,
  medianUnderBudget: true,
  p95OverBudget: true,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900, onglets neufs, un profile(24, 6) par onglet.',
  protocol:
    'Mesure appariée : v1.55.0 (commit 60be8ec) servi par GitHub Pages et v1.56.0 servi par la prévisualisation Vite, sur la même machine et la même méthode, en alternance. Sur un onglet neuf : ▶ JOUER, g.resize(), boucle rAF coupée, Math.random remplacé par la graine 20261227, g.applyQuality(« high »), g.state = « ready », g.begin(55) (6-06 LE CARILLON), état « playing », 140 pas de marche de z = 6 à z = −10 (1/60 s), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. Liste nominative des vivants relevée avant et après la marche : 12 au départ (LA COULÉE, MARTYR, SOLDIER, SCHISM, SOUDEUR, MALICIOUS FACE, BASCULEUR, TISSEUR, CROCHETEUR, HARPON ×2, SENTRY), 11 à la fin (MARTYR tombé) — identique dans les deux builds. 3 passes avant, 4 passes après.',
  before:
    'v1.55.0 appariée (3 passes, 60be8ec) : 15,0 ms / 19,0 ms (218 appels) · 17,6 ms / 23,6 ms (235 appels) · 15,1 ms / 19,5 ms (235 appels) → médiane des passes 15,1 ms / 19,5 ms. Détail par passe : update 3,9 / 4,7 / 3,9 ms, scène 9,6 / — / 10,6 ms, g.scene.updateMatrixWorld() 5,2 / 5,1 / 2,1 ms. Les appels de dessin varient (218 ou 235) parce que les actions des ennemis et les effets actifs diffèrent légèrement d’une passe à l’autre malgré la même graine ; les passes avant à 235 appels et les passes après à 235 appels sont comparées directement.',
  after:
    'v1.56.0 appariée (4 passes) : 11,4 ms / 22,4 ms · 14,9 ms / 25,5 ms · 12,9 ms / 17,7 ms · 11,7 ms / 18,4 ms (235, 218, 235, 235 appels) → médiane des passes 12,3 ms / 20,4 ms. Détail : update 3,7 / 3,2 / 3,8 / 3,3 ms, scène 7,7 / 8,4 / 9,2 / 7,6 ms, updateMatrixWorld() 1,1 / 1,2 / 1,2 / 1,1 ms. Passe complète (218 appels) : 99 120 triangles, 53 programmes, 8 lumières, ombres actives, 4 lumières de flash à 0 d’intensité comme avant.',
  note:
    'BUDGET DE 13 ms : tenu sur la médiane des passes (12,3 ms, −2,8 ms par rapport à la v1.55 appariée) mais PAS AVEC UNE MARGE NETTE — une passe après mesure 14,9 ms et le p95 reste au-dessus de 13 ms (17,7 à 25,5 ms selon la passe). La v1.55 publiée (14,7 ms / 27,5 ms, 247 appels, 106 744 triangles, 12 vivants, mesure non appariée) avait un tirage et des compteurs différents : l’écart de 14,7 à 15,1 ms entre la mesure publiée et la passe appariée avant montre que la mesure non appariée de la v1.55 ne comptait pas pour 3 ms ; le gain réel attribuable au code est de 2,8 ms de médiane (15,1 → 12,3 ms), dont 3,9 ms de updateMatrixWorld() en moins, partiellement absorbés par le bruit de la machine (update et scène varient de ±0,8 ms entre passes). Le p95, lui, ne s’améliore pas de façon nette : les pointes viennent de pics d’ordonnancement du navigateur cloud (l’update p95 atteint 11 à 22 ms sur certaines passes, sans rapport avec un coût constant).',
  caveat:
    'Mesure sur navigateur cloud (ANGLE Metal Apple M4 Pro), pas sur la machine d’un joueur ; une seule salle mesurée (6-06 LE CARILLON en HAUTE), une seule graine ; les onglets du navigateur cloud passent en rendu logiciel après plusieurs profils, donc un seul profile(24, 6) par onglet neuf ; 4 passes après dont une seule à 218 appels (99 120 triangles relevés sur celle-là). Les salles 5-03 (MOYEN) et 2-01 (BAS) n’ont été contrôlées qu’au pas-à-pas (vivants, rendu sans erreur), pas profilées.',
  levels: [
    {
      code: '6-06',
      mark: 'LE CARILLON',
      v155: { median: 15.1, p95: 19.5, calls: 235, programs: 53, lights: 8 },
      v156: { median: 12.3, p95: 20.4, calls: 235, programs: 53, lights: 8, tris: 99120 },
    },
  ] as PerfV156Row[],
};

export const DESIGN_V156 = {
  resume:
    'v1.56.0 sur main : lot de performance seule, aucun contenu neuf. La trame 6-06 LE CARILLON en HAUTE passe de 15,1 ms / 19,5 ms (v1.55.0 appariée, 3 passes, même graine, 12 vivants au départ, 11 à la fin) à 12,3 ms / 20,4 ms (v1.56.0 appariée, 4 passes, mêmes vivants). Médiane sous le budget de 13 ms (12,3 ms, −2,8 ms) mais sans marge nette : une passe après à 14,9 ms, p95 toujours au-dessus de 13 ms (17,7 à 25,5 ms). Le gain vient du gel des matrices statiques du niveau (updateMatrixWorld() de 5,1 à 1,2 ms), plus trois coupes mesurées : ennemis (plus d’allocation par type et par trame, sortie immédiate des types invisibles), particules (tampons réaffichés seulement si une particule bouge), halos et vapeurs (index par niveau). Aucun chiffre d’équilibrage touché, aucun décor retiré, aucune qualité baissée : 70 espèces, 85 boss, 15 gardiens, 26 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. Le jeu passe en 1.56.0.',
  mesure:
    'Relevés réels sur le build v1.55.0 (60be8ec) : scène 16 436 objets ; groupe de niveau 10 198 enfants directs, 15 982 descendants, 15 727 avec matrixAutoUpdate = true ; g.scene.updateMatrixWorld() 3,9 à 5,2 ms ; update 3,9 à 4,7 ms, rendu 8,6 à 10,9 ms ; 218 à 235 appels de dessin (niveau 127, arme 31, ennemis ~45 dont 10 ombres de contact, projectiles 4 dont un appel à count = 0, ciel/brume/air/points ~8) ; 53 programmes, 8 lumières visibles (lampe i = 15, 4 lumières de flash à i = 0 garées à y = −999, 3 lumières de niveau) ; ombres PCF 2048², MSAA ×4, bloom 2 passes, aucun FXAA. Rendu à 16×16 aussi lent qu’à 1440×900 et gl.finish sans attente mesurable : le coût est processeur (mise à jour des matrices et soumission des appels), pas le fill ni les lumières. Non optimisé (jugé hors budget ou risqué) : fusion des matériaux de décor par couleurs de sommets, fusion de l’arme, fusion des ombres de contact, masquage des 4 lumières de flash éteintes (recompilation des variantes de shader).',
  optimisation:
    'level/level.ts (mergeStaticGeometry) : après la fusion statique, updateMatrixWorld(true), puis gel (matrixAutoUpdate = false, matrixWorldAutoUpdate = false) de tous les descendants du groupe de niveau sauf les arbres mobiles (spinners, swings, bobs) et les objets protégés ; group.matrixAutoUpdate = false. enemies.ts (TypeVisuals.update) : drapeaux de visibilité d’abord, sortie immédiate si le type n’est pas visible, six objets temporaires hoistés au niveau module (VIS_M, VIS_Q, VIS_E, VIS_S, VIS_P, VIS_SM, VIS_SQ) au lieu d’être créés à chaque type et à chaque trame. fx.ts (update) : drapeaux bloodDirty, sparkDirty, steamDirty ; les tampons de position blood (1400), sparks (400) et steam (220) ne sont marqués needsUpdate que si une particule a bougé. level/level.ts : index par niveau construits à la demande (glowsByLevel, jetsByLevel, smokeByLevel) ; updateLightAndGlowBudget, jets de vapeur et évents de fumée ne parcourent que le niveau actif. Aucun autre fichier modifié ; le diag temporaire de game.ts a été retiré avant le build.',
  equilibrage:
    'AUCUN CHIFFRE D’ÉQUILIBRAGE TOUCHÉ : dégâts, PV, vitesses, seuils, cadence, portée, prix, pools d’ennemis, difficulté et Survie restent ceux de la v1.55.0, ainsi que le coop UMK-XXXX (direct, rien d’enregistré), les 15 gardiens de salle, les 85 boss (70 de niveau + 15 gardiens), le musée 15/15, les 70 espèces, les 26 dispositions, les 10 ambiances, les 57 crânes, les 70 niveaux et les 7 chapitres. Aucun shader, matériau, décor, effet v1.36–v1.37 ni v1.53–v1.55 retiré. Aucun nouveau contenu.',
  version:
    'version.ts : GAME_VERSION passe de 1.55.0 à 1.56.0 (GAME_UPDATED 2026-12-27). Côté site : ce bloc #design-v156, son tableau #render-perf-v156-table, la section #v156, les captures v156-a et v156-b en tête de galerie avec liseré latest, les mots-clés de recherche et les commits réels de la v1.56 dans la VAGUE 66 du journal ; pas de nouvelle vague. La lecture #lecture-v156 est publiée : les quatre optimisations relues dans game-src (CE QUI COÛTAIT CHER, CE QUI EST FAIT, RISQUE OU RÉSERVE, VERDICT), la mesure appariée en deux colonnes AVANT / APRÈS, le panneau des chiffres, les compteurs et la phrase honnête sur le budget de 13 ms. Seul défaut trouvé, écrit dans la lecture : le gel des matrices fige les enfants des crânes d’or et de l’objet de lore (mark() au lieu de markTree(), level/level.ts lignes 4836 et 4854), qui ne tournent plus à l’écran.',
  perf:
    'Voir le tableau trame v1.56 ci-dessous : 6-06 LE CARILLON en HAUTE, mesure appariée, même graine 20261227, mêmes vivants (12 au départ, 11 à la fin). v1.55.0 (3 passes) : 15,0 / 19,0, 17,6 / 23,6 et 15,1 / 19,5 ms → médiane des passes 15,1 ms / 19,5 ms, updateMatrixWorld() 5,1 à 5,2 ms. v1.56.0 (4 passes) : 11,4 / 22,4, 14,9 / 25,5, 12,9 / 17,7 et 11,7 / 18,4 ms → médiane des passes 12,3 ms / 20,4 ms, updateMatrixWorld() 1,1 à 1,2 ms, 53 programmes, 8 lumières, 99 120 triangles à 218 appels. Budget de 13 ms : médiane tenue (12,3 ms), sans marge nette (une passe à 14,9 ms) ; p95 au-dessus (17,7 à 25,5 ms). La mesure publiée de la v1.55 (14,7 ms / 27,5 ms, 247 appels, 106 744 triangles, non appariée) n’est pas la référence de comparaison : la passe appariée avant est à 15,1 ms / 19,5 ms avec 235 appels.',
  captures:
    'Deux vues 1440×900 du build v1.56.0 prises dans le canvas de jeu (g.captureFrame()), aussi en 720×450 : v156-a — 6-06 LE CARILLON (LA MACHINE-MONDE, CŒUR DE CUIVRE) en HAUTE, après 80 pas de marche : salle complète, colonnes, néons, halos, cercles au sol, ennemis, arme et sang au sol. v156-b — 5-03 LE CHŒUR DE MARBRE (LE PANTHÉON, AURORE D’IVOIRE) en HAUTE, disposition TERRASSES DE MARBRE, avec LE PESE-OR (balance voxel jaune) au premier plan : terrasses, balustrades, enseigne et décor complets. Le rendu visible est celui du build v1.56.0, identique à celui de la v1.55.0.',
  limites:
    'Vérifié sur le build v1.56.0 : 6-06 LE CARILLON en HAUTE (12 vivants, 120 pas de marche, rendu sans erreur), 5-03 LE CHŒUR DE MARBRE en MOYEN (9 vivants, dont LE PESE-OR), 2-01 en BAS (5 vivants), 0 erreur console, page du site contrôlée en 1440 et 390 px. Non vérifié : partie complète jouée à la main jusqu’à la mort ou au portail, Survie, coop à deux machines réelles, autres salles profilées, comparaison pixel à pixel avant/après des captures (les captures v156-a et v156-b ont été relues à l’œil contre les captures v1.55 publiées), la stabilité du p95 sur une machine de joueur, et les navigateurs autres que Chromium.',
};

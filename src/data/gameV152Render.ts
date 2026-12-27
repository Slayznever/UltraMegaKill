// VAGUE 65 — lecture v1.52 (LE SONNEUR, CLOCHES DE BASALTE) et tableau trame 6-06 HAUTE
// (mesure unique du build v1.52.0, même protocole que la vague 64).

export interface PerfV152Row {
  code: string;
  mark?: string;
  /** Build v1.51.0 (vague 64) : référence publiée, profile(24, 6), 1440×900, 9 vivants. */
  v151: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.52.0 (vague 65) : profile(24, 6), 1440×900, 9 vivants, une seule passe. */
  v152: { median: number; p95: number; calls: number; tris: number; programs: number };
}

export const RENDER_PERF_V152 = {
  version: 'v1.52',
  measured: true,
  budget: 13,
  medianUnderBudget: true,
  p95OverBudget: true,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul, onglet rechargé avant la mesure.',
  protocol:
    'Build de production v1.52.0 servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), état « playing », 140 pas de marche de z = 6 jusqu’à z = −10 (1/60 s, PV du joueur maintenus à 100), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. 9 ennemis vivants, une seule passe.',
  before:
    'v1.51.0 (vague 64, référence publiée) : 12,7 ms de médiane / 16,6 ms de p95, 230 appels, 98 382 triangles, 53 programmes (update 2,9 ms, rendu 9,6 ms), 9 ennemis vivants, 8 lumières. v1.50.0 : 10,3 ms / 12,6 ms · 245 appels · 100 314 triangles · 53 programmes.',
  after:
    'v1.52.0 (vague 65, ce chiffre) : 12,5 ms de médiane / 17,1 ms de p95, 231 appels, 98 978 triangles, 53 programmes (update 3,1 ms, rendu 9,2 ms), 9 ennemis vivants, 8 lumières.',
  note:
    'LA MÉDIANE RESTE SOUS LE BUDGET DE 13 ms (12,5 ms contre 12,7 ms à la v1.51) ; le p95 est à 17,1 ms, au-dessus du budget, contre 16,6 ms à la v1.51. La scène de 6-06 (55) N’A PAS CHANGÉ : ni sa disposition (FORCED_LAYOUT ne touche que 33 et 36), ni son ambiance (CŒUR DE CUIVRE), ni son pool d’espèces (aucune espèce neuve en v1.52) ; les gardiens de salle et LE SONNEUR n’existent pas en 6-06. Les 9 vivants relevés sont les mêmes qu’à la v1.51 : LA COULÉE, GUÊPE, PENDU, MALICIOUS FACE, RIVETEUR, BOURRON, BOMBARDIER, SOLDIER, HARPON. L’écart (médiane −0,2 ms, p95 +0,5 ms, 1 appel et 596 triangles de plus) est dans la mesure, pas dans le code : même décor, aucun shader ajouté, aucun décor retiré.',
  caveat:
    'Mesure unique dans un navigateur cloud (ANGLE Metal), pas sur la machine d’un joueur ; deux passes non appariées (v1.51 et v1.52) sur la même scène. La salle 4-04 où vit LE SONNEUR n’a pas été mesurée.',
  levels: [
    {
      code: '6-06',
      mark: 'LE CARILLON',
      v151: { median: 12.7, p95: 16.6, calls: 230, tris: 98382, programs: 53 },
      v152: { median: 12.5, p95: 17.1, calls: 231, tris: 98978, programs: 53 },
    },
  ] as PerfV152Row[],
};

export const DESIGN_V152 = {
  resume:
    'v1.52.0 sur main : LE SONNEUR, quinzième gardien de salle, en 4-04 LES CLOCHES (L’ABÎME), et une disposition neuve pour le chapitre 4, CLOCHES DE BASALTE (24 → 25), imposée en 4-04 et en 4-07 LE SILENCE. Aucun chiffre d’équilibrage existant modifié : PV, dégâts, seuils, cadence, vitesse des 64 espèces, des 70 boss de niveau et des 14 autres gardiens restent ceux de la v1.51.0 ; les 24 autres dispositions, les 10 ambiances, les armes et le coop UMK-XXXX (direct, rien d’enregistré) sont inchangés. 85 boss (70 de niveau + 15 gardiens), 15 gardiens de salle, 25 dispositions, 10 ambiances, musée 15/15, 64 espèces, 57 crânes, 70 niveaux, 7 chapitres. Le jeu passe en 1.52.0.',
  gardien:
    'bossData.ts : RoomBossId et ROOM_BOSSES reçoivent une 15e entrée, id « sonneur », nom « LE SONNEUR », sous-titre « Sonneur des cloches noyées », chapitre 3 (L’ABÎME), niveau 33 = 4-04 LES CLOCHES, 320 PV, attackType « zone », attackTypes [« zone », « tir »], attacks VOLÉE DE CLOCHE (windup 0,9, damage 8) et GLAS (windup 1,1, damage 14), récompense « soin » (« Soin +40 PV »). Pourquoi 4-04 : le niveau n’avait aucun gardien ; L’ABÎME n’en avait que deux (4-05 LE BRISEUR, 4-08 L’ŒIL DE LA FAILLE) ; 4-04 n’est ni la première salle du chapitre (4-01, toujours standard) ni la dernière (4-10) ; le nom LES CLOCHES donne le décor de l’arène. Les quatorze autres gardiens (LE BRISEUR 4-05, L’ŒIL DE SALLE 5-09, LA FORGE 6-07, LE LIEN 7-06, LE VERROU 2-07, LE VEILLEUR 3-09, LE BRASIER 1-09, L’ŒIL DE LA FAILLE 4-08, LE PILON 7-03, LA COURONNE 5-05, LE RÉGULATEUR 6-03, LE CONTREPOIDS 6-09, LE SOUPIRAIL 2-09, LE FONDEUR 3-06) ne sont pas touchés ; le fonctionnement du gardien 4-08 n’est pas touché.',
  mecanique:
    'enemies.ts (aiSalleSonneur, startSonneurVolley, startSonneurGlas ; constantes SONNEUR_BELL_R = 3,4 m et SONNEUR_BELL_OFFS) : deux attaques, dans cet ordre. VOLÉE DE CLOCHE : armement 0,9 s, direction verrouillée vers le joueur dans volley [dx, dz] ; cinq orbes parables (8 dégâts, 16 m/s, 0,17 rad entre deux orbes, éventail de −2 à +2) ; l’état attack dure 0,4 s. GLAS : armement 1,1 s ; les quatre cloches sont à (±4,8 ; 0) et (0 ; ±3,6) autour du point d’apparition du gardien (x = p.x, z = zDoor + 5, zDoor = −0,34 l) ; à la frappe, chaque cloche sonne : 14 dégâts et recul de 10 à qui se tient à moins de 3,4 m d’une cloche, un seul coup par GLAS (dashCombo) ; l’état attack dure 0,55 s. Puis RÉCUPÉRATION 1,5 s : il ne bouge plus, tous les dégâts reçus sont multipliés par 1,5 (takeDamage), un anneau doré grandit à ses pieds ; il recharge ensuite 1,5 à 2,1 s (attackCd posé à la sortie de la récupération, décrémenté à chaque image) en flottant autour du joueur (CFG.salle.speed × 0,55 = 1,43 m/s ; approche au-delà de 12 m, recule sous 9 m, orbite entre les deux). L’arène participe : les quatre cloches de laiton suspendues blessent pendant le GLAS ; les stèles de la disposition CLOCHES DE BASALTE, derrière la herse, servent de couvertures basses contre les orbes.',
  disposition:
    'level/level.ts : RoomLayout gagne « cloches », ROOM_LAYOUT_NAMES gagne « cloches: CLOCHES DE BASALTE » (25e disposition) ; FORCED_LAYOUT : 33: cloches (4-04 LES CLOCHES, salle du SONNEUR) et 36: cloches (4-07 LE SILENCE). Blocs (basalte, SurfaceKind « abyss ») : x ± 3,0, z = −0,46 l, 1,5 × 1,5 × 1,5 m ; x ± 4,4, z = −0,68 l, 1,4 × 0,85 × 3,2 m. L’axe central et l’arène du gardien (z de −0,34 l à 0) restent libres. Décor (dressV152Layout, dressSonneurBells) : sur chaque stèle une cloche de laiton (0,7 × 0,55 × 0,7 m, jupe 0,92 × 0,22, cerveau 0,22 × 0,24, battant en acier), liseré et halo violets, deux lampes à arc ; en 4-04, quatre cloches de laiton suspendues au plafond par une chaîne (solid avec collide = false : aucune collision nouvelle) aux décalages (±4,8 ; 0) et (0 ; ±3,6) depuis (p.x, zDoor + 5), mêmes valeurs que SONNEUR_BELL_OFFS. Aucun matériau neuf, aucun shader neuf ; la 6-06 (55) garde son décor et son tirage.',
  telegraphes:
    'enemies.ts (groundRings, branche « sonneur ») : VOLÉE — cercle violet (0xc9a0ff) à ses pieds, 1,0 → 2,0 m, et trois cercles violets de 0,9 m à 4, 8 et 12 m le long de l’axe verrouillé, pendant l’armement (0,9 s) puis pendant l’attaque (0,4 s) ; GLAS — un cercle sous chacune des quatre cloches (centre spawnPoint + décalage), rayon 1,02 → 3,4 m pendant l’armement (1,1 s), puis cercle orange 0xffb050 de 3,4 m pendant la frappe (0,55 s) ; RÉCUPÉRATION — anneau doré (0xffe08a) de 1,5 → 2,5 m pendant les 1,5 s. Ces anneaux sortent de la même fonction pour l’hôte (updateSalleWarnings, pool salleRings, masqué en qualité BAS ; le SONNEUR n’est plus écarté en état attack) et pour l’invité (champ tg du snapshot coop, updateRemoteRings, 10 anneaux au plus par ennemi) : l’hôte comme l’invité voient les télégraphes.',
  coop:
    'enemies.ts : RoomBossVariant gagne « sonneur », ROOM_BOSS_NAMES « SONNEUR », roomBossVariantCode renvoie 15 (… fondeur ? 14 : 15) et roomBossVariantFromCode accepte le code 15 ; salleBodyTint et salleGlowTint gagnent « sonneur » (violet) ; l’échelle du modèle de salle est 1,22. La herse, le musée, le soin +40 PV et les compteurs passent par ROOM_BOSSES : rien de spécifique à ajouter. Le gardien se bat comme les autres : le joueur peut le blesser à tout moment, la fenêtre de récupération (1,5 s, ×1,5, anneau doré) est la meilleure.',
  equilibrage:
    'AUCUN CHIFFRE EXISTANT TOUCHÉ : PV, dégâts, seuils, cadence, vitesse et portée des 64 espèces, des 70 boss de niveau et des 14 autres gardiens restent ceux de la v1.51.0. Seuls chiffres neufs : LE SONNEUR (320 PV, type zone, VOLÉE 8 dégâts par orbe, GLAS 14 dégâts, récupération 1,5 s à ×1,5, recharge 1,5 à 2,1 s) et CLOCHES DE BASALTE (quatre blocs, aucune collision nouvelle). game.ts : le titre du musée annonce « BOSS DE SALLE (v1.26–v1.52) » et la liste des quinze niveaux, dont 4-04.',
  version:
    'version.ts : GAME_VERSION passe de 1.51.0 à 1.52.0 (GAME_UPDATED 2026-12-27). Le site ajoute la section #v152, le bloc #design-v152, le tableau #render-perf-v152-table, les captures v152-sonneur et v152-sonneur-recover, la VAGUE 65 du journal, les mots-clés v1.52 et les compteurs relus dans le code : 85 boss (70 + 15), 15 gardiens, musée 15/15, 25 dispositions.',
  perf:
    'Voir le tableau trame v1.52 ci-dessous : 12,5 ms de médiane / 17,1 ms de p95 sur 6-06 en HAUTE (update 3,1 ms, rendu 9,2 ms), 231 appels, 98 978 triangles, 53 programmes, navigateur cloud Chromium (ANGLE Metal Apple M4 Pro), 1440×900, profile(24, 6), 9 ennemis vivants, une seule passe. La médiane reste sous le budget de 13 ms (12,5 ms contre 12,7 ms à la v1.51) ; le p95 est 17,1 ms (16,6 ms à la v1.51). La scène de 6-06 n’a pas changé (disposition, ambiance, pool, 9 mêmes vivants) : l’écart est dans la mesure, pas dans le code.',
  captures:
    'Deux vues 1440×900 du build v1.52.0 prises dans le canvas de jeu (sans HUD, g.captureFrame()), aussi en 720×450 : v152-sonneur (4-04 LES CLOCHES dans L’ABÎME, ambiance NÉANT VIOLET) — LE SONNEUR (modèle de salle violet, à gauche) en plein télégraphe du GLAS : les grands cercles violets au sol sont les zones de 3,4 m des cloches de laiton suspendues au plafond ; un TISSERAND du niveau se tient au centre. v152-sonneur-recover — le même combat pendant la récupération de 1,5 s : anneau doré aux pieds du SONNEUR (dégâts ×1,5).',
  limites:
    'La jouabilité réelle n’a pas été éprouvée en jeu manuel : le télégraphe, les dégâts et les temps ont été contrôlés au pas-à-pas dans le moteur sur le build v1.52.0 (4-04 : herse fermée, gardien créé à (p.x, zDoor + 5), 320 PV ; VOLÉE 0,9 s puis orbes de 8 dégâts, parables, 16 m/s ; GLAS 1,1 s puis 14 dégâts à 2,0 m d’une cloche et 0 dégât à 5,28 m ; récupération 1,5 s ; recharge mesurée 2,03 s ; 4 anneaux violets côté hôte pendant le GLAS, 1 anneau doré en récupération), sans combat complet jusqu’à la mort ; le télégraphe côté invité coop n’a pas été regardé en partie à deux (même canal tg que les autres gardiens, non rouvert) ; la mesure de trame est une passe unique (12,5 ms) dans un navigateur cloud ; la salle 4-04 n’a pas été mesurée ; le site a été contrôlé en 1440 et en 390 px, pas le jeu en 390 px.',
};

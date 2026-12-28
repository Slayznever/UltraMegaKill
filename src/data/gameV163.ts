// VAGUE 68 — raccourci lisible de la v1.63 : deux nouvelles espèces LE PIVOT (échange de place) et L’ENTRAVE
// (chaîne au sol), 30e disposition BELVÉDÈRE SUR PILOTIS, captures réelles du build v1.63.0 (tête de la galerie
// GAME_CAPTURES) et mesure 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (enemyRoster.ts, enemies.ts, level/level.ts, levels.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V163_CAPTURE_IDS = ['v163-a', 'v163-b'] as const;

export const V163_SHOTS = V163_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.63 introuvable : ${id}`);
  return capture;
});

/** Chiffres des deux espèces, lus dans enemyRoster.ts (fiches) et enemies.ts (constantes PIVOT_*, ENTRAVE_*). */
export const V163_SPECIES = {
  pivot: {
    name: 'LE PIVOT',
    type: 'pivot',
    hp: 46,
    speed: 4.2,
    radius: 0.56,
    height: 2.0,
    headY: 1.72,
    headR: 0.32,
    color: '0xc05ad8',
    corpseColor: '0x5a2a6a',
    heal: 20,
    points: 480,
    ranged: 0,
    survivalWave: 12,
    since: '2-03',
    windup: 1.0,
    radiusCircle: 2.9,
    damage: 6,
    rechargeMin: 2.6,
    rechargeMax: 3.4,
    levels: '2-03 COFFRE-FORT 02 (12), 3-03 LE CREUSET (22), 4-03 LE LAC NOIR (32), 7-05 LA SALLE DES SERRURES (64)',
  },
  entrave: {
    name: 'L’ENTRAVE',
    type: 'entrave',
    hp: 50,
    speed: 3.6,
    radius: 0.62,
    height: 2.15,
    headY: 1.85,
    headR: 0.34,
    color: '0x4ad88a',
    corpseColor: '0x1e5a3a',
    heal: 22,
    points: 500,
    ranged: 0,
    survivalWave: 12,
    since: '1-08',
    windup: 1.0,
    radiusCircle: 2.6,
    damage: 5,
    chain: 2.0,
    rechargeMin: 3.0,
    rechargeMax: 3.8,
    levels: '1-08 LE VENTRE (7), 2-06 LE PÉAGE (15), 3-07 LE MARTEAU (26), 5-07 LE TRÔNE VIDE (46)',
  },
} as const;

/** La 30e disposition de salle, lue dans level/level.ts (ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks). */
export const V163_LAYOUT = {
  id: 'belvedere',
  name: 'BELVÉDÈRE SUR PILOTIS',
  order: 30,
  blocks: 7,
  levels: '1-08 LE VENTRE (7, LE PRÉLUDE) et 2-03 COFFRE-FORT 02 (12, LE COFFRE)',
} as const;

export const V163_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE PIVOT — 79e ESPÈCE (78 → 80), 46 PV, 4,2 m/s, TÉLÉGRAPHE 1,0 s, ÉCHANGEUR DE PLACE : FORCÉ EN 2-03, 3-03, 4-03 ET 7-05, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 79e entrée, type « pivot », nom LE PIVOT, rôle « Échangeur de place », 46 PV, 4,2 m/s, rayon 0,56, hauteur 2,0, headY 1,72, headR 0,32, couleur 0xc05ad8, cadavre 0x5a2a6a, soin 20, 480 points, portée 0, Survie vague 12, chapitre 1 = LE COFFRE (indices 1), depuis 2-03 COFFRE-FORT 02, nouveau venu, vague « v1.63 ». Aucune espèce existante n’échange la position du joueur avec la sienne : ce n’est ni un tireur ni une variante d’un tireur. Modèle voxel (engine/enemyModels.ts, PIVOT) : socle et colonne de fonte gris-violet, grande barre transversale violette (1,5 m) aux extrémités et au centre, tête ronde sombre à deux yeux magenta et jet de lumière magenta au sommet, halo pivot (2,3 ; 0,7 ; 2,6) ; sprite et lueur 0x2e1838 dans enemySprites.ts. Placement en dur : V163_FORCED_PIVOT = { 12, 22, 32, 64 } = 2-03 COFFRE-FORT 02 (LE COFFRE), 3-03 LE CREUSET (LA FOURNAISE), 4-03 LE LAC NOIR (L’ABÎME), 7-05 LA SALLE DES SERRURES (LA PORTE DE CUIVRE), quatre chapitres différents ; un emplacement imposé de plus par niveau (même effectif), à (p.x + 7,0 ; −5,5), sans effacer les placements v1.46 à v1.62 ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : survivalPool() pousse « pivot » et « entrave » dès la vague 12 ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16. Mesuré en jeu : en 2-03, le PIVOT est élite (92 PV = 46 × 2) ; en Survie, vague 12 ouvre le pool.',
  },
  {
    num: '02',
    title: 'LE PIVOT : GARDE 8 À 13 m, CERCLE MAGENTA 0xe060ff DE 1,7 À 2,9 m VERROUILLÉ SUR TA POSITION (1,0 s), PUIS 6 DÉGÂTS NON PARABLES ET ÉCHANGE DE PLACE ; RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s',
    text: 'enemies.ts : constantes PIVOT_R = 2,9 m, PIVOT_WINDUP = 1,0 s, PIVOT_DMG = 6 ; aiPivot. Déplacement : il garde 8 à 13 m à 4,2 m/s (approche au-delà de 13 m, recule sous 8 m à ×0,8, orbite à ×0,5 entre les deux) ; attaque armée quand attackCd ≤ 0, joueur entre 5 et 18 m et à vue (canSee). Armement 1,0 s : il s’arrête, verrouille lockX/lockZ sur la position du joueur, télégraphe = cercle magenta 0xe060ff à liseré sombre (6e champ tg = 1) de 1,7 à 2,9 m sur le point verrouillé, plus un anneau magenta 0xe060ff de 1,3 m à ses propres pieds (la place qu’il échangera). À la fin des 1,0 s, si le joueur est encore dans le cercle (distance ≤ 2,9 m, |Δy| < 2,6 m) : 6 dégâts non parables (damagePlayer) et ÉCHANGE DE PLACE — le joueur prend la position du PIVOT (au sol, groundAt), sa vitesse est remise à zéro et il est invulnérable 0,5 s ; le PIVOT prend la position exacte du joueur ; anneau, étincelles et éclat magenta, son de parade. Hors du cercle : rien (son sec). État attack 0,45 s, récupération 0,8 s (immobile), recharge 2,6 à 3,4 s. Mesuré en jeu en 2-03 (g.update pas à pas, boucle rAF coupée) : armement 60 images = 1,000 s, verrou sur la position du joueur, 100 → 94 PV (−6), joueur déplacé à (965,75 ; −2,95) ≈ ancienne place du PIVOT (965,84 ; −3,11), PIVOT à la place exacte du joueur (957,87 ; −3,15), invulnérabilité 0,5 s, état attack ; joueur sorti du cercle à la 30e image : aucun échange, PV et position intacts ; anneaux mesurés à la 45e image : [966,32 ; 0,1 ; −12,09 ; r 2,58 ; 0xe060ff ; 1] et [966,18 ; 0,1 ; −3,81 ; r 1,3 ; 0xe060ff ; 1]. Seul le joueur local de l’hôte est échangé : le partenaire coop n’est pas déplacé (choix de lot).',
  },
  {
    num: '03',
    title: 'L’ENTRAVE — 80e ESPÈCE (79 → 80), 50 PV, 3,6 m/s, TÉLÉGRAPHE 1,0 s, ENCHAÎNEUSE : FORCÉE EN 1-08, 2-06, 3-07 ET 5-07, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 80e entrée, type « entrave », nom L’ENTRAVE, rôle « Enchaîne le joueur sur place », 50 PV, 3,6 m/s, rayon 0,62, hauteur 2,15, headY 1,85, headR 0,34, couleur 0x4ad88a, cadavre 0x1e5a3a, soin 22, 500 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-08 LE VENTRE, nouveau venu, vague « v1.63 ». Aucune espèce existante n’enchaîne le joueur : la chaîne annule sa vitesse d’éloignement pendant 2,0 s et le dash ne la rompt pas. Modèle voxel (engine/enemyModels.ts, ENTRAVE) : robe de fonte vert sombre (0x2e6a4a), panneaux vert clair, chaîne en travers du torse, croc d’ancrage à la main droite, deux yeux verts et maillons lumineux ; halo entrave (0,5 ; 2,2 ; 1,0) ; sprite et lueur 0x103424 dans enemySprites.ts. Placement en dur : V163_FORCED_ENTRAVE = { 7, 15, 26, 46 } = 1-08 LE VENTRE (LE PRÉLUDE), 2-06 LE PÉAGE (LE COFFRE), 3-07 LE MARTEAU (LA FOURNAISE), 5-07 LE TRÔNE VIDE (LE PANTHÉON), quatre chapitres différents ; un emplacement imposé de plus par niveau (même effectif), à (p.x − 7,0 ; −5,5), sans effacer les placements v1.46 à v1.62 ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : pool dès la vague 12, 1 jusqu’à la vague 15, 2 dès la vague 16. Mesuré en jeu : en 1-08, L’ENTRAVE a 50 PV.',
  },
  {
    num: '04',
    title: 'L’ENTRAVE : CERCLE VERT 0x6aff9a DE 1,6 À 2,6 m (1,0 s), PUIS 5 DÉGÂTS NON PARABLES ET CHAÎNE DE 2,0 s AU POINT VERROUILLÉ (RAYON 2,6 m, LE DASH NE LA ROMPT PAS, SA MORT LA ROMPT) ; RÉCUPÉRATION 0,8 s, RECHARGE 3,0 À 3,8 s',
    text: 'enemies.ts : constantes ENTRAVE_R = 2,6 m, ENTRAVE_WINDUP = 1,0 s, ENTRAVE_CHAIN_T = 2,0 s, ENTRAVE_DMG = 5 ; aiEntrave. Déplacement : elle garde 7 à 12 m à 3,6 m/s (approche au-delà de 12 m, recule sous 7 m à ×0,7, orbite à ×0,45 entre les deux) ; attaque armée quand attackCd ≤ 0, chaîne inactive (chainT ≤ 0), joueur entre 5 et 16 m et à vue. Armement 1,0 s : elle s’arrête, verrouille lockX/lockZ sur la position du joueur, télégraphe = cercle vert 0x6aff9a à liseré sombre (6e champ tg = 1) de 1,6 à 2,6 m sur le point verrouillé. À la fin des 1,0 s, si le joueur est encore dans le cercle (distance ≤ 2,6 m, |Δy| < 2,6 m) : 5 dégâts non parables (damagePlayer), chaîne de 2,0 s ancrée au point verrouillé (chainX/chainZ, chainT = 2,0) ; anneau et étincelles verts. Pendant la chaîne : toute vitesse du joueur qui l’éloigne de l’ancre est annulée à chaque image, et au-delà de 2,6 m (après un dash) une vitesse de rappel le ramène dans le cercle ; un trait vert 0x6aff9a (fx.tracer, 0,06 s, épaisseur 0,09) le relie à L’ENTRAVE. La chaîne se rompt à la fin des 2,0 s ou dès que L’ENTRAVE meurt ; aucune nouvelle arme ne se déclenche tant que chainT > 0. État attack 0,6 s, récupération 0,8 s (immobile), recharge 3,0 à 3,8 s. Mesuré en jeu en 1-08 (g.update pas à pas) : armement 60 images = 1,000 s, verrou (665,61 ; −2,0), chaîne lancée avec chainT = 2,0 et ancre (665,61 ; −2,0) ; joueur poussé vers l’extérieur à 14 m/s : distance radiale maintenue à 1,0 m pendant toute la chaîne (chainT 1,68 → 0,02), chainT à 0 en 121 images ≈ 2,0 s, puis le joueur poussé à 12 m/s ressort à 5,1 m de l’ancre ; état attack, puis recover, puis chase ; anneaux mesurés : armement (45e image) [665,61 ; 0,1 ; −12,25 ; r 2,33 ; 0x6aff9a ; 1], chaîne [665,61 ; 0,1 ; −12,25 ; r 2,6 ; 0x6aff9a ; 1].',
  },
  {
    num: '05',
    title: 'BELVÉDÈRE SUR PILOTIS — 30e DISPOSITION DE SALLE (29 → 30), SEPT BLOCS SOLIDES, SUR 1-08 LE VENTRE ET 2-03 COFFRE-FORT 02',
    text: 'level/level.ts : RoomLayout reçoit « belvedere », ROOM_LAYOUT_NAMES.belvedere = « BELVÉDÈRE SUR PILOTIS » (30e), FORCED_LAYOUT = { 7: « belvedere », 12: « belvedere » } = 1-08 LE VENTRE (LE PRÉLUDE) et 2-03 COFFRE-FORT 02 (LE COFFRE), deux niveaux sans gardien de salle et sans disposition imposée jusque-là ; la 6-06 LE CARILLON (55) garde son décor et son tirage. Sept blocs, tous solides (layoutBlocks, matière acier comme le reste ; aucun collide = false dans le décor dressV163Layout) : 1) tour de guet carrée 2,4 × 2,3 × 2,4 m à gauche-sur (x − 2,9 ; z = −0,60 l), atteignable d’un saut (saut 2,56 m, double saut 4,6 m) ; 2) promenade haute 2,8 m de large, 1,1 m de haut, sur 0,36 l le long du mur droit (x + w − 2,2 ; z = −0,62 l) ; 3) retour sur pilotis au fond, (w − 2,4) m de large, 1,1 m de haut, 2,0 m de profondeur, à z = −0,82 l, qui relie la promenade au fond de la salle ; 4) et 5) deux degrés d’accès à la promenade : 2,4 × 0,72 × 0,9 m puis 2,4 × 0,36 × 0,9 m, devant son bord d’entrée ; 6) et 7) deux blocs de couvert bas 1,7 × 0,95 × 1,7 m à x ± 2,6 m, z = −0,30 l. Le sas d’entrée (z de 0 à −7 m) et l’axe central restent libres. Relief utile : la tour et la promenade donnent deux hauteurs de tir (2,3 m et 1,1 m) d’où l’on voit par-dessus les couverts de 0,95 m ; les deux couverts coupent la ligne de vue au sol ; le retour du fond ferme la boucle. Décor associé dressV163Layout (sans collision) : couronnement et liseré ambre de la tour, faisceau vertical et arche, liseré et fentes lumineuses de la promenade, liseré du retour, liserés des degrés, couronnements des couverts, brume basse, deux lampes à arc ; matériaux et kits existants (acier, barres lumineuses, halos, faisceaux, brume, arche, lampes à arc), aucun shader neuf. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 30 dispositions, BELVÉDÈRE SUR PILOTIS → 1-08, 2-03 ; GAME_LAYOUT_COUNT = 30 ; la table en jeu rend 7 blocs pour le niveau 7 et 7 blocs pour le niveau 12.',
  },
  {
    num: '06',
    title: 'PLACEMENT RELU EN JEU, SURVIE, COOP (CHAMP tg) ET TRAVERSÉE DE 2-03 COFFRE-FORT 02 JUSQU’AU PORTAIL PAR SCRIPT',
    text: 'Contrôlé sur le build v1.63.0 (bundle esbuild du vrai game-src, puis window.__bfGame, boucle rAF coupée, g.begin) : generatedSpawns ne pose « pivot » qu’en 2-03 COFFRE-FORT 02 (12) à (967 ; −5,5), 3-03 LE CREUSET (22) à (1615 ; −5,5), 4-03 LE LAC NOIR (32) à (2263 ; −5,5) et 7-05 LA SALLE DES SERRURES (64) à (5407 ; −5,5), et « entrave » qu’en 1-08 LE VENTRE (7) à (665 ; −5,5), 2-06 LE PÉAGE (15) à (1169 ; −5,5), 3-07 LE MARTEAU (26) à (1889 ; −5,5) et 5-07 LE TRÔNE VIDE (46) à (4241 ; −5,5) : 4 PIVOT et 4 ENTRAVE, aucun autre niveau. Layout : « belvedere » seulement aux niveaux 7 et 12 (7 blocs chacun), 30 dispositions au total. Coop : les deux espèces voyagent dans l’instantané d’ennemis de l’hôte ; leurs télégraphes au sol sortent de groundRings() par le champ tg — PIVOT : [x, y, z, 1,7 → 2,9, 0xe060ff, 1] sur le point verrouillé et [x, y, z, 1,3, 0xe060ff, 1] à ses pieds pendant l’armement ; ENTRAVE : [x, y, z, 1,6 → 2,6, 0x6aff9a, 1] pendant l’armement, puis [x, y, z, 2,6, 0x6aff9a, 1] au point d’ancrage tant que chainT > 0 (exception ajoutée dans updateSalleWarnings, sinon l’anneau de chaîne serait masqué hors armement). La réception de ces cercles par un invité n’a pas été rejouée à deux pages. Traversée de 2-03 COFFRE-FORT 02 (12) PAR SCRIPT : g.begin(12), marche avant scriptée (touche W) avec contournement du sceau central par la droite (sa boîte est solide à hauteur de tête), les 6 ennemis de la salle tués (6/6), les trois sceaux tirés dans l’ordre imposé (ordre [1, 0, 2] : JAUNE → BLEU → ROUGE) par damageBox, puzzle résolu, boss LE COLLECTEUR (« boss:brute ») surgi puis tué, objectif « PORTAIL OUVERT — SORS. », puis marche jusqu’au portail : niveau terminé à l’image 541, joueur à z = −37,42 (sortie à (960 ; 0 ; −39)), levelCompleteTimer 1,58, pendingComplete { level: 12, time: 9,03 s, kills: 7, total: 7, secret: false }. C’est un script (ennemis tués par die(), sceaux par damageBox), pas une partie jouée à la main.',
  },
  {
    num: '07',
    title: 'AUCUN CHIFFRE EXISTANT TOUCHÉ ; COMPTEURS RELUS : 80 ESPÈCES (78 + 2), 30 DISPOSITIONS (29 + 1), 70 NIVEAUX, 18 GARDIENS, 8 DANGERS, 88 BOSS, MUSÉE 18/18, VERSION 1.63.0',
    text: 'AUCUN PV, DÉGÂT, VITESSE, RAYON, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT MODIFIÉ : les 78 espèces de la v1.62, les 18 gardiens de salle, les 8 dangers de salle, les 70 boss de niveau, les 29 dispositions existantes, les armes, la Survie (hors ajout des deux nouvelles espèces à partir de la vague 12), la COOP UMK-XXXX (v1.33.1) et les ambiances restent ceux de la v1.62.0. Seuls ajouts : LE PIVOT (46 PV, 4,2 m/s, 480 points, soin 20, télégraphe 1,0 s, cercle 2,9 m, 6 dégâts, échange de place, récupération 0,8 s, recharge 2,6 à 3,4 s), L’ENTRAVE (50 PV, 3,6 m/s, 500 points, soin 22, télégraphe 1,0 s, cercle 2,6 m, 5 dégâts, chaîne 2,0 s, récupération 0,8 s, recharge 3,0 à 3,8 s), BELVÉDÈRE SUR PILOTIS (7 blocs, 2 niveaux), 8 emplacements imposés (4 + 4), 2 entrées de pool de Survie à partir de la vague 12 et 2 plafonds (1 jusqu’à la vague 15, 2 dès la vague 16). Compteurs : espèces 80 (ENEMY_ROSTER_STATS.total = 80, nouveaux venus 70), dispositions 30 (GAME_LAYOUT_COUNT = 30), niveaux 70, boss de niveau 70, gardiens de salle 18, dangers de salle 8, boss au total 88 (70 + 18), crânes d’or 57, ambiances 10, chapitres 7, musée 18/18. GAME_VERSION = 1.63.0, GAME_UPDATED = 2026-12-28 (version.ts). Les textes du guide qui disent « 78 espèces » (boss de salle, sentinelles) passent à 80. L’équilibrage des deux espèces (46 et 50 PV, 6 et 5 dégâts, 1,0 s, 2,9 m et 2,6 m, recharges 2,6 à 3,4 s et 3,0 à 3,8 s) et du belvédère est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (une passe, même protocole que la v1.62) : non-régression du contenu, pas un gain.
export const V163_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '11,2 ms',
  p95: '16,7 ms de p95',
  calls: '250 appels',
  tris: '98 300 triangles, 53 programmes, 8 lumières',
  before:
    'v1.62.0, 1 passe : 27,6 ms / 35,5 ms (269 appels, 149 768 triangles, 56 programmes, 8 lumières, 12 vivants au départ, 10 à la fin ; update 14,2 ms, scène 12,2 ms, rendu 13,0 ms)',
  after:
    'v1.63.0, 1 passe : 11,2 ms / 16,7 ms (250 appels, 98 300 triangles, 53 programmes, 8 lumières, ombres actives, 12 vivants au départ, 10 à la fin ; update 3,2 ms, scène 7,9 ms, rendu 8,1 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; onglet du jeu rechargé, graine Math.random = 20261227, g.applyQuality(« high »), g.begin(55), départ au point de contrôle (4824 ; 9), 140 pas vers z = −10 puis 100 pas sur place ; une seule passe après le lot : médiane sous le budget de 13 ms, p95 au-dessus ; la passe est plus basse que celle de la v1.62 (27,6 / 35,5 ms) mais c’est une NON-RÉGRESSION DU CONTENU, PAS UN GAIN : la 6-06 LE CARILLON n’est pas touchée par la v1.63 (aucun emplacement imposé, aucune disposition neuve — BELVÉDÈRE SUR PILOTIS est en 1-08 et 2-03 —, pools inchangés) et ces passes uniques non appariées sur navigateur cloud partagé ne sont pas comparables.',
};

// VAGUE 69 — raccourci lisible de la v1.64 : deux nouvelles espèces L’ÉCHO (copie des pas, décalage de 6 à 8 m)
// et L’ÉCUEIL (cercle solide de 3,0 m qui bloque le passage), 31e disposition L’AMPHITHÉÂTRE, captures réelles
// du build v1.64.0 (tête de la galerie GAME_CAPTURES) et mesure 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (enemyRoster.ts, enemies.ts, level/level.ts, levels.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V164_CAPTURE_IDS = ['v164-a', 'v164-b'] as const;

export const V164_SHOTS = V164_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.64 introuvable : ${id}`);
  return capture;
});

/** Chiffres des deux espèces, lus dans enemyRoster.ts (fiches) et enemies.ts (constantes ECHO_*, ECUEIL_*). */
export const V164_SPECIES = {
  echo: {
    name: 'L’ÉCHO',
    type: 'echo',
    hp: 44,
    speed: 3.4,
    radius: 0.55,
    height: 1.95,
    headY: 1.66,
    headR: 0.32,
    color: '0x36c8b8',
    corpseColor: '0x14524a',
    heal: 20,
    points: 490,
    ranged: 0,
    survivalWave: 12,
    since: '2-05',
    windup: 1.0,
    radiusCircle: 2.7,
    damage: 5,
    offsetMin: 6.0,
    offsetMax: 8.0,
    rechargeMin: 2.8,
    rechargeMax: 3.6,
    levels: '2-05 ARCHIVES FROIDES (14), 3-08 SCORIES (27), 4-09 LA DERNIÈRE PORTE (38), 6-08 LA DYNAMO (57)',
  },
  ecueil: {
    name: 'L’ÉCUEIL',
    type: 'ecueil',
    hp: 56,
    speed: 2.8,
    radius: 0.64,
    height: 2.1,
    headY: 1.8,
    headR: 0.34,
    color: '0x7a9ab8',
    corpseColor: '0x2e3e4e',
    heal: 24,
    points: 520,
    ranged: 0,
    survivalWave: 12,
    since: '1-05',
    windup: 1.0,
    radiusCircle: 3.0,
    damage: 4,
    ward: 3.0,
    rechargeMin: 2.6,
    rechargeMax: 3.4,
    levels: '1-05 LE DÉTROIT (4), 3-02 LES BRAISES (21), 5-03 LE CHŒUR DE MARBRE (42), 7-02 LES PASSAGES (61)',
  },
} as const;

/** La 31e disposition de salle, lue dans level/level.ts (ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks). */
export const V164_LAYOUT = {
  id: 'amphitheatre',
  name: 'L’AMPHITHÉÂTRE',
  order: 31,
  blocks: 6,
  heights: '0,95 m (gradin bas et deux couverts), 1,6 m (gradin moyen) et 2,3 m (gradin haut et pilier)',
  levels: '2-05 ARCHIVES FROIDES (14, LE COFFRE) et 3-02 LES BRAISES (21, LA FOURNAISE)',
} as const;

export const V164_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'L’ÉCHO — 81e ESPÈCE (80 → 82), 44 PV, 3,4 m/s, TÉLÉGRAPHE 1,0 s, COPIEUR DES PAS : FORCÉ EN 2-05, 3-08, 4-09 ET 6-08, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 81e entrée, type « echo », nom L’ÉCHO, rôle « Copie tes pas, décalé de 7 m », 44 PV, 3,4 m/s, rayon 0,55, hauteur 1,95, headY 1,66, headR 0,32, couleur 0x36c8b8, cadavre 0x14524a, soin 20, 490 points, portée 0, Survie vague 12, chapitre 1 = LE COFFRE (indices 1), depuis 2-05 ARCHIVES FROIDES, nouveau venu, vague « v1.64 ». Aucune espèce existante ne copie les pas du joueur : L’ÉCHO ne poursuit pas, il refait chaque pas du joueur avec un décalage fixe de 6 à 8 m. Modèle voxel (engine/enemyModels.ts, ECHO) : socle et jambes de fonte sombre, torse et épaules cyan-vert à deux panneaux de verre lumineux, bras écartés à embouts lumineux, tête ronde à deux yeux cyan et anneau clair au sommet ; halo echo (0,5 ; 2,0 ; 1,9) ; sprite et lueur 0x103b38 dans enemySprites.ts. Placement en dur : V164_FORCED_ECHO = { 14, 27, 38, 57 } = 2-05 ARCHIVES FROIDES (LE COFFRE), 3-08 SCORIES (LA FOURNAISE), 4-09 LA DERNIÈRE PORTE (L’ABÎME), 6-08 LA DYNAMO (LA MACHINE-MONDE), quatre chapitres différents ; un emplacement imposé de plus par niveau (même effectif), à (p.x + 7,0 ; −5,5), sans effacer les placements v1.46 à v1.63 ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : survivalPool() pousse « echo » et « ecueil » dès la vague 12 ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16. Mesuré en jeu : en 2-05, L’ÉCHO a 44 PV (non élite).',
  },
  {
    num: '02',
    title: 'L’ÉCHO : IL GARDE UN DÉCALAGE FIXE DE 6 À 8 m ET COPIE TES PAS ; CERCLE CYAN 0x36c8b8 DE 1,6 À 2,7 m VERROUILLÉ SUR TA POSITION (1,0 s), PUIS 5 DÉGÂTS NON PARABLES ET CHANGEMENT DE CÔTÉ ; RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s',
    text: 'enemies.ts : constantes ECHO_R = 2,7 m, ECHO_WINDUP = 1,0 s, ECHO_OFFSET_MIN = 6,0 m, ECHO_OFFSET_MAX = 8,0 m, ECHO_DMG = 5 ; champs copyX/copyZ ajoutés à Enemy ; aiEcho. Déplacement : au premier pas, le décalage est fixé entre 6 et 8 m (sa position moins celle du joueur, ramenée dans 6–8 m) ; ensuite sa cible est en permanence joueur + décalage : si le joueur avance, il avance, s’il tourne, il tourne (moveGround à 3,4 m/s, donc murs et blocs de la salle l’arrêtent et il prend du retard sur les changements brusques). Attaque armée quand attackCd ≤ 0, joueur entre 3,5 et 10 m et à vue (canSee). Armement 1,0 s : il s’arrête, verrouille lockX/lockZ sur la position du joueur, télégraphe = cercle cyan 0x36c8b8 à liseré sombre (6e champ tg = 1) de 1,6 à 2,7 m sur le point verrouillé. À la fin des 1,0 s, si le joueur est encore dans le cercle (distance ≤ 2,7 m, |Δy| < 2,6 m) : 5 dégâts non parables (damagePlayer), anneau et étincelles cyan, son de parade ; hors du cercle : rien. Après l’état attack (0,45 s), le décalage s’inverse (copyX = −copyX, copyZ = −copyZ) : L’ÉCHO change de côté. Récupération 0,8 s (immobile), recharge rand(2,8 ; 3,6) s. Mesuré en jeu en 2-05 (g.update pas à pas, boucle rAF coupée) : joueur déplacé de +2,00 m en x en 40 images : L’ÉCHO suit de +1,70 m en x, écart maintenu ≈ 6,5 m ; armement 60 images = 1,000 s ; 100 → 95 PV (−5) ; anneau mesuré à la 30e image : [1106 ; 0,1 ; −6,5 ; r 2,15 ; 0x36c8b8 ; 1] et même valeur dans le champ tg de l’instantané coop ; décalage (0 ; −6,5) avant la frappe, (0 ; +6,5) après (changement de côté) ; retour à chase 70 images après le coup, recharge 3,27 s ; joueur sorti du cercle : 0 dégât.',
  },
  {
    num: '03',
    title: 'L’ÉCUEIL — 82e ESPÈCE (81 → 82), 56 PV, 2,8 m/s, TÉLÉGRAPHE 1,0 s, DRESSEUR DE MUR : FORCÉ EN 1-05, 3-02, 5-03 ET 7-02, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 82e entrée, type « ecueil », nom L’ÉCUEIL, rôle « Dresse un cercle solide qui bloque le passage », 56 PV, 2,8 m/s, rayon 0,64, hauteur 2,1, headY 1,8, headR 0,34, couleur 0x7a9ab8, cadavre 0x2e3e4e, soin 24, 520 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-05 LE DÉTROIT, nouveau venu, vague « v1.64 ». Aucune espèce existante ne rend une zone solide : le cercle de L’ÉCUEIL devient un bloc plein de 3,0 m pendant 3,0 s que le joueur ne peut pas franchir (ses tirs le traversent). Modèle voxel (engine/enemyModels.ts, ECUEIL) : pierre ardoise à trois étages (socle large, torse massif, tête plate), épaulières de pierre claire à pics sombres, fente lumineuse au torse, deux yeux ardoise et tête claire au sommet ; halo ecueil (1,2 ; 1,7 ; 2,2) ; sprite et lueur 0x1c2c3c dans enemySprites.ts. Placement en dur : V164_FORCED_ECUEIL = { 4, 21, 42, 61 } = 1-05 LE DÉTROIT (LE PRÉLUDE), 3-02 LES BRAISES (LA FOURNAISE), 5-03 LE CHŒUR DE MARBRE (LE PANTHÉON), 7-02 LES PASSAGES (LA PORTE DE CUIVRE), quatre chapitres différents ; un emplacement imposé de plus par niveau (même effectif), à (p.x − 7,0 ; −5,5), sans effacer les placements v1.46 à v1.63 ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : pool dès la vague 12, 1 jusqu’à la vague 15, 2 dès la vague 16. Mesuré en jeu : en 3-02, L’ÉCUEIL est élite (112 PV = 56 × 2).',
  },
  {
    num: '04',
    title: 'L’ÉCUEIL : CERCLE ARDOISE 0x7a9ab8 DE 1,8 À 3,0 m (1,0 s), PUIS 4 DÉGÂTS NON PARABLES ET CERCLE SOLIDE 3,0 s (RAYON 3,0 m, AU PLUS UN PAR ÉCUEIL, CONTRAINTE DE POSITION DU JOUEUR LOCAL ET NON BOÎTE DE PHYSICS) ; RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s',
    text: 'enemies.ts : constantes ECUEIL_R = 3,0 m, ECUEIL_WINDUP = 1,0 s, ECUEIL_WARD_T = 3,0 s, ECUEIL_DMG = 4 ; champ wardT ajouté à Enemy ; aiEcueil. Déplacement : il garde 6 à 10 m à 2,8 m/s (approche au-delà de 10 m, recule sous 6 m à ×0,6, orbite à ×0,4 entre les deux) ; attaque armée quand attackCd ≤ 0, wardT ≤ 0, joueur entre 4 et 14 m et à vue. Armement 1,0 s : il s’arrête, verrouille lockX/lockZ sur la position du joueur, télégraphe = cercle ardoise 0x7a9ab8 à liseré sombre (6e champ tg = 1) de 1,8 à 3,0 m sur le point verrouillé. À la fin des 1,0 s : si le joueur est dans le cercle (distance ≤ 3,0 m, |Δy| < 2,6 m) → 4 dégâts non parables (damagePlayer) et il est repoussé au bord (rayon 3,05 m), addShake(0,2) ; sinon rien. Dans tous les cas le cercle devient SOLIDE 3,0 s (wardT = 3,0, même centre lockX/lockZ) : à chaque image, un joueur à moins de 3,0 m du centre (et |Δy| < 2,6 m) est repoussé à 3,02 m et sa vitesse entrante est annulée ; anneau et étincelles ardoise, son de parade ou clic sec. Au plus un cercle solide par écueil (aucune nouvelle arme tant que wardT > 0 : la condition est portée par l’écueil lui-même, donc deux écueils pourraient en tenir chacun un, ce qui n’est possible qu’en Survie à partir de la vague 16 où le plafond passe à 2). Ce n’est pas une boîte de collision : engine/physics.ts ne mentionne ni L’ÉCUEIL ni wardT ; la contrainte est dans aiEcueil, sur le joueur local de l’hôte, et comme elle exige |Δy| < 2,6 m, un double saut (4,65 m) passe par-dessus. État attack 0,5 s, récupération 0,8 s (immobile), recharge rand(2,6 ; 3,4) s. Mesuré en jeu en 3-02 (g.update pas à pas) : armement 60 images = 1,000 s ; 100 → 96 PV (−4) ; joueur repoussé à 3,05 m du centre ; wardT = 3,0 ; anneau à la 30e image [1536 ; 0,1 ; −6 ; r 2,4 ; 0x7a9ab8 ; 1] (même valeur dans tg), puis [1536 ; 0,1 ; −6 ; r 3,0 ; 0x7a9ab8 ; 1] pendant le cercle solide (même valeur dans tg) ; poussée continue du joueur vers le centre pendant 60 images : distance minimale 3,02 m, impossible d’entrer ; cercle expiré après 180 images = 3,0 s, le joueur entre alors jusqu’à 1,9 m ; aucun nouveau cercle tant que wardT > 0 ; joueur sorti du cercle pendant l’armement : 0 dégât et cercle solide quand même (3,0 s, 2,77 s restantes après 70 images).',
  },
  {
    num: '05',
    title: 'L’AMPHITHÉÂTRE — 31e DISPOSITION DE SALLE (30 → 31), SIX BLOCS SOLIDES DE 0,95 m, 1,6 m ET 2,3 m, SUR 2-05 ARCHIVES FROIDES ET 3-02 LES BRAISES',
    text: 'level/level.ts : RoomLayout reçoit « amphitheatre », ROOM_LAYOUT_NAMES.amphitheatre = « L’AMPHITHÉÂTRE » (31e), FORCED_LAYOUT = { 14: « amphitheatre », 21: « amphitheatre » } = 2-05 ARCHIVES FROIDES (LE COFFRE) et 3-02 LES BRAISES (LA FOURNAISE), deux niveaux sans gardien de salle et sans disposition imposée jusque-là ; la 6-06 LE CARILLON (55) garde son décor et son tirage. Six blocs, tous solides (layoutBlocks → this.solid → world.addBox, solid = true, matière acier ; aucun collide = false dans le décor dressV164Layout) : 1) gradin bas 4,6 × 0,95 × 1,6 m à gauche-sur (x − 2,9 ; z = −0,58 l) ; 2) gradin moyen 3,4 × 1,6 × 1,4 m à (x − 3,5 ; z = −0,58 l − 1,5 m), collé au dos du gradin bas ; 3) gradin haut 2,2 × 2,3 × 1,4 m à (x − 4,2 ; z = −0,58 l − 2,9 m), collé au dos du gradin moyen ; 4) pilier de pierre 1,9 × 2,3 × 1,9 m à droite-sur (x + 2,9 ; z = −0,66 l) ; 5) et 6) deux couverts bas 1,7 × 0,95 × 1,7 m à x ± 2,6, z = −0,30 l. Hauteurs réelles posées : 0,95 m, 1,6 m, 2,3 m, 2,3 m, 0,95 m et 0,95 m (toutes entre 0,95 et 2,3 m) ; on monte les trois gradins de marche en marche (0,65 m puis 0,70 m d’écart, saut 2,56 m). Le sas d’entrée (z de 0 à −7 m) et l’axe central (entrée → fond) restent libres. Relief utile : les gradins (0,95 à 2,3 m) et le pilier (2,3 m) donnent trois hauteurs de tir au-dessus des couverts de 0,95 m ; les deux couverts coupent la ligne de vue au sol. Décor associé dressV164Layout (sans collision) : liserés dorés 0xffc060 et halos au nez des trois marches, faisceau vertical et arche sur le gradin haut, liseré, halo et faisceau court du pilier, couronnements des couverts, brume basse, deux lampes à arc ; matériaux et kits existants (acier, barres lumineuses, halos, faisceaux, brume, arche, lampes à arc), aucun shader neuf. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 31 dispositions, L’AMPHITHÉÂTRE → 2-05, 3-02 ; GAME_LAYOUT_COUNT = 31. Vérifié en jeu (boxes du monde) : niveau 14 (l = 30) : six boîtes solides tag « world », à y = 0, hauteurs 0,95 / 1,6 / 2,3 / 2,3 / 0,95 / 0,95, centrées à x − 2,9 / − 3,5 / − 4,2 / + 2,9 / ± 2,6 et z − 16,24 / − 17,74 / − 19,14 / − 18,48 / − 8,4 ; niveau 21 (l = 28) : mêmes six hauteurs, z − 16,24 / − 17,74 / − 19,14 / − 18,48 / − 8,4, solid = true pour les six.',
  },
  {
    num: '06',
    title: 'PLACEMENT RELU EN JEU, SURVIE, COOP (CHAMP tg) ET TRAVERSÉE DE 2-05 ARCHIVES FROIDES JUSQU’AU PORTAIL PAR SCRIPT',
    text: 'Contrôlé sur le build v1.64.0 (window.__bfGame, boucle rAF coupée, g.begin) : generatedSpawns ne pose « echo » qu’en 2-05 ARCHIVES FROIDES (14) à (1111 ; −5,5), 3-08 SCORIES (27) à (1975 ; −5,5), 4-09 LA DERNIÈRE PORTE (38) à (2695 ; −5,5) et 6-08 LA DYNAMO (57) à (4975 ; −5,5), et « ecueil » qu’en 1-05 LE DÉTROIT (4) à (449 ; −5,5), 3-02 LES BRAISES (21) à (1529 ; −5,5), 5-03 LE CHŒUR DE MARBRE (42) à (3953 ; −5,5) et 7-02 LES PASSAGES (61) à (5177 ; −5,5) : quatre ÉCHO et quatre ÉCUEIL, aucun autre niveau. Disposition : « amphitheatre » seulement aux niveaux 14 et 21 (six blocs chacun), 31 dispositions au total. Coop : les deux espèces voyagent dans l’instantané d’ennemis de l’hôte ; leurs télégraphes au sol sortent de groundRings() par le champ tg — ÉCHO : [x, y, z, 1,6 → 2,7, 0x36c8b8, 1] sur le point verrouillé pendant l’armement ; ÉCUEIL : [x, y, z, 1,8 → 3,0, 0x7a9ab8, 1] pendant l’armement, puis [x, y, z, 3,0, 0x7a9ab8, 1] au même point tant que wardT > 0 (exception ajoutée dans updateSalleWarnings, sinon l’anneau du cercle solide serait masqué hors armement). La réception de ces cercles par un invité n’a pas été rejouée à deux pages. Traversée de 2-05 ARCHIVES FROIDES (14) PAR SCRIPT : g.begin(14), les 7 ennemis de la salle tués (7/7, dont L’ÉCHO à 44 PV), les trois interrupteurs tirés par damageBox (ordre libre : order = null), boss LE PESEUR D’OR — LE POIDS DE TES PÉCHÉS (« boss:brute », 224 PV) surgi à (1104 ; −16,5) puis tué, objectif « PORTAIL OUVERT — SORS. », marche avant scriptée (touche W) de (1104 ; 9) jusqu’au portail : deux blocages contre la géométrie (l’interrupteur central, boîte solide à hauteur de tête, puis le mur à droite de l’ouverture) et deux pas de côté (D puis A), niveau terminé : time 23,05 s (1 383 images), joueur à (1105,33 ; 0 ; −37,03), levelCompleteTimer 1,58, pendingComplete { level: 14, time: 23,05 s, deaths: 0, kills: 8, total: 8, secret: false }. C’est un script (ennemis tués par die(), interrupteurs par damageBox), pas une partie jouée à la main.',
  },
  {
    num: '07',
    title: 'AUCUN CHIFFRE EXISTANT TOUCHÉ ; COMPTEURS RELUS : 82 ESPÈCES (80 + 2), 31 DISPOSITIONS (30 + 1), 70 NIVEAUX, 18 GARDIENS, 8 DANGERS, 88 BOSS, MUSÉE 18/18, VERSION 1.64.0',
    text: 'AUCUN PV, DÉGÂT, VITESSE, RAYON, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT MODIFIÉ : les 80 espèces de la v1.63, les 18 gardiens de salle, les 8 dangers de salle, les 70 boss de niveau, les 30 dispositions existantes, les armes, la Survie (hors ajout des deux nouvelles espèces à partir de la vague 12), la COOP UMK-XXXX (v1.33.1) et les ambiances restent ceux de la v1.63.0. Seuls ajouts : L’ÉCHO (44 PV, 3,4 m/s, 490 points, soin 20, télégraphe 1,0 s, cercle 2,7 m, 5 dégâts, copie des pas avec 6 à 8 m de décalage, changement de côté, récupération 0,8 s, recharge 2,8 à 3,6 s), L’ÉCUEIL (56 PV, 2,8 m/s, 520 points, soin 24, télégraphe 1,0 s, cercle 3,0 m, 4 dégâts, cercle solide 3,0 s, récupération 0,8 s, recharge 2,6 à 3,4 s), L’AMPHITHÉÂTRE (6 blocs de 0,95 / 1,6 / 2,3 m, 2 niveaux), 8 emplacements imposés (4 + 4), 2 entrées de pool de Survie à partir de la vague 12 et 2 plafonds (1 jusqu’à la vague 15, 2 dès la vague 16). Compteurs : espèces 82 (ENEMY_ROSTER_STATS.total = 82, nouveaux venus 72), dispositions 31 (GAME_LAYOUT_COUNT = 31), niveaux 70, boss de niveau 70, gardiens de salle 18, dangers de salle 8, boss au total 88 (70 + 18), crânes d’or 57, ambiances 10, chapitres 7, musée 18/18. GAME_VERSION = 1.64.0, GAME_UPDATED = 2026-12-28 (version.ts). Les textes du guide qui disent « 80 espèces » (boss de salle, sentinelles, bestiaire) passent à 82. L’équilibrage des deux espèces (44 et 56 PV, 5 et 4 dégâts, 1,0 s, 2,7 m et 3,0 m, cercle solide 3,0 s, recharges 2,8 à 3,6 s et 2,6 à 3,4 s) et de l’amphithéâtre est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (une passe, même protocole que la v1.63) : non-régression du contenu, pas un gain.
export const V164_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '13,3 ms',
  p95: '18,2 ms de p95',
  calls: '244 appels',
  tris: '99 070 triangles, 53 programmes, 8 lumières',
  before:
    'v1.63.0, 1 passe : 11,2 ms / 16,7 ms (250 appels, 98 300 triangles, 53 programmes, 8 lumières, 12 vivants au départ, 10 à la fin ; update 3,2 ms, scène 7,9 ms, rendu 8,1 ms)',
  after:
    'v1.64.0, 1 passe : 13,3 ms / 18,2 ms (244 appels, 99 070 triangles, 53 programmes, 8 lumières, ombres actives, 12 vivants au départ, 11 à la fin ; update 3,8 ms, scène 8,8 ms, rendu 9,3 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; onglet du jeu rechargé, graine Math.random = 20261227, g.applyQuality(« high »), g.begin(55), départ au point de contrôle (4824 ; 9), 140 pas vers z = −10 (touche W, joueur à z = −12,73) puis 100 pas sur place ; une seule passe après le lot : médiane au-dessus du budget de 13 ms, p95 au-dessus ; la passe est plus haute que celle de la v1.63 (11,2 / 16,7 ms) mais c’est une NON-RÉGRESSION DU CONTENU, PAS UN GAIN ni une régression attribuée au code : la 6-06 LE CARILLON n’est pas touchée par la v1.64 (aucun emplacement imposé, aucune disposition neuve — L’AMPHITHÉÂTRE est en 2-05 et 3-02 —, pools inchangés) et ces passes uniques non appariées sur navigateur cloud partagé ne sont pas comparables.',
};

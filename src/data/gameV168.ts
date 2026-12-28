// VAGUE 73 — raccourci lisible de la v1.68 : deux nouvelles espèces LE BÛCHER (mur de feu temporaire) et
// LE DÉDOUBLÉ (se dédouble une fois quand un coup le laisse vivant), 35e disposition L'ENCLUME, correctif
// coop de LE RODEUR (champ hd), captures réelles du build v1.68.0 et mesure 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (enemyRoster.ts, enemies/enemies.ts, level/level.ts,
// game.ts, version.ts). Les zones forcées V168_FORCED_* sont dans level/level.ts.

import { GAME_CAPTURES } from './gameCaptures';

export const V168_CAPTURE_IDS = ['v168-a', 'v168-b', 'v168-c'] as const;

export const V168_SHOTS = V168_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.68 introuvable : ${id}`);
  return capture;
});

/** Chiffres des deux espèces, lus dans enemyRoster.ts (fiches) et enemies.ts (constantes BUCHER_*, DEDOUBLE_*). */
export const V168_SPECIES = {
  bucher: {
    name: 'LE BÛCHER',
    type: 'bucher',
    hp: 54,
    speed: 2.7,
    radius: 0.6,
    height: 2.1,
    headY: 1.82,
    headR: 0.33,
    color: '0xff5a28',
    corpseColor: '0x5a1e0a',
    heal: 24,
    points: 530,
    ranged: 0,
    survivalWave: 12,
    since: '1-05',
    windup: 1.0,
    wallT: 3.0,
    tick: 0.5,
    damage: 5,
    circles: 7,
    circleR: 0.75,
    step: 0.85,
    dist: 4.0,
    wallWidth: 6.6,
    recover: 0.8,
    rechargeMin: 3.2,
    rechargeMax: 4.0,
    levels: '1-05 LE DÉTROIT (4), 2-04 LE GRAND LIVRE (13), 3-05 LA COULÉE (24), 6-02 LES GRANDS ROUAGES (51)',
  },
  dedouble: {
    name: 'LE DÉDOUBLÉ',
    type: 'dedouble',
    hp: 48,
    speed: 3.0,
    radius: 0.58,
    height: 2.02,
    headY: 1.74,
    headR: 0.32,
    color: '0x4ae0a0',
    corpseColor: '0x1a4a36',
    heal: 21,
    points: 515,
    ranged: 0,
    survivalWave: 12,
    since: '1-02',
    windup: 0.95,
    circleR0: 1.4,
    circleR: 2.2,
    damage: 5,
    strikeT: 0.45,
    recover: 0.8,
    rechargeMin: 2.6,
    rechargeMax: 3.4,
    splitWindup: 0.9,
    splitR0: 1.0,
    splitR: 2.2,
    copyHp: 24,
    copyOffset: 1.8,
    levels: '1-02 LES CENDRES (1), 2-03 COFFRE-FORT 02 (12), 3-07 LE MARTEAU (26), 5-02 LES COLONNES (41)',
  },
} as const;

/** La 35e disposition de salle, lue dans level/level.ts (ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks). */
export const V168_LAYOUT = {
  id: 'enclume',
  name: 'L’ENCLUME',
  order: 35,
  blocks: 5,
  height: '2,3 m',
  levels: '2-07 CHAMBRE 404 (16, LE COFFRE) et 7-02 LES PASSAGES (61, LA PORTE DE CUIVRE)',
} as const;

export const V168_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE BÛCHER — 89e ESPÈCE (88 → 90), 54 PV, 2,7 m/s, TÉLÉGRAPHE 1,0 s, MUR DE FEU DE SEPT CERCLES 0xff5a28 QUI COUPE LA SALLE 3,0 s : FORCÉ EN 1-05, 2-04, 3-05 ET 6-02, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 89e entrée, type « bucher », nom LE BÛCHER, rôle « Mur de feu : coupe la salle d’une nappe enflammée temporaire », 54 PV, 2,7 m/s, rayon 0,60, hauteur 2,10, headY 1,82, headR 0,33, couleur 0xff5a28, cadavre 0x5a1e0a, soin 24, 530 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-05 LE DÉTROIT, nouveau venu, vague « v1.68 ». Aucune espèce existante ne pose de mur temporaire : les autres télégraphient des cercles ou des traits qui blessent au passage, sans rien laisser derrière eux. Modèle voxel (engine/enemyModels.ts, BUCHER) : jambes et corps brun-rouge sombre, ceinture et épaules de fer, panneau de poitrine orange-rouge 0xff5a28 à cœur clair, deux feux orange sur les flancs, tête de fer à visière orange, deux points clairs sur le dessus ; halo FAMILY_GLOW.bucher (2,8 ; 1,3 ; 0,4) dans enemies.ts ; sprite et lueur 0x3a1e0a dans enemySprites.ts. Placement en dur : V168_FORCED_BUCHER = { 4, 13, 24, 51 } = 1-05 LE DÉTROIT (LE PRÉLUDE), 2-04 LE GRAND LIVRE (LE COFFRE), 3-05 LA COULÉE (LA FOURNAISE), 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), quatre chapitres différents ; un emplacement imposé de plus par niveau (même effectif), à (p.x + 9,0 ; −5,5), sans effacer les placements v1.46 à v1.67 ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : survivalPool() pousse « bucher » et « dedouble » dès la vague 12 ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16.',
  },
  {
    num: '02',
    title: 'LE BÛCHER : LE MUR (SEPT CERCLES DE 0,75 m ESPACÉS DE 0,85 m SUR 5,1 m, SOIT 6,6 m DE LARGE, À 4,0 m DE LUI, PERPENDICULAIRE À L’AXE VERROUILLÉ) S’EMBRASE 3,0 s : 5 DÉGÂTS NON PARABLES TOUTES LES 0,5 s À 0,75 m OU MOINS DU MUR ; RÉCUPÉRATION 0,8 s, RECHARGE 3,2 À 4,0 s',
    text: 'enemies.ts : constantes BUCHER_R = 0,75 m, BUCHER_STEP = 0,85 m, BUCHER_COUNT = 7, BUCHER_DIST = 4,0 m, BUCHER_WINDUP = 1,0 s, BUCHER_T = 3,0 s, BUCHER_TICK = 0,5 s, BUCHER_DMG = 5 ; aiBucher, updateBucherWalls. Déplacement : il garde 8 à 13 m à vue à 2,7 m/s. Attaque armée quand attackCd ≤ 0, joueur entre 5 et 14 m et à vue : il s’arrête et verrouille l’axe vers le joueur. Armement 1,0 s : télégraphe de sept cercles orange-rouge 0xff5a28 à liseré sombre (6e champ tg = 1) de rayon 0,75 m, centres espacés de 0,85 m sur 5,1 m, perpendiculaires à l’axe verrouillé, à 4,0 m de lui : un mur de 6,6 m de large (5,1 + 2 × 0,75). À la fin des 1,0 s, le mur s’embrase 3,0 s : 5 dégâts non parables toutes les 0,5 s tant que le joueur est à 0,75 m ou moins du segment (|player.pos.y − bûcher.pos.y| < 2,6 m) ; le mur ne bloque ni les tirs ni les déplacements et ne brûle pas au-delà de |player.pos.y − bûcher.pos.y| < 2,6 m (hauteur relative au sol du BÛCHER ; un cercle dont le sol est à plus de 3 m sous lui est omis). Récupération 0,8 s, recharge 3,2 à 4,0 s. Contre : contourner le mur par un flanc (les côtés de la salle restent ouverts) ou rester à plus de 0,75 m de la nappe pendant les 3,0 s ; il ne bouge plus pendant l’armement ni tant que le mur brûle : frappe-le à ce moment-là.',
  },
  {
    num: '03',
    title: 'LE DÉDOUBLÉ — 90e ESPÈCE (89 → 90), 48 PV, 3,0 m/s, TÉLÉGRAPHE 0,95 s D’UN CERCLE MENTHE 0x6affc0 DE 1,4 → 2,2 m VERROUILLÉ SUR LE JOUEUR, 5 DÉGÂTS NON PARABLES : FORCÉ EN 1-02, 2-03, 3-07 ET 5-02, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 90e entrée, type « dedouble », nom LE DÉDOUBLÉ, rôle « Se dédouble une fois quand tu le touches », 48 PV, 3,0 m/s, rayon 0,58, hauteur 2,02, headY 1,74, headR 0,32, couleur 0x4ae0a0, cadavre 0x1a4a36, soin 21, 515 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-02 LES CENDRES, nouveau venu, vague « v1.68 ». Aucune espèce existante ne se duplique : le GÉMEAU se sépare en deux moitiés liées, le BOURRON éclate en deux petits à sa mort ; LE DÉDOUBLÉ crée une copie vivante de 24 PV quand un coup le laisse en vie. Modèle voxel (engine/enemyModels.ts, DEDOUBLE) : jumeau menthe, corps fendu en deux moitiés symétriques (fente sombre verticale au milieu), deux têtes jumelles à visière menthe clair 0xe8fff4, deux panneaux menthe 0x4ae0a0 au torse, bras menthe à pointes claires ; halo FAMILY_GLOW.dedouble (1,3 ; 2,4 ; 1,8) dans enemies.ts ; sprite et lueur 0x143a2c dans enemySprites.ts. Placement en dur : V168_FORCED_DEDOUBLE = { 1, 12, 26, 41 } = 1-02 LES CENDRES (LE PRÉLUDE), 2-03 COFFRE-FORT 02 (LE COFFRE), 3-07 LE MARTEAU (LA FOURNAISE), 5-02 LES COLONNES (LE PANTHÉON), quatre chapitres différents ; un emplacement imposé de plus par niveau (même effectif), à (p.x − 9,0 ; −5,5) avec le filtre |dx| ≤ 9,1 ; aucun pool de chapitre modifié, aucune salle à gardien ; 6-06 LE CARILLON non touchée.',
  },
  {
    num: '04',
    title: 'LE DÉDOUBLÉ : TOUCHÉ SANS MOURIR, IL S’ARRÊTE ET TÉLÉGRAPHIE 0,90 s UN CERCLE MENTHE PÂLE 0x9affd0 DE 1,0 → 2,2 m, PUIS UNE COPIE DE 24 PV NAÎT À 1,8 m SUR SON FLANC (GEN 1, NE SE DÉDOUBLE JAMAIS) ; UN COUP QUI LE TUE OU L’ACHÈVE PENDANT LES 0,90 s L’EMPÊCHE DE SE DÉDOUBLER',
    text: 'enemies.ts : constantes DEDOUBLE_R = 2,2 m, DEDOUBLE_R0 = 1,4 m, DEDOUBLE_WINDUP = 0,95 s, DEDOUBLE_DMG = 5, DEDOUBLE_SPLIT_WINDUP = 0,9 s, DEDOUBLE_COPY_HP = 24, DEDOUBLE_COPY_OFFSET = 1,8 m ; aiDedouble, queueDedoubleSplit, processDedoubleSplits, hook dans takeDamage. Déplacement : il garde 8 à 13 m à vue à 3,0 m/s. Attaque armée quand attackCd ≤ 0, joueur entre 5 et 14 m et à vue : armement 0,95 s immobile, télégraphe d’un cercle menthe 0x6affc0 à liseré sombre (6e champ tg = 1) de 1,4 → 2,2 m verrouillé sur la position du joueur ; à la fin, 5 dégâts non parables si le joueur est à 2,2 m ou moins (|player.pos.y − sol du point verrouillé| < 2,6 m) ; frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s. DÉDOUBLEMENT : la première fois qu’un coup le laisse vivant (gen 0, splitDone faux), takeDamage pose splitArmed et remet splitT à 0 ; il s’arrête et télégraphie 0,90 s un cercle menthe pâle 0x9affd0 autour de lui qui grandit de 1,0 à 2,2 m, sans dégâts (seul télégraphe de la liste speciesWarn qui n’est pas une attaque) ; à la fin, une copie naît à 1,8 m sur son flanc (repli de l’autre côté puis sur place si le point est solide) : type « dedouble », gen 1, splitDone vrai, 24 PV (maxHp 24), recharge d’attaque 0,8 à 1,4 s, ne se dédouble jamais (le hook exige gen 0). Un coup qui le tue, ou qui l’achève pendant les 0,90 s, l’empêche de se dédoubler.',
  },
  {
    num: '05',
    title: 'L’ENCLUME — 35e DISPOSITION DE SALLE (34 → 35) : ENCLUME CENTRALE DE 2,3 m, SOCLE BAS DE 0,95 m, DEUX BIGORNEAUX BAS SUR LES FLANCS ET UN BLOC BAS AU FOND (CINQ BLOCS), SUR 2-07 CHAMBRE 404 ET 7-02 LES PASSAGES',
    text: 'level/level.ts : RoomLayout reçoit « enclume », ROOM_LAYOUT_NAMES.enclume = « L’ENCLUME » (35e), FORCED_LAYOUT = { …, 16: « enclume », 61: « enclume » } = 2-07 CHAMBRE 404 (LE COFFRE) et 7-02 LES PASSAGES (LA PORTE DE CUIVRE), deux niveaux sans disposition imposée jusque-là ; la 2-07 est une salle à gardien de salle (l’arène z ∈ [−0,34 l, 0] reste libre), la 7-02 une salle libre ; la 6-06 LE CARILLON (55) garde son décor et son tirage. Cinq blocs, tous solides (layoutBlocks → world.addBox, base y = 0) : une enclume centrale de 2,3 m (3,4 m de large, 2,6 m de profondeur, à z = −0,62 l) ; un socle bas de 0,95 m devant elle (2,2 × 1,4 m, à z = −0,44 l) ; deux bigorneaux bas de 0,95 m sur les flancs (1,8 m de côté, à x ± 3,2 m et z = −0,58 l) ; un bloc bas de 0,95 m au fond (1,8 × 1,2 m, à z = −0,84 l). En 2-07 (x = 1248, w = 11, l = 30) : enclume à (1248 ; −18,60), socle à (1248 ; −13,20), bigorneaux à (1244,8 ; −17,40) et (1251,2 ; −17,40), bloc du fond à (1248 ; −25,20) ; en 7-02 (x = 5184, w = 12, l = 28) : enclume à (5184 ; −17,36), socle à (5184 ; −12,32), bigorneaux à (5180,8 ; −16,24) et (5187,2 ; −16,24), bloc du fond à (5184 ; −23,52). Le sas d’entrée (z de 0 à −7 m) reste libre. Décor associé dressV168Layout (sans collision) : couronnement d’acier de l’enclume, liserés, barres et halos ambre 0xff9a40 / pâle 0xffe8c8, brume basse ambre, deux lampes à arc ; matériaux et kits existants, aucun shader neuf. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 35 dispositions, L’ENCLUME → 2-07, 7-02 ; GAME_LAYOUT_COUNT = 35. Blocs relus dans world.boxes en jeu sur les deux niveaux (voir #design-v168).',
  },
  {
    num: '06',
    title: 'CORRECTIF COOP DE LE RODEUR (CHAMP hd) : L’HÔTE ENVOIE L’ÉTAT INVISIBLE (hd = 1), L’INVITÉ MASQUE LE CORPS, LA LUEUR ET L’OMBRE QUAND hd = 1 ; TÉLÉGRAPHES DE LE BÛCHER ET DE LE DÉDOUBLÉ PAR LE CHAMP tg',
    text: 'enemies.ts : dans netSnapshotEnemies, chaque ennemi de type « rodeur » porte hd = e.hidden ? 1 : 0 ; le type Snap reçoit hd?: number ; dans netApplyEnemies, l’invité relit e.hidden = s.hd === 1 pour « rodeur ». Le rendu de l’invité utilisait déjà cet état hidden pour masquer le corps, la lueur et l’ombre de LE RODEUR : l’invité ne le voit donc plus en permanence. Trois lignes dans un seul fichier, aucun autre comportement changé, aucun chiffre d’équilibrage touché. LE BÛCHER et LE DÉDOUBLÉ : télégraphes au sol envoyés par groundRings (champ tg) — sept cercles 0xff5a28 pour le mur de LE BÛCHER, cercle 0x6affc0 verrouillé et cercle 0x9affd0 du dédoublement pour LE DÉDOUBLÉ (splitArmed ajouté à la liste speciesWarn) ; le mur brûlant (wallX, wallZ, wallDX, wallDZ, wallT) n’est pas un champ de l’instantané d’ennemis : l’invité le voit par les cercles brûlants 0xff8a3c envoyés dans tg (limités à 10 anneaux par ennemi) ; la copie (24 PV, gen 1) arrive comme une entité « dedouble » de l’instantané d’ennemis, sans le champ gen (seuls gemeau et bourron envoient g), sans effet visible puisque l’IA et les dégâts sont calculés par l’hôte. LE RODEUR : trois lignes, champ hd. NON TESTÉ en coop à deux navigateurs : vérifié par lecture du code seulement.',
  },
  {
    num: '07',
    title: 'AUCUN CHIFFRE EXISTANT TOUCHÉ ; COMPTEURS RELUS : 90 ESPÈCES (80 NOUVELLES), 35 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 8 DANGERS, 89 BOSS, 57 CRÂNES, MUSÉE 19/19, VERSION 1.68.0',
    text: 'AUCUN PV, DÉGÂT, VITESSE, RAYON, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT MODIFIÉ : les 88 espèces de la v1.67, les 19 gardiens de salle, les 8 dangers de salle, les 70 boss de niveau, les 34 dispositions existantes, les armes, la Survie (hors ajout des deux nouvelles espèces à partir de la vague 12) et les ambiances restent ceux de la v1.67.0. Seuls ajouts : LE BÛCHER (54 PV, 2,7 m/s, 530 points, soin 24, télégraphe 1,0 s, mur de 7 cercles de 0,75 m sur 5,1 m à 4,0 m, 3,0 s, 5 dégâts toutes les 0,5 s, récupération 0,8 s, recharge 3,2 à 4,0 s), LE DÉDOUBLÉ (48 PV, 3,0 m/s, 515 points, soin 21, télégraphe 0,95 s, cercle 1,4 → 2,2 m, 5 dégâts, frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s, dédoublement 0,90 s → copie de 24 PV à 1,8 m), L’ENCLUME (5 blocs, 2 niveaux), 8 emplacements imposés (4 + 4), 2 entrées de pool de Survie à partir de la vague 12 et 2 plafonds (1 jusqu’à la vague 15, 2 dès la vague 16), 1 champ réseau (hd). Les deux espèces sont dans la plage 40–60 PV et leurs télégraphes à 1,0 s et 0,95 s (≥ 0,9 s). Compteurs : espèces 90 (ENEMY_ROSTER_STATS.total = 90, nouveaux venus 80, v168 2), dispositions 35 (GAME_LAYOUT_COUNT = 35), niveaux 70, boss de niveau 70, gardiens de salle 19, dangers de salle 8, boss au total 89 (70 + 19 ; calcul du guide ROOM_BOSS_STATS.totalBosses = 70 + ROOM_BOSSES.length), crânes d’or 57, ambiances 10, chapitres 7, musée 19/19. GAME_VERSION = 1.68.0, GAME_UPDATED = 2026-12-28 (version.ts). Les textes du guide qui disent « 88 espèces » (boss de salle, sentinelles) passent à 90 ; le filtre du bestiaire va jusqu’à v1.68.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (une passe, même protocole que la v1.67) : pas un gain, non-régression non démontrée.
export const V168_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '9,2 ms',
  p95: '13,7 ms de p95',
  calls: '240 appels',
  tris: '98 904 triangles, 53 programmes, 8 lumières',
  before:
    'v1.67.0, 1 passe retenue : 6,0 ms / 8,7 ms (248 appels, 99 194 triangles, 53 programmes, 8 lumières ; update 2,1 ms, scène 3,8 ms, rendu 3,9 ms)',
  after:
    'v1.68.0, 1 passe : 9,2 ms / 13,7 ms (240 appels, 98 904 triangles, 53 programmes, 8 lumières, ombres actives ; update 2,5 ms, scène 5,9 ms, rendu 6,1 ms, bloom 0,1 ms, composition 0,1 ms, fxaa 0,1 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; onglet du jeu rechargé, g.applyQuality(« high »), g.begin(55), départ (4824 ; 9), 140 pas vers −z (touche W, joueur à (4822,54 ; −12,42)) puis 100 pas sur place, 11 vivants au départ et 11 à la fin ; une seule passe. Médiane 9,2 ms sous le budget de 13 ms, p95 13,7 ms AU-DESSUS du budget. Face à la v1.67 (6,0 / 8,7 ms), ce n’est PAS un gain, et la non-régression n’est pas démontrée : la 6-06 LE CARILLON n’est pas touchée par la v1.68 (aucun emplacement imposé, aucune disposition neuve — L’ENCLUME est en 2-07 et 7-02 —, pools et rendu inchangés) et une passe unique non appariée sur navigateur cloud partagé ne permet ni d’attribuer l’écart au lot ni d’affirmer une non-régression.',
} as const;

// VAGUE 67 — raccourci lisible de la v1.62 : 18e gardien de salle LE FOURCHEUR (1-06 LES FOURCHES, LE PRÉLUDE),
// 8e type de danger de salle DALLES À POINTES (trois niveaux), captures réelles du build v1.62.0 (tête de la galerie
// GAME_CAPTURES) et mesure 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (bossData.ts, enemies.ts, level/level.ts, levels.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V162_CAPTURE_IDS = ['v162-a', 'v162-b'] as const;

export const V162_SHOTS = V162_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.62 introuvable : ${id}`);
  return capture;
});

/** Chiffres de la dalle à pointes, lus dans level/level.ts (POINTES_WARN, POINTES_ACTIVE, POINTES_REST, POINTES_TRIGGER, HAZARD_RADIUS.pointes). */
export const V162_POINTES = {
  name: 'DALLES À POINTES',
  kind: 'pointes',
  radius: 1.9,
  trigger: 2.6,
  warn: 1.0,
  active: 0.8,
  rest: 1.2,
  damage: 7,
  damageTick: 0.4,
  levels: '1-05 FONDERIE 09 (4), 2-05 ARCHIVES FROIDES (14), 5-07 LE TRÔNE VIDE (46)',
} as const;

export const V162_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE FOURCHEUR — 18e GARDIEN DE SALLE, CHAPITRE 1 (LE PRÉLUDE) : 1-06 LES FOURCHES ; 285 PV, TYPE ZONE, FOURCHE 1,0 s / 13 DÉGÂTS, POINTE 0,95 s / 12 DÉGÂTS, RÉCUPÉRATION 1,4 s À ×1,5, SOIN +40 PV, CODE COOP 18',
    text: 'bossData.ts : 18e entrée de ROOM_BOSSES (index 17), id « fourcheur », nom LE FOURCHEUR, sous-titre « Gardien des fourches », chapitre 0 = chapitre 1 LE PRÉLUDE, niveau 5 = 1-06 LES FOURCHES (nom recopié de levels.ts), 285 PV, attackType « zone », attackTypes [« zone »], récompense « soin » (+40 PV), 1 500 points (CFG.salle.points), soin du type salle 40 (CFG.salle.heal). Aucun gardien n’occupait 1-06 : la salle intermédiaire va de zDoor = −0,34 × longueur (−10,88 m en 1-06) à l’entrée ; la herse tombe, le gardien surgit à (x, 0, zDoor + 5 m) et le musée le compte (index 17, section BOSS DE SALLE 0/18 à 18/18, titre du musée « BOSS DE SALLE (v1.26–v1.62) » à 18 entrées). enemies.ts : RoomBossVariant « fourcheur », ROOM_BOSS_NAMES, variante coop 18 (roomBossVariantCode / FromCode), salleBulk 1,16, teintes corps (1,85 ; 0,55 ; 0,62) et lueur (2,4 ; 0,75 ; 0,85), dégâts ×1,5 pendant la récupération, aiSalleFourcheur + startFourcheurAttack. Modèle voxel : le modèle SALLE partagé, comme les 17 autres gardiens. À sa mort : herse rouverte, musée « vaincu », +40 PV mesurés (60 → 100 PV), 1 500 points.',
  },
  {
    num: '02',
    title: 'FOURCHE ET POINTE : DEUX ATTAQUES TÉLÉGRAPHIÉES (1,0 s ET 0,95 s), ESQUIVABLES, PUIS 1,4 s DE FENÊTRE À ×1,5',
    text: 'Déplacement : il garde 8 à 13 m (approche au-delà de 13 m, recule sous 8 m à ×0,8, orbite à ×0,3 entre les deux) à CFG.salle.speed × 0,55 = 2,6 × 0,55 = 1,43 m/s. Attaque armée quand attackCd ≤ 0 et que le joueur est à moins de 26 m ; tirage 50/50 entre FOURCHE et POINTE. FOURCHE : au début de l’armement, l’axe vers le joueur est figé et deux branches partent à ±0,42 rad autour de cet axe ; télégraphe 1,0 s, cercles rouges 0xff5a6a à liseré sombre (6e champ tg = 1) de 1,3 m, quatre par branche à 2, 6, 10 et 14 m du gardien — seuls ceux posés sur le sol de la salle sont dessinés (huit au plus ; six mesurés en 1-06). À la fin des 1,0 s, chaque branche frappe 14 m de long sur 2,2 m de large (demi-largeur 1,1 m, |Δy| < 2,6 m) : 13 dégâts non parables, un seul coup par FOURCHE. Un pas de côté ou le dash vers le gardien l’évite. POINTE : au début de l’armement, un cercle de 2,8 m est verrouillé sur la position du joueur (borné à 14 m du gardien) ; télégraphe 0,95 s, un cercle rouge 0xff5a6a à liseré sombre de 2,8 m ; à la fin, 12 dégâts non parables si le joueur est dans le cercle (|Δy| < 2,4 m). État attack 0,45 s, puis RÉCUPÉRATION 1,4 s : il ne bouge plus, les dégâts qu’il reçoit sont ×1,5 et un anneau doré 0xffe08a grandit de 1,5 à 2,5 m — c’est la fenêtre pour le frapper. Recharge 1,6 à 2,2 s. Mesuré en jeu (g.update pas à pas) : FOURCHE armement 60 images = 1,000 s, 100 → 87 PV (13) dans une branche, 100 → 100 PV après un pas de côté de 3 m et 4 m le long ; POINTE armement 57 images = 0,950 s, 100 → 88 PV (12) dans le cercle, 100 → 100 PV à 4 m ; attack 28 images = 0,467 s, recover 85 images = 1,417 s (10 → 15 dégâts), recharge 104 à 130 images = 1,73 à 2,17 s.',
  },
  {
    num: '03',
    title: 'DALLES À POINTES — 8e TYPE DE DANGER DE SALLE (7 → 8), DÉCLENCHÉ AU PASSAGE, VISIBLE AU SOL AVANT DE FRAPPER, DANS TROIS NIVEAUX SEULEMENT',
    text: 'level/level.ts : HazardKind reçoit « pointes » (8e type), HAZARD_BY_CHAPTER reste à sept types et aucun des sept dangers de chapitre n’est modifié ; HAZARD_RADIUS.pointes = 1,9 m. Constantes du type : POINTES_TRIGGER = 2,6 m, POINTES_WARN = 1,0 s, POINTES_ACTIVE = 0,8 s, POINTES_REST = 1,2 s. Aspect : disque rouge 0xff4a5a, cœur pâle 0xffe0e0, neuf piquets de fer (cônes à pointe claire, 1,05 m ou 1,30 m, grille 3 × 3 à ±0,48 × rayon) qui sortent de la dalle quand elle est active ; anneau rouge visible au repos (opacité 0,34). Comportement : au repos, elle ne fait rien ; dès que le joueur passe à 2,6 m au sol ou moins (|y| < 1,5), elle s’arme 1,0 s (anneau qui clignote, opacité 0,35 à 0,90, et grandit de 0,45 à 1 × le rayon) sans blesser ; puis elle est active 0,8 s : les piquets sortent, hazardZones() renvoie un cercle de 1,9 m et les dégâts passent par updateHazards, la règle commune (7 dégâts toutes les 0,4 s, comme les autres dangers) ; puis repos 1,2 s avant de pouvoir se réarmer. Qualité BAS : hazardZones() renvoie [] et l’état n’avance pas (aucun dégât, aucune zone) ; MOYEN et HAUT : le cycle complet blesse. Placement : un seul par niveau, V162_POINTES_LEVELS = { 4, 14, 46 } = 1-05 FONDERIE 09, 2-05 ARCHIVES FROIDES, 5-07 LE TRÔNE VIDE (un chapitre 1, un chapitre 2, un chapitre 5), sur un emplacement du passage hors blocs de la disposition et hors des autres dangers.',
  },
  {
    num: '04',
    title: 'PLACEMENT ET COMPORTEMENT RELUS EN JEU : UNE SEULE DALLE DANS LES 70 NIVEAUX (1-05, 2-05, 5-07), GARDIEN EN 1-06, TRAVERSÉE DE 1-06 JUSQU’À LA SORTIE AVEC LE FOURCHEUR TUÉ',
    text: 'Contrôlé en jeu sur le build v1.62.0 (window.__bfGame, boucle rAF coupée, g.begin) : le balayage des niveaux 1 à 69 ne trouve « pointes » qu’en 1-05 FONDERIE 09 à (459,4 ; −7,28), 2-05 ARCHIVES FROIDES à (1100,6 ; −7,8) et 5-07 LE TRÔNE VIDE à (4252,8 ; −13,44), rayon 1,9 m ; aucun autre niveau n’en a. À 6 m, la dalle ne se déclenche pas. Mesuré en 1-05 (ennemis tués pour isoler le danger) : à 2,4 m, état warn 60 images = 1,000 s, puis actif 48 images = 0,800 s avec zone présente 48 images, deux touches de 7 dégâts (100 → 93 → 86 PV) sur toute la phase active, puis repos 72 images = 1,2 s avant de se réarmer ; en MOYEN, même cycle (warn 60, actif 48, 2 × 7 dégâts) ; en BAS, 240 images de repos, 0 zone, 0 dégât. En 2-05 et 5-07 en HAUT : même cycle ; en BAS : 0 zone, 0 dégât. LE FOURCHEUR : la salle 1-06 se déclenche (roomBoss.state « fighting », herse fermée), il surgit à (528 ; −5,88) ; tué par takeDamage(9999) (285 → 0 PV) : roomBoss.state « done », herse rouverte (roomDoorClosed false), 60 → 100 PV (+40), musée vaincu pour l’index 17 ; l’instantané réseau porte { v: 18, n: « LE FOURCHEUR », s: « windup », tg: 6 cercles [x, y, z, rayon 1,3, 0xff5a6a, 1] }. Traversée de 1-06 LES FOURCHES (5) PAR SCRIPT : LE FOURCHEUR tué (285 → 0), les 9 ennemis de la salle tués (9/9), drapeaux du puzzle forcés (solved, bossFired, bossDead), puis marche rectiligne scriptée à 7,5 m/s avec g.update(1/60) de (528 ; 8) jusqu’à la sortie (528 ; −41) : le joueur atteint z = −38,63 en 373 images (6,22 s), puzzleCompleted true, levelCompleteTimer 1,58, pendingComplete { level: 5, time: 17,27 s, deaths: 0, kills: 9, total: 9, secret: false, trial: null, hits: 0 }. C’est un script (drapeaux forcés), pas une partie jouée à la main.',
  },
  {
    num: '05',
    title: 'GARDIENS, DANGERS, NOYEUR ET COOP EXISTANTS INTACTS ; « EN SURVIE COMME LES AUTRES GARDIENS » : AUCUN GARDIEN DE SALLE N’EST DANS LE POOL DE SURVIE',
    text: 'Aucun PV, dégât, vitesse, cadence, seuil, rayon, récompense ni temps d’une espèce, d’un boss ou d’un gardien existant n’est modifié : les 78 espèces, les 70 boss de niveau, les 17 gardiens précédents (LE NOYEUR compris), les sept dangers de chapitre (HAZARD_BY_CHAPTER, HAZARD_RADIUS, HAZARD_PERIOD 4,6 s, HAZARD_WARN 0,9 s, HAZARD_ACTIVE 1,3 s), les 29 dispositions, les armes et la COOP UMK-XXXX (v1.33.1) restent ceux de la v1.61.0. Seuls ajouts : LE FOURCHEUR (285 PV, 13 et 12 dégâts, 1,0 s et 0,95 s, récupération 1,4 s à ×1,5, recharge 1,6 à 2,2 s, 1,43 m/s) et la dalle à pointes (1,9 m, déclenchement 2,6 m, 1,0 s / 0,8 s / 1,2 s, 7 dégâts toutes les 0,4 s). Survie : vérifié dans game.ts, survivalPool() ne contient aucun type « salle » — aucun des 17 gardiens précédents n’y figure, et LE FOURCHEUR n’y est pas ajouté : « en Survie comme les autres gardiens » signifie donc le même traitement que les 17 autres (hors pool, comme eux), sans changement de la Survie. Coop : aucune ligne de coop spécifique ; le gardien voyage dans le même instantané d’ennemis que les autres (l’hôte fait autorité ; variante 18, nom LE FOURCHEUR, télégraphes au sol par le champ tg, 6e champ à 1 pour le liseré sombre). La réception de ces cercles par un invité n’a pas été rejouée à deux pages pour ce lot ; non testé à deux machines réelles.',
  },
  {
    num: '06',
    title: 'COMPTEURS RELUS : 18 GARDIENS (17 + 1), 8 DANGERS (7 + 1), 70 BOSS DE NIVEAU, 88 BOSS AU TOTAL (70 + 18), MUSÉE 18/18, 78 ESPÈCES, 29 DISPOSITIONS, 70 NIVEAUX, VERSION 1.62.0',
    text: 'Gardiens de salle : 18 (ROOM_BOSSES, 17 + LE FOURCHEUR) ; dangers de salle : 8 types (7 dangers de chapitre + la dalle à pointes) ; boss de niveau : 70 (inchangés) ; boss au total : 88 (70 + 18 ; page « boss par type d’attaque ») ; espèces : 78 (inchangées) ; dispositions : 29 (inchangées) ; niveaux : 70 ; crânes d’or : 57 ; ambiances : 10 ; chapitres : 7 ; musée : 18/18 (section BOSS DE SALLE, index 17 pour LE FOURCHEUR). GAME_VERSION = 1.62.0, GAME_UPDATED = 2026-12-28 (version.ts). Le guide lit ROOM_BOSSES pour les 18 fiches, les compteurs et le total des boss ; la dalle à pointes est décrite dans la section #v162 et le bloc #design-v162. L’équilibrage du gardien (285 PV, 13 / 12 dégâts, 1,0 s / 0,95 s, recharge 1,6 à 2,2 s) et de la dalle (1,9 m, 2,6 m, 1,0 s / 0,8 s / 1,2 s) est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (une passe, même famille de protocole que la v1.61).
export const V162_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '27,6 ms',
  p95: '35,5 ms de p95',
  calls: '269 appels',
  tris: '149 768 triangles, 56 programmes, 8 lumières',
  before:
    'v1.61.0, 1 passe : 12,0 ms / 16,0 ms (234 appels, 106 236 triangles, 52 programmes, 8 lumières, 12 vivants au départ, 10 à la fin ; update 5,2 ms, scène 6,1 ms, rendu 6,3 ms)',
  after:
    'v1.62.0, 1 passe : 27,6 ms / 35,5 ms (269 appels, 149 768 triangles, 56 programmes, 8 lumières, 12 vivants au départ, 10 à la fin ; update 14,2 ms, scène 12,2 ms, rendu 13,0 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; graine Math.random = 20261227, g.applyQuality(« high »), g.begin(55), départ au point de contrôle (4824 ; 9), 140 pas vers z = −10 puis 100 pas sur place ; une seule passe après le lot : médiane ET p95 au-dessus du budget de 13 ms, et PAS un gain : la 6-06 LE CARILLON n’est pas touchée par la v1.62 (aucune dalle à pointes en 6-06 — V162_POINTES_LEVELS = 4, 14, 46 —, gardien en 1-06, pool et dispositions inchangés) ; l’écart à la passe v1.61 (12,0 / 16,0 ms) n’est pas attribué au code (passes uniques non appariées sur navigateur cloud partagé)',
};

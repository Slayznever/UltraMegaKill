// Lecture v1.84 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE LUSTRE, la 50e disposition LE GRADIN et la passe visuelle des chapitres 4 et 5.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts,
// engine/textures.ts, version.ts).

export interface V184Check {
  id: string;
  num: string;
  name: string;
  badge: string;
  where: string;
  role: string;
  stats: string;
  does: string;
  counter: string;
  note: string;
  source: string;
}

export const V184_CHECKS: V184Check[] = [
  {
    id: 'planton',
    num: '01',
    name: 'LE PLANTON — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '119e ESPÈCE · 48 PV (72 EN COOP À ×1,5)',
    where: '3-02 LES BRAISES (21) · 4-09 LA DERNIÈRE PORTE (38) · 6-08 LA DYNAMO (57) · CHAPITRE 3 LA FOURNAISE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type planton, vague v1.84) · enemies.ts (aiPlanton, groundRings, PLANTON_MOVE, gMateLockX / gMateLockZ, tg du snapshot)',
    stats: '48 PV · 3,0 m/s · rayon 0,66 m · hauteur 2,02 m · headY 1,72 · headR 0,32 · couleur 0x8ce8d0 · cadavre 0x24443c · soin 21 · 550 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s (PLANTON_WINDUP) un cercle vert d’eau 0x8ce8d0 à liseré sombre de rayon FIXE 3,0 m (PLANTON_R) centré sur ta position au début de l’armement (lockX / lockZ) ; le cercle ne bouge plus. À la fin des 1,0 s, il ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que tu t’es DÉPLACÉ de plus de 1,2 m (PLANTON_MOVE) depuis ta position verrouillée : 13 dégâts non parables (PLANTON_DMG). Rester immobile sur place : aucun dégât, même dans le cercle. En coop, le coéquipier est frappé selon la même règle, avec son propre point de départ mémorisé (gMateLockX / gMateLockZ). À la frappe : anneau vert d’eau de 3,0 m au point verrouillé, vapeur, étincelles, son « slam ». Frappe 0,35 s (PLANTON_STRIKE), récupération 0,9 s (PLANTON_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Reste planté sur place pendant les 1,0 s : bouger de plus de 1,2 m dans le cercle déclenche les 13 dégâts, rester immobile ne les déclenche pas. Tu peux aussi sortir du cercle de 3,0 m : il est verrouillé sur ta position d’alors. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (48 PV).',
    note:
      'Où le trouver : forcé en 3-02 LES BRAISES (21) à (p.x + 1,8 ; −8,5), 4-09 LA DERNIÈRE PORTE (38) à (p.x + 1,8 ; −8,5) et 6-08 LA DYNAMO (57) à (p.x + 1,8 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-planton.',
    source: 'game-src/src/game/enemyRoster.ts (planton) ; enemies/enemies.ts (aiPlanton, groundRings, PLANTON_R, PLANTON_WINDUP, PLANTON_DMG, PLANTON_MOVE, PLANTON_STRIKE, PLANTON_RECOVER, gMateLockX / gMateLockZ) ; level/level.ts (V184_FORCED_PLANTON) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'charognard',
    num: '02',
    name: 'LE CHAROGNARD — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '120e ESPÈCE · 44 PV (66 EN COOP À ×1,5)',
    where: '3-03 LE CREUSET (22) · 4-02 LES FOSSES (31) · 6-05 L’HORLOGE MÈRE (54) · CHAPITRE 3 LA FOURNAISE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type charognard, vague v1.84) · enemies.ts (aiCharognard, groundRings, CHAROGNARD_FRAC, tg du snapshot)',
    stats: '44 PV · 3,2 m/s · rayon 0,62 m · hauteur 2,00 m · headY 1,72 · headR 0,32 · couleur 0xff8a6a · cadavre 0x4a2620 · soin 20 · 545 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,05 s (CHAROGNARD_WINDUP) un cercle rouge braise 0xff8a6a à liseré sombre de rayon FIXE 3,2 m (CHAROGNARD_R) centré sur ta position au début de l’armement (lockX / lockZ) ; le cercle ne bouge plus. À la fin des 1,05 s, il ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m) ET si tu as moins de la moitié de tes PV (health < 0,5 × maxHealth, CHAROGNARD_FRAC) : 15 dégâts non parables (CHAROGNARD_DMG). Au-dessus de la moitié de tes PV : aucun dégât, même dans le cercle. En coop, la condition est lue sur les PV du joueur de l’hôte ; le coéquipier dans le cercle est frappé quand elle est remplie. À la frappe : anneau rouge braise de 3,2 m au point verrouillé, vapeur, étincelles, son « slam ». Frappe 0,35 s (CHAROGNARD_STRIKE), récupération 0,9 s (CHAROGNARD_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Reste au-dessus de la moitié de tes PV (soigne-toi avant la fin de l’armement) ou sors du cercle de 3,2 m : le cercle ne frappe que si tu es blessé à moins de la moitié ET dedans. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (44 PV).',
    note:
      'Où le trouver : forcé en 3-03 LE CREUSET (22) à (p.x − 1,9 ; −8,5), 4-02 LES FOSSES (31) à (p.x − 1,9 ; −8,5) et 6-05 L’HORLOGE MÈRE (54) à (p.x − 1,9 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-charognard.',
    source: 'game-src/src/game/enemyRoster.ts (charognard) ; enemies/enemies.ts (aiCharognard, groundRings, CHAROGNARD_R, CHAROGNARD_WINDUP, CHAROGNARD_DMG, CHAROGNARD_FRAC, CHAROGNARD_STRIKE, CHAROGNARD_RECOVER) ; level/level.ts (V184_FORCED_CHAROGNARD) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'feinte',
    num: '03',
    name: 'LA FEINTE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '121e ESPÈCE · 45 PV (67 EN COOP À ×1,5)',
    where: '2-03 COFFRE-FORT 02 (12) · 5-03 LE CHŒUR DE MARBRE (42) · 7-09 LE GRAND PASSAGE (68) · CHAPITRE 2 LE COFFRE PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type feinte, vague v1.84) · enemies.ts (aiFeinte, groundRings, exception feinte à l’état « attack » dans updateSalleWarnings, tg du snapshot)',
    stats: '45 PV · 3,1 m/s · rayon 0,62 m · hauteur 2,06 m · headY 1,78 · headR 0,32 · couleur 0xd07aff · cadavre 0x3a2452 · soin 20 · 560 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie DEUX TEMPS au même point verrouillé (lockX / lockZ), un cercle violet 0xd07aff à liseré sombre de rayon FIXE 3,2 m (FEINTE_R) : d’abord 0,9 s de FEINTE (FEINTE_TIME) où le cercle est dessiné au sol mais où RIEN ne frappe à la fin (vapeur et clic) ; puis, sans temps mort, 0,55 s de SECOND TEMPS (FEINTE_BEAT) où le même cercle reste au sol et frappe cette fois à la fin : 15 dégâts non parables (FEINTE_DMG) si tu es dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m). La feinte ne blesse jamais, même si tu restes dedans ; seul le second temps blesse, au même endroit que la feinte. En coop, le coéquipier est frappé de même au second temps. À la frappe : anneau violet de 3,2 m au point verrouillé, vapeur, étincelles, son « slam ». Récupération 0,8 s (FEINTE_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Le premier cercle est une feinte : ne t’y fie pas. Sors du cercle pendant les 0,55 s du second temps, ou reste en dehors jusqu’à la fin : c’est le second temps qui frappe, au même endroit que la feinte. Elle ne bouge pas pendant ses deux temps : c’est la fenêtre pour la tuer (45 PV).',
    note:
      'Où la trouver : forcée en 2-03 COFFRE-FORT 02 (12) à (p.x − 1,9 ; −8,5), 5-03 LE CHŒUR DE MARBRE (42) à (p.x − 1,9 ; −8,5) et 7-09 LE GRAND PASSAGE (68) à (p.x − 1,9 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-feinte.',
    source: 'game-src/src/game/enemyRoster.ts (feinte) ; enemies/enemies.ts (aiFeinte, groundRings, FEINTE_R, FEINTE_TIME, FEINTE_BEAT, FEINTE_DMG, FEINTE_RECOVER, updateSalleWarnings) ; level/level.ts (V184_FORCED_FEINTE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'lustre',
    num: '04',
    name: 'LE LUSTRE — 33e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '300 PV (450 EN COOP À ×1,5) · CODE COOP 33',
    where: '5-06 LA COURONNE (niveau 45) · CHAPITRE 5 LE PANTHÉON · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id lustre) · enemies.ts (aiSalleLustre, lustreSafe, groundRings, roomBossVariantCode, lustreVis) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '300 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,5 × la vitesse de CFG.salle · sous-titre « La couronne qui glisse »',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE LUSTRE surgit à (x ; zDoor + 5 m). Il garde 8 à 13 m et orbite (attaque dès que sa recharge est finie et que tu es à moins de 26 m). UNE SEULE ATTAQUE, LE CERCLE D’OR : armement 1,2 s (LUSTRE_WINDUP) ; un anneau de danger rouge 0xff5a4a à liseré sombre de rayon 11,0 m (LUSTRE_DANGER) est centré sur ton point verrouillé (lockX / lockZ), et un cercle-refuge vert 0x8affb0 à liseré sombre de rayon 1,7 m (LUSTRE_SAFE) part du gardien et glisse en ligne droite jusqu’au point verrouillé pendant les 1,2 s (lustreSafe). À la fin : 15 dégâts non parables (LUSTRE_DMG) si tu es dans le danger (à 11,0 m ou moins du point verrouillé) ET hors du refuge (à plus de 1,7 m de son centre final), |Δy| < 2,6 m. En coop, le coéquipier est touché de même (calculé par l’hôte). Frappe 0,35 s (LUSTRE_STRIKE). Ensuite il s’ouvre 1,4 s (LUSTRE_RECOVER : dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,6 à 2,1 s. À la frappe : anneaux rouge et vert aux points, vapeur, étincelles dorées, son « slam ». À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Reste dans le cercle-refuge vert de 1,7 m : il glisse du gardien jusqu’à ton point verrouillé, et à la fin tout ce qui est dans l’anneau rouge de 11,0 m mais hors de ce cercle vert prend 15 dégâts. Tu peux aussi sortir du danger au-delà de 11,0 m du point verrouillé. Pendant la récupération de 1,4 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 5-06 LA COURONNE (niveau 45), chapitre 5 LE PANTHÉON (le champ chapter de bossData vaut 4, indice 0, donc chapitre affiché 5). LE PANTHÉON passe de quatre à cinq gardiens (5-04 LE RELIQUAIRE, 5-05 LA COURONNE, 5-06 LE LUSTRE, 5-08 LE CARROUSEL, 5-09 L’ŒIL DE SALLE, niveaux 43, 44, 45, 47 et 48) ; les sept chapitres comptent 4/4/5/5/5/5/5 = 33 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-lustre ; fiche dans la page des gardiens : #gardien-lustre.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, lustre) ; enemies/enemies.ts (aiSalleLustre, lustreSafe, groundRings, LUSTRE_DANGER, LUSTRE_SAFE, LUSTRE_WINDUP, LUSTRE_DMG, LUSTRE_STRIKE, LUSTRE_RECOVER, takeDamage ×1,5 en recover, lustreVis) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'gradin',
    num: '05',
    name: 'LE GRADIN — 50e DISPOSITION DE SALLE',
    badge: 'QUATRE BLOCS SOLIDES · DEUX GRADINS À DEUX DEGRÉS · 2-02 ET 4-02',
    where: '2-02 SALLE DES COMPTES (11, LE COFFRE) · 4-02 LES FOSSES (31, L’ABÎME)',
    role: 'level/level.ts (RoomLayout gradin, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV184Layout)',
    stats: '2 degrés par côté · degré bas 2,8 × 0,6 m à x ± 4,2 m · degré haut 1,6 × 1,2 m à x ± 2,4 m · profondeur min(4,6 ; 0,18 l) centrée sur z = −0,52 l · allée centrale libre de 3,2 m',
    does:
      'Quatre blocs SOLIDES, deux par côté, centrés sur z = −0,52 l sur une profondeur min(4,6 ; 0,18 l) : un degré bas de 2,8 m de large (x ± 4,2 m), 0,6 m de haut, et un degré haut de 1,6 m de large (x ± 2,4 m), 1,2 m de haut. Entre les deux gradins, une allée centrale libre de 3,2 m (x − 1,6 à x + 1,6). L’arène du gardien (z de −0,34 l à 0) et le sas d’entrée restent libres : le bord avant des gradins est à −0,52 l + 2,3 m. Décor non solide (dressV184Layout) : nez de marche lumineux vert d’eau 0x8ce8d0 sur le degré bas et cuivre 0xffb050 sur le degré haut, rambarde de cuivre (deux poteaux et une lisse) sur le degré bas, halos, brume basse vert d’eau, une lampe à arc cuivrée.',
    counter:
      'On passe par l’allée centrale libre de 3,2 m ou par les côtés de la salle ; les gradins sont solides et le degré haut fait 1,2 m. En 2-02, l’arène du gardien de salle reste libre devant la herse.',
    note:
      'Où la trouver : 2-02 SALLE DES COMPTES (11) et 4-02 LES FOSSES (31) seulement ; aucun autre niveau ne l’utilise. 2-02 quitte la COUR DES PILIERS, qui reste en 4-09 ; 4-02 quitte L’ESTRADE DES NOYÉS, qui reste en 4-06 (gameLayouts.ts).',
    source: 'game-src/src/game/level/level.ts (RoomLayout gradin, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 11 et 31, layoutBlocks, dressV184Layout) ; src/data/gameLayouts.ts (LE GRADIN, 2-02 et 4-02).',
  },
];

export const V184_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '121 (118 → 121 : LE PLANTON, LE CHAROGNARD, LA FEINTE)'],
  ['DISPOSITIONS', '50 (49 → 50 : LE GRADIN)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '33 (32 → 33 : LE LUSTRE, code coop 33)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 5 / 5 / 5 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 5, LA PORTE DE CUIVRE 5)'],
  ['BOSS', '103 (70 + 33)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '33/33 (32/32 → 33/33)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 cercle vert d’eau pour LE PLANTON, 1 cercle rouge braise pour LE CHAROGNARD, 1 cercle violet à deux temps pour LA FEINTE, 1 anneau rouge de 11,0 m + 1 cercle vert de 1,7 m puis 1 anneau doré en récupération pour LE LUSTRE)'],
  ['SURVIE', 'vague 12 pour LE PLANTON, LE CHAROGNARD et LA FEINTE (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['TRAME', 'aucune mesure de trame v1.84 ; dernier relevé : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité medium, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.84'],
  ['VERSION', '1.84.0 — 2026-12-29'],
];

export const V184_VERDICT = {
  intro:
    'La v1.84.0 ajoute trois espèces (LE PLANTON, LE CHAROGNARD, LA FEINTE ; 118 → 121), un 33e gardien de salle (LE LUSTRE, 5-06 LA COURONNE, chapitre 5 LE PANTHÉON, 300 PV, soin +40 PV, code coop 33 ; musée 32/32 → 33/33), une 50e disposition de salle (LE GRADIN, 2-02 SALLE DES COMPTES et 4-02 LES FOSSES) et une passe visuelle des chapitres 4 L’ABÎME et 5 LE PANTHÉON (décor non solide dressV184Abime et dressV184Pantheon, usure de l’abîme et du marbre, modèles voxel de LE PLANTON, LE CHAROGNARD, LA FEINTE et LUSTRE_BOSS). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 3-02, 4-09, 6-08, 3-03, 4-02, 6-05, 2-03, 5-03 et 7-09 change de type au profit des trois nouvelles espèces, 2-02 et 4-02 passent à LE GRADIN (2-02 quitte la COUR DES PILIERS, qui reste en 4-09 ; 4-02 quitte L’ESTRADE DES NOYÉS, qui reste en 4-06), 5-06 gagne un gardien de salle, la coop reçoit la variante 33 et les télégraphes des trois espèces et du gardien par le champ tg, et le décor non solide des chapitres 4 et 5 est ajouté sans rien retirer. Compteurs : 121 espèces, 50 dispositions, 70 niveaux, 33 gardiens (4/4/5/5/5/5/5), 103 boss (70 + 33), 57 crânes, musée 33/33. Version 1.84.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, engine/textures.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 121) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 50 clés ; roomLayoutFor : 11 et 31 = LE GRADIN), ROOM_BOSSES.length = 33, répartition par chapitre 4/4/5/5/5/5/5, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.84.0. La famille de chaque espèce est relue dans enemyRoster.ts et enemies.ts : LE PLANTON, LE CHAROGNARD et LA FEINTE sont tous trois en dégâts conditionnels (#familles : 121 espèces, conditionnel 19).',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : la variante 33 et les télégraphes tg sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v184-a, v184-b et v184-c ont été ouvertes et regardées une par une avant rédaction des légendes. Le lot ne publie aucune mesure de trame pour la v1.84 : le tableau #render-perf-v184-table n’existe pas et aucun chiffre de trame v1.84 n’est avancé ; il n’existe aucun relevé v1.81, v1.82, v1.83 ni v1.84. Le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité medium, ANGLE Metal sur Apple M4 Pro).',
  verdict:
    'VERDICT : LE PLANTON (119e espèce, 48 PV, 3,0 m/s, cercle vert d’eau 0x8ce8d0 de 3,0 m verrouillé, 1,0 s, 13 dégâts seulement si tu es dedans ET déplacé de plus de 1,2 m, 0,35 s / 0,9 s, recharge 2,8 à 3,6 s), LE CHAROGNARD (120e espèce, 44 PV, 3,2 m/s, cercle rouge braise 0xff8a6a de 3,2 m verrouillé, 1,05 s, 15 dégâts seulement si tu es dedans ET sous la moitié de tes PV, 0,35 s / 0,9 s, recharge 2,8 à 3,6 s), LA FEINTE (121e espèce, 45 PV, 3,1 m/s, cercle violet 0xd07aff de 3,2 m en deux temps au même point : 0,9 s de feinte sans dégât puis 0,55 s de second temps qui frappe 15 dégâts, récupération 0,8 s, recharge 2,6 à 3,4 s), LE LUSTRE (33e gardien, 5-06 LA COURONNE, 300 PV, LE CERCLE D’OR : 1,2 s, anneau rouge 0xff5a4a de 11,0 m centré sur le point verrouillé et refuge vert 0x8affb0 de 1,7 m qui glisse du gardien au point verrouillé, 15 dégâts dans le danger hors du refuge, frappe 0,35 s, récupération 1,4 s à ×1,5, recharge 1,6 à 2,1 s, soin +40 PV, code coop 33) et LE GRADIN (50e disposition, deux gradins latéraux à deux degrés 0,6 m puis 1,2 m, allée centrale libre de 3,2 m, 2-02 et 4-02) sont dans game-src du build 1.84.0. Ces faits sont lus dans le code et recomptés.',
};

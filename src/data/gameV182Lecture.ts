// Lecture v1.82 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE BALANCIER, la 48e disposition LE CIRQUE et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, player/player.ts, weapons/weapons.ts, engine/enemyModels.ts,
// engine/enemySprites.ts, game.ts, version.ts).

export interface V182Check {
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

export const V182_CHECKS: V182Check[] = [
  {
    id: 'secousse',
    num: '01',
    name: 'LA SECOUSSE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '114e ESPÈCE · 48 PV (72 EN COOP À ×1,5)',
    where: '1-07 LES FOURCHES (6) · 3-07 LE MARTEAU (26) · 5-03 LE CHŒUR DE MARBRE (42) · CHAPITRE 1 PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type secousse, vague v1.82) · enemies.ts (aiSecousse, groundRings, SECOUSSE_AIR, tg du snapshot)',
    stats: '48 PV · 3,2 m/s · rayon 0,64 m · hauteur 2,04 m · headY 1,74 · headR 0,32 · couleur 0xd8c05a · cadavre 0x4a4020 · soin 21 · 545 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 0,9 s (SECOUSSE_WINDUP) un cercle paille 0xd8c05a à liseré sombre de rayon FIXE 3,0 m (SECOUSSE_R) posé au sol sur ta position au début de l’armement (lockX / lockZ). À la fin des 0,9 s, elle frappe le sol : 13 dégâts non parables (SECOUSSE_DMG) si tu es dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET les pieds à moins de 0,6 m du sol (SECOUSSE_AIR). Si tu es en l’air à plus de 0,6 m du sol à la fin de l’armement, la secousse ne te touche pas. En coop, le coéquipier est touché de même, sauf s’il est en l’air (partner.pos.y − groundAt > 0,6 m, calculé par l’hôte). Frappe 0,35 s (SECOUSSE_STRIKE), récupération 0,85 s (SECOUSSE_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Saute : au moment où les 0,9 s finissent, il suffit d’être à plus de 0,6 m du sol pour ne rien prendre, même dans le cercle. Sinon, sors du cercle de 3,0 m : il est verrouillé sur ta position d’alors et ne bouge plus. Pendant son armement (0,9 s) elle ne bouge pas : c’est la fenêtre pour la tuer (48 PV). Après sa frappe, 0,85 s de récupération puis 2,8 à 3,6 s de recharge.',
    note:
      'Où la trouver : forcée en 1-07 LES FOURCHES (6) à (p.x + 3,3 ; −8,5), 3-07 LE MARTEAU (26) à (p.x + 3,3 ; −8,5) et 5-03 LE CHŒUR DE MARBRE (42) à (p.x + 3,3 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-secousse.',
    source: 'game-src/src/game/enemyRoster.ts (secousse) ; enemies/enemies.ts (aiSecousse, groundRings, SECOUSSE_R, SECOUSSE_WINDUP, SECOUSSE_DMG, SECOUSSE_AIR, SECOUSSE_STRIKE, SECOUSSE_RECOVER) ; level/level.ts (V182_FORCED_SECOUSSE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'muet',
    num: '02',
    name: 'LE MUET — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '115e ESPÈCE · 52 PV (78 EN COOP À ×1,5)',
    where: '3-03 LE CREUSET (22) · 4-09 LA DERNIÈRE PORTE (38) · 7-02 LES PASSAGES (61) · CHAPITRE 3 PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type muet, vague v1.82) · enemies.ts (aiMuet, groundRings, gShot0 / gMateShot0, tg du snapshot) · player/player.ts (shotSeq) · weapons/weapons.ts (incrément de shotSeq) · game.ts (champ f, coopMateShotSeq, partner.shots)',
    stats: '52 PV · 3,0 m/s · rayon 0,62 m · hauteur 2,06 m · headY 1,76 · headR 0,32 · couleur 0x8ad0e0 · cadavre 0x2a4450 · soin 22 · 555 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 0,95 s (MUET_WINDUP) un cercle bleu glacier 0x8ad0e0 à liseré sombre de rayon FIXE 2,9 m (MUET_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 0,95 s, elle ne blesse que si tu es encore dans le cercle (distance au centre ≤ 2,9 m, |Δy| < 2,6 m) ET si tu as tiré au moins une fois depuis le début de l’armement : 14 dégâts non parables (MUET_DMG). Le compteur est player.shotSeq, incrémenté par weapons.tryFire (arme principale et alt) et par la sortie de charge du LANCE-CUIVRE ; le poing, le fouet et les déplacements ne l’incrémentent pas. En coop, les tirs du coéquipier comptent (partner.shots(), soit coopMateShotSeq tenu par l’hôte à partir du champ f = shotSeq envoyé par l’invité dans le message « in »). Frappe 0,35 s (MUET_STRIKE), récupération 0,85 s (MUET_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Ne tire pas pendant l’armement : si tu n’as tiré ni arme à feu ni LANCE-CUIVRE depuis le début des 0,95 s, l’attaque ne fait rien, même si tu restes dans le cercle. Tu peux aussi sortir du cercle de 2,9 m : il est verrouillé sur ta position d’alors. Le poing et le fouet ne comptent pas comme un tir. Pendant son armement (0,95 s) elle ne bouge pas : c’est la fenêtre pour la tuer (52 PV).',
    note:
      'Où la trouver : forcée en 3-03 LE CREUSET (22) à (p.x − 3,4 ; −8,5), 4-09 LA DERNIÈRE PORTE (38) à (p.x − 3,4 ; −8,5) et 7-02 LES PASSAGES (61) à (p.x − 3,4 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-muet.',
    source: 'game-src/src/game/enemyRoster.ts (muet) ; enemies/enemies.ts (aiMuet, groundRings, MUET_R, MUET_WINDUP, MUET_DMG, MUET_STRIKE, MUET_RECOVER, gShot0, gMateShot0) ; player/player.ts (shotSeq) ; weapons/weapons.ts (shotSeq++ dans tryFire et la sortie de charge du LANCE-CUIVRE) ; game.ts (coopMateShotSeq, partner.shots, message « in » champ f) ; level/level.ts (V182_FORCED_MUET).',
  },
  {
    id: 'balancier',
    num: '03',
    name: 'LE BALANCIER — 31e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '308 PV (462 EN COOP À ×1,5) · CODE COOP 31',
    where: '6-04 LE CONVOYEUR CÉLESTE (niveau 53) · CHAPITRE 6 LA MACHINE-MONDE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id balancier) · enemies.ts (aiSalleBalancier, balancierMarks, groundRings, roomBossVariantCode, balancierVis) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '308 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle · sous-titre « La faux du convoyeur »',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE BALANCIER surgit à (x ; zDoor + 5 m). Il garde 8 à 13 m et alterne deux attaques télégraphiées, en commençant par LE CONTRE-POIDS. LE CONTRE-POIDS — armement 0,9 s (BALANCIER_POIDS_WINDUP) : un cercle or 0xffc05a de rayon FIXE 3,2 m (BALANCIER_POIDS_R) centré sur le point verrouillé (lockX / lockZ) ; à la fin, 15 dégâts non parables (BALANCIER_POIDS_DMG) si tu es dedans (|Δy| < 2,6 m). LE BALAYAGE — armement 1,0 s (BALANCIER_SWEEP_WINDUP) : sept cercles or 0xffc05a de rayon 1,7 m (BALANCIER_MARK_R) posés en éventail sur un arc de rayon 4,6 m (BALANCIER_ARC) autour du gardien, dans ±60° autour de la direction gardien → point verrouillé, un marqueur tous les 20° (balancierMarks) ; à la fin, 14 dégâts non parables (BALANCIER_SWEEP_DMG) si tu es dans l’un des sept cercles (|Δy| < 2,6 m) : le marqueur central est à 4,6 m du gardien dans la direction verrouillée ; les sept cercles couvrent un éventail de 120° de large. Frappe 0,35 s (BALANCIER_STRIKE). Ensuite il s’ouvre 1,4 s (BALANCIER_RECOVER : dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,5 à 2,0 s. En coop, le coéquipier est blessé selon la même zone (calculé par l’hôte). À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Pour LE CONTRE-POIDS, sors du cercle de 3,2 m avant la fin des 0,9 s : il est verrouillé sur ta position au début de l’armement. Pour LE BALAYAGE, quitte les sept cercles de 1,7 m : ils sont centrés sur un arc de 4,6 m autour du gardien, dans ±60° autour de ta position verrouillée (un marqueur tous les 20°, le marqueur central à 4,6 m de lui dans cette direction) ; recule, avance vers le gardien ou décale-toi sur le côté pour t’éloigner de plus de 1,7 m du marqueur le plus proche. Pendant la récupération de 1,4 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 6-04 LE CONVOYEUR CÉLESTE (niveau 53), chapitre 6 LA MACHINE-MONDE (indice 5). LA MACHINE-MONDE passe de quatre à cinq gardiens (6-02 L’ÉQUERRE, 6-03 LE RÉGULATEUR, 6-04 LE BALANCIER, 6-07 LA FORGE, 6-09 LE CONTREPOIDS, niveaux 51, 52, 53, 56 et 58) ; les sept chapitres comptent 4/4/5/5/4/5/4 = 31 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-balancier ; fiche dans la page des gardiens : #gardien-balancier.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, balancier) ; enemies/enemies.ts (aiSalleBalancier, balancierMarks, groundRings, BALANCIER_ARC, BALANCIER_MARK_R, BALANCIER_POIDS_R, BALANCIER_POIDS_WINDUP, BALANCIER_POIDS_DMG, BALANCIER_SWEEP_WINDUP, BALANCIER_SWEEP_DMG, BALANCIER_STRIKE, BALANCIER_RECOVER) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'cirque',
    num: '04',
    name: 'LE CIRQUE — 48e DISPOSITION DE SALLE',
    badge: 'ANNEAU DE 6 BLOCS BAS SOLIDES · 4-03 ET 6-08',
    where: '4-03 LE LAC NOIR (32, LA FOURNAISE, l = 32) · 6-08 LA DYNAMO (57, LA MACHINE-MONDE)',
    role: 'level/level.ts (RoomLayout cirque, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV182Layout)',
    stats: '6 blocs solides 1,5 × 0,95 × 1,5 m · anneau de rayon 5,0 m autour de (x ; −0,58 l) · angles k × 45° pour k = 1 à 7 sauf k = 4 · ouvertures à 0° et 180° (7,1 m d’arc)',
    does:
      'Six blocs bas et SOLIDES de 1,5 m de côté et 0,95 m de haut (sautables) sont posés en anneau de 5,0 m de rayon autour du centre de la salle (x ; z = −0,58 l), aux angles k × 45° pour k = 1 à 7 sauf k = 4 : l’entrée (0°) et le fond (180°) restent ouverts sur l’axe, chacun sur 7,1 m d’arc. En 4-03 LE LAC NOIR (32, l = 32) : centre à z = −18,56, blocs à z ≈ −15,0 (x ± 3,54), −18,56 (x ± 5,0) et −22,1 (x ± 3,54). En 6-08 LA DYNAMO (57) : même anneau autour de (x ; −0,58 l). Le sas d’entrée (z de 0 à −7 m) et l’arène du gardien de salle (z de −0,34 l à 0) restent libres : le premier bloc est au moins à z = −0,58 l + 3,54 m. Décor non solide (dressV182Layout) : liserés et halos or sur les six blocs, barres or et bleu au sol autour du centre, arche de plafond acier à liseré or, brume et deux lampes à arc.',
    counter:
      'L’axe de la salle (entrée → fond) traverse l’anneau par ses deux ouvertures de 7,1 m ; entre les blocs, le passage est libre. Chaque bloc fait 0,95 m de haut : on le saute, on passe à côté, ou on s’en sert de couvert bas. Les six blocs sont solides : on ne les traverse pas.',
    note:
      'Où la trouver : 4-03 LE LAC NOIR (32) et 6-08 LA DYNAMO (57) seulement ; aucun autre niveau ne l’utilise. Les deux niveaux ont un gardien de salle (4-03 et 6-08) dont l’arène reste libre. 4-03 quitte PUITS, qui reste en 1-06 seulement ; 6-08 quitte CONDUITES, qui reste en 6-04, 7-04 et 7-08 (gameLayouts.ts) ; 6-06 LE CARILLON (55, salle de trame) reste intacte.',
    source: 'game-src/src/game/level/level.ts (RoomLayout cirque, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 32 et 57, layoutBlocks, dressV182Layout) ; src/data/gameLayouts.ts (LE CIRQUE, 4-03 et 6-08).',
  },
];

export const V182_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '115 (113 → 115 : LA SECOUSSE, LE MUET)'],
  ['DISPOSITIONS', '48 (47 → 48 : LE CIRQUE)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '31 (30 → 31 : LE BALANCIER, code coop 31)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 4 / 5 / 4 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 4, LA MACHINE-MONDE 5, LA PORTE DE CUIVRE 4)'],
  ['BOSS', '101 (70 + 31)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '31/31 (30/30 → 31/31)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 cercle pour LA SECOUSSE, 1 cercle pour LE MUET, 1 cercle ou 7 cercles puis 1 anneau doré en récupération pour LE BALANCIER)'],
  ['SURVIE', 'vague 12 pour LA SECOUSSE et LE MUET (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VERSION', '1.82.0 — 2026-12-29'],
];

export const V182_VERDICT = {
  intro:
    'La v1.82.0 ajoute deux espèces (LA SECOUSSE, LE MUET ; 113 → 115), un 31e gardien de salle (LE BALANCIER, 6-04 LE CONVOYEUR CÉLESTE, chapitre 6 LA MACHINE-MONDE, 308 PV, soin +40 PV, code coop 31 ; musée 30/30 → 31/31), une 48e disposition de salle (LE CIRQUE, 4-03 LE LAC NOIR et 6-08 LA DYNAMO) et une passe visuelle (modèles voxel de LA SECOUSSE, du MUET et du BALANCIER, télégraphes au sol, décor du CIRQUE et de la salle du BALANCIER). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 1-07, 3-07, 5-03, 3-03, 4-09 et 7-02 change de type au profit des deux nouvelles espèces, 4-03 et 6-08 passent à LE CIRQUE (4-03 quitte PUITS, 6-08 quitte CONDUITES, qui restent utilisées ailleurs), 6-04 gagne un gardien de salle, la coop reçoit les télégraphes des deux espèces et du gardien par le champ tg, le compteur de tirs shotSeq par le champ f du message « in » et la variante 31, et un pool visuel balancierVis est créé. Compteurs : 115 espèces, 48 dispositions, 70 niveaux, 31 gardiens (4/4/5/5/4/5/4), 101 boss (70 + 31), 57 crânes, musée 31/31. Version 1.82.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, player/player.ts, weapons/weapons.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 115) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 48 clés ; roomLayoutFor : 32 et 57 = LE CIRQUE), ROOM_BOSSES.length = 31, répartition par chapitre 4/4/5/5/4/5/4, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.82.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : les télégraphes tg, la variante 31 et le compteur de tirs de l’invité (champ f lu par l’hôte dans coopMateShotSeq) sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v182-a, v182-b et v182-c ont été ouvertes et regardées une par une avant rédaction des légendes. Le lot ne publie aucune mesure de trame pour la v1.82 : le tableau #render-perf-v182-table n’existe pas et aucun chiffre de trame v1.82 n’est avancé.',
  verdict:
    'VERDICT : LA SECOUSSE (114e espèce, 48 PV, 3,2 m/s, cercle paille 0xd8c05a de 3,0 m verrouillé, 0,9 s, 13 dégâts seulement si tu es au sol à moins de 0,6 m, l’air est sûr, 0,35 s / 0,85 s, recharge 2,8 à 3,6 s), LE MUET (115e espèce, 52 PV, 3,0 m/s, cercle bleu glacier 0x8ad0e0 de 2,9 m verrouillé, 0,95 s, 14 dégâts seulement si tu as tiré depuis l’armement, 0,35 s / 0,85 s, recharge 2,8 à 3,6 s), LE BALANCIER (31e gardien, 6-04 LE CONVOYEUR CÉLESTE, 308 PV, LE CONTRE-POIDS 0,9 s / 3,2 m / 15 dégâts puis LE BALAYAGE 1,0 s / 7 cercles de 1,7 m sur un arc de 4,6 m / 14 dégâts, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s, soin +40 PV, code coop 31) et LE CIRQUE (48e disposition, anneau de 6 blocs bas solides, 4-03 et 6-08) sont dans game-src du build 1.82.0. Ces faits sont lus dans le code et recomptés.',
};

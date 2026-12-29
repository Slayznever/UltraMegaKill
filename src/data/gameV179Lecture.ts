// Lecture v1.79 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE PÊNE, la 45e disposition LE RÂTELIER et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, engine/enemyModels.ts, engine/enemySprites.ts, game.ts, version.ts).

export interface V179Check {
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

export const V179_CHECKS: V179Check[] = [
  {
    id: 'siphon',
    num: '01',
    name: 'LE SIPHON — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '108e ESPÈCE · 44 PV (66 EN COOP À ×1,5)',
    where: '1-08 LE VENTRE (7) · 3-07 LE MARTEAU (26) · 6-04 LE CONVOYEUR CÉLESTE (53) · CHAPITRE 1 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type siphon, vague v1.79) · enemies.ts (aiSiphon, groundRings, tg du snapshot)',
    stats: '44 PV · 3,2 m/s · rayon 0,60 m · hauteur 2,05 m · headY 1,74 · headR 0,32 · couleur 0xe84a6a · cadavre 0x4a1626 · soin 22 · 540 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s (SIPHON_WINDUP) un cercle carmin 0xe84a6a à liseré sombre de rayon FIXE 2,8 m (SIPHON_R) centré sur le point verrouillé (lockX / lockZ, ta position au début de l’armement), doublé d’un anneau carmin de 1,1 m à ses propres pieds. À la fin des 0,95 s, si le joueur est dans le cercle (distance au centre ≤ 2,8 m, |Δy| < 2,6 m), il prend 10 dégâts non parables (SIPHON_DMG) ET LE SIPHON se soigne de 12 PV (SIPHON_HEAL), sans dépasser ses PV max ; hors du cercle, ni dégât ni soin. En coop, le coéquipier pris dans le cercle prend 10 dégâts et le siphon se soigne aussi (un seul soin par frappe placée). Frappe 0,35 s (SIPHON_STRIKE), récupération 0,85 s (SIPHON_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Sors du cercle de 2,8 m pendant les 0,95 s : le cercle est verrouillé sur ta position d’alors et ne bouge plus. Chaque frappe placée le soigne de 12 PV : ne le laisse pas te toucher, ou tue-le vite (44 PV). Il ne bouge pas pendant son armement (0,95 s) : c’est la fenêtre pour le tuer.',
    note:
      'Où le trouver : forcé en 1-08 LE VENTRE (7) à (p.x + 5,4 ; −8,5), 3-07 LE MARTEAU (26) à (p.x + 3,8 ; −8,5) et 6-04 LE CONVOYEUR CÉLESTE (53) à (p.x + 7,0 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-siphon.',
    source: 'game-src/src/game/enemyRoster.ts (siphon) ; enemies/enemies.ts (aiSiphon, groundRings, SIPHON_R, SIPHON_WINDUP, SIPHON_DMG, SIPHON_HEAL, SIPHON_STRIKE, SIPHON_RECOVER) ; level/level.ts (V179_FORCED_SIPHON) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'tison',
    num: '02',
    name: 'LE TISON — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '109e ESPÈCE · 52 PV (78 EN COOP À ×1,5)',
    where: '2-10 LE BUTIN (19) · 4-02 LES FOSSES (31) · 7-08 LA FORGE DES PORTES (67) · CHAPITRE 2 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type tison, vague v1.79) · enemies.ts (aiTison, groundRings, tg du snapshot)',
    stats: '52 PV · 3,1 m/s · rayon 0,64 m · hauteur 2,10 m · headY 1,74 · headR 0,34 · couleur 0xffb24a · cadavre 0x5a2a10 · soin 22 · 550 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 0,95 s (TISON_WINDUP) un cercle orange 0xffb24a à liseré sombre centré sur LUI-MÊME (pas sur ta position), dont le rayon s’ouvre de 2,2 m (TISON_R0) à 3,4 m (TISON_R). À la fin des 0,95 s, la couronne s’allume : le cercle de 3,4 m reste létal pendant 2,4 s (TISON_CHASE) et LE TISON marche vers le joueur à 4,6 m/s (TISON_SPEED) en la portant. La première fois qu’il touche une cible (distance ≤ 3,4 m, |Δy| < 2,6 m), elle prend 12 dégâts non parables (TISON_DMG) et la couronne s’éteint aussitôt ; s’il ne touche personne, elle s’éteint au bout des 2,4 s. Un seul coup par allumage. En coop, le coéquipier touché prend 12 dégâts et la couronne s’éteint de même (un seul coup, calculé par l’hôte). Récupération 0,9 s (TISON_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'À la fin des 0,95 s, sois à plus de 3,4 m de lui : la couronne s’allume sous ses pieds, pas sous les tiens. Ensuite il marche vers toi à 4,6 m/s avec le cercle : cours ou dash pour rester hors des 3,4 m pendant 2,4 s, ou laisse-le te toucher une fois (12 dégâts) : la couronne s’éteint aussitôt. Il ne bouge pas pendant l’armement (0,95 s) : c’est la fenêtre pour le tuer.',
    note:
      'Où le trouver : forcé en 2-10 LE BUTIN (19) à (p.x + 4,2 ; −8,5), 4-02 LES FOSSES (31) à (p.x − 3,2 ; −8,5) et 7-08 LA FORGE DES PORTES (67) à (p.x − 2,0 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-tison.',
    source: 'game-src/src/game/enemyRoster.ts (tison) ; enemies/enemies.ts (aiTison, groundRings, TISON_R, TISON_R0, TISON_WINDUP, TISON_CHASE, TISON_SPEED, TISON_DMG, TISON_RECOVER) ; level/level.ts (V179_FORCED_TISON) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'pene',
    num: '03',
    name: 'LE PÊNE — 28e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '315 PV (473 EN COOP À ×1,5) · CODE COOP 28',
    where: '7-05 LA SALLE DES SERRURES (niveau 64) · CHAPITRE 7 LA PORTE DE CUIVRE · HERSE zDoor = −0,34 × longueur = −10,88 · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id pene) · enemies.ts (aiSallePene, groundRings, roomBossVariantCode, peneVis) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '315 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × 32 = −10,88 en 7-05, longueur 32) et LE PÊNE surgit à (x ; zDoor + 5 m) = (5400 ; −5,88). DEUX TEMPS REVERROUILLÉS. LE VERROU — armement 1,0 s (PENE_WINDUP), un cercle vert-de-gris 0x4affd0 à liseré sombre de rayon FIXE 3,0 m (PENE_R) centré sur ta position verrouillée au début de l’armement (lockX / lockZ) ; à la fin, 14 dégâts non parables (PENE_DMG) si tu es dedans (distance au centre ≤ 3,0 m, |Δy| < 2,6 m). Puis LE CONTRE-VERROU — dès que la frappe de LE VERROU tombe (frappe 0,35 s, PENE_STRIKE), il reverrouille un cercle vert-de-gris 0x4affd0 de 2,8 m (PENE_R2) centré sur ta position À CET INSTANT (nouveau lockX / lockZ), armement 0,9 s (PENE_WINDUP2) ; à la fin, 15 dégâts non parables (PENE_DMG2) si tu es dedans (distance au centre ≤ 2,8 m, |Δy| < 2,6 m). Ensuite il s’ouvre 1,4 s (PENE_RECOVER : dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,5 à 2,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Pour LE VERROU, sors du cercle de 3,0 m avant la fin des 1,0 s ; mais ne t’arrête pas : LE CONTRE-VERROU se verrouille là où tu te tiens quand la première frappe tombe (cercle de 2,8 m, 0,9 s, 15 dégâts). Continue de bouger pendant les 0,9 s du second armement. Pendant la récupération de 1,4 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 7-05 LA SALLE DES SERRURES (niveau 64), chapitre 7 LA PORTE DE CUIVRE. LA PORTE DE CUIVRE passe de trois à quatre gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-05 LE PÊNE, 7-06 LE LIEN) ; les sept chapitres comptent 4/4/4/4/4/4/4 = 28 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-pene ; fiche dans la page des gardiens : #gardien-pene.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, pene) ; enemies/enemies.ts (aiSallePene, groundRings, PENE_R, PENE_WINDUP, PENE_DMG, PENE_R2, PENE_WINDUP2, PENE_DMG2, PENE_STRIKE, PENE_RECOVER) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'ratelier',
    num: '04',
    name: 'LE RÂTELIER — 45e DISPOSITION DE SALLE',
    badge: '7 POTEAUX SOLIDES EN DEUX RANGÉES DÉCALÉES · 3-09 ET 7-06',
    where: '3-09 LA CHEMINÉE (28, LA FOURNAISE, w = 10, l = 28) · 7-06 LES GOULOTTES (65, LA PORTE DE CUIVRE, w = 10, l = 32)',
    role: 'level/level.ts (RoomLayout ratelier, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV179Layout)',
    stats: '7 poteaux solides · 0,5 × 0,5 × 2,4 m · rangée A : z = −0,46 l, dx −3,3 / −1,1 / +1,1 / +3,3 m · rangée B : z = −0,64 l, dx −2,2 / 0 / +2,2 m · passages de 1,7 m · 1,2 m au moins le long des murs (w = 10)',
    does:
      'Sept poteaux de pierre fins SOLIDES (0,5 m de côté, 2,4 m de haut, base y = 0) sont dressés en deux rangées décalées derrière la herse. Rangée A : quatre poteaux à z = −0,46 l, à x − 3,3, − 1,1, + 1,1 et + 3,3 m ; rangée B : trois poteaux à z = −0,64 l, à x − 2,2, 0 et + 2,2 m. Passages de 1,7 m entre deux poteaux d’une rangée et 1,2 m au moins le long des murs. En 3-09 LA CHEMINÉE (28, x 2040, w = 10, l = 28, h = 9) : herse zDoor = −9,52, rangée A à z = −12,88 (3,36 m derrière la herse), rangée B à z = −17,92. En 7-06 LES GOULOTTES (65, x 5472, w = 10, l = 32, h = 10) : herse zDoor = −10,88, rangée A à z = −14,72 (3,84 m derrière la herse), rangée B à z = −20,48. Le sas d’entrée (z de 0 à −7 m) et l’arène du gardien de salle (z de −0,34 l à 0 : 3-09 LE VEILLEUR, 7-06 LE LIEN) restent libres. Décor non solide (dressV179Layout) : chapeau de cuivre 0xe08a4a de 0,56 × 0,07 × 0,56 m à y 2,44 et halo vert-de-gris 0x4affd0 (1,3 × 1,3, 0,14) à 2,62 sur chacun des sept poteaux, deux lisses non solides de 7,3 m (rangée A) et 5,1 m (rangée B) — acier à y 0,52, cuivre à y 1,7, vert-de-gris à y 0,98 —, arche d’acier à liseré cuivre à z = −0,55 l, brume vert-de-gris et deux lampes à arc.',
    counter:
      'On passe entre les poteaux : 1,7 m de passage entre deux poteaux d’une rangée, en alternant les rangées décalées (A puis B) ou en contournant par les flancs (1,2 m au moins le long des murs). Les sept poteaux sont solides : on ne les traverse pas et on ne saute pas par-dessus (2,4 m de haut). Le sas d’entrée et l’arène du gardien restent libres.',
    note:
      'Où la trouver : 3-09 LA CHEMINÉE (28) et 7-06 LES GOULOTTES (65) seulement ; aucun autre niveau ne l’utilise. Les deux niveaux ont un gardien de salle (3-09 LE VEILLEUR, 7-06 LE LIEN) dont l’arène reste libre. 3-09 quitte LIGNE DES FORGES (plus aucun niveau ne la tire) et 7-06 quitte PASSAGES DE CUIVRE ; 6-06 LE CARILLON (55, salle de trame) garde son décor et son tirage.',
    source: 'game-src/src/game/level/level.ts (RoomLayout ratelier, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 28 et 65, layoutBlocks, dressV179Layout) ; src/data/gameLayouts.ts (LE RÂTELIER, 3-09 et 7-06).',
  },
];

export const V179_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '109 (107 → 109 : LE SIPHON, LE TISON)'],
  ['DISPOSITIONS', '45 (44 → 45 : LE RÂTELIER)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '28 (27 → 28 : LE PÊNE, code coop 28)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 4 / 4 / 4 / 4 / 4 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 4, L’ABÎME 4, LE PANTHÉON 4, LA MACHINE-MONDE 4, LA PORTE DE CUIVRE 4)'],
  ['BOSS', '98 (70 + 28)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '28/28 (27/27 → 28/28)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 2 cercles pour LE SIPHON, 1 cercle pour LE TISON, 1 cercle pour LE PÊNE et 1 anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour LE SIPHON et LE TISON (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VERSION', '1.79.0 — 2026-12-29'],
];

export const V179_VERDICT = {
  intro:
    'La v1.79.0 ajoute deux espèces (LE SIPHON, LE TISON ; 107 → 109), un 28e gardien de salle (LE PÊNE, 7-05 LA SALLE DES SERRURES, LA PORTE DE CUIVRE, 315 PV, soin +40 PV, code coop 28 ; musée 27/27 → 28/28), une 45e disposition de salle (LE RÂTELIER, 3-09 LA CHEMINÉE et 7-06 LES GOULOTTES) et une passe visuelle (modèles voxel de 27 voxels pour LE SIPHON, LE TISON et LE PÊNE, télégraphes au sol, décor de la salle du PÊNE et du RÂTELIER). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 1-08, 3-07, 6-04, 2-10, 4-02 et 7-08 change de type au profit des deux nouvelles espèces, 3-09 et 7-06 passent à LE RÂTELIER (3-09 quitte LIGNE DES FORGES, qui n’est plus tirée par aucun niveau, et 7-06 quitte PASSAGES DE CUIVRE), 7-05 gagne un gardien de salle, et la coop reçoit les télégraphes des deux espèces et du gardien par le champ tg du snapshot. Compteurs : 109 espèces, 45 dispositions, 70 niveaux, 28 gardiens (4/4/4/4/4/4/4), 98 boss (70 + 28), 57 crânes, musée 28/28. Version 1.79.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 109) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 45 clés ; roomLayoutFor : 29 et 65 = LE RÂTELIER), ROOM_BOSSES.length = 28, répartition par chapitre 4/4/4/4/4/4/4, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.79.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : les télégraphes tg (2 cercles pour LE SIPHON, 1 pour LE TISON, 1 cercle ou 1 anneau doré pour LE PÊNE) et la variante 28 sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v179-a (4-02 LES FOSSES), v179-b (7-05 LA SALLE DES SERRURES) et v179-c (7-06 LES GOULOTTES) ont été ouvertes et regardées une par une avant rédaction des légendes. Le lot ne publie aucune mesure de trame 6-06 pour la v1.79 : la salle 6-06 LE CARILLON n’est pas touchée, et le tableau #render-perf-v179-table ne reprend que les séries déjà publiées (v1.73, v1.77, v1.78), sans chiffre v1.79.',
  verdict:
    'VERDICT : LE SIPHON (cercle carmin 0xe84a6a de rayon fixe 2,8 m centré sur le point verrouillé et anneau de 1,1 m à ses pieds, 0,95 s, 10 dégâts et 12 PV rendus plafonnés à ses PV max, 0,35 s / 0,85 s, recharge 2,8 à 3,6 s), LE TISON (cercle orange 0xffb24a centré sur lui, ouvert de 2,2 à 3,4 m pendant 0,95 s, puis couronne létale 2,4 s à 4,6 m/s, 12 dégâts au premier contact, un seul coup par allumage, 0,9 s de récupération), LE PÊNE (28e gardien, 7-05 LA SALLE DES SERRURES, 315 PV, LE VERROU 1,0 s / 3,0 m / 14 dégâts puis LE CONTRE-VERROU 0,9 s / 2,8 m / 15 dégâts, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s, soin +40 PV, code coop 28) et LE RÂTELIER (45e disposition, sept poteaux solides de 0,5 × 0,5 × 2,4 m en deux rangées décalées, 3-09 et 7-06) sont dans game-src du build 1.79.0. Ces faits sont lus dans le code et recomptés.',
};

// Lecture v1.81 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE GOUFFRE, la 47e disposition LE RÉDUIT et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, engine/enemyModels.ts, engine/enemySprites.ts, engine/renderData.ts, game.ts, version.ts).

export interface V181Check {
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

export const V181_CHECKS: V181Check[] = [
  {
    id: 'seve',
    num: '01',
    name: 'LA SÈVE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '112e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '1-05 LE DÉTROIT (4) · 2-02 SALLE DES COMPTES (11) · 5-06 LA COURONNE (45) · CHAPITRE 1 PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type seve, vague v1.81) · enemies.ts (aiSeve, seveHasTarget, groundRings, tg du snapshot)',
    stats: '46 PV · 3,3 m/s · rayon 0,62 m · hauteur 2,02 m · headY 1,72 · headR 0,32 · couleur 0x6ae05a · cadavre 0x285a20 · soin 21 · 540 points · garde 7 à 12 m, fuit sous 7 m',
    does:
      'Elle ne frappe pas. Elle garde 7 à 12 m à vue (3,3 m/s) et fuit à moins de 7 m. Dès qu’un autre ennemi vivant dans les 8,0 m (SEVE_RADIUS, |Δy| < 2,5 m, hors gardien de salle, boss, cible et sentinelle) a perdu des PV, elle s’arrête et télégraphie 0,85 s (SEVE_WINDUP) un anneau vert 0x6ae05a qui s’ouvre de 1,0 m à 8,0 m autour d’elle. À la fin des 0,85 s, chaque autre ennemi vivant dans les 8,0 m (|Δy| < 2,5 m) récupère 10 PV (SEVE_HEAL), sans dépasser ses PV max ; elle-même ne se soigne jamais. Chaque allié soigné reçoit un anneau vert de 1,2 m à ses pieds et des étincelles vertes. Frappe 0,35 s (SEVE_STRIKE), récupération 0,7 s (SEVE_RECOVER), recharge 4,0 à 5,0 s.',
    counter:
      'Tuez-la d’abord : 46 PV, elle ne rend jamais de dégât et ne se soigne pas elle-même. Sortez de la portée de 8,0 m de ses alliés blessés ou tuez-les avant la fin des 0,85 s. Pendant son armement (0,85 s) elle ne bouge pas : c’est la fenêtre. Après sa frappe, 0,7 s de récupération puis 4,0 à 5,0 s de recharge.',
    note:
      'Où la trouver : forcée en 1-05 LE DÉTROIT (4) à (p.x + 4,6 ; −8,5), 2-02 SALLE DES COMPTES (11) à (p.x + 6,8 ; −8,5) et 5-06 LA COURONNE (45) à (p.x − 7,2 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-seve.',
    source: 'game-src/src/game/enemyRoster.ts (seve) ; enemies/enemies.ts (aiSeve, seveHasTarget, groundRings, SEVE_RADIUS, SEVE_HEAL, SEVE_WINDUP, SEVE_STRIKE, SEVE_RECOVER) ; level/level.ts (V181_FORCED_SEVE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'etoupe',
    num: '02',
    name: 'L’ÉTOUPE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '113e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '2-04 LE GRAND LIVRE (13) · 3-03 LE CREUSET (22) · 5-07 LE TRÔNE VIDE (46) · CHAPITRE 2 PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type etoupe, vague v1.81) · enemies.ts (aiEtoupe, updateEtoupe, groundRings, champ gj, tg du snapshot) · player/player.ts (jamT, applyJam) · weapons/weapons.ts (garde dans tryFire)',
    stats: '50 PV · 3,1 m/s · rayon 0,60 m · hauteur 2,05 m · headY 1,78 · headR 0,32 · couleur 0xc0a0e0 · cadavre 0x4a3c5a · soin 22 · 550 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 0,95 s (ETOUPE_WINDUP) un cercle lilas 0xc0a0e0 à liseré sombre de rayon FIXE 2,8 m (ETOUPE_R) centré sur le point verrouillé (lockX / lockZ, ta position au début de l’armement). À la fin des 0,95 s, si tu es dans le cercle (distance au centre ≤ 2,8 m, |Δy| < 2,6 m), elle ne blesse pas : elle enraye tes armes à feu et le LANCE-CUIVRE 3,0 s (ETOUPE_JAM, player.applyJam) — la tentative de tir est refusée, toast « ARME ENRAYÉE — 3,0 s · LE POING RESTE ». Le poing, le fouet et les déplacements restent intacts. En coop, le coéquipier pris dans le cercle est enrayé de même (e.gJamT envoyé à l’invité par le champ gj). Frappe 0,35 s (ETOUPE_STRIKE), récupération 0,85 s (ETOUPE_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Sors du cercle de 2,8 m pendant les 0,95 s : le cercle est verrouillé sur ta position d’alors et ne bouge plus. Si tu es enrayé, 3,0 s sans armes à feu ni LANCE-CUIVRE : passe au poing ou au fouet, ou recule en attendant la fin. Elle ne bouge pas pendant son armement (0,95 s) : c’est la fenêtre pour la tuer (50 PV).',
    note:
      'Où la trouver : forcée en 2-04 LE GRAND LIVRE (13) à (p.x − 4,8 ; −8,5), 3-03 LE CREUSET (22) à (p.x − 6,4 ; −8,5) et 5-07 LE TRÔNE VIDE (46) à (p.x − 7,6 ; −8,5) : un emplacement existant du niveau change de type. Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-etoupe.',
    source: 'game-src/src/game/enemyRoster.ts (etoupe) ; enemies/enemies.ts (aiEtoupe, updateEtoupe, groundRings, ETOUPE_R, ETOUPE_WINDUP, ETOUPE_JAM, ETOUPE_STRIKE, ETOUPE_RECOVER) ; player/player.ts (jamT, applyJam) ; weapons/weapons.ts (tryFire) ; level/level.ts (V181_FORCED_ETOUPE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'gouffre',
    num: '03',
    name: 'LE GOUFFRE — 30e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '305 PV (458 EN COOP À ×1,5) · CODE COOP 30',
    where: '4-06 SANS FOND (niveau 35) · CHAPITRE 4 L’ABÎME · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id gouffre) · enemies.ts (aiSalleGouffre, gouffreRives, groundRings, roomBossVariantCode, gouffreVis) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '305 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE GOUFFRE surgit à (x ; zDoor + 5 m). Il garde 8 à 13 m et alterne deux attaques télégraphiées. LES RIVES — armement 1,0 s (GOUFFRE_RIVES_WINDUP) : deux bandes bleu nuit 0x6a9aff de 3,0 m de large (GOUFFRE_EDGE) le long des deux murs latéraux, marquées par quatre cercles de 1,8 m par côté (gouffreRives) ; à la fin, 14 dégâts non parables (GOUFFRE_RIVES_DMG) si tu es à 3,0 m ou moins d’un mur latéral (|x − x_gardien| ≥ demi-largeur − 3,0 m, |Δy| < 2,6 m) ; le centre de la salle est sûr. LE FOND — armement 0,9 s (GOUFFRE_FOND_WINDUP) : un cercle bleu nuit 0x6a9aff de rayon FIXE 3,2 m (GOUFFRE_FOND_R) centré sur le point verrouillé (lockX / lockZ) ; à la fin, 15 dégâts non parables (GOUFFRE_FOND_DMG) si tu es dedans (|Δy| < 2,6 m). Frappe 0,35 s (GOUFFRE_STRIKE). Ensuite il s’ouvre 1,4 s (GOUFFRE_RECOVER : dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,5 à 2,0 s.',
    counter:
      'Pour LES RIVES, tiens le centre de la salle (à plus de 3,0 m des deux murs latéraux) pendant la seconde d’armement. Pour LE FOND, sors du cercle de 3,2 m avant la fin des 0,9 s : il est verrouillé sur ta position au début de l’armement et ne bouge plus. Pendant la récupération de 1,4 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 4-06 SANS FOND (niveau 35), chapitre 4 L’ABÎME (indice 3). L’ABÎME passe de quatre à cinq gardiens (4-04 LE SONNEUR, 4-05 LE BRISEUR, 4-06 LE GOUFFRE, 4-07 LE NOYEUR, 4-08 L’ŒIL DE LA FAILLE) ; les sept chapitres comptent 4/4/5/5/4/4/4 = 30 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-gouffre ; fiche dans la page des gardiens : #gardien-gouffre.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, gouffre) ; enemies/enemies.ts (aiSalleGouffre, gouffreRives, groundRings, GOUFFRE_EDGE, GOUFFRE_RIVES_WINDUP, GOUFFRE_RIVES_DMG, GOUFFRE_FOND_R, GOUFFRE_FOND_WINDUP, GOUFFRE_FOND_DMG, GOUFFRE_STRIKE, GOUFFRE_RECOVER) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'reduit',
    num: '04',
    name: 'LE RÉDUIT — 47e DISPOSITION DE SALLE',
    badge: 'ENCEINTE SOLIDE EN U · 4 BLOCS · 3-07 ET 7-09',
    where: '3-07 LE MARTEAU (26, LA FOURNAISE, l = 28) · 7-09 LE GRAND PASSAGE (68, LA PORTE DE CUIVRE, l = 30)',
    role: 'level/level.ts (RoomLayout reduit, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV181Layout)',
    stats: '4 blocs solides · 2 murs latéraux 0,8 × 2,4 × 4,0 m à x ± 2,4 m (z = −0,62 l) · mur du fond 5,6 × 2,4 × 0,8 m à z = −0,62 l − 2,4 · banc 1,4 × 0,95 × 1,4 m à (x ; −0,62 l + 0,2) · ouverture 4,0 m · passages 1,3 m',
    does:
      'Une enceinte solide en U ouverte vers l’entrée : deux murs latéraux de 0,8 m d’épaisseur, 4,0 m de long et 2,4 m de haut à x ± 2,4 m (z = −0,62 l), un mur de fond de 5,6 m sur 0,8 m et 2,4 m de haut à z = −0,62 l − 2,4, et un banc bas de 1,4 m de côté et 0,95 m de haut au centre de la cour (x ; z = −0,62 l + 0,2). L’ouverture entre les deux murs latéraux fait 4,0 m ; on contourne le banc par 1,3 m de chaque côté. En 3-07 LE MARTEAU (26, l = 28) : enceinte à z = −17,36, mur du fond à −19,76, banc à −17,16. En 7-09 LE GRAND PASSAGE (68, l = 30) : enceinte à z = −18,6, mur du fond à −21,0, banc à −18,4. Le sas d’entrée (z de 0 à −7 m) et l’arène du gardien de salle (z de −0,34 l à 0) restent libres. Décor non solide (dressV181Layout) : liserés de cuivre 0xe08a4a sur les crêtes des trois murs et le banc, halos bleu nuit 0x6a9aff aux angles et sur le banc, arche d’acier à liseré cuivre, brume bleu nuit et deux lampes à arc.',
    counter:
      'On entre par l’ouverture de 4,0 m face à la herse, puis on passe à gauche ou à droite du banc (1,3 m) ou par-dessus (0,95 m, saut ou dash). Les trois murs et le banc sont solides (2,4 m de haut) : on ne les traverse pas. Le sas d’entrée et l’arène du gardien restent libres.',
    note:
      'Où la trouver : 3-07 LE MARTEAU (26) et 7-09 LE GRAND PASSAGE (68) seulement ; aucun autre niveau ne l’utilise. Les deux niveaux ont un gardien de salle (3-07 LE FONDEUR, 7-09 L’ŒIL DE SALLE) dont l’arène reste libre. 3-07 quitte REMPARTS (partagée avec 1-07) et 7-09 quitte PONT DE CUIVRE (plus aucun niveau ne tire pont) ; 6-06 LE CARILLON (55, salle de trame) reste intacte.',
    source: 'game-src/src/game/level/level.ts (RoomLayout reduit, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 26 et 68, layoutBlocks, dressV181Layout) ; src/data/gameLayouts.ts (LE RÉDUIT, 3-07 et 7-09).',
  },
];

export const V181_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '113 (111 → 113 : LA SÈVE, L’ÉTOUPE)'],
  ['DISPOSITIONS', '47 (46 → 47 : LE RÉDUIT)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '30 (29 → 30 : LE GOUFFRE, code coop 30)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 4 / 4 / 4 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 4, LA MACHINE-MONDE 4, LA PORTE DE CUIVRE 4)'],
  ['BOSS', '100 (70 + 30)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '30/30 (29/29 → 30/30)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 anneau pour LA SÈVE, 1 cercle pour L’ÉTOUPE, 8 cercles pour LES RIVES ou 1 pour LE FOND et 1 anneau doré en récupération pour LE GOUFFRE)'],
  ['SURVIE', 'vague 12 pour LA SÈVE et L’ÉTOUPE (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VERSION', '1.81.0 — 2026-12-29'],
];

export const V181_VERDICT = {
  intro:
    'La v1.81.0 ajoute deux espèces (LA SÈVE, L’ÉTOUPE ; 111 → 113), un 30e gardien de salle (LE GOUFFRE, 4-06 SANS FOND, chapitre 4 L’ABÎME, 305 PV, soin +40 PV, code coop 30 ; musée 29/29 → 30/30), une 47e disposition de salle (LE RÉDUIT, 3-07 LE MARTEAU et 7-09 LE GRAND PASSAGE) et une passe visuelle (modèles voxel de LA SÈVE, de L’ÉTOUPE et du GOUFFRE, télégraphes au sol, décor du RÉDUIT et de la salle du GOUFFRE, ambiance abime plus contrastée). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 1-05, 2-02, 5-06, 2-04, 3-03 et 5-07 change de type au profit des deux nouvelles espèces, 3-07 et 7-09 passent à LE RÉDUIT (3-07 quitte REMPARTS, 7-09 quitte PONT DE CUIVRE, qui n’est plus tirée par aucun niveau), 4-06 gagne un gardien de salle, et la coop reçoit les télégraphes des deux espèces et du gardien par le champ tg du snapshot, plus l’enrayement par le champ gj. Compteurs : 113 espèces, 47 dispositions, 70 niveaux, 30 gardiens (4/4/5/5/4/4/4), 100 boss (70 + 30), 57 crânes, musée 30/30. Version 1.81.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, engine/renderData.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 113) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 47 clés ; roomLayoutFor : 26 et 68 = LE RÉDUIT), ROOM_BOSSES.length = 30, répartition par chapitre 4/4/5/5/4/4/4, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.81.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : les télégraphes tg, le champ gj, la variante 30 et l’enrayement de l’invité sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v181-a, v181-b et v181-c ont été ouvertes et regardées une par une avant rédaction des légendes. Le lot ne publie aucune mesure de trame 6-06 pour la v1.81 : la salle 6-06 LE CARILLON n’est pas touchée, et le tableau #render-perf-v181-table ne reprend que les séries déjà publiées (v1.73, v1.77, v1.78), sans chiffre v1.81.',
  verdict:
    'VERDICT : LA SÈVE (112e espèce, 46 PV, anneau vert 0x6ae05a ouvert de 1,0 à 8,0 m pendant 0,85 s, +10 PV à chaque allié vivant dans 8,0 m sans dépasser ses PV max, elle ne frappe pas, 0,35 s / 0,7 s, recharge 4,0 à 5,0 s), L’ÉTOUPE (113e espèce, 50 PV, cercle lilas 0xc0a0e0 de rayon fixe 2,8 m verrouillé sur ta position, 0,95 s, enraye les armes à feu et le LANCE-CUIVRE 3,0 s sans dégât, le poing et le fouet restent, 0,35 s / 0,85 s, recharge 2,8 à 3,6 s), LE GOUFFRE (30e gardien, 4-06 SANS FOND, 305 PV, LES RIVES 1,0 s / bandes de 3,0 m le long des murs / 14 dégâts puis LE FOND 0,9 s / 3,2 m / 15 dégâts, récupération 1,4 s à ×1,5, recharge 1,5 à 2,0 s, soin +40 PV, code coop 30) et LE RÉDUIT (47e disposition, enceinte en U de 4 blocs solides, 3-07 et 7-09) sont dans game-src du build 1.81.0. Ces faits sont lus dans le code et recomptés.',
};

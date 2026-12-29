// Lecture v1.85 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE NOYAU, la 51e disposition LE CARREFOUR et la passe de lisibilité des salles sombres.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts).

export interface V185Check {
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

export const V185_CHECKS: V185Check[] = [
  {
    id: 'rancune',
    num: '01',
    name: 'LA RANCUNE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '122e ESPÈCE · 47 PV (71 EN COOP À ×1,5)',
    where: '5-03 LE CHŒUR DE MARBRE (42) · 6-10 LE CŒUR DE LA MACHINE (59) · 7-02 LES PASSAGES (61) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type rancune, vague v1.85) · enemies.ts (aiRancune, groundRings, drapeau v185Hit posé dans takeDamage, tg du snapshot)',
    stats: '47 PV · 3,1 m/s · rayon 0,64 m · hauteur 2,04 m · headY 1,76 · headR 0,32 · couleur 0xff4a7a · cadavre 0x4a1828 · soin 21 · 555 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,0 s (RANCUNE_WINDUP) un cercle rose 0xff4a7a à liseré sombre de rayon FIXE 3,0 m (RANCUNE_R) centré sur ta position au début de l’armement (lockX / lockZ) ; le cercle ne bouge plus. À la fin des 1,0 s, elle ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que tu l’as BLESSÉE pendant l’armement (drapeau v185Hit, posé dans takeDamage dès qu’elle reçoit un coup, tous types de coups confondus, coéquipier compris) : 13 dégâts non parables (RANCUNE_DMG). Ne pas la toucher : aucun dégât, même dans le cercle (vapeur seule, son « slam » plus bas). En coop, le coéquipier est frappé selon la même règle. À la frappe armée : anneau rose de 3,0 m au point verrouillé, vapeur, étincelles roses, son « slam ». Frappe 0,35 s (RANCUNE_STRIKE), récupération 0,9 s (RANCUNE_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Ne la touche pas pendant les 1,0 s de l’armement : un seul coup reçu arme le cercle, et les 13 dégâts partent si tu es dedans. Tu peux aussi sortir du cercle de 3,0 m : il est verrouillé sur ta position d’alors. Elle ne bouge pas pendant son armement : c’est la fenêtre pour tourner autour sans tirer, puis la tuer après la frappe (47 PV).',
    note:
      'Où la trouver : forcée en 5-03 LE CHŒUR DE MARBRE (42) à (p.x + 1,8 ; −8,5), 6-10 LE CŒUR DE LA MACHINE (59) à (p.x + 1,8 ; −8,5) et 7-02 LES PASSAGES (61) à (p.x + 1,8 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-rancune.',
    source: 'game-src/src/game/enemyRoster.ts (rancune) ; enemies/enemies.ts (aiRancune, groundRings, RANCUNE_R, RANCUNE_WINDUP, RANCUNE_DMG, RANCUNE_STRIKE, RANCUNE_RECOVER, v185Hit) ; level/level.ts (V185_FORCED_RANCUNE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'dime',
    num: '02',
    name: 'LA DÎME — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '123e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '5-02 LES COLONNES (41) · 6-04 LE CONVOYEUR CÉLESTE (53) · 7-07 LE LABYRINTHE D’ÉTAIN (66) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type dime, vague v1.85) · enemies.ts (aiDime, groundRings, gHeal0 mémorisé à l’armement, tg du snapshot)',
    stats: '46 PV · 3,0 m/s · rayon 0,62 m · hauteur 2,02 m · headY 1,74 · headR 0,32 · couleur 0xffe066 · cadavre 0x4a3c14 · soin 20 · 550 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,05 s (DIME_WINDUP) un cercle or pâle 0xffe066 à liseré sombre de rayon FIXE 3,2 m (DIME_R) centré sur ta position au début de l’armement (lockX / lockZ) ; le cercle ne bouge plus et tes PV d’alors sont mémorisés (gHeal0). À la fin des 1,05 s, elle ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m) ET que tes PV ont AUGMENTÉ depuis le début de l’armement (health > gHeal0 : soin, gorgée de sang, élimination, checkpoint) : 15 dégâts non parables (DIME_DMG). Sans gain de PV pendant l’armement : aucun dégât, même dans le cercle (vapeur seule). En coop, la condition est lue sur les PV du joueur de l’hôte ; le coéquipier dans le cercle est frappé quand elle est remplie. À la frappe armée : anneau or pâle de 3,2 m au point verrouillé, vapeur, étincelles dorées, son « slam ». Frappe 0,35 s (DIME_STRIKE), récupération 0,9 s (DIME_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Ne regagne pas de PV pendant les 1,05 s : un soin, une gorgée de sang ou une élimination qui te rend des PV arme le cercle, et les 15 dégâts partent si tu es dedans. Tu peux aussi sortir du cercle de 3,2 m : il est verrouillé sur ta position d’alors. Elle ne bouge pas pendant son armement : c’est la fenêtre pour la tuer (46 PV).',
    note:
      'Où la trouver : forcée en 5-02 LES COLONNES (41) à (p.x − 1,9 ; −8,5), 6-04 LE CONVOYEUR CÉLESTE (53) à (p.x − 1,9 ; −8,5) et 7-07 LE LABYRINTHE D’ÉTAIN (66) à (p.x − 1,9 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-dime.',
    source: 'game-src/src/game/enemyRoster.ts (dime) ; enemies/enemies.ts (aiDime, groundRings, DIME_R, DIME_WINDUP, DIME_DMG, DIME_STRIKE, DIME_RECOVER, gHeal0) ; level/level.ts (V185_FORCED_DIME) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'cortege',
    num: '03',
    name: 'LE CORTÈGE — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '124e ESPÈCE · 49 PV (74 EN COOP À ×1,5)',
    where: '5-07 LE TRÔNE VIDE (46) · 6-08 LA DYNAMO (57) · 7-09 LE GRAND PASSAGE (68) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type cortege, vague v1.85) · enemies.ts (aiCortege, groundRings, CORTEGE_MATE, tg du snapshot)',
    stats: '49 PV · 2,9 m/s · rayon 0,66 m · hauteur 2,08 m · headY 1,78 · headR 0,32 · couleur 0x5ac8ff · cadavre 0x183848 · soin 21 · 560 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,05 s (CORTEGE_WINDUP) un cercle cyan 0x5ac8ff à liseré sombre de rayon FIXE 3,2 m (CORTEGE_R) centré sur ta position au début de l’armement (lockX / lockZ) ; le cercle ne bouge plus. À la fin des 1,05 s, il ne blesse que si tu es encore dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m) ET qu’un AUTRE ennemi ordinaire vivant (hors salle, boss, cible et sentinelle, |Δy| < 3,0 m) se trouve à 8,0 m ou moins de lui (CORTEGE_MATE) : 15 dégâts non parables (CORTEGE_DMG). Seul : aucun dégât, même dans le cercle (vapeur seule). En coop, le coéquipier est frappé selon la même règle. À la frappe armée : anneau cyan de 3,2 m au point verrouillé, vapeur, étincelles cyan, son « slam ». Frappe 0,35 s (CORTEGE_STRIKE), récupération 0,9 s (CORTEGE_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Tue d’abord les autres ennemis ordinaires à moins de 8,0 m de lui (ou éloigne-les) : seul, son cercle ne blesse plus. Tu peux aussi sortir du cercle de 3,2 m. Il ne bouge pas pendant son armement : c’est la fenêtre pour l’isoler puis le tuer (49 PV).',
    note:
      'Où le trouver : forcé en 5-07 LE TRÔNE VIDE (46) à (p.x + 8,9 ; −8,5), 6-08 LA DYNAMO (57) à (p.x + 8,9 ; −8,5) et 7-09 LE GRAND PASSAGE (68) à (p.x + 8,9 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-cortege.',
    source: 'game-src/src/game/enemyRoster.ts (cortege) ; enemies/enemies.ts (aiCortege, groundRings, CORTEGE_R, CORTEGE_WINDUP, CORTEGE_DMG, CORTEGE_MATE, CORTEGE_STRIKE, CORTEGE_RECOVER) ; level/level.ts (V185_FORCED_CORTEGE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'noyau',
    num: '04',
    name: 'LE NOYAU — 34e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '316 PV (474 EN COOP À ×1,5) · CODE COOP 34',
    where: '6-10 LE CŒUR DE LA MACHINE (niveau 59) · CHAPITRE 6 LA MACHINE-MONDE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id noyau, 34e entrée, 6e gardien du chapitre 6) · enemies.ts (aiSalleNoyau, noyauCross, groundRings, roomBossVariantCode 34, noyauVis) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '316 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 8 à 13 m à 0,5 × la vitesse de CFG.salle · sous-titre « Le cœur sous scellés »',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE NOYAU surgit à (x ; zDoor + 5 m). Il garde 8 à 13 m et orbite (attaque dès que sa recharge est finie et que tu es à moins de 26 m). COQUE FERMÉE : hors récupération, il est invulnérable et TOUS les coups ricochent (takeDamage). Deux attaques ALTERNÉES (champ nextAtk) : la première est LE COURT-CIRCUIT, la suivante LES DEUX PÔLES, puis on recommence. LE COURT-CIRCUIT : armement 1,0 s (NOYAU_CROSS_WINDUP) ; quatre disques orange 0xff7a3a à liseré sombre de rayon 1,8 m (NOYAU_CROSS_R), centrés à 3,6 m (NOYAU_CROSS_DIST) du point verrouillé (lockX / lockZ) : deux sur l’axe gardien → point verrouillé et deux sur sa perpendiculaire (une croix de quatre cercles autour de toi) ; à la fin, 14 dégâts non parables (NOYAU_CROSS_DMG) si tu es dans l’un des quatre cercles (|Δy| < 2,6 m) — le centre de la croix est sûr. LES DEUX PÔLES : armement 1,1 s (NOYAU_POLES_WINDUP) ; deux disques cyan 0x7ae0ff à liseré sombre de rayon 2,8 m (NOYAU_POLES_R), l’un centré sur ton point verrouillé et l’autre centré sur le gardien ; à la fin, 15 dégâts non parables (NOYAU_POLES_DMG) si tu es dans l’un des deux cercles (|Δy| < 2,6 m). En coop, le coéquipier est touché selon les mêmes cercles (calculé par l’hôte). Frappe 0,35 s (NOYAU_STRIKE). Ensuite la coque s’ouvre 1,6 s (NOYAU_RECOVER) : tous les coups portent, SANS multiplicateur, et un anneau doré 0xffe08a de 1,5 à 2,5 m s’affiche au sol — c’est la seule fenêtre de dégâts. Recharge 1,5 à 2,0 s. À la frappe : anneaux orange aux quatre centres ou anneaux cyan aux deux pôles, étincelles, son « slam ». À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'LE COURT-CIRCUIT : reste au milieu de la croix (le point verrouillé et son alentour immédiat sont sûrs) ou sors à plus de 5,4 m du point verrouillé. LES DEUX PÔLES : éloigne-toi de plus de 2,8 m du point verrouillé ET de plus de 2,8 m du gardien (il garde 8 à 13 m : recule ou contourne). Ne tire pas sur la coque fermée : les coups ricochent. Tire pendant les 1,6 s de récupération, quand l’anneau doré est au sol.',
    note:
      'Où le trouver : 6-10 LE CŒUR DE LA MACHINE (niveau 59), chapitre 6 LA MACHINE-MONDE (le champ chapter de bossData vaut 5, indice 0, donc chapitre affiché 6). LA MACHINE-MONDE passe de cinq à six gardiens (6-02 L’ÉQUERRE, 6-03 LE RÉGULATEUR, 6-04 LE BALANCIER, 6-07 LA FORGE, 6-09 LE CONTREPOIDS, 6-10 LE NOYAU ; niveaux 51, 52, 53, 56, 58 et 59) ; les sept chapitres comptent 4/4/5/5/5/6/5 = 34 gardiens de salle, et LE NOYAU est le 6e du chapitre 6. Fiche du gardien de salle : #sim-room-boss-noyau ; fiche dans la page des gardiens : #gardien-noyau.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, noyau) ; enemies/enemies.ts (aiSalleNoyau, noyauCross, groundRings, NOYAU_CROSS_R, NOYAU_CROSS_DIST, NOYAU_CROSS_WINDUP, NOYAU_CROSS_DMG, NOYAU_POLES_R, NOYAU_POLES_WINDUP, NOYAU_POLES_DMG, NOYAU_STRIKE, NOYAU_RECOVER, takeDamage coque fermée, noyauVis) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'carrefour',
    num: '05',
    name: 'LE CARREFOUR — 51e DISPOSITION DE SALLE',
    badge: 'QUATRE BLOCS BAS SOLIDES · DEUX RANGÉES DE DEUX · ALLÉE CENTRALE DE 3,0 m · 6-05 ET 7-07',
    where: '6-05 L’HORLOGE MÈRE (54, LE PANTHÉON... chapitre 6 LA MACHINE-MONDE) · 7-07 LE LABYRINTHE D’ÉTAIN (66, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout carrefour, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 54 et 66, layoutBlocks, dressV185Layout), levels.ts (ROOM_LAYOUT_COUNT = 51)',
    stats: '4 blocs bas de 1,1 m · x ± 2,9 m, sx 2,8 m → allée libre de 3,0 m (x − 1,5 à x + 1,5) · rangées à z = −0,52 l et z = −0,78 l · sz = min(3,8 ; 0,14 l) · liserés cyan 0x8ce8d0 (rangée avant) et cuivre 0xffb050 (rangée arrière)',
    does:
      'Quatre blocs SOLIDES bas de 1,1 m (sy 1,1), en deux rangées de deux de part et d’autre d’une allée centrale : x ± 2,9 m, largeur 2,8 m, rangée avant à z = −0,52 l, rangée arrière à z = −0,78 l, profondeur min(3,8 ; 0,14 l). L’allée centrale fait 3,0 m de large ; une allée transversale reste libre entre les deux rangées, et au moins 2,6 m séparent le bord avant de la herse et de l’arène du gardien. Décor non solide (dressV185Layout) : liserés de seuil cyan 0x8ce8d0 sur la rangée avant et cuivre 0xffb050 sur la rangée arrière, plots de laiton aux angles intérieurs, halos, brume basse dans l’allée transversale, deux arcs et une lampe — acier et kits existants, aucun shader neuf.',
    counter:
      'On passe par l’allée centrale libre de 3,0 m ou par l’allée transversale entre les deux rangées ; les blocs sont solides et font 1,1 m de haut. En 6-05, l’arène du gardien de salle reste libre devant la herse.',
    note:
      'Où la trouver : 6-05 L’HORLOGE MÈRE (54) et 7-07 LE LABYRINTHE D’ÉTAIN (66) seulement. 6-05 quitte TURBINES JUMELLES, qu’aucun niveau ne tire plus (0 niveau dans roomLayoutFor) ; 7-07 quitte LE CHAS, qui reste en 7-08 LA FORGE DES PORTES (67). La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-carrefour.',
    source: 'game-src/src/game/level/level.ts (RoomLayout carrefour, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 54 et 66, layoutBlocks, dressV185Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 51) ; src/data/gameLayouts.ts (LE CARREFOUR, 6-05 et 7-07 ; LE CHAS, 7-08).',
  },
  {
    id: 'lisibilite',
    num: '06',
    name: 'LA PASSE DE LISIBILITÉ — LAMPE LOCALE, SILHOUETTES ×1,22, TÉLÉGRAPHES À OPACITÉ 1',
    badge: 'AMBIANCES 8 À 11 · AUCUN CHANGEMENT DE GAMEPLAY',
    where: 'NUIT DE BRAISES ÉTOUFFÉES (8) · REFLUX DE CUIVRE (9) · SALLE DES VOLANTS (10) · SEUIL DE PATINE (11)',
    role: 'level/level.ts (pulseLamp, ambienceIndexForLevel) · engine/renderData.ts (ambienceIndexForLevel) · enemies/enemies.ts (TypeVisuals.setReadability, EnemyManager.setReadability, FAMILY_GLOW, updateSalleWarnings, veille) · game.ts (render)',
    stats: 'lampe locale : intensité 22, portée 24, au-dessus du passage central (−0,34 l) · teintes 0xffb070 / 0xffc890 / 0xa8e8e0 / 0xbfe0ff · contraste des silhouettes ×1,22 (corps et lueur) · télégraphes au sol : opacité 1, liseré 0x10140a (7 % plus large, 1 cm plus bas)',
    does:
      'Trois retouches de lisibilité dans les salles sombres des ambiances 8 à 11 (ambienceIndexForLevel(info.index) >= 8) : (1) une lampe locale de salle (pulseLamp) est ajoutée au-dessus du passage central, à −0,34 l, teintée selon l’ambiance (0xffb070 pour NUIT DE BRAISES ÉTOUFFÉES, 0xffc890 pour REFLUX DE CUIVRE, 0xa8e8e0 pour SALLE DES VOLANTS, 0xbfe0ff pour SEUIL DE PATINE), intensité 22, portée 24 ; (2) le contraste des silhouettes des ennemis ordinaires passe à ×1,22 sur le corps et la lueur dans ces mêmes salles (setReadability, appelé dans render de game.ts ; 1 partout ailleurs), et les espèces sans teinte de famille explicite reçoivent la leur depuis leur couleur de roster (CFG[type].color) ; (3) tous les télégraphes au sol passent à opacité 1 avec le même liseré sombre 0x10140a (updateSalleWarnings, const veille = true), pour tenir aussi sur les sols sombres.',
    counter:
      'Rien ne change pour le joueur : aucun décor n’est retiré, aucune collision n’est changée, aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond n’est touché. Les télégraphes au sol sont simplement plus lisibles dans les salles sombres.',
    note:
      'Où : les 27 niveaux des ambiances 8 à 11 — chapitre 3 (3-03, 3-04, 3-06, 3-08, 3-10) et chapitre 4 (4-03, 4-07, 4-10) en NUIT DE BRAISES ÉTOUFFÉES ; chapitre 6 (6-01 à 6-10 sauf 6-06) en SALLE DES VOLANTS ; chapitre 7 (7-01 à 7-10) en SEUIL DE PATINE. La salle de trame 6-06 LE CARILLON (niveau 55) reste en ambiance 5 CŒUR DE CUIVRE : ni lampe de lisibilité, ni ×1,22. Fiche : #design-v185.',
    source: 'game-src/src/game/level/level.ts (pulseLamp, ambienceIndexForLevel, fillV185) ; engine/renderData.ts (ambienceIndexForLevel, CHAPTER_AMBIENCE) ; enemies/enemies.ts (TypeVisuals.setReadability, EnemyManager.setReadability, FAMILY_GLOW, updateSalleWarnings, veille) ; game.ts (render, setReadability 1,22 ou 1).',
  },
];

export const V185_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '124 (121 → 124 : LA RANCUNE, LA DÎME, LE CORTÈGE)'],
  ['DISPOSITIONS', '51 (50 → 51 : LE CARREFOUR)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '34 (33 → 34 : LE NOYAU, code coop 34)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 5 / 6 / 5 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 6, LA PORTE DE CUIVRE 5) ; LE NOYAU est le 6e du chapitre 6'],
  ['BOSS', '104 (70 + 34)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '34/34 (33/33 → 34/34)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 cercle rose de 3,0 m pour LA RANCUNE, 1 cercle or pâle de 3,2 m pour LA DÎME, 1 cercle cyan de 3,2 m pour LE CORTÈGE, 4 cercles orange de 1,8 m ou 2 cercles cyan de 2,8 m pour LE NOYAU, puis anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour LA RANCUNE, LA DÎME et LE CORTÈGE (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['LISIBILITÉ', 'ambiances 8 à 11 : lampe locale (22, portée 24), silhouettes ×1,22, télégraphes au sol à opacité 1 avec liseré 0x10140a ; aucun changement de gameplay'],
  ['TRAME', 'aucune mesure de trame v1.85 ; dernier relevé réel : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.85'],
  ['VERSION', '1.85.0 — 2026-12-29'],
];

export const V185_VERDICT = {
  intro:
    'La v1.85.0 ajoute trois espèces (LA RANCUNE, LA DÎME, LE CORTÈGE ; 121 → 124), toutes à mécanique conditionnelle, un 34e gardien de salle (LE NOYAU, 6-10 LE CŒUR DE LA MACHINE, chapitre 6 LA MACHINE-MONDE, 316 PV, soin +40 PV, code coop 34 ; musée 33/33 → 34/34), une 51e disposition de salle (LE CARREFOUR, 6-05 L’HORLOGE MÈRE et 7-07 LE LABYRINTHE D’ÉTAIN ; LE CHAS ne sort plus qu’en 7-08) et une passe de lisibilité des salles sombres (ambiances 8 à 11 : lampe locale, silhouettes ×1,22, télégraphes au sol à opacité 1 avec liseré sombre), sans aucun changement de gameplay et sans décor retiré. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement libre de plus change de type en 5-03, 6-10, 7-02, 5-02, 6-04, 7-07, 5-07, 6-08 et 7-09, 6-05 et 7-07 passent à LE CARREFOUR (6-05 quitte TURBINES JUMELLES, qu’aucun niveau ne tire plus ; 7-07 quitte LE CHAS, qui reste en 7-08), 6-10 gagne un gardien de salle, la coop reçoit la variante 34 et les télégraphes des trois espèces et du gardien par le champ tg. La 6-06 LE CARILLON garde son décor et son tirage : elle reste en ambiance 5 et ne reçoit ni lampe de lisibilité ni ×1,22. Compteurs : 124 espèces, 51 dispositions, 70 niveaux, 34 gardiens (4/4/5/5/5/6/5), 104 boss (70 + 34), 57 crânes, musée 34/34. Version 1.85.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 124 ; LA RANCUNE, LA DÎME et LE CORTÈGE forcées en 5-03/6-10/7-02, 5-02/6-04/7-07 et 5-07/6-08/7-09 ; Survie vague 12) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 51 clés ; roomLayoutFor : 54 et 66 = LE CARREFOUR, 67 = LE CHAS), ROOM_BOSSES.length = 34 (répartition par chapitre 4/4/5/5/5/6/5), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.85.0. La famille de chaque espèce est relue dans enemyRoster.ts et enemies.ts : LA RANCUNE, LA DÎME et LE CORTÈGE sont tous trois en dégâts conditionnels (#familles : 124 espèces, conditionnel 22).',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : la variante 34 et les télégraphes tg sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v185-a, v185-b et v185-c ont été ouvertes et regardées une par une avant rédaction des légendes. Le lot ne publie aucune mesure de trame pour la v1.85 : le tableau #render-perf-v185-table n’existe pas et aucun chiffre de trame v1.85 n’est avancé ; il n’existe aucun relevé v1.81, v1.82, v1.83, v1.84 ni v1.85. Le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro).',
  verdict:
    'VERDICT : LA RANCUNE (122e espèce, 47 PV, 3,1 m/s, cercle rose 0xff4a7a de 3,0 m verrouillé, 1,0 s, 13 dégâts seulement si tu l’as blessée pendant l’armement, 0,35 s / 0,9 s, recharge 2,8 à 3,6 s), LA DÎME (123e espèce, 46 PV, 3,0 m/s, cercle or pâle 0xffe066 de 3,2 m verrouillé, 1,05 s, 15 dégâts seulement si tes PV ont augmenté pendant l’armement, 0,35 s / 0,9 s, recharge 2,8 à 3,6 s), LE CORTÈGE (124e espèce, 49 PV, 2,9 m/s, cercle cyan 0x5ac8ff de 3,2 m verrouillé, 1,05 s, 15 dégâts seulement si un autre ennemi ordinaire vivant est à 8,0 m ou moins, 0,35 s / 0,9 s, recharge 2,8 à 3,6 s), LE NOYAU (34e gardien, 6-10 LE CŒUR DE LA MACHINE, 316 PV, coque fermée, LE COURT-CIRCUIT et LES DEUX PÔLES en alternance, récupération 1,6 s seule fenêtre de dégâts, recharge 1,5 à 2,0 s, soin +40 PV, code coop 34), LE CARREFOUR (51e disposition, quatre blocs bas de 1,1 m en deux rangées de deux autour d’une allée centrale de 3,0 m, 6-05 et 7-07 ; LE CHAS reste en 7-08) et la passe de lisibilité (ambiances 8 à 11 : lampe locale, silhouettes ×1,22, télégraphes au sol à opacité 1 avec liseré sombre) sont dans game-src du build 1.85.0. Ces faits sont lus dans le code et recomptés.',
};

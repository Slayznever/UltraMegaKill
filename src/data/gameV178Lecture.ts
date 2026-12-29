// Lecture v1.78 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE PISTON, la 44e disposition LE TIRE-BOUCHON et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, engine/enemyModels.ts, engine/enemySprites.ts, fx/fx.ts, game.ts, version.ts).

export interface V178Check {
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

export const V178_CHECKS: V178Check[] = [
  {
    id: 'ressac',
    num: '01',
    name: 'LE RESSAC — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '106e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '1-05 LE DÉTROIT (4) · 3-07 LE MARTEAU (26) · 5-03 LE CHŒUR DE MARBRE (42) · CHAPITRE 1 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type ressac, vague v1.78) · enemies.ts (aiRessac, ressacAxis, ressacMarks, groundRings, tg du snapshot)',
    stats: '50 PV · 3,0 m/s · rayon 0,60 m · hauteur 2,0 m · headY 1,72 · headR 0,32 · couleur 0x5ac8ff · cadavre 0x1c3c50 · soin 21 · 540 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s (RESSAC_WINDUP) un demi-cercle bleu 0x5ac8ff à liseré sombre de rayon FIXE 4,0 m (RESSAC_R) centré sur le point verrouillé (lockX / lockZ, ta position au début de l’armement), ouvert du côté opposé à lui. Le télégraphe est dessiné par 8 disques bleus 0x5ac8ff à liseré sombre de 1,9 m (RESSAC_MARK_R) : un au point verrouillé, puis 7 à 2,1 m (RESSAC_MARK_D) du point verrouillé du côté opposé à lui, à ±28°, ±55° et ±80° de l’axe arrière. La zone frappée est la moitié arrière : les points P tels que (P − point verrouillé) · (point verrouillé − lui) ≤ 0. À la fin des 1,0 s, 12 dégâts non parables une seule fois si le joueur est dans cette moitié arrière (distance au point verrouillé ≤ 4,0 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s.',
    counter:
      'Avance d’un pas vers lui : dès que tu passes de son côté de la ligne perpendiculaire à l’axe lui → toi, tu es dans la moitié sûre, même à 12 m. Rester sur place ou reculer te laisse dans le demi-cercle ; un dash de plus de 4,0 m vers l’arrière ou sur le côté t’en sort aussi. Il ne bouge plus pendant son armement (1,0 s) : c’est la fenêtre pour le tuer.',
    note:
      'Où le trouver : forcé en 1-05 LE DÉTROIT (4), en 3-07 LE MARTEAU (26) et en 5-03 LE CHŒUR DE MARBRE (42), à (p.x + 9,0 ; −8,5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-ressac.',
    source: 'game-src/src/game/enemyRoster.ts (ressac) ; enemies/enemies.ts (aiRessac, ressacAxis, ressacMarks, groundRings, RESSAC_R, RESSAC_MARK_R, RESSAC_MARK_D, RESSAC_WINDUP, RESSAC_DMG) ; level/level.ts (V178_FORCED_RESSAC) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'etreinte',
    num: '02',
    name: 'L’ÉTREINTE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '107e ESPÈCE · 56 PV (84 EN COOP À ×1,5)',
    where: '2-02 SALLE DES COMPTES (11) · 4-09 LA DERNIÈRE PORTE (38) · 6-05 L’HORLOGE MÈRE (54) · CHAPITRE 2 PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type etreinte, vague v1.78) · enemies.ts (aiEtreinte, etreinteRadius, groundRings, tg du snapshot)',
    stats: '56 PV · 2,8 m/s · rayon 0,64 m · hauteur 2,1 m · headY 1,80 · headR 0,34 · couleur 0xd86aff · cadavre 0x3a1c4a · soin 22 · 560 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,2 s (ETREINTE_WINDUP) un cercle violet 0xd86aff à liseré sombre centré sur le point verrouillé (lockX / lockZ, ta position au début de l’armement), dont le rayon se referme de 6,0 m (ETREINTE_R0) à 2,0 m (ETREINTE_R1) pendant l’armement. À la fin des 1,2 s, 12 dégâts non parables une seule fois si le joueur est HORS du cercle final (distance au point verrouillé > 2,0 m, |Δy| < 2,6 m) : seuls les 2,0 m du centre sont sûrs. Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s.',
    counter:
      'Reste près de ton point de départ : le cercle se referme de 6,0 m à 2,0 m autour de l’endroit où tu te tenais au début de l’armement, et seuls les 2,0 m du centre sont sûrs. Courir vers le bord ou fuir au loin te met dehors. Elle ne bouge plus pendant son armement (1,2 s) : c’est la fenêtre pour la tuer.',
    note:
      'Où la trouver : forcée en 2-02 SALLE DES COMPTES (11), 4-09 LA DERNIÈRE PORTE (38) et 6-05 L’HORLOGE MÈRE (54), à (p.x − 9,0 ; −8,5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-etreinte.',
    source: 'game-src/src/game/enemyRoster.ts (etreinte) ; enemies/enemies.ts (aiEtreinte, etreinteRadius, groundRings, ETREINTE_R0, ETREINTE_R1, ETREINTE_WINDUP, ETREINTE_DMG) ; level/level.ts (V178_FORCED_ETREINTE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'piston',
    num: '03',
    name: 'LE PISTON — 27e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '305 PV (458 EN COOP À ×1,5) · CODE COOP 27',
    where: '1-04 SALLE DES PISTONS (niveau 3) · CHAPITRE 1 LE PRÉLUDE · HERSE zDoor = −0,34 × longueur = −10,2 · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id piston) · enemies.ts (aiSallePiston, groundRings, roomBossVariantCode, pistonVis) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '305 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur = −10,2 en 1-04, longueur 30) et LE PISTON surgit à (x ; zDoor + 5 m) = (384 ; −5,2). DEUX ATTAQUES ALTERNÉES (nextAtk). LA PRESSE — armement 1,0 s (PISTON_PRESS_WINDUP), un cercle cuivre 0xff8a3c à liseré sombre de rayon FIXE 3,0 m (PISTON_PRESS_R) centré sur ta position verrouillée au début de l’armement (lockX / lockZ) ; à la fin, 13 dégâts non parables si tu es dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m). LE REFOULEMENT — armement 1,1 s (PISTON_REF_WINDUP), un anneau cuivre 0xff8a3c à liseré sombre centré sur ta position verrouillée : bord intérieur 1,4 m (PISTON_REF_RIN), bord extérieur 4,6 m (PISTON_REF_ROUT) ; à la fin, 14 dégâts non parables si tu es dans la couronne (1,4 m < distance au centre ≤ 4,6 m, |Δy| < 2,6 m). Frappe 0,35 s (PISTON_STRIKE). Ensuite il s’ouvre 1,4 s (PISTON_RECOVER, dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,5 à 2,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Pour LA PRESSE, sors du cercle de 3,0 m avant la fin des 1,0 s ; pour LE REFOULEMENT, reste dans les 1,4 m du centre (la couronne de 1,4 à 4,6 m frappe, le centre et l’extérieur sont sûrs). Pendant la récupération de 1,4 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 1-04 SALLE DES PISTONS (niveau 3), chapitre 1 LE PRÉLUDE. LE PRÉLUDE passe de trois à quatre gardiens (1-03 LE TREUIL, 1-04 LE PISTON, 1-06 LE FOURCHEUR, 1-09 LE BRASIER) ; les sept chapitres comptent 4 (LE PRÉLUDE, LE COFFRE, LA FOURNAISE, L’ABÎME, LE PANTHÉON, LA MACHINE-MONDE) et 3 (LA PORTE DE CUIVRE) gardiens, soit 27. Fiche du gardien de salle : #sim-room-boss-piston.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, piston) ; enemies/enemies.ts (aiSallePiston, groundRings, PISTON_PRESS_R, PISTON_PRESS_WINDUP, PISTON_PRESS_DMG, PISTON_REF_RIN, PISTON_REF_ROUT, PISTON_REF_WINDUP, PISTON_REF_DMG, PISTON_STRIKE, PISTON_RECOVER) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'tirebouchon',
    num: '04',
    name: 'LE TIRE-BOUCHON — 44e DISPOSITION DE SALLE',
    badge: '4 MURS SOLIDES EN CHICANE (DOUBLE S) · 3-10 ET 5-10',
    where: '3-10 CŒUR DU FOUR (29, LA FOURNAISE) · 5-10 L’ŒIL DE DIEU (49, LE PANTHÉON)',
    role: 'level/level.ts (RoomLayout tirebouchon, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV178Layout)',
    stats: '4 murs solides · 2,4 m de haut · 1,6 w de large (17,6 m pour w = 11) · 0,8 m d’épaisseur · centrés à x ± 0,2 w · z = −0,40 l, −0,505 l, −0,61 l, −0,715 l · passage de 0,4 w (4,4 m) de l’autre côté',
    does:
      'Quatre murs d’acier SOLIDES de 2,4 m de haut ferment la salle en chicane serrée (double S). Chaque mur part d’un mur latéral et s’arrête au-delà de l’axe : largeur 1,6 w (sx = 1,6 × w), épaisseur 0,8 m (sz = 0,8), centré à x + side × 0,2 w (side = −1, mur de gauche, pour i = 0 et 2 ; side = +1, mur de droite, pour i = 1 et 3), à z = −l × (0,40 + 0,105 i), soit −0,40 l, −0,505 l, −0,61 l et −0,715 l. Chaque mur laisse un passage de 0,4 w de l’autre côté : le premier à droite, le deuxième à gauche, le troisième à droite, le quatrième à gauche. En 3-10 CŒUR DU FOUR (29, w = 11, l = 32) : murs de 17,6 m de large, à z = −12,8, −16,16, −19,52 et −22,88, passage de 4,4 m. En 5-10 L’ŒIL DE DIEU (49, w = 11, l = 28) : à z = −11,2, −14,14, −17,08 et −20,02. Les quatre murs sont derrière la herse (premier mur à −12,8 en 3-10, −11,2 en 5-10) : le sas d’entrée et l’arène du boss de fin restent libres. Décor non solide (dressV178Layout) : couronnement d’acier de 0,08 m sur chaque mur, liseré de cuivre 0xe08a4a et halo orange 0xffb070 au bout du passage, barres lumineuses de cuivre le long du mur (à 0,12 m et 2,52 m), arche d’acier à liseré cuivre, brume cuivre basse, deux lampes à arc.',
    counter:
      'On passe la chicane en alternant : droite au premier mur, gauche au deuxième, droite au troisième, gauche au quatrième (4,4 m de passage à chaque fois), ou on longe les murs pour contourner chaque mur par son bout libre. Les quatre murs sont solides : on ne les traverse pas et on ne saute pas par-dessus (2,4 m de haut).',
    note:
      'Où la trouver : 3-10 CŒUR DU FOUR (29) et 5-10 L’ŒIL DE DIEU (49) seulement ; aucun autre niveau ne l’utilise. Les deux niveaux sont sans gardien de salle. Avant la v1.78, 3-10 (29) et 5-10 (49) recevaient leur disposition du tirage de roomLayoutFor ; 6-06 LE CARILLON (55, salle de trame) garde son décor et son tirage.',
    source: 'game-src/src/game/level/level.ts (RoomLayout tirebouchon, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 29 et 49, layoutBlocks, dressV178Layout) ; src/data/gameLayouts.ts (LE TIRE-BOUCHON, 3-10 et 5-10).',
  },
];

export const V178_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '107 (105 → 107 : LE RESSAC, L’ÉTREINTE)'],
  ['DISPOSITIONS', '44 (43 → 44 : LE TIRE-BOUCHON)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '27 (26 → 27 : LE PISTON, code coop 27)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 4 / 4 / 4 / 4 / 3 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 4, L’ABÎME 4, LE PANTHÉON 4, LA MACHINE-MONDE 4, LA PORTE DE CUIVRE 3)'],
  ['BOSS', '97 (70 + 27)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '27/27 (26/26 → 27/27)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 8 disques pour LE RESSAC, 1 cercle pour L’ÉTREINTE, 1 ou 2 cercles pour LE PISTON et 1 anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour LE RESSAC et L’ÉTREINTE (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VERSION', '1.78.0 — 2026-12-29'],
];

export const V178_VERDICT = {
  intro:
    'La v1.78.0 ajoute deux espèces (LE RESSAC, L’ÉTREINTE ; 105 → 107), un 27e gardien de salle (LE PISTON, 1-04 SALLE DES PISTONS, LE PRÉLUDE, 305 PV, soin +40 PV, code coop 27 ; musée 26/26 → 27/27), une 44e disposition de salle (LE TIRE-BOUCHON, 3-10 CŒUR DU FOUR et 5-10 L’ŒIL DE DIEU) et une passe visuelle (modèles voxel de 25, 26 et 23 voxels pour LE RESSAC, L’ÉTREINTE et LE PISTON, télégraphes au sol des trois nouveautés, décor de la salle du PISTON et du TIRE-BOUCHON). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 1-05, 3-07, 5-03, 2-02, 4-09 et 6-05 change de type au profit des deux nouvelles espèces, 3-10 et 5-10 passent à LE TIRE-BOUCHON, 1-04 gagne un gardien de salle, et la coop reçoit les télégraphes des deux espèces et du gardien par le champ tg du snapshot. Compteurs : 107 espèces, 44 dispositions, 70 niveaux, 27 gardiens (4/4/4/4/4/4/3), 97 boss (70 + 27), 57 crânes, musée 27/27. Version 1.78.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, fx/fx.ts, version.ts), avec les compteurs recomptés par shots/v178-check.mjs (ENEMY_ROSTER.length = 107, ROOM_BOSSES.length = 27, répartition par chapitre 4/4/4/4/4/4/3, ROOM_LAYOUT_NAMES = 44 clés, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.78.0). La trame 6-06 a été mesurée en deux séries de mesure dans le navigateur (médianes 11,0 et 11,0 ms, p95 14,9 et 23,5 ms) dans le bloc #design-v178.',
  gaps:
    'À SAVOIR : la trame 6-06 donne 11,0 ms de médiane aux deux séries, contre 8,5 et 9,7 ms en v1.77 (budget 13,2 ms) ; la p95 est de 14,9 ms puis 23,5 ms (contre 17,3 et 913,2 ms en v1.77). Les six emplacements forcés des deux nouvelles espèces sont posés à (p.x + 9,0 ; −8,5) pour LE RESSAC et (p.x − 9,0 ; −8,5) pour L’ÉTREINTE par level.ts (1-05, 3-07, 5-03, 2-02, 4-09, 6-05) ; le gardien LE PISTON surgit à (384 ; −5,2) en 1-04 SALLE DES PISTONS et les quatre murs de LE TIRE-BOUCHON sont derrière la herse en 3-10 et 5-10 (premier mur à −12,8 et −11,2). La coop n’a pas été rejouée à deux machines pour ce lot : les télégraphes tg et la variante 27 de LE PISTON sont lus dans le code, pas en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; la salle 1-04 a été menée en simulation dans le navigateur jusqu’à la herse et au gardien (305 PV, anneau de LE REFOULEMENT au sol), la salle 2-02 a été rendue en pleine fermeture du cercle de L’ÉTREINTE et la salle 3-10 en début de niveau, et les captures v178-a, v178-b et v178-c ont été ouvertes et regardées une par une avant rédaction des légendes.',
  verdict:
    'VERDICT : LE RESSAC (demi-cercle arrière 0x5ac8ff de 4,0 m centré sur le point verrouillé, 1,0 s, 12 dégâts dans la moitié arrière, 8 disques de 1,9 m), L’ÉTREINTE (cercle 0xd86aff refermé de 6,0 m à 2,0 m autour du point verrouillé, 1,2 s, 12 dégâts si tu es HORS du cercle final), LE PISTON (27e gardien, 1-04 SALLE DES PISTONS, 305 PV, LA PRESSE 1,0 s / 13 dégâts puis LE REFOULEMENT 1,1 s / 14 dégâts dans la couronne 1,4–4,6 m, soin +40 PV, code coop 27) et LE TIRE-BOUCHON (44e disposition, quatre murs solides de 2,4 m en chicane, 3-10 et 5-10) sont dans game-src du build 1.78.0. Ces faits sont lus dans le code et recomptés ; la trame 6-06 donne 11,0 ms de médiane (p95 14,9 et 23,5 ms) dans #design-v178.',
};

// Lecture v1.176 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE RESSORT, la 42e disposition LES STALLES et la vérification du commentaire de LE CALVAIRE.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts).

export interface V176Check {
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

export const V176_CHECKS: V176Check[] = [
  {
    id: 'ciseaux',
    num: '01',
    name: 'LES CISEAUX — CE QU’ILS FONT, COMMENT LES CONTRE, OÙ ON LES RENCONTRE',
    badge: '102e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '2-04 LE GRAND LIVRE (13) · 4-06 SANS FOND (35) · 7-08 LA FORGE DES PORTES (67) · CHAPITRE 2 PUIS FORCÉS · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type ciseaux, vague v1.76) · enemies.ts (aiCiseaux, ciseauxPair, groundRings, tg du snapshot)',
    stats: '50 PV · 3,0 m/s · rayon 0,56 m · hauteur 1,90 m · headY 1,66 · headR 0,32 · couleur 0x9a6ae0 · cadavre 0x3c2a66 · soin 21 · 540 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, ils s’arrêtent et télégraphient 1,1 s (CISEAUX_WINDUP) deux cercles violets 0x9a6ae0 à liseré sombre de rayon FIXE 3,0 m (CISEAUX_R) : le premier centré sur le point verrouillé (lockX / lockZ, ta position au début de l’armement), le second centré à 1,6 m (CISEAUX_OFF) de ce point sur l’axe qui va d’eux à toi, donc derrière toi, plus loin d’eux. Le rayon ne bouge pas : les deux disques se recouvrent en une lentille. À la fin des 1,1 s, 11 dégâts non parables une seule fois si le joueur est dans les DEUX cercles à la fois (distance à chacun des deux centres ≤ 3,0 m, |Δy| < 2,6 m) : être dans un seul des deux ne suffit pas à te protéger si tu restes dans la lentille. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s.',
    counter:
      'Sors de la lentille : avance de 1,5 m vers eux (tu sors du second cercle, celui centré derrière le point verrouillé), ou écarte-toi de 2,6 m sur le côté (tu sors du second cercle tout en restant dans le premier). Reculer loin derrière ne te sort que du premier cercle, pas du second. Ils ne bougent plus pendant leur armement (1,1 s) : c’est la fenêtre pour les tuer.',
    note:
      'Où les trouver : forcés en 2-04 LE GRAND LIVRE (13) et 7-08 LA FORGE DES PORTES (67), à (p.x + 7,0 ; −8,5), et en 4-06 SANS FOND (35), à (p.x − 7,0 ; −8,5). Aucun pool de chapitre ne les contient ; ils entrent dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-ciseaux.',
    source: 'game-src/src/game/enemyRoster.ts (ciseaux) ; enemies/enemies.ts (aiCiseaux, ciseauxPair, groundRings, CISEAUX_R, CISEAUX_OFF, CISEAUX_WINDUP, CISEAUX_DMG) ; level/level.ts (V176_FORCED_CISEAUX) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'girandole',
    num: '02',
    name: 'LA GIRANDOLE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '103e ESPÈCE · 48 PV (72 EN COOP À ×1,5)',
    where: '1-05 LE DÉTROIT (4) · 3-05 LA COULÉE (24) · 5-06 LA COURONNE (45) · CHAPITRE 1 PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type girandole, vague v1.76) · enemies.ts (aiGirandole, girandoleCentres, groundRings, tg du snapshot)',
    stats: '48 PV · 3,1 m/s · rayon 0,58 m · hauteur 1,92 m · headY 1,68 · headR 0,31 · couleur 0xff9a3c · cadavre 0x5a2c10 · soin 22 · 550 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s (GIRANDOLE_WINDUP) trois disques orange 0xff9a3c à liseré sombre de rayon FIXE 1,5 m (GIRANDOLE_R), centrés à 3,0 m (GIRANDOLE_OFF) du point verrouillé (lockX / lockZ, ta position au début de l’armement), à 120° l’un de l’autre. Ils tournent autour du point verrouillé à 60°/s (GIRANDOLE_SPIN = π/3 rad/s) pendant l’armement, puis se figent. À la fin des 1,1 s, 12 dégâts non parables une seule fois si le joueur est dans l’un des trois disques (distance à un centre ≤ 1,5 m, |Δy| < 2,6 m). Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s.',
    counter:
      'Trois refuges : reste au centre (à moins de 1,5 m du point verrouillé), sors du rayon de 4,5 m (3,0 + 1,5), ou glisse-toi dans un creux entre deux disques (un creux tous les 60°, à 3,0 m du point verrouillé). Les disques tournent pendant l’armement : bouge avec les creux, ou tiens le centre. Elle ne bouge plus pendant son armement (1,1 s) : c’est la fenêtre pour la tuer.',
    note:
      'Où la trouver : forcée en 1-05 LE DÉTROIT (4), à (p.x + 6,0 ; −8,5), en 3-05 LA COULÉE (24), à (p.x − 6,5 ; −8,5), et en 5-06 LA COURONNE (45), à (p.x + 6,5 ; −8,5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-girandole.',
    source: 'game-src/src/game/enemyRoster.ts (girandole) ; enemies/enemies.ts (aiGirandole, girandoleCentres, groundRings, GIRANDOLE_R, GIRANDOLE_OFF, GIRANDOLE_SPIN, GIRANDOLE_WINDUP, GIRANDOLE_DMG) ; level/level.ts (V176_FORCED_GIRANDOLE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'ressort',
    num: '03',
    name: 'LE RESSORT — 25e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '260 PV (390 EN COOP À ×1,5) · CODE COOP 25',
    where: '2-08 LA CHAMBRE FORTE (niveau 17) · CHAPITRE 2 LE COFFRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id ressort) · enemies.ts (aiSalleRessort, ressortAxis, groundRings, roomBossVariantCode) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '260 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur = −10,88 en 2-08, longueur 32) et LE RESSORT surgit à (x ; zDoor + 5 m) = (1320 ; −5,88). UNE SEULE ATTAQUE : LA POUTRE — armement 1,1 s (RESSORT_WINDUP), une bande acier 0xa0c8ff à liseré sombre de 2,4 m de large (RESSORT_HALF = 1,2 m de part et d’autre de l’axe) et de 14,0 m de long (RESSORT_LEN), tendue de lui vers ta position verrouillée au début de l’armement (lockX / lockZ) ; six cercles d’acier 0xa0c8ff de 1,4 m (RESSORT_MARK_R) la marquent au sol, centrés de 1,2 à 13,2 m de lui (pas de 2,4 m). À la fin des 1,1 s, 13 dégâts non parables si tu es dans la bande (à 1,2 m ou moins de l’axe, entre lui et 14,0 m, |Δy| < 2,6 m). Frappe 0,35 s (RESSORT_STRIKE), récupération 1,3 s (RESSORT_RECOVER, dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,6 à 2,2 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Fais un pas de côté hors de la bande avant la fin de l’armement (1,1 s) : la bande est droite et fixe, de lui vers ta position verrouillée, elle ne te suit pas. Pendant la récupération de 1,3 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 2-08 LA CHAMBRE FORTE (niveau 17), chapitre 2 LE COFFRE. LE COFFRE passe de trois à quatre gardiens (2-06 LE MOULIN, 2-07 LE VERROU, 2-08 LE RESSORT, 2-09 LE SOUPIRAIL) ; les sept chapitres comptent 3 (LE PRÉLUDE, LE PANTHÉON, LA PORTE DE CUIVRE) et 4 (LE COFFRE, LA FOURNAISE, L’ABÎME, LA MACHINE-MONDE) gardiens. Fiche du gardien de salle : #sim-room-boss-ressort.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, ressort) ; enemies/enemies.ts (aiSalleRessort, ressortAxis, groundRings, RESSORT_HALF, RESSORT_LEN, RESSORT_MARK_R, RESSORT_WINDUP, RESSORT_DMG, RESSORT_RECOVER) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'stalles',
    num: '04',
    name: 'LES STALLES — 42e DISPOSITION DE SALLE',
    badge: '6 BLOCS SOLIDES · 3-03 ET 5-06',
    where: '3-03 LE CREUSET (22, LA FOURNAISE) · 5-06 LA COURONNE (45, LE PANTHÉON)',
    role: 'level/level.ts (RoomLayout stalles, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV176Layout)',
    stats: '6 blocs solides · 1,4 × 1,9 × 2,0 m · deux rangées de trois à x ± 2,4 m · z = −0,50 l, −0,65 l, −0,80 l · allée centrale 3,4 m · passages latéraux 6,9 / 7,9 / 8,9 m · jeux 2,2 / 2,5 / 2,8 m',
    does:
      'Deux rangées de trois blocs de pierre SOLIDES face à face, 1,4 m de large, 2,0 m de profondeur, 1,9 m de haut (base y = 0), à x = x + 2,4 et x − 2,4 m, à z = −0,50 l, −0,65 l et −0,80 l : allée centrale de 3,4 m (x de −1,7 à +1,7 m), passages latéraux de 6,9 m (salle de 10 m), 7,9 m (salle de 11 m) ou 8,9 m (salle de 12 m), jeux de 2,2 m (l = 28), 2,5 m (l = 30) ou 2,8 m (l = 32) entre deux blocs d’une même rangée. Deux niveaux seulement l’utilisent : 3-03 LE CREUSET (22, LA FOURNAISE, x 1608, largeur 10, longueur 28, hauteur 9, sans gardien de salle) et 5-06 LA COURONNE (45, LE PANTHÉON, x 4176, largeur 12, longueur 28, hauteur 10, sans gardien de salle). Dans les deux salles, les six blocs sont derrière z = −0,34 l (herse à −9,52) : le premier bloc est à 4,48 m derrière la herse et l’arène reste libre. Décor non solide (dressV176Layout) : liseré d’or 0xffd870 sur la crête de chacun des six blocs, liseré d’ivoire sur la face vers l’allée, halos or, lanterne d’ivoire dans l’allée centrale (halo et faisceau), arche d’acier, brume dorée basse, deux lampes à arc.',
    counter:
      'L’allée centrale fait 3,4 m de large et traverse les trois rangs de blocs de bout en bout ; les passages latéraux (6,9 m en 3-03, 8,9 m en 5-06) et les jeux entre deux blocs (2,2 m en 3-03, 2,2 m en 5-06, l = 28) permettent de contourner. Les six blocs sont solides : on ne les traverse pas.',
    note:
      'Où la trouver : 3-03 LE CREUSET (22) et 5-06 LA COURONNE (45) seulement ; aucun autre niveau ne l’utilise. Les deux niveaux sont sans gardien de salle. 3-03 remplace BASTION (1-05 LE DÉTROIT garde BASTION) et 5-06 remplace MARTYRS (5-02 garde MARTYRS).',
    source: 'game-src/src/game/level/level.ts (RoomLayout stalles, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 22 et 45, layoutBlocks, dressV176Layout) ; src/data/gameLayouts.ts (LES STALLES, 3-03 et 5-06).',
  },
];

export const V176_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '103 (101 → 103 : LES CISEAUX, LA GIRANDOLE)'],
  ['DISPOSITIONS', '42 (41 → 42 : LES STALLES)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '25 (24 → 25 : LE RESSORT, code coop 25)'],
  ['BOSS', '95 (70 + 25)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '25/25 (24/24 → 25/25)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 2 au plus pour LES CISEAUX, 3 pour LA GIRANDOLE, 6 et l’anneau doré de récupération pour LE RESSORT)'],
  ['SURVIE', 'vague 12 pour LES CISEAUX et LA GIRANDOLE (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VERSION', '1.76.0 — 2026-12-29'],
];

export const V176_VERDICT = {
  intro:
    'La v1.76.0 ajoute deux espèces (LES CISEAUX, LA GIRANDOLE ; 101 → 103), un 25e gardien de salle (LE RESSORT, 2-08 LA CHAMBRE FORTE, LE COFFRE, 260 PV, soin +40 PV, code coop 25 ; musée 24/24 → 25/25) et une 42e disposition de salle (LES STALLES, 3-03 LE CREUSET et 5-06 LA COURONNE). Elle vérifie aussi le commentaire de level/level.ts sur LE CALVAIRE : il est déjà corrigé depuis la v1.75 (les bras touchent le noyau, 2,45 − 1,35 = 1,10 m = demi-noyau) et rien d’autre n’est corrigé. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 2-04, 4-06, 7-08, 1-05, 3-05 et 5-06 change de type au profit des deux nouvelles espèces, 3-03 et 5-06 passent à LES STALLES, 2-08 gagne un gardien de salle, et la coop reçoit les télégraphes des deux espèces et du gardien par le champ tg du snapshot. Compteurs : 103 espèces, 42 dispositions, 70 niveaux, 25 gardiens, 95 boss (70 + 25), 57 crânes, musée 25/25. Version 1.76.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, version.ts), avec les compteurs recomptés dans le code (ENEMY_ROSTER.length = 103, ROOM_BOSSES.length = 25, ROOM_LAYOUT_NAMES = 42 clés, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.76.0). La trame 6-06 a été mesurée une seule fois dans le navigateur (passe 1, salle quasi immobile) et est marquée non concluante dans le bloc #design-v176.',
  gaps:
    'À SAVOIR : la vérification de commentaire n’a rien changé au code ; LE CALVAIRE était déjà corrigé en v1.75.0, aucune autre correction n’a été faite. Les six emplacements forcés des deux nouvelles espèces sont posés à z = −8,5 par level.ts (2-04, 4-06, 7-08, 1-05, 3-05, 5-06) ; le gardien LE RESSORT surgit à (1320 ; −5,88) en 2-08 LA CHAMBRE FORTE et les six blocs de LES STALLES sont derrière la herse en 3-03 et 5-06 (z = −14, −18,2, −22,4, herse à −9,52). La coop n’a pas été rejouée à deux machines pour ce lot : les télégraphes tg et la variante 25 de LE RESSORT sont lus dans le code, pas en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; la salle 3-03 LE CREUSET (22) a été menée jusqu’au portail en simulation dans le navigateur (ennemis retirés, énigme et boss marqués résolus, joueur placé sur la sortie), uniquement pour vérifier la fin de niveau, et la trame 6-06 n’a été mesurée qu’une fois.',
  verdict:
    'VERDICT : LES CISEAUX (deux cercles fixes 0x9a6ae0 de 3,0 m, le second à 1,6 m derrière le point verrouillé, 1,1 s, 11 dégâts seulement dans les deux cercles à la fois), LA GIRANDOLE (trois disques 0xff9a3c de 1,5 m à 3,0 m du point verrouillé, tournant à 60°/s pendant 1,1 s, 12 dégâts), LE RESSORT (25e gardien, 2-08 LA CHAMBRE FORTE, 260 PV, LA POUTRE en bande de 2,4 × 14,0 m, 1,1 s, 13 dégâts, soin +40 PV, code coop 25) et LES STALLES (42e disposition, six blocs solides, 3-03 et 5-06) sont dans game-src du build 1.76.0. Ces faits sont lus dans le code et recomptés ; la trame 6-06 est marquée non concluante dans #design-v176.',
};

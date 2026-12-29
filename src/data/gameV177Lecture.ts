// Lecture v1.177 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE RELIQUAIRE, la 43e disposition LA DIAGONALE et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, engine/enemyModels.ts, engine/enemySprites.ts, fx/fx.ts, game.ts, version.ts).

export interface V177Check {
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

export const V177_CHECKS: V177Check[] = [
  {
    id: 'niche',
    num: '01',
    name: 'LA NICHE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '104e ESPÈCE · 52 PV (78 EN COOP À ×1,5)',
    where: '1-07 LES FOURCHES (6) · 3-10 CŒUR DU FOUR (29, ÉLITE) · 7-09 LE GRAND PASSAGE (68) · CHAPITRE 1 PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type niche, vague v1.77) · enemies.ts (aiNiche, nicheRefuge, groundRings, tg du snapshot)',
    stats: '52 PV · 3,0 m/s · rayon 0,58 m · hauteur 1,92 m · headY 1,66 · headR 0,31 · couleur 0x3ae8c0 · cadavre 0x14483c · soin 21 · 530 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, elle s’arrête et télégraphie 1,1 s (NICHE_WINDUP) un cercle-refuge turquoise 0x3ae8c0 à liseré sombre de rayon FIXE 2,6 m (NICHE_R), centré à 4,0 m (NICHE_OFF) du point verrouillé (lockX / lockZ, ta position au début de l’armement) sur la perpendiculaire à l’axe elle → toi, à ta gauche (si ce centre tombe dans un solide ou derrière la herse, il passe à droite). À la fin des 1,1 s, 12 dégâts non parables une seule fois si le joueur est HORS du cercle (distance au centre du refuge > 2,6 m, |Δy| < 2,6 m) : le cercle est le seul abri, tout le reste de la salle est frappé. Frappe 0,35 s, récupération 0,9 s, recharge 2,8 à 3,6 s.',
    counter:
      'Entre dans le cercle turquoise avant la fin des 1,1 s : il est à 4,0 m de ton point de départ, à ta gauche, et son bord le plus proche est à 1,4 m de toi. Rester sur place, reculer ou s’écarter à droite ne suffit pas : dehors, tout blesse. Elle ne bouge plus pendant son armement (1,1 s) : c’est la fenêtre pour la tuer.',
    note:
      'Où la trouver : forcée en 1-07 LES FOURCHES (6), en 3-10 CŒUR DU FOUR (29, emplacement élite) et en 7-09 LE GRAND PASSAGE (68), à (p.x + 8,5 ; −8,5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-niche.',
    source: 'game-src/src/game/enemyRoster.ts (niche) ; enemies/enemies.ts (aiNiche, nicheRefuge, groundRings, NICHE_R, NICHE_OFF, NICHE_WINDUP, NICHE_DMG) ; level/level.ts (V177_FORCED_NICHE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'basilic',
    num: '02',
    name: 'LE BASILIC — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '105e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '4-02 LES FOSSES (31) · 2-10 LE BUTIN (19) · 6-04 LE CONVOYEUR CÉLESTE (53) · CHAPITRE 4 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type basilic, vague v1.77) · enemies.ts (aiBasilic, basilicGaze, groundRings, tg du snapshot)',
    stats: '46 PV · 3,2 m/s · rayon 0,55 m · hauteur 1,88 m · headY 1,64 · headR 0,30 · couleur 0x8ee04a · cadavre 0x2c4a16 · soin 20 · 520 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s (BASILIC_WINDUP) un cercle vert 0x8ee04a à liseré sombre de rayon FIXE 3,0 m (BASILIC_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,0 s, 11 dégâts non parables une seule fois si le joueur est dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET s’il le regarde : ton regard est dans un cône de 50° (BASILIC_GAZE = cos 50°) autour de la direction qui va de toi à lui (vecteur avant (−sin yaw, −cos yaw), player.yaw). Sortir du cercle ou détourner les yeux annule le coup. Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s.',
    counter:
      'Deux façons d’annuler le coup : sors du cercle, ou tourne le dos au basilic (regarde à plus de 50° de lui) avant la fin des 1,0 s : un regard détourné ne pétrifie pas. Il ne bouge plus pendant son armement (1,0 s) : c’est la fenêtre pour le tuer.',
    note:
      'Où le trouver : forcé en 4-02 LES FOSSES (31), 2-10 LE BUTIN (19) et 6-04 LE CONVOYEUR CÉLESTE (53), à (p.x − 8,5 ; −8,5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-basilic.',
    source: 'game-src/src/game/enemyRoster.ts (basilic) ; enemies/enemies.ts (aiBasilic, basilicGaze, groundRings, BASILIC_R, BASILIC_GAZE, BASILIC_WINDUP, BASILIC_DMG) ; level/level.ts (V177_FORCED_BASILIC) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'reliquaire',
    num: '03',
    name: 'LE RELIQUAIRE — 26e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '310 PV (465 EN COOP À ×1,5) · CODE COOP 26',
    where: '5-04 LA NEF BLANCHE (niveau 43) · CHAPITRE 5 LE PANTHÉON · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id reliquaire) · enemies.ts (aiSalleReliquaire, groundRings, roomBossVariantCode) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '310 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur = −10,88 en 5-04, longueur 32) et LE RELIQUAIRE surgit à (x ; zDoor + 5 m) = (4032 ; −5,88). DEUX TEMPS AU MÊME POINT : LA RELIQUE — armement 1,0 s (RELIQUE_WINDUP), un cercle or blanc 0xffe9b0 à liseré sombre de rayon FIXE 3,2 m (RELIQUE_R) centré sur ta position verrouillée au début de l’armement (lockX / lockZ) ; à la fin, 12 dégâts non parables si tu es dans le cercle (distance au centre ≤ 3,2 m, |Δy| < 2,6 m). Frappe 0,35 s (RELIQUE_STRIKE). Puis LA RIPOSTE — 0,5 s plus tard (RIPOSTE_WINDUP), le MÊME cercle 0xffe9b0 de 3,2 m se rallume au même point : 11 dégâts non parables si tu y es encore. Ensuite il s’ouvre 1,5 s (RELIQUE_RECOVER, dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,5 à 2,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Sors du cercle de 3,2 m avant la fin de l’armement (1,0 s) et reste dehors : le même point frappe une seconde fois 0,5 s après la frappe de LA RELIQUE (0,35 s). Pendant la récupération de 1,5 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 5-04 LA NEF BLANCHE (niveau 43), chapitre 5 LE PANTHÉON. LE PANTHÉON passe de trois à quatre gardiens (5-04 LE RELIQUAIRE, 5-05 LA COURONNE, 5-08 LE CARROUSEL, 5-09 L’ŒIL DE SALLE) ; les sept chapitres comptent 3 (LE PRÉLUDE, LA PORTE DE CUIVRE) et 4 (LE COFFRE, LA FOURNAISE, L’ABÎME, LE PANTHÉON, LA MACHINE-MONDE) gardiens, soit 26. Fiche du gardien de salle : #sim-room-boss-reliquaire.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, reliquaire) ; enemies/enemies.ts (aiSalleReliquaire, groundRings, RELIQUE_R, RELIQUE_WINDUP, RELIQUE_DMG, RIPOSTE_WINDUP, RIPOSTE_DMG, RELIQUE_STRIKE, RELIQUE_RECOVER) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'diagonale',
    num: '04',
    name: 'LA DIAGONALE — 43e DISPOSITION DE SALLE',
    badge: '6 MARCHES SOLIDES EN ESCALIER · 1-10 ET 4-10',
    where: '1-10 LA VEILLE (9, LE PRÉLUDE) · 4-10 LE CŒUR DE L’ABÎME (39, L’ABÎME)',
    role: 'level/level.ts (RoomLayout diagonale, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV177Layout)',
    stats: '6 marches solides · 1,4 m de large × 2,2 m de profondeur · hauteurs 0,40 / 0,80 / 1,20 / 1,60 / 2,00 / 2,40 m · x = x − 3,5 à x + 3,5 m (pas de 1,4 m) · z = −0,46 l à −0,71 l (pas de 0,05 l) · passages latéraux 6,8 m (w = 11)',
    does:
      'Un escalier de pierre de six marches SOLIDES jointives qui monte en diagonale de la gauche-sur (basse) vers la droite-sur (haute) : marches de 1,4 m de large, 2,2 m de profondeur, à x = x − 3,5, − 2,1, − 0,7, + 0,7, + 2,1 et + 3,5 m, à z = −0,46 l, −0,51 l, −0,56 l, −0,61 l, −0,66 l et −0,71 l, base y = 0, hauteurs en gradins 0,40 / 0,80 / 1,20 / 1,60 / 2,00 / 2,40 m (un pas de 0,40 m). Les six blocs se touchent en x et se recouvrent en z ; tous sont solides. Passages latéraux de 6,8 m de chaque côté (w = 11). Deux niveaux seulement l’utilisent : 1-10 LA VEILLE (9, LE PRÉLUDE, largeur 11, longueur 30, sans gardien de salle) et 4-10 LE CŒUR DE L’ABÎME (39, L’ABÎME, largeur 11, longueur 32, sans gardien de salle). L’escalier est derrière la herse (première marche à −13,8 en 1-10, −14,72 en 4-10) : le sas d’entrée et l’arène du boss de fin restent libres. Décor non solide (dressV177Layout) : liseré d’or 0xffd870 sur la crête de chacune des six marches, liseré d’ivoire 0xfff2d8 sur la contremarche (face vers l’entrée), liseré d’or bas, halo doré par marche, fanal d’ivoire au sommet de l’escalier (halo et faisceau), arche d’acier à liseré d’or, brume dorée basse, deux lampes à arc.',
    counter:
      'On monte les marches depuis la gauche (la première, basse, est à x − 3,5 m) ou on contourne l’escalier par les flancs : 6,8 m de passage de chaque côté en 1-10 comme en 4-10. Les six marches sont solides : on ne les traverse pas.',
    note:
      'Où la trouver : 1-10 LA VEILLE (9) et 4-10 LE CŒUR DE L’ABÎME (39) seulement ; aucun autre niveau ne l’utilise. Les deux niveaux sont sans gardien de salle. Avant la v1.77, 1-10 (9) et 4-10 (39) recevaient leur disposition du tirage de roomLayoutFor ; 6-06 LE CARILLON (55, salle de trame) garde son décor et son tirage.',
    source: 'game-src/src/game/level/level.ts (RoomLayout diagonale, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 9 et 39, layoutBlocks, dressV177Layout) ; src/data/gameLayouts.ts (LA DIAGONALE, 1-10 et 4-10).',
  },
];

export const V177_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '105 (103 → 105 : LA NICHE, LE BASILIC)'],
  ['DISPOSITIONS', '43 (42 → 43 : LA DIAGONALE)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '26 (25 → 26 : LE RELIQUAIRE, code coop 26)'],
  ['RÉPARTITION PAR CHAPITRE', '3 / 4 / 4 / 4 / 4 / 4 / 3 (LE PRÉLUDE 3, LE COFFRE 4, LA FOURNAISE 4, L’ABÎME 4, LE PANTHÉON 4, LA MACHINE-MONDE 4, LA PORTE DE CUIVRE 3)'],
  ['BOSS', '96 (70 + 26)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '26/26 (25/25 → 26/26)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 pour LA NICHE, 1 pour LE BASILIC, 1 et l’anneau doré de récupération pour LE RELIQUAIRE)'],
  ['SURVIE', 'vague 12 pour LA NICHE et LE BASILIC (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VERSION', '1.77.0 — 2026-12-29'],
];

export const V177_VERDICT = {
  intro:
    'La v1.77.0 ajoute deux espèces (LA NICHE, LE BASILIC ; 103 → 105), un 26e gardien de salle (LE RELIQUAIRE, 5-04 LA NEF BLANCHE, LE PANTHÉON, 310 PV, soin +40 PV, code coop 26 ; musée 25/25 → 26/26), une 43e disposition de salle (LA DIAGONALE, 1-10 LA VEILLE et 4-10 LE CŒUR DE L’ABÎME) et une passe visuelle (modèles voxel de 23 voxels pour LA NICHE et LE BASILIC, lueur d’impact de 0,09 s dans fx.impact, décor non solide de LA DIAGONALE). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 1-07, 3-10, 7-09, 4-02, 2-10 et 6-04 change de type au profit des deux nouvelles espèces, 1-10 et 4-10 passent à LA DIAGONALE, 5-04 gagne un gardien de salle, et la coop reçoit les télégraphes des deux espèces et du gardien par le champ tg du snapshot. Compteurs : 105 espèces, 43 dispositions, 70 niveaux, 26 gardiens (3/4/4/4/4/4/3), 96 boss (70 + 26), 57 crânes, musée 26/26. Version 1.77.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, fx/fx.ts, version.ts), avec les compteurs recomptés par shots/v177-check.mjs (ENEMY_ROSTER.length = 105, ROOM_BOSSES.length = 26, répartition par chapitre 3/4/4/4/4/4/3, ROOM_LAYOUT_NAMES = 43 clés, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.77.0). La trame 6-06 a été mesurée en deux passes complètes dans le navigateur (médianes 8,5 et 9,7 ms, p95 17,3 et 913,2 ms) dans le bloc #design-v177.',
  gaps:
    'À SAVOIR : la p95 de la passe 2 de la trame 6-06 (913,2 ms) est un pic isolé que la mesure n’explique pas ; la passe 1 donne 17,3 ms. Les six emplacements forcés des deux nouvelles espèces sont posés à (p.x + 8,5 ; −8,5) pour LA NICHE et (p.x − 8,5 ; −8,5) pour LE BASILIC par level.ts (1-07, 3-10, 7-09, 4-02, 2-10, 6-04) ; le gardien LE RELIQUAIRE surgit à (4032 ; −5,88) en 5-04 LA NEF BLANCHE et l’escalier de LA DIAGONALE est derrière la herse en 1-10 et 4-10 (première marche à −13,8 et −14,72). La coop n’a pas été rejouée à deux machines pour ce lot : les télégraphes tg et la variante 26 de LE RELIQUAIRE sont lus dans le code, pas en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; la salle 5-04 a été menée en simulation dans le navigateur jusqu’à la herse et au gardien (310 PV, cercle de LA RELIQUE au sol), et les captures v177-a, v177-b et v177-c ont été ouvertes et regardées une par une avant rédaction des légendes.',
  verdict:
    'VERDICT : LA NICHE (cercle-refuge 0x3ae8c0 de rayon fixe 2,6 m centré à 4,0 m du point verrouillé, 1,1 s, 12 dégâts si tu es HORS du cercle), LE BASILIC (cercle 0x8ee04a de rayon fixe 3,0 m verrouillé, 1,0 s, 11 dégâts si tu es dedans ET si tu le regardes, cône de 50°), LE RELIQUAIRE (26e gardien, 5-04 LA NEF BLANCHE, 310 PV, LA RELIQUE 1,0 s / 12 dégâts puis LA RIPOSTE 0,5 s / 11 dégâts au même point, soin +40 PV, code coop 26) et LA DIAGONALE (43e disposition, six marches solides en escalier, 1-10 et 4-10) sont dans game-src du build 1.77.0. Ces faits sont lus dans le code et recomptés ; la trame 6-06 donne 8,5 ms et 9,7 ms de médiane (p95 17,3 ms et 913,2 ms) dans #design-v177.',
};

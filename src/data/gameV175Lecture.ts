// Lecture v1.75 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE LINGOT, la 41e disposition LES ORGUES et la correction de commentaire de LE CALVAIRE.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, game.ts, version.ts).

export interface V175Check {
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

export const V175_CHECKS: V175Check[] = [
  {
    id: 'etau',
    num: '01',
    name: 'L’ÉTAU — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '100e ESPÈCE · 54 PV (81 EN COOP À ×1,5)',
    where: '2-02 SALLE DES COMPTES (11) · 3-02 LES BRAISES (21) · 4-03 LE LAC NOIR (32) · CHAPITRE 2 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type etau, vague v1.75) · enemies.ts (aiEtau, etauPair, groundRings, netSnapshotEnemies, netApplyEnemies)',
    stats: '54 PV · 3,1 m/s · rayon 0,60 m · hauteur 1,95 m · headY 1,70 · headR 0,33 · couleur 0xe0b048 · cadavre 0x5a4418 · soin 21 · 530 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s deux cercles or 0xffc85a à liseré sombre de rayon FIXE 2,8 m (ETAU_R), centrés de part et d’autre du point verrouillé (lockX / lockZ, ta position au début de l’armement) sur la perpendiculaire à l’axe lui → joueur, à 2,2 m (ETAU_OFF) du point verrouillé : les deux disques se recouvrent au centre et forment une barre transversale de 10,0 m de large (2 × (2,2 + 2,8)). Le rayon ne bouge pas. À la fin des 1,0 s, 11 dégâts non parables une seule fois si le joueur est dans l’un des deux cercles valides (distance au centre ≤ 2,8 m, |Δy| < 2,6 m). Un cercle dont le centre est à plus de 4,45 m derrière le point d’apparition de L’ÉTAU (z < zApparition − 4,45), à z > −0,4 ou dans un solide (marge 0,2 m) est écarté : ni dessiné ni blessant. Frappe 0,35 s, récupération 0,8 s, recharge 2,8 à 3,6 s.',
    counter:
      'Avance vers lui ou recule loin de lui le long de l’axe : le disque est centré à 2,2 m de toi sur le côté, donc à 1,75 m du point verrouillé sur l’axe (√(2,8² − 2,2²)) tu es déjà hors des deux cercles. Rester sur place ou s’écarter de côté te laisse dans la barre de 10,0 m. Il ne bouge plus pendant son armement (1,0 s) : c’est la fenêtre pour le tuer.',
    note:
      'Où le trouver : forcé en 2-02 SALLE DES COMPTES (11) et 3-02 LES BRAISES (21), à (p.x + 6,0 ; −8,5), et en 4-03 LE LAC NOIR (32), à (p.x − 8,0 ; −8,5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-etau.',
    source: 'game-src/src/game/enemyRoster.ts (etau) ; enemies/enemies.ts (aiEtau, etauPair, groundRings, ETAU_R, ETAU_OFF, ETAU_WINDUP, ETAU_DMG) ; level/level.ts (V175_FORCED_ETAU) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'argus',
    num: '02',
    name: 'L’ARGUS — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '101e ESPÈCE · 52 PV (78 EN COOP À ×1,5)',
    where: '1-04 SALLE DES PISTONS (3) · 5-03 LE CHŒUR DE MARBRE (42) · 7-02 LES PASSAGES (61) · CHAPITRE 1 PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type argus, vague v1.75) · enemies.ts (aiArgus, groundRings, netSnapshotEnemies, netApplyEnemies)',
    stats: '52 PV · 3,2 m/s · rayon 0,58 m · hauteur 1,90 m · headY 1,66 · headR 0,32 · couleur 0x58c8e8 · cadavre 0x1c4450 · soin 21 · 520 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,1 s (ARGUS_WINDUP) un cercle cyan 0x58c8e8 à liseré sombre de rayon FIXE 4,6 m (ARGUS_R) verrouillé sur la position du joueur au début de l’armement (lockX / lockZ). Le rayon ne bouge pas. À la fin des 1,1 s, 10 dégâts non parables une seule fois si le joueur est dans le cercle (distance au point verrouillé ≤ 4,6 m, |Δy| < 2,6 m) ET si la ligne de vue est intacte (canSee : raycast entre lui et le joueur ; un solide entre les deux annule le coup). Frappe 0,35 s, récupération 0,85 s, recharge 2,8 à 3,6 s.',
    counter:
      'Deux façons d’annuler le coup : sortir du cercle à pied, ou passer derrière un solide (pilier, bloc de la salle) pour rompre la ligne de vue avant la fin de l’armement. Il ne bouge plus pendant l’armement (1,1 s) : c’est la fenêtre pour le tuer.',
    note:
      'Où le trouver : forcé en 1-04 SALLE DES PISTONS (3), à (p.x + 3,0 ; −8,5), en 5-03 LE CHŒUR DE MARBRE (42), à (p.x + 6,5 ; −8,5), et en 7-02 LES PASSAGES (61), à (p.x + 8,5 ; −8,5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-argus.',
    source: 'game-src/src/game/enemyRoster.ts (argus) ; enemies/enemies.ts (aiArgus, groundRings, ARGUS_R, ARGUS_WINDUP, ARGUS_DMG, canSee) ; level/level.ts (V175_FORCED_ARGUS) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'lingot',
    num: '03',
    name: 'LE LINGOT — 24e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '300 PV (450 EN COOP À ×1,5) · CODE COOP 24',
    where: '3-08 SCORIES (niveau 27) · CHAPITRE 2 LA FOURNAISE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id lingot) · enemies.ts (aiSalleLingot, groundRings, roomBossVariantCode) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '300 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 0,55 × la vitesse de CFG.salle',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe (zDoor = −0,34 × longueur = −10,2 en 3-08, longueur 30) et LE LINGOT surgit à (x ; zDoor + 5 m) = (1968 ; −5,2). UNE SEULE ATTAQUE : LA COULÉE — armement 1,1 s (LINGOT_WINDUP), un cercle or 0xffb050 à liseré sombre de rayon FIXE 4,2 m (LINGOT_R) verrouillé sur la position du joueur au début de l’armement (lockX / lockZ) ; le rayon ne bouge pas ; 12 dégâts non parables si tu es dans le cercle à la fin (distance au point verrouillé ≤ 4,2 m, |Δy| < 2,6 m). Frappe 0,35 s (LINGOT_STRIKE), récupération 1,3 s (LINGOT_RECOVER, dégâts subis ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,6 à 2,2 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Sors du cercle à pied ou dash dehors avant la fin de l’armement (1,1 s) : le cercle est verrouillé sur ta position, il ne te suit pas. Pendant la récupération de 1,3 s, il subit ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 3-08 SCORIES (niveau 27), chapitre 2 LA FOURNAISE. LA FOURNAISE passe de trois à quatre gardiens (3-04 LE TAMBOUR, 3-06 LE FONDEUR, 3-08 LE LINGOT, 3-09 LE VEILLEUR) ; les sept chapitres comptent 3 (LE PRÉLUDE, LE COFFRE, LE PANTHÉON, LA PORTE DE CUIVRE) et 4 (LA FOURNAISE, L’ABÎME, LA MACHINE-MONDE) gardiens. Fiche du gardien de salle : #sim-room-boss-lingot.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, lingot) ; enemies/enemies.ts (aiSalleLingot, groundRings, LINGOT_R, LINGOT_WINDUP, LINGOT_DMG, LINGOT_RECOVER) ; game.ts (updateRoomBoss, onRoomBossKilled, setCoopHostMode) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'orgues',
    num: '04',
    name: 'LES ORGUES — 41e DISPOSITION DE SALLE',
    badge: '6 BLOCS SOLIDES · 2-09 ET 6-07',
    where: '2-09 SERRURE D’OR (18, LE COFFRE) · 6-07 LE PILON (56, LA MACHINE-MONDE)',
    role: 'level/level.ts (RoomLayout orgues, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV175Layout)',
    stats: '6 blocs solides jointifs · 1,2 × h × 1,4 m · hauteurs 1,4 / 2,0 / 2,6 / 2,6 / 2,0 / 1,4 m · rangée de 7,2 m de large · z = −0,56 l',
    does:
      'Une rangée de six tuyaux de pierre SOLIDES jointifs, 1,2 m de large chacun, 1,4 m de profondeur (base y = 0), en travers de la salle à z = −0,56 × longueur, centrés à dx = −3,0, −1,8, −0,6, +0,6, +1,8 et +3,0 m, de hauteurs en gradins 1,4 / 2,0 / 2,6 / 2,6 / 2,0 / 1,4 m : la rangée fait 7,2 m de large, avec 1,4 m jusqu’au mur en salle de 10 m et 2,4 m en salle de 12 m. Deux niveaux seulement l’utilisent : 2-09 SERRURE D’OR (18, largeur 10, longueur 32, x 1392, zDoor = −10,88, zc = −17,92, gardien LE SOUPIRAIL) et 6-07 LE PILON (56, largeur 12, longueur 28, x 4896, zDoor = −9,52, zc = −15,68, gardien LA FORGE). Dans les deux salles, les six tuyaux sont derrière la herse et l’arène du gardien reste libre. Décor non solide (dressV175Layout) : liseré d’or 0xffd870 sur la crête de chacun des six tuyaux, liseré d’ivoire sur la face avant, halos or, lanterne d’ivoire au-dessus du tuyau central (halo et faisceau), arche de cuivre, brume dorée, deux lampes.',
    counter:
      'La rangée barre le fond de la salle sur 7,2 m de large, derrière la herse : contourne par les flancs, entre le tuyau extérieur et le mur (1,4 m de passage en 2-09, 2,4 m en 6-07). Les six tuyaux sont solides : on ne les traverse pas.',
    note:
      'Où la trouver : 2-09 SERRURE D’OR (18) et 6-07 LE PILON (56) seulement ; aucun autre niveau ne l’utilise. Les deux niveaux sont à gardien de salle (LE SOUPIRAIL, LA FORGE) : l’arène reste libre.',
    source: 'game-src/src/game/level/level.ts (RoomLayout orgues, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 18 et 56, layoutBlocks, dressV175Layout) ; src/data/gameLayouts.ts (LES ORGUES, 2-09 et 6-07).',
  },
  {
    id: 'commentaire',
    num: '05',
    name: 'CORRECTION DE COMMENTAIRE — LE CALVAIRE : LES BRAS TOUCHENT LE NOYAU',
    badge: 'COMMENTAIRE SEULEMENT · AUCUN COMPORTEMENT NE CHANGE',
    where: 'level/level.ts (commentaire de layoutBlocks, disposition calvaire) · 4-08 LES NOYÉS et 7-03 LA FONTE DES CLOCHES',
    role: 'level/level.ts (commentaire de layoutBlocks, branche calvaire)',
    stats: 'bras centrés à 2,45 m · longueur 2,7 m (demi-longueur 1,35 m) · bord intérieur à 2,45 − 1,35 = 1,10 m = demi-noyau (2,2 / 2) · aucun jeu · croix continue de 1,1 à 3,8 m du centre, 7,6 m d’un bout à l’autre',
    does:
      'Le commentaire de la disposition LE CALVAIRE (v1.74) annonçait « chacun laisse un jeu de 0,25 m avec le noyau ». Les bras sont centrés à 2,45 m du centre et mesurent 2,7 m de long, soit 1,35 m de demi-longueur : leur bord intérieur est à 2,45 − 1,35 = 1,10 m du centre, exactement le demi-noyau (2,2 / 2 = 1,10 m). Les bras touchent donc le noyau, sans jeu : la croix est un bloc continu de 1,1 à 3,8 m du centre, soit 7,6 m d’un bout à l’autre. Le commentaire dit maintenant que chaque bras touche le noyau et que la croix forme un bloc continu.',
    counter:
      'Rien à faire en jeu : c’est une correction de commentaire. Aucune valeur, aucune boîte, aucun comportement ne change ; les cinq blocs de 4-08 LES NOYÉS et 7-03 LA FONTE DES CLOCHES restent ceux de la v1.74.0.',
    note:
      'Le commentaire corrigé est dans level/level.ts, branche calvaire de layoutBlocks ; la description du guide (gameLayouts.ts, LES ORGUES excepté) garde les mêmes chiffres.',
    source: 'game-src/src/game/level/level.ts (layoutBlocks, commentaire de la branche calvaire) ; src/data/gameLayouts.ts (LE CALVAIRE, 4-08 et 7-03).',
  },
];

export const V175_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '101 (99 → 101 : L’ÉTAU, L’ARGUS)'],
  ['DISPOSITIONS', '41 (40 → 41 : LES ORGUES)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '24 (23 → 24 : LE LINGOT, code coop 24)'],
  ['BOSS', '94 (70 + 24)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '24/24 (23/23 → 24/24)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 2 au plus pour L’ÉTAU, 1 pour L’ARGUS, 1 et l’anneau doré de récupération pour LE LINGOT)'],
  ['SURVIE', 'vague 12 pour L’ÉTAU et L’ARGUS (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VERSION', '1.75.0 — 2026-12-28'],
];

export const V175_VERDICT = {
  intro:
    'La v1.75.0 ajoute deux espèces (L’ÉTAU, L’ARGUS ; 99 → 101), un 24e gardien de salle (LE LINGOT, 3-08 SCORIES, LA FOURNAISE, 300 PV, soin +40 PV, code coop 24 ; musée 23/23 → 24/24) et une 41e disposition de salle (LES ORGUES, 2-09 SERRURE D’OR et 6-07 LE PILON). Elle corrige aussi un commentaire de level/level.ts : LE CALVAIRE n’a pas de jeu de 0,25 m entre le noyau et les bras, les bras touchent le noyau (2,45 − 1,35 = 1,10 m = demi-noyau). Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les deux espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement de 2-02, 3-02, 4-03, 1-04, 5-03 et 7-02 change de type au profit des deux nouvelles espèces, 2-09 et 6-07 passent à LES ORGUES, 3-08 gagne un gardien de salle, et la coop reçoit les zones des deux espèces par le champ gi du snapshot. Compteurs : 101 espèces, 41 dispositions, 70 niveaux, 24 gardiens, 94 boss (70 + 24), 57 crânes, musée 24/24. Version 1.75.0, GAME_UPDATED 2026-12-28.',
  source:
    'SOURCE : tous les chiffres de cette section sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, version.ts), avec les compteurs recomptés dans le code (ENEMY_ROSTER.length = 101, ROOM_BOSSES.length = 24, ROOM_LAYOUT_NAMES = 41 clés, LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.75.0). Les valeurs sont des constantes lues dans game-src ; aucune partie ni aucun script en jeu n’a été lancé pour cette vague site, et la trame 6-06 est marquée non concluante dans le bloc #design-v175.',
  gaps:
    'À SAVOIR : la correction de commentaire ne touche que level/level.ts (disposition calvaire, v1.74) ; aucune boîte, aucune valeur, aucun comportement ne change. Les six emplacements forcés des deux nouvelles espèces sont posés à z = −8,5 par level.ts (2-02, 3-02, 4-03, 1-04, 5-03, 7-02) ; le gardien LE LINGOT surgit à (1968 ; −5,2) en 3-08 SCORIES et les six tuyaux de LES ORGUES sont derrière la herse en 2-09 et 6-07 (z = −17,92 et −15,68, herse à −10,88 et −9,52). La coop n’a pas été rejouée à deux machines pour ce lot : les télégraphes tg, les zones gi et la variante 24 de LE LINGOT sont lus dans le code, pas en session à deux. Aucune partie au clavier ni en simulation en jeu n’a été jouée pour cette vague site.',
  verdict:
    'VERDICT : L’ÉTAU (deux cercles fixes 0xffc85a de 2,8 m à 2,2 m sur tes flancs, 1,0 s, 11 dégâts, on esquive le long de l’axe), L’ARGUS (cercle fixe 0x58c8e8 de 4,6 m verrouillé, 1,1 s, 10 dégâts seulement à vue intacte), LE LINGOT (24e gardien, 3-08 SCORIES, 300 PV, LA COULÉE en un cercle fixe de 4,2 m, 1,1 s, 12 dégâts, soin +40 PV, code coop 24), LES ORGUES (41e disposition, six tuyaux solides en gradins, 2-09 et 6-07) et la correction de commentaire de LE CALVAIRE (les bras touchent le noyau) sont dans game-src du build 1.75.0. Ces faits sont lus dans le code ; aucune partie ni aucun script en jeu n’a été lancé pour cette vague site, et la trame 6-06 est marquée non concluante dans #design-v175.',
};

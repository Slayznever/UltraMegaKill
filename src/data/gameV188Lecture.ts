// Lecture v1.88 : pour chaque nouveauté, CE QU'ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE MANDAT, la 54e disposition LE CADRAN et la passe visuelle (laiton patiné).
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts).

export interface V188Check {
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

export const V188_CHECKS: V188Check[] = [
  {
    id: 'repons',
    num: '01',
    name: 'LE RÉPONS — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '131e ESPÈCE · 47 PV (71 EN COOP À ×1,5)',
    where: '5-04 LA NEF BLANCHE (43) · 5-05 LES GRANDES ORGUES (44) · 5-08 LES MARCHES D’OR (47) · 5-09 LE SANCTUAIRE (48) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type repons, vague v1.88) · enemies.ts (aiRepons, REPONS_R, REPONS_WINDUP, REPONS_SECOND, REPONS_DMG)',
    stats: '47 PV · 2,9 m/s · rayon 0,62 m · hauteur 2,02 m · headY 1,75 · headR 0,32 · couleur 0xfff0c8 · cadavre 0x4a4028 · soin 20 · 550 points · garde 8 à 13 m',
    does:
      'Il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 0,95 s (REPONS_WINDUP) un cercle or blanc 0xfff0c8 de rayon FIXE 3,0 m (REPONS_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin du premier temps : 13 dégâts non parables (REPONS_DMG) si une cible est dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). Le cercle ne s’efface pas : il reprend aussitôt 0,55 s (REPONS_SECOND) au même point verrouillé et frappe une seconde fois, 13 dégâts, au même endroit. En coop, l’hôte calcule pour tous : le coéquipier est blessé s’il est dans le cercle à l’un des deux temps. À chaque frappe : anneau 0xfff0c8 de 3,0 m au point verrouillé, étincelles, son « slam ». Frappe 0,35 s (REPONS_STRIKE), récupération 0,9 s (REPONS_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Deux temps, un seul réflexe : reste dehors jusqu’à la fin du second. Le piège est de revenir dans le cercle dès le premier coup passé : le second temps frappe 0,55 s plus tard, au même point. Attends que le second cercle s’éteigne (0,9 s de récupération) pour retraverser, ou fais le tour par l’extérieur. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (47 PV).',
    note:
      'Où le trouver : forcé en 5-04 LA NEF BLANCHE (43), 5-05 LES GRANDES ORGUES (44), 5-08 LES MARCHES D’OR (47) et 5-09 LE SANCTUAIRE (48) à (p.x + 6,0 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-repons.',
    source: 'game-src/src/game/enemyRoster.ts (repons) ; enemies/enemies.ts (aiRepons, REPONS_R, REPONS_WINDUP, REPONS_SECOND, REPONS_DMG, REPONS_STRIKE, REPONS_RECOVER) ; level/level.ts (V188_FORCED_REPONS) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'declic',
    num: '02',
    name: 'LE DÉCLIC — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '132e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '6-03 LA CHAUDIÈRE (52) · 6-07 LE PILON (56) · 6-09 LE VERROU (58) · 6-10 LE CŒUR DE LA MACHINE (59) · CHAPITRE 6 LA MACHINE-MONDE PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type declic, vague v1.88) · enemies.ts (aiDeclic, DECLIC_R, DECLIC_WINDUP, DECLIC_PARRY, DECLIC_DMG, enemies.parry)',
    stats: '50 PV · 2,8 m/s · rayon 0,64 m · hauteur 2,06 m · headY 1,78 · headR 0,32 · couleur 0xa8ffd8 · cadavre 0x1c3a30 · soin 21 · 560 points · garde 4 à 7 m',
    does:
      'Elle garde 4 à 7 m à vue (2,8 m/s), plus près que les autres. Depuis 4 à 8 m, à vue et recharge finie, elle s’arrête et télégraphie 1,0 s (DECLIC_WINDUP) un cercle vert d’eau 0xa8ffd8 de rayon FIXE 3,0 m (DECLIC_R) centré sur ta position au début de l’armement (lockX / lockZ). Le cercle est PARABLE : parryWindow est vrai à partir de 0,6 s d’armement (DECLIC_PARRY). Dans cette fenêtre, un coup de mêlée (F) porté face à elle et à moins de 3,6 m (enemies.parry : distance ≤ 3,6 m, alignement ≥ 0,45) la passe en « stunned », annule le cercle, l’étourdit 2,4 s et lui coûte 8 PV (coup de tête). Sinon, à la fin des 1,0 s : 14 dégâts non parables (DECLIC_DMG) si une cible est dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). En coop, l’hôte calcule pour tous. À la frappe : anneau 0xa8ffd8 de 3,0 m au point verrouillé, étincelles, son « slam ». Frappe 0,35 s (DECLIC_STRIKE), récupération 0,9 s (DECLIC_RECOVER), recharge 2,4 à 3,2 s.',
    counter:
      'Deux solutions. La simple : sors du cercle de 3,0 m pendant les 1,0 s. La récompense : reste dedans, approche-toi à moins de 3,6 m, regarde-la et pare (F) pendant la fenêtre qui s’ouvre à 0,6 s — le coup déclenche la parade, l’étourdit 2,4 s et lui coûte 8 PV. Un dash au dernier moment te sort aussi du cercle. Pendant son étourdissement, elle ne fait rien pendant 2,4 s : c’est la fenêtre pour la tuer (50 PV).',
    note:
      'Où la trouver : forcée en 6-03 LA CHAUDIÈRE (52), 6-07 LE PILON (56), 6-09 LE VERROU (58) et 6-10 LE CŒUR DE LA MACHINE (59) à (p.x + 7,0 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 6 LA MACHINE-MONDE (fromChapter 5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-declic.',
    source: 'game-src/src/game/enemyRoster.ts (declic) ; enemies/enemies.ts (aiDeclic, DECLIC_R, DECLIC_WINDUP, DECLIC_PARRY, DECLIC_DMG, DECLIC_STRIKE, DECLIC_RECOVER, parry) ; level/level.ts (V188_FORCED_DECLIC) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'avance',
    num: '03',
    name: 'L’AVANCE — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '133e ESPÈCE · 48 PV (72 EN COOP À ×1,5)',
    where: '7-03 LA FONTE DES CLOCHES (62) · 7-04 LE PONT DE LAMES (63) · 7-06 LES GOULOTTES (65) · 7-07 LE LABYRINTHE D’ÉTAIN (66) · CHAPITRE 7 LA PORTE DE CUIVRE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type avance, vague v1.88) · enemies.ts (aiAvance, AVANCE_R, AVANCE_WINDUP, AVANCE_DMG)',
    stats: '48 PV · 2,9 m/s · rayon 0,62 m · hauteur 2,02 m · headY 1,75 · headR 0,32 · couleur 0xff8a4a · cadavre 0x4a2414 · soin 20 · 555 points · garde 8 à 13 m',
    does:
      'Il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 0,95 s (AVANCE_WINDUP) un cercle cuivre rouge 0xff8a4a de rayon FIXE 3,0 m (AVANCE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin : 13 dégâts non parables (AVANCE_DMG) SEULEMENT si une cible est dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) ET que l’ennemi n’a perdu aucun PV pendant l’armement (enemy.hp ≥ lockHp). Un seul coup au but (balle, mêlée, explosif) pendant les 0,95 s vide le cercle : il ne fait rien. En coop, l’hôte calcule pour tous. À la frappe : anneau 0xff8a4a de 3,0 m au point verrouillé, étincelles, son « slam ». Frappe 0,35 s (AVANCE_STRIKE), récupération 0,9 s (AVANCE_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Touche-le pendant les 0,95 s : un seul coup au but suffit, il n’a pas de bouclier. C’est l’inverse de LA RANCUNE, qui frappe si tu l’as blessée. Sans coup au but, sors du cercle de 3,0 m comme d’habitude. Attention : plusieurs L’AVANCE côte à côte demandent une touche chacune — si tu n’as qu’une cible par tir, sors du cercle plutôt que de compter sur le coup.',
    note:
      'Où le trouver : forcé en 7-03 LA FONTE DES CLOCHES (62), 7-04 LE PONT DE LAMES (63), 7-06 LES GOULOTTES (65) et 7-07 LE LABYRINTHE D’ÉTAIN (66) à (p.x − 4,6 ; −8,5) : un emplacement libre de plus, même effectif. C’est aussi le serviteur qu’invoque LE MANDAT en 7-10. Chapitre de première apparition : 7 LA PORTE DE CUIVRE (fromChapter 6). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-avance.',
    source: 'game-src/src/game/enemyRoster.ts (avance) ; enemies/enemies.ts (aiAvance, AVANCE_R, AVANCE_WINDUP, AVANCE_DMG, AVANCE_STRIKE, AVANCE_RECOVER) ; level/level.ts (V188_FORCED_AVANCE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'mandat',
    num: '04',
    name: 'LE MANDAT — 37e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '312 PV (468 EN COOP À ×1,5) · CODE COOP 37',
    where: '7-10 LA PORTE DE CUIVRE (niveau 69) · CHAPITRE 7 LA PORTE DE CUIVRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id mandat, 37e entrée, 8e gardien du chapitre 7) · enemies.ts (aiSalleMandat, mandatCircles, MANDAT_BOSS, roomBossVariantCode 37) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '312 PV · type invocation · type d’attaque : invocation · soin +40 PV · 1 500 points (CFG.salle) · garde 8 à 13 m à 0,5 × la vitesse de CFG.salle · sous-titre « L’ordre de la Porte »',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE MANDAT surgit à (x ; zDoor + 5 m). Vulnérable à tout moment : aucune coque, aucune fenêtre — tous les coups portent pendant tout le combat. Il garde 8 à 13 m à 0,5 × la vitesse de CFG.salle et orbite ; il attaque dès que sa recharge est finie et que tu es à moins de 26 m. Une seule attaque, LE MANDAT (L’ORDRE DE LA PORTE) : armement 1,2 s (MANDAT_WINDUP) ; trois cercles d’invocation cuivre 0xffb050 de rayon 1,8 m (MANDAT_R) — un centré sur le POINT VERROUILLÉ (ta position au début de l’armement, lockX / lockZ) et deux à 3,4 m (MANDAT_OFFSET) de part et d’autre sur l’axe perpendiculaire à l’axe gardien → point verrouillé. À la fin des 1,2 s : chaque cercle où aucune cible vivante ne se tient (à 1,8 m ou moins du centre, |Δy| < 2,6 m) invoque un L’AVANCE (summonerId = le gardien) au centre du cercle, dans la limite de deux serviteurs vivants à la fois (MANDAT_MAX_SERVANTS) et si le centre n’est pas dans un solide (world.pointSolid) ; un cercle tenu par le joueur (ou le coéquipier) est brisé et n’invoque rien. Aucun dégât direct : le danger, ce sont les serviteurs. En coop, l’hôte calcule pour tous. À la fin de l’armement : anneau 0xffb050 de 1,8 m sur chaque centre ; anneau 2,2 m et étincelles 0xffb050 sur chaque invocation. Frappe 0,35 s (MANDAT_STRIKE). Ensuite 1,2 s de récupération (MANDAT_RECOVER : anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 2,0 à 2,6 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'LE MANDAT : tiens un cercle — n’importe lequel — pendant les 1,2 s pour le briser, ou élimine le L’AVANCE invoqué (48 PV). Les trois cercles sont à 1,8 m de rayon : le point verrouillé et ses deux latéraux à 3,4 m sur la perpendiculaire ; les trois se couvrent entre eux (le centre d’un latéral est à 3,4 m du point verrouillé, donc hors du cercle central de 1,8 m). Deux serviteurs vivants au plus à la fois : tuer les L’AVANCE vide le plafond et rend les cercles suivants plus faciles à tenir. Comme il est vulnérable à tout moment, tire-lui dessus dès la sortie de sa zone : il n’y a pas de coque à attendre.',
    note:
      'Où le trouver : 7-10 LA PORTE DE CUIVRE (niveau 69), chapitre 7 LA PORTE DE CUIVRE (le champ chapter de bossData vaut 6, indice 0, donc chapitre affiché 7). LA PORTE DE CUIVRE passe de sept à huit gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-05 LE PÊNE, 7-06 LE LIEN, 7-07 LE PIGNON, 7-08 LE VANTAIL, 7-09 LE LOQUET, 7-10 LE MANDAT ; niveaux 62 à 69) ; les sept chapitres comptent 4/4/5/5/5/6/8 = 37 gardiens de salle, et LE MANDAT est le 8e du chapitre 7. Fiche du gardien de salle : #sim-room-boss-mandat ; fiche dans la page des gardiens : #gardien-mandat.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, mandat) ; enemies/enemies.ts (aiSalleMandat, mandatCircles, MANDAT_R, MANDAT_OFFSET, MANDAT_WINDUP, MANDAT_STRIKE, MANDAT_RECOVER, MANDAT_MAX_SERVANTS, roomBossVariantCode 37, MANDAT_BOSS) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'cadran',
    num: '05',
    name: 'LE CADRAN — 54e DISPOSITION DE SALLE',
    badge: 'TOUR DE 8 BLOCS DE LAITON DE 1,2 m SUR UN RAYON DE 3,0 m (CARDINAUX 1,2 m, DIAGONAUX 1,9 m) · MOYEU 1,0 × 1,1 × 1,0 m · AIGUILLE 0,4 × 0,8 × 2,4 m · 7-02 ET 7-10',
    where: '7-02 LES PASSAGES (61, LA PORTE DE CUIVRE) · 7-10 LA PORTE DE CUIVRE (69, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout cadran, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 61 et 69, layoutBlocks, dressV188Layout), levels.ts (ROOM_LAYOUT_COUNT = 54)',
    stats: 'tour : 8 blocs de 1,2 × 1,2 × 1,2 m sur un rayon de 3,0 m autour de (x ; zc = −0,62 l) — 4 cardinaux bas (sy 1,2) et 4 diagonaux hauts (sy 1,9) · moyeu : 1,0 × 1,1 × 1,0 m à z = zc · aiguille : 0,4 × 0,8 × 2,4 m à z = zc − 1,4 m (vers le fond) · base au sol rayée jaune et noir (bande « danger ») · liserés cuivre 0xffb050 et patine 0x8ce8d0',
    does:
      'Un cadran de laiton posé derrière la herse, centre à z = −0,62 l : le tour, huit blocs SOLIDES de 1,2 × 1,2 × 1,2 m dont les centres sont à 3,0 m du centre (x + sin(a) × 3,0 ; zc − cos(a) × 3,0, a = k × π/4) — les quatre blocs cardinaux (k pair) sont bas (1,2 m de haut), les quatre blocs diagonaux (k impair) sont hauts (1,9 m) ; le moyeu central, 1,0 × 1,1 × 1,0 m à z = zc ; l’aiguille, 0,4 × 0,8 × 2,4 m, du moyeu vers le fond (z = zc − 1,4 m). Chaque bloc repose sur une bande au sol rayée « danger » (floorBand hazard). On passe entre les blocs du tour ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Décor non solide (dressV188Layout) : liseré de cuivre 0xffb050 sur les quatre blocs cardinaux, liseré de patine 0x8ce8d0 sur les quatre blocs diagonaux et sur le moyeu, liseré de cuivre sur l’aiguille et halo de patine à sa pointe, halo de cuivre au moyeu, brume basse de patine et une lampe pulsée de cuivre au-dessus du moyeu — kits existants, aucun shader neuf.',
    counter:
      'On passe entre les blocs du tour : les huit blocs, le moyeu et l’aiguille sont solides, mais les intervalles entre les blocs restent ouverts. Le sas d’entrée et l’arène du gardien (z ≥ −0,34 l) restent libres ; en 7-10, l’arène du gardien LE MANDAT est devant la herse, le cadran derrière.',
    note:
      'Où la trouver : 7-02 LES PASSAGES (61) et 7-10 LA PORTE DE CUIVRE (69) seulement. 7-02 quitte LE TRÉPIED, qui reste en 7-09 LE GRAND PASSAGE (68) ; 7-10 quitte LA CLEF, qui reste en 7-07 LE LABYRINTHE D’ÉTAIN (66). LE CARREFOUR reste en 6-05 L’HORLOGE MÈRE (54) ; LE CROISILLON reste en 5-09 LE SANCTUAIRE (48) ; LE CHAS reste en 7-08 LA FORGE DES PORTES (67). La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-cadran.',
    source: 'game-src/src/game/level/level.ts (RoomLayout cadran, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 61 et 69, layoutBlocks, dressV188Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 54) ; src/data/gameLayouts.ts (LE CADRAN, 7-02 et 7-10 ; LE TRÉPIED, 7-09 ; LA CLEF, 7-07 ; LE CARREFOUR, 6-05 ; LE CROISILLON, 5-09 ; LE CHAS, 7-08).',
  },
  {
    id: 'visuel',
    num: '06',
    name: 'LA PASSE VISUELLE — LAITON PATINÉ DANS LES AMBIANCES SOMBRES DU CUIVRE (INDICES 8, 9 ET 10)',
    badge: 'LAITON TIRÉ VERS LA PATINE 0x8fd8c0 : 10 % (INDICE 8), 14 % (INDICE 9), 20 % (INDICE 10) · RUGOSITÉ +0,04 / +0,07 / +0,10 · ENVIRONNEMENT ×0,94 / ×0,90 / ×0,86',
    where: 'AMBIANCE 8 NUIT DE BRAISES ÉTOUFFÉES · AMBIANCE 9 REFLUX DE CUIVRE · AMBIANCE 10 SALLE DES VOLANTS · MATIÈRE « BRASS » (BLOCS DE DISPOSITIONS, PONTS DE CUIVRE)',
    role: 'level/level.ts (surfaceBase, surfaceMat) · engine/renderData.ts (ambienceIndexForLevel)',
    stats: 'patine 0x8fd8c0 · mélange 10 % / 14 % / 20 % · rugosité +0,04 / +0,07 / +0,10 · environnement ×0,94 / ×0,90 / ×0,86 · qualité moyenne et haute · aucun décor retiré, aucune lampe ajoutée',
    does:
      'Dans les ambiances 8 (NUIT DE BRAISES ÉTOUFFÉES), 9 (REFLUX DE CUIVRE) et 10 (SALLE DES VOLANTS), la couleur du laiton (kind « brass », matière des blocs de dispositions comme des ponts de cuivre) est tirée vers la patine 0x8fd8c0 de 10 % (ambiance 8), 14 % (ambiance 9) et 20 % (ambiance 10) ; la rugosité du même laiton augmente de +0,04 / +0,07 / +0,10 et sa réflexion d’environnement est multipliée par 0,94 / 0,90 / 0,86 (surfaceMat, qualité moyenne et haute). Aucune couleur de mur, de sol ou de plafond n’est touchée, aucun décor n’est retiré, aucune collision n’est changée.',
    counter:
      'Rien ne change pour le joueur : seuls la teinte et le poli du laiton changent. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond n’est touché ; la salle de trame 6-06 LE CARILLON (55) n’est pas touchée.',
    note:
      'Où : les salles qui empruntent l’ambiance 8 (une partie des lots des chapitres 3 et 4, NUIT DE BRAISES ÉTOUFFÉES), l’ambiance 9 (les niveaux du lot du chapitre 7 : 7-03 et 7-10, REFLUX DE CUIVRE, lus dans ambienceIndexForLevel) et l’ambiance 10 (le chapitre 6 LA MACHINE-MONDE hors 6-06, SALLE DES VOLANTS). Les autres ambiances gardent le laiton d’origine. Fiche : #design-v188.',
    source: 'game-src/src/game/level/level.ts (surfaceBase, surfaceMat, kind « brass ») ; engine/renderData.ts (ambienceIndexForLevel, AMBIENCES : indice 8 NUIT DE BRAISES ÉTOUFFÉES, indice 9 REFLUX DE CUIVRE, indice 10 SALLE DES VOLANTS, indice 11 SEUIL DE PATINE).',
  },
];

export const V188_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '133 (130 → 133 : LE RÉPONS, LE DÉCLIC, L’AVANCE)'],
  ['DISPOSITIONS', '54 (53 → 54 : LE CADRAN)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '37 (36 → 37 : LE MANDAT, code coop 37)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 5 / 6 / 8 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 6, LA PORTE DE CUIVRE 8) ; LE MANDAT est le 8e du chapitre 7'],
  ['BOSS', '107 (70 + 37)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '37/37 (36/36 → 37/37 ; titre « BOSS DE SALLE (v1.26-v1.88) »)'],
  ['FAMILLES', '133 espèces : contact 15, projectile 22, cercle fixe 6 (+1 : LE RÉPONS), cercle mouvant 9, conditionnel 28 (+2 : LE DÉCLIC, L’AVANCE), géométrie 11, charge 3, cône 4, saut 4, explosion 4, piège 5, contrôle 11, soutien 8, invocation 3'],
  ['PLAFOND tg', '18 cercles (inchangé ; LE RÉPONS 1 cercle or blanc 0xfff0c8 de 3,0 m, LE DÉCLIC 1 cercle vert d’eau 0xa8ffd8 de 3,0 m avec parryWindow, L’AVANCE 1 cercle cuivre rouge 0xff8a4a de 3,0 m, LE MANDAT 3 cercles cuivre 0xffb050 de 1,8 m puis anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour LE RÉPONS, LE DÉCLIC et L’AVANCE (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['TRAME', 'aucune mesure de trame v1.88 ; dernier relevé réel : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.88'],
  ['VERSION', '1.88.0 — 2026-12-29'],
];

export const V188_VERDICT = {
  intro:
    'La v1.88.0 ajoute trois espèces (LE RÉPONS, LE DÉCLIC, L’AVANCE ; 130 → 133), un 37e gardien de salle (LE MANDAT, 7-10 LA PORTE DE CUIVRE, chapitre 7 LA PORTE DE CUIVRE, 312 PV, type invocation, soin +40 PV, code coop 37 ; musée 36/36 → 37/37), une 54e disposition de salle (LE CADRAN, 7-02 LES PASSAGES et 7-10 LA PORTE DE CUIVRE ; 7-02 quitte LE TRÉPIED, qui reste en 7-09 ; 7-10 quitte LA CLEF, qui reste en 7-07) et une passe visuelle (le laiton des dispositions tiré vers la patine 0x8fd8c0 et un peu plus mat dans les ambiances sombres du cuivre, indices 8, 9 et 10), sans aucun changement de gameplay et sans décor retiré. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement libre de plus change de type dans douze niveaux (5-04, 5-05, 5-08, 5-09, 6-03, 6-07, 6-09, 6-10, 7-03, 7-04, 7-06 et 7-07), 7-02 et 7-10 passent au CADRAN (LE TRÉPIED reste à 7-09 ; LA CLEF reste à 7-07), 7-10 gagne un gardien de salle, la coop reçoit la variante 37 et les télégraphes des trois espèces et du gardien par le champ tg. Compteurs : 133 espèces, 54 dispositions, 70 niveaux, 37 gardiens (4/4/5/5/5/6/8), 107 boss (70 + 37), 57 crânes, musée 37/37. Version 1.88.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 133 ; LE RÉPONS forcé en 5-04/5-05/5-08/5-09, LE DÉCLIC en 6-03/6-07/6-09/6-10, L’AVANCE en 7-03/7-04/7-06/7-07 ; Survie vague 12) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 54 clés ; roomLayoutFor : 61 et 69 = LE CADRAN, 7-09 = LE TRÉPIED, 7-07 = LA CLEF, 6-05 = LE CARREFOUR, 5-09 = LE CROISILLON, 7-08 = LE CHAS), ROOM_BOSSES.length = 37 (répartition par chapitre 4/4/5/5/5/6/8), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.88.0. La famille de chaque espèce est relue dans enemyRoster.ts et enemies.ts : LE RÉPONS est en cercle fixe verrouillé (cercle fixe 6), LE DÉCLIC et L’AVANCE en dégâts conditionnels (conditionnel 28) ; #familles recompte 133 espèces.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : la variante 37 et les télégraphes tg sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site. Les légendes des captures v188-a, v188-b et v188-c sont les textes fournis avec les images et n’ont pas été réécrites. Le lot ne publie aucune mesure de trame pour la v1.88 : le tableau #render-perf-v188-table n’existe pas et aucun chiffre de trame v1.88 n’est avancé ; il n’existe aucun relevé v1.81 à v1.88. Le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro).',
  verdict:
    'VERDICT : LE RÉPONS (131e espèce, 47 PV, 2,9 m/s, cercle or blanc 0xfff0c8 de 3,0 m au point verrouillé, 0,95 s, 13 dégâts, puis le même cercle reprend 0,55 s et frappe encore 13 dégâts, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LE DÉCLIC (132e espèce, 50 PV, 2,8 m/s, garde 4 à 7 m, cercle vert d’eau 0xa8ffd8 de 3,0 m, 1,0 s, 14 dégâts ; PARABLE dès 0,6 s : coup de mêlée (F) face à elle à moins de 3,6 m → étourdie 2,4 s, 8 PV, cercle annulé, 0,35 s / 0,9 s, recharge 2,4 à 3,2 s), L’AVANCE (133e espèce, 48 PV, 2,9 m/s, cercle cuivre rouge 0xff8a4a de 3,0 m, 0,95 s, 13 dégâts seulement si tu es dedans ET qu’il n’a perdu aucun PV pendant l’armement, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LE MANDAT (37e gardien, 7-10 LA PORTE DE CUIVRE, 312 PV, vulnérable à tout moment, LE MANDAT : 1,2 s, trois cercles 0xffb050 de 1,8 m — le point verrouillé et deux latéraux à 3,4 m sur la perpendiculaire —, chaque cercle vide invoque un L’AVANCE dans la limite de deux serviteurs vivants, un cercle tenu est brisé, aucun dégât direct, frappe 0,35 s, récupération 1,2 s, recharge 2,0 à 2,6 s, soin +40 PV, code coop 37), LE CADRAN (54e disposition, tour de huit blocs de laiton sur un rayon de 3,0 m, moyeu et aiguille, 7-02 et 7-10) et la passe visuelle (laiton tiré vers la patine 0x8fd8c0 de 10 / 14 / 20 % et plus mat en ambiances 8, 9 et 10) sont dans game-src du build 1.88.0. Ces faits sont lus dans le code et recomptés.',
};

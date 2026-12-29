// Lecture v1.87 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE PIGNON, la 53e disposition LA CLEF et la passe visuelle (seuil de gardien).
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts).

export interface V187Check {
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

export const V187_CHECKS: V187Check[] = [
  {
    id: 'faraud',
    num: '01',
    name: 'LE FARAUD — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '128e ESPÈCE · 45 PV (68 EN COOP À ×1,5)',
    where: '5-02 LES COLONNES (41) · 5-03 LE CHŒUR DE MARBRE (42) · 5-07 LE TRÔNE VIDE (46) · 5-10 L’ŒIL DE DIEU (49) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type faraud, vague v1.87) · enemies.ts (aiFaraud, FARAUD_R, FARAUD_WINDUP, FARAUD_DMG)',
    stats: '45 PV · 2,9 m/s · rayon 0,62 m · hauteur 2,02 m · headY 1,75 · headR 0,32 · couleur 0xffd23a · cadavre 0x4a3a12 · soin 20 · 545 points · garde 8 à 13 m',
    does:
      'Il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (FARAUD_WINDUP) un cercle or 0xffd23a de rayon FIXE 3,0 m (FARAUD_R) centré sur ta position au début de l’armement (lockX / lockZ) ; le cercle ne bouge plus. À la fin des 1,0 s : 13 dégâts non parables (FARAUD_DMG) SEULEMENT si tu es encore dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) ET que tu n’as aucune blessure — tous tes PV pleins (player.health ≥ player.maxHealth − 0,001). Une seule égratignure, et son cercle ne fait rien. En coop, l’hôte calcule pour tous : la condition « intact » est lue sur les PV du joueur de l’hôte, et le coéquipier est frappé s’il est dans le cercle. À la frappe : anneau or de 3,0 m au point verrouillé, étincelles 0xffd23a, son « slam ». Frappe 0,35 s (FARAUD_STRIKE), récupération 0,9 s (FARAUD_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Deux solutions : sors du cercle de 3,0 m pendant les 1,0 s, ou fais-toi entamer avant la fin de l’armement (une touche d’un autre ennemi, une flaque, une mine) : dès que tes PV ne sont plus pleins, son cercle est sans effet. À PV pleins, ne reste pas dedans : un dash au bon moment te sort aussi du cercle. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (45 PV).',
    note:
      'Où le trouver : forcé en 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42), 5-07 LE TRÔNE VIDE (46) et 5-10 L’ŒIL DE DIEU (49) à (p.x − 0,5 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-faraud.',
    source: 'game-src/src/game/enemyRoster.ts (faraud) ; enemies/enemies.ts (aiFaraud, FARAUD_R, FARAUD_WINDUP, FARAUD_DMG, FARAUD_STRIKE, FARAUD_RECOVER) ; level/level.ts (V187_FORCED_FARAUD) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'bielle',
    num: '02',
    name: 'LA BIELLE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '129e ESPÈCE · 52 PV (78 EN COOP À ×1,5)',
    where: '6-02 LES GRANDS ROUAGES (51) · 6-04 LE CONVOYEUR CÉLESTE (53) · 6-05 L’HORLOGE MÈRE (54) · 6-08 LA DYNAMO (57) · CHAPITRE 6 LA MACHINE-MONDE PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type bielle, vague v1.87) · enemies.ts (aiBielle, bielleDiscs, BIELLE_R, BIELLE_HALF, BIELLE_SPEED, BIELLE_REACH, BIELLE_SPLIT, BIELLE_DMG)',
    stats: '52 PV · 2,8 m/s · rayon 0,64 m · hauteur 2,06 m · headY 1,78 · headR 0,32 · couleur 0x6ab8ff · cadavre 0x18304a · soin 21 · 560 points · garde 8 à 13 m',
    does:
      'Elle garde 8 à 13 m à vue (2,8 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,0 s (BIELLE_WINDUP) un cercle bleu acier 0x6ab8ff de rayon FIXE 3,0 m (BIELLE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin des 1,0 s, le cercle se fend : deux disques de 1,4 m (BIELLE_HALF) partent du centre verrouillé, de part et d’autre le long de l’axe bielle → point verrouillé, à 10,0 m/s (BIELLE_SPEED), et parcourent 6,0 m chacun (BIELLE_REACH) en 0,6 s (BIELLE_SPLIT). Pendant cette course : 14 dégâts non parables (BIELLE_DMG) au premier contact (≤ 1,4 m d’un disque, |Δy| < 2,6 m ; une seule fois par attaque). Le centre est balayé au tout début de la course. En coop, l’hôte calcule pour tous ; le coéquipier est blessé au premier contact d’un disque (une fois par attaque). Récupération 0,9 s (BIELLE_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Ne recule pas dans l’axe : les deux disques filent justement le long de l’axe bielle → toi, de part et d’autre de ton point verrouillé. Fais un pas de côté (perpendiculaire à l’axe) dès le début des 0,6 s de course, ou dash dedans : le dash te rend intouchable. Après la course, elle reste 0,9 s sans rien faire : c’est la fenêtre pour la tuer (52 PV).',
    note:
      'Où la trouver : forcée en 6-02 LES GRANDS ROUAGES (51), 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L’HORLOGE MÈRE (54) et 6-08 LA DYNAMO (57) à (p.x + 5,6 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 6 LA MACHINE-MONDE (fromChapter 5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-bielle.',
    source: 'game-src/src/game/enemyRoster.ts (bielle) ; enemies/enemies.ts (aiBielle, bielleDiscs, BIELLE_R, BIELLE_WINDUP, BIELLE_HALF, BIELLE_SPEED, BIELLE_REACH, BIELLE_SPLIT, BIELLE_DMG, BIELLE_RECOVER) ; level/level.ts (V187_FORCED_BIELLE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'coulis',
    num: '03',
    name: 'LE COULIS — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '130e ESPÈCE · 49 PV (74 EN COOP À ×1,5)',
    where: '7-02 LES PASSAGES (61) · 7-05 LA SALLE DES SERRURES (64) · 7-08 LA FORGE DES PORTES (67) · 7-10 LA PORTE DE CUIVRE (69) · CHAPITRE 7 LA PORTE DE CUIVRE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type coulis, vague v1.87) · enemies.ts (aiCoulis, coulisMarks, COULIS_HALF, COULIS_STEP, COULIS_COUNT, COULIS_DMG)',
    stats: '49 PV · 2,9 m/s · rayon 0,62 m · hauteur 2,02 m · headY 1,75 · headR 0,32 · couleur 0xf0f0ff · cadavre 0x34343a · soin 20 · 555 points · garde 8 à 13 m',
    does:
      'Il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (COULIS_WINDUP) un trait latéral : onze disques 0xf0f0ff de 1,0 m (COULIS_HALF), espacés de 1,8 m (COULIS_STEP, k de −5 à +5), alignés perpendiculairement à l’axe coulis → toi et centrés sur ta position au début de l’armement (lockX / lockZ) — le disque central est sous tes pieds. À la fin : 13 dégâts non parables (COULIS_DMG) si tu es à 1,0 m ou moins du centre de l’un des onze disques (|Δy| < 2,6 m). Le trait barre la salle dans la largeur, pas dans la profondeur. En coop, l’hôte calcule pour tous ; le coéquipier est blessé dans la bande. À la frappe : anneau 0xf0f0ff de 1,0 m sur chacun des onze centres, étincelles, son « slam ». Frappe 0,35 s (COULIS_STRIKE), récupération 0,9 s (COULIS_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Le trait est perpendiculaire à l’axe coulis → toi : il passe sous tes pieds et s’étend à gauche et à droite, jusqu’aux murs. Avance vers lui ou recule pendant les 1,0 s (un pas de 1,5 m suffit) : tu passes entre deux disques, hors de la bande. Ne cherche pas à sortir par le côté : le trait va jusqu’aux murs. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (49 PV).',
    note:
      'Où le trouver : forcé en 7-02 LES PASSAGES (61), 7-05 LA SALLE DES SERRURES (64), 7-08 LA FORGE DES PORTES (67) et 7-10 LA PORTE DE CUIVRE (69) à (p.x + 5,0 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 7 LA PORTE DE CUIVRE (fromChapter 6). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-coulis.',
    source: 'game-src/src/game/enemyRoster.ts (coulis) ; enemies/enemies.ts (aiCoulis, coulisMarks, COULIS_HALF, COULIS_STEP, COULIS_COUNT, COULIS_WINDUP, COULIS_DMG, COULIS_STRIKE, COULIS_RECOVER) ; level/level.ts (V187_FORCED_COULIS) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'pignon',
    num: '04',
    name: 'LE PIGNON — 36e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '318 PV (477 EN COOP À ×1,5) · CODE COOP 36',
    where: '7-07 LE LABYRINTHE D’ÉTAIN (niveau 66) · CHAPITRE 7 LA PORTE DE CUIVRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id pignon, 36e entrée, 7e gardien du chapitre 7) · enemies.ts (aiSallePignon, pignonTeeth, PIGNON_BOSS, roomBossVariantCode 36) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '318 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 8 à 13 m à 0,5 × la vitesse de CFG.salle · sous-titre « L’engrenage qui mord »',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE PIGNON surgit à (x ; zDoor + 5 m). Vulnérable à tout moment : aucune coque, aucune fenêtre — tous les coups portent pendant tout le combat. Il garde 8 à 13 m et orbite ; il attaque dès que sa recharge est finie et que tu es à moins de 26 m. Une seule attaque, LA ROUE DENTÉE : armement 1,2 s (PIGNON_WINDUP) ; six disques de cuivre 0xffc070 à liseré sombre de rayon 1,3 m (PIGNON_DISC), dont les centres sont sur un anneau de 3,6 m de rayon (PIGNON_RING) autour du POINT VERROUILLÉ (ta position au début de l’armement, lockX / lockZ), répartis tous les 60° sur l’axe gardien → point verrouillé ; la roue fait un sixième de tour (60°) pendant les 1,2 s du télégraphe, dans le sens des aiguilles d’une montre (PIGNON_SPIN = π/3 / 1,2 ≈ 0,8727 rad/s). À la fin : 14 dégâts non parables (PIGNON_DMG) si tu es à 1,3 m ou moins de l’un des six centres à cet instant (|Δy| < 2,6 m). Le centre est sûr : à 2,3 m ou moins du point verrouillé (3,6 − 1,3), aucune dent ne t’atteint ; l’extérieur aussi : au-delà de 4,9 m du point verrouillé (3,6 + 1,3). Entre les deux, reste dans le creux entre deux dents ou sors de l’anneau. En coop, l’hôte calcule pour tous ; le coéquipier est blessé dans l’un des six disques. À la frappe : anneaux de cuivre aux six centres, étincelles 0xffc070, son « slam ». Frappe 0,35 s (PIGNON_STRIKE). Ensuite 1,3 s de récupération (PIGNON_RECOVER : anneau doré 0xffe08a de 1,5 à 2,5 m, au gardien), recharge 1,6 à 2,2 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'LA ROUE DENTÉE : reste au centre (à 2,3 m ou moins du point verrouillé : aucune dent ne t’atteint) ou recule au-delà de 4,9 m. Entre les deux, mets-toi dans le creux entre deux dents — la roue tourne de 60° en 1,2 s. Comme il est vulnérable à tout moment, tire-lui dessus dès la sortie de sa zone : il n’y a pas de coque à attendre.',
    note:
      'Où le trouver : 7-07 LE LABYRINTHE D’ÉTAIN (niveau 66), chapitre 7 LA PORTE DE CUIVRE (le champ chapter de bossData vaut 6, indice 0, donc chapitre affiché 7). LA PORTE DE CUIVRE passe de six à sept gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-05 LE PÊNE, 7-06 LE LIEN, 7-07 LE PIGNON, 7-08 LE VANTAIL, 7-09 LE LOQUET ; niveaux 62, 63, 64, 65, 66, 67 et 68) ; les sept chapitres comptent 4/4/5/5/5/6/7 = 36 gardiens de salle, et LE PIGNON est le 7e du chapitre 7. Fiche du gardien de salle : #sim-room-boss-pignon ; fiche dans la page des gardiens : #gardien-pignon.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, pignon) ; enemies/enemies.ts (aiSallePignon, pignonTeeth, groundRings, PIGNON_RING, PIGNON_DISC, PIGNON_WINDUP, PIGNON_SPIN, PIGNON_DMG, PIGNON_STRIKE, PIGNON_RECOVER, roomBossVariantCode 36, PIGNON_BOSS) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'clef',
    num: '05',
    name: 'LA CLEF — 53e DISPOSITION DE SALLE',
    badge: 'SEPT BLOCS SOLIDES DE LAITON · TIGE 1,2 × 1,6 × min(4,6 ; 0,16 l) · ANNEAU AU FOND 5,6 × 4,2 m · DEUX DENTS · 7-07 ET 7-10',
    where: '7-07 LE LABYRINTHE D’ÉTAIN (66, LA PORTE DE CUIVRE) · 7-10 LA PORTE DE CUIVRE (69, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout clef, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 66 et 69, layoutBlocks, dressV187Layout), levels.ts (ROOM_LAYOUT_COUNT = 53)',
    stats: '7 blocs solides · tige : x, z = −0,64 l, 1,2 × 1,6 × min(4,6 ; 0,16 l) m · anneau au fond : 4 blocs de 2,4 m de haut (2 côtés de 1,3 × 4,2 m à x ± 2,15 m, 2 traverses de 3,0 × 1,3 m) → cadre de 5,6 × 4,2 m, ouverture intérieure 3,0 × 1,6 m · 2 dents : x ± 1,6 m, 2,0 × 1,5 × 1,2 m · liserés cuivre 0xffb050 et vert-de-gris 0x8ce8d0',
    does:
      'Sept volumes SOLIDES de laiton, posés derrière la herse : la tige centrale (x, z = cz = −0,64 l ; 1,2 m de large, 1,6 m de haut, longueur sz = min(4,6 ; 0,16 l)) ; l’anneau au fond, quatre blocs de 2,4 m de haut — deux côtés de 1,3 m d’épaisseur et 4,2 m de long à x ± 2,15 m (z = bz), une traverse avant et une traverse arrière de 3,0 × 1,3 m (z = zf et z = bz − 1,45 m), soit un cadre de 5,6 m de large sur 4,2 m de long (ouverture intérieure 3,0 × 1,6 m) centré sur l’axe, avec zf = cz − sz/2 − 0,3 m et bz = zf − 1,45 m ; les deux dents latérales (x ± 1,6 m ; 2,0 × 1,5 × 1,2 m) près de l’avant de la tige (z = cz + sz/2 − 0,9 m). On passe sur les côtés (|x| > 2,6 m) ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Décor non solide (dressV187Layout) : liserés de cuivre 0xffb050 sur la tige et les barres de l’anneau, liserés vert-de-gris 0x8ce8d0 et halos sur les dents, halos, brume basse et une lampe — kits existants, aucun shader neuf.',
    counter:
      'On contourne la clef par les côtés (|x| > 2,6 m ou plus) : les sept blocs sont solides. Le sas d’entrée et l’arène du gardien (z ≥ −0,34 l) restent libres ; en 7-07, l’arène du gardien LE PIGNON est devant la herse, la clef derrière.',
    note:
      'Où la trouver : 7-07 LE LABYRINTHE D’ÉTAIN (66) et 7-10 LA PORTE DE CUIVRE (69) seulement. 7-07 quitte LE CARREFOUR, qui reste en 6-05 L’HORLOGE MÈRE (54) ; 7-10 quitte LE CROISILLON, qui reste en 5-09 LE SANCTUAIRE (48). LE TRÉPIED reste en 7-02 LES PASSAGES (61) et 7-09 LE GRAND PASSAGE (68) ; LE CHAS reste en 7-08 LA FORGE DES PORTES (67). La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-clef.',
    source: 'game-src/src/game/level/level.ts (RoomLayout clef, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 66 et 69, layoutBlocks, dressV187Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 53) ; src/data/gameLayouts.ts (LA CLEF, 7-07 et 7-10 ; LE CARREFOUR, 6-05 ; LE CROISILLON, 5-09 ; LE TRÉPIED, 7-02 et 7-09 ; LE CHAS, 7-08).',
  },
  {
    id: 'visuel',
    num: '06',
    name: 'LA PASSE VISUELLE — SEUIL DE GARDIEN DEVANT LA HERSE DES 36 SALLES À GARDIEN',
    badge: '36 SALLES À GARDIEN · 2 BANDES AU SOL, 2 MONTANTS SUR LES PAROIS, 1 HALO · TEINTÉ PAR L’AMBIANCE · AUCUNE LAMPE DYNAMIQUE',
    where: 'LES 36 SALLES À GARDIEN (ROOM_BOSSES, du 1-03 LE TREUIL au 7-07 LE PIGNON) · SEUIL zDoor = −0,34 × LONGUEUR · À L’APLOMB DE LA HERSE',
    role: 'level/level.ts (buildLevel, bloc if (roomBossForLevel(info.index))) · engine/renderData.ts (ambienceIndexForLevel)',
    stats: 'bandes au sol : w × 2 − 1,8 m de large, 0,12 m de profondeur, à zDoor + 0,45 (opacité 0,5) et zDoor − 0,45 (0,32) · montants : 0,12 × 1,6 × 0,14 m à x ± (w − 0,25), y = 1,1, opacité 0,45 · halo : 5,0 × 2,4 m, opacité 0,14, à (x ; 2,6 ; zDoor)',
    does:
      'Dans les 36 salles à gardien, à l’aplomb de la herse (zDoor = −0,34 l) : deux bandes lumineuses au sol (w × 2 − 1,8 m de large, 0,12 m de profondeur, à zDoor + 0,45 et zDoor − 0,45, opacité 0,5 et 0,32), deux montants lumineux sur les parois (0,12 × 1,6 × 0,14 m à x ± (w − 0,25), y = 1,1, opacité 0,45) et un halo au-dessus de la herse (5,0 × 2,4 m, opacité 0,14). La teinte suit l’ambiance de la salle (ambienceIndexForLevel : 0xff9a70, 0x9ad8ff, 0xffb060, 0xc8a0ff, 0xffe6a8, 0x8af0e4, 0xffc080, 0xffb070, 0xffc890, 0xa8e8e0, 0xbfe0ff). Décor non solide, aucune lampe dynamique en plus, aucun décor retiré, aucune collision changée.',
    counter:
      'Rien ne change pour le joueur : la herse d’une salle à gardien se lit de loin, au sol et sur les parois, avant même que le gardien ne tombe. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond n’est touché ; la salle de trame 6-06 LE CARILLON (55) n’est pas touchée.',
    note:
      'Où : les 36 salles à gardien de ROOM_BOSSES (quatre dans LE PRÉLUDE, quatre dans LE COFFRE, cinq dans LA FOURNAISE, cinq dans L’ABÎME, cinq dans LE PANTHÉON, six dans LA MACHINE-MONDE, sept dans LA PORTE DE CUIVRE). Les salles sans gardien de salle ne reçoivent pas ce seuil. Fiche : #design-v187.',
    source: 'game-src/src/game/level/level.ts (buildLevel, roomBossForLevel, lightBar, addGlow, ambienceIndexForLevel, zDoor = −0,34 l) ; engine/renderData.ts (ambienceIndexForLevel).',
  },
];

export const V187_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '130 (127 → 130 : LE FARAUD, LA BIELLE, LE COULIS)'],
  ['DISPOSITIONS', '53 (52 → 53 : LA CLEF)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '36 (35 → 36 : LE PIGNON, code coop 36)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 5 / 6 / 7 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 6, LA PORTE DE CUIVRE 7) ; LE PIGNON est le 7e du chapitre 7'],
  ['BOSS', '106 (70 + 36)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '36/36 (35/35 → 36/36 ; titre « BOSS DE SALLE (v1.26-v1.87) »)'],
  ['FAMILLES', '130 espèces : contact 15, projectile 22, cercle fixe 5, cercle mouvant 9 (+1 : LA BIELLE), conditionnel 26 (+1 : LE FARAUD), géométrie 11 (+1 : LE COULIS), charge 3, cône 4, saut 4, explosion 4, piège 5, contrôle 11, soutien 8, invocation 3'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 cercle or 0xffd23a de 3,0 m pour LE FARAUD, 1 cercle bleu acier 0x6ab8ff de 3,0 m puis 2 disques de 1,4 m pour LA BIELLE, 11 disques 0xf0f0ff de 1,0 m pour LE COULIS, 6 disques de cuivre 0xffc070 de 1,3 m pour LE PIGNON, puis anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour LE FARAUD, LA BIELLE et LE COULIS (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['TRAME', 'aucune mesure de trame v1.87 ; dernier relevé réel : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.87'],
  ['VERSION', '1.87.0 — 2026-12-29'],
];

export const V187_VERDICT = {
  intro:
    'La v1.87.0 ajoute trois espèces (LE FARAUD, LA BIELLE, LE COULIS ; 127 → 130), un 36e gardien de salle (LE PIGNON, 7-07 LE LABYRINTHE D’ÉTAIN, chapitre 7 LA PORTE DE CUIVRE, 318 PV, type zone, soin +40 PV, code coop 36 ; musée 35/35 → 36/36), une 53e disposition de salle (LA CLEF, 7-07 LE LABYRINTHE D’ÉTAIN et 7-10 LA PORTE DE CUIVRE ; 7-07 quitte LE CARREFOUR, qui reste en 6-05 ; 7-10 quitte LE CROISILLON, qui reste en 5-09) et une passe visuelle (un seuil de gardien devant la herse des 36 salles à gardien : deux bandes au sol, deux montants sur les parois, un halo, teintés par l’ambiance, sans lampe dynamique), sans aucun changement de gameplay et sans décor retiré. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement libre de plus change de type dans douze niveaux (5-02, 5-03, 5-07, 5-10, 6-02, 6-04, 6-05, 6-08, 7-02, 7-05, 7-08 et 7-10), 7-07 et 7-10 passent à LA CLEF (LE CARREFOUR reste à 6-05 ; LE CROISILLON reste à 5-09), 7-07 gagne un gardien de salle, la coop reçoit la variante 36 et les télégraphes des trois espèces et du gardien par le champ tg. LE TRÉPIED reste en 7-02 et 7-09, LE CHAS reste en 7-08 ; la 6-06 LE CARILLON garde son décor et son tirage. Compteurs : 130 espèces, 53 dispositions, 70 niveaux, 36 gardiens (4/4/5/5/5/6/7), 106 boss (70 + 36), 57 crânes, musée 36/36. Version 1.87.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 130 ; LE FARAUD forcé en 5-02/5-03/5-07/5-10, LA BIELLE en 6-02/6-04/6-05/6-08, LE COULIS en 7-02/7-05/7-08/7-10 ; Survie vague 12) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 53 clés ; roomLayoutFor : 66 et 69 = LA CLEF, 6-05 = LE CARREFOUR, 5-09 = LE CROISILLON, 7-02 et 7-09 = LE TRÉPIED, 7-08 = LE CHAS), ROOM_BOSSES.length = 36 (répartition par chapitre 4/4/5/5/5/6/7), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.87.0. La famille de chaque espèce est relue dans enemyRoster.ts et enemies.ts : LE FARAUD est en dégâts conditionnels (conditionnel 26), LA BIELLE en cercle qui se fend (cercle mouvant 9), LE COULIS en rangée de disques en travers (géométrie 11) ; #familles recompte 130 espèces.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : la variante 36 et les télégraphes tg sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v187-a, v187-b et v187-c ont été ouvertes et regardées une par une avant rédaction des légendes : la capture v187-a (5-02 LES COLONNES) montre un grand panneau rouge au premier plan, des arcs or et rose au sol et la foule de la salle, mais LE FARAUD n’y est pas lisible. Le lot ne publie aucune mesure de trame pour la v1.87 : le tableau #render-perf-v187-table n’existe pas et aucun chiffre de trame v1.87 n’est avancé ; il n’existe aucun relevé v1.81, v1.82, v1.83, v1.84, v1.85, v1.86 ni v1.87. Le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro).',
  verdict:
    'VERDICT : LE FARAUD (128e espèce, 45 PV, 2,9 m/s, cercle or 0xffd23a de 3,0 m au point verrouillé, 1,0 s, 13 dégâts seulement si tu es dans le cercle ET intact — tous tes PV pleins —, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LA BIELLE (129e espèce, 52 PV, 2,8 m/s, cercle bleu acier 0x6ab8ff de 3,0 m, 1,0 s, puis deux disques de 1,4 m filant de part et d’autre le long de l’axe à 10,0 m/s sur 6,0 m en 0,6 s, 14 dégâts non parables au premier contact, 0,9 s / recharge 2,8 à 3,6 s), LE COULIS (130e espèce, 49 PV, 2,9 m/s, onze disques 0xf0f0ff de 1,0 m espacés de 1,8 m en travers de la salle, 1,0 s, 13 dégâts non parables dans la bande, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LE PIGNON (36e gardien, 7-07 LE LABYRINTHE D’ÉTAIN, 318 PV, vulnérable à tout moment, LA ROUE DENTÉE : 1,2 s, six disques de cuivre 0xffc070 de 1,3 m sur un anneau de 3,6 m autour du point verrouillé, 60° en 1,2 s, 14 dégâts, centre ≤ 2,3 m et extérieur > 4,9 m sûrs, frappe 0,35 s, récupération 1,3 s, recharge 1,6 à 2,2 s, soin +40 PV, code coop 36), LA CLEF (53e disposition, sept blocs solides de laiton, 7-07 et 7-10) et le seuil de gardien (deux bandes au sol, deux montants sur les parois, un halo, teintés par l’ambiance) sont dans game-src du build 1.87.0. Ces faits sont lus dans le code et recomptés.',
};

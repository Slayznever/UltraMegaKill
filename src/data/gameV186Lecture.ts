// Lecture v1.86 : pour chaque nouveauté, CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE LOQUET, la 52e disposition LE TRÉPIED et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts).

export interface V186Check {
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

export const V186_CHECKS: V186Check[] = [
  {
    id: 'poigne',
    num: '01',
    name: 'LA POIGNE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '125e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '7-07 LE LABYRINTHE D’ÉTAIN (66) · 6-03 LA CHAUDIÈRE (52) · 5-07 LE TRÔNE VIDE (46) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type poigne, vague v1.86) · enemies.ts (aiPoigne, POIGNE_R, POIGNE_ARC, POIGNE_DMG)',
    stats: '50 PV · 3,2 m/s · rayon 0,66 m · hauteur 2,02 m · headY 1,76 · headR 0,32 · couleur 0xff2e2e · cadavre 0x481212 · soin 21 · 555 points · mêlée rapprochée, s’arrête à 6,0 m ou moins',
    does:
      'Espèce de mêlée rapprochée : elle avance droit sur toi (3,2 m/s) et ne garde pas ses distances. Dès qu’elle est à 6,0 m ou moins, à vue et que sa recharge est finie, elle s’arrête, verrouille son regard sur toi (yaw) et télégraphie 1,0 s (POIGNE_WINDUP) un cercle rouge 0xff2e2e à liseré sombre de rayon FIXE 2,8 m (POIGNE_R) CENTRÉ SUR ELLE, pas sur ta position. Pendant les 1,0 s, elle ne bouge plus et ne se retourne plus. À la fin des 1,0 s, tu prends 13 dégâts non parables (POIGNE_DMG) si tu es à 2,8 m ou moins d’elle (|Δy| < 2,6 m) ET dans son arc frontal : à 65° près de part et d’autre de la direction de son regard au moment de l’armement (POIGNE_ARC = cos 65°), soit un arc de 130°. Derrière elle : aucun dégât, même collé à elle. En coop, l’hôte calcule pour tous ; le coéquipier est frappé sous les mêmes conditions (cercle et arc frontal). À la frappe armée : anneau rouge de 2,8 m centré sur elle, étincelles, son « slam ». Frappe 0,35 s (POIGNE_STRIKE), récupération 0,9 s (POIGNE_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Pendant les 1,0 s, elle est figée : fais un pas de côté pour sortir du cercle de 2,8 m, ou passe derrière elle — son arc frontal ne fait que 130° et elle ne se retourne pas. C’est la fenêtre pour la contourner ou la tuer (50 PV).',
    note:
      'Où la trouver : forcée en 5-07 LE TRÔNE VIDE (46) à (p.x − 6,5 ; −8,5), 6-03 LA CHAUDIÈRE (52) à (p.x − 6,5 ; −8,5) et 7-07 LE LABYRINTHE D’ÉTAIN (66) à (p.x − 6,5 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-poigne.',
    source: 'game-src/src/game/enemyRoster.ts (poigne) ; enemies/enemies.ts (aiPoigne, POIGNE_R, POIGNE_WINDUP, POIGNE_DMG, POIGNE_ARC, POIGNE_STRIKE, POIGNE_RECOVER) ; level/level.ts (V186_FORCED_POIGNE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'palet',
    num: '02',
    name: 'LE PALET — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '126e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '5-02 LES COLONNES (41) · 6-05 L’HORLOGE MÈRE (54) · 7-02 LES PASSAGES (61) · CHAPITRE 6 LA MACHINE-MONDE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type palet, vague v1.86) · enemies.ts (aiPalet, PALET_R, PALET_DMG, PALET_SPEED)',
    stats: '46 PV · 2,9 m/s · rayon 0,62 m · hauteur 2,04 m · headY 1,76 · headR 0,32 · couleur 0x8aff3a · cadavre 0x28480e · soin 20 · 550 points · garde 8 à 13 m',
    does:
      'Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,05 s (PALET_WINDUP) un cercle vert 0x8aff3a à liseré sombre de rayon FIXE 2,8 m (PALET_R) centré sur ta position au début de l’armement (lockX / lockZ) ; le cercle ne bouge plus. À la fin des 1,05 s : si tu es encore dans le cercle (distance au centre ≤ 2,8 m, |Δy| < 2,6 m), il lance vers le centre verrouillé un PALET lent — orbe vert 0x8aff3a, 5,0 m/s (PALET_SPEED), 14 dégâts (PALET_DMG), PARABLE : une parade le renvoie et il blesse les ennemis. Si tu es sorti du cercle pendant l’armement, il ne lance rien. En coop, la condition est lue sur le joueur de l’hôte ; le palet est répliqué et peut toucher le coéquipier. À la frappe armée : anneau vert de 2,8 m au point verrouillé, étincelles, son « slam ». Frappe 0,35 s (PALET_STRIKE), récupération 0,9 s (PALET_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'Sors du cercle de 2,8 m avant la fin des 1,05 s : aucun palet ne part. S’il est déjà parti, le palet est lent : esquive-le ou pare-le au corps à corps pour le renvoyer sur les ennemis. Il ne bouge pas pendant son armement : c’est la fenêtre pour le tuer (46 PV).',
    note:
      'Où le trouver : forcé en 5-02 LES COLONNES (41) à (p.x − 6,0 ; −8,5), 6-05 L’HORLOGE MÈRE (54) à (p.x − 6,0 ; −8,5) et 7-02 LES PASSAGES (61) à (p.x − 6,0 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 6 LA MACHINE-MONDE (fromChapter 5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-palet.',
    source: 'game-src/src/game/enemyRoster.ts (palet) ; enemies/enemies.ts (aiPalet, PALET_R, PALET_WINDUP, PALET_DMG, PALET_SPEED, PALET_STRIKE, PALET_RECOVER, projectile « orb » parable) ; level/level.ts (V186_FORCED_PALET) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'nourrice',
    num: '03',
    name: 'LA NOURRICE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '127e ESPÈCE · 48 PV (72 EN COOP À ×1,5)',
    where: '5-09 LE SANCTUAIRE (48) · 6-08 LA DYNAMO (57) · 7-03 LA FONTE DES CLOCHES (62) · CHAPITRE 7 LA PORTE DE CUIVRE PUIS FORCÉE · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type nourrice, vague v1.86) · enemies.ts (aiNourrice, NOURRICE_MATE, NOURRICE_HEAL, NOURRICE_R)',
    stats: '48 PV · 2,9 m/s · rayon 0,64 m · hauteur 2,02 m · headY 1,75 · headR 0,32 · couleur 0xff8fd0 · cadavre 0x4a2438 · soin 21 · 560 points · garde 8 à 13 m',
    does:
      'Soutien : elle garde 8 à 13 m à vue (2,9 m/s) et ne te vise pas. Dès que sa recharge est finie, elle cherche l’ennemi ordinaire vivant et blessé (PV < PV max, hors gardien de salle, boss, cible et sentinelle, hors elle-même) le plus proche dans 10,0 m (NOURRICE_MATE) ; s’il n’y en a pas, elle tourne sans attaquer. Elle s’arrête et télégraphie 1,0 s (NOURRICE_WINDUP) un cercle rose 0xff8fd0 à liseré sombre de rayon FIXE 3,0 m (NOURRICE_R) centré sur la position de l’allié choisi (lockX / lockZ). À la fin des 1,0 s, si l’allié est toujours vivant et à 10,0 m ou moins : il regagne 20 PV (NOURRICE_HEAL, plafonné à ses PV max) et le soin éclate — 14 dégâts non parables (NOURRICE_DMG) si tu es dans le cercle (distance ≤ 3,0 m, |Δy| < 2,6 m). Allié mort ou parti pendant l’armement : le soin échoue et personne n’est touché. En coop, l’hôte calcule pour tous ; le coéquipier est frappé selon les mêmes conditions. À la frappe armée : anneau rose de 3,0 m sur l’allié soigné, étincelles, son « slam ». Frappe 0,35 s (NOURRICE_STRIKE), récupération 0,9 s (NOURRICE_RECOVER), recharge 3,0 à 3,8 s.',
    counter:
      'Le cercle se pose sur l’allié soigné, pas sur toi : éloigne-toi de l’ennemi blessé qu’elle vise (plus de 3,0 m) ou tue-la d’abord (48 PV). Sans allié blessé à 10,0 m, elle n’attaque pas ; et si tu tues l’allié pendant les 1,0 s, le soin et le cercle échouent tous les deux.',
    note:
      'Où la trouver : forcée en 5-09 LE SANCTUAIRE (48) à (p.x + 4,4 ; −8,5), 6-08 LA DYNAMO (57) à (p.x + 4,4 ; −8,5) et 7-03 LA FONTE DES CLOCHES (62) à (p.x + 4,4 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 7 LA PORTE DE CUIVRE (fromChapter 6). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Fiche complète : #espece-nourrice.',
    source: 'game-src/src/game/enemyRoster.ts (nourrice) ; enemies/enemies.ts (aiNourrice, NOURRICE_R, NOURRICE_WINDUP, NOURRICE_DMG, NOURRICE_HEAL, NOURRICE_MATE, NOURRICE_STRIKE, NOURRICE_RECOVER) ; level/level.ts (V186_FORCED_NOURRICE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'loquet',
    num: '04',
    name: 'LE LOQUET — 35e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '322 PV (483 EN COOP À ×1,5) · CODE COOP 35',
    where: '7-09 LE GRAND PASSAGE (niveau 68) · CHAPITRE 7 LA PORTE DE CUIVRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id loquet, 35e entrée, 6e gardien du chapitre 7) · enemies.ts (aiSalleLoquet, loquetDiscs, LOQUET_BOSS, loquetVis, roomBossVariantCode 35) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '322 PV · type zone · type d’attaque : zone · soin +40 PV · 1 500 points (CFG.salle) · garde 8 à 13 m à 0,5 × la vitesse de CFG.salle · sous-titre « La serrure qui tourne »',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE LOQUET surgit à (x ; zDoor + 5 m). Il garde 8 à 13 m et orbite (attaque dès que sa recharge est finie et que tu es à moins de 26 m). COQUE FERMÉE : hors récupération, il est invulnérable et TOUS les coups ricochent (takeDamage, étincelles cuivre, son « coinBounce »). Une seule attaque, LE TOUR DE CLEF : armement 1,2 s (LOQUET_WINDUP) ; quatre disques de cuivre 0xffb050 à liseré sombre de rayon 2,0 m (LOQUET_DISC), dont les centres tournent autour du gardien à 5,0 m du centre (rayon de l’orbite, LOQUET_ORBIT) et sont répartis tous les 90° : la croix des quatre disques fait un quart de tour (90°) pendant les 1,2 s, dans le sens des aiguilles d’une montre (LOQUET_SPIN = π/2 / 1,2 ≈ 1,309 rad/s). À la fin : 15 dégâts non parables (LOQUET_DMG) si tu es à 2,0 m ou moins de l’un des quatre centres à cet instant (|Δy| < 2,6 m). Le centre est sûr : à 3,0 m ou moins du gardien (5,0 − 2,0), aucun disque ne t’atteint ; l’extérieur aussi : au-delà de 7,0 m du gardien (5,0 + 2,0). En coop, le coéquipier est touché selon les mêmes disques (calculé par l’hôte). Frappe 0,35 s (LOQUET_STRIKE). Ensuite la coque s’ouvre 1,5 s (LOQUET_RECOVER) : tous les coups portent, SANS multiplicateur, et un anneau doré 0xffe08a de 1,5 à 2,5 m s’affiche au sol — c’est la seule fenêtre de dégâts. Recharge 1,5 à 2,0 s. À la frappe : anneaux de cuivre aux quatre centres, étincelles 0xffb050, son « slam ». À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'LE TOUR DE CLEF : reste au centre (à 3,0 m ou moins du gardien : aucun disque ne t’atteint) ou recule au-delà de 7,0 m. Entre les deux, suis la rotation des quatre disques ou traverse vite l’anneau. Ne tire pas sur la coque fermée : les coups ricochent. Tire pendant les 1,5 s de récupération, quand l’anneau doré est au sol.',
    note:
      'Où le trouver : 7-09 LE GRAND PASSAGE (niveau 68), chapitre 7 LA PORTE DE CUIVRE (le champ chapter de bossData vaut 6, indice 0, donc chapitre affiché 7). LA PORTE DE CUIVRE passe de cinq à six gardiens (7-03 LE PILON, 7-04 LE BATTANT, 7-05 LE PÊNE, 7-06 LE LIEN, 7-08 LE VANTAIL, 7-09 LE LOQUET ; niveaux 62, 63, 64, 65, 67 et 68) ; les sept chapitres comptent 4/4/5/5/5/6/6 = 35 gardiens de salle, et LE LOQUET est le 6e du chapitre 7. Fiche du gardien de salle : #sim-room-boss-loquet ; fiche dans la page des gardiens : #gardien-loquet.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, loquet) ; enemies/enemies.ts (aiSalleLoquet, loquetDiscs, groundRings, LOQUET_ORBIT, LOQUET_DISC, LOQUET_WINDUP, LOQUET_SPIN, LOQUET_DMG, LOQUET_STRIKE, LOQUET_RECOVER, takeDamage coque fermée, roomBossVariantCode 35, loquetVis) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'trepied',
    num: '05',
    name: 'LE TRÉPIED — 52e DISPOSITION DE SALLE',
    badge: 'TROIS VOLUMES SOLIDES · DEUX BLOCS BAS DE 2,6 m · UN BLOC HAUT AU FOND · ALLÉE LIBRE DE 4,2 m · 7-02 ET 7-09',
    where: '7-02 LES PASSAGES (61, LA PORTE DE CUIVRE) · 7-09 LE GRAND PASSAGE (68, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout trepied, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 61 et 68, layoutBlocks, dressV186Layout), levels.ts (ROOM_LAYOUT_COUNT = 52)',
    stats: '3 blocs solides · blocs bas : x ± 3,4 m, z = −0,46 l, 2,6 × 1,2 × 2,6 m → allée libre de 4,2 m (x − 2,1 à x + 2,1) · bloc haut : x, z = −0,68 l, 3,4 × 2,4 × 3,0 m · liserés vert-de-gris 0x8ce8d0 (blocs bas) et cuivre 0xffb050 (bloc haut)',
    does:
      'Trois volumes SOLIDES seulement : deux blocs bas de 2,6 m de côté et 1,2 m de haut (sx 2,6 ; sy 1,2 ; sz 2,6) à x ± 3,4 m et z = −0,46 l, et un bloc haut de 3,4 × 2,4 × 3,0 m (sx 3,4 ; sy 2,4 ; sz 3,0) au fond, à z = −0,68 l. L’allée centrale reste libre sur 4,2 m entre les deux blocs bas (x − 2,1 à x + 2,1) ; les passages latéraux restent libres de chaque côté du bloc du fond ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Décor non solide (dressV186Layout) : liserés vert-de-gris 0x8ce8d0 sur les deux blocs bas, liserés de cuivre 0xffb050 sur le bloc haut, halos, brume basse et une lampe — kits existants, aucun shader neuf.',
    counter:
      'On passe par l’allée centrale libre de 4,2 m ou par les passages latéraux de chaque côté du bloc du fond ; les blocs sont solides. Les deux blocs bas n’ont que 1,2 m de haut, le bloc du fond 2,4 m. En 7-09, l’arène du gardien LE LOQUET reste libre devant la herse.',
    note:
      'Où la trouver : 7-02 LES PASSAGES (61) et 7-09 LE GRAND PASSAGE (68) seulement. 7-02 quitte L’ENCLUME, qui reste à 2-07 CHAMBRE 404 ; 7-09 quitte LE RÉDUIT, qui reste à 3-07 LE MARTEAU. LE CARREFOUR reste en 6-05 L’HORLOGE MÈRE et 7-07 LE LABYRINTHE D’ÉTAIN ; LE CHAS reste en 7-08 LA FORGE DES PORTES. La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-trepied.',
    source: 'game-src/src/game/level/level.ts (RoomLayout trepied, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 61 et 68, layoutBlocks, dressV186Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 52) ; src/data/gameLayouts.ts (LE TRÉPIED, 7-02 et 7-09 ; L’ENCLUME, 2-07 ; LE RÉDUIT, 3-07).',
  },
  {
    id: 'visuel',
    num: '06',
    name: 'LA PASSE VISUELLE — CARTE D’OMBRE 3072 EN AMBIANCES 8 À 11, LAMPE AU BOUT DU COULOIR CENTRAL',
    badge: 'AMBIANCES 8 À 11 · QUALITÉ HAUTE POUR LES OMBRES · AUCUN CHANGEMENT DE GAMEPLAY',
    where: 'NUIT DE BRAISES ÉTOUFFÉES (8) · REFLUX DE CUIVRE (9) · SALLE DES VOLANTS (10) · SEUIL DE PATINE (11) · LAYOUT COULOIR CENTRAL',
    role: 'game.ts (setShadowSharp, render, dirLight.shadow.mapSize) · level/level.ts (dressV186Layout, layout couloir, ambienceIndexForLevel) · engine/renderData.ts (ambienceIndexForLevel)',
    stats: 'carte d’ombre : 3072² au lieu de 2048² dans les ambiances 8 à 11, en qualité haute seulement · lampe d’extrémité du COULOIR CENTRAL : à −0,72 l et min(h − 1,6 ; 4,0), intensité 24, portée 26 · teintes 0xffb070 / 0xffc890 / 0xa8e8e0 / 0xbfe0ff',
    does:
      'Deux retouches visuelles, aucune de gameplay : (1) dans les salles des ambiances 8 à 11 (ambienceIndexForLevel(currentLevel) >= 8), la carte d’ombre de la lumière directionnelle passe de 2048² à 3072² (setShadowSharp : mapSize.set(3072, 3072), ancienne carte libérée puis recuite une fois au rendu suivant ; 2048² partout ailleurs) ; comme les ombres ne sont actives qu’en qualité haute (dirLight.castShadow = hi, q === \'high\'), la carte 3072 ne s’applique qu’en qualité haute, et aucun autre réglage n’est changé ; (2) une lampe d’extrémité est posée dans l’axe du COULOIR CENTRAL (layout couloir), à −0,72 l et à min(h − 1,6 ; 4,0), teintée selon l’ambiance (0xffb070, 0xffc890, 0xa8e8e0, 0xbfe0ff), intensité 24, portée 26.',
    counter:
      'Rien ne change pour le joueur : aucun décor n’est retiré, aucune collision n’est changée, aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond n’est touché. Les ombres sont simplement plus fines dans les salles sombres en qualité haute, et le bout du couloir central est éclairé.',
    note:
      'Où : les 27 niveaux des ambiances 8 à 11 — chapitre 3 (3-03, 3-04, 3-06, 3-08, 3-10) et chapitre 4 (4-03, 4-07, 4-10) en NUIT DE BRAISES ÉTOUFFÉES ; chapitre 6 (6-01 à 6-10 sauf 6-06) en SALLE DES VOLANTS ; chapitre 7 (7-01 à 7-10) en SEUIL DE PATINE. La salle de trame 6-06 LE CARILLON (niveau 55) reste en ambiance 5 CŒUR DE CUIVRE : ni carte 3072, ni lampe de lisibilité. Fiche : #design-v186.',
    source: 'game-src/src/game/game.ts (setShadowSharp, render, dirLight.castShadow = hi, mapSize 2048 → 3072) ; level/level.ts (dressV186Layout, layout couloir, pulseLamp 24 / 26) ; engine/renderData.ts (ambienceIndexForLevel, CHAPTER_AMBIENCE).',
  },
];

export const V186_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '127 (124 → 127 : LA POIGNE, LE PALET, LA NOURRICE)'],
  ['DISPOSITIONS', '52 (51 → 52 : LE TRÉPIED)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '35 (34 → 35 : LE LOQUET, code coop 35)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 5 / 6 / 6 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 6, LA PORTE DE CUIVRE 6) ; LE LOQUET est le 6e du chapitre 7'],
  ['BOSS', '105 (70 + 35)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '35/35 (34/34 → 35/35 ; titre « BOSS DE SALLE (v1.26-v1.86) »)'],
  ['PLAFOND tg', '18 cercles (inchangé ; 1 cercle rouge de 2,8 m pour LA POIGNE, 1 cercle vert de 2,8 m pour LE PALET, 1 cercle rose de 3,0 m pour LA NOURRICE, 4 disques de cuivre de 2,0 m pour LE LOQUET, puis anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour LA POIGNE, LE PALET et LA NOURRICE (1 jusqu’à la vague 15, 2 dès la vague 16)'],
  ['VISUEL', 'ambiances 8 à 11 : carte d’ombre 3072² au lieu de 2048² en qualité haute ; lampe d’extrémité du COULOIR CENTRAL (24, portée 26) ; aucun changement de gameplay'],
  ['TRAME', 'aucune mesure de trame v1.86 ; dernier relevé réel : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.86'],
  ['VERSION', '1.86.0 — 2026-12-29'],
];

export const V186_VERDICT = {
  intro:
    'La v1.86.0 ajoute trois espèces (LA POIGNE, LE PALET, LA NOURRICE ; 124 → 127), toutes à mécanique conditionnelle, un 35e gardien de salle (LE LOQUET, 7-09 LE GRAND PASSAGE, chapitre 7 LA PORTE DE CUIVRE, 322 PV, soin +40 PV, code coop 35 ; musée 34/34 → 35/35), une 52e disposition de salle (LE TRÉPIED, 7-02 LES PASSAGES et 7-09 LE GRAND PASSAGE ; L’ENCLUME reste à 2-07 et LE RÉDUIT reste à 3-07) et une passe visuelle (carte d’ombre 3072 au lieu de 2048 dans les ambiances 8 à 11, en qualité haute seulement ; lampe d’extrémité dans l’axe du COULOIR CENTRAL), sans aucun changement de gameplay et sans décor retiré. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12 (plafonnées à 1, 2 dès la vague 16), un emplacement libre de plus change de type en 5-07, 6-03, 7-07, 5-02, 6-05, 7-02, 5-09, 6-08 et 7-03, 7-02 et 7-09 passent au TRÉPIED (7-02 quitte L’ENCLUME, qui reste à 2-07 ; 7-09 quitte LE RÉDUIT, qui reste à 3-07), 7-09 gagne un gardien de salle, la coop reçoit la variante 35 et les télégraphes des trois espèces et du gardien par le champ tg. LE CARREFOUR reste en 6-05 et 7-07, LE CHAS reste en 7-08 ; la 6-06 LE CARILLON garde son décor et son tirage (ambiance 5). Compteurs : 127 espèces, 52 dispositions, 70 niveaux, 35 gardiens (4/4/5/5/5/6/6), 105 boss (70 + 35), 57 crânes, musée 35/35. Version 1.86.0, GAME_UPDATED 2026-12-29.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 127 ; LA POIGNE, LE PALET et LA NOURRICE forcées en 5-07/6-03/7-07, 5-02/6-05/7-02 et 5-09/6-08/7-03 ; Survie vague 12) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 52 clés ; roomLayoutFor : 61 et 68 = LE TRÉPIED, 2-07 = L’ENCLUME, 3-07 = LE RÉDUIT, 7-08 = LE CHAS, 6-05 et 7-07 = LE CARREFOUR), ROOM_BOSSES.length = 35 (répartition par chapitre 4/4/5/5/5/6/6), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.86.0. La famille de chaque espèce est relue dans enemyRoster.ts et enemies.ts : LA POIGNE, LE PALET et LA NOURRICE sont toutes trois en dégâts conditionnels (#familles : 127 espèces, conditionnel 22).',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : la variante 35 et les télégraphes tg sont lus dans le code, pas mesurés en session à deux. Aucune partie complète au clavier n’a été jouée pour cette vague site ; les captures v186-a, v186-b et v186-c ont été ouvertes et regardées une par une avant rédaction des légendes. Le lot ne publie aucune mesure de trame pour la v1.86 : le tableau #render-perf-v186-table n’existe pas et aucun chiffre de trame v1.86 n’est avancé ; il n’existe aucun relevé v1.81, v1.82, v1.83, v1.84, v1.85 ni v1.86. Le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro).',
  verdict:
    'VERDICT : LA POIGNE (125e espèce, 50 PV, 3,2 m/s, cercle rouge 0xff2e2e de 2,8 m centré sur elle, 1,0 s, 13 dégâts seulement si tu es dans le cercle ET dans son arc frontal de 130°, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LE PALET (126e espèce, 46 PV, 2,9 m/s, cercle vert 0x8aff3a de 2,8 m sur ta position, 1,05 s, palet à 5,0 m/s, 14 dégâts parables seulement si tu es encore dans le cercle, 0,35 s / 0,9 s, recharge 2,8 à 3,6 s), LA NOURRICE (127e espèce, 48 PV, 2,9 m/s, soin +20 PV à l’allié blessé le plus proche à 10,0 m, cercle rose 0xff8fd0 de 3,0 m sur cet allié, 1,0 s, 14 dégâts seulement si tu es dedans, 0,35 s / 0,9 s, recharge 3,0 à 3,8 s), LE LOQUET (35e gardien, 7-09 LE GRAND PASSAGE, 322 PV, coque fermée, LE TOUR DE CLEF : 1,2 s, quatre disques de cuivre 0xffb050 de 2,0 m en orbite à 5,0 m, 15 dégâts, centre et extérieur sûrs, récupération 1,5 s seule fenêtre de dégâts, recharge 1,5 à 2,0 s, soin +40 PV, code coop 35), LE TRÉPIED (52e disposition, deux blocs bas de 2,6 m et un bloc haut au fond autour d’une allée libre de 4,2 m, 7-02 et 7-09) et la passe visuelle (carte d’ombre 3072 en ambiances 8 à 11 en qualité haute, lampe d’extrémité du COULOIR CENTRAL) sont dans game-src du build 1.86.0. Ces faits sont lus dans le code et recomptés.',
};

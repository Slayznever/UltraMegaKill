// Lecture v1.93 : pour chaque nouveauté, CE QU'ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de L'ALTERNATEUR, la 59e disposition LA MEURTRIÈRE et la passe 3D du chapitre 6.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts).

export interface V193Check {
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

export const V193_CHECKS: V193Check[] = [
  {
    id: 'nasse',
    num: '01',
    name: 'LA NASSE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '146e ESPÈCE · 52 PV (78 EN COOP À ×1,5)',
    where: '5-04 LA NEF BLANCHE (43) · 5-06 LA COURONNE (45) · 5-08 LES MARCHES D’OR (47) · 5-10 L’ŒIL DE DIEU (49) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type nasse, vague v1.93) · enemies.ts (aiNasse, NASSE_R0, NASSE_R1, NASSE_WINDUP, NASSE_DMG, NASSE_STRIKE, NASSE_RECOVER)',
    stats: '52 PV · 1,8 m/s · rayon 0,62 m · hauteur 1,90 m · headY 1,62 · headR 0,30 · couleur 0xd0a8ff · cadavre 0x2a2040 · soin 21 · 550 points · garde 9 à 14 m · anneau 0xc8a8ff de 6,0 m ramené à 0,8 m en 2,4 s · 18 dégâts dans les 6,0 m du point verrouillé',
    does:
      'Elle garde 9 à 14 m à vue (1,8 m/s). ANNEAU QUI SE REFERME : depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 2,4 s (NASSE_WINDUP) une nasse : un anneau 0xc8a8ff centré sur la position verrouillée au début de l’armement (lockX / lockZ) se referme de 6,0 m (NASSE_R0) à 0,8 m (NASSE_R1), le rayon suivant le temps restant. À la fin : 18 dégâts non parables (NASSE_DMG) à toute cible encore dans les 6,0 m du point verrouillé (|Δy| < 2,6 m) ; dehors, aucun dégât. Frappe 0,35 s (NASSE_STRIKE), récupération 1,0 s (NASSE_RECOVER), recharge 3,6 à 4,4 s.',
    counter:
      'La nasse se referme lentement (2,4 s) autour de l’endroit où tu étais : marche ou dash hors des 6,0 m avant la fin. L’anneau 0xc8a8ff montre le rayon qui diminue ; le point verrouillé ne bouge plus après le début de l’armement. 52 PV et 1,8 m/s : elle est lente, une rafale courte suffit. Les 18 dégâts ne se parent pas.',
    note:
      'Où la trouver : forcée en 5-04 LA NEF BLANCHE (43), 5-06 LA COURONNE (45), 5-08 LES MARCHES D’OR (47) et 5-10 L’ŒIL DE DIEU (49) à (p.x − 3,2 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (une au plus par vague, deux dès la vague 16). Fiche complète : #espece-nasse.',
    source: 'game-src/src/game/enemyRoster.ts (nasse) ; enemies/enemies.ts (aiNasse, NASSE_R0, NASSE_R1, NASSE_WINDUP, NASSE_DMG, NASSE_STRIKE, NASSE_RECOVER, groundRings) ; level/level.ts (V193_FORCED_NASSE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'amorce',
    num: '02',
    name: 'L’AMORCE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '147e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '6-04 LE CONVOYEUR CÉLESTE (53) · 6-05 L’HORLOGE MÈRE (54) · 6-08 LA DYNAMO (57) · 6-10 LE CŒUR DE LA MACHINE (59) · CHAPITRE 6 LA MACHINE-MONDE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type amorce, vague v1.93) · enemies.ts (aiAmorce, AMORCE_WINDUP, AMORCE_DMG, AMORCE_SPEED, AMORCE_COLOR, AMORCE_STRIKE, AMORCE_RECOVER)',
    stats: '46 PV · 2,5 m/s · rayon 0,58 m · hauteur 2,00 m · headY 1,72 · headR 0,30 · couleur 0xffd870 · cadavre 0x3a2e14 · soin 19 · 555 points · garde 9 à 14 m · charge 1,6 s, anneau 0xffd870 de 0,8 m à 1,8 m à ses pieds · trait 0xffe070 échelle 1,2, PARABLE, 16 m/s, prédiction 0,2 s, 15 dégâts',
    does:
      'Elle garde 9 à 14 m à vue (2,5 m/s). TIR CHARGÉ : depuis 6 à 15 m, à vue et recharge finie, elle s’arrête et charge 1,6 s (AMORCE_WINDUP) : un anneau 0xffd870 grandit à ses pieds de 0,8 m à 1,8 m. À la fin : UN trait 0xffe070 (AMORCE_COLOR, échelle 1,2) part à 16 m/s (AMORCE_SPEED) vers la position de la cible avec une légère avance (prédiction 0,2 s), 15 dégâts (AMORCE_DMG), PARABLE. Frappe 0,3 s (AMORCE_STRIKE), récupération 0,9 s (AMORCE_RECOVER), recharge 2,8 à 3,6 s.',
    counter:
      'La charge de 1,6 s est la fenêtre : l’anneau 0xffd870 grandit à ses pieds, puis le trait part. Fais face et pare au bon moment pour le renvoyer (il est parable), ou dash de côté : il vise la position de la fin de la charge avec 0,2 s d’avance, pas ton futur trajet. 46 PV : une courte rafale pendant la charge ou la récupération suffit.',
    note:
      'Où la trouver : forcée en 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L’HORLOGE MÈRE (54), 6-08 LA DYNAMO (57) et 6-10 LE CŒUR DE LA MACHINE (59) à (p.x + 0,4 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 6 LA MACHINE-MONDE (fromChapter 5). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (une au plus par vague, deux dès la vague 16). Fiche complète : #espece-amorce.',
    source: 'game-src/src/game/enemyRoster.ts (amorce) ; enemies/enemies.ts (aiAmorce, AMORCE_WINDUP, AMORCE_DMG, AMORCE_SPEED, AMORCE_COLOR, AMORCE_STRIKE, AMORCE_RECOVER, shootAtPlayer, groundRings) ; level/level.ts (V193_FORCED_AMORCE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'contretemps',
    num: '03',
    name: 'LE CONTRETEMPS — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '148e ESPÈCE · 56 PV (84 EN COOP À ×1,5)',
    where: '7-03 LA FONTE DES CLOCHES (62) · 7-05 LA SALLE DES SERRURES (64) · 7-07 LE LABYRINTHE D’ÉTAIN (66) · 7-08 LA FORGE DES PORTES (67) · CHAPITRE 7 LA PORTE DE CUIVRE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type contretemps, vague v1.93) · enemies.ts (aiContretemps, CONTRETEMPS_FEINT, CONTRETEMPS_WINDUP, CONTRETEMPS_R, CONTRETEMPS_DMG, CONTRETEMPS_STRIKE, CONTRETEMPS_RECOVER)',
    stats: '56 PV · 3,0 m/s · rayon 0,66 m · hauteur 2,10 m · headY 1,80 · headR 0,32 · couleur 0xff8ad8 · cadavre 0x3a1c30 · soin 22 · 560 points · fonce sur la cible · s’arrête à 3,4 m ou moins · FEINTE 0,45 s anneau 0xffb0e0 de 2,8 m, 0 dégât · VRAIE FRAPPE 0,55 s anneau 0xff4ab8 de 2,8 m, 18 dégâts non parables',
    does:
      'Il FONCE sur la cible à 3,0 m/s. À 3,4 m ou moins, il s’arrête et joue en DEUX TEMPS : d’abord une FEINTE de 0,45 s (CONTRETEMPS_FEINT ; anneau 0xffb0e0 de 2,8 m autour de lui, AUCUN dégât), puis la VRAIE FRAPPE de 0,55 s (CONTRETEMPS_WINDUP ; anneau 0xff4ab8 de 2,8 m) : 18 dégâts (CONTRETEMPS_DMG) non parables dans les 2,8 m (CONTRETEMPS_R, |Δy| < 2,6 m). Frappe 0,3 s (CONTRETEMPS_STRIKE), récupération 0,9 s (CONTRETEMPS_RECOVER), recharge 1,8 à 2,4 s.',
    counter:
      'Le rythme change : la feinte passe à l’anneau 0xffb0e0 pendant 0,45 s et ne blesse pas ; la vraie frappe passe à l’anneau 0xff4ab8 pendant 0,55 s. Ne dash pas sur la feinte : garde ton dash pour la frappe, ou recule hors des 2,8 m. 56 PV, mais 3,0 m/s : tue-le à distance.',
    note:
      'Où le trouver : forcé en 7-03 LA FONTE DES CLOCHES (62), 7-05 LA SALLE DES SERRURES (64), 7-07 LE LABYRINTHE D’ÉTAIN (66) et 7-08 LA FORGE DES PORTES (67) à (p.x + 0,6 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 7 LA PORTE DE CUIVRE (fromChapter 6). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (un au plus par vague, deux dès la vague 16). Fiche complète : #espece-contretemps.',
    source: 'game-src/src/game/enemyRoster.ts (contretemps) ; enemies/enemies.ts (aiContretemps, CONTRETEMPS_FEINT, CONTRETEMPS_WINDUP, CONTRETEMPS_R, CONTRETEMPS_DMG, CONTRETEMPS_STRIKE, CONTRETEMPS_RECOVER, groundRings) ; level/level.ts (V193_FORCED_CONTRETEMPS) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'alternateur',
    num: '04',
    name: 'L’ALTERNATEUR — 42e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '330 PV (495 EN COOP À ×1,5) · CODE COOP 42',
    where: '6-08 LA DYNAMO (niveau 57) · CHAPITRE 6 LA MACHINE-MONDE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id alternateur, 42e entrée, 7e gardien du chapitre 6) · enemies.ts (aiSalleAlternateur, ALTERNATEUR_BOSS, takeDamage ×1,5 en récupération, roomBossVariantCode 42) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '330 PV · type zone (attackTypes zone et tir) · soin +40 PV · sous-titre « Le rotor de la Dynamo » · LA DÉCHARGE : disque 0xfff0a0 de 4,2 m de rayon au point verrouillé, 1,0 s, 15 dégâts non parables · L’ARC : 0,7 s puis trois orbes parables 0xfff0a0, 9 dégâts chacune, 13 m/s, éventail ±0,24 · récupération 1,5 s (dégâts ×1,5, anneau doré 0xffe08a 1,5 → 2,5 m) après chaque attaque · recharge 2,0 à 2,8 s',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et L’ALTERNATEUR surgit à (x ; zDoor + 5 m). DEUX ATTAQUES en alternance (patternCount 0 puis 1) : LA DÉCHARGE — 1,0 s d’armement (ALTERNATEUR_DISC_WINDUP), un disque 0xfff0a0 de 4,2 m de rayon (ALTERNATEUR_DISC_R) centré sur la position verrouillée au début de l’armement, 15 dégâts non parables (ALTERNATEUR_DISC_DMG) dans le disque (distance au centre ≤ 4,2 m, |Δy| < 2,6 m) ; L’ARC — 0,7 s d’armement (ALTERNATEUR_ARC_WINDUP), puis trois orbes parables 0xfff0a0 (9 dégâts chacune, ALTERNATEUR_ORB_DMG, 13 m/s, ALTERNATEUR_ORB_SPEED) en éventail (écart latéral ±0,24), parables et renvoyables à la parade. Après CHAQUE attaque : récupération de 1,5 s (ALTERNATEUR_RECOVER, state recover, dégâts ×1,5 dans takeDamage, anneau doré 0xffe08a de 1,5 → 2,5 m) — c’est la fenêtre pour tirer. Frappe 0,35 s (ALTERNATEUR_STRIKE), recharge 2,0 à 2,8 s, garde 8 à 13 m à 0,5 × vitesse des gardiens (CFG.salle.speed). En coop, l’hôte calcule pour tous. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Deux temps à lire au sol : pour LA DÉCHARGE, le disque 0xfff0a0 de 4,2 m est verrouillé sur ta position au début des 1,0 s — sors du disque ou saute au-dessus de l’onde ; pour L’ARC, les trois orbes parables arrivent après 0,7 s — fais face et pare-les pour les lui renvoyer, ou esquive-les de côté. Après chaque attaque, il récupère 1,5 s avec l’anneau doré 0xffe08a : les dégâts sont alors multipliés par 1,5, c’est le moment de tirer. Le reste du temps, garde tes distances (il garde 8 à 13 m).',
    note:
      'Où le trouver : 6-08 LA DYNAMO (niveau 57), chapitre 6 LA MACHINE-MONDE (le champ chapter de bossData vaut 5, indice 0, donc chapitre affiché 6). ÉCART ASSUMÉ : le brief demandait un niveau 7-0x sans gardien, mais depuis la v1.92 les dix salles du chapitre 7 (7-01 à 7-10) ont toutes un gardien. Pour ne déplacer aucun gardien existant, L’ALTERNATEUR est posé dans la première salle libre voisine du chapitre 7, 6-08 LA DYNAMO. LA MACHINE-MONDE passe de six à sept gardiens (6-02 L’ÉQUERRE, 6-03 LE RÉGULATEUR, 6-04 LE BALANCIER, 6-07 LA FORGE, 6-08 L’ALTERNATEUR, 6-09 LE CONTREPOIDS, 6-10 LE NOYAU) ; les sept chapitres comptent 4/5/6/5/5/7/10 = 42 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-alternateur ; fiche dans la page des gardiens : #gardien-alternateur.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, alternateur) ; enemies/enemies.ts (aiSalleAlternateur, ALTERNATEUR_DISC_R, ALTERNATEUR_DISC_DMG, ALTERNATEUR_DISC_WINDUP, ALTERNATEUR_ARC_WINDUP, ALTERNATEUR_ORB_DMG, ALTERNATEUR_ORB_SPEED, ALTERNATEUR_ORB_COLOR, ALTERNATEUR_STRIKE, ALTERNATEUR_RECOVER, takeDamage ×1,5 en recover, roomBossVariantCode 42, ALTERNATEUR_BOSS) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'meurtriere',
    num: '05',
    name: 'LA MEURTRIÈRE — 59e DISPOSITION DE SALLE',
    badge: 'MUR-BOUCLIER 5,2 × 1,45 × 0,8 m · 2 ÉCRANS 1,6 × 2,2 × 0,6 m · 3 BLOCS · 7-06 LES GOULOTTES',
    where: '7-06 LES GOULOTTES (65, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout meurtriere, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 65, layoutBlocks, dressV193Layout), levels.ts (ROOM_LAYOUT_COUNT = 59)',
    stats: 'centre z = cz = −0,56 l (l = longueur) · mur-bouclier central 5,2 × 1,45 × 0,8 m à (x ; cz) · écran de flanc gauche 1,6 × 2,2 × 0,6 m à (x − 3,0 ; cz + 2,4) · écran de flanc droit 1,6 × 2,2 × 0,6 m à (x + 3,0 ; cz − 2,4) · jours de 1,7 m entre le mur et chaque écran · débouchés de flanc de 1,2 m le long des murs (salle de 10 m) · liseré d’acier 0xa8e8e0 au sommet du mur, liserés de cuivre 0xffb050 aux sommets des écrans',
    does:
      'Trois volumes SOLIDES derrière la herse, à z = cz = −0,56 l : le mur-bouclier central (5,2 m de large, 1,45 m de haut, 0,8 m d’épaisseur) à (x ; cz) ; l’écran de flanc gauche (1,6 × 2,2 × 0,6 m) à (x − 3,0 ; cz + 2,4) ; l’écran de flanc droit (1,6 × 2,2 × 0,6 m) à (x + 3,0 ; cz − 2,4). Trois blocs SOLIDES. Rôle de gameplay : le mur central coupe la ligne de vue du fond et sert de couvert bas (on voit et on tire par-dessus, 1,45 m) ; chaque écran de flanc masque un côté sur 2,2 m de haut et force à choisir entre le passage central (jour de 1,7 m entre le mur et chaque écran) et le débouché de flanc de 1,2 m le long du mur. En 7-06 (salle de 10 m, rayon joueur 0,45 m), le débouché de flanc laisse 0,3 m libre. Le sas et l’arène du gardien (z ≥ −0,34 l) restent libres. Décor non solide (dressV193Layout) : liseré d’acier 0xa8e8e0 au sommet du mur central (5,0 m), liserés de cuivre 0xffb050 aux sommets des deux écrans, trois halos, brume basse de laiton le long du mur, une lampe de laiton pulsée — kits existants, aucun shader neuf.',
    counter:
      'On ne traverse pas droit : le mur central ferme l’axe sur 5,2 m de large, et chaque écran de flanc ferme un côté en diagonale (gauche devant, droit derrière). Deux options : passer par un jour de 1,7 m entre le mur et un écran, ou longer le mur par le débouché de flanc de 1,2 m. Le mur de 1,45 m sert de couvert bas : on voit le gardien au-dessus et on peut tirer par-dessus, mais les tirs ennemis passent aussi. Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) : sas, arène, derrière le mur, coins du fond, jours et débouchés de flanc sont tous atteignables ; aucun bloc ne s’interpénètre.',
    note:
      'Où la trouver : 7-06 LES GOULOTTES (65) seulement ; 7-06 quitte LE RÂTELIER, qui reste en 3-09. La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-meurtriere.',
    source: 'game-src/src/game/level/level.ts (RoomLayout meurtriere, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 65, layoutBlocks, dressV193Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 59) ; src/data/gameLayouts.ts (LA MEURTRIÈRE, 7-06 LES GOULOTTES ; LE RÂTELIER, 3-09).',
  },
  {
    id: 'visuel',
    num: '06',
    name: 'PASSE 3D DU CHAPITRE 6 LA MACHINE-MONDE',
    badge: 'PORTIQUE · TUYAUTERIE · CHEMINÉES · TROIS ROUAGES · LAMPE TURQUOISE EN PLUS · BRUME ET POUSSIÈRE PAR SALLE',
    where: 'CHAPITRE 6 LA MACHINE-MONDE (6-01 à 6-05, 6-07 à 6-10) · 6-06 LE CARILLON GARDE SON DÉCOR ET SON TIRAGE · 1440×900, MÉDIANE MESURÉE 11,5 ms EN 6-05',
    role: 'level/level.ts (dressV193Machine, appelée pour ch === MACHINE_CHAPTER && info.index !== 55) · enemies/enemies.ts (FAMILY_GLOW, TypeVisuals alternateur) · engine/enemyModels.ts · engine/enemySprites.ts',
    stats: 'portique d’acier à z = −0,82 l (montants 0,34 × 6,2 × 0,34 m, traverse 0,30 m) · conduites de cuivre à 2,3 / 2,9 / 3,55 m sur 0,52 l avec colliers de patine · 2 cheminées 0,7 × 0,7 m (h min(h − 0,8 ; 5,6) m) à collerettes d’acier · 3 rouages : 0x5ad8cc à −0,66 l, 0xe8a050 à −0,58 l, 0xffd080 à −0,74 l · 2 halos ciblés + 1 lampe à arc turquoise de plus · brume basse turquoise, brume haute cuivrée, dustZone',
    does:
      'Pour chaque salle du chapitre 6 (sauf 6-06 LE CARILLON, exclue comme pour les passes précédentes), dressV193Machine ajoute un décor non solide en six couches : 1) un portique d’acier en plan arrière à z = −0,82 l — deux montants, une traverse et un liseré turquoise côté caméra ; 2) des conduites de cuivre en trois hauteurs (2,3 / 2,9 / 3,55 m) le long des deux parois sur 0,52 l, avec colliers de patine 0x4ac8a0 et liseré de cuivre ; 3) deux cheminées de cuivre à collerettes d’acier dans les angles du fond, liseré et halo de cuivre ; 4) trois rouages (gearWheel) sur trois plans de profondeur : turquoise 0x5ad8cc, cuivre 0xe8a050, laiton 0xffd080 ; 5) un éclairage plus tranché : deux halos ciblés (turquoise et cuivre) et une lampe à arc turquoise pulsée de plus au milieu de la salle ; 6) de la brume et de la poussière par salle : nappe basse turquoise, nappe haute cuivrée, dustZone. Aucun décor existant n’est retiré, aucune collision n’est ajoutée, aucun chiffre de gameplay n’est modifié.',
    counter:
      'Rien à faire côté joueur : c’est la même salle, avec plus de relief et de profondeur. Les volumes ajoutés sont non solides : on les traverse sans collision. La 6-06 LE CARILLON (55) garde son décor et son tirage (passe v1.87 inchangée) ; la passe v1.83 (LA PORTE DE CUIVRE) et les précédentes restent en place. Les mesures de trame sont dans le tableau #render-perf-v193-table du panneau RENDU.',
    note:
      'Où : toutes les salles du chapitre 6 sauf 6-06. Mesures (profile(24, 6), qualité medium, 1440×900, ANGLE Metal sur Apple M4 Pro, 2026-12-30) : 6-06 LE CARILLON, salle de référence hors passe — médiane 9,1 ms, p95 19,6 ms, 311 appels, 108 304 triangles, 8 lampes ; 6-05 L’HORLOGE MÈRE après la passe — médiane 11,5 ms, p95 16,5 ms, 279 appels, 136 840 triangles, 8 lampes ; arène de 6-08 LA DYNAMO après la passe, gardien vaincu — médiane 14,9 ms, p95 34,5 ms, 328 appels, 140 628 triangles, 8 lampes ; la même arène avec L’ALTERNATEUR en combat — médiane 14,6 ms, p95 27,4 ms, 406 appels, 144 378 triangles, 8 lampes. La référence v1.80 pour 6-06 en qualité moyenne était 12,1 ms (p95 36 ms, 318 appels, 120 558 triangles, 8 lampes) ; la salle courante 6-05 reste en dessous, l’arène de 6-08 la dépasse de 2,8 ms dans ce relevé. Aucune baisse de qualité n’a été appliquée. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée : L’ALTERNATEUR passe par le chemin générique des 41 gardiens (variante 42 dans le snapshot, télégraphes au sol dans tg, hôte qui calcule pour tous) et les trois espèces par celui des espèces ordinaires.',
    source: 'game-src/src/game/level/level.ts (dressV193Machine) ; enemies/enemies.ts (FAMILY_GLOW, TypeVisuals) ; engine/enemyModels.ts (NASSE, AMORCE, CONTRETEMPS, ALTERNATEUR_BOSS) ; engine/enemySprites.ts (NORMAL_GLOW) ; bloc #design-v193 du panneau RENDU et tableau #render-perf-v193-table.',
  },
];

export const V193_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '148 (145 → 148 : LA NASSE, L’AMORCE, LE CONTRETEMPS)'],
  ['DISPOSITIONS', '59 (58 → 59 : LA MEURTIÈRE)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '42 (41 → 42 : L’ALTERNATEUR, code coop 42)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 5 / 6 / 5 / 5 / 7 / 10 (LE PRÉLUDE 4, LE COFFRE 5, LA FOURNAISE 6, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 7, LA PORTE DE CUIVRE 10) ; L’ALTERNATEUR est le 7e du chapitre 6, en 6-08 LA DYNAMO (les dix salles du chapitre 7 avaient déjà un gardien depuis la v1.92)'],
  ['BOSS', '112 (70 + 42)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '42/42 (41/41 → 42/42 ; titre « BOSS DE SALLE (v1.26-v1.93) »)'],
  ['FAMILLES', '148 espèces : LA NASSE en cercle-mouvant (anneau 0xc8a8ff qui se referme de 6,0 m à 0,8 m), L’AMORCE en projectile (trait 0xffe070 parable, 16 m/s), LE CONTRETEMPS en contact (feinte 0,45 s puis frappe 0,55 s, 18 dégâts dans 2,8 m) ; #familles recompte les groupes'],
  ['PLAFOND tg', '18 cercles (inchangé) : LA NASSE 1 anneau 0xc8a8ff au point verrouillé (6,0 → 0,8 m), L’AMORCE 1 anneau 0xffd870 à ses pieds (0,8 → 1,8 m), LE CONTRETEMPS 1 anneau 0xffb0e0 puis 0xff4ab8 de 2,8 m, L’ALTERNATEUR 1 disque 0xfff0a0 de 4,2 m (LA DÉCHARGE), 1 anneau 0xfff0a0 de 1,8 m (L’ARC) et 1 anneau doré 0xffe08a 1,5 → 2,5 m en récupération'],
  ['SURVIE', 'vague 12 pour LA NASSE, L’AMORCE et LE CONTRETEMPS'],
  ['TRAME', 'v1.93 mesurée le 2026-12-30 (profile(24, 6), medium, 1440×900, ANGLE Metal sur Apple M4 Pro) : 6-06 LE CARILLON (hors passe) médiane 9,1 ms / p95 19,6 ms / 311 appels / 108 304 triangles / 8 lampes ; 6-05 L’HORLOGE MÈRE après la passe médiane 11,5 ms / p95 16,5 ms / 279 appels / 136 840 triangles / 8 lampes ; arène de 6-08 LA DYNAMO (gardien vaincu) médiane 14,9 ms / p95 34,5 ms / 328 appels / 140 628 triangles / 8 lampes ; 6-08 avec L’ALTERNATEUR en combat médiane 14,6 ms / p95 27,4 ms / 406 appels / 144 378 triangles / 8 lampes — tableau #render-perf-v193-table'],
  ['VERSION', '1.93.0 — 2026-12-30'],
];

export const V193_VERDICT = {
  intro:
    'La v1.93.0 ajoute trois espèces (LA NASSE, L’AMORCE, LE CONTRETEMPS ; 145 → 148 ; une par chapitre, chapitres 5, 6 et 7), un 42e gardien de salle (L’ALTERNATEUR, 6-08 LA DYNAMO, chapitre 6 LA MACHINE-MONDE, 330 PV, type zone, soin +40 PV, code coop 42 ; musée 41/41 → 42/42), une 59e disposition de salle (LA MEURTIÈRE, 7-06 LES GOULOTTES ; 7-06 quitte LE RÂTELIER, qui reste en 3-09) et une passe 3D du chapitre 6 LA MACHINE-MONDE (portique, tuyauterie, cheminées, rouages, éclairage, brume et poussière par salle), sans aucun changement de gameplay existant et sans décor retiré. ÉCART : le brief demandait le 42e gardien dans un niveau 7-0x sans gardien ; depuis la v1.92 les dix salles du chapitre 7 en ont un, donc L’ALTERNATEUR vit en 6-08 LA DYNAMO (niveau 57), première salle libre voisine du chapitre 7, sans déplacer aucun gardien. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée : le gardien 42 et les trois espèces passent par les chemins génériques des 41 gardiens et des 145 espèces précédentes. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12, un emplacement libre de plus change de type dans douze niveaux (5-04, 5-06, 5-08, 5-10, 6-04, 6-05, 6-08, 6-10, 7-03, 7-05, 7-07 et 7-08), 7-06 passe à LA MEURTIÈRE, 6-08 gagne un gardien de salle et le chapitre 6 reçoit la passe 3D (sauf 6-06). Compteurs : 148 espèces, 59 dispositions, 70 niveaux, 42 gardiens (4/5/6/5/5/7/10), 112 boss (70 + 42), 57 crânes, musée 42/42. Version 1.93.0, GAME_UPDATED 2026-12-30.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 148 ; LA NASSE forcée en 5-04/5-06/5-08/5-10, L’AMORCE en 6-04/6-05/6-08/6-10, LE CONTRETEMPS en 7-03/7-05/7-07/7-08 ; Survie vague 12), scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 59 clés ; roomLayoutFor : 65 = LA MEURTIÈRE, 3-09 = LE RÂTELIER), scripts/generate-attacks.mjs (72 attaques nommées, 42 gardiens), ROOM_BOSSES.length = 42 (répartition par chapitre 4/5/6/5/5/7/10), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.93.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot ; le gardien 42 et les trois espèces passent par les chemins coop génériques (variante 42 dans le snapshot, télégraphes tg, hôte qui calcule pour tous). La traversée de LA MEURTIÈRE est vérifiée par script (grille de 0,1 m, rayon 0,45 m), pas à la manette. La trame du chapitre 6 est mesurée par profile(24, 6) sur la machine d’exécution (ANGLE Metal sur Apple M4 Pro, qualité medium, 1440×900) : 6-06 hors passe 9,1 ms, 6-05 après la passe 11,5 ms, arène de 6-08 après la passe 14,9 ms (gardien vaincu) et 14,6 ms (gardien en combat), au-dessus de la référence v1.80 de 12,1 ms pour l’arène de 6-08 ; aucune baisse de qualité n’a été appliquée. La passe v1.93 est lue dans level.ts ; aucune mesure colorimétrique n’a été faite.',
  verdict:
    'VERDICT : LA NASSE (146e espèce, 52 PV, 1,8 m/s, 0xd0a8ff, anneau 0xc8a8ff qui se referme de 6,0 m à 0,8 m en 2,4 s autour du point verrouillé, 18 dégâts dans les 6,0 m, frappe 0,35 s, récupération 1,0 s, recharge 3,6 à 4,4 s), L’AMORCE (147e espèce, 46 PV, 2,5 m/s, 0xffd870, charge de 1,6 s avec anneau 0xffd870 de 0,8 m à 1,8 m, puis un trait 0xffe070 PARABLE à 16 m/s, 15 dégâts, prédiction 0,2 s, frappe 0,3 s, récupération 0,9 s, recharge 2,8 à 3,6 s), LE CONTRETEMPS (148e espèce, 56 PV, 3,0 m/s, 0xff8ad8, feinte de 0,45 s anneau 0xffb0e0 sans dégât puis vraie frappe de 0,55 s anneau 0xff4ab8, 18 dégâts dans 2,8 m, frappe 0,3 s, récupération 0,9 s, recharge 1,8 à 2,4 s), L’ALTERNATEUR (42e gardien, 6-08 LA DYNAMO, 330 PV, type zone, LA DÉCHARGE : disque 0xfff0a0 de 4,2 m, 1,0 s, 15 dégâts, L’ARC : 0,7 s puis trois orbes parables 0xfff0a0 de 9 dégâts à 13 m/s, récupération 1,5 s à ×1,5 anneau doré 0xffe08a 1,5 → 2,5 m, frappe 0,35 s, recharge 2,0 à 2,8 s, soin +40 PV, code coop 42), LA MEURTIÈRE (59e disposition, mur-bouclier 5,2 × 1,45 × 0,8 m, deux écrans 1,6 × 2,2 × 0,6 m, 3 blocs, 7-06 LES GOULOTTES) et la passe 3D du chapitre 6 (portique, tuyauterie, cheminées, trois rouages, lampe turquoise en plus, brume et poussière par salle ; 6-06 exclue) sont dans game-src du build 1.93.0. Ces faits sont lus dans le code et recomptés.',
};

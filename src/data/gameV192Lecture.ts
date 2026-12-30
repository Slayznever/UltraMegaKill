// Lecture v1.92 : pour chaque nouveauté, CE QU'ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE HUBLOT, la 58e disposition LA BASCULE et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts).

export interface V192Check {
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

export const V192_CHECKS: V192Check[] = [
  {
    id: 'gueuse',
    num: '01',
    name: 'LA GUEUSE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '143e ESPÈCE · 54 PV (81 EN COOP À ×1,5)',
    where: '4-04 LES CLOCHES (33) · 4-05 LE LABYRINTHE (34) · 4-07 LE SILENCE (36) · 4-08 LES NOYÉS (37) · CHAPITRE 4 L’ABÎME PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type gueuse, vague v1.92) · enemies.ts (aiGueuse, GUEUSE_WINDUP, GUEUSE_ORB_SPEED, GUEUSE_ORB_SCALE, GUEUSE_DMG)',
    stats: '54 PV · 2,2 m/s · rayon 0,72 m · hauteur 2,10 m · headY 1,76 · headR 0,34 · couleur 0xd8bc78 · cadavre 0x2e2618 · soin 22 · 555 points · garde 8 à 13 m · anneau 0xd8bc78 de 2,0 m · orbe 0xd8c890 échelle 2,0, NON parable',
    does:
      'Il garde 8 à 13 m à vue (2,2 m/s). ORBE LENTE ET LOURDE : depuis 6 à 16 m, à vue et recharge finie, il s’arrête et télégraphie 1,4 s (GUEUSE_WINDUP ; anneau 0xd8bc78 de 2,0 m à ses pieds, aucun dégât). À la fin : une grosse orbe 0xd8c890 (échelle 2,0, GUEUSE_ORB_SCALE ; rayon 0,56 m) part vers la position de la cible à cet instant (prédiction 0 : elle ne se corrige pas) à 8,5 m/s (GUEUSE_ORB_SPEED) et frappe 20 dégâts (GUEUSE_DMG). Elle est NON parable : la parade ne la renvoie pas. Frappe 0,35 s (GUEUSE_STRIKE), récupération 0,9 s (GUEUSE_RECOVER), recharge 3,0 à 3,8 s.',
    counter:
      'Un pas de côté suffit : l’orbe part à 8,5 m/s vers l’endroit où tu étais à la fin des 1,4 s et ne tourne plus. Le télégraphe de 1,4 s et l’anneau de 2,0 m à ses pieds annoncent le tir : change de ligne ou marche pendant l’armement. Elle ne se pare pas : on l’esquive. Après le tir, elle récupère 0,9 s puis recharge 3,0 à 3,8 s : 54 PV, une courte rafale entre deux orbes suffit.',
    note:
      'Où la trouver : forcée en 4-04 LES CLOCHES (33), 4-05 LE LABYRINTHE (34), 4-07 LE SILENCE (36) et 4-08 LES NOYÉS (37) à (p.x − 2,5 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 4 L’ABÎME (fromChapter 3). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (une au plus par vague, deux dès la vague 16). Fiche complète : #espece-gueuse.',
    source: 'game-src/src/game/enemyRoster.ts (gueuse) ; enemies/enemies.ts (aiGueuse, GUEUSE_WINDUP, GUEUSE_ORB_SPEED, GUEUSE_ORB_COLOR, GUEUSE_ORB_SCALE, GUEUSE_DMG, GUEUSE_STRIKE, GUEUSE_RECOVER) ; level/level.ts (V192_FORCED_GUEUSE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'carreau',
    num: '02',
    name: 'LE CARREAU — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '144e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '5-04 LA NEF BLANCHE (43) · 5-05 LES GRANDES ORGUES (44) · 5-08 LES MARCHES D’OR (47) · 5-09 LE SANCTUAIRE (48) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type carreau, vague v1.92) · enemies.ts (aiCarreau, CARREAU_WINDUP, CARREAU_HALF, CARREAU_DMG, squareFrameGeometry)',
    stats: '50 PV · 2,4 m/s · rayon 0,64 m · hauteur 2,00 m · headY 1,70 · headR 0,32 · couleur 0xfff4d0 · cadavre 0x3a3428 · soin 20 · 550 points · garde 8 à 13 m · cadre carré 0xfff4d0 de 4,6 m de côté (demi-côté 2,3 m) · 16 dégâts dans le carré',
    does:
      'Il garde 8 à 13 m à vue (2,4 m/s). GÉOMÉTRIE — UN CARRÉ, PAS UN CERCLE : depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,2 s (CARREAU_WINDUP) un CADRE CARRÉ 0xfff4d0 de 4,6 m de côté (demi-côté 2,3 m, CARREAU_HALF) centré sur la position verrouillée au début de l’armement (lockX / lockZ). Le télégraphe est un cadre carré au sol à liseré sombre 0x10140a (pool dédié salleSquares / guestSquares, 7e champ du télégraphe = 2), jamais un cercle. À la fin : 16 dégâts non parables (CARREAU_DMG) pour toute cible dans le carré (|Δx| ≤ 2,3 m et |Δz| ≤ 2,3 m autour du point verrouillé, |Δy| < 2,6 m) ; éclats aux quatre coins du carré. Frappe 0,35 s (CARREAU_STRIKE), récupération 0,9 s (CARREAU_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Le carré est large (4,6 m de côté) mais ses coins se contournent : sors du cadre par le côté le plus proche pendant les 1,2 s, ou coupe par un coin. Le point est verrouillé au début de l’armement et ne bouge plus : le carré ne te suit pas. Les 16 dégâts ne se parent pas. Après la frappe, il récupère 0,9 s puis recharge 2,6 à 3,4 s : 50 PV.',
    note:
      'Où le trouver : forcé en 5-04 LA NEF BLANCHE (43), 5-05 LES GRANDES ORGUES (44), 5-08 LES MARCHES D’OR (47) et 5-09 LE SANCTUAIRE (48) à (p.x + 2,5 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (un au plus par vague, deux dès la vague 16). Fiche complète : #espece-carreau.',
    source: 'game-src/src/game/enemyRoster.ts (carreau) ; enemies/enemies.ts (aiCarreau, CARREAU_WINDUP, CARREAU_HALF, CARREAU_DMG, CARREAU_STRIKE, CARREAU_RECOVER, groundRings 7e champ, salleSquares / guestSquares) ; level/level.ts (V192_FORCED_CARREAU) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'blinde',
    num: '03',
    name: 'LE BLINDEUR — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '145e ESPÈCE · 44 PV (66 EN COOP À ×1,5)',
    where: '6-02 LES GRANDS ROUAGES (51) · 6-03 LA CHAUDIÈRE (52) · 6-07 LE PILON (56) · 6-09 LE VERROU (58) · CHAPITRE 6 LA MACHINE-MONDE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type blinde, vague v1.92) · enemies.ts (aiBlinde, blindeHasTarget, applyBlindeShield, BLINDE_WINDUP, BLINDE_RADIUS, BLINDE_SHIELD, BLINDE_SHIELD_T, BLINDE_MAX)',
    stats: '44 PV · 2,7 m/s · rayon 0,60 m · hauteur 1,95 m · headY 1,68 · headR 0,30 · couleur 0x58d8f0 · cadavre 0x16303a · soin 19 · 550 points · garde 9 à 15 m · anneau 0x9ae8ff de 3,0 m · renfort 18 points / 8,0 s à 3 alliés au plus dans 6,5 m · recharge 5,0 à 6,2 s',
    does:
      'Il garde 9 à 15 m à vue (2,7 m/s) et NE VISE JAMAIS LE JOUEUR : il ne blesse pas. SOUTIEN : dès que sa recharge est finie et qu’un allié ordinaire vivant (hors gardien de salle, boss, cible et sentinelle) à 6,5 m ou moins (BLINDE_RADIUS) n’a pas de bouclier, il s’arrête et télégraphie 0,8 s (BLINDE_WINDUP ; anneau 0x9ae8ff de 3,0 m à ses pieds). À la fin : bouclier temporaire (champ renfort) de 18 points (BLINDE_SHIELD) pendant 8,0 s (BLINDE_SHIELD_T) à TROIS alliés au plus (BLINDE_MAX) dans 6,5 m, anneau doré 0xffe070 sous chacun ; un allié qui a déjà un renfort n’est pas remplacé. Frappe 0,35 s (BLINDE_STRIKE), recharge 5,0 à 6,2 s.',
    counter:
      'Il ne tire pas : tue-le d’abord (44 PV) ou vide les boucliers de 18 points qu’il pose toutes les 5,0 à 6,2 s. Pendant ses 0,8 s d’armement (anneau 0x9ae8ff de 3,0 m), éloigne les alliés de 6,5 m ou achève-le : le renfort n’est pas encore posé. Un allié renforcé montre un anneau doré 0xffe070 : ses 18 points passent avant ses PV.',
    note:
      'Où le trouver : forcé en 6-02 LES GRANDS ROUAGES (51), 6-03 LA CHAUDIÈRE (52), 6-07 LE PILON (56) et 6-09 LE VERROU (58) à (p.x + 2,4 ; −8,5) : mêmes niveaux que LE LAMINOIR, choisis pour leurs faibles effectifs forcés, un emplacement libre de plus, même effectif. Chapitre de première apparition : 6 LA MACHINE-MONDE (fromChapter 5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (un au plus par vague, deux dès la vague 16). Fiche complète : #espece-blinde.',
    source: 'game-src/src/game/enemyRoster.ts (blinde) ; enemies/enemies.ts (aiBlinde, blindeHasTarget, applyBlindeShield, BLINDE_WINDUP, BLINDE_RADIUS, BLINDE_SHIELD, BLINDE_SHIELD_T, BLINDE_MAX, BLINDE_STRIKE ; renfort / renfortT) ; level/level.ts (V192_FORCED_BLINDEUR) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'hublot',
    num: '04',
    name: 'LE HUBLOT — 41e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '320 PV (480 EN COOP À ×1,5) · CODE COOP 41',
    where: '7-01 LE SEUIL DE CUIVRE (niveau 60) · CHAPITRE 7 LA PORTE DE CUIVRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id hublot, 41e entrée, 10e gardien du chapitre 7) · enemies.ts (aiSalleHublot, HUBLOT_BOSS, takeDamage hublotHp, roomBossVariantCode 41) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '320 PV · type zone (attackTypes zone et tir) · soin +40 PV · sous-titre « La fenêtre du foyer » · fenêtre à casser 70 points (HUBLOT_WINDOW) · récupération 1,8 s à ×1,5 · carré 0xffc070 de 4,4 m de côté (demi-côté 2,2 m), 1,2 s, 16 dégâts · trois orbes parables 0xffc070, 0,6 s, 8 dégâts, 12 m/s',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE HUBLOT surgit à (x ; zDoor + 5 m). FENÊTRE À CASSER : hors récupération, la coque reste fermée et tous les coups sont absorbés par le hublot (70 points, HUBLOT_WINDOW, hublotHp dans takeDamage). Quand le hublot tombe à zéro, il se brise : la coque s’ouvre 1,8 s (HUBLOT_RECOVER, state recover, dégâts ×1,5, anneau doré 1,5 → 2,5 m), puis le hublot se reforme à 70 points. DEUX ATTAQUES en alternance (patternCount 0 puis 1) : LA PLAQUE DE CUIVRE — 1,2 s d’armement (HUBLOT_PLAQUE_WINDUP), un cadre CARRÉ 0xffc070 de 4,4 m de côté (demi-côté 2,2 m, HUBLOT_PLAQUE_HALF) centré sur la position verrouillée au début de l’armement, 16 dégâts non parables (HUBLOT_PLAQUE_DMG) dans le carré (|Δx| ≤ 2,2 m, |Δz| ≤ 2,2 m, |Δy| < 2,6 m), éclats aux quatre coins ; LE JET DE BRAISES — 0,6 s d’armement (HUBLOT_JET_WINDUP), puis trois orbes parables 0xffc070 (8 dégâts chacune, HUBLOT_ORB_DMG, 12 m/s, HUBLOT_ORB_SPEED) en éventail (écart latéral ±0,24), parables et renvoyables à la parade. Frappe 0,35 s (HUBLOT_STRIKE), recharge 2,0 à 2,8 s, garde 8 à 13 m à 0,5 × vitesse des gardiens (CFG.salle.speed). En coop, l’hôte calcule pour tous. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Première étape : casser la fenêtre. Tant qu’elle tient (70 points), tous les coups sont absorbés par le hublot et la coque ne prend rien. Quand il se brise, la coque s’ouvre 1,8 s et les dégâts sont multipliés par 1,5 : c’est la fenêtre pour tirer. Puis le hublot se reforme à 70 points. Côté attaques : LA PLAQUE DE CUIVRE est un carré de 4,4 m verrouillé au début des 1,2 s — sors du cadre ou coupe par un coin ; LE JET DE BRAISES arrive après 0,6 s en trois orbes parables — pare-les pour les lui renvoyer ou esquive-les de côté.',
    note:
      'Où le trouver : 7-01 LE SEUIL DE CUIVRE (niveau 60), chapitre 7 LA PORTE DE CUIVRE (le champ chapter de bossData vaut 6, indice 0, donc chapitre affiché 7). C’était le seul niveau du chapitre 7 sans gardien de salle. LA PORTE DE CUIVRE passe de neuf à dix gardiens (7-01 LE HUBLOT, 7-02 LA GÂCHETTE, 7-03 LE PILON, 7-04 LE BATTANT, 7-05 LE PÊNE, 7-06 LE LIEN, 7-07 LE PIGNON, 7-08 LE VANTAIL, 7-09 LE LOQUET, 7-10 LE MANDAT) ; les sept chapitres comptent 4/5/6/5/5/6/10 = 41 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-hublot ; fiche dans la page des gardiens : #gardien-hublot.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, hublot) ; enemies/enemies.ts (aiSalleHublot, HUBLOT_WINDOW, HUBLOT_RECOVER, HUBLOT_PLAQUE_HALF, HUBLOT_PLAQUE_DMG, HUBLOT_PLAQUE_WINDUP, HUBLOT_JET_WINDUP, HUBLOT_ORB_DMG, HUBLOT_ORB_SPEED, HUBLOT_STRIKE, takeDamage hublotHp, roomBossVariantCode 41, HUBLOT_BOSS) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'bascule',
    num: '05',
    name: 'LA BASCULE — 58e DISPOSITION DE SALLE',
    badge: 'FLÉAU 1,8 × 2,6 × 5,2 m · 4 BLOCS · 7-04 LE PONT DE LAMES',
    where: '7-04 LE PONT DE LAMES (63, LA PORTE DE CUIVRE)',
    role: 'level/level.ts (RoomLayout bascule, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 63, layoutBlocks, dressV192Layout), levels.ts (ROOM_LAYOUT_COUNT = 58)',
    stats: 'centre z = cz = −0,58 l (l = longueur) · fléau 1,8 × 2,6 × 5,2 m à (x ; cz) · contrepoids 1,3 × 1,5 × 1,5 m à (x − 3,4 ; cz + 2,0) et (x + 3,4 ; cz − 2,0) · plateau 3,4 × 0,55 × 1,3 m à (x ; cz + 4,4) · passage fléau ↔ contrepoids 1,85 m · passage extérieur 1,45 m (7-04, salle de 11 m) · liserés cuivre 0xffb050, acier 0xa8e8e0, laiton 0xffe08a',
    does:
      'Quatre volumes SOLIDES derrière la herse, centre à z = cz = −0,58 l : le fléau (mur de cuivre central de 1,8 m de large, 2,6 m de haut et 5,2 m de long) à (x ; cz) ; le contrepoids gauche (1,3 × 1,5 × 1,5 m) à (x − 3,4 ; cz + 2,0) ; le contrepoids droit (1,3 × 1,5 × 1,5 m) à (x + 3,4 ; cz − 2,0) ; le plateau bas (3,4 × 0,55 × 1,3 m) à (x ; cz + 4,4). Quatre blocs SOLIDES. Circulation en S : on entre par un côté du fléau, on passe entre le fléau et le contrepoids (1,85 m de jour), puis on ressort de l’autre côté. En 7-04 (salle de 11 m), le passage extérieur entre chaque contrepoids et le mur fait 1,45 m (1,0 m libre pour le rayon joueur de 0,45 m). Le sas et l’arène du gardien (z ≥ −0,34 l) restent libres. Décor non solide (dressV192Layout) : liserés de cuivre 0xffb050 sur le fléau et de laiton 0xffe08a sur le plateau, liserés d’acier 0xa8e8e0 sur les deux contrepoids, trois halos de cuivre, brume basse d’acier, une lampe pulsée de cuivre — kits existants, aucun shader neuf.',
    counter:
      'On ne traverse pas droit : le fléau occupe le centre sur 5,2 m de long, et chaque contrepoids ferme un côté en diagonale (gauche devant, droit derrière). On passe en S : entre le fléau et le contrepoids gauche (1,85 m), puis entre le fléau et le contrepoids droit (1,85 m), ou par le passage extérieur de 1,45 m le long des murs. Le plateau bas (0,55 m de haut) se saute ou se contourne. Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) : sas, arène, derrière le fléau, coins du fond, passages entre fléau et contrepoids et passages extérieurs sont tous atteignables ; aucun bloc ne s’interpénètre.',
    note:
      'Où la trouver : 7-04 LE PONT DE LAMES (63) seulement. 7-04 quitte LES CONDUITES, qui restent en 6-03 LA CHAUDIÈRE (53). La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-bascule.',
    source: 'game-src/src/game/level/level.ts (RoomLayout bascule, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 63, layoutBlocks, dressV192Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 58) ; src/data/gameLayouts.ts (LA BASCULE, 7-04 LE PONT DE LAMES ; LES CONDUITES, 6-03 LA CHAUDIÈRE).',
  },
  {
    id: 'visuel',
    num: '06',
    name: 'PASSE VISUELLE v1.92',
    badge: 'LAITON 1,50 · LISERÉS DE LA VOIE · HALOS DES NOUVEAUX VENUS',
    where: 'TOUTES LES SALLES (LAITON) · LA VOIE (3-02 LES BRAISES) · LA BASCULE (7-04) · TROIS NOUVEAUX ENNEMIS ET LE HUBLOT · PASSE VISUELLE LÉGÈRE, SANS LAMPE NI APPEL DE DESSIN EN PLUS AILLEURS',
    role: 'level/level.ts (SURFACE_PBR brass, commentaire v1.92 ; dressV191Layout ; dressV192Layout) · enemies/enemies.ts (FAMILY_GLOW, TypeVisuals hublot) · engine/enemyModels.ts · engine/enemySprites.ts',
    stats: 'brass : rugosité 0,20, métal 0,95, relief 0,16, environnement 1,45 → 1,50 · 2 liserés de cuivre 0xffb050 sur les flancs de la caisse de LA VOIE · 3 halos, 1 brume basse et 1 lampe pulsée de cuivre dans LA BASCULE',
    does:
      'Dans level.ts (SURFACE_PBR), l’environnement du laiton (brass) passe de 1,45 à 1,50 ; rugosité, métallicité, relief et teintes ne changent pas. Décor existant amélioré sans rien retirer : dans dressV191Layout (LA VOIE, 3-02 LES BRAISES seulement), deux liserés de cuivre 0xffb050 sont ajoutés sur les flancs de la caisse du wagonnet (x ± 1,21 ; y 1,02 ; 3,0 m de long). Les trois nouvelles espèces reçoivent leurs entrées FAMILY_GLOW, leurs halos dans le modèle voxel et dans les sprites ; LE HUBLOT reçoit son corps et son halo teintés et ses halos dans HUBLOT_BOSS ; LA BASCULE allume ses liserés, trois halos, une brume basse et une lampe pulsée de cuivre. Aucune lumière ajoutée ailleurs, aucun appel de dessin ajouté, aucun décor retiré, aucune collision touchée, aucun chiffre de gameplay modifié.',
    counter:
      'Rien à faire côté joueur : c’est la même scène, avec des reflets d’environnement un peu plus présents sur le laiton, deux liserés de cuivre sur la caisse du wagonnet de LA VOIE, et les halos et lumières des nouveaux venus. La passe v1.91 (acier, carrelage d’acier, lampe de LA VOIE) reste en place ; elle est documentée dans le bloc #design-v191 du panneau RENDU.',
    note:
      'Où : partout où le laiton existe, dans LA VOIE en 3-02 LES BRAISES (21) pour les deux liserés de la caisse, dans LA BASCULE en 7-04 LE PONT DE LAMES (63) pour la lampe, et sur les modèles et sprites de LA GUEUSE, LE CARREAU, LE BLINDEUR et LE HUBLOT. La 6-06 LE CARILLON (55) garde son décor et son tirage. Aucune mesure de trame n’est publiée pour la v1.92 ; le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro, #render-perf-v180-table).',
    source: 'game-src/src/game/level/level.ts (SURFACE_PBR brass ; dressV191Layout ; dressV192Layout) ; enemies/enemies.ts (FAMILY_GLOW, TypeVisuals) ; engine/enemyModels.ts (GUEUSE, CARREAU, BLINDE, HUBLOT_BOSS) ; engine/enemySprites.ts (NORMAL_GLOW) ; bloc #design-v192 du panneau RENDU et #design-v191 pour la passe v1.91.',
  },
];

export const V192_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '145 (142 → 145 : LA GUEUSE, LE CARREAU, LE BLINDEUR)'],
  ['DISPOSITIONS', '58 (57 → 58 : LA BASCULE)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '41 (40 → 41 : LE HUBLOT, code coop 41)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 5 / 6 / 5 / 5 / 6 / 10 (LE PRÉLUDE 4, LE COFFRE 5, LA FOURNAISE 6, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 6, LA PORTE DE CUIVRE 10) ; LE HUBLOT est le 10e du chapitre 7, en 7-01 LE SEUIL DE CUIVRE'],
  ['BOSS', '111 (70 + 41)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '41/41 (40/40 → 41/41 ; titre « BOSS DE SALLE (v1.26-v1.92) »)'],
  ['FAMILLES', '145 espèces : LA GUEUSE en projectile (orbe lente et lourde non parable), LE CARREAU en géométrie (cadre carré au sol), LE BLINDEUR en soutien (renfort 18 points / 8,0 s) ; #familles recompte les groupes'],
  ['PLAFOND tg', '18 cercles (inchangé) + cadres carrés hors plafond (pool dédié : LE CARREAU 1 cadre 0xfff4d0 de 4,6 m de côté, LA PLAQUE DE CUIVRE de LE HUBLOT 1 cadre 0xffc070 de 4,4 m de côté) ; LA GUEUSE 1 anneau 0xd8bc78 de 2,0 m + son orbe, LE BLINDEUR 1 anneau 0x9ae8ff de 3,0 m + anneaux dorés des alliés, LE HUBLOT anneau doré 1,5 → 2,5 m en récupération'],
  ['SURVIE', 'vague 12 pour LA GUEUSE, LE CARREAU et LE BLINDEUR'],
  ['TRAME', 'aucune mesure de trame v1.92 ; dernier relevé réel : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.92'],
  ['VERSION', '1.92.0 — 2026-12-30'],
];

export const V192_VERDICT = {
  intro:
    'La v1.92.0 ajoute trois espèces (LA GUEUSE, LE CARREAU, LE BLINDEUR ; 142 → 145 ; une par chapitre, chapitres 4, 5 et 6), un 41e gardien de salle (LE HUBLOT, 7-01 LE SEUIL DE CUIVRE, chapitre 7 LA PORTE DE CUIVRE, 320 PV, type zone, soin +40 PV, code coop 41 ; musée 40/40 → 41/41), une 58e disposition de salle (LA BASCULE, 7-04 LE PONT DE LAMES ; 7-04 quitte LES CONDUITES, qui restent en 6-03 LA CHAUDIÈRE) et une passe visuelle légère (laiton 1,45 → 1,50, deux liserés de cuivre sur la caisse de LA VOIE, halos et lumières des nouveaux venus), sans aucun changement de gameplay existant et sans décor retiré. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée : le gardien 41 et les trois espèces passent par les chemins génériques des 40 gardiens et des 142 espèces précédentes. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12, un emplacement libre de plus change de type dans douze niveaux (4-04, 4-05, 4-07, 4-08, 5-04, 5-05, 5-08, 5-09, 6-02, 6-03, 6-07 et 6-09), 7-04 passe à LA BASCULE, 7-01 gagne un gardien de salle, le laiton gagne 0,05 d’environnement et LA VOIE deux liserés de cuivre. Compteurs : 145 espèces, 58 dispositions, 70 niveaux, 41 gardiens (4/5/6/5/5/6/10), 111 boss (70 + 41), 57 crânes, musée 41/41. Version 1.92.0, GAME_UPDATED 2026-12-30.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 145 ; LA GUEUSE forcée en 4-04/4-05/4-07/4-08, LE CARREAU en 5-04/5-05/5-08/5-09, LE BLINDEUR en 6-02/6-03/6-07/6-09 ; Survie vague 12) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 58 clés ; roomLayoutFor : 63 = LA BASCULE, 53 = LES CONDUITES), ROOM_BOSSES.length = 41 (répartition par chapitre 4/5/6/5/5/6/10), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.92.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot ; le gardien 41 et les trois espèces passent par les chemins coop génériques (variante 41 dans le snapshot, télégraphes tg, hôte qui calcule pour tous ; LE CARREAU et LA PLAQUE DE CUIVRE de LE HUBLOT ajoutent un 7e champ « 2 » au télégraphe et un pool de cadres carrés côté hôte comme côté invité). La traversée de LA BASCULE est vérifiée par script (grille de 0,1 m, rayon 0,45 m), pas à la manette. Le lot ne publie aucune mesure de trame pour la v1.92 : le tableau #render-perf-v192-table n’existe pas et aucun chiffre de trame n’est avancé ; le dernier relevé réel reste celui de la v1.80.',
  verdict:
    'VERDICT : LA GUEUSE (143e espèce, 54 PV, 2,2 m/s, 0xd8bc78, orbe 0xd8c890 échelle 2,0, non parable, 8,5 m/s, 20 dégâts, après 1,4 s d’armement et un anneau 0xd8bc78 de 2,0 m, frappe 0,35 s, récupération 0,9 s, recharge 3,0 à 3,8 s), LE CARREAU (144e espèce, 50 PV, 2,4 m/s, 0xfff4d0, cadre carré 0xfff4d0 de 4,6 m de côté — demi-côté 2,3 m —, 1,2 s, 16 dégâts dans le carré, 0 dehors, frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s), LE BLINDEUR (145e espèce, 44 PV, 2,7 m/s, 0x58d8f0, soutien : renfort 18 points pendant 8,0 s à trois alliés au plus dans 6,5 m après 0,8 s d’armement et un anneau 0x9ae8ff de 3,0 m, recharge 5,0 à 6,2 s, ne vise jamais le joueur), LE HUBLOT (41e gardien, 7-01 LE SEUIL DE CUIVRE, 320 PV, type zone, fenêtre à casser 70 points, coque ouverte 1,8 s à ×1,5, LA PLAQUE DE CUIVRE : carré 0xffc070 de 4,4 m de côté, 1,2 s, 16 dégâts, LE JET DE BRAISES : 0,6 s puis trois orbes parables 0xffc070 de 8 dégâts à 12 m/s, frappe 0,35 s, recharge 2,0 à 2,8 s, soin +40 PV, code coop 41), LA BASCULE (58e disposition, fléau 1,8 × 2,6 × 5,2 m, deux contrepoids 1,3 × 1,5 × 1,5 m en diagonale, plateau 3,4 × 0,55 × 1,3 m, 4 blocs, 7-04 LE PONT DE LAMES) et la passe visuelle (laiton 1,50, liserés de cuivre de la caisse de LA VOIE, halos et lumières des nouveaux venus) sont dans game-src du build 1.92.0. Ces faits sont lus dans le code et recomptés.',
};

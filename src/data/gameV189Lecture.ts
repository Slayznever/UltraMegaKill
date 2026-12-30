// Lecture v1.89 : pour chaque nouveauté, CE QU'ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LA GÂCHETTE, la 55e disposition LA PASSERELLE, les correctifs coop et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, weapons/weapons.ts, engine/renderData.ts, engine/enemyModels.ts,
// engine/enemySprites.ts, version.ts).

export interface V189Check {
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

export const V189_CHECKS: V189Check[] = [
  {
    id: 'eteint',
    num: '01',
    name: 'L’ÉTEINT — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '134e ESPÈCE · 52 PV (78 EN COOP À ×1,5)',
    where: '4-02 LES FOSSES (31) · 4-03 LE LAC NOIR (32) · 4-09 LA DERNIÈRE PORTE (38) · 4-10 LE CŒUR DE L’ABÎME (39) · CHAPITRE 4 L’ABÎME PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type eteint, vague v1.89) · enemies.ts (aiEteint, ETEINT_R, ETEINT_WINDUP, ETEINT_DMG, ETEINT_DARK, takeDamage, darknessAt)',
    stats: '52 PV · 2,9 m/s · rayon 0,64 m · hauteur 2,04 m · headY 1,76 · headR 0,32 · couleur 0x7c6cff · cadavre 0x2a2450 · soin 21 · 560 points · garde 8 à 13 m',
    does:
      'Il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (ETEINT_WINDUP) un cercle indigo 0x7c6cff de rayon FIXE 3,0 m (ETEINT_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin : 12 dégâts non parables (ETEINT_DMG) pour toute cible dans le cercle (≤ 3,0 m, |Δy| < 2,6 m), puis la salle s’éteint 5,0 s (ETEINT_DARK : darkT = 5,0 ; darknessAt passe à 0,82, les lumières de la salle sont multipliées par 0,36). COQUE DE LUMIÈRE : tant que darkT ≤ 0, takeDamage renvoie le coup (ricochet, aucun PV perdu). Pendant les 5,0 s de noir, il est vulnérable à tous les coups et ne lance aucun nouvel armement. À la fin du noir, la coque se referme (anneau 2,2 m, étincelles, clic). Frappe 0,35 s (ETEINT_STRIKE), récupération 0,9 s (ETEINT_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Deux temps. D’abord, tant que la salle est éclairée, inutile de tirer : tous les coups ricochent sur sa coque. Ensuite, sors du cercle de 3,0 m pendant les 1,0 s (ou encaisse 12 dégâts) : à la fin du cercle, la salle s’éteint 5,0 s et sa coque tombe. C’est LA fenêtre : 52 PV à vider en 5,0 s, pendant lesquelles il ne prépare rien. À la fin des 5,0 s, la coque se referme et il reprend ses cercles.',
    note:
      'Où le trouver : forcé en 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-09 LA DERNIÈRE PORTE (38) et 4-10 LE CŒUR DE L’ABÎME (39) à (p.x − 7,0 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 4 L’ABÎME (fromChapter 3). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12. Fiche complète : #espece-eteint.',
    source: 'game-src/src/game/enemyRoster.ts (eteint) ; enemies/enemies.ts (aiEteint, ETEINT_R, ETEINT_WINDUP, ETEINT_DMG, ETEINT_DARK, ETEINT_STRIKE, ETEINT_RECOVER, takeDamage, darknessAt) ; level/level.ts (V189_FORCED_ETEINT) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'revenant',
    num: '02',
    name: 'LE REVENANT — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '135e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '5-02 LES COLONNES (41) · 5-03 LE CHŒUR DE MARBRE (42) · 5-07 LE TRÔNE VIDE (46) · 5-10 L’ŒIL DE DIEU (49) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type revenant, vague v1.89) · enemies.ts (aiRevenant, REVENANT_R, REVENANT_WINDUP, REVENANT_DMG, REVENANT_KNEEL, takeDamage)',
    stats: '50 PV · 2,9 m/s · rayon 0,62 m · hauteur 2,02 m · headY 1,75 · headR 0,32 · couleur 0xfff0a8 · cadavre 0x4a4024 · soin 20 · 560 points · garde 8 à 13 m',
    does:
      'Il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (REVENANT_WINDUP) un cercle or pâle 0xfff0a8 de rayon FIXE 3,0 m (REVENANT_R) au point verrouillé ; à la fin, 13 dégâts non parables (REVENANT_DMG) dans le cercle (≤ 3,0 m, |Δy| < 2,6 m). AGENOUILLEMENT : le premier coup qui devait le tuer le laisse à 1 PV, à genoux en état « recover » pendant 2,5 s (REVENANT_KNEEL : anneau 0xffe08a de 1,4 → 2,2 m, bob de −0,28 m, il ne bouge ni n’attaque) ; un seul coup au but pendant ces 2,5 s l’achève ; s’il survit, il se relève à PV pleins (hp = maxHp) et revived = vrai : il ne se relèvera plus. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s.',
    counter:
      'Ne t’arrête pas au coup qui le met à genoux : il lui reste 1 PV pendant 2,5 s. Une seule balle, un coup de mêlée ou une explosion pendant ces 2,5 s l’achève pour de bon. Si tu le laisses se relever, il revient à 50 PV pleins (une seule fois : revived = vrai), mais son prochain coup mortel le tuera normalement. Pendant son agenouillement, il ne frappe pas : c’est aussi une pause sûre pour recharger.',
    note:
      'Où le trouver : forcé en 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42), 5-07 LE TRÔNE VIDE (46) et 5-10 L’ŒIL DE DIEU (49) à (p.x + 5,4 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12. Fiche complète : #espece-revenant.',
    source: 'game-src/src/game/enemyRoster.ts (revenant) ; enemies/enemies.ts (aiRevenant, REVENANT_R, REVENANT_WINDUP, REVENANT_DMG, REVENANT_KNEEL, REVENANT_STRIKE, REVENANT_RECOVER, takeDamage) ; level/level.ts (V189_FORCED_REVENANT) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'calque',
    num: '03',
    name: 'LE CALQUE — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '136e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '6-04 LE CONVOYEUR CÉLESTE (53) · 6-05 L’HORLOGE MÈRE (54) · 6-08 LA DYNAMO (57) · 6-10 LE CŒUR DE LA MACHINE (59) · CHAPITRE 6 LA MACHINE-MONDE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type calque, vague v1.89) · enemies.ts (aiCalque, CALQUE_R, CALQUE_WINDUP, CALQUE_COPIES) · weapons/weapons.ts (lastFiredFamily, tryFire, releaseCopperCharge, useArm)',
    stats: '46 PV · 2,9 m/s · rayon 0,62 m · hauteur 2,04 m · headY 1,76 · headR 0,32 · couleur 0xd0a0ff · cadavre 0x3a2a52 · soin 20 · 555 points · garde 8 à 13 m · anneau 2,4 m',
    does:
      'Il garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (CALQUE_WINDUP) un anneau violet 0xd0a0ff de 2,4 m (CALQUE_R) centré sur LUI, sans aucun dégât. À la fin, il tire des orbes PARABLES copies de la dernière famille d’arme que TU as utilisée (Weapons.lastFiredFamily, remis à −1 à chaque reset ; −1 = REVOLVER) : 0 REVOLVER 10 dégâts / 16 m/s / 1 orbe ; 1 SHOTGUN 5 / 15 / 3 orbes en éventail de 0,36 rad ; 2 NAILGUN 4 / 21 / 2 orbes, 0,14 rad ; 3 RAIL 16 / 30 / 1 orbe ; 4 ROCKET 12 / 9 / 1 orbe, échelle 1,6 ; 5 ARC 6 / 22 / 3 orbes, 0,42 rad ; 6 LANCE-CUIVRE 9 / 13 / 1 orbe ; 7 BRAS 12 / 11 / 1 orbe. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s.',
    counter:
      'Ses orbes sont PARABLES : un coup de mêlée (F) au bon moment les renvoie. L’anneau de 2,4 m autour de lui ne blesse pas : c’est seulement le signal du tir. Comme il copie ce que tu viens de tirer, un RAIL te répond 1 orbe à 16 dégâts (le plus dangereux) et un SHOTGUN 3 orbes à 5 dégâts ; tu peux changer d’arme avant qu’il ne tire pour lui imposer une copie plus faible. 46 PV, et il ne bouge pas pendant son armement.',
    note:
      'Où le trouver : forcé en 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L’HORLOGE MÈRE (54), 6-08 LA DYNAMO (57) et 6-10 LE CŒUR DE LA MACHINE (59) à (p.x − 2,8 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 6 LA MACHINE-MONDE (fromChapter 5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12. Fiche complète : #espece-calque.',
    source: 'game-src/src/game/enemyRoster.ts (calque) ; enemies/enemies.ts (aiCalque, CALQUE_R, CALQUE_WINDUP, CALQUE_COPIES, CALQUE_STRIKE, CALQUE_RECOVER) ; weapons/weapons.ts (lastFiredFamily) ; level/level.ts (V189_FORCED_CALQUE) ; game.ts (survivalPool, survivalCap, hook lastWeapon).',
  },
  {
    id: 'gachette',
    num: '04',
    name: 'LA GÂCHETTE — 38e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '324 PV (486 EN COOP À ×1,5) · CODE COOP 38',
    where: '7-02 LES PASSAGES (niveau 61) · CHAPITRE 7 LA PORTE DE CUIVRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id gachette, 38e entrée, 9e gardien du chapitre 7) · enemies.ts (aiSalleGachette, gachetteLever, GACHETTE_BOSS, roomBossVariantCode 38) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '324 PV · type zone · type d’attaque : zone · soin +40 PV · sous-titre « La détente de la Porte » · grand disque 4,6 m 0xffc070 · cliquet 1,8 m 0x8ce8d0 à 4,0 m du gardien · coque fermée hors récupération, ×1,5 en récupération',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LA GÂCHETTE surgit à (x ; zDoor + 5 m). Coque fermée hors récupération : tous les coups ricochent (takeDamage). En récupération, la coque est ouverte et les dégâts sont multipliés par 1,5. Une seule attaque, LE COUP DE GÂCHETTE : armement 1,2 s (GACHETTE_WINDUP) ; au point verrouillé (ta position au début de l’armement, lockX / lockZ), un grand disque cuivre 0xffc070 de rayon 4,6 m (GACHETTE_R) ; et, sur la ligne qui va du gardien au point verrouillé, un cercle cliquet vert d’eau 0x8ce8d0 de rayon 1,8 m (GACHETTE_LEVER_R) centré à 4,0 m (GACHETTE_LEVER_DIST) du gardien (gachetteLever). À la fin des 1,2 s : si le joueur ou le coéquipier vivant est dans le cliquet (à 1,8 m ou moins de son centre, |Δy| < 2,6 m), la détente est bloquée — aucun dégât nulle part, étincelles de patine, et la coque s’ouvre 2,4 s (GACHETTE_JAM_RECOVER, patternCount = 1) ; sinon 16 dégâts non parables (GACHETTE_DMG) à toute cible dans le grand disque (≤ 4,6 m, |Δy| < 2,6 m) et la coque s’ouvre 1,5 s (GACHETTE_RECOVER : anneau doré 1,5 → 2,5 m, dégâts ×1,5). En coop, l’hôte calcule pour tous. Frappe 0,35 s (GACHETTE_STRIKE). Recharge 2,2 à 3,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Deux façons de l’ouvrir. La simple : encaisse le coup de 16 dégâts et tire pendant les 1,5 s de récupération (coque ouverte, dégâts ×1,5). La meilleure : pendant les 1,2 s d’armement, place-toi dans le cercle cliquet vert d’eau de 1,8 m, à 4,0 m du gardien sur la ligne vers le point verrouillé — la détente se bloque, tu ne prends rien et la coque s’ouvre 2,4 s. Le cliquet est toujours entre le gardien et toi : avance vers lui ou recule à 4,0 m de sa coque dès que le disque et le cliquet apparaissent.',
    note:
      'Où le trouver : 7-02 LES PASSAGES (niveau 61), chapitre 7 LA PORTE DE CUIVRE (le champ chapter de bossData vaut 6, indice 0, donc chapitre affiché 7). LA PORTE DE CUIVRE passe de huit à neuf gardiens (7-02 LA GÂCHETTE, 7-03 LE PILON, 7-04 LE BATTANT, 7-05 LE PÊNE, 7-06 LE LIEN, 7-07 LE PIGNON, 7-08 LE VANTAIL, 7-09 LE LOQUET, 7-10 LE MANDAT) ; les sept chapitres comptent 4/4/5/5/5/6/9 = 38 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-gachette ; fiche dans la page des gardiens : #gardien-gachette.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, gachette) ; enemies/enemies.ts (aiSalleGachette, gachetteLever, GACHETTE_R, GACHETTE_DMG, GACHETTE_WINDUP, GACHETTE_STRIKE, GACHETTE_RECOVER, GACHETTE_JAM_RECOVER, GACHETTE_LEVER_R, GACHETTE_LEVER_DIST, roomBossVariantCode 38, GACHETTE_BOSS) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'passerelle',
    num: '05',
    name: 'LA PASSERELLE — 55e DISPOSITION DE SALLE',
    badge: 'ALLÉE LIBRE 4,3 m · 5-10 ET 6-08 · 7 BLOCS',
    where: '5-10 L’ŒIL DE DIEU (49, LA MACHINE-MONDE) · 6-08 LA DYNAMO (57, LA MACHINE-MONDE)',
    role: 'level/level.ts (RoomLayout passerelle, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 49 et 57, layoutBlocks, dressV189Layout), levels.ts (ROOM_LAYOUT_COUNT = 55)',
    stats: 'centre z = −0,56 l (l = longueur) · garde-corps : 2 blocs de 0,9 × 1,0 × sz m à x ± 2,6 m, sz = min(6,0 ; 0,22 l) · piliers : 4 blocs de 1,5 × 2,1 × 1,4 m à z = cz ± (sz / 2 + 0,7 m) · bloc d’ancrage : 3,2 × 2,4 × 1,8 m à z = cz − sz / 2 − 2,6 m · allée centrale libre 4,3 m · passages latéraux 1,95 m (6-08, salle de 10 m) et 2,45 m (5-10, salle de 11 m) · liserés cuivre 0xffb050 et acier 0xa8e8e0',
    does:
      'Une passerelle d’acier posée derrière la herse, centre à z = −0,56 l : deux garde-corps bas (0,9 m de large, 1,0 m de haut, longueur sz = min(6,0 ; 0,22 l) m) à x ± 2,6 m autour de z = cz ; chacun est tenu par deux piliers hauts (1,5 × 2,1 × 1,4 m) à ses deux extrémités (z = cz ± (sz / 2 + 0,7 m)) ; un bloc d’ancrage (3,2 × 2,4 × 1,8 m) au fond, à z = cz − sz / 2 − 2,6 m. Tous ces blocs sont SOLIDES. L’allée centrale est libre de 4,3 m (x − 2,15 à x + 2,15) de bout en bout ; les passages latéraux entre chaque garde-corps et le mur restent libres ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres. Décor non solide (dressV189Layout) : liseré de cuivre 0xffb050 sur les garde-corps, liseré d’acier 0xa8e8e0 sur les piliers et le bloc d’ancrage, halos de cuivre et d’acier, brume basse, une lampe pulsée de cuivre — kits existants, aucun shader neuf.',
    counter:
      'On traverse par l’allée centrale de 4,3 m ou par les passages latéraux (1,95 m en 6-08, 2,45 m en 5-10) ; le bloc d’ancrage ferme le centre au fond mais on le contourne par les côtés. Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) sur les deux niveaux : sas, arène, allée, couloirs et coin du fond sont tous atteignables ; aucun bloc ne s’interpénètre (les piliers touchent les extrémités des garde-corps).',
    note:
      'Où la trouver : 5-10 L’ŒIL DE DIEU (49) et 6-08 LA DYNAMO (57) seulement. 5-10 quitte LE TIRE-BOUCHON, qui reste en 3-10 (29) ; 6-08 quitte LE CIRQUE, qui reste en 4-03 (32). La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-passerelle.',
    source: 'game-src/src/game/level/level.ts (RoomLayout passerelle, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 49 et 57, layoutBlocks, dressV189Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 55) ; src/data/gameLayouts.ts (LA PASSERELLE, 5-10 et 6-08 ; LE TIRE-BOUCHON, 3-10 ; LE CIRQUE, 4-03).',
  },
  {
    id: 'coop',
    num: '06',
    name: 'CORRECTIFS COOP ET PASSE VISUELLE',
    badge: 'gw · gg · gen = 1 · SILHOUETTES ×1,28',
    where: 'COOP v1.33.1 (UMK-XXXX, PeerJS, 6 modes) · AMBIANCES 8 NUIT DE BRAISES ÉTOUFFÉES, 9 REFLUX DE CUIVRE, 10 SALLE DES VOLANTS, 11 SEUIL DE PATINE',
    role: 'enemies/enemies.ts (updateWires, aiEnrayeur, snapshot, netCreateEnemy, netApplyEnemies, clear) · weapons non touché · level/level.ts (SURFACE_PBR, surfaceMat, commentaires) · game.ts (setReadability) · styles.css (barre de boss)',
    stats: 'TISSERAND : fil 7 dégâts × dmgMul, ×0,5 pendant 1,5 s, un fil toutes les 0,8 s au plus par partenaire · ENRAYEUR : 8 dégâts × dmgMul, ×0,45 pendant 3,0 s, cercle 3,0 m · DÉDOUBLÉ : o.g = 1 → gen = 1 · acier rugosité 0,25 / environnement 1,32 · grille 0,40 / 1,02 · béton 0,48 · marbre 1,02 · lisibilité ×1,28 (ambiances 8 à 11), 1 ailleurs',
    does:
      '(a) TISSERAND : le fil coupe et ralentit désormais aussi le coéquipier, décidé par l’hôte (7 dégâts × dmgMul, ×0,5 de vitesse pendant 1,5 s, un fil toutes les 0,8 s au plus par partenaire — partnerWireCd) ; l’hôte envoie le champ gw du snapshot (secondes restantes) et l’invité applique gw à son propre wireSlowT, donc son joueur local ralentit comme l’hôte. ENRAYEUR : le coéquipier pris dans le cercle de 3,0 m est enrayé comme l’hôte (8 dégâts × dmgMul, ×0,45 pendant 3,0 s) ; l’hôte envoie le champ gg et l’invité l’applique à son gripSlowT. (b) DÉDOUBLÉ : la copie porte o.g = 1 dans le snapshot ; netCreateEnemy / netApplyEnemies la recréent avec gen = 1, donc l’invité voit la même copie que l’hôte. Passe visuelle : acier rugosité 0,27 → 0,25 et environnement 1,25 → 1,32 ; grille 0,42 → 0,40 et 0,95 → 1,02 ; béton 0,42 → 0,48 ; marbre 0,95 → 1,02 ; silhouettes des ennemis ordinaires ×1,22 → ×1,28 dans les ambiances 8 à 11 ; barre de boss avec reflet haut, liseré interne et ombre douce (CSS seul).',
    counter:
      'Côté joueur, rien ne change pour l’hôte : mêmes dégâts, mêmes ralentissements. Ce qui change, c’est que l’invité les subit enfin : le fil du TISSERAND le coupe et le ralentit, le cercle de L’ENRAYEUR l’enraye, et la copie du DÉDOUBLÉ qu’il voit est la vraie. Le nettoyage du commentaire de level.ts ne change aucun chiffre d’effet : les indices réels de renderData.ts sont 8 NUIT DE BRAISES ÉTOUFFÉES, 9 REFLUX DE CUIVRE, 10 SALLE DES VOLANTS, 11 SEUIL DE PATINE.',
    note:
      'Où : en coop à deux (le correctif est lu dans le code, pas rejoué à deux machines pour ce lot) et dans toutes les salles qui empruntent les ambiances 8 à 11. Aucun nouvel appel de dessin, aucune lampe ajoutée, aucun décor retiré ; la 6-06 LE CARILLON (55) n’est pas touchée. Aucune mesure de trame n’est publiée pour la v1.89.',
    source: 'game-src/src/game/enemies/enemies.ts (updateWires, aiEnrayeur, snapshot gw/gg, netCreateEnemy gen, netApplyEnemies, clear) ; level/level.ts (SURFACE_PBR, surfaceMat, commentaires des ambiances) ; game.ts (setReadability) ; styles.css (.boss-track, .boss-fill) ; engine/renderData.ts (ambienceIndexForLevel).',
  },
];

export const V189_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '136 (133 → 136 : L’ÉTEINT, LE REVENANT, LE CALQUE)'],
  ['DISPOSITIONS', '55 (54 → 55 : LA PASSERELLE)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '38 (37 → 38 : LA GÂCHETTE, code coop 38)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 4 / 5 / 5 / 5 / 6 / 9 (LE PRÉLUDE 4, LE COFFRE 4, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 6, LA PORTE DE CUIVRE 9) ; LA GÂCHETTE est le 9e du chapitre 7'],
  ['BOSS', '108 (70 + 38)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '38/38 (37/37 → 38/38 ; titre « BOSS DE SALLE (v1.26-v1.89) »)'],
  ['FAMILLES', '136 espèces : contact 15, projectile 23 (+1 : LE CALQUE), cercle fixe 6, cercle mouvant 9, conditionnel 30 (+2 : L’ÉTEINT, LE REVENANT), géométrie 11, charge 3, cône 4, saut 4, explosion 4, piège 5, contrôle 11, soutien 8, invocation 3'],
  ['PLAFOND tg', '18 cercles (inchangé ; L’ÉTEINT 1 cercle indigo 0x7c6cff de 3,0 m, LE REVENANT 1 cercle or pâle 0xfff0a8 de 3,0 m, LE CALQUE 1 anneau violet 0xd0a0ff de 2,4 m centré sur lui, LA GÂCHETTE 1 disque cuivre 0xffc070 de 4,6 m et 1 cliquet 0x8ce8d0 de 1,8 m puis anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour L’ÉTEINT, LE REVENANT et LE CALQUE'],
  ['TRAME', 'aucune mesure de trame v1.89 ; dernier relevé réel : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.89'],
  ['VERSION', '1.89.0 — 2026-12-30'],
];

export const V189_VERDICT = {
  intro:
    'La v1.89.0 ajoute trois espèces (L’ÉTEINT, LE REVENANT, LE CALQUE ; 133 → 136), un 38e gardien de salle (LA GÂCHETTE, 7-02 LES PASSAGES, chapitre 7 LA PORTE DE CUIVRE, 324 PV, type zone, soin +40 PV, code coop 38 ; musée 37/37 → 38/38), une 55e disposition de salle (LA PASSERELLE, 5-10 L’ŒIL DE DIEU et 6-08 LA DYNAMO ; 5-10 quitte LE TIRE-BOUCHON, qui reste en 3-10 ; 6-08 quitte LE CIRQUE, qui reste en 4-03), deux correctifs coop (TISSERAND et ENRAYEUR ralentissent aussi le coéquipier ; la copie du DÉDOUBLÉ envoie son gen) et une passe visuelle (matériaux, silhouettes ×1,28 en ambiances 8 à 11, barre de boss), sans aucun changement de gameplay existant et sans décor retiré. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12, un emplacement libre de plus change de type dans douze niveaux (4-02, 4-03, 4-09, 4-10, 5-02, 5-03, 5-07, 5-10, 6-04, 6-05, 6-08 et 6-10), 5-10 et 6-08 passent à LA PASSERELLE, 7-02 gagne un gardien de salle, la coop reçoit gw, gg et gen. Compteurs : 136 espèces, 55 dispositions, 70 niveaux, 38 gardiens (4/4/5/5/5/6/9), 108 boss (70 + 38), 57 crânes, musée 38/38. Version 1.89.0, GAME_UPDATED 2026-12-30.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, weapons/weapons.ts, engine/renderData.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 136 ; L’ÉTEINT forcé en 4-02/4-03/4-09/4-10, LE REVENANT en 5-02/5-03/5-07/5-10, LE CALQUE en 6-04/6-05/6-08/6-10 ; Survie vague 12) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 55 clés ; roomLayoutFor : 49 et 57 = LA PASSERELLE, 29 = LE TIRE-BOUCHON, 32 = LE CIRQUE), ROOM_BOSSES.length = 38 (répartition par chapitre 4/4/5/5/5/6/9), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.89.0. La famille de chaque espèce est relue dans enemyRoster.ts et enemies.ts : L’ÉTEINT et LE REVENANT en dégâts conditionnels (conditionnel 30), LE CALQUE en projectile tiré (projectile 23) ; #familles recompte 136 espèces.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot : les champs gw, gg et gen sont lus dans le code et vérifiés en solo dans le navigateur (snapshot), pas mesurés en session à deux. Les mécaniques des trois espèces et du gardien ont été vérifiées dans le navigateur (coque de L’ÉTEINT, agenouillement et relèvement du REVENANT, huit copies du CALQUE, coque et cliquet de LA GÂCHETTE). La traversée de LA PASSERELLE est vérifiée par script (grille de 0,1 m, rayon 0,45 m), pas à la manette. Le lot ne publie aucune mesure de trame pour la v1.89 : le tableau #render-perf-v189-table n’existe pas et aucun chiffre de trame v1.89 n’est avancé ; le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro).',
  verdict:
    'VERDICT : L’ÉTEINT (134e espèce, 52 PV, 2,9 m/s, 0x7c6cff, cercle indigo de 3,0 m au point verrouillé, 1,0 s, 12 dégâts, salle éteinte 5,0 s, coque ouverte pendant le noir puis refermée, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LE REVENANT (135e espèce, 50 PV, 2,9 m/s, 0xfff0a8, cercle or pâle de 3,0 m, 1,0 s, 13 dégâts ; premier coup mortel : 1 PV, à genoux 2,5 s, un coup au but l’achève, sinon PV pleins une seule fois, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LE CALQUE (136e espèce, 46 PV, 2,9 m/s, 0xd0a0ff, anneau de 2,4 m sur lui, 1,0 s, aucun dégât, puis orbes parables copies de la dernière famille d’arme : 10 / 5 × 3 / 4 × 2 / 16 / 12 / 6 × 3 / 9 / 12, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LA GÂCHETTE (38e gardien, 7-02 LES PASSAGES, 324 PV, type zone, coque fermée hors récupération et ×1,5 en récupération, LE COUP DE GÂCHETTE : 1,2 s, disque 0xffc070 de 4,6 m au point verrouillé et cliquet 0x8ce8d0 de 1,8 m à 4,0 m du gardien ; cible dans le cliquet : 0 dégât, coque ouverte 2,4 s ; sinon 16 dégâts, coque ouverte 1,5 s, frappe 0,35 s, recharge 2,2 à 3,0 s, soin +40 PV, code coop 38), LA PASSERELLE (55e disposition, deux garde-corps, quatre piliers, bloc d’ancrage, allée libre de 4,3 m, 5-10 et 6-08) et les correctifs coop (gw, gg, gen) sont dans game-src du build 1.89.0. Ces faits sont lus dans le code, recomptés et vérifiés dans le navigateur pour les mécaniques.',
};

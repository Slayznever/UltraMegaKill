// Lecture v1.90 : pour chaque nouveauté, CE QU'ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LE TAMPON, la 56e disposition LE CHARIOT et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts).

export interface V190Check {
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

export const V190_CHECKS: V190Check[] = [
  {
    id: 'baillant',
    num: '01',
    name: 'LE BÂILLANT — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '137e ESPÈCE · 44 PV (66 EN COOP À ×1,5)',
    where: '2-02 SALLE DES COMPTES (11) · 2-03 COFFRE-FORT 02 (12) · 2-05 ARCHIVES FROIDES (14) · 2-10 LE BUTIN (19) · CHAPITRE 2 LE COFFRE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type baillant, vague v1.90) · enemies.ts (aiBaillant, BAILLANT_R, BAILLANT_WINDUP, BAILLANT_DMG, takeDamage)',
    stats: '44 PV · 2,6 m/s · rayon 0,60 m · hauteur 1,90 m · headY 1,66 · headR 0,30 · couleur 0xffd27a · cadavre 0x4a3a1c · soin 18 · 540 points · garde 8 à 13 m',
    does:
      'Il garde 8 à 13 m à vue (2,6 m/s). COQUILLE FERMÉE HORS ARMEMENT : tant que son état n’est pas « windup », takeDamage renvoie le coup (ricochet, aucun PV perdu). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 0,9 s (BAILLANT_WINDUP) un cercle ambre 0xffd27a de rayon FIXE 3,0 m (BAILLANT_R) centré sur ta position au début de l’armement (lockX / lockZ). Sa coquille est ouverte pendant tout l’armement : c’est la seule fenêtre où il prend des dégâts. À la fin de l’armement : 11 dégâts non parables (BAILLANT_DMG) pour toute cible dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) et la coquille se referme. Frappe 0,35 s (BAILLANT_STRIKE), récupération 0,9 s (BAILLANT_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Ne tire pas sur sa coquille entre deux attaques : chaque balle ricoche. Attends qu’il s’arrête et que le cercle ambre 0xffd27a de 3,0 m apparaisse : sa coquille est ouverte pendant 0,9 s, vide-le à ce moment-là puis sors du cercle avant la fin des 0,9 s pour éviter les 11 dégâts. Une fois refermé, il recharge 2,6 à 3,4 s : profites-en pour te replacer. 44 PV : une courte rafale pendant la fenêtre suffit.',
    note:
      'Où le trouver : forcé en 2-02 SALLE DES COMPTES (11), 2-03 COFFRE-FORT 02 (12), 2-05 ARCHIVES FROIDES (14) et 2-10 LE BUTIN (19) à (p.x − 0,6 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 2 LE COFFRE (fromChapter 1). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (un au plus par vague, deux dès la vague 16). Fiche complète : #espece-baillant.',
    source: 'game-src/src/game/enemyRoster.ts (baillant) ; enemies/enemies.ts (aiBaillant, BAILLANT_R, BAILLANT_WINDUP, BAILLANT_DMG, BAILLANT_STRIKE, BAILLANT_RECOVER, takeDamage) ; level/level.ts (V190_FORCED_BAILLANT) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'vrille',
    num: '02',
    name: 'LA VRILLE — CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE',
    badge: '138e ESPÈCE · 50 PV (75 EN COOP À ×1,5)',
    where: '3-02 LES BRAISES (21) · 3-03 LE CREUSET (22) · 3-07 LE MARTEAU (26) · 3-09 LA CHEMINÉE (28) · CHAPITRE 3 LA FOURNAISE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type vrille, vague v1.90) · enemies.ts (aiVrille, VRILLE_R, VRILLE_SAFE, VRILLE_WINDUP, VRILLE_DMG)',
    stats: '50 PV · 2,7 m/s · rayon 0,62 m · hauteur 2,02 m · headY 1,74 · headR 0,31 · couleur 0x9be8c8 · cadavre 0x173b34 · soin 20 · 555 points · garde 8 à 13 m · disque 5,0 m',
    does:
      'Mécanique de position : elle garde 8 à 13 m à vue (2,7 m/s). Depuis 5 à 14 m, à vue et recharge finie, elle s’arrête et télégraphie 1,1 s (VRILLE_WINDUP) un disque vert d’eau 0x9be8c8 de rayon FIXE 5,0 m (VRILLE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin : 13 dégâts non parables (VRILLE_DMG) dans le disque (≤ 5,0 m du point verrouillé, |Δy| < 2,6 m) SAUF si la cible se tient à 2,0 m ou moins (VRILLE_SAFE) de l’ennemi lui-même : collé à elle, le disque ne blesse pas. Frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s.',
    counter:
      'Le disque est verrouillé là où tu te trouvais au début de l’armement : ne reste pas sur place, cours vers elle et colle-toi à moins de 2,0 m pendant les 1,1 s. Le disque ne frappe que ce qui est à plus de 2,0 m d’elle : à son contact, tu es dans l’angle mort. Elle ne bouge pas pendant l’armement, tu as le temps de traverser les 5,0 m. Si tu es déjà à 3 m d’elle au moment du verrouillage, tu es dans le disque ET hors de l’angle mort : avance encore de 1 m.',
    note:
      'Où la trouver : forcée en 3-02 LES BRAISES (21), 3-03 LE CREUSET (22), 3-07 LE MARTEAU (26) et 3-09 LA CHEMINÉE (28) à (p.x + 0,4 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 3 LA FOURNAISE (fromChapter 2). Aucun pool de chapitre ne la contient ; elle entre dans survivalPool à la vague 12 (une au plus par vague, deux dès la vague 16). Fiche complète : #espece-vrille.',
    source: 'game-src/src/game/enemyRoster.ts (vrille) ; enemies/enemies.ts (aiVrille, VRILLE_R, VRILLE_SAFE, VRILLE_WINDUP, VRILLE_DMG, VRILLE_STRIKE, VRILLE_RECOVER) ; level/level.ts (V190_FORCED_VRILLE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'renvoi',
    num: '03',
    name: 'LE RENVOI — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '139e ESPÈCE · 42 PV (63 EN COOP À ×1,5)',
    where: '6-03 LA CHAUDIÈRE (52) · 6-05 L’HORLOGE MÈRE (54) · 6-07 LE PILON (56) · 6-09 LE VERROU (58) · CHAPITRE 6 LA MACHINE-MONDE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type renvoi, vague v1.90) · enemies.ts (aiRenvoi, RENVOI_AURA_R, RENVOI_WINDUP, RENVOI_ORB_DMG, RENVOI_ORB_SPEED, takeDamage, parry)',
    stats: '42 PV · 2,7 m/s · rayon 0,62 m · hauteur 2,0 m · headY 1,74 · headR 0,31 · couleur 0xc8e0ff · cadavre 0x25324a · soin 17 · 550 points · garde 8 à 13 m · anneau 2,4 m · orbe 10 dégâts, 12 m/s',
    does:
      'Il garde 8 à 13 m à vue (2,7 m/s). PLAQUES À RÉFLEXION : takeDamage ne laisse passer que la source « reflect » (un projectile renvoyé par la parade, 12 dégâts par orbe renvoyé) ; balles, mêlée, explosifs, LANCE-CUIVRE et bras ricochent (aucun PV perdu). Depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 0,8 s (RENVOI_WINDUP) un anneau bleu 0xc8e0ff de rayon 2,4 m (RENVOI_AURA_R) centré sur LUI, sans aucun dégât, puis tire vers toi un orbe lent et PARABLE : 10 dégâts (RENVOI_ORB_DMG), 12 m/s (RENVOI_ORB_SPEED). Frappe 0,35 s, récupération 0,5 s, recharge 2,4 à 3,2 s.',
    counter:
      'N’y va pas au fusil ni à la mêlée : ses plaques renvoient tout ce qui n’est pas un projectile paré. Attends son orbe bleu 0xc8e0ff, fais face et pare-le (F) au bon moment : l’orbe repart vers l’ennemi le plus proche et le blesse de 12 dégâts, quatre fois. L’anneau bleu autour de lui ne blesse pas : il annonce seulement l’orbe. Un orbe paré soigne 6 PV. 42 PV : quatre orbes renvoyés suffisent.',
    note:
      'Où le trouver : forcé en 6-03 LA CHAUDIÈRE (52), 6-05 L’HORLOGE MÈRE (54), 6-07 LE PILON (56) et 6-09 LE VERROU (58) à (p.x − 3,8 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 6 LA MACHINE-MONDE (fromChapter 5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (un au plus par vague, deux dès la vague 16). Fiche complète : #espece-renvoi.',
    source: 'game-src/src/game/enemyRoster.ts (renvoi) ; enemies/enemies.ts (aiRenvoi, RENVOI_AURA_R, RENVOI_WINDUP, RENVOI_ORB_DMG, RENVOI_ORB_SPEED, RENVOI_STRIKE, RENVOI_RECOVER, takeDamage, parry, shootAtPlayer) ; level/level.ts (V190_FORCED_RENVOI) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'tampon',
    num: '04',
    name: 'LE TAMPON — 39e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '318 PV (477 EN COOP À ×1,5) · CODE COOP 39',
    where: '2-04 LE GRAND LIVRE (niveau 13) · CHAPITRE 2 LE COFFRE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id tampon, 39e entrée, 5e gardien du chapitre 2) · enemies.ts (aiSalleTampon, TAMPON_BOSS, roomBossVariantCode 39) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '318 PV · type zone · type d’attaque : zone · soin +40 PV · sous-titre « Le sceau du Grand Livre » · disque central 2,2 m 0xffb050 · anneau 2,2 à 4,6 m 0xb07cff autour du même point · coque fermée hors récupération, ×1,5 en récupération (1,6 s)',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LE TAMPON surgit à (x ; zDoor + 5 m). Coque fermée hors récupération : tous les coups ricochent (takeDamage). En récupération, la coque est ouverte et les dégâts sont multipliés par 1,5. Une attaque à deux temps qui se répondent, LE COUP DE TAMPON : armement 1,2 s (TAMPON_WINDUP) ; au point verrouillé (ta position au début de l’armement, lockX / lockZ), un disque central cuivre 0xffb050 de rayon 2,2 m (TAMPON_INNER_R). À la fin des 1,2 s : 15 dégâts non parables (TAMPON_DMG) dans le disque (≤ 2,2 m, |Δy| < 2,6 m), puis l’anneau d’encre violet 0xb07cff de 2,2 à 4,6 m (TAMPON_OUTER_R) AUTOUR DU MÊME POINT s’arme 0,55 s (TAMPON_RING_WINDUP) : à la fin, 15 dégâts non parables dans la bande (plus de 2,2 m et jusqu’à 4,6 m du point verrouillé, |Δy| < 2,6 m). Pour ne rien prendre : dehors à la première frappe, puis dash à l’intérieur des 2,2 m avant la seconde. Frappe 0,35 s (TAMPON_STRIKE), récupération 1,6 s (TAMPON_RECOVER : anneau doré 1,5 → 2,5 m, dégâts ×1,5). En coop, l’hôte calcule pour tous. Recharge 2,2 à 3,0 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Deux temps, un seul réflexe : bouge entre les deux. Premier temps (1,2 s) : le disque central cuivre de 2,2 m ; reste EN DEHORS des 2,2 m pour ne rien prendre. Dès que le disque a frappé, l’anneau violet de 2,2 à 4,6 m s’arme 0,55 s : dash à l’intérieur des 2,2 m — la bande ne frappe que ce qui est à plus de 2,2 m et jusqu’à 4,6 m du point verrouillé. Tu peux aussi tout encaisser (deux fois 15 dégâts) et tirer pendant les 1,6 s de récupération, coque ouverte et dégâts ×1,5.',
    note:
      'Où le trouver : 2-04 LE GRAND LIVRE (niveau 13), chapitre 2 LE COFFRE (le champ chapter de bossData vaut 1, indice 0, donc chapitre affiché 2). LE COFFRE passe de quatre à cinq gardiens (2-04 LE TAMPON, 2-06 LE MOULIN, 2-07 LE VERROU, 2-08 LE RESSORT, 2-09 LE SOUPIRAIL) ; les sept chapitres comptent 4/5/5/5/5/6/9 = 39 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-tampon ; fiche dans la page des gardiens : #gardien-tampon.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, tampon) ; enemies/enemies.ts (aiSalleTampon, TAMPON_INNER_R, TAMPON_OUTER_R, TAMPON_DMG, TAMPON_WINDUP, TAMPON_RING_WINDUP, TAMPON_STRIKE, TAMPON_RECOVER, roomBossVariantCode 39, TAMPON_BOSS) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'chariot',
    num: '05',
    name: 'LE CHARIOT — 56e DISPOSITION DE SALLE',
    badge: 'CAISSE 3,0 × 5,0 m · 7 BLOCS · 3-03 ET 3-07',
    where: '3-03 LE CREUSET (22, LA FOURNAISE) · 3-07 LE MARTEAU (26, LA FOURNAISE)',
    role: 'level/level.ts (RoomLayout chariot, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 22 et 26, layoutBlocks, dressV190Layout), levels.ts (ROOM_LAYOUT_COUNT = 56)',
    stats: 'centre z = −0,56 l (l = longueur) · caisse 3,0 × 1,8 × 5,0 m · 4 roues 1,0 × 1,0 × 1,2 m à x ± 2,0 m, z = cz ± 1,4 m · 2 brancards 0,4 × 0,4 × 1,5 m à x ± 1,0 m, z = cz + 3,26 m · passages latéraux 2,5 m (3-03, salle de 10 m) et 3,0 m (3-07, salle de 11 m) · liserés cuivre 0xffb050 et acier 0xa8e8e0',
    does:
      'Un chariot de mine de fonte posé derrière la herse, centre à z = −0,56 l : une caisse centrale de 3,0 m de large, 1,8 m de haut et 5,0 m de long ; quatre roues basses de 1,0 × 1,0 × 1,2 m dont les centres sont à x ± 2,0 m et z = cz ± 1,4 m (leurs faces intérieures touchent la caisse sans l’entamer) ; deux brancards de 0,4 × 0,4 × 1,5 m à x ± 1,0 m, à z = cz + 3,26 m (1 cm devant la face avant, sans l’interpénétrer). Sept blocs SOLIDES au total. Les passages latéraux entre chaque roue et le mur restent libres (2,5 m en 3-03, 3,0 m en 3-07) ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres. Décor non solide (dressV190Layout) : liseré de cuivre 0xffb050 sur le dessus de la caisse, liseré d’acier 0xa8e8e0 sur les moyeux des quatre roues et sur les brancards, halos, brume basse, une lampe pulsée de cuivre — kits existants, aucun shader neuf.',
    counter:
      'On ne passe pas au centre : la caisse occupe 3,0 m de large au milieu de la salle. On longe les passages latéraux, entre chaque roue (x ± 2,5 m au plus large) et le mur, ouverts sur 2,5 m en 3-03 et 3,0 m en 3-07 ; les brancards dépassent de 1,5 m devant la caisse mais restent dans l’axe central. Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) sur les deux niveaux : sas, arène, passages latéraux, devant, derrière et coins du fond sont tous atteignables ; aucun bloc ne s’interpénètre.',
    note:
      'Où la trouver : 3-03 LE CREUSET (22) et 3-07 LE MARTEAU (26) seulement. 3-03 quitte LES STALLES, qui reste en 5-06 (45) ; 3-07 quitte LE RÉDUIT, qui ne sort plus d’aucun niveau en v1.90 : 7-09 porte LE TRÉPIED depuis la v1.86 (FORCED_LAYOUT[68] = « trepied », roomLayoutFor(68) rend LE TRÉPIED, et la fiche #disposition-reduit affiche 0 niveau ; le commentaire de level.ts qui dit « LE RÉDUIT reste à la 7-09 (68) » ne suit pas le code). La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-chariot.',
    source: 'game-src/src/game/level/level.ts (RoomLayout chariot, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 22 et 26, layoutBlocks, dressV190Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 56) ; src/data/gameLayouts.ts (LE CHARIOT, 3-03 et 3-07 ; LES STALLES, 5-06 ; LE RÉDUIT, aucun niveau ; LE TRÉPIED, 7-09).',
  },
  {
    id: 'visuel',
    num: '06',
    name: 'PASSE VISUELLE v1.90',
    badge: 'ROUILLE 0,92 · BALISAGE 0,78 · BRAISE 0,90',
    where: 'TOUTES LES SALLES · PASSE VISUELLE LÉGÈRE, SANS LAMPE NI APPEL DE DESSIN EN PLUS',
    role: 'level/level.ts (SURFACE_PBR rust, hazard, ember, commentaire v1.90)',
    stats: 'rust : rugosité 0,64, métal 0,45, relief 0,16, environnement 0,85 → 0,92 · hazard : rugosité 0,52, métal 0,28, relief 0,14, environnement 0,70 → 0,78 · ember : rugosité 0,52, métal 0,38, relief 0,20, environnement 0,85 → 0,90',
    does:
      'Dans level.ts (SURFACE_PBR), trois environnements montent : la rouille (rust) passe de 0,85 à 0,92, le balisage (hazard) de 0,70 à 0,78 et la braise (ember) de 0,85 à 0,90. Rugosité, métallicité, relief et teintes sont inchangés. Aucune lumière ajoutée, aucun appel de dessin ajouté, aucun décor retiré, aucune collision touchée, aucun chiffre de gameplay modifié.',
    counter:
      'Rien à faire côté joueur : c’est la même scène, avec des reflets d’environnement un peu plus présents sur la rouille, le balisage et la braise. La passe visuelle de la v1.89 (acier, grille, béton, marbre, silhouettes ×1,28 en ambiances 8 à 11, barre de boss) reste en place ; elle est documentée dans le bloc #design-v189 du panneau RENDU.',
    note:
      'Où : partout où ces surfaces existent. La 6-06 LE CARILLON (55) garde son décor et son tirage. Aucune mesure de trame n’est publiée pour la v1.90 ; le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro, #render-perf-v180-table).',
    source: 'game-src/src/game/level/level.ts (SURFACE_PBR rust, hazard, ember) ; bloc #design-v190 du panneau RENDU et #design-v189 pour la passe v1.89.',
  },
];

export const V190_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '139 (136 → 139 : LE BÂILLANT, LA VRILLE, LE RENVOI)'],
  ['DISPOSITIONS', '56 (55 → 56 : LE CHARIOT)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '39 (38 → 39 : LE TAMPON, code coop 39)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 5 / 5 / 5 / 5 / 6 / 9 (LE PRÉLUDE 4, LE COFFRE 5, LA FOURNAISE 5, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 6, LA PORTE DE CUIVRE 9) ; LE TAMPON est le 5e du chapitre 2'],
  ['BOSS', '109 (70 + 39)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '39/39 (38/38 → 39/39 ; titre « BOSS DE SALLE (v1.26-v1.90) »)'],
  ['FAMILLES', '139 espèces : trois espèces conditionnelles de plus (LE BÂILLANT coquille fermée hors armement, LA VRILLE position, LE RENVOI plaques à réflexion) ; #familles recompte les groupes'],
  ['PLAFOND tg', '18 cercles (inchangé ; LE BÂILLANT 1 cercle ambre 0xffd27a de 3,0 m, LA VRILLE 1 disque vert d’eau 0x9be8c8 de 5,0 m, LE RENVOI 1 anneau bleu 0xc8e0ff de 2,4 m centré sur lui, LE TAMPON 1 disque cuivre 0xffb050 de 2,2 m puis 1 anneau 0xb07cff de 4,6 m, puis anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour LE BÂILLANT, LA VRILLE et LE RENVOI'],
  ['TRAME', 'aucune mesure de trame v1.90 ; dernier relevé réel : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.90'],
  ['VERSION', '1.90.0 — 2026-12-30'],
];

export const V190_VERDICT = {
  intro:
    'La v1.90.0 ajoute trois espèces (LE BÂILLANT, LA VRILLE, LE RENVOI ; 136 → 139), un 39e gardien de salle (LE TAMPON, 2-04 LE GRAND LIVRE, chapitre 2 LE COFFRE, 318 PV, type zone, soin +40 PV, code coop 39 ; musée 38/38 → 39/39), une 56e disposition de salle (LE CHARIOT, 3-03 LE CREUSET et 3-07 LE MARTEAU ; 3-03 quitte LES STALLES, qui reste en 5-06 ; 3-07 quitte LE RÉDUIT, qui ne sort plus d’aucun niveau — 7-09 porte LE TRÉPIED depuis la v1.86) et une passe visuelle légère (rouille, balisage, braise), sans aucun changement de gameplay existant et sans décor retiré. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée : le gardien 39 passe par le chemin générique des 38 autres. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12, un emplacement libre de plus change de type dans douze niveaux (2-02, 2-03, 2-05, 2-10, 3-02, 3-03, 3-07, 3-09, 6-03, 6-05, 6-07 et 6-09), 3-03 et 3-07 passent au CHARIOT, 2-04 gagne un gardien de salle. Compteurs : 139 espèces, 56 dispositions, 70 niveaux, 39 gardiens (4/5/5/5/5/6/9), 109 boss (70 + 39), 57 crânes, musée 39/39. Version 1.90.0, GAME_UPDATED 2026-12-30.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 139 ; LE BÂILLANT forcé en 2-02/2-03/2-05/2-10, LA VRILLE en 3-02/3-03/3-07/3-09, LE RENVOI en 6-03/6-05/6-07/6-09 ; Survie vague 12) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 56 clés ; roomLayoutFor : 22 et 26 = LE CHARIOT, 45 = LES STALLES, 68 = LE TRÉPIED ; LE RÉDUIT n’est rendu par aucun niveau), ROOM_BOSSES.length = 39 (répartition par chapitre 4/5/5/5/5/6/9), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.90.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot ; le gardien 39 et les trois espèces passent par les chemins coop génériques (variante 39 dans le snapshot, télégraphes tg, hôte qui calcule pour tous). Les mécaniques ont été vérifiées dans le navigateur (coquille de LE BÂILLANT fermée/ouverte, disque de LA VRILLE et son refuge de 2,0 m, ricochet de LE RENVOI hors « reflect » et 12 dégâts par orbe renvoyé, coque et deux temps de LE TAMPON). La traversée de LE CHARIOT est vérifiée par script (grille de 0,1 m, rayon 0,45 m), pas à la manette. Une salle a été jouée jusqu’au portail avec le nouveau gardien déclenché dans le navigateur (2-04 LE GRAND LIVRE, LE TAMPON). Le lot ne publie aucune mesure de trame pour la v1.90 : le tableau #render-perf-v190-table n’existe pas et aucun chiffre de trame n’est avancé ; le dernier relevé réel reste celui de la v1.80. ÉCART : le commentaire de level.ts à FORCED_LAYOUT[26] dit « LE RÉDUIT reste à la 7-09 (68) » ; le code pose FORCED_LAYOUT[68] = « trepied » et roomLayoutFor(68) rend LE TRÉPIED, donc LE RÉDUIT n’est imposé ni tiré par aucun niveau en v1.90 (la page #dispositions l’affiche : 1 disposition sans niveau dans roomLayoutFor).',
  verdict:
    'VERDICT : LE BÂILLANT (137e espèce, 44 PV, 2,6 m/s, 0xffd27a, coquille fermée hors armement, cercle ambre de 3,0 m au point verrouillé, 0,9 s, 11 dégâts, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LA VRILLE (138e espèce, 50 PV, 2,7 m/s, 0x9be8c8, disque de 5,0 m au point verrouillé, 1,1 s, 13 dégâts sauf à 2,0 m ou moins de l’ennemi, 0,35 s / 0,9 s, recharge 2,6 à 3,4 s), LE RENVOI (139e espèce, 42 PV, 2,7 m/s, 0xc8e0ff, plaques à réflexion : seul « reflect » le blesse, 12 dégâts par orbe renvoyé, anneau 2,4 m sur lui 0,8 s, orbe parable 10 dégâts à 12 m/s, 0,35 s / 0,5 s, recharge 2,4 à 3,2 s), LE TAMPON (39e gardien, 2-04 LE GRAND LIVRE, 318 PV, type zone, coque fermée hors récupération et ×1,5 en récupération 1,6 s, LE COUP DE TAMPON : disque 0xffb050 de 2,2 m, 1,2 s, 15 dégâts, puis anneau 0xb07cff de 2,2 à 4,6 m au même point, 0,55 s, 15 dégâts, frappe 0,35 s, recharge 2,2 à 3,0 s, soin +40 PV, code coop 39), LE CHARIOT (56e disposition, caisse 3,0 × 1,8 × 5,0 m, quatre roues, deux brancards, 7 blocs, 3-03 et 3-07) et la passe visuelle (rouille, balisage, braise) sont dans game-src du build 1.90.0. Ces faits sont lus dans le code, recomptés et vérifiés dans le navigateur pour les mécaniques.',
};

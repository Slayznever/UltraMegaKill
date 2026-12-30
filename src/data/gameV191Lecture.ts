// Lecture v1.91 : pour chaque nouveauté, CE QU'ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE,
// la fiche de LA TUYÈRE, la 57e disposition LA VOIE et la passe visuelle.
// Tous les chiffres sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts,
// level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts).

export interface V191Check {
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

export const V191_CHECKS: V191Check[] = [
  {
    id: 'rale',
    num: '01',
    name: 'LE RÂLE — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '140e ESPÈCE · 46 PV (69 EN COOP À ×1,5)',
    where: '4-02 LES FOSSES (31) · 4-03 LE LAC NOIR (32) · 4-09 LA DERNIÈRE PORTE (38) · 4-10 LE CŒUR DE L’ABÎME (39) · CHAPITRE 4 L’ABÎME PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type rale, vague v1.91) · enemies.ts (aiRale, RALE_R, RALE_WINDUP, RALE_HITS, RALE_DMG)',
    stats: '46 PV · 2,8 m/s · rayon 0,62 m · hauteur 1,98 m · headY 1,72 · headR 0,30 · couleur 0x9a8cff · cadavre 0x241c4a · soin 20 · 545 points · garde 8 à 13 m · rafale de 3 disques de 3,0 m',
    does:
      'Il garde 8 à 13 m à vue (2,8 m/s). RAFALE DE TROIS DISQUES RE-VERROUILLÉS : depuis 5 à 14 m, à vue et recharge finie, il s’arrête et enchaîne TROIS frappes de 0,6 s (RALE_WINDUP) chacune. À chaque frappe, un disque violet 0x9a8cff de rayon FIXE 3,0 m (RALE_R) est centré sur ta position AU DÉBUT DE CETTE FRAPPE : le point est re-verrouillé à chaque fois (lockX / lockZ, RALE_HITS = 3). À la fin de chaque 0,6 s : 10 dégâts non parables (RALE_DMG) pour toute cible dans le disque (≤ 3,0 m, |Δy| < 2,6 m). Après la 3e frappe : frappe 0,35 s (RALE_STRIKE), récupération 0,9 s (RALE_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Ne t’arrête pas après avoir esquivé le premier disque : chaque disque est re-verrouillé sur ta position actuelle au début de sa propre frappe. Continue de courir pendant les trois frappes (3 × 0,6 s), ou sors du rayon de 3,0 m à chaque fois. Les 10 dégâts de chaque frappe ne se parent pas : on les esquive. Après la 3e frappe, il récupère 0,9 s puis recharge 2,6 à 3,4 s : 46 PV, une courte rafale entre deux rafales suffit.',
    note:
      'Où le trouver : forcé en 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-09 LA DERNIÈRE PORTE (38) et 4-10 LE CŒUR DE L’ABÎME (39) à (p.x + 3,8 ; −8,5) : un emplacement libre de plus, même effectif, sans effacer les placements précédents. Chapitre de première apparition : 4 L’ABÎME (fromChapter 3). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (un au plus par vague, deux dès la vague 16). Fiche complète : #espece-rale.',
    source: 'game-src/src/game/enemyRoster.ts (rale) ; enemies/enemies.ts (aiRale, RALE_R, RALE_WINDUP, RALE_HITS, RALE_DMG, RALE_STRIKE, RALE_RECOVER) ; level/level.ts (V191_FORCED_RALE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'unique',
    num: '02',
    name: 'L’UNIQUE — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '141e ESPÈCE · 48 PV (72 EN COOP À ×1,5)',
    where: '5-02 LES COLONNES (41) · 5-03 LE CHŒUR DE MARBRE (42) · 5-07 LE TRÔNE VIDE (46) · 5-10 L’ŒIL DE DIEU (49) · CHAPITRE 5 LE PANTHÉON PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type unique, vague v1.91) · enemies.ts (aiUnique, UNIQUE_R, UNIQUE_MATE, UNIQUE_WINDUP, UNIQUE_DMG)',
    stats: '48 PV · 2,6 m/s · rayon 0,60 m · hauteur 1,90 m · headY 1,66 · headR 0,30 · couleur 0xffb8d8 · cadavre 0x3a1c2e · soin 19 · 550 points · garde 8 à 13 m · disque 3,0 m · isolement 6,0 m',
    does:
      'Il garde 8 à 13 m à vue (2,6 m/s). ISOLEMENT : depuis 5 à 14 m, à vue et recharge finie, il s’arrête et télégraphie 1,0 s (UNIQUE_WINDUP) un disque rose 0xffb8d8 de rayon FIXE 3,0 m (UNIQUE_R) centré sur ta position au début de l’armement (lockX / lockZ). À la fin : le disque frappe 13 dégâts non parables (UNIQUE_DMG) dans le disque (≤ 3,0 m, |Δy| < 2,6 m) SEULEMENT s’il est SEUL : aucun autre ennemi ordinaire vivant à 6,0 m ou moins de lui (UNIQUE_MATE) à cet instant (les gardiens de salle, boss, cibles et sentinelles ne comptent pas). S’il y a un autre ennemi dans 6,0 m, le cercle s’éteint sans dégât. Frappe 0,35 s (UNIQUE_STRIKE), récupération 0,9 s (UNIQUE_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Reste près d’un autre ennemi ordinaire, à 6,0 m ou moins de L’UNIQUE : son cercle ne peut pas frapper, il s’éteint. Si tu es seul avec lui, sors du disque de 3,0 m avant la fin des 1,0 s. Tuer ses voisins le libère : tue-le d’abord, ou garde-lui un voisin à portée. 48 PV.',
    note:
      'Où le trouver : forcé en 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42), 5-07 LE TRÔNE VIDE (46) et 5-10 L’ŒIL DE DIEU (49) à (p.x + 0,7 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 5 LE PANTHÉON (fromChapter 4). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (un au plus par vague, deux dès la vague 16). Fiche complète : #espece-unique.',
    source: 'game-src/src/game/enemyRoster.ts (unique) ; enemies/enemies.ts (aiUnique, UNIQUE_R, UNIQUE_MATE, UNIQUE_WINDUP, UNIQUE_DMG, UNIQUE_STRIKE, UNIQUE_RECOVER) ; level/level.ts (V191_FORCED_UNIQUE) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'laminoir',
    num: '03',
    name: 'LE LAMINOIR — CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE',
    badge: '142e ESPÈCE · 52 PV (78 EN COOP À ×1,5)',
    where: '6-02 LES GRANDS ROUAGES (51) · 6-03 LA CHAUDIÈRE (52) · 6-07 LE PILON (56) · 6-09 LE VERROU (58) · CHAPITRE 6 LA MACHINE-MONDE PUIS FORCÉ · SURVIE VAGUE 12',
    role: 'enemyRoster.ts (type laminoir, vague v1.91) · enemies.ts (aiLaminoir, LAMINOIR_R, LAMINOIR_HALF, LAMINOIR_WINDUP, LAMINOIR_DMG)',
    stats: '52 PV · 2,9 m/s · rayon 0,66 m · hauteur 2,06 m · headY 1,76 · headR 0,32 · couleur 0x8cf0c0 · cadavre 0x183038 · soin 21 · 560 points · garde 8 à 13 m · cône 7,0 m, 60° (demi-angle 30°)',
    does:
      'Il garde 8 à 13 m à vue (2,9 m/s). LE LAMINAGE — cône directionnel verrouillé : depuis 5 à 14 m, à vue et recharge finie, il s’arrête, verrouille la direction qui va de lui à ta position au début de l’armement (coneDirX / coneDirZ), et télégraphie 1,0 s (LAMINOIR_WINDUP) un cône vert d’eau 0x8cf0c0 de 7,0 m (LAMINOIR_R) et de 60° (demi-angle 30°), tracé au sol par un éventail de neuf cercles. À la fin : 13 dégâts non parables (LAMINOIR_DMG) à toute cible dans le cône (≤ 7,0 m de lui, angle ≤ 30° avec la direction verrouillée, |Δy| < 2,6 m). Frappe 0,35 s (LAMINOIR_STRIKE), récupération 0,9 s (LAMINOIR_RECOVER), recharge 2,6 à 3,4 s.',
    counter:
      'Ne reste pas dans l’axe verrouillé : marche de côté ou passe derrière lui pendant la seconde d’armement. Le cône part de lui dans la direction verrouillée sur ta position au début des 1,0 s et ne tourne plus : derrière lui ou sur les côtés, tu es hors du cône. Après la frappe, il récupère 0,9 s puis recharge 2,6 à 3,4 s : 52 PV.',
    note:
      'Où le trouver : forcé en 6-02 LES GRANDS ROUAGES (51), 6-03 LA CHAUDIÈRE (52), 6-07 LE PILON (56) et 6-09 LE VERROU (58) à (p.x − 2,2 ; −8,5) : un emplacement libre de plus, même effectif. Chapitre de première apparition : 6 LA MACHINE-MONDE (fromChapter 5). Aucun pool de chapitre ne le contient ; il entre dans survivalPool à la vague 12 (un au plus par vague, deux dès la vague 16). Fiche complète : #espece-laminoir.',
    source: 'game-src/src/game/enemyRoster.ts (laminoir) ; enemies/enemies.ts (aiLaminoir, LAMINOIR_R, LAMINOIR_HALF, LAMINOIR_WINDUP, LAMINOIR_DMG, LAMINOIR_STRIKE, LAMINOIR_RECOVER) ; level/level.ts (V191_FORCED_LAMINOIR) ; game.ts (survivalPool, survivalCap).',
  },
  {
    id: 'tuyere',
    num: '04',
    name: 'LA TUYÈRE — 40e GARDIEN DE SALLE, FICHE COMPLÈTE',
    badge: '320 PV (480 EN COOP À ×1,5) · CODE COOP 40',
    where: '3-10 CŒUR DU FOUR (niveau 29) · CHAPITRE 3 LA FOURNAISE · HERSE zDoor = −0,34 × longueur · RÉCOMPENSE SOIN +40 PV',
    role: 'bossData.ts (ROOM_BOSSES, id tuyere, 40e entrée, 6e gardien du chapitre 3) · enemies.ts (aiSalleTuyere, TUYERE_BOSS, roomBossVariantCode 40) · game.ts (updateRoomBoss, onRoomBossKilled)',
    stats: '320 PV · type zone · type d’attaque : zone · soin +40 PV · sous-titre « La gueule du four » · cône 0xff9a40 de 6,5 m et 60° (demi-angle 30°) · puis 3 orbes parables 0xffb050, 8 dégâts, 14 m/s · coque fermée hors récupération, ×1,5 en récupération (1,4 s)',
    does:
      'Quand le joueur vivant passe à z ≤ zDoor + 2 m, la herse tombe et LA TUYÈRE surgit à (x ; zDoor + 5 m). Coque fermée hors récupération : tous les coups ricochent (takeDamage). En récupération, la coque est ouverte et les dégâts sont multipliés par 1,5. Une attaque à deux temps, LE JET DE TUYÈRE : armement 1,2 s (TUYERE_WINDUP) ; la direction est verrouillée au début de l’armement (de LA TUYÈRE vers ta position, lockX / lockZ) et un cône cuivre 0xff9a40 de 6,5 m (TUYERE_CONE_R) et de 60° (demi-angle 30°, TUYERE_CONE_HALF) est tracé au sol par un éventail de neuf cercles. À la fin des 1,2 s : 15 dégâts non parables (TUYERE_DMG) dans le cône (≤ 6,5 m de lui, angle ≤ 30° avec la direction verrouillée, |Δy| < 2,6 m). Second temps : la tuyère s’arme 0,55 s (TUYERE_VOLLEY_WINDUP) puis tire TROIS orbes parables 0xffb050 (8 dégâts chacune, 14 m/s), en éventail, parables et renvoyables à la parade. Frappe 0,35 s (TUYERE_STRIKE), récupération 1,4 s (TUYERE_RECOVER : anneau doré 0xffe08a de 1,5 à 2,5 m, dégâts ×1,5). En coop, l’hôte calcule pour tous. Recharge 2,0 à 2,8 s. À sa mort, la herse se rouvre et le soin +40 PV est donné.',
    counter:
      'Deux temps, deux gestes. Premier temps (1,2 s) : le cône part de LA TUYÈRE dans la direction verrouillée sur ta position au début de l’armement ; sors du cône de côté ou passe derrière elle. Second temps (0,55 s) : trois orbes parables arrivent en éventail ; pare-les pour les lui renvoyer ou esquive-les. Pendant les 1,4 s de récupération, la coque est ouverte et les dégâts ×1,5 : c’est la fenêtre pour tirer.',
    note:
      'Où le trouver : 3-10 CŒUR DU FOUR (niveau 29), chapitre 3 LA FOURNAISE (le champ chapter de bossData vaut 2, indice 0, donc chapitre affiché 3). LA FOURNAISE passe de cinq à six gardiens (3-04 LE TAMBOUR, 3-05 LE MASSICOT, 3-06 LE FONDEUR, 3-08 LE LINGOT, 3-09 LE VEILLEUR, 3-10 LA TUYÈRE) ; les sept chapitres comptent 4/5/6/5/5/6/9 = 40 gardiens de salle. Fiche du gardien de salle : #sim-room-boss-tuyere ; fiche dans la page des gardiens : #gardien-tuyere.',
    source: 'game-src/src/game/bossData.ts (ROOM_BOSSES, tuyere) ; enemies/enemies.ts (aiSalleTuyere, TUYERE_CONE_R, TUYERE_CONE_HALF, TUYERE_DMG, TUYERE_WINDUP, TUYERE_VOLLEY_WINDUP, TUYERE_ORB_DMG, TUYERE_ORB_SPEED, TUYERE_STRIKE, TUYERE_RECOVER, roomBossVariantCode 40, TUYERE_BOSS) ; game.ts (updateRoomBoss, onRoomBossKilled) ; museum.ts (roomSeen, roomDefeated).',
  },
  {
    id: 'voie',
    num: '05',
    name: 'LA VOIE — 57e DISPOSITION DE SALLE',
    badge: 'WAGONNET 2,4 × 3,4 m · 7 BLOCS · 3-02 LES BRAISES',
    where: '3-02 LES BRAISES (21, LA FOURNAISE)',
    role: 'level/level.ts (RoomLayout voie, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 21, layoutBlocks, dressV191Layout), levels.ts (ROOM_LAYOUT_COUNT = 57)',
    stats: 'centre z = −0,58 l (l = longueur) · caisse 2,4 × 1,4 × 3,4 m · 4 roues 0,9 × 0,9 × 0,9 m à x ± 1,7 m, z = cz ± 1,2 m · 2 rails 0,3 × 0,12 × 1,56 m à x ± 0,7 m, z = cz + 2,5 m · passages latéraux 3,35 m (3-02, salle de 11 m) · liserés cuivre 0xffb050 et acier 0xa8e8e0',
    does:
      'Un wagonnet de fonte posé derrière la herse, centre à z = −0,58 l : une caisse centrale de 2,4 m de large, 1,4 m de haut et 3,4 m de long ; quatre roues de 0,9 × 0,9 × 0,9 m dont les centres sont à x ± 1,7 m et z = cz ± 1,2 m (faces intérieures à 1,25 m du centre, 5 cm après la caisse : aucun bloc ne s’interpénètre) ; deux rails de 0,3 × 0,12 × 1,56 m à x ± 0,7 m, à z = cz + 2,5 m (2 cm devant la face avant de la caisse). Sept blocs SOLIDES au total. Les passages latéraux entre chaque roue et le mur restent libres (3,35 m en 3-02) ; le sas et l’arène du gardien (z ≥ −0,34 l) restent libres. Décor non solide (dressV191Layout) : liseré de cuivre 0xffb050 sur le dessus de la caisse, liseré d’acier 0xa8e8e0 sur les moyeux des quatre roues et sur les deux rails, halos, brume basse, une lampe pulsée de cuivre — kits existants, aucun shader neuf.',
    counter:
      'On ne passe pas au centre : la caisse et ses roues occupent 4,3 m de large au milieu de la salle. On longe les passages latéraux, entre chaque roue (x ± 2,15 m au plus large) et le mur, ouverts sur 3,35 m en 3-02 ; les deux rails dépassent de 1,56 m devant la caisse mais restent dans l’axe central. Traversée vérifiée par script (grille de 0,1 m, rayon joueur 0,45 m) : sas, arène, passages latéraux, devant, derrière et coins du fond sont tous atteignables ; aucun bloc ne s’interpénètre.',
    note:
      'Où la trouver : 3-02 LES BRAISES (21) seulement. 3-02 quitte L’AMPHITHÉÂTRE, qui reste en 2-05 ARCHIVES FROIDES (14). La 6-06 LE CARILLON (55) garde son décor et son tirage. 70 niveaux inchangés ; fiche : #disposition-voie.',
    source: 'game-src/src/game/level/level.ts (RoomLayout voie, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 21, layoutBlocks, dressV191Layout) ; levels.ts (ROOM_LAYOUT_COUNT = 57) ; src/data/gameLayouts.ts (LA VOIE, 3-02 LES BRAISES ; L’AMPHITHÉÂTRE, 2-05 ARCHIVES FROIDES).',
  },
  {
    id: 'visuel',
    num: '06',
    name: 'PASSE VISUELLE v1.91',
    badge: 'ACIER 1,36 · CARRELAGE D’ACIER 1,30 · LAMPE DE CUIVRE DE LA VOIE',
    where: 'TOUTES LES SALLES (ACIER, CARRELAGE D’ACIER) · LA VOIE (3-02 LES BRAISES) · PASSE VISUELLE LÉGÈRE, SANS LAMPE NI APPEL DE DESSIN EN PLUS AILLEURS',
    role: 'level/level.ts (SURFACE_PBR steel, tile, commentaire v1.91 ; dressV191Layout)',
    stats: 'steel : rugosité 0,25, métal 0,86, relief 0,14, environnement 1,32 → 1,36 · tile : rugosité 0,25, métal 0,66, relief 0,16, environnement 1,25 → 1,30',
    does:
      'Dans level.ts (SURFACE_PBR), deux environnements montent : l’acier (steel) passe de 1,32 à 1,36 et le carrelage d’acier (tile) de 1,25 à 1,30. Rugosité, métallicité, relief et teintes sont inchangés. Dans la nouvelle disposition LA VOIE seulement, dressV191Layout pose les liserés de cuivre 0xffb050 et d’acier 0xa8e8e0, des halos, une brume basse et une lampe pulsée de cuivre (kits existants, comme les autres dispositions). Aucune lumière ajoutée ailleurs, aucun appel de dessin ajouté, aucun décor retiré, aucune collision touchée, aucun chiffre de gameplay modifié.',
    counter:
      'Rien à faire côté joueur : c’est la même scène, avec des reflets d’environnement un peu plus présents sur l’acier et le carrelage d’acier, et la lampe de cuivre de LA VOIE. La passe visuelle de la v1.90 (rouille, balisage, braise) reste en place ; elle est documentée dans le bloc #design-v190 du panneau RENDU.',
    note:
      'Où : partout où l’acier et le carrelage d’acier existent, et dans LA VOIE en 3-02 LES BRAISES (21) pour la lampe. La 6-06 LE CARILLON (55) garde son décor et son tirage. Aucune mesure de trame n’est publiée pour la v1.91 ; le dernier relevé réel reste celui de la v1.80 (6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro, #render-perf-v180-table).',
    source: 'game-src/src/game/level/level.ts (SURFACE_PBR steel, tile ; dressV191Layout) ; bloc #design-v191 du panneau RENDU et #design-v190 pour la passe v1.90.',
  },
];

export const V191_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '142 (139 → 142 : LE RÂLE, L’UNIQUE, LE LAMINOIR)'],
  ['DISPOSITIONS', '57 (56 → 57 : LA VOIE)'],
  ['NIVEAUX', '70 (inchangé)'],
  ['GARDIENS DE SALLE', '40 (39 → 40 : LA TUYÈRE, code coop 40)'],
  ['RÉPARTITION PAR CHAPITRE', '4 / 5 / 6 / 5 / 5 / 6 / 9 (LE PRÉLUDE 4, LE COFFRE 5, LA FOURNAISE 6, L’ABÎME 5, LE PANTHÉON 5, LA MACHINE-MONDE 6, LA PORTE DE CUIVRE 9) ; LA TUYÈRE est le 6e du chapitre 3'],
  ['BOSS', '110 (70 + 40)'],
  ['CRÂNES', '57 (inchangé)'],
  ['MUSÉE', '40/40 (39/39 → 40/40 ; titre « BOSS DE SALLE (v1.26-v1.91) »)'],
  ['FAMILLES', '142 espèces, 14 familles : contact 15 · projectile 23 · cercle-fixe 7 (LE RÂLE) · cercle-mouvant 9 · conditionnel 34 (L’UNIQUE) · géométrie 11 · charge 3 · cône 5 (LE LAMINOIR) · saut 4 · explosion 4 · piège 5 · contrôle 11 · soutien 8 · invocation 3 = 142 ; #familles recompte les groupes'],
  ['PLAFOND tg', '18 cercles (inchangé ; LE RÂLE 1 disque 0x9a8cff de 3,0 m, L’UNIQUE 1 disque 0xffb8d8 de 3,0 m, LE LAMINOIR 9 cercles 0x8cf0c0 (éventail du cône), LA TUYÈRE 9 cercles 0xff9a40 (éventail du cône) puis 3 cercles d’orbes, puis anneau doré en récupération)'],
  ['SURVIE', 'vague 12 pour LE RÂLE, L’UNIQUE et LE LAMINOIR'],
  ['TRAME', 'aucune mesure de trame v1.91 ; dernier relevé réel : v1.80, 6-06 LE CARILLON, médiane 12,1 ms, p95 36 ms, 318 appels, 120 558 triangles, 8 lampes, qualité moyenne, ANGLE Metal sur Apple M4 Pro (#render-perf-v180-table) ; aucun relevé v1.81 à v1.91'],
  ['VERSION', '1.91.0 — 2026-12-30'],
];

export const V191_FAMILY_NOTES =
  'CAS LIMITES DE FAMILLE TRANCHÉS DANS #familles (142 espèces, 14 familles). LE RÂLE est rangé en CERCLE FIXE VERROUILLÉ, comme LE RÉPONS en deux temps : son attaque est un disque au sol de rayon fixe 3,0 m (0x9a8cff) verrouillé sur ta position au début de chaque frappe, répété trois fois ; un seul disque à la fois, ni cercle mobile, ni géométrie multiple. L’UNIQUE est rangé en DÉGÂTS CONDITIONNELS, comme LE CORTÈGE ou LE PLANTON : son disque de 3,0 m (0xffb8d8) ne blesse que sous la condition d’isolement — aucun autre ennemi ordinaire vivant à 6,0 m ou moins de lui. LE LAMINOIR est rangé en SOUFFLE ET CÔNE FRONTAL : son attaque est un cône directionnel de 60° (demi-angle 30°), 7,0 m, 1,0 s, 13 dégâts, verrouillé sur ta position au début de l’armement (aiLaminoir, constantes LAMINOIR_). Comptes après ces trois ajouts : contact 15, projectile 23, cercle-fixe 7, cercle-mouvant 9, conditionnel 34, géométrie 11, charge 3, cône 5, saut 4, explosion 4, piège 5, contrôle 11, soutien 8, invocation 3 ; somme exacte 142.';

export const V191_VERDICT = {
  intro:
    'La v1.91.0 ajoute trois espèces (LE RÂLE, L’UNIQUE, LE LAMINOIR ; 139 → 142 ; une par chapitre, chapitres 4, 5 et 6), un 40e gardien de salle (LA TUYÈRE, 3-10 CŒUR DU FOUR, chapitre 3 LA FOURNAISE, 320 PV, type zone, soin +40 PV, code coop 40 ; musée 39/39 → 40/40), une 57e disposition de salle (LA VOIE, 3-02 LES BRAISES ; 3-02 quitte L’AMPHITHÉÂTRE, qui reste en 2-05 ARCHIVES FROIDES) et une passe visuelle légère (acier, carrelage d’acier, lampe de cuivre de LA VOIE), sans aucun changement de gameplay existant et sans décor retiré. Aucun PV, dégât, seuil, cadence, vitesse, rayon, temps ni plafond existant ne bouge. La coop (WebRTC + PeerJS, code UMK-XXXX) n’est pas modifiée : le gardien 40 et les trois espèces passent par les chemins génériques des 39 gardiens et des 139 espèces précédentes. Seuls changements de l’existant : les trois espèces entrent dans survivalPool à la vague 12, un emplacement libre de plus change de type dans douze niveaux (4-02, 4-03, 4-09, 4-10, 5-02, 5-03, 5-07, 5-10, 6-02, 6-03, 6-07 et 6-09), 3-02 passe à LA VOIE, 3-10 gagne un gardien de salle. Compteurs : 142 espèces, 57 dispositions, 70 niveaux, 40 gardiens (4/5/6/5/5/6/9), 110 boss (70 + 40), 57 crânes, musée 40/40. Version 1.91.0, GAME_UPDATED 2026-12-30.',
  source:
    'SOURCE : tous les chiffres de ce bloc sont relus dans game-src (enemyRoster.ts, enemies/enemies.ts, bossData.ts, level/level.ts, levels.ts, game.ts, engine/enemyModels.ts, engine/enemySprites.ts, version.ts), avec les compteurs recomptés par scripts/generate-species-levels.mjs (ENEMY_ROSTER.length = 142 ; LE RÂLE forcé en 4-02/4-03/4-09/4-10, L’UNIQUE en 5-02/5-03/5-07/5-10, LE LAMINOIR en 6-02/6-03/6-07/6-09 ; Survie vague 12) et scripts/generate-layouts.mjs (ROOM_LAYOUT_NAMES = 57 clés ; roomLayoutFor : 21 = LA VOIE, 14 = L’AMPHITHÉÂTRE), ROOM_BOSSES.length = 40 (répartition par chapitre 4/5/6/5/5/6/9), LEVEL_COUNT = 70, 57 crânes, GAME_VERSION = 1.91.0.',
  gaps:
    'À SAVOIR : la coop n’a pas été rejouée à deux machines pour ce lot ; le gardien 40 et les trois espèces passent par les chemins coop génériques (variante 40 dans le snapshot, télégraphes tg, hôte qui calcule pour tous). La traversée de LA VOIE est vérifiée par script (grille de 0,1 m, rayon 0,45 m), pas à la manette. Le lot ne publie aucune mesure de trame pour la v1.91 : le tableau #render-perf-v191-table n’existe pas et aucun chiffre de trame n’est avancé ; le dernier relevé réel reste celui de la v1.80.',
  verdict:
    'VERDICT : LE RÂLE (140e espèce, 46 PV, 2,8 m/s, 0x9a8cff, rafale de trois disques 0x9a8cff de 3,0 m re-verrouillés, 0,6 s et 10 dégâts chacun, frappe 0,35 s, récupération 0,9 s, recharge 2,6 à 3,4 s), L’UNIQUE (141e espèce, 48 PV, 2,6 m/s, 0xffb8d8, isolement : disque 0xffb8d8 de 3,0 m, 1,0 s, 13 dégâts seulement s’il est seul — aucun autre ennemi ordinaire à 6,0 m ou moins de lui), LE LAMINOIR (142e espèce, 52 PV, 2,9 m/s, 0x8cf0c0, LE LAMINAGE : cône directionnel verrouillé de 7,0 m et 60°, 1,0 s, 13 dégâts), LA TUYÈRE (40e gardien, 3-10 CŒUR DU FOUR, 320 PV, type zone, coque fermée hors récupération et ×1,5 en récupération 1,4 s, LE JET DE TUYÈRE : cône 0xff9a40 de 6,5 m et 60°, 1,2 s, 15 dégâts, puis trois orbes parables 0xffb050 de 8 dégâts à 14 m/s après 0,55 s, frappe 0,35 s, recharge 2,0 à 2,8 s, soin +40 PV, code coop 40), LA VOIE (57e disposition, wagonnet 2,4 × 1,4 × 3,4 m, quatre roues, deux rails, 7 blocs, 3-02 LES BRAISES) et la passe visuelle (acier, carrelage d’acier, lampe de cuivre de LA VOIE) sont dans game-src du build 1.91.0. Ces faits sont lus dans le code et recomptés.',
};

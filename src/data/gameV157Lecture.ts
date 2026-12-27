// VAGUE 66 — lecture de la v1.57.0 (commits 247edc6 jeu, 79184f7 site, 9d2edf6 journal) :
// ce qui change, ce qui est vérifié dans game-src, ce qui ne l'est pas, verdict, et l'errata
// du nom de niveau (« 3-04 LES CLOCHES » annoncé par le chat jeu ; levels.ts dit 3-04 SOUFFLET 03,
// LES CLOCHES est 4-04 dans L'ABÎME). Relu le 2026-12-27 dans level/level.ts, bossData.ts,
// enemies/enemies.ts, levels.ts, renderData.ts, game.ts et version.ts (game-src non modifié).

export interface V157Check {
  id: string;
  num: string;
  name: string;
  chapter: string;
  hp: string;
  role: string;
  speed: string;
  /** Ce que le chat jeu annonce. */
  does: string;
  /** Ce que dit le code, relu. */
  counter: string;
  /** Errata, réserve ou ce qui n'est pas vérifié. */
  where: string;
  /** Verdict, affiché comme champ séparé. */
  close: string;
  source: string;
}

export const V157_VERDICT = {
  intro:
    'Chaque chiffre et chaque nom ci-dessous sont relus dans game-src (version 1.57.0, commit 247edc6) : level/level.ts, bossData.ts, enemies/enemies.ts, levels.ts, engine/renderData.ts, game.ts et version.ts. La v1.57.0 corrige le seul défaut visuel de la v1.56.0 et ajoute un 16e gardien de salle : aucun chiffre d’équilibrage existant touché.',
  verified:
    'VÉRIFIÉ PAR LECTURE DU CODE : markTree(c.mesh) et markTree(this.secretObject) dans level/level.ts (mergeStaticGeometry) ; les autres appels restés en mark() visent des maillages uniques sans enfant (porte de fin de niveau, porte d’arène, mesh et anneau des checkpoints, anneau des dangers, plans de sang, tapis convoyeurs) ; bossData.ts : 16e entrée ROOM_BOSSES « tambour », niveau 23, chapitre 2, 315 PV, attackType et attackTypes « zone », récompense « soin » +40 PV, BATTUE windup 1,0 s / 15 dégâts, BANDE windup 0,95 s / 12 dégâts ; enemies.ts : code coop 16, BATTUE 2,4 m sous lui et 3,2 m sur la position verrouillée bornée à 14 m, recul 9, BANDE 16 m sur 2,6 m (demi-largeur 1,3 m), cinq cercles de 1,6 m à 2, 5, 8, 11 et 14 m, recul 10, récupération 1,4 s à ×1,5 (anneau doré 1,5 → 2,5 m), recharge 1,6 à 2,2 s, cercles ambre 0xffd24a à liseré sombre (tg = 1) ; game.ts : heal(40, false), toast « LE TAMBOUR VAINCU — SOIN +40 PV · LA HERSE S’OUVRE », points du type salle 1 500 (doublés pour l’élite), musée borné par ROOM_BOSSES.length ; levels.ts : niveau 23 = 3-04 SOUFFLET 03, chapitre 2 LA FOURNAISE ; renderData.ts : ambienceIndexForLevel(23) = 8, NUIT DE BRAISES ÉTOUFFÉES ; version.ts : GAME_VERSION 1.57.0 ; compteurs : 16 gardiens, 86 boss (70 + 16), musée 0/16 à 16/16, 70 espèces, 26 dispositions, 70 niveaux, 57 crânes, 10 ambiances, 7 chapitres.',
  notVerified:
    'NON VÉRIFIÉ : le relevé des matrices (enfant du crâne m0 −0,9998 → −0,9904, m8 0,0216 → −0,138 en 0,6 s ; objet de lore y 0,4201 → 0,4214) vient du chat jeu et n’a été fait que sur 6-04 et sur le Prélude, pas sur les 57 crânes ni sur tous les niveaux ; la trame 6-06 HAUTE (14,7 ms / 18,9 ms, une passe, navigateur cloud ANGLE Metal Apple M4, 1440×900, graine 20261227) est celle annoncée par le chat jeu et n’a pas été rejouée par ce lot de site ; aucun essai manuel de l’équilibrage du TAMBOUR (dégâts ressentis, fenêtre de 0,95 s, lisibilité réelle en salle sombre au-delà de la capture) ; la coop à deux machines réelles n’est pas testée ; le soin +40 PV n’a pas été mesuré en jeu (lecture de heal(40, false) seulement).',
  errata:
    'ERRATA DU CHAT JEU : le niveau 23 est 3-04 SOUFFLET 03 (levels.ts), pas « 3-04 LES CLOCHES » ; LES CLOCHES est le niveau 33 = 4-04, dans L’ABÎME, où veille LE SONNEUR. Le commentaire de bossData.ts au-dessus de l’entrée tambour dit encore « L’Abîme a un troisième gardien (chapitre 3, 3-04 LES CLOCHES) » : il est faux (les champs chapter: 2, level: 23 sont justes, et L’ABÎME a déjà trois gardiens : 4-04, 4-05, 4-08) ; game-src n’est pas modifié par ce lot de site. Le reste de l’annonce est juste : les deux télégraphes (1,0 s et 0,95 s) sont au-dessus de 0,9 s, l’ambiance NUIT DE BRAISES ÉTOUFFÉES et le sous-titre « Tambour des cloches sombres » sont bien ceux du code. La description de v157-b (« cercle ambre au sol ») est corrigée d’après l’image : l’anneau au sol est sombre, et les deux anneaux de v157-a sont jaune vif.',
  verdict:
    'VERDICT : le lot est conforme à ce qui est annoncé, à une erreur de nom de niveau près, corrigée sur le site (3-04 SOUFFLET 03) et signalée dans le commentaire de bossData.ts. Le correctif markTree rend aux crânes d’or et à l’objet de lore leur rotation et leur oscillation ; LE TAMBOUR respecte les contraintes (315 PV, télégraphes 1,0 s et 0,95 s, herse commune, soin +40 PV, champ attackType, coop 16, musée 16/16, 86 boss). La trame est à lire comme une seule passe, sans gain démontré, la médiane restant dans la plage des passes v1.56. À juger en jeu manuel.',
};

export const V157_CHECKS: V157Check[] = [
  {
    id: 'matrices',
    num: '01',
    name: 'CORRECTIF DES MATRICES : CRÂNES D’OR ET OBJET DE LORE',
    chapter: 'level/level.ts — mergeStaticGeometry, protectedSet',
    hp: '2 appels',
    role: 'Les enfants des crânes d’or et de l’objet de lore ne suivaient plus leur parent',
    speed: 'mark(c.mesh) et mark(this.secretObject) → markTree(...)',
    does:
      'Annonce du chat jeu : les crânes d’or (c.mesh) et l’objet de lore (secretObject) ne recevaient que mark() dans la v1.56.0 ; leurs enfants, gelés par matrixWorldAutoUpdate = false, ne recomposaient plus leur matrice monde quand le parent tournait. Relevé : un enfant du crâne change de matrice (m0 −0,9998 → −0,9904, m8 0,0216 → −0,138 en 0,6 s), l’objet de lore remonte (y 0,4201 → 0,4214). Aucun autre groupe protégé par mark() seul n’aurait d’enfants.',
    counter:
      'Relu : markTree(c.mesh) dans la boucle des collectibles (commentaire v1.57) et markTree(this.secretObject), avec markTree pour les cages, sceaux et caisses des défis, puzzles, destructibles, portes de salle, arme au sol, trésor, spinners. Les seuls mark() restants visent this.gate et this.bossGateMesh (mesh de this.solid), cp.mesh et cp.ring (deux THREE.Mesh de addCheckpoint), hz.ring (THREE.Mesh), bloodPlanes et conveyorBelts (THREE.Mesh) : aucun n’a d’enfant.',
    where:
      'Contrôle en jeu : 6-04 et le Prélude seulement, par relevé de matrices ; pas de contrôle visuel des 57 crânes niveau par niveau. Réserve : rien d’autre trouvé en mark() seul.',
    close:
      'VÉRIFIÉ PAR LECTURE ET PAR RELEVÉ PARTIEL. Le correctif est bien dans le code et aucun autre groupe n’est concerné.',
    source: 'level/level.ts : mergeStaticGeometry (protectedSet, markTree c.mesh, markTree secretObject, mark gate / bossGateMesh / cp.mesh / cp.ring / hz.ring / bloodPlanes / conveyorBelts), constructions du gate, de bossGateMesh et de addCheckpoint.',
  },
  {
    id: 'tambour',
    num: '02',
    name: 'LE TAMBOUR, 16e GARDIEN DE SALLE',
    chapter: 'bossData.ts (ROOM_BOSSES) et enemies/enemies.ts — niveau 23 = 3-04 SOUFFLET 03, chapitre 2 LA FOURNAISE',
    hp: '315 PV',
    role: 'Type zone, soin +40 PV, code coop 16, 16e entrée de ROOM_BOSSES',
    speed: 'BATTUE 1,0 s · BANDE 0,95 s · récupération 1,4 s · recharge 1,6 à 2,2 s',
    does:
      'Annonce : LE TAMBOUR en 3-04 LES CLOCHES, niveau 23, chapitre LA FOURNAISE, ambiance NUIT DE BRAISES ÉTOUFFÉES, 315 PV, type zone, soin +40, coop 16. BATTUE : 1,0 s, cercles 2,4 m et 3,2 m, 15 dégâts. BANDE : 0,95 s, 16 m × 2,6 m, 12 dégâts. Récupération 1,4 s, recharge 1,6 à 2,2 s.',
    counter:
      'Relu : bossData.ts, entrée tambour, nom LE TAMBOUR, sous-titre « Tambour des cloches sombres », chapter 2, level 23, hp 315, attackType zone, attackTypes [zone], reward soin, rewardText « Soin +40 PV », BATTUE windup 1,0 / damage 15, BANDE windup 0,95 / damage 12. enemies.ts : variante tambour, nom TAMBOUR, code 16, BATTUE télégraphe 1,0 s et BANDE 0,95 s (les deux ≥ 0,9 s), 2 cercles (2,4 m et 3,2 m) et 5 cercles (1,6 m, à 2, 5, 8, 11, 14 m), bande 16 m × 2,6 m, reculs 9 et 10, récupération 1,4 s avec dégâts ×1,5, recharge rand(1,6 ; 2,2), ambre 0xffd24a à liseré sombre (6e champ tg = 1). levels.ts : niveau 23 = 3-04 SOUFFLET 03 ; renderData.ts : ambiance 8 = NUIT DE BRAISES ÉTOUFFÉES.',
    where:
      'ERRATUM DE NOM : 3-04 est SOUFFLET 03, pas LES CLOCHES (4-04 = LES CLOCHES, dans L’ABÎME, avec LE SONNEUR). Le commentaire de bossData.ts dit encore « L’Abîme a un troisième gardien (chapitre 3, 3-04 LES CLOCHES) » : faux, à corriger dans un lot jeu. Aucun chiffre d’équilibrage existant modifié. Équilibrage réel non testé en jeu manuel.',
    close:
      'VÉRIFIÉ, À UNE ERREUR DE NOM PRÈS (corrigée sur le site). Les deux télégraphes sont au-dessus de 0,9 s.',
    source: 'bossData.ts (ROOM_BOSSES, entrée tambour) ; enemies.ts (RoomBossVariant, ROOM_BOSS_NAMES, roomBossVariantCode/FromCode, updateSalleWarnings, groundRings, aiSalleTambour, startTambourAttack) ; levels.ts (CHAPTERS, CHAPTER_LEVEL_NAMES, LEVEL_META) ; engine/renderData.ts (ambienceIndexForLevel).',
  },
  {
    id: 'soin',
    num: '03',
    name: 'HERSE, SOIN +40 PV, MUSÉE, COOP',
    chapter: 'game.ts (onRoomBossKilled), museum.ts, enemies.ts',
    hp: 'soin +40 PV',
    role: 'Même herse et même récompense que les quinze autres gardiens',
    speed: 'heal(40, false) · points 1 500 de base, doublés pour l’élite',
    does:
      'Annonce : une herse comme les autres gardiens, le soin de +40 à sa mort, la variante coop codée à l’indice 16, le musée à 16/16.',
    counter:
      'Relu : la herse de 3-04 est posée par roomBossForLevel ; onRoomBossKilled ouvre la herse (setRoomDoorClosed(false)), joue le toast « LE TAMBOUR VAINCU — SOIN +40 PV · LA HERSE S’OUVRE » et appelle heal(40, false) pour la récompense « soin » (health = min(maxHealth, health + 40)), puis STYLE_GAIN.elite et awardPoints(max(500, enemy.points)) ; CFG.salle.points = 1500 et le getter points double pour un ennemi d’élite. museum.ts borne roomSeen / roomDefeated par ROOM_BOSSES.length : 16. Coop : roomBossVariantCode(« tambour ») = 16, roomBossVariantFromCode(16) = « tambour », télégraphes envoyés par le champ tg.',
    where:
      'Le soin +40 PV n’a pas été mesuré en jeu (lecture du code seulement) ; le soin est plafonné aux PV maximum du joueur. Coop à deux machines réelles non testée (comme depuis la v1.33.1).',
    close: 'VÉRIFIÉ PAR LECTURE. Comportement en jeu non mesuré.',
    source: 'game.ts (onRoomBossKilled, awardPoints, player.heal) ; player/player.ts (heal) ; enemies.ts (CFG.salle, get points) ; museum.ts ; game.ts (roomBossForLevel).',
  },
  {
    id: 'trame',
    num: '04',
    name: 'TRAME 6-06 HAUTE : UNE SEULE PASSE, PAS UN GAIN',
    chapter: '6-06 LE CARILLON, qualité haute, profile(24, 6), navigateur cloud Chromium ANGLE Metal Apple M4, 1440×900, graine 20261227',
    hp: '14,7 / 18,9 ms',
    role: '236 appels, 101 492 triangles, 55 programmes, 8 lumières, 12 vivants au départ, 11 à la fin',
    speed: 'Référence v1.56 appariée : 12,3 / 20,4 ms sur 4 passes (11,4 à 14,9)',
    does:
      'Annonce : 14,7 ms de médiane et 18,9 ms de p95 sur une seule passe ; référence v1.56 appariée 12,3 / 20,4 ms sur 4 passes de 11,4 à 14,9 ms.',
    counter:
      'Les chiffres de la v1.57 sont ceux de la mesure publiée dans #render-perf-v157-table (reprise de l’annonce du chat jeu). Aucun chemin de rendu n’est ajouté en 6-06 par le lot : level.ts ne change que deux protections de la fusion statique et bossData.ts / enemies.ts n’ajoutent qu’un gardien en 3-04.',
    where:
      'Une seule passe, pas quatre ; la médiane (14,7 ms) est au-dessus de celle de la v1.56 (12,3 ms) mais dans la plage de ses passes (11,4 à 14,9 ms) ; le p95 baisse (18,9 contre 20,4 ms) ; les compteurs diffèrent (236 / 101 492 / 55 contre 235 / 99 120 / 53) à cause du tirage de la scène. Ce n’est pas présenté comme un gain. La mesure n’a pas été rejouée par ce lot de site.',
    close:
      'NON REFAIT ICI. Lecture honnête : pas de gain démontré, pas de régression démontrée ; médiane repassée au-dessus du budget de 13 ms sur cette passe unique.',
    source: 'gameV157Render.ts (RENDER_PERF_V157) ; #render-perf-v157-table ; annonce du chat jeu (247edc6).',
  },
];

export const V157_COUNTERS_READING: [string, string][] = [
  ['ESPÈCES', '70 (enemyRoster.ts : aucune espèce ajoutée)'],
  ['DISPOSITIONS DE SALLE', '26 (ROOM_LAYOUT_NAMES, inchangé)'],
  ['BOSS', '86 au total : 70 boss de niveau + 16 gardiens de salle'],
  ['GARDIENS DE SALLE', '16 (ROOM_BOSSES : LE TAMBOUR ajouté en 3-04)'],
  ['NIVEAUX', '70 (7 chapitres de 10 niveaux)'],
  ['CRÂNES D’OR', '57 (levelHasSecret, levels.ts)'],
  ['MUSÉE', '0/16 à 16/16 gardiens de salle'],
  ['AMBIANCES', '10 (CHAPTER_AMBIENCE : 7 de chapitre + 3 hors chapitre)'],
  ['VERSION DU MODULE', 'GAME_VERSION 1.57.0 (version.ts)'],
];

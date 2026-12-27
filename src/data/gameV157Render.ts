// VAGUE 66 — lecture v1.57 (correctif des enfants des crânes d'or et de l'objet de lore, LE TAMBOUR
// 16e gardien de salle en 3-04 SOUFFLET 03) et tableau trame 6-06 HAUTE v1.56.0 → v1.57.0.

export interface PerfV157Row {
  code: string;
  mark?: string;
  /** v1.56.0 appariée : médiane des 4 passes seedées, 1440×900, 12 vivants au départ / 11 à la fin. */
  v156: { median: number; p95: number; calls: number; programs: number; lights: number; tris: number; passes: number };
  /** v1.57.0 : une passe seedée, 1440×900, 12 vivants au départ / 11 à la fin. */
  v157: { median: number; p95: number; calls: number; programs: number; lights: number; tris: number; passes: number };
}

export const RENDER_PERF_V157 = {
  version: 'v1.57',
  measured: true,
  budget: 13,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4, Unspecified Version) »), canvas et rendu interne 1440×900, un profile(24, 6).',
  protocol:
    'Onglet du jeu rechargé : ▶ JOUER, g.applyQuality(« high »), boucle rAF coupée, Math.random remplacé par la graine 20261227, g.begin(55) (6-06 LE CARILLON), 140 pas de marche de z = 6 à z = −10 (1/60 s), 100 pas sur place à z = −10, puis g.profile(24, 6) sur la scène rendue. Liste des vivants : 12 au départ, 11 à la fin (MARTYR tombé), identique à la mesure v1.56. Une seule passe après le lot (contre 4 passes en v1.56 appariée).',
  before:
    'v1.56.0 appariée (4 passes) : 11,4 ms / 22,4 ms · 14,9 ms / 25,5 ms · 12,9 ms / 17,7 ms · 11,7 ms / 18,4 ms → médiane des passes 12,3 ms / 20,4 ms ; update 3,2 à 3,8 ms, scène 7,6 à 9,2 ms, 235 appels, 99 120 triangles, 53 programmes, 8 lumières.',
  after:
    'v1.57.0 (1 passe) : 14,7 ms de médiane / 18,9 ms de p95 ; update 4,2 ms, scène 10,1 ms, rendu 10,3 ms ; 236 appels, 101 492 triangles, 55 programmes, 8 lumières, ombres actives.',
  note:
    'Lecture : la médiane est 2,4 ms au-dessus de la médiane v1.56 (12,3 ms) mais dans la plage de ses quatre passes (11,4 à 14,9 ms) ; le p95 est 1,5 ms en dessous (18,9 contre 20,4 ms). La médiane repasse au-dessus du budget de 13 ms sur cette passe unique. Le code du lot n’ajoute aucun chemin de rendu en 6-06 : level.ts change deux protections de la fusion statique (mark → markTree) et bossData.ts / enemies.ts n’ajoutent qu’un gardien en 3-04. Les compteurs diffèrent (236 appels, 101 492 triangles, 55 programmes contre 235, 99 120 et 53) parce que la scène vit : mêmes 12 vivants, mais actions, projectiles et effets actifs différents au moment du profil.',
  caveat:
    'Une seule passe après le lot, sur navigateur cloud (ANGLE Metal Apple M4), pas sur la machine d’un joueur ; une seule salle profilée (6-06 LE CARILLON en HAUTE), une seule graine. Les salles 3-04 (NUIT DE BRAISES ÉTOUFFÉES) et 1-01 (Prélude) n’ont été contrôlées qu’au pas-à-pas et en capture, pas profilées.',
  levels: [
    {
      code: '6-06',
      mark: 'LE CARILLON',
      v156: { median: 12.3, p95: 20.4, calls: 235, programs: 53, lights: 8, tris: 99120, passes: 4 },
      v157: { median: 14.7, p95: 18.9, calls: 236, programs: 55, lights: 8, tris: 101492, passes: 1 },
    },
  ] as PerfV157Row[],
};

export const DESIGN_V157 = {
  resume:
    'v1.57.0 sur main : deux chantiers seulement. Correctif du défaut v1.56 : level/level.ts (mergeStaticGeometry) passait c.mesh (crâne d’or, groupe) et this.secretObject (objet de lore, groupe) à mark() au lieu de markTree() ; leurs enfants recevaient matrixWorldAutoUpdate = false et ne suivaient plus la rotation ni l’oscillation du parent. Les deux passent à markTree() ; aucun autre groupe n’était concerné. 16e gardien de salle : LE TAMBOUR en 3-04 SOUFFLET 03 (LA FOURNAISE, niveau 23, ambiance NUIT DE BRAISES ÉTOUFFÉES), 315 PV, type zone, BATTUE (télégraphe 1,0 s, 2,4 m / 3,2 m, 15 dégâts) et BANDE (télégraphe 0,95 s, 16 m × 2,6 m, 12 dégâts), récupération 1,4 s à ×1,5, herse commune, soin +40 PV, code coop 16. Compteurs : 16 gardiens, 86 boss (70 + 16), musée 16/16, 70 espèces inchangées. Errata du chat jeu : le niveau 23 est 3-04 SOUFFLET 03, pas « 3-04 LES CLOCHES » (4-04 = LES CLOCHES, dans L’ABÎME, où veille LE SONNEUR) ; le commentaire de bossData.ts dit encore le contraire. Le jeu passe en 1.57.0.',
  correctif:
    'level/level.ts (mergeStaticGeometry) : markTree(c.mesh) pour chaque crâne d’or et markTree(this.secretObject) pour l’objet de lore. Vérifié à l’écran : matrice monde d’un enfant du crâne en rotation (m0 −0,9998 → −0,9904, m8 0,0216 → −0,138 en 0,6 s sur 6-04) et enfant de l’objet de lore en oscillation (y 0,4201 → 0,4214, m0 −0,4522 → −0,5048 sur le Prélude). Les autres cibles de mark() sont des maillages uniques sans enfant (portes, herses, anneaux, tapis, sang) ; puzzles, cages, sceaux, caisses, arme au sol et herses de salle étaient déjà en markTree().',
  gardien:
    'bossData.ts : 16e entrée ROOM_BOSSES, id « tambour », nom « LE TAMBOUR », sous-titre « Tambour des cloches sombres », chapitre 2 (LA FOURNAISE), niveau 23 = 3-04 SOUFFLET 03 (levels.ts), 315 PV, attackType « zone », attackTypes [« zone »], récompense « soin » (« Soin +40 PV »). 3-04 n’avait aucun gardien et n’est pas un niveau à deux boss (TWIN_BOSS = 24 et 46, soit 3-05 et 5-07). enemies.ts : RoomBossVariant + « tambour », ROOM_BOSS_NAMES « TAMBOUR », code coop 16, teintes (1,6 / 1,15 / 0,62) et (2,2 / 1,55 / 0,75), échelle 1,18, aiSalleTambour, startTambourAttack, groundRings, updateSalleWarnings, champ tg ; dégâts ×1,5 en récupération. game.ts : titre du musée « BOSS DE SALLE (v1.26–v1.57) » et liste des gardiens à 16 entrées (3-04 ajouté). Aucun chiffre d’équilibrage existant touché.',
  telegraphes:
    'BATTUE : télégraphe 1,0 s, cercle ambre 0xffd24a de 2,4 m sous le gardien et cercle de 3,2 m sur la position verrouillée du joueur (bornée à 14 m), liseré sombre 0x10140a ; puis 15 dégâts et recul (9) dans un des cercles, un seul coup. BANDE : télégraphe 0,95 s, cinq cercles ambre de 1,6 m le long de l’axe verrouillé (à 2, 5, 8, 11 et 14 m du gardien), liseré sombre ; puis bande de 16 m sur 2,6 m (demi-largeur 1,3 m) : 12 dégâts et recul (10), un seul coup. Récupération 1,4 s : anneau doré 0xffe08a de 1,5 à 2,5 m, dégâts subis ×1,5 ; recharge 1,6 à 2,2 s. Côté invité, les cercles passent par le champ tg du snapshot (6e champ = 1 pour le liseré).',
  herse:
    'La herse de 3-04 est créée par level.ts comme pour les quinze autres (roomBossForLevel, zDoor = −0,34 × longueur), fermée par game.ts updateRoomBoss à l’entrée du joueur, ouverte par onRoomBossKilled avec le soin +40 PV, 1 500 points et le style d’élite ; le musée note rencontré puis vaincu (roomSeen / roomDefeated bornés par ROOM_BOSSES.length).',
  coop:
    'Variante coop codée à l’indice 16 : roomBossVariantCode(« tambour ») = 16, roomBossVariantFromCode(16) = « tambour » ; le snapshot porte v = 16 et le nom ; les télégraphes (2 cercles pour BATTUE, 5 pour BANDE, anneau doré en récupération) passent par tg. Aucune autre mécanique de coop touchée ; le parcours à code UMK-XXXX reste celui de la v1.33.1.',
  equilibrage:
    'AUCUN PV, DÉGÂT, SEUIL NI VITESSE EXISTANT MODIFIÉ : les 15 autres gardiens, les 70 boss de niveau, les 70 espèces, la Survie, les armes, les dispositions, les ambiances et les 57 crânes restent ceux de la v1.56.0. Seul ajout : LE TAMBOUR (315 PV, deux attaques à 15 et 12 dégâts, télégraphes 1,0 s et 0,95 s, récupération 1,4 s à ×1,5, recharge 1,6 à 2,2 s). Compteurs : 16 gardiens, 86 boss (70 + 16), musée 16/16, 70 espèces, 26 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres.',
  version:
    'GAME_VERSION = 1.57.0 (version.ts). Guide : section #v157, lecture #lecture-v157, bloc #design-v157, tableau #render-perf-v157-table, captures v157-a (LE TAMBOUR de face, deux anneaux au sol, en 3-04) et v157-b (3-04, gardien de près, herse fermée au fond), galerie (v157-a et v157-b en tête, liseré latest), recherche, cartes des gardiens et journal VAGUE 66.',
  perf:
    'Trame 6-06 LE CARILLON en HAUTE, profile(24, 6), une passe : 14,7 ms de médiane / 18,9 ms de p95, update 4,2 ms, scène 10,1 ms, 236 appels, 101 492 triangles, 55 programmes, 8 lumières, 12 vivants au départ, 11 à la fin. Référence v1.56.0 appariée : 12,3 ms / 20,4 ms sur 4 passes (11,4 à 14,9 ms). Aucun chemin de rendu ajouté en 6-06 ; l’écart de médiane reste dans la plage des passes v1.56.',
  captures:
    'v157-a : 3-04 SOUFFLET 03 (LA FOURNAISE), LE TAMBOUR de face, robot voxel ambre, deux anneaux jaune vif au sol (l’un autour de ses pieds, l’autre plus grand autour de l’emplacement du joueur), salle rouge sombre à veines rouge-orange, sol de braises, arme au premier plan à droite, ni HUD ni texte. v157-b : 3-04, LE TAMBOUR vu de près à gauche, au fond la herse fermée (plaque d’acier sombre et rivetée, reflet clair au centre), anneau sombre au sol devant le joueur, sol de braises, arme au premier plan à droite, ni HUD ni texte. 1440×900 et version 720, WebP dans public/img/captures. Légendes écrites d’après l’image seule.',
  limites:
    'À juger en jeu manuel : équilibrage réel du TAMBOUR (cadence, portée, lisibilité), herse et récompense en 3-04, rotation des crânes et oscillation du lore sur plusieurs salles (vérifié par matrices sur 6-04 et le Prélude), coop à deux machines réelles (non testée, comme depuis la v1.33.1). Trame mesurée sur une seule passe, navigateur cloud (ANGLE Metal Apple M4).',
};

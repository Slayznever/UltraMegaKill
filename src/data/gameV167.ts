// VAGUE 72 — raccourci lisible de la v1.67 : deux nouvelles espèces LE PROJECTEUR (faisceau orange qui balaie la
// salle) et LE VITRAIL (bulle lavande qui absorbe les tirs légers autour de lui ou d'un allié), 34e disposition
// L'ARÊTE (arête centrale et quatre couverts), 19e gardien LE CARROUSEL (5-08 LES MARCHES D'OR, RONDE et COUPE),
// correction de texte de L'AURÉOLE (guide et bestiaire), captures réelles du build v1.67.0 et mesure 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (enemyRoster.ts, enemies.ts, level/level.ts, level/level.ts
// pour les zones forcées, bossData.ts, game.ts, version.ts). Les zones forcées V166_FORCED_* et V167_FORCED_* sont
// dans level/level.ts (levels.ts porte les noms des niveaux).

import { GAME_CAPTURES } from './gameCaptures';

export const V167_CAPTURE_IDS = ['v167-a', 'v167-b', 'v167-c'] as const;

export const V167_SHOTS = V167_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.67 introuvable : ${id}`);
  return capture;
});

/** Chiffres des deux espèces, lus dans enemyRoster.ts (fiches) et enemies.ts (constantes PROJ_*, VITRAIL_*). */
export const V167_SPECIES = {
  projecteur: {
    name: 'LE PROJECTEUR',
    type: 'projecteur',
    hp: 52,
    speed: 2.6,
    radius: 0.62,
    height: 2.12,
    headY: 1.84,
    headR: 0.34,
    color: '0xff7a3c',
    corpseColor: '0x5a2410',
    heal: 23,
    points: 525,
    ranged: 0,
    survivalWave: 12,
    since: '1-03',
    windup: 1.0,
    sweepT: 1.3,
    recover: 0.8,
    rechargeMin: 2.8,
    rechargeMax: 3.6,
    beamHalfLen: 11.0,
    beamHalfWidth: 0.85,
    sweepDeg: 100,
    damage: 6,
    levels: '1-03 LE CONVOYEUR (2), 2-05 ARCHIVES FROIDES (14), 3-03 LE CREUSET (22), 5-07 LE TRÔNE VIDE (46)',
  },
  vitrail: {
    name: 'LE VITRAIL',
    type: 'vitrail',
    hp: 46,
    speed: 2.9,
    radius: 0.6,
    height: 2.04,
    headY: 1.76,
    headR: 0.32,
    color: '0xc8a0ff',
    corpseColor: '0x40305c',
    heal: 21,
    points: 510,
    ranged: 0,
    survivalWave: 12,
    since: '1-08',
    windup: 0.9,
    bubbleRadius: 2.8,
    bubbleAbsorb: 30,
    bubbleT: 14.0,
    rechargeMin: 4.5,
    rechargeMax: 5.5,
    levels: '1-08 LE VENTRE (7), 2-03 COFFRE-FORT 02 (12), 3-07 LE MARTEAU (26), 6-08 LA DYNAMO (57)',
  },
} as const;

/** La 34e disposition de salle, lue dans level/level.ts (ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks). */
export const V167_LAYOUT = {
  id: 'arete',
  name: 'L’ARÊTE',
  order: 34,
  blocks: 5,
  height: '2,2 m',
  levels: '1-03 LE CONVOYEUR (2, LE PRÉLUDE) et 7-07 LE LABYRINTHE D’ÉTAIN (66, LA PORTE DE CUIVRE)',
} as const;

/** Le 19e gardien de salle, lu dans bossData.ts (ROOM_BOSSES) et enemies.ts (aiSalleCarrousel, CARROUSEL_*). */
export const V167_GUARDIAN = {
  id: 'carrousel',
  name: 'LE CARROUSEL',
  subtitle: 'Carrousel des marches d’or',
  chapter: 4,
  chapterName: 'LE PANTHÉON',
  level: 47,
  levelName: '5-08 LES MARCHES D’OR',
  hp: 300,
  attackType: 'zone',
  index: 19,
  coopCode: 19,
  reward: 'soin +40 PV',
  ringRadius: 1.9,
  lapT: 2.4,
  ringWindup: 1.0,
  ringDamage: 15,
  slamWindup: 0.85,
  slamRadius: 3.4,
  slamDamage: 13,
  recover: 1.4,
  rechargeMin: 1.6,
  rechargeMax: 2.2,
} as const;

export const V167_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE PROJECTEUR — 87e ESPÈCE (86 → 88), 52 PV, 2,6 m/s, TÉLÉGRAPHE 1,0 s, FAISCEAU ORANGE 0xff8a4a QUI BALAIE 100° SUR 1,3 s : FORCÉ EN 1-03, 2-05, 3-03 ET 5-07, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 87e entrée, type « projecteur », nom LE PROJECTEUR, rôle « Faisceau balayant : un trait au sol qui balaie la salle », 52 PV, 2,6 m/s, rayon 0,62, hauteur 2,12, headY 1,84, headR 0,34, couleur 0xff7a3c, cadavre 0x5a2410, soin 23, 525 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-03 LE CONVOYEUR, nouveau venu, vague « v1.67 ». Aucune espèce existante ne fait un faisceau en ligne : le PHARE tire un rayon fixe droit devant lui depuis son corps (2,2 s, trois fois 6 dégâts si le joueur reste dessus) et s’arrête au mur ou dès qu’il ne voit plus le joueur ; LE PROJECTEUR, lui, allume un trait à deux bouts de 11 m de chaque côté de lui et le fait pivoter de 100° dans la salle, un seul coup de 6 dégâts au passage. Modèle voxel (engine/enemyModels.ts, PROJECTEUR) : trépied et mât sombres, fût de rouille, collier orange, grosse tête de projecteur à lentille claire, deux feux orange sur les flancs et deux pointes claires sur le dessus ; halo FAMILY_GLOW.projecteur (2,6 ; 1,4 ; 0,5) dans enemies.ts ; sprite et lueur 0x3a1e0a dans enemySprites.ts. Placement en dur : V167_FORCED_PROJECTEUR = { 2, 14, 22, 46 } = 1-03 LE CONVOYEUR (LE PRÉLUDE), 2-05 ARCHIVES FROIDES (LE COFFRE), 3-03 LE CREUSET (LA FOURNAISE), 5-07 LE TRÔNE VIDE (LE PANTHÉON), quatre chapitres différents, hors chapitres 4 et 7 ; un emplacement imposé de plus par niveau (même effectif), à (p.x + 8,9 ; −5,5), sans effacer les placements v1.46 à v1.66 (tous à |dx| ≤ 9,0 ; le filtre de prise du nouvel emplacement teste |dx| ≤ 9,1) ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : survivalPool() pousse « projecteur » et « vitrail » dès la vague 12 ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16.',
  },
  {
    num: '02',
    title: 'LE PROJECTEUR : TÉLÉGRAPHE 1,0 s DE SIX CERCLES ORANGE 0xff8a4a LE LONG DU TRAIT VERROUILLÉ (11 m DE CHAQUE CÔTÉ), PUIS BALAYAGE DE 100° EN 1,3 s, 6 DÉGÂTS NON PARABLES AU PASSAGE (0,85 m DU TRAIT, MOINS DE 0,85 m AU-DESSUS DU SOL DU PROJECTEUR), LES MURS ARRÊTENT LE TRAIT ; RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s',
    text: 'enemies.ts : constantes PROJ_LEN = 11,0 m, PROJ_HALF = 0,85 m, PROJ_SWEEP = 1,75 rad (100°), PROJ_SWEEP_T = 1,3 s, PROJ_WINDUP = 1,0 s, PROJ_DMG = 6 ; aiProjecteur. Déplacement : il garde 9 à 14 m à vue à 2,6 m/s (approche au-delà de 14 m, recule sous 9 m à ×0,6, orbite à ×0,4 entre les deux). Attaque armée quand attackCd ≤ 0, joueur entre 5 et 14 m et à vue (canSee) : il s’arrête et verrouille l’axe (volley = direction vers le joueur, yaw dessus). Armement 1,0 s : le télégraphe est constitué de six cercles orange 0xff8a4a à liseré sombre (6e champ tg = 1) de 1,1 m posés le long d’un trait de 11 m de chaque côté de lui (centres à ±3, ±6,5 et ±10 m de son axe ; un cercle dont le sol est hors salle est omis) ; parryWindow faux. Puis état attack 1,3 s : le trait s’allume (fx.tracer orange 0xff8a4a et cœur pâle 0xffe0b0), part de pos.y + 0,55 (mi-hauteur, pas la tête : headY 1,84) et pivote autour de lui de 100° (1,75 rad, soit 100,27°) du côté de son orbite (orbitDir) ; les murs coupent chaque moitié du trait (world.raycast, portée 11 m). Un seul coup par balayage (dashCombo) : si le joueur vivant est à 0,85 m ou moins du segment (côté perpendiculaire), dans la longueur non coupée par les murs, et à moins de 0,85 m au-dessus du sol du projecteur (this.player.pos.y − enemy.pos.y < 0,85, écart non absolu, sans borne basse) : 6 dégâts non parables (damagePlayer), étincelles 0xffb070, son de parade. Télégraphe pendant le balayage : trois cercles 0xffb070 à ±8 m et au centre, le long du trait qui tourne. État recover 0,8 s (immobile), recharge rand(2,8 ; 3,6) s. Contre : sortir de l’axe pendant les 1,0 s d’armement, passer derrière un mur ou monter sur un couvert de 0,95 m (le trait ne touche pas au-dessus de 0,85 m du sol).',
  },
  {
    num: '03',
    title: 'LE VITRAIL — 88e ESPÈCE (87 → 88), 46 PV, 2,9 m/s, TÉLÉGRAPHE 0,9 s, BULLE LAVANDE 0xc8a0ff DE 2,8 m AUTOUR DE LUI OU DE L’ALLIÉ LE PLUS PROCHE : FORCÉ EN 1-08, 2-03, 3-07 ET 6-08, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 88e entrée, type « vitrail », nom LE VITRAIL, rôle « Bulle de protection : absorbe les tirs légers autour d’elle ou d’un allié », 46 PV, 2,9 m/s, rayon 0,60, hauteur 2,04, headY 1,76, headR 0,32, couleur 0xc8a0ff, cadavre 0x40305c, soin 21, 510 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-08 LE VENTRE, nouveau venu, vague « v1.67 ». Aucune espèce existante ne donne de protection : les autres télégraphient des zones, se déplacent ou invoquent, mais aucune ne pose une bulle autour d’un allié ni n’absorbe des tirs à sa place. Modèle voxel (engine/enemyModels.ts, VITRAIL) : robe violette, vitrail clair au torse, bras levés portant un dais de vitrail lumineux au-dessus de la tête, montants lavande et pointes claires sur les côtés ; halo FAMILY_GLOW.vitrail (1,6 ; 1,4 ; 2,6) dans enemies.ts ; sprite et lueur 0x2a2046 dans enemySprites.ts. Placement en dur : V167_FORCED_VITRAIL = { 7, 12, 26, 57 } = 1-08 LE VENTRE (LE PRÉLUDE), 2-03 COFFRE-FORT 02 (LE COFFRE), 3-07 LE MARTEAU (LA FOURNAISE), 6-08 LA DYNAMO (LA MACHINE-MONDE), quatre chapitres différents, hors chapitres 4 et 7 ; un emplacement imposé de plus par niveau (même effectif), à (p.x − 8,9 ; −5,5), sans effacer les placements v1.46 à v1.66 ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée.',
  },
  {
    num: '04',
    title: 'LE VITRAIL : LA BULLE (RAYON 2,8 m, 30 POINTS D’ABSORPTION, 14,0 s) ABSORBE LES TIRS LÉGERS (REVOLVER, SHOTGUN, NAIL, SCIE, FEU, PIÈCE, CUIVRE) ; UN COUP LOURD (RAIL, MÊLÉE, EXPLOSION, ROQUETTE, ENVIRONNEMENT, RENVOI, ARC, FOUET) LA PERCE ET PASSE ; RECHARGE 4,5 À 5,5 s, IL NE FRAPPE PAS',
    text: 'enemies.ts : constantes VITRAIL_R = 2,8 m, VITRAIL_HP = 30, VITRAIL_T = 14,0 s, VITRAIL_WINDUP = 0,9 s, VITRAIL_CD_MIN = 4,5 s, VITRAIL_CD_MAX = 5,5 s ; aiVitrail, vitrailCentre, bubbleAbsorb, updateBubbles. Déplacement : il garde 9 à 13 m à vue à 2,9 m/s (approche au-delà de 13 m, recule sous 9 m à ×0,6, orbite à ×0,4 entre les deux). Toutes les 4,5 à 5,5 s (attackCd), il s’arrête et télégraphie 0,9 s (parryWindow faux) un cercle lavande 0xc8a0ff à liseré sombre (6e champ tg = 1) qui grandit de 1,2 à 2,8 m (bubbleAim = id de l’allié vivant le plus proche dans 8 m, hors gardiens, boss, sentinelles et cible ; 0 = lui-même). À la fin des 0,9 s, la bulle se referme sur le porteur : bubbleHp = 30, bubbleT = 14,0 s. En jeu, la bulle est une sphère lavande translucide de 2,8 m (updateBubbles, InstancedMesh 0xc8a0ff, opacité 0,16, additive), centrée sur le porteur, et un anneau 0xc8a0ff de 2,8 m reste au sol ; en coop, l’invité reçoit bubbleHp (champ bh) et le porteur (champ ba). Défense : chaque dégât reçu par le porteur passe par bubbleAbsorb (appelé dans Enemy.takeDamage). Tir léger : la bulle absorbe jusqu’à 30 dégâts (bubbleHp diminue, le porteur ne perd rien) ; si un tir léger dépasse les points restants, la bulle éclate et l’excédent passe au porteur (bubbleAbsorb renvoie le reliquat) ; quand bubbleHp tombe à 0, la bulle éclate (anneau 2,8 m, étincelles, son coinBounce, recharge rand(4,5 ; 5,5) s). Coup lourd (source rail, rocket, explosion, melee, environment, reflect, arc ou whiplash) : la bulle éclate aussitôt et les dégâts passent au porteur. Quand la bulle est sur un allié, le VITRAIL lui-même n’est pas protégé ; sans allié dans 8 m, il se protège lui-même. La pose est suivie de 0,3 s d’état attack. À la fin des 14,0 s, la bulle se dissipe et le VITRAIL attend sa recharge (4,5 à 5,5 s). Il ne frappe jamais. Contre : une pierre de rail, une roquette ou un coup de mêlée perce la bulle ; sinon 30 points de tirs légers l’épuisent.',
  },
  {
    num: '05',
    title: 'L’ARÊTE — 34e DISPOSITION DE SALLE (33 → 34), UNE ARÊTE SOLIDE DE 2,2 m ET QUATRE COUVERTS BAS DE 0,95 m : CINQ BLOCS SUR 1-03 LE CONVOYEUR ET 7-07 LE LABYRINTHE D’ÉTAIN',
    text: 'level/level.ts : RoomLayout reçoit « arete », ROOM_LAYOUT_NAMES.arete = « L’ARÊTE » (34e), FORCED_LAYOUT = { 2: « arete », 66: « arete » } = 1-03 LE CONVOYEUR (LE PRÉLUDE) et 7-07 LE LABYRINTHE D’ÉTAIN (LA PORTE DE CUIVRE), deux niveaux sans gardien de salle et sans disposition imposée jusque-là ; la 6-06 LE CARILLON (55) garde son décor et son tirage. Cinq blocs, tous solides (layoutBlocks → this.solid → world.addBox, matière acier, aucun collide = false dans dressV167Layout) : une arête longitudinale au centre de la salle, 0,8 m d’épaisseur, 2,2 m de haut, 0,32 l de long, à z = −0,58 l ; quatre couverts bas de 1,7 m de côté sur 0,95 m de haut, un de chaque côté de l’arête à x ± 2,8 m, à z = −0,40 l et −0,72 l (soit x de ±1,95 à ±3,65 m ; 1,55 m entre l’arête et chaque couvert ; 3,5 m entre le couvert avant et le couvert arrière). En 1-03 (x = 312, w = 10, l = 28) : arête 0,8 × 2,2 × 8,96 m, x 311,6..312,4, z −20,72..−11,76 ; couverts 1,7 × 0,95 × 1,7 m à x 308,35..310,05 et 313,95..315,65, z −12,05..−10,35 et −21,01..−19,31. En 7-07 (x = 5544, w = 11, l = 28) : mêmes cotes, x 5543,6..5544,4, z −20,72..−11,76, couverts à x 5540,35..5542,05 et 5545,95..5547,65, mêmes z. Relief utile : l’arête coupe la salle en deux couloirs de 1,55 m le long des couverts et la ligne de tir droite dans l’axe ; les quatre couverts offrent des appuis bas (on passe par-dessus au saut ou au dash, le faisceau du PROJECTEUR passe au-dessus à 0,85 m du sol). Le sas d’entrée (z de 0 à −7 m) et les deux flancs (|dx| > 3,65 m) restent libres. Décor associé dressV167Layout (sans collision) : couronnement d’acier de l’arête, liserés et halos ambre 0xffb050 aux deux bouts, barres pâles 0xfff0d8, faisceaux verticaux, barres et halos ambre sur les quatre couverts, arche au-dessus de l’arête, brume basse ambre, deux lampes à arc ; matériaux et kits existants, aucun shader neuf. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 34 dispositions, L’ARÊTE → 1-03, 7-07 ; GAME_LAYOUT_COUNT = 34.',
  },
  {
    num: '06',
    title: 'LE CARROUSEL — 19e GARDIEN DE SALLE (18 → 19), 300 PV, 5-08 LES MARCHES D’OR (LE PANTHÉON, CHAPITRE 5) : RONDE SUR LE POURTOUR DE L’ARÈNE (15 DÉGÂTS) ET COUPE AU CONTACT (13 DÉGÂTS), HERSE, SOIN +40 PV, MUSÉE 19/19, COOP CODE 19',
    text: 'bossData.ts : 19e entrée ROOM_BOSSES, id « carrousel », nom LE CARROUSEL, sous-titre « Carrousel des marches d’or », chapitre 4 = LE PANTHÉON (5e chapitre), niveau 47 = 5-08 LES MARCHES D’OR, 300 PV (dans la plage 190–330 des 18 précédents), type zone, récompense soin +40 PV. enemies.ts : variante « carrousel » (RoomBossVariant, ROOM_BOSS_NAMES, code coop 19 dans roomBossVariantCode / roomBossVariantFromCode), teintes salle (1,9 ; 0,75 ; 1,45) et lueur (2,4 ; 0,9 ; 1,8), aiSalleCarrousel, salleEllipse. Mécanique de salle propre (ni BRASIER, ni FOURCHEUR, ni les 16 autres) : l’arène est mesurée depuis le point d’apparition du gardien (murs par pas de 0,5 m ; l’avant est borné à spawn.z + 0,8 m, l’arrière au mur du fond moins 0,6 m, marges 1,9 m sur les côtés et 1,6 m au fond) : ellipse (cx ; cz), demi-axes hx = min(murs gauche, droit) − 1,9 m (7,6 m en 5-08), hz = max(2,0 ; (avant − arrière) / 2 − 1,6 m) (2,0 m en 5-08 ; ellipse mesurée en 5-08 : centre (4320 ; −7,48), hx 7,6, hz 2,0). RONDE (constantes CARROUSEL_RING = 1,9 m, CARROUSEL_LAP_T = 2,4 s, CARROUSEL_WINDUP = 1,0 s, CARROUSEL_DMG = 15) : armement 1,0 s immobile, six cercles rose 0xff8ad0 à liseré sombre (6e champ tg = 1) de 1,9 m répartis sur l’ellipse (un tous les 60°) ; puis une meule fait un tour complet du pourtour en 2,4 s (cercle 0xffb0e0 au sol, anneau et vapeur 14 fois par seconde) : 15 dégâts non parables si le joueur est à 1,9 m ou moins d’elle (|Δy| < 2,4 m), un seul coup par RONDE ; le centre de l’ellipse est à 2,0 m du passage (donc hors des 1,9 m) et reste sûr. COUPE (CARROUSEL_SLAM_R = 3,4 m, CARROUSEL_SLAM_DMG = 13, CARROUSEL_SLAM_WINDUP = 0,85 s) : cercle rose 0xff8ad0 à liseré sombre sous le gardien qui grandit de 1,6 à 3,4 m pendant 0,85 s ; 13 dégâts non parables et secousse à 3,4 m ou moins. Récupération 1,4 s (anneau doré 0xffe08a de 1,5 à 2,5 m au sol, sans bonus de dégâts : le CARROUSEL ne figure pas dans la liste ×1,5 de takeDamage), recharge rand(1,6 ; 2,2) s, tirage 65 % RONDE / 35 % COUPE ; après COUPE, l’état attack dure 0,45 s avant cette récupération. Déplacement : garde 8 à 13 m (approche au-delà de 13 m, recule sous 8 m à ×0,8, orbite à ×0,3) à 0,55 × la vitesse de salle. Même gabarit que les 18 gardiens : herse à zDoor = −0,34 l (setRoomDoorClosed), soin +40 PV, fiche du musée, entrée au décompte (19/19), télégraphes coop des deux côtés (l’hôte dessine par groundRings via updateSalleWarnings, l’invité reçoit tg et la variante 19), garde un anneau doré en récupération sans bonus de dégâts.',
  },
  {
    num: '07',
    title: 'CORRECTION DE TEXTE DE L’AURÉOLE (GUIDE ET BESTIAIRE) ; AUCUN CHIFFRE EXISTANT TOUCHÉ ; COMPTEURS RELUS : 88 ESPÈCES, 34 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 8 DANGERS, 89 BOSS, MUSÉE 19/19, VERSION 1.67.0',
    text: 'enemyRoster.ts, fiche de L’AURÉOLE : la ligne de comportement dit maintenant que la garde est de 7 à 12 m à vue, que L’ARMEMENT SE FAIT DE 5 À 14 m ET À VUE, et que le télégraphe s’ouvre de 1,2 à 1,8 m (rayon intérieur) et de 2,8 à 4,2 m (rayon extérieur) pendant les 1,0 s ; même règle dans le guide (section #v166, bloc #design-v166). Les zones forcées de L’AURÉOLE et du DEVIN sont dans level/level.ts (V166_FORCED_AUREOLE, V166_FORCED_DEVIN), pas dans levels.ts (qui porte les noms des niveaux) : la note de gameV166.ts est corrigée. AUCUN PV, DÉGÂT, VITESSE, RAYON, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT MODIFIÉ : les 86 espèces de la v1.66, les 18 gardiens de salle, les 8 dangers de salle, les 70 boss de niveau, les 33 dispositions existantes, les armes, la Survie (hors ajout des deux nouvelles espèces à partir de la vague 12), la COOP UMK-XXXX (v1.33.1) et les ambiances restent ceux de la v1.66.0. Seuls ajouts : LE PROJECTEUR (52 PV, 2,6 m/s, 525 points, soin 23, télégraphe 1,0 s, balayage 100° sur 1,3 s, 6 dégâts, recharge 2,8 à 3,6 s), LE VITRAIL (46 PV, 2,9 m/s, 510 points, soin 21, télégraphe 0,9 s, bulle 2,8 m / 30 points / 14,0 s, recharge 4,5 à 5,5 s), L’ARÊTE (5 blocs, 2 niveaux), LE CARROUSEL (300 PV, 5-08, 2 attaques : 15 et 13 dégâts), 8 emplacements imposés (4 + 4), 2 entrées de pool de Survie à partir de la vague 12 et 2 plafonds (1 jusqu’à la vague 15, 2 dès la vague 16). Compteurs : espèces 88 (ENEMY_ROSTER_STATS.total = 88, nouveaux venus 78), dispositions 34 (GAME_LAYOUT_COUNT = 34), niveaux 70, boss de niveau 70, gardiens de salle 19, dangers de salle 8, boss au total 89 (70 + 19 ; calcul du guide ROOM_BOSS_STATS.totalBosses = 70 + ROOM_BOSSES.length, game-src n’a pas ce symbole), crânes d’or 57, ambiances 10, chapitres 7, musée 19/19. GAME_VERSION = 1.67.0, GAME_UPDATED = 2026-12-28 (version.ts). Les textes du guide qui disent « 86 espèces » (boss de salle, sentinelles) passent à 88 ; le bestiaire du musée lit ENEMY_ROSTER et affiche les deux nouvelles espèces comme les autres. L’équilibrage des deux espèces, de L’ARÊTE et du CARROUSEL est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (une passe, même protocole que la v1.66) : non-régression du contenu, pas un gain.
export const V167_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '6,0 ms',
  p95: '8,7 ms de p95',
  calls: '248 appels',
  tris: '99 194 triangles, 53 programmes, 8 lumières',
  before:
    'v1.66.0, 1 passe retenue : 10,2 ms / 13,6 ms (230 appels, 97 450 triangles, 34 programmes, 8 lumières ; update 2,5 ms, scène 6,9 ms, rendu 7,7 ms)',
  after:
    'v1.67.0, 1 passe : 6,0 ms / 8,7 ms (248 appels, 99 194 triangles, 53 programmes, 8 lumières, ombres actives ; update 2,1 ms, scène 3,8 ms, rendu 3,9 ms, bloom 0,1 ms, composition 0 ms, fxaa 0 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; onglet du jeu rechargé, g.applyQuality(« high »), g.begin(55), départ (4824 ; 9), 140 pas vers −z (touche W, joueur à (4823,29 ; −12,36)) puis 100 pas sur place, 12 vivants au départ et 11 à la fin ; une seule passe. Médiane 6,0 ms et p95 8,7 ms, sous le budget de 13 ms. Face à la v1.66 (10,2 / 13,6 ms), ce n’est PAS un gain revendiqué : la 6-06 LE CARILLON n’est pas touchée par la v1.67 (aucun emplacement imposé, aucune disposition neuve — L’ARÊTE est en 1-03 et 7-07 —, pools et rendu inchangés) et ces passes uniques non appariées sur navigateur cloud partagé ne sont pas comparables ; la condition posée (ne pas dépasser 10,2 ms de médiane + 1 ms) est tenue (6,0 ms).',
} as const;

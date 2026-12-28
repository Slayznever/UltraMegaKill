// VAGUE 75 — raccourci lisible de la v1.70 : 20e gardien de salle L’ÉQUERRE (6-02 LES GRANDS ROUAGES, 305 PV, AXE et
// DIAGONALE : deux bandes perpendiculaires de 2,2 m centrées sur le joueur verrouillé), 93e espèce LA GLU (flaque qui
// ralentit le joueur de moitié, sans dégât), 37e disposition LE CLOÎTRE (neuf blocs, 1-09 ASCENSEUR ZÉRO et 6-09 LE VERROU),
// audit des apparitions forcées v1.66–v1.70 (LE DEVIN de 3-08 SCORIES déplacé), captures réelles du build v1.70.0 et
// mesure de trame 6-02 LES GRANDS ROUAGES.
// Noms et chiffres relus dans game-src/src/game (bossData.ts, enemyRoster.ts, enemies/enemies.ts, engine/enemyModels.ts,
// engine/enemySprites.ts, level/level.ts, game.ts, version.ts). Les zones forcées V170_FORCED_GLU sont dans level/level.ts,
// le déplacement de LE DEVIN (niveau 27) aussi.

import { GAME_CAPTURES } from './gameCaptures';

export const V170_CAPTURE_IDS = ['v170-a', 'v170-b', 'v170-c'] as const;

export const V170_SHOTS = V170_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.70 introuvable : ${id}`);
  return capture;
});

/** Le 20e gardien de salle, lu dans bossData.ts (ROOM_BOSSES) et enemies.ts (aiSalleEquerre, constantes EQUERRE_*). */
export const V170_BOSS = {
  name: 'L’ÉQUERRE',
  id: 'equerre',
  subtitle: 'Mesure des grands rouages',
  level: 51,
  code: '6-02',
  levelName: 'LES GRANDS ROUAGES',
  chapter: 5,
  chapterName: 'LA MACHINE-MONDE',
  hp: 305,
  attackType: 'zone',
  basePoints: 1500,
  reward: 'soin +40 PV',
  coopCode: 20,
  color: 'teinte du corps (1.35, 1.85, 0.7), halo (1.7, 2.4, 0.85)',
  telegraphColor: '0x9cff5a',
  half: 1.1,
  band: 2.2,
  len: 13,
  reach: 26,
  step: 2.6,
  windupAxe: 1.0,
  windupDiag: 0.9,
  damage: 13,
  strike: 0.45,
  recover: 1.4,
  recoverMul: 1.5,
  rechargeMin: 1.4,
  rechargeMax: 1.9,
} as const;

/** La 93e espèce, lue dans enemyRoster.ts (fiche) et enemies.ts (constantes GLU_*). */
export const V170_SPECIES = {
  glu: {
    name: 'LA GLU',
    type: 'glu',
    hp: 44,
    speed: 3.4,
    radius: 0.6,
    height: 1.72,
    headY: 1.48,
    headR: 0.32,
    color: '0xd8e24a',
    corpseColor: '0x4a4a1c',
    heal: 21,
    points: 520,
    ranged: 0,
    survivalWave: 12,
    fromChapter: 1,
    since: '2-06',
    windup: 0.85,
    circleR0: 0.8,
    circleR: 1.9,
    telegraphColor: '0xe2f05a',
    puddleT: 3.5,
    slowMul: 0.5,
    strikeT: 0.4,
    recover: 0.7,
    rechargeMin: 2.4,
    rechargeMax: 3.2,
    levels: '2-06 LE PÉAGE (15), 3-05 LA COULÉE (24), 6-08 LA DYNAMO (57), 7-05 LA SALLE DES SERRURES (64)',
  },
} as const;

/** La 37e disposition de salle, lue dans level/level.ts (ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV170Layout). */
export const V170_LAYOUT = {
  id: 'cloitre',
  name: 'LE CLOÎTRE',
  order: 37,
  blocks: 9,
  height: '0,95 m',
  center: 'z = −0,56 l',
  side: 7.2,
  wall: 0.8,
  door: 2.4,
  plinth: 1.6,
  levels: '1-09 ASCENSEUR ZÉRO (8, x 744, l 30) et 6-09 LE VERROU (58, x 5040, l 30), cz = −16,8',
} as const;

export const V170_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'L’ÉQUERRE — 20e GARDIEN DE SALLE (19 → 20), 305 PV, 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE) : DEUX BANDES PERPENDICULAIRES DE 2,2 m DE LARGE, AXE (1,0 s) PUIS DIAGONALE (0,9 s), 13 DÉGÂTS, RÉCUPÉRATION 1,4 s (DÉGÂTS ×1,5), RECHARGE 1,4 À 1,9 s, SOIN +40 PV, 1 500 POINTS',
    text: 'bossData.ts : 20e entrée ROOM_BOSSES, id « equerre », nom L’ÉQUERRE, sous-titre « Mesure des grands rouages », chapitre 5 = LA MACHINE-MONDE (indice 5), niveau 51 = 6-02 LES GRANDS ROUAGES (x 4536, w 12, l 32, h 8, herse à zDoor = −10,88), 305 PV, type d’attaque « zone » (attackTypes [« zone »]), récompense « soin » (+40 PV), 1 500 points (CFG.salle ; awardPoints garde max(500, points) ; en jeu, 3 000 points crédités avec le multiplicateur de score du moment). C’est le premier gardien de 6-02 et le quatrième de LA MACHINE-MONDE avec LE RÉGULATEUR (6-03), LA FORGE (6-07) et LE CONTREPOIDS (6-09) ; aucun niveau à gardien existant n’est modifié. enemies.ts : RoomBossVariant reçoit « equerre », ROOM_BOSS_NAMES.equerre = « ÉQUERRE », code de variante coop 20, teinte du corps (1,35 ; 1,85 ; 0,7) et halo (1,7 ; 2,4 ; 0,85) dans les tables de salle, télégraphe vert lime 0x9cff5a. La salle 6-02 garde sa géométrie de collision (mêmes blocs, même herse, mêmes apparitions ; LE BÛCHER et L’AURÉOLE y restent forcés). Vérifié en jeu (script sur le build v1.70.0, onglet 1440×900, g.update(1/60)) : le joueur franchit le seuil (z ≤ zDoor + 2 = −8,88), la herse se ferme à −10,88, L’ÉQUERRE surgit à (4536 ; −5,88) = (x ; zDoor + 5) avec 305 PV, roomBoss passe à « fighting », index 19.',
  },
  {
    num: '02',
    title: 'L’ÉQUERRE : AXE ET DIAGONALE — LES DEUX BANDES SONT CENTRÉES SUR TA POSITION VERROUILLÉE AU DÉBUT DE L’ARMEMENT (0° ET 90° POUR AXE, 45° ET 135° POUR DIAGONALE), 26 m AU PLUS ; CERCLES 0x9cff5a DE 1,1 m TOUS LES 2,6 m ; UN PAS DE BIAIS ÉVITE AXE, UN PAS LE LONG D’UN MUR ÉVITE DIAGONALE ; IL S’OUVRE 1,4 s APRÈS SA FRAPPE (DÉGÂTS ×1,5)',
    text: 'enemies.ts : constantes EQUERRE_HALF = 1,1 m (demi-largeur), EQUERRE_LEN = 13 (demi-longueur, 26 m au plus), EQUERRE_WINDUP_AXE = 1,0 s, EQUERRE_WINDUP_DIAG = 0,9 s, EQUERRE_DMG = 13, EQUERRE_STEP = 2,6 m, EQUERRE_RECOVER = 1,4 s ; aiSalleEquerre. Déplacement : il te fait face et garde 8 à 13 m (il avance au-delà de 13 m, recule sous 8 m, sinon il tourne). Attaque armée quand attackCd ≤ 0 et que le joueur est à moins de 26 m (dist < 26), sans test de vue : il s’arrête, verrouille lockX / lockZ sur ta position du moment et arme 1,0 s (AXE, nextAtk 0) ou 0,9 s (DIAGONALE, nextAtk 1) ; il alterne strictement AXE → DIAGONALE → AXE… (nextAtk bascule à la sortie de la récupération). À la fin de l’armement : pour chaque bande (deux directions perpendiculaires, base 0 pour AXE, π/4 pour DIAGONALE, seconde bande à +π/2), 13 dégâts non parables (EQUERRE_DMG) si le joueur est vivant, à moins de 2,6 m en hauteur du gardien, avec |along| ≤ 13 m et |side| ≤ 1,1 m — donc dans l’une des deux bandes de 2,2 m de large ; sinon rien. Frappe 0,45 s, puis récupération 1,4 s : pendant la récupération, takeDamage multiplie par 1,5 les dégâts que tu lui infliges (un tir de revolver PIERCER de 5 passe à 7,5), et un anneau doré 0xffe08a grandit de 1,5 à 2,5 m autour de lui au sol ; recharge 1,4 à 1,9 s (tirée au hasard). Télégraphe : groundRings rend des cercles 0x9cff5a de rayon 1,1 m (EQUERRE_HALF) tous les 2,6 m (k de −4 à 4 sur chaque bande, 18 au plus), centrés sur le point verrouillé, écartés au-delà de la herse (pz < spawnPoint.z − 5 + 0,55, soit −11,43 en 6-02), hors du sol (pz > −0,4) et dans un solide (pointSolid à 0,15 m) ; à la frappe, les anneaux d’impact suivent les mêmes points (sol à moins de 3 m sous le gardien seulement). Vérifié en jeu (6-02) : à 4,5 m du gardien, un pas de biais (+2,2 m ; +2,2 m) pendant l’armement d’AXE : 0 dégât ; un pas de +2,2 m en x seulement pendant l’armement de DIAGONALE : 0 dégât ; immobile : 13 dégâts à AXE (100 → 87 PV) et 13 dégâts à DIAGONALE ; armements mesurés 60 pas (1,0 s) et 54 pas (0,9 s), 13 anneaux visibles au télégraphe d’AXE (deux axes) et 10 à celui de DIAGONALE (deux diagonales), rayon 1,1 m, couleur 0x9cff5a ; tir de revolver en récupération : 7,5 dégâts contre 5 en phase normale ; tué au REVOLVER — PIERCER en 849 pas (dégâts du gardien neutralisés par le script pendant la phase de mise à mort), herse rouverte, roomBoss « done », musée : index 19 marqué vaincu. Contre : bouge pendant l’armement, pas après ; la récupération de 1,4 s est la fenêtre pour tirer.',
  },
  {
    num: '03',
    title: 'LA GLU — 93e ESPÈCE (92 → 93), 44 PV, 3,4 m/s, TÉLÉGRAPHE 0,85 s D’UN CERCLE 0xe2f05a QUI GRANDIT DE 0,8 À 1,9 m VERROUILLÉ SUR TA POSITION, PUIS FLAQUE DE 1,9 m PENDANT 3,5 s SANS DÉGÂT : DEDANS, TU AVANCES À MOITIÉ VITESSE ; FORCÉE EN 2-06, 3-05, 6-08 ET 7-05, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 93e entrée, type « glu », nom LA GLU, rôle « Flaque de colle : un cercle au sol qui ralentit tes pas de moitié pendant le combat de salle », 44 PV, 3,4 m/s, rayon 0,60, hauteur 1,72, headY 1,48, headR 0,32, couleur 0xd8e24a, cadavre 0x4a4a1c, soin 21, 520 points, portée 0, Survie vague 12, chapitre 1 = LE COFFRE (indice 1, fromChapter 1), depuis 2-06 LE PÉAGE, nouveau venu, vague « v1.70 ». Elle complète L’ÉQUERRE sans le doubler : elle ne blesse jamais, elle ralentit. Modèle voxel (engine/enemyModels.ts, GLU) : petite créature trapue à socle de glu olive 0x6e6e22 (1,02 × 0,2 × 0,94), deux pattes sombres 0x2e2e10 et deux pieds à semelle lumineuse (0xe2f05a à droite, 0xd8e24a à gauche) ; corps sombre 0x2e2e10 (0,98 × 0,72 × 0,86) à panneau jaune-vert 0xd8e24a, deux yeux carrés lumineux 0xe2f05a en façade, tête olive 0x6e6e22 (0,54 × 0,44 × 0,5) à dos sombre, deux petits yeux clairs 0xffffc8, masque sombre à trompe lumineuse 0xe2f05a, crête 0xd8e24a surmontée de deux plots lumineux (0xe2f05a puis 0xffffc8) ; halo FAMILY_GLOW.glu (2,2 ; 2,4 ; 0,8) dans enemies.ts ; sprite et lueur 0x30340e dans enemySprites.ts. Placement en dur : V170_FORCED_GLU = { 15, 24, 57, 64 } = 2-06 LE PÉAGE (LE COFFRE), 3-05 LA COULÉE (LA FOURNAISE), 6-08 LA DYNAMO (LA MACHINE-MONDE, chapitre du gardien), 7-05 LA SALLE DES SERRURES (LA PORTE DE CUIVRE), quatre chapitres différents dont celui de L’ÉQUERRE ; un emplacement imposé de plus par niveau (même effectif), à (p.x + 2,7 ; −8,5), posé en dernier après le bloc v1.69 (LA TRAPPE occupe +0,9 et LE TOURNIQUET −0,9), hors sas d’entrée et hors des blocs des salles, vérifié par shots/v170-plan.mjs ; aucune salle à gardien touchée, 6-06 LE CARILLON non touchée. Survie : survivalPool() pousse « glu » dès la vague 12 ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16.',
  },
  {
    num: '04',
    title: 'LA GLU : ELLE NE BLESSE PAS, ELLE COLLE — 0 DÉGÂT, VITESSE DU JOUEUR ×0,5 DANS LA FLAQUE (moveSpeedMul), FLAQUE DE 1,9 m PENDANT 3,5 s EFFACÉE À SA MORT ; FRAPPE 0,4 s, RÉCUPÉRATION 0,7 s, RECHARGE 2,4 À 3,2 s',
    text: 'enemies.ts : constantes GLU_R = 1,9 m, GLU_R0 = 0,8 m, GLU_WINDUP = 0,85 s, GLU_PUDDLE_T = 3,5 s, GLU_STRIKE = 0,4 s ; aiGlu, updateGlu, zoneFieldSlow (branche glu). Déplacement : elle te fait face et garde 8 à 13 m à 3,4 m/s (avance au-delà de 13 m, recule à ×0,6 sous 8 m, tourne à ×0,4 entre 8 et 13 m) ; sortie de terre 0,45 s ; recharge d’attaque initiale 1,4 à 2,2 s. Attaque armée quand attackCd ≤ 0, joueur entre 4 et 14 m et à vue : elle s’arrête, verrouille lockX / lockZ sur ta position du moment, parryWindow faux, et arme 0,85 s en dessinant un cercle 0xe2f05a à liseré sombre (6e champ tg = 1 dans groundRings) dont le rayon grandit de 0,8 à 1,9 m, sans change de couleur ; à la fin, elle pose une flaque de 1,9 m au point verrouillé (puddles : 7 nombres par flaque, 21 au plus ; durée 3,5 s) avec un anneau au sol et des étincelles 0xe2f05a : AUCUN DÉGÂT (damagePlayer n’est pas appelé). Le télégraphe de groundRings (champ tg = 1) est le cercle d’armement [lockX, sol + 0,1, lockZ, 0,8 → 1,9 m, 0xe2f05a] puis, pour chaque flaque, son disque de 1,9 m, 0xe2f05a et 0xfff8a0 dans ses 0,8 dernières secondes (6 cercles au plus par ennemi). Tant que tu te tiens dans une flaque (hypot ≤ 1,9 m), zoneFieldSlow rend 0,5 et le moveSpeedMul du joueur passe à ×0,5 ; à sa mort, la flaque ne s’applique plus. Frappe 0,4 s, récupération 0,7 s, recharge 2,4 à 3,2 s. Vérifié en jeu (7-05, LA GLU à (5402,70 ; −8,5), 44 PV) : cercle 0xe2f05a centré sur (5396,2 ; −8,5), rayon 1,02 à 0,17 s puis 1,66 à 0,67 s ; armement 51 pas = 0,85 s ; flaque posée rayon 1,9, 3,48 s restants, 0 dégât, 0 appel à damagePlayer ; zoneFieldSlow 0,5 dedans et 1 dehors, moveSpeedMul 0,5 dedans et 1 dehors ; marche de 15 pas : 1,013 m dans la flaque contre 1,928 m hors flaque ; flaque disparue au bout de 3,5 s ; tuée au REVOLVER — PIERCER en 129 pas (9 tirs de 5, 44 PV), +520 points, +1 au compteur de morts, retirée de la liste, zoneFieldSlow repasse à 1. Contre : sors du cercle pendant les 0,85 s d’armement (le verrou est posé au début), et ne traverse pas une flaque pour échapper à L’ÉQUERRE : contourne-la.',
  },
  {
    num: '05',
    title: 'LE CLOÎTRE — 37e DISPOSITION DE SALLE (36 → 37) : UNE ENCEINTE CARRÉE DE 7,2 m DE CÔTÉ (QUATRE MURS DE 0,8 m D’ÉPAISSEUR ET 0,95 m DE HAUT, CHACUN PERCÉ D’UNE PORTE DE 2,4 m EN SON MILIEU) ET UN SOCLE CENTRAL DE 1,6 m DE CÔTÉ — NEUF BLOCS SOLIDES, SUR 1-09 ASCENSEUR ZÉRO ET 6-09 LE VERROU',
    text: 'level/level.ts : RoomLayout reçoit « cloitre », ROOM_LAYOUT_NAMES.cloitre = « LE CLOÎTRE » (37e), FORCED_LAYOUT = { …, 8: « cloitre », 58: « cloitre » } = 1-09 ASCENSEUR ZÉRO (LE PRÉLUDE, x 744, w 10, l 30, h 8) et 6-09 LE VERROU (LA MACHINE-MONDE, x 5040, w 10, l 30, h 8), deux salles à gardien de salle dont l’arène (z de −10,2 à 0) reste libre, les neuf blocs étant derrière la herse ; la 6-06 LE CARILLON (55) garde son décor et son tirage. Neuf blocs solides (layoutBlocks → world.addBox, base y = 0), cz = −0,56 l = −16,8 m : quatre segments nord et sud (x ± 2,4 ; cz ∓ 3,6) de 2,4 × 0,95 × 0,8, quatre segments est et ouest (x ± 3,6 ; cz ± 2,4) de 0,8 × 0,95 × 2,4, et le socle central (x ; cz) de 1,6 × 0,95 × 1,6. En 1-09 : (741,6 ; −20,4), (746,4 ; −20,4), (741,6 ; −13,2), (746,4 ; −13,2), (740,4 ; −19,2), (740,4 ; −14,4), (747,6 ; −19,2), (747,6 ; −14,4) et socle (744 ; −16,8). En 6-09 : (5036,4 ; −20,4), (5041,6 ; −20,4), (5036,4 ; −13,2), (5041,6 ; −13,2), (5035,2 ; −19,2), (5035,2 ; −14,4), (5042,8 ; −19,2), (5042,8 ; −14,4) et socle (5040 ; −16,8) (relus dans src/data/gameLayouts.ts). Chaque mur laisse une porte de 2,4 m en son milieu, entre les deux segments (de x − 1,2 à x + 1,2 pour les murs nord et sud) ; l’enceinte extérieure va de z = −12,8 à −20,8 et de x − 4,0 à x + 4,0. Décor associé dressV170Layout (sans collision) : liseré 0xffd27a de 1,2 × 0,05 × 1,2 à 1,02 m au sommet du socle, halo pâle 0xfff0d8 (1,8) à 2,5 m au-dessus du socle, faisceau pâle (rayons 0,9 → 2,8), quatre halos 0xffd27a (1,3 ; 0,14) aux angles (x ± 3,6 ; 1,25 ; cz ± 3,6), arche de plafond en acier à 0xffd27a à cz (portée w − 0,2, hauteur min(2,0 ; 0,22 h)), brume basse ambre 0xffd27a (longueur 0,34 w, rayons 1,7 → 3,0, 0,10) et deux lampes à arc (0xffd27a à x − 3,2, 0xfff0d8 à x + 3,2, y h − 2,4, portées 38 et 36, 24, cadence 1,4 et 1,9) ; matériaux et kits existants, aucun shader neuf. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 37 dispositions, LE CLOÎTRE → 1-09, 6-09 ; GAME_LAYOUT_COUNT = 37.',
  },
  {
    num: '06',
    title: 'AUDIT DES APPARITIONS FORCÉES v1.66–v1.70 : 36 EMPLACEMENTS (9 ESPÈCES × 4) SUR 28 NIVEAUX RELUS EN JEU (world.boxes) — UN SEUL DANS UN MUR : LE DEVIN EN 3-08 SCORIES, DÉPLACÉ DE (p.x − 8,8 ; −5,5) À (p.x − 6,6 ; −5,5) ; LES QUATRE DE LA GLU SONT LIBRES',
    text: 'level/level.ts (generatedSpawns, V166_FORCED_DEVIN, V170_FORCED_GLU) ; audit par shots/v170-plan.mjs puis relu en jeu sur le build v1.70.0 (g.begin(niveau), world.boxes, pointSolid au rayon × 0,9, groundAt). 36 emplacements forcés : L’AURÉOLE (+8,8 ; −5,5) en 1-04, 3-02, 6-02 ; LE DEVIN (−8,8 ; −5,5) en 1-07, 2-02, 3-08, 5-06 ; LE PROJECTEUR (+8,9 ; −5,5) en 1-03, 2-05, 3-03, 5-07 ; LE VITRAIL (−8,9 ; −5,5) en 1-08, 2-03, 3-07, 6-08 ; LE BÛCHER (+9,0 ; −5,5) en 1-05, 2-04, 3-05, 6-02 ; LE DÉDOUBLÉ (−9,0 ; −5,5) en 1-02, 2-03, 3-07, 5-02 ; LA TRAPPE (+0,9 ; −8,5) en 2-05, 4-02, 5-04, 7-04 ; LE TOURNIQUET (−0,9 ; −8,5) en 1-04, 3-03, 4-06, 6-04 ; LA GLU (+2,7 ; −8,5) en 2-06, 3-05, 6-08, 7-05. Un seul tombait dans la géométrie de la salle : LE DEVIN en 3-08 SCORIES (niveau 27, x 1968), à (p.x − 8,8 ; −5,5) = (1959,2 ; −5,5), dans la galerie basse de la nef (bloc de dx −11,0 à −8,4, z −25,2 à −3,6, hauteur 0,85 m) ; il est posé à (p.x − 6,6 ; −5,5) = (1961,4 ; −5,5), libre (1,8 m de la galerie, 2,6 m du BOUTOIR à −4,0), vérifié en jeu (pointSolid faux, sol à 0). Aucun autre chiffre changé : x 1968, w 11, l 30, h 8 de la 3-08 et les trois autres DEVIN sont intacts. Les quatre emplacements de LA GLU sont libres et sur le sol (groundAt 0). Réserves signalées, NON modifiées (ce ne sont pas des murs : le sol est jouable et la consigne était de ne corriger que les positions fautives, sans toucher d’autre chiffre) : six emplacements forcés v1.66–v1.69 touchent ou recoupent un décor DESTRUCTIBLE (baril ou caisse) posé par le tirage de la salle — LE PROJECTEUR en 1-03 LE CONVOYEUR (niveau 2, x 320,9 ; −5,5) touche un baril (bord à x 320,45) ; LE VITRAIL en 2-03 COFFRE-FORT 02 (niveau 12, x 951,1 ; −5,5) touche un baril (bord 951,55) ; LE BÛCHER en 2-04 LE GRAND LIVRE (niveau 13, x 1041 ; −5,5) touche un baril (bord 1041,35 ; −5,61) ; LE PROJECTEUR en 2-05 ARCHIVES FROIDES (niveau 14, x 1112,9 ; −5,5) est dans l’emprise d’un baril (1112,35 à 1113,45 ; −6,28 à −5,18) ; LE VITRAIL et LE DÉDOUBLÉ en 3-07 LE MARTEAU (niveau 26, x 1887,1 et 1887,0 ; −5,5) sont dans l’emprise de caisses (1886,18 à 1887,02 ; −5,96 à −4,21). L’audit a aussi noté des paires serrées (deux emplacements forcés à 0,1–0,25 m l’un de l’autre : 6-02 L’AURÉOLE et LE BÛCHER, 2-03 LE VITRAIL et LE DÉDOUBLÉ), laissées telles quelles.',
  },
  {
    num: '07',
    title: 'AUCUN CHIFFRE EXISTANT TOUCHÉ ; COMPTEURS RELUS : 93 ESPÈCES (83 NOUVELLES), 37 DISPOSITIONS, 70 NIVEAUX, 20 GARDIENS, 8 DANGERS, 90 BOSS (70 + 20), 57 CRÂNES, MUSÉE 20/20, VERSION 1.70.0, COMMENTAIRE DE 5-09 CORRIGÉ',
    text: 'AUCUN PV, DÉGÂT, VITESSE, RAYON, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT MODIFIÉ : les 92 espèces de la v1.69, les 19 gardiens de salle de la v1.69, les 8 dangers de salle, les 70 boss de niveau, les 36 dispositions existantes, les armes, la Survie (hors ajout de LA GLU à partir de la vague 12) et les ambiances restent ceux de la v1.69.0. Seuls ajouts : L’ÉQUERRE (305 PV, 1 500 points, soin +40 PV, AXE 1,0 s / DIAGONALE 0,9 s, bandes de 2,2 m sur 26 m au plus, 13 dégâts, frappe 0,45 s, récupération 1,4 s à ×1,5, recharge 1,4 à 1,9 s, cercles 0x9cff5a de 1,1 m tous les 2,6 m), LA GLU (44 PV, 3,4 m/s, 520 points, soin 21, télégraphe 0,85 s, cercle 0xe2f05a de 0,8 → 1,9 m, flaque 1,9 m pendant 3,5 s, vitesse ×0,5 dedans, 0 dégât, frappe 0,4 s, récupération 0,7 s, recharge 2,4 à 3,2 s), LE CLOÎTRE (9 blocs, 2 niveaux), 4 emplacements imposés de plus (même effectif) et le déplacement de LE DEVIN en 3-08 (seule position corrigée), 1 entrée de pool de Survie à partir de la vague 12 et 1 plafond (1 jusqu’à la vague 15, 2 dès la vague 16). L’ÉQUERRE reste dans la plage des gardiens de salle existants (190 à 330 PV) ; LA GLU est dans la plage 40–60 PV et son télégraphe à 0,85 s est sous les 0,9 s des gardiens mais au-dessus des 0,5 s des dangers : c’est une espèce, pas un danger. Compteurs : espèces 93 (ENEMY_ROSTER_STATS.total = 93, nouveaux venus 83, v170 1), dispositions 37 (GAME_LAYOUT_COUNT = 37), niveaux 70, boss de niveau 70, gardiens de salle 20, dangers de salle 8, boss au total 90 (70 + 20 ; ROOM_BOSS_STATS.totalBosses), crânes d’or 57, ambiances 10, chapitres 7, musée 20/20 (ROOM_BOSS_STATS.museumTotal = ROOM_BOSSES.length = 20 ; le titre du musée en jeu compte désormais ROOM_BOSSES.length = 20 et la liste des codes est lue dans ROOM_BOSSES). GAME_VERSION = 1.70.0, GAME_UPDATED = 2026-12-28 (version.ts). Commentaire corrigé dans level/level.ts : la 5-09 parle de « trois arches de plafond » (le code en construit trois à −6,72, −15,12, −23,52 ; une phrase, aucun réglage). Les textes du guide qui disent « 92 espèces » (boss de salle, sentinelles) passent à 93 ; le filtre du bestiaire va jusqu’à v1.70.',
  },
  {
    num: '08',
    title: 'COOP : L’ÉQUERRE PORTE LE CODE DE VARIANTE 20 ; LES CERCLES DE LA GLU PASSENT PAR LE CHAMP tg COMME LE RESTE ; AUCUN NOUVEAU CHAMP RÉSEAU ; NON TESTÉ EN COOP À DEUX NAVIGATEURS',
    text: 'enemies.ts : la variante « equerre » est la 20e de la table de correspondance des codes coop (code 20 dans spawn « salle » côté hôte comme côté invité) ; ROOM_BOSS_NAMES.equerre = « ÉQUERRE ». groundRings rend, pour « glu », le cercle d’armement [lockX, sol + 0,1, lockZ, 0,8 + k × (1,9 − 0,8), 0xe2f05a, 1] avec k = min(1, stateTime / 0,85), puis le disque de chaque flaque [px, sol + 0,12, pz, 1,9, 0xfff8a0 si moins de 0,8 s restante sinon 0xe2f05a, 1] (6 cercles au plus, 6e champ tg = 1) ; « glu » figure dans speciesWarn. Aucun champ réseau nouveau : les cercles passent par le même instantané d’ennemis que le reste. VÉRIFIÉ PAR LECTURE DU CODE SEULEMENT : le coop à deux navigateurs n’a pas été rejoué.',
  },
];

// Mesure 6-02 LES GRANDS ROUAGES en HAUTE (protocole identique à la v1.69, salle et scène différentes) : voir gameV170Render.ts.
// Passe 1 : 10,3 / 13,2 ms. Passe 2 : 11,7 / 17,2 ms.
export const V170_PERF = {
  room: '6-02',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '10,3 ms (passe 1) ; 11,7 ms (passe 2)',
  p95: '13,2 ms de p95 (passe 1) ; 17,2 ms (passe 2)',
  calls: '260 appels (passe 1) ; 260 appels (passe 2)',
  tris: '100 804 triangles, 51 programmes, 8 lumières (passe 1) ; 100 804 triangles, 51 programmes, 8 lumières (passe 2)',
  before:
    'v1.69.0, 6-06 LE CARILLON (autre salle, deux passes) : 9,7 ms / 13,4 ms (247 appels, 99 168 triangles, 53 programmes, 8 lumières) puis 8,8 ms / 10,6 ms (245 appels, 98 062 triangles, 53 programmes, 8 lumières)',
  after:
    'v1.70.0, 6-02 LES GRANDS ROUAGES, 2 passes : passe 1 : 10,3 ms / 13,2 ms (260 appels, 100 804 triangles, 51 programmes, 8 lumières ; update 2,5 ms, scène 7,1 ms, rendu 8,0 ms ; 13 ennemis au départ, 14 après la marche, 14 vivants ; arrivée (4536,11 ; −10,248)) ; passe 2 : 11,7 ms / 17,2 ms (260 appels, 100 804 triangles, 51 programmes, 8 lumières ; update 3,1 ms, scène 7,9 ms, rendu 8,2 ms ; 13 ennemis au départ, 14 après la marche, 14 vivants ; arrivée (4536,11 ; −10,248))',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; onglet du jeu rechargé entre les passes, g.applyQuality(« high »), g.begin(51), départ (4536 ; 9), 140 pas vers −z (touche W) puis 100 pas sur place. Pendant les 140 pas, le joueur franchit le seuil (z ≤ zDoor + 2 = −8,88) : la herse se ferme à −10,88, L’ÉQUERRE surgit et le joueur est bloqué à −10,25 ; pendant les 100 pas sur place, le joueur perd des PV (100 → 57 PV en passe 1).',
  verdict:
    'PIRE QUE LA v1.69 EN MÉDIANE (10,3 puis 11,7 ms contre 9,7 puis 8,8 ms ; moyenne 11,0 contre 9,25 ms, +1,75 ms) et en p95 en moyenne (13,2 puis 17,2 ms contre 13,4 puis 10,6 ms ; moyenne 14,7 contre 12,0 ms), avec 260 appels aux deux passes contre 247 et 245, 100 804 triangles contre 99 168 et 98 062, 51 programmes contre 53 et 8 lumières dans les deux cas ; médiane sous le budget de 13 ms sur les deux passes (10,3 et 11,7 ms), p95 au-dessus (13,2 et 17,2 ms, contre 13,4 et 10,6 ms en v1.69, donc au-dessus sur la seule passe 2 en v1.69). MAIS protocole identique ne veut pas dire même scène : la v1.69 mesurait 6-06 LE CARILLON, salle que son lot ne touchait pas et où la marche ne déclenchait rien (12 → 11 puis 12 → 10 vivants) ; la v1.70 mesure 6-02 LES GRANDS ROUAGES, salle du nouveau gardien, où les 140 pas franchissent le seuil (herse fermée à −10,88, L’ÉQUERRE surgi, 13 → 14 ennemis, télégraphes au sol) et où le joueur perd des PV pendant les 100 pas sur place (100 → 57 PV en passe 1, 100 → 53 PV en passe 2). L’écart mélange salle, gardien et télégraphes : il ne démontre pas une régression du rendu, et il ne dit rien des autres salles du lot (15, 24, 57, 64, 8, 58), non profilées.',
} as const;

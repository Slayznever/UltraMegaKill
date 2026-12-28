// VAGUE 70 — raccourci lisible de la v1.65 : deux nouvelles espèces LE PISTEUR (cercle au sol qui poursuit
// le joueur à 4,0 m/s pendant 1,2 s) et L’ÉVENTAIL (éventail de cinq cercles verrouillés sur l’axe vers le
// joueur), 32e disposition LE BASTION, captures réelles du build v1.65.0 (tête de la galerie GAME_CAPTURES)
// et mesure 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (enemyRoster.ts, enemies.ts, level/level.ts, levels.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V165_CAPTURE_IDS = ['v165-a', 'v165-b'] as const;

export const V165_SHOTS = V165_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.65 introuvable : ${id}`);
  return capture;
});

/** Chiffres des deux espèces, lus dans enemyRoster.ts (fiches) et enemies.ts (constantes PISTEUR_*, EVENTAIL_*). */
export const V165_SPECIES = {
  pisteur: {
    name: 'LE PISTEUR',
    type: 'pisteur',
    hp: 46,
    speed: 2.8,
    radius: 0.58,
    height: 2.05,
    headY: 1.78,
    headR: 0.32,
    color: '0xe060a0',
    corpseColor: '0x5a2442',
    heal: 22,
    points: 510,
    ranged: 0,
    survivalWave: 12,
    since: '1-02',
    windup: 1.2,
    radiusStart: 3.2,
    radiusEnd: 2.4,
    circleSpeed: 4.0,
    damage: 7,
    attackT: 0.45,
    recover: 0.8,
    rechargeMin: 2.6,
    rechargeMax: 3.4,
    levels: '1-02 LES CENDRES (1), 2-04 LE GRAND LIVRE (13), 3-05 LA COULÉE (24), 5-04 LA NEF BLANCHE (43)',
  },
  eventail: {
    name: 'L’ÉVENTAIL',
    type: 'eventail',
    hp: 52,
    speed: 2.6,
    radius: 0.62,
    height: 2.15,
    headY: 1.86,
    headR: 0.34,
    color: '0x9ae04a',
    corpseColor: '0x3a5a1e',
    heal: 24,
    points: 530,
    ranged: 0,
    survivalWave: 12,
    since: '1-03',
    windup: 1.1,
    circles: 5,
    circleStep: 0.36,
    circleSpread: 0.72,
    radiusStart: 1.5,
    radiusEnd: 2.0,
    damage: 8,
    attackT: 0.45,
    recover: 0.8,
    rechargeMin: 2.8,
    rechargeMax: 3.6,
    levels: '1-03 LE CONVOYEUR (2), 2-06 LE PÉAGE (15), 3-07 LE MARTEAU (26), 6-04 LE CONVOYEUR CÉLESTE (53)',
  },
} as const;

/** La 32e disposition de salle, lue dans level/level.ts (ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks). */
export const V165_LAYOUT = {
  id: 'bastion',
  name: 'LE BASTION',
  order: 32,
  blocks: 7,
  heights: '2,3 m (les deux bastions), 1,6 m (les deux degrés moyens) et 0,95 m (les deux degrés bas et le muret central)',
  levels: '1-05 LE DÉTROIT (4, LE PRÉLUDE) et 3-03 LE CREUSET (22, LA FOURNAISE)',
} as const;

export const V165_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE PISTEUR — 83e ESPÈCE (82 → 84), 46 PV, 2,8 m/s, TÉLÉGRAPHE 1,2 s, CERCLE QUI POURSUIT LE JOUEUR : FORCÉ EN 1-02, 2-04, 3-05 ET 5-04, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 83e entrée, type « pisteur », nom LE PISTEUR, rôle « Cercle qui poursuit le joueur », 46 PV, 2,8 m/s, rayon 0,58, hauteur 2,05, headY 1,78, headR 0,32, couleur 0xe060a0, cadavre 0x5a2442, soin 22, 510 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-02 LES CENDRES, nouveau venu, vague « v1.65 ». Aucune espèce existante ne fait poursuivre un cercle au sol : tous les cercles existants sont verrouillés sur la position du joueur au début de l’armement. Modèle voxel (engine/enemyModels.ts, PISTEUR) : silhouette maigre et penchée, socle et jambes rose sombre, torse rose à anneau rose lumineux au ventre, bras tendus à embouts lumineux, tête basse à deux yeux rose vif, antenne lumineuse sur le crâne ; halo pisteur (2,4 ; 0,9 ; 1,9) ; sprite et lueur 0x3a1430 dans enemySprites.ts. Placement en dur : V165_FORCED_PISTEUR = { 1, 13, 24, 43 } = 1-02 LES CENDRES (LE PRÉLUDE), 2-04 LE GRAND LIVRE (LE COFFRE), 3-05 LA COULÉE (LA FOURNAISE), 5-04 LA NEF BLANCHE (LE PANTHÉON), quatre chapitres différents, hors chapitres 4 et 7 ; un emplacement imposé de plus par niveau (même effectif), à (p.x + 8,2 ; −5,5), sans effacer les placements v1.46 à v1.64 (tous à |dx| ≤ 7,0) ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : survivalPool() pousse « pisteur » et « eventail » dès la vague 12 ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16.',
  },
  {
    num: '02',
    title: 'LE PISTEUR : CERCLE ROSE 0xe060a0 DE 3,2 → 2,4 m DONT LE CENTRE POURSUIT LE JOUEUR À 4,0 m/s PENDANT 1,2 s (PAS DE VERROU), PUIS 7 DÉGÂTS NON PARABLES SI TU ES À 2,4 m OU MOINS DU CENTRE ; FRAPPE 0,45 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s',
    text: 'enemies.ts : constantes PISTEUR_R = 2,4 m, PISTEUR_R0 = 3,2 m, PISTEUR_WINDUP = 1,2 s, PISTEUR_SPEED = 4,0 m/s, PISTEUR_DMG = 7 ; aiPisteur. Déplacement : il garde 8 à 13 m à vue à 2,8 m/s (approche au-delà de 13 m, recule sous 8 m à ×0,6, orbite à ×0,4 entre les deux). Attaque armée quand attackCd ≤ 0, joueur entre 6 et 15 m et à vue (canSee). Armement 1,2 s : il s’arrête, le centre du cercle (lockX/lockZ) démarre sur la position du joueur puis se déplace vers le joueur à 4,0 m/s à chaque image (PISTEUR_SPEED × dt, plafonné à la distance restante) ; le télégraphe est un cercle rose 0xe060a0 à liseré sombre (6e champ tg = 1) dont le rayon se referme de 3,2 à 2,4 m, tracé au point courant (lockX/lockZ), donc il suit le joueur. À la fin des 1,2 s, si le joueur est à 2,4 m ou moins du centre du cercle (et |Δy| < 2,6 m) : 7 dégâts non parables (damagePlayer), anneau et étincelles rose, son de parade ; sinon clic sans dégât. État attack 0,45 s (immobile), récupération 0,8 s (immobile), recharge rand(2,6 ; 3,4) s. Mesuré en jeu : voir le bloc VÉRIFIÉ EN JEU.',
  },
  {
    num: '03',
    title: 'L’ÉVENTAIL — 84e ESPÈCE (83 → 84), 52 PV, 2,6 m/s, TÉLÉGRAPHE 1,1 s, CINQ CERCLES EN ÉVENTAIL : FORCÉ EN 1-03, 2-06, 3-07 ET 6-04, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 84e entrée, type « eventail », nom L’ÉVENTAIL, rôle « Éventail de cinq cercles au sol », 52 PV, 2,6 m/s, rayon 0,62, hauteur 2,15, headY 1,86, headR 0,34, couleur 0x9ae04a, cadavre 0x3a5a1e, soin 24, 530 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-03 LE CONVOYEUR, nouveau venu, vague « v1.65 ». Aucune espèce existante ne pose un éventail de cercles : les motifs existants sont un cercle, un couloir droit (LE BOUTOIR, LE PHARE), une croix (LE GRAVEUR), une suite de trois cercles sur le joueur (LA RONDE) ou un anneau qui grandit (LE CARILLON). Modèle voxel (engine/enemyModels.ts, EVENTAIL) : robe verte, large col clair, coiffe plate à crête lumineuse et cinq lames lumineuses déployées en éventail devant la poitrine (la plus haute au centre) ; halo eventail (1,5 ; 2,2 ; 0,6) ; sprite et lueur 0x2e3a10 dans enemySprites.ts. Placement en dur : V165_FORCED_EVENTAIL = { 2, 15, 26, 53 } = 1-03 LE CONVOYEUR (LE PRÉLUDE), 2-06 LE PÉAGE (LE COFFRE), 3-07 LE MARTEAU (LA FOURNAISE), 6-04 LE CONVOYEUR CÉLESTE (LA MACHINE-MONDE), quatre chapitres différents, hors chapitres 4 et 7 ; un emplacement imposé de plus par niveau (même effectif), à (p.x − 8,2 ; −5,5), sans effacer les placements v1.46 à v1.64 ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée.',
  },
  {
    num: '04',
    title: 'L’ÉVENTAIL : CINQ CERCLES VERTS 0x9ae04a DE 1,5 → 2,0 m SUR L’AXE VERROUILLÉ VERS TOI (UN TOUS LES 0,36 rad, DE −0,72 À +0,72 rad, À TA DISTANCE AU DÉBUT), TÉLÉGRAPHE 1,1 s, PUIS 8 DÉGÂTS NON PARABLES DANS UN SEUL CERCLE ; FRAPPE 0,45 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s',
    text: 'enemies.ts : constantes EVENTAIL_COUNT = 5, EVENTAIL_STEP = 0,36 rad, EVENTAIL_R = 2,0 m, EVENTAIL_R0 = 1,5 m, EVENTAIL_WINDUP = 1,1 s, EVENTAIL_DMG = 8 ; champs fanX, fanZ (axe unitaire verrouillé vers le joueur) et fanD (distance de l’éventail, m) ajoutés à Enemy ; aiEventail et eventailCentre. Déplacement : il garde 9 à 14 m à vue à 2,6 m/s (approche au-delà de 14 m, recule sous 9 m à ×0,6, orbite à ×0,4 entre les deux). Attaque armée quand attackCd ≤ 0, joueur entre 6 et 14 m et à vue : l’axe (fanX, fanZ) est fixé sur la direction lanceur → joueur, et fanD = distance du joueur ramenée entre 5 et 14 m. Armement 1,1 s : il s’arrête, ne tourne plus ; le télégraphe est constitué de cinq cercles verts 0x9ae04a à liseré sombre (6e champ tg = 1), chacun de rayon 1,5 → 2,0 m, centrés à fanD du lanceur sur l’axe tourné de (i − 2) × 0,36 rad pour i = 0..4, soit de −0,72 à +0,72 rad. Comme fanD est la distance du joueur au début, le cercle du milieu est centré sur sa position d’alors. À la fin des 1,1 s, chaque cercle est testé : si le joueur est à 2,0 m ou moins de l’un d’eux (et |Δy| < 2,6 m), 8 dégâts non parables une seule fois (damagePlayer), anneau et étincelles vert, son de parade, au premier cercle qui le couvre ; sinon clic. État attack 0,45 s (immobile), récupération 0,8 s (immobile), recharge rand(2,8 ; 3,6) s. Contre : avancer ou reculer de plus de 2,0 m le long de l’axe, ou dash hors de l’éventail ; un pas sur le côté entre dans un cercle voisin.',
  },
  {
    num: '05',
    title: 'LE BASTION — 32e DISPOSITION DE SALLE (31 → 32), SEPT BLOCS SOLIDES DE 2,3 m, 1,6 m ET 0,95 m, SUR 1-05 LE DÉTROIT ET 3-03 LE CREUSET',
    text: 'level/level.ts : RoomLayout reçoit « bastion », ROOM_LAYOUT_NAMES.bastion = « LE BASTION » (32e), FORCED_LAYOUT = { 4: « bastion », 22: « bastion » } = 1-05 LE DÉTROIT (LE PRÉLUDE) et 3-03 LE CREUSET (LA FOURNAISE), deux niveaux sans gardien de salle et sans disposition imposée jusque-là ; la 6-06 LE CARILLON (55) garde son décor et son tirage. Sept blocs, tous solides (layoutBlocks → this.solid → world.addBox, solid = true ; matière acier, aucun collide = false dans dressV165Layout) : à tz = −0,56 l, pour chaque côté (gauche et droite) : 1) et 2) un bastion 2,8 × 2,3 × 2,8 m à x ± 3,4 ; 3) et 4) un degré moyen 2,4 × 1,6 × 1,3 m à x ± 4,3, z = tz + 2,05 m (de tz + 1,4 à tz + 2,7 : il touche le bastion) ; 5) et 6) un degré bas 2,4 × 0,95 × 1,2 m à x ± 4,8, z = tz + 3,25 m (de tz + 2,65 à tz + 3,85 : il chevauche le degré moyen de 0,05 m) ; 7) un muret central 3,6 × 0,95 × 1,2 m à x, z = −0,72 l. Hauteurs réelles posées : 2,3 m, 1,6 m, 0,95 m (côté gauche), 2,3 m, 1,6 m, 0,95 m (côté droit) et 0,95 m (muret), toutes entre 0,95 et 2,3 m ; on monte de marche en marche, 0,65 m puis 0,70 m d’écart. Le sas d’entrée (z de 0 à −7 m) et le passage central entre les deux bastions restent libres. Relief utile : deux tours de 2,3 m pour prendre de la hauteur et de la vue au-dessus du muret et des degrés de 0,95 m et 1,6 m ; les deux bastions coupent la ligne de vue et obligent à contourner par l’axe ou par les flancs. Largeur de salle : w = 12 en 1-05, w = 10 en 3-03 ; les blocs vont de x − 6,00 à x + 6,00. Décor associé dressV165Layout (sans collision) : couronnements d’acier des bastions et du muret, liserés et halos azur 0x60c8ff et pâle 0xe8f4ff, faisceaux verticaux sur les bastions, arche au-dessus du passage central, brume basse, deux lampes à arc ; matériaux et kits existants (acier, barres lumineuses, halos, faisceaux, brume, arche, lampes à arc), aucun shader neuf. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 32 dispositions, LE BASTION → 1-05, 3-03 ; GAME_LAYOUT_COUNT = 32.',
  },
  {
    num: '06',
    title: 'PLACEMENT RELU, SURVIE, COOP (CHAMP tg), TRAVERSÉE PAR SCRIPT JUSQU’AU PORTAIL ET MESURE 6-06 HAUTE',
    text: 'Voir les blocs VÉRIFIÉ EN JEU et TRAME ci-dessous ; chiffres et hashes relus dans le journal VAGUE 70.',
  },
  {
    num: '07',
    title: 'AUCUN CHIFFRE EXISTANT TOUCHÉ ; COMPTEURS RELUS : 84 ESPÈCES (82 + 2), 32 DISPOSITIONS (31 + 1), 70 NIVEAUX, 18 GARDIENS, 8 DANGERS, 88 BOSS, MUSÉE 18/18, VERSION 1.65.0',
    text: 'AUCUN PV, DÉGÂT, VITESSE, RAYON, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT MODIFIÉ : les 82 espèces de la v1.64, les 18 gardiens de salle, les 8 dangers de salle, les 70 boss de niveau, les 31 dispositions existantes, les armes, la Survie (hors ajout des deux nouvelles espèces à partir de la vague 12), la COOP UMK-XXXX (v1.33.1) et les ambiances restent ceux de la v1.64.0. Seuls ajouts : LE PISTEUR (46 PV, 2,8 m/s, 510 points, soin 22, télégraphe 1,2 s, cercle 3,2 → 2,4 m poursuivant à 4,0 m/s, 7 dégâts, frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s), L’ÉVENTAIL (52 PV, 2,6 m/s, 530 points, soin 24, télégraphe 1,1 s, cinq cercles 1,5 → 2,0 m en éventail, 8 dégâts, frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s), LE BASTION (7 blocs de 0,95 / 1,6 / 2,3 m, 2 niveaux), 8 emplacements imposés (4 + 4), 2 entrées de pool de Survie à partir de la vague 12 et 2 plafonds (1 jusqu’à la vague 15, 2 dès la vague 16). Compteurs : espèces 84 (ENEMY_ROSTER_STATS.total = 84, nouveaux venus 74), dispositions 32 (GAME_LAYOUT_COUNT = 32), niveaux 70, boss de niveau 70, gardiens de salle 18, dangers de salle 8, boss au total 88 (70 + 18), crânes d’or 57, ambiances 10, chapitres 7, musée 18/18 (compteurs du musée de boss inchangés). GAME_VERSION = 1.65.0, GAME_UPDATED = 2026-12-28 (version.ts). Les textes du guide qui disent « 82 espèces » (boss de salle, sentinelles, bestiaire) passent à 84. Le bestiaire du musée lit ENEMY_ROSTER : les deux espèces y apparaissent comme les autres, sans toucher aux compteurs du musée de boss. L’équilibrage des deux espèces et du bastion est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (une passe, même protocole que la v1.64) : non-régression du contenu, pas un gain.
export const V165_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '12,8 ms',
  p95: '19,0 ms de p95',
  calls: '235 appels',
  tris: '112 820 triangles, 54 programmes, 8 lumières',
  before:
    'v1.64.0, 1 passe : 13,3 ms / 18,2 ms (244 appels, 99 070 triangles, 53 programmes, 8 lumières ; update 3,8 ms, scène 8,8 ms, rendu 9,3 ms)',
  after:
    'v1.65.0, 1 passe : 12,8 ms / 19,0 ms (235 appels, 112 820 triangles, 54 programmes, 8 lumières, ombres actives ; update 4,7 ms, scène 6,7 ms, rendu 7,5 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; onglet du jeu rechargé, g.applyQuality(« high »), g.begin(55), départ (4824 ; 9), 140 pas vers −z (touche W, joueur à z = −12,42) puis 100 pas sur place ; une seule passe après le lot : médiane 12,8 ms sous le budget de 13 ms, p95 19,0 ms au-dessus. Face à la v1.64 (13,3 / 18,2 ms) la médiane baisse de 0,5 ms et le p95 monte de 0,8 ms : ce n’est PAS un gain revendiqué, la 6-06 LE CARILLON n’est pas touchée par la v1.65 (aucun emplacement imposé, aucune disposition neuve — LE BASTION est en 1-05 et 3-03 —, pools et rendu inchangés) et ces passes uniques non appariées sur navigateur cloud partagé ne sont pas comparables.',
};

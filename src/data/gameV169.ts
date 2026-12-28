// VAGUE 74 — raccourci lisible de la v1.69 : deux nouvelles espèces LA TRAPPE (91e, punit l'immobilité) et
// LE TOURNIQUET (92e, orbite autour du joueur et bloque les tirs légers tant qu'il tourne), 36e disposition LA CAGE,
// travail de forme sur 5-09 LE SANCTUAIRE (niveau 48, rendu seul), captures réelles du build v1.69.0 et mesure 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (enemyRoster.ts, enemies/enemies.ts, engine/enemyModels.ts,
// engine/enemySprites.ts, level/level.ts, game.ts, version.ts). Les zones forcées V169_FORCED_* sont dans level/level.ts.

import { GAME_CAPTURES } from './gameCaptures';

export const V169_CAPTURE_IDS = ['v169-a', 'v169-b', 'v169-c'] as const;

export const V169_SHOTS = V169_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.69 introuvable : ${id}`);
  return capture;
});

/** Chiffres des deux espèces, lus dans enemyRoster.ts (fiches) et enemies.ts (constantes TRAPPE_*, TOURNIQUET_*). */
export const V169_SPECIES = {
  trappe: {
    name: 'LA TRAPPE',
    type: 'trappe',
    hp: 50,
    speed: 3.2,
    radius: 0.62,
    height: 1.86,
    headY: 1.6,
    headR: 0.32,
    color: '0xff5ad0',
    corpseColor: '0x5a1e44',
    heal: 22,
    points: 520,
    ranged: 0,
    survivalWave: 12,
    since: '2-05',
    windup: 1.0,
    circleR: 1.6,
    still: 0.4,
    move: 1.6,
    damage: 6,
    recover: 0.8,
    rechargeMin: 2.8,
    rechargeMax: 3.6,
    levels: '2-05 ARCHIVES FROIDES (14), 4-02 LES FOSSES (31), 5-04 LA NEF BLANCHE (43), 7-04 LE PONT DE LAMES (63)',
  },
  tourniquet: {
    name: 'LE TOURNIQUET',
    type: 'tourniquet',
    hp: 46,
    speed: 4.2,
    radius: 0.6,
    height: 1.94,
    headY: 1.66,
    headR: 0.32,
    color: '0x58c8ff',
    corpseColor: '0x1a3a5c',
    heal: 21,
    points: 520,
    ranged: 0,
    survivalWave: 12,
    since: '1-04',
    windup: 0.95,
    orbit: 6.5,
    circleR0: 1.2,
    circleR: 2.0,
    damage: 5,
    strikeT: 0.45,
    recover: 0.8,
    rechargeMin: 2.8,
    rechargeMax: 3.6,
    levels: '1-04 SALLE DES PISTONS (3), 3-03 LE CREUSET (22), 4-06 SANS FOND (35), 6-04 LE CONVOYEUR CÉLESTE (53)',
  },
} as const;

/** La 36e disposition de salle, lue dans level/level.ts (ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, dressV169Layout). */
export const V169_LAYOUT = {
  id: 'cage',
  name: 'LA CAGE',
  order: 36,
  blocks: 5,
  height: '2,6 m',
  center: 'z = −0,52 l',
  levels: '4-05 LE LABYRINTHE (34, x 2400, l 32) et 6-03 LA CHAUDIÈRE (52, x 4608, l 28)',
} as const;

/** Salle retouchée par le travail de forme (rendu seul) : 5-09 LE SANCTUAIRE, niveau 48. */
export const V169_FORM_ROOM = {
  code: '5-09',
  name: 'LE SANCTUAIRE',
  level: 48,
  chapter: 'LE PANTHÉON',
  x: 4392,
  w: 11,
  l: 28,
  h: 10,
  before: 'img/captures/v169-room-48-before.webp',
  after: 'img/captures/v169-room-48-after.webp',
} as const;

export const V169_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LA TRAPPE — 91e ESPÈCE (90 → 92), 50 PV, 3,2 m/s, TÉLÉGRAPHE 1,0 s D’UN CERCLE ROSE VIF 0xff5ad0 DE 1,6 m QUI SUIT LE JOUEUR, 6 DÉGÂTS SI TU ES À MOINS DE 1,6 m DE L’ANCRE À LA FERMETURE (DISTANCE DROITE, PAS LE CHEMIN PARCOURU) : FORCÉE EN 2-05, 4-02, 5-04 ET 7-04, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 91e entrée, type « trappe », nom LA TRAPPE, rôle « Trappe : ne se referme que si tu restes immobile », 50 PV, 3,2 m/s, rayon 0,62, hauteur 1,86, headY 1,60, headR 0,32, couleur 0xff5ad0, cadavre 0x5a1e44, soin 22, 520 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indice 0), depuis 2-05 ARCHIVES FROIDES, nouveau venu, vague « v1.69 ». Aucune espèce existante ne conditionne ses dégâts au fait de rester immobile : les cercles des autres se referment sur la position verrouillée, quel que soit le déplacement du joueur. Modèle voxel (engine/enemyModels.ts, TRAPPE) : trappe de fer à quatre pattes sombres et gros battant horizontal à fente rose vif 0xff5ad0, trois dents rose pâle 0xffe0f4 sur la bouche, charnières et poignée-anneau, petite tête basse soudée au battant avec deux yeux rose pâle ; halo FAMILY_GLOW.trappe (2,6 ; 1,0 ; 2,2) dans enemies.ts ; sprite et lueur 0x3a1e34 dans enemySprites.ts. Placement en dur : V169_FORCED_TRAPPE = { 14, 31, 43, 63 } = 2-05 ARCHIVES FROIDES (LE COFFRE), 4-02 LES FOSSES (L’ABÎME), 5-04 LA NEF BLANCHE (LE PANTHÉON), 7-04 LE PONT DE LAMES (LA PORTE DE CUIVRE), quatre chapitres différents dont le chapitre 4 ; un emplacement imposé de plus par niveau (même effectif), à (p.x + 0,9 ; −8,5), posé en dernier après le bloc v1.66 ; hors sas d’entrée (z de 0 à −7 m) et hors des blocs des salles, vérifié par shots/v169-spawns.mjs ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : survivalPool() pousse « trappe » et « tourniquet » dès la vague 12 ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16.',
  },
  {
    num: '02',
    title: 'LA TRAPPE : ELLE GARDE 8 À 13 m À VUE, S’ARRÊTE DE 5 À 14 m ET TÉLÉGRAPHIE 1,0 s UN CERCLE 0xff5ad0 DE 1,6 m CENTRÉ SUR TA POSITION COURANTE ; À 0,60 s ELLE POSE L’ANCRE SUR TOI, ET À LA FIN DES 1,0 s LA TRAPPE SE REFERME SI TU ES À MOINS DE 1,6 m DE L’ANCRE AU MOMENT DE LA FERMETURE (DISTANCE DROITE DEPUIS L’ANCRE, PAS LE CHEMIN PARCOURU) : 6 DÉGÂTS NON PARABLES ; LE CERCLE EST VIF 0xff5ad0 TANT QUE TU ES PRIS, ÉTEINT 0x9a5a78 DÈS QUE TU AS ASSEZ BOUGÉ',
    text: 'enemies.ts : constantes TRAPPE_R = 1,6 m, TRAPPE_WINDUP = 1,0 s, TRAPPE_STILL = 0,4 s, TRAPPE_MOVE = 1,6 m, TRAPPE_DMG = 6 ; champs d’Enemy lockX / lockZ / pinX / pinZ / pinT / trappeHot ; aiTrappe ; branche « trappe » de groundRings ; liste speciesWarn. Déplacement : en chase elle garde 8 à 13 m à vue à 3,2 m/s (elle avance au-delà de 13 m, recule à 0,6 au-dessous de 8 m, sinon elle tourne à 0,4) ; recharge d’attaque initiale 1,4 à 2,2 s. Attaque armée quand attackCd ≤ 0, joueur entre 5 et 14 m et à vue : elle s’arrête (windup 1,0 s, parryWindow faux) ; le cercle rose vif 0xff5ad0 à liseré sombre (6e champ tg = 1) a un rayon de 1,6 m et son centre suit la position courante du joueur (lockX, lockZ mis à jour à chaque image). À 0,60 s (WINDUP − STILL) elle pose l’ancre (pinX, pinZ) sur la position du joueur. Pendant la fenêtre, trappeHot est vrai tant que le joueur est à moins de 1,6 m de l’ancre (cercle vif), faux au-delà (cercle éteint 0x9a5a78). À la fin des 1,0 s, si le joueur est vivant, à moins de 1,6 m de l’ancre et à moins de 2,6 m en hauteur du sol : 6 dégâts non parables ; sinon un clic sec, rien. Frappe 0,25 s, récupération 0,8 s, recharge 2,8 à 3,6 s. Contre : il faut être à 1,6 m ou plus de l’ancre à la fermeture — distance droite depuis l’ancre (pinX, pinZ) posée à 0,60 s, pas le chemin parcouru pendant les 0,40 dernières secondes : revenir sur l’ancre ne sauve pas ; le cercle passe rose éteint dès que c’est gagné, donc continue de courir ou de strafer sans t’arrêter pour tirer. Elle ne bouge plus pendant son armement : c’est le moment de la frapper.',
  },
  {
    num: '03',
    title: 'LE TOURNIQUET — 92e ESPÈCE (90 → 92), 46 PV, 4,2 m/s, ORBITE À 6,5 m AUTOUR DE TOI BOUCLIER TOURNÉ VERS TOI, TÉLÉGRAPHE 0,95 s D’UN CERCLE BLEU 0x58c8ff DE 1,2 → 2,0 m VERROUILLÉ SUR TA POSITION, 5 DÉGÂTS NON PARABLES : FORCÉ EN 1-04, 3-03, 4-06 ET 6-04, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 92e entrée, type « tourniquet », nom LE TOURNIQUET, rôle « Bouclier tournant : orbite autour de toi et bloque les tirs légers tant qu’il tourne », 46 PV, 4,2 m/s, rayon 0,60, hauteur 1,94, headY 1,66, headR 0,32, couleur 0x58c8ff, cadavre 0x1a3a5c, soin 21, 520 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indice 0), depuis 1-04 SALLE DES PISTONS, nouveau venu, vague « v1.69 ». Aucune espèce existante ne se protège en tournant autour du joueur : la bulle de LE VITRAIL est fixe et absorbe des points, le pavois de REMPART se lève sur place ; LE TOURNIQUET, lui, bloque les tirs légers tant qu’il orbite et baisse son bouclier pour attaquer. Modèle voxel (engine/enemyModels.ts, TOURNIQUET) : tourniquet de guichet à socle et mât sombres, grand bouclier arrondi bleu acier 0x2a5a7a face au joueur à panneau 0x58c8ff et cœur clair 0xe8f8ff, deux traverses à embouts lumineux 0x9ae4ff sur les flancs et une à l’arrière, lanterne bleue au sommet ; halo FAMILY_GLOW.tourniquet (1,0 ; 2,2 ; 2,8) dans enemies.ts ; sprite et lueur 0x14304a dans enemySprites.ts. Placement en dur : V169_FORCED_TOURNIQUET = { 3, 22, 35, 53 } = 1-04 SALLE DES PISTONS (LE PRÉLUDE), 3-03 LE CREUSET (LA FOURNAISE), 4-06 SANS FOND (L’ABÎME), 6-04 LE CONVOYEUR CÉLESTE (LA MACHINE-MONDE), quatre chapitres différents dont le chapitre 4 ; un emplacement imposé de plus par niveau (même effectif), à (p.x − 0,9 ; −8,5), posé en dernier après le bloc v1.66 ; hors sas et hors blocs, vérifié par shots/v169-spawns.mjs ; aucun pool de chapitre modifié, aucune salle à gardien ; 6-06 LE CARILLON non touchée.',
  },
  {
    num: '04',
    title: 'LE TOURNIQUET : TANT QU’IL TOURNE (CHASE) OU SORT DE TERRE (SPAWN), SON BOUCLIER FACE À TOI BLOQUE LES TIRS LÉGERS — REVOLVER, FUSIL À POMPE, CLOUS, PIÈCES, SCIE, FEU — QUI L’ÉCLABOUSSENT SANS DÉGÂT ; UN COUP LOURD (RAIL, ROQUETTE, EXPLOSION, MÊLÉE, ENVIRONNEMENT, RENVOI, ARC, FOUET) PASSE TOUJOURS ; BOUCLIER BAISSÉ PENDANT L’ARMEMENT (0,95 s), LA FRAPPE (0,45 s) ET LA RÉCUPÉRATION (0,8 s) : TOUS LES TIRS PASSENT',
    text: 'enemies.ts : constantes TOURNIQUET_ORBIT = 6,5 m, TOURNIQUET_R = 2,0 m, TOURNIQUET_R0 = 1,2 m, TOURNIQUET_WINDUP = 0,95 s, TOURNIQUET_DMG = 5, TOURNIQUET_STRIKE = 0,45 s ; aiTourniquet ; garde dans takeDamage ; branche « tourniquet » de groundRings. Déplacement : en chase il fait face au joueur et orbite à 6,5 m à 4,2 m/s (il avance au-delà de 7,5 m, recule au-dessous de 5,5 m, sinon il tourne tangentiellement, sens tiré au hasard à l’apparition) ; recharge d’attaque initiale 1,4 à 2,2 s. BOUCLIER : en état chase ou spawn, takeDamage examine info.source ; les sources lourdes rail, rocket, explosion, melee, environment, reflect, arc et whiplash passent ; toute autre source (revolver, shotgun, nail, coin, saw, fire, copper…) est bloquée : hitFlash 0,05, étincelles bleues 0x58c8ff, clic de rebond, aucun dégât. Attaque armée quand attackCd ≤ 0, joueur entre 5 et 14 m et à vue : armement 0,95 s immobile (parryWindow faux), télégraphe d’un cercle bleu 0x58c8ff à liseré sombre (6e champ tg = 1) de 1,2 → 2,0 m verrouillé sur la position du joueur ; à la fin, 5 dégâts non parables si le joueur est à 2,0 m ou moins (|Δy| < 2,6 m) ; frappe 0,45 s, récupération 0,8 s (bouclier baissé pendant l’armement, la frappe et la récupération), recharge 2,8 à 3,6 s. Contre : attends qu’il cesse de tourner pour tirer au revolver (armement + frappe + récupération = 2,2 s de bouclier baissé), ou sors le coup lourd.',
  },
  {
    num: '05',
    title: 'LA CAGE — 36e DISPOSITION DE SALLE (35 → 36) : QUATRE MONTANTS DE FER DE 2,6 m (1,3 m DE CÔTÉ) AUX COINS D’UN CARRÉ DE 4,8 m DE CÔTÉ CENTRÉ À z = −0,52 l, ET UN BLOC BAS CENTRAL DE 0,95 m (2,2 m DE CÔTÉ) QUE L’ON SAUTE — CINQ BLOCS, SUR 4-05 LE LABYRINTHE ET 6-03 LA CHAUDIÈRE',
    text: 'level/level.ts : RoomLayout reçoit « cage », ROOM_LAYOUT_NAMES.cage = « LA CAGE » (36e), FORCED_LAYOUT = { …, 34: « cage », 52: « cage » } = 4-05 LE LABYRINTHE (L’ABÎME, x 2400, w 11, l 32, h 9) et 6-03 LA CHAUDIÈRE (LA MACHINE-MONDE, x 4608, w 11, l 28, h 8), deux salles à gardien de salle dont l’arène (z de −0,34 l à 0) reste libre, les cinq blocs étant derrière la herse ; la 6-06 LE CARILLON (55) garde son décor et son tirage. Cinq blocs, tous solides (layoutBlocks → world.addBox, base y = 0) : quatre montants de 2,6 m (1,3 × 2,6 × 1,3) à x ± 2,4 m et z = cz ± 2,4 m, et un bloc bas central de 0,95 m (2,2 × 0,95 × 2,2) à (x ; cz), avec cz = −0,52 l. En 4-05 : cz = −16,64 ; montants à (2397,6 ; −14,24), (2397,6 ; −19,04), (2402,4 ; −14,24), (2402,4 ; −19,04) ; bloc central à (2400 ; −16,64). En 6-03 : cz = −14,56 ; montants à (4605,6 ; −12,16), (4605,6 ; −16,96), (4610,4 ; −12,16), (4610,4 ; −16,96) ; bloc central à (4608 ; −14,56). Le sas d’entrée (z de 0 à −7 m) reste libre. Décor associé dressV169Layout (sans collision) : couronne carrée de barres lumineuses ambre 0xffc060 à 2,78 m au sommet des montants (carré de 5,0 m de côté), barreaux verticaux décoratifs sur les deux faces latérales, chaîne ambre montant au plafond et lanterne pâle 0xfff0d0 au-dessus du bloc central (halo 1,8 et faisceau), liseré ambre sur le dessus du bloc bas (2,2 × 0,05 × 2,2 à 1,02 m), arche de plafond en acier à cz, brume basse ambre (longueur 0,36 w, rayons 1,8 → 3,4, 0,10) et deux lampes à arc (ambre à x − 2,8, pâle à x + 2,8, à h − 2,4) ; matériaux et kits existants, aucun shader neuf. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 36 dispositions, LA CAGE → 4-05, 6-03 ; GAME_LAYOUT_COUNT = 36.',
  },
  {
    num: '06',
    title: 'FORME — 5-09 LE SANCTUAIRE (NIVEAU 48, LE PANTHÉON, SALLE OUVERTE SANS BLOC NI DÉCOR PROPRE, MURS NOIRS) : TROIS PAIRES DE PILASTRES D’IVOIRE NON SOLIDES LE LONG DES DEUX MURS, TROIS ARCHES DE PLAFOND, BANDES DE SOL, FAISCEAU, BRUME PÂLE ET QUATRE LAMPES À ARC ; AUCUNE COLLISION NI AUCUN ENNEMI CHANGÉ',
    text: 'level/level.ts : nouvelle méthode privée dressV169Sanctuaire(x, w, l, h), appelée seulement quand info.index === 48. La 5-09 (x 4392, w 11, l 28, h 10) était tirée en « standard » (SALLE OUVERTE) : zéro bloc, aucun décor de disposition, murs de panneaux sombres, portail rouge au fond. Ajouts, tous décoratifs et non solides : pour chaque côté (x = 4392 ± 10,4, soit 4381,6 et 4402,4), une bande de sol « hazard » de 0,9 m le long du mur et, à z = −l × 0,12, −0,40 et −0,68 (−3,36 ; −11,2 ; −19,04), un pilastre d’ivoire « tile » de 0,78 × 8,5 × 0,78 posé avec solid(…, false) sur une base de 1,1 × 0,36 × 1,1, coiffé d’une barre dorée 0xffe08a de 1,02 × 0,07 × 1,02 à 8,36 m, avec une fente pâle 0xfff6e0 de 3,0 m sur la face intérieure et deux halos (doré 1,7 ; pâle 1,2 × 2,6) ; trois arches de plafond en acier à 0xffe08a à z = −6,72, −15,12 et −23,52 (portée w − 0,2, hauteur min(2,0 ; 0,2 h)) ; un faisceau pâle à z = −7,84 (rayons 1,2 → 3,4) ; une brume basse dorée à z = −11,2 (longueur 5,5, rayons 1,8 → 4,0, 0,08) ; quatre lampes à arc (or 0xffe08a / pâle 0xfff6e0) à x = 4392 ± 8,6, y 3,2, z = −5,04 et −17,36 (portées 38 à 40, 26, cadence 1,3 à 2,0). Aucun bloc de collision ajouté, aucun ennemi ni placement modifié, aucun shader neuf : la géométrie de collision et les ennemis de la 5-09 sont ceux de la v1.68.',
  },
  {
    num: '07',
    title: 'AUCUN CHIFFRE EXISTANT TOUCHÉ ; COMPTEURS RELUS : 92 ESPÈCES (82 NOUVELLES), 36 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 8 DANGERS, 89 BOSS, 57 CRÂNES, MUSÉE 19/19, VERSION 1.69.0',
    text: 'AUCUN PV, DÉGÂT, VITESSE, RAYON, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT MODIFIÉ : les 90 espèces de la v1.68, les 19 gardiens de salle, les 8 dangers de salle, les 70 boss de niveau, les 35 dispositions existantes, les armes, la Survie (hors ajout des deux nouvelles espèces à partir de la vague 12) et les ambiances restent ceux de la v1.68.0. Seuls ajouts : LA TRAPPE (50 PV, 3,2 m/s, 520 points, soin 22, télégraphe 1,0 s, cercle 0xff5ad0 de 1,6 m, ancre à 0,60 s, 6 dégâts si à moins de 1,6 m de l’ancre à la fin, frappe 0,25 s, récupération 0,8 s, recharge 2,8 à 3,6 s), LE TOURNIQUET (46 PV, 4,2 m/s, 520 points, soin 21, orbite 6,5 m, télégraphe 0,95 s, cercle 0x58c8ff de 1,2 → 2,0 m, 5 dégâts, frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s, bouclier chassé par 8 sources lourdes), LA CAGE (5 blocs, 2 niveaux), le décor non solide de la 5-09 (niveau 48), 8 emplacements imposés (4 + 4), 2 entrées de pool de Survie à partir de la vague 12 et 2 plafonds (1 jusqu’à la vague 15, 2 dès la vague 16). Les deux espèces sont dans la plage 40–60 PV et leurs télégraphes à 1,0 s et 0,95 s (≥ 0,9 s). Compteurs : espèces 92 (ENEMY_ROSTER_STATS.total = 92, nouveaux venus 82, v169 2), dispositions 36 (GAME_LAYOUT_COUNT = 36), niveaux 70, boss de niveau 70, gardiens de salle 19, dangers de salle 8, boss au total 89 (70 + 19 ; calcul du guide ROOM_BOSS_STATS.totalBosses = 70 + ROOM_BOSSES.length), crânes d’or 57, ambiances 10, chapitres 7, musée 19/19. GAME_VERSION = 1.69.0, GAME_UPDATED = 2026-12-28 (version.ts). Les textes du guide qui disent « 90 espèces » (boss de salle, sentinelles) passent à 92 ; le filtre du bestiaire va jusqu’à v1.69.',
  },
  {
    num: '08',
    title: 'COOP : TÉLÉGRAPHES AU SOL PAR LE CHAMP tg COMME LE RESTE — CERCLE 0xff5ad0 VIF OU 0x9a5a78 ÉTEINT DE LA TRAPPE (RAYON 1,6 m, CENTRE VERROUILLÉ SUR LE JOUEUR), CERCLE 0x58c8ff DU TOURNIQUET (1,2 → 2,0 m) ; AUCUN NOUVEAU CHAMP RÉSEAU ; NON TESTÉ EN COOP À DEUX NAVIGATEURS',
    text: 'enemies.ts : groundRings rend, pour « trappe » en état windup, un cercle [lockX, sol + 0,1, lockZ, 1,6, trappeHot ? 0xff5ad0 : 0x9a5a78, 1] (le même couple couleur/rayon que côté hôte, 6e champ tg = 1) ; pour « tourniquet » en état windup, un cercle [lockX, sol + 0,1, lockZ, 1,2 + k × 0,8, 0x58c8ff, 1] avec k = stateTime / 0,95. Les deux types figurent dans speciesWarn et passent par le même instantané d’ennemis que les autres (type, position, état, hp, etc.) : aucun champ réseau nouveau. VÉRIFIÉ PAR LECTURE DU CODE SEULEMENT : le coop à deux navigateurs, la Survie à partir de la vague 12 et le reste des niveaux imposés n’ont pas été joués à la main.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (deux passes, même protocole que la v1.68) : rien de concluant face à v1.68.
export const V169_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '8,8 à 9,7 ms',
  p95: '10,6 à 13,4 ms de p95',
  calls: '245 à 247 appels',
  tris: '98 062 à 99 168 triangles, 53 programmes, 8 lumières',
  before:
    'v1.68.0 (1 passe) : 9,2 ms / 13,7 ms (240 appels, 98 904 triangles, 53 programmes, 8 lumières ; update 2,5 ms, scène 5,9 ms, rendu 6,1 ms)',
  after:
    'v1.69.0, 2 passes : 9,7 ms / 13,4 ms (247 appels, 99 168 triangles, 53 programmes, 8 lumières ; update 2,7 ms, scène 6,3 ms, rendu 6,5 ms ; 12 vivants au départ, 11 à la fin) puis 8,8 ms / 10,6 ms (245 appels, 98 062 triangles, 53 programmes, 8 lumières ; update 2,5 ms, scène 6,3 ms, rendu 6,5 ms ; 12 vivants au départ, 10 à la fin)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; onglet du jeu rechargé entre les passes, g.applyQuality(« high »), g.begin(55), départ (4824 ; 9), 140 pas vers −z (touche W) puis 100 pas sur place. Arrivées : (4821,49 ; −11,55) et (4821,47 ; −11,22), contre (4822,54 ; −12,42) en v1.68.',
  verdict:
    'RIEN DE CONCLUANT : les deux passes encadrent la mesure unique de la v1.68 (9,2 / 13,7 ms) — l’une au-dessus (9,7 / 13,4 ms), l’autre en dessous (8,8 / 10,6 ms) — et l’écart entre les deux passes (0,9 ms de médiane, 2,8 ms de p95) est du même ordre que l’écart avec la v1.68. La 6-06 LE CARILLON n’est pas touchée par la v1.69 (LA TRAPPE est en 2-05, 4-02, 5-04, 7-04 ; LE TOURNIQUET en 1-04, 3-03, 4-06, 6-04 ; LA CAGE en 4-05 et 6-03 ; la retouche de forme est en 5-09) ; les appels (245 à 247 contre 240) et les triangles (98 062 à 99 168 contre 98 904) varient avec les ennemis vivants et la position d’arrivée. Ni amélioration ni régression démontrée.',
} as const;

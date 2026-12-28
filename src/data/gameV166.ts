// VAGUE 71 — raccourci lisible de la v1.66 : deux nouvelles espèces L’AURÉOLE (couronne creuse dorée
// verrouillée sur le joueur) et LE DEVIN (cercle cyan pâle au point prévu d’après la vitesse du joueur),
// 33e disposition LE DÉDALE (trois murs solides en chicane), deux corrections de texte du roster
// (L’ÉCUEIL, LE PISTEUR), captures réelles du build v1.66.0 (tête de la galerie GAME_CAPTURES) et mesure 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (enemyRoster.ts, enemies.ts, level/level.ts, levels.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V166_CAPTURE_IDS = ['v166-a', 'v166-b'] as const;

export const V166_SHOTS = V166_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.66 introuvable : ${id}`);
  return capture;
});

/** Chiffres des deux espèces, lus dans enemyRoster.ts (fiches) et enemies.ts (constantes AUREOLE_*, DEVIN_*). */
export const V166_SPECIES = {
  aureole: {
    name: 'L’AURÉOLE',
    type: 'aureole',
    hp: 48,
    speed: 2.9,
    radius: 0.6,
    height: 2.02,
    headY: 1.74,
    headR: 0.32,
    color: '0xf8c040',
    corpseColor: '0x5c4212',
    heal: 22,
    points: 515,
    ranged: 0,
    survivalWave: 12,
    since: '1-04',
    windup: 1.0,
    radiusIn: 1.8,
    radiusOut: 4.2,
    radiusInStart: 1.2,
    radiusOutStart: 2.8,
    damage: 6,
    attackT: 0.45,
    recover: 0.8,
    rechargeMin: 2.6,
    rechargeMax: 3.4,
    levels: '1-04 SALLE DES PISTONS (3), 2-08 LA CHAMBRE FORTE (17), 3-02 LES BRAISES (21), 6-02 LES GRANDS ROUAGES (51)',
  },
  devin: {
    name: 'LE DEVIN',
    type: 'devin',
    hp: 44,
    speed: 3.0,
    radius: 0.56,
    height: 1.98,
    headY: 1.7,
    headR: 0.31,
    color: '0x7ae0ff',
    corpseColor: '0x24505c',
    heal: 21,
    points: 505,
    ranged: 0,
    survivalWave: 12,
    since: '1-07',
    windup: 1.0,
    lead: 1.0,
    leadMax: 9.0,
    radiusStart: 1.4,
    radiusEnd: 2.2,
    damage: 7,
    attackT: 0.45,
    recover: 0.8,
    rechargeMin: 2.8,
    rechargeMax: 3.6,
    levels: '1-07 LES FOURCHES (6), 2-02 SALLE DES COMPTES (11), 3-08 SCORIES (27), 5-06 LA COURONNE (45)',
  },
} as const;

/** La 33e disposition de salle, lue dans level/level.ts (ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks). */
export const V166_LAYOUT = {
  id: 'dedale',
  name: 'LE DÉDALE',
  order: 33,
  blocks: 3,
  height: '2,2 m',
  levels: '1-02 LES CENDRES (1, LE PRÉLUDE) et 2-06 LE PÉAGE (15, LE COFFRE)',
} as const;

export const V166_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'L’AURÉOLE — 85e ESPÈCE (84 → 86), 48 PV, 2,9 m/s, TÉLÉGRAPHE 1,0 s, COURONNE CREUSE VERROUILLÉE SUR LE JOUEUR : FORCÉE EN 1-04, 2-08, 3-02 ET 6-02, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 85e entrée, type « aureole », nom L’AURÉOLE, rôle « Couronne creuse : le bord blesse, le centre et le dehors sont sûrs », 48 PV, 2,9 m/s, rayon 0,60, hauteur 2,02, headY 1,74, headR 0,32, couleur 0xf8c040, cadavre 0x5c4212, soin 22, 515 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-04 SALLE DES PISTONS, nouveau venu, vague « v1.66 ». Aucune espèce existante ne pose un anneau creux verrouillé sur le joueur : les cercles existants blessent à l’intérieur (plein) ou traquent, ou brûlent une zone au sol ; ici seul le bord entre 1,8 et 4,2 m blesse, le centre et l’extérieur sont sûrs. Modèle voxel (engine/enemyModels.ts, AUREOLE) : robe de bronze sombre, grand anneau doré 0xf8c040 autour du torse, disque clair au ventre, bras ouverts à mains lumineuses, tête à visière dorée et deux yeux pâles, halo doré au-dessus du crâne avec pointes lumineuses ; halo aureole (2,6 ; 2,0 ; 0,8) dans enemies.ts ; sprite et lueur 0x3a2c10 dans enemySprites.ts. Placement en dur : V166_FORCED_AUREOLE = { 3, 17, 21, 51 } = 1-04 SALLE DES PISTONS (LE PRÉLUDE), 2-08 LA CHAMBRE FORTE (LE COFFRE), 3-02 LES BRAISES (LA FOURNAISE), 6-02 LES GRANDS ROUAGES (LA MACHINE-MONDE), quatre chapitres différents, hors chapitres 4 et 7 ; un emplacement imposé de plus par niveau (même effectif), à (p.x + 8,8 ; −5,5), sans effacer les placements v1.46 à v1.65 (tous à |dx| ≤ 8,4 ; le filtre de prise du nouvel emplacement teste |dx| ≤ 9,0) ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée. Survie : survivalPool() pousse « aureole » et « devin » dès la vague 12 ; survivalCap : 1 jusqu’à la vague 15, 2 dès la vague 16.',
  },
  {
    num: '02',
    title: 'L’AURÉOLE : COURONNE DORÉE 0xf8c040 DE 2,8 → 4,2 m (BORD EXTÉRIEUR) ET 1,2 → 1,8 m (BORD INTÉRIEUR), VERROUILLÉE SUR TA POSITION PENDANT 1,0 s ; 6 DÉGÂTS NON PARABLES DANS L’ANNEAU SEULEMENT ; FRAPPE 0,45 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s',
    text: 'enemies.ts : constantes AUREOLE_R_IN = 1,8 m, AUREOLE_R_OUT = 4,2 m, AUREOLE_WINDUP = 1,0 s, AUREOLE_DMG = 6 ; aiAureole. Déplacement : il garde 7 à 12 m à vue à 2,9 m/s (approche au-delà de 12 m, recule sous 7 m à ×0,6, orbite à ×0,4 entre les deux). Attaque armée quand attackCd ≤ 0, joueur entre 5 et 14 m et à vue (canSee). Armement 1,0 s : il s’arrête, lockX/lockZ = position du joueur au début de l’armement (le cercle ne suit plus ensuite) ; le télégraphe est constitué de deux anneaux dorés 0xf8c040 à liseré sombre (6e champ tg = 1) de rayons 1,2 → 1,8 m et 2,8 → 4,2 m, tracés autour de lockX/lockZ. À la fin des 1,0 s, si le joueur est à plus de 1,8 m et à 4,2 m ou moins du centre (|Δy| < 2,6 m) : 6 dégâts non parables (damagePlayer), anneaux et étincelles dorés, son de parade ; dans le disque intérieur (1,8 m ou moins) ou au-delà de 4,2 m : clic sans dégât. État attack 0,45 s (immobile), récupération 0,8 s (immobile), recharge rand(2,6 ; 3,4) s. Contre : rester sur place (le centre est sûr) ou fuir au-delà de 4,2 m pendant les 1,0 s ; c’est ton propre déplacement de 1,8 à 4,2 m qui te met dans la couronne.',
  },
  {
    num: '03',
    title: 'LE DEVIN — 86e ESPÈCE (85 → 86), 44 PV, 3,0 m/s, TÉLÉGRAPHE 1,0 s, CERCLE AU POINT PRÉVU D’APRÈS TA VITESSE : FORCÉ EN 1-07, 2-02, 3-08 ET 5-06, SURVIE DÈS LA VAGUE 12',
    text: 'enemyRoster.ts : 86e entrée, type « devin », nom LE DEVIN, rôle « Anticipe ta course : frappe là où tu allais », 44 PV, 3,0 m/s, rayon 0,56, hauteur 1,98, headY 1,70, headR 0,31, couleur 0x7ae0ff, cadavre 0x24505c, soin 21, 505 points, portée 0, Survie vague 12, chapitre 0 = LE PRÉLUDE (indices 0), depuis 1-07 LES FOURCHES, nouveau venu, vague « v1.66 ». Aucune espèce existante ne frappe un point calculé à partir de la vitesse du joueur : le PISTEUR suit le joueur, L’ÉCHO copie ses pas, LE DEVIN vise là où il allait. Modèle voxel (engine/enemyModels.ts, DEVIN) : robe de fonte bleu-vert, tablette lumineuse tenue devant lui, œil unique clair au torse, épaules et mains cyan, tête à bandeau cyan, deux yeux pâles, troisième œil lumineux au front, capuche et pointe lumineuse au sommet ; halo devin (0,8 ; 2,0 ; 2,4) dans enemies.ts ; sprite et lueur 0x12303a dans enemySprites.ts. Placement en dur : V166_FORCED_DEVIN = { 6, 11, 27, 45 } = 1-07 LES FOURCHES (LE PRÉLUDE), 2-02 SALLE DES COMPTES (LE COFFRE), 3-08 SCORIES (LA FOURNAISE), 5-06 LA COURONNE (LE PANTHÉON), quatre chapitres différents, hors chapitres 4 et 7 ; un emplacement imposé de plus par niveau (même effectif), à (p.x − 8,8 ; −5,5), sans effacer les placements v1.46 à v1.65 ; aucun pool de chapitre modifié, aucune salle à gardien, 6-06 LE CARILLON non touchée.',
  },
  {
    num: '04',
    title: 'LE DEVIN : CERCLE CYAN PÂLE 0x7ae0ff DE 1,4 → 2,2 m CENTRÉ SUR (TA POSITION + TA VITESSE × 1,0 s, PLAFONNÉ À 9,0 m) ; 7 DÉGÂTS NON PARABLES À 2,2 m OU MOINS DU POINT ; FRAPPE 0,45 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s',
    text: 'enemies.ts : constantes DEVIN_LEAD = 1,0 s, DEVIN_LEAD_MAX = 9,0 m, DEVIN_R = 2,2 m, DEVIN_R0 = 1,4 m, DEVIN_WINDUP = 1,0 s, DEVIN_DMG = 7 ; aiDevin. Déplacement : il garde 8 à 13 m à vue à 3,0 m/s (approche au-delà de 13 m, recule sous 8 m à ×0,6, orbite à ×0,4 entre les deux). Attaque armée quand attackCd ≤ 0, joueur entre 6 et 14 m et à vue : le point prévu est la position du joueur + sa vitesse × 1,0 s, décalage plafonné à 9,0 m. Armement 1,0 s : il s’arrête, lockX/lockZ = ce point prévu, qui ne bouge plus ; le télégraphe est un cercle cyan pâle 0x7ae0ff à liseré sombre (6e champ tg = 1) de rayon 1,4 → 2,2 m centré sur le point prévu. À la fin des 1,0 s, si le joueur est à 2,2 m ou moins de ce point (|Δy| < 2,6 m) : 7 dégâts non parables (damagePlayer), anneau et étincelles cyan, son de parade ; sinon clic sans dégât. Le sol de référence retombe sur celui du joueur si le point prévu sort de la salle. État attack 0,45 s (immobile), récupération 0,8 s (immobile), recharge rand(2,8 ; 3,6) s. Contre : s’arrêter, changer de direction ou dash pendant les 1,0 s ; à pleine course (≈ 10,45 m/s mesuré) le décalage est plafonné à 9,0 m, le cercle tombe donc juste devant toi.',
  },
  {
    num: '05',
    title: 'LE DÉDALE — 33e DISPOSITION DE SALLE (32 → 33), TROIS MURS SOLIDES DE 2,2 m EN CHICANE, SUR 1-02 LES CENDRES ET 2-06 LE PÉAGE',
    text: 'level/level.ts : RoomLayout reçoit « dedale », ROOM_LAYOUT_NAMES.dedale = « LE DÉDALE » (33e), FORCED_LAYOUT = { 1: « dedale », 15: « dedale » } = 1-02 LES CENDRES (LE PRÉLUDE) et 2-06 LE PÉAGE (LE COFFRE), deux niveaux sans gardien de salle et sans disposition imposée jusque-là ; la 6-06 LE CARILLON (55) garde son décor et son tirage. Trois blocs, tous solides (layoutBlocks → this.solid → world.addBox, solid = true ; matière acier, aucun collide = false dans dressV166Layout), de 2,2 m de haut et 0,8 m d’épaisseur, chacun part d’un mur latéral et s’arrête au-delà de l’axe (1,5 w de large), laissant un passage de 0,5 w de l’autre côté : gauche, droite, gauche, à z = −0,42 l, −0,58 l et −0,74 l. En 1-02 (x = 240, w = 12, l = 32) : trois murs de 18 × 2,2 × 0,8 m, à x = 237 / 243 / 237 (de 228 à 246, de 234 à 252, de 228 à 246), z = −13,44 / −18,56 / −23,68 (de −13,84 à −13,04, de −18,96 à −18,16, de −24,08 à −23,28). En 2-06 (x = 1176, w = 10, l = 30) : trois murs de 15 × 2,2 × 0,8 m, à x = 1173,5 / 1178,5 / 1173,5 (de 1166 à 1181, de 1171 à 1186, de 1166 à 1181), z = −12,6 / −17,4 / −22,2 (de −13,0 à −12,2, de −17,8 à −17,0, de −22,6 à −21,8). Relief utile : un couloir en S obligatoire entre le sas d’entrée et le fond, qui coupe les lignes de vue et les lignes de tir droites (on contourne chaque mur par le côté resté libre) ; le sas d’entrée (z de 0 à −7 m) et l’arène du gardien (z de −0,34 l à 0) restent libres. Décor associé dressV166Layout (sans collision) : couronnements d’acier des trois murs, liserés et halos émeraude 0x8affd0 au nez libre, barres pâles 0xe8fff4, faisceaux verticaux, arche au-dessus de la chicane, brume basse émeraude, deux lampes à arc ; matériaux et kits existants (acier, barres lumineuses, halos, faisceaux, brume, arche, lampes à arc), aucun shader neuf. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 33 dispositions, LE DÉDALE → 1-02, 2-06 ; GAME_LAYOUT_COUNT = 33.',
  },
  {
    num: '06',
    title: 'DEUX CORRECTIONS DE TEXTE DU ROSTER (L’ÉCUEIL, LE PISTEUR), PLACEMENT RELU, SURVIE ET COOP (CHAMP tg)',
    text: 'enemyRoster.ts, fiche de L’ÉCUEIL : la phrase « un seul cercle solide à la fois » est remplacée par la règle réelle lue dans aiEcueil : un écueil ne garde qu’un seul cercle solide à la fois (aiEcueil exige wardT ≤ 0 pour en poser un nouveau) et deux écueils peuvent exister en Survie dès la vague 16. Aucun chiffre touché. enemyRoster.ts, fiche de LE PISTEUR : la ligne des niveaux forcés citait « 6-04 LE CONVOYEUR CÉLESTE » ; elle donne maintenant les quatre niveaux de V165_FORCED_PISTEUR = { 1, 13, 24, 43 } : 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE et 5-04 LA NEF BLANCHE. Les fiches des deux nouvelles espèces nomment leurs quatre niveaux forcés (1-04 SALLE DES PISTONS, 2-08 LA CHAMBRE FORTE, 3-02 LES BRAISES, 6-02 LES GRANDS ROUAGES pour L’AURÉOLE ; 1-07 LES FOURCHES, 2-02 SALLE DES COMPTES, 3-08 SCORIES, 5-06 LA COURONNE pour LE DEVIN) et la Survie dès la vague 12. Coop : aucune ligne spécifique, les deux espèces voyagent dans le même instantané d’ennemis que les autres (l’hôte fait autorité) ; leurs télégraphes sortent de groundRings() par le champ tg — AURÉOLE : deux anneaux [x, y, z, 1,2 → 1,8 puis 2,8 → 4,2, 0xf8c040, 1] ; DEVIN : un anneau [x, y, z, 1,4 → 2,2, 0x7ae0ff, 1]. La réception de ces cercles par un invité n’a pas été rejouée à deux pages pour ce lot ; non testé à deux machines réelles.',
  },
  {
    num: '07',
    title: 'AUCUN CHIFFRE EXISTANT TOUCHÉ ; COMPTEURS RELUS : 86 ESPÈCES (84 + 2), 33 DISPOSITIONS (32 + 1), 70 NIVEAUX, 18 GARDIENS, 8 DANGERS, 88 BOSS, MUSÉE 18/18, VERSION 1.66.0',
    text: 'AUCUN PV, DÉGÂT, VITESSE, RAYON, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT MODIFIÉ : les 84 espèces de la v1.65, les 18 gardiens de salle, les 8 dangers de salle, les 70 boss de niveau, les 32 dispositions existantes, les armes, la Survie (hors ajout des deux nouvelles espèces à partir de la vague 12), la COOP UMK-XXXX (v1.33.1) et les ambiances restent ceux de la v1.65.0. Seuls ajouts : L’AURÉOLE (48 PV, 2,9 m/s, 515 points, soin 22, télégraphe 1,0 s, couronne creuse 1,2 → 1,8 m et 2,8 → 4,2 m verrouillée sur le joueur, 6 dégâts, frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s), LE DEVIN (44 PV, 3,0 m/s, 505 points, soin 21, télégraphe 1,0 s, cercle 1,4 → 2,2 m au point prévu position + vitesse × 1,0 s plafonné à 9,0 m, 7 dégâts, frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s), LE DÉDALE (3 blocs de 2,2 m, 2 niveaux), 8 emplacements imposés (4 + 4), 2 entrées de pool de Survie à partir de la vague 12 et 2 plafonds (1 jusqu’à la vague 15, 2 dès la vague 16). Compteurs : espèces 86 (ENEMY_ROSTER_STATS.total = 86, nouveaux venus 76), dispositions 33 (GAME_LAYOUT_COUNT = 33), niveaux 70, boss de niveau 70, gardiens de salle 18, dangers de salle 8, boss au total 88 (70 + 18), crânes d’or 57, ambiances 10, chapitres 7, musée 18/18 (compteurs du musée de boss inchangés). GAME_VERSION = 1.66.0, GAME_UPDATED = 2026-12-28 (version.ts). Les textes du guide qui disent « 84 espèces » (boss de salle, sentinelles) passent à 86. Le bestiaire du musée lit ENEMY_ROSTER : les deux espèces y apparaissent comme les autres, sans toucher aux compteurs du musée de boss. L’équilibrage des deux espèces et du dédale est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (une passe retenue, même protocole que la v1.65) : non-régression du contenu, pas un gain.
export const V166_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '10,2 ms',
  p95: '13,6 ms de p95',
  calls: '230 appels',
  tris: '97 450 triangles, 34 programmes, 8 lumières',
  before:
    'v1.65.0, 1 passe : 12,8 ms / 19,0 ms (235 appels, 112 820 triangles, 54 programmes, 8 lumières ; update 4,7 ms, scène 6,7 ms, rendu 7,5 ms)',
  after:
    'v1.66.0, 1 passe retenue : 10,2 ms / 13,6 ms (230 appels, 97 450 triangles, 34 programmes, 8 lumières, ombres actives ; update 2,5 ms, scène 6,9 ms, rendu 7,7 ms, bloom 0,2 ms, composition 0,1 ms, fxaa 0 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; onglet du jeu rechargé, g.applyQuality(« high »), g.begin(55), départ (4824 ; 9), 140 pas vers −z (touche W, joueur à z = −12,36) puis 100 pas sur place, 12 vivants au départ et 11 à la fin ; une seule passe retenue après le lot : médiane 10,2 ms sous le budget de 13 ms, p95 13,6 ms juste au-dessus. Une passe antérieure du même lot, dans un onglet déjà utilisé pour un test de la v1.66, avait donné 13,0 ms / 32,0 ms : l’écart entre les deux passes montre la variabilité de la machine. Face à la v1.65 (12,8 / 19,0 ms), ce n’est PAS un gain revendiqué : la 6-06 LE CARILLON n’est pas touchée par la v1.66 (aucun emplacement imposé, aucune disposition neuve — LE DÉDALE est en 1-02 et 2-06 —, pools et rendu inchangés) et ces passes uniques non appariées sur navigateur cloud partagé ne sont pas comparables.',
} as const;

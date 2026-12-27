// VAGUE 66 — raccourci lisible de la v1.55 : les deux captures réelles du build v1.55.0
// (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src : enemyRoster.ts,
// enemies.ts, level/level.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V155_CAPTURE_IDS = ['v155-a', 'v155-b'] as const;

export const V155_SHOTS = V155_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.55 introuvable : ${id}`);
  return capture;
});

export const V155_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'DEUX ESPÈCES NEUVES (68 → 70) : LE PESE-OR (CHAPITRE 5, LE PANTHÉON) ET LA SOUPAPE (CHAPITRE 6, LA MACHINE-MONDE)',
    text: 'enemyRoster.ts : EnemyType gagne « peseor » et « soupape », le roster passe de 68 à 70 entrées, vague « v1.55 » (V155_ENEMY_TYPES, ENEMY_ROSTER_STATS.v155 = 2). LE PESE-OR est une balance de LE PANTHÉON (chapitre 5, ambiance AURORE D’IVOIRE) : elle pèse les pas du joueur entre le verrouillage et la frappe. LA SOUPAPE est une buse de LA MACHINE-MONDE (chapitre 6, ambiance CŒUR DE CUIVRE) : elle verrouille un cercle au sol et ne frappe que les pieds au sol. enemyModels.ts et enemySprites.ts : deux modèles voxel neufs (PESEOR balance dorée, SOUPAPE tambour d’acier à œil magenta). Les deux mécaniques n’existent chez aucune des 68 autres espèces. Aucun chiffre d’équilibrage existant n’est modifié.',
  },
  {
    num: '02',
    title: 'LE PESE-OR — RESTER OU RECULER COÛTE 12 DÉGÂTS ; AVANCER OU SE DÉCALER DE PLUS DE 2,0 m T’EN SORT',
    text: 'enemies.ts (aiPeseor, groundRings ; CFG.peseor) : 38 PV, 3,1 m/s, rayon 0,62 m, hauteur 2,15 m, tête 1,62 m, couleur 0xd8b048, cadavre 0x5a4a1e, soin 22, 520 points. Il garde 9 à 15 m du joueur (orbite à mi-vitesse, 0,5×) et, toutes les 2,8 à 3,6 s, entre 5 et 18 m et à vue, s’arrête, verrouille la position du joueur et son axe et télégraphie 0,9 s deux cercles jaune-vert (0xf4ff4a) : un cercle sous le joueur (rayon 1,4 → 2,0 m) et un grand cercle derrière lui, tangent sous ses pieds (rayon 4,4 → 5,6 m), centré à 5,6 m sur l’axe balance → joueur, donc jusqu’à 11,2 m derrière lui. À la fin des 0,9 s, il pèse tes pas : si tu es resté dans le cercle sous tes pieds (à 2,0 m ou moins du verrou) ou si tu es dans le grand cercle derrière toi (tu as reculé), il frappe : 12 dégâts non parables et une secousse de 0,2 ; sinon, clic sans dégât. Il reste immobile 0,3 s, puis recharge 2,8 à 3,6 s. Avancer de plus de 2,0 m vers lui ou se décaler de plus de 2,0 m sur le côté sans reculer t’en sort ; par l’arrière, seul un dash ou une glissade franchit les 11,2 m. En Survie : vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18). Le plus proche est LE SCELLEUR (chapitre 7, LA PORTE DE CUIVRE), qui pose un sceau de 1,0 m sous le joueur et inflige 12 dégâts avec la règle inverse (rester dedans 1,5 s l’efface, en sortir le fait éclater) : LE PESE-OR, lui, frappe celui qui reste et celui qui recule, et épargne celui qui avance de plus de 2,0 m ou se décale de plus de 2,0 m.',
  },
  {
    num: '03',
    title: 'LA SOUPAPE — UN CERCLE MAGENTA DE 3,2 m AU SOL : 12 DÉGÂTS AU SOL DEDANS, UN SAUT, UN DASH OU UN BLOC À 0,6 m T’EN SORT',
    text: 'enemies.ts (aiSoupape, groundRings ; CFG.soupape) : 44 PV, 3,4 m/s, rayon 0,64 m, hauteur 2,1 m, tête 1,72 m, couleur 0x6a5a62, cadavre 0x30262c, soin 22, 540 points. Elle garde 9 à 14 m du joueur (orbite à mi-vitesse, 0,5×) et, toutes les 2,8 à 3,6 s, entre 5 et 16 m et à vue, s’arrête, verrouille la position du joueur et télégraphie 0,9 s deux cercles magenta (0xff3ad0) concentriques au point verrouillé : extérieur 2,2 → 3,2 m, buse 0,7 → 1,0 m. À la fin des 0,9 s, la vapeur jaillit : 12 dégâts non parables et une secousse de 0,2 à qui se tient à 3,2 m ou moins (distance horizontale) du verrou avec les pieds à moins de 0,6 m au-dessus du sol lu sous LA SOUPAPE (sol lu sous elle par groundAt à sa position, 0,5 m au-dessus de ses pieds) ; sinon, clic sans dégât. Un saut, un dash ou un appui sur un bloc à 0,6 m ou plus passe au-dessus ; hors du cercle aussi. Un saut dure 0,83 s : sauté trop tôt (0,05 s après le début de l’armement), on est retombé à la fin ; sauté à 0,25–0,40 s, on est encore en l’air. Elle reste immobile 0,3 s, puis recharge 2,8 à 3,6 s. En Survie : vague 16 (1 au plus jusqu’à la vague 17, 2 dès la vague 18). Les autres cercles au sol se jugent sans la hauteur : LA LOUPE (chapitre 3) et LE SCELLEUR (chapitre 7) jugent la distance horizontale — sauter ne sort pas de leur cercle. LA SOUPAPE est la seule espèce qui juge la hauteur des pieds du joueur (0,6 m) : c’est la seule qu’un degré de marbre de 0,6 m ou 0,9 m esquive, et un saut bien placé pendant l’armement aussi.',
  },
  {
    num: '04',
    title: '26e DISPOSITION : TERRASSES DE MARBRE EN 5-03 LE CHŒUR DE MARBRE — DU MARBRE ET DE L’OR EXISTANTS, AUCUN SHADER NEUF',
    text: 'level/level.ts : RoomLayout gagne « terrasses » (ROOM_LAYOUT_NAMES.terrasses = TERRASSES DE MARBRE, 26e entrée avec « standard »), posée en dur en 5-03 LE CHŒUR DE MARBRE (42) par FORCED_LAYOUT. layoutBlocks : pour chaque côté (x ± 5,1), trois degrés de marbre de 7,4 m de large (0,3 / 0,6 / 0,9 m ; z = −0,43 l, −0,50 l, −0,57 l) et une balustrade de marbre (x ± 3,9 ; z = −0,27 l ; 0,5 × 1,1 × 0,14 l) : 8 blocs, tous en marbre (blockKind « marble »), escalier central de 2,8 m, sas d’entrée (z de 0 à −7 m) libre. Dressage par dressV155Layout avec les seuls matériaux et aides existants : liserés d’or 0xffd870 sur le nez des marches, couronnement et urnes lumineuses ivoire 0xfff2d8 (addGlow), colonnes engagées de marbre, arche de plafond, puits de lumière froid, brume dorée basse, deux lampes à arc. Aucun shader neuf, aucun matériau neuf. Pour LE PESE-OR : les terrasses ferment le fond de la salle et ne laissent qu’un couloir central de 2,8 m entre l’entrée et le tablier ; la balance qui veut verrouiller tient l’axe de l’escalier. La hauteur ne protège pas de LE PESE-OR (verrou et cercles au sol, frappe jugée en distance horizontale seulement) : un joueur monté sur un degré dans le petit cercle ou dans le grand cercle est frappé comme au sol ; le pas de côté de plus de 2,0 m le long du degré sort du petit cercle, mais reculer d’un degré ne sort pas du grand cercle (5,6 m de rayon).',
  },
  {
    num: '05',
    title: 'PLACEMENT, POOLS, SURVIE, TÉLÉGRAPHES HÔTE ET INVITÉ, COOP',
    text: 'level/level.ts : V155_FORCED pose LE PESE-OR en 5-03 LE CHŒUR DE MARBRE, 5-04 LA NEF BLANCHE, 5-06 LA COURONNE et 5-08 LES MARCHES D’OR, et LA SOUPAPE en 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE et 6-08 LA DYNAMO (sixième emplacement imposé par niveau, à (p.x − 2,5 ; −5,5) ; les niveaux à gardien de salle, les fins de chapitre et la 6-06 LE CARILLON restent sans espèce v1.55 imposée). V155_POOL_CHAPTER ajoute chaque espèce au pool de son chapitre aux paliers 2 à 5 (stage 1 à 4) : le stage vaut plancher((n − 1)/2) pour l’emplacement n du niveau, donc le premier niveau servi par le pool est 5-04 LA NEF BLANCHE (slot 3, stage 1) et 6-04 LE CONVOYEUR CÉLESTE ; 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 6-02 LES GRANDS ROUAGES et 6-03 LA CHAUDIÈRE (slots 1 et 2) restent au stage 0. game.ts : Survie, vague 16 pour les deux espèces (1 au plus jusqu’à la vague 17, 2 dès la vague 18). enemies.ts (groundRings) : les anneaux du PESE-OR (0xf4ff4a : 1,4 → 2,0 m au verrou, 4,4 → 5,6 m centré à 5,6 m derrière) et de LA SOUPAPE (0xff3ad0 : 2,2 → 3,2 m et 0,7 → 1,0 m) sortent de la même fonction pour l’hôte (updateSalleWarnings, pool salleRings borné à 40 anneaux, masqué en qualité BAS) et pour l’invité, par le canal tg du snapshot coop (affichage seul, 10 anneaux au plus par ennemi, 40 au total, updateRemoteRings). Finition : les anneaux des deux espèces passent à opacité 1 et reçoivent un liseré sombre 0x10140a (7 % plus large, 1 cm plus bas ; pools salleSocles et guestSocles bornés à 40, 6e champ du canal tg recopié par netApplyEnemies). Vérifié dans le build v1.55.0 : le snapshot de l’hôte porte les deux anneaux avec leur 6e champ. Aucune zone persistante n’est posée ; les ondes de choc fx.ring de l’impact sont locales à l’hôte, comme pour les autres espèces ; la décision de frappe et les dégâts sont calculés chez l’hôte seulement ; jamais regardé dans une session à deux vraies machines. Compteurs relus : 70 espèces, 85 boss, 15 gardiens, musée 15/15, 26 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres. Ambiances : chapitre 5 LE PANTHÉON = AURORE D’IVOIRE, chapitre 6 LA MACHINE-MONDE = CŒUR DE CUIVRE.',
  },
];

// Chiffres de trame relevés sur le build v1.55.0 en 6-06 HAUTE, même protocole que la v1.54.
export const V155_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '14,7 ms',
  p95: '27,5 ms de p95',
  calls: '247 appels',
  tris: '106 744 triangles',
  programs: '53 programmes',
  before:
    'v1.54 (vague 66) : 11,6 ms / 17,0 ms · 244 appels · 105 688 triangles · 53 programmes (12 ennemis vivants, update 2,6 ms, rendu 8,8 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 12 ennemis vivants au départ, 11 à la fin (non appariée : le pool du chapitre 6 reçoit LA SOUPAPE, le tirage initial change), 1 passe (update 3,9 ms, rendu 10,9 ms)',
};

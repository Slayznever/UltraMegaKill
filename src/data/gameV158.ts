// VAGUE 66 — raccourci lisible de la v1.58 : errata du niveau 23 (3-04 SOUFFLET 03) et du contrôle
// markTree (crânes d'or, objet de lore), deux nouvelles espèces (L'ENRAYEUR, LE SUINTEMENT),
// 27e disposition ESTRADE DES NOYÉS, captures réelles du build v1.58.0 (tête de la galerie
// GAME_CAPTURES) et mesure de non-régression 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (levels.ts, enemyRoster.ts, level.ts, bossData.ts).
// Relu le 2026-12-27 (vague 72 du site) : budget de trame 13 ms (le chat jeu écrivait 14), estrade
// solide (9 blocs de layoutBlocks), 27 crânes à défi sur 57 (dont 5-03), fenêtre de déclenchement
// des deux espèces (5 à 15 m / 6 à 16 m), légendes v158-a et v158-b réécrites d'après les images.

import { GAME_CAPTURES } from './gameCaptures';

export const V158_CAPTURE_IDS = ['v158-a', 'v158-b'] as const;

export const V158_SHOTS = V158_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.58 introuvable : ${id}`);
  return capture;
});

export const V158_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'ERRATA 1 — LE NIVEAU 23 EST 3-04 SOUFFLET 03, PAS « 3-04 LES CLOCHES » ; LES CLOCHES EST LE NIVEAU 33 = 4-04, DANS L’ABÎME, OÙ VEILLE LE SONNEUR',
    text: 'Relu dans game-src/src/game/levels.ts : le niveau 23 est 3-04 SOUFFLET 03 (LA FOURNAISE, ambiance NUIT DE BRAISES ÉTOUFFÉES) ; LES CLOCHES est le niveau 33 = 4-04, dans L’ABÎME, où veille LE SONNEUR. Corrigé dans game-src partout où il s’agissait du niveau 23 : le commentaire au-dessus de l’entrée tambour de bossData.ts (ligne 1803, qui disait encore « L’Abîme a un troisième gardien (chapitre 3, 3-04 LES CLOCHES) ») et le commentaire de la liste ROOM_BOSSES (ligne 1503) ; le commentaire de l’entrée tambour d’enemies.ts disait déjà 3-04 SOUFFLET 03. Plus aucune occurrence de « 3-04 LES CLOCHES » dans game-src ; sur le site, il n’en reste que dans les rappels de l’errata (« pas 3-04 LES CLOCHES »). Les autres occurrences de « LES CLOCHES » dans game-src (4-04, nom de niveau, FONTE DES CLOCHES, disposition cloches, LE SONNEUR) sont justes et n’ont pas été touchées. Les champs chapter: 2 et level: 23 de l’entrée tambour restent ceux de la v1.57.',
  },
  {
    num: '02',
    title: 'ERRATA 2 — markTree REVÉRIFIÉ PAR MATRICES SUR QUATRE AUTRES CRÂNES D’OR (2-02, 3-02, 5-04, 7-02) ; LES CRÂNES À DÉFI (27 SUR 57) NE TOURNENT PAS TANT QU’ILS SONT VERROUILLÉS ; L’OBJET DE LORE N’EXISTE QU’AU PRÉLUDE',
    text: 'Contrôle en jeu sur le build v1.58.0 (window.__bfGame, g.begin(niveau), 0,6 s de level.update, matrice monde d’un enfant du crâne avant / après) : crâne d’or débloqué de 2-02 (niveau 11), 3-02 LES BRAISES (21), 5-04 LA NEF BLANCHE (43), 6-04 (53, déjà contrôlé en v1.57) et 7-02 LES PASSAGES (61) — rotation du parent 0 → 0,96 rad (level.ts : c.mesh.rotation.y += dt * 1,6 ; 1,6 × 0,6 = 0,96), m0 1 → 0,5735, m8 0 → 0,8192 dans les cinq cas. Les cinq sont des crânes sans défi. Les crânes verrouillés portent un défi (cage, caisse dorée, herse de cuivre, engrenage) et leur maillage ne tourne pas tant qu’ils sont verrouillés (level.ts sort de la boucle quand c.locked && ch, avant la rotation) : d’après levels.ts (secretVariantFor + levelHasSecret), 27 des 57 crânes sont à défi (12 cages, 12 caisses, 2 engrenages, 1 herse), dans tous les chapitres — chapitre 5 : 5-02 (41), 5-03 (42), 5-06 (45), 5-08 (47) ; chapitre 7 : 7-04 (63), 7-06 (65), 7-08 (67), 7-10 (69). Non contrôlés en rotation. Objet de lore : le code n’en pose qu’un seul dans tout le jeu (this.secretObject, level.ts ligne 4625, niveau 0 = Prélude) ; il n’y a pas d’objet de lore sur un autre niveau. Relevé sur le Prélude : enfant localY 1,55 fixe, groupe y 0,0466 → −0,0173, enfant y monde 1,5966 → 1,5327, m0 0,4713 → 0,1304, m8 0,882 → 0,9915 en 0,6 s (rotation 0,6 rad/s, oscillation ±0,08 m).',
  },
  {
    num: '03',
    title: 'L’ENRAYEUR — ESPÈCE DE CONTRÔLE, CHAPITRE 7 (LA PORTE DE CUIVRE) : 7-02, 7-05, 7-08, 7-09 ; 40 PV, 3,2 m/s ; CERCLE BLEU 0,95 s, 8 DÉGÂTS, VITESSE ×0,45 PENDANT 3,0 s',
    text: 'Nouvelle espèce de contrôle (enemyRoster.ts, type « enrayeur », 71e espèce) : 40 PV, 3,2 m/s, rayon 0,62 m, hauteur 2,25 m, 22 PV rendus au joueur, 530 points. Posée en dur dans quatre niveaux du chapitre 7 : 7-02 LES PASSAGES (61), 7-05 (64), 7-08 (67) et 7-09 (68), sur un septième emplacement à (p.x + 4,0 ; −5,5) ; entre dans le pool du chapitre 7 à partir du palier 2 (stage 1) et dans la Survie à la vague 18 (1 au plus jusqu’à la vague 19, 2 dès la vague 20). Attaque : il garde 8 à 14 m (approche au-delà de 14 m, recule sous 8 m, orbite entre les deux) et arme son attaque dès que le joueur est à 5 m ou plus et à moins de 15 m, en vue : il s’arrête et verrouille pendant 0,95 s un cercle bleu 0x6ab8ff à liseré sombre (0x10140a) au sol, de 2,0 à 3,0 m de rayon, sur la position du joueur. À la fin des 0,95 s : si le joueur est à 3,0 m ou moins du point verrouillé, 8 dégâts non parables, secousse 0,18 et jambes freinées (vitesse ×0,45 pendant 3,0 s) ; hors du cercle, simple clic sans dégât. Recharge 2,8 à 3,6 s. Contre : sortir du cercle pendant les 0,95 s ou le franchir au dash ; le cercle ne bouge plus après le verrouillage.',
  },
  {
    num: '04',
    title: 'LE SUINTEMENT — ESPÈCE DE ZONE, CHAPITRE 4 (L’ABÎME) : 4-02, 4-03, 4-06, 4-09 ; 48 PV, 2,8 m/s ; CERCLE VERT 0,95 s PUIS FLAQUE 2,4 m PENDANT 4,5 s, 8 DÉGÂTS TOUTES LES 0,6 s',
    text: 'Nouvelle espèce de zone (enemyRoster.ts, type « suintement », 72e espèce) : 48 PV, 2,8 m/s, rayon 0,66 m, hauteur 1,9 m, 22 PV rendus au joueur, 560 points. Posée en dur dans quatre niveaux du chapitre 4 : 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-06 SANS FOND (35) et 4-09 (38), sur un septième emplacement à (p.x + 4,0 ; −5,5) ; entre dans le pool du chapitre 4 à partir du palier 2 (stage 1) et dans la Survie à la vague 18 (1 au plus jusqu’à la vague 19, 2 dès la vague 20). Attaque : il garde 9 à 15 m (approche au-delà de 15 m, recule sous 9 m, orbite entre les deux) et arme son attaque dès que le joueur est à 6 m ou plus et à moins de 16 m, en vue : il s’arrête et verrouille pendant 0,95 s un cercle vert 0x9aff6a à liseré sombre (0x10140a) de 1,4 à 2,4 m de rayon au sol sur la position du joueur. À la fin des 0,95 s, le cercle devient une flaque persistante de 2,4 m qui reste 4,5 s et frappe 8 dégâts non parables toutes les 0,6 s tant que le joueur est dedans (le premier coup tombe dès qu’il est dedans ; le délai de 0,6 s est porté par l’ennemi, donc une seule de ses flaques frappe à la fois) ; elle juge la distance au sol, pas la hauteur : sauter ne suffit pas, il faut sortir du cercle. Recharge 3,2 à 4,0 s. Contre : sortir du cercle pendant les 0,95 s, ou sortir de la flaque dès qu’elle se pose. Les deux espèces ont leur modèle voxel (engine/enemyModels.ts) et leurs teintes de halo (engine/enemySprites.ts : 0x16283a pour L’ENRAYEUR, 0x1c3a14 pour LE SUINTEMENT).',
  },
  {
    num: '05',
    title: 'ESTRADE DES NOYÉS — 27e DISPOSITION DE SALLE, CHAPITRE 4 (L’ABÎME) : 4-02 LES FOSSES ET 4-06 SANS FOND',
    text: 'Nouvelle disposition « estrade » (level/level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 31 et 35, layoutBlocks, dressV158Layout), 27e du jeu : une estrade de basalte carrée de 5,6 m de côté et 0,55 m de haut au centre de la salle (z = −0,52 l), portant deux piliers de 1,0 m sur 2,1 m de haut à x ± 1,75 ; deux degrés d’accès côté entrée, de 3,6 m de large (0,28 m à cz + 4,15 et 0,42 m à cz + 3,25) ; quatre blocs de couvert bas de 1,8 m sur 0,95 m sur 1,8 m sur les flancs, à x ± (w − 2,2) et z = −0,36 l puis −0,74 l. Ces neuf blocs sont solides (layoutBlocks, collision) ; le décor ajouté par dressV158Layout (tablettes, liserés, halos, faisceau, brume, arche, lampes) est posé sans collision (collide = false). L’axe central (entrée → estrade) et l’arène du gardien (z de −0,34 l à 0) restent libres. Avant la v1.58, 4-02 était tirée en HALLE AUX CUVES et 4-06 en GALERIES SURÉLEVÉES ; les deux sont maintenant imposées en ESTRADE DES NOYÉS et sortent de ces deux listes. Intérêt de combat : l’estrade et ses degrés donnent du relief au centre (on monte, on se met à couvert derrière les piliers, on domine l’arène), les quatre blocs coupent les lignes de tir sur les flancs. Matériaux et kits existants (basalte « abyss », barres lumineuses turquoise 0x45f0d0 et pâle 0xcfc0ee, halos, faisceau froid, brume, arche de basalte, deux lampes à arc), aucun shader neuf ; la 6-06 garde son décor. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 27 dispositions, estrade: ESTRADE DES NOYÉS → 4-02, 4-06.',
  },
  {
    num: '06',
    title: 'COOP, GARDIENS ET LE TAMBOUR INTACTS ; AUCUN PV, DÉGÂT, CADENCE NI SEUIL EXISTANT TOUCHÉ',
    text: 'Aucun PV, dégât, cadence, seuil ni vitesse des 70 espèces précédentes, des 70 boss de niveau et des 16 gardiens de salle n’est modifié ; LE TAMBOUR (3-04 SOUFFLET 03) et les quinze autres gardiens restent tels quels, le coop UMK-XXXX et le parcours ne changent pas. Seuls ajouts : L’ENRAYEUR, LE SUINTEMENT et ESTRADE DES NOYÉS, avec leurs chiffres propres (donnés ci-dessus). Coop : aucune ligne de coop spécifique n’a été ajoutée ; les deux espèces passent par le même instantané d’ennemis que les autres (l’hôte fait autorité, l’invité reçoit l’état et les télégraphes au sol par le champ tg, cercles de L’ENRAYEUR et flaques du SUINTEMENT compris). Non testé à deux machines réelles, comme depuis la v1.33.1.',
  },
  {
    num: '07',
    title: 'COMPTEURS RELUS : 72 ESPÈCES (70 + 2), 27 DISPOSITIONS, 70 NIVEAUX, 70 BOSS DE NIVEAU, 16 GARDIENS, 86 BOSS AU TOTAL, 57 CRÂNES, MUSÉE 16/16, VERSION 1.58.0',
    text: 'Espèces : 72 (enemyRoster.ts : 70 de la v1.57 + L’ENRAYEUR 71e + LE SUINTEMENT 72e). Dispositions : 27 (GAME_LAYOUT_COUNT et gameLayouts.ts : 26 + ESTRADE DES NOYÉS). Niveaux : 70, boss de niveau : 70, gardiens de salle : 16 (ROOM_BOSSES), boss au total : 86 (70 + 16), crânes d’or : 57, ambiances : 10, musée : 16/16 (lu dans ROOM_BOSSES.length), chapitres : 7. GAME_VERSION = 1.58.0 (version.ts) et GAME_UPDATED = 2026-12-27. Le bestiaire du guide lit ENEMY_ROSTER_STATS.total : il affiche 72, dont 2 nouvelles (v1.58). L’équilibrage des deux nouvelles espèces (PV, portée de garde, recharge, durée du frein et de la flaque) est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure de non-régression 6-06 LE CARILLON en HAUTE (une passe, même protocole que la v1.57).
export const V158_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '9,1 ms',
  p95: '19,2 ms de p95',
  calls: '226 appels',
  tris: '99 788 triangles, 52 programmes, 8 lumières',
  before:
    'v1.57.0, 1 passe : 14,7 ms / 18,9 ms (236 appels, 101 492 triangles, 55 programmes, 8 lumières, 12 vivants au départ, 11 à la fin)',
  after:
    'v1.58.0, 1 passe : 9,1 ms / 19,2 ms (226 appels, 99 788 triangles, 52 programmes, 8 lumières, 12 vivants au départ, 11 à la fin, MARTYR tombé)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; graine Math.random = 20261227, g.applyQuality(« high »), g.begin(55), 140 pas de marche de z = 6 à z = −10 puis 100 pas sur place ; une seule passe après le lot, mesure de non-régression et non un gain ; la 6-06 n’est pas touchée par le lot',
};

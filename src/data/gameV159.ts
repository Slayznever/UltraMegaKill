// VAGUE 66 — raccourci lisible de la v1.59 : deux nouvelles espèces (LE BOUTOIR, LA RONDE),
// 28e disposition COULOIR DES MARTYRS, captures réelles du build v1.59.0 (tête de la galerie
// GAME_CAPTURES) et mesure de non-régression 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (levels.ts, enemyRoster.ts, level.ts, enemies.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V159_CAPTURE_IDS = ['v159-a', 'v159-b'] as const;

export const V159_SHOTS = V159_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.59 introuvable : ${id}`);
  return capture;
});

export const V159_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE BOUTOIR — ESPÈCE DE CHARGE, CHAPITRE 3 (LA FOURNAISE) : 3-03 LE CREUSET, 3-05 LA COULÉE, 3-07 LE MARTEAU, 3-08 SCORIES ; 52 PV, 3,0 m/s ; COULOIR ROUGE 0,95 s, CHARGE 19 m/s SUR 16 m, 15 DÉGÂTS',
    text: 'Nouvelle espèce de charge (enemyRoster.ts, type « boutoir », 73e espèce) : 52 PV, 3,0 m/s, rayon 0,66 m, hauteur 2,2 m, headY 1,94, headR 0,34, couleur 0xb0543a, cadavre 0x4a2418, 22 PV rendus au joueur, 540 points. Posée en dur dans quatre niveaux de LA FOURNAISE : 3-03 LE CREUSET (22), 3-05 LA COULÉE (24), 3-07 LE MARTEAU (26) et 3-08 SCORIES (27), sur un huitième emplacement imposé à (p.x − 4,0 ; −5,5) ; entre dans le pool du chapitre 3 (index 2) à partir du palier 2 (stage 1) et dans la Survie à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Attaque : il garde 8 à 14 m (approche au-delà de 14 m, recule sous 8 m, orbite à ×0,5 entre les deux) et arme son attaque dès que le joueur est à 5 m ou plus et à moins de 16 m, en vue : il s’arrête, se tourne vers le joueur et verrouille pendant 0,95 s un couloir rouge 0xff5a3c à liseré sombre (0x10140a) au sol, droit devant lui jusqu’à 16 m : six cercles de 1,0 à 1,5 m de rayon, centrés à 2,4 / 5,0 / 7,6 / 10,2 / 12,8 et 15,4 m. À la fin des 0,95 s, il charge droit devant lui à 19 m/s sur 16 m (il ne tourne plus ; il s’arrête aussi au mur ou au bout de 1,4 s) : quiconque est à 1,9 m ou moins de lui pendant la charge prend 15 dégâts non parables, une poussée de 12 et une secousse de 0,36, une seule fois par charge. Il reste ensuite 1,0 s sans bouger, vulnérable, puis recharge 3,0 à 3,8 s. Contre : sortir du couloir pendant les 0,95 s (le couloir ne bouge plus après le verrouillage, un pas de côté suffit, le dash traverse) ou le contourner par le flanc pendant la charge.',
  },
  {
    num: '02',
    title: 'LA RONDE — TROIS CERCLES D’AFFILÉE, CHAPITRE 6 (LA MACHINE-MONDE) : 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE, 6-08 LA DYNAMO ; 44 PV, 2,9 m/s ; 0,95 s PAR CERCLE, 8 DÉGÂTS PAR CERCLE',
    text: 'Nouvelle espèce à triple verrou (enemyRoster.ts, type « ronde », 74e espèce) : 44 PV, 2,9 m/s, rayon 0,6 m, hauteur 2,05 m, headY 1,64, headR 0,32, couleur 0x7a6ab0, cadavre 0x2c2448, 22 PV rendus au joueur, 560 points. Posée en dur dans quatre niveaux de LA MACHINE-MONDE : 6-02 LES GRANDS ROUAGES (51), 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L’HORLOGE MÈRE (54) et 6-08 LA DYNAMO (57), sur le même huitième emplacement imposé à (p.x − 4,0 ; −5,5) ; entre dans le pool du chapitre 6 (index 5) à partir du palier 2 (stage 1) et dans la Survie à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Attaque : elle garde 9 à 14 m (approche au-delà de 14 m, recule sous 9 m, orbite à ×0,5) et arme son attaque dès que le joueur est à 5 m ou plus et à moins de 15 m, en vue : elle s’arrête et verrouille un premier cercle violet 0xc9a0ff à liseré sombre (0x10140a) au sol, sur la position du joueur, pendant 0,95 s (rayon 1,4 → 2,4 m). À la fin des 0,95 s, si le joueur est à 2,4 m ou moins du point verrouillé, il prend 8 dégâts non parables et une secousse de 0,12 ; hors du cercle, simple clic. Elle verrouille aussitôt un deuxième cercle sur la nouvelle position du joueur, 0,95 s, puis un troisième : trois cercles d’affilée, un par 0,95 s (24 dégâts si le joueur ne bouge jamais). Après le troisième, elle reste 0,35 s sans bouger, puis recharge 3,0 à 3,8 s. Contre : bouger sans arrêt ; chaque cercle est verrouillé là où le joueur se trouve au moment où le précédent se referme et ne bouge plus ensuite ; marcher ou dash hors des 2,4 m à chaque battement.',
  },
  {
    num: '03',
    title: 'COULOIR DES MARTYRS — 28e DISPOSITION DE SALLE, CHAPITRE 5 (LE PANTHÉON) : 5-02 LES COLONNES ET 5-06 LA COURONNE',
    text: 'Nouvelle disposition « martyrs » (level/level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT 41 et 45, layoutBlocks, dressV159Layout), 28e du jeu : deux murs de marbre de 1,15 m de haut et 0,8 m d’épaisseur à x ± 2,2 m, du z = −0,42 l au z = −0,72 l, forment un couloir central de 3,6 m de large, ouvert aux deux bouts ; un muret de couvert de 0,95 m (3,2 m de large) se dresse derrière le couloir, à 4 m à gauche du centre (x − 4,0 m) et z = −0,80 l ; sur le flanc droit, une galerie surélevée de 0,95 m (2,8 m de large, z de −0,43 l à −0,73 l, à x + (w − 1,8)) se gravit par deux degrés de 0,64 m puis 0,32 m côté entrée (z = −0,43 l + 0,5 et + 1,4) ; sur le flanc gauche, deux blocs de couvert bas de 0,95 m (1,6 m de côté) à x − (w − 2,2), z = −0,46 l et −0,70 l. Ces huit blocs sont solides (layoutBlocks, matière « marble », collision) ; le décor ajouté par dressV159Layout (tablettes de marbre, liserés d’or 0xffd870 et d’ivoire 0xfff2d8, poteaux à urne lumineuse aux extrémités des murs, garde-corps de la galerie, piliers de salle, arche de marbre, faisceau froid, brume dorée, deux lampes à arc) est posé sans collision (collide = false). Le sas d’entrée (z de 0 à −7 m) et l’arène du gardien (z de −0,34 l à 0) restent libres. Avant la v1.59, ni 5-02 ni 5-06 n’avaient de disposition imposée : 5-02 était tirée en COULOIR CENTRAL et 5-06 en SALLE OUVERTE. Intérêt de combat : le couloir central de 3,6 m est un vrai couloir (couvert de 1,15 m sur les deux flancs, on s’y engage au pas de course), la galerie de 0,95 m donne une hauteur sur le flanc droit (atteinte par deux degrés, on domine la nef), et le muret de 0,95 m plus les deux blocs de 0,95 m coupent les lignes de tir au-delà du couloir. Matériaux et kits existants (marbre, or, ivoire, barres lumineuses, halos, faisceau, brume, arche, lampes à arc, piliers), aucun shader neuf ; la 6-06 garde son décor. src/data/gameLayouts.ts régénéré par scripts/generate-layouts.mjs : 28 dispositions, martyrs: COULOIR DES MARTYRS → 5-02, 5-06.',
  },
  {
    num: '04',
    title: 'SALLE TRAVERSÉE À PIED JUSQU’AU PORTAIL (5-02 LES COLONNES, DISPOSITION COULOIR DES MARTYRS) ET LES DEUX ESPÈCES TUÉES EN JEU',
    text: 'Salle 5-02 LES COLONNES (niveau 41, disposition martyrs, longueur l = 32 m, x = 3888) : au build v1.59.0, le joueur marche de l’entrée (3888 ; 9) jusqu’à la porte scellée (3888 ; −29,47) en ligne droite par le couloir central (z de −13,44 à −23,04 : à 1,0 s il est à z = −0,7, à 2,5 s à z = −16,4, à 3,5 s à z = −26,9, il ressort du couloir sans obstacle) ; il butte sur le pédestal central de l’interrupteur (x = 3888, z = −30,3) et non sur un mur de la disposition. Les trois interrupteurs de la salle sont touchés (level.damageBox, le point d’entrée des dégâts du niveau), la porte s’ouvre (y 0 → 8), le boss de niveau LE PORTIER DU CIEL (warden, 203 PV) est invoqué puis tué (takeDamage, source railcannon), le portail s’allume ; le joueur contourne le pédestal, rejoint le portail (3888,15 ; −38,63) et le niveau se termine : « NIVEAU TERMINÉ », pendingComplete niveau 41, temps de jeu 33 s. Les deux espèces neuves sont tuées à l’arme de départ en jeu (g.update, viseur sur la tête, tir maintenu) : LE BOUTOIR (52 PV) en 81 images (1,35 s), LA RONDE (44 PV) en 65 images (1,08 s), 1 élimination comptée à chaque fois.',
  },
  {
    num: '05',
    title: 'COOP, GARDIENS, DISPOSITIONS ET TAMBOUR INTACTS ; AUCUN PV, DÉGÂT, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT TOUCHÉ',
    text: 'Aucun PV, dégât, cadence, seuil, vitesse, récompense ni temps des 72 espèces précédentes, des 70 boss de niveau et des 16 gardiens de salle n’est modifié ; LE TAMBOUR (3-04 SOUFFLET 03) et les quinze autres gardiens restent tels quels, la COOP UMK-XXXX et le parcours ne changent pas. Seuls ajouts : LE BOUTOIR, LA RONDE et COULOIR DES MARTYRS, avec leurs chiffres propres (donnés ci-dessus). Coop : aucune ligne de coop spécifique n’a été ajoutée ; les deux espèces passent par le même instantané d’ennemis que les autres (l’hôte fait autorité, l’invité reçoit l’état et les télégraphes au sol par le champ tg : les six cercles du couloir de LE BOUTOIR et le cercle de LA RONDE, liseré sombre compris). Vérifié sur l’instantané de l’hôte pendant les armements (tg présent pour les deux) ; non testé à deux machines réelles, comme depuis la v1.33.1.',
  },
  {
    num: '06',
    title: 'COMPTEURS RELUS : 74 ESPÈCES (72 + 2), 28 DISPOSITIONS, 70 NIVEAUX, 70 BOSS DE NIVEAU, 16 GARDIENS, 86 BOSS AU TOTAL, 57 CRÂNES, 10 AMBIANCES, MUSÉE 16/16, VERSION 1.59.0',
    text: 'Espèces : 74 (enemyRoster.ts : 72 de la v1.58 + LE BOUTOIR 73e + LA RONDE 74e). Dispositions : 28 (GAME_LAYOUT_COUNT et gameLayouts.ts : 27 + COULOIR DES MARTYRS). Niveaux : 70, boss de niveau : 70, gardiens de salle : 16 (ROOM_BOSSES), boss au total : 86 (70 + 16), crânes d’or : 57, ambiances : 10, musée : 16/16, chapitres : 7. GAME_VERSION = 1.59.0 (version.ts) et GAME_UPDATED = 2026-12-27. Le bestiaire du guide lit ENEMY_ROSTER_STATS.total : il affiche 74, dont 2 nouvelles (v1.59). L’équilibrage des deux nouvelles espèces (PV, portée de garde, recharge, durée de la charge et des trois battements) est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure de non-régression 6-06 LE CARILLON en HAUTE (une passe, même protocole que la v1.58).
export const V159_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '11,4 ms',
  p95: '16,0 ms de p95',
  calls: '249 appels',
  tris: '98 620 triangles, 53 programmes, 8 lumières',
  before:
    'v1.58.0, 1 passe : 9,1 ms / 19,2 ms (226 appels, 99 788 triangles, 52 programmes, 8 lumières, 12 vivants au départ, 11 à la fin)',
  after:
    'v1.59.0, 1 passe : 11,4 ms / 16,0 ms (249 appels, 98 620 triangles, 53 programmes, 8 lumières, 12 vivants au départ, 10 à la fin ; update 3,2 ms, scène 8,4 ms, rendu 8,6 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; graine Math.random = 20261227, g.applyQuality(« high »), g.begin(55), 140 pas de marche de z = 6 à z = −10 puis 100 pas sur place ; une seule passe après le lot, mesure de non-régression sous le budget de 13 ms et non un gain ; la 6-06 n’est pas touchée par la disposition ni par un placement imposé, mais le pool du chapitre 6 (LA MACHINE-MONDE) reçoit LA RONDE à partir du palier 2, donc son tirage aléatoire peut changer',
};

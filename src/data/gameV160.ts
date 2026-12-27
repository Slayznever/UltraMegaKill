// VAGUE 66 — raccourci lisible de la v1.60 : deux nouvelles espèces (LE MORTIER, LE CHANTRE),
// 17e gardien de salle LE NOYEUR, captures réelles du build v1.60.0 (tête de la galerie
// GAME_CAPTURES) et mesure de non-régression 6-06 HAUTE.
// Noms et chiffres relus dans game-src/src/game (levels.ts, enemyRoster.ts, bossData.ts, level.ts, enemies.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V160_CAPTURE_IDS = ['v160-a', 'v160-b'] as const;

export const V160_SHOTS = V160_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.60 introuvable : ${id}`);
  return capture;
});

export const V160_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE MORTIER — ARTILLERIE EN CLOCHE PAR-DESSUS LE COUVERT, CHAPITRE 4 (L’ABÎME) : 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-06 SANS FOND, 4-09 LA DERNIÈRE PORTE ; 44 PV, 2,6 m/s ; TÉLÉGRAPHE 1,05 s, OBUS 0,75 s, 16 DÉGÂTS',
    text: 'Nouvelle espèce d’artillerie (enemyRoster.ts, type « mortier », 75e espèce) : 44 PV, 2,6 m/s, rayon 0,68 m, hauteur 2,2 m, headY 1,86, headR 0,34, couleur 0xc87830, cadavre 0x5a3214, 22 PV rendus au joueur, 550 points, portée 24 m. Posée en dur dans quatre niveaux de L’ABÎME : 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-06 SANS FOND (35) et 4-09 LA DERNIÈRE PORTE (38), sur un neuvième emplacement imposé à (p.x + 5,5 ; −5,5) ; entre dans le pool du chapitre 4 (index 3) à partir du palier 2 (stage 1) et dans la Survie à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Attaque : il garde 10 à 18 m (approche au-delà de 18 m, recule sous 10 m, orbite à ×0,5 entre les deux). Il n’a pas besoin de ligne de vue : dès que sa recharge est à zéro et que le joueur est à 6 m ou plus et à moins de 24 m, il s’arrête, verrouille la position du joueur et télégraphie 1,05 s un cercle ambre 0xffb040 à liseré sombre (0x10140a) au sol, rayon 1,6 → 2,8 m (jaune pâle 0xffe08a dans le dernier temps), centré sur l’endroit verrouillé. À la fin des 1,05 s, il tire un obus en cloche (dropLob : vol 0,75 s, rayon 2,8 m, 16 dégâts, couleur 0xffb040) qui passe par-dessus les murs et les couverts et retombe sur ce cercle : le joueur prend 16 dégâts non parables au centre, soit 16 × (0,65 + 0,35 × (1 − d / 2,8)) selon sa distance d au point d’impact, une seule fois par obus. État attack 0,9 s, puis recharge 3,0 à 3,8 s. Contre : le cercle est verrouillé sur la position du joueur au début de l’armement et ne bouge plus ; un pas de côté de plus de 2,8 m suffit, et le couvert ne protège pas (l’obus passe au-dessus). L’obus est un orbe en cloche du même pool que celui du JETEUR, mais non parable.',
  },
  {
    num: '02',
    title: 'LE CHANTRE — SOUTIEN QUI RENFORCE LES ALLIÉS PROCHES, CHAPITRE 5 (LE PANTHÉON) : 5-02 LES COLONNES, 5-04 LA NEF BLANCHE, 5-07 LE TRÔNE VIDE, 5-08 LES MARCHES D’OR ; 42 PV, 3,0 m/s ; TÉLÉGRAPHE 1,0 s, RENFORT 24 POINTS PENDANT 6,0 s',
    text: 'Nouvelle espèce de soutien (enemyRoster.ts, type « chantre », 76e espèce) : 42 PV, 3,0 m/s, rayon 0,62 m, hauteur 2,15 m, headY 1,84, headR 0,34, couleur 0xe0c060, cadavre 0x5c4a1c, 22 PV rendus au joueur, 560 points. Posée en dur dans quatre niveaux du PANTHÉON : 5-02 LES COLONNES (41), 5-04 LA NEF BLANCHE (43), 5-07 LE TRÔNE VIDE (46) et 5-08 LES MARCHES D’OR (47), sur le même neuvième emplacement imposé à (p.x + 5,5 ; −5,5) ; entre dans le pool du chapitre 5 (index 4) à partir du palier 2 (stage 1) et dans la Survie à la vague 12 (1 au plus jusqu’à la vague 15, 2 dès la vague 16). Il ne frappe pas : il garde 9 à 15 m (approche au-delà de 15 m, recule sous 9 m, orbite à ×0,5). Dès que sa recharge est à zéro et qu’un allié vivant (hors gardien de salle, boss, cible et sentinelle, et hors lui-même) se tient à 7,0 m ou moins de lui, avec moins de 2,5 m d’écart de hauteur, sans renfort en cours, il s’arrête et télégraphie 1,0 s un cercle doré 0xffe070 à liseré sombre (0x10140a) au sol autour de lui, rayon 2,0 → 7,0 m. À la fin des 1,0 s, le chant lie jusqu’à quatre alliés vivants dans les 7,0 m (hors gardien de salle, boss, cible, sentinelle et lui-même) : chacun reçoit un RENFORT de 24 points qui dure 6,0 s, absorbe les dégâts suivants avant les PV et s’affiche par un anneau doré 0xffe070 à liseré sombre à ses pieds (rayon rayon de l’allié + 0,45 m), en plus d’un éclat doré. Un allié déjà renforcé ne le reçoit pas ; lui-même n’est jamais renforcé. État attack 0,4 s puis recharge 4,0 à 5,0 s (1,0 à 1,5 s si personne n’a été lié). Contre : couper le chantre en premier ; l’anneau doré sous un ennemi montre les 24 points de renfort et leurs 6,0 s (un renfort tombé à zéro ne revient qu’au prochain chant), et le cercle de 7,0 m montre la portée du chant.',
  },
  {
    num: '03',
    title: 'LE NOYEUR — 17e GARDIEN DE SALLE, 4-07 LE SILENCE (L’ABÎME) : 325 PV, TYPE ZONE, MARÉE, BOURBIER, CRUE À 50 % PUIS NOYADE ; SOIN +40 PV, 1 500 POINTS',
    text: 'Nouveau gardien de salle (bossData.ts, 17e entrée ROOM_BOSSES, id « noyeur », nom LE NOYEUR, sous-titre « Noyeur du silence », chapitre 4 (L’ABÎME, index 0..6 : 3), niveau 36 = 4-07 LE SILENCE, 325 PV, attackType zone, attackTypes [zone, controle], récompense soin +40 PV ; enemies.ts : variante de salle « noyeur », code coop 17, aiSalleNoyeur, startNoyeurAttack, teintes de salle 0x8ad8ff ; game.ts : titre du musée v1.26–v1.60 et liste à 17 entrées dont 4-07). 4-07 LE SILENCE n’avait pas de gardien : L’ABÎME en avait trois (4-04 LE SONNEUR, 4-05 LE BRISEUR, 4-08 L’ŒIL DE LA FAILLE) ; il en a maintenant quatre, comme LA FOURNAISE et LA MACHINE-MONDE. Errata : le chat jeu écrivait « chapitre 3 » ; levels.ts range L’ABÎME en chapitre 4 (4-01 à 4-10, index 3) et 4-07 LE SILENCE est le niveau 36 ; le champ chapter: 3 de bossData.ts est l’index 0..6, pas le numéro du chapitre. Mécanique de salle : la herse commune (zDoor = −0,34 × longueur), la barre de vie nommée, la mort, la récompense (soin +40 PV, 1 500 points de base) et le musée (17e boss de salle) ; la mécanique propre au gardien est une PHASE imposée par ses PV : tant qu’il a plus de la moitié de ses PV, il n’utilise que MARÉE et BOURBIER et recharge en 1,6 à 2,2 s ; à 50 % de ses PV ou moins, CRUE (télégraphe 1,0 s, cercle bleu 0x8ad8ff à liseré sombre qui grandit de 1,4 à 9,0 m) le fait passer en phase 2 : il gagne NOYADE et sa recharge passe à 1,3 à 1,8 s. MARÉE : télégraphe 0,95 s (quatre cercles bleus à 2,4 / 4,6 / 6,8 / 9,0 m), puis une onde part de lui et grandit de 2,4 à 9,0 m en 1,0 s (6,6 m/s) : 12 dégâts non parables au passage du front (un seul coup par MARÉE ; sauter à 0,85 m ou plus ou sortir des 9,0 m l’évite). BOURBIER : télégraphe 1,0 s (quatre cercles bleus 0x6ad0ff de 1,9 m verrouillés au sol : sous le joueur puis trois autour), 11 dégâts non parables si le joueur est dans un cercle. NOYADE (phase 2) : télégraphe 1,05 s (cercle bleu 0x5a9aff de 3,4 m sous le joueur), 15 dégâts non parables. Après chaque attaque, état attack 0,45 s puis récupération 1,4 s (anneau doré 1,5 → 2,5 m, dégâts subis ×1,5 pendant la récupération). Les attaques ne font mal qu’à la fin de leur télégraphe (0,95 s à 1,05 s) ; télégraphes dessinés au sol chez l’hôte et transmis à l’invité par le champ tg (groundRings), variante transmise par le code coop 17.',
  },
  {
    num: '04',
    title: 'PLACEMENT RELU EN JEU : LES DEUX ESPÈCES DANS LEURS HUIT NIVEAUX, LE NOYEUR EN 4-07 LE SILENCE, MUSÉE 17/17',
    text: 'Contrôlé en jeu sur le build v1.60.0 (window.__bfGame, boucle rAF coupée, g.begin) : LE MORTIER apparaît à (p.x + 5,5 ; −5,5) en 4-02 LES FOSSES (2189,5 ; −5,5), 4-03 LE LAC NOIR (2261,5 ; −5,5), 4-06 SANS FOND (2477,5 ; −5,5) et 4-09 LA DERNIÈRE PORTE (2693,5 ; −5,5) ; LE CHANTRE à (p.x + 5,5 ; −5,5) en 5-02 LES COLONNES (3893,5 ; −5,5), 5-04 LA NEF BLANCHE (4037,5 ; −5,5), 5-07 LE TRÔNE VIDE (4253,5 ; −5,5) et 5-08 LES MARCHES D’OR (4325,5 ; −5,5) ; l’emplacement forcé remplace un ennemi de la salle : en 4-02 le tirage l’a fait élite, LE MORTIER y a 88 PV (44 × 2, comme toute élite) et 0,748 m de rayon (0,68 × 1,1) ; en 5-02 LE CHANTRE n’est pas élite et a ses 42 PV. En 4-07 LE SILENCE (niveau 36, index 16) : le joueur passe le seuil (z ≤ zDoor + 2 m), la herse tombe, LE NOYEUR surgit à (2544 ; −4,5) avec 325 PV, variante « noyeur », phase 1. Musée : après la mort du gardien, roomDefeated contient l’index 16 ; avec les seize autres gardiens, la section « BOSS DE SALLE (v1.26–v1.60) » affiche 17/17 VAINCUS, 17 fiches, dont 4-07 dans la liste des dix-sept niveaux.',
  },
  {
    num: '05',
    title: 'COOP, GARDIENS ET ESPÈCES EXISTANTS INTACTS ; AUCUN PV, DÉGÂT, CADENCE, SEUIL, RÉCOMPENSE NI TEMPS EXISTANT TOUCHÉ',
    text: 'Aucun PV, dégât, cadence, seuil, vitesse, récompense ni temps des 74 espèces précédentes, des 70 boss de niveau et des 16 gardiens de salle n’est modifié ; LE TAMBOUR (3-04 SOUFFLET 03) et les quinze autres gardiens restent tels quels, la COOP UMK-XXXX et le parcours ne changent pas. Seuls ajouts : LE MORTIER, LE CHANTRE et LE NOYEUR, avec leurs chiffres propres (donnés ci-dessus), plus une ligne de pool en Survie (vague 12 : mortier et chantre) et le 17e emplacement dans le musée. Coop : aucune ligne de coop spécifique n’a été ajoutée pour les deux espèces ; elles passent par le même instantané d’ennemis que les autres (l’hôte fait autorité, l’invité reçoit l’état et les télégraphes au sol par le champ tg : le cercle ambre de LE MORTIER, le cercle doré de LE CHANTRE et, pour tout ennemi renforcé, l’anneau doré du renfort). LE NOYEUR est diffusé chez l’invité avec sa variante (code 17) et ses télégraphes par le même champ tg ; la vérification directe de l’instantané coop de l’hôte n’a pas été refaite pour ce lot (voir la limite en fin de section). Non testé à deux machines réelles, comme depuis la v1.33.1.',
  },
  {
    num: '06',
    title: 'COMPTEURS RELUS : 76 ESPÈCES (74 + 2), 28 DISPOSITIONS, 70 NIVEAUX, 70 BOSS DE NIVEAU, 17 GARDIENS, 87 BOSS AU TOTAL, 57 CRÂNES, 10 AMBIANCES, MUSÉE 17/17, VERSION 1.60.0',
    text: 'Espèces : 76 (enemyRoster.ts : 74 de la v1.59 + LE MORTIER 75e + LE CHANTRE 76e). Dispositions : 28 (inchangées, GAME_LAYOUT_COUNT et gameLayouts.ts). Niveaux : 70, boss de niveau : 70, gardiens de salle : 17 (ROOM_BOSSES, 16 + LE NOYEUR), boss au total : 87 (70 + 17), crânes d’or : 57, ambiances : 10, musée : 17/17, chapitres : 7. GAME_VERSION = 1.60.0 (version.ts) et GAME_UPDATED = 2026-12-27. Le bestiaire du guide lit ENEMY_ROSTER_STATS.total : il affiche 76, dont 2 nouvelles (v1.60) ; la section des gardiens lit ROOM_BOSSES : 17 cartes, 87 boss au total. L’équilibrage des deux nouvelles espèces (PV, garde, recharge, durée des télégraphes) et du NOYEUR (325 PV, 12 / 11 / 15 dégâts, recharge 1,6 à 2,2 s puis 1,3 à 1,8 s) est un choix de lot, à juger en jeu manuel.',
  },
];

// Mesure de non-régression 6-06 LE CARILLON en HAUTE (une passe, même protocole que la v1.59).
export const V160_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  budget: '13 ms',
  median: '7,2 ms',
  p95: '8,8 ms de p95',
  calls: '250 appels',
  tris: '99 582 triangles, 53 programmes, 8 lumières',
  before:
    'v1.59.0, 1 passe : 11,4 ms / 16,0 ms (249 appels, 98 620 triangles, 53 programmes, 8 lumières, 12 vivants au départ, 10 à la fin)',
  after:
    'v1.60.0, 1 passe : 7,2 ms / 8,8 ms (250 appels, 99 582 triangles, 53 programmes, 8 lumières, 12 vivants au départ, 11 à la fin ; update 2,4 ms, scène 4,8 ms, rendu 5,0 ms)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version), 1440×900, profile(24, 6) ; graine Math.random = 20261227, g.applyQuality(« high »), g.begin(55), 140 pas de marche de z = 6 à z = −10 puis 100 pas sur place ; une seule passe après le lot, mesure de non-régression sous le budget de 13 ms et NON un gain : la 6-06 n’est ni une salle à disposition neuve, ni un niveau à espèce imposée v1.60, et le pool du chapitre 6 (LA MACHINE-MONDE) n’est pas touché par ce lot ; l’écart à la passe v1.59 (11,4 / 16,0 ms) n’est pas attribué au code',
};

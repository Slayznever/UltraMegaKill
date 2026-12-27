// VAGUE 66 — raccourci lisible de la v1.57 : les deux captures réelles du build v1.57.0
// (déjà dans GAME_CAPTURES), LE TAMBOUR (16e gardien de salle), le correctif des crânes d'or
// et de l'objet de lore, et la mesure de trame 6-06 HAUTE.

import { GAME_CAPTURES } from './gameCaptures';

export const V157_CAPTURE_IDS = ['v157-a', 'v157-b'] as const;

export const V157_SHOTS = V157_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.57 introuvable : ${id}`);
  return capture;
});

export const V157_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'CORRECTIF v1.56 : LES CRÂNES D’OR ET L’OBJET DE LORE NE SONT PLUS GELÉS (level.ts, mergeStaticGeometry)',
    text: 'Défaut trouvé dans la v1.56.0 : le gel des matrices statiques protégeait les crânes d’or (c.mesh) et l’objet de lore (secretObject) par mark() seul. En three.js r170, un enfant dont matrixWorldAutoUpdate vaut false ne recompose plus sa matrice monde quand le parent tourne : les 57 crânes d’or (rotation c.mesh.rotation.y, level.ts) et l’objet de lore (oscillation et rotation, level.ts) bougeaient en position mais leurs enfants (barreaux de makeSkull, halo, socle, crâne, yeux) restaient figés à leur matrice monde de la fusion. Correctif : markTree(c.mesh) et markTree(this.secretObject), comme pickUp, les cages, les sceaux, les caisses, les portes et les herses. Relevé en jeu sur 6-04 puis sur le Prélude : un enfant du crâne voit sa matrice monde changer (m0 −0,9998 → −0,9904, m8 0,0216 → −0,138 en 0,6 s) et l’enfant de l’objet de lore change de position (y 0,4201 → 0,4214) et de matrice (m0 −0,4522 → −0,5048). Aucun autre groupe protégé par mark() seul : les autres cibles sont des maillages uniques sans enfant (portes d’arène, herses de gardien, anneaux de checkpoint, anneaux de danger, tapis convoyeur, sang).',
  },
  {
    num: '02',
    title: 'LE TAMBOUR, 16e GARDIEN DE SALLE EN 3-04 LES CLOCHES (LA FOURNAISE, NUIT DE BRAISES ÉTOUFFÉES), 315 PV, TYPE ZONE, COOP 16',
    text: 'Pourquoi 3-04 LES CLOCHES (niveau 23) : il n’avait aucun gardien et pas de second boss (les seuls niveaux à deux boss sont 3-05 et 5-07, TWIN_BOSS) ; LA FOURNAISE n’en avait que deux (3-06 LE FONDEUR, 3-09 LE VEILLEUR) ; la salle sombre de 3-04 (ambiance NUIT DE BRAISES ÉTOUFFÉES, index 8) porte le même nom que 4-04 LES CLOCHES de L’ABÎME où veille LE SONNEUR, d’où le « tambour des cloches sombres ». bossData.ts : 16e entrée ROOM_BOSSES, id « tambour », « LE TAMBOUR », sous-titre « Tambour des cloches sombres », chapitre 2 (LA FOURNAISE), niveau 23, 315 PV, attackType « zone », attackTypes [« zone »], récompense « soin » (« Soin +40 PV »). Aucun PV, dégât, seuil ni vitesse existant n’est modifié.',
  },
  {
    num: '03',
    title: 'DEUX ATTAQUES, UN TÉLÉGRAPHE AU SOL D’AU MOINS 0,95 s, LISIBLE EN SALLE SOMBRE : BATTUE ET BANDE',
    text: 'BATTUE (télégraphe 1,0 s) : cercle ambre de 2,4 m sous le gardien et cercle de 3,2 m sur la position verrouillée du joueur (bornée à 14 m du gardien), puis frappe de 15 dégâts et recul dans un des cercles, un seul coup. BANDE (télégraphe 0,95 s) : cinq cercles de 1,6 m le long de l’axe verrouillé, puis une bande de 16 m de long sur 2,6 m de large qui blesse 12 dégâts et repousse, un seul coup. Les cercles du télégraphe sont ambre (0xffd24a) avec le liseré sombre 0x10140a (6e champ du snapshot tg = 1, même règle que LE PESE-OR et LA SOUPAPE) pour tenir sur les sols clairs comme dans la salle sombre de 3-04. Récupération 1,4 s après la frappe (anneau doré, dégâts subis ×1,5), recharge 1,6 à 2,2 s ; il tourne autour du joueur à 0,55× la vitesse de salle.',
  },
  {
    num: '04',
    title: 'MÊME HERSE, MÊME MUSÉE, MÊME COOP : RIEN DE SPÉCIFIQUE À AJOUTER AILLEURS',
    text: 'La herse de 3-04 est posée par level.ts (roomBossForLevel), le combat par game.ts (updateRoomBoss, onRoomBossKilled : soin +40 PV, 1 500 points, style d’élite), le musée par museum.ts (roomSeen / roomDefeated bornés par ROOM_BOSSES.length) : le musée passe de 15/15 à 16/16 et la page « boss par type d’attaque » de 85 à 86 boss (70 de niveau + 16 de salle). enemies.ts : variante « tambour », nom TAMBOUR, code coop 16 (roomBossVariantCode / roomBossVariantFromCode), teintes salleBodyTint (1,6 / 1,15 / 0,62) et salleGlowTint (2,2 / 1,55 / 0,75), échelle 1,18, aiSalleTambour, startTambourAttack, télégraphes dans groundRings + updateSalleWarnings + champ tg du snapshot. Coop et parcours UMK-XXXX inchangés.',
  },
  {
    num: '05',
    title: 'TRAME 6-06 HAUTE APRÈS LE LOT : 14,7 ms DE MÉDIANE / 18,9 ms DE p95 SUR UNE PASSE',
    text: 'Mesure unique sur le build v1.57.0, 6-06 LE CARILLON en HAUTE, profil profile(24, 6), navigateur cloud Chromium ANGLE Metal Apple M4, 1440×900, graine Math.random 20261227, g.begin(55), 140 pas de marche de z = 6 à z = −10 puis 100 pas sur place : 14,7 ms de médiane / 18,9 ms de p95, update 4,2 ms, scène 10,1 ms, 236 appels, 101 492 triangles, 55 programmes, 8 lumières, 12 vivants au départ et 11 à la fin (MARTYR tombé) — mêmes vivants que la mesure v1.56. Référence v1.56.0 appariée : 12,3 ms / 20,4 ms (4 passes de 11,4 à 14,9 ms). La médiane est 2,4 ms au-dessus de la médiane v1.56 mais dans la plage de ses propres passes (11,4 à 14,9 ms) ; le p95 est 1,5 ms en dessous. Le lot n’ajoute aucun chemin de rendu en 6-06 : les +2 372 triangles, +1 appel et +2 programmes viennent du tirage de la scène (mêmes 12 vivants, actions et effets actifs différents), pas du code v1.57 (level.ts ne change que deux protections de fusion, bossData/enemies n’ajoutent qu’un gardien en 3-04).',
  },
  {
    num: '06',
    title: 'COMPTEURS RELUS : 70 ESPÈCES, 86 BOSS (70 + 16), 16 GARDIENS, MUSÉE 16/16, VERSION 1.57.0',
    text: 'Aucune espèce ajoutée : 70 espèces (enemyRoster.ts), 26 dispositions, 10 ambiances, 57 crânes, 70 niveaux, 7 chapitres inchangés. Gardiens de salle : 16 (ROOM_BOSSES dans bossData.ts) répartis en chapitre 1 : un (1-09) ; LE COFFRE : deux (2-07, 2-09) ; LA FOURNAISE : trois (3-04 LE TAMBOUR, 3-06 LE FONDEUR, 3-09 LE VEILLEUR) ; L’ABÎME : trois (4-04, 4-05, 4-08) ; LE PANTHÉON : deux (5-05, 5-09) ; LA MACHINE-MONDE : trois (6-03, 6-07, 6-09) ; LA PORTE DE CUIVRE : deux (7-03, 7-06). Plage de PV des gardiens : 190 à 330. Le musée et la page des boss lisent ROOM_BOSSES.length ; GAME_VERSION = 1.57.0.',
  },
];

// Mesure 6-06 LE CARILLON en HAUTE (une passe, protocole identique à la v1.56).
export const V157_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '14,7 ms',
  p95: '18,9 ms de p95',
  calls: '236 appels',
  tris: '101 492 triangles, 55 programmes, 8 lumières',
  before:
    'v1.56.0 appariée, 4 passes : 11,4 ms / 22,4 ms · 14,9 ms / 25,5 ms · 12,9 ms / 17,7 ms · 11,7 ms / 18,4 ms (médiane des passes 12,3 ms / 20,4 ms, 235 appels, 99 120 triangles, 53 programmes, 8 lumières)',
  after:
    'v1.57.0, 1 passe : 14,7 ms / 18,9 ms (update 4,2 ms, scène 10,1 ms, 236 appels, 101 492 triangles, 55 programmes, 8 lumières, 12 vivants au départ, 11 à la fin)',
  machine:
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4, Unspecified Version), 1440×900, profile(24, 6) ; graine Math.random = 20261227, g.applyQuality(« high »), g.begin(55), 140 pas de marche de z = 6 à z = −10 puis 100 pas sur place ; une seule passe après le lot',
};

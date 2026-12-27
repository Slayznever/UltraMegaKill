// VAGUE 66 — raccourci lisible de la v1.57 : les deux captures réelles du build v1.57.0
// (tête de la galerie GAME_CAPTURES), LE TAMBOUR (16e gardien de salle en 3-04 SOUFFLET 03),
// le correctif des crânes d'or et de l'objet de lore, et la mesure de trame 6-06 HAUTE.
// Noms relus dans game-src/src/game/levels.ts (niveau 23 = 3-04 SOUFFLET 03, chapitre 2 LA FOURNAISE).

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
    title: 'CORRECTIF v1.56 : LES CRÂNES D’OR TOURNENT ET L’OBJET DE LORE OSCILLE DE NOUVEAU (level.ts, mergeStaticGeometry)',
    text: 'Défaut trouvé dans la v1.56.0 : le gel des matrices statiques protégeait les crânes d’or (c.mesh) et l’objet de lore (secretObject) par mark() seul. En three.js r170, un enfant dont matrixWorldAutoUpdate vaut false ne recompose plus sa matrice monde quand le parent tourne : les 57 crânes d’or (rotation) et l’objet de lore (oscillation et rotation) bougeaient, mais leurs enfants (barreaux de makeSkull, halo, socle, crâne, yeux) restaient figés à leur matrice monde de la fusion. Correctif : markTree(c.mesh) et markTree(this.secretObject). Ce que ça rend au joueur : les crânes d’or visibles tournent de nouveau sur eux-mêmes et l’objet de lore secret remonte et redescend de nouveau, au lieu de rester figé. Les autres cibles restées en mark() sont des maillages uniques sans enfant : porte de fin de niveau, porte d’arène, mesh et anneau des checkpoints, anneau des dangers, plans de sang, tapis convoyeurs. Relevé en jeu sur 6-04 et sur le Prélude seulement, par les matrices : un enfant du crâne change de matrice monde (m0 −0,9998 → −0,9904, m8 0,0216 → −0,138 en 0,6 s) et l’enfant de l’objet de lore change de position (y 0,4201 → 0,4214) et de matrice (m0 −0,4522 → −0,5048). Les 57 crânes n’ont pas été contrôlés un par un.',
  },
  {
    num: '02',
    title: 'LE TAMBOUR, 16e GARDIEN DE SALLE EN 3-04 SOUFFLET 03 (LA FOURNAISE, NUIT DE BRAISES ÉTOUFFÉES), 315 PV, TYPE ZONE, SOIN +40 PV, COOP 16',
    text: 'Niveau 23 = 3-04 SOUFFLET 03, chapitre 2 (LA FOURNAISE, affiché chapitre 3), ambiance NUIT DE BRAISES ÉTOUFFÉES (index 8, ambienceIndexForLevel(23)). Ce n’est pas 3-04 LES CLOCHES : LES CLOCHES est le niveau 33 = 4-04, dans L’ABÎME, où veille LE SONNEUR ; l’annonce du chat jeu a confondu les deux. Pourquoi 3-04 : il n’avait aucun gardien et pas de second boss (TWIN_BOSS = 24 et 46, soit 3-05 et 5-07) ; LA FOURNAISE n’avait que deux gardiens (3-06 LE FONDEUR, 3-09 LE VEILLEUR) ; la salle est sombre. bossData.ts : 16e entrée ROOM_BOSSES, id « tambour », nom « LE TAMBOUR », sous-titre « Tambour des cloches sombres », chapitre 2, niveau 23, 315 PV, attackType « zone », attackTypes [« zone »], récompense « soin » (« Soin +40 PV »). enemies.ts : variante « tambour », code coop 16, modèle de salle teinté ambre, échelle 1,18, aiSalleTambour. Aucun PV, dégât, seuil ni vitesse existant n’est modifié.',
  },
  {
    num: '03',
    title: 'BATTUE — TÉLÉGRAPHE 1,0 s : CERCLE DE 2,4 m SOUS LE GARDIEN ET CERCLE DE 3,2 m SOUS LE JOUEUR, 15 DÉGÂTS',
    text: 'BATTUE : au début de l’armement, le gardien verrouille la position du joueur (bornée à 14 m de lui). Pendant 1,0 s, le sol montre deux cercles ambre (0xffd24a) à liseré sombre (0x10140a) : un de 2,4 m sous le gardien, un de 3,2 m sur le point verrouillé. À la fin du télégraphe, le tambour frappe : 15 dégâts et recul de 9 dans l’un des cercles, un seul coup par BATTUE (le joueur est touché s’il est à 2,4 m ou moins du gardien, ou à 3,2 m ou moins du point verrouillé). Comment esquiver : le cercle de 3,2 m ne bouge plus après le verrouillage ; pendant la seconde de télégraphe, il suffit de sortir de ce cercle (plus de 3,2 m du point verrouillé) et de rester à plus de 2,4 m du gardien. Le télégraphe est au-dessus du minimum de 0,9 s.',
  },
  {
    num: '04',
    title: 'BANDE — TÉLÉGRAPHE 0,95 s : CINQ CERCLES AMBRE, PUIS 16 m SUR 2,6 m LE LONG DE L’AXE VERROUILLÉ, 12 DÉGÂTS',
    text: 'BANDE : au début de l’armement, le gardien prend pour axe la direction du joueur. Pendant 0,95 s, cinq cercles ambre de 1,6 m à liseré sombre s’alignent sur cet axe, à 2, 5, 8, 11 et 14 m du gardien. À la fin du télégraphe, la bande frappe : 16 m de long depuis le gardien sur 2,6 m de large (1,3 m de chaque côté de l’axe), 12 dégâts et recul de 10, un seul coup par BANDE (touché si le joueur est à 16 m ou moins devant le gardien et à 1,3 m ou moins de l’axe). Comment esquiver : l’axe ne tourne plus après le verrouillage ; pendant les 0,95 s, sortir de la bande par le côté, c’est-à-dire s’écarter de plus de 1,3 m de l’axe. Les deux télégraphes sont au-dessus du minimum de 0,9 s (1,0 s et 0,95 s) et lisibles sur le sol sombre de 3-04.',
  },
  {
    num: '05',
    title: 'RÉCUPÉRATION 1,4 s À ×1,5, RECHARGE 1,6 À 2,2 s, ET CE QUE CHANGE LE SOIN +40 PV',
    text: 'Après chaque frappe, le gardien s’ouvre : 1,4 s de récupération, anneau doré au sol (0xffe08a, de 1,5 à 2,5 m), dégâts subis multipliés par 1,5. Il recharge ensuite 1,6 à 2,2 s avant l’attaque suivante. Entre deux attaques il tourne autour du joueur à 0,55× la vitesse de salle, se rapproche au-delà de 12 m, recule en dessous de 8 m, et attaque à moins de 26 m. À sa mort (onRoomBossKilled) : la herse s’ouvre, le joueur regagne 40 PV (heal(40, false), plafonné à ses PV maximum), le toast affiche « LE TAMBOUR VAINCU — SOIN +40 PV · LA HERSE S’OUVRE », le gain de style d’élite est accordé, le musée note le gardien vaincu, et le score gagne les points du type « salle » (1 500 de base, doublés pour l’élite). Le soin de +40 PV est une récupération de vie : ni munitions, ni crâne d’or.',
  },
  {
    num: '06',
    title: 'MÊME HERSE, MÊME MUSÉE, MÊME COOP : RIEN DE SPÉCIFIQUE À AJOUTER AILLEURS',
    text: 'La herse de 3-04 est posée par level.ts (roomBossForLevel), le combat par game.ts (updateRoomBoss, onRoomBossKilled), le musée par museum.ts (roomSeen / roomDefeated bornés par ROOM_BOSSES.length) : le musée passe de 15/15 à 16/16 et la page « boss par type d’attaque » de 85 à 86 boss (70 de niveau + 16 de salle). enemies.ts : télégraphes dans groundRings + updateSalleWarnings + champ tg du snapshot (6e champ = 1 pour le liseré sombre, côté hôte comme côté invité), code coop 16 (roomBossVariantCode / roomBossVariantFromCode). Coop et parcours UMK-XXXX inchangés.',
  },
  {
    num: '07',
    title: 'TRAME 6-06 HAUTE APRÈS LE LOT : 14,7 ms DE MÉDIANE / 18,9 ms DE p95 SUR UNE SEULE PASSE — PAS UN GAIN',
    text: 'Une seule passe sur le build v1.57.0, 6-06 LE CARILLON en HAUTE, profile(24, 6), navigateur cloud Chromium ANGLE Metal Apple M4, 1440×900, graine Math.random 20261227 : 14,7 ms de médiane / 18,9 ms de p95, update 4,2 ms, scène 10,1 ms, 236 appels, 101 492 triangles, 55 programmes, 8 lumières, 12 vivants au départ et 11 à la fin (MARTYR tombé). Référence appariée v1.56.0 : 12,3 ms / 20,4 ms sur 4 passes, de 11,4 à 14,9 ms. À dire honnêtement : c’est une seule passe ; la médiane (14,7 ms) est au-dessus de la médiane v1.56 (12,3 ms) mais dans la plage de ses quatre passes (11,4 à 14,9 ms) ; le p95 baisse (18,9 contre 20,4 ms) ; et aucun chemin de rendu n’a été ajouté en 6-06. Ce n’est donc ni un gain ni une régression démontrée : les +2 372 triangles, +1 appel et +2 programmes viennent du tirage de la scène (mêmes 12 vivants, actions et effets actifs différents), pas du code v1.57.',
  },
  {
    num: '08',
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
    'navigateur cloud Chromium, ANGLE (Apple, ANGLE Metal Renderer: Apple M4, Unspecified Version), 1440×900, profile(24, 6) ; graine Math.random = 20261227, g.applyQuality(« high »), g.begin(55), 140 pas de marche de z = 6 à z = −10 puis 100 pas sur place ; une seule passe après le lot, pas un gain',
};

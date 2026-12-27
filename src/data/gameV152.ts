// VAGUE 65 — raccourci lisible de la v1.52 : les deux captures réelles du build v1.52.0
// (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src : bossData.ts,
// enemies.ts, level/level.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V152_CAPTURE_IDS = ['v152-sonneur', 'v152-sonneur-recover'] as const;

export const V152_SHOTS = V152_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.52 introuvable : ${id}`);
  return capture;
});

export const V152_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LE SONNEUR, QUINZIÈME GARDIEN DE SALLE (4-04, L’ABÎME)',
    text: 'bossData.ts (ROOM_BOSSES, 15e entrée, id « sonneur », « LE SONNEUR », sous-titre « Sonneur des cloches noyées », chapitre 3 = L’ABÎME, niveau 33 = 4-04 LES CLOCHES, 320 PV, type zone, catégories [zone, tir], récompense soin « Soin +40 PV ») et enemies.ts (aiSalleSonneur, startSonneurVolley, startSonneurGlas). Pourquoi 4-04 : le niveau n’avait aucun gardien, L’ABÎME n’en avait que deux (4-05 LE BRISEUR, 4-08 L’ŒIL DE LA FAILLE), 4-04 n’est ni la première ni la dernière salle du chapitre, et son nom — LES CLOCHES — donne le décor de l’arène. Les quatorze autres gardiens ne changent pas d’un chiffre.',
  },
  {
    num: '02',
    title: 'DEUX ATTAQUES, UNE ARÈNE DE CLOCHES',
    text: 'VOLÉE DE CLOCHE : télégraphe 0,9 s (cercle violet à ses pieds et trois cercles violets de 0,9 m le long de l’axe verrouillé), puis cinq orbes parables en éventail (8 dégâts chacune, 16 m/s, 0,17 rad entre deux orbes). GLAS : télégraphe 1,1 s, un cercle violet grandit sous chacune des quatre cloches de laiton suspendues de l’arène (0,3 → 1,0 du rayon de 3,4 m) ; à la frappe, chaque cloche sonne : 14 dégâts et recul de 10 à qui se tient à moins de 3,4 m d’une cloche, un seul coup par GLAS. Les cloches sont le décor de l’arène : elles blessent. Après le GLAS, il s’ouvre 1,5 s (anneau doré 1,5 → 2,5 m, dégâts reçus ×1,5), puis recharge 1,5 à 2,1 s.',
  },
  {
    num: '03',
    title: 'DISPOSITION NEUVE CHAPITRE 4 : CLOCHES DE BASALTE (24 → 25)',
    text: 'level/level.ts : RoomLayout « cloches », ROOM_LAYOUT_NAMES « CLOCHES DE BASALTE », 25e disposition. Quatre blocs de couverture en basalte : deux stèles de 1,5 m à x ± 3,0, z = −0,46 l, et deux murets de 3,2 m sur 0,85 m de haut à x ± 4,4, z = −0,68 l ; l’axe central (6 m) et l’arène du gardien (z de −0,34 l à 0) restent libres. Imposée en 4-04 LES CLOCHES (33, salle du SONNEUR) et en 4-07 LE SILENCE (36) par FORCED_LAYOUT. Décor : une cloche de laiton sur chaque stèle, liseré et halo violets, deux lampes à arc ; dans la salle du SONNEUR, quatre cloches de laiton suspendues au plafond par une chaîne (fût, chapeau, battant), sans collision. Matériaux et shaders existants seulement (basalte, laiton, acier, barres lumineuses, halos, chaîne).',
  },
  {
    num: '04',
    title: 'COOP 15, MUSÉE 15/15, ÉQUILIBRAGE : AUCUN CHIFFRE EXISTANT TOUCHÉ',
    text: 'enemies.ts : variante de salle « sonneur », code coop 15 (roomBossVariantCode / roomBossVariantFromCode), nom affiché SONNEUR, teintes et échelle (1,22) du modèle de salle, télégraphes dans groundRings — dessinés côté hôte (updateSalleWarnings, pool salleRings) ET envoyés dans le champ tg du snapshot pour l’invité (updateRemoteRings) : quatre cercles violets du GLAS, cercles de la VOLÉE, anneau doré de la récupération. Même herse, même récompense soin +40 PV, musée 14/14 → 15/15 (section « BOSS DE SALLE », 15e carte), titre du musée « BOSS DE SALLE (v1.26–v1.52) » et liste des quinze niveaux. PV, dégâts, seuils, cadence et vitesse des 64 espèces, des 70 boss de niveau et des 14 autres gardiens restent ceux de la v1.51.0 ; la 6-06 (55) garde sa disposition, son ambiance et son pool. 85 boss (70 + 15), 15 gardiens, 25 dispositions, 10 ambiances, musée 15/15, 64 espèces, 57 crânes, version 1.52.0.',
  },
];

// Chiffres de trame relevés sur le build v1.52.0 en 6-06 HAUTE, même protocole que la v1.51.
export const V152_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '12,5 ms',
  p95: '17,1 ms de p95',
  calls: '231 appels',
  tris: '98 978 triangles',
  programs: '53 programmes',
  before:
    'v1.51 (vague 64) : 12,7 ms / 16,6 ms · 230 appels · 98 382 triangles · 53 programmes (9 ennemis vivants) ; v1.50 (vague 63) : 10,3 ms / 12,6 ms · 245 appels · 100 314 triangles · 53 programmes',
  machine:
    'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 9 ennemis vivants, 1 passe (update 3,1 ms, rendu 9,2 ms)',
};

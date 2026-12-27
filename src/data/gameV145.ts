// VAGUE 57 — raccourci lisible de la v1.45 : les trois captures réelles du build
// v1.45.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src :
// post.ts, enemies.ts, game.ts, level.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V145_CAPTURE_IDS = ['v145-nuit', 'v145-decor', 'v145-garde'] as const;

export const V145_SHOTS = V145_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.45 introuvable : ${id}`);
  return capture;
});

export const V145_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'LUMIÈRE : LES MODÈLES CLAIRS NE BRÛLENT PLUS',
    text: 'post.ts (composition) : les pixels déjà très clairs (HDR au-delà de 1,15) reçoivent moins de bloom (−55 % au plus fort) et beaucoup moins de halation (−72 %) ; le tone mapping gagne un épaulement doux au-delà de 0,9 avant ACES (les valeurs sous 0,9 ne bougent pas : l’image ne s’assombrit pas) ; le halo additif baisse aussi (−55 %) quand la caméra est près d’une source lumineuse (game.ts : enemies.nearGlowFactor mesure la distance de la caméra au plus proche ennemi ou projectile vivant, 1 sous 2,2 m, 0 au-delà de 7,2 m). Même qualité HAUTE (MSAA ×4, bloom 2 passes, ombres 2048²), aucun décor retiré, l’ambiance et le contraste généraux sont conservés.',
  },
  {
    num: '02',
    title: 'DEUX NOUVELLES DISPOSITIONS DE SALLE (15 AU TOTAL)',
    text: 'level.ts : TURBINES JUMELLES en 6-05 (La Machine-Monde) — deux cages de turbine basses (2,6 × 1,35 × 2,6 m) de part et d’autre de l’axe à z = −0,44 × longueur et un pupitre bas (2,2 × 1,0 × 1,8 m) au fond ; l’axe central (2,6 m) et les bas-côtés restent libres ; rouages turquoise et cuivre, deux buses de vapeur, lampe à arc turquoise. ENGRENAGES DE CUIVRE en 7-05 (La Porte de Cuivre) — quatre socles à rouage bas (1,9 × 1,15 × 1,9 m) en losange ; la nef centrale (4,7 m puis 2,1 m) et les passages latéraux restent libres ; quatre rouages de cuivre, deux buses de vapeur, deux lampes cuivrées. Collision propre (layoutBlocks) comme les autres dispositions ; posées hors herse, hors coins à crâne, sans bloquer la porte de sortie ; aucune autre salle ne change de disposition.',
  },
  {
    num: '03',
    title: 'TÉLÉGRAPHES DES ONZE GARDIENS DE SALLE',
    text: 'enemies.ts (groundRings et updateSalleWarnings) : chaque attaque des onze gardiens porte une marque au sol lisible au moins 0,5 s avant l’impact — cercle au gardien, cercle de zone, ou trois cercles le long de la charge ou du trait. Ajouts v1.45 : PILON (cinq cercles de la pluie de cuivre, anneau de 8,5 m du coup de pilon), COURONNE (cercle et trois cercles dans l’axe de la ruée dorée, trois cercles de la pluie d’or), et trois cercles de trajectoire pour les charges et traits de BRISEUR, VERROU, RÉGULATEUR et BRASIER. Les gardiens de salle sont pour la première fois dessinés au sol chez l’hôte (pool de 40 anneaux, masqué en qualité BAS) et leurs cercles partent à l’invité en coop par le snapshot (jusqu’à 6 par ennemi, pool de 28 anneaux). Aucun télégraphe raccourci : toutes les préventives font 0,5 s ou plus.',
  },
  {
    num: '04',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, vitesse, seuil de rang, préventive, hitbox ni texte de règle modifiés ; le coop v1.33.1 et le gardien ŒIL DE LA FAILLE de 4-08 restent intacts (le snapshot sérialise les mêmes variantes 1 à 11 et accepte six anneaux au lieu de quatre) ; aucune dépendance ajoutée ; aucun décor retiré.',
  },
];

// Chiffres de trame remplis après la mesure 6-06 HAUTE de la vague 57.
export const V145_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '13,5 ms',
  p95: '18,5 ms de p95',
  calls: '314 appels',
  tris: '95 956 triangles',
  programs: '51 programmes',
  before: 'v1.44 : 11,1 ms / 26,0 ms · 290 appels · 90 422 triangles · 53 programmes',
};

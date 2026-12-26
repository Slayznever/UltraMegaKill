// VAGUE 46 — raccourci lisible de la v1.38 : les trois captures réelles du build
// v1.38.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la marche visuelle.

import { GAME_CAPTURES } from './gameCaptures';

export const V138_CAPTURE_IDS = ['v138-pantheon', 'v138-abime', 'v138-combat'] as const;

export const V138_SHOTS = V138_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.38 introuvable : ${id}`);
  return capture;
});

export const V138_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'UN ÉTALONNAGE PAR CHAPITRE',
    text: 'Chaque chapitre a son propre virage ombres / hautes lumières (indigo et cyan à l’Abîme, lie-de-vin et braise à la Fournaise, ivoire au Panthéon…), une courbe en S douce, un halo teinté et une vignette un peu plus dense dans les coins.',
  },
  {
    num: '02',
    title: 'TRAÎNÉE ANAMORPHIQUE',
    text: 'Un filet de lumière horizontal s’étire depuis les hautes lumières — bouche d’arme, explosions, lampes, lave — teinté par la couleur du chapitre, sans toucher au centre de visée.',
  },
  {
    num: '03',
    title: 'MARQUES D’IMPACT ET FUMÉE',
    text: 'Chaque balle laisse une marque sombre sur le mur ou le sol et une petite volute de fumée, en plus des étincelles. Un seul appel de dessin, et rien tant qu’aucun tir n’a marqué.',
  },
  {
    num: '04',
    title: 'TOUCHE PLUS LISIBLE',
    text: 'À chaque impact, la silhouette de l’ennemi s’écrase une fraction de seconde, éclair blanc maintenu ; les points faibles des boss pulsent et leur lumière gagne un éclat à la touche.',
  },
  {
    num: '05',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, seuil, vitesse, aucune hitbox, aucun texte de jeu modifiés. Le coop et le gardien de la 4-08 restent intacts.',
  },
];

export const V138_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '12,3 ms',
  p95: '20,4 ms de p95',
  calls: '277 appels',
  tris: '76 372 triangles',
};

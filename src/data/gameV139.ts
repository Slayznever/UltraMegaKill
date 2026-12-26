// VAGUE 47 — raccourci lisible de la v1.39 : les trois captures réelles du build
// v1.39.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la marche visuelle.

import { GAME_CAPTURES } from './gameCaptures';

export const V139_CAPTURE_IDS = ['v139-pantheon', 'v139-abime', 'v139-combat'] as const;

export const V139_SHOTS = V139_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.39 introuvable : ${id}`);
  return capture;
});

export const V139_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'DÉCORS ANIMÉS',
    text: 'Les salles vivent : chaînes et bannières qui se balancent, pistons de la Machine-Monde qui pompent, poussière en suspension dans les faisceaux de lumière, lave et braise qui ondulent, braises chaudes qui montent au pied des murs, halos et lampes qui vacillent.',
  },
  {
    num: '02',
    title: 'ARMES PLUS VIVANTES',
    text: 'Cycle de tir plus net (culasse, relevé du canon, plongeon amorti), rechargement visible du LANCE-CUIVRE, fumée plus dense à la bouche, arme un peu plus grande dans le coin inférieur droit et reflets qui prennent la lumière du chapitre.',
  },
  {
    num: '03',
    title: 'ENNEMIS ET BOSS DE SALLE',
    text: 'Démarche plus lisible (rebond du pas, roulis des épaules), anticipation et frappe marquées (le buste recule puis se projette, la lueur chauffe), touche plus franche (écrasement, élargissement) et nuage de cendre à la mort ; chaque famille a sa teinte de lueur.',
  },
  {
    num: '04',
    title: 'FINITIONS',
    text: 'Ombre de contact sous chaque ennemi, poussière dans les faisceaux de lumière, et quand le joueur est touché : léger resserrement de l’image, liseré rouge sur les bords et petite désaturation.',
  },
  {
    num: '05',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, seuil, vitesse, aucune hitbox, aucun texte de règle modifiés. Le coop v1.33.1 et le gardien de la 4-08 restent intacts.',
  },
];

export const V139_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '14,0 ms',
  p95: '24,9 ms de p95',
  calls: '274 appels',
  tris: '74 490 triangles',
};

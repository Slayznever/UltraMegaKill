// VAGUE 49 — raccourci lisible de la v1.40 : les trois captures réelles du build
// v1.40.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la finition visuelle,
// lus dans DESIGN_V140 et RENDER_PERF_V140 (game-src, post.ts, ambience.ts, enemies.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V140_CAPTURE_IDS = ['v140-pantheon', 'v140-abime', 'v140-combat'] as const;

export const V140_SHOTS = V140_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.40 introuvable : ${id}`);
  return capture;
});

export const V140_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'REFLETS ET LUMIÈRE',
    text: 'Un reflet animé glisse le long du canon et du cuivre des armes (horloge partagée uTime, bande spéculaire teintée par la lumière du chapitre) ; les reflets PBR des surfaces (acier, rouille, béton, marbre, cuivre) respirent lentement (±8 %, période environ 9 s, déphasage par matériau) ; le halo des lampes, braises, néons et explosions est plus doux (seconde passe de flou du bloom élargie de 1,6 à 2,05 pas) ; la traînée anamorphique garde son étalement (±1, ±2 pas) avec une traînée à 4 lectures au lieu de 6.',
  },
  {
    num: '02',
    title: 'ÉCRAN ET TRANSITIONS',
    text: 'Chaque niveau s’ouvre sur un fondu au noir de 0,6 s environ (uniforme uFade, écrans de fin non voilés), l’aberration chromatique de base gagne +0,0004, la vignette creuse un peu plus les coins (rayon 1,02 / 1,10, seuils 0,99 / 0,27) et le rechargement du LANCE-CUIVRE se voit mieux (plongeon 0,085 → 0,15 m, inclinaison 0,5 → 0,68 rad), toujours sur la même durée de 1,1 s.',
  },
  {
    num: '03',
    title: 'ATMOSPHÈRE VIVANTE',
    text: 'Les 180 particules d’air reçoivent une couleur par particule et scintillent chacune à son rythme (0,45 à 1,15 de luminosité) autour de la teinte, de la taille et de la vitesse de montée du chapitre : braises de la Fournaise qui rougeoient, cendres du Prélude, poussière du Panthéon, spores de l’Abîme. Opacité du lot 0,62 → 0,68 ; toujours un seul Points, aucun appel ajouté.',
  },
  {
    num: '04',
    title: 'BOSS PLUS SPECTACULAIRES',
    text: 'À la mort d’un boss, en plus de l’onde, de l’éclat et des étincelles : seconde onde au sol (rayon 7,5) et onde haute (4,5), second éclair, gerbe portée à 54 + 24 éclats, deux explosions secondaires décalées et une cendre dense (14 volutes). La transition d’enrage (dernier souffle sous 20 % de PV) gagne un éclair à la couleur d’aura et une bouffée de cendre.',
  },
  {
    num: '05',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, seuil, vitesse, aucune hitbox, aucun texte de règle modifiés. Le coop v1.33.1 et le gardien de la 4-08 restent intacts, aucune dépendance ajoutée, aucun décor retiré et la qualité HAUTE est inchangée (MSAA ×4, bloom 2 passes, ombres 2048²).',
  },
];

export const V140_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '12,7 ms',
  p95: '21,0 ms de p95',
  calls: '300 appels',
  tris: '88 786 triangles',
  programs: '53 programmes',
  before: 'v1.39 : 14,0 ms / 24,9 ms · 274 appels · 74 490 triangles · 47 programmes',
};

// VAGUE 50 — raccourci lisible de la v1.41 : les trois captures réelles du build
// v1.41.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la marche visuelle,
// lus dans DESIGN_V141 et RENDER_PERF_V141 (game-src : post.ts, ambience.ts, textures.ts, enemies.ts, weapons.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V141_CAPTURE_IDS = ['v141-pantheon', 'v141-abime', 'v141-combat'] as const;

export const V141_SHOTS = V141_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.41 introuvable : ${id}`);
  return capture;
});

export const V141_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'DÉCORS ANCIENS PLUS FINS',
    text: 'Textures des chapitres 1 à 3 enrichies (rouille du Prélude, béton, acier) : rangées de rivets le long des joints, éclats de peinture et griffures sur la rouille ; trous de banche, piqûres, fissures et coulures fines sur le béton ; cordons de soudure, cercles de polissage et micro-impacts sur l’acier. Les cartes de normales dérivent de la luminance : le relief des nouveaux rivets et cordons sort à la lumière, sans un triangle de plus.',
  },
  {
    num: '02',
    title: 'HALATION ET GRAIN',
    text: 'Halation filmique : une frange chaude rouge-orangée (vec3 1,0 / 0,34 / 0,16, force uHalo 0,22) enveloppe lampes, braises, néons et explosions, calculée sur l’échantillon de bloom déjà lu (aucune texture de plus). Le grain suit maintenant la luminance : un peu plus présent dans les ombres (× 1,08), plus discret dans les hautes lumières (× 0,62).',
  },
  {
    num: '03',
    title: 'CIEL PLUS PROFOND, BRUME QUI ACCROCHE LA LUMIÈRE',
    text: 'Le dôme céleste creuse son zénith (× 0,8) et gagne des nuages lents qui prennent la teinte de l’horizon, plus un anneau de brume autour de l’œil / soleil du chapitre (rayon 0,86, 7 %). La brume basse passe de 0,12 à 0,15 d’opacité et se teinte davantage de l’air du chapitre (mélange 0,6 → 0,72).',
  },
  {
    num: '04',
    title: 'ARMES ET ENNEMIS PLUS DENSES',
    text: 'Une petite volute de fumée sort du canon à chaque tir au REVOLVER et au MARKS/MAN (pool de fumée existant, aucun appel de dessin en plus). La mort d’un ennemi ordinaire est plus dense : gerbe de sang 34 → 42, éclats 6 → 8, onde 2,2 → 2,6, éclair 0,95 → 1,1, étincelles 8 → 12, cendre 3 → 4 volutes. Boss et élites gardent leurs effets v1.40.',
  },
  {
    num: '05',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, seuil, vitesse, aucune hitbox, aucun texte de règle modifiés. Le coop v1.33.1 et le gardien de la 4-08 restent intacts, aucune dépendance ajoutée, aucun décor retiré et la qualité HAUTE est inchangée (MSAA ×4, bloom 2 passes, ombres 2048²).',
  },
];

export const V141_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '10,6 ms',
  p95: '12,0 ms de p95',
  calls: '304 appels',
  tris: '87 580 triangles',
  programs: '66 programmes',
  before: 'v1.40 : 12,7 ms / 21,0 ms · 300 appels · 88 786 triangles · 53 programmes',
};

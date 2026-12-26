// VAGUE 48 — raccourci lisible de la v1.40 : les trois captures réelles du build
// v1.40.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la finition visuelle.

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
    text: 'Un reflet animé glisse le long du canon et du cuivre des armes ; les reflets PBR des surfaces (métal, cuivre, marbre) respirent lentement ; le halo des lampes et des braises est plus doux (seconde passe de flou du bloom élargie) et les reflets du chapitre restent teintés.',
  },
  {
    num: '02',
    title: 'ÉCRAN ET TRANSITIONS',
    text: 'Chaque niveau s’ouvre sur un court fondu au noir (0,6 s), l’aberration chromatique de base gagne un cran, la vignette creuse un peu plus les coins, et le rechargement du LANCE-CUIVRE se voit mieux.',
  },
  {
    num: '03',
    title: 'ATMOSPHÈRE VIVANTE',
    text: 'Les particules d’air (poussière, cendres, braises, spores de la Faille selon le chapitre) scintillent chacune à leur rythme : braises qui rougeoient, poussière qui passe dans la lumière.',
  },
  {
    num: '04',
    title: 'BOSS PLUS SPECTACULAIRES',
    text: 'La mort d’un boss est marquée par une double onde de choc, deux éclairs, une gerbe d’étincelles élargie, deux explosions secondaires et une cendre dense ; la transition d’enrage gagne un éclair, une seconde onde et une bouffée de cendre.',
  },
  {
    num: '05',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, seuil, vitesse, aucune hitbox, aucun texte de règle modifiés. Le coop v1.33.1 et le gardien de la 4-08 restent intacts, aucune dépendance ajoutée, aucun décor retiré.',
  },
];

export const V140_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '12,7 ms',
  p95: '21,0 ms de p95',
  calls: '300 appels',
  tris: '88 786 triangles',
};

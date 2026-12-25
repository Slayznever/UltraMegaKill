// VAGUE 45 — raccourci lisible de la v1.37 : les trois captures réelles du build
// v1.37.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la marche visuelle.

import { GAME_CAPTURES } from './gameCaptures';

export const V137_CAPTURE_IDS = ['v137-pantheon', 'v137-abime', 'v137-combat'] as const;

export const V137_SHOTS = V137_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.37 introuvable : ${id}`);
  return capture;
});

export const V137_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'RELIEF PAR CARTES DE NORMALES',
    text: 'Onze textures du décor reçoivent une carte de normales : joints, dalles, rivets et fissures prennent un vrai relief à la lumière et au reflet, sans un triangle de plus.',
  },
  {
    num: '02',
    title: 'CONTRE-JOUR PAR CHAPITRE',
    text: 'Chaque chapitre a sa couleur de contre-jour : orange brûlé au Prélude, bleu froid au Coffre, rouge braise à la Fournaise, turquoise à l’Abîme, bleu pâle au Panthéon, turquoise à la Machine-Monde, vert cuivré au Seuil de Cuivre.',
  },
  {
    num: '03',
    title: 'BRUME AU SOL',
    text: 'Douze nappes basses dérivent lentement au sol, teintées par le brouillard et la couleur d’air du chapitre ; les particules d’air restent.',
  },
  {
    num: '04',
    title: 'BORD DE CHAMP ADOUCI',
    text: 'Le centre de visée reste net et les bords de l’écran s’adoucissent. Le virage couleur tire les ombres vers le froid et les hautes lumières vers le chaud.',
  },
  {
    num: '05',
    title: 'HUD EN RELIEF',
    text: 'Panneaux en dégradé sous les jauges, segments de vie avec reflet et bord clair, munitions et nom d’arme soulignés ; aucun texte changé.',
  },
];

export const V137_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '9,2 ms',
  calls: '277 appels',
  tris: '76 372 triangles',
};

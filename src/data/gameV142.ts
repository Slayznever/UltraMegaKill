// VAGUE 51 — raccourci lisible de la v1.42 : les trois captures réelles du build
// v1.42.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague de contenu
// (game-src : textures.ts, level.ts, game.ts, hud.ts, enemies.ts, enemyRoster.ts, bossData.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V142_CAPTURE_IDS = ['v142-pantheon', 'v142-machine', 'v142-pilon'] as const;

export const V142_SHOTS = V142_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.42 introuvable : ${id}`);
  return capture;
});

export const V142_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'DÉCORS DES CHAPITRES 4 À 7',
    text: 'Les textures des chapitres 4 à 7 (obsidienne de L’Abîme, tôles du Coffre, marbre du Panthéon, laiton de la Porte de Cuivre) sont enrichies au niveau des chapitres 1 à 3 : gravures runiques et facettes de cristal sur l’obsidienne, ouïes de ventilation et visserie sur les tôles, rosaces dorées et éclats de coin sur le marbre, martelage, vert-de-gris et arêtes polies sur le laiton. Les cartes de normales, dérivées de la luminance, reprennent chaque nouveau détail ; la force du relief monte un peu (tuile 1,4 → 1,55, abîme 1,5 → 1,65, marbre 1,0 → 1,2, laiton 1,2 → 1,35).',
  },
  {
    num: '02',
    title: 'OBJETS ANIMÉS PAR CHAPITRE',
    text: 'Le générateur de salle pose un décor animé propre à chaque chapitre, sans collision ni boîte : braises violettes montantes, câbles d’amarrage et runes néon dans L’Abîme ; vitraux qui palpitent et rideaux de cuivre dans LE PANTHÉON ; câbles pendants, rouages muraux et néons qui grésillent dans LA MACHINE-MONDE ; rideaux et chaînes de cuivre, néons verts dans LA PORTE DE CUIVRE. Les câbles et rideaux se balancent (balancement doux), les néons clignotent, les vitraux respirent.',
  },
  {
    num: '03',
    title: 'MISE EN SCÈNE D’ENTRÉE DE CHAPITRE',
    text: 'À la première salle d’un chapitre (hors coop, épreuve, Rush et entraînement), la caméra démarre 2,6 m en arrière et 0,55 m plus haut puis avance en douceur (2,6 s), la lumière monte plus lentement (fondu ~1,7 s) et le carton du chapitre s’affiche en tête d’écran : « CHAPITRE 5 · LE PANTHÉON · PRIDE / THE PANTHEON ». Les commandes ne sont jamais bloquées : le premier coup de feu coupe la mise en scène à 0,3 s.',
  },
  {
    num: '04',
    title: 'DEUX ESPÈCES ET UN BOSS DE SALLE',
    text: 'SOUDEUR (chapitres 4 à 7, 30 PV) télégraphie 0,85 s puis projette un jet de soudure dans un cône frontal de 8 m : 7 dégâts. MARTELEUR (chapitres 5 à 7, 52 PV) lève sa masse 0,75 s puis frappe en cercle sur 3,6 m : 13 dégâts. LE PILON (7-03, 330 PV) est le neuvième boss de salle : pluie de cinq orbes parables (0,75 s, 11 dégâts chacune) et anneau au sol de 8,5 m (0,85 s, 12 dégâts). Tous deux sont dans les pools de chapitres, la Survie, le musée et le carnet ; le boss rejoint la galerie des gardiens.',
  },
  {
    num: '05',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, seuil, vitesse, aucune hitbox, aucun texte de règle existants modifiés : les deux nouvelles espèces et le nouveau boss ont leurs propres valeurs, calées sur leurs voisins du même chapitre. Le coop v1.33.1 (code de variante 9 pour LE PILON) et le gardien ŒIL DE LA FAILLE de 4-08 restent intacts ; aucune dépendance ajoutée ; la qualité HAUTE est inchangée.',
  },
];

export const V142_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '12,5 ms',
  p95: '18,1 ms de p95',
  calls: '309 appels',
  tris: '80 448 triangles',
  programs: '47 programmes',
  before: 'v1.41 : 10,6 ms / 12,0 ms · 304 appels · 87 580 triangles · 66 programmes',
};

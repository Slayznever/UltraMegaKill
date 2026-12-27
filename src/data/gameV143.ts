// VAGUE 53 — raccourci lisible de la v1.43 : les trois captures réelles du build
// v1.43.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src :
// level.ts, enemies.ts, enemyRoster.ts, enemyModels.ts, bossData.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V143_CAPTURE_IDS = ['v143-relief', 'v143-especes', 'v143-couronne'] as const;

export const V143_SHOTS = V143_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.43 introuvable : ${id}`);
  return capture;
});

export const V143_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'RELIEF RÉEL DANS LES CHAPITRES 1 À 3',
    text: 'Le générateur de salle (dressChapterRelief, level.ts) pose désormais de la vraie géométrie sur les murs, le sol et le plafond des salles procédurales des chapitres 1 à 3 : corniches à 2,75 m (segments de 4,4 m, 0,42 m de saillie, 0,32 m de haut) avec liseré et consoles, deux tuyaux par mur (3,46 m et 3,66 m de haut, colliers), deux niches murales à lampe par mur (cadre en saillie, fond sombre, barre lumineuse et halo), seuils et petites marches au pied du mur, grilles en fonte affleurantes au sol (cadre d’acier), et au plafond deux liernes longitudinales, deux sablières contre les murs et leurs attaches. La seule collision ajoutée est celle des corniches : on peut s’y poser. Le placement évite la herse (±2,8 m), les blocs de la disposition et les coins à crâne ; aucun passage ni aucune cachette n’est bloqué.',
  },
  {
    num: '02',
    title: 'TROIS NOUVELLES ESPÈCES (CHAPITRES 1 À 3)',
    text: 'BONDISSEUR (34 PV, 4,8 m/s, dès 1-06) saute par-dessus les couverts : télégraphe 0,55 s (cercle d’arrivée au sol), saut en cloche de 0,62 s jusqu’à 12 m (3,4 m de haut), atterrissage sur 3,2 m qui inflige 10 dégâts et une poussée de 5, puis récupération de 0,9 s. LUCARNE (24 PV, 4,0 m/s, dès 2-03) tire par une ouverture : télégraphe 0,8 s avec un cercle lumineux à 2,6 m sur le flanc du joueur, la lucarne s’ouvre à cet endroit et tire une orbe rapide parable de 9 dégâts à 20 m/s, recharge 2,4 à 3,0 s. TENAILLE (38 PV, 3,1 m/s, dès 3-04) porte un pince-bouclier : il bloque les tirs légers du côté de la pince, télégraphie 0,6 s puis frappe en arc frontal de 3,4 m (11 dégâts, parable), et change la pince de côté pendant 1,2 s. Toutes trois rejoignent les pools des chapitres 1 à 3, la Survie (vagues 10 et 12), le roster, le musée et le carnet.',
  },
  {
    num: '03',
    title: 'LA COURONNE, DIXIÈME BOSS DE SALLE',
    text: 'LA COURONNE (« Cime du Panthéon ») garde la salle de 5-05 (chapitre 5, LE PANTHÉON), 290 PV, type zone, même herse, même musée (10 gardiens) et même récompense (soin +40 PV). RUÉE DORÉE : télégraphe 0,6 s, charge dans l’axe verrouillé à 14 m/s sur 12 m au plus, 14 dégâts et poussée de 8, un pas de côté suffit. PLUIE D’OR : télégraphe 0,8 s, trois cercles verrouillés autour du joueur, orbes parables de 10 dégâts. Le modèle réutilise la silhouette du gardien de salle, teinté or (corps 1,85 / 1,45 / 0,62, lueur 2,3 / 1,8 / 0,7, gabarit 1,08) ; variante coop 10.',
  },
  {
    num: '04',
    title: 'PROFONDEUR D’IMAGE : BRUME ET POUSSIÈRE',
    text: 'Brume volumétrique légère : chaque lampe plafonnée et chaque gueule (la gueule du Prélude, les gueules de four de la Fournaise) enregistre un cône additif (fogVolume) ; les cônes sont fusionnés en un seul maillage par niveau (4 anneaux × 9 segments, un appel de dessin, attributs couleur + extinction) et un shader éclaire les bords (rim), éteint la brume loin de la source et la fait respirer lentement. Un seul maillage visible à la fois, niveau actif seulement, coupé en qualité BAS. Halo de poussière : les zones poussiéreuses (puits de lumière, grandes nefs, salles profondes) allument un unique sprite additif qui suit la caméra (position joueur + 1,55 m, échelle ~10,5 m, opacité 0,085 × présence, teinte du chapitre).',
  },
  {
    num: '05',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, seuil, vitesse, aucune hitbox ni texte de règle existants modifiés : les trois espèces et le boss ont leurs propres valeurs, calées sur leurs voisins. Le gardien ŒIL DE LA FAILLE de 4-08 et le coop v1.33.1 restent intacts (le snapshot sérialise la variante 10 pour LA COURONNE) ; aucune dépendance ajoutée ; le décor existant n’est pas retiré. Vérifié dans le navigateur : le coop local ?test=1&local=1 crée un code UMK-, lie les deux onglets, l’invité apparaît près de l’hôte, son tir touche un ennemi et l’hôte applique les dégâts (8 → 0 PV, ennemi éliminé).',
  },
];

export const V143_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '6,0 ms',
  p95: '10,8 ms de p95',
  calls: '280 appels',
  tris: '62 994 triangles',
  programs: '46 programmes',
  before: 'v1.42 : 12,5 ms / 18,1 ms · 309 appels · 80 448 triangles · 47 programmes',
};

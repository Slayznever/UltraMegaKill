// VAGUE 55 — raccourci lisible de la v1.44 : les trois captures réelles du build
// v1.44.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src :
// level.ts, enemies.ts, enemyRoster.ts, enemyModels.ts, enemySprites.ts, bossData.ts, game.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V144_CAPTURE_IDS = ['v144-relief', 'v144-especes', 'v144-regulateur'] as const;

export const V144_SHOTS = V144_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.44 introuvable : ${id}`);
  return capture;
});

export const V144_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'RELIEF PROPRE AUX CHAPITRES 4 À 7',
    text: 'Le relief de la v1.43 (level.ts, dressChapterReliefDeep) gagne les chapitres 4 à 7 avec un vocabulaire par chapitre, posé par le générateur de salle : L’ABÎME — passerelles de fonte à 2,75 m (caillebotis de 4,8 m, 0,56 m de saillie, poteaux, main courante, consoles, collision : on s’y pose), balcons de fonte à 3,6 m (dalle de 2,4 m, balustrade à barreaux, bande « danger » au sol, collision) et œils-de-bœuf à lueur violette ; LE PANTHÉON — arcatures murales (deux pilastres d’ivoire à base et chapiteau d’or, archivolte en trois blocs, clé dorée) et statues en niche (cadre d’ivoire en saillie, fond sombre doré, socle d’or, robe, épaules, tête et couronne, barre lumineuse et halo) ; LA MACHINE-MONDE — conduites le long du mur (trois tuyaux à 3,3 / 3,5 / 3,68 m, colliers, brides, boîtiers de jonction à lueur turquoise) et passerelles techniques à 3,0 m (caillebotis de 4,6 m, collision, garde-corps, chemin de câbles, bande « danger ») ; LA PORTE DE CUIVRE — linteaux de cuivre à 3,2 m (poutres de 3,4 m de long, 0,52 m de saillie, chanfrein d’acier, consoles, chapiteaux, clous de cuivre, sans collision) et grilles de cuivre (plaques affleurantes au sol à barreaux et cadre de cuivre, grilles murales verticales en saillie). Mêmes règles de placement qu’en v1.43 : hors herse (±2,8 m), hors blocs de la disposition et hors coins à crâne (z de −l + 6,4 à −1,4), aucune ouverture de passage bouchée ; seuil et bande « danger » à l’entrée, liernes et sablières au plafond dès 6 m. Seules les passerelles, les balcons et les passerelles techniques ont une collision.',
  },
  {
    num: '02',
    title: 'TROIS NOUVELLES ESPÈCES (CHAPITRES 4 À 7)',
    text: 'GUETTEUR (30 PV, 3,8 m/s, dès 4-02) reste à distance et se recharge à couvert : il garde 10 à 15 m, télégraphie 0,7 s (cercle bleu au bout de son canon), tire une orbe rapide parable de 10 dégâts à 21 m/s, puis rompt le contact vers le couvert le plus proche (coverPoint) et recharge 1,6 s avant de ressortir (sans couvert, il recule en gardant ses distances ; recharge 2,4 à 3,2 s) ; Survie vague 12 (2 au plus jusqu’à la vague 15, 3 dès la vague 16). BOURRON (44 PV, 3,5 m/s, dès 4-03) charge au sac : télégraphe 0,6 s, coup de sac sur 2,8 m (10 dégâts, poussée 4 m/s) ; à sa mort il se divise en deux BOURRONS MINEURS (12 PV, gabarit 62 %, 7 dégâts sur 2,4 m) — sauf s’il est tué par une explosion, un tir de rail ou une tête ; Survie vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14). CROCHETEUR (36 PV, 4,6 m/s, 3,1 m/s sous 3 m, dès 4-04) colle au joueur : croc à 0,55 s sur 3,4 m (9 dégâts), puis crochet de 1,9 m qui accroche 1,2 s et annule la vitesse d’éloignement (un dash ou un pas de côté le rompt), récupération 0,6 s ; Survie vague 14 (2 au plus jusqu’à la vague 13, 3 dès la vague 14). Toutes trois rejoignent les pools des chapitres 4 à 7, la Survie, le roster (48 espèces), le musée et le carnet.',
  },
  {
    num: '03',
    title: 'LE RÉGULATEUR, ONZIÈME BOSS DE SALLE',
    text: 'LE RÉGULATEUR (« Régulateur de la Machine-Monde ») garde la salle de 6-03 (chapitre 6, LA MACHINE-MONDE), 310 PV, type tir, catégories tir + mêlée, même herse, même musée (11 gardiens) et même récompense (soin +40 PV). BALAYAGE : télégraphe 0,7 s, cinq orbes parables de 8 dégâts à 17 m/s en éventail. PRESSE : télégraphe 0,6 s, charge à 13 m/s sur 10 m au plus, 13 dégâts et poussée de 6 m/s. Le modèle réutilise la silhouette du gardien de salle, teintée turquoise (corps 1,15 / 1,75 / 1,62, lueur 1,45 / 2,2 / 2,0, gabarit 1,14) ; variante coop 11.',
  },
  {
    num: '04',
    title: 'FIN DE PARTIE : SÉQUENCE DE VICTOIRE ET BILAN',
    text: 'Quand le dernier niveau tombe et que les 70 niveaux sont terminés (campagne normale, hors NG+, mutateurs, coop et épreuves), game.ts (showLevelComplete → startVictorySequence) joue une séquence de victoire avant l’écran de fin : carton « VICTOIRE — L’ENFER EST SCELLÉ » sur la scène figée, deux ondes dorées, éclair et fanfare, puis l’écran de fin s’ouvre au bout de 2,6 s avec le bilan : TEMPS TOTAL (somme des meilleurs temps des 70 niveaux), MORTS (compteur du musée), CRÂNES D’OR (trouvés / total) et ESPÈCES VUES (espèces rencontrées / 48). Un garde (victoryShown) empêche la séquence de s’afficher deux fois ; le minuteur mène toujours à l’écran de fin et il est annulé proprement au retour au menu, au rejeu ou à la fermeture. Le retour au menu réarme la séquence une seule fois.',
  },
  {
    num: '05',
    title: 'SANS TOUCHER À L’ÉQUILIBRAGE',
    text: 'Aucun dégât, PV, seuil, vitesse, aucune hitbox ni texte de règle existants modifiés : les trois espèces et le boss ont leurs propres valeurs, calées sur leurs voisins. Le gardien ŒIL DE LA FAILLE de 4-08 et le coop v1.33.1 restent intacts (le snapshot sérialise la variante 11 pour LE RÉGULATEUR et le gabarit réduit des BOURRONS MINEURS) ; aucune dépendance ajoutée ; le décor existant n’est pas retiré.',
  },
];

// Chiffres de trame remplis après la mesure 6-06 HAUTE de la vague 55.
export const V144_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '11,1 ms',
  p95: '26,0 ms de p95',
  calls: '290 appels',
  tris: '90 422 triangles',
  programs: '53 programmes',
  before: 'v1.42 : 12,5 ms / 18,1 ms · 309 appels · 80 448 triangles · 47 programmes',
};

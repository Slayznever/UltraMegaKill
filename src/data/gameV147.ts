// VAGUE 60 — raccourci lisible de la v1.47 : les quatre captures réelles du build
// v1.47.0 (déjà dans GAME_CAPTURES) et les vrais chiffres de la vague (game-src :
// enemyRoster.ts, bossData.ts, level/level.ts, engine/renderData.ts, version.ts).

import { GAME_CAPTURES } from './gameCaptures';

export const V147_CAPTURE_IDS = ['v147-nef', 'v147-cuves', 'v147-rotonde', 'v147-conduites'] as const;

export const V147_SHOTS = V147_CAPTURE_IDS.map((id) => {
  const capture = GAME_CAPTURES.find((item) => item.id === id);
  if (!capture) throw new Error(`Capture v1.47 introuvable : ${id}`);
  return capture;
});

export const V147_FEATURES: { num: string; title: string; text: string }[] = [
  {
    num: '01',
    title: 'QUATRE NOUVELLES ESPÈCES (56 AU ROSTER)',
    text: 'enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts — ajoutées aux pools des chapitres 1 à 7, aux niveaux imposés et à la Survie (vagues 12 et 14), au musée et au carnet. REPIQUEUR (26 PV, 3,0 m/s) — petit traqueur rapide qui frappe au contact par brèves ruées. LA SOUFFLERIE (48 PV, 1,8 m/s) — souffle un cône de vent télégraphié au sol ; on sort du cône ou on passe derrière. LE CLOU (22 PV, 5,2 m/s) — fonce droit sur le joueur en ligne, télégraphe court, s’écrase sur les murs. LE TISSERAND (56 PV, 2,6 m/s) — tisse un fil entre deux points qui ralentit et blesse ; un seul par salle. Aucun chiffre des espèces existantes n’a changé ; 56 espèces au total.',
  },
  {
    num: '02',
    title: 'LE SOUPIRAIL, TREIZIÈME GARDIEN DE SALLE (2-09)',
    text: 'bossData.ts (ROOM_BOSSES, 13e entrée, id « soupirail », « LE SOUPIRAIL », sous-titre « Soufflets de froid du Coffre », chapitre 2, niveau 18 = 2-09, 300 PV, type zone, soin +40 PV, code de variante coop 13) et enemies.ts (aiSalle). TROIS BOUCHES fixes crachent à tour de rôle : télégraphe 1,0 s (cône bleu clair au sol), puis souffle de 0,5 s — cône de 12 m de long sur 11 m de large, 14 dégâts et fort recul (18), un seul coup par souffle. FLACQUE DE GIVRE : là où le cône est passé, 6 s ; dedans, la vitesse du joueur est ×0,5, sans dégât. RÉCUPÉRATION : 1,4 s après les trois bouches, dégâts subis ×1,5 ; recharge entre deux séries 1,6 à 2,2 s. 13 gardiens de salle, 83 boss au total (70 de niveau + 13 de salle), musée 13/13.',
  },
  {
    num: '03',
    title: 'QUATRE SALLES NEUVES (CHAPITRES 1 À 4) ET DEUX AMBIANCES (7 → 9)',
    text: 'level/level.ts : NEF DES GALERIES (galeries basses le long des murs, piliers hauts, 4 grands arcs, 2 puits de lumière froids) en 1-04 et 3-08 ; COUR DES PILIERS (grille 3 × 3 de neuf piliers de 2,3 m, couloirs de 3,9 m) en 2-02 et 4-09 ; HALLE AUX CUVES (deux rangées de trois cuves de 2,6 m de diamètre sur 3 m de haut, couvercles luisants, buée) en 2-08 et 3-04 ; PUITS DES PASSERELLES (quatre regards sombres autour d’une croix de passerelles de 1,9 m) en 1-06 et 4-03. Un nouveau sac de tirage pour les chapitres 1 à 4 les fait aussi sortir en jeu (19 dispositions). engine/renderData.ts : AUBE DE CUIVRE (index 7 — ciel vert-de-gris, horizon de cuivre, contre-jour cyan, brume froide 0,014) et NUIT DE BRAISES ÉTOUFFÉES (index 8 — nuit étoilée, braises lentes, exposition 0,74, brume dense 0,019), appliquées à une partie des niveaux des chapitres 1 à 4 sans écraser les sept ambiances existantes.',
  },
  {
    num: '04',
    title: 'DEUX SALLES NEUVES POUR LES CHAPITRES 5 À 7 (19 → 21 DISPOSITIONS)',
    text: 'level/level.ts : ROTONDE DES STATUES (Panthéon, marbre et or) — estrade centrale surélevée de 0,55 m, six colonnes de marbre de 2,5 m autour d’un obélisque d’or de 4,2 m, lustre annulaire à six cierges, deux arcs dorés, puits de lumière ; en 5-04, 5-08 et 5-05 (LA COURONNE). GALERIES DE CONDUITES (Machine-Monde et Porte de Cuivre, fonte, cuivre et turquoise) — deux galeries latérales surélevées de 1,15 m avec garde-corps, quatre piles de conduites de 2,2 m, collecteur central bas de 0,95 m, collecteurs muraux et traverses au plafond, deux lampes à arc ; en 6-04, 6-08, 7-04, 7-08, 6-09 (LE CONTREPOIDS) et 7-06. TURBINES JUMELLES (6-05) et ENGRENAGES DE CUIVRE (7-05) restent telles quelles. Décor et lumières fusionnés au build comme dressV147Layout ; aucun chiffre d’équilibrage changé.',
  },
];

// Chiffres de trame remplis après la mesure 6-06 HAUTE de la vague 60 (même protocole que le lot 3).
export const V147_PERF = {
  room: '6-06',
  quality: 'qualité haute',
  median: '8,3 ms',
  p95: '12,6 ms de p95',
  calls: '93 appels',
  tris: '80 916 triangles',
  programs: '56 programmes',
  before:
    'v1.46 (vague 58) : 10,7 ms / 23,7 ms · 293 appels · 93 486 triangles · 54 programmes ; v1.47 lot 3 (même protocole) : 9,2 ms / 11,4 ms · 93 appels · 75 996 triangles',
  machine: 'navigateur cloud Chromium, ANGLE Metal Apple M4 Pro, 1440×900, profile(24, 6), 100 pas de simulation, 12 ennemis vivants',
};

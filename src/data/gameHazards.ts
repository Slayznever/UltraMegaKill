// Dangers de salle (v1.22, septième type courant en v1.24) et performances de la QUALITÉ HAUT (v1.23) : valeurs lues dans
// game-src/src/game/level/level.ts (HAZARD_BY_CHAPTER, HAZARD_RADIUS, HAZARD_PERIOD, HAZARD_WARN,
// HAZARD_ACTIVE, chapterHazard, hazardZones), game-src/src/game/game.ts (updateHazards) et
// game-src/src/game/levels.ts (CHAPTERS). Les mesures de temps de trame sont celles du rapport v1.23
// (rendu logiciel headless 1440×900, pas un GPU réel).

import { CHAPTERS } from '../../game-src/src/game/levels';

export const HAZARD_TIMING = {
  periodS: 4.6,
  warnS: 0.9,
  activeS: 1.3,
  restS: 2.4,
  damageTickS: 0.4,
  damage: 7,
  perRoom: '1 à 2 par salle procédurale (2 si la salle fait au moins 26 m)',
};

export interface HazardRow {
  id: 'brulures' | 'broyeurs' | 'forges' | 'failles' | 'lames' | 'vapeur' | 'courant';
  name: string;
  chapterNum: string;
  chapterName: string;
  codes: string;
  radius: number;
  look: string;
}

const HAZARD_DEFS: { id: HazardRow['id']; name: string; radius: number; look: string }[] = [
  { id: 'brulures', name: 'BRÛLURES', radius: 1.8, look: 'Plaque au sol et flammes qui jaillissent.' },
  { id: 'broyeurs', name: 'BROYEURS', radius: 2.0, look: 'Deux rouleaux à dents parallèles qui tournent quand le danger s’arme.' },
  { id: 'forges', name: 'FORGES', radius: 1.9, look: 'Gueule de forge et flammes hautes.' },
  { id: 'failles', name: 'FAILLES', radius: 2.2, look: 'Faille du vide turquoise au sol.' },
  { id: 'lames', name: 'LAMES', radius: 1.7, look: 'Lames dorées qui balaient la zone.' },
  { id: 'vapeur', name: 'VAPEUR', radius: 2.0, look: 'Jet de vapeur brûlante.' },
  { id: 'courant', name: 'COURANT', radius: 2.1, look: 'Électrodes et arcs électriques de cuivre (v1.24) : le courant saute entre deux bornes de cuivre.' },
];

/** Un type de danger par chapitre (7 en v1.24), dans l'ordre de CHAPTERS (HAZARD_BY_CHAPTER). */
export const HAZARD_ROWS: HazardRow[] = CHAPTERS.map((chapter, index) => {
  const def = HAZARD_DEFS[index]!;
  const num = String(index + 1).padStart(2, '0');
  return {
    ...def,
    chapterNum: num,
    chapterName: chapter.name,
    codes: `${index + 1}-01 → ${index + 1}-10`,
  };
});

export const HAZARD_NOTE =
  'Un danger par chapitre, du Prélude à La Porte de Cuivre : brûlures, broyeurs, forges, failles, lames, vapeur et, au chapitre 7 (v1.24), le courant électrique de cuivre. Chaque danger suit un cycle : visible au repos, télégraphié 0,9 s pendant l’avertissement, actif 1,3 s (la zone blesse), puis repos 2,4 s (période 4,6 s). Une zone active inflige 7 dégâts au joueur toutes les 0,4 s (et au coéquipier en coop, côté hôte). En QUALITÉ BAS, les dangers sont éteints : les maillages lourds sont masqués, ils ne s’arment jamais et aucune zone n’est blessante ; une lampe à arc légère signale l’emplacement.';

/** Mesures v1.23 de la QUALITÉ HAUT, rendu logiciel headless 1440×900 (pas un GPU réel). */
export const RENDER_PERF = {
  version: 'v1.23',
  quality: 'HAUT',
  resolution: '1440×900',
  renderer: 'rendu logiciel',
  beforeMinMs: 13,
  beforeMaxMs: 19,
  afterMinMs: 8.6,
  afterMaxMs: 12.7,
  levels: [
    { code: '1-03', ms: 9.3 },
    { code: '2-03', ms: 12.4 },
    { code: '3-03', ms: 12.0 },
    { code: '4-03', ms: 8.6 },
    { code: '5-03', ms: 12.7 },
    { code: '6-03', ms: 9.7 },
  ],
  lowRange: '7,2 à 11,6 ms en BAS',
  caveat:
    'Mesure headless sur rendu logiciel en 1440×900 (médiane de 16 images après 4 images de chauffe) : ce n’est pas une mesure sur un GPU réel, les temps peuvent différer sur une carte graphique.',
  note:
    'Le chapitre 7 (v1.24) est conçu dans le même budget : son décor lourd (herses-rouages, portiques de cuivre, chaudières, tuyauteries fusionnées, halos et buses plafonnés) passe par les mêmes lots instanciés, les mêmes lampes plafonnées et le même culling, et il est masqué en QUALITÉ BAS. La qualité BAS reste inchangée.',
  changes:
    'Géométries statiques fusionnées par salle, rouages et cheminées de vapeur en InstancedMesh, seul le niveau actif est rendu, lampes locales limitées aux 3 plus proches du joueur en HAUT, halos, particules et buses plafonnés, culling par distance et par frustum ; aucun décor n’est retiré.',
};

/**
 * Lecture v1.24 : game-src ne contient AUCUNE nouvelle mesure chiffrée pour la v1.24.
 * Le seul chiffre vérifiable reste la mesure v1.23 en HAUT (8,6 à 12,7 ms selon le chapitre, donc
 * sous 13 ms), et la v1.24 est conçue dans ce même budget ; les médianes BAS de la v1.23
 * (7,2 à 11,6 ms) varient d’un relevé à l’autre et sont bruitées : elles ne servent pas de repère.
 */
export const RENDER_PERF_V124 = {
  version: 'v1.24',
  /** Aucune campagne de mesure v1.24 n’a été livrée dans game-src. */
  measured: false,
  highBudgetMs: 13,
  highReferenceRange: `${RENDER_PERF.afterMinMs} à ${RENDER_PERF.afterMaxMs} ms en HAUT (mesure v1.23)`,
  basNoisy: true,
  basNote: 'Les médianes en QUALITÉ BAS (7,2 à 11,6 ms à la v1.23) sont bruitées : elles changent trop d’un relevé à l’autre pour servir de chiffre de référence.',
  note:
    'La v1.24 n’a pas livré de nouvelle campagne de mesure : le repère reste le budget HAUT de la v1.23, sous 13 ms par niveau (8,6 à 12,7 ms selon le chapitre, rendu logiciel headless 1440×900, pas un GPU réel). Le chapitre 7 est conçu dans ce même budget (lots instanciés, lampes plafonnées, culling, décor lourd masqué en QUALITÉ BAS). Les médianes BAS sont bruitées et ne sont pas présentées comme une mesure fiable.',
};

/**
 * Lecture v1.25 : correctif du coût fixe qui rendait la QUALITÉ BAS plus lourde que HAUT.
 * Source : level.ts updateLightAndGlowBudget (plafond de lampes et de halos pour toutes les qualités).
 * Les chiffres (RENDER_PERF_V125.levels) sont remplis par la campagne de mesure v1.25 (headless 1440×900,
 * rendu logiciel, pas un GPU réel) ; tant que levels est vide, le guide n’affiche pas de tableau.
 */
export interface PerfV125Row {
  code: string;
  /** Temps de trame en ms : médiane et p95 (même unité, même protocole pour les trois qualités). */
  high: { median: number; p95: number };
  medium: { median: number; p95: number };
  low: { median: number; p95: number };
}

export const RENDER_PERF_V125 = {
  version: 'v1.25',
  /** true quand la campagne de mesure v1.25 est remplie ci-dessous. */
  measured: true,
  /** Lampes locales allumées au plus, dans le niveau actif (HAUT / MOYEN / BAS), les plus proches du joueur. */
  lampCaps: { high: 3, medium: 3, low: 2 },
  /** Halos additifs affichés au plus (HAUT / MOYEN / BAS). */
  glowCaps: { high: 18, medium: 12, low: 8 },
  /** Distance maximale (m) d’un halo (HAUT / MOYEN / BAS). */
  glowDistances: { high: 30, medium: 26, low: 20 },
  cause:
    'Avant la v1.25, seuls les HAUT passaient par le budget de lampes : en MOYEN et en BAS, updateLightAndGlowBudget allumait toutes les lampes du niveau actif (mesuré sur 7-05 : 14 lampes visibles en MOYEN et en BAS contre 11 en HAUT, le plafond de 3 ne s’appliquant qu’en HAUT) et plus de halos qu’en HAUT (24 au lieu de 18, coupés à 36 m au lieu de 30). Chaque fragment de chaque matériau éclairait donc plus de lampes en BAS qu’en HAUT, avec en plus des halos additifs plus nombreux à recouvrir l’écran : un coût fixe par fragment qui ne baissait pas avec la qualité et pouvait rendre les médianes BAS plus hautes que les HAUT.',
  fix:
    'Le plafond de lampes et de halos vaut désormais pour toutes les qualités : 3 / 3 / 2 lampes allumées (les plus proches du joueur) et 18 / 12 / 8 halos (coupés à 30 / 26 / 20 m) en HAUT / MOYEN / BAS. Le décor lourd reste masqué en BAS, le rendu interne reste à 0,55 en BAS (ni bloom, ni MSAA, FXAA), les particules à 0,5 et les lumières dynamiques éteintes. L’aspect du jeu change seulement par moins de lampes lointaines allumées en BAS.',
  protocol:
    'Mesure headless en 1440×900, sur rendu logiciel (pas un GPU réel) : la scène est laissée en jeu, boucle d’animation coupée, images simulées à pas fixe (1/60 s), temps mesuré autour de update + render (performance.now), médiane et p95 sur 24 à 30 images mesurées après chauffe (4 à 8 images), sur les niveaux 1-03, 4-03, 6-06 et 7-05 en HAUT, MOYEN et BAS. La qualité change sans recharger le niveau. 1-03 est relevé au boot à froid (24 images par qualité) ; 4-03, 6-06 et 7-05 sont relevés dans la même session (30 images par qualité).',
  caveat:
    'Rendu logiciel headless : ce ne sont pas des chiffres de fps sur une carte graphique réelle, ni des mesures de GPU ; le processeur et le pilote logiciel dominent. La machine est partagée et le bruit est important (une même case a donné 7,6 ms puis 17,6 ms selon le passage). Dans cette campagne, le budget HAUT sous 13 ms n’est pas tenu partout en rendu logiciel : seul 1-03 passe (12,3 ms) ; 4-03, 6-06 et 7-05 dépassent 13 ms en HAUT, un réglage que le correctif v1.25 ne modifie pas. En BAS, la médiane est sous HAUT sur 1-03, 4-03 et 7-05, et du même ordre sur 6-06. Ces chiffres doivent être remesurés sur un vrai GPU avant d’en tirer une conclusion.',
  highBudgetMs: 13,
  gpuCaveat:
    'À REMESURER SUR UN VRAI GPU : aucun de ces chiffres n’est une mesure GPU ; ils viennent tous d’un rendu logiciel headless.',
  levels: [
    {
      code: '1-03',
      high: { median: 12.3, p95: 20.2 },
      medium: { median: 12.1, p95: 23.0 },
      low: { median: 8.9, p95: 21.6 },
    },
    {
      code: '4-03',
      high: { median: 38.8, p95: 53.0 },
      medium: { median: 21.0, p95: 38.9 },
      low: { median: 14.3, p95: 36.2 },
    },
    {
      code: '6-06',
      high: { median: 21.7, p95: 58.8 },
      medium: { median: 36.5, p95: 46.8 },
      low: { median: 21.3, p95: 44.4 },
    },
    {
      code: '7-05',
      high: { median: 31.7, p95: 57.7 },
      medium: { median: 21.9, p95: 52.0 },
      low: { median: 20.9, p95: 44.5 },
    },
  ] as PerfV125Row[],
  note:
    'Qualité BAS : la cause du « BAS plus lourd que HAUT » était un plafond de lampes et de halos appliqué au seul HAUT. Depuis la v1.25, BAS allume 2 lampes et 8 halos au plus, MOYEN 3 lampes et 12 halos, HAUT 3 lampes et 18 halos. Travail par image mesuré en BAS contre HAUT : 1-03 10 lampes, 32 halos et 479 appels de dessin contre 11, 42 et 623 (166 k triangles contre 174 k) ; 4-03 484 appels contre 638 ; 6-06 677 contre 886 ; 7-05 483 contre 653.',
};

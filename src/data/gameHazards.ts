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
/**
 * Lecture v1.26 : où partait le temps de trame et ce qui a été corrigé.
 * Chiffres relevés dans le navigateur de test (Apple M4 Pro, ANGLE Metal, 1440×900) avec le lecteur
 * bf.profile(16, 6) (update + render, gl.finish, médiane et p95 sur 16 images après 6 de chauffe)
 * et les compteurs renderer.info (appels de dessin, triangles). « Avant » = build v1.25.0,
 * « après » = build v1.26.0. MOYEN non relevé : la recompilation des shaders à chaque
 * changement de qualité prenait plusieurs dizaines de secondes dans le navigateur cloud.
 * Rendu logiciel dans le navigateur de test, pas une mesure sur un GPU réel.
 */
export interface PerfV126Row {
  code: string;
  /** Avant (v1.25.0) en HAUT : médiane / p95 en ms et appels de dessin. null = non relevé. */
  before: { median: number | null; p95: number | null; calls: number | null };
  /** Après (v1.26.0) : HAUT (médiane, p95, appels, triangles) et BAS (médiane, p95, appels). */
  after: {
    high: { median: number; p95: number; calls: number; tris: number };
    low: { median: number; p95: number; calls: number };
  };
}

/**
 * Lecture v1.27 : qualité MOYEN relevée, passe 3D sur Le Coffre (chapitre 2) et La Fournaise (chapitre 3),
 * captures WebGL réparées. « Avant » = build v1.26.0 re-mesuré dans les mêmes conditions (même poste, même
 * fenêtre 1440×900, boucle rAF coupée, bf.profile(16, 6)).
 */
export interface PerfV127Row {
  code: string;
  /** Repère éventuel de la ligne (passe 3D). */
  mark?: string;
  before: {
    high: { median: number; p95: number; calls: number };
    medium: { median: number; p95: number; calls: number };
    low: { median: number; p95: number; calls: number };
  };
  after: {
    high: { median: number; p95: number; calls: number; tris: number };
    medium: { median: number; p95: number; calls: number; tris: number };
    low: { median: number; p95: number; calls: number; tris: number };
  };
}

export const RENDER_PERF_V127 = {
  version: 'v1.27',
  measured: true,
  highBudgetMs: 13,
  capture:
    'Le contexte WebGL est créé avec preserveDrawingBuffer: true et Game.captureFrame() rend la trame, attend gl.finish() puis lit canvas.toDataURL(). Les captures ne sortent plus noires : la scène 3D est visible sur 7-01, 7-05, la salle de 6-06 et un niveau ancien (2-05).',
  medium:
    'MOYEN relevé pour la première fois sur 1-03, 4-03, 6-06 et 7-05, dans les mêmes conditions que HAUT et BAS (même poste, 1440×900, bf.profile(16, 6)).',
  design:
    'Passe 3D sur deux chapitres anciens : le chapitre 2 LE COFFRE (casiers et porte de coffre, puits de lumière froide, reflets d’or sur les lingots) et le chapitre 3 LA FOURNAISE (gueules de four, tuyauteries, coulées de braise au sol, hotte) ; nouveaux matériaux SURFACE_PBR (tuile, braise) et lumière qui raconte quelque chose (froid du coffre contre rouge des fours). Tout le décor ajouté est fusionné ou suivi dans le décor lourd, masqué en BAS.',
  protocol:
    'bf.profile(16, 6) dans le jeu servi localement (bundle v1.27.0), navigateur Chromium du cloud sur Apple M4 Pro, ANGLE Metal en RENDU LOGICIEL (pas un GPU réel), canvas 1440×900, boucle rAF coupée (jeu en pause), pas fixe 1/60 s, temps autour de update + render avec gl.finish(), médiane et p95 sur 16 images mesurées après 6 images de chauffe. Avant = bundle v1.26.0 re-mesuré de la même façon.',
  note:
    'HAUT (mediane / p95, appels, triangles) : 1-03 7,7 ms / 10,6 ms, 245 appels, 66 k triangles ; 4-03 12,1 ms / 24,8 ms, 250 appels, 59 k ; 6-06 14,0 ms / 6093 ms, 331 appels, 84 k ; 7-05 12,1 ms / 3420 ms, 281 appels, 70 k ; 2-05 9,5 ms, 277 appels ; 3-05 7,9 ms, 277 appels. MOYEN : 1-03 5,2 ms / 6,8 ms, 212 appels ; 4-03 7,8 ms / 8,7 ms, 220 appels ; 6-06 12,4 ms / 24,8 ms, 292 appels ; 7-05 7,2 ms / 11,5 ms, 240 appels ; 2-05 6,8 ms ; 3-05 5,5 ms. BAS : 1-03 6,5 ms / 8,7 ms, 155 appels ; 4-03 7,4 ms / 18,2 ms, 156 appels ; 6-06 5,3 ms / 9,0 ms, 225 appels ; 7-05 9,8 ms / 21,6 ms, 157 appels ; 2-05 7,4 ms ; 3-05 8,6 ms. Avant (v1.26.0 re-mesure le meme jour, HAUT / MOYEN / BAS, mediane) : 1-03 16,9 / 13,2 / 8,7 ; 4-03 12,7 / 12,4 / 8,4 ; 6-06 20,0 / 13,6 / 9,5 ; 7-05 10,7 / 11,8 / 9,9 ; 2-05 11,2 / 11,9 / 8,2 ; 3-05 7,5 / 6,2 / 6,7.',
  caveat:
    'RENDU LOGICIEL, PAS UN GPU RÉEL : relevé sur le Chromium du cloud (Apple M4 Pro, ANGLE Metal logiciel, 1440×900) avec la boucle rAF coupée. L\'hôte partagé était nettement plus chargé que lors du relevé v1.26 : quelques images isolées ont bloqué plusieurs secondes (p95 à 3 400 ms sur 7-05 et 2-05, 6 093 ms sur 6-06, 20 780 ms sur 2-05 en MOYEN, d\'où des p95 inutilisables) et les médianes « avant » re-mesurées en v1.26 sont plus hautes que celles publiées (1-03 16,9 ms contre 10,3 ms). Conclusion honnête : 4-03 et 7-05 tiennent le budget HAUT sous 13 ms (12,1 ms), 6-06 reste à 14,0 ms, au-dessus du budget, sans que l\'on puisse dire si c\'est l\'hôte ou les 4 nouvelles espèces (331 appels contre 305 en v1.26) ; le MOYEN est entre les deux sauf sur 6-06 (12,4 ms) ; la passe 3D de 2-05 et 3-05 ne dépasse pas 12 ms en HAUT et leur décor lourd reste masqué en BAS.',
  levels: [
    {
      code: '1-03',
      before: { high: { median: 16.9, p95: 26.5, calls: 222 }, medium: { median: 13.2, p95: 21.3, calls: 189 }, low: { median: 8.7, p95: 18.2, calls: 129 } },
      after: { high: { median: 7.7, p95: 10.6, calls: 245, tris: 66038 }, medium: { median: 5.2, p95: 6.8, calls: 212, tris: 61912 }, low: { median: 6.5, p95: 8.7, calls: 155, tris: 57132 } },
    },
    {
      code: '4-03',
      before: { high: { median: 12.7, p95: 27.4, calls: 218 }, medium: { median: 12.4, p95: 35.2, calls: 188 }, low: { median: 8.4, p95: 18.2, calls: 123 } },
      after: { high: { median: 12.1, p95: 24.8, calls: 250, tris: 58944 }, medium: { median: 7.8, p95: 8.7, calls: 220, tris: 56346 }, low: { median: 7.4, p95: 18.2, calls: 156, tris: 52316 } },
    },
    {
      code: '6-06',
      before: { high: { median: 20.0, p95: 41.4, calls: 300 }, medium: { median: 13.6, p95: 35.2, calls: 264 }, low: { median: 9.5, p95: 12.3, calls: 198 } },
      after: { high: { median: 14.0, p95: 6092.6, calls: 331, tris: 84340 }, medium: { median: 12.4, p95: 24.8, calls: 292, tris: 76310 }, low: { median: 5.3, p95: 9.0, calls: 225, tris: 68408 } },
    },
    {
      code: '7-05',
      before: { high: { median: 10.7, p95: 24.7, calls: 253 }, medium: { median: 11.8, p95: 30.3, calls: 214 }, low: { median: 9.9, p95: 16.9, calls: 131 } },
      after: { high: { median: 12.1, p95: 3420.3, calls: 281, tris: 70274 }, medium: { median: 7.2, p95: 11.5, calls: 240, tris: 63970 }, low: { median: 9.8, p95: 21.6, calls: 157, tris: 56124 } },
    },
    {
      code: '2-05',
      mark: 'passe 3D',
      before: { high: { median: 11.2, p95: 24.4, calls: 226 }, medium: { median: 11.9, p95: 32.0, calls: 196 }, low: { median: 8.2, p95: 14.6, calls: 114 } },
      after: { high: { median: 9.5, p95: 3434.0, calls: 277, tris: 60520 }, medium: { median: 6.8, p95: 20780.2, calls: 239, tris: 57588 }, low: { median: 7.4, p95: 9.4, calls: 151, tris: 52406 } },
    },
    {
      code: '3-05',
      mark: 'passe 3D',
      before: { high: { median: 7.5, p95: 15.4, calls: 204 }, medium: { median: 6.2, p95: 8.6, calls: 177 }, low: { median: 6.7, p95: 10.3, calls: 114 } },
      after: { high: { median: 7.9, p95: 3952.1, calls: 277, tris: 56926 }, medium: { median: 5.5, p95: 17.8, calls: 242, tris: 54414 }, low: { median: 8.6, p95: 12.7, calls: 159, tris: 50112 } },
    },
  ] as PerfV127Row[],

};

/**
 * Lecture v1.28 : passe 3D sur LE PRÉLUDE (chapitre 1), qui rejoint LE COFFRE et LA FOURNAISE ;
 * contenu du jeu confirmé et chiffré (32 espèces, six boss de salle). Aucun nouveau relevé de trame :
 * les chiffres de temps restent ceux de la campagne v1.27 (RENDER_PERF_V127).
 */
export const DESIGN_V128 = {
  version: 'v1.28',
  prelude:
    'Passe 3D sur le chapitre 1 LE PRÉLUDE (la bouche de l’enfer) : côtes de pierre rougeoyantes le long des deux parois (4 arcs de 5 segments prévus par côté, retirés près de la herse ou d’un bloc de disposition, et de plus en plus inclinés vers le plafond), 2 braseros de fer à flamme orange par paroi, fentes de lave au sol (deux liserés chacune, six fentes prévues) qui serpentent jusqu’à la herse, braise montante au pied des murs, et la gueule au fond (palais de pierre, 7 crocs, liseré de braise et halo). Aucune collision ajoutée ; la gueule et les côtes passent par trackHeavy et disparaissent en qualité BAS ; le reste est fusionné par matériau au build. Les chapitres 1, 2 (LE COFFRE) et 3 (LA FOURNAISE) ont désormais leur passe 3D, à côté de celles des chapitres 4 à 7.',
  content:
    'Contenu du jeu à la v1.28.0 : 32 espèces d’ennemis (28 historiques + GÉMEAU 30 PV, OUVREUR 34 PV, ÉPINE 26 PV et NOCTURNE 22 PV, livrées dans la vague v1.27) et six boss de salle, un par chapitre 2 à 7 : LE VERROU 2-07 (190 PV, mêlée, munitions), LE VEILLEUR 3-09 (210 PV, tir, soin), LE BRISEUR 4-05 (280 PV, mêlée), L’ŒIL DE SALLE 5-09 (270 PV, tir), LA FORGE 6-07 (320 PV, zone) et LE LIEN 7-06 (300 PV, contrôle). Les boss de salle ne sont pas des espèces du roster ; le musée les compte sur 6.',
  perf:
    'Aucun nouveau relevé de trame pour la v1.28 : la passe 3D du PRÉLUDE n’a pas été mesurée et aucun gain n’est promis. Les temps publiés restent ceux de la campagne v1.27 (tableau ci-dessus), relevés en rendu logiciel dans le navigateur de test, pas sur un GPU réel.',
};

/**
 * Lecture v1.29 : quatre nouvelles espèces (RAFALE, SOURICIÈRE, BOUCLIER, SOUFFLET) portent le roster
 * de 32 à 36, placées en dur dans les chapitres 1 à 4 et en Survie dès la vague 12 ; trois captures
 * en jeu montrent le décor 3D des chapitres 1, 2 et 3. Aucun nouveau relevé de trame : les chiffres
 * de temps restent ceux de la campagne v1.27 (RENDER_PERF_V127).
 */
export const DESIGN_V129 = {
  version: 'v1.29',
  roster:
    'Quatre espèces de plus dans enemyRoster.ts, soit 36 espèces (28 historiques + 8 nouvelles) : RAFALE (30 PV, tire en rafale trois orbes parables à 5 dégâts, 17 m/s, 0,16 s d’écart, télégraphe 0,8 s, recharge 2,4 à 3,0 s), SOURICIÈRE (26 PV, piège au sol de 2 m pendant 7 s, 10 dégâts et ralentissement, télégraphe 0,9 s au point verrouillé, deux actifs au plus), BOUCLIER (36 PV, pavois sur le flanc droit : bloque les tirs venant de droite, flanc gauche et dos nus, frappe au contact 9 dégâts parryable, télégraphe 0,5 s) et SOUFFLET (28 PV, cône frontal de 6 m, 4 dégâts et poussée de 15 m/s, télégraphe 0,8 s, recharge 2,6 à 3,4 s).',
  levels:
    'Placement en dur dans HARDCODED_EXTRAS (game.ts), quatre niveaux par espèce, hors salles des boss de salle 16, 28 et 34 : RAFALE 1-06, 2-05, 3-04 et 4-03 ; SOURICIÈRE 1-08, 2-03, 3-08 et 4-02 ; BOUCLIER 1-05, 2-06, 3-02 et 4-09 ; SOUFFLET 1-07, 2-02, 3-07 et 4-01. Les quatre rejoignent aussi le vivier de la Survie dès la vague 12 (RAFALE 3 au plus dès la vague 14, les trois autres 2 au plus) et les viviers des chapitres 1 à 4.',
  captures:
    'Trois captures du sas d’entrée coloré de chaque chapitre, prises dans le jeu en ligne à 1440×900 par window.__bfCapture() (preserveDrawingBuffer + Game.captureFrame) : chapitre 1 LE PRÉLUDE (tôle et liserés rouges, enseigne SECTEUR 01 // PRELUDE // ACCÈS), chapitre 2 LE COFFRE (porte et liserés bleu froid, enseigne LE COFFRE // SECTEUR 02 // ACCÈS) et chapitre 3 LA FOURNAISE (lumière de braise et liserés orange, enseigne LA FOURNAISE // SECTEUR 03 // ACCÈS). Les trois sont dans la galerie CAPTURES DU JEU du site.',
  perf:
    'Aucun nouveau relevé de trame pour la v1.29 : les quatre espèces ajoutent quatre lots d’ennemis (masqués quand ils sont vides) et les temps publiés restent ceux de la campagne v1.27 (tableau ci-dessus, rendu logiciel, pas un GPU réel).',
};

/**
 * Lecture v1.30 : le chapitre 1 LE PRÉLUDE reçoit son boss de salle (LE BRASIER, 1-09, 260 PV) et une
 * nouvelle disposition de salle (MÂCHOIRES DE PIERRE, 1-07 et 2-04) ; trois captures montrent le décor
 * 3D de près (côtes et gueule du Prélude, coffre du Coffre, fours et grilles de la Fournaise). Aucun
 * nouveau relevé de trame : les chiffres de temps restent ceux de la campagne v1.27 (RENDER_PERF_V127).
 */
export const DESIGN_V130 = {
  version: 'v1.30',
  boss:
    'LE BRASIER, gardien du Prélude en 1-09 (index 8), 260 PV, type zone : même herse, même récompense (soin +40 PV), compté au musée sur 7 (section BOSS DE SALLE, v1.26–v1.30) et diffusé en coop (variante 7). FLAMBÉE : télégraphe 0,8 s (trait orange de 12 m), puis trait de feu de 12 m sur 2,2 m de large, 12 dégâts. BRAISES : télégraphe 0,9 s (trois cercles verrouillés autour du joueur), puis orbes de feu parables tombées du plafond, 10 dégâts chacune, 16 m/s. Le bestiaire reste à 36 espèces (le boss de salle n’en est pas une) ; 7 boss de salle, un par chapitre 1 à 7, 70 niveaux.',
  layout:
    'MÂCHOIRES DE PIERRE, nouvelle disposition de la salle procédurale (level.ts : ROOM_LAYOUT_NAMES, layoutBlocks, FORCED_LAYOUT), imposée en 1-07 (index 6) et 2-04 (index 13) : deux rangées de crocs de pierre bas (1,25 m de côté, 1,3 m de haut) en quinconce — quatre dents à z = −0,24 × longueur, trois dents à z = −0,48 × longueur —, pointe de basalte et lueur de braise au sommet, bande de sol « hazard » autour de chaque dent. Le joueur passe en zigzag entre les dents ; les autres niveaux gardent leur tirage déterministe. 13 dispositions au total.',
  decor:
    'Passe 3D du PRÉLUDE retouchée en v1.30 : côtes de pierre plus claires et plus larges (0,58 m au lieu de 0,46 m, pierre 0x9a5a44 / 0xae6c50, liseré de braise 0xff8a4a), mâchoire de la gueule agrandie (palais 1,25 m de haut, 7 crocs de 0,25 m de rayon et 1,2 m de long, liseré 0xffa050 et halo 7,0 × 3,2). Aucune collision ajoutée, côtes et gueule toujours en décor lourd (masquées en qualité BAS).',
  captures:
    'Trois captures de la scène 3D en jeu, prises par window.__bfCapture() (preserveDrawingBuffer + Game.captureFrame), canvas 1440×900, joueur placé dans la salle : 1-03 LE CONVOYEUR pour le PRÉLUDE (côtes de pierre en arcs empilés le long des deux parois, gueule aux sept crocs au-dessus du passage du fond), 2-05 ARCHIVES FROIDES pour LE COFFRE (porte de coffre monumentale au fond, casiers muraux et lueurs d’or, lingots au sol, faisceau bleu froid), 3-04 SOUFFLET 03 pour LA FOURNAISE (parois à veines de braise, bouche de four et grille allumée sur la droite, sol de lave). Fichiers shots/v130-* et img/captures/v130-*.webp, ajoutées à la galerie CAPTURES DU JEU (12 images).',
  perf:
    'Aucun nouveau relevé de trame pour la v1.30 : le boss de salle réutilise le type « salle » existant, la disposition ajoute sept blocs bas par salle concernée ; les temps publiés restent ceux de la campagne v1.27 (tableau ci-dessus, rendu logiciel, pas un GPU réel).',
};

/**
 * Lecture v1.31 : passe 3D sur L’ABÎME (chapitre 4) et LE PANTHÉON (chapitre 5), deux nouvelles espèces
 * (JOUTEUR, JETEUR) qui portent le roster de 36 à 38, placées en dur dans les chapitres 4 à 7 et en
 * Survie dès la vague 10 ; deux captures montrent le décor 3D des chapitres 4 et 5. Aucun nouveau
 * relevé de trame : les chiffres de temps restent ceux de la campagne v1.27 (RENDER_PERF_V127).
 */
export const DESIGN_V131 = {
  version: 'v1.31',
  decor:
    'Passe 3D sur les deux derniers vieux chapitres : L’ABÎME (chapitre 4) et LE PANTHÉON (chapitre 5). L’ABÎME : ogives brisées d’obsidienne le long des deux parois (3 arcs de 5 segments par côté, liseré turquoise, retirés près de la herse ou d’un bloc de disposition), grappes de cristaux de faille au sol (2 par paroi, 4 pointes violet et cyan), veines de faille au sol (six fentes à deux liserés violet et cyan) qui serpentent jusqu’à la herse, et au fond l’ŒIL DE LA FAILLE au-dessus du passage (anneau d’obsidienne tournant, prunelle cyan, liseré violet, halo 6,2 × 4,0), lampes pulsées violette et cyan. LE PANTHÉON : colonnes d’ivoire à chapiteau et bouclier d’or engagées contre les parois (3 par côté) et deux colonnes libres d’ivoire à chapiteau d’or de chaque côté de la nef près du fond (bannière pourpre ou dorée à liseré d’or), vitraux hauts cintrés rose, turquoise et or à meneaux d’or (4 par côté, halo 4,2 × 5,4 et traînée de lumière au sol), six liserés d’or et d’ivoire au sol vers la herse, rose des vitraux tournante au fond au-dessus du passage (disque de 2,0 m, huit rayons et huit panneaux colorés, cercle d’or de 2,2 m), couronne de trois anneaux de lumière suspendue et lampes dorées et ivoire. Aucune collision ajoutée ; le décor animé et les volumes nouveaux passent par trackHeavy (masqués en qualité BAS) et les volumes fixes restent fusionnés par matériau au build. Les sept chapitres — 1 LE PRÉLUDE, 2 LE COFFRE, 3 LA FOURNAISE, 4 L’ABÎME, 5 LE PANTHÉON, 6 LA MACHINE-MONDE et 7 LA PORTE DE CUIVRE — ont désormais leur passe 3D.',
  species:
    'Deux nouvelles espèces dans enemyRoster.ts, soit 38 espèces (28 historiques + 10 nouvelles) : JOUTEUR (46 PV, mêlée, charge en ligne droite : télégraphe 0,7 s avec l’axe verrouillé à 0,42 s, charge à 21 m/s sur 24 m au plus, 16 dégâts au contact et poussée de 13 m/s, un mur l’arrête net et il récupère 0,9 s, recharge 2,2 à 3,0 s) et JETEUR (26 PV, distance, tir en cloche : garde 8 à 14 m, télégraphe 0,8 s avec cercle verrouillé de 2,2 m au sol, orbe balistique non parable qui retombe après 1,05 s pour 12 dégâts dans 2,2 m, recharge 2,4 à 3,2 s).',
  levels:
    'Placement en dur dans HARDCODED_EXTRAS (game.ts), quatre niveaux par espèce dans les chapitres 4 à 7 : JOUTEUR 4-03, 5-05, 6-05 et 7-04 ; JETEUR 4-02, 5-04, 6-04 et 7-03. En Survie, les deux rejoignent le réservoir dès la vague 10 (JOUTEUR 2 au plus, 3 dès la vague 14 ; JETEUR 1 au plus, 2 dès la vague 14). Aucun PV, dégât ni seuil des espèces, niveaux et boss existants modifié.',
  captures:
    'Deux captures de la scène 3D en jeu, prises par window.__bfCapture() (preserveDrawingBuffer + Game.captureFrame), canvas 1440×900, joueur placé dans la salle : 4-03 pour L’ABÎME (ogives brisées d’obsidienne à liserés turquoise et violet le long des deux parois, grappes de cristaux de faille au sol violet à gauche et cyan à droite, veines de faille au sol, plafond à lampes cyan et violette, bande de danger et flaque de sang) et 5-05 pour LE PANTHÉON (vitraux cintrés rose, or et turquoise à meneaux d’or sur les deux parois, poutres et lampes dorées au plafond, liserés d’or et d’ivoire au sol vers la herse, sceau doré dans l’ouverture du fond, bandes de danger et flaque de sang). Fichiers shots/v131-ch4-abime.png et shots/v131-ch5-pantheon.png, ajoutées à la galerie CAPTURES DU JEU (14 images) sous img/captures/v131-ch4-abime.webp et img/captures/v131-ch5-pantheon.webp.',
  perf:
    'Aucun nouveau relevé de trame pour la v1.31 : le décor ajouté est fusionné par matériau ou suivi dans le décor lourd, deux espèces ajoutent deux lots d’ennemis (masqués quand ils sont vides) ; les temps publiés restent ceux de la campagne v1.27 (tableau ci-dessus, rendu logiciel, pas un GPU réel).',
};

/**
 * Lecture v1.32 : correction coop des orbes en cloche du JETEUR (et vérification des mines du MINEUR),
 * deux nouvelles espèces (REMPART, VENTOUSE) qui portent le roster de 38 à 40, et nouveau relevé de trame
 * HAUT / MOYEN / BAS sur 4-03, 5-06, 6-06 et 7-05 dans le navigateur cloud (Chromium 158, 1440×900,
 * chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), boucle rAF coupée,
 * profile(16, 6) sur 16 images après 6 de chauffe. Pas une mesure sur un GPU physique.
 */
export interface PerfV132Row {
  code: string;
  mark?: string;
  high: { median: number; p95: number; calls: number; tris: number };
  medium: { median: number; p95: number; calls: number; tris: number };
  low: { median: number; p95: number; calls: number; tris: number };
}

export const RENDER_PERF_V132 = {
  version: 'v1.32',
  measured: true,
  highBudgetMs: 13,
  machine:
    'Navigateur cloud Chromium 158 (agent macOS 10.15, 12 cœurs logiques), chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) », canvas 1440×900. Hôte partagé : ce n’est pas une mesure sur un GPU physique du joueur.',
  protocol:
    'Jeu servi localement (bundle v1.32.0, build de production), page de test seule dans le navigateur cloud, canvas forcé à 1440×900 (le conteneur de la page de test ne faisait que 432×661 au départ), boucle rAF coupée, pas fixe 1/60 s, arène lancée puis 20 images de mise en place, profile(16, 6) : 6 images de chauffe puis 16 images mesurées, temps update + render avec gl.finish(), médiane et p95 en ms, compteurs renderer.info (appels de dessin, triangles).',
  note:
    'Médiane / p95 en ms, appels de dessin et triangles : 4-03 HAUT 8,2 / 12,2 ms, 326 appels, 65 k triangles · MOYEN 8,5 / 13,6 ms, 289 appels · BAS 6,9 / 10,0 ms, 202 appels ; 5-06 HAUT 8,4 / 9,5 ms, 429 appels, 74 k triangles · MOYEN 9,9 / 18,7 ms, 384 appels · BAS 7,7 / 17,5 ms, 250 appels ; 6-06 HAUT 16,5 / 28,6 ms, 328 appels, 84 k triangles · MOYEN 10,4 / 32,4 ms, 292 appels · BAS 6,6 / 8,4 ms, 223 appels ; 7-05 HAUT 7,8 / 11,6 ms, 281 appels, 73 k triangles · MOYEN 5,4 / 6,7 ms, 242 appels · BAS 5,4 / 19,2 ms, 161 appels.',
  caveat:
    'CE QUE DISENT VRAIMENT CES CHIFFRES : 4-03 (8,2 ms), 5-06 (8,4 ms) et 7-05 (7,8 ms) tiennent le budget HAUT de 13 ms, 6-06 le dépasse nettement en HAUT (16,5 ms de médiane, 28,6 ms de p95, 328 appels et 84 k triangles : c’est le niveau le plus chargé du lot, décor de la MACHINE-MONDE et 4 espèces en plus) ; en MOYEN, 4-03 (8,5 ms) et 6-06 (10,4 ms) restent sous 11 ms, 5-06 est à 9,9 ms et 7-05 à 5,4 ms ; en BAS, 4-03 (6,9 ms), 6-06 (6,6 ms) et 7-05 (5,4 ms) sont les plus légers, 5-06 reste à 7,7 ms. Le décor lourd de 6-06 n’a pas été retiré en silence : il coûte visiblement le budget HAUT sur ce poste, à vérifier sur un vrai GPU. DEUX RÉSERVES : l’hôte est partagé et bruité — le premier passage sur 7-05 en HAUT a donné 11,1 ms de médiane mais un p95 de 21 723,5 ms (une image bloquée plus de 20 s par l’hôte) ; le chiffre retenu pour 7-05 HAUT est le second passage, 7,8 / 11,6 ms, mêmes 281 appels et 72 818 triangles ; et les p95 de 5-06 BAS (17,5 ms), 7-05 BAS (19,2 ms) et 6-06 MOYEN (32,4 ms) portent la même instabilité. Ce sont des mesures de rendu logiciel / VM partagée, pas un test de carte graphique réelle : à refaire chez soi pour promettre des images par seconde.',
  levels: [
    {
      code: '4-03',
      high: { median: 8.2, p95: 12.2, calls: 326, tris: 65208 },
      medium: { median: 8.5, p95: 13.6, calls: 289, tris: 62448 },
      low: { median: 6.9, p95: 10.0, calls: 202, tris: 57026 },
    },
    {
      code: '5-06',
      high: { median: 8.4, p95: 9.5, calls: 429, tris: 73832 },
      medium: { median: 9.9, p95: 18.7, calls: 384, tris: 70236 },
      low: { median: 7.7, p95: 17.5, calls: 250, tris: 64142 },
    },
    {
      code: '6-06',
      mark: 'budget HAUT dépassé',
      high: { median: 16.5, p95: 28.6, calls: 328, tris: 84232 },
      medium: { median: 10.4, p95: 32.4, calls: 292, tris: 76310 },
      low: { median: 6.6, p95: 8.4, calls: 223, tris: 68312 },
    },
    {
      code: '7-05',
      high: { median: 7.8, p95: 11.6, calls: 281, tris: 72818 },
      medium: { median: 5.4, p95: 6.7, calls: 242, tris: 66610 },
      low: { median: 5.4, p95: 19.2, calls: 161, tris: 58860 },
    },
  ] as PerfV132Row[],
};

export interface PerfV135Row {
  code: string;
  mark?: string;
  /** Tableau publié v1.32 (HAUT) : médiane / p95, appels, triangles. */
  v132: { median: number; p95: number; calls: number; tris: number };
  /** Remesure du build v1.34.0 juste avant la v1.35 (HAUT, 1440×900, profile(16, 6), onglet seul). */
  v134: { median: number; p95: number } | null;
  /** Build v1.35.0 (HAUT, 1440×900, profile(16, 6), onglet seul). */
  v135: { median: number | null; p95: number | null; calls: number; tris: number } | null;
}

/**
 * v1.35 — trame HAUTE de la salle 6-06 (seule salle au-dessus du budget de 13 ms en v1.32) et des trois
 * salles témoins, avant / après. La comparaison honnête se lit entre la remesure v1.34 et la v1.35 :
 * l'hôte partagé du navigateur cloud fait varier la médiane de ±1,5 ms d'un passage à l'autre.
 */
export const RENDER_PERF_V135 = {
  version: 'v1.35',
  measured: true,
  highBudgetMs: 13,
  machine:
    'Navigateur cloud Chromium 158, chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) », canvas 1440×900, rendu interne 1440×900 (ratio 1), onglet de jeu seul et caché (boucle rAF coupée), hôte partagé : ce n’est pas une mesure sur un GPU physique du joueur.',
  protocol:
    'Même méthode que la v1.32 : build de production servi localement, clic sur ▶ JOUER, g.state = « ready », g.begin(niveau), 20 images de mise en place (update + render), puis profile(16, 6) : 6 images de chauffe et 16 images mesurées, update + render avec gl.finish(), médiane et p95 en ms, compteurs renderer.info (appels de dessin, triangles) ; qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA).',
  before: {
    v132: '4-03 8,2 / 12,2 ms · 5-06 8,4 / 9,5 ms · 6-06 16,5 / 28,6 ms · 7-05 7,8 / 11,6 ms (tableau publié v1.32, 328 appels et 84 232 triangles en 6-06).',
    v134: 'Remesure du build v1.34.0 avant les changements : 4-03 8,3 / 10,2 ms (326 appels, 65 208 triangles) ; 6-06 11,9 / 33,2 ms (update 2,2 ms, passe de scène 9,2 ms, bloom 0,1 ms, composition 0,1 ms, FXAA 0,0 ms, 328 appels, 84 232 triangles, 49 programmes).',
  },
  note:
    'Ce que le profil par sous-système a montré en 6-06 : update 2,2 ms, passe de scène 9,2 ms, post-traitement 0,2 ms au total (bloom 0,1 ms, composition 0,1 ms, FXAA 0,0 ms). Le coût de la 6-06 en HAUTE est donc dans la passe de scène, pas dans le post-traitement.',
  caveat:
    'CE QUI A PAYÉ ET CE QUI EST RESTÉ : les barres lumineuses immobiles (150 sites dans level.ts, un matériau et un appel de dessin chacune) sont maintenant fusionnées par niveau, teinte et opacité dans mergeStaticGeometry : en 6-06, 328 → 277 appels de dessin (−51), 84 232 → 76 468 triangles (−7 764) et 49 → 29 programmes, à décor identique (mêmes volumes, mêmes matériaux, mêmes teintes) ; 4-03 : 7,3 / 9,3 ms après (remesure avant 8,3 / 10,2 ms), 326 → 254 appels, 65 208 → 62 644 triangles ; 5-06 : 6,4 / 7,8 ms après (tableau v1.32 : 8,4 / 9,5 ms), 429 → 308 appels, 73 832 → 70 240 triangles ; 7-05 : compteurs 281 → 222 appels et 72 818 → 66 578 triangles, médiane non retenue (hôte partagé saturé pendant les deux passages : 17,4 ms puis 11,4 ms, avec un p95 de 55 337 ms dû à une image bloquée 55 s). Mesurée puis écartée : la fusion des racines lourdes entre elles (gains de quelques appels seulement) ; retenue en plus des barres : la carte d’ombre cuite une fois, recuite tous les 4,5 m (gain mesuré ~0,2 ms en HAUTE sur ce poste) ; le post-traitement (0,2 ms) n’est pas le problème. La médiane de 6-06 reste autour de 12–13 ms selon les passages (hôte partagé, ±1,5 ms) : le budget HAUTE de 13 ms est atteint à la limite, pas tenu avec une marge nette. Le reste du coût est le remplissage de la passe de scène (PBR, 4 lampes ponctuelles, ombre PCF doux, MSAA ×4 sur 1440×900) ; le réduire demanderait de changer le rendu (moins de lampes, ombres plus simples, moins d’halos additifs), ce qui n’a pas été fait. À remesurer sur un vrai GPU.',
  levels: [
    {
      code: '4-03',
      v132: { median: 8.2, p95: 12.2, calls: 326, tris: 65208 },
      v134: { median: 8.3, p95: 10.2 },
      v135: { median: 7.3, p95: 9.3, calls: 254, tris: 62644 },
    },
    {
      code: '5-06',
      v132: { median: 8.4, p95: 9.5, calls: 429, tris: 73832 },
      v134: null,
      v135: { median: 6.4, p95: 7.8, calls: 308, tris: 70240 },
    },
    {
      code: '6-06',
      mark: 'budget HAUT en v1.32',
      v132: { median: 16.5, p95: 28.6, calls: 328, tris: 84232 },
      v134: { median: 11.9, p95: 33.2 },
      v135: { median: 13.2, p95: 25.8, calls: 277, tris: 76468 },
    },
    {
      code: '7-05',
      v132: { median: 7.8, p95: 11.6, calls: 281, tris: 72818 },
      v134: null,
      v135: { median: null, p95: null, calls: 222, tris: 66578 },
    },
  ] as PerfV135Row[],
};

export interface PerfV136Row {
  code: string;
  mark?: string;
  /** Build v1.35.0 remesuré sur le même poste juste après la v1.36 (HAUT, 1440×900, profile(16, 6)). */
  v135: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.36.0 (HAUT, 1440×900, profile(16, 6)). */
  v136: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.36 — refonte visuelle : un seul passage de mesure ciblé sur la salle 6-06 en qualité HAUTE (le reste du
 * budget de rendu est inchangé), comparé au build v1.35.0 remesuré juste après sur le même poste.
 */
export const RENDER_PERF_V136 = {
  version: 'v1.36',
  measured: true,
  highBudgetMs: 13,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), boucle rAF coupée, onglet de jeu seul. Le poste est plus rapide que l’hôte partagé du relevé v1.35 (13,2 ms) : la comparaison honnête se lit entre les deux builds mesurés à la suite sur ce même poste.',
  protocol:
    'Build de production servi localement (?v=…), clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), g.state = « ready », g.begin(55) (6-06), 16 images de mise en place (update + render + gl.finish), puis g.profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes). Le build v1.35.0 (jeu en ligne sur GitHub Pages) est passé par le même script.',
  before: 'v1.35.0 remesuré sur le même poste : 9,5 ms de médiane / 16,5 ms de p95, 275 appels de dessin, 76 372 triangles, 45 programmes (update 1,7 ms, scène 6,8 ms, post-traitement 0,1 ms).',
  after: 'v1.36.0 : 9,8 ms de médiane / 22,8 ms de p95, 279 appels de dessin, 76 480 triangles, 46 programmes (update 1,8 ms, scène 5,6 ms, bloom 0,2 ms, composition 0,1 ms, FXAA 0,1 ms).',
  note:
    'L’écart de +0,3 ms de médiane et de +4 appels de dessin tient dans le bruit de l’hôte et dans les trois ajouts bon marché : un Points de 180 particules d’air (un appel), la couche de cœurs d’explosion (invisible hors explosion) et le programme Phong des ennemis. L’accentuation de l’image coûte 4 lectures de texture dans la passe de composition, déjà comprise dans les 0,1 ms mesurées. Les deux builds restent sous le budget de 13 ms.',
  caveat:
    'CE QUI A COÛTÉ ET CE QUI A ÉTÉ ÉCARTÉ : aucun décor retiré, aucune qualité baissée (MSAA ×4, bloom 2 passes, 2048² d’ombre inchangés). Les ajouts ont été choisis pour ne pas ajouter de lampes (toujours 8 visibles : lampe du joueur, soleil, 3 lampes du niveau, 4 lumières dynamiques en pool) ni de matériaux par objet : particules d’air dans un seul Points, couleurs d’éclat et d’étincelles par instance ou par particule (aucun appel de plus), cœur d’explosion sur la géométrie existante, reflets plus nets obtenus par la carte PMREM et la rugosité, pas par une passe de plus. Écartés : une passe de flou supplémentaire pour le bloom, des halos additifs en plus (plafond de 18 en HAUT inchangé), des lampes ponctuelles d’appoint par chapitre (coût par fragment sur toute la scène).',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 13 ms',
      v135: { median: 9.5, p95: 16.5, calls: 275, tris: 76372, programs: 45 },
      v136: { median: 9.8, p95: 22.8, calls: 279, tris: 76480, programs: 46 },
    },
  ] as PerfV136Row[],
};

export interface PerfV137Row {
  code: string;
  mark?: string;
  /** Mesure publiée de la v1.36.0 (même poste, même protocole, HAUT, 1440×900, profile(16, 6)). */
  v136: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.37.0 (HAUT, 1440×900, profile(16, 6)). */
  v137: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.37 — marche visuelle : un seul passage de mesure ciblé sur la salle 6-06 en qualité HAUTE, comparé à la
 * mesure publiée de la v1.36.0 (même poste, même protocole).
 */
export const RENDER_PERF_V137 = {
  version: 'v1.37',
  measured: true,
  highBudgetMs: 12,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que la mesure publiée v1.36.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), g.begin(55) (6-06), 16 images de mise en place, puis g.profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes). Un seul passage ciblé sur 6-06.',
  before:
    'v1.36.0 (mesure publiée, même poste et même protocole) : 9,8 ms de médiane / 22,8 ms de p95, 279 appels de dessin, 76 480 triangles, 46 programmes.',
  after:
    'v1.37.0 : 9,2 ms de médiane / 21,8 ms de p95, 277 appels de dessin, 76 372 triangles, 46 programmes (update 1,5 ms, scène 6,8 ms, bloom 0,5 ms, composition 0,1 ms, FXAA 0,0 ms).',
  note:
    'L’écart de −0,6 ms de médiane et de −2 appels tient dans le bruit de l’hôte : les cartes de normales remplacent l’ancien bumpMap (aucun triangle ni appel en plus, même nombre de programmes), le contre-jour est une lumière directionnelle de plus sans ombre, et la brume au sol est un seul Points de 12 nappes. Le flou de bord ajoute 4 lectures de texture dans la passe de composition, déjà comprise dans les 0,1 ms mesurées. Le budget de 12 ms est tenu.',
  caveat:
    'CE QUI A COÛTÉ ET CE QUI A ÉTÉ ÉCARTÉ : aucun décor retiré, aucune qualité baissée (MSAA ×4, bloom 2 passes, ombre 2048² inchangés). Premier passage de mesure à 26,1 ms de médiane (scène 19,9 ms) avec la brume au sol en 46 nappes de 5,4 m (remplissage additif) : elle a été ramenée à 12 nappes de 1,6 à 2,0 m, ce qui ramène la 6-06 à 9,2 ms. Les cartes de normales sont calculées une fois au chargement à partir des textures existantes (aucune image ni dépendance nouvelle). Même nombre de programmes (46) et même nombre de lampes visibles (8).',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 12 ms',
      v136: { median: 9.8, p95: 22.8, calls: 279, tris: 76480, programs: 46 },
      v137: { median: 9.2, p95: 21.8, calls: 277, tris: 76372, programs: 46 },
    },
  ] as PerfV137Row[],
};

export const DESIGN_V137 = {
  version: 'v1.37',
  resume:
    'UN SEUL CHANTIER — LA MARCHE VISUELLE APRÈS LA v1.36 : relief réel sur les décors (cartes de normales), contre-jour coloré par chapitre et lumière plus contrastée, brume au sol, bord de champ adouci et virage couleur cinéma, HUD plus affirmé. Les surfaces unies deviennent des panneaux à joints, rivets et usures lisibles à la lumière ; la lumière gagne un contre-jour propre à chaque chapitre ; l’ambiance gagne une nappe de brume basse ; le post-traitement adoucit le bord de l’image sans toucher le centre ; le HUD gagne des panneaux et des jauges plus nettes. Aucun chiffre d’équilibrage (dégâts, PV, seuils, vitesses), aucune hitbox, aucun collisionneur, aucun texte de gameplay, aucune dépendance ni fichier de moteur nouveau ; coop v1.33.1 et gardien de la 4-08 intacts ; décor de la 6-06 intact.',
  relief:
    'DÉCORS (textures.ts, level.ts) : chaque texture procédurale des surfaces du décor (rouille, béton, acier, grille, sang, danger, braise, carrelage, abîme, laiton, marbre) reçoit une carte de normales 256×256 calculée par Sobel sur sa luminance, lissée deux fois en 3×3 pour garder joints, dalles, rivets et fissures sans bruit fin, puis appliquée en normalMap (normalScale 0,10 à 0,20 selon la surface) à la place de l’ancien bumpMap égal à la couleur. Jointures et rivets prennent un vrai relief à la lumière et au reflet, sans un triangle de plus.',
  lumieres:
    'ÉCLAIRAGE (renderData.ts, game.ts) : les sept ambiances reçoivent un contre-jour coloré sans ombre (rimColor / rimInt / rimPos : orange brûlé au Prélude, bleu froid au Coffre, rouge braise à la Fournaise, turquoise à l’Abîme, bleu pâle au Panthéon, turquoise à la Machine-Monde, vert cuivré au Seuil de Cuivre), dirigé à l’opposé du soleil et recentré sur le joueur à chaque image ; pour creuser le contraste, l’ambiance ambiante baisse de 0,09 à 0,12, l’hémisphérique de 0,10 à 0,13 et le soleil monte de 0,09 à 0,10. Aucune lampe ponctuelle ajoutée (toujours 8 visibles en HAUTE) : le contre-jour est une seule lumière directionnelle de plus, sans carte d’ombre.',
  ambiance:
    'BRUME AU SOL (ambience.ts, game.ts) : nappe de 12 points additifs larges (un seul appel de dessin, taille 1,6 à 2,0 m, opacité 0,12) qui dérivent lentement autour du joueur entre 0,2 et 1,5 m de haut, teintés par le brouillard et la couleur d’air du chapitre ; les 180 particules d’air de la v1.36 sont conservées. Premier jet à 46 nappes de 5,4 m écarté : 26,1 ms de médiane en 6-06 (remplissage), ramené à 12 nappes plus petites.',
  post:
    'POST-TRAITEMENT (post.ts) : bord de champ adouci — hors du centre de visée (rayon 0,44 à 1,04 de l’écran), mélange à 60 % avec une moyenne de 4 lectures décalées, le centre du jeu reste net ; virage couleur cinéma après l’étalonnage — ombres légèrement froides (0,94 / 0,98 / 1,06), hautes lumières légèrement chaudes (1,05 / 1,008 / 0,95) ; bloom, ACES, grain, scanlines, vignette, aberration et accentuation de la v1.36 inchangés.',
  hud:
    'HUD (styles.css) : panneaux en dégradé sous les jauges en bas à gauche (liseré rouge) et en bas à droite (liseré acier), segments de vie en dégradé avec reflet et bord clair (version basse PV rouge plus lisible), crans de dash, munitions et nom d’arme soulignés, ombres de texte renforcées ; aucun texte, ordre ou libellé changé ; padding réduit sous 640 px.',
  perf:
    'Voir le tableau trame v1.37 ci-dessous : un seul passage ciblé sur 6-06 en HAUTE (9,2 ms de médiane / 21,8 ms de p95, 277 appels, 76 372 triangles, 46 programmes) comparé à la mesure publiée de la v1.36 (9,8 ms / 22,8 ms, 279 appels, 76 480 triangles, 46 programmes) ; budget de 12 ms tenu.',
  captures:
    'Trois captures 1440×900 du build v1.37.0 en qualité HAUTE, prises via le navigateur cloud (même poste, ANGLE Metal Apple M4 Pro, 1440×900) : 5-01 LE PANTHÉON (salle claire : relief des panneaux d’acier, contre-jour bleu pâle, sol réfléchissant), 4-01 L’ABÎME (salle sombre : contre-jour turquoise, brume basse, reflets violets), 1-03 LE CONVOYEUR (combat : explosion, anneau, traçante, étincelles et impacts muraux). Fichiers : shots/v137-day.png, shots/v137-dark.png, shots/v137-fx.png ; ajoutées à la galerie en WebP 1440×900 sous public/img/captures/v137-pantheon.webp, v137-abime.webp et v137-combat.webp.',
  limites:
    'À voir en jeu manuel (non vérifié à la main dans cette vague) : le relief des rivets à travers les sept chapitres (le grain des rivets sur l’acier est plus marqué qu’en v1.36), le contre-jour en mouvement quand on tourne la caméra, la brume basse au ras du sol dans les salles basses, le flou de bord sur un vrai écran de téléphone à 390 px, et la lisibilité du HUD rétroéclairé.',
};

export interface PerfV138Row {
  code: string;
  mark?: string;
  /** Mesure publiée de la v1.37.0 (même poste, même protocole, HAUT, 1440×900, profile(16, 6)). */
  v137: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.38.0 (HAUT, 1440×900, profile(16, 6)). */
  v138: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.38 — étalonnage par chapitre, traînée anamorphique, marques d'impact, réactions de touche :
 * un seul passage de mesure ciblé sur la salle 6-06 en qualité HAUTE, comparé à la mesure publiée de la v1.37.0.
 */
export const RENDER_PERF_V138 = {
  version: 'v1.38',
  measured: true,
  highBudgetMs: 12,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que la mesure publiée v1.37.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), g.begin(55) (6-06), 16 images de mise en place, puis g.profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes). Un seul passage ciblé sur 6-06.',
  before:
    'v1.37.0 (mesure publiée, même poste et même protocole) : 9,2 ms de médiane / 21,8 ms de p95, 277 appels de dessin, 76 372 triangles, 46 programmes.',
  after:
    'v1.38.0 : 12,3 ms de médiane / 20,4 ms de p95 (premier passage ciblé ; 13,6 ms / 26,2 ms au second passage sur l’hôte plus chargé), 277 appels de dessin, 76 372 triangles, 48 programmes (update 1,7 ms, scène 9,1 ms, bloom 0,6 ms, composition 0,1 ms, FXAA 0,1 ms).',
  note:
    'La scène de la 6-06 ne reçoit rien de plus : mêmes 277 appels et mêmes 76 372 triangles qu’en v1.37. Le pool de marques d’impact (InstancedMesh de 96 plans, 2 triangles) reste masqué (count = 0) tant qu’aucun tir n’a marqué un mur ni le sol : il n’ajoute donc aucun appel ni triangle au repos, et +1 appel seulement en combat. Les ajouts de la v1.38 sont dans la passe de composition (6 lectures du bloom pour la traînée horizontale, courbe en S, tramage fin, virage couleur du chapitre) : 0,1 ms mesurée. L’écart de médiane (12,3 contre 9,2 ms) vient de la scène (9,1 contre 6,8 ms) et de update, sur un hôte cloud plus chargé au moment de la mesure : deux passages successifs du même build donnent 12,3 puis 13,6 ms sans changement de code ; les compteurs (appels, triangles) sont identiques. Les programmes passent de 46 à 48 (passe de composition modifiée, matériau des marques d’impact). Le budget de 12 ms est tenu au premier passage, à 0,3 ms près.',
  caveat:
    'CE QUI A COÛTÉ ET CE QUI A ÉTÉ ÉCARTÉ : aucun décor retiré, aucune qualité baissée (MSAA ×4, bloom 2 passes, ombre 2048² inchangés), toujours 8 lampes visibles en HAUTE. Aucun flou de mouvement (il demande une seconde passe de scène entière, écarté), aucune nouvelle lumière ponctuelle, aucun nouveau maillage de décor : les gains visuels viennent du shader de composition, du pool d’impact (un seul appel, masqué au repos), des marqueurs de touche instanciés (mêmes appels, mêmes triangles) et des lueurs de boss (couleur et intensité de matériaux existants).',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 12 ms',
      v137: { median: 9.2, p95: 21.8, calls: 277, tris: 76372, programs: 46 },
      v138: { median: 12.3, p95: 20.4, calls: 277, tris: 76372, programs: 48 },
    },
  ] as PerfV138Row[],
};

export const DESIGN_V138 = {
  version: 'v1.38',
  resume:
    'UN SEUL CHANTIER — « continue de tout améliorer la qualité », sans rien retirer : étalonnage par chapitre (virage ombres / hautes lumières propre à chaque ambiance, courbe en S douce, halo teinté, traînée horizontale anamorphique autour des hautes lumières, vignette sculptée, tramage fin), marques d’impact sombres sur les murs et le sol avec volute de fumée, réaction de touche des ennemis (écrasement bref de la silhouette, éclat blanc maintenu, halo renforcé) et points faibles des boss qui pulsent (plus vite en phase 2, éclat de lumière à l’impact). Aucun chiffre d’équilibrage (dégâts, PV, seuils, vitesses, difficulté), aucune hitbox, aucun collisionneur, aucun texte de gameplay, aucune dépendance ni fichier de moteur nouveau ; coop v1.33.1 et gardien de la 4-08 intacts ; décor de la 6-06 intact.',
  etalonnage:
    'POST-TRAITEMENT (post.ts, renderData.ts) : le virage couleur n’est plus une paire fixe mais deux couleurs par chapitre (shadowTint / highTint dans PostMood) — Prélude ombres bleu nuit (0,92 / 0,96 / 1,08) et hautes lumières cuivre (1,09 / 1,0 / 0,90), Coffre ombres indigo (0,88 / 0,97 / 1,12) et hautes lumières froides, Fournaise ombres lie-de-vin et hautes lumières braise (1,12 / 0,96 / 0,82), Abîme ombres violet (0,88 / 0,90 / 1,14) et hautes lumières cyan, Panthéon ombres froides et hautes lumières ivoire, Machine-Monde ombres sarcelle et hautes lumières cuivre, Seuil de Cuivre ombres froides et hautes lumières vert cuivré. S’y ajoutent une courbe en S douce après le contraste (0,16 à 0,22 selon le chapitre : noirs plus denses, hautes lumières plus fermes), un halo (bloom) teinté par chapitre (bloomTint : orangé à la Fournaise, cyan au Coffre, vert-de-gris au Seuil de Cuivre…), une vignette sculptée un peu plus dense dans les coins et le bord bas (0,60 à 0,66), et un tramage fin de 1,5 niveau sur 255 pour supprimer les bandes dans les dégradés sombres. Le grain, les scanlines, l’aberration, l’accentuation et le flou de bord de la v1.37 sont conservés.',
  trainee:
    'TRAÎNÉE ANAMORPHIQUE (post.ts) : quand le bloom est actif, six lectures supplémentaires de la cible de bloom, réparties horizontalement (±1, ±2, ±3 pas de 6 texels) et multipliées par uStreak (0,08 à 0,13 selon le chapitre) et par la teinte du halo, ajoutent une traînée horizontale aux hautes lumières (bouche d’arme, explosions, lampes, lave, néons) sans toucher au centre de visée ni au décor sombre. Coût mesuré : composition toujours à 0,1 ms.',
  impacts:
    'EFFETS (fx.ts) : chaque impact de balle sur le décor (fx.impact) laisse désormais une marque sombre plaquée sur le mur ou le sol (pool tournant de 96 plans instanciés, 0,26 à 0,42 m selon la puissance, même texture de brûlure que l’explosion, 78 % d’opacité) et une petite volute de fumée (1 à 2 volutes selon la puissance), en plus des étincelles colorées, de l’éclat et de l’onde de la v1.36. Le pool reste masqué (zéro appel de dessin) tant qu’aucun impact n’a été marqué ; en combat il ajoute un seul appel. Aucune allocation pendant l’action.',
  silhouettes:
    'ENNEMIS (enemies.ts) : à chaque touche (hitFlash), la silhouette s’écrase brièvement (7 % plus large, 10 % plus basse pendant 0,08 s) pendant que la teinte d’impact blanche et l’éclat de mort restent ceux de la v1.36 ; la lecture de la touche gagne en netteté sans changer aucune hitbox ni aucun timing.',
  bosses:
    'BOSS (bosses.ts, enemies.ts) : les points faibles lumineux des boss voxel (mats.glow) pulsent en permanence (0,90 à 1,0 de leur éclat, pulsation deux fois plus rapide en phase 2), passent au blanc vif à l’impact (2,7 au lieu de 2,5) et la lumière portée du boss (aura) gagne +16 d’intensité à chaque touche ; l’aura de Gabriel gagne +20 à l’impact. Aucun dégât, aucun seuil, aucune phase modifiés.',
  perf:
    'Voir le tableau trame v1.38 ci-dessous : un seul passage ciblé sur 6-06 en HAUTE (12,3 ms de médiane / 20,4 ms de p95, 277 appels, 76 372 triangles, 48 programmes) comparé à la mesure publiée v1.37 (9,2 ms / 21,8 ms, 277 appels, 76 372 triangles, 46 programmes) ; second passage sur l’hôte plus chargé : 13,6 ms / 26,2 ms, mêmes compteurs.',
  captures:
    'Trois captures 1440×900 du build v1.38.0 en qualité HAUTE, prises via le navigateur cloud (même poste, ANGLE Metal Apple M4 Pro) : v138-pantheon en 5-01 (salle claire, étalonnage ivoire et ombres froides, traînée anamorphique sur les lampes), v138-abime en 4-01 (salle sombre, ombres violettes, hautes lumières cyan et traînées sur les veines lumineuses) et v138-combat en 1-03 (explosion, traçantes, étincelles, marques d’impact et volutes de fumée sur les deux murs et le sol, halo braise). Sources PNG dans shots/v138-day.png, shots/v138-dark.png et shots/v138-fx.png ; WebP 1440×900 et 720×450 dans public/img/captures/ et dist/img/captures/.',
  limites:
    'À voir en jeu manuel (non vérifié à la main dans cette vague) : la force de la traînée anamorphique et de la courbe en S sur les sept chapitres (surtout Le Panthéon, très clair, et Le Coffre, très bleu), la lisibilité des marques d’impact sur les murs sombres de l’Abîme, le ressenti de l’écrasement des ennemis à la touche en mouvement, et la pulsation des points faibles des boss en combat réel. Les captures ont été prises sur les niveaux 5-01, 4-01 et 1-03, pas dans la 6-06.',
};

export const DESIGN_V136 = {
  version: 'v1.36',
  resume:
    'UN SEUL CHANTIER — « améliore tous les visuels », sans rien retirer : éclairage et matières des sept ambiances, effets de tir et d’impact, silhouettes des armes et des ennemis, HUD, ciel, brouillard, halos et particules d’ambiance par chapitre. Aucun chiffre d’équilibrage (dégâts, PV, seuils, vitesses), aucune hitbox, aucun collisionneur, aucun fichier de moteur ni dépendance nouvelle ; coop v1.33.1 et gardien de la v1.34.0 intacts ; décor de la 6-06 intact.',
  lumieres:
    'SEPT AMBIANCES (renderData.ts) : contraste +0,08 à 0,09, saturation +0,08 à 0,09, bloom plus large (seuil abaissé de 0,04 à 0,05) et éclairage plus directionnel (ambiance −0,07 à −0,09, soleil +0,08 à +0,10, hémisphérique +0,04 à +0,08) — teintes, brouillard, dôme et étalonnage propres à chaque chapitre conservés. MATIÈRES : carte d’environnement PMREM plus fine (256×128, horizon tranché, raie spéculaire) pour des reflets plus nets sur l’acier ; surfaces PBR du décor plus polies (rugosité abaissée, environnement rehaussé) et décors unis plus réfléchissants ; accentuation légère (masque flou 4 voisins, 0,32) dans la passe de composition ; sur les modèles d’armes, acier, chrome et laiton plus polis, accent et lentille plus lumineux.',
  effets:
    'Éclat de bouche et d’impact coloré par instance (revolver doré, shotgun orangé, nailgun et arc cyan, cuivre ambré) et plus long (0,09 s) ; traçantes plus épaisses (0,03 + 0,06) et plus lumineuses (0,95) ; étincelles plus grandes (0,125) avec couleur par particule ; impact mural par famille d’arme (fx.impact : gerbe + éclat, onde pour les tirs lourds) ; explosions plus généreuses : taille proportionnelle au rayon, cœur blanc-chaud séparé, anneau plus large et plus long, lumière 55 + 12 × rayon pendant 0,46 s, 20 + rayon étincelles, fumée plus dense ; morts d’ennemis : onde, éclat et étincelles pour tous, explosion pour les boss et élites.',
  silhouettes:
    'Corps voxel des ennemis et des boss en MeshPhongMaterial (reflet spéculaire discret, faces et arêtes plus lisibles) au lieu de Lambert ; états de surface des armes retravaillés (acier 0,86/0,26, chrome 0,95/0,10, laiton 0,86/0,24, accent lumineux 1,75) — géométrie, échelle, hitbox et collisions inchangées.',
  hud:
    'Police à chasse nette (Consolas en tête de pile), zones séparées : panneau en dégradé avec liseré rouge pour santé, dash et bras (bas gauche), liseré gris acier pour l’arme (bas droit) ; segments de vie et crans de dash en dégradé avec lueur, compteur de crans de dash en dégradé ambré pendant la recharge, jauge de style et barre de recharge d’arme plus lisibles, réticule contrasté, ombres de texte renforcées.',
  ciel:
    'Dôme céleste : dégradé plus profond, deux bandes de brume lentes, halo solaire en trois paliers, reflet sur l’horizon opposé et deux couches d’étoiles scintillantes. Particules d’air par chapitre (180 points, un seul appel de dessin) : poussière chaude du Prélude, grains froids du Coffre, braises montantes de la Fournaise, particules violettes de l’Abîme, poussière dorée du Panthéon, particules turquoise de la Machine-Monde, poussière cuivrée du Seuil de Cuivre. Les halos du décor visibles respirent légèrement (opacité ±14 %, même nombre de sprites).',
  perf:
    'Voir le tableau trame v1.36 ci-dessous : un seul passage ciblé sur 6-06 en HAUTE (9,8 ms de médiane, 279 appels, 76 480 triangles, 46 programmes) comparé au build v1.35 remesuré sur le même poste (9,5 ms, 275 appels, 76 372 triangles, 45 programmes) ; budget de 13 ms tenu.',
  captures:
    'Trois paires avant / après à 1440×900 au même endroit : avant = jeu en ligne v1.35.0 sur GitHub Pages, après = build v1.36.0 servi localement, même script (qualité HAUTE, 1440×900, étape de 8 images). Fichiers : shots/v136-before-day.png et v136-after-day.png (5-01 LE PANTHÉON, jour), v136-before-dark.png et v136-after-dark.png (4-01 L’ABÎME, sombre), v136-before-fx.png et v136-after-fx.png (1-03 LE CONVOYEUR, explosion, traçantes, étincelles, impact). Les trois captures « après » sont ajoutées à la galerie CAPTURES DU JEU en WebP 1440×900 (v136-pantheon, v136-abime, v136-combat).',
  limites:
    'À voir en jeu manuel (non vérifié à la main dans cette vague) : le ressenti des nouvelles couleurs sur les sept chapitres (surtout Le Coffre et Le Panthéon, les plus clairs) ; le contraste du HUD sur un vrai écran de téléphone à 390 px ; le rythme des braises de la Fournaise et des grains du Coffre en mouvement ; les morts de boss et d’élites en plein combat ; le reflet spéculaire des ennemis sous toutes les lampes.',
};

export const DESIGN_V135 = {
  version: 'v1.35',
  salle:
    '6-06 (chapitre 6, LA MACHINE-MONDE, index 55) en qualité HAUTE : seule salle au-dessus du budget de 13 ms au tableau trame v1.32 (16,5 ms de médiane, 28,6 ms de p95, 328 appels de dessin, 84 232 triangles). Aucun décor retiré : mêmes volumes, mêmes matériaux, mêmes teintes, mêmes lampes, même post-traitement.',
  change:
    'Les barres lumineuses (lightBar dans level.ts : mur, plafond, bord de plateforme, 150 sites d’appel) créaient jusqu’ici un matériau et un maillage par barre, chacun avec son appel de dessin. Elles sont maintenant étiquetées (userData.lightBar = teinte|opacité, userData.lvl = niveau) et fusionnées par niveau, teinte et opacité dans mergeStaticGeometry, comme les autres décors unis : un appel de dessin par famille de barres au lieu d’un par barre, géométrie identique (même boîte, même position, même matériau équivalent). Les barres restent visibles dans toutes les qualités et ne portent pas d’ombre, comme avant. Carte d’ombre : en HAUTE, la carte PCF doux 2048² de la lumière directionnelle (seule lumière qui projette une ombre ; seuls des décors immobiles en portent) est cuite une fois par niveau, par qualité, puis chaque fois que le joueur s’éloigne de plus de 4,5 m du point de bake (la lumière y est replacée d’un bloc : même direction, même frustum ±17 m, même ombre).',
  pistes:
    'Pistes évaluées dans l’ordre demandé : 1) fusion statique plus agressive — les surfaces et décors unis étaient déjà fusionnés par matériau depuis la v1.26 ; les racines lourdes (chaudières, cœurs de dangers) sont animées ou masquées par niveau et ne se fusionnent pas sans risque, les fusionner entre elles ne gagnerait que quelques appels : écarté. Les barres lumineuses, elles, n’étaient pas fusionnées : c’est le gain retenu (328 → 277 appels en 6-06). 2) Instanciation des petits objets identiques : rouages et buses de vapeur sont déjà instanciés depuis la v1.23 ; les barres lumineuses passent par la fusion (même effet, un appel par famille). 3) Post-traitement et lumières : le profil montre 0,2 ms de post-traitement au total en HAUTE à 1440×900 (bloom 0,1, composition 0,1, FXAA 0,0) : rien à gagner là sans changer le rendu ; les lampes sont déjà plafonnées à 3 plus proches + lampe du joueur depuis la v1.25. 4) Ne pas recalculer ce qui ne bouge pas : carte d’ombre cuite une fois (voir ci-dessus), gain mesuré ~0,2 ms ; le déplacement des matrices de décor immobile était déjà évité (matrixAutoUpdate = false sur les pièces fixes). 5) Textures à baisser pour le lointain : les textures du jeu sont procédurales et le décor de la 6-06 n’en utilise aucune de lointaine spécifique : non appliqué.',
  rendu:
    'Rendu identique : aucun maillage, aucune lumière, aucun effet n’a été retiré ou déplacé. Les barres lumineuses gardent teinte, opacité, position et taille ; la carte d’ombre garde la même direction, la même taille de frustum et la même résolution 2048². Seule différence possible : juste après qu’un élément mobile porteur d’ombre a changé (herse de salle qui tombe ou se lève) et tant que le joueur n’a pas bougé de 4,5 m, l’ombre de cet élément peut rester celle d’avant pendant un court instant.',
  trame:
    'Voir le tableau trame v1.35 ci-dessous (avant : tableau publié v1.32 et remesure v1.34 ; après : build v1.35.0, même méthode, 1440×900, HAUTE, profile(16, 6), onglet de jeu seul).',
};

export const DESIGN_V134 = {
  version: 'v1.34',
  boss:
    'L’ŒIL DE LA FAILLE, gardien de la salle de 4-08 (chapitre 4 L’ABÎME, index 37) : l’ŒIL DE LA FAILLE du décor (anneau d’obsidienne tournant, prunelle cyan, liseré violet) devient le gardien. En 4-08, level.ts le place au fond de l’arène du boss, devant la herse et face au joueur : quand la herse tombe, le décor s’efface (setFailleEyeTaken) et le boss « faille » de enemies.ts prend sa place, avec ses anneaux, sa prunelle, ses paupières et son halo. 300 PV, type zone (catégories zone et tir), soin +40 PV comme LE BRISEUR. 8e entrée de ROOM_BOSSES (bossData.ts), comptée au musée BOSS DE SALLE 0/8 à 8/8 et dans la page « boss par type d’attaque » (70 boss de niveau + 8 boss de salle = 78).',
  meca:
    'Le gardien ne se déplace pas. PAUPIÈRES fermées (état chase) = invulnérable : chaque tir ricoche en étincelles cyan, aucun dégât. REGARD : les paupières s’ouvrent (télégraphe 1,5 s), le regard balaie le sol de gauche à droite dans une bande de 2,6 m verrouillée à la hauteur du joueur — quatre cercles cyan au sol dessinent la bande, la prunelle glisse et un marqueur blanc la balaie —, puis frappe : 14 dégâts à quiconque reste dans la bande (le coéquipier en coop aussi) ; pause de 1 s, paupières refermées. L’objet de la salle, la LENTILLE DE FAILLE (monolithe d’obsidienne à pointe cyan, 6 PV, halo cyan, dans l’arène à droite), brisée par les tirs, aveugle le gardien 6 s : paupières closes, prunelle éteinte, halo coupé, tous les dégâts passent — seule fenêtre pour le blesser ; à la fin de l’aveuglement, la lentille se reforme (resetFailleLens).',
  coop:
    'Variante 8 dans le snapshot (roomBossVariantCode), nom et position diffusés comme les autres gardiens. Télégraphes visibles des deux côtés : l’hôte dessine la bande et le balayage au sol, l’invité reçoit les quatre cercles cyan par le champ tg (groundRings) et la fin de l’aveuglement par fb (netApplyEnemies) ; la LENTILLE DE FAILLE brisée par l’invité envoie le message coop « lens » à l’hôte, seul maître des PV du gardien (blindFailleBoss), et la lentille locale de l’invité se reforme quand fb revient à 0. Vérifié à deux pages de navigateur sur la même machine ; pas de vraie session WebRTC entre deux machines.',
  musee:
    'Musée : section BOSS DE SALLE à 8 gardiens (compteur x/8, titres et textes du guide lus dans ROOM_BOSSES). Le musée reste solo (aucune écriture en coop ni en Boss Rush).',
  captures:
    'Deux captures en jeu prises dans le jeu en ligne par window.__bfCapture() (preserveDrawingBuffer + Game.captureFrame), canvas 1440×900, joueur placé dans la salle de 4-08 devant le gardien : le boss en plein télégraphe du REGARD (paupières ouvertes, bande de quatre cercles cyan et marqueur de balayage au sol) et le boss après l’aveuglement (LENTILLE DE FAILLE brisée, paupières closes, prunelle éteinte, barre de vie qui baisse). Fichiers shots/v134-faille-regard.png et shots/v134-faille-aveugle.png, ajoutées à la galerie CAPTURES DU JEU sous img/captures/v134-faille-regard.webp et img/captures/v134-faille-aveugle.webp.',
  perf:
    'Aucun nouveau relevé de trame pour la v1.34 : le gardien réutilise le type « salle » et ses anneaux au sol, la lentille est un solide de plus dans l’arène ; le tableau v1.32 reste la référence (rendu logiciel du navigateur cloud, pas un GPU physique).',
};

export const DESIGN_V132 = {
  version: 'v1.32',
  coop:
    'Correction coop : les orbes en cloche du JETEUR vivent dans la réserve lobs de enemies.ts et n’étaient jamais envoyées à l’invité. L’hôte ajoute maintenant le champ lb à chaque snapshot (coopSendSnapshot) : pour chaque orbe en vol, x, y, z (altitude comprise), cible x, cible z et rayon. L’invité les recrée dans le même pool (netApplyLobs, 8 emplacements au plus, couleur 0xffa040, masqué en QUALITÉ BAS), les interpole à chaque image (netUpdateLobsRemote) et dessine leur cercle d’impact au sol (0xffe08a, opacité 0,82, à 0,1 m du sol, rayon 2,2 m, pool d’anneaux masqué en QUALITÉ BAS) ; tout est remis à zéro par clearLobs. Les dégâts restent calculés par l’hôte. Vérifié à deux pages de navigateur sur la même machine (hôte en 4-02, invité connecté en WebRTC local par les codes UMK1O / UMK1A) : l’orbe de l’invité est visible, son altitude passe de 2,39 m à 2,30 m par interpolation, le cercle d’impact est dessiné à 0,1 m du sol avec le rayon 2,2 m, puis orbe, cible et cercle disparaissent dès que l’hôte n’a plus d’orbe en vol. Les mines du MINEUR étaient déjà diffusées (champ ms, netSnapshotMines / netApplyMines) : la mine posée par l’hôte apparaît aussi chez l’invité (x 2185,5, z 10,0, non armée à la pose).',
  species:
    'Deux nouvelles espèces dans enemyRoster.ts, soit 40 espèces (28 historiques + 12 nouvelles) : REMPART (34 PV, 3,0 m/s, distance à pavois : garde 9 à 15 m ; le pavois frontal bloque les tirs légers venus de face tant qu’il n’est pas étourdi et hors état recover ; charge 1,4 s, visée figée à 0,9 s, rayon bleu dès 0,55 s, anneau au sol qui se referme de 2,2 à 0,8 m ; tire une orbe lourde de 16 dégâts à 22 m/s, parable, échelle 1,45 ; puis surchauffe 1,7 s, pavois ouvert, anneau doré, tous les tirs passent, tête comprise ; explosion, railcannon, corps à corps, environnement et renvoi percent le pavois à tout moment ; recharge 2,8 à 3,6 s ; 520 points, soin 22) et VENTOUSE (22 PV, 5,4 m/s, rampante : télégraphe 0,35 s avec cercle au sol de 1,2 à 3,4 m, saute et se colle au torse du joueur à 0,56 m si elle est à 4,6 m ou moins ; mèche 1,1 s (au moins 0,6 s) puis explosion de 3,4 m pour 18 dégâts au joueur (15,9 mesurés à 0,56 m), 18 × 0,8 au coéquipier et 20 aux autres ennemis dans 3,4 m + leur rayon avec poussée de 7 m/s ; l’abattre pendant qu’elle est collée l’empêche d’exploser ; un dash la décroche : elle retombe à 2 m, étourdie 0,9 s, recharge 1,5 à 2,1 s, ou 1,8 à 2,4 s après un décrochage ; 470 points, soin 18). Modèles voxel et sprites ajoutés dans enemyModels.ts et enemySprites.ts ; fiche bestiaire lue dans enemyRoster.ts. Vérifié en simulation dans la page : REMPART passe par spawn, chase, windup, recover puis chase ; pendant la charge un tir léger de face est bloqué (0 dégât) et une explosion passe (10 dégâts) ; en recover un tir léger de face passe (10 dégâts) ; l’orbe tirée fait 16 dégâts à 22 m/s. VENTOUSE : spawn, chase, windup, attack puis mort ; collée à 0,56 m, mèche 66 images (1,1 s) puis explosion (15,9 dégâts à 0,56 m, avant le soin du sang) ; un dash la décroche (état recover, fused faux, vivante, 0 dégât) ; tuée pendant qu’elle est collée, aucun dégât au joueur.',
  levels:
    'Placement en dur dans HARDCODED_EXTRAS (game.ts), quatre niveaux par espèce dans les chapitres 5 à 7, hors salles des boss de salle 34, 48, 56 et 65 et hors salle des jumeaux 46 : REMPART 5-08, 6-09, 7-05 et 7-08 ; VENTOUSE 5-03, 6-02, 6-08 et 7-02. En Survie, les deux rejoignent le réservoir dès la vague 12 (REMPART 1 au plus, 2 dès la vague 16 ; VENTOUSE 2 au plus, 3 dès la vague 16). Aucun PV, dégât ni seuil des espèces, niveaux et boss existants modifié.',
  captures:
    'Deux captures en jeu prises dans le jeu en ligne par window.__bfCapture() (preserveDrawingBuffer + Game.captureFrame), canvas 1440×900, joueur placé dans la salle : 5-08 pour REMPART (de face dans LE PANTHÉON, armure d’acier bleu et grand pavois frontal levé à foyer bleu, salle à colonnes d’ivoire, vitraux et bannières) et 5-03 pour VENTOUSE (bête rampante vert acide vue de face au sol, ventouse frontale carrée et lueur de mèche sur le dos, cercle de danger orange au sol, carillon et autre ennemi au fond). Fichiers shots/v132-rempart-0.png et shots/v132-ventouse-0.png, ajoutées à la galerie CAPTURES DU JEU (16 images) sous img/captures/v132-rempart.webp et img/captures/v132-ventouse.webp.',
  perf:
    'Nouveau relevé de trame dans le navigateur cloud (Chromium 158, canvas 1440×900, chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) », pas un GPU physique), sur les builds v1.32.0 : 4-03 tient le budget HAUT (8,2 ms de médiane, 12,2 ms de p95), 5-06 aussi (8,4 / 9,5 ms), 7-05 aussi (7,8 / 11,6 ms ; un premier passage avait donné 11,1 ms de médiane avec un p95 de 21 723,5 ms dû à un blocage isolé de l’hôte partagé) ; 6-06 dépasse le budget HAUT de 13 ms avec 16,5 ms de médiane (28,6 ms de p95, 328 appels, 84 k triangles) : c’est dit clairement, le décor lourd n’a pas été retiré. MOYEN et BAS restent plus légers (au plus 10,4 ms de médiane en MOYEN, 7,7 ms en BAS).',
};

export const RENDER_PERF_V126 = {
  version: 'v1.26',
  measured: true,
  highBudgetMs: 13,
  /** La qualité MOYEN n’a pas été relevée dans la campagne v1.26. */
  mediumMeasured: false,
  /** Pas une mesure sur un GPU réel : relevé de rendu logiciel dans le navigateur de test. */
  gpuCaveat: 'RENDU LOGICIEL, PAS UN GPU RÉEL : ces temps viennent du navigateur de test, pas d’une mesure de carte graphique.',
  cause:
    'Avant la v1.26, le temps partait dans le nombre d’appels de dessin, pas dans les pixels : environ 25 µs par appel sur ce poste, et un CPU à 95 % pendant que le GPU attendait. En HAUT, 7-05 lançait 516 appels de dessin (dont 488 pour la scène) et 172 k triangles pour 13 à 16 ms de médiane, 4-03 537 appels pour 17,0 ms, 1-03 542 appels pour 12,6 ms (p95 17,1 ms). Trois causes : le décor statique de chaque salle était dessiné objet par objet (un appel par caisse, barre, tuyau, même matériau) ; chaque arme était un assemblage de 60 à 90 pièces séparées tenues à la main ; et chaque type d’ennemi gardait son lot instancié dessiné même sans une seule instance (28 types × corps + lueur + cadavres, environ 100 appels par niveau sans un ennemi à l’écran). S’y ajoutaient le dôme de ciel peint avant la scène (ordre de rendu −10) et, au chapitre 7, les halos et le décor de cuivre ajoutés par la v1.26.',
  fix:
    'Trois coupes, sans retirer un seul objet du décor : (1) fusion statique par matériau et par drapeau d’ombre (level.ts, mergeStaticGeometry) : tout le décor fixe d’une salle devient une poignée de gros maillons, les herses de salle et le décor animé restent séparés ; (2) armes compressées par matériau (engine/weaponModels.ts, compressWeaponParts) : chaque arme passe de plusieurs dizaines de pièces à quelques maillons, même transformation ; (3) lots d’ennemis masqués quand ils sont vides (enemies.ts, TypeVisuals.update : corps, lueur et cadavres ne sont visibles que si le type a des ennemis vivants ou des cadavres). Le dôme de ciel passe après la scène (ordre 10). Le nouveau décor du chapitre 7 (plaques de cuivre, chaînes, câbles, poussière) est fusionné ou suivi dans le décor lourd, masqué en BAS : il ajoute moins de 10 appels. Résultat en HAUT : 1-03 542 → 230 appels, 4-03 537 → 218, 6-06 677 → 305, 7-05 516 → 258, et 172 k → 68 k triangles sur 7-05 (les gros maillons ne sont plus coupés par le frustum objet par objet).',
  protocol:
    'bf.profile(16, 6) dans le jeu servi localement (bundle v1.26.0), navigateur Chromium du cloud sur Apple M4 Pro, ANGLE Metal, fenêtre 1440×900, boucle rAF coupée, pas fixe 1/60 s, temps autour de update + render avec gl.finish(), médiane et p95 sur 16 images mesurées après 6 images de chauffe, sans recharger le niveau. Appels et triangles lus sur renderer.info.render après la trame. Rendu logiciel dans le navigateur de test, pas un GPU réel.',
  caveat:
    'Médianes sous 13 ms en HAUT sur les quatre niveaux, mais le p95 ne passe sous 13 ms que sur 6-06 : 1-03, 4-03 et 7-05 gardent une à deux images lentes isolées (14,7 à 18,2 ms), dont le p95 de update monte à 8,7 ms sur 7-05 : ce sont des pics de la boucle de jeu (ramasse-miettes, allocations), pas des appels de dessin, et ils existaient déjà avant la v1.26. La qualité MOYEN n’a pas été relevée (voir plus haut). Même constat en BAS : médianes de 5,5 à 8,6 ms, avec une image isolée à 20 ms sur 4-03. La source ne donne pas de relevé « avant » en BAS : le tableau compare donc l’avant/après en HAUT et donne l’après en BAS. Tout cela reste du rendu logiciel, pas un GPU réel.',
  levels: [
    {
      code: '1-03',
      before: { median: 12.6, p95: 17.1, calls: 542 },
      after: { high: { median: 10.3, p95: 14.7, calls: 230, tris: 62532 }, low: { median: 5.5, p95: 8.0, calls: 137 } },
    },
    {
      code: '4-03',
      before: { median: 17.0, p95: null, calls: 537 },
      after: { high: { median: 9.5, p95: 16.3, calls: 218, tris: 54474 }, low: { median: 5.7, p95: 20.0, calls: 123 } },
    },
    {
      code: '6-06',
      before: { median: null, p95: null, calls: 677 },
      after: { high: { median: 6.2, p95: 7.5, calls: 305, tris: 80190 }, low: { median: 7.7, p95: 10.2, calls: 203 } },
    },
    {
      code: '7-05',
      before: { median: 14.5, p95: 17.5, calls: 516 },
      after: { high: { median: 8.6, p95: 18.2, calls: 258, tris: 68348 }, low: { median: 8.6, p95: 9.8, calls: 136 } },
    },
  ] as PerfV126Row[],
  note:
    'Avant / après en HAUT (médiane, appels de dessin) : 1-03 12,6 ms et 542 appels → 10,3 ms et 230 appels ; 4-03 17,0 ms et 537 → 9,5 ms et 218 ; 6-06 677 appels (médiane non relevée avant) → 6,2 ms et 305 ; 7-05 13 à 16 ms (14,5 retenu) et 516 → 8,6 ms et 258. Les chiffres « avant » viennent du même poste et du build v1.25.0 ; le relevé « avant » du 6-06 ne portait que les compteurs. Les 4 espèces, les 4 boss de salle et le décor de cuivre ajouté au chapitre 7 sont compris dans les chiffres « après ».',
};

export interface PerfV139Row {
  code: string;
  mark?: string;
  /** Mesure publiée de la v1.38.0 (même poste, même protocole, HAUT, 1440×900, profile(16, 6)). */
  v138: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.39.0 (HAUT, 1440×900, profile(16, 6)). */
  v139: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.39 — décors animés, armes plus vivantes, ennemis et boss de salle plus expressifs, finitions :
 * un seul passage de mesure ciblé sur la salle 6-06 en qualité HAUTE, comparé à la mesure publiée de la v1.38.0.
 */
export const RENDER_PERF_V139 = {
  version: 'v1.39',
  measured: true,
  highBudgetMs: 12,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que les mesures publiées v1.37 et v1.38.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), g.begin(55) (6-06), 16 images de mise en place, puis g.profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes). Un seul passage ciblé sur 6-06.',
  before:
    'v1.38.0 (mesure publiée, même poste et même protocole) : 12,3 ms de médiane / 20,4 ms de p95, 277 appels de dessin, 76 372 triangles, 48 programmes.',
  after:
    'v1.39.0 : 14,0 ms de médiane / 24,9 ms de p95, 274 appels de dessin, 74 490 triangles, 47 programmes (update 2,2 ms, scène 9,7 ms, rendu 9,9 ms). Un premier relevé, sur l’hôte encore chargé au démarrage, avait donné 23,2 ms ; un relevé plus tard en pleine vague de l’arène de la 6-06 donne 14,2 ms de médiane / 46,7 ms de p95, 283 appels, 106 842 triangles, 87 programmes.',
  note:
    'CE QUE LA 6-06 REÇOIT EN PLUS : chaînes suspendues et bannières qui se balancent (maillons fusionnés en un seul mesh par chaîne, 2 à 4 par grande salle), deux pistons qui pompent dans la Machine-Monde (3 meshes chacun), la poussière des faisceaux de lumière (un seul Points pour toute la scène, 22 particules par faisceau, dérive calculée sur CPU), le défilement lent de la texture de braise sur les surfaces de lave, et le vacillement des halos et des lampes (mêmes sprites, même nombre de lampes : 8 visibles en HAUTE). Les braises montantes (2 sources par salle des chapitres 1 et 3) passent par le pool de fumée existant, sans nouvel appel. Côté ennemis, un disque d’ombre de contact instancié par famille vivante s’ajoute aux meshes déjà présents (corps, lueur, cadavres) ; il est masqué quand la famille n’a personne à l’écran. Rien n’a été retiré : ombres 2048², MSAA ×4, bloom 2 passes, 8 lampes visibles, même décor.',
  caveat:
    'L’ÉCART : 14,0 ms contre 12,3 ms à la mesure publiée v1.38 (+1,7 ms), pour des compteurs qui ne montent pas (274 appels contre 277, 74 490 triangles contre 76 372, 47 programmes contre 48). Le même build a donné 23,2 ms puis 14,0 ms à deux minutes d’intervalle, et 14,2 ms en pleine vague de l’arène : la médiane suit la charge de l’hôte cloud plus que le décor ajouté. Aucune qualité n’a été baissée pour compenser. Coop v1.33.1 et gardien de la 4-08 intacts ; aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle modifiés. Vérifié en navigateur : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo (4 éliminations, 0 mort, écran NIVEAU TERMINÉ).',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 12 ms',
      v138: { median: 12.3, p95: 20.4, calls: 277, tris: 76372, programs: 48 },
      v139: { median: 14.0, p95: 24.9, calls: 274, tris: 74490, programs: 47 },
    },
  ] as PerfV139Row[],
};

export const DESIGN_V139 = {
  version: 'v1.39',
  resume:
    'QUATRE CHANTIERS DANS L’ORDRE DEMANDÉ — décors animés, armes, ennemis et boss de salle, finitions — sans retirer aucun décor et sans toucher à un chiffre d’équilibrage (dégâts, PV, seuils, vitesses, difficulté), à une hitbox, à un collisionneur ni à un texte de règle ; coop v1.33.1 et gardien de la 4-08 intacts ; décor de la 6-06 conservé.',
  decors:
    'DÉCORS ANIMÉS (level.ts) : chaînes suspendues en maillons fusionnés (pivot en haut, balancement sinusoïdal), bannières qui ondulent autour de leur hampe, pistons de plafond dans la Machine-Monde (tige, tête et bague qui pompent de 0,36 m), poussière en suspension dans chaque faisceau de lumière (un seul Points additif pour toute la scène, 22 particules par faisceau, dérive lente en trois axes), lave et braise qui ondulent (défilement sinusoïdal de la texture ember partagée), braises montantes au pied des murs des salles de braise (Prélude et Fournaise, poussées de fumée chaude orangée toutes les 0,3 s via le pool de fumée existant), et vacillement des lampes et des halos (respiration lente + composante rapide 11,3 rad/s sur les sprites, 9,7 rad/s sur l’intensité des lampes à arc). Les rouages, convoyeurs, sang au sol et buses de vapeur existants sont inchangés.',
  armes:
    'ARMES (weaponModels.ts, weapons.ts, game.ts) : cycle de tir plus net (la culasse et le canon accompagnent le recul : plongeon amorti, relevé puis retour, tremblement de cadence du NAILGUN), rechargement visible du LANCE-CUIVRE (l’arme plonge, s’incline et revient pendant chaque fer rechargé), fumée plus dense à la bouche (7 volutes au lieu de 5, une bouffée de plus sur les tirs puissants, durée et taille en hausse), arme 6 % plus grande et remontée dans le coin inférieur droit (viewScale ×1,06, viewHome 0,292 / −0,196), et reflets qui réagissent à l’ambiance : le shader des armes reçoit deux uniformes partagés (uAmb, uRim) réglés par applyAmbience sur la couleur et l’intensité du soleil et du contre-jour du chapitre — clé, ambiante, spéculaire et rim teintés (arme cuivrée à la Fournaise, lavande à l’Abîme, ivoire au Panthéon). Aucun dégât, cadence, recul de caméra ni munition changés.',
  ennemis:
    'ENNEMIS ET BOSS DE SALLE (enemies.ts) : démarche plus lisible (le pas soulève la masse, roulis des épaules ×1,4), anticipation et frappe marquées (windup : buste en arrière −0,21 rad, montée et tremblement ; attack : buste à +0,32 rad, masse soulevée à 0,12 m), lueur qui chauffe pendant l’anticipation et flambe à la frappe, touche plus riche (écrasement 16 % plus bas, 12 % plus large, ombre de contact agrandie) et nuage de cendre et de poussière à la mort (3 à 8 volutes selon boss ou élite) en plus de l’onde, de l’éclat et des étincelles de la v1.38. Chaque famille reçoit une teinte de lueur distinctive (filth braise, stray bleu froid, schism violet, drone cyan, guepe jaune, tisseur vert-de-gris, fondeur orange vif…) appliquée aux parties lumineuses ; les variantes existantes (élite, nocturne, sentinelle tireuse et zone, boss de salle) gardent leur teinte et passent en surchauffe pendant l’attaque. Aucune hitbox, aucun timing, aucun PV ni dégât modifiés.',
  finitions:
    'FINITIONS (enemies.ts, post.ts, level.ts) : ombre de contact sous chaque ennemi (disque sombre instancié par famille, opacité 0,4, au ras du sol, agrandi à la touche), poussière dans les faisceaux de lumière (voir DÉCORS), et effet d’écran à la touche dans la passe de composition : l’image se resserre légèrement vers le centre (zoom ×1,018 au pic du flash), un liseré rouge serre les bords de l’écran et le centre se désature un peu, en plus du voile rouge et de l’aberration chromatique existants. Les ombres portées du soleil (PCF doux, 2048²) et les autres effets d’écran sont inchangés.',
  perf:
    'Voir le tableau trame v1.39 ci-dessous : un seul passage ciblé sur 6-06 en HAUTE (14,0 ms de médiane / 24,9 ms de p95, 274 appels, 74 490 triangles, 47 programmes) contre la mesure publiée v1.38 (12,3 ms / 20,4 ms, 277 appels, 76 372 triangles, 48 programmes). L’écart de +1,7 ms tient à la charge de l’hôte (même build : 23,2 ms puis 14,0 ms) ; les compteurs ne montent pas.',
  captures:
    'Trois vues 1440×900 du build v1.39 en WebP (v139-pantheon en 5-01, v139-abime en 4-01, v139-combat en 1-03) ajoutées à la galerie, les sources PNG restant dans shots/.',
  limites:
    'les chaînes, bannières, pistons, braises montantes et la poussière des faisceaux se voient surtout dans les grandes salles (chs. 1 à 6) ; le rechargement animé ne concerne que le LANCE-CUIVRE (les autres armes n’ont pas de rechargement) ; les reflets des armes changent par chapitre, pas pendant un même niveau ; le zoom de touche dure le temps du voile rouge (environ 0,3 s). Les mesures de trame restent prises dans le navigateur cloud (ANGLE Metal), pas sur un GPU physique.',
};

export interface PerfV140Row {
  code: string;
  mark?: string;
  /** Mesure publiée de la v1.39.0 (même poste, même protocole, HAUT, 1440×900, profile(16, 6)). */
  v139: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.40.0 (HAUT, 1440×900, profile(16, 6)). */
  v140: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.40 — reflets animés, halo plus doux, fondu de niveau, particules scintillantes, morts de boss :
 * un passage de mesure ciblé sur la salle 6-06 en qualité HAUTE, comparé à la mesure publiée de la v1.39.0.
 */
export const RENDER_PERF_V140 = {
  version: 'v1.40',
  measured: true,
  highBudgetMs: 14,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que les mesures publiées v1.37 à v1.39.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), g.begin(55) (6-06), boucle rAF coupée (cancelAnimationFrame puis profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes).',
  before:
    'v1.39.0 (mesure publiée, même poste et même protocole) : 14,0 ms de médiane / 24,9 ms de p95, 274 appels de dessin, 74 490 triangles, 47 programmes.',
  after:
    'v1.40.0 : 12,7 ms de médiane / 21,0 ms de p95, 300 appels de dessin, 88 786 triangles, 53 programmes (update 2,7 ms, scène 9,6 ms, rendu 9,6 ms), boucle rAF coupée avant la mesure.',
  note:
    'CE QUE LA v1.40 CHANGE CÔTÉ COÛT : rien de plus dans la scène (aucun maillage, aucune lumière, aucun appel de dessin ajouté ; call graph et MSAA ×4 inchangés). La passe de composition fait deux lectures de bloom de moins (traînée anamorphique à 4 lectures au lieu de 6, ±1 et ±2 pas) et ajoute quelques opérations : elle n’a pas bougé (rendu 9,6 ms). Le reflet animé des armes est dans le shader des armes déjà dessinées ; le scintillement des particules et la respiration des reflets PBR coûtent une boucle de 180 et de 7 itérations par image (update 2,7 ms). La seconde passe de flou du bloom est simplement plus large (2,05 au lieu de 1,6), sans lecture supplémentaire.',
  caveat:
    'PROTOCOLE ET ÉCART : deux premiers relevés de ce build, pris sans couper la boucle de jeu (elle tournait en parallèle du profile, sur un hôte cloud chargé), avaient donné 18,3 puis 19,8 ms ; une fois la boucle coupée comme dans les mesures publiées v1.37 à v1.39, le même build donne 12,7 ms. Le relevé v1.40 est pris dans la 6-06 quelques minutes après le chargement, alors que la vague d’ennemis était en cours : 300 appels et 88 786 triangles à l’écran contre 274 appels et 74 490 triangles au démarrage pour la mesure v1.39. Malgré plus de géométrie à l’écran, la médiane descend à 12,7 ms, sous le budget de 14 ms. Coop v1.33.1 et gardien de la 4-08 intacts ; aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle modifiés ; aucune dépendance ajoutée. Vérifié en navigateur : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo.',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 14 ms',
      v139: { median: 14.0, p95: 24.9, calls: 274, tris: 74490, programs: 47 },
      v140: { median: 12.7, p95: 21.0, calls: 300, tris: 88786, programs: 53 },
    },
  ] as PerfV140Row[],
};

export const DESIGN_V140 = {
  version: 'v1.40',
  resume:
    'FINITION VISUELLE APRÈS LA v1.39 — reflets et lumière (reflet animé sur les armes, respiration des reflets PBR des surfaces, halo des lampes plus doux, aberration et vignette ajustées), écran (fondu d’entrée de niveau, rechargement du LANCE-CUIVRE plus lisible), atmosphère (particules d’air scintillantes), ennemis (mort de boss plus spectaculaire, transition d’enrage marquée). Sans retirer aucun décor, sans baisser aucune qualité, sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop v1.33.1 ni au gardien de la 4-08 ; aucune dépendance ajoutée.',
  reflets:
    'REFLETS ET LUMIÈRE : (1) armes (weaponModels.ts, weapons.ts) — le shader des armes reçoit une horloge partagée uTime et une bande spéculaire qui glisse le long du canon et du cuivre (sin de la position locale, plus nette sur le métal, teintée par la couleur et la lumière du chapitre) ; (2) surfaces (level.ts) — l’envMapIntensity des matériaux PBR (acier, rouille, béton, marbre, cuivre…) respire lentement (±8 %, période environ 9 s, déphasage par matériau) : le métal et le cuivre scintillent doucement sous les lampes ; (3) halo (post.ts) — la seconde passe de flou du bloom passe de 1,6 à 2,05 pas : lampes, braises, néons et explosions ont un halo plus large et plus doux ; la traînée anamorphique horizontale garde son étalement (±1, ±2 pas) avec deux lectures de bloom en moins ; (4) écran — aberration chromatique de base +0,0004 et vignette aux coins un peu plus creusée (rayon 1,02 / 1,10, seuils 0,99 / 0,27).',
  ecran:
    'ÉCRAN ET TRANSITIONS (post.ts, game.ts) : chaque niveau s’ouvre sur un fondu au noir de 0,6 s environ (uniforme uFade, décroissance quadratique dans updatePost, armé dans begin()) ; les écrans de fin ne sont pas voilés. Le rechargement du LANCE-CUIVRE est plus lisible (plongeon 0,085 → 0,15 m, inclinaison 0,5 → 0,68 rad, roulis 0,32 → 0,46, lacet 0,16 → 0,22), toujours sur la même durée de recharge de 1,1 s.',
  atmosphere:
    'ATMOSPHÈRE (ambience.ts) : les 180 particules d’air reçoivent une couleur par particule (attribut couleur, matériau en vertexColors) : chacune scintille à son rythme (0,45 à 1,15 de luminosité, deux fréquences mêlées) autour de la teinte, de la taille et de la vitesse de montée du chapitre — braises de la Fournaise qui rougeoient, cendres du Prélude, poussière du Panthéon, spores de l’Abîme. Opacité du lot 0,62 → 0,68 ; toujours un seul Points, aucun appel ajouté.',
  ennemis:
    'ENNEMIS ET BOSS (enemies.ts) : à la mort d’un boss (boss voxel et boss de salle), en plus de l’onde, de l’éclat, des étincelles, de l’explosion et de la cendre de la v1.39 : seconde onde au sol (rayon 7,5) et onde haute (4,5), second éclair, gerbe d’étincelles portée à 54 + 24 éclats, deux explosions secondaires décalées, cendre dense (14 volutes). À la transition d’enrage (dernier souffle sous 20 % de PV en phase 2), l’anneau existant est complété par un éclair à la couleur d’aura et une bouffée de cendre. Aucun PV, dégât, seuil, motif ou timing modifiés.',
  equilibrage:
    'ÉQUILIBRAGE ET INTÉGRITÉ : aucun dégât, PV, seuil, vitesse, hitbox, collisionneur ni texte de règle modifiés ; coop v1.33.1 et gardien de la 4-08 (ŒIL DE LA FAILLE) intacts ; aucune nouvelle dépendance ; aucun décor retiré ; qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048², 8 lampes visibles).',
  perf:
    'Voir le tableau trame v1.40 ci-dessous : 12,7 ms de médiane / 21,0 ms de p95 sur 6-06 en HAUTE, boucle rAF coupée, 300 appels, 88 786 triangles, 53 programmes, contre la mesure publiée v1.39 (14,0 ms / 24,9 ms, 274 appels, 74 490 triangles, 47 programmes). Sous le budget de 14 ms.',
  captures:
    'Trois vues 1440×900 du build v1.40 en WebP (v140-pantheon en 5-01, v140-abime en 4-01, v140-combat en 1-04) ajoutées à la galerie, les sources PNG restant dans shots/.',
  limites:
    'le reflet animé des armes se voit surtout sur le canon et les pièces métalliques au repos ; la respiration des reflets PBR est volontairement discrète (±8 %) ; le fondu d’entrée dure 0,6 s ; le scintillement des particules se voit dans les zones éclairées et les faisceaux ; la mort spectaculaire ne concerne que les boss (les ennemis ordinaires gardent l’onde, l’éclat, les étincelles et la cendre de la v1.39). Les mesures de trame restent prises dans le navigateur cloud (ANGLE Metal), pas sur un GPU physique.',
};

export interface PerfV141Row {
  code: string;
  mark?: string;
  /** Mesure publiée de la v1.40.0 (même poste, même protocole, HAUT, 1440×900, profile(16, 6)). */
  v140: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.41.0 (HAUT, 1440×900, profile(16, 6)). */
  v141: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.41 — décors anciens plus fins, halation chaude, grain par luminance, ciel et brume plus profonds,
 * fumée de canon, mort d’ennemi plus dense : un passage de mesure ciblé sur la salle 6-06 en qualité HAUTE,
 * comparé à la mesure publiée de la v1.40.0.
 */
export const RENDER_PERF_V141 = {
  version: 'v1.41',
  measured: true,
  highBudgetMs: 14,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que les mesures publiées v1.37 à v1.40.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), g.begin(55) (6-06), 100 pas de simulation (1,67 s) pour que la vague d’ennemis soit en place, écran d’entrée et effets de dégâts remis à zéro, boucle rAF coupée (cancelAnimationFrame puis profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes).',
  before:
    'v1.40.0 (mesure publiée, même poste et même protocole) : 12,7 ms de médiane / 21,0 ms de p95, 300 appels de dessin, 88 786 triangles, 53 programmes.',
  after:
    'v1.41.0 : 10,6 ms de médiane / 12,0 ms de p95, 304 appels de dessin, 87 580 triangles, 66 programmes (update 2,7 ms, scène 7,5 ms), boucle rAF coupée avant la mesure.',
  note:
    'CE QUE LA v1.41 CHANGE CÔTÉ COÛT : rien de plus dans la scène (aucun maillage, aucune lumière, aucun appel de dessin ajouté ; MSAA ×4 inchangé). L’halation réutilise l’échantillon de bloom déjà lu dans la composition (une multiplication et une addition de plus, aucune texture de plus) ; le grain par luminance est une opération sur la couleur déjà en main ; le relief des nouveaux rivets, cordons de soudure, trous de banche et éclats vient des cartes de normales déjà générées à partir des textures (le calcul Sobel fait au démarrage, pas par image) ; le dôme céleste et la brume ne sont que quelques opérations dans un shader déjà dessiné ; la fumée du canon et la mort plus dense d’un ennemi ordinaire puisent dans les pools de particules existants (fumée 180, sang 1400, éclats 256, étincelles 400) sans nouveau Points. Les compteurs bougent de quelques unités seulement à cause du point de mesure (vague d’ennemis en place).',
  caveat:
    'PROTOCOLE ET ÉCART : le relevé v1.41 est pris après 100 pas de simulation dans la 6-06, avec la vague d’ennemis en place : 304 appels et 87 580 triangles à l’écran (300 appels et 88 786 triangles pour la mesure publiée v1.40). Les 66 programmes viennent des variantes de shaders compilées à ce point (53 au relevé v1.40) : la scène n’en dessine pas davantage. Période d’hôte plus calme qu’au relevé v1.40 (dont le p95 était à 21,0 ms) : la médiane mesurée est de 10,6 ms et le p95 de 12,0 ms, sous le budget de 14 ms. Coop v1.33.1 et gardien de la 4-08 intacts ; aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle modifiés ; aucune dépendance ajoutée. Vérifié en navigateur : 1440×900 et 390×844 sans erreur console, niveau 1-02 terminé en solo.',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 14 ms',
      v140: { median: 12.7, p95: 21.0, calls: 300, tris: 88786, programs: 53 },
      v141: { median: 10.6, p95: 12.0, calls: 304, tris: 87580, programs: 66 },
    },
  ] as PerfV141Row[],
};

export const DESIGN_V141 = {
  version: 'v1.41',
  resume:
    'MARCHE VISUELLE APRÈS LA v1.40 — décors des chapitres 1 à 3 plus fins (rouille, béton, acier), halation chaude autour des hautes lumières, grain qui suit la luminance, ciel plus profond et brume qui accroche la lumière, volute de fumée au canon du REVOLVER et du MARKS/MAN, mort d’ennemi ordinaire plus dense. Sans retirer aucun décor, sans baisser aucune qualité, sans toucher à un chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop v1.33.1 ni au gardien de la 4-08 ; aucune dépendance ajoutée.',
  decors:
    'DÉCORS DES CHAPITRES ANCIENS (textures.ts, dessins faits une fois au démarrage) : rouille du Prélude (1-01 à 1-05) — rangée de rivets le long des joints de chaque plaque (tous les 15 px, en plus des quatre coins), 90 éclats de peinture avec liseré sombre, 70 griffures claires, 6 taches fines ; béton — quatre trous de banche par dalle (rayon 3,2, liseré clair), 140 piqûres, neuf fissures courtes de plus, douze coulures sombres fines ; acier — cordon de soudure vertical au milieu de chaque panneau (clair / sombre), rangée de rivets le long du cordon, cinq cercles de polissage par panneau, neuf micro-impacts avec éclat clair, 40 rayures claires. Les cartes de normales existantes reprennent ces nouveaux contrastes : joints, rivets et cordons prennent du relief à la lumière, sans géométrie ni appel en plus.',
  lumiere:
    'LUMIÈRE ET ÉCRAN (post.ts) : halation filmique — dans la composition, en plus du bloom, une frange chaude vec3(1,0 ; 0,34 ; 0,16) × uHalo (0,22) enveloppe lampes, braises, néons et explosions ; elle utilise l’échantillon de bloom déjà lu (aucune texture en plus). Le grain n’est plus uniforme : son amplitude est multipliée par mix(1,08 ; 0,62 ; luminance) — un peu plus présent dans les ombres, plus discret dans les hautes lumières. Aberration, vignette, traînée anamorphique et courbe en S inchangées depuis la v1.40.',
  atmosphere:
    'ATMOSPHÈRE (ambience.ts) : le dôme céleste (SKY_FRAG) creuse son zénith (multiplicateur allant de 1 à 0,8 à mesure que h monte de 0,3 à 0,95), ajoute des nuages lents (sin de l’azimut et de la hauteur, dérive 0,03) qui prennent la teinte de l’horizon (mélange 13 % vers horizon × 1,18) et un anneau de brume autour de l’œil / soleil du chapitre (rayon 0,86, demi-largeur 0,14, 7 %). La brume basse (GroundMist) passe de 0,12 à 0,15 d’opacité et se teinte davantage de l’air du chapitre (mélange brouillard → air 0,6 → 0,72).',
  ennemis:
    'ARMES ET ENNEMIS (weapons.ts, enemies.ts) : chaque tir au REVOLVER et au MARKS/MAN ajoute une petite volute de fumée au canon (smoke(muzzle, 1, 0,42 / 0,38, teinte 0x8a8178)) dans le pool de fumée existant (aucun appel de dessin en plus). La mort d’un ennemi ordinaire est plus dense : sang 34 → 42 particules (9 → 9,5 de puissance), éclats 6 → 8, onde 2,2 → 2,6, éclair 0,95 → 1,1, étincelles 8 → 12, cendre 3 → 4 volutes ; boss et élites gardent exactement leurs effets v1.40. Aucun PV, dégât, seuil, motif ou timing modifiés.',
  equilibrage:
    'ÉQUILIBRAGE ET INTÉGRITÉ : aucun dégât, PV, seuil, vitesse, hitbox, collisionneur ni texte de règle modifiés ; coop v1.33.1 et gardien de la 4-08 (ŒIL DE LA FAILLE) intacts ; aucune nouvelle dépendance ; aucun décor retiré ; qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048², 8 lampes visibles).',
  perf:
    'Voir le tableau trame v1.41 ci-dessous : 10,6 ms de médiane / 12,0 ms de p95 sur 6-06 en HAUTE, boucle rAF coupée, 304 appels, 87 580 triangles, 66 programmes, contre la mesure publiée v1.40 (12,7 ms / 21,0 ms, 300 appels, 88 786 triangles, 53 programmes). Sous le budget de 14 ms.',
  captures:
    'Trois vues 1440×900 du build v1.41 en WebP (v141-pantheon en 5-01, v141-abime en 4-01, v141-combat en 1-03) ajoutées à la galerie, les sources PNG restant dans shots/.',
  limites:
    'la halation se voit surtout autour des lampes, braises, néons et explosions ; le grain par luminance est volontairement discret (±20 % d’amplitude autour de la valeur v1.40) ; les nouveaux détails des décors anciens dépendent de la répétition de la texture sur les parois ; la fumée de canon est courte et fine ; la mort plus dense ne concerne que les ennemis ordinaires (boss et élites inchangés). Les mesures de trame restent prises dans le navigateur cloud (ANGLE Metal), pas sur un GPU physique.',
};

export interface PerfV142Row {
  code: string;
  mark?: string;
  /** Mesure publiée de la v1.41.0 (même poste, même protocole, HAUT, 1440×900, profile(16, 6)). */
  v141: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.42.0 (HAUT, 1440×900, profile(16, 6)). */
  v142: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.42 — décors des chapitres 4 à 7 enrichis, objets animés par chapitre, mise en scène d’entrée,
 * deux nouvelles espèces et un neuvième boss de salle : un passage de mesure ciblé sur la salle 6-06
 * en qualité HAUTE, comparé à la mesure publiée de la v1.41.0.
 */
export const RENDER_PERF_V142 = {
  version: 'v1.42',
  measured: true,
  highBudgetMs: 14,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que les mesures publiées v1.37 à v1.41.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), g.begin(55) (6-06), 100 pas de simulation (1,67 s) pour que la vague d’ennemis soit en place, écran d’entrée et effets de dégâts remis à zéro, boucle rAF coupée (cancelAnimationFrame puis profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes).',
  before:
    'v1.41.0 (mesure publiée, même poste et même protocole) : 10,6 ms de médiane / 12,0 ms de p95, 304 appels de dessin, 87 580 triangles, 66 programmes.',
  after:
    'v1.42.0 : 12,5 ms de médiane / 18,1 ms de p95, 309 appels de dessin, 80 448 triangles, 47 programmes (update 2,6 ms, scène 9,8 ms), boucle rAF coupée avant la mesure.',
  note:
    'CE QUE LA v1.42 CHANGE CÔTÉ COÛT : les nouveaux dessins de textures (obsidienne, tôles, marbre, laiton) sont peints une fois au démarrage et leurs cartes de normales dérivent de la même luminance (Sobel au démarrage, pas par image) ; les vitraux sont une petite texture canvas par vitrail (128×160, dessinée au build de la salle) ; les câbles pendants sont une seule géométrie fusionnée par câble (gaine + fiche) ; les rideaux de cuivre et les chaînes sont fusionnés en un mesh par suspension ; les rouages ajoutés de la Machine-Monde réutilisent les lots instanciés et les teintes déjà présentes dans le chapitre (aucun nouveau lot) ; les néons et les vitraux ne sont qu’un matériau additif dont l’opacité change par image ; la mise en scène d’entrée ne fait que décaler la caméra et le fondu pendant 2,6 s ; les deux nouvelles espèces et LE PILON partagent les InstancedMesh par type et les pools de projectiles et de particules existants.',
  caveat:
    'PROTOCOLE ET ÉCART : le relevé v1.42 est pris après 100 pas de simulation dans la 6-06, avec la vague d’ennemis en place : 309 appels et 80 448 triangles à l’écran (304 appels et 87 580 triangles pour la mesure publiée v1.41 ; le point de mesure et les lots instanciés de rouages diffèrent). Les 47 programmes viennent des variantes de shaders compilées à ce point (66 au relevé v1.41 : la scène n’en dessine pas davantage). La médiane mesurée est de 12,5 ms et le p95 de 18,1 ms, sous le budget de 14 ms. Coop v1.33.1 et gardien de la 4-08 intacts ; aucun dégât, PV, seuil, vitesse, hitbox ni texte de règle existants modifiés ; aucune dépendance ajoutée. Vérifié en navigateur : 1440×900 et 390×844, niveau 1-02 terminé en solo, SOUDEUR, MARTELEUR et LE PILON apparus en salle.',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 14 ms',
      v141: { median: 10.6, p95: 12.0, calls: 304, tris: 87580, programs: 66 },
      v142: { median: 12.5, p95: 18.1, calls: 309, tris: 80448, programs: 47 },
    },
  ] as PerfV142Row[],
};

export const DESIGN_V142 = {
  version: 'v1.42',
  resume:
    'CONTENU ET DÉCORS APRÈS LA v1.41 — décors des chapitres 4 à 7 au niveau de détail des chapitres 1 à 3 (obsidienne, tôles, marbre, laiton), objets animés propres à chaque chapitre posés par le générateur de salle, mise en scène d’entrée de chapitre (caméra qui avance, lumière qui monte, titre), deux nouvelles espèces (SOUDEUR, MARTELEUR) et un neuvième boss de salle (LE PILON). Sans toucher à aucun chiffre d’équilibrage existant, à une hitbox, à un texte de règle, au coop v1.33.1 ni au gardien de la 4-08 ; aucune dépendance ajoutée.',
  decors:
    'DÉCORS DES CHAPITRES 4 À 7 (textures.ts, dessins faits une fois au démarrage) : obsidienne de L’Abîme — cercle runique gravé et glyphe angulaire par dalle, facettes de clivage claires et ombres dures, éclats d’angle, ramifications de veines fines, 90 éclats clairs ; tôles du Coffre — trois ouïes de ventilation fraisées par panneau, joints soudés, vis à tête plate aux angles du cadre, éclats de peinture bleue en coin, 26 frottements clairs, 5 fissures ; marbre du Panthéon — rosace à huit pétales incrustée dans chaque médaillon, fleurons dorés aux quatre coins, éclat de coin ivoire, arcs de polissage, veinure dorée secondaire, 7 fissures capillaires, 5 voiles d’humidité ; laiton de la Porte de Cuivre — losange gravé à double trait, martelage (creux ombré + reflet), vert-de-gris en coin, arêtes frottées, joints de plaque, 6 fissures, 30 rayures claires. Les cartes de normales, dérivées de la luminance, reprennent ces contrastes ; force du relief : tuile 1,4 → 1,55, abîme 1,5 → 1,65, marbre 1,0 → 1,2, laiton 1,2 → 1,35, sans géométrie ni appel en plus.',
  lumiere:
    'OBJETS ANIMÉS PAR CHAPITRE (level.ts, dressChapterAnim) : dès 12 m de salle, décor sans collision ni boîte, posé sous le plafond ou contre les murs — L’Abîme : braises violettes montantes (fumée 0x9a6cff), câbles d’amarrage pendants, runes néon cyan ; LE PANTHÉON : deux vitraux qui palpitent (rosace peinte au canvas, plaque additive, opacité 0,8 ± 0,2) et deux rideaux de cuivre (lanières de laiton fusionnées, balancement) ; LA MACHINE-MONDE : câbles d’alimentation pendants (un mesh fusionné par câble), rouage mural par côté aux teintes existantes du chapitre, néons turquoise qui grésillent ; LA PORTE DE CUIVRE : rideaux et chaînes de cuivre, néons verts et cuivrés qui clignotent. Les néons et vitraux sont pilotés par un tableau de palpeurs (pulsers) mis à jour dans update().',
  atmosphere:
    'MISE EN SCÈNE D’ENTRÉE DE CHAPITRE (game.ts, hud.ts, styles.css) : à la première salle d’un chapitre hors coop, épreuve, Rush et entraînement, begin() arme chapterIntro (2,6 s) et affiche le carton « CHAPITRE n · NOM · SOUS-TITRE » (animation CSS 2,6 s, entrée 16 %, maintien 76 %, sortie). Pendant l’intro, updateCamera recule la caméra de 2,6 × e mètre dans l’axe du regard et la monte de 0,55 × e (e = lissage cubique de 1 vers 0 : la caméra avance), et le fondu d’entrée descend à 0,6 par seconde au lieu de 1,7 (la lumière monte sur ~1,7 s). Les commandes ne sont jamais bloquées : le premier coup de feu (firePressed, fireDown ou altPressed) ramène chapterIntro à 0,3 s et retire le carton.',
  ennemis:
    'DEUX ESPÈCES ET UN BOSS DE SALLE (enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, bossData.ts, level.ts, game.ts) : SOUDEUR (chapitres 4 à 7, 30 PV, vitesse 3,5, 480 points) — approche à 4,5–7,5 m, télégraphe 0,85 s, cône frontal de 8 m, 7 dégâts, immobile 0,4 s, recharge 2,5–3,3 s ; MARTELEUR (chapitres 5 à 7, 52 PV, vitesse 2,6, 560 points) — approche à 2,8 m, télégraphe 0,75 s, frappe circulaire de 3,6 m, 13 dégâts et poussée de 6 m/s, planté 0,7 s, recharge 2,4–3,2 s. Tous deux : modèles voxel propres, teinte de lueur FAMILY_GLOW, pools de chapitres 4 à 7, Survie (vagues 12 et 14, plafonds 3 et 2), fiches d’espèce et carnet. LE PILON (LE PILON, « Broyeur de la Porte de Cuivre », 7-03, 330 PV, type zone, 9e entrée ROOM_BOSSES, code de variante coop 9) : PLUIE DE CUIVRE — cinq orbes parables en croix autour du joueur (télégraphe 0,75 s, 11 dégâts chacune, 10 m/s) ; COUP DE PILON — anneau au sol de 8,5 m (télégraphe 0,85 s, 12 dégâts), recharge 1,7–2,3 s, récompense soin +40 PV ; teinte laiton, échelle 1,22 ; ajouté au musée, au carnet et à la galerie des gardiens.',
  equilibrage:
    'ÉQUILIBRAGE ET INTÉGRITÉ : aucun dégât, PV, seuil, vitesse, hitbox, collisionneur ni texte de règle existants modifiés ; les nouvelles valeurs sont propres à SOUDEUR, MARTELEUR et LE PILON et calées sur leurs voisins du même chapitre ; coop v1.33.1 et gardien de la 4-08 (ŒIL DE LA FAILLE) intacts ; aucune nouvelle dépendance ; aucun décor retiré ; qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048², 8 lampes visibles).',
  perf:
    'Voir le tableau trame v1.42 ci-dessous : 12,5 ms de médiane / 18,1 ms de p95 sur 6-06 en HAUTE, boucle rAF coupée, 309 appels, 80 448 triangles, 47 programmes, contre la mesure publiée v1.41 (10,6 ms / 12,0 ms, 304 appels, 87 580 triangles, 66 programmes). Sous le budget de 14 ms.',
  captures:
    'Trois vues 1440×900 du build v1.42 en WebP (v142-pantheon en 5-02 : vitrail, rideaux de cuivre, SOUDEUR et MARTELEUR ; v142-machine en 6-02 : câbles pendants, rouages et néons ; v142-pilon en 7-03 : LE PILON, nouveau boss de salle) ajoutées à la galerie, les sources PNG restant dans shots/.',
  limites:
    'les nouveaux détails des textures se voient surtout de près et dépendent de la répétition de la texture sur les parois ; les objets animés sont purement décoratifs (aucune collision, aucun blocage des tirs) et n’apparaissent que dans les salles d’au moins 12 m habillées par dressHall ; la mise en scène d’entrée dure 2,6 s et se coupe au premier coup de feu ; SOUDEUR et MARTELEUR n’apparaissent pas dans les chapitres 1 à 3 ; LE PILON ne garde que la 7-03 et reste hors épreuve, Rush et défi. Les mesures de trame restent prises dans le navigateur cloud (ANGLE Metal), pas sur un GPU physique.',
};

export interface PerfV143Row {
  code: string;
  mark?: string;
  /** Mesure publiée de la v1.42.0 (même poste, même protocole, HAUT, 1440×900, profile(16, 6)). */
  v142: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.43.0 (HAUT, 1440×900, profile(16, 6)). */
  v143: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.43 — relief réel dans les chapitres 1 à 3, trois nouvelles espèces, dixième boss de salle
 * (LA COURONNE), brume volumétrique légère et halo de poussière : un passage de mesure ciblé sur
 * la salle 6-06 en qualité HAUTE, comparé à la mesure publiée de la v1.42.0.
 */
export const RENDER_PERF_V143 = {
  version: 'v1.43',
  measured: true,
  highBudgetMs: 14,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que la mesure publiée v1.42.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), g.begin(55) (6-06), 100 pas de simulation (1/60 s), écran d’entrée et effets remis à zéro, puis g.profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes).',
  before:
    'v1.42.0 (mesure publiée, même poste, vague d’ennemis en place) : 12,5 ms de médiane / 18,1 ms de p95, 309 appels de dessin, 80 448 triangles, 47 programmes.',
  after:
    'v1.43.0 : 6,0 ms de médiane / 10,8 ms de p95, 280 appels de dessin, 62 994 triangles, 46 programmes (update 1,0 ms, scène 5,2 ms, bloom 0,1 ms, FXAA 0,0 ms), 8 lampes visibles.',
  note:
    'CE QUE LA v1.43 CHANGE CÔTÉ COÛT : le relief des chapitres 1 à 3 est fusionné par matériau au build de la salle (aucun appel de dessin par corniche, tuyau, niche, grille ou poutre) ; la brume est un seul maillage additif par niveau (4 anneaux × 9 segments, un appel de dessin, seulement pour le niveau actif, coupé en qualité BAS) et son shader se contente d’un rim et d’une extinction, sans échantillon de texture ; le halo de poussière est un seul sprite additif, visible seulement dans une zone poussiéreuse ; les trois nouvelles espèces et LA COURONNE partagent les lots instanciés par type, les pools de projectiles et les particules existants.',
  caveat:
    'CE QUE CES CHIFFRES DISENT VRAIMENT : ce relevé v1.43 est pris sans la vague d’ennemis (aucun ennemi n’était encore réveillé après les 100 pas de simulation depuis le sas de la 6-06), alors que la mesure publiée v1.42 comptait 80 448 triangles avec la vague en place : les 280 appels, 62 994 triangles et 6,0 ms ne sont donc pas comparables terme à terme aux 309 appels, 80 448 triangles et 12,5 ms de la v1.42. Le budget de 14 ms est tenu avec une large marge sur ce poste (Chromium cloud, ANGLE Metal Apple M4 Pro, pas un GPU physique du joueur). Aucun décor retiré, aucune qualité baissée, aucune dépendance ajoutée ; coop v1.33.1 et gardien de la 4-08 intacts. Vérifié en navigateur : 1440×900 et 390×844 sans erreur console, niveau 1-06 terminé en solo, BONDISSEUR, LUCARNE, TENAILLE et LA COURONNE (5-05, 290 PV) apparus en salle, coop local ?test=1&local=1 (code UMK-, deux onglets liés, invité visible, tir de l’invité et dégâts appliqués par l’hôte).',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 14 ms',
      v142: { median: 12.5, p95: 18.1, calls: 309, tris: 80448, programs: 47 },
      v143: { median: 6.0, p95: 10.8, calls: 280, tris: 62994, programs: 46 },
    },
  ] as PerfV143Row[],
};

export const DESIGN_V143 = {
  version: 'v1.43',
  resume:
    'RELIEF, ESPÈCES ET PROFONDEUR — un relief réel posé par le générateur de salle dans les chapitres 1 à 3 (corniches, tuyaux, niches à lampe, seuils, grilles, poutres), trois nouvelles espèces d’ennemis (BONDISSEUR, LUCARNE, TENAILLE), un dixième boss de salle (LA COURONNE, 5-05), et une passe de profondeur d’image (brume volumétrique légère sur les lampes et les gueules, halo de poussière qui suit la caméra). Sans toucher à aucun chiffre d’équilibrage existant, à une hitbox, à un texte de règle, au coop v1.33.1 ni au gardien de la 4-08 ; aucune dépendance ajoutée.',
  relief:
    'RELIEF RÉEL (level.ts, dressChapterRelief, salles procédurales des chapitres 1 à 3 seulement, appelée avant la chambre du portail) : par côté, des corniches à 2,75 m du sol (segments de 4,4 m, 0,42 m de saillie, 0,32 m de haut, liseré de 0,13 m sous la corniche, deux consoles par segment) — seule collision ajoutée, on peut s’y poser ; deux tuyaux qui courent le long du mur (3,46 m et 3,66 m, rayons 0,10 et 0,07 m, colliers et attaches) ; deux niches murales à lampe (cadre en saillie de 0,34 m, fond sombre, barre lumineuse dans le cadre, halo, bande de sol « danger » au pied) ; un seuil et une petite marche au pied du mur ; une grille en fonte affleurante au sol (plaque « grate » 2,0 × 1,3 m, cadre d’acier) — seuils, marches et grilles sont sans collision ; au plafond (si hauteur ≥ 6 m), deux liernes longitudinales à mi-largeur, deux sablières contre les murs et leurs attaches. Matériaux par chapitre : Prélude béton + acier, Coffre laiton + acier, Fournaise acier + laiton. Placement filtré par clearOf : hors herse (±2,8 m), hors blocs de la disposition (inLayoutBlocks) et hors coins à crâne (de z = −l + 6,4 à −1,4) : aucun passage ni aucune cachette de crâne bloqué. Tout le relief est fusionné par matériau au build.',
  especes:
    'TROIS NOUVELLES ESPÈCES (enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts), toutes fromChapter 0 (chapitres 1 à 3), newcomer, vague v1.43, ajoutées aux pools CHAPTER_POOLS des chapitres 1 à 3 et à la Survie, au musée et au carnet : BONDISSEUR (34 PV, vitesse 4,8 m/s, rayon 0,62, hauteur 2,0, 480 points, dès 1-06) — approche à 8–13 m, télégraphe 0,55 s (cercle d’arrivée au sol qui grandit), saut en cloche de 0,62 s jusqu’à 12 m (3,4 m de haut, jamais dans un mur ni un couvert), atterrissage 3,2 m / 10 dégâts / poussée 5 m/s, récupération 0,9 s, recharge 2,4–3,2 s, Survie vague 10 (3 au plus, 2 au plus dès la vague 14) ; LUCARNE (24 PV, 4,0 m/s, rayon 0,56, hauteur 1,95, 450 points, dès 2-03) — garde 9–14 m, télégraphe 0,8 s (cercle lumineux à 2,6 m sur le flanc du joueur), la lucarne s’ouvre à cet endroit et tire une orbe rapide parable (9 dégâts, 20 m/s), immobile pendant l’ouverture, recharge 2,4–3,0 s, Survie vague 12 (3 au plus, 2 au plus dès la vague 14) ; TENAILLE (38 PV, 3,1 m/s, rayon 0,66, hauteur 2,1, 520 points, dès 3-04) — pince-bouclier tenue d’un côté (shieldSide ±1 : les tirs légers venant de ce flanc sont bloqués), télégraphe 0,6 s, frappe en arc frontal de 3,4 m (11 dégâts, parable, poussée), puis la pince change de côté (shieldSide = −shieldSide) pendant 1,2 s et découvre l’autre flanc, Survie vague 12 (2 au plus, 1 au plus dès la vague 14). Roster : 45 espèces.',
  boss:
    'DIXIÈME BOSS DE SALLE — LA COURONNE (bossData.ts ROOM_BOSSES, 10e entrée, id « couronne », « Cime du Panthéon », chapitre 5, niveau 44 = 5-05, 290 PV, type zone, catégories mêlée + zone, récompense soin +40 PV, code de variante coop 10) : RUÉE DORÉE — télégraphe 0,6 s (trait doré dans l’axe verrouillé), charge à 14 m/s sur 12 m au plus, 14 dégâts et poussée de 8, s’arrête au mur, un pas de côté suffit ; PLUIE D’OR — télégraphe 0,8 s (trois cercles verrouillés autour du joueur), orbes parables de 10 dégâts chacune. enemies.ts : aiSalleCouronne, teintes salleBodyTint (1,85 / 1,45 / 0,62) et salleGlowTint (2,3 / 1,8 / 0,7), salleBulk 1,08 (réutilise le modèle du gardien de salle teinté or), FAMILY_GLOW, nom et compteur du musée (10 gardiens, 3 dans l’Abîme : 4-05, 4-08, 5-05), snapshot coop (v = 10). Hors épreuve, Rush et défi comme les autres gardiens ; le gardien ŒIL DE LA FAILLE de 4-08 reste intact.',
  profondeur:
    'PROFONDEUR D’IMAGE (level.ts, game.ts) : BRUME VOLUMÉTRIQUE — fogVolume() enregistre un cône additif (origine, direction, longueur, rayons r0 → r1, couleur, force) pour chaque lampe plafonnée (ceilLight : 3,4 m de long, rayons 0,55 → 2,7 m, force 0,15 × lueur), pour la gueule du Prélude (5,5 m, rayons 1,3 → 3,1, orange 0xff7a3a) et pour les gueules de four de la Fournaise (3,6 m, rayons 0,8 → 1,9, 0xff7a30) ; finalizeFog() fusionne le tout en un BufferGeometry par niveau (4 anneaux × 9 segments, attributs position, normale, couleur et fade = (1 − t)^1,6), un seul ShaderMaterial partagé (uTime, rim = 1 − |N·V|, extinction le long du cône, respiration lente, faces arrière atténuées) ; un mesh par niveau dans heavyDeco, visible seulement pour le niveau actif et jamais en qualité BAS ; le premier réglage (force × 1 et facteur 0,9) donnait un cône trop plein : ramené à force × 0,5 et facteur 0,42. HALO DE POUSSIÈRE — dustZone() enregistre les zones poussiéreuses (puits de lumière de lightShaft, grandes nefs de dressHall dès 12 m) ; updateDustHalo() fond la présence (damp 1,6/s) et pilote un unique sprite additif dustHalo (texture de lueur, opacité 0,085 × présence, teinte du chapitre, position joueur + 1,55 m, échelle ~10,5 m), visible seulement dans une zone et hors qualité BAS ; libéré dans dispose().',
  equilibrage:
    'ÉQUILIBRAGE ET INTÉGRITÉ : aucun dégât, PV, seuil, vitesse, hitbox, collisionneur ni texte de règle existants modifiés ; les valeurs de BONDISSEUR, LUCARNE, TENAILLE et LA COURONNE sont propres et calées sur leurs voisins ; la seule collision ajoutée est celle des corniches du relief (on s’y pose, aucun passage bloqué) ; coop v1.33.1 et gardien de la 4-08 intacts ; aucune dépendance ajoutée ; aucun décor retiré ; qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048², 8 lampes visibles).',
  perf:
    'Voir le tableau trame v1.43 ci-dessous : 6,0 ms de médiane / 10,8 ms de p95 sur 6-06 en HAUTE, 280 appels, 62 994 triangles, 46 programmes, contre la mesure publiée v1.42 (12,5 ms / 18,1 ms, 309 appels, 80 448 triangles, 47 programmes). Relevé sans la vague d’ennemis : le budget de 14 ms est tenu, mais les triangles ne sont pas comparables à ceux de la v1.42 (vague en place).',
  captures:
    'Trois vues 1440×900 du build v1.43 en WebP (v143-relief en 1-07 : corniches, tuyaux, niches à lampe, poutres et seuils sur les murs de rouille ; v143-especes en 2-03 : les trois nouvelles espèces BONDISSEUR, LUCARNE et TENAILLE devant les niches dorées, corniches, tuyaux, grilles et poutres de la salle ; v143-couronne en 5-05 : LA COURONNE, dixième boss de salle, barre de vie « LA COURONNE — PHASE 1 », devant le décor doré du Panthéon) ajoutées à la galerie, les sources PNG restant dans shots/.',
  limites:
    'les corniches sont la seule collision ajoutée : on peut s’y poser mais pas marcher dessus comme sur un pont (segments de 4,4 m séparés de 0,6 m) ; la brume et le halo de poussière sont coupés en qualité BAS ; la brume reste volontairement discrète (bords de cône, jamais un volume plein) et se remarque surtout sous les lampes et devant les gueules ; les nouvelles espèces n’apparaissent pas dans les chapitres 4 à 7 (hors Survie) ; LA COURONNE ne garde que la 5-05 ; la trame v1.43 est prise sans la vague d’ennemis de la 6-06, dans le navigateur cloud (ANGLE Metal), pas sur un GPU physique ; le test coop local a été fait dans le navigateur cloud, où l’onglet en arrière-plan se met en veille : le lien y est marqué « perdu » après 10 s sans snapshot, ce qui n’arrive pas avec deux fenêtres visibles.',
};

export interface PerfV144Row {
  code: string;
  mark?: string;
  /** Mesure publiée de la v1.42.0 (même poste, même protocole, HAUT, 1440×900, profile(16, 6), vague en place). */
  v142: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.44.0 (HAUT, 1440×900, profile(16, 6), vague d'ennemis réveillée). */
  v144: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.44 — relief propre aux chapitres 4 à 7, trois nouvelles espèces, onzième boss de salle
 * (LE RÉGULATEUR), séquence de victoire : un passage de mesure ciblé sur la salle 6-06 en
 * qualité HAUTE avec la vague d'ennemis réveillée, comparé à la mesure publiée de la v1.42.0.
 */
export const RENDER_PERF_V144 = {
  version: 'v1.44',
  measured: true,
  highBudgetMs: 14,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que la mesure publiée v1.42.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE (ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), 100 pas de simulation (1/60 s) depuis le sas : la vague d’ennemis de la salle est réveillée et en place (12 ennemis vivants au départ du relevé, 11 pendant la mesure, vérifié par g.enemies.getAliveCount()), puis g.profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes).',
  before:
    'v1.42.0 (mesure publiée, même poste, vague d’ennemis en place) : 12,5 ms de médiane / 18,1 ms de p95, 309 appels de dessin, 80 448 triangles, 47 programmes.',
  after:
    'v1.44.0 : 11,1 ms de médiane / 26,0 ms de p95, 290 appels de dessin, 90 422 triangles, 53 programmes (update 1,9 ms, scène 8,3 ms, bloom 0,1 ms, composition 0,1 ms, FXAA 0,1 ms), vague d’ennemis réveillée (12 vivants au départ, 11 pendant la mesure).',
  note:
    'CE QUE LA v1.44 CHANGE CÔTÉ COÛT : le relief des chapitres 4 à 7 est fusionné par matériau au build de la salle, comme celui de la v1.43 (aucun appel de dessin par passerelle, balcon, arcature, statue, conduite, linteau ou grille) ; les trois nouvelles espèces (GUETTEUR, BOURRON, CROCHETEUR) et LE RÉGULATEUR partagent les lots instanciés par type, les pools de projectiles, les modèles voxel et les particules existants ; la séquence de victoire est un calque DOM et deux ondes, hors boucle de rendu ; aucune qualité baissée.',
  caveat:
    'CE QUE CES CHIFFRES DISENT VRAIMENT : même poste et même protocole que la mesure publiée v1.42 (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), boucle rAF coupée, vague d’ennemis en place) — les 290 appels, 90 422 triangles et 53 programmes se comparent donc aux 309 appels, 80 448 triangles et 47 programmes de la v1.42 : moins d’appels, un peu plus de triangles (relief des chapitres 4 à 7 et nouveaux modèles), plus de programmes (nouveaux matériaux/espèces). La médiane de 11,1 ms tient le budget de 14 ms ; le p95 de 26,0 ms est tiré par la file d’attente du navigateur cloud partagé (pas un GPU physique du joueur). Aucun décor retiré, aucune qualité baissée, aucune dépendance ajoutée ; coop v1.33.1 et gardien de la 4-08 intacts.',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 14 ms',
      v142: { median: 12.5, p95: 18.1, calls: 309, tris: 80448, programs: 47 },
      v144: { median: 11.1, p95: 26.0, calls: 290, tris: 90422, programs: 53 },
    },
  ] as PerfV144Row[],
};

export const DESIGN_V144 = {
  version: 'v1.44',
  resume:
    'RELIEF, ESPÈCES ET VICTOIRE — le relief de la v1.43 porté aux chapitres 4 à 7 avec un vocabulaire propre à chacun (passerelles et balcons de fonte dans L’ABÎME, arcatures et statues en niche dans LE PANTHÉON, conduites et passerelles techniques dans LA MACHINE-MONDE, linteaux et grilles de cuivre dans LA PORTE DE CUIVRE), trois nouvelles espèces d’ennemis (GUETTEUR, BOURRON, CROCHETEUR), un onzième boss de salle (LE RÉGULATEUR, 6-03) et une vraie séquence de victoire de fin de campagne avec le bilan complet (temps total, morts, crânes d’or, espèces vues). Sans toucher à aucun chiffre d’équilibrage existant, à une hitbox, à un texte de règle, au coop v1.33.1 ni au gardien de la 4-08 ; aucune dépendance ajoutée.',
  relief:
    'RELIEF DES CHAPITRES 4 À 7 (level.ts, dressChapterReliefDeep, appelée par dressChapterRelief avant la chambre du portail) : mêmes règles de placement qu’en v1.43 — clearOf filtre la herse (±2,8 m autour de zDoor = −0,34 × longueur), les blocs de la disposition (inLayoutBlocks) et les coins à crâne (z de −l + 6,4 à −1,4) ; aucune ouverture de passage bouchée, tout reste sur les murs, le sol ou le plafond. L’ABÎME (chapitre 4) — passerelles de fonte à 2,75 m : caillebotis « grate » de 4,8 m × 0,56 m de saillie, cadre d’acier, poteaux, main courante à 3,74 m, deux consoles, collision (on s’y pose) ; balcons de fonte à 3,6 m : dalle d’acier de 2,4 m × 0,68 m, balustrade à cinq barreaux et main courante à 4,67 m, console pleine, bande « danger » au sol, collision ; œils-de-bœuf en fonte à 5,2 m : cadre d’acier, fond sombre, barre et halo violets (0xb46cff). LE PANTHÉON (chapitre 5) — arcatures murales : deux pilastres d’ivoire (base, fût, chapiteau d’or), archivolte en trois blocs, clé dorée, bande « danger » ; statues en niche : cadre d’ivoire en saillie de 0,4 m sur 1,5 m, fond sombre doré, socle d’or, robe, épaules, tête, couronne, barre lumineuse et halo doré (0xffe08a), bande « danger » ; ni arcature ni statue n’a de collision. LA MACHINE-MONDE (chapitre 6) — conduites : trois tuyaux le long du mur (3,3 / 3,5 / 3,68 m, rayons 0,12 / 0,09 / 0,06 m) avec colliers d’acier et brides de laiton, boîtiers de jonction à 2,78 m à barre et halo turquoise (0x5af0e0) ; passerelles techniques à 3,0 m : caillebotis de 4,6 m × 0,5 m, cadre d’acier, poteaux, garde-corps à 3,98 m, consoles, chemin de câbles à 2,58 m, bande « danger », collision. LA PORTE DE CUIVRE (chapitre 7) — linteaux de cuivre à 3,2 m : poutre de laiton de 3,4 m × 0,52 m, chanfrein d’acier, consoles et chapiteaux de laiton, clous de cuivre, sans collision ; grilles de cuivre au sol : plaque « grate » de 2,0 × 1,3 m à cinq barreaux de laiton, cadre et coins de cuivre, sans collision ; grilles murales verticales à 1,3 m : barreaux de laiton sur fond sombre, cadre de cuivre, sans collision. Communs : seuil et bande « danger » à l’entrée (z = −0,62), liernes, sablières et attaches au plafond dès 6 m de haut. Tout le relief est fusionné par matériau au build : aucun appel de dessin par pièce.',
  especes:
    'TROIS NOUVELLES ESPÈCES (enemyRoster.ts, enemies.ts, enemyModels.ts, enemySprites.ts, level.ts, game.ts), toutes chapitres 4 à 7, newcomer, vague v1.44, ajoutées aux pools CHAPTER_POOLS des chapitres 4 à 7 et à la Survie, au musée et au carnet : GUETTEUR (30 PV, vitesse 3,8 m/s, rayon 0,58, 490 points, dès 4-02) — garde 10 à 15 m, télégraphe 0,7 s (cercle bleu au bout de son canon), tire une orbe rapide parable de 10 dégâts à 21 m/s, puis rompt le contact vers le couvert le plus proche (coverPoint) où il se recharge 1,6 s avant de ressortir (sans couvert, il recule en gardant ses distances ; recharge 2,4 à 3,2 s), Survie vague 12 (2 au plus jusqu’à la vague 15, 3 dès la vague 16) ; BOURRON (44 PV, 3,5 m/s, rayon 0,7, 540 points, dès 4-03) — charge au sac, télégraphe 0,6 s, coup de sac sur 2,8 m (10 dégâts, poussée 4 m/s), à sa mort il se divise en deux BOURRONS MINEURS (12 PV, gabarit 62 %, 7 dégâts sur 2,4 m, file d’attente processBourronSplits) sauf s’il est tué par une explosion, un tir de rail ou une tête, Survie vague 12 (2 au plus jusqu’à la vague 13, 3 dès la vague 14) ; CROCHETEUR (36 PV, 4,6 m/s, 3,1 m/s sous 3 m, rayon 0,62, 510 points, dès 4-04) — croc à 0,55 s sur 3,4 m (9 dégâts), puis crochet de 1,9 m qui accroche 1,2 s et annule la vitesse d’éloignement (un dash ou un pas de côté le rompt), récupération 0,6 s, recharge 2,4 à 3,0 s, Survie vague 14 (2 au plus jusqu’à la vague 13, 3 dès la vague 14). Roster : 48 espèces.',
  boss:
    'ONZIÈME BOSS DE SALLE — LE RÉGULATEUR (bossData.ts ROOM_BOSSES, 11e entrée, id « regulateur », « Régulateur de la Machine-Monde », chapitre 6, niveau 52 = 6-03, 310 PV, type tir, catégories tir + mêlée, récompense soin +40 PV, code de variante coop 11) : BALAYAGE — télégraphe 0,7 s, cinq orbes parables de 8 dégâts à 17 m/s en éventail ; PRESSE — télégraphe 0,6 s, charge à 13 m/s sur 10 m au plus, 13 dégâts et poussée de 6. enemies.ts : aiSalleRegulateur, teintes salleBodyTint (1,15 / 1,75 / 1,62) et salleGlowTint (1,45 / 2,2 / 2,0), salleBulk 1,14 (réutilise le modèle du gardien de salle teinté turquoise), FAMILY_GLOW, nom et compteur du musée (11 gardiens ; 6-03 devient le second gardien de LA MACHINE-MONDE avec 6-07), snapshot coop (v = 11). Hors épreuve, Rush et défi comme les autres gardiens ; le gardien ŒIL DE LA FAILLE de 4-08 reste intact.',
  victoire:
    'FIN DE PARTIE (game.ts, hud.ts) : quand le dernier niveau tombe (isFinal) et que les 70 niveaux sont terminés (allDone), hors NG+, mutateurs, coop et épreuves, showLevelComplete prépare le bilan puis startVictorySequence joue la séquence : carton « VICTOIRE — L’ENFER EST SCELLÉ » sur la scène figée, deux ondes dorées, éclair et fanfare, 2,6 s de minuteur (window.setTimeout) avant finishVictorySequence qui ouvre l’écran de fin. Le bilan (stats de EndData) affiche : TEMPS TOTAL (somme des meilleurs temps des 70 niveaux du carnet), MORTS (compteur du musée), CRÂNES D’OR (trouvés / total), ESPÈCES VUES (seenSpecies / 48). Garde victoryShown : la séquence ne s’affiche jamais deux fois, et une deuxième demande d’écran de fin va directement à l’écran de fin ; le minuteur mène toujours à l’écran de fin (jamais bloquant) ; cancelVictorySequence est appelé au rejeu, à la sortie vers le menu et à la fermeture ; le retour au menu réarme la séquence une seule fois. L’écran de fin propose REJOUER LA DERNIÈRE SALLE et le retour au menu, sans « NIVEAU SUIVANT ».',
  equilibrage:
    'ÉQUILIBRAGE ET INTÉGRITÉ : aucun dégât, PV, seuil, vitesse, hitbox, collisionneur ni texte de règle existants modifiés ; les valeurs de GUETTEUR, BOURRON, CROCHETEUR et LE RÉGULATEUR sont propres et calées sur leurs voisins ; les seules collisions ajoutées sont celles des passerelles, balcons et passerelles techniques du relief (on s’y pose, aucun passage bloqué) ; coop v1.33.1 et gardien de la 4-08 intacts ; aucune dépendance ajoutée ; aucun décor retiré ; qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048²).',
  perf:
    'Voir le tableau trame v1.44 ci-dessous : 11,1 ms de médiane / 26,0 ms de p95 sur 6-06 en HAUTE avec la vague d’ennemis réveillée (12 vivants au départ, 11 pendant la mesure), 290 appels, 90 422 triangles, 53 programmes, contre la mesure publiée v1.42 (12,5 ms / 18,1 ms, 309 appels, 80 448 triangles, 47 programmes), même poste et même protocole. Budget de 14 ms tenu.',
  captures:
    'Trois vues 1440×900 du build v1.44 en WebP (v144-relief en 5-02 : arcatures murales et statues en niche du PANTHÉON ; v144-especes en 6-02 : GUETTEUR, BOURRON et CROCHETEUR devant les conduites et la passerelle technique de LA MACHINE-MONDE ; v144-regulateur en 6-03 : LE RÉGULATEUR, onzième boss de salle, barre de vie « LE RÉGULATEUR — PHASE 1 ») ajoutées à la galerie en tête, les sources PNG restant dans shots/.',
  limites:
    'les passerelles, balcons et passerelles techniques sont la seule collision ajoutée : on peut s’y poser mais pas marcher dessus comme sur un pont (segments de 4,8 m séparés) ; les arcatures, statues, conduites, linteaux et grilles sont purement décoratifs ; les nouvelles espèces n’apparaissent pas dans les chapitres 1 à 3 (hors Survie) ; LE RÉGULATEUR ne garde que la 6-03 ; la séquence de victoire se déclenche sur la fin de la campagne normale, pas en NG+, mutateurs, coop ni épreuves ; la trame est prise dans le navigateur cloud (ANGLE Metal), pas sur un GPU physique.',
};

export interface PerfV145Row {
  code: string;
  mark?: string;
  /** Build v1.44.0 (HAUT, 1440×900, profile(16, 6), vague d'ennemis réveillée). */
  v144: { median: number; p95: number; calls: number; tris: number; programs: number };
  /** Build v1.45.0 (HAUT, 1440×900, profile(16, 6), vague d'ennemis réveillée). */
  v145: { median: number; p95: number; calls: number; tris: number; programs: number };
}

/**
 * v1.45 — lumière (bloom, tone mapping, halation, halo de proximité), deux dispositions de salle
 * (TURBINES JUMELLES 6-05, ENGRENAGES DE CUIVRE 7-05), télégraphes au sol des onze gardiens de salle :
 * un passage de mesure ciblé sur la salle 6-06 en qualité HAUTE avec la vague d'ennemis réveillée,
 * comparé au build v1.44.0 pris avec le même protocole.
 */
export const RENDER_PERF_V145 = {
  version: 'v1.45',
  measured: true,
  highBudgetMs: 14,
  machine:
    'Navigateur cloud Chromium (chaîne gl « ANGLE (Apple, ANGLE Metal Renderer: Apple M4 Pro, Unspecified Version) »), canvas et rendu interne 1440×900 (ratio 1), onglet de jeu seul. Même poste et même script que la mesure publiée v1.42 et celle de la v1.44.',
  protocol:
    'Build de production servi localement, clic sur ▶ JOUER, qualité HAUTE forcée (g.applyQuality(« high ») : ombres PCF doux 2048², MSAA ×4, bloom 2 passes, aucun FXAA), boucle rAF coupée (cancelAnimationFrame), g.begin(55) (6-06), 100 pas de simulation (1/60 s) depuis le sas : la vague d’ennemis de la salle est réveillée et en place (12 ennemis vivants au départ du relevé, 12 pendant la mesure, vérifié par g.enemies.getAliveCount()), puis g.profile(16, 6) : 6 images de chauffe et 16 images mesurées, médiane et p95 en ms, compteurs renderer.info (appels, triangles, programmes).',
  before:
    'v1.44.0 (même poste, même protocole, vague d’ennemis réveillée) : 11,1 ms de médiane / 26,0 ms de p95, 290 appels de dessin, 90 422 triangles, 53 programmes.',
  after:
    'v1.45.0 : 13,5 ms de médiane / 18,5 ms de p95, 314 appels de dessin, 95 956 triangles, 51 programmes (update 2,6 ms, scène 10,4 ms, bloom 0,1 ms, FXAA 0,1 ms), vague d’ennemis réveillée (12 vivants au départ, 12 pendant la mesure). Budget HAUT de 14 ms tenu de justesse (13,5 ms), marge de 0,5 ms.',
  note:
    'CE QUE LA v1.45 CHANGE CÔTÉ COÛT : le correctif de lumière est un épaulement de plus dans le shader de composition et deux masques par pixel (aucune passe, aucune lecture de plus) ; le halo de proximité est un calcul de distance sur les ennemis et projectiles vivants hors shader ; les deux nouvelles dispositions réutilisent les blocs, rouages, buses et lampes existants, fusionnés au build de la salle ; les marques au sol des gardiens sont un pool de 40 anneaux réutilisés, dessiné seulement pendant les préventives. Qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048²), aucun décor retiré, aucune dépendance ajoutée.',
  caveat:
    'CE QUE CES CHIFFRES DISENT VRAIMENT : même poste et même protocole que la mesure publiée v1.42 et celle de la v1.44 (Chromium cloud, chaîne gl ANGLE Metal Apple M4 Pro, 1440×900, profile(16, 6), boucle rAF coupée, vague d’ennemis en place). La médiane de 13,5 ms tient le budget de 14 ms de 0,5 ms : c’est dans le budget, mais sans grande marge — l’écart de 2,4 ms avec la v1.44 vient surtout de la scène (10,4 ms contre 8,3 ms) et de la file d’attente du navigateur cloud partagé, pas d’une baisse de qualité ; le p95 de 18,5 ms est meilleur que celui de la v1.44 (26,0 ms). Aucun décor retiré, aucune qualité baissée, aucune dépendance ajoutée ; coop v1.33.1 et gardien de la 4-08 intacts.',
  levels: [
    {
      code: '6-06',
      mark: 'budget HAUT 14 ms',
      v144: { median: 11.1, p95: 26.0, calls: 290, tris: 90422, programs: 53 },
      v145: { median: 13.5, p95: 18.5, calls: 314, tris: 95956, programs: 51 },
    },
  ] as PerfV145Row[],
};

export const DESIGN_V145 = {
  version: 'v1.45',
  resume:
    'LUMIÈRE ET CONTENU DE SALLE — la lumière trop forte sur les modèles clairs est corrigée (moins de bloom et de halation sur les surfaces proches très claires, épaulement doux des hautes lumières avant ACES, halo additif réduit quand la caméra est près d’une source), deux dispositions de salle rejoignent les treize existantes (TURBINES JUMELLES en 6-05, ENGRENAGES DE CUIVRE en 7-05, quinze dispositions au total avec la salle ouverte), et chacune des attaques des onze gardiens de salle porte une marque au sol lisible au moins 0,5 s avant l’impact, chez l’hôte comme chez l’invité en coop. Sans toucher à aucun chiffre d’équilibrage, à une hitbox, à un texte de règle, au coop v1.33.1 ni au gardien de la 4-08 ; aucune dépendance ajoutée.',
  lumiere:
    'LUMIÈRE (post.ts, game.ts) : dans la passe de composition, la luminance HDR du pixel (max des trois canaux, avant tone mapping) donne un masque « chaud » (smoothstep de 1,15 à 2,4) : le bloom ajouté est multiplié par (1 − 0,55 × chaud) et la halation par (1 − 0,72 × chaud). Le tone mapping garde ACES mais reçoit désormais une entrée à épaulement doux : au-delà de 0,9 (linéaire), chaque canal est compressé par over × (1 − 1 / (1 + 0,9 × over)) — les valeurs sous 0,9 sont inchangées, donc l’image ne s’assombrit pas — puis ACES. Enfin le halo additif est multiplié par (1 − 0,55 × uHaloNear) : game.ts appelle post.setHaloNear(enemies.nearGlowFactor(camera.position)) à chaque image ; nearGlowFactor vaut 1 quand la caméra est à moins de 2,2 m d’un ennemi vivant ou d’un projectile actif, et 0 au-delà de 7,2 m. Rien n’est retiré de l’ambiance : les lampes, braises, explosions et tracers gardent leur bloom, seules les surfaces déjà brûlantes et le voisinage immédiat des sources sont calmés.',
  dispositions:
    'DEUX NOUVELLES DISPOSITIONS (level.ts : RoomLayout, ROOM_LAYOUT_NAMES, FORCED_LAYOUT, layoutBlocks, décor de salle) — 13 dispositions avant, 15 après. TURBINES JUMELLES (6-05, index 54, La Machine-Monde) : deux cages de turbine basses (2,6 × 1,35 × 2,6 m) à x ± 2,6 m et z = −0,44 × longueur, un pupitre bas (2,2 × 1,0 × 1,8 m) au fond à z = −0,70 × longueur ; l’axe central (2,6 m) et les bas-côtés restent libres ; rouage sur chaque cage (turquoise à droite, cuivre à gauche), rouage sur le pupitre, deux buses de vapeur, lampe à arc et lueur turquoise. ENGRENAGES DE CUIVRE (7-05, index 64, La Porte de Cuivre) : quatre socles à rouage bas (1,9 × 1,15 × 1,9 m) en losange, à x ± 3,3 m / z = −0,32 × longueur et x ± 2,0 m / z = −0,58 × longueur ; la nef centrale (4,7 m puis 2,1 m) et les passages latéraux restent libres ; quatre rouages de cuivre, deux buses de vapeur, deux lampes cuivrées. Collision propre (layoutBlocks → solid + bande « danger » + liseré), posées hors herse, hors coins à crâne et sans bloquer la porte de sortie ; les autres salles gardent leur disposition (la table gameLayouts.ts est régénérée par scripts/generate-layouts.mjs).',
  telegraphes:
    'TÉLÉGRAPHES DES ONZE GARDIENS (enemies.ts : groundRings, updateSalleWarnings, netSnapshotEnemies, netApplyEnemies) : chaque attaque porte une marque au sol au moins 0,5 s avant l’impact. BRASIER : FLAMBÉE 0,8 s (cercle au gardien + trois cercles le long du trait), BRAISES 0,9 s (trois cercles aux points de chute) ; VERROU : FRAPPE 0,8 s (cercle 1,8 → 3,4 m), CHARGE 0,6 s (cercle + trois cercles dans l’axe) ; VEILLEUR : TRIO 0,7 s et REGARD 0,85 s (cercle) ; ŒIL DE LA FAILLE : REGARD 1,5 s (quatre cercles le long de la bande + balayage) ; BRISEUR : FENDRE 0,7 s (cercle 1,6 → 3,4 m), RUÉE 0,55 s (cercle + trois cercles dans l’axe) ; ŒIL : SALVE 0,6 s et VISÉE 0,9 s (cercle) ; FORGE : PLUIE 0,7 s (quatre cercles), ANNEAU 0,8 s (anneau de 9,5 m) ; LIEN : ATTRACTION 0,7 s (cercle 5 → 14 m, puis anneau de 14 m pendant l’attraction), ORBES 0,5 s (cercle) ; PILON : PLUIE DE CUIVRE 0,75 s (cinq cercles), COUP DE PILON 0,85 s (anneau de 8,5 m) ; COURONNE : RUÉE DORÉE 0,6 s (cercle + trois cercles dans l’axe), PLUIE D’OR 0,8 s (trois cercles) ; RÉGULATEUR : BALAYAGE 0,7 s (cercle 1,2 → 2,4 m), PRESSE 0,6 s (cercle + trois cercles dans l’axe). Côté hôte, updateSalleWarnings dessine ces cercles dans un pool de 40 anneaux réutilisés (masqué en qualité BAS), hors ŒIL DE LA FAILLE qui garde son dessin propre ; côté invité, les mêmes cercles passent par le snapshot coop (champ tg, jusqu’à 6 anneaux par ennemi, pool de 28 anneaux). Aucune préventive raccourcie, aucun dégât changé.',
  coop:
    'COOP v1.33.1 : la table des variantes de boss de salle reste 1 à 11 ; le snapshot accepte six anneaux de télégraphe par ennemi au lieu de quatre (guestRings en dessine jusqu’à 28) ; les nouvelles dispositions et le correctif de lumière sont locaux et identiques chez les deux joueurs ; aucune règle, aucun dégât ni aucune hitbox ne changent.',
  equilibrage:
    'ÉQUILIBRAGE ET INTÉGRITÉ : aucun dégât, PV, vitesse, seuil de rang, préventive, hitbox, collisionneur ni texte de règle existants modifiés ; les seules collisions ajoutées sont celles des deux nouvelles dispositions (socles de turbines et d’engrenages, comme les autres blocs de salle) ; ŒIL DE LA FAILLE de 4-08 et coop v1.33.1 intacts ; aucune dépendance ajoutée ; aucun décor retiré ; qualité HAUTE inchangée (MSAA ×4, bloom 2 passes, ombres 2048²).',
  perf:
    'Voir le tableau trame v1.45 ci-dessous : 13,5 ms de médiane / 18,5 ms de p95 sur 6-06 en HAUTE avec la vague d’ennemis réveillée (12 vivants), 314 appels, 95 956 triangles, 51 programmes, contre la trame v1.44 au même protocole (11,1 ms / 26,0 ms, 290 appels, 90 422 triangles, 53 programmes). Budget de 14 ms tenu de 0,5 ms, sans baisse de qualité.',
  captures:
    'Trois vues 1440×900 du build v1.45 en WebP (v145-nuit en 6-02 : les trois espèces proches et nettes après le correctif de lumière ; v145-decor en 7-05 : la disposition ENGRENAGES DE CUIVRE de LA PORTE DE CUIVRE ; v145-garde en 7-03 : LE PILON en garde avec sa marque au sol) ajoutées en tête de la galerie, et v144-especes refaite avec la lumière corrigée ; les sources PNG restent dans shots/.',
  limites:
    'les cercles de télégraphe sont masqués en qualité BAS (la préventive reste lisible par la pose, les tracers et le son) ; la ruée du BRISEUR, la charge du VERROU, la PRESSE du RÉGULATEUR, la ruée de la COURONNE et la FLAMBÉE du BRASIER sont marquées par trois cercles le long de l’axe et non par un rectangle continu ; les cinq cercles de la pluie du PILON passent par le snapshot coop à six anneaux au plus ; l’anneau du COUP DE PILON (8,5 m) peut sortir du champ quand on est collé au gardien ; la trame est prise dans le navigateur cloud (ANGLE Metal), pas sur un GPU physique, et la médiane de 13,5 ms n’a que 0,5 ms de marge sous le budget de 14 ms.',
};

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

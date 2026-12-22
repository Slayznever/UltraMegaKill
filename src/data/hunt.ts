import { HUNT_OBJECTIVES, type HuntObjective } from '../../game-src/src/game/hunt';

/** Groupes d'affichage du carnet : le jeu ne range pas les objectifs, le guide les regroupe par thème. */
export type HuntGroupId = 'armes' | 'combat' | 'eliminations' | 'boss' | 'niveaux' | 'faille' | 'modes' | 'secrets' | 'machine' | 'porte' | 'bestiaire';

export interface HuntGroup {
  id: HuntGroupId;
  label: string;
  note: string;
}

export const HUNT_GROUPS: HuntGroup[] = [
  { id: 'armes', label: 'ARMES', note: 'Tuer avec chaque famille d’arme et au corps à corps.' },
  { id: 'combat', label: 'COMBAT', note: 'Renvois, explosions, élites, tirs à la tête et parades.' },
  { id: 'eliminations', label: 'ÉLIMINATIONS', note: 'Le compteur total d’ennemis éliminés.' },
  { id: 'boss', label: 'BOSS', note: 'Vaincre des boss, avec ou sans parade.' },
  { id: 'niveaux', label: 'NIVEAUX', note: 'Terminer des niveaux, sans dégât, en NG+ ou avec mutateurs.' },
  { id: 'faille', label: 'FAILLE', note: 'Secteurs et boss de la FAILLE, paliers compris.' },
  { id: 'modes', label: 'MODES', note: 'Boss Rush, Survie et Défi du jour.' },
  { id: 'secrets', label: 'SECRETS & ÉPREUVES', note: 'Boss secret et épreuves.' },
  { id: 'machine', label: 'MACHINE-MONDE', note: 'Niveaux, NG+ et boss du chapitre 6.' },
  { id: 'porte', label: 'PORTE DE CUIVRE', note: 'Niveaux, NG+ et boss du chapitre 7 (v1.24).' },
  { id: 'bestiaire', label: 'BESTIAIRE v1.22', note: 'Fouisseur, Sosie, Aimant, Carillon et Sentinelles.' },
];

/** Rattachement des 45 identifiants du jeu à leur groupe d'affichage. */
const GROUP_OF: Record<string, HuntGroupId> = {
  rev50: 'armes',
  shot30: 'armes',
  nail40: 'armes',
  rail15: 'armes',
  arc20: 'armes',
  melee15: 'armes',
  reflect5: 'combat',
  explosion20: 'combat',
  elites10: 'combat',
  headshot30: 'combat',
  parry50: 'combat',
  kills250: 'eliminations',
  kills1000: 'eliminations',
  bossNoParry1: 'boss',
  bossNoParry10: 'boss',
  boss25: 'boss',
  flawless1: 'niveaux',
  flawless10: 'niveaux',
  levels25: 'niveaux',
  ng1: 'niveaux',
  mut1: 'niveaux',
  riftSector1: 'faille',
  riftSector25: 'faille',
  riftTier3: 'faille',
  riftSeal1: 'faille',
  rush10: 'modes',
  survival10: 'modes',
  daily1: 'modes',
  secret1: 'secrets',
  trial1: 'secrets',
  machine1: 'machine',
  machine10: 'machine',
  machineNg1: 'machine',
  horloge1: 'machine',
  machineHeart1: 'machine',
  porte1: 'porte',
  porte10: 'porte',
  porteNg1: 'porte',
  metamorphe1: 'porte',
  invocateur1: 'porte',
  fouisseur5: 'bestiaire',
  sosie5: 'bestiaire',
  aimant4: 'bestiaire',
  carillon4: 'bestiaire',
  sentinelle6: 'bestiaire',
};

export interface HuntObjectiveView extends HuntObjective {
  group: HuntGroupId;
}

/** Les 45 objectifs du carnet, lus dans game-src/src/game/hunt.ts et enrichis de leur groupe. */
export const huntObjectives: HuntObjectiveView[] = HUNT_OBJECTIVES.map((objective) => {
  const group = GROUP_OF[objective.id];
  if (!group) throw new Error(`Groupe manquant pour l’objectif du carnet : ${objective.id}`);
  return { ...objective, group };
});

export interface HuntTitleView {
  index: number;
  id: string;
  title: string;
  objective: string;
  group: HuntGroupId;
}

/** Les 45 titres débloqués par les objectifs, dans l'ordre du carnet du jeu. */
export const huntTitles: HuntTitleView[] = huntObjectives.map((objective, index) => ({
  index: index + 1,
  id: objective.id,
  title: objective.title,
  objective: objective.name,
  group: objective.group,
}));

/** Objectifs regroupés pour l'affichage de la section. */
export function huntObjectivesByGroup(): { group: HuntGroup; items: HuntObjectiveView[] }[] {
  return HUNT_GROUPS.map((group) => ({
    group,
    items: huntObjectives.filter((objective) => objective.group === group.id),
  }));
}

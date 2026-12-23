export type ClassTag = 'FAIT' | 'INTERPRÉTATION' | 'THÉORIE' | 'À VENIR';

export interface Move {
  id: string;
  name: string;
  key: string;
  line: string;
  detail: string;
  path: string;
}

export interface Technique {
  id: string;
  name: string;
  input: string;
  difficulty: number;
  tip: string;
  detail: string;
}

export interface WeaponVariant {
  id: string;
  name: string;
  color: 'blue' | 'green' | 'red' | 'copper';
  colorLabel: string;
  primary: string;
  alt: string;
  role: string;
  strength: string;
  weakness: string;
  combo: string;
  note: string;
  stats: { damage: number; rate: number; range: number; control: number; style: number };
  icon: 'revolver' | 'shotgun' | 'nailgun' | 'railcannon' | 'rocket' | 'arm' | 'alt';
}

export interface WeaponSim {
  base: string;
  damage: number;
  pellets: number;
  cooldown: number;
  altCooldown: number;
  auto: boolean;
  note: string;
}

export interface WeaponFamily {
  id: string;
  name: string;
  short: string;
  kind: 'arme' | 'bras' | 'alternative';
  intro: string;
  sim?: WeaponSim;
  variants: WeaponVariant[];
}

export interface Character {
  id: string;
  name: string;
  role: string;
  type: 'Machines' | 'Anges' | 'Rois' | 'Démons' | 'Entités';
  portrait?: string;
  art?: 'eye' | 'sigil' | 'flesh' | 'humanity' | 'husk';
  accent: string;
  status: string;
  statusKind: 'vivant' | 'mort' | 'inconnu';
  quote: string;
  quoteSource: string;
  summary: string;
  history: string[];
  links: { to: string; label: string }[];
  spoiler?: boolean;
}

export interface Layer {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  sin: string;
  punishment: string;
  aesthetic: string;
  levels: string[];
  enemies: string[];
  boss: string;
  bossImage?: string;
  /** Painted medallion shown on the descent map (crop of the guide's own illustration). */
  icon?: string;
  /** Figure shown on the medallion, named in its tooltip. */
  iconCredit?: string;
  /** Painted icon shown when the map switches to painted style (original landscape of the layer). */
  iconPainted?: string;
  color: string;
  depth: string;
  summary: string;
  status: ClassTag;
  note?: string;
  secrets: string[];
  links?: { to: string; label: string }[];
}

export interface Enemy {
  id: string;
  name: string;
  type: 'Husk' | 'Démon' | 'Machine' | 'Ange';
  danger: number;
  hp: string;
  attack: string;
  avoid: string;
  kill: string;
  parry: 'Oui' | 'Non' | 'Partiel' | 'Spécial';
  note: string;
}

export type TimelineIconName =
  | 'humanity'
  | 'god'
  | 'death'
  | 'descent'
  | 'duel'
  | 'betrayal'
  | 'mirror'
  | 'end'
  | 'crown'
  | 'prime';

export interface TimelineEra {
  id: string;
  /** Roman numeral shown on the timeline. */
  num: string;
  name: string;
  caption: string;
}

export interface TimelineStep {
  id: string;
  /** Era id, see `timelineEras`. */
  era: string;
  label: string;
  title: string;
  text: string;
  /** Key facts of the step, listed before the quote. */
  marks: string[];
  quote: string;
  quoteSource: string;
  quoteKind: 'citation' | 'note';
  more: string;
  /** Sheets, dossiers and sections that develop the step. */
  links: { to: string; label: string }[];
  icon: TimelineIconName;
  spoiler?: boolean;
}

export interface StyleRank {
  name: string;
  letter: string;
  points: number;
  decay: string;
  color: string;
}

export interface StyleBonus {
  name: string;
  points: string;
  how: string;
}

export type GlossaryCategory = 'HISTOIRE' | 'MACHINES' | 'ENFER' | 'CIEL' | 'MÉTA';

export interface GlossaryEntry {
  id: string;
  term: string;
  category: GlossaryCategory;
  tag: ClassTag;
  definition: string;
  to: string;
  toLabel?: string;
}

export interface Dossier {
  id: string;
  title: string;
  subtitle: string;
  tag: ClassTag;
  spoiler?: boolean;
  lead: string;
  body: string[];
  facts: string[];
  open: string;
  links: { to: string; label: string }[];
}

export interface SecretCard {
  id: string;
  front: string;
  back: string;
  tag: string;
  spoiler?: boolean;
}

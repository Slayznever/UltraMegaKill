export interface SimChapter {
  num: string;
  name: string;
  subtitle: string;
  codes: string;
  color: string;
  origin: string;
  text: string;
}

export interface AbyssLevel {
  code: string;
  name: string;
  boss: string;
}

/** Figures read from the simulator source (game-src), not from ULTRAKILL. */
export const simStats: { label: string; value: string }[] = [
  { label: 'NIVEAUX', value: '40' },
  { label: 'CHAPITRES', value: '4' },
  { label: 'BOSS', value: '40' },
  { label: 'CRÂNES D’OR', value: '37' },
  { label: 'TYPES D’ENNEMIS', value: '9' },
  { label: 'NOUVEAU JEU +', value: 'APRÈS 40 / 40' },
];

export const simChapters: SimChapter[] = [
  {
    num: '01',
    name: 'PRÉLUDE',
    subtitle: 'THE MOUTH OF HELL',
    codes: '1-01 → 1-10',
    color: '#ff5a3a',
    origin: 'THÈME EMPRUNTÉ · NIVEAUX ORIGINAUX',
    text: "Le seuil : la mine historique du Prélude ouvre la campagne, puis neuf zones originales (Les Cendres, Le Convoyeur, Salle des Pistons, Le Ventre, Ascenseur Zéro…).",
  },
  {
    num: '02',
    name: 'LE COFFRE',
    subtitle: 'GREED / THE VAULT',
    codes: '2-01 → 2-10',
    color: '#5ac8ff',
    origin: 'THÈME EMPRUNTÉ · NIVEAUX ORIGINAUX',
    text: "Coffres, comptes, archives et chambres fortes : le simulateur réinterprète Greed en banque-fortin. Aucun de ces niveaux n'existe dans ULTRAKILL.",
  },
  {
    num: '03',
    name: 'LA FOURNAISE',
    subtitle: 'HERESY / THE FURNACE',
    codes: '3-01 → 3-10',
    color: '#ff9a40',
    origin: 'THÈME EMPRUNTÉ · NIVEAUX ORIGINAUX',
    text: "Fonderie, creuset, métal en fusion, cheminée : sa version de Heresy, avec ses propres salles et ses propres boss.",
  },
  {
    num: '04',
    name: "L'ABÎME",
    subtitle: 'TREACHERY / THE ABYSS',
    codes: '4-01 → 4-10',
    color: '#b46cff',
    origin: 'THÈME EMPRUNTÉ · NIVEAUX ORIGINAUX',
    text: "Le chapitre final du simulateur. Il imagine sa propre couche IX alors que la vraie Treachery n'est pas sortie : dix niveaux et dix boss inédits, jusqu'au Cœur de l'Abîme.",
  },
];

export const abyssLevels: AbyssLevel[] = [
  { code: '4-01', name: "L'ABÎME", boss: 'LE CHŒUR DES NOYÉS' },
  { code: '4-02', name: 'LES FOSSES', boss: 'LE SERPENT DES ABYSSES' },
  { code: '4-03', name: 'LE LAC NOIR', boss: 'LE GARDIEN D’OS' },
  { code: '4-04', name: 'LES CLOCHES', boss: 'LA MÈRE DES PROFONDEURS' },
  { code: '4-05', name: 'LE LABYRINTHE', boss: 'LE JOAILLIER' },
  { code: '4-06', name: 'SANS FOND', boss: 'LE FOUR DES ABYSSES' },
  { code: '4-07', name: 'LE SILENCE', boss: 'L’HYMNE FUNÈBRE' },
  { code: '4-08', name: 'LES NOYÉS', boss: 'LA VOUIVRE NOIRE' },
  { code: '4-09', name: 'LA DERNIÈRE PORTE', boss: 'LE VEILLEUR' },
  { code: '4-10', name: 'LE CŒUR DE L’ABÎME', boss: 'LA FORGE NOIRE' },
];

export const simAdds: string[] = [
  'Sa campagne : quatre chapitres de dix niveaux, soit quarante niveaux dont trente-six zones générées.',
  'Ses boss : un par niveau, à deux phases, avec un dernier souffle enragé.',
  'Sept archétypes de boss, chacun avec son motif spécial de phase 2 ; l’Abîme en décline six sous dix noms propres (Le Chœur des Noyés, Le Serpent des Abysses…).',
  'Les élites : un ennemi renforcé par salle, deux dans l’Abîme.',
  'Les salles à dispositions variées et les sceaux à activer dans l’ordre.',
  'Le Nouveau Jeu + : débloqué quand les quarante niveaux sont terminés, il renforce ennemis et boss.',
];

export const simBorrows: string[] = [
  'La mine du Prélude, ses ascenseurs et son bestiaire de machines.',
  'Le sang comme carburant et le soin au contact.',
  'Le système de style et le rang à chaque porte.',
  'Les crânes d’or cachés dans les niveaux.',
  'Les thèmes de Greed, Heresy et Treachery, réinterprétés en Le Coffre, La Fournaise et L’Abîme.',
];

export const simCanon: string[] = [
  'Les neuf cercles et le seuil, leurs niveaux réels et leurs boss, du Prélude à Fraud ; Treachery reste non sortie.',
  'Les personnages, la chronologie, les huit dossiers, le bestiaire et le lexique de ce guide.',
  'Rien de ce que raconte le simulateur ne modifie ces fiches de lore : il cite ULTRAKILL, il ne le complète pas.',
];

export const simCanonLinks: { to: string; label: string }[] = [
  { to: '#personnages', label: 'LES PERSONNAGES' },
  { to: '#enfer', label: 'LES COUCHES' },
  { to: '#chronologie', label: 'LA CHRONOLOGIE' },
  { to: '#dossiers', label: 'LES DOSSIERS' },
  { to: '#lexique', label: 'LE LEXIQUE' },
];

import type { GlossaryEntry } from './types';

export const glossaryCategories = ['Tous', 'HISTOIRE', 'MACHINES', 'ENFER', 'CIEL', 'MÉTA'] as const;

export const glossary: GlossaryEntry[] = [
  // HISTOIRE
  {
    id: 'final-war',
    term: 'FINAL WAR',
    category: 'HISTOIRE',
    tag: 'FAIT',
    definition:
      "Deux cents ans de guerre, née dans les tranchées et emportée par une course à l'armement. Elle produit les machines à sang, les Guttermen, les Guttertanks et les Earthmovers.",
    to: '#chronologie',
    toLabel: 'CHRONOLOGIE',
  },
  {
    id: 'longue-nuit',
    term: 'LONGUE NUIT',
    category: 'HISTOIRE',
    tag: 'FAIT',
    definition:
      "La suie et les cendres qui privent la Terre de soleil. Sans soleil, les Earthmovers s'éteignent et la guerre s'arrête.",
    to: '#chronologie',
    toLabel: 'CHRONOLOGIE',
  },
  {
    id: 'nouvelle-paix',
    term: 'NOUVELLE PAIX',
    category: 'HISTOIRE',
    tag: 'FAIT',
    definition:
      "L'après-guerre de la Final War. Les machines restantes n'ont plus de mission ni de carburant ; l'humanité tente de reconstruire, puis s'éteint sans cause connue.",
    to: '#chronologie',
    toLabel: 'CHRONOLOGIE',
  },
  {
    id: 'gutterman',
    term: 'GUTTERMAN',
    category: 'HISTOIRE',
    tag: 'FAIT',
    definition: 'Première machine de guerre à sang. Elle met fin aux tranchées.',
    to: '#chronologie',
    toLabel: 'CHRONOLOGIE',
  },
  {
    id: 'guttertank',
    term: 'GUTTERTANK',
    category: 'HISTOIRE',
    tag: 'FAIT',
    definition: 'Machine de guerre construite pour détruire les Guttermen.',
    to: '#chronologie',
    toLabel: 'CHRONOLOGIE',
  },
  {
    id: 'earthmover',
    term: 'EARTHMOVER',
    category: 'HISTOIRE',
    tag: 'FAIT',
    definition:
      "Forteresse ambulante haute comme une ville, sommet de la course à l'armement. Tous les Earthmovers étaient morts avant l'invasion de l'Enfer ; l'un d'eux marche encore en Violence.",
    to: '#enfer',
    toLabel: 'COUCHES DE L’ENFER',
  },

  // MACHINES
  {
    id: 'v1',
    term: 'V1',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      'Le premier modèle de la série V, et le seul exemplaire construit avant la fin de la guerre. Son blindage absorbe le sang au contact : tuer le soigne.',
    to: '#personnages',
    toLabel: 'FICHE V1',
  },
  {
    id: 'v2',
    term: 'V2',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      'Le second modèle de la série V, plus blindé. Deux duels contre V1, dans Limbo puis dans Greed ; V1 récupère son bras, le Whiplash.',
    to: '#personnages',
    toLabel: 'FICHE V2',
  },
  {
    id: 'sang',
    term: 'SANG',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      "Le carburant des machines de la Final War. En Enfer, il reste la seule ressource de V1 : son blindage l'absorbe au contact.",
    to: '#personnages',
    toLabel: 'FICHE V1',
  },
  {
    id: 'machine-a-sang',
    term: 'MACHINE À SANG',
    category: 'MACHINES',
    tag: 'FAIT',
    definition: 'Machine de guerre qui utilise le sang comme carburant. Les Guttermen sont les premières.',
    to: '#arsenal',
    toLabel: 'ARSENAL',
  },
  {
    id: 'whiplash',
    term: 'WHIPLASH',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      "Le bras récupéré sur V2. Ce crochet attire un ennemi léger ou tire V1 vers un point d'ancrage : un outil de mobilité avant d'être une arme.",
    to: '#jeu',
    toLabel: 'LE JEU',
  },

  // ENFER
  {
    id: 'enfer',
    term: 'ENFER',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Le lieu de la descente : neuf couches, des husks, des démons, des machines et des décors qui changent. Sa nature exacte n'est pas expliquée.",
    to: '#enfer',
    toLabel: 'LES COUCHES',
  },
  {
    id: 'couche',
    term: 'COUCHE',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Un cercle de l'Enfer, numéroté de 0 (Prelude) à IX (Treachery). Chaque couche a son péché, son décor et ses gardiens.",
    to: '#enfer',
    toLabel: 'LES COUCHES',
  },
  {
    id: 'fraud',
    term: 'FRAUD',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      'La couche VIII, sortie en 2026 : un parc à thème religieux, des miroirs, des gravités qui changent. Ses boss sont Mirror Reaper (8-2) et Geryon (8-4).',
    to: '#enfer',
    toLabel: 'LES COUCHES',
  },
  {
    id: 'husk',
    term: 'HUSK',
    category: 'ENFER',
    tag: 'FAIT',
    definition: "Une âme humaine reformée par l'Enfer en créature. La plupart des ennemis de base en sont.",
    to: '#bestiaire',
    toLabel: 'BESTIAIRE',
  },
  {
    id: 'prime-soul',
    term: 'PRIME SOUL',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "La volonté d'un être trop forte pour s'éteindre avec son corps. Minos et Sisyphus en sont devenus après leur mort.",
    to: '#personnages',
    toLabel: 'FICHES MINOS & SISYPHE',
  },
  {
    id: 'soul-orb',
    term: 'SOUL ORB',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Un fragment d'âme pris dans le décor. C'est la monnaie du Terminal Shop : elle débloque des variantes d'armes.",
    to: '#secrets',
    toLabel: 'SECRETS',
  },
  {
    id: 'flesh-prison',
    term: 'FLESH PRISON',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "La prison de chair construite par le Ciel pour empêcher la formation d'un Prime Soul après la mort de Minos. V1 la détruit en P-1.",
    to: '#personnages',
    toLabel: 'FICHE MINOS',
  },
  {
    id: 'flesh-panopticon',
    term: 'FLESH PANOPTICON',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "La prison de chair qui retenait la volonté de Sisyphus. Elle n'a pas tenu : Sisyphus Prime en sort seul, en P-2.",
    to: '#personnages',
    toLabel: 'FICHE SISYPHE',
  },
  {
    id: 'bouche-de-lenfer',
    term: 'BOUCHE DE L’ENFER',
    category: 'ENFER',
    tag: 'FAIT',
    definition: "L'entrée de V1 en Enfer, dans un ancien complexe minier. C'est par elle que commence la descente.",
    to: '#chronologie',
    toLabel: 'CHRONOLOGIE',
  },

  // CIEL
  {
    id: 'dieu',
    term: 'DIEU',
    category: 'CIEL',
    tag: 'FAIT',
    definition: 'Sa disparition pendant la Final War laisse le Ciel sans voix. Le jeu ne dit ni comment ni pourquoi.',
    to: '#chronologie',
    toLabel: 'CHRONOLOGIE',
  },
  {
    id: 'conseil',
    term: 'CONSEIL',
    category: 'CIEL',
    tag: 'FAIT',
    definition:
      "Le gouvernement des anges après la disparition de Dieu. Il envoie Gabriel reprendre l'Enfer, puis l'accuse de trahison.",
    to: '#personnages',
    toLabel: 'FICHE GABRIEL',
  },
  {
    id: 'gabriel',
    term: 'GABRIEL',
    category: 'CIEL',
    tag: 'FAIT',
    definition:
      "Archange suprême et Juge de l'Enfer, vaincu deux fois par V1. Il massacre le Conseil, puis redescend en Enfer attendre la machine.",
    to: '#personnages',
    toLabel: 'FICHE GABRIEL',
  },
  {
    id: 'lumiere-sacree',
    term: 'LUMIÈRE SACRÉE',
    category: 'CIEL',
    tag: 'FAIT',
    definition:
      "Ce qui maintient les anges en vie. Le Conseil en prive Gabriel après sa première défaite et ne lui laisse que vingt-quatre heures.",
    to: '#personnages',
    toLabel: 'FICHE GABRIEL',
  },
  {
    id: 'juge-de-lenfer',
    term: 'JUGE DE L’ENFER',
    category: 'CIEL',
    tag: 'FAIT',
    definition:
      "Titre hérité par Gabriel après avoir tué Minos et décapité Sisyphus. Minos l'avait porté avant lui.",
    to: '#personnages',
    toLabel: 'FICHE GABRIEL',
  },

  // MÉTA
  {
    id: 'terminal',
    term: 'TERMINAL',
    category: 'MÉTA',
    tag: 'FAIT',
    definition:
      "Machine d'information dispersée en Enfer : elle documente les ennemis, les armes et l'histoire. Son origine exacte n'est pas expliquée.",
    to: '#secrets',
    toLabel: 'SECRETS',
  },
  {
    id: 'prime-sanctum',
    term: 'PRIME SANCTUM (P-1, P-2)',
    category: 'MÉTA',
    tag: 'FAIT',
    definition:
      'Deux niveaux cachés, hors couches : P-1 SOUL SURVIVOR (Minos Prime) et P-2 WAIT OF THE WORLD (Sisyphus Prime).',
    to: '#personnages',
    toLabel: 'FICHES PRIME',
  },
  {
    id: '8-s',
    term: '8-S',
    category: 'MÉTA',
    tag: 'À VENIR',
    definition: "Le niveau secret de la couche VIII. Il a été annoncé, mais il n'est pas encore sorti.",
    to: '#enfer',
    toLabel: 'COUCHE VIII',
  },
  {
    id: 'treachery',
    term: 'TREACHERY',
    category: 'MÉTA',
    tag: 'À VENIR',
    definition:
      "La couche IX, dernière couche de l'Enfer : pas encore sortie. Gabriel est présumé y attendre V1 pour un dernier duel.",
    to: '#enfer',
    toLabel: 'COUCHE IX',
  },
  {
    id: 'abime',
    term: 'ABÎME',
    category: 'MÉTA',
    tag: 'FAIT',
    definition:
      "La campagne originale du simulateur relié à ce guide (niveaux 30 à 39). Elle n'appartient pas au canon d'ULTRAKILL.",
    to: '#jeu',
    toLabel: 'LE JEU',
  },
  {
    id: 'theorie-lucifer',
    term: 'THÉORIE DE LUCIFER',
    category: 'MÉTA',
    tag: 'THÉORIE',
    definition: "Théorie de fans : Lucifer serait au fond du puits de Treachery. Le jeu ne la confirme pas.",
    to: '#enfer',
    toLabel: 'COUCHE IX',
  },
];

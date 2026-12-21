import type { ClassTag } from './types';

export interface StartStep {
  label: string;
  to: string;
}

export interface StartPath {
  id: string;
  num: string;
  kicker: string;
  title: string;
  time: string;
  text: string;
  steps: StartStep[];
}

export const startPaths: StartPath[] = [
  {
    id: 'decouvrir',
    num: '01',
    kicker: 'DÉCOUVRIR',
    title: 'LE JEU, SANS SPOILERS',
    time: '~4 MIN',
    text: "Les règles, les armes et le style avant tout le reste. Les dossiers sensibles restent verrouillés, et les cartes qui révèlent l'histoire sont masquées.",
    steps: [
      { label: 'Comment le jeu se joue', to: '#jeu' },
      { label: 'Arsenal et variantes', to: '#arsenal' },
      { label: 'Système de style', to: '#style' },
      { label: 'Secrets et anecdotes', to: '#secrets' },
    ],
  },
  {
    id: 'comprendre',
    num: '02',
    kicker: 'COMPRENDRE',
    title: "L'HISTOIRE SANS SE PERDRE",
    time: '~8 MIN',
    text: "Les faits d'abord, puis les personnages, les couches et la chronologie. De quoi lire les dossiers sans décrocher.",
    steps: [
      { label: 'Chronologie', to: '#chronologie' },
      { label: 'Personnages et fiches', to: '#personnages' },
      { label: 'Les neuf couches', to: '#enfer' },
      { label: 'Bestiaire', to: '#bestiaire' },
    ],
  },
  {
    id: 'creuser',
    num: '03',
    kicker: 'CREUSER',
    title: 'TOUT LE LORE, SPOILERS COMPRIS',
    time: '~12 MIN',
    text: "Les huit dossiers thématiques, le lexique, les théories. Deux dossiers ne s'ouvrent qu'avec le bouton « Révéler les spoilers ».",
    steps: [
      { label: 'Les huit dossiers', to: '#dossiers' },
      { label: 'Le lexique', to: '#lexique' },
      { label: 'Secrets et théories', to: '#secrets' },
    ],
  },
];

export const evidenceLegend: { tag: ClassTag; text: string }[] = [
  { tag: 'FAIT', text: "Le jeu le montre ou l'écrit noir sur blanc." },
  { tag: 'INTERPRÉTATION', text: 'Une lecture appuyée sur des indices. Sérieuse, jamais certaine.' },
  { tag: 'THÉORIE', text: 'Une hypothèse de fans, signalée comme telle.' },
  { tag: 'À VENIR', text: 'Annoncé ou attendu, pas encore sorti : 8-S, Treachery.' },
];

export interface MachineRow {
  name: string;
  origin: string;
  key: string;
  status: string;
}

export const warMachines: MachineRow[] = [
  {
    name: 'V1',
    origin: 'Série V, prototype',
    key: 'Absorbe le sang au contact : tuer le soigne. Blindage fin.',
    status: 'Actif, en Enfer',
  },
  {
    name: 'V2',
    origin: 'Série V, second modèle',
    key: 'Plus blindé, ne se soigne pas au sang. Son Whiplash finit entre les mains de V1.',
    status: 'Détruit dans Greed (4-4)',
  },
  {
    name: 'GUTTERMAN',
    origin: 'Première machine à sang (Final War)',
    key: 'Met fin aux tranchées. Un de ses poèmes est caché dans 7-2.',
    status: 'Relique de guerre',
  },
  {
    name: 'GUTTERTANK',
    origin: 'Final War',
    key: 'Construit pour détruire les Guttermen.',
    status: 'Relique de guerre',
  },
  {
    name: '1000-THR « EARTHMOVER »',
    origin: "Sommet de la course à l'armement",
    key: 'Forteresse ambulante haute comme une ville ; sang bouillant à l’intérieur.',
    status: "Tous morts avant l'invasion ; un marche encore en 7-4",
  },
  {
    name: 'SWORDSMACHINE',
    origin: 'Machine de guerre ancienne',
    key: 'Lame circulaire et fusil ; « lame ancienne, copies imitatrices ».',
    status: 'La première garde la sortie du complexe minier',
  },
  {
    name: 'SENTRY',
    origin: 'Machine de guerre ancienne, laissée en Enfer',
    key: 'Tireur sniper : son laser annonce le tir, qui se pare. Coup de pied non parryable.',
    status: 'De Wrath (5-1) à Fraud',
  },
  {
    name: 'STREETCLEANER',
    origin: 'Purificateur d’air recyclé en éclaireur',
    key: 'Lance-flammes non parryable ; la bonbonne de gaz dans le dos explose sous un tir hitscan.',
    status: 'Courant dès Limbo (1-2)',
  },
  {
    name: 'DRONE',
    origin: 'Drone de surveillance de masse',
    key: 'Tire des salves ; à sa mort, plonge sur sa cible et explose.',
    status: 'Courant dès Limbo (1-1)',
  },
  {
    name: 'MINDFLAYER',
    origin: 'Machine supérieure adaptée à l’énergie de l’Enfer',
    key: 'Téléporte, tire des projectiles guidés ou un rayon balayant ; explose à sa mort.',
    status: 'Dès Lust (2-3)',
  },
];

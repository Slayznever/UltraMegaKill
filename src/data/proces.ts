export interface ProcesQuestion {
  id: string;
  /** Where the question comes from, shown above it. */
  origin: string;
  question: string;
  options: string[];
  /** Index of the right option in `options`. */
  answer: number;
  /** Shown with the correction, right or wrong. */
  explanation: string;
  /** True when the question or its correction reveals a spoiler-locked event. */
  spoiler?: boolean;
  /** Sheet, dossier, term or section that develops the subject. */
  link: { to: string; label: string };
}

/**
 * Ten questions for the lore trial, drawn from the timeline, the dossiers,
 * the glossary and the character / boss sheets. Every answer links to its source.
 */
export const procesQuestions: ProcesQuestion[] = [
  {
    id: 'gutterman',
    origin: 'CHRONOLOGIE · LA FINAL WAR',
    question: 'Quelle machine a mis fin à la guerre de tranchées pendant la Final War ?',
    options: ['Le Guttertank', 'Le Gutterman', "L'Earthmover", 'Le Swordsmachine'],
    answer: 1,
    explanation:
      "Les Guttermen, premières machines à sang, mettent fin aux tranchées. Les Guttertanks sont ensuite construits pour les détruire, et les Earthmovers viennent après.",
    link: { to: '#dossier-guerre', label: 'DOSSIER : LA FINAL WAR' },
  },
  {
    id: 'longue-nuit',
    origin: 'LEXIQUE · LONGUE NUIT',
    question: "Qu'est-ce qui éteint les Earthmovers et met fin aux combats ?",
    options: [
      'La Nouvelle Paix signée par le Ciel',
      'La Longue Nuit, faite de suie et de cendres',
      "L'extinction de l'humanité",
      'La disparition de Dieu',
    ],
    answer: 1,
    explanation:
      "La suie et les cendres privent la Terre de soleil : sans soleil, les Earthmovers s'éteignent et la guerre s'arrête. L'humanité s'éteint plus tard, après la Nouvelle Paix.",
    link: { to: '#terme-longue-nuit', label: 'LEXIQUE : LONGUE NUIT' },
  },
  {
    id: 'sisyphus',
    origin: 'DOSSIER · DEUX ROIS',
    question: 'Comment Gabriel met-il fin au règne de Sisyphus à Greed ?',
    options: [
      "Il le noie dans l'océan de Wrath",
      'Il le change en pierre',
      'Il le décapite',
      "Il l'enferme dans le Flesh Prison",
    ],
    answer: 2,
    explanation:
      "Gabriel tue Minos à Lust, puis décapite Sisyphus devant son armée. Leurs volontés survivent pourtant : elles deviennent Minos Prime et Sisyphus Prime.",
    spoiler: true,
    link: { to: '#dossier-rois', label: 'DOSSIER : DEUX ROIS, DEUX RÉPONSES' },
  },
  {
    id: 'gluttony',
    origin: 'FICHE · GABRIEL',
    question: 'Où V1 bat-il Gabriel pour la première fois ?',
    options: [
      'À Lust, devant Minos',
      'À Greed, niveau 4-4: CLAIR DE SOLEIL',
      'À Heresy, niveau 6-2: AESTHETICS OF HATE',
      'À Gluttony, niveau 3-2: IN THE FLESH',
    ],
    answer: 3,
    explanation:
      "Gabriel affronte V1 pour la première fois dans Gluttony (3-2: IN THE FLESH), épées au fourreau. Vaincu, il est accusé de trahison par le Conseil à son retour au Ciel.",
    link: { to: '#perso-gabriel', label: 'FICHE : GABRIEL' },
  },
  {
    id: 'whiplash',
    origin: 'FICHE · V2',
    question: 'Que fait V1 du corps de V2 à Greed ?',
    options: [
      'Il en tire une nouvelle arme à feu',
      'Il récupère le Whiplash, son bras articulé',
      'Il le ramène au Terminal',
      'Il le donne à Gabriel',
    ],
    answer: 1,
    explanation:
      "V2 s'écrase dans Greed en tentant de récupérer son bras. V1 prend le Whiplash sur son corps et s'en sert pour se déplacer plus vite.",
    link: { to: '#perso-v2', label: 'FICHE : V2' },
  },
  {
    id: 'prime-sanctum',
    origin: 'FICHE BOSS · MINOS PRIME',
    question: 'Qui V1 affronte-t-il dans le sanctuaire secret P-1: SOUL SURVIVOR ?',
    options: ['Sisyphus Prime', 'Le Flesh Panopticon', 'Minos Prime', 'Le Conseil du Ciel'],
    answer: 2,
    explanation:
      "En P-1, V1 détruit le Flesh Prison et libère Minos Prime. Sisyphus Prime, lui, sort seul du Flesh Panopticon en P-2: WAIT OF THE WORLD.",
    spoiler: true,
    link: { to: '#boss-minos-prime', label: 'FICHE BOSS : MINOS PRIME' },
  },
  {
    id: 'conseil',
    origin: 'DOSSIER · LE CIEL SANS DIEU',
    question: 'Que fait Gabriel après sa seconde défaite face à V1 ?',
    options: [
      'Il demande pardon au Conseil',
      "Il rejoint l'armée de Sisyphus",
      'Il détruit le Terminal',
      'Il rentre au Ciel et massacre le Conseil',
    ],
    answer: 3,
    explanation:
      "Après Heresy, Gabriel comprend que le Conseil lui a menti. Il rentre au Ciel, massacre les conseillers et redescend en Enfer attendre V1.",
    spoiler: true,
    link: { to: '#dossier-ciel', label: 'DOSSIER : LE CIEL SANS DIEU' },
  },
  {
    id: 'husk',
    origin: 'LEXIQUE · HUSK',
    question: "Dans le lexique, qu'est-ce qu'un husk ?",
    options: [
      "Une âme humaine reformée par l'Enfer en créature",
      "Un fragment d'âme pris dans le décor",
      'Une machine à sang de la Final War',
      'Un ange déchu du Conseil',
    ],
    answer: 0,
    explanation:
      "Les husks sont des âmes humaines reformées par l'Enfer ; la plupart des ennemis de base en sont. Un fragment d'âme pris dans le décor s'appelle un Soul Orb.",
    link: { to: '#terme-husk', label: 'LEXIQUE : HUSK' },
  },
  {
    id: 'mirror-reaper',
    origin: 'FICHE BOSS · MIRROR REAPER',
    question: 'Qui garde les miroirs de Fraud en 8-2 et devient invisible en seconde phase ?',
    options: ['Geryon', 'Mirror Reaper', 'Le 1000-THR Earthmover', 'Minos Prime'],
    answer: 1,
    explanation:
      "Mirror Reaper, husk suprême fait de plusieurs corps fondus, garde 8-2: THROUGH THE MIRROR. En seconde phase, seul son reflet dans les miroirs trahit sa position. Geryon, lui, attend en 8-4: FINAL FLIGHT.",
    link: { to: '#boss-mirror-reaper', label: 'FICHE BOSS : MIRROR REAPER' },
  },
  {
    id: 'niveau-8-s',
    origin: 'LEXIQUE · 8-S',
    question: "Quel niveau secret de Fraud a été montré en avant-première sans être encore sorti ?",
    options: ['8-4: FINAL FLIGHT', 'P-2: WAIT OF THE WORLD', '8-S', '7-4: ...LIKE ANTENNAS TO HEAVEN'],
    answer: 2,
    explanation:
      "8-S est annoncé et montré en avant-première en novembre 2026 (« Employee of the Month »), mais il n'est pas encore sorti : le code 142412 tapé dans l'ascenseur de 8-2 mène à une porte en construction.",
    link: { to: '#terme-8-s', label: 'LEXIQUE : 8-S' },
  },
];

export interface Boss {
  id: string;
  name: string;
  epithet: string;
  layer: string;
  level: string;
  image: string;
  origin: 'game' | 'original';
  characterId?: string;
  danger: number;
  threat: string;
  summary: string;
  facts: string[];
  quote?: string;
  quoteSource?: string;
}

export const bosses: Boss[] = [
  {
    id: 'v2',
    name: 'V2',
    epithet: 'LE MIROIR DE LA SÉRIE V',
    layer: 'I · LIMBO / IV · GREED',
    level: '1-4: CLAIR DE LUNE · 4-4: CLAIR DE SOLEIL',
    image: 'img/boss-v2.webp',
    origin: 'game',
    characterId: 'v2',
    danger: 5,
    threat: 'Revolver, shotgun, pièces, nailgun',
    summary:
      "Deux duels, deux défaites. Dans Limbo, V2 perd un bras et fuit. Dans Greed, il revient avec un bras de rechange et meurt au pied de la pyramide.",
    facts: [
      'Premier duel dans 1-4 : V2 perd un bras.',
      'Second duel dans 4-4 : V1 récupère le Whiplash.',
      'Son blindage encaisse mieux que celui de V1, mais il ne se soigne pas au sang.',
    ],
    quote: 'Le modèle V a été construit pour la guerre.',
    quoteSource: 'Terminal — V2 · trad. du guide',
  },
  {
    id: 'gabriel',
    name: 'GABRIEL',
    epithet: "L'ANGE JUGE DE L'ENFER",
    layer: 'III · GLUTTONY / VI · HERESY',
    level: '3-2: IN THE FLESH · 6-2: AESTHETICS OF HATE',
    image: 'img/boss-gabriel.webp',
    origin: 'game',
    characterId: 'gabriel',
    danger: 5,
    threat: 'Lames de lumière, téléportation, pluie de projectiles',
    summary:
      "Le bras droit du Ciel descend juger V1. Il perd dans Gluttony, revient dans Heresy avec ses épées dégainées, et perd encore. Sa foi ne s'en remet pas.",
    facts: [
      'Deux combats : 3-2 puis 6-2.',
      'Après sa seconde défaite, il rentre au Ciel et extermine le Conseil.',
      'Il redescend ensuite en Enfer pour attendre V1.',
    ],
    quote: 'Foolishness, machine. Foolishness.',
    quoteSource: 'Gabriel — 3-2: IN THE FLESH',
  },
  {
    id: 'minos-prime',
    name: 'MINOS PRIME',
    epithet: 'LE ROI SANS CORPS',
    layer: 'PRIME SANCTUM · P-1',
    level: 'P-1: SOUL SURVIVOR',
    image: 'img/boss-minos.webp',
    origin: 'game',
    characterId: 'minos-prime',
    danger: 5,
    threat: 'Serpents, projectiles, combos rapides',
    summary:
      "La volonté de Minos, libérée du Flesh Prison par V1. Il remercie la machine, puis il la condamne pour les crimes de son espèce.",
    facts: [
      'Premier Prime Soul du jeu.',
      'Le Flesh Prison empêchait sa formation.',
      'Ses combos rapides se lisent et se parent.',
    ],
    quote: 'Thy punishment... is DEATH.',
    quoteSource: 'Minos Prime — P-1: SOUL SURVIVOR',
  },
  {
    id: 'sisyphus-prime',
    name: 'SISYPHUS PRIME',
    epithet: "LE SOLEIL DE L'INSURRECTION",
    layer: 'PRIME SANCTUM · P-2',
    level: 'P-2: WAIT OF THE WORLD',
    image: 'img/boss-sisyphus.webp',
    origin: 'game',
    characterId: 'sisyphus-prime',
    danger: 5,
    threat: 'Coups lourds, projectiles, pression constante',
    summary:
      "La volonté de Sisyphus sort seule du Flesh Panopticon. Le Ciel a oublié son nom. Il est pressé de le lui rappeler.",
    facts: [
      'Boss du Prime Sanctum P-2.',
      'Le combat le plus dur du jeu.',
      'Sa volonté a détruit sa prison de l’intérieur.',
    ],
    quote: 'One must imagine Sisyphus happy.',
    quoteSource: 'Terminal — Sisyphus Prime',
  },
  {
    id: 'leviathan',
    name: 'LEVIATHAN',
    epithet: 'LE CŒUR DE LA MER SANS ÉTOILES',
    layer: 'V · WRATH',
    level: '5-2: WAVES OF THE STARLESS SEA',
    image: 'img/boss-leviathan.webp',
    origin: 'original',
    danger: 5,
    threat: 'Charge, projectiles de chair, rayon',
    summary:
      "Un démon colossal fait de la chair de plusieurs pécheurs. Il patrouille sous l'océan de Wrath. Son cœur exposé est la seule partie qui compte.",
    facts: [
      'Son cœur prend trois fois plus de dégâts.',
      'Il est fait de la chair de plusieurs pécheurs.',
      "Le combat se joue sur des débris, au-dessus de l'eau.",
    ],
    quote: 'Fait de la chair de plusieurs pécheurs, il règne sur les profondeurs.',
    quoteSource: 'Archive — Démons · trad. du guide',
  },
  {
    id: 'swordsmachine',
    name: 'SWORDSMACHINE',
    epithet: 'LAME ANCIENNE, COPIES IMITATRICES',
    layer: '0 · PRELUDE',
    level: '0 · PRELUDE',
    image: 'img/boss-swordsmachine.webp',
    origin: 'original',
    danger: 4,
    threat: 'Combos de lame, fusil, charge',
    summary:
      "Une machine armée d'un fusil et d'une lame circulaire. La première garde la sortie du complexe minier. Le terminal la résume en trois mots : « lame ancienne, copies imitatrices, détruit ».",
    facts: [
      'Toutes ses attaques sont parryables.',
      'Il enrage si on pare sa lame.',
      'Le premier Swordsmachine garde la sortie du complexe minier.',
    ],
  },
  {
    id: 'cerberus',
    name: 'CERBERUS',
    epithet: 'LE GARDIEN DES PORTES',
    layer: '0 · PRELUDE / I · LIMBO',
    level: '0-5: CERBERUS',
    image: 'img/boss-cerberus.webp',
    origin: 'original',
    danger: 3,
    threat: 'Boules de feu, charge, morsure',
    summary:
      "Un démon massif à tête unique qui garde les portes de l'Enfer. Pas un chien du mythe : un fonctionnaire brutal, lent et prévisible.",
    facts: [
      'Ses boules de feu peuvent être parées.',
      'Il garde les portes de Limbo et revient sur plusieurs couches.',
      'Sa masse ne peut pas être ignorée.',
    ],
  },
  {
    id: 'ferryman',
    name: 'FERRYMAN',
    epithet: 'LE PASSEUR DES ÂMES',
    layer: 'V · WRATH',
    level: 'V · WRATH',
    image: 'img/boss-ferryman.webp',
    origin: 'original',
    danger: 4,
    threat: 'Charge, coups de rame, projectiles',
    summary:
      "Un husk massif de l'océan de Wrath. Sa rame frappe fort, sa charge ne pardonne pas, et il faut rester hors de son axe.",
    facts: [
      'Ses attaques de mêlée peuvent être parées.',
      'Reste hors de son axe et utilise les piliers.',
      'Lent mais lourd : chaque coup de rame coûte cher.',
    ],
  },
  {
    id: 'earthmover',
    name: '1000-THR EARTHMOVER',
    epithet: 'LA MONTAGNE QUI MARCHE',
    layer: 'VII · VIOLENCE',
    level: '7-4: ...LIKE ANTENNAS TO HEAVEN',
    image: 'img/boss-earthmover.webp',
    origin: 'game',
    danger: 5,
    threat: 'Canons lourds, défenses internes, sang bouillant',
    summary:
      "Une forteresse ambulante de la Final War, haute comme une ville. Tous les Earthmovers sont morts avant l'invasion. Celui-ci marche encore. V1 entre par l'intérieur et le fait tomber.",
    facts: [
      "Sa présence en Enfer est une anomalie : tous sont morts avant l'invasion.",
      'Son intérieur est rempli de sang bouillant.',
      'Sa mort peut tuer les ennemis encore en vie dans la zone.',
    ],
  },
  {
    id: 'mirror-reaper',
    name: 'MIRROR REAPER',
    epithet: 'LE FAUCHEUR DES REFLETS',
    layer: 'VIII · FRAUD',
    level: '8-2: THROUGH THE MIRROR',
    image: 'img/boss-mirror-reaper.webp',
    origin: 'original',
    danger: 5,
    threat: 'Faux, mains spectrales, orbes acides, téléportation',
    summary:
      "Un husk suprême fait de plusieurs corps fondus. Il observe V1 dans les miroirs de 8-2, agite une marionnette à l'effigie de V1, puis attaque. En seconde phase, il disparaît : seul son reflet trahit encore sa position.",
    facts: [
      'Boss de 8-2: THROUGH THE MIRROR ; il suit V1 dans les miroirs et manipule une marionnette à l’effigie de V1 avant le combat.',
      "Il reste près de sa cible : coups de faux, mains spectrales, et orbes acides dès que V1 s'éloigne ou saute.",
      'Les mains spectrales se détruisent ou se parent ; les orbes acides éclatent en nuages toxiques.',
      'Seconde phase : il devient invisible et ne se voit plus que dans les reflets des miroirs.',
    ],
    quote: "Un amalgame de plusieurs husks agencés d'une manière délibérée et tordue, qui semble exister entre les espaces.",
    quoteSource: 'Terminal — Mirror Reaper · trad. du guide',
  },
  {
    id: 'geryon',
    name: 'GERYON',
    epithet: 'LE VEILLEUR DES CIEUX',
    layer: 'VIII · FRAUD',
    level: '8-4: FINAL FLIGHT',
    image: 'img/boss-geryon.webp',
    origin: 'original',
    danger: 5,
    threat: 'Volées de projectiles, rayons, ondes de choc, surchauffe',
    summary:
      "Le démon suprême qui garde le ciel de Fraud. Trois consciences dans un seul corps, un arc géant, et un combat qui se joue en chute libre. Geryon frappe par vagues jusqu'à ce que son corps surchauffe et le livre à V1.",
    facts: [
      'Boss de 8-4: FINAL FLIGHT ; on l’aperçoit d’abord dans le ciel de 8-1, en caméo.',
      'Le combat se joue en chute libre constante : on ajuste sa hauteur pour rester au-dessus, en dessous ou à sa hauteur.',
      'Après cinq attaques (six en seconde phase), son corps surchauffe et devient vulnérable quelques instants.',
      'Trois constructions de pierre en forme de corps humains recouvrent sa tête ; l’une tient l’arc.',
    ],
    quote: 'Peut-être que Geryon ne chasse pas par jeu, mais pour libérer les pécheurs de leur souffrance.',
    quoteSource: 'Terminal — Geryon (théorie marginale) · trad. du guide',
  },
];

export const bossById = (id: string) => bosses.find((b) => b.id === id);

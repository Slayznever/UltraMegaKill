import { CHAPTERS, LEVEL_COUNT } from '../../game-src/src/game/levels';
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
  {
    id: 'poeme-du-gutterman',
    term: 'POÈME DU GUTTERMAN',
    category: 'HISTOIRE',
    tag: 'FAIT',
    definition:
      "Un texte laissé par un Gutterman, caché dans 7-2. Une parole de machine de la Final War, retrouvée dans Violence.",
    to: '#enfer',
    toLabel: 'COUCHE VII',
  },
  {
    id: 'humanite',
    term: 'HUMANITÉ',
    category: 'HISTOIRE',
    tag: 'FAIT',
    definition:
      "L'espèce qui a construit les machines à sang, perdu la Final War, puis disparu sans cause connue après la Nouvelle Paix. Ses âmes ont changé le courant de Wrath.",
    to: '#perso-humanite',
    toLabel: 'FICHE HUMANITÉ',
  },

  // MACHINES
  {
    id: 'v1',
    term: 'V1',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      'Le premier modèle de la série V, et le seul exemplaire construit avant la fin de la guerre. Son blindage absorbe le sang au contact : tuer le soigne.',
    to: '#perso-v1',
    toLabel: 'FICHE V1',
  },
  {
    id: 'v2',
    term: 'V2',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      'Le second modèle de la série V, plus blindé. Deux duels contre V1, dans Limbo puis dans Greed ; V1 récupère son bras, le Whiplash.',
    to: '#perso-v2',
    toLabel: 'FICHE V2',
  },
  {
    id: 'sang',
    term: 'SANG',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      "Le carburant des machines de la Final War. En Enfer, il reste la seule ressource de V1 : son blindage l'absorbe au contact.",
    to: '#perso-v1',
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
  {
    id: 'swordsmachine',
    term: 'SWORDSMACHINE',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      "Machine de guerre ancienne, armée d'une lame circulaire et d'un fusil. La première garde la sortie du complexe minier ; le Terminal la résume en « lame ancienne, copies imitatrices, détruit ».",
    to: '#boss-swordsmachine',
    toLabel: 'FICHE BOSS',
  },
  {
    id: 'sentry',
    term: 'SENTRY',
    category: 'MACHINES',
    tag: 'FAIT',
    definition:
      "Ancienne machine de guerre, croisée de Wrath (5-1) à Fraud : un tireur embusqué dont le laser annonce le tir. Son tir se pare ; pas son coup de pied.",
    to: '#bestiaire',
    toLabel: 'BESTIAIRE',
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
      'La couche VIII, sortie en 2026 : un hôtel aux salles qui changent, une ville de la Nouvelle Paix déformée, des bureaux, des entrepôts, des miroirs, des portails et des gravités qui basculent. Quatre niveaux, de 8-1 à 8-4 ; deux boss : Mirror Reaper (8-2) et Geryon (8-4).',
    to: '#enfer',
    toLabel: 'LES COUCHES',
  },
  {
    id: 'violence',
    term: 'VIOLENCE',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      'La couche VII : la Final War rejouée en décor — tranchées, barbelés, cratères, rivière de sang bouillant. Quatre niveaux, de 7-1 à 7-4, et le 1000-THR « Earthmover » en boss final.',
    to: '#enfer',
    toLabel: 'COUCHE VII',
  },
  {
    id: '1000-thr',
    term: '1000-THR « EARTHMOVER »',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      'Désignation complète du boss de 7-4 : une machine suprême, forteresse ambulante haute comme une ville, qui couvre tout le niveau.',
    to: '#boss-earthmover',
    toLabel: 'FICHE BOSS',
  },
  {
    id: 'idole',
    term: 'IDOLE',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      'Créature immobile apparue dans Wrath (5-2), puis revue dans Violence et Fraud : elle protège un seul ennemi de tous les dégâts tant que son lien tient. Priorité absolue.',
    to: '#bestiaire',
    toLabel: 'BESTIAIRE',
  },
  {
    id: 'mannequin',
    term: 'MANNEQUIN',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Démon inférieur introduit dans 7-1: GARDEN OF FORKING PATHS, fait de chair de pécheurs. Un parry aérien l'exécute sur-le-champ.",
    to: '#bestiaire',
    toLabel: 'BESTIAIRE',
  },
  {
    id: 'geryon',
    term: 'GERYON',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Démon suprême de Fraud, boss de 8-4: FINAL FLIGHT. Trois constructions de pierre en forme de corps humains recouvrent sa tête ; l'une tient un arc géant. Après cinq attaques (six en seconde phase), il surchauffe.",
    to: '#boss-geryon',
    toLabel: 'FICHE BOSS',
  },
  {
    id: 'mirror-reaper',
    term: 'MIRROR REAPER',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      'Husk suprême de 8-2: THROUGH THE MIRROR, fait de plusieurs corps fondus. Faux, mains spectrales, orbes acides ; en seconde phase, invisible sauf dans les reflets des miroirs.',
    to: '#boss-mirror-reaper',
    toLabel: 'FICHE BOSS',
  },
  {
    id: 'marionnette',
    term: 'MARIONNETTE',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Poupée à l'effigie de V1 que Mirror Reaper agite dans les miroirs de 8-2 avant le combat.",
    to: '#boss-mirror-reaper',
    toLabel: 'FICHE BOSS',
  },
  {
    id: 'surchauffe',
    term: 'SURCHAUFFE',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      'Mécanique de Geryon : après cinq attaques (six en seconde phase), son corps surchauffe et devient vulnérable quelques instants.',
    to: '#boss-geryon',
    toLabel: 'FICHE BOSS',
  },
  {
    id: 'hurtbreak-wonderland',
    term: '8-1: HURTBREAK WONDERLAND',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Premier niveau de Fraud : un hôtel de style années 1950 aux pièces qui changent, puis une ville de la Nouvelle Paix déformée en cylindre. Geryon y apparaît d'abord dans le ciel, en caméo.",
    to: '#enfer',
    toLabel: 'COUCHE VIII',
  },
  {
    id: 'through-the-mirror',
    term: '8-2: THROUGH THE MIRROR',
    category: 'ENFER',
    tag: 'FAIT',
    definition: "Deuxième niveau de Fraud, fait de miroirs et de reflets. C'est là que veille Mirror Reaper.",
    to: '#enfer',
    toLabel: 'COUCHE VIII',
  },
  {
    id: 'disintegration-loop',
    term: '8-3: DISINTEGRATION LOOP',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      'Troisième niveau de Fraud : portails mobiles, gravité changeante, espaces illogiques. Le cercle carré et les trois principes alchimiques y apparaissent.',
    to: '#enfer',
    toLabel: 'COUCHE VIII',
  },
  {
    id: 'final-flight',
    term: '8-4: FINAL FLIGHT',
    category: 'ENFER',
    tag: 'FAIT',
    definition: "Quatrième et dernier niveau de Fraud. Le combat contre Geryon s'y joue en chute libre constante.",
    to: '#boss-geryon',
    toLabel: 'FICHE BOSS',
  },
  {
    id: 'statue-god',
    term: 'STATUE « GOD »',
    category: 'ENFER',
    tag: 'FAIT',
    definition: "Statue isolée dans 8-1 : elle montre un géant et une Terre minuscule. La plaque porte un seul mot : « GOD ».",
    to: '#enfer',
    toLabel: 'COUCHE VIII',
  },
  {
    id: 'tria-prima',
    term: 'TRIA PRIMA',
    category: 'ENFER',
    tag: 'FAIT',
    definition: 'Symbole alchimique des trois principes, présent dans 8-3 avec le cercle carré.',
    to: '#enfer',
    toLabel: 'COUCHE VIII',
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
    to: '#perso-minos-prime',
    toLabel: 'FICHE MINOS PRIME',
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
    to: '#perso-minos',
    toLabel: 'FICHE MINOS',
  },
  {
    id: 'flesh-panopticon',
    term: 'FLESH PANOPTICON',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "La prison de chair qui retenait la volonté de Sisyphus. Elle n'a pas tenu : Sisyphus Prime en sort seul, en P-2.",
    to: '#perso-sisyphus',
    toLabel: 'FICHE SISYPHUS',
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
  {
    id: 'cerberus',
    term: 'CERBERUS',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Démon gardien à tête unique, masse de pierre et de feu. Ses boules de feu se parent ; il garde les portes de l'Enfer et revient sur plusieurs couches.",
    to: '#perso-cerberus',
    toLabel: 'FICHE CERBERUS',
  },
  {
    id: 'leviathan',
    term: 'LEVIATHAN',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Démon colossal fait de la chair de plusieurs pécheurs, dans l'océan de Wrath. Son cœur exposé prend trois fois plus de dégâts : c'est son seul point faible.",
    to: '#perso-leviathan',
    toLabel: 'FICHE LEVIATHAN',
  },
  {
    id: 'minos',
    term: 'MINOS',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Roi juste de Lust et ancien Juge de l'Enfer. Il transforme la couche en cité ; Gabriel le tue sans l'écouter. Sa volonté devient Minos Prime.",
    to: '#perso-minos',
    toLabel: 'FICHE MINOS',
  },
  {
    id: 'minos-prime',
    term: 'MINOS PRIME',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "La volonté de Minos, premier Prime Soul, libérée du Flesh Prison par V1 en P-1. Il remercie la machine, puis la condamne pour les crimes de son espèce.",
    to: '#perso-minos-prime',
    toLabel: 'FICHE MINOS PRIME',
  },
  {
    id: 'sisyphus',
    term: 'SISYPHUS',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      "Roi de Greed. Il transforme la couche en armée contre le Ciel ; Gabriel le décapite. Sa volonté devient Sisyphus Prime.",
    to: '#perso-sisyphus',
    toLabel: 'FICHE SISYPHUS',
  },
  {
    id: 'sisyphus-prime',
    term: 'SISYPHUS PRIME',
    category: 'ENFER',
    tag: 'FAIT',
    definition:
      'La volonté de Sisyphus, sortie seule du Flesh Panopticon en P-2. Le combat le plus dur du jeu, et le plus philosophique.',
    to: '#perso-sisyphus-prime',
    toLabel: 'FICHE SISYPHUS PRIME',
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
    to: '#perso-conseil',
    toLabel: 'FICHE CONSEIL',
  },
  {
    id: 'gabriel',
    term: 'GABRIEL',
    category: 'CIEL',
    tag: 'FAIT',
    definition:
      "Archange suprême et Juge de l'Enfer, vaincu deux fois par V1. Il massacre le Conseil, puis redescend en Enfer attendre la machine.",
    to: '#perso-gabriel',
    toLabel: 'FICHE GABRIEL',
  },
  {
    id: 'lumiere-sacree',
    term: 'LUMIÈRE SACRÉE',
    category: 'CIEL',
    tag: 'FAIT',
    definition:
      "Ce qui maintient les anges en vie. Le Conseil en prive Gabriel après sa première défaite et ne lui laisse que vingt-quatre heures.",
    to: '#perso-gabriel',
    toLabel: 'FICHE GABRIEL',
  },
  {
    id: 'juge-de-lenfer',
    term: 'JUGE DE L’ENFER',
    category: 'CIEL',
    tag: 'FAIT',
    definition:
      "Titre hérité par Gabriel après avoir tué Minos et décapité Sisyphus. Minos l'avait porté avant lui.",
    to: '#perso-gabriel',
    toLabel: 'FICHE GABRIEL',
  },
  {
    id: 'cinquieme-archange',
    term: 'CINQUIÈME ARCHANGE',
    category: 'CIEL',
    tag: 'FAIT',
    definition: "Sur le tableau des archanges, une place est vide : le cinquième a été arraché. Le jeu ne donne pas son nom.",
    to: '#enfer',
    toLabel: 'COUCHE VIII',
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
    definition:
      "Le niveau secret de Fraud, annoncé mais pas encore sorti. En novembre 2026, une avant-première officielle (« Employee of the Month ») montre des bureaux et l'embauche d'une machine ; en jeu, le code 142412 tapé dans l'ascenseur de 8-2 mène à une porte en construction.",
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
      "La campagne originale du simulateur relié à ce guide (chapitre 4, niveaux 4-01 à 4-10). Elle n'appartient pas au canon d'ULTRAKILL.",
    to: '#simulateur',
    toLabel: 'LE SIMULATEUR',
  },
  {
    id: 'simulateur',
    term: 'SIMULATEUR (LE)',
    category: 'MÉTA',
    tag: 'FAIT',
    definition: `Le jeu maison du site : un FPS original en ${CHAPTERS.length} chapitres et ${LEVEL_COUNT} niveaux (dont Le Panthéon, chapitre post-game, et La Machine-Monde, chapitre final), avec ses boss, ses élites, ses crânes d'or, son Nouveau Jeu +, son Boss Rush et son Défi du jour. Il cite ULTRAKILL sans compléter son canon.`,
    to: '#simulateur',
    toLabel: 'LE SIMULATEUR',
  },
  {
    id: 'par-ou-commencer',
    term: 'PAR OÙ COMMENCER',
    category: 'MÉTA',
    tag: 'FAIT',
    definition:
      "Trois parcours de lecture pour entrer dans le guide — découvrir le jeu, comprendre l'histoire, creuser le lore — et la légende des étiquettes de preuve.",
    to: '#debuter',
    toLabel: 'PAR OÙ COMMENCER',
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

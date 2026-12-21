import type { Dossier } from './types';

export const dossiers: Dossier[] = [
  {
    id: 'sang',
    title: 'LE SANG COMME CARBURANT',
    subtitle: "La seule économie qui reste quand tout le reste s'est arrêté.",
    tag: 'INTERPRÉTATION',
    lead: "Le sang n'est pas un thème décoratif. C'est le carburant des machines, la monnaie du Terminal et le seul soin de V1. Toute la descente tient sur cette conversion.",
    body: [
      "Les machines de la Final War brûlaient du sang. Après la Nouvelle Paix, elles n'ont plus de maîtres ni de mission, mais toujours soif. L'Enfer n'est pas seulement un lieu à punir : c'est un réservoir. Les machines y descendent en masse, et V1 entre par la Bouche de l'Enfer comme on entre dans une mine.",
      "Le corps de V1 obéit à la même logique. Son blindage absorbe le sang au contact : tuer le soigne, s'éloigner le condamne. Le jeu transforme ainsi la prudence en gestion de ressource. Rester au contact n'est pas une préférence de style, c'est une condition de survie.",
      "L'Enfer, lui, ne consomme pas les âmes : il les reforme en husks et les remet en jeu. Le sang circule donc dans les deux sens — des vivants vers les machines, des âmes vers les husks. C'est cette boucle qui donne au monde son horreur ordinaire : personne ne perd vraiment, tout le monde paye.",
    ],
    facts: [
      'V1 se répare au contact du sang : le soin vient du combat, pas d’un objet.',
      'Le Terminal échange les âmes (Soul Orbs) contre des variantes d’armes.',
      'Les husks sont des âmes humaines reformées par l’Enfer.',
    ],
    open:
      "La cause exacte de l'extinction humaine n'est jamais donnée. Tout ce que le jeu confirme, c'est l'afflux massif d'âmes en Enfer.",
    links: [
      { to: '#personnages', label: 'FICHES : V1, V2, L’ENFER' },
      { to: '#arsenal', label: 'ARSENAL' },
      { to: '#secrets', label: 'SECRETS' },
    ],
  },
  {
    id: 'guerre',
    title: 'LA FINAL WAR ET LA LONGUE NUIT',
    subtitle: 'Deux cents ans de guerre, puis un silence.',
    tag: 'FAIT',
    lead: "La Final War n'est pas un décor d'arrière-plan : c'est l'usine qui a fabriqué les machines, le carburant et la solitude de V1.",
    body: [
      "La guerre commence dans les tranchées et devient une course à l'armement. Les Guttermen, premières machines à sang, mettent fin aux tranchées. Les Guttertanks sont construits pour les détruire. Les Earthmovers viennent ensuite, assez hauts pour marcher sur les villes. Chaque machine répond à la précédente ; aucune ne prévoit comment s'arrêter.",
      "La suie et les cendres provoquent la Longue Nuit. Sans soleil, les Earthmovers s'éteignent. La guerre s'arrête faute de carburant et de lumière. Vient alors la Nouvelle Paix.",
      "Puis l'humanité se tait. Les âmes arrivent toutes ensemble en Enfer, assez nombreuses pour changer le courant de l'océan de Wrath. Les machines restantes n'ont plus de maîtres, plus de mission, plus de carburant. V1 est le seul modèle de sa série à avoir été construit : la paix est arrivée avant sa production de série.",
    ],
    facts: [
      'Les Guttermen mettent fin aux tranchées ; les Guttertanks sont construits pour les détruire ; les Earthmovers viennent après.',
      'La Longue Nuit, faite de suie et de cendres, éteint les Earthmovers et met fin aux combats.',
      'Tous les Earthmovers étaient morts avant l’invasion de l’Enfer.',
    ],
    open:
      "Ni la date ni la cause de l'extinction humaine ne sont expliquées. Les théories de fans restent des théories.",
    links: [
      { to: '#chronologie', label: 'CHRONOLOGIE' },
      { to: '#enfer', label: 'COUCHES DE L’ENFER' },
      { to: '#personnages', label: 'FICHES : V1, HUMANITÉ' },
    ],
  },
  {
    id: 'ciel',
    title: 'LE CIEL SANS DIEU',
    subtitle: "Quand la parole de Dieu devient une administration.",
    tag: 'FAIT',
    spoiler: true,
    lead: "Le drame du Ciel n'est pas une guerre sainte. C'est une crise d'autorité : un trône vide, un conseil qui parle à sa place, et un ange qui finit par vérifier ce qu'on lui a fait croire.",
    body: [
      "Dieu disparaît pendant la Final War, sans explication. Les anges rappellent leurs forces et abandonnent l'Enfer. Un Conseil s'installe et gouverne au nom d'une volonté qu'il ne reçoit plus. Chaque interprétation se durcit : la punition redevient la règle, et ceux qui l'adoucissent deviennent des ennemis.",
      "Gabriel est l'instrument parfait de ce système : loyal, aimé, obéissant. Il tue Minos qui demandait à négocier, décapite Sisyphus devant son armée, et accepte le titre de Juge de l'Enfer. Quand V1 le bat dans Gluttony, le Conseil préfère l'accuser de trahison plutôt que d'admettre qu'une machine a vaincu un ange.",
      "La seconde défaite de Gabriel, dans Heresy, brise autre chose que sa carrière : elle brise la confiance. Le Conseil l'a accusé de trahison et lui a repris la Lumière Sacrée ; battu par la même machine une deuxième fois, Gabriel comprend que le Conseil a menti. Il rentre au Ciel, massacre les conseillers et redescend en Enfer attendre V1. Le Ciel est libre, et en chaos.",
    ],
    facts: [
      'Dieu disparaît pendant la Final War ; le Conseil gouverne ensuite en son nom.',
      'Gabriel tue Minos, décapite Sisyphus, puis extermine le Conseil.',
      'Après sa seconde défaite, Gabriel redescend en Enfer attendre V1.',
    ],
    open:
      "Ce que devient le Ciel après le massacre n'est pas raconté. La disparition de Dieu n'est pas expliquée.",
    links: [
      { to: '#personnages', label: 'FICHES : GABRIEL, LE CONSEIL' },
      { to: '#chronologie', label: 'CHRONOLOGIE' },
      { to: '#enfer', label: 'COUCHES DE L’ENFER' },
    ],
  },
  {
    id: 'rois',
    title: 'DEUX ROIS, DEUX RÉPONSES',
    subtitle: 'Minos construit. Sisyphus arme. Le Ciel répond de la même façon.',
    tag: 'FAIT',
    spoiler: true,
    lead: "Minos et Sisyphus ont profité du même vide : le départ des anges. Leurs réponses sont opposées, leur fin est identique. Ce que l'Enfer fait de leurs volontés, en revanche, change tout.",
    body: [
      "Minos croyait que l'amour ne méritait pas une punition éternelle. Il rassemble les âmes de Lust et transforme une lande en ville, avec des routes, des infrastructures et des tentatives de sauvetage jusque dans Wrath. Son pouvoir est celui d'un bâtisseur : il rend l'Enfer habitable, ce qui est peut-être la pire provocation possible.",
      "Sisyphus, à Greed, choisit l'inverse. Il prend la couche par la force, entraîne les husks, tue les démons et prépare une insurrection contre le Ciel. Là où Minos construit une ville, Sisyphus construit une armée. Le Ciel envoie le même exécuteur : Gabriel.",
      "Les deux rois perdent leur corps, pas leur volonté. Minos devient le premier Prime Soul derrière le Flesh Prison ; Sisyphus sort seul du Flesh Panopticon. V1 les libère tous les deux, et doit les affronter. L'Enfer garde ainsi ses rois là où le Ciel croyait les avoir rangés : dans une prison de plus, puis dans un duel.",
    ],
    facts: [
      'Minos a transformé Lust en cité ; Sisyphus a transformé Greed en armée.',
      'Gabriel a tué Minos puis décapité Sisyphus.',
      'Leurs volontés sont devenues Minos Prime (P-1) et Sisyphus Prime (P-2).',
    ],
    open:
      "Le devenir de leurs royaumes après leur chute n'est pas détaillé. Le jeu s'arrête sur les Prime Souls.",
    links: [
      { to: '#personnages', label: 'FICHES : MINOS, SISYPHE' },
      { to: '#enfer', label: 'COUCHES : LUST, GREED' },
      { to: '#chronologie', label: 'CHRONOLOGIE' },
    ],
  },
  {
    id: 'scene',
    title: "L'ENFER COMME SCÈNE",
    subtitle: 'Un décor qui regarde, se souvient et s’amuse.',
    tag: 'INTERPRÉTATION',
    lead: "L'Enfer ne se contente pas de punir. Il met en scène. Ses couches sont des genres : une cathédrale, un océan, un désert, un parc d'attractions. Et il arrive qu'il imite le Ciel.",
    body: [
      "Les employés du projet d'exploration l'ont consigné avant V1 : des portes se verrouillent seules, des machines disparaissent, des créatures apparaissent dans des salles fermées. Limbo pousse l'imitation jusqu'au ciel bleu qui ne bouge pas. L'Enfer ne se cache pas d'être un décor ; il choisit le décor qui fera le plus mal.",
      "Cette théâtralité déborde dans la forme même du jeu. Les niveaux portent des noms de chansons, les terminaux commentent avec un humour sec, et les messages de style jugent la performance du joueur. L'Enfer n'est pas seulement le lieu de l'action : il est aussi son narrateur et son public.",
      "V1 ne parle jamais. C'est peut-être ce qui rend le face-à-face si net : un visiteur muet, une machine qui ne discute pas, contre un lieu qui parle sans arrêt. Le seul moment où l'Enfer semble pris de court, c'est quand une volonté refuse son rôle — Minos, Sisyphus, ou Gabriel qui finit par sortir du scénario.",
    ],
    facts: [
      'Dans Limbo, l’Enfer imite un ciel bleu qui ne bouge pas.',
      'Les noms de niveaux sont des titres de chansons : un clin d’œil, pas une clé du lore.',
      'Les terminaux et les messages de style commentent l’action du joueur.',
    ],
    open:
      "La nature exacte de l'Enfer n'est pas expliquée : organisme, mécanisme, volonté, ou les trois. Le jeu ne tranche pas.",
    links: [
      { to: '#enfer', label: 'COUCHES DE L’ENFER' },
      { to: '#style', label: 'SYSTÈME DE STYLE' },
      { to: '#secrets', label: 'SECRETS' },
    ],
  },
  {
    id: 'terminal',
    title: 'CE QUE LE TERMINAL NE DIT PAS',
    subtitle: "Un guide honnête sépare ce qu'il sait de ce qu'il croit.",
    tag: 'INTERPRÉTATION',
    lead: "Tout ce que le jeu raconte passe par des terminaux anonymes, des archives sans auteur et des notes trouvées en Enfer. Leur origine n'est pas expliquée, et aucune de ces sources n'est omnisciente. Lire ULTRAKILL, c'est aussi lire les trous.",
    body: [
      "Les faits solides sont plus rares qu'ils n'en ont l'air : une couche, un boss, une date relative, une phrase de terminal. Le jeu est généreux en détails et avare en explications. Qui a construit les terminaux ? Pourquoi Dieu a-t-il disparu ? Comment l'humanité s'est-elle éteinte ? Aucune réponse n'est donnée.",
      "Le reste est interprétation. Que l'Enfer soit vivant, que le Conseil ait usurpé le nom de Dieu, que Gabriel revienne en Enfer moins pour tuer V1 que pour trouver une fin : ce sont des lectures appuyées sur des indices, pas des certitudes publiées par le jeu. Les théories de fans sur Treachery ou sur la vraie forme du niveau 8-S vont encore plus loin, et doivent être lues comme telles.",
      "Ce guide choisit de nommer les niveaux de preuve : FAIT, INTERPRÉTATION, THÉORIE, À VENIR. Ce n'est pas une précaution juridique. C'est la condition pour continuer à lire un récit inachevé sans le refermer trop tôt.",
    ],
    facts: [
      'Le jeu ne donne pas la cause de l’extinction humaine.',
      'La couche IX (Treachery) et le niveau 8-S ne sont pas sortis.',
      'Un fait, une interprétation et une théorie n’ont pas le même poids de preuve.',
    ],
    open: 'Beaucoup. C’est le sujet du dossier.',
    links: [
      { to: '#secrets', label: 'SECRETS ET THÉORIES' },
      { to: '#chronologie', label: 'CHRONOLOGIE' },
      { to: '#enfer', label: 'COUCHES VIII & IX' },
    ],
  },
];

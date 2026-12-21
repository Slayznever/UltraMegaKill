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
      { to: '#perso-v1', label: 'FICHE : V1' },
      { to: '#perso-v2', label: 'FICHE : V2' },
      { to: '#perso-enfer', label: 'FICHE : L’ENFER' },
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
      { to: '#perso-v1', label: 'FICHE : V1' },
      { to: '#perso-humanite', label: 'FICHE : HUMANITÉ' },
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
      { to: '#perso-gabriel', label: 'FICHE : GABRIEL' },
      { to: '#perso-conseil', label: 'FICHE : LE CONSEIL' },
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
      { to: '#perso-minos', label: 'FICHE : MINOS' },
      { to: '#perso-sisyphus', label: 'FICHE : SISYPHUS' },
      { to: '#perso-minos-prime', label: 'FICHE : MINOS PRIME' },
      { to: '#perso-sisyphus-prime', label: 'FICHE : SISYPHUS PRIME' },
      { to: '#enfer', label: 'COUCHES : LUST, GREED' },
      { to: '#chronologie', label: 'CHRONOLOGIE' },
    ],
  },
  {
    id: 'violence',
    title: 'LA GUERRE EXPOSÉE',
    subtitle: 'La couche VII rejoue la Final War comme une relique, puis comme une épreuve.',
    tag: 'INTERPRÉTATION',
    lead: "Violence ne raconte pas la Final War : elle la remet en scène. Tranchées, barbelés, cratères, et au bout du chemin, une machine qui n'aurait jamais dû marcher encore.",
    body: [
      "La couche VII est un décor de guerre : tranchées, barbelés, cratères, forêt de suicides, rivière de sang bouillant, désert gris sous un ciel cramoisi. Quatre niveaux, de 7-1: GARDEN OF FORKING PATHS à 7-4: ...LIKE ANTENNAS TO HEAVEN, et un boss final, le 1000-THR « Earthmover ». On y croise des Soldats, des Sentries, des Mannequins, des Idoles, et jusqu'aux Guttermen et Guttertanks de la Final War.",
      "L'anomalie est au bout : tous les Earthmovers étaient morts avant l'invasion de l'Enfer, éteints par la Longue Nuit. Celui de 7-4 marche encore. Il n'est pas là pour garder une porte : il est là comme une citation. À l'intérieur, du sang bouillant ; dans 7-2, un poème laissé par un Gutterman. L'Enfer n'a pas seulement copié la guerre, il en a conservé des pièces.",
      "Lu comme une lecture, Violence est le miroir de V1 : une machine conçue pour une guerre terminée avant sa production traverse une guerre qui n'en finit pas. Les âmes y rejouent leur violence ; la machine, elle, y retrouve son ancienne fonction. Que l'Enfer l'ait voulu ou non, c'est le seul endroit du jeu où V1 semble rentrer chez lui.",
    ],
    facts: [
      'Couche VII : quatre niveaux, de 7-1 à 7-4, et un boss final, le 1000-THR « Earthmover ».',
      'Tous les Earthmovers étaient morts avant l’invasion de l’Enfer ; celui de 7-4 marche encore.',
      'Un poème laissé par un Gutterman est caché dans 7-2.',
      'Les Idoles protègent un ennemi de tous les dégâts tant que leur lien tient : il faut les détruire d’abord.',
    ],
    open:
      "Le jeu n'explique ni comment un Earthmover mort est arrivé en Enfer, ni pourquoi il s'y est remis à marcher. Sa présence est une anomalie, pas une réponse.",
    links: [
      { to: '#enfer', label: 'COUCHE VII — VIOLENCE' },
      { to: '#boss-earthmover', label: 'FICHE BOSS : EARTHMOVER' },
      { to: '#perso-v1', label: 'FICHE : V1' },
      { to: '#chronologie', label: 'CHRONOLOGIE' },
      { to: '#bestiaire', label: 'BESTIAIRE' },
    ],
  },
  {
    id: 'fraud',
    title: 'LE MIROIR DES MENSONGES',
    subtitle: "Fraud ne cache pas la vérité : elle la dédouble jusqu'à ce qu'on ne sache plus laquelle croire.",
    tag: 'INTERPRÉTATION',
    lead: "La couche VIII est une salle de trompe-l'œil. Hôtel aux pièces qui changent, ville déformée, miroirs, portails, gravité qui bascule : tout y est vrai et faux à la fois.",
    body: [
      "Sortie en 2026, Fraud compte quatre niveaux : 8-1: HURTBREAK WONDERLAND, 8-2: THROUGH THE MIRROR, 8-3: DISINTEGRATION LOOP et 8-4: FINAL FLIGHT. Le décor ment sur lui-même : un hôtel de style années 1950 dont les pièces changent, puis une ville de la Nouvelle Paix déformée en cylindre ; plus loin, des bureaux, des entrepôts, des couloirs de miroirs, des portails et des gravités qui basculent. Les distances mentent ; les visages aussi.",
      "Deux gardiens tiennent la couche. En 8-2, Mirror Reaper, husk suprême fait de plusieurs corps fondus, agite une marionnette à l'effigie de V1, puis attaque à la faux, avec des mains spectrales et des orbes acides ; en seconde phase, il devient invisible et seul son reflet dans les miroirs trahit sa position. En 8-4, Geryon, démon suprême aperçu d'abord dans le ciel de 8-1, combat en chute libre : trois constructions de pierre en forme de corps humains recouvrent sa tête, l'une tient un arc géant, et après cinq attaques (six en seconde phase), son corps surchauffe et devient vulnérable quelques instants.",
      "Fraud pose une question de méthode autant que de lore. La statue « GOD » de 8-1 montre un géant et une Terre minuscule ; le cinquième archange a été arraché du tableau des archanges ; le cercle carré et les trois principes alchimiques apparaissent en 8-3. Des indices, pas des réponses. Le Terminal lui-même s'en méfie : à l'idée que Geryon chasse pour libérer les pécheurs de leur souffrance, il accole la mention « théorie marginale ». Ici, le mensonge n'est pas l'absence de vérité : c'est sa multiplication.",
    ],
    facts: [
      'Couche VIII, sortie en 2026 : quatre niveaux (8-1 à 8-4). Le niveau secret 8-S est annoncé et montré en avant-première en novembre 2026, mais il n’est pas encore sorti.',
      'Boss : Mirror Reaper en 8-2 ; Geryon en 8-4, aperçu d’abord dans le ciel de 8-1.',
      'En seconde phase, Mirror Reaper devient invisible et ne se voit plus que dans les reflets des miroirs.',
      'Après cinq attaques (six en seconde phase), Geryon surchauffe et devient vulnérable quelques instants.',
      'La statue « GOD » de 8-1 montre un géant et une Terre minuscule ; le cinquième archange manque au tableau des archanges.',
    ],
    open:
      "8-S et Treachery ne sont pas sortis. 8-S a été montré en avant-première en novembre 2026 (« Employee of the Month » : des bureaux, une embauche) et son accès, encore en construction, existe dans 8-2 (code 142412) ; son contenu reste inconnu. Le rôle de Geryon — gardien, chasseur ou passeur — n'est pas tranché : le Terminal lui-même classe cette lecture parmi les théories marginales.",
    links: [
      { to: '#boss-mirror-reaper', label: 'FICHE BOSS : MIRROR REAPER' },
      { to: '#boss-geryon', label: 'FICHE BOSS : GERYON' },
      { to: '#enfer', label: 'COUCHE VIII — FRAUD' },
      { to: '#perso-v1', label: 'FICHE : V1' },
      { to: '#secrets', label: 'SECRETS' },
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
      { to: '#perso-enfer', label: 'FICHE : L’ENFER' },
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
      { to: '#perso-enfer', label: 'FICHE : L’ENFER' },
    ],
  },
];

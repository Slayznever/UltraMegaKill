// Notes de lecture du guide pour l'arsenal du jeu. Les noms, modes, temps et valeurs
// viennent de src/data/gameArsenal.ts (import direct du catalogue pur de game-src),
// pas de ce fichier : les textes ci-dessous ne répètent aucun chiffre du jeu.

export interface GameFamilyNote {
  /** Touches et gestes réels qui commandent la famille. */
  keys: string;
  /** Phrase d'ambiance affichée sous le nom de la famille. */
  tagline: string;
  /** Requête envoyée à la recherche globale du guide. */
  search: string;
  /** Description des modèles 3D distincts d'une famille, quand le jeu en a plusieurs (weaponModels.ts). */
  models?: string[];
}

export interface GameModeNote {
  /** À quoi sert ce mode dans une run. */
  role: string;
  /** Comment le jouer, concrètement, avec les gestes utiles. */
  how: string;
}

export const familyNotes: Record<string, GameFamilyNote> = {
  revolver: {
    keys: 'TOUCHE 1 · RAPPUYER OU R : MODE SUIVANT',
    tagline: "Le revolver est l’arme de base : précision, cadence régulière et un tir alternatif qui change tout.",
    search: 'revolver',
  },
  shotgun: {
    keys: 'TOUCHE 2 · RAPPUYER OU R : MODE SUIVANT',
    tagline: "Le shotgun est une arme de contact : chaque canon transforme la distance en avantage ou en punition.",
    search: 'shotgun',
  },
  nailgun: {
    keys: 'TOUCHE 3 · RAPPUYER OU R : MODE SUIVANT',
    tagline: "Le nailgun noie la cible sous les clous ; sa jauge de chaleur et ses tirs alternatifs en font une arme de contrôle.",
    search: 'nailgun',
  },
  railcannon: {
    keys: 'TOUCHE 4 · RAPPUYER OU R : MODE SUIVANT',
    tagline: "La railcannon tire une fois, puis se recharge lentement : chaque décharge doit compter.",
    search: 'railcannon',
  },
  rocket: {
    keys: 'TOUCHE 5 · RAPPUYER OU R : MODE SUIVANT',
    tagline: "Le lance-roquettes gère les groupes, propulse V1 et laisse des zones dangereuses derrière lui.",
    search: 'rocket launcher',
  },
  copper: {
    keys: 'TOUCHE 6 · RAPPUYER OU R : MODE SUIVANT',
    tagline:
      "Le LANCE-CUIVRE est l’arme de cuivre du chapitre 7 : trois modes pour trois gestes — un fer sec, une coulée qui perce, une marée qui brûle le sol. Débloqué dans la salle cachée du 7-01, il reste verrouillé en campagne tant que tu ne l’as pas ramassé ; en Arène, Survie, FAILLE, Boss Rush, défi du jour et coop, il est offert d’office.",
    search: 'lance-cuivre',
    models: [
      'FER CHAUD — canon fin et long, frein de bouche à deux fentes et guidon de cuivre.',
      'COULÉE — canon lourd, cinq grosses bobines de cuivre et chambre incandescente qui enfle avec la charge.',
      'MARÉE DE FONTE — mortier court et large, gueule évasée et marmite de cuivre fondu sur le flanc.',
    ],
  },
  arc: {
    keys: 'TOUCHE 0 · RAPPUYER OU R : MODE SUIVANT',
    tagline: "L’ARC envoie la foudre sans munitions : courte portée en chaîne avec TESLA, longue portée avec ORAGE.",
    search: 'arc tesla orage',
  },
  arms: {
    keys: 'TOUCHE B · 7 FEEDBACKER · 8 KNUCKLEBLASTER · 9 WHIPLASH · X : BRAS SUIVANT',
    tagline: "Trois bras : un pour survivre, un pour frapper fort, un pour se déplacer.",
    search: 'bras',
  },
};

export const modeNotes: Record<string, GameModeNote> = {
  // ------------------------------------------------------------- REVOLVER
  'revolver-piercer': {
    role: "Le couteau suisse du revolver : un tir précis pour les têtes et un faisceau qui traverse toute une file d’ennemis.",
    how: "Vise la tête au tir normal et garde le faisceau pour les ennemis alignés ou les longs couloirs : sa cadence plus lente demande de choisir son moment.",
  },
  'revolver-marksman': {
    role: "La pièce transforme un tir en ricochet guidé vers la tête de l’ennemi le plus proche : parfait pour les cibles à couvert.",
    how: "Lance la pièce, puis tire dedans (ou sur un ennemi) : chaque ricochet monte la chaîne et frappe plus fort tant que tu enchaînes sans laisser retomber la fenêtre. La pièce finit par disparaître.",
  },
  'revolver-sharpshooter': {
    role: "Le carreau alternatif rebondit sur les murs et poursuit les têtes : idéal dans les pièces fermées et les escaliers.",
    how: "Tire le carreau dans un angle pour qu’il rebondisse et corrige sa trajectoire vers les têtes ; il explose au dernier rebond. Le tir direct reste un hitscan précis.",
  },
  'revolver-slab': {
    role: "Le revolver lourd : il frappe fort, perfore les lignes et son recul peut te propulser.",
    how: "Tire vers le sol ou un mur pour enchaîner un recul-jump ; le faisceau alternatif reste disponible pour les files d’ennemis.",
  },
  // -------------------------------------------------------------- SHOTGUN
  'shotgun-core-eject': {
    role: "La gerbe classique au contact, et un noyau-grenade à faire exploser à distance sur un groupe.",
    how: "Tire le noyau, puis tire dessus en l’air : l’explosion touche tout ce qui est proche. Garde la gerbe pour les husks au contact.",
  },
  'shotgun-pump-charge': {
    role: "Chaque coup de pompe renforce la gerbe suivante ; le cran maximal explose dans ta main mais te propulse.",
    how: "Pompe avant une cible coriace pour renforcer la gerbe ; garde le cran maximal pour sauter en encaissant l’explosion dans ta main.",
  },
  'shotgun-sawed-on': {
    role: "La scie circulaire se colle à la cible et la découpe pendant que tu changes d’arme.",
    how: "Lance la scie sur un gros ennemi et laisse-la découper ; garde la gerbe pour les husks.",
  },
  'shotgun-jackhammer': {
    role: "La gerbe la plus lourde de la famille et un laser continu à longue portée.",
    how: "Maintiens le tir alternatif pour le laser sur une cible fixe ou un boss, puis termine à la gerbe.",
  },
  // -------------------------------------------------------------- NAILGUN
  'nailgun-attractor': {
    role: "L’aimant attire et broie les ennemis : c’est une arme de contrôle avant d’être une arme de dégâts.",
    how: "Tire l’aimant au milieu d’un groupe pour tout attirer vers un point, puis arrose de clous : chaque clou fait monter la chaleur.",
  },
  'nailgun-overheat': {
    role: "La cadence grimpe avec la chaleur jusqu’à la surchauffe, qui bloque l’arme.",
    how: "Laisse la jauge chauffer pour tirer plus vite, mais arrête avant la surchauffe ; alterne avec le tir simple pour laisser refroidir.",
  },
  'nailgun-jumpstart': {
    role: "Un câble électrique qui saute sur les ennemis proches et s’affaiblit à chaque saut.",
    how: "Vise le premier ennemi d’une meute : le câble saute de cible en cible et perd de la puissance à chaque saut.",
  },
  'nailgun-sawblade': {
    role: "Des scies rebondissantes qui restent actives et découpent tout ce qu’elles touchent.",
    how: "Tire dans une pièce fermée ou sur un boss pour que les scies rebondissent et se collent ; alterne tir principal et alternatif.",
  },
  // ----------------------------------------------------------- RAILCANNON
  'railcannon-electric': {
    role: "Le tir d’exécution : un rayon traversant qui touche plusieurs cibles alignées, pour les boss et les gros husks.",
    how: "Attends la recharge complète, aligne les têtes ou les ennemis, et garde-le pour les grosses cibles. Le tir alternatif ne fait rien tant que l’arme n’est pas prête.",
  },
  'railcannon-screwdriver': {
    role: "La variante de soutien : un tir traversant qui blesse les ennemis et te soigne à chaque cible touchée.",
    how: "Vise une ligne d’ennemis quand tu es blessé : chaque cible traversée te soigne. Même portée et même recharge que l’ELECTRIC.",
  },
  'railcannon-malicious': {
    role: "Un obus guidé qui explose en cercle : la variante qui pardonne les tirs imprécis.",
    how: "Tire vers un groupe : l’obus cherche sa cible tout seul et explose en cercle. Recule ou saute pour éviter ton propre souffle.",
  },
  // ------------------------------------------------------- ROCKET LAUNCHER
  'rocket-freezeframe': {
    role: "Fige une roquette en l’air pour en faire un piège ou une cible fixe.",
    how: "Tire une roquette, fige-la avec l’alternatif, puis rappuie pour la relâcher : elle tombe à la verticale avant d’exploser. Sers-t’en comme piège ou comme cible fixe.",
  },
  'rocket-s-r-s-cannonball': {
    role: "Un boulet qui rebondit ; un coup de poing au corps à corps le change en boule de feu.",
    how: "Tire le boulet et laisse-le rebondir, puis frappe-le au passage avec F : il devient une boule de feu qui touche large.",
  },
  'rocket-firestarter': {
    role: "La roquette enflamme le sol à l’impact et laisse une zone qui brûle.",
    how: "Tire au sol devant un groupe ou dans un couloir : la zone laissée au sol brûle un moment, et elle ne touche que les ennemis.",
  },
  // ------------------------------------------------------------------ ARC
  'arc-tesla': {
    role: "L’éclair court qui saute sur les ennemis proches ; la nova punit ceux qui collent.",
    how: "Vise une meute à portée courte : l’éclair saute aux voisins et s’affaiblit à chaque saut. Si on te referme dessus, la nova repousse tout autour de toi.",
  },
  'arc-orage': {
    role: "La foudre longue portée, et un orage ramifié pour les groupes.",
    how: "Abats les cibles isolées avec l’éclair principal, puis tire l’alternatif au centre d’un groupe pour un orage qui saute de cible en cible.",
  },
  // ----------------------------------------------------------- LANCE-CUIVRE
  'copper-fer-chaud': {
    role: "Le tir simple du LANCE-CUIVRE : un fer de cuivre chauffé, sec et précis, qui pousse au recul.",
    how: "Clic gauche pour un fer, ou alt pour un DOUBLE FER en éventail sur un groupe proche. C’est le mode à économiser : la réserve de six fers remonte d’un fer toutes les 1,1 s, même arme rangée.",
  },
  'copper-coulee': {
    role: "Le tir chargé qui perce : un fer surchauffé qui traverse jusqu’à cinq ennemis alignés, avec un recul violent.",
    how: "Maintiens le clic gauche pour chauffer le canon (charge pleine en 0,85 s), puis relâche pour la coulée : elle perce la file et pousse V1 vers l’arrière. Relâchée trop tôt, elle frappe moins fort ; le FER FROID alternatif dépanne sans charger.",
  },
  'copper-maree': {
    role: "Le mode de zone : un glob de cuivre fondu qui éclate à l’impact et laisse une flaque brûlante au sol.",
    how: "Tire en cloche sur un groupe ou une porte d’apparition : l’explosion touche large, puis la flaque de cuivre fondu continue de blesser plusieurs secondes. Elle ne touche que les ennemis.",
  },
  // ----------------------------------------------------------------- BRAS
  'arms-feedbacker': {
    role: "Le bras par défaut : frappe vite, soigne au contact et pare les projectiles.",
    how: "Frappe au corps à corps pour récupérer des PV ; place F juste avant une attaque pour parer et renvoyer les projectiles.",
  },
  'arms-knuckleblaster': {
    role: "Le bras lourd : il frappe fort, repousse largement et ébrèche caisses, barils et grilles.",
    how: "Ouvre un groupe avec la poussée puis enchaîne au shotgun ; il ne soigne pas, porte plus loin que les autres bras et recharge lentement.",
  },
  'arms-whiplash': {
    role: "Le bras-grappin : attire un ennemi léger ou tire V1 vers un point d’accroche.",
    how: "Vise un ennemi ou une surface pour t’y tracter (touche E à tout moment) ; sinon le bras frappe, pousse et rend des PV.",
  },
};

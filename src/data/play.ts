import type { Move, Technique } from './types';

export const loopSteps = [
  {
    n: '01',
    title: 'TUER',
    text: "Chaque ennemi est une réserve. Pas de munitions à ramasser : le chargeur suffit, et la mort nourrit.",
  },
  {
    n: '02',
    title: 'BOIRE',
    text: "V1 absorbe le sang par son blindage. Pas de trousse de soin : tu dois rester au contact pour survivre.",
  },
  {
    n: '03',
    title: 'AVANCER',
    text: "L'Enfer ne se nettoie pas. Il se traverse. Descends, récupère, recommence jusqu'à ce que le sol manque.",
  },
];

export const moves: Move[] = [
  {
    id: 'dash',
    name: 'DASH',
    key: 'SHIFT',
    line: "Invincibilité brève. Le seul bouclier du jeu.",
    detail:
      "Consomme de l'endurance. Traverse les projectiles et la plupart des dégâts. Un dash mal placé coûte plus cher qu'une balle évitée.",
    path: 'M12 52 H150',
  },
  {
    id: 'double-jump',
    name: 'DOUBLE SAUT',
    key: 'ESPACE ×2',
    line: "Deux sauts. Pas un de plus.",
    detail:
      "Le second saut se déclenche en l'air. Il ne rend pas d'endurance et ne pardonne pas la panique : garde-le pour corriger une trajectoire.",
    path: 'M12 74 Q46 8 96 40 T160 16',
  },
  {
    id: 'wall-jump',
    name: 'SAUT MURAL',
    key: 'ESPACE / MUR',
    line: "Le mur est une marche. Rien d'autre.",
    detail:
      "Colle-toi à une paroi et saute pour rebondir. Enchaîné, il transforme un puits en escalier. Les murs de l'Enfer ne sont pas décoratifs.",
    path: 'M30 20 L30 70 L64 34 L64 76 L104 30 L104 64',
  },
  {
    id: 'slide',
    name: 'GLISSADE',
    key: 'CTRL',
    line: "Plus bas, plus vite, plus difficile à toucher.",
    detail:
      "La glissade conserve la vitesse, passe sous certains projectiles et recharge le dash. C'est la position de survie par défaut.",
    path: 'M12 58 H120 Q150 58 156 48',
  },
  {
    id: 'slam',
    name: 'GROUND SLAM',
    key: 'CTRL EN L’AIR',
    line: "Une chute qui explose. Et qui soigne.",
    detail:
      "Le slam frappe le sol et repousse les ennemis proches. Un slam réussi sur une cible groupée rend du sang et brise la pression.",
    path: 'M88 10 V70 M88 70 L70 52 M88 70 L106 52',
  },
  {
    id: 'whiplash',
    name: 'WHIPLASH',
    key: 'CLIC DROIT (BRAS)',
    line: "Le crochet ramène la cible, ou t'amène à elle.",
    detail:
      "Récupéré sur V2. Il attire un ennemi léger, ou tire V1 vers un point d'ancrage. C'est un outil de mobilité avant d'être une arme.",
    path: 'M14 26 Q80 84 150 32',
  },
];

export const techniques: Technique[] = [
  {
    id: 'rocket-jump',
    name: 'ROCKET JUMP',
    input: 'ROCKET + SAUT AU MOMENT DE L’EXPLOSION',
    difficulty: 2,
    tip: "Tire à tes pieds et saute juste avant l'impact. L'explosion te propulse sans te tuer.",
    detail:
      "Base de l'escalade verticale. Chaque roquette est une marche. Le timing se travaille à vide, dans une arène calme.",
  },
  {
    id: 'pump-jump',
    name: 'PUMP CHARGE JUMP',
    input: 'POMPER 2 FOIS + TIRER VERS LE SOL',
    difficulty: 3,
    tip: "Deux pompes, pas trois. Trois, c'est l'explosion qui te tue.",
    detail:
      "Le Pump Charge libère une charge explosive au tir. Utilisée au sol, elle envoie V1 très haut. Utilisée trop fort, elle envoie V1 au cimetière.",
  },
  {
    id: 'core-boost',
    name: 'CORE EJECT BOOST',
    input: 'TIR SECONDAIRE + TIRER DANS LE CŒUR',
    difficulty: 3,
    tip: "Un coup de revolver ou de pompe dans le cœur éjecté double la vitesse de l'explosion.",
    detail:
      "Le cœur du shotgun est un projectile explosiveur. Le frapper en vol crée une accélération brutale, utile pour traverser une arène ou lancer un combo.",
  },
  {
    id: 'ricoshot',
    name: 'COIN + RAILCANNON',
    input: 'LANCER UNE PIÈCE + TIRER',
    difficulty: 4,
    tip: "La pièce se tire au revolver. Le rayon du railcannon suit ensuite la pièce. Deux armes, une seule balle.",
    detail:
      "Le Ricoshot transforme la pièce en relais. Les dégâts grimpent avec le nombre de pièces traversées. C'est la signature technique du jeu.",
  },
  {
    id: 'parry',
    name: 'PARRY DE PROJECTILE',
    input: 'CLIC DROIT / COUP DE POING',
    difficulty: 3,
    tip: "Le timing est court. Un parry réussi soigne, recharge l'endurance et renvoie le projectile.",
    detail:
      "La manchette de V1 (Feedbacker) renvoie les projectiles. C'est la seule source de soin instantanée qui ne dépend ni d'une cible ni d'une arme.",
  },
  {
    id: 'dash-cancel',
    name: 'DASH CANCEL',
    input: 'DASH PUIS SLIDE OU TIR',
    difficulty: 2,
    tip: "Le dash s'annule dans une glissade, qui garde l'élan. Le sol est ton ami.",
    detail:
      "Annuler la fin d'un dash conserve la vitesse et rend le contrôle. Enchaîné avec le slide, il donne des trajectoires que les ennemis ne lisent pas.",
  },
  {
    id: 'slam-bounce',
    name: 'SLAM BOUNCE',
    input: 'SLAM SUR UN ENNEMI + SAUT',
    difficulty: 4,
    tip: "Un slam sur une tête te renvoie en l'air. Sur un cadavre, il ne fait rien. Vise le vivant.",
    detail:
      "Rebondir sur un ennemi relance le mouvement vertical sans consommer de saut. Les meilleurs joueurs traversent une arène sans jamais toucher le sol.",
  },
];

export const keybinds = [
  { keys: 'WASD', action: 'Se déplacer' },
  { keys: 'SOURIS', action: 'Viser' },
  { keys: 'CLIC G.', action: 'Tirer' },
  { keys: 'CLIC D.', action: 'Alt / coup de poing' },
  { keys: 'ESPACE', action: 'Sauter' },
  { keys: 'SHIFT', action: 'Dash' },
  { keys: 'CTRL', action: 'Glisser / slam' },
  { keys: 'R', action: 'Recharger' },
  { keys: '1–3', action: 'Changer d’arme' },
  { keys: 'ÉCHAP', action: 'Pause' },
];

// Données pures du système de style : rangs, seuils, règles, constante de jeu et
// liste complète des gains (game.ts + popups de weapons.ts).
// Aucune dépendance Three.js ni DOM : le jeu (StyleSystem, game.ts, weapons.ts)
// et le guide du site lisent tous ce même module au lieu de recopier les valeurs.

export const STYLE_NAMES = [
  'DESTRUCTIVE',
  'CHAOTIC',
  'BRUTAL',
  'ANARCHIC',
  'SUPREME',
  'SSADISTIC',
  'SSSHITSTORM',
  'ULTRAKILL',
] as const;

export const STYLE_THRESHOLDS = [200, 300, 400, 500, 700, 850, 1000, 1500];

/** Constantes exécutées par StyleSystem et game.ts (le guide les lit aussi). */
export const STYLE_RULE_DATA = {
  /** Plafond de points de style. */
  cap: 2200,
  /** Délai d'inactivité avant la décroissance (secondes). */
  decayDelay: 2.4,
  /** Décroissance par seconde au rang 0, puis + decayPerRank par rang. */
  decayBase: 26,
  decayPerRank: 34,
  /** Fenêtre du combo (secondes). */
  comboWindow: 4,
  /** Multiplicateur des points encaissés après un dégât. */
  damagePenalty: 0.72,
  /** Multiplicateur des points à la mort du joueur. */
  deathPenalty: 0.4,
  /** Au-dessus de ce seuil, add(0) rappelle le système pour relancer le délai d'inactivité. */
  highRankRelay: 1500,
  /** Frénésie de sang : durée (s) et multiplicateur de style sur les kills. */
  frenzyDuration: 12,
  frenzyMultiplier: 2,
  /** Intervalle (s) du gain de style dans une flaque de sang. */
  bloodPoolInterval: 1.1,
} as const;

export type StyleGainGroup = 'kill' | 'survie' | 'boss' | 'exploration' | 'arme';

export interface StyleGroupDef {
  id: StyleGainGroup;
  label: string;
  note: string;
}

export const STYLE_GROUPS: StyleGroupDef[] = [
  {
    id: 'kill',
    label: 'KILL ET BONUS DE KILL',
    note: 'Gain total du kill, doublé par la frénésie de sang (12 s, toutes les 52 à 68 s de jeu).',
  },
  {
    id: 'survie',
    label: 'SURVIE ET SANG',
    note: 'Soins, sang au sol et bonus de sang.',
  },
  {
    id: 'boss',
    label: 'BOSS, VAGUES ET ARÈNES',
    note: 'Récompenses de fin de combat et de progression.',
  },
  {
    id: 'exploration',
    label: 'EXPLORATION ET SECRETS',
    note: 'Crânes, énigmes et fin de niveau.',
  },
  {
    id: 'arme',
    label: 'ARMES, PARRY ET BRAS',
    note: 'Popups de weapons.ts : chaque montant affiché ajoute désormais ces points à la jauge via StyleSystem.add(). RICOCHET vaut 20 × chaîne de pièces et EXPLOSION MULTIPLE 30 × impacts.',
  },
];

/** Montants exacts en points de style (source unique pour le jeu et le guide). */
export const STYLE_GAIN = {
  kill: 30,
  headshot: 20,
  airshot: 20,
  slideshot: 20,
  dashshot: 20,
  reflect: 40,
  environment: 30,
  multikill: 40,
  elite: 60,
  bloodFuel: 10,
  clutch: 25,
  heal: 10,
  bloodPool: 6,
  bossEnrage: 40,
  bossSpecial: 25,
  bossLevel: 300,
  bossRush: 250,
  bossRift: 300,
  bossArena: 250,
  survivalWave: 80,
  arenaCleared: 60,
  secret: 80,
  goldenSkull: 90,
  goldenHunter: 120,
  goldenSeal: 15,
  goldenUnlock: 30,
  puzzle: 120,
  levelComplete: 200,
  ricochet: 20,
  pumpJump: 15,
  arcChain: 25,
  magnet: 15,
  multiExplosion: 30,
  parry: 45,
  knuckleblaster: 15,
  fireball: 40,
} as const;

export interface StyleGainDef {
  id: string;
  label: string;
  /** Montant de base en points. */
  points: number;
  /** Texte affiché par le popup / la ligne de gain (ex. « +20 × chaîne »). */
  amountText: string;
  detail: string;
  group: StyleGainGroup;
  /** Fichier qui appelle StyleSystem.add() pour ce gain. */
  source: 'game.ts' | 'weapons.ts';
}

/** Tous les gains réels de style, dans l'ordre d'affichage du guide. */
export const STYLE_GAINS: StyleGainDef[] = [
  { id: 'kill', label: 'KILL', points: STYLE_GAIN.kill, amountText: '+30', group: 'kill', source: 'game.ts', detail: 'Chaque ennemi tué (base avant bonus).' },
  { id: 'headshot', label: 'TIR À LA TÊTE', points: STYLE_GAIN.headshot, amountText: '+20', group: 'kill', source: 'game.ts', detail: 'Kill avec un tir à la tête.' },
  { id: 'airshot', label: 'AIRSHOT', points: STYLE_GAIN.airshot, amountText: '+20', group: 'kill', source: 'game.ts', detail: 'Kill pendant que le joueur est en l’air.' },
  { id: 'slideshot', label: 'SLIDESHOT', points: STYLE_GAIN.slideshot, amountText: '+20', group: 'kill', source: 'game.ts', detail: 'Kill pendant une glissade.' },
  { id: 'dashshot', label: 'DASHSHOT', points: STYLE_GAIN.dashshot, amountText: '+20', group: 'kill', source: 'game.ts', detail: 'Kill moins de 0,9 s après un dash.' },
  { id: 'reflect', label: 'REFLECT', points: STYLE_GAIN.reflect, amountText: '+40', group: 'kill', source: 'game.ts', detail: 'Kill par renvoi de projectile.' },
  { id: 'environment', label: 'ENVIRONNEMENT', points: STYLE_GAIN.environment, amountText: '+30', group: 'kill', source: 'game.ts', detail: 'Kill par l’environnement.' },
  { id: 'multikill', label: 'MULTIKILL', points: STYLE_GAIN.multikill, amountText: '+40', group: 'kill', source: 'game.ts', detail: '2e kill et suivants à moins de 0,6 s d’intervalle.' },
  { id: 'elite', label: 'ÉLITE', points: STYLE_GAIN.elite, amountText: '+60', group: 'kill', source: 'game.ts', detail: 'Kill d’un ennemi élite.' },
  { id: 'blood-fuel', label: 'BLOOD FUEL', points: STYLE_GAIN.bloodFuel, amountText: '+10', group: 'survie', source: 'game.ts', detail: 'Soin au sang supérieur à 3 PV en tuant un ennemi.' },
  { id: 'clutch', label: 'CLUTCH', points: STYLE_GAIN.clutch, amountText: '+25', group: 'survie', source: 'game.ts', detail: 'Le joueur reste à 8 PV ou moins après un kill.' },
  { id: 'heal', label: 'SOIN', points: STYLE_GAIN.heal, amountText: '+10', group: 'survie', source: 'game.ts', detail: 'Tout soin effectif d’au moins 4 PV (checkpoint, boss, etc.).' },
  { id: 'blood-pool', label: 'SANG AU SOL', points: STYLE_GAIN.bloodPool, amountText: '+6', group: 'survie', source: 'game.ts', detail: 'Toutes les 1,1 s passées dans une flaque de sang.' },
  { id: 'boss-enrage', label: 'DERNIER SOUFFLE', points: STYLE_GAIN.bossEnrage, amountText: '+40', group: 'boss', source: 'game.ts', detail: 'Le boss s’enrage sous 20 % de PV en phase 2 (55 % avec le mutateur boss enragés).' },
  { id: 'boss-special', label: 'MOTIF DE PHASE 2', points: STYLE_GAIN.bossSpecial, amountText: '+25', group: 'boss', source: 'game.ts', detail: 'Déclenchement du motif spécial propre à l’archétype du boss.' },
  { id: 'boss-level', label: 'BOSS DE NIVEAU', points: STYLE_GAIN.bossLevel, amountText: '+300', group: 'boss', source: 'game.ts', detail: 'Boss d’un niveau tué (y compris le boss secret).' },
  { id: 'boss-rush', label: 'BOSS DE BOSS RUSH / DÉFI DU JOUR', points: STYLE_GAIN.bossRush, amountText: '+250', group: 'boss', source: 'game.ts', detail: 'Chaque boss vaincu en Boss Rush ou dans le défi du jour.' },
  { id: 'boss-rift', label: 'BOSS DE FAILLE', points: STYLE_GAIN.bossRift, amountText: '+300', group: 'boss', source: 'game.ts', detail: 'Boss de la graine vaincu : la faille est scellée.' },
  { id: 'boss-arena', label: 'BOSS D’ARÈNE', points: STYLE_GAIN.bossArena, amountText: '+250', group: 'boss', source: 'game.ts', detail: 'Chaque boss vaincu dans une arène personnalisée.' },
  { id: 'survival-wave', label: 'VAGUE DE SURVIE', points: STYLE_GAIN.survivalWave, amountText: '+80', group: 'boss', source: 'game.ts', detail: 'Vague nettoyée en Survie.' },
  { id: 'arena-cleared', label: 'ARÈNE NETTOYÉE', points: STYLE_GAIN.arenaCleared, amountText: '+60', group: 'boss', source: 'game.ts', detail: 'Toutes les vagues d’une arène de niveau nettoyées.' },
  { id: 'secret', label: 'SECRET — REGISTRE DE LA MINE', points: STYLE_GAIN.secret, amountText: '+80', group: 'exploration', source: 'game.ts', detail: 'Secret trouvé (hors Boss Rush).' },
  { id: 'golden-skull', label: 'CRÂNE D’OR', points: STYLE_GAIN.goldenSkull, amountText: '+90', group: 'exploration', source: 'game.ts', detail: 'Crâne d’or ramassé sur une plateforme secrète (hors Boss Rush).' },
  { id: 'golden-hunter', label: 'CHASSEUR D’OR', points: STYLE_GAIN.goldenHunter, amountText: '+120', group: 'exploration', source: 'game.ts', detail: 'Dernier crâne d’or de la chasse complète, en plus des 90.' },
  { id: 'golden-seal', label: 'SCEAU OU CAISSE DORÉE', points: STYLE_GAIN.goldenSeal, amountText: '+15', group: 'exploration', source: 'game.ts', detail: 'Chaque sceau doré touché ou tir sur la caisse dorée.' },
  { id: 'golden-unlock', label: 'CAGE OU CAISSE OUVERTE', points: STYLE_GAIN.goldenUnlock, amountText: '+30', group: 'exploration', source: 'game.ts', detail: 'Cage dorée ouverte ou caisse dorée brisée.' },
  { id: 'puzzle', label: 'ÉNIGME RÉSOLUE', points: STYLE_GAIN.puzzle, amountText: '+120', group: 'exploration', source: 'game.ts', detail: 'Interrupteurs de l’énigme activés : un boss s’éveille.' },
  { id: 'level-complete', label: 'NIVEAU TERMINÉ', points: STYLE_GAIN.levelComplete, amountText: '+200', group: 'exploration', source: 'game.ts', detail: 'Fin d’un niveau (hors Boss Rush).' },
  { id: 'ricochet', label: 'RICOCHET', points: STYLE_GAIN.ricochet, amountText: '+20 × chaîne', group: 'arme', source: 'weapons.ts', detail: 'Chaque ricochet de pièce sur une tête ennemie : 20 × numéro de chaîne (1 à 4).' },
  { id: 'pump-charge-jump', label: 'PUMP CHARGE JUMP', points: STYLE_GAIN.pumpJump, amountText: '+15', group: 'arme', source: 'weapons.ts', detail: 'La 4e pompe chargée du shotgun explose et propulse le joueur.' },
  { id: 'arc-chain', label: 'CHAÎNE ÉLECTRIQUE', points: STYLE_GAIN.arcChain, amountText: '+25', group: 'arme', source: 'weapons.ts', detail: 'Le câble jumpstart du nailgun enchaîne les ennemis proches.' },
  { id: 'magnet', label: 'AIMANT', points: STYLE_GAIN.magnet, amountText: '+15', group: 'arme', source: 'weapons.ts', detail: 'L’aimant du nailgun attire et blesse les ennemis autour de la cible.' },
  { id: 'multi-explosion', label: 'EXPLOSION MULTIPLE', points: STYLE_GAIN.multiExplosion, amountText: '+30 × impacts', group: 'arme', source: 'weapons.ts', detail: 'Explosion qui touche plus d’un ennemi : 30 × nombre d’impacts.' },
  { id: 'parry', label: 'PARRY / PARRY + REFLECT', points: STYLE_GAIN.parry, amountText: '+45', group: 'arme', source: 'weapons.ts', detail: 'Parade réussie au bras, au corps à corps ou sur un projectile renvoyé.' },
  { id: 'knuckleblaster', label: 'KNUCKLEBLASTER', points: STYLE_GAIN.knuckleblaster, amountText: '+15', group: 'arme', source: 'weapons.ts', detail: 'Coup de Knuckleblaster qui touche un ennemi.' },
  { id: 'fireball', label: 'BOULE DE FEU', points: STYLE_GAIN.fireball, amountText: '+40', group: 'arme', source: 'weapons.ts', detail: 'Obus (boule de feu) frappé au poing : explosion et +40.' },
];

const R = STYLE_RULE_DATA;

/** Règles du StyleSystem, rédigées à partir des constantes exécutées ci-dessus. */
export const STYLE_RULES = {
  add: `add(points) ajoute les points, plafonne à ${R.cap.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')}, remet le délai d’inactivité à zéro, relance le combo (${R.comboWindow} s) et incrémente le compteur de combo. Les popups de weapons.ts appellent désormais add() : leurs montants comptent dans la jauge.`,
  decay: `Après ${R.decayDelay.toLocaleString('fr-FR').replace('.', ',')} s sans action, update(dt) retire ${R.decayBase} + rang × ${R.decayPerRank} points par seconde. Le rang ne modifie jamais les dégâts : il pilote le HUD, le son et les 4 couches musicales (intensité = rang / ${STYLE_NAMES.length - 1}).`,
  combo: `Le combo retombe à zéro après ${R.comboWindow} s sans action. Un kill au-dessus de ${R.highRankRelay.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')} points rappelle add(0) pour relancer le délai d’inactivité.`,
  damage: `Dégât encaissé : les points sont multipliés par ${String(R.damagePenalty).replace('.', ',')} et le combo est remis à zéro.`,
  death: `Mort du joueur : les points sont multipliés par ${String(R.deathPenalty).replace('.', ',')}.`,
  thresholdsNote:
    'Seuils mesurés en balayant le vrai StyleSystem : CHAOTIC commence à 300 points. La table source STYLE_THRESHOLDS commence par 200, mais rankIndex reste à 0 (DESTRUCTIVE) tant que les points sont inférieurs à 300.',
};

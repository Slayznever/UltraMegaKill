// Statistiques, motifs et répliques des boss du jeu : module pur (sans three.js ni voxel),
// partagé par enemies/bosses.ts et le guide. Les modèles voxel et rigs 3D restent dans bosses.ts.

import { BASE_BOSS_IDENTITY, bossIdentityForLevel, type BossKind } from './bossRoster';

export type { BossKind };
export type BossSpriteKey = BossKind;

// --------------------------------------------------------------------------- v1.25
// TYPE D'ATTAQUE DES BOSS (champ `attackType` / `attackTypes` / `attackSummary`, ajouté en v1.25).
//
// Ce n'est PAS l'archétype (`kind`, 16 valeurs, qui dit à quoi ressemble le boss et quel motif lui
// est attaché). C'est la façon dont le boss attaque réellement en jeu, lue dans son code de combat
// (enemies/enemies.ts) : boucle commune `aiBoss` + motif propre du kind + motif spécial de phase 2.
//
// Ce que fait la boucle commune `aiBoss` (enemies.ts) pour TOUS les kinds, à chaque décision d'attaque :
//   - tirage < volleyChance                 → volée de projectiles parables (TIR) ;
//   - tirage < volleyChance + (1-volleyChance) × meleeChance ET joueur à moins de 9 m
//                                           → ruée au contact (MÊLÉE) ;
//   - sinon (le reste du tirage, y compris la bande mêlée quand le joueur est à 9 m ou plus)
//                                           → téléportation orbitale autour du joueur (CONTRÔLE).
// En phase 2 (PV ≤ 50 %), tous les kinds ajoutent : la pluie de projectiles autour du joueur
// (`rain*`, ZONE), le motif d'anneaux de BOSS_SPECIALS (TIR), ses sauts (`hops`, CONTRÔLE) et ses
// ruées enchaînées (`dash`, MÊLÉE) quand ils sont non nuls.
// Motifs propres : titan = FRAPPE SISMIQUE (impact de zone + anneau d'orbes + pluie de blocs),
// inquisiteur = SENTENCE DE FEU (croix d'orbes qui tombent du plafond, ZONE), oracle = DÉCRET RADIANT
// (flux d'éclats, TIR), duelliste = DANSE DES LAMES (ruées enchaînées, MÊLÉE), horloge = AIGUILLES DU
// TEMPS (lames projetées le long des aiguilles, TIR), machine = SURCHARGE (anneau d'orbes + pluie
// ciblée), metamorphe = MUE (pluie d'orbes verrouillée + anneau d'orbes selon le palier de PV),
// invocateur = APPEL DES PORTES (renforts, INVOCATION).
//
// Règles de remplissage :
//   - `attackTypes` liste TOUTES les catégories réellement exécutées par le boss, de la plus
//     importante à la moins importante ; « mixte » n'y figure jamais. « controle » y figure pour
//     chaque boss : la téléportation orbitale est dans la boucle commune (part du tirage laissée
//     par volleyChance et meleeChance, de 5 % à 14 % selon l'archétype, davantage pour ceux qui se
//     téléportent aussi dans leur motif).
//   - `attackType` est la catégorie dominante. Pour les archétypes « classic » (boss, warden, hive,
//     choir, miser, crucible, wyrm, secret), elle est lue sur les probabilités exactes de la boucle
//     commune (`bossAttackOdds`) : une catégorie est dominante si elle pèse au moins la moitié du
//     tirage ET au moins 1,4 fois la catégorie suivante ; sinon le boss est « mixte ».
//     Pour les archétypes à motif propre (v1.16+), le motif est la signature : inquisiteur → zone
//     (SENTENCE DE FEU), invocateur → invocation (APPEL DES PORTES), duelliste → melee (DANSE DES
//     LAMES), oracle → tir (DÉCRET RADIANT), horloge → tir (AIGUILLES DU TEMPS) ; titan (ruées +
//     FRAPPE SISMIQUE de zone), machine (ruées + SURCHARGE tir/zone) et metamorphe (ruées/volées +
//     MUE) mêlent deux familles lourdes → mixte. Aucun boss n'a « controle » pour type dominant :
//     tous se téléportent, aucun n'en fait son attaque principale.
//   - `attackSummary` dit en une phrase ce que le boss fait vraiment (nombres lus dans bossData.ts et
//     enemies.ts).
//   - `bossAttackOdds(kind)` donne les probabilités exactes de la boucle commune (tir / mêlée / contrôle).

export type AttackType = 'tir' | 'melee' | 'zone' | 'invocation' | 'controle' | 'mixte';

/** Les six valeurs de type d'attaque, dans l'ordre d'affichage du guide et du musée. */
export const ATTACK_TYPES: readonly AttackType[] = ['tir', 'melee', 'zone', 'invocation', 'controle', 'mixte'];

/** Libellés affichables d'un type d'attaque. */
export const ATTACK_TYPE_LABELS: Record<AttackType, string> = {
  tir: 'Tir',
  melee: 'Mêlée',
  zone: 'Zone',
  invocation: 'Invocation',
  controle: 'Contrôle',
  mixte: 'Mixte',
};

/** Une phrase par type : ce que la catégorie recouvre dans le code de combat. */
export const ATTACK_TYPE_HINTS: Record<AttackType, string> = {
  tir: 'Volées de projectiles parables lancées à distance (orbes, lames, éclats).',
  melee: 'Ruées et coups au contact (la ruée touche sous 9 m).',
  zone: 'Projectiles qui tombent du plafond autour du joueur, pluie de phase 2 ou impact au sol : la zone est dangereuse.',
  invocation: 'Appelle des renforts dans la salle (portes de cuivre de l’Invocateur).',
  controle: 'Se téléporte autour du joueur pour changer d’angle.',
  mixte: 'Combine plusieurs façons d’attaquer sans qu’une seule domine.',
};

/** Explication d'une phrase du champ, pour le guide. */
export const ATTACK_TYPE_NOTE =
  'Le type d’attaque dit comment un boss attaque réellement en combat (tir, mêlée, zone, invocation, contrôle ou mixte), d’après son code de combat, et non son apparence : la boucle commune de tous les boss mêle volées, ruées et téléportations, le motif propre de l’archétype et la phase 2 décident de la dominante.';

/** Probabilités exactes de la boucle d'attaque commune d'un archétype. */
export interface BossAttackOdds {
  /** Probabilité (0..1) qu'une décision d'attaque soit une volée de projectiles (tir) : `volleyChance`. */
  tir: number;
  /** Probabilité d'une ruée (mêlée) : `(1 − volleyChance) × meleeChance`, seulement si le joueur est à moins de 9 m. */
  melee: number;
  /** Probabilité d'une téléportation orbitale (contrôle) : le reste du tirage (plus la bande mêlée au-delà de 9 m). */
  controle: number;
}

export interface BossDef {
  /** Type d'attaque lisible (v1.25) : catégorie dominante, ou « mixte » si plusieurs familles pèsent autant. */
  attackType: AttackType;
  /** Catégories réellement exécutées en combat, de la plus importante à la moins importante. Jamais « mixte ». */
  attackTypes: AttackType[];
  /** Phrase courte : ce que le boss fait réellement en combat (attaques et nombres issus du code). */
  attackSummary: string;
  kind: BossKind;
  sprite: BossSpriteKey;
  name: string;
  subtitle: string;
  introLine: string;
  phase2Title: string;
  phase2Line: string;
  deathTitle: string;
  deathQuote: string[];
  hp: number;
  radius: number;
  height: number;
  hover: number;
  /** Combat. */
  speed: number;
  orbitRange: number;
  windup: number;
  parryWindow: number;
  attackDur: number;
  attackDist: number;
  attackDamage: number;
  dashSpeed: number;
  attackCd1: number;
  attackCd2: number;
  volleyCount: number;
  volleySpread: number;
  volleySpeed: number;
  volleyDamage: number;
  volleyColor: number;
  volleyKind: 'orb' | 'sword';
  volleyScale: number;
  volleyCd1: number;
  volleyCd2: number;
  volleyChance: number;
  meleeChance: number;
  teleportR: number;
  teleportCd1: number;
  teleportCd2: number;
  rainKind: 'orb' | 'sword';
  rainCount: number;
  rainSpeed: number;
  rainDamage: number;
  rainRadius: number;
  rainInterval: [number, number];
  /** Rendu. */
  scale: number;
  auraColor: number;
  auraRage: number;
  sparkColor: number;
  sparkY: number;
}

const BASE: Omit<BossDef, 'attackType' | 'attackTypes' | 'attackSummary' | 'kind' | 'sprite' | 'name' | 'subtitle' | 'introLine' | 'phase2Title' | 'phase2Line' | 'deathTitle' | 'deathQuote' | 'hp' | 'radius' | 'height' | 'hover' | 'scale' | 'auraColor' | 'auraRage' | 'sparkColor' | 'sparkY'> = {
  speed: 4,
  orbitRange: 12,
  windup: 0.8,
  parryWindow: 0.55,
  attackDur: 0.5,
  attackDist: 3.4,
  attackDamage: 20,
  dashSpeed: 34,
  attackCd1: 1.4,
  attackCd2: 0.7,
  volleyCount: 3,
  volleySpread: 0.16,
  volleySpeed: 20,
  volleyDamage: 12,
  volleyColor: 0xffe08a,
  volleyKind: 'sword',
  volleyScale: 1,
  volleyCd1: 3.2,
  volleyCd2: 2.1,
  volleyChance: 0.45,
  meleeChance: 0.75,
  teleportR: 14,
  teleportCd1: 1.6,
  teleportCd2: 0.8,
  rainKind: 'sword',
  rainCount: 5,
  rainSpeed: 10,
  rainDamage: 26,
  rainRadius: 6,
  rainInterval: [2.6, 4],
};

export const BOSS_DEFS: Record<BossKind, BossDef> = {
  boss: {
    ...BASE,
    kind: 'boss',
    sprite: 'boss',
    attackType: 'mixte',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'Volées de 3 épées, ruées au contact et pluie de 5 épées en phase 2 ; CROIX CÉLESTE : deux anneaux de 8 épées puis une ruée.',
    name: BASE_BOSS_IDENTITY.name,
    subtitle: BASE_BOSS_IDENTITY.subtitle,
    introLine: 'TOI. LA CHOSE QUI SAIGNE ENCORE.',
    phase2Title: 'PHASE 2 — L’ANGE SE SOUVIENT',
    phase2Line: 'ASSEZ. JE VAIS TE RENDRE CE QUE TU M’AS DONNÉ.',
    deathTitle: 'L’ANGE S’ÉTEINT',
    deathQuote: ['LA MINE EST SILENCIEUSE.', 'LE SANG EST LE CARBURANT.', 'ET TU EN AS ASSEZ.'],
    hp: 300,
    radius: 0.8,
    height: 3,
    hover: 1.2,
    scale: 1.3,
    auraColor: 0xffd28a,
    auraRage: 0xff4a24,
    sparkColor: 0xff5a2a,
    sparkY: 1.6,
  },
  warden: {
    ...BASE,
    kind: 'warden',
    sprite: 'warden',
    attackType: 'melee',
    attackTypes: ['melee', 'tir', 'zone', 'controle'],
    attackSummary: 'Ruées de marteau à 25 dégâts, un orbe lourd et pluie de 3 projectiles ; TRIPLE MARTEAU : anneau de 6 orbes et deux ruées.',
    name: 'LE GARDIEN',
    subtitle: 'MARTEAU DU SEUIL',
    introLine: 'LE SEUIL EST FERMÉ. TU NE PASSERAS PAS.',
    phase2Title: 'PHASE 2 — LE MARTEAU S’ÉVEILLE',
    phase2Line: 'JE VAIS TE CLOUER AU SOL.',
    deathTitle: 'LE GARDIEN TOMBE',
    deathQuote: ['LE SEUIL CÈDE.', 'LA ROUILLE SE SOUVIENT.', 'PERSONNE NE T’A OUVERT.'],
    hp: 150,
    radius: 1.1,
    height: 3.8,
    hover: 0.55,
    scale: 1.2,
    speed: 3.3,
    orbitRange: 11,
    windup: 0.95,
    parryWindow: 0.62,
    attackDur: 0.55,
    attackDamage: 25,
    dashSpeed: 26,
    attackCd1: 1.7,
    attackCd2: 0.9,
    volleyCount: 1,
    volleySpread: 0,
    volleySpeed: 25,
    volleyDamage: 16,
    volleyColor: 0xff7a3a,
    volleyKind: 'orb',
    volleyScale: 1.7,
    volleyCd1: 2.6,
    volleyCd2: 1.5,
    volleyChance: 0.3,
    meleeChance: 0.9,
    teleportR: 10,
    teleportCd1: 2.2,
    teleportCd2: 1.2,
    rainKind: 'orb',
    rainCount: 3,
    rainSpeed: 12,
    rainDamage: 22,
    rainRadius: 5,
    rainInterval: [3.6, 5.2],
    auraColor: 0xff8a5a,
    auraRage: 0xff3a1a,
    sparkColor: 0xff6a3a,
    sparkY: 1.8,
  },
  hive: {
    ...BASE,
    kind: 'hive',
    sprite: 'hive',
    attackType: 'tir',
    attackTypes: ['tir', 'zone', 'melee', 'controle'],
    attackSummary: 'Volées de 5 orbes en éventail, ruées et pluie de 7 projectiles ; ESSAIM EN SPIRALE : quatre anneaux tournants et un saut.',
    name: 'LA MÈRE DES LARVES',
    subtitle: 'LE NID RAMPE',
    introLine: 'VIENS, PETIT. LA RUCHÉE A FAIM.',
    phase2Title: 'PHASE 2 — LA PONTE ÉCLATE',
    phase2Line: 'MES ENFANTS VONT TE DÉVORER.',
    deathTitle: 'LE NID SE TAIT',
    deathQuote: ['LA PONTE EST SÈCHE.', 'LA MINE RECRACHE SES OS.', 'ELLE NE PONDRA PLUS.'],
    hp: 135,
    radius: 1.2,
    height: 2.6,
    hover: 0.7,
    scale: 1.15,
    speed: 4.6,
    orbitRange: 12,
    windup: 0.72,
    parryWindow: 0.45,
    attackDur: 0.45,
    attackDamage: 15,
    dashSpeed: 22,
    attackCd1: 1.4,
    attackCd2: 0.7,
    volleyCount: 5,
    volleySpread: 0.22,
    volleySpeed: 16,
    volleyDamage: 9,
    volleyColor: 0xb6ff5a,
    volleyKind: 'orb',
    volleyScale: 0.85,
    volleyCd1: 2.6,
    volleyCd2: 1.5,
    volleyChance: 0.68,
    meleeChance: 0.85,
    teleportR: 12,
    teleportCd1: 1.8,
    teleportCd2: 1,
    rainKind: 'orb',
    rainCount: 7,
    rainSpeed: 9,
    rainDamage: 14,
    rainRadius: 6,
    rainInterval: [2.2, 3.4],
    auraColor: 0xffa050,
    auraRage: 0xff5a20,
    sparkColor: 0xffb040,
    sparkY: 1.4,
  },
  choir: {
    ...BASE,
    kind: 'choir',
    sprite: 'choir',
    attackType: 'tir',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'Volées rapides de 3 lames, ruées et pluie de 4 épées ; CHŒUR EN CERCLES : doubles anneaux de 12 lames.',
    name: 'LE CHŒUR DORÉ',
    subtitle: 'CHANTEUR DES VOÛTES',
    introLine: 'TA VOIX N’EST QU’UN CRI. NOUS, NOUS CHANTONS.',
    phase2Title: 'PHASE 2 — LE CHANT DEVIENT DÉLUGE',
    phase2Line: 'ÉCOUTE. LA VOÛTE TE RÉPOND.',
    deathTitle: 'LE CHANT S’ARRÊTE',
    deathQuote: ['LA VOÛTE EST MUETTE.', 'L’OR NE CHANTE PAS.', 'IL N’Y AVAIT PERSONNE.'],
    hp: 145,
    radius: 0.95,
    height: 3.6,
    hover: 1.15,
    scale: 1.1,
    speed: 4.8,
    orbitRange: 13,
    windup: 0.66,
    parryWindow: 0.44,
    attackDur: 0.45,
    attackDamage: 16,
    dashSpeed: 30,
    attackCd1: 1.3,
    attackCd2: 0.65,
    volleyCount: 3,
    volleySpread: 0.13,
    volleySpeed: 28,
    volleyDamage: 11,
    volleyColor: 0xffe27a,
    volleyKind: 'sword',
    volleyScale: 1,
    volleyCd1: 2.2,
    volleyCd2: 1.2,
    volleyChance: 0.55,
    meleeChance: 0.8,
    teleportR: 16,
    teleportCd1: 1.3,
    teleportCd2: 0.7,
    rainCount: 4,
    rainSpeed: 14,
    rainDamage: 18,
    rainInterval: [2.4, 3.6],
    auraColor: 0xffe0a0,
    auraRage: 0x6ad8ff,
    sparkColor: 0xffe27a,
    sparkY: 2.2,
  },
  miser: {
    ...BASE,
    kind: 'miser',
    sprite: 'miser',
    attackType: 'tir',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'Orbes d’or par 5 en éventail, ruées et pluie de 6 pièces ; PLUIE D’OR : triples anneaux tournants et deux sauts.',
    name: 'L’AVARE',
    subtitle: 'IL COMPTE CHAQUE GOUTTE',
    introLine: 'TON SANG FERA UN BON DÉPÔT.',
    phase2Title: 'PHASE 2 — L’INTÉRÊT MONTE',
    phase2Line: 'TOUT SE PAIE. MÊME TOI.',
    deathTitle: 'LE COFFRE EST VIDE',
    deathQuote: ['LA DETTE EST SOLDÉE.', 'L’OR NE VAUT RIEN ICI.', 'TU PEUX GARDER TA MONNAIE.'],
    hp: 175,
    radius: 1.15,
    height: 3.9,
    hover: 0.5,
    scale: 1.2,
    speed: 3.5,
    orbitRange: 11,
    windup: 0.88,
    parryWindow: 0.58,
    attackDur: 0.55,
    attackDamage: 22,
    dashSpeed: 24,
    attackCd1: 1.6,
    attackCd2: 0.85,
    volleyCount: 5,
    volleySpread: 0.2,
    volleySpeed: 22,
    volleyDamage: 10,
    volleyColor: 0xffd040,
    volleyKind: 'orb',
    volleyScale: 0.9,
    volleyCd1: 2.6,
    volleyCd2: 1.5,
    volleyChance: 0.6,
    meleeChance: 0.78,
    teleportR: 11,
    teleportCd1: 2,
    teleportCd2: 1.1,
    rainKind: 'orb',
    rainCount: 6,
    rainSpeed: 12,
    rainDamage: 18,
    rainRadius: 6,
    rainInterval: [2.8, 4],
    auraColor: 0xffd870,
    auraRage: 0xff8a30,
    sparkColor: 0xffe27a,
    sparkY: 1.8,
  },
  crucible: {
    ...BASE,
    kind: 'crucible',
    sprite: 'crucible',
    attackType: 'mixte',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'Grosses orbes de feu par 3, ruées lourdes à 26 dégâts et pluie de 5 scories ; COURONNE DE FEU : doubles anneaux de 14 flammes.',
    name: 'LE FONDEUR',
    subtitle: 'CŒUR DE FONTE',
    introLine: 'ENTRE. LE FOUR EST CHAUD.',
    phase2Title: 'PHASE 2 — LE FOYER EXPLOSE',
    phase2Line: 'JE VAIS TE FONDRE SUR PLACE.',
    deathTitle: 'LE FEU RETOMBE',
    deathQuote: ['LE FOUR SE REFROIDIT.', 'LA SCORIE RECOUVRE TOUT.', 'LA MINE N’EST QUE CENDRE.'],
    hp: 165,
    radius: 1.15,
    height: 3.8,
    hover: 0.5,
    scale: 1.2,
    speed: 3.2,
    orbitRange: 11,
    windup: 0.98,
    parryWindow: 0.64,
    attackDur: 0.58,
    attackDamage: 26,
    dashSpeed: 22,
    attackCd1: 1.8,
    attackCd2: 0.95,
    volleyCount: 3,
    volleySpread: 0.14,
    volleySpeed: 18,
    volleyDamage: 14,
    volleyColor: 0xff6a20,
    volleyKind: 'orb',
    volleyScale: 1.35,
    volleyCd1: 2.7,
    volleyCd2: 1.6,
    volleyChance: 0.5,
    meleeChance: 0.82,
    teleportR: 10,
    teleportCd1: 2.2,
    teleportCd2: 1.2,
    rainKind: 'orb',
    rainCount: 5,
    rainSpeed: 11,
    rainDamage: 24,
    rainRadius: 5,
    rainInterval: [2.5, 3.6],
    auraColor: 0xff7a30,
    auraRage: 0xff3a10,
    sparkColor: 0xffb040,
    sparkY: 1.8,
  },
  wyrm: {
    ...BASE,
    kind: 'wyrm',
    sprite: 'wyrm',
    attackType: 'tir',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'Volées de 5 lames rapides, longues ruées à 38 m/s et pluie ardente de 6 projectiles ; MORSURES D’ABÎME : doubles anneaux et un saut.',
    name: 'LE WYRM DE BRAISE',
    subtitle: 'SERPENT DES CHEMINÉES',
    introLine: 'LA CHEMINÉE EXHALE. MOI, JE BRÛLE.',
    phase2Title: 'PHASE 2 — LES AILES S’EMBRASENT',
    phase2Line: 'TU SENTIRAS LE MÂCHEFER DANS TES POUMONS.',
    deathTitle: 'LE WYRM RETOMBE',
    deathQuote: ['LES AILES S’ÉTEIGNENT.', 'LA BRAISE RETOMBE EN PLUIE.', 'LE CIEL DE LA MINE EST LIBRE.'],
    hp: 155,
    radius: 1.05,
    height: 3.4,
    hover: 1.45,
    scale: 1.15,
    speed: 5.2,
    orbitRange: 13,
    windup: 0.7,
    parryWindow: 0.46,
    attackDur: 0.46,
    attackDamage: 18,
    dashSpeed: 38,
    attackCd1: 1.3,
    attackCd2: 0.62,
    volleyCount: 5,
    volleySpread: 0.18,
    volleySpeed: 30,
    volleyDamage: 10,
    volleyColor: 0xff8a3a,
    volleyKind: 'sword',
    volleyScale: 1.05,
    volleyCd1: 2.2,
    volleyCd2: 1.3,
    volleyChance: 0.55,
    meleeChance: 0.82,
    teleportR: 15,
    teleportCd1: 1.4,
    teleportCd2: 0.75,
    rainCount: 6,
    rainSpeed: 14,
    rainDamage: 20,
    rainRadius: 6,
    rainInterval: [2.2, 3.2],
    auraColor: 0xff8a40,
    auraRage: 0xff3a14,
    sparkColor: 0xff7a20,
    sparkY: 1.8,
  },
  // --------------------------------------------------------- NOUVEAUX ARCHÉTYPES (v1.16)
  titan: {
    ...BASE,
    kind: 'titan',
    sprite: 'titan',
    attackType: 'mixte',
    attackTypes: ['melee', 'zone', 'tir', 'controle'],
    attackSummary: 'FRAPPE SISMIQUE : saute sur ta position, impact de zone, anneau de 14 orbes au sol et pluie de blocs ; ruées lourdes à 30 dégâts entre deux frappes.',
    name: 'LE TITAN',
    subtitle: 'IL PORTE LA VOÛTE',
    introLine: 'LA PIERRE PLIE. LA VOÛTE CRAQUE. VIENS.',
    phase2Title: 'PHASE 2 — LA VOÛTE SE DÉCHAÎNE',
    phase2Line: 'JE VAIS TE RENDRE SOUS LES DÉCOMBRES.',
    deathTitle: 'LE TITAN S’EFFONDRE',
    deathQuote: ['LA VOÛTE TIENDRA ENCORE.', 'LA POUSSIÈRE RETOMBE.', 'TU AS PORTÉ LE COUP FINAL.'],
    hp: 230,
    radius: 1.45,
    height: 4.4,
    hover: 0.4,
    scale: 1.35,
    speed: 2.6,
    orbitRange: 9,
    windup: 1.05,
    parryWindow: 0.6,
    attackDur: 0.6,
    attackDamage: 30,
    dashSpeed: 20,
    attackCd1: 2.2,
    attackCd2: 1.3,
    volleyCount: 3,
    volleySpread: 0.2,
    volleySpeed: 13,
    volleyDamage: 15,
    volleyColor: 0xffa040,
    volleyKind: 'orb',
    volleyScale: 1.5,
    volleyCd1: 3.2,
    volleyCd2: 2.1,
    volleyChance: 0.35,
    meleeChance: 0.92,
    teleportR: 8,
    teleportCd1: 3.2,
    teleportCd2: 2.2,
    rainKind: 'orb',
    rainCount: 6,
    rainSpeed: 10,
    rainDamage: 24,
    rainRadius: 6,
    rainInterval: [3.2, 4.6],
    auraColor: 0xffa050,
    auraRage: 0xff4a1a,
    sparkColor: 0xffb050,
    sparkY: 2.2,
  },
  oracle: {
    ...BASE,
    kind: 'oracle',
    sprite: 'oracle',
    attackType: 'tir',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'DÉCRET RADIANT : rayon rotatif qui balaie l’arène d’un flux d’éclats parables, doublé en phase 2 ; volées de 4 lames et téléportations.',
    name: 'L’ORACLE',
    subtitle: 'SA LUMIÈRE JUGE',
    introLine: 'JE CONNAIS DÉJÀ LA FIN DE CE COMBAT.',
    phase2Title: 'PHASE 2 — LE VERDICT EST RENDU',
    phase2Line: 'LE CIEL N’A PLUS BESOIN DE TES YEUX.',
    deathTitle: 'L’ORACLE SE TAIRE',
    deathQuote: ['LA LUMIÈRE SE RETIRE.', 'L’AVENIR EST À NOUVEAU MUET.', 'PERSONNE N’AVAIT RIEN PRÉVU.'],
    hp: 165,
    radius: 0.95,
    height: 3.5,
    hover: 1.6,
    scale: 1.15,
    speed: 4.4,
    orbitRange: 13,
    windup: 0.7,
    parryWindow: 0.45,
    attackDur: 0.45,
    attackDamage: 17,
    dashSpeed: 28,
    attackCd1: 1.4,
    attackCd2: 0.7,
    volleyCount: 4,
    volleySpread: 0.15,
    volleySpeed: 26,
    volleyDamage: 12,
    volleyColor: 0x9ae8ff,
    volleyKind: 'sword',
    volleyScale: 1.05,
    volleyCd1: 2.3,
    volleyCd2: 1.3,
    volleyChance: 0.55,
    meleeChance: 0.7,
    teleportR: 15,
    teleportCd1: 1.5,
    teleportCd2: 0.85,
    rainKind: 'sword',
    rainCount: 5,
    rainSpeed: 13,
    rainDamage: 18,
    rainRadius: 6,
    rainInterval: [2.5, 3.6],
    auraColor: 0x9ae8ff,
    auraRage: 0xffe27a,
    sparkColor: 0x9ae8ff,
    sparkY: 2.1,
  },
  duelliste: {
    ...BASE,
    kind: 'duelliste',
    sprite: 'duelliste',
    attackType: 'melee',
    attackTypes: ['melee', 'tir', 'zone', 'controle'],
    attackSummary: 'DANSE DES LAMES : trois ruées enchaînées (cinq en phase 2) puis éventail de lames parables ; volées de 3 lames et téléportations.',
    name: 'LE DUELLISTE',
    subtitle: 'UNE LAME, UN SEUL COUP',
    introLine: 'SALUT. EN GARDE. NE CLIGNE PAS DES YEUX.',
    phase2Title: 'PHASE 2 — LE SECOND SOUFFLE',
    phase2Line: 'ASSEZ DE SALUTATIONS. JE DANSE.',
    deathTitle: 'LE DUELLISTE S’INCLINE',
    deathQuote: ['LE SALUT ÉTAIT SINCÈRE.', 'LA LAME RETOMBE.', 'TU AS GAGNÉ TON DUEL.'],
    hp: 160,
    radius: 0.85,
    height: 3.2,
    hover: 0.75,
    scale: 1.1,
    speed: 5.8,
    orbitRange: 10,
    windup: 0.58,
    parryWindow: 0.42,
    attackDur: 0.4,
    attackDamage: 18,
    dashSpeed: 44,
    attackCd1: 1.05,
    attackCd2: 0.5,
    volleyCount: 3,
    volleySpread: 0.1,
    volleySpeed: 30,
    volleyDamage: 10,
    volleyColor: 0xff6a8a,
    volleyKind: 'sword',
    volleyScale: 0.95,
    volleyCd1: 2.6,
    volleyCd2: 1.6,
    volleyChance: 0.4,
    meleeChance: 0.86,
    teleportR: 11,
    teleportCd1: 1.6,
    teleportCd2: 0.85,
    rainKind: 'sword',
    rainCount: 4,
    rainSpeed: 16,
    rainDamage: 18,
    rainRadius: 5,
    rainInterval: [2.8, 4.2],
    auraColor: 0xff7a9a,
    auraRage: 0xffd05a,
    sparkColor: 0xff6a8a,
    sparkY: 1.8,
  },
  inquisiteur: {
    ...BASE,
    kind: 'inquisiteur',
    sprite: 'inquisiteur',
    attackType: 'zone',
    attackTypes: ['zone', 'melee', 'tir', 'controle'],
    attackSummary: 'SENTENCE DE FEU : croix d’orbes enflammés qui tombent autour de toi (doublée en phase 2) ; ruées à 20 dégâts et volées de 4 orbes entre deux sentences.',
    name: 'L’INQUISITEUR',
    subtitle: 'SA SENTENCE TOMBE DU CIEL',
    introLine: 'AGENOUILLE. LA SENTENCE EST DÉJÀ ÉCRITE.',
    phase2Title: 'PHASE 2 — LE VERDICT S’EMBRASE',
    phase2Line: 'TU AS PLAIDÉ COUPABLE. LE FEU TE RÉPONDRA.',
    deathTitle: 'L’INQUISITEUR SE TAIT',
    deathQuote: ['LA SENTENCE EST ANNULÉE.', 'LE CIEL SE FERME.', 'PERSONNE NE T’A JUGÉ.'],
    hp: 170,
    radius: 1.05,
    height: 3.6,
    hover: 1.1,
    scale: 1.2,
    speed: 3.8,
    orbitRange: 11,
    windup: 0.8,
    parryWindow: 0.5,
    attackDur: 0.5,
    attackDamage: 20,
    dashSpeed: 26,
    attackCd1: 1.6,
    attackCd2: 0.8,
    volleyCount: 4,
    volleySpread: 0.18,
    volleySpeed: 22,
    volleyDamage: 12,
    volleyColor: 0xffb24a,
    volleyKind: 'orb',
    volleyScale: 1.1,
    volleyCd1: 2.8,
    volleyCd2: 1.7,
    volleyChance: 0.4,
    meleeChance: 0.8,
    teleportR: 12,
    teleportCd1: 2,
    teleportCd2: 1,
    rainKind: 'orb',
    rainCount: 5,
    rainSpeed: 11,
    rainDamage: 20,
    rainRadius: 6,
    rainInterval: [3, 4.4],
    auraColor: 0xffb24a,
    auraRage: 0xff5024,
    sparkColor: 0xffc060,
    sparkY: 2,
  },
  // --------------------------------------------------------- ARCHÉTYPES v1.19 (LA MACHINE-MONDE)
  horloge: {
    ...BASE,
    kind: 'horloge',
    sprite: 'horloge',
    attackType: 'tir',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'AIGUILLES DU TEMPS : deux aiguilles opposées (quatre en phase 2) qui balaient l’arène de lames parables ; volées de 4 lames et téléportations.',
    name: 'L’HORLOGER',
    subtitle: 'IL REMONTE LE TEMPS À L’ENVERS',
    introLine: 'TON HEURE EST FIXÉE. JE NE FAIS QUE LA COMPTER.',
    phase2Title: 'PHASE 2 — LES AIGUILLES S’AFFOLENT',
    phase2Line: 'MINUIT A SONNÉ POUR TOI. TOUTES LES AIGUILLES SORTENT.',
    deathTitle: 'L’HORLOGE S’ARRÊTE',
    deathQuote: ['LE BALANCIER SE TAIT.', 'LA MACHINE-MONDE BÉGAIE.', 'IL NE RESTE PLUS UNE SECONDE À COMPTER.'],
    hp: 175,
    radius: 1.05,
    height: 3.7,
    hover: 1.0,
    scale: 1.2,
    speed: 3.6,
    orbitRange: 12,
    windup: 0.82,
    parryWindow: 0.5,
    attackDur: 0.5,
    attackDamage: 21,
    dashSpeed: 28,
    attackCd1: 1.55,
    attackCd2: 0.78,
    volleyCount: 4,
    volleySpread: 0.16,
    volleySpeed: 24,
    volleyDamage: 12,
    volleyColor: 0x7af0e0,
    volleyKind: 'sword',
    volleyScale: 1.05,
    volleyCd1: 2.6,
    volleyCd2: 1.6,
    volleyChance: 0.45,
    meleeChance: 0.78,
    teleportR: 13,
    teleportCd1: 1.8,
    teleportCd2: 0.95,
    rainKind: 'sword',
    rainCount: 5,
    rainSpeed: 12,
    rainDamage: 20,
    rainRadius: 6,
    rainInterval: [3, 4.2],
    auraColor: 0x5af0e0,
    auraRage: 0xffa050,
    sparkColor: 0x9af0e0,
    sparkY: 2.0,
  },
  machine: {
    ...BASE,
    kind: 'machine',
    sprite: 'machine',
    attackType: 'mixte',
    attackTypes: ['tir', 'zone', 'melee', 'controle'],
    attackSummary: 'SURCHARGE : deux à quatre pulsations d’un anneau de 12 à 14 orbes et d’une pluie ciblée d’orbes, avec téléportations en phase 2 ; ruées et volées entre deux.',
    name: 'LE CŒUR DE LA MACHINE-MONDE',
    subtitle: 'LE MOTEUR DE TOUT',
    introLine: 'CHAQUE COUP QUE TU PORTES, JE LE COMPTE. CHAQUE BATTEMENT EST UNE DETTE.',
    phase2Title: 'PHASE 2 — SURCHARGE GÉNÉRALE',
    phase2Line: 'LA MACHINE-MONDE BAT POUR MOI. BRÛLE AVEC ELLE.',
    deathTitle: 'LE CŒUR S’ARRÊTE',
    deathQuote: ['LA MACHINE-MONDE REND L’ÂME.', 'LES ROUAGES RETOMBENT UN À UN.', 'LE MONDE EST À NOUVEAU À TOI.'],
    hp: 300,
    radius: 1.55,
    height: 4.6,
    hover: 0.7,
    scale: 1.4,
    speed: 3.0,
    orbitRange: 10,
    windup: 1.0,
    parryWindow: 0.6,
    attackDur: 0.6,
    attackDamage: 28,
    dashSpeed: 22,
    attackCd1: 2.0,
    attackCd2: 1.1,
    volleyCount: 5,
    volleySpread: 0.2,
    volleySpeed: 18,
    volleyDamage: 14,
    volleyColor: 0xffa050,
    volleyKind: 'orb',
    volleyScale: 1.25,
    volleyCd1: 3.0,
    volleyCd2: 1.9,
    volleyChance: 0.42,
    meleeChance: 0.86,
    teleportR: 9,
    teleportCd1: 2.8,
    teleportCd2: 1.8,
    rainKind: 'orb',
    rainCount: 7,
    rainSpeed: 11,
    rainDamage: 24,
    rainRadius: 6.5,
    rainInterval: [2.8, 4],
    auraColor: 0xffa050,
    auraRage: 0xff3a2a,
    sparkColor: 0xffb050,
    sparkY: 2.4,
  },
  // Boss secret : l'Écho du Trône, gardien de la nef du Panthéon, invoqué seulement par un musée complet.
  secret: {
    ...BASE,
    kind: 'secret',
    sprite: 'secret',
    attackType: 'tir',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'Volées denses de 6 orbes, ruées très rapides à 40 m/s et pluie de 8 orbes ; COURONNE D’ABÎME : triples anneaux croisés, ruées et saut.',
    name: 'L’ÉCHO DU TRÔNE',
    subtitle: 'LE DERNIER SECRET DE L’ENFER',
    introLine: 'TU AS TOUT VU. TOUT RAMENÉ. IL NE RESTAIT QUE MOI.',
    phase2Title: 'PHASE 2 — LE TRÔNE S’ÉVEILLE',
    phase2Line: 'JE SUIS CE QUE TU AS OUBLIÉ EN CHEMIN.',
    deathTitle: 'L’ÉCHO SE TAIT',
    deathQuote: ['LE MUSÉE SE REFERME.', 'IL NE RESTE PLUS RIEN À DÉCOUVRIR.', 'QUE TOI, ET LE SILENCE.'],
    hp: 900,
    radius: 0.95,
    height: 3.5,
    hover: 1.35,
    scale: 1.25,
    speed: 5.4,
    orbitRange: 14,
    windup: 0.62,
    parryWindow: 0.42,
    attackDur: 0.46,
    attackDamage: 26,
    dashSpeed: 40,
    attackCd1: 1.15,
    attackCd2: 0.55,
    volleyCount: 6,
    volleySpread: 0.2,
    volleySpeed: 28,
    volleyDamage: 14,
    volleyColor: 0xd8a8ff,
    volleyKind: 'orb',
    volleyScale: 1.1,
    volleyCd1: 2.2,
    volleyCd2: 1.25,
    volleyChance: 0.6,
    meleeChance: 0.8,
    teleportR: 16,
    teleportCd1: 1.3,
    teleportCd2: 0.65,
    rainKind: 'orb',
    rainCount: 8,
    rainSpeed: 15,
    rainDamage: 24,
    rainRadius: 6.5,
    rainInterval: [1.9, 2.8],
    auraColor: 0xb46cff,
    auraRage: 0xff3a6a,
    sparkColor: 0xd8a8ff,
    sparkY: 1.9,
  },
  // --------------------------------------------------------- ARCHÉTYPES v1.24 (LA PORTE DE CUIVRE)
  // MÉTAMORPHE : change de phase à chaque palier de PV (75 %, 50 %, 25 %).
  metamorphe: {
    ...BASE,
    kind: 'metamorphe',
    sprite: 'metamorphe',
    attackType: 'mixte',
    attackTypes: ['tir', 'melee', 'zone', 'controle'],
    attackSummary: 'MUE à chaque palier de PV : pluie d’orbes verrouillée au sol puis anneau de 10 à 14 orbes tournants ; ruées, volées de 4 orbes et téléportations.',
    name: 'LE MÉTAMORPHE',
    subtitle: 'CHAQUE BLESSURE CHANGE DE VISAGE',
    introLine: 'FRAPPE-MOI. JE TE MONTRERAI CE QUE JE DEVIENS.',
    phase2Title: 'MUE — LE CUIVRE SE TORD',
    phase2Line: 'TU CROIS ME TUER ? JE NE FAIS QUE CHANGER DE PEAU.',
    deathTitle: 'LE MÉTAMORPHE SE FIGE',
    deathQuote: ['IL NE RESTE QU’UNE STATUE DE CUIVRE.', 'TOUS SES VISAGES SE SONT TUS.', 'LA PORTE SE SOUVIENDRA DE TOI.'],
    hp: 200,
    radius: 1.1,
    height: 3.8,
    hover: 1.0,
    scale: 1.25,
    speed: 4.2,
    orbitRange: 11,
    windup: 0.8,
    parryWindow: 0.5,
    attackDur: 0.5,
    attackDamage: 24,
    dashSpeed: 30,
    attackCd1: 1.5,
    attackCd2: 0.75,
    volleyCount: 4,
    volleySpread: 0.17,
    volleySpeed: 24,
    volleyDamage: 13,
    volleyColor: 0xffb050,
    volleyKind: 'orb',
    volleyScale: 1.1,
    volleyCd1: 2.6,
    volleyCd2: 1.6,
    volleyChance: 0.45,
    meleeChance: 0.8,
    teleportR: 12,
    teleportCd1: 1.8,
    teleportCd2: 0.95,
    rainKind: 'orb',
    rainCount: 5,
    rainSpeed: 12,
    rainDamage: 22,
    rainRadius: 6,
    rainInterval: [2.6, 3.8],
    auraColor: 0xffb050,
    auraRage: 0xff3a24,
    sparkColor: 0xffc878,
    sparkY: 2.0,
  },
  // INVOCATEUR : ouvre des portes de cuivre dans la salle et appelle des renforts.
  invocateur: {
    ...BASE,
    kind: 'invocateur',
    sprite: 'invocateur',
    attackType: 'invocation',
    attackTypes: ['invocation', 'tir', 'melee', 'zone', 'controle'],
    attackSummary: 'APPEL DES PORTES : ouvre des portes de cuivre et appelle jusqu’à six renforts (fondeurs, drone, lameur) ; volées de 5 orbes, ruées et pluie de 5 orbes.',
    name: 'L’INVOCATEUR',
    subtitle: 'IL OUVRE LA PORTE À SES CHIENS',
    introLine: 'LA SALLE EST À MOI. CHAQUE PORTE QUE J’OUVRE CRAQUE UN PEU PLUS FORT.',
    phase2Title: 'PHASE 2 — LES PORTES SE DÉCHAÎNENT',
    phase2Line: 'TU AS OUVERT LA PREMIÈRE. LAISSE-MOI OUVRIR LES AUTRES.',
    deathTitle: 'L’INVOCATEUR SE TAIT',
    deathQuote: ['LES PORTES SE REFERMENT.', 'SES CHIENS NE RÉPONDENT PLUS.', 'LE CUIVRE REFROIDIT.'],
    hp: 210,
    radius: 1.15,
    height: 4.0,
    hover: 1.1,
    scale: 1.28,
    speed: 3.4,
    orbitRange: 12,
    windup: 0.85,
    parryWindow: 0.52,
    attackDur: 0.5,
    attackDamage: 22,
    dashSpeed: 26,
    attackCd1: 1.7,
    attackCd2: 0.85,
    volleyCount: 5,
    volleySpread: 0.19,
    volleySpeed: 21,
    volleyDamage: 13,
    volleyColor: 0x7dffc8,
    volleyKind: 'orb',
    volleyScale: 1.1,
    volleyCd1: 2.9,
    volleyCd2: 1.8,
    volleyChance: 0.45,
    meleeChance: 0.78,
    teleportR: 12,
    teleportCd1: 2.0,
    teleportCd2: 1.1,
    rainKind: 'orb',
    rainCount: 5,
    rainSpeed: 11,
    rainDamage: 21,
    rainRadius: 6,
    rainInterval: [2.8, 4.0],
    auraColor: 0x7dffc8,
    auraRage: 0xff5a3a,
    sparkColor: 0x9dffd8,
    sparkY: 2.1,
  },
};

// Boss d'un niveau (0..69) : identité lue dans bossRoster.ts (nom propre au niveau),
// PV de l'archétype multipliés par le facteur du niveau.
export function bossForLevel(level: number): BossDef {
  if (level <= 0) return BOSS_DEFS.boss;
  const identity = bossIdentityForLevel(level);
  const base = BOSS_DEFS[identity.kind];
  return {
    ...base,
    kind: identity.kind,
    name: identity.name,
    subtitle: identity.subtitle,
    hp: Math.round(base.hp * identity.mul),
  };
}

// ------------------------------------------------------- type d'attaque (v1.25)
// Probabilités exactes de la boucle d'attaque commune (aiBoss, enemies.ts) pour un archétype.
// Le tirage de la boucle fait : volée si tirage < volleyChance ; sinon ruée si le tirage reste sous
// volleyChance + (1 − volleyChance) × meleeChance ET que le joueur est à moins de 9 m ; sinon
// téléportation orbitale. `controle` est donc le reste du tirage.
export function bossAttackOdds(kind: BossKind): BossAttackOdds {
  const def = BOSS_DEFS[kind];
  const clamp01 = (v: number): number => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0);
  const tir = clamp01(def.volleyChance);
  const melee = (1 - tir) * clamp01(def.meleeChance);
  return { tir, melee, controle: Math.max(0, 1 - tir - melee) };
}

/** Fiche d'attaque prête à afficher (musée, carnet, guide) pour un archétype de boss. */
export interface BossAttackInfo {
  kind: BossKind;
  /** Type résumé : tir, melee, zone, invocation, controle ou mixte. */
  attackType: AttackType;
  /** Libellé affichable du type résumé (« Tir », « Mêlée », ..., « Mixte »). */
  attackLabel: string;
  /** Catégories réellement exécutées, de la plus importante à la moins importante (jamais « mixte »). */
  attackTypes: AttackType[];
  /** Libellés affichables des catégories, dans le même ordre. */
  attackTypeLabels: string[];
  /** Phrase courte : ce que le boss fait réellement en combat. */
  attackSummary: string;
  /** Probabilités de la boucle commune (tir / mêlée / contrôle). */
  odds: BossAttackOdds;
}

export function bossAttackInfo(kind: BossKind): BossAttackInfo {
  const def = BOSS_DEFS[kind];
  return {
    kind,
    attackType: def.attackType,
    attackLabel: ATTACK_TYPE_LABELS[def.attackType],
    attackTypes: [...def.attackTypes],
    attackTypeLabels: def.attackTypes.map((type) => ATTACK_TYPE_LABELS[type]),
    attackSummary: def.attackSummary,
    odds: bossAttackOdds(kind),
  };
}

/** Fiche d'attaque du boss d'un niveau (0..69) : même contenu, lu via bossForLevel(level). */
export function bossAttackInfoForLevel(level: number): BossAttackInfo {
  return bossAttackInfo(bossForLevel(level).kind);
}

/** Nombre de boss par type d'attaque résumé (70 niveaux + boss secret à part), pour le guide. */
export function bossAttackTypeCounts(levelCount = 70): Record<AttackType, number> {
  const counts: Record<AttackType, number> = { tir: 0, melee: 0, zone: 0, invocation: 0, controle: 0, mixte: 0 };
  for (let level = 0; level < levelCount; level++) counts[bossForLevel(level).attackType]++;
  return counts;
}

// Motif spécial de phase 2, propre à chaque archétype : anneau(s) de projectiles
// parables autour du boss, téléportations intercalées et ruées enchaînées.
// S'ajoute aux attaques existantes (ruée, volée, pluie) sans les remplacer.
export interface BossSpecial {
  name: string;
  /** Projectiles par anneau (0 = pas d'anneau). */
  ring: number;
  /** Nombre d'anneaux successifs. */
  waves: number;
  /** Délai entre deux anneaux (secondes). */
  waveDelay: number;
  /** Rotation de l'anneau suivant (radians). */
  spin: number;
  speed: number;
  damage: number;
  kind: 'orb' | 'sword';
  color: number;
  scale: number;
  /** Ruées enchaînées à la fin du motif (0 = aucune). */
  dash: number;
  /** Téléportations intercalées entre les anneaux (0 = aucune). */
  hops: number;
  cooldown: number;
  enragedCooldown: number;
}

// Motif d'attaque propre aux nouveaux archétypes (v1.16). Les archétypes historiques
// gardent leur assaut complet (ruée, volée, pluie) et sont classés « classic ».
export type BossPattern = 'classic' | 'titan' | 'oracle' | 'duelliste' | 'inquisiteur' | 'horloge' | 'machine' | 'metamorphe' | 'invocateur';

export interface BossPatternDef {
  pattern: BossPattern;
  /** Nom du motif d'attaque. */
  label: string;
  /** Déroulé du motif (fiche du guide). */
  summary: string;
  /** Ce que la phase 2 change dans le motif. */
  phase2: string;
}

export const BOSS_PATTERNS: Record<BossKind, BossPatternDef> = {
  boss: {
    pattern: 'classic',
    label: 'ASSAUT COMPLET',
    summary: 'Ruée, volée d’épées et pluie céleste, avec téléportations.',
    phase2: 'Motif CROIX CÉLESTE : anneaux d’épées parables et ruées enchaînées.',
  },
  warden: {
    pattern: 'classic',
    label: 'ASSAUT COMPLET',
    summary: 'Ruée au marteau, orbes lourds et pluie de projectiles.',
    phase2: 'Motif TRIPLE MARTEAU : orbes en éventail et doubles ruées.',
  },
  hive: {
    pattern: 'classic',
    label: 'ASSAUT COMPLET',
    summary: 'Volées en éventail, ruées et pluie de projectiles.',
    phase2: 'Motif ESSAIM EN SPIRALE : quatre anneaux tournants et saut.',
  },
  choir: {
    pattern: 'classic',
    label: 'ASSAUT COMPLET',
    summary: 'Volées d’épées rapides, ruées et pluie céleste.',
    phase2: 'Motif CHŒUR EN CERCLES : doubles anneaux d’épées.',
  },
  miser: {
    pattern: 'classic',
    label: 'ASSAUT COMPLET',
    summary: 'Orbes d’or en éventail, ruées et pluie de pièces.',
    phase2: 'Motif PLUIE D’OR : triples anneaux tournants et sauts.',
  },
  crucible: {
    pattern: 'classic',
    label: 'ASSAUT COMPLET',
    summary: 'Grosses orbes de feu, ruées lourdes et pluie de scories.',
    phase2: 'Motif COURONNE DE FEU : doubles anneaux de flammes.',
  },
  wyrm: {
    pattern: 'classic',
    label: 'ASSAUT COMPLET',
    summary: 'Volées de lames rapides, longues ruées et pluie ardente.',
    phase2: 'Motif MORSURES D’ABÎME : doubles anneaux de lames et saut.',
  },
  secret: {
    pattern: 'classic',
    label: 'ASSAUT COMPLET',
    summary: 'Volées denses, ruées très rapides et pluie violette.',
    phase2: 'Motif COURONNE D’ABÎME : triples anneaux croisés, ruées et saut.',
  },
  titan: {
    pattern: 'titan',
    label: 'FRAPPE SISMIQUE',
    summary:
      'Saute sur ta position, retombe en onde de choc (anneau d’orbes au sol) et fait pleuvoir des blocs. Reste mobile : l’impact au sol est parryable de près.',
    phase2: 'Double frappe enchaînée, ondes plus larges et pluie de blocs continue.',
  },
  inquisiteur: {
    pattern: 'inquisiteur',
    label: 'SENTENCE DE FEU',
    summary:
      'Trace une croix d’orbes enflammés qui tombent du plafond autour de ta position ; les orbes sont parables. Bouge ou renvoie-les avant l’impact.',
    phase2: 'Croix doublée avec orbe central et téléportation entre chaque croix ; anneaux de feu en renfort.',
  },
  oracle: {
    pattern: 'oracle',
    label: 'DÉCRET RADIANT',
    summary:
      'Se fige, annonce un secteur doré puis balaie l’arène d’un flux d’éclats parables (rayon rotatif). Les éclats se parent ou se sautent au dash.',
    phase2: 'Double balayage croisé (deux sens à la fois) et téléportations entre les décrets.',
  },
  duelliste: {
    pattern: 'duelliste',
    label: 'DANSE DES LAMES',
    summary:
      'Enchaîne trois ruées telegraphées à travers l’arène ; la dernière finit en éventail de lames parables.',
    phase2: 'Cinq ruées enchaînées, ruées plus rapides et éventail final double.',
  },
  horloge: {
    pattern: 'horloge',
    label: 'AIGUILLES DU TEMPS',
    summary:
      'Se fige, annonce l’heure puis fait tourner deux aiguilles opposées en balayant l’arène de lames parables. Saute ou pare le flux, ou reste dans l’angle mort derrière l’aiguille.',
    phase2: 'Quatre aiguilles en croix, deux balayages enchaînés et téléportation entre les deux.',
  },
  machine: {
    pattern: 'machine',
    label: 'SURCHARGE',
    summary:
      'Charge son cœur puis relâche des décharges en trois pulsations : anneau d’orbes autour de lui, colonnes d’orbes en croix et petites pluies ciblées. Tout se pare.',
    phase2: 'Quatre pulsations, pulsations plus rapides et téléportation entre chacune.',
  },
  metamorphe: {
    pattern: 'metamorphe',
    label: 'MUE',
    summary:
      'Change de phase à chaque palier de PV (75 %, 50 %, 25 %) : annonce sa mue, devient un court instant invulnérable puis accélère et change de motif (ruée, pluie, volées croisées, puis tout en même temps).',
    phase2: 'Aux deux derniers paliers, téléportations intercalées et pluie continue en renfort.',
  },
  invocateur: {
    pattern: 'invocateur',
    label: 'APPEL DES PORTES',
    summary:
      'Se fige, télégraphie un cercle au sol puis ouvre une porte de cuivre : des renforts en sortent (six au maximum à la fois) pendant que le boss continue ses volées et ses ruées.',
    phase2: 'Deux portes à la fois, renforts plus nombreux et téléportation entre chaque appel.',
  },
};

export function bossPattern(kind: BossKind): BossPatternDef {
  return BOSS_PATTERNS[kind];
}

export const BOSS_SPECIALS: Record<BossKind, BossSpecial> = {
  boss: {
    name: 'CROIX CÉLESTE',
    ring: 8,
    waves: 2,
    waveDelay: 0.42,
    spin: 0.39,
    speed: 13,
    damage: 14,
    kind: 'sword',
    color: 0xffe08a,
    scale: 1,
    dash: 1,
    hops: 0,
    cooldown: 7.5,
    enragedCooldown: 4.5,
  },
  warden: {
    name: 'TRIPLE MARTEAU',
    ring: 6,
    waves: 1,
    waveDelay: 0,
    spin: 0,
    speed: 12,
    damage: 16,
    kind: 'orb',
    color: 0xffb060,
    scale: 1.1,
    dash: 2,
    hops: 0,
    cooldown: 8,
    enragedCooldown: 5,
  },
  hive: {
    name: 'ESSAIM EN SPIRALE',
    ring: 5,
    waves: 4,
    waveDelay: 0.22,
    spin: 0.55,
    speed: 14,
    damage: 11,
    kind: 'orb',
    color: 0xd8ff7a,
    scale: 0.95,
    dash: 0,
    hops: 1,
    cooldown: 7.5,
    enragedCooldown: 4.5,
  },
  choir: {
    name: 'CHŒUR EN CERCLES',
    ring: 12,
    waves: 2,
    waveDelay: 0.5,
    spin: 0.26,
    speed: 10,
    damage: 13,
    kind: 'sword',
    color: 0x9ad8ff,
    scale: 1,
    dash: 0,
    hops: 0,
    cooldown: 8,
    enragedCooldown: 5,
  },
  miser: {
    name: 'PLUIE D’OR',
    ring: 7,
    waves: 3,
    waveDelay: 0.28,
    spin: 0.9,
    speed: 13,
    damage: 12,
    kind: 'orb',
    color: 0xffd24a,
    scale: 1,
    dash: 0,
    hops: 2,
    cooldown: 7,
    enragedCooldown: 4.2,
  },
  crucible: {
    name: 'COURONNE DE FEU',
    ring: 14,
    waves: 2,
    waveDelay: 0.34,
    spin: 0.22,
    speed: 9,
    damage: 15,
    kind: 'orb',
    color: 0xff7a30,
    scale: 1.1,
    dash: 0,
    hops: 0,
    cooldown: 8,
    enragedCooldown: 5,
  },
  wyrm: {
    name: 'MORSURES D’ABÎME',
    ring: 9,
    waves: 2,
    waveDelay: 0.3,
    spin: 0.17,
    speed: 19,
    damage: 15,
    kind: 'sword',
    color: 0xb46cff,
    scale: 1,
    dash: 0,
    hops: 1,
    cooldown: 7.5,
    enragedCooldown: 4.5,
  },
  // Nouveaux archétypes (v1.16) : leur motif propre est décrit dans BOSS_PATTERNS ;
  // ce motif d'anneaux reste leur attaque de phase 2 de base, en complément.
  titan: {
    name: 'SÉISME EN CERCLE',
    ring: 12,
    waves: 2,
    waveDelay: 0.5,
    spin: 0.26,
    speed: 10,
    damage: 17,
    kind: 'orb',
    color: 0xffa040,
    scale: 1.2,
    dash: 1,
    hops: 0,
    cooldown: 8.5,
    enragedCooldown: 5.2,
  },
  inquisiteur: {
    name: 'VERDICT DE FEU',
    ring: 10,
    waves: 2,
    waveDelay: 0.34,
    spin: 0.52,
    speed: 12,
    damage: 14,
    kind: 'orb',
    color: 0xffb24a,
    scale: 1.1,
    dash: 1,
    hops: 1,
    cooldown: 7.6,
    enragedCooldown: 4.6,
  },
  oracle: {
    name: 'CERCLE DE LUMIÈRE',
    ring: 14,
    waves: 2,
    waveDelay: 0.36,
    spin: 0.24,
    speed: 11,
    damage: 13,
    kind: 'sword',
    color: 0x9ae8ff,
    scale: 1,
    dash: 0,
    hops: 2,
    cooldown: 8,
    enragedCooldown: 4.8,
  },
  duelliste: {
    name: 'CROIX D’ACIER',
    ring: 8,
    waves: 2,
    waveDelay: 0.3,
    spin: 0.78,
    speed: 18,
    damage: 14,
    kind: 'sword',
    color: 0xff6a8a,
    scale: 0.95,
    dash: 2,
    hops: 1,
    cooldown: 7,
    enragedCooldown: 4,
  },
  machine: {
    name: 'SURCHARGE',
    ring: 12,
    waves: 2,
    waveDelay: 0.42,
    spin: 0.28,
    speed: 11,
    damage: 15,
    kind: 'orb',
    color: 0xffa050,
    scale: 1.15,
    dash: 1,
    hops: 0,
    cooldown: 8,
    enragedCooldown: 4.8,
  },
  metamorphe: {
    name: 'MUE EN CERCLE',
    ring: 11,
    waves: 2,
    waveDelay: 0.34,
    spin: 0.45,
    speed: 13,
    damage: 14,
    kind: 'orb',
    color: 0xffb050,
    scale: 1.05,
    dash: 1,
    hops: 1,
    cooldown: 7.6,
    enragedCooldown: 4.4,
  },
  invocateur: {
    name: 'PORTES CROISÉES',
    ring: 10,
    waves: 2,
    waveDelay: 0.36,
    spin: 0.3,
    speed: 12,
    damage: 13,
    kind: 'orb',
    color: 0x7dffc8,
    scale: 1.05,
    dash: 0,
    hops: 1,
    cooldown: 8,
    enragedCooldown: 4.8,
  },
  horloge: {
    name: 'CARILLON DE LAMES',
    ring: 10,
    waves: 2,
    waveDelay: 0.3,
    spin: 0.62,
    speed: 15,
    damage: 14,
    kind: 'sword',
    color: 0x7af0e0,
    scale: 1,
    dash: 0,
    hops: 1,
    cooldown: 7.4,
    enragedCooldown: 4.4,
  },
  // Boss secret : couronne d'anneaux violette, trois vagues croisées, ruées et sauts.
  secret: {
    name: 'COURONNE D’ABÎME',
    ring: 10,
    waves: 3,
    waveDelay: 0.3,
    spin: 0.42,
    speed: 16,
    damage: 16,
    kind: 'sword',
    color: 0xc88aff,
    scale: 1.05,
    dash: 2,
    hops: 1,
    cooldown: 6.8,
    enragedCooldown: 3.9,
  },
};

// ================================================================ BOSS DE SALLE (v1.26, étendu v1.27, v1.30 et v1.34)
// Huit gardiens courts qui ferment une salle intermédiaire : un par chapitre 1 à 7, et un second dans
// L'ABÎME (chapitre 4). Une herse tombe, le boss tombe, la herse se relève et la récompense est donnée.
// La v1.27 ajoute LE VERROU (chapitre 2, mêlée simple et lisible) et LE VEILLEUR (chapitre 3, tir).
// La v1.30 ajoute LE BRASIER (chapitre 1, zone : flambée en ligne et pluie de braises). La v1.34 ajoute
// L'ŒIL DE LA FAILLE (chapitre 4, 4-08, zone : l'ŒIL DE LA FAILLE du décor devient le gardien, regard
// balayant le sol en télégraphe, paupières qui s'ouvrent et se ferment, aveuglé par la LENTILLE DE FAILLE).
// La v1.42 ajoute LE PILON (chapitre 7, 7-03). La v1.43 ajoute LA COURONNE (chapitre 5, 5-05) : dixième gardien.
// La v1.44 ajoute LE RÉGULATEUR (chapitre 6, 6-03) : onzième gardien. La v1.46 ajoute LE CONTREPOIDS (chapitre 6, 6-09) : douzième gardien.
// La v1.47 ajoute LE SOUPIRAIL (chapitre 2, 2-09) : treizième gardien.
// La v1.49 ajoute LE FONDEUR (chapitre 3, 3-06) : quatorzième gardien.
// La v1.52 ajoute LE SONNEUR (chapitre 4, 4-04 LES CLOCHES) : quinzième gardien, l'arène des cloches.
// La v1.57 ajoute LE TAMBOUR (chapitre 3, 3-04 SOUFFLET 03) : seizième gardien.
// La v1.60 ajoute LE NOYEUR (index de chapitre 3 = chapitre 4 L'ABÎME dans levels.ts, niveau 36 = 4-07 LE SILENCE) : dix-septième gardien.
// La v1.62 ajoute LE FOURCHEUR (chapitre 1 LE PRÉLUDE, index 0, niveau 5 = 1-06 LES FOURCHES) : dix-huitième gardien.
// La v1.67 ajoute LE CARROUSEL (chapitre 5 LE PANTHÉON, index 4, niveau 47 = 5-08 LES MARCHES D'OR) : dix-neuvième gardien.
// La v1.70 ajoute L'ÉQUERRE (chapitre 6 LA MACHINE-MONDE, index 5, niveau 51 = 6-02 LES GRANDS ROUAGES) : vingtième gardien.
// La v1.72 ajoute LE MOULIN (chapitre 2 LE COFFRE, index 1, niveau 15 = 2-06 LE PÉAGE) : vingt et unième gardien.
// La v1.73 ajoute LE BATTANT (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 63 = 7-04 LE PONT DE LAMES) : vingt-deuxième gardien.
// La v1.74 ajoute LE TREUIL (chapitre 1 LE PRÉLUDE, index 0, niveau 2 = 1-03 LE CONVOYEUR) : vingt-troisième gardien.
// La v1.75 ajoute LE LINGOT (chapitre 2 LA FOURNAISE, index 2, niveau 27 = 3-08 SCORIES) : vingt-quatrième gardien.
// La v1.76 ajoute LE RESSORT (chapitre 1 LE COFFRE, index 1, niveau 17 = 2-08 LA CHAMBRE FORTE) : vingt-cinquième gardien.
// La v1.77 ajoute LE RELIQUAIRE (chapitre 4 LE PANTHÉON, index 4, niveau 43 = 5-04 LA NEF BLANCHE) : vingt-sixième gardien.
// La v1.78 ajoute LE PISTON (chapitre 1 LE PRÉLUDE, index 0, niveau 3 = 1-04 SALLE DES PISTONS) : vingt-septième gardien.
// La v1.79 ajoute LE PÊNE (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 64 = 7-05 LA SALLE DES SERRURES) : vingt-huitième gardien.
// La v1.80 ajoute LE MASSICOT (chapitre 2 LA FOURNAISE, index 2, niveau 24 = 3-05 LA COULÉE) : vingt-neuvième gardien.
// La v1.81 ajoute LE GOUFFRE (chapitre 4 L'ABÎME, index 3, niveau 35 = 4-06 SANS FOND) : trentième gardien.
// La v1.82 ajoute LE BALANCIER (chapitre 6 LA MACHINE-MONDE, index 5, niveau 53 = 6-04 LE CONVOYEUR CÉLESTE) : trente et unième gardien.
// La v1.83 ajoute LE VANTAIL (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 67 = 7-08 LA FORGE DES PORTES) : trente-deuxième gardien.
// La v1.84 ajoute LE LUSTRE (chapitre 5 LE PANTHÉON, index 4, niveau 45 = 5-06 LA COURONNE) : trente-troisième gardien.
// La v1.85 ajoute LE NOYAU (chapitre 6 LA MACHINE-MONDE, index 5, niveau 59 = 6-10 LE CŒUR DE LA MACHINE) : trente-quatrième gardien.
// La v1.86 ajoute LE LOQUET (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 68 = 7-09 LE GRAND PASSAGE) : trente-cinquième gardien.
// La v1.87 ajoute LE PIGNON (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 66 = 7-07 LE LABYRINTHE D'ÉTAIN) : trente-sixième gardien.
// La v1.88 ajoute LE MANDAT (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 69 = 7-10 LA PORTE DE CUIVRE) : trente-septième gardien.
// La v1.89 ajoute LA GÂCHETTE (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 61 = 7-02 LES PASSAGES) : trente-huitième gardien.
// La v1.90 ajoute LE TAMPON (chapitre 2 LE COFFRE, index 1, niveau 13 = 2-04 LE GRAND LIVRE) : trente-neuvième gardien.
// La v1.91 ajoute LA TUYÈRE (chapitre 3 LA FOURNAISE, index 2, niveau 29 = 3-10 CŒUR DU FOUR) : quarantième gardien.
// La v1.92 ajoute LE HUBLOT (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 60 = 7-01 LE SEUIL DE CUIVRE) : quarante et unième gardien.
// La v1.93 ajoute L'ALTERNATEUR (chapitre 6 LA MACHINE-MONDE, index 5, niveau 57 = 6-08 LA DYNAMO) : quarante-deuxième gardien.
// La v1.96 ajoute LE CIBOIRE (chapitre 7 LA PORTE DE CUIVRE, index 6, niveau 60 = 7-01 LE SEUIL DE CUIVRE) : quarante-cinquième gardien.
// Les dix salles du chapitre 7 ont déjà leur gardien : LE CIBOIRE et LE HUBLOT se relaient dans la même salle (LE CIBOIRE d'abord, LE HUBLOT ensuite).
// La v1.95 ajoute LE REMOUS (chapitre 4 L'ABÎME, index 3, niveau 38 = 4-09 LA DERNIÈRE PORTE) : quarante-quatrième gardien.
// La v1.94 ajoute LE LAMPADAIRE (chapitre 1 LE PRÉLUDE, index 0, niveau 9 = 1-10 LA VEILLE) : quarante-troisième gardien.
// Les dix niveaux 7-01 à 7-10 de LA PORTE DE CUIVRE ont déjà chacun leur gardien depuis la v1.92 ; le 42e prend donc le premier
// niveau libre de la série voisine, la 6-08 LA DYNAMO, sans déplacer aucun gardien existant.

export type RoomBossId = 'briseur' | 'oeil' | 'forge' | 'lien' | 'verrou' | 'veilleur' | 'brasier' | 'faille' | 'pilon' | 'couronne' | 'regulateur' | 'contrepoids' | 'soupirail' | 'fondeur' | 'sonneur' | 'tambour' | 'noyeur' | 'fourcheur' | 'carrousel' | 'equerre' | 'moulin' | 'battant' | 'treuil' | 'lingot' | 'ressort' | 'reliquaire' | 'piston' | 'pene' | 'massicot' | 'gouffre' | 'balancier' | 'vantail' | 'lustre' | 'noyau' | 'loquet' | 'pignon' | 'mandat' | 'gachette' | 'tampon' | 'tuyere' | 'hublot' | 'alternateur' | 'lampadaire' | 'remous' | 'ciboire';
export type RoomBossReward = 'soin' | 'munitions' | 'crane';

export interface RoomBossAttack {
  name: string;
  /** Télégraphe en secondes. */
  windup: number;
  damage: number;
  text: string;
}

export interface RoomBossDef {
  id: RoomBossId;
  name: string;
  subtitle: string;
  /** Chapitre (index 0..6) : 0 = PRÉLUDE, 1 = LE COFFRE, 2 = LA FOURNAISE, 3 = L'ABÎME (chapitre 4), 4 = LE PANTHÉON (chapitre 5), 5 = LA MACHINE-MONDE (chapitre 6), 6 = LA PORTE DE CUIVRE (chapitre 7). */
  chapter: number;
  /** Niveau (index 0..69) où se trouve la salle du boss. */
  level: number;
  hp: number;
  attackType: AttackType;
  attackTypes: AttackType[];
  attackSummary: string;
  attacks: RoomBossAttack[];
  reward: RoomBossReward;
  rewardText: string;
}

export const ROOM_BOSSES: RoomBossDef[] = [
  {
    id: 'briseur',
    name: 'LE BRISEUR',
    subtitle: 'Gardien de la salle basse',
    chapter: 3,
    level: 34,
    hp: 280,
    attackType: 'melee',
    attackTypes: ['melee', 'zone', 'controle'],
    attackSummary: 'FENDRE au contact (télégraphe 0,7 s, 14 dégâts dans 3,2 m) et RUÉE en ligne droite (0,55 s, 16 dégâts).',
    attacks: [
      { name: 'FENDRE', windup: 0.7, damage: 14, text: 'Frappe circulaire de 3,2 m autour de lui ; recule ou saute.' },
      { name: 'RUÉE', windup: 0.55, damage: 16, text: 'Charge de 11 m à 14 m/s dans l’axe verrouillé (trait rouge) ; s’arrête au mur.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  {
    id: 'oeil',
    name: 'L’ŒIL DE SALLE',
    subtitle: 'Sentinelle du Panthéon',
    chapter: 4,
    level: 48,
    hp: 270,
    attackType: 'tir',
    attackTypes: ['tir', 'zone', 'controle'],
    attackSummary: 'SALVE de cinq orbes parables (0,6 s, 8 dégâts chacune) et VISÉE perçante (0,9 s, 20 m/s, 14 dégâts).',
    attacks: [
      { name: 'SALVE', windup: 0.6, damage: 8, text: 'Cinq orbes en éventail, parables.' },
      { name: 'VISÉE', windup: 0.9, damage: 14, text: 'Orbe rapide à 20 m/s dans l’axe du trait rouge, parable.' },
    ],
    reward: 'munitions',
    rewardText: 'Recharge complète des armes à feu',
  },
  {
    id: 'forge',
    name: 'LA FORGE',
    subtitle: 'Cœur de la Machine-Monde',
    chapter: 5,
    level: 56,
    hp: 320,
    attackType: 'zone',
    attackTypes: ['zone', 'tir', 'controle'],
    attackSummary: 'PLUIE de quatre orbes tombant du plafond (0,7 s, 10 dégâts chacune) et ANNEAU au sol de 9,5 m (0,8 s, 12 dégâts).',
    attacks: [
      { name: 'PLUIE', windup: 0.7, damage: 10, text: 'Quatre cercles verrouillés autour du joueur, orbes parables tombant du plafond.' },
      { name: 'ANNEAU', windup: 0.8, damage: 12, text: 'Onde de choc au sol de 9,5 m ; sauter ou dash pour la franchir.' },
    ],
    reward: 'crane',
    rewardText: 'Crâne d’or si le niveau en cache un, sinon soin +40 PV',
  },
  {
    id: 'lien',
    name: 'LE LIEN',
    subtitle: 'Verrou de la Porte de Cuivre',
    chapter: 6,
    level: 65,
    hp: 300,
    attackType: 'controle',
    attackTypes: ['controle', 'tir', 'zone'],
    attackSummary: 'ATTRACTION (0,7 s, tire le joueur à 5,2 m/s pendant 1 s, 4 dégâts par 0,5 s) et trois orbes parables (0,5 s, 8 dégâts). Se téléporte toutes les 4 s.',
    attacks: [
      { name: 'ATTRACTION', windup: 0.7, damage: 4, text: 'Cercle d’alerte de 14 m, tire le joueur vers lui à 5,2 m/s pendant 1 s (4 dégâts par 0,5 s) ; le dash ou un mur rompt l’attraction.' },
      { name: 'ORBES', windup: 0.5, damage: 8, text: 'Trois orbes en éventail, parables.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.27 : la herse arrive dès le début du jeu (chapitres 2 et 3)
  {
    id: 'verrou',
    name: 'LE VERROU',
    subtitle: 'Gardien du Coffre',
    chapter: 1,
    level: 16,
    hp: 190,
    attackType: 'melee',
    attackTypes: ['melee', 'zone'],
    attackSummary: 'FRAPPE au contact (télégraphe 0,8 s, 12 dégâts dans 3,4 m) et CHARGE en ligne droite (0,6 s, 12 dégâts).',
    attacks: [
      { name: 'FRAPPE', windup: 0.8, damage: 12, text: 'Coup de verrou circulaire de 3,4 m autour de lui ; recule ou saute.' },
      { name: 'CHARGE', windup: 0.6, damage: 12, text: 'Charge de 9 m à 12 m/s dans l’axe verrouillé (trait rouge) ; s’arrête au mur.' },
    ],
    reward: 'munitions',
    rewardText: 'Recharge complète des armes à feu',
  },
  {
    id: 'veilleur',
    name: 'LE VEILLEUR',
    subtitle: 'Œil de l’Abîme',
    chapter: 2,
    level: 28,
    hp: 210,
    attackType: 'tir',
    attackTypes: ['tir', 'zone'],
    attackSummary: 'TRIO de trois orbes parables (0,7 s, 7 dégâts chacune) et REGARD perçant (0,85 s, orbe rapide 18 m/s, 12 dégâts).',
    attacks: [
      { name: 'TRIO', windup: 0.7, damage: 7, text: 'Trois orbes en éventail, parables.' },
      { name: 'REGARD', windup: 0.85, damage: 12, text: 'Orbe rapide à 18 m/s dans l’axe du trait rouge, parable.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.30 : le Prélude a son gardien (chapitre 1, flammes et braises)
  {
    id: 'brasier',
    name: 'LE BRASIER',
    subtitle: 'Bouche du Prélude',
    chapter: 0,
    level: 8,
    hp: 260,
    attackType: 'zone',
    attackTypes: ['zone', 'melee'],
    attackSummary: 'FLAMBÉE en ligne droite (télégraphe 0,8 s, trait de 12 m sur 2,2 m de large, 12 dégâts) et BRAISES : trois cercles verrouillés (0,9 s), orbes de feu parables (10 dégâts chacune).',
    attacks: [
      { name: 'FLAMBÉE', windup: 0.8, damage: 12, text: 'Trait de feu de 12 m sur 2,2 m de large dans l’axe verrouillé (trait orange au sol) ; sors du trait ou saute par-dessus.' },
      { name: 'BRAISES', windup: 0.9, damage: 10, text: 'Trois cercles verrouillés autour du joueur, braises parables tombant du plafond.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.34 : l'Abîme a son second gardien (chapitre 4, 4-08) — l'ŒIL DE LA FAILLE du décor
  {
    id: 'faille',
    name: 'L’ŒIL DE LA FAILLE',
    subtitle: 'Gardien de l’Abîme',
    chapter: 3,
    level: 37,
    hp: 300,
    attackType: 'zone',
    attackTypes: ['zone', 'tir'],
    attackSummary:
      'PAUPIÈRES fermées = invulnérable ; REGARD balayant le sol (télégraphe 1,5 s, bande de 2,6 m, 14 dégâts) ; casse la LENTILLE DE FAILLE pour l’aveugler 6 s et l’ouvrir aux dégâts.',
    attacks: [
      {
        name: 'REGARD',
        windup: 1.5,
        damage: 14,
        text: 'Le regard balaie le sol de gauche à droite : bande de 2,6 m de large verrouillée à la hauteur du joueur (quatre cercles cyan au sol) ; sors de la bande avant la frappe.',
      },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.42 : la Porte de Cuivre a un second gardien (chapitre 7, 7-03) — LE PILON
  {
    id: 'pilon',
    name: 'LE PILON',
    subtitle: 'Broyeur de la Porte de Cuivre',
    chapter: 6,
    level: 62,
    hp: 330,
    attackType: 'zone',
    attackTypes: ['zone', 'melee'],
    attackSummary: 'PLUIE DE CUIVRE : cinq orbes parables autour du joueur (télégraphe 0,75 s, 11 dégâts chacune) et COUP DE PILON : anneau au sol de 8,5 m (0,85 s, 12 dégâts).',
    attacks: [
      { name: 'PLUIE DE CUIVRE', windup: 0.75, damage: 11, text: 'Cinq orbes de cuivre tombent du plafond autour du joueur, parables.' },
      { name: 'COUP DE PILON', windup: 0.85, damage: 12, text: 'Anneau au sol de 8,5 m autour de lui ; recule ou saute hors de l’anneau.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.43 : le Panthéon a un second gardien (chapitre 5, 5-05) — LA COURONNE
  {
    id: 'couronne',
    name: 'LA COURONNE',
    subtitle: 'Cime du Panthéon',
    chapter: 4,
    level: 44,
    hp: 290,
    attackType: 'zone',
    attackTypes: ['melee', 'zone'],
    attackSummary: 'RUÉE DORÉE en ligne droite (télégraphe 0,6 s, 14 m/s sur 12 m au plus, 14 dégâts) et PLUIE D’OR : trois cercles verrouillés autour du joueur (0,8 s), orbes parables (10 dégâts chacune).',
    attacks: [
      { name: 'RUÉE DORÉE', windup: 0.6, damage: 14, text: 'Charge de 12 m à 14 m/s dans l’axe verrouillé (trait doré) ; s’arrête au mur, un pas de côté suffit.' },
      { name: 'PLUIE D’OR', windup: 0.8, damage: 10, text: 'Trois cercles dorés verrouillés autour du joueur, orbes parables tombant du plafond.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.44 : la Machine-Monde a un second gardien (chapitre 6, 6-03) — LE RÉGULATEUR
  {
    id: 'regulateur',
    name: 'LE RÉGULATEUR',
    subtitle: 'Régulateur de la Machine-Monde',
    chapter: 5,
    level: 52,
    hp: 310,
    attackType: 'tir',
    attackTypes: ['tir', 'melee'],
    attackSummary: 'BALAYAGE : cinq orbes parables en éventail (télégraphe 0,7 s, 8 dégâts chacune, 17 m/s) et PRESSE : charge en ligne droite (0,6 s, 13 m/s sur 10 m au plus, 13 dégâts, poussée 6 m/s).',
    attacks: [
      { name: 'BALAYAGE', windup: 0.7, damage: 8, text: 'Cinq orbes en éventail, parables, lancées dans l’axe du joueur ; un pas de côté ou une parade suffit.' },
      { name: 'PRESSE', windup: 0.6, damage: 13, text: 'Charge de 10 m à 13 m/s dans l’axe verrouillé (trait turquoise) ; s’arrête au mur, un pas de côté suffit.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.46 : la Machine-Monde a un troisième gardien (chapitre 6, 6-09) — LE CONTREPOIDS
  {
    id: 'contrepoids',
    name: 'LE CONTREPOIDS',
    subtitle: 'Poids suspendu de la Machine-Monde',
    chapter: 5,
    level: 58,
    hp: 315,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'BALAYAGE : le poids traverse toute la largeur de la nef (télégraphe 0,9 s, bande au sol, 16 dégâts au passage) et CHARGE : quatre poids largués du plafond (télégraphe 0,7 s, cercles au sol, 12 dégâts chacun).',
    attacks: [
      { name: 'BALAYAGE', windup: 0.9, damage: 16, text: 'Bande de télégraphe sur toute la largeur de la nef (0,9 s), puis le poids traverse lentement la salle : 16 dégâts au passage.' },
      { name: 'CHARGE', windup: 0.7, damage: 12, text: 'Quatre cercles tirés dans la salle (0,7 s), puis les poids tombent du plafond : 12 dégâts chacun.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.47 : LE COFFRE a un deuxième gardien (chapitre 2, 2-09) — LE SOUPIRAIL
  {
    id: 'soupirail',
    name: 'LE SOUPIRAIL',
    subtitle: 'Soufflets de froid du Coffre',
    chapter: 1,
    level: 18,
    hp: 300,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'SOUFFLE DE GIVRE : trois bouches de ventilation fixes crachent à tour de rôle un cône de froid (télégraphe 1,0 s, 12 m de long sur 11 m de large, 14 dégâts et fort recul sur 0,5 s, un seul coup par souffle) ; le cône laisse au sol une flaque de givre 6 s qui ralentit de moitié. Entre deux séries de trois souffles, il s’ouvre 1,4 s (dégâts ×1,5) puis recharge 1,6 à 2,2 s.',
    attacks: [
      { name: 'SOUFFLE DE GIVRE', windup: 1.0, damage: 14, text: 'Cône au sol depuis une des trois bouches (télégraphe 1,0 s, 12 m de long sur 11 m de large), puis le froid sort pendant 0,5 s : 14 dégâts et fort recul, un seul coup par souffle. Le cône laisse une flaque de givre 6 s : on y glisse, vitesse réduite de moitié, sans dégâts.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.49 : LA FOURNAISE a un deuxième gardien (chapitre 3, 3-06) — LE FONDEUR
  {
    id: 'fondeur',
    name: 'LE FONDEUR',
    subtitle: 'Fondeur de la Fournaise',
    chapter: 2,
    level: 25,
    hp: 320,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'JET DE FONTE : deux jets en ligne de suite (télégraphe 0,9 s, 9 m de long sur 2,6 m de large, 13 dégâts et recul, un seul coup par jet). Puis BAIN DE FONTE : télégraphe 1,2 s (les trois plaques froides de la salle s’allument en bleu clair), le sol brûle 2,0 s : 9 dégâts toutes les 0,6 s hors des trois plaques froides (1,8 m chacune). Après le bain, il s’ouvre 1,6 s (anneau doré, dégâts ×1,5), puis recharge 1,4 à 2,0 s avant la série suivante.',
    attacks: [
      { name: 'JET DE FONTE', windup: 0.9, damage: 13, text: 'Bande de 9 m de long sur 2,6 m de large devant lui, direction verrouillée au début de l’armement (télégraphe 0,9 s, quatre cercles orange au sol) ; le jet de fonte sort 0,5 s : 13 dégâts et recul, un seul coup par jet. Deux jets d’affilée.' },
      { name: 'BAIN DE FONTE', windup: 1.2, damage: 9, text: 'Toute la salle brûle 2,0 s : hors des trois plaques froides (cercles bleu clair de 1,8 m), le joueur prend 9 dégâts toutes les 0,6 s. Les trois plaques s’allument pendant le télégraphe de 1,2 s. Puis le fondeur s’ouvre 1,6 s (dégâts ×1,5).' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.52 : l'Abîme a un troisième gardien (chapitre 4, 4-04 LES CLOCHES) — LE SONNEUR
  {
    id: 'sonneur',
    name: 'LE SONNEUR',
    subtitle: 'Sonneur des cloches noyées',
    chapter: 3,
    level: 33,
    hp: 320,
    attackType: 'zone',
    attackTypes: ['zone', 'tir'],
    attackSummary: 'VOLÉE DE CLOCHE : cinq orbes parables en éventail (télégraphe 0,9 s, 8 dégâts chacune, 16 m/s) et GLAS : les quatre cloches de l’arène sonnent (télégraphe 1,1 s, cercle de 3,4 m sous chaque cloche, 14 dégâts) ; récupération 1,5 s (dégâts ×1,5, anneau doré).',
    attacks: [
      { name: 'VOLÉE DE CLOCHE', windup: 0.9, damage: 8, text: 'Cinq orbes violettes en éventail, parables, lancées dans l’axe verrouillé du joueur ; quatre cercles violets marquent l’axe.' },
      { name: 'GLAS', windup: 1.1, damage: 14, text: 'Les quatre cloches suspendues de l’arène sonnent : un cercle violet grandit sous chacune (1,0 m à 3,4 m) ; qui se tient à moins de 3,4 m d’une cloche prend 14 dégâts et un recul, un seul coup par GLAS. Puis il s’ouvre 1,5 s (anneau doré, dégâts ×1,5).' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.57 : LA FOURNAISE a un troisième gardien (chapitre 3, 3-04 SOUFFLET 03) — LE TAMBOUR
  {
    id: 'tambour',
    name: 'LE TAMBOUR',
    subtitle: 'Tambour des cloches sombres',
    chapter: 2,
    level: 23,
    hp: 315,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'BATTUE : deux cercles au sol (sous lui 2,4 m, sur la position verrouillée du joueur 3,2 m ; télégraphe 1,0 s, 15 dégâts et recul, un seul coup) et BANDE : 16 m de long sur 2,6 m de large dans l’axe verrouillé (télégraphe 0,95 s, 12 dégâts et recul, un seul coup) ; récupération 1,4 s (dégâts ×1,5, anneau doré).',
    attacks: [
      { name: 'BATTUE', windup: 1.0, damage: 15, text: 'Cercle de 2,4 m sous le gardien et cercle de 3,2 m sur la position verrouillée du joueur (télégraphe 1,0 s, cercles ambre à liseré sombre) ; le tambour frappe : 15 dégâts et recul dans un des cercles, un seul coup par BATTUE.' },
      { name: 'BANDE', windup: 0.95, damage: 12, text: 'Bande de 16 m de long sur 2,6 m de large dans l’axe verrouillé au début de l’armement (télégraphe 0,95 s, cinq cercles ambre à liseré sombre) ; la bande frappe : 12 dégâts et recul, un seul coup par BANDE. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5).' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.60 : L'ABÎME (chapitre 4, index 3) a un quatrième gardien (niveau 36 = 4-07 LE SILENCE) — LE NOYEUR
  {
    id: 'noyeur',
    name: 'LE NOYEUR',
    subtitle: 'Noyeur du silence',
    chapter: 3,
    level: 36,
    hp: 325,
    attackType: 'zone',
    attackTypes: ['zone', 'controle'],
    attackSummary: 'MARÉE : quatre cercles bleus (télégraphe 0,95 s : 2,4 / 4,6 / 6,8 / 9,0 m), puis une onde part de lui de 2,4 à 9,0 m en 1,0 s (12 dégâts au passage du front, un saut l’évite) et BOURBIER : quatre cercles verrouillés de 1,9 m (télégraphe 1,0 s, 11 dégâts, un seul coup). À 50 % de ses PV ou moins, CRUE (télégraphe 1,0 s, cercle de 1,4 à 9,0 m) : phase 2, il gagne NOYADE (cercle de 3,4 m sur ta position, télégraphe 1,05 s, 15 dégâts) et recharge plus vite (1,3 à 1,8 s au lieu de 1,6 à 2,2 s) ; récupération 1,4 s (dégâts ×1,5, anneau doré).',
    attacks: [
      { name: 'MARÉE', windup: 0.95, damage: 12, text: 'Quatre cercles bleus à 2,4 / 4,6 / 6,8 / 9,0 m (télégraphe 0,95 s, liseré sombre) ; l’onde part de lui et grandit de 2,4 à 9,0 m en 1,0 s : 12 dégâts non parables au passage du front, un seul coup par MARÉE. Sauter (pieds à 0,85 m ou plus) ou sortir des 9,0 m l’évite.' },
      { name: 'BOURBIER', windup: 1.0, damage: 11, text: 'Quatre cercles de 1,9 m verrouillés au sol (sous le joueur puis trois autour, télégraphe 1,0 s, bleu clair à liseré sombre) ; un seul coup de 11 dégâts non parables si tu te tiens dans l’un d’eux.' },
      { name: 'NOYADE', windup: 1.05, damage: 15, text: 'Phase 2 seulement : cercle de 3,4 m verrouillé sur ta position (télégraphe 1,05 s, bleu profond à liseré sombre) ; 15 dégâts non parables si tu restes dedans. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5).' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.62 : LE PRÉLUDE a un deuxième gardien (chapitre 1, index 0, 1-06 LES FOURCHES) — LE FOURCHEUR
  {
    id: 'fourcheur',
    name: 'LE FOURCHEUR',
    subtitle: 'Gardien des fourches',
    chapter: 0,
    level: 5,
    hp: 285,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'FOURCHE : deux branches rouges en V (±0,42 rad autour de l’axe verrouillé, télégraphe 1,0 s, 14 m de long sur 2,2 m de large chacune, 13 dégâts) et POINTE : un cercle rouge de 2,8 m verrouillé sur ta position (télégraphe 0,95 s, 12 dégâts) ; récupération 1,4 s (dégâts ×1,5, anneau doré), recharge 1,6 à 2,2 s.',
    attacks: [
      { name: 'FOURCHE', windup: 1.0, damage: 13, text: 'Deux branches en V depuis le gardien (±0,42 rad autour de l’axe verrouillé, 14 m de long sur 2,2 m de large chacune ; télégraphe 1,0 s, cercles rouges 0xff5a6a à liseré sombre, quatre par branche à 2, 6, 10 et 14 m, seuls ceux posés sur le sol de la salle sont dessinés, huit au plus) ; 13 dégâts non parables dans une branche, un seul coup par FOURCHE. Un pas de côté ou le dash vers le gardien l’évite.' },
      { name: 'POINTE', windup: 0.95, damage: 12, text: 'Cercle de 2,8 m verrouillé sur ta position (télégraphe 0,95 s, cercle rouge à liseré sombre) ; 12 dégâts non parables si tu restes dedans. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5).' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.67 : LE PANTHÉON a un troisième gardien (chapitre 5, index 4, 5-08 LES MARCHES D'OR) — LE CARROUSEL
  {
    id: 'carrousel',
    name: 'LE CARROUSEL',
    subtitle: 'Carrousel des marches d’or',
    chapter: 4,
    level: 47,
    hp: 300,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'RONDE : la meule fait le tour du pourtour de l’arène (télégraphe 1,0 s, six cercles rose sur l’ellipse mesurée entre les murs et la herse ; tour complet en 2,4 s, 15 dégâts au passage dans 1,9 m, le centre est sûr) et COUPE : cercle rose de 3,4 m sous le gardien (télégraphe 0,85 s, 13 dégâts) ; récupération 1,4 s, recharge 1,6 à 2,2 s.',
    attacks: [
      { name: 'RONDE', windup: 1.0, damage: 15, text: 'Six cercles rose 0xff8ad0 à liseré sombre répartis sur l’ellipse du pourtour de l’arène (mesurée entre les murs et la herse fermée, à 1,9 m des murs) ; puis la meule fait un tour complet de ce pourtour en 2,4 s : 15 dégâts non parables au passage si tu es à 1,9 m ou moins d’elle, un seul coup par RONDE. Le centre de la salle est sûr.' },
      { name: 'COUPE', windup: 0.85, damage: 13, text: 'Cercle rose 0xff8ad0 à liseré sombre sous le gardien, de 1,6 à 3,4 m (télégraphe 0,85 s) ; 13 dégâts non parables et un recul si tu es à 3,4 m ou moins. Puis il récupère 1,4 s (anneau doré, sans bonus de dégâts), recharge 1,6 à 2,2 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.70 : LA MACHINE-MONDE a un quatrième gardien (chapitre 6, index 5, 6-02 LES GRANDS ROUAGES) — L'ÉQUERRE
  {
    id: 'equerre',
    name: 'L’ÉQUERRE',
    subtitle: 'Mesure des grands rouages',
    chapter: 5,
    level: 51,
    hp: 305,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'AXE : deux bandes perpendiculaires de 2,2 m de large alignées sur les murs, centrées sur ta position verrouillée (télégraphe 1,0 s, 13 dégâts dans une bande) et DIAGONALE : les deux mêmes bandes tournées à 45° (télégraphe 0,9 s, 13 dégâts) ; il alterne AXE puis DIAGONALE, récupération 1,4 s (dégâts ×1,5), recharge 1,4 à 1,9 s.',
    attacks: [
      { name: 'AXE', windup: 1.0, damage: 13, text: 'Deux bandes de 2,2 m de large centrées sur ta position verrouillée au début de l’armement, l’une dans l’axe des murs, l’autre perpendiculaire (cercles vert lime 0x9cff5a au sol pendant 1,0 s) ; 13 dégâts non parables si tu restes dans une bande. Un pas de biais hors des deux bandes, ou le dash, t’évite.' },
      { name: 'DIAGONALE', windup: 0.9, damage: 13, text: 'Les deux mêmes bandes de 2,2 m de large, tournées à 45° (en X) autour de ta position verrouillée (cercles vert lime au sol pendant 0,9 s) ; 13 dégâts non parables si tu restes dans une bande. Un pas le long d’un mur, ou le dash, t’évite. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5) et recharge 1,4 à 1,9 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.72 : LE COFFRE a un troisième gardien (chapitre 2, index 1, 2-06 LE PÉAGE) — LE MOULIN
  {
    id: 'moulin',
    name: 'LE MOULIN',
    subtitle: 'Moulin du péage',
    chapter: 1,
    level: 15,
    hp: 300,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'LES AILES : deux ailes opposées de 10 m, chacune en cinq cercles de 1,0 m tous les 2,0 m, alignées sur ta direction (télégraphe 1,0 s) puis tournant autour de lui à 1,2 rad/s pendant 2,4 s (12 dégâts si une aile te touche, une fois par rotation) ; récupération 1,3 s (dégâts ×1,5), recharge 1,3 à 1,8 s.',
    attacks: [
      { name: 'LES AILES', windup: 1.0, damage: 12, text: 'Deux ailes opposées (180°) de 10 m partant du gardien, chacune dessinée par cinq cercles ambre 0xffd05a de 1,0 m (centres à 1, 3, 5, 7 et 9 m), alignées sur ta direction au début de l’armement (cercles immobiles pendant 1,0 s) ; puis elles tournent autour du gardien à 1,2 rad/s pendant 2,4 s (environ 165°) : 12 dégâts non parables si un cercle te touche (distance au centre ≤ 1,0 m, |Δy| < 2,6 m), une seule fois par rotation. Suis le secteur libre en tournant autour de lui, ou reste au-delà des 10 m. Puis il s’ouvre 1,3 s (anneau doré, dégâts ×1,5) et recharge 1,3 à 1,8 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.73 : LA PORTE DE CUIVRE a un troisième gardien (chapitre 7, index 6, 7-04 LE PONT DE LAMES) — LE BATTANT
  {
    id: 'battant',
    name: 'LE BATTANT',
    subtitle: 'Heurtoir du pont de lames',
    chapter: 6,
    level: 63,
    hp: 295,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX TEMPS au même point verrouillé : LA LAME — cinq cercles de 1,3 m le long de ta direction verrouillée, de 0,9 à 13,5 m (télégraphe 0,95 s, 11 dégâts) ; puis LE BATTANT — un grand cercle de 3,2 m sur le même point (télégraphe 0,9 s, 14 dégâts) ; récupération 1,3 s (dégâts ×1,5), recharge 1,4 à 1,9 s.',
    attacks: [
      { name: 'LA LAME', windup: 0.95, damage: 11, text: 'Cinq cercles orange-rouge 0xff8a5a à liseré sombre de 1,3 m, centrés à 2,2, 4,7, 7,2, 9,7 et 12,2 m du gardien le long de la direction vers ta position verrouillée au début de l’armement (cercles immobiles pendant 0,95 s) ; 11 dégâts non parables si tu restes dans un cercle (distance au centre ≤ 1,3 m, |Δy| < 2,6 m). Les cercles au-delà de la herse ou dans un bloc ne comptent pas. Un pas de côté de plus de 1,3 m hors du couloir t’évite.' },
      { name: 'LE BATTANT', windup: 0.9, damage: 14, text: 'Juste après LA LAME, un grand cercle orange-rouge 0xff8a5a de 3,2 m centré sur le même point verrouillé, qui grandit de 1,2 à 3,2 m pendant 0,9 s ; 14 dégâts non parables si tu es dans le cercle à la fin (|Δy| < 2,6 m). Le point verrouillé ne change pas entre les deux temps : éloigne-toi de plus de 3,2 m de ce point ou enchaîne un dash. Puis il s’ouvre 1,3 s (anneau doré, dégâts ×1,5) et recharge 1,4 à 1,9 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.74 : LE PRÉLUDE (chapitre 1, index 0) a un troisième gardien, 1-03 LE CONVOYEUR (niveau 2) — LE TREUIL
  {
    id: 'treuil',
    name: 'LE TREUIL',
    subtitle: 'Treuil du convoyeur',
    chapter: 0,
    level: 2,
    hp: 290,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ALTERNÉES : LA CORDE — six cercles de 1,4 m à 3,6 m autour de lui tous les 60° (télégraphe 1,0 s, 12 dégâts ; le centre et l’extérieur sont sûrs) ; LA MANILLE — un cercle de 2,6 m sous lui et un cercle de 3,0 m sur ta position verrouillée (télégraphe 0,95 s, 13 dégâts) ; récupération 1,3 s (dégâts ×1,5), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LA CORDE', windup: 1.0, damage: 12, text: 'Six cercles bleu acier 0x8ad8ff à liseré sombre de 1,4 m, centrés à 3,6 m de lui tous les 60° (ils grandissent de 0,8 à 1,4 m pendant 1,0 s) ; 12 dégâts non parables si tu es dans un des six cercles à la fin (distance au centre ≤ 1,4 m, |Δy| < 2,6 m). Le centre (à 2,2 m de lui ou moins) et l’extérieur (à plus de 5,0 m) ne craignent rien : reste collé à lui ou recule au-delà de 5,0 m. Puis il s’ouvre 1,3 s (anneau doré, dégâts ×1,5).' },
      { name: 'LA MANILLE', windup: 0.95, damage: 13, text: 'Un cercle bleu acier 0x8ad8ff de 2,6 m centré sous lui (il grandit de 1,8 à 2,6 m) et un cercle de 3,0 m sur ta position verrouillée au début de l’armement (il grandit de 1,6 à 3,0 m) pendant 0,95 s ; 13 dégâts non parables si tu es dans l’un des deux à la fin (|Δy| < 2,6 m). Sors du cercle verrouillé et éloigne-toi de plus de 2,6 m de lui, ou dash hors du cercle. Puis il s’ouvre 1,3 s (anneau doré, dégâts ×1,5).' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.75 : LA FOURNAISE (chapitre 2, index 2) a un troisième gardien, 3-08 SCORIES (niveau 27) — LE LINGOT
  {
    id: 'lingot',
    name: 'LE LINGOT',
    subtitle: 'Lingot de scories',
    chapter: 2,
    level: 27,
    hp: 300,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE : LA COULÉE — un cercle de 4,2 m (rayon fixe) verrouillé sur ta position (télégraphe 1,1 s, 12 dégâts) ; récupération 1,3 s (dégâts ×1,5), recharge 1,6 à 2,2 s.',
    attacks: [
      { name: 'LA COULÉE', windup: 1.1, damage: 12, text: 'Un cercle or 0xffb050 à liseré sombre de 4,2 m, centré sur ta position verrouillée au début de l’armement et de rayon fixe (il ne grandit pas) pendant 1,1 s ; 12 dégâts non parables si tu es dans le cercle à la fin (distance au centre ≤ 4,2 m, |Δy| < 2,6 m). Sors du cercle à pied ou dash dehors. Puis il s’ouvre 1,3 s (anneau doré, dégâts ×1,5).' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.76 : LE COFFRE (chapitre 1, index 1) a un quatrième gardien, 2-08 LA CHAMBRE FORTE (niveau 17) — LE RESSORT
  {
    id: 'ressort',
    name: 'LE RESSORT',
    subtitle: 'Presse à poutre',
    chapter: 1,
    level: 17,
    hp: 260,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE : LA POUTRE — une bande de 2,4 m de large (1,2 m de part et d’autre de l’axe) et de 14,0 m de long, tendue de lui vers ta position verrouillée (télégraphe 1,1 s, 13 dégâts) ; récupération 1,3 s (dégâts ×1,5), recharge 1,6 à 2,2 s.',
    attacks: [
      { name: 'LA POUTRE', windup: 1.1, damage: 13, text: 'Une bande acier 0xa0c8ff à liseré sombre, de 2,4 m de large (1,2 m de part et d’autre de l’axe) et de 14,0 m de long, tendue de lui vers ta position verrouillée au début de l’armement (six cercles de 1,4 m la marquent au sol), pendant 1,1 s ; 13 dégâts non parables si tu es dans la bande à la fin (à 1,2 m ou moins de l’axe, entre lui et 14,0 m, |Δy| < 2,6 m). Fais un pas de côté hors de la bande. Puis il s’ouvre 1,3 s (anneau doré, dégâts ×1,5).' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.77 : LE PANTHÉON (chapitre 4, index 4) a un quatrième gardien, 5-04 LA NEF BLANCHE (niveau 43) — LE RELIQUAIRE
  {
    id: 'reliquaire',
    name: 'LE RELIQUAIRE',
    subtitle: 'Châsse d’or de la nef',
    chapter: 4,
    level: 43,
    hp: 310,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX TEMPS AU MÊME POINT : LA RELIQUE — un cercle d’or blanc 0xffe9b0 de 3,2 m verrouillé sur ta position (télégraphe 1,0 s, 12 dégâts) ; puis LA RIPOSTE — le même cercle 0,5 s plus tard (0,35 s de frappe entre les deux, 11 dégâts) ; récupération 1,5 s (dégâts ×1,5), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LA RELIQUE', windup: 1.0, damage: 12, text: 'Un cercle or blanc 0xffe9b0 à liseré sombre de 3,2 m, centré sur ta position verrouillée au début de l’armement et de rayon fixe pendant 1,0 s ; 12 dégâts non parables si tu es dans le cercle à la fin (distance au centre ≤ 3,2 m, |Δy| < 2,6 m). Sors du cercle à pied ou dash dehors, et reste dehors : le même point frappe une seconde fois.' },
      { name: 'LA RIPOSTE', windup: 0.5, damage: 11, text: '0,35 s après LA RELIQUE, le même cercle 0xffe9b0 de 3,2 m se rallume au même point verrouillé pendant 0,5 s ; 11 dégâts non parables si tu es dedans à la fin. Puis il s’ouvre 1,5 s (anneau doré, dégâts ×1,5), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.78 : LE PRÉLUDE (chapitre 0, index 0) a un quatrième gardien, 1-04 SALLE DES PISTONS (niveau 3) — LE PISTON
  {
    id: 'piston',
    name: 'LE PISTON',
    subtitle: 'Vérin de la salle des pistons',
    chapter: 0,
    level: 3,
    hp: 305,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ALTERNÉES : LA PRESSE — un cercle cuivre 0xff8a3c de 3,0 m verrouillé sur ta position (télégraphe 1,0 s, 13 dégâts) ; LE REFOULEMENT — un anneau cuivre 0xff8a3c centré sur ta position, rayon intérieur 1,4 m et extérieur 4,6 m (télégraphe 1,1 s, 14 dégâts dans la couronne) ; récupération 1,4 s (dégâts ×1,5), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LA PRESSE', windup: 1.0, damage: 13, text: 'Un cercle cuivre 0xff8a3c à liseré sombre de 3,0 m, centré sur ta position verrouillée au début de l’armement et de rayon fixe pendant 1,0 s ; 13 dégâts non parables si tu es dans le cercle à la fin (distance au centre ≤ 3,0 m, |Δy| < 2,6 m). Sors du cercle à pied ou dash dehors.' },
      { name: 'LE REFOULEMENT', windup: 1.1, damage: 14, text: 'Un anneau cuivre 0xff8a3c à liseré sombre centré sur ta position verrouillée : bord intérieur 1,4 m, bord extérieur 4,6 m, pendant 1,1 s ; 14 dégâts non parables si tu es dans la couronne à la fin (1,4 m < distance au centre ≤ 4,6 m, |Δy| < 2,6 m). Le centre (≤ 1,4 m) et l’extérieur (> 4,6 m) sont sûrs : reste près de ton point de départ ou sors du grand cercle. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.79 : LA PORTE DE CUIVRE (chapitre 6, index 6) a un quatrième gardien, 7-05 LA SALLE DES SERRURES (niveau 64) — LE PÊNE
  {
    id: 'pene',
    name: 'LE PÊNE',
    subtitle: 'Verrou de la salle des serrures',
    chapter: 6,
    level: 64,
    hp: 315,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX TEMPS REVERROUILLÉS : LE VERROU — un cercle vert-de-gris 0x4affd0 de 3,0 m verrouillé sur ta position (télégraphe 1,0 s, 14 dégâts) ; puis LE CONTRE-VERROU — dès que le premier coup tombe, il reverrouille un cercle vert-de-gris 0x4affd0 de 2,8 m sur l’endroit où tu te tiens à cet instant (télégraphe 0,9 s, 15 dégâts) ; récupération 1,4 s (dégâts ×1,5), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LE VERROU', windup: 1.0, damage: 14, text: 'Un cercle vert-de-gris 0x4affd0 à liseré sombre de 3,0 m, centré sur ta position verrouillée au début de l’armement et de rayon fixe pendant 1,0 s ; 14 dégâts non parables si tu es dans le cercle à la fin (distance au centre ≤ 3,0 m, |Δy| < 2,6 m). Sors du cercle à pied ou dash dehors — mais ne t’arrête pas : le second coup reverrouille là où tu seras.' },
      { name: 'LE CONTRE-VERROU', windup: 0.9, damage: 15, text: 'Immédiatement après la frappe de LE VERROU, il reverrouille un cercle vert-de-gris 0x4affd0 de 2,8 m centré sur l’endroit où tu te trouves à cet instant, 0,9 s ; 15 dégâts non parables si tu es dedans à la fin (distance au centre ≤ 2,8 m, |Δy| < 2,6 m). Continue de bouger pendant les 0,9 s : rester dehors du premier cercle ne suffit pas. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.80 : LA FOURNAISE (chapitre 2, index 2) a un cinquième gardien, 3-05 LA COULÉE (niveau 24) — LE MASSICOT
  {
    id: 'massicot',
    name: 'LE MASSICOT',
    subtitle: 'Massicot de la coulée',
    chapter: 2,
    level: 24,
    hp: 310,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ALTERNÉES : LE COULOIR — deux rangées parallèles de quatre cercles cuivre 0xffb050 de 1,5 m de part et d’autre de l’axe gardien → point verrouillé, à 2,4 m de l’axe, de 2,5 à 13,6 m (télégraphe 1,0 s, 13 dégâts ; le centre et l’extérieur sont sûrs) ; LE POINÇON — un cercle cuivre 0xffb050 de 3,2 m verrouillé sur ta position (télégraphe 0,9 s, 15 dégâts) ; récupération 1,4 s (dégâts ×1,5), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LE COULOIR', windup: 1.0, damage: 13, text: 'Deux rangées parallèles de quatre cercles cuivre 0xffb050 à liseré sombre de 1,5 m, centrées à 2,5, 6,2, 9,9 et 13,6 m du gardien le long de l’axe vers ta position verrouillée au début de l’armement, chacune décalée de 2,4 m de part et d’autre de l’axe (cercles immobiles pendant 1,0 s) ; 13 dégâts non parables si tu restes dans un des huit cercles (distance au centre ≤ 1,5 m, |Δy| < 2,6 m). Le couloir central (à moins de 0,9 m de l’axe) et l’extérieur (à plus de 3,9 m de l’axe) sont sûrs : reste sur l’axe ou fais un pas de côté hors des rangées.' },
      { name: 'LE POINÇON', windup: 0.9, damage: 15, text: 'Un cercle cuivre 0xffb050 à liseré sombre de 3,2 m, centré sur ta position verrouillée au début de l’armement et de rayon fixe pendant 0,9 s ; 15 dégâts non parables si tu es dans le cercle à la fin (distance au centre ≤ 3,2 m, |Δy| < 2,6 m). Sors du cercle à pied ou dash dehors. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.81 : L'ABÎME (chapitre 4, index 3) a un cinquième gardien, 4-06 SANS FOND (niveau 35) — LE GOUFFRE
  {
    id: 'gouffre',
    name: 'LE GOUFFRE',
    subtitle: 'Gouffre sans fond',
    chapter: 3,
    level: 35,
    hp: 305,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ALTERNÉES : LES RIVES — deux bandes bleu nuit 0x6a9aff de 3,0 m le long des deux murs latéraux de l’arène (télégraphe 1,0 s, 14 dégâts ; le centre est sûr) ; LE FOND — un cercle bleu nuit 0x6a9aff de 3,2 m verrouillé sur ta position (télégraphe 0,9 s, 15 dégâts) ; récupération 1,4 s (dégâts ×1,5), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LES RIVES', windup: 1.0, damage: 14, text: 'Deux bandes bleu nuit 0x6a9aff à liseré sombre, de 3,0 m de large le long des deux murs latéraux de l’arène (quatre cercles de 1,8 m marquent chaque bande), pendant 1,0 s ; 14 dégâts non parables si tu es à 3,0 m ou moins d’un mur latéral à la fin (|dx| ≥ demi-largeur − 3,0 m, |Δy| < 2,6 m). Le centre de la salle est sûr : reviens sur l’axe.' },
      { name: 'LE FOND', windup: 0.9, damage: 15, text: 'Un cercle bleu nuit 0x6a9aff à liseré sombre de 3,2 m, centré sur ta position verrouillée au début de l’armement et de rayon fixe pendant 0,9 s ; 15 dégâts non parables si tu es dans le cercle à la fin (distance au centre ≤ 3,2 m, |Δy| < 2,6 m). Sors du cercle à pied ou dash dehors. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.82 : LA MACHINE-MONDE (chapitre 6, index 5) a un cinquième gardien, 6-04 LE CONVOYEUR CÉLESTE (niveau 53) — LE BALANCIER
  {
    id: 'balancier',
    name: 'LE BALANCIER',
    subtitle: 'La faux du convoyeur',
    chapter: 5,
    level: 53,
    hp: 308,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ALTERNÉES : LE BALAYAGE — sept cercles or 0xffc05a de 1,7 m en éventail sur un arc de 4,6 m à ±60° devant lui (télégraphe 1,0 s, 14 dégâts) ; LE CONTRE-POIDS — un cercle or 0xffc05a de 3,2 m verrouillé sur ta position (télégraphe 0,9 s, 15 dégâts) ; récupération 1,4 s (dégâts ×1,5), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LE BALAYAGE', windup: 1.0, damage: 14, text: 'Sept cercles or 0xffc05a à liseré sombre de 1,7 m, en éventail sur un arc de 4,6 m centré sur la direction gardien → ta position verrouillée, de −60° à +60° (une marque tous les 20°), pendant 1,0 s ; 14 dégâts non parables si tu es à 1,7 m ou moins de l’une des sept marques à la fin (|Δy| < 2,6 m). Sors de l’éventail par le côté ou recule au-delà de l’arc.' },
      { name: 'LE CONTRE-POIDS', windup: 0.9, damage: 15, text: 'Un cercle or 0xffc05a à liseré sombre de 3,2 m, centré sur ta position verrouillée au début de l’armement et de rayon fixe pendant 0,9 s ; 15 dégâts non parables si tu es dans le cercle à la fin (distance au centre ≤ 3,2 m, |Δy| < 2,6 m). Sors du cercle à pied ou dash dehors. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.83 : LA PORTE DE CUIVRE (chapitre 6, index 6) a un cinquième gardien, 7-08 LA FORGE DES PORTES (niveau 67) — LE VANTAIL
  {
    id: 'vantail',
    name: 'LE VANTAIL',
    subtitle: 'La porte qui se referme',
    chapter: 6,
    level: 67,
    hp: 312,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE : LA FERMETURE — deux battants de cuivre 0xffa860 de 2,4 m, partis de 5,0 m de part et d’autre du point verrouillé sur la perpendiculaire à l’axe gardien → joueur, glissent et se referment sur lui à 1,4 m du point (télégraphe 1,1 s, 15 dégâts) ; récupération 1,4 s (dégâts ×1,5), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LA FERMETURE', windup: 1.1, damage: 15, text: 'Deux disques de cuivre 0xffa860 à liseré sombre de rayon 2,4 m, centrés sur la perpendiculaire à l’axe gardien → ta position verrouillée ; ils partent à 5,0 m de part et d’autre du point verrouillé et glissent l’un vers l’autre pendant 1,1 s pour se refermer à 1,4 m du point verrouillé. À la fin : 15 dégâts non parables si tu es dans l’un des deux battants (|Δy| < 2,6 m). Sors par le milieu de la salle : avance ou recule de plus de 2,0 m dans l’axe gardien → joueur, ou recule au-delà de 3,8 m du point verrouillé. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.84 : LE PANTHÉON (chapitre 5, index 4) a un cinquième gardien, 5-06 LA COURONNE (niveau 45) — LE LUSTRE
  {
    id: 'lustre',
    name: 'LE LUSTRE',
    subtitle: 'La couronne qui glisse',
    chapter: 4,
    level: 45,
    hp: 300,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE : LE CERCLE D’OR — un anneau de danger rouge 0xff5a4a de 11,0 m et un cercle-refuge vert 0x8affb0 de 1,7 m qui glisse du gardien vers ton point verrouillé pendant 1,2 s ; à la fin, 15 dégâts dans le danger hors du refuge (|Δy| < 2,6 m) ; récupération 1,4 s (dégâts ×1,5), recharge 1,6 à 2,1 s.',
    attacks: [
      { name: 'LE CERCLE D’OR', windup: 1.2, damage: 15, text: 'Un anneau de danger rouge 0xff5a4a de rayon 11,0 m centré sur ta position verrouillée, et un cercle-refuge vert 0x8affb0 de rayon 1,7 m qui part du gardien et glisse en ligne droite jusqu’à ton point verrouillé pendant 1,2 s (télégraphe). À la fin : 15 dégâts non parables si tu es dans le danger (à 11,0 m ou moins du point verrouillé) ET hors du refuge (à plus de 1,7 m de son centre final), |Δy| < 2,6 m. Reste dans le cercle vert, ou sors du danger au-delà de 11,0 m. Puis il s’ouvre 1,4 s (anneau doré, dégâts ×1,5), recharge 1,6 à 2,1 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.85 : LA MACHINE-MONDE (chapitre 6, index 5) a un sixième gardien, 6-10 LE CŒUR DE LA MACHINE (niveau 59) — LE NOYAU
  // Coque fermée : invulnérable hors récupération (tous les coups ricochent, comme la faille) ; il ne s'ouvre que 1,6 s après
  // chaque attaque (sans multiplicateur de dégâts) ; deux attaques alternées, la première est LE COURT-CIRCUIT.
  {
    id: 'noyau',
    name: 'LE NOYAU',
    subtitle: 'Le cœur sous scellés',
    chapter: 5,
    level: 59,
    hp: 316,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ALTERNÉES, COQUE FERMÉE (invulnérable hors récupération) : LE COURT-CIRCUIT — quatre cercles orange 0xff7a3a de 1,8 m en croix autour du point verrouillé, centres à 3,6 m (télégraphe 1,0 s, 14 dégâts) ; LES DEUX PÔLES — deux cercles cyan 0x7ae0ff de 2,8 m, l’un au point verrouillé et l’autre sur le gardien (télégraphe 1,1 s, 15 dégâts) ; récupération 1,6 s (seule fenêtre où il prend des dégâts, sans multiplicateur), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LE COURT-CIRCUIT', windup: 1.0, damage: 14, text: 'Quatre disques orange 0xff7a3a à liseré sombre de rayon 1,8 m, centrés à 3,6 m du point verrouillé : deux sur l’axe gardien → point verrouillé et deux sur sa perpendiculaire (une croix de quatre cercles autour de toi). Pendant 1,0 s. À la fin : 14 dégâts non parables si tu es dans l’un des quatre cercles (|Δy| < 2,6 m). Le centre (point verrouillé et alentour immédiat) est sûr : reste au milieu de la croix, ou sors à plus de 5,4 m du point verrouillé. Puis sa coque s’ouvre 1,6 s (anneau doré 1,5 → 2,5 m, tous les coups portent, sans multiplicateur), recharge 1,5 à 2,0 s.' },
      { name: 'LES DEUX PÔLES', windup: 1.1, damage: 15, text: 'Deux disques cyan 0x7ae0ff à liseré sombre de rayon 2,8 m : l’un centré sur ton point verrouillé, l’autre centré sur le gardien lui-même. Pendant 1,1 s. À la fin : 15 dégâts non parables si tu es dans l’un des deux cercles (|Δy| < 2,6 m). Éloigne-toi de plus de 2,8 m du point verrouillé ET de plus de 2,8 m du gardien (il garde 8 à 13 m : recule ou contourne). Puis sa coque s’ouvre 1,6 s (anneau doré, sans multiplicateur), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.86 : LA PORTE DE CUIVRE (chapitre 7, index 6) a un sixième gardien, 7-09 LE GRAND PASSAGE (niveau 68) — LE LOQUET
  // Coque fermée : invulnérable hors récupération (tous les coups ricochent, comme LE NOYAU) ; il ne s'ouvre que 1,5 s après
  // chaque attaque (sans multiplicateur de dégâts) ; une attaque, LE TOUR DE CLEF : quatre disques de cuivre tournent autour de
  // lui ; le centre (3,0 m autour du gardien) et l'extérieur (au-delà de 7,0 m) sont sûrs.
  {
    id: 'loquet',
    name: 'LE LOQUET',
    subtitle: 'La serrure qui tourne',
    chapter: 6,
    level: 68,
    hp: 322,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE, COQUE FERMÉE (invulnérable hors récupération) : LE TOUR DE CLEF — quatre disques de cuivre 0xffb050 de 2,0 m tournent autour du gardien à 5,0 m du centre (un tour de 90° en 1,2 s) pendant 1,2 s de télégraphe ; à la fin, 15 dégâts si tu es dans l’un des quatre disques ; le centre (3,0 m autour du gardien) et l’extérieur (au-delà de 7,0 m) sont sûrs ; récupération 1,5 s (seule fenêtre où il prend des dégâts, sans multiplicateur), recharge 1,5 à 2,0 s.',
    attacks: [
      { name: 'LE TOUR DE CLEF', windup: 1.2, damage: 15, text: 'Quatre disques de cuivre 0xffb050 à liseré sombre de rayon 2,0 m, dont les centres tournent autour du gardien à 5,0 m du centre (rayon de l’orbite), répartis tous les 90° : la croix des quatre disques fait un quart de tour (90°) pendant les 1,2 s du télégraphe, dans le sens des aiguilles d’une montre. À la fin : 15 dégâts non parables si tu es à 2,0 m ou moins de l’un des quatre centres à cet instant (|Δy| < 2,6 m). Le centre est sûr : à 3,0 m ou moins du gardien, aucun disque ne t’atteint ; l’extérieur aussi : au-delà de 7,0 m du gardien. Entre les deux, suis la rotation ou traverse vite l’anneau. Puis sa coque s’ouvre 1,5 s (anneau doré 1,5 → 2,5 m, tous les coups portent, sans multiplicateur), recharge 1,5 à 2,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.87 : LA PORTE DE CUIVRE (chapitre 7, index 6) a un septième gardien, 7-07 LE LABYRINTH D'ÉTAIN (niveau 66) — LE PIGNON
  // Roue dentée : une attaque, LA ROUE DENTÉE — six disques de cuivre tournent d'un sixième de tour autour du point verrouillé ;
  // le centre (2,3 m autour du point verrouillé) et l'extérieur (au-delà de 4,9 m) sont sûrs ; il prend des dégâts à tout moment.
  {
    id: 'pignon',
    name: 'LE PIGNON',
    subtitle: 'L’engrenage qui mord',
    chapter: 6,
    level: 66,
    hp: 318,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE : LA ROUE DENTÉE — six disques de cuivre 0xffc070 de 1,3 m dont les centres tournent autour du point verrouillé à 3,6 m du centre (rayon de l’anneau), répartis tous les 60° ; la roue fait un sixième de tour (60°) pendant 1,2 s de télégraphe ; à la fin, 14 dégâts si tu es à 1,3 m ou moins de l’un des six centres ; le centre (2,3 m autour du point verrouillé) et l’extérieur (au-delà de 4,9 m) sont sûrs ; récupération 1,3 s, recharge 1,6 à 2,2 s.',
    attacks: [
      { name: 'LA ROUE DENTÉE', windup: 1.2, damage: 14, text: 'Six disques de cuivre 0xffc070 à liseré sombre de rayon 1,3 m, dont les centres sont sur un anneau de 3,6 m de rayon (rayon de l’anneau) autour du point verrouillé (ta position au début de l’armement), répartis tous les 60° : la roue dentée fait un sixième de tour (60°) pendant les 1,2 s du télégraphe, dans le sens des aiguilles d’une montre. À la fin : 14 dégâts non parables si tu es à 1,3 m ou moins de l’un des six centres à cet instant (|Δy| < 2,6 m). Le centre est sûr : à 2,3 m ou moins du point verrouillé, aucune dent ne t’atteint ; l’extérieur aussi : au-delà de 4,9 m du point verrouillé. Entre les deux, reste dans le creux entre deux dents ou sors de l’anneau. Puis 1,3 s de récupération (il reste vulnérable pendant tout le combat : aucun coup ne ricoche), recharge 1,6 à 2,2 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.88 : LA PORTE DE CUIVRE (chapitre 7, index 6) a un huitième gardien, 7-10 LA PORTE DE CUIVRE (niveau 69) — LE MANDAT
  // Invocation : une attaque, LE MANDAT — trois cercles d'invocation (le point verrouillé et deux cercles latéraux à 3,4 m) ;
  // un cercle que tu tiens à la fin des 1,2 s est brisé, chaque cercle vide invoque un L'AVANCE (deux serviteurs vivants au plus) ;
  // aucun dégât direct, recharge 2,0 à 2,6 s ; il prend des dégâts à tout moment.
  {
    id: 'mandat',
    name: 'LE MANDAT',
    subtitle: 'L’ordre de la Porte',
    chapter: 6,
    level: 69,
    hp: 312,
    attackType: 'invocation',
    attackTypes: ['invocation'],
    attackSummary: 'UNE ATTAQUE : LE MANDAT — trois cercles d’invocation cuivre 0xffb050 de 1,8 m, l’un centré sur le point verrouillé (ta position au début de l’armement) et deux autres à 3,4 m de part et d’autre sur l’axe perpendiculaire ; 1,2 s de télégraphe ; à la fin, chaque cercle où aucune cible vivante ne se tient (1,8 m ou moins du centre) invoque un L’AVANCE (deux serviteurs vivants au plus à la fois) et un cercle tenu est brisé ; aucun dégât direct ; recharge 2,0 à 2,6 s.',
    attacks: [
      { name: 'LE MANDAT', windup: 1.2, damage: 0, text: 'Trois cercles d’invocation cuivre 0xffb050 à liseré sombre de rayon 1,8 m : l’un centré sur ta position au début de l’armement (le point verrouillé), les deux autres à 3,4 m de part et d’autre sur l’axe perpendiculaire à l’axe gardien → point verrouillé. À la fin des 1,2 s du télégraphe : chaque cercle où aucune cible vivante ne se tient (à 1,8 m ou moins du centre, |Δy| < 2,6 m) invoque un serviteur — un L’AVANCE — au centre du cercle, dans la limite de deux serviteurs vivants à la fois ; un cercle tenu par le joueur est brisé et n’invoque rien. Aucun dégât direct : le danger, ce sont les serviteurs. Recharge 2,0 à 2,6 s ; il reste vulnérable pendant tout le combat.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // ---- v1.89 : LA PORTE DE CUIVRE (chapitre 7, index 6) a un neuvième gardien, 7-02 LES PASSAGES (niveau 61) — LA GÂCHETTE
  // Zone : coque fermée hors récupération — tous les coups ricochent, sauf pendant la récupération (1,5 s, ou 2,4 s si la détente est bloquée) ;
  // une attaque, LE COUP DE GÂCHETTE : un grand disque cuivre 0xffc070 de 4,6 m au point verrouillé et un petit cercle
  // cliquet 0x8ce8d0 de 1,8 m à 4,0 m du gardien vers ce point ; 1,2 s de télégraphe ; à la fin, si une cible vivante tient le
  // cliquet (≤ 1,8 m), la détente est bloquée : aucun dégât et la coque s'ouvre 2,4 s ; sinon 16 dégâts dans le grand disque (≤ 4,6 m)
  // et la coque s'ouvre 1,5 s ; recharge 2,2 à 3,0 s.
  {
    id: 'gachette',
    name: 'LA GÂCHETTE',
    subtitle: 'La détente de la Porte',
    chapter: 6,
    level: 61,
    hp: 324,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE : LE COUP DE GÂCHETTE — un grand disque cuivre 0xffc070 de 4,6 m au point verrouillé (ta position au début de l’armement) et un petit cercle cliquet 0x8ce8d0 de 1,8 m à 4,0 m du gardien vers ce point ; 1,2 s de télégraphe ; à la fin, si une cible vivante se tient dans le cliquet (à 1,8 m ou moins de son centre), la détente est bloquée : aucun dégât et la coque s’ouvre 2,4 s ; sinon 16 dégâts dans le grand disque (à 4,6 m ou moins du point verrouillé) et la coque s’ouvre 1,5 s ; coque fermée hors récupération ; recharge 2,2 à 3,0 s.',
    attacks: [
      { name: 'LE COUP DE GÂCHETTE', windup: 1.2, damage: 16, text: 'Deux repères au sol pendant 1,2 s : un grand disque cuivre 0xffc070 de rayon 4,6 m centré sur ta position au début de l’armement (le point verrouillé), et un petit cercle cliquet 0x8ce8d0 de rayon 1,8 m posé à 4,0 m du gardien sur la ligne qui va de lui au point verrouillé. À la fin des 1,2 s : si le joueur ou le coéquipier se tient dans le cliquet (≤ 1,8 m de son centre, |Δy| < 2,6 m), la détente est bloquée — aucun dégât nulle part, étincelles de patine, et la coque du gardien s’ouvre 2,4 s (anneau doré 1,5 → 2,5 m, dégâts ×1,5). Sinon, 16 dégâts non parables à toute cible dans le grand disque (≤ 4,6 m du point verrouillé, |Δy| < 2,6 m), et la coque s’ouvre 1,5 s. Hors de la récupération, la coque est fermée : tous les coups ricochent. Recharge 2,2 à 3,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // v1.90 — 39e gardien de salle, chapitre 2 LE COFFRE, 2-04 LE GRAND LIVRE (niveau 13) : LE TAMPON, 318 PV.
  // Zone : coque fermée hors récupération — tous les coups ricochent, sauf pendant la récupération (1,6 s, dégâts ×1,5) ;
  // une attaque à deux temps qui se répondent, LE COUP DE TAMPON : un disque central cuivre 0xffb050 de 2,2 m au point verrouillé
  // (ta position au début de l'armement) ; 1,2 s de télégraphe ; à la fin, 15 dégâts dans le disque, puis un anneau d'encre violet
  // 0xb07cff de 2,2 à 4,6 m autour du même point s'arme 0,55 s et frappe à son tour 15 dégâts ; recharge 2,2 à 3,0 s.
  {
    id: 'tampon',
    name: 'LE TAMPON',
    subtitle: 'Le sceau du Grand Livre',
    chapter: 1,
    level: 13,
    hp: 318,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE À DEUX TEMPS : LE COUP DE TAMPON — un disque central cuivre 0xffb050 de 2,2 m centré sur ta position au début de l’armement (le point verrouillé), 1,2 s de télégraphe ; à la fin, 15 dégâts dans le disque, puis un anneau d’encre violet 0xb07cff de 2,2 à 4,6 m autour du même point s’arme 0,55 s et frappe 15 dégâts dans la bande ; pour ne rien prendre : dehors à la première frappe, puis dash à l’intérieur des 2,2 m avant la seconde ; coque fermée hors récupération ; recharge 2,2 à 3,0 s.',
    attacks: [
      { name: 'LE COUP DE TAMPON', windup: 1.2, damage: 15, text: 'Deux temps qui se répondent au même point verrouillé (ta position au début de l’armement). Premier temps : un disque central cuivre 0xffb050 de rayon 2,2 m, armé 1,2 s ; à la fin, 15 dégâts non parables à toute cible dans le disque (≤ 2,2 m, |Δy| < 2,6 m). Deuxième temps : l’anneau d’encre violet 0xb07cff , de 2,2 à 4,6 m autour du même point, s’arme 0,55 s — un anneau à 4,6 m est tracé au sol dès que le disque central a frappé ; à la fin, 15 dégâts non parables à toute cible dans la bande (plus de 2,2 m et jusqu’à 4,6 m du point verrouillé, |Δy| < 2,6 m). Pour ne rien prendre : être dehors à la première frappe, puis dash à l’intérieur des 2,2 m avant la seconde. Frappe 0,35 s, puis la coque s’ouvre 1,6 s (anneau doré 0xffe08a de 1,5 à 2,5 m, dégâts ×1,5). Hors de la récupération, la coque est fermée : tous les coups ricochent. Recharge 2,2 à 3,0 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // v1.91 — 40e gardien de salle, chapitre 3 LA FOURNAISE, 3-10 CŒUR DU FOUR (niveau 29) : LA TUYÈRE, 320 PV.
  // Zone : coque fermée hors récupération — tous les coups ricochent, sauf pendant la récupération (1,4 s, dégâts ×1,5) ;
  // LE JET DE TUYÈRE, deux temps lisibles : un cône directionnel cuivre 0xff9a40 de 6,5 m et 60° (demi-angle 30°) verrouillé vers ta position
  // au début de l'armement, 1,2 s de télégraphe, puis 15 dégâts dans le cône ; ensuite 0,55 s d'armement et trois orbes parables 0xffb050
  // (8 dégâts chacune, 14 m/s), en éventail ; frappe 0,35 s, récupération 1,4 s, recharge 2,0 à 2,8 s.
  {
    id: 'tuyere',
    name: 'LA TUYÈRE',
    subtitle: 'La gueule du four',
    chapter: 2,
    level: 29,
    hp: 320,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'UNE ATTAQUE À DEUX TEMPS : LE JET DE TUYÈRE — un cône directionnel cuivre 0xff9a40 de 6,5 m et 60° (demi-angle 30°) verrouillé vers ta position au début de l’armement, 1,2 s de télégraphe ; à la fin, 15 dégâts dans le cône (≤ 6,5 m d’elle, angle ≤ 30° avec la direction verrouillée) ; puis la tuyère s’arme 0,55 s et tire trois orbes parables 0xffb050 (8 dégâts chacune, 14 m/s) en éventail ; coque fermée hors récupération (dégâts ×1,5 pendant 1,4 s) ; recharge 2,0 à 2,8 s.',
    attacks: [
      { name: 'LE JET DE TUYÈRE', windup: 1.2, damage: 15, text: 'Deux temps lisibles. Premier temps : au début de l’armement, LA TUYÈRE verrouille la direction qui va d’elle à ta position (le point verrouillé est ta position à cet instant) ; un cône cuivre 0xff9a40 de 6,5 m de portée et de 60° (demi-angle 30°), tracé au sol par un éventail de neuf cercles, s’arme 1,2 s. À la fin : 15 dégâts non parables à toute cible dans le cône (≤ 6,5 m d’elle, angle ≤ 30° avec la direction verrouillée, |Δy| < 2,6 m). Derrière elle ou sur ses côtés, hors du cône, on ne prend rien. Deuxième temps : la tuyère s’arme 0,55 s puis tire trois orbes parables 0xffb050 en éventail (écart latéral), 8 dégâts chacune, 14 m/s : fais face et pare-les pour les lui renvoyer, ou esquive-les. Frappe 0,35 s, puis la coque s’ouvre 1,4 s (anneau doré 0xffe08a de 1,5 à 2,5 m, dégâts ×1,5). Hors de la récupération, la coque est fermée : tous les coups ricochent. Recharge 2,0 à 2,8 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // v1.92 — 41e gardien de salle, chapitre 7 LA PORTE DE CUIVRE, 7-01 LE SEUIL DE CUIVRE (niveau 60) : LE HUBLOT, 320 PV.
  // Fenêtre à casser : la coque reste fermée (tous les coups touchent la fenêtre, HUBLOT_WINDOW = 70 points) ; quand la fenêtre
  // tombe à zéro elle se brise, la coque s'ouvre 1,8 s (dégâts ×1,5, anneau doré) et la fenêtre se referme ensuite.
  // Deux attaques : LA PLAQUE DE CUIVRE (carré au sol 0xffc070 de 4,4 m de côté, 1,2 s, 16 dégâts) et LE JET DE BRAISES
  // (0,6 s d'armement, trois orbes parables 0xffc070, 8 dégâts chacune, 12 m/s) ; frappe 0,35 s, recharge 2,0 à 2,8 s.
  {
    id: 'hublot',
    name: 'LE HUBLOT',
    subtitle: 'La fenêtre du foyer',
    chapter: 6,
    level: 60,
    hp: 320,
    attackType: 'zone',
    attackTypes: ['zone', 'tir'],
    attackSummary: 'DEUX ATTAQUES ET UNE FENÊTRE À CASSER : LA PLAQUE DE CUIVRE — un carré 0xffc070 de 4,4 m de côté (demi-côté 2,2 m) centré sur ta position au début de l’armement, 1,2 s de télégraphe, 16 dégâts dans le carré (|Δx| ≤ 2,2 m, |Δz| ≤ 2,2 m, |Δy| < 2,6 m) ; LE JET DE BRAISES — 0,6 s d’armement puis trois orbes parables 0xffc070 (8 dégâts chacune, 12 m/s) en éventail ; la coque reste fermée tant que la fenêtre (hublot) n’est pas cassée : tous les coups absorbés par la fenêtre (70 points), qui se brise et ouvre la coque 1,8 s (dégâts ×1,5) avant de se refermer ; recharge 2,0 à 2,8 s.',
    attacks: [
      { name: 'LA PLAQUE DE CUIVRE', windup: 1.2, damage: 16, text: 'Un carré 0xffc070 de 4,4 m de côté (demi-côté 2,2 m), tracé au sol par un cadre carré, est centré sur ta position au début de l’armement et s’arme 1,2 s. À la fin : 16 dégâts non parables à toute cible dans le carré (|Δx| ≤ 2,2 m, |Δz| ≤ 2,2 m par rapport au point verrouillé, |Δy| < 2,6 m). Sors du carré ou contourne le cadre.' },
      { name: 'LE JET DE BRAISES', windup: 0.6, damage: 8, text: 'La fenêtre s’arme 0,6 s puis tire trois orbes parables 0xffc070 en éventail (écart latéral), 8 dégâts chacune, 12 m/s : fais face et pare-les pour les lui renvoyer, ou esquive-les. Frappe 0,35 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // v1.93 — 42e gardien de salle, chapitre 6 LA MACHINE-MONDE, 6-08 LA DYNAMO (niveau 57) : L'ALTERNATEUR, 330 PV.
  // Fenêtre à briser : après chaque attaque il récupère 1,5 s (state recover), dégâts ×1,5 et anneau doré 1,5 → 2,5 m.
  // Deux attaques en alternance : LA DÉCHARGE (disque 0xfff0a0 de 4,2 m de rayon, 1,0 s, 15 dégâts) et L'ARC (0,7 s puis trois
  // orbes parables 0xfff0a0, 9 dégâts chacune, 13 m/s) ; frappe 0,35 s, recharge 2,0 à 2,8 s.
  {
    id: 'alternateur',
    name: 'L’ALTERNATEUR',
    subtitle: 'Le rotor de la Dynamo',
    chapter: 5,
    level: 57,
    hp: 330,
    attackType: 'zone',
    attackTypes: ['zone', 'tir'],
    attackSummary: 'DEUX ATTAQUES ET UNE FENÊTRE APRÈS CHACUNE : LA DÉCHARGE — un disque 0xfff0a0 de 4,2 m de rayon centré sur ta position au début de l’armement, 1,0 s de télégraphe, 15 dégâts dans le disque (distance au centre ≤ 4,2 m, |Δy| < 2,6 m) ; L’ARC — 0,7 s d’armement puis trois orbes parables 0xfff0a0 (9 dégâts chacune, 13 m/s) en éventail ; après chaque attaque il récupère 1,5 s (dégâts ×1,5, anneau doré 1,5 → 2,5 m) ; recharge 2,0 à 2,8 s.',
    attacks: [
      { name: 'LA DÉCHARGE', windup: 1.0, damage: 15, text: 'Un disque 0xfff0a0 de 4,2 m de rayon, tracé au sol, est centré sur ta position au début de l’armement et s’arme 1,0 s. À la fin : 15 dégâts non parables à toute cible dans le disque (distance au centre ≤ 4,2 m, |Δy| < 2,6 m). Sors du disque ou saute au-dessus de l’onde.' },
      { name: 'L’ARC', windup: 0.7, damage: 9, text: 'Le rotor s’arme 0,7 s puis tire trois orbes parables 0xfff0a0 en éventail, 9 dégâts chacune, 13 m/s : fais face et pare-les pour les lui renvoyer, ou esquive-les. Frappe 0,35 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // v1.94 — 43e gardien de salle, chapitre 1 LE PRÉLUDE, 1-10 LA VEILLE (niveau 9) : LE LAMPADAIRE, 310 PV.
  // Fenêtre à briser : après chaque attaque il récupère 1,5 s (state recover), dégâts ×1,5 et anneau doré 1,5 → 2,5 m.
  // Deux attaques en alternance : LA COULURE (couronne 0xffe0a0 de 2,4 à 5,0 m autour du point verrouillé, 1,1 s, 14 dégâts dans
  // la couronne, le centre des 2,4 m est sûr) et LA FLAMBE (anneau 0xffb050 de 3,2 m autour de lui, 0,9 s, 12 dégâts) ;
  // frappe 0,35 s, recharge 2,0 à 2,8 s.
  {
    id: 'lampadaire',
    name: 'LE LAMPADAIRE',
    subtitle: 'La lampe de la Veille',
    chapter: 0,
    level: 9,
    hp: 310,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ET UNE FENÊTRE APRÈS CHACUNE : LA COULURE — une couronne 0xffe0a0 de 2,4 à 5,0 m autour de ta position au début de l’armement, 1,1 s de télégraphe, 14 dégâts dans la couronne (plus de 2,4 m et jusqu’à 5,0 m du centre, |Δy| < 2,6 m ; le centre des 2,4 m est sûr) ; LA FLAMBE — un anneau 0xffb050 de 3,2 m autour de lui, 0,9 s de télégraphe, 12 dégâts dans les 3,2 m ; après chaque attaque il récupère 1,5 s (dégâts ×1,5, anneau doré 1,5 → 2,5 m) ; recharge 2,0 à 2,8 s.',
    attacks: [
      { name: 'LA COULURE', windup: 1.1, damage: 14, text: 'Deux cercles 0xffe0a0 tracés au sol autour du point verrouillé (ta position au début de l’armement) : le cercle extérieur de 5,0 m et le cercle intérieur de 2,4 m. Pendant 1,1 s la couronne comprise entre les deux s’arme. À la fin : 14 dégâts non parables à toute cible dans la couronne (plus de 2,4 m et jusqu’à 5,0 m du point verrouillé, |Δy| < 2,6 m). Le centre des 2,4 m est sûr : reste dedans, ou sors des 5,0 m.' },
      { name: 'LA FLAMBE', windup: 0.9, damage: 12, text: 'Un disque 0xffb050 de 3,2 m de rayon centré sur lui, tracé au sol, s’arme 0,9 s. À la fin : 12 dégâts non parables à toute cible dans les 3,2 m autour de lui (|Δy| < 2,6 m). Recule hors des 3,2 m : c’est l’attaque qui punit ceux qui restent collés au gardien. Frappe 0,35 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // v1.95 — 44e gardien de salle, chapitre 4 L'ABÎME (index 3), 4-09 LA DERNIÈRE PORTE (niveau 38) : LE REMOUS, 300 PV.
  // Fenêtre à briser : après chaque attaque il récupère 1,4 s (state recover), dégâts ×1,5 et anneau doré 1,5 → 2,5 m.
  // Deux attaques en alternance : LA NOYADE (disque 0x7a4cd8 de 4,2 m au point verrouillé, 1,3 s, 16 dégâts) et LE REMOUS
  // (disque 0xb46cff de 3,6 m autour de lui, 1,0 s, 13 dégâts) ; frappe 0,35 s, recharge 2,0 à 2,8 s.
  {
    id: 'remous',
    name: 'LE REMOUS',
    subtitle: 'Le tourbillon de la Dernière Porte',
    chapter: 3,
    level: 38,
    hp: 300,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ET UNE FENÊTRE APRÈS CHACUNE : LA NOYADE — un disque 0x7a4cd8 de 4,2 m autour de ta position au début de l’armement, 1,3 s de télégraphe, 16 dégâts dans les 4,2 m ; LE REMOUS — un disque 0xb46cff de 3,6 m autour de lui, 1,0 s de télégraphe, 13 dégâts dans les 3,6 m ; après chaque attaque il récupère 1,4 s (dégâts ×1,5, anneau doré 1,5 → 2,5 m) ; recharge 2,0 à 2,8 s.',
    attacks: [
      { name: 'LA NOYADE', windup: 1.3, damage: 16, text: 'Un disque 0x7a4cd8 de 4,2 m de rayon tracé au sol autour du point verrouillé (ta position au début de l’armement), s’arme 1,3 s. À la fin : 16 dégâts non parables à toute cible dans les 4,2 m (|Δy| < 2,6 m). Sors des 4,2 m avant la fin.' },
      { name: 'LE REMOUS', windup: 1.0, damage: 13, text: 'Un disque 0xb46cff de 3,6 m de rayon centré sur lui, tracé au sol, s’arme 1,0 s. À la fin : 13 dégâts non parables à toute cible dans les 3,6 m autour de lui (|Δy| < 2,6 m). Recule hors des 3,6 m : c’est l’attaque qui punit ceux qui restent collés au gardien. Frappe 0,35 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
  // v1.96 — 45e gardien de salle, chapitre 7 LA PORTE DE CUIVRE (index 6), 7-01 LE SEUIL DE CUIVRE (niveau 60) : LE CIBOIRE, 320 PV.
  // Fenêtre à briser : après chaque attaque il récupère 1,4 s (state recover), dégâts ×1,5 et anneau doré 1,5 → 2,5 m.
  // Deux attaques en alternance : LA PATÈNE (disque 0xe8c070 de 4,0 m au point verrouillé, 1,2 s, 15 dégâts) et L'OSTENSOIR
  // (couronne 0xffe8a0 de 1,8 à 4,4 m autour de lui, 1,1 s, 13 dégâts) ; frappe 0,35 s, recharge 2,0 à 2,8 s.
  {
    id: 'ciboire',
    name: 'LE CIBOIRE',
    subtitle: 'Le vase d’or du Seuil de Cuivre',
    chapter: 6,
    level: 60,
    hp: 320,
    attackType: 'zone',
    attackTypes: ['zone'],
    attackSummary: 'DEUX ATTAQUES ET UNE FENÊTRE APRÈS CHACUNE : LA PATÈNE — un disque 0xe8c070 de 4,0 m autour de ta position au début de l’armement, 1,2 s de télégraphe, 15 dégâts dans les 4,0 m ; L’OSTENSOIR — une couronne 0xffe8a0 de 1,8 m à 4,4 m autour de lui, 1,1 s de télégraphe, 13 dégâts dans la couronne, le centre (≤ 1,8 m) et l’extérieur (> 4,4 m) sont sûrs ; après chaque attaque il récupère 1,4 s (dégâts ×1,5, anneau doré 1,5 → 2,5 m) ; recharge 2,0 à 2,8 s.',
    attacks: [
      { name: 'LA PATÈNE', windup: 1.2, damage: 15, text: 'Un disque 0xe8c070 de 4,0 m de rayon tracé au sol autour du point verrouillé (ta position au début de l’armement), s’arme 1,2 s. À la fin : 15 dégâts non parables à toute cible dans les 4,0 m (|Δy| < 2,6 m). Sors des 4,0 m avant la fin. Frappe 0,35 s.' },
      { name: 'L’OSTENSOIR', windup: 1.1, damage: 13, text: 'Une couronne 0xffe8a0 autour de lui : deux cercles au sol, bord intérieur 1,8 m et bord extérieur 4,4 m, tracés autour du gardien, s’arment 1,1 s. À la fin : 13 dégâts non parables à toute cible dans la couronne (1,8 m < distance à lui ≤ 4,4 m, |Δy| < 2,6 m). Le centre (≤ 1,8 m) et l’extérieur (> 4,4 m) sont sûrs. Frappe 0,35 s.' },
    ],
    reward: 'soin',
    rewardText: 'Soin +40 PV',
  },
];

/** Boss de salle d'un niveau (index 0..69), ou null si le niveau n'en a pas. */
export function roomBossForLevel(level: number): RoomBossDef | null {
  // v1.96 — 7-01 LE SEUIL DE CUIVRE porte deux gardiens qui se relaient : le dernier listé pour ce niveau est le premier affronté
  // (LE CIBOIRE), le précédent prend le relais à sa mort (LE HUBLOT). Pour les autres niveaux, un seul gardien est listé.
  const list = ROOM_BOSSES.filter((b) => b.level === level);
  return list.length > 0 ? list[list.length - 1]! : null;
}

/** v1.96 — Gardien qui relaie `currentId` dans le même niveau après sa mort, ou null si le niveau est terminé. */
export function roomBossFollowUp(level: number, currentId: string): RoomBossDef | null {
  const list = ROOM_BOSSES.filter((b) => b.level === level);
  const i = list.findIndex((b) => b.id === currentId);
  return i > 0 ? list[i - 1]! : null;
}

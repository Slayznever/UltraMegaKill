// Catalogue de l'arsenal : 7 familles d'armes à feu (dont l'ARC, touche 0, et le
// LANCE-CUIVRE, touche 6), 3 bras (touche B), constantes et valeurs de référence
// affichées par le guide.
// Module pur : aucun import de three ni du moteur, importable tel quel par le site.

export const RAIL_CHARGE_TIME = 16;
/** Canon à arcs (touche 0, molette). */
export const ARC_FAMILY = 5;
/** Lance-cuivre du chapitre 7 (touche 6, molette) : 6e arme à feu, 7e famille. */
export const COPPER_FAMILY = 6;
/** Famille des bras (touche B, 7-9, X). */
export const ARM_FAMILY = 7;
export const PUNCH_TIME = 0.34;
export const WEAPON_FAMILY_COUNT = 8;

// ------------------------------------------------------------ LANCE-CUIVRE
/** Munitions du lance-cuivre : réserve de fers, rechargée automatiquement. */
export const COPPER_AMMO_MAX = 6;
/** Délai entre deux fers rechargés. */
export const COPPER_RELOAD_TIME = 1.1;
/** FER CHAUD : cadence et dégâts du tir simple. */
export const COPPER_FER_COOLDOWN = 0.3;
export const COPPER_FER_DAMAGE = 7;
export const COPPER_FER_RANGE = 60;
/** FER CHAUD (alt) : double fer en éventail. */
export const COPPER_DOUBLE_COOLDOWN = 0.55;
export const COPPER_DOUBLE_DAMAGE = 5;
/** COULÉE : durée de charge pleine, dégâts par cible, cibles percées, portée, coût. */
export const COPPER_CHARGE_TIME = 0.85;
export const COPPER_COULEE_DAMAGE = 16;
export const COPPER_COULEE_PIERCE = 5;
export const COPPER_COULEE_RANGE = 80;
export const COPPER_COULEE_COOLDOWN = 0.6;
export const COPPER_COULEE_COST = 2;
/** COULÉE (alt) : fer froid rapide. */
export const COPPER_FROID_COOLDOWN = 0.4;
export const COPPER_FROID_DAMAGE = 4;
/** MARÉE DE FONTE : glob en cloche, explosion d'impact et flaque de cuivre fondu. */
export const COPPER_MAREE_COOLDOWN = 0.9;
export const COPPER_MAREE_SPEED = 24;
export const COPPER_MAREE_BURST_DAMAGE = 11;
export const COPPER_MAREE_BURST_RADIUS = 3.2;
export const COPPER_MAREE_ZONE_RADIUS = 3.4;
export const COPPER_MAREE_ZONE_TIME = 4.2;
export const COPPER_MAREE_ZONE_DPS = 4.2;

export interface WeaponFamily {
  id: string;
  index: number;
  name: string;
  /** Touche directe de la famille en jeu. */
  key: string;
  code: string;
}

/** Familles dans l'ordre des touches : 1-5, puis 6 (LANCE-CUIVRE), 0 (ARC) et B (bras). */
export const FAMILIES: WeaponFamily[] = [
  { id: 'revolver', index: 0, name: 'REVOLVER', key: '1', code: 'Digit1' },
  { id: 'shotgun', index: 1, name: 'SHOTGUN', key: '2', code: 'Digit2' },
  { id: 'nailgun', index: 2, name: 'NAILGUN', key: '3', code: 'Digit3' },
  { id: 'railcannon', index: 3, name: 'RAILCANNON', key: '4', code: 'Digit4' },
  { id: 'rocket', index: 4, name: 'ROCKET LAUNCHER', key: '5', code: 'Digit5' },
  { id: 'copper', index: COPPER_FAMILY, name: 'LANCE-CUIVRE', key: '6', code: 'Digit6' },
  { id: 'arc', index: ARC_FAMILY, name: 'ARC', key: '0', code: 'Digit0' },
  { id: 'arms', index: ARM_FAMILY, name: 'BRAS', key: 'B', code: 'KeyB' },
];

/** Noms des familles rangés par indice de famille (0..6 armes à feu, 7 bras). */
export const FAMILY_NAMES: string[] = [...FAMILIES].sort((a, b) => a.index - b.index).map((family) => family.name);

/** Touches de choix direct des bras (7, 8, 9) et de défilement (X). */
export const ARM_DIRECT_CODES = ['Digit7', 'Digit8', 'Digit9'] as const;
export const ARM_NEXT_CODE = 'KeyX';

/** Familles d'armes à feu (hors bras), rangées par indice 0..6 : sert au tirage au sort de « arme imposée ». */
export const WEAPON_FAMILY_NAMES: readonly string[] = [...FAMILIES]
  .filter((family) => family.index !== ARM_FAMILY)
  .sort((a, b) => a.index - b.index)
  .map((family) => family.name);

/** Nom lisible d'une famille d'arme (0..5), ou « ARME » si l'indice est hors liste. */
export function weaponFamilyName(family: number): string {
  return WEAPON_FAMILY_NAMES[family] ?? 'ARME';
}

/** Méthodes publiques de la classe Weapons que le catalogue appelle. */
export interface WeaponActionTarget {
  revolverShot(damage: number): void;
  marksmanShot(): void;
  piercerBeam(): void;
  throwCoin(): void;
  sharpRicochet(): void;
  slabShot(): void;
  shotgunBlast(pelletDamage: number, pellets: number): void;
  launchCore(): void;
  pumpChargeShot(): void;
  pumpCharge(): void;
  launchSaw(): void;
  jackhammerLaser(): void;
  nailShot(damage: number): void;
  magnet(): void;
  overheatShot(): void;
  jumpstartCable(): void;
  railShot(kind: 'electric' | 'screwdriver' | 'malicious'): void;
  railEmpty(): void;
  launchRocket(kind: 'freeze' | 'cannonball' | 'firestarter'): void;
  freezeRocket(): void;
  arcPrimary(): void;
  arcNova(): void;
  arcBolt(): void;
  arcStorm(): void;
  copperSlug(): void;
  copperDouble(): void;
  copperCouleeCharge(): void;
  copperFroid(): void;
  copperLob(): void;
}

export type WeaponFireFn = (w: WeaponActionTarget) => void;

export interface WeaponDef {
  family: number;
  familyName: string;
  /** Identifiant stable du mode dans le guide. */
  slug: string;
  name: string;
  color: number;
  cooldown: number;
  altCooldown: number;
  desc: string;
  fire: WeaponFireFn;
  alt: WeaponFireFn;
  /** Valeurs de référence affichées par le guide, alignées sur les méthodes de tir de weapons.ts. */
  primary: string[];
  /** Valeurs de référence du tir alternatif (vide s'il n'y en a pas). */
  altFacts: string[];
}

export interface ArmDef {
  slug: string;
  name: string;
  color: number;
  cooldown: number;
  desc: string;
  /** Valeurs de référence affichées par le guide, alignées sur useArm de weapons.ts. */
  facts: string[];
}

export const ARMS: ArmDef[] = [
  {
    slug: 'feedbacker',
    name: 'FEEDBACKER',
    color: 0xe33a32,
    cooldown: 0.36,
    desc: 'POING RAPIDE ET PRÉCIS. TOUCHE UN ENNEMI POUR TE SOIGNER. PARRY LES ATTAQUES AU CONTACT.',
    facts: [
      'Coup 2,4 dégâts · portée 3,15 m',
      'Soin +4 au contact · poussée 7',
      'Parade (recharge 0,4 s) : renvoie projectiles et attaques au contact',
    ],
  },
  {
    slug: 'knuckleblaster',
    name: 'KNUCKLEBLASTER',
    color: 0xff9a26,
    cooldown: 0.85,
    desc: 'POING LOURD. GROS DÉGÂTS, FORTE POUSSÉE. ÉBRÈCHE AUSSI LES BARILS ET LES GRILLES.',
    facts: [
      'Coup 3,5 dégâts · portée 3,7 m',
      'Poussée 26 · pas de soin',
      'Décor : 2,2 dégâts (caisses, barils, grilles)',
    ],
  },
  {
    slug: 'whiplash',
    name: 'WHIPLASH',
    color: 0x4fd8ff,
    cooldown: 0.42,
    desc: 'POING + GRAPPIN. VISE UN ENNEMI OU UN MUR POUR T’Y TIRER, SINON FRAPPE.',
    facts: [
      'Coup 2 dégâts · portée 3,15 m',
      'Soin +4 au contact · poussée 11',
      'Grappin : attire un ennemi léger ou tire V1 vers un point d’accroche',
    ],
  },
];

export const WEAPONS: WeaponDef[] = [
  // ------------------------------------------------------------- REVOLVER
  {
    family: 0,
    familyName: 'REVOLVER',
    slug: 'piercer',
    name: 'PIERCER',
    color: 0x4aa6e0,
    cooldown: 0.26,
    altCooldown: 0.85,
    desc: 'PRÉCIS. ALT : RAYON TRAVERSANT CHARGÉ.',
    fire: (w) => w.revolverShot(5),
    alt: (w) => w.piercerBeam(),
    primary: ['Dégâts 5', 'Portée 80 m'],
    altFacts: ['Faisceau 14 dégâts par cible', '10 cibles max · 90 m'],
  },
  {
    family: 0,
    familyName: 'REVOLVER',
    slug: 'marksman',
    name: 'MARKSMAN',
    color: 0x4ac07a,
    cooldown: 0.24,
    altCooldown: 0.5,
    desc: 'ALT : LANCE UNE PIÈCE. TIRE LA PIÈCE POUR RICOCHER VERS LA TÊTE.',
    fire: (w) => w.marksmanShot(),
    alt: (w) => w.throwCoin(),
    primary: ['Dégâts 4', 'Portée 80 m'],
    altFacts: ['Pièce : vie 8 s', 'Ricochet tête 6 dégâts × chaîne (max ×4)', 'Fenêtre de chaîne 1,6 s'],
  },
  {
    family: 0,
    familyName: 'REVOLVER',
    slug: 'sharpshooter',
    name: 'SHARPSHOOTER',
    color: 0xd85a48,
    cooldown: 0.3,
    altCooldown: 1.1,
    desc: 'ALT : CARREAU QUI REBONDIT SUR LES MURS VERS LES ENNEMIS.',
    fire: (w) => w.revolverShot(4.5),
    alt: (w) => w.sharpRicochet(),
    primary: ['Dégâts 4,5', 'Portée 80 m'],
    altFacts: ['Carreau 7 dégâts · 4 rebonds', 'Vitesse 48 m/s · guidage tête 22 m'],
  },
  {
    family: 0,
    familyName: 'REVOLVER',
    slug: 'slab',
    name: 'SLAB',
    color: 0xe0d0a0,
    cooldown: 0.85,
    altCooldown: 1.2,
    desc: 'LENT, LOURD, RECUL VIOLENT. BON POUR LE RECUL-JUMP.',
    fire: (w) => w.slabShot(),
    alt: (w) => w.piercerBeam(),
    primary: ['Tir perçant 9 dégâts · 90 m', 'Recul -7,5 puis +2,5 vers le haut'],
    altFacts: ['Faisceau 14 dégâts par cible', '10 cibles max · 90 m'],
  },
  // -------------------------------------------------------------- SHOTGUN
  {
    family: 1,
    familyName: 'SHOTGUN',
    slug: 'core-eject',
    name: 'CORE EJECT',
    color: 0xd8a048,
    cooldown: 0.72,
    altCooldown: 1.1,
    desc: 'ALT : NOYAU GRENADE. TIRE DESSUS POUR L’EXPLOSION.',
    fire: (w) => w.shotgunBlast(0.9, 10),
    alt: (w) => w.launchCore(),
    primary: ['Gerbe 0,9 × 10 plombs', 'Portée 26 m'],
    altFacts: ['Noyau 12 dégâts · vitesse 26 m/s', 'Explosion : rayon 6 m · 2 rebonds'],
  },
  {
    family: 1,
    familyName: 'SHOTGUN',
    slug: 'pump-charge',
    name: 'PUMP CHARGE',
    color: 0xc08838,
    cooldown: 0.7,
    altCooldown: 0.34,
    desc: 'ALT : POMPE. 4e CRAN = EXPLOSION DANS LA MAIN, MAIS TE PROPULSE.',
    fire: (w) => w.pumpChargeShot(),
    alt: (w) => w.pumpCharge(),
    primary: ['Gerbe 0,9 + 0,35 par cran × 10 plombs', 'Portée 26 m'],
    altFacts: ['Pompe ×4 : explosion 12 dégâts dans la main', 'Propulsion : recul 6 · saut +13'],
  },
  {
    family: 1,
    familyName: 'SHOTGUN',
    slug: 'sawed-on',
    name: 'SAWED-ON',
    color: 0xb06040,
    cooldown: 0.62,
    altCooldown: 0.9,
    desc: 'ALT : SCIE CIRCULAIRE COLLANTE.',
    fire: (w) => w.shotgunBlast(0.85, 9),
    alt: (w) => w.launchSaw(),
    primary: ['Gerbe 0,85 × 9 plombs', 'Portée 26 m'],
    altFacts: ["Scie 2,5 dégâts · 4 à l'impact", 'Collée : 25,6 dégâts/s (3,2 × 8)', '6 rebonds · vitesse 30 m/s'],
  },
  {
    family: 1,
    familyName: 'SHOTGUN',
    slug: 'jackhammer',
    name: 'JACKHAMMER',
    color: 0xffc040,
    cooldown: 0.5,
    altCooldown: 0.08,
    desc: 'ALT MAINTENU : LASER CONTINU QUI PERCE.',
    fire: (w) => w.shotgunBlast(1.1, 8),
    alt: (w) => w.jackhammerLaser(),
    primary: ['Gerbe 1,1 × 8 plombs', 'Portée 26 m'],
    altFacts: ['Laser 2,2 dégâts toutes les 0,08 s', 'Portée 40 m · 27,5 dégâts/s'],
  },
  // -------------------------------------------------------------- NAILGUN
  {
    family: 2,
    familyName: 'NAILGUN',
    slug: 'attractor',
    name: 'ATTRACTOR',
    color: 0x60c8d8,
    cooldown: 0.065,
    altCooldown: 2.4,
    desc: 'ALT : AIMANT QUI ATTIRE ET BROIE LES ENNEMIS.',
    fire: (w) => w.nailShot(0.9),
    alt: (w) => w.magnet(),
    primary: ['Clou 0,9 dégâts · portée 55 m', 'Chaleur +3,2 % par clou (max 100)'],
    altFacts: ['Aimant 3 dégâts · rayon 9 m · attire (force 9)', 'Portée 45 m (12 m sans cible)'],
  },
  {
    family: 2,
    familyName: 'NAILGUN',
    slug: 'overheat',
    name: 'OVERHEAT',
    color: 0xd86040,
    cooldown: 0.075,
    altCooldown: 0.2,
    desc: 'CADENCE QUI MONTE JUSQU’À LA SURCHAUFFE.',
    fire: (w) => w.overheatShot(),
    alt: (w) => w.nailShot(0.9),
    primary: [
      'Clou 0,85 dégâts · portée 55 m',
      'Cadence ×1 à ×1,83 selon la chaleur (100 % = surchauffe)',
    ],
    altFacts: ['Clou 0,9 dégâts · portée 55 m', 'Chaleur +3,2 % par clou (max 100)'],
  },
  {
    family: 2,
    familyName: 'NAILGUN',
    slug: 'jumpstart',
    name: 'JUMPSTART',
    color: 0x88e0ff,
    cooldown: 0.08,
    altCooldown: 1.6,
    desc: 'ALT : CÂBLE ÉLECTRIQUE QUI ÉLECTROCUTE UNE CHAÎNE.',
    fire: (w) => w.nailShot(0.85),
    alt: (w) => w.jumpstartCable(),
    primary: ['Clou 0,85 dégâts · portée 55 m', 'Chaleur +3,2 % par clou (max 100)'],
    altFacts: ['Câble 4 dégâts · portée 40 m', '3 sauts (14 m) · ×0,8 par saut'],
  },
  {
    family: 2,
    familyName: 'NAILGUN',
    slug: 'sawblade',
    name: 'SAWBLADE',
    color: 0xa0c8c0,
    cooldown: 0.3,
    altCooldown: 0.45,
    desc: 'ALT : SCIES REBONDISSANTES.',
    fire: (w) => w.launchSaw(),
    alt: (w) => w.launchSaw(),
    primary: ["Scie 2,5 dégâts · 4 à l'impact", 'Collée : 25,6 dégâts/s (3,2 × 8)', '6 rebonds · vitesse 30 m/s'],
    altFacts: ["Scie 2,5 dégâts · 4 à l'impact", 'Collée : 25,6 dégâts/s (3,2 × 8)', '6 rebonds · vitesse 30 m/s'],
  },
  // ----------------------------------------------------------- RAILCANNON
  {
    family: 3,
    familyName: 'RAILCANNON',
    slug: 'electric',
    name: 'ELECTRIC',
    color: 0x8ad8ff,
    cooldown: 0.5,
    altCooldown: 0.5,
    desc: 'RAYON TRAVERSANT. RECHARGE 16 S.',
    fire: (w) => w.railShot('electric'),
    alt: (w) => w.railEmpty(),
    primary: ['40 dégâts par cible · 8 cibles', 'Portée 120 m · recharge 16 s'],
    altFacts: [],
  },
  {
    family: 3,
    familyName: 'RAILCANNON',
    slug: 'screwdriver',
    name: 'SCREWDRIVER',
    color: 0xc8a0e0,
    cooldown: 0.5,
    altCooldown: 0.5,
    desc: 'FOREUSE QUI S’ENFONCE ET FAIT GICLER DU SANG : SOIN AU CONTACT.',
    fire: (w) => w.railShot('screwdriver'),
    alt: (w) => w.railEmpty(),
    primary: [
      '34 dégâts par cible · 8 cibles',
      'Soin +16 par cible (10 + 6 au contact)',
      'Portée 120 m · recharge 16 s',
    ],
    altFacts: [],
  },
  {
    family: 3,
    familyName: 'RAILCANNON',
    slug: 'malicious',
    name: 'MALICIOUS',
    color: 0xff7a48,
    cooldown: 0.5,
    altCooldown: 0.5,
    desc: 'OBUS À TÊTE CHERCHEUSE QUI EXPLOSE EN CERCLE.',
    fire: (w) => w.railShot('malicious'),
    alt: (w) => w.railEmpty(),
    primary: ['Obus guidé 38 dégâts, rayon 8 m', 'Guidage 26 m · vitesse 34 m/s · recharge 16 s'],
    altFacts: [],
  },
  // -------------------------------------------------------- ROCKET LAUNCHER
  {
    family: 4,
    familyName: 'ROCKET LAUNCHER',
    slug: 'freezeframe',
    name: 'FREEZEFRAME',
    color: 0x88c8ff,
    cooldown: 0.8,
    altCooldown: 0.3,
    desc: 'ALT : FIGE LA ROQUETTE EN L’AIR. ALT À NOUVEAU : RELÂCHE.',
    fire: (w) => w.launchRocket('freeze'),
    alt: (w) => w.freezeRocket(),
    primary: ['Roquette 20 dégâts · explosion rayon 5,5 m', 'Vitesse 32 m/s'],
    altFacts: ['Fige la roquette 6 s', 'Relâche : chute verticale à 2 m/s, vie 3 s'],
  },
  {
    family: 4,
    familyName: 'ROCKET LAUNCHER',
    slug: 's-r-s-cannonball',
    name: 'S.R.S. CANNONBALL',
    color: 0xffa040,
    cooldown: 0.9,
    altCooldown: 0.3,
    desc: 'FRAPPE LE BOULET AU CORPS À CORPS POUR LE CHANGER EN BOULE DE FEU.',
    fire: (w) => w.launchRocket('cannonball'),
    alt: () => undefined,
    primary: [
      'Boulet 26 dégâts · 2 rebonds',
      'Explosion au contact : rayon 4,5 m · vitesse 24 m/s',
      'Coup de poing au contact : 30 dégâts, rayon 7 m',
    ],
    altFacts: [],
  },
  {
    family: 4,
    familyName: 'ROCKET LAUNCHER',
    slug: 'firestarter',
    name: 'FIRESTARTER',
    color: 0xff6a30,
    cooldown: 0.85,
    altCooldown: 0.3,
    desc: 'LA ROQUETTE ENFLAMME LE SOL À L’IMPACT.',
    fire: (w) => w.launchRocket('firestarter'),
    alt: () => undefined,
    primary: [
      'Roquette 18 dégâts · explosion rayon 5,5 m · vitesse 32 m/s',
      'Zone de feu : rayon 4,4 m · 5 s · 3,2 dégâts/s',
    ],
    altFacts: [],
  },
  // -------------------------------------------------------------------- ARC
  {
    family: ARC_FAMILY,
    familyName: 'ARC',
    slug: 'tesla',
    name: 'TESLA',
    color: 0x7ae8ff,
    cooldown: 0.33,
    altCooldown: 2.4,
    desc: 'ÉCLAIR COURT QUI SAUTE AUX ENNEMIS PROCHES. ALT : DÉCHARGE AUTOUR DE TOI.',
    fire: (w) => w.arcPrimary(),
    alt: (w) => w.arcNova(),
    primary: ['Éclair 6 dégâts · 26 m', '3 sauts (9 m) · ×0,7 par saut'],
    altFacts: ['Nova 12 dégâts · rayon 8,5 m'],
  },
  {
    family: ARC_FAMILY,
    familyName: 'ARC',
    slug: 'orage',
    name: 'ORAGE',
    color: 0xb08aff,
    cooldown: 0.62,
    altCooldown: 1.8,
    desc: 'FOUDRE LONGUE PORTÉE. ALT : ORAGE RAMIFIÉ SUR UN GROUPE.',
    fire: (w) => w.arcBolt(),
    alt: (w) => w.arcStorm(),
    primary: ['Éclair 13 dégâts · 44 m', '1 saut (10 m) · ×0,6 par saut'],
    altFacts: ['Éclair 9 dégâts · 40 m', '6 sauts (12 m) · ×0,8 par saut'],
  },
  // ----------------------------------------------------------- LANCE-CUIVRE
  {
    family: COPPER_FAMILY,
    familyName: 'LANCE-CUIVRE',
    slug: 'fer-chaud',
    name: 'FER CHAUD',
    color: 0xe0904a,
    cooldown: COPPER_FER_COOLDOWN,
    altCooldown: COPPER_DOUBLE_COOLDOWN,
    desc: 'TIR SIMPLE : UN FER DE CUIVRE CHAUFFÉ, SEC ET PRÉCIS. ALT : DOUBLE FER EN ÉVENTAIL.',
    fire: (w) => w.copperSlug(),
    alt: (w) => w.copperDouble(),
    primary: [
      `Fer ${COPPER_FER_DAMAGE} dégâts · portée ${COPPER_FER_RANGE} m · cadence ${COPPER_FER_COOLDOWN} s`,
      `Réserve : ${COPPER_AMMO_MAX} fers · +1 toutes les ${COPPER_RELOAD_TIME} s`,
      'Recul sec : poussée −1,1 m/s, canon qui relève',
    ],
    altFacts: [
      `Double fer ${COPPER_DOUBLE_DAMAGE} + ${COPPER_DOUBLE_DAMAGE} dégâts en éventail · consomme 2 fers`,
      `Recharge ${COPPER_DOUBLE_COOLDOWN} s`,
    ],
  },
  {
    family: COPPER_FAMILY,
    familyName: 'LANCE-CUIVRE',
    slug: 'coulee',
    name: 'COULÉE',
    color: 0xffb050,
    cooldown: COPPER_COULEE_COOLDOWN,
    altCooldown: COPPER_FROID_COOLDOWN,
    desc: 'MAINTIENS LE CLIC : LE CANON CHAUFFE. RELÂCHE : UN FER SURCHAUFFÉ QUI PERCE. ALT : FER FROID RAPIDE.',
    fire: (w) => w.copperCouleeCharge(),
    alt: (w) => w.copperFroid(),
    primary: [
      `Charge ${COPPER_CHARGE_TIME} s · pleine charge : ${COPPER_COULEE_DAMAGE} dégâts par cible`,
      `Perce jusqu’à ${COPPER_COULEE_PIERCE} ennemis · portée ${COPPER_COULEE_RANGE} m`,
      `Consomme ${COPPER_COULEE_COST} fers · relâché tôt : dégâts au prorata (minimum 30 %)`,
      'Recul violent : poussée −4,2 m/s, secousse 0,55',
    ],
    altFacts: [
      `Fer froid ${COPPER_FROID_DAMAGE} dégâts · portée ${COPPER_FER_RANGE} m · consomme 1 fer`,
      `Recharge ${COPPER_FROID_COOLDOWN} s`,
    ],
  },
  {
    family: COPPER_FAMILY,
    familyName: 'LANCE-CUIVRE',
    slug: 'maree',
    name: 'MARÉE DE FONTE',
    color: 0xff7a3a,
    cooldown: COPPER_MAREE_COOLDOWN,
    altCooldown: 0.4,
    desc: 'MODE ZONE : UN GLOB DE CUIVRE FONDU PART EN CLOCHE, ÉCLATE ET LAISSE UNE FLAQUE QUI BRÛLE.',
    fire: (w) => w.copperLob(),
    alt: () => undefined,
    primary: [
      `Glob : explosion ${COPPER_MAREE_BURST_DAMAGE} dégâts · rayon ${COPPER_MAREE_BURST_RADIUS} m · vitesse ${COPPER_MAREE_SPEED} m/s`,
      `Flaque de cuivre fondu : rayon ${COPPER_MAREE_ZONE_RADIUS} m · ${COPPER_MAREE_ZONE_TIME} s · ${COPPER_MAREE_ZONE_DPS} dégâts/s`,
      'Consomme 1 fer · recul mou, sans poussée',
    ],
    altFacts: [],
  },
];

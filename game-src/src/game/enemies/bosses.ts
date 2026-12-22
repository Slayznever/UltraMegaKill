// Les boss du jeu : Gabriel (zone historique) + six archetypes originaux
// (gardien, mère des larves, chœur, avare, creuset, wyrm), un par niveau,
// et le boss secret (l'Écho du Trône), réservé aux musées complets à 100 %.
// Chaque archetype a ses statistiques, ses répliques de cinématique, un sprite
// pixel-art 128×192 généré depuis son modèle voxel et un modèle 3D articulé.

import * as THREE from 'three';
import { b, dupX, makeVoxMats, shift, voxMesh, type Vox, type VoxMats } from '../engine/voxel';

export type BossKind = 'boss' | 'warden' | 'hive' | 'choir' | 'miser' | 'crucible' | 'wyrm' | 'secret';

export type BossSpriteKey = BossKind;

export interface BossDef {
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

const BASE: Omit<BossDef, 'kind' | 'sprite' | 'name' | 'subtitle' | 'introLine' | 'phase2Title' | 'phase2Line' | 'deathTitle' | 'deathQuote' | 'hp' | 'radius' | 'height' | 'hover' | 'scale' | 'auraColor' | 'auraRage' | 'sparkColor' | 'sparkY'> = {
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
    name: 'GABRIEL-LIKE',
    subtitle: 'L’ANGE DE LA MINE',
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
    name: 'LE CREUSET',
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
  // Boss secret : l'Écho du Trône, gardien de la nef du Panthéon, invoqué seulement par un musée complet.
  secret: {
    ...BASE,
    kind: 'secret',
    sprite: 'secret',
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
};

// ------------------------------------------------------ noms par niveau

const WARDEN_NAMES: [string, string][] = [
  ['LE GARDIEN', 'MARTEAU DU SEUIL'],
  ['LE MARTEAU', 'IL FRAPPE SANS COMPTER'],
  ['LE GEÔLIER', 'PERSONNE NE SORT'],
  ['LE BOURREAU', 'LA DETTE SE PAIE'],
  ['LE SEUIL', 'DERNIER REMPART'],
];
const HIVE_NAMES: [string, string][] = [
  ['LA MÈRE DES LARVES', 'LE NID RAMPE'],
  ['LE NID', 'ELLE POND DANS LES MURS'],
  ['L’ESSAIM', 'LA CHAIR APPELLE'],
  ['LA REINE CREUSE', 'SOUS TA PEAU'],
  ['MILLE-BOUCHES', 'ELLE TE GOÛTE'],
];
const CHOIR_NAMES: [string, string][] = [
  ['LE CHŒUR DORÉ', 'CHANTEUR DES VOÛTES'],
  ['LE CANTIQUE', 'PRIÈRE DE FER'],
  ['L’OFFICE', 'LES YEUX OUVERTS'],
  ['LE PONTIFE', 'SA VOIX COUPE'],
  ['LA LITANIE', 'TOUS ENSEMBLE'],
];
const MISER_NAMES: [string, string][] = [
  ['L’AVARE', 'IL COMPTE CHAQUE GOUTTE'],
  ['LE COLLECTEUR', 'TOUT SE PAIE'],
  ['LE PESEUR D’OR', 'LE POIDS DE TES PÉCHÉS'],
  ['LE THÉSAURIER', 'SA COFFRE EST UNE GUEULE'],
  ['LE BANQUIER', 'INTÉRÊTS DE SANG'],
];
const CRUCIBLE_NAMES: [string, string][] = [
  ['LE CREUSET', 'CŒUR DE FONTE'],
  ['LE HAUT-FOURNEAU', 'IL AVALE LA BRAISE'],
  ['LA GUEULE DE FONTE', 'LE MÉTAL SE SOUVIENT'],
  ['LE MOLOCH', 'OFFRANDE DE CHAIR'],
  ['L’ENCLUME ROUGE', 'CHAQUE COUP EST UNE FONTE'],
];
const WYRM_NAMES: [string, string][] = [
  ['LE WYRM DE BRAISE', 'SERPENT DES CHEMINÉES'],
  ['LE DRAGON DE MÂCHEFER', 'SES AILES BRÛLENT'],
  ['LA VOUIVRE', 'FEU DANS LES OS'],
  ['L’AILE DE FEU', 'LE CIEL EST À LUI'],
  ['LE SERPENT DE LAITIER', 'SCORIES ET CROCS'],
];

// Chapitre de l'Abîme (niveaux 30..39) : les six archétypes reviennent, plus
// agressifs, avec des noms propres au chapitre.
const ABYSS_BOSSES: { kind: BossKind; name: string; subtitle: string }[] = [
  { kind: 'choir', name: 'LE CHŒUR DES NOYÉS', subtitle: 'ILS CHANTENT SOUS L’EAU' },
  { kind: 'wyrm', name: 'LE SERPENT DES ABYSSES', subtitle: 'IL AVALE LA LUMIÈRE' },
  { kind: 'warden', name: 'LE GARDIEN D’OS', subtitle: 'IL MONTE LA GARDE' },
  { kind: 'hive', name: 'LA MÈRE DES PROFONDEURS', subtitle: 'ELLE POND DANS LE NOIR' },
  { kind: 'miser', name: 'LE JOAILLIER', subtitle: 'IL PÈSE LES ÂMES' },
  { kind: 'crucible', name: 'LE FOUR DES ABYSSES', subtitle: 'IL BRÛLE SANS FLAMME' },
  { kind: 'choir', name: 'L’HYMNE FUNÈBRE', subtitle: 'LA VOÛTE PLEURE' },
  { kind: 'wyrm', name: 'LA VOUIVRE NOIRE', subtitle: 'SON SOUFFLE EST UN PUITS' },
  { kind: 'warden', name: 'LE VEILLEUR', subtitle: 'SES YEUX NE DORMENT PAS' },
  { kind: 'crucible', name: 'LA FORGE NOIRE', subtitle: 'LE MÉTAL HURLE' },
];

// Chapitre 5 — Le Panthéon (niveaux 40..49, post-game) : dix boss nommés, du chœur
// d'archanges jusqu'à Gabriel au sommet. Le dernier niveau reprend l'archétype historique.
const PANTHEON_BOSSES: { kind: BossKind; name: string; subtitle: string }[] = [
  { kind: 'choir', name: 'L’ARCHANGE DÉCHU', subtitle: 'IL A VU LA LUMIÈRE' },
  { kind: 'warden', name: 'LE PORTIER DU CIEL', subtitle: 'SA CLEF EST UNE MASSUE' },
  { kind: 'miser', name: 'LE TRÉSORIER CÉLESTE', subtitle: 'IL COMPTE LES ÉLUS' },
  { kind: 'hive', name: 'LA REINE DES ANGES', subtitle: 'ELLE POND DES HALOS' },
  { kind: 'wyrm', name: 'LE SERPENT DE LUMIÈRE', subtitle: 'IL RAMPE SUR L’IVOIRE' },
  { kind: 'crucible', name: 'L’ENCENSOIR', subtitle: 'IL BRÛLE L’ENCENS ET LES OS' },
  { kind: 'choir', name: 'LE CHŒUR DES ÉLUS', subtitle: 'ILS CHANTENT TON NOM' },
  { kind: 'warden', name: 'LE GARDIEN DU TRÔNE', subtitle: 'IL NE PLIE JAMAIS' },
  { kind: 'wyrm', name: 'L’AIGLE DE FEU BLANC', subtitle: 'SES AILES COUPENT LE CIEL' },
  { kind: 'boss', name: 'GABRIEL', subtitle: 'L’ANGE AU SOMMET' },
];

// Boss d'un niveau (0..49) : archétype, nom propre au niveau et PV ajustés.
export function bossForLevel(level: number): BossDef {
  if (level <= 0) return BOSS_DEFS.boss;
  const ch = Math.floor(level / 10);
  const slot = level % 10;
  if (ch >= 4) {
    const entry = PANTHEON_BOSSES[slot % PANTHEON_BOSSES.length]!;
    const base = BOSS_DEFS[entry.kind];
    const mul = 1.3 + slot * 0.05;
    return {
      ...base,
      kind: entry.kind,
      name: entry.name,
      subtitle: entry.subtitle,
      hp: Math.round(base.hp * mul),
    };
  }
  if (ch >= 3) {
    const entry = ABYSS_BOSSES[slot % ABYSS_BOSSES.length]!;
    const base = BOSS_DEFS[entry.kind];
    const mul = 1 + slot * 0.045 + ch * 0.1;
    return {
      ...base,
      kind: entry.kind,
      name: entry.name,
      subtitle: entry.subtitle,
      hp: Math.round(base.hp * mul),
    };
  }
  let kind: BossKind;
  let table: [string, string][];
  let idx: number;
  if (ch === 0) {
    if (slot % 2 === 1) {
      kind = 'warden';
      table = WARDEN_NAMES;
      idx = (slot - 1) / 2;
    } else {
      kind = 'hive';
      table = HIVE_NAMES;
      idx = slot / 2 - 1;
    }
  } else if (ch === 1) {
    // Chapitre du Coffre : l'Avare ouvre le chapitre (niveau 10, Le Coffre),
    // le Chœur doré alterne sur les niveaux impairs.
    if (slot % 2 === 0) {
      kind = 'miser';
      table = MISER_NAMES;
      idx = slot / 2;
    } else {
      kind = 'choir';
      table = CHOIR_NAMES;
      idx = (slot - 1) / 2;
    }
  } else {
    if (slot % 2 === 1) {
      kind = 'wyrm';
      table = WYRM_NAMES;
      idx = (slot - 1) / 2;
    } else {
      kind = 'crucible';
      table = CRUCIBLE_NAMES;
      idx = slot / 2;
    }
  }
  const base = BOSS_DEFS[kind];
  const nm = table[idx % table.length] ?? [base.name, base.subtitle];
  const mul = 1 + slot * 0.045 + ch * 0.1;
  return {
    ...base,
    kind,
    name: nm[0],
    subtitle: nm[1],
    hp: Math.round(base.hp * mul),
  };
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

// ------------------------------------------------------ modèles voxel des boss

export interface VoxPart {
  pivot: [number, number, number];
  parts: Vox[];
}

export interface SpinnerPart extends VoxPart {
  axis: 'x' | 'y' | 'z';
  speed: number;
}

export interface BossBlueprint {
  body: Vox[];
  head?: VoxPart;
  armL?: VoxPart;
  armR?: VoxPart;
  weapon?: VoxPart;
  wingsL?: VoxPart[];
  wingsR?: VoxPart[];
  spinners?: SpinnerPart[];
  legs?: VoxPart[];
  tails?: VoxPart[];
  abdomen?: VoxPart;
}

function mirror(parts: Vox[]): Vox[] {
  return parts.map((p) => ({ ...p, x: -p.x }));
}

// ------------------------------------------------------------ WARDEN
function wardenBlueprint(): BossBlueprint {
  const iron = 0x454b55;
  const ironHi = 0x6a727e;
  const ironDk = 0x23272d;
  const rust = 0x8a4424;
  const cloth = 0x5a1c1c;
  const clothDk = 0x2e0e10;
  const gold = 0xc89038;
  const goldHi = 0xffd870;
  const glow = 0xff5a2a;
  const bone = 0xd8ccb0;

  const body: Vox[] = [
    // Jambes et cuissards.
    ...dupX([
      b(0.38, 0.14, 0.06, 0.46, 0.28, 0.66, ironDk),
      b(0.38, 0.64, 0, 0.38, 0.72, 0.46, iron),
      b(0.38, 0.52, 0.26, 0.36, 0.32, 0.12, ironHi),
      b(0.38, 0.9, 0.02, 0.48, 0.3, 0.54, rust),
      b(0.38, 0.06, 0.4, 0.48, 0.12, 0.16, ironDk),
    ]),
    // Tabard, pagne et ceinture à crâne.
    b(0, 1.05, 0.02, 0.9, 0.42, 0.62, cloth),
    b(0, 0.9, -0.28, 0.94, 0.52, 0.14, clothDk),
    b(0, 0.86, 0.36, 0.42, 0.66, 0.1, cloth),
    b(0, 0.58, 0.37, 0.46, 0.08, 0.12, gold),
    b(0, 1.3, 0.02, 1.06, 0.18, 0.76, ironDk),
    b(0, 1.3, 0.42, 0.32, 0.3, 0.12, bone),
    b(-0.08, 1.32, 0.49, 0.07, 0.06, 0.03, glow, true),
    b(0.08, 1.32, 0.49, 0.07, 0.06, 0.03, glow, true),
    b(-0.34, 1.0, 0.36, 0.12, 0.44, 0.09, ironDk),
    b(0.34, 1.04, 0.36, 0.12, 0.36, 0.09, ironDk),
    b(-0.34, 0.74, 0.38, 0.22, 0.18, 0.13, ironHi),
    b(0.34, 0.82, 0.38, 0.22, 0.18, 0.13, ironHi),
    // Torse massif, plastron et fente ardente.
    b(0, 1.78, 0.02, 1.2, 0.88, 0.84, iron),
    b(0, 1.84, 0.46, 0.88, 0.62, 0.14, ironHi),
    b(0, 1.84, 0.54, 0.15, 0.38, 0.05, glow, true),
    b(-0.34, 2.06, 0.52, 0.09, 0.09, 0.07, gold),
    b(0.34, 2.06, 0.52, 0.09, 0.09, 0.07, gold),
    b(-0.34, 1.62, 0.52, 0.09, 0.09, 0.07, gold),
    b(0.34, 1.62, 0.52, 0.09, 0.09, 0.07, gold),
    b(0, 1.42, 0.38, 0.62, 0.2, 0.14, ironDk),
    b(0, 1.56, 0.39, 0.52, 0.08, 0.12, iron),
    b(0, 1.9, -0.46, 1.0, 0.74, 0.24, ironDk),
    // Épaulières à pointes.
    ...dupX([
      b(0.9, 2.18, 0.02, 0.64, 0.52, 0.78, iron),
      b(0.94, 2.46, 0.02, 0.52, 0.14, 0.66, ironHi),
      b(1.02, 2.64, 0.0, 0.26, 0.3, 0.28, rust),
      b(1.1, 2.9, -0.02, 0.15, 0.36, 0.17, gold),
    ]),
    b(0, 2.34, 0.02, 0.52, 0.24, 0.52, ironDk),
  ];

  const head: VoxPart = {
    pivot: [0, 2.46, 0.02],
    parts: [
      b(0, 0.28, 0, 0.62, 0.58, 0.6, iron),
      b(0, 0.6, 0, 0.68, 0.1, 0.64, ironHi),
      b(0, 0.26, 0.31, 0.52, 0.46, 0.06, ironDk),
      b(0, 0.38, 0.345, 0.44, 0.075, 0.03, glow, true),
      b(0, 0.15, 0.35, 0.38, 0.15, 0.03, iron),
      ...dupX([
        b(0.42, 0.34, 0.02, 0.19, 0.36, 0.22, ironDk),
        b(0.58, 0.62, 0.02, 0.15, 0.38, 0.17, ironDk),
        b(0.74, 0.9, 0.02, 0.13, 0.28, 0.13, gold),
      ]),
      b(0, 0.68, -0.02, 0.13, 0.24, 0.5, gold),
      b(0, 0.82, -0.02, 0.09, 0.18, 0.32, goldHi),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.06, -0.2, 0, 0.42, 0.56, 0.48, iron),
    b(-0.1, -0.58, 0.04, 0.36, 0.32, 0.4, rust),
    b(-0.12, -0.92, 0.1, 0.38, 0.46, 0.44, iron),
    b(-0.12, -0.76, 0.08, 0.48, 0.14, 0.52, gold),
    b(-0.14, -1.3, 0.14, 0.46, 0.36, 0.48, ironHi),
    b(-0.14, -1.48, 0.24, 0.42, 0.1, 0.2, ironDk),
    b(-0.14, -1.1, 0.44, 0.11, 0.36, 0.09, ironDk),
    b(-0.14, -1.42, 0.44, 0.18, 0.15, 0.13, ironDk),
  ];

  const armRParts: Vox[] = [
    b(0.06, -0.2, 0.02, 0.42, 0.54, 0.48, iron),
    b(0.1, -0.56, 0.08, 0.36, 0.32, 0.4, rust),
    b(0.12, -0.88, 0.18, 0.38, 0.44, 0.44, iron),
    b(0.14, -1.24, 0.28, 0.42, 0.36, 0.46, ironHi),
  ];

  const weapon: VoxPart = {
    pivot: [0.14, -1.3, 0.3],
    parts: [
      b(0, -0.5, 0.0, 0.16, 2.2, 0.16, ironDk),
      b(0, 0.66, 0, 0.26, 0.16, 0.26, gold),
      b(0, -1.8, 0, 0.74, 0.52, 0.58, iron),
      b(0, -1.8, 0.34, 0.58, 0.4, 0.1, ironHi),
      b(0, -1.8, -0.34, 0.58, 0.4, 0.1, ironHi),
      b(-0.34, -1.8, 0, 0.1, 0.58, 0.64, gold),
      b(0.34, -1.8, 0, 0.1, 0.58, 0.64, gold),
      b(0, -1.8, 0.4, 0.32, 0.09, 0.04, glow, true),
      b(0, -1.8, -0.4, 0.32, 0.09, 0.04, glow, true),
      b(0, -2.12, 0, 0.38, 0.14, 0.42, rust),
      b(0, -1.5, 0, 0.2, 0.1, 0.24, goldHi),
    ],
  };

  return {
    body,
    head,
    armL: { pivot: [-0.98, 2.12, 0.02], parts: armLParts },
    armR: { pivot: [0.98, 2.12, 0.02], parts: armRParts },
    weapon,
  };
}

// ------------------------------------------------------------ HIVE
function hiveBlueprint(): BossBlueprint {
  const chitin = 0x4a2c1e;
  const chitinHi = 0x7a4a2c;
  const chitinDk = 0x2a160f;
  const sac = 0xc85a1e;
  const sacHi = 0xffa040;
  const glow = 0xffb040;
  const slime = 0x9ab040;
  const eye = 0xff5a2a;
  const bone = 0xe0d2b0;

  // Six pattes : trois par côté, articulées autour du thorax.
  const legs: VoxPart[] = [];
  for (let i = 0; i < 3; i++) {
    const z = 0.5 - i * 0.38;
    const right: Vox[] = [
      b(0.42, 0.16, 0, 0.84, 0.22, 0.26, chitin),
      b(0.86, 0.4, 0, 0.26, 0.56, 0.26, chitinHi),
      b(1.04, 0.02, 0, 0.2, 0.62, 0.2, chitin),
      b(1.1, -0.38, 0, 0.14, 0.3, 0.14, bone),
    ];
    legs.push({ pivot: [0.56, 1.58, z], parts: right });
    legs.push({ pivot: [-0.56, 1.58, z], parts: mirror(right) });
  }

  const body: Vox[] = [
    // Thorax et plaque dorsale.
    b(0, 1.66, 0.2, 1.34, 1.02, 1.32, chitin),
    b(0, 1.98, 0.0, 1.04, 0.5, 1.04, chitinDk),
    b(0, 1.42, 0.74, 0.92, 0.62, 0.42, chitinHi),
    b(0, 1.38, 0.96, 0.6, 0.38, 0.1, slime, true),
    // Collerette de pointes.
    ...dupX([
      b(0.52, 2.2, 0.46, 0.17, 0.52, 0.17, bone),
      b(0.72, 2.0, 0.2, 0.17, 0.42, 0.17, bone),
    ]),
    b(0, 2.24, -0.1, 0.2, 0.5, 0.24, bone),
  ];

  const head: VoxPart = {
    pivot: [0, 1.38, 0.86],
    parts: [
      b(0, 0, 0.06, 0.84, 0.56, 0.64, chitin),
      b(0, 0.2, 0.32, 0.58, 0.34, 0.16, chitinHi),
      ...dupX([
        b(0.15, 0.13, 0.4, 0.11, 0.1, 0.05, eye, true),
        b(0.28, 0.02, 0.35, 0.08, 0.08, 0.05, eye, true),
        b(0.21, 0.25, 0.35, 0.07, 0.06, 0.05, glow, true),
        b(0.27, -0.22, 0.36, 0.17, 0.36, 0.22, chitinHi),
        b(0.21, -0.46, 0.5, 0.13, 0.24, 0.17, bone),
        b(0.32, -0.06, 0.52, 0.11, 0.15, 0.13, slime, true),
        b(0.44, -0.08, 0.12, 0.13, 0.32, 0.13, chitinDk),
      ]),
    ],
  };

  const abdomen: VoxPart = {
    pivot: [0, 1.6, -0.86],
    parts: [
      b(0, 0, -0.4, 1.74, 1.54, 1.74, sac),
      b(0, 0.8, -0.44, 1.34, 0.16, 1.34, sacHi),
      b(0, 0.42, -0.4, 1.78, 0.15, 1.78, chitinDk),
      b(0, -0.08, -0.4, 1.8, 0.15, 1.8, chitinDk),
      b(0, -0.58, -0.4, 1.7, 0.15, 1.7, chitinDk),
      b(0, 0.12, -1.3, 0.52, 0.84, 0.07, sacHi, true),
      b(0.52, 0.12, -1.26, 0.09, 0.52, 0.06, glow, true),
      b(-0.52, 0.12, -1.26, 0.09, 0.52, 0.06, glow, true),
      b(0.42, -0.5, -1.06, 0.32, 0.32, 0.15, glow, true),
      b(-0.36, -0.34, -1.14, 0.24, 0.24, 0.13, glow, true),
      b(0, 0.96, -0.5, 0.13, 0.44, 0.13, bone),
      b(0.4, 0.94, -0.4, 0.12, 0.34, 0.12, bone),
      b(-0.4, 0.94, -0.4, 0.12, 0.34, 0.12, bone),
    ],
  };

  return { body, head, abdomen, legs };
}

// ------------------------------------------------------------ CHOIR
function choirBlueprint(): BossBlueprint {
  const robe = 0x1c2a52;
  const robeDk = 0x0f1730;
  const robeHi = 0x2e4278;
  const gold = 0xe8b83a;
  const goldHi = 0xffeaa0;
  const goldDk = 0x9a6a1e;
  const mask = 0xf0e0b0;
  const glow = 0x6ad8ff;
  const blade = 0xdfe8ff;

  const body: Vox[] = [
    // Robe en cône, ourlet et étole.
    b(0, 0.78, 0, 1.52, 0.6, 1.24, robeDk),
    b(0, 1.34, 0, 1.28, 0.52, 1.02, robe),
    b(0, 1.84, 0, 1.02, 0.52, 0.86, robe),
    b(0, 2.3, 0, 0.88, 0.46, 0.72, robeHi),
    b(0, 0.46, 0, 1.6, 0.12, 1.32, goldDk),
    b(0, 1.5, 0.44, 0.34, 1.3, 0.1, gold),
    b(0, 1.5, 0.5, 0.14, 1.1, 0.05, glow, true),
    b(0, 1.74, 0, 1.06, 0.16, 0.9, goldDk),
    b(0, 1.74, 0.47, 0.22, 0.22, 0.1, glow, true),
    // Col, épaulières dorées.
    b(0, 2.58, 0, 0.94, 0.3, 0.82, gold),
    b(0, 2.52, 0.38, 0.52, 0.2, 0.12, goldHi),
    ...dupX([
      b(0.64, 2.42, 0, 0.44, 0.3, 0.58, robeHi),
      b(0.68, 2.6, 0, 0.36, 0.12, 0.46, gold),
      b(0.82, 2.78, 0, 0.13, 0.24, 0.13, goldHi),
    ]),
    // Voile dans le dos.
    b(0, 1.8, -0.5, 0.5, 1.4, 0.16, robeDk),
    b(0, 1.2, -0.62, 0.36, 0.7, 0.12, robe),
  ];

  const head: VoxPart = {
    pivot: [0, 2.7, 0.05],
    parts: [
      b(0, 0.02, 0, 0.38, 0.2, 0.38, goldDk),
      b(0, 0.38, 0.04, 0.54, 0.62, 0.46, mask),
      b(0, 0.38, 0.28, 0.42, 0.52, 0.08, gold),
      b(0, 0.54, 0.33, 0.46, 0.1, 0.06, goldHi),
      b(-0.11, 0.42, 0.34, 0.13, 0.065, 0.04, glow, true),
      b(0.11, 0.42, 0.34, 0.13, 0.065, 0.04, glow, true),
      b(0, 0.2, 0.33, 0.17, 0.045, 0.04, glow, true),
      // Mitre à pointes.
      b(0, 0.82, 0, 0.68, 0.3, 0.52, gold),
      b(-0.24, 1.08, 0, 0.13, 0.3, 0.11, goldHi),
      b(0, 1.2, 0, 0.15, 0.46, 0.13, goldHi),
      b(0.24, 1.08, 0, 0.13, 0.3, 0.11, goldHi),
      b(0, 0.84, 0.28, 0.15, 0.15, 0.07, glow, true),
      // Voile derrière la tête.
      b(0, 0.46, -0.28, 0.62, 0.94, 0.15, robeDk),
    ],
  };

  const sleeve = (side: number): VoxPart => ({
    pivot: [side * 0.62, 2.32, 0.05],
    parts: [
      b(side * 0.2, -0.2, 0, 0.36, 0.62, 0.42, robe),
      b(side * 0.34, -0.66, 0.06, 0.36, 0.52, 0.44, robeHi),
      b(side * 0.44, -0.98, 0.1, 0.38, 0.2, 0.46, gold),
      b(side * 0.46, -1.18, 0.16, 0.25, 0.21, 0.27, glow, true),
    ],
  });

  // Auréole dorée tournante derrière la tête.
  const haloParts: Vox[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    haloParts.push(b(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0, 0.17, 0.17, 0.11, i % 2 === 0 ? gold : goldHi, i % 2 === 1));
  }
  const halo: SpinnerPart = { pivot: [0, 3.0, -0.36], parts: haloParts, axis: 'z', speed: 2.6 };

  // Lames orbitales autour du corps.
  const blades: Vox[] = [];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const x = Math.cos(a) * 1.95;
    const z = Math.sin(a) * 1.95;
    blades.push(
      b(x, 0.2, z, 0.2, 1.5, 0.2, blade),
      b(x, 1.04, z, 0.15, 0.22, 0.15, glow, true),
      b(x, -0.66, z, 0.32, 0.13, 0.32, gold),
    );
  }
  const orbit: SpinnerPart = { pivot: [0, 2.0, 0], parts: blades, axis: 'y', speed: 1.5 };

  // Deux petites lames plus proches, contrarotatives.
  const blades2: Vox[] = [];
  for (let i = 0; i < 2; i++) {
    const a = i * Math.PI + Math.PI / 2;
    const x = Math.cos(a) * 1.25;
    const z = Math.sin(a) * 1.25;
    blades2.push(
      b(x, -0.5, z, 0.18, 1.1, 0.18, blade),
      b(x, 0.14, z, 0.14, 0.2, 0.14, glow, true),
      b(x, -1.12, z, 0.28, 0.12, 0.28, gold),
    );
  }
  const orbit2: SpinnerPart = { pivot: [0, 2.95, 0], parts: blades2, axis: 'y', speed: -2.2 };

  return {
    body,
    head,
    armL: sleeve(-1),
    armR: sleeve(1),
    spinners: [halo, orbit, orbit2],
  };
}

// ------------------------------------------------------------ MISER
function miserBlueprint(): BossBlueprint {
  const gold = 0xdfae3c;
  const goldHi = 0xffe27a;
  const goldDk = 0x94661c;
  const teal = 0x1e5a66;
  const tealHi = 0x3a9aa8;
  const dark = 0x2a2016;
  const glow = 0xffe27a;
  const cyan = 0x7af0ff;
  const cloth = 0x3a2a1c;

  const body: Vox[] = [
    ...dupX([
      b(0.44, 0.16, 0.06, 0.52, 0.32, 0.7, dark),
      b(0.44, 0.62, 0, 0.46, 0.62, 0.54, goldDk),
      b(0.44, 0.6, 0.31, 0.38, 0.3, 0.12, gold),
      b(0.44, 0.92, 0.02, 0.56, 0.24, 0.62, teal),
    ]),
    // Pagne de pièces.
    b(0, 1.1, 0.02, 1.02, 0.36, 0.74, cloth),
    b(-0.36, 0.92, 0.4, 0.22, 0.22, 0.08, gold),
    b(-0.12, 0.9, 0.42, 0.22, 0.22, 0.08, goldHi),
    b(0.12, 0.92, 0.42, 0.22, 0.22, 0.08, goldDk),
    b(0.36, 0.9, 0.4, 0.22, 0.22, 0.08, gold),
    // Ventre rond à fente de coffre-fort.
    b(0, 1.56, 0.06, 1.36, 0.62, 1.08, gold),
    b(0, 1.58, 0.63, 0.88, 0.46, 0.1, goldDk),
    b(0, 1.58, 0.69, 0.52, 0.09, 0.05, glow, true),
    b(0, 1.56, 0.7, 0.15, 0.22, 0.06, dark),
    // Torse, plastron de jade et gemmes.
    b(0, 2.18, 0.02, 1.58, 0.72, 1.08, gold),
    b(0, 2.58, 0.02, 1.42, 0.16, 0.96, goldHi),
    b(0, 2.2, 0.59, 1.02, 0.5, 0.1, teal),
    b(0, 2.2, 0.64, 0.8, 0.1, 0.04, tealHi),
    b(-0.3, 2.2, 0.65, 0.15, 0.15, 0.05, cyan, true),
    b(0.3, 2.2, 0.65, 0.15, 0.15, 0.05, cyan, true),
    b(0, 2.2, 0.66, 0.16, 0.16, 0.05, glow, true),
    // Chaînes d'or.
    b(-0.52, 2.56, 0.52, 0.17, 0.2, 0.11, goldHi),
    b(-0.24, 2.44, 0.58, 0.17, 0.2, 0.11, goldHi),
    b(0.24, 2.44, 0.58, 0.17, 0.2, 0.11, goldHi),
    b(0.52, 2.56, 0.52, 0.17, 0.2, 0.11, goldHi),
    // Épaulières en piles de pièces.
    ...dupX([
      b(1.02, 2.52, 0.02, 0.62, 0.46, 0.74, goldDk),
      b(1.04, 2.8, 0.02, 0.52, 0.14, 0.62, gold),
      b(1.02, 2.96, 0.02, 0.36, 0.16, 0.44, goldHi),
      b(1.02, 3.1, 0.02, 0.22, 0.12, 0.28, gold),
    ]),
    b(0, 2.74, 0.06, 0.5, 0.22, 0.5, goldDk),
  ];

  const head: VoxPart = {
    pivot: [0, 2.82, 0.06],
    parts: [
      b(0, 0.3, 0, 0.74, 0.64, 0.64, gold),
      b(0, 0.3, 0.34, 0.58, 0.5, 0.08, goldDk),
      b(0, 0.32, 0.4, 0.36, 0.36, 0.08, gold),
      b(0, 0.32, 0.46, 0.15, 0.15, 0.08, dark),
      b(-0.22, 0.4, 0.4, 0.1, 0.075, 0.04, cyan, true),
      b(0.22, 0.4, 0.4, 0.1, 0.075, 0.04, cyan, true),
      b(0, 0.7, 0, 0.62, 0.13, 0.56, goldHi),
      b(-0.2, 0.86, 0, 0.15, 0.22, 0.15, gold),
      b(0, 0.94, 0, 0.17, 0.32, 0.17, goldHi),
      b(0.2, 0.86, 0, 0.15, 0.22, 0.15, gold),
    ],
  };

  const armL: VoxPart = {
    pivot: [-1.28, 2.44, 0.02],
    parts: [
      b(-0.1, -0.24, 0, 0.48, 0.6, 0.54, gold),
      b(-0.16, -0.64, 0.04, 0.42, 0.3, 0.46, goldDk),
      b(-0.2, -1.0, 0.1, 0.46, 0.46, 0.52, gold),
      // Bouclier-balance.
      b(-0.36, -1.16, 0.36, 1.04, 1.04, 0.13, goldDk),
      b(-0.36, -1.16, 0.45, 0.8, 0.8, 0.08, teal),
      b(-0.36, -1.16, 0.5, 0.17, 0.46, 0.05, goldHi),
      b(-0.36, -1.16, 0.51, 0.46, 0.16, 0.05, goldHi),
      b(-0.36, -1.16, 0.52, 0.26, 0.26, 0.05, glow, true),
    ],
  };

  const armR: VoxPart = {
    pivot: [1.28, 2.44, 0.02],
    parts: [
      b(0.1, -0.22, 0, 0.48, 0.56, 0.54, gold),
      b(0.16, -0.6, 0.04, 0.42, 0.3, 0.46, goldDk),
    ],
  };

  // Canon doré tenu par le bras droit.
  const weapon: VoxPart = {
    pivot: [0.2, -0.86, 0.24],
    parts: [
      b(0, 0, 0, 0.54, 0.52, 0.92, goldDk),
      b(0, 0, 0.66, 0.44, 0.44, 0.46, gold),
      b(0, 0, 0.93, 0.36, 0.36, 0.12, dark),
      b(0, 0, 0.99, 0.24, 0.24, 0.05, glow, true),
      b(0, -0.3, 0.12, 0.32, 0.13, 0.52, gold),
      b(0, 0.3, -0.1, 0.2, 0.1, 0.3, tealHi),
    ],
  };

  // Anneaux de pièces tournants autour de la taille.
  const coins: Vox[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    coins.push(
      b(Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4, 0.34, 0.34, 0.12, i % 2 === 0 ? gold : goldHi),
      b(Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4, 0.18, 0.18, 0.16, goldDk),
    );
  }
  const ring: SpinnerPart = { pivot: [0, 1.95, 0], parts: coins, axis: 'y', speed: 1.7 };

  const bigCoin: Vox[] = [
    b(0, 0, 0, 0.9, 0.9, 0.14, goldHi),
    b(0, 0, 0.08, 0.56, 0.56, 0.07, goldDk),
    b(0, 0, 0.13, 0.26, 0.26, 0.06, glow, true),
  ];
  const coinSpinner: SpinnerPart = { pivot: [0, 2.3, -0.86], parts: bigCoin, axis: 'z', speed: -2.4 };

  return { body, head, armL, armR, weapon, spinners: [ring, coinSpinner] };
}

// ------------------------------------------------------------ CRUCIBLE
function crucibleBlueprint(): BossBlueprint {
  const iron = 0x2e2a28;
  const ironHi = 0x4a423e;
  const ironDk = 0x181514;
  const rust = 0x8a4424;
  const glow = 0xff7a20;
  const hot = 0xffe0a0;
  const ember = 0xffb040;
  const brass = 0xb88030;
  const soot = 0x1a0f0a;

  const body: Vox[] = [
    ...dupX([
      b(0.48, 0.16, 0.06, 0.58, 0.32, 0.74, ironDk),
      b(0.48, 0.64, 0, 0.5, 0.66, 0.58, iron),
      b(0.48, 0.66, 0.33, 0.42, 0.34, 0.12, ironHi),
      b(0.48, 0.4, 0.0, 0.53, 0.075, 0.61, glow, true),
    ]),
    b(0, 1.12, 0.02, 1.18, 0.38, 0.88, ironDk),
    b(0, 1.3, 0.02, 1.26, 0.16, 0.94, ironHi),
    b(-0.44, 1.3, 0.5, 0.11, 0.11, 0.06, brass),
    b(0.44, 1.3, 0.5, 0.11, 0.11, 0.06, brass),
    // Foyer central : cadre, gouffre incandescent, grille.
    b(0, 2.0, 0.02, 1.52, 1.08, 1.08, iron),
    b(0, 2.0, 0.57, 0.92, 0.74, 0.12, soot),
    b(0, 2.0, 0.61, 0.76, 0.58, 0.07, glow, true),
    b(0, 1.94, 0.645, 0.42, 0.36, 0.06, hot, true),
    b(-0.24, 2.0, 0.68, 0.07, 0.72, 0.05, ironDk),
    b(0.24, 2.0, 0.68, 0.07, 0.72, 0.05, ironDk),
    b(0, 2.0, 0.68, 0.92, 0.07, 0.05, ironDk),
    b(0, 1.72, 0.69, 0.74, 0.1, 0.045, ember, true),
    b(0, 2.56, 0.02, 1.6, 0.15, 1.12, ironHi),
    ...dupX([
      b(0.7, 2.52, 0.52, 0.17, 0.17, 0.1, brass),
      b(0.7, 1.5, 0.52, 0.17, 0.17, 0.1, brass),
      b(0.58, 1.95, 0.53, 0.075, 0.56, 0.05, glow, true),
    ]),
    b(0, 2.0, -0.5, 1.3, 0.86, 0.26, ironDk),
    // Épaulières-cheminées.
    ...dupX([
      b(0.94, 2.2, 0.02, 0.62, 0.5, 0.68, rust),
      b(0.94, 2.66, 0.0, 0.44, 0.74, 0.48, iron),
      b(0.94, 3.08, 0.0, 0.54, 0.16, 0.58, ironHi),
      b(0.94, 3.2, 0.0, 0.38, 0.12, 0.4, glow, true),
      b(0.94, 3.34, 0.0, 0.22, 0.14, 0.24, ember, true),
    ]),
    b(0, 2.72, 0.12, 0.56, 0.22, 0.54, ironDk),
  ];

  const head: VoxPart = {
    pivot: [0, 2.7, 0.12],
    parts: [
      b(0, 0.24, 0, 0.68, 0.46, 0.58, iron),
      b(0, 0.28, 0.31, 0.52, 0.32, 0.08, ironHi),
      b(-0.15, 0.3, 0.36, 0.13, 0.075, 0.04, hot, true),
      b(0.15, 0.3, 0.36, 0.13, 0.075, 0.04, hot, true),
      b(0, 0.11, 0.34, 0.32, 0.085, 0.045, glow, true),
      b(-0.09, 0.11, 0.37, 0.04, 0.1, 0.03, ironDk),
      b(0.09, 0.11, 0.37, 0.04, 0.1, 0.03, ironDk),
      ...dupX([
        b(0.38, 0.38, 0, 0.17, 0.32, 0.21, ironDk),
        b(0.48, 0.62, 0, 0.13, 0.3, 0.15, brass),
      ]),
      b(0, 0.52, 0, 0.52, 0.1, 0.46, ironDk),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.08, -0.22, 0, 0.48, 0.56, 0.52, iron),
    b(-0.14, -0.62, 0.04, 0.42, 0.32, 0.46, rust),
    b(-0.16, -0.96, 0.1, 0.48, 0.46, 0.52, iron),
    b(-0.18, -1.34, 0.14, 0.64, 0.46, 0.64, ironHi),
    b(-0.18, -1.34, 0.48, 0.42, 0.11, 0.05, glow, true),
  ];

  const armRParts: Vox[] = [
    b(0.08, -0.2, 0.02, 0.48, 0.54, 0.52, iron),
    b(0.14, -0.58, 0.08, 0.42, 0.32, 0.46, rust),
    b(0.16, -0.9, 0.18, 0.48, 0.44, 0.52, iron),
    b(0.18, -1.26, 0.28, 0.52, 0.42, 0.56, ironHi),
  ];

  const weapon: VoxPart = {
    pivot: [0.18, -1.34, 0.3],
    parts: [
      b(0, -0.4, 0.1, 0.19, 1.5, 0.19, ironDk),
      b(0, -1.16, 0.1, 0.94, 0.58, 0.74, iron),
      b(0, -1.16, 0.5, 0.68, 0.13, 0.06, glow, true),
      b(-0.52, -1.16, 0.1, 0.13, 0.46, 0.54, brass),
      b(0.52, -1.16, 0.1, 0.13, 0.46, 0.54, brass),
      b(0, -1.54, 0.1, 0.42, 0.18, 0.42, rust),
      b(0, -0.72, 0.1, 0.3, 0.12, 0.3, brass),
    ],
  };

  // Braises en orbite autour des cheminées.
  const embersParts: Vox[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    embersParts.push(b(Math.cos(a) * 1.3, Math.sin(i * 1.3) * 0.3, Math.sin(a) * 1.3, 0.17, 0.17, 0.17, i % 2 === 0 ? ember : hot, true));
  }
  const embers: SpinnerPart = { pivot: [0, 3.4, 0], parts: embersParts, axis: 'y', speed: 1.9 };

  return {
    body,
    head,
    armL: { pivot: [-1.1, 2.38, 0.02], parts: armLParts },
    armR: { pivot: [1.1, 2.38, 0.02], parts: armRParts },
    weapon,
    spinners: [embers],
  };
}

// ------------------------------------------------------------ WYRM
function wyrmBlueprint(): BossBlueprint {
  const scale = 0x3a1410;
  const scaleHi = 0x7a2a1a;
  const scaleDk = 0x220c09;
  const belly = 0xc85a22;
  const bellyHi = 0xf08a3a;
  const bone = 0xe8d0a0;
  const wing = 0xa8261a;
  const wingDk = 0x5c1410;
  const wingHi = 0xff6a20;
  const glow = 0xffb040;
  const fire = 0xff7a20;

  const body: Vox[] = [
    // Torse, poitrail et dos.
    b(0, 1.72, 0.1, 1.0, 0.92, 1.5, scale),
    b(0, 1.58, 0.6, 0.72, 0.62, 0.26, belly),
    b(0, 1.62, 0.76, 0.52, 0.42, 0.1, bellyHi),
    b(0, 2.24, 0, 0.82, 0.26, 1.32, scaleDk),
    b(0, 2.46, -0.3, 0.15, 0.3, 0.24, bone),
    b(0, 2.44, -0.66, 0.14, 0.26, 0.2, bone),
    b(0, 2.34, -0.98, 0.12, 0.2, 0.18, bone),
    b(0, 1.4, -0.34, 0.7, 0.3, 0.6, belly),
    // Cou.
    b(0, 2.34, 0.58, 0.56, 0.72, 0.56, scale),
    b(0, 2.28, 0.86, 0.42, 0.54, 0.14, belly),
    b(0, 2.52, 0.5, 0.46, 0.2, 0.4, scaleHi),
  ];

  const head: VoxPart = {
    pivot: [0, 2.76, 0.86],
    parts: [
      b(0, 0.1, 0.18, 0.62, 0.48, 0.68, scale),
      b(0, 0.38, 0.14, 0.48, 0.1, 0.52, scaleHi),
      b(0, -0.04, 0.6, 0.44, 0.28, 0.38, scaleHi),
      b(-0.11, 0.05, 0.8, 0.075, 0.055, 0.04, glow, true),
      b(0.11, 0.05, 0.8, 0.075, 0.055, 0.04, glow, true),
      b(0, -0.26, 0.48, 0.4, 0.15, 0.46, belly),
      b(0, -0.13, 0.54, 0.31, 0.1, 0.4, fire, true),
      b(-0.15, -0.13, 0.73, 0.075, 0.22, 0.07, bone),
      b(0.15, -0.13, 0.73, 0.075, 0.22, 0.07, bone),
      b(0.21, 0.17, 0.44, 0.11, 0.075, 0.04, glow, true),
      b(-0.21, 0.17, 0.44, 0.11, 0.075, 0.04, glow, true),
      // Cornes recourbées.
      ...dupX([
        b(0.27, 0.38, 0, 0.17, 0.25, 0.19, scaleDk),
        b(0.39, 0.64, -0.16, 0.15, 0.42, 0.17, bone),
        b(0.49, 0.9, -0.34, 0.11, 0.3, 0.13, bone),
      ]),
      b(0, 0.52, -0.1, 0.11, 0.27, 0.31, bone),
      b(0, 0.44, -0.36, 0.11, 0.21, 0.25, bone),
    ],
  };

  const armL: VoxPart = {
    pivot: [-0.56, 2.02, 0.46],
    parts: [
      b(-0.16, -0.16, 0.1, 0.25, 0.46, 0.25, scale),
      b(-0.22, -0.44, 0.3, 0.23, 0.21, 0.27, scaleHi),
      b(-0.31, -0.55, 0.44, 0.065, 0.17, 0.065, bone),
      b(-0.22, -0.57, 0.46, 0.065, 0.19, 0.065, bone),
      b(-0.13, -0.55, 0.44, 0.065, 0.17, 0.065, bone),
    ],
  };
  const armR: VoxPart = {
    pivot: [0.56, 2.02, 0.46],
    parts: mirror(armL.parts),
  };

  // Ailes de chauve-souris enflammées (posées déployées, animées ensuite).
  const wingRParts: Vox[] = [
    b(0.5, 0.42, 0, 1.0, 0.2, 0.25, scaleDk),
    b(1.12, 0.72, 0, 0.23, 0.72, 0.23, scaleDk),
    b(1.52, 0.1, 0, 0.17, 1.72, 0.17, scaleDk),
    b(1.0, -0.4, 0, 0.15, 1.6, 0.15, scaleDk),
    b(0.5, -0.32, 0, 0.13, 1.24, 0.13, scaleDk),
    b(1.26, 0.28, 0, 1.0, 1.0, 0.1, wing),
    b(1.3, -0.62, 0, 0.86, 0.8, 0.09, wingDk),
    b(0.72, -0.92, 0, 0.86, 0.82, 0.09, wing),
    b(0.56, -0.3, 0, 0.5, 0.5, 0.085, wingDk),
    b(1.52, 1.02, 0, 0.12, 0.26, 0.12, glow, true),
    b(1.7, 0.5, 0, 0.1, 0.2, 0.1, wingHi, true),
    b(0.9, 1.0, 0, 0.12, 0.22, 0.12, wingHi, true),
  ];
  const wingsL: VoxPart[] = [{ pivot: [-0.42, 2.32, 0.12], parts: mirror(wingRParts) }];
  const wingsR: VoxPart[] = [{ pivot: [0.42, 2.32, 0.12], parts: wingRParts }];

  // Queue articulée en trois segments (pivots relatifs au segment précédent).
  const tails: VoxPart[] = [
    {
      pivot: [0, 1.34, -0.72],
      parts: [
        b(0, -0.06, -0.5, 0.58, 0.52, 1.0, scale),
        b(0, 0.2, -0.5, 0.18, 0.2, 0.84, scaleDk),
        b(0, -0.34, -0.5, 0.42, 0.1, 0.9, belly),
        b(0, 0.34, -0.4, 0.14, 0.22, 0.24, bone),
      ],
    },
    {
      pivot: [0, -0.16, -1.0],
      parts: [
        b(0, 0, -0.42, 0.42, 0.4, 0.9, scale),
        b(0, 0.24, -0.36, 0.13, 0.2, 0.3, bone),
        b(0, -0.22, -0.42, 0.3, 0.08, 0.8, belly),
        b(0, 0.06, -0.42, 0.14, 0.14, 0.76, scaleDk),
      ],
    },
    {
      pivot: [0, -0.08, -0.84],
      parts: [
        b(0, 0, -0.4, 0.28, 0.27, 0.84, scaleHi),
        b(0, 0.03, -0.92, 0.32, 0.32, 0.32, glow, true),
        b(0, 0.03, -1.14, 0.2, 0.2, 0.18, fire, true),
      ],
    },
  ];

  return { body, head, armL, armR, wingsL, wingsR, tails };
}

// ------------------------------------------------------------ SECRET (L'ÉCHO DU TRÔNE)
// Roi d'obsidienne couronné, né du musée complet : armure noire et or, braise violette,
// grande couronne à pointes, ailes d'or et de lumière, sceptre à cristal et éclats en orbite.
function secretBlueprint(): BossBlueprint {
  const obs = 0x1c1a28;
  const obsHi = 0x35304e;
  const iron = 0x55506e;
  const gold = 0xd8a848;
  const goldHi = 0xffe08a;
  const violet = 0x6a34b8;
  const violetHi = 0xb478ff;
  const glow = 0xe2b8ff;
  const crimson = 0x8a1c3a;
  const bone = 0xe0d4bc;

  const body: Vox[] = [
    // Jambes et cuissards d'obsidienne.
    ...dupX([
      b(0.34, 0.12, 0.08, 0.5, 0.24, 0.78, obsHi),
      b(0.34, 0.5, 0, 0.42, 0.8, 0.56, obs),
      b(0.34, 0.5, 0.26, 0.26, 0.6, 0.1, iron),
      b(0.34, 0.84, 0.24, 0.46, 0.28, 0.24, gold),
      b(0.34, 0.18, 0.36, 0.34, 0.1, 0.14, goldHi),
    ]),
    // Ceinture, tabard pourpre et pagne.
    b(0, 1.16, 0, 1.04, 0.3, 0.72, gold),
    b(0, 1.22, 0.3, 0.34, 0.34, 0.16, violet, true),
    b(0, 0.86, 0.26, 0.5, 0.72, 0.1, crimson),
    b(0, 0.86, -0.32, 0.58, 0.84, 0.1, crimson),
    b(0, 0.64, 0.32, 0.26, 0.3, 0.06, gold),
    // Torse et plastron.
    b(0, 1.72, 0, 1.12, 0.92, 0.76, obs),
    b(0, 1.82, 0.34, 0.82, 0.62, 0.16, iron),
    ...dupX([b(0.3, 1.96, 0.4, 0.32, 0.2, 0.12, gold), b(0.42, 1.7, 0.34, 0.14, 0.3, 0.14, obsHi)]),
    b(0, 1.45, 0.3, 0.64, 0.12, 0.16, obsHi),
    b(0, 1.32, 0.28, 0.52, 0.1, 0.14, obsHi),
    b(0, 1.78, 0.42, 0.42, 0.42, 0.08, gold),
    b(0, 1.78, 0.46, 0.24, 0.24, 0.1, glow, true),
    // Épaulières à pointes dorées.
    ...dupX([
      b(0.74, 2.12, 0.02, 0.52, 0.38, 0.76, obsHi),
      b(0.86, 2.36, 0.02, 0.22, 0.36, 0.3, gold),
      b(1.0, 2.6, 0.0, 0.14, 0.32, 0.18, goldHi),
      b(0.68, 2.24, 0.3, 0.3, 0.2, 0.2, gold),
    ]),
    // Col haut et dos.
    b(0, 2.24, -0.12, 0.74, 0.4, 0.56, obsHi),
    ...dupX([b(0.36, 2.48, -0.12, 0.16, 0.36, 0.3, gold)]),
    b(0, 1.9, -0.44, 1.0, 0.74, 0.22, obs),
  ];

  const head: VoxPart = {
    pivot: [0, 2.46, 0.04],
    parts: [
      b(0, 0.12, 0, 0.52, 0.52, 0.52, obs),
      b(0, 0.3, 0.02, 0.58, 0.14, 0.56, obsHi),
      b(0, 0.4, 0, 0.46, 0.1, 0.48, gold),
      // Yeux et masque.
      b(-0.11, 0.14, 0.27, 0.1, 0.06, 0.05, glow, true),
      b(0.11, 0.14, 0.27, 0.1, 0.06, 0.05, glow, true),
      b(0, 0.02, 0.27, 0.2, 0.16, 0.06, bone),
      b(-0.06, 0.0, 0.31, 0.05, 0.14, 0.03, obs),
      b(0.06, 0.0, 0.31, 0.05, 0.14, 0.03, obs),
      // Grande couronne à pointes.
      b(0, 0.62, 0, 0.12, 0.38, 0.14, goldHi),
      ...dupX([
        b(0.17, 0.58, 0, 0.1, 0.3, 0.12, gold),
        b(0.29, 0.5, 0, 0.08, 0.22, 0.1, gold),
        b(0.24, 0.62, 0, 0.07, 0.12, 0.08, violetHi, true),
      ]),
      b(0, 0.88, 0, 0.09, 0.14, 0.09, glow, true),
      b(0, 0.44, 0.24, 0.12, 0.12, 0.06, violet, true),
    ],
  };

  const armLParts: Vox[] = [
    b(-0.04, -0.2, 0.04, 0.32, 0.62, 0.34, obs),
    b(-0.06, -0.52, 0.2, 0.32, 0.28, 0.36, obsHi),
    b(-0.06, -0.54, 0.38, 0.34, 0.1, 0.08, gold),
    b(-0.19, -0.78, 0.38, 0.07, 0.24, 0.08, bone),
    b(-0.06, -0.82, 0.42, 0.07, 0.26, 0.08, bone),
    b(0.07, -0.78, 0.38, 0.07, 0.24, 0.08, bone),
  ];
  const armRParts: Vox[] = [
    b(0.04, -0.2, 0.04, 0.32, 0.62, 0.34, obs),
    b(0.06, -0.52, 0.2, 0.32, 0.28, 0.36, obsHi),
    b(0.06, -0.54, 0.38, 0.34, 0.1, 0.08, gold),
    b(0.19, -0.78, 0.38, 0.07, 0.24, 0.08, bone),
    b(0.06, -0.82, 0.42, 0.07, 0.26, 0.08, bone),
    b(-0.07, -0.78, 0.38, 0.07, 0.24, 0.08, bone),
  ];

  // Sceptre à cristal tenu dans la main droite.
  const weapon: VoxPart = {
    pivot: [0.06, -1.3, 0.42],
    parts: [
      b(0, 0.0, 0, 0.11, 2.3, 0.11, obsHi),
      b(0, -0.2, 0, 0.16, 0.14, 0.16, gold),
      b(0, 0.62, 0, 0.18, 0.14, 0.18, gold),
      b(0, 0.92, 0, 0.16, 0.5, 0.16, gold),
      b(0, 1.34, 0, 0.24, 0.34, 0.24, violetHi, true),
      b(0, 1.58, 0, 0.12, 0.2, 0.12, glow, true),
      ...dupX([
        b(0.3, 1.04, 0, 0.38, 0.1, 0.12, goldHi),
        b(0.5, 1.2, 0, 0.1, 0.38, 0.1, gold),
        b(0.5, 1.44, 0, 0.08, 0.14, 0.08, glow, true),
      ]),
      b(0, -1.1, 0, 0.16, 0.22, 0.16, gold),
      b(0, -1.28, 0, 0.1, 0.16, 0.1, glow, true),
    ],
  };

  // Ailes d'or et de lumière violette.
  const wingRParts: Vox[] = [
    b(0.5, 0.5, 0, 1.2, 0.16, 0.2, obsHi),
    b(1.24, 0.95, 0, 0.16, 0.95, 0.16, gold),
    b(1.66, 1.34, 0, 0.12, 0.72, 0.12, violet, true),
    b(1.98, 1.62, 0, 0.08, 0.42, 0.08, glow, true),
    b(0.5, -0.38, 0, 0.13, 1.0, 0.13, gold),
    b(0.96, -0.64, 0, 0.12, 0.8, 0.12, violet, true),
    b(1.36, -0.82, 0, 0.08, 0.5, 0.08, glow, true),
    b(0.78, -0.1, 0, 0.13, 0.74, 0.13, gold),
    b(1.2, 0.2, 0, 0.1, 0.6, 0.1, violet, true),
    b(1.52, 0.44, 0, 0.08, 0.36, 0.08, glow, true),
    b(1.24, 1.42, 0, 0.14, 0.14, 0.14, goldHi),
  ];
  const wingsL: VoxPart[] = [{ pivot: [-0.36, 2.14, -0.28], parts: mirror(wingRParts) }];
  const wingsR: VoxPart[] = [{ pivot: [0.36, 2.14, -0.28], parts: wingRParts }];

  // Éclats de couronne en orbite autour du boss (rotation continue).
  const spinners: SpinnerPart[] = [
    {
      axis: 'y',
      speed: 1.5,
      pivot: [0, 2.86, 0],
      parts: [
        b(1.25, 0, 0, 0.18, 0.18, 0.18, goldHi, true),
        b(-1.25, 0, 0, 0.18, 0.18, 0.18, goldHi, true),
        b(0, 0, 1.25, 0.18, 0.18, 0.18, violetHi, true),
        b(0, 0, -1.25, 0.18, 0.18, 0.18, violetHi, true),
        b(0.88, 0.16, 0.88, 0.12, 0.12, 0.12, glow, true),
        b(-0.88, 0.16, -0.88, 0.12, 0.12, 0.12, glow, true),
      ],
    },
  ];

  return {
    body,
    head,
    armL: { pivot: [-0.76, 2.1, 0.04], parts: armLParts },
    armR: { pivot: [0.76, 2.1, 0.04], parts: armRParts },
    weapon,
    wingsL,
    wingsR,
    spinners,
  };
}

const BLUEPRINTS: Record<Exclude<BossKind, 'boss'>, () => BossBlueprint> = {
  warden: wardenBlueprint,
  hive: hiveBlueprint,
  choir: choirBlueprint,
  miser: miserBlueprint,
  crucible: crucibleBlueprint,
  wyrm: wyrmBlueprint,
  secret: secretBlueprint,
};

// Aplatit un blueprint en liste de boîtes (pose de repos) pour le sprite.
// Angle de vue 3/4 du sprite : on montre le côté qui porte l'arme du boss.
export function bossSpriteYaw(kind: BossKind): number {
  switch (kind) {
    case 'warden':
    case 'miser':
    case 'crucible':
    case 'wyrm':
    case 'secret':
      return -0.5;
    default:
      return 0.52;
  }
}

export function bossSpriteParts(kind: BossKind): Vox[] {
  if (kind === 'boss') return [];
  const bp = BLUEPRINTS[kind]();
  const out: Vox[] = [...bp.body];
  const flat = (p: VoxPart, base: [number, number, number] = [0, 0, 0]): Vox[] =>
    shift(p.parts, base[0] + p.pivot[0], base[1] + p.pivot[1], base[2] + p.pivot[2]);
  const add = (p: VoxPart | undefined, base: [number, number, number] = [0, 0, 0]): void => {
    if (p) out.push(...flat(p, base));
  };
  add(bp.head);
  add(bp.armL);
  // Le gardien tient son marteau relevé devant lui sur le sprite (au repos,
  // la masse traîne au sol et sort du cadre).
  if (kind === 'warden' && bp.armR) {
    const pivot: [number, number, number] = [bp.armR.pivot[0], bp.armR.pivot[1], bp.armR.pivot[2]];
    const lifted = bp.armR.parts.map((p) => ({ ...p }));
    if (bp.weapon) lifted.push(...flat(bp.weapon, bp.armR.pivot));
    const ang = -0.95;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    for (const p of lifted) {
      const dx = p.x - pivot[0];
      const dy = p.y - pivot[1];
      const dz = p.z - pivot[2];
      out.push({ ...p, x: pivot[0] + dx, y: pivot[1] + dy * c - dz * s, z: pivot[2] + dy * s + dz * c });
    }
  } else {
    add(bp.armR);
    add(bp.weapon, bp.armR ? bp.armR.pivot : [0, 0, 0]);
  }
  for (const w of bp.wingsL ?? []) add(w);
  for (const w of bp.wingsR ?? []) add(w);
  for (const s of bp.spinners ?? []) add(s);
  for (const l of bp.legs ?? []) add(l);
  add(bp.abdomen);
  let prev: [number, number, number] = [0, 0, 0];
  for (const t of bp.tails ?? []) {
    prev = [prev[0] + t.pivot[0], prev[1] + t.pivot[1], prev[2] + t.pivot[2]];
    out.push(...shift(t.parts, prev[0], prev[1], prev[2]));
  }
  return out;
}

// ------------------------------------------------------ rig 3D articulé + animation

export interface BossRig {
  kind: BossKind;
  group: THREE.Group;
  body: THREE.Group;
  head: THREE.Group | null;
  armL: THREE.Group | null;
  armR: THREE.Group | null;
  weapon: THREE.Group | null;
  wingsL: THREE.Group[];
  wingsR: THREE.Group[];
  spinners: THREE.Group[];
  spinAxis: ('x' | 'y' | 'z')[];
  spinSpeed: number[];
  legs: THREE.Group[];
  tails: THREE.Group[];
  abdomen: THREE.Group | null;
  mats: VoxMats;
  aura: THREE.PointLight;
  hover: number;
  scale: number;
  auraColor: number;
  auraRage: number;
  spark: number;
  sparkY: number;
  /** Positions de repos de certains bras (pour les reculs). */
  armRBase: THREE.Vector3;
  armLBase: THREE.Vector3;
  headBaseZ: number;
}

export function buildBossRig(kind: BossKind): BossRig {
  const def = BOSS_DEFS[kind];
  const bp = BLUEPRINTS[kind as Exclude<BossKind, 'boss'>]();
  const mats = makeVoxMats();
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  body.add(voxMesh(bp.body, mats));

  const attach = (part: VoxPart, parent: THREE.Object3D): THREE.Group => {
    const g = new THREE.Group();
    g.position.set(part.pivot[0], part.pivot[1], part.pivot[2]);
    g.add(voxMesh(part.parts, mats));
    parent.add(g);
    return g;
  };

  const head = bp.head ? attach(bp.head, body) : null;
  const armL = bp.armL ? attach(bp.armL, body) : null;
  const armR = bp.armR ? attach(bp.armR, body) : null;
  const weapon = bp.weapon && armR ? attach(bp.weapon, armR) : null;
  const wingsL = (bp.wingsL ?? []).map((p) => attach(p, body));
  const wingsR = (bp.wingsR ?? []).map((p) => attach(p, body));
  const spinners: THREE.Group[] = [];
  const spinAxis: ('x' | 'y' | 'z')[] = [];
  const spinSpeed: number[] = [];
  for (const s of bp.spinners ?? []) {
    spinners.push(attach(s, body));
    spinAxis.push(s.axis);
    spinSpeed.push(s.speed);
  }
  const legs = (bp.legs ?? []).map((p) => attach(p, body));
  const tails: THREE.Group[] = [];
  let parent: THREE.Object3D = body;
  for (const t of bp.tails ?? []) {
    const g = attach(t, parent);
    tails.push(g);
    parent = g;
  }
  const abdomen = bp.abdomen ? attach(bp.abdomen, body) : null;

  const aura = new THREE.PointLight(def.auraColor, 34, 22, 1.4);
  const auraY = kind === 'hive' || kind === 'wyrm' ? 1.6 : 2.2;
  aura.position.set(0, auraY, 0.5);
  body.add(aura);

  group.scale.setScalar(def.scale);
  return {
    kind,
    group,
    body,
    head,
    armL,
    armR,
    weapon,
    wingsL,
    wingsR,
    spinners,
    spinAxis,
    spinSpeed,
    legs,
    tails,
    abdomen,
    mats,
    aura,
    hover: def.hover,
    scale: def.scale,
    auraColor: def.auraColor,
    auraRage: def.auraRage,
    spark: def.sparkColor,
    sparkY: def.sparkY,
    armRBase: armR ? armR.position.clone() : new THREE.Vector3(),
    armLBase: armL ? armL.position.clone() : new THREE.Vector3(),
    headBaseZ: head ? head.position.z : 0,
  };
}

export interface BossRigAnim {
  t: number;
  dt: number;
  phase2: boolean;
  entrance: boolean;
  windup: boolean;
  attack: boolean;
  stateTime: number;
  hit: boolean;
  parry: boolean;
  dead: boolean;
  deathT: number;
}

function dampAngle(cur: number, target: number, rate: number, dt: number): number {
  return cur + (target - cur) * Math.min(1, rate * dt);
}

// Anime le rig complet : flottement, tôle, ailes, pattes, queue, armes, lueurs.
export function animateBossRig(rig: BossRig, o: BossRigAnim): void {
  const t = o.t;
  const dt = Math.max(0.0001, o.dt);

  if (o.dead) {
    const k = Math.min(1, Math.max(0, o.deathT / 1.9));
    rig.mats.glow.color.setRGB(k < 0.5 ? 2.2 : 2.4, k < 0.5 ? 2.2 : 0.8, k < 0.5 ? 2.2 : 0.5);
    rig.aura.color.setHex(0xff3a1a);
    rig.aura.intensity = 70 * (1 - k) + Math.sin(k * 60) * 25 * (1 - k);
    rig.body.position.x = Math.sin(t * 34) * 0.12 * (1 - k);
    for (let i = 0; i < rig.wingsL.length; i++) {
      const wl = rig.wingsL[i];
      const wr = rig.wingsR[i];
      if (wl) wl.rotation.z = -k * 1.5 - Math.sin(t * 22 + i) * 0.1;
      if (wr) wr.rotation.z = k * 1.5 + Math.sin(t * 22 + i) * 0.1;
    }
    if (rig.head) rig.head.rotation.x = k * 0.7;
    return;
  }

  const st = o.stateTime;
  const attackK = o.attack ? Math.min(1, Math.max(0, st / 0.22)) : 0;
  const flip = o.entrance ? Math.sin(Math.min(1, st / 3.2) * Math.PI) * 0.2 : 0;

  // Corps : flottement, inclinaison, secousse quand touché.
  rig.body.position.y = Math.sin(t * 2.2) * 0.06 + (o.windup ? Math.sin(t * 22) * 0.02 : 0);
  rig.body.position.x = o.hit ? Math.sin(t * 80) * 0.07 : 0;
  rig.body.rotation.x =
    flip + (o.windup ? -0.18 : o.attack ? 0.34 : 0.03 + Math.sin(t * 1.7) * 0.02);
  rig.body.rotation.z = Math.sin(t * 1.3) * 0.03 + (o.attack ? -0.1 * attackK : 0);
  rig.body.rotation.y = o.attack ? Math.sin(attackK * Math.PI) * 0.45 : o.windup ? -0.2 : 0;

  if (rig.head) {
    rig.head.rotation.x = o.windup ? 0.22 : o.attack ? -0.16 : Math.sin(t * 1.9) * 0.05;
    rig.head.rotation.y = o.entrance ? Math.sin(t * 2.2) * 0.25 : Math.sin(t * 0.8) * 0.14;
    rig.head.position.z = rig.headBaseZ + (rig.kind === 'wyrm' && o.attack ? 0.36 * attackK : 0);
  }

  // Ailes : battement ample, déployées à l'entrée et en phase 2, repliées en attaque.
  const flapSpeed = o.phase2 ? 7.2 : o.entrance ? 5.2 : 3;
  const spreadK = o.entrance ? 0.22 : o.phase2 ? 0.16 : o.windup ? 0.26 : o.attack ? -0.36 : 0;
  const waveAmp = rig.kind === 'wyrm' ? 0.26 : 0.12;
  for (let i = 0; i < rig.wingsR.length; i++) {
    const wave = Math.sin(t * flapSpeed + i * 0.6) * waveAmp * (o.phase2 ? 1.25 : 1);
    const wr = rig.wingsR[i];
    const wl = rig.wingsL[i];
    if (wr) wr.rotation.z = spreadK + wave;
    if (wl) wl.rotation.z = -(spreadK + wave);
    if (wr) wr.rotation.x = Math.sin(t * 1.4 + i) * 0.06;
    if (wl) wl.rotation.x = Math.sin(t * 1.4 + i) * 0.06;
  }

  // Queue articulée.
  for (let i = 0; i < rig.tails.length; i++) {
    const seg = rig.tails[i];
    if (!seg) continue;
    seg.rotation.y = Math.sin(t * 2.2 - i * 0.7) * (0.16 + i * 0.03) + (o.attack ? 0.12 : 0);
    seg.rotation.x = Math.sin(t * 1.6 - i) * 0.06 - (o.windup ? 0.08 : 0);
  }

  // Patte de la mère des larves : frétillement rapide, accéléré en phase 2.
  for (let i = 0; i < rig.legs.length; i++) {
    const leg = rig.legs[i];
    if (!leg) continue;
    const side = i % 2 === 0 ? 1 : -1;
    leg.rotation.x = Math.sin(t * 8.5 + i * 1.35) * 0.2 * (o.phase2 ? 1.4 : 1) - (o.attack ? 0.25 : 0);
    leg.rotation.z = side * Math.sin(t * 4.2 + i * 0.8) * 0.08;
  }

  // Éléments en rotation continue (auréoles, lames, pièces, braises).
  for (let i = 0; i < rig.spinners.length; i++) {
    const sp = rig.spinners[i];
    if (!sp) continue;
    const speed = (rig.spinSpeed[i] ?? 1) * (o.phase2 ? 2.1 : 1) * (o.entrance ? 1.4 : 1);
    const axis = rig.spinAxis[i] ?? 'y';
    sp.rotation[axis] += dt * speed;
  }

  // Spécifiques par archétype.
  switch (rig.kind) {
    case 'warden': {
      const armTarget = o.entrance ? -2.3 : o.windup ? -2.3 : o.attack ? 0.95 : 0.15 + Math.sin(t * 1.6) * 0.05;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, armTarget, o.entrance ? 9 : 16, dt);
        rig.armR.rotation.z = 0.2;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.entrance ? -0.3 : o.windup ? -0.35 + Math.sin(t * 26) * 0.03 : o.attack ? 0.35 : 0.08, 16, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.9 : o.windup ? -0.6 : 0.05 + Math.sin(t * 1.5) * 0.06, 10, dt);
        rig.armL.rotation.z = -0.22 - Math.sin(t * 1.8) * 0.05;
      }
      break;
    }
    case 'hive': {
      if (rig.abdomen) {
        const pulse = 1 + Math.sin(t * (o.phase2 ? 7 : 4)) * (o.phase2 ? 0.09 : 0.05) + (o.windup ? 0.09 : 0);
        rig.abdomen.scale.setScalar(pulse);
        rig.abdomen.rotation.x = o.windup ? -0.14 : o.attack ? 0.16 : Math.sin(t * 1.5) * 0.04;
      }
      if (rig.armR) rig.armR.rotation.x = o.windup ? -0.5 : 0.1;
      if (rig.armL) rig.armL.rotation.x = o.windup ? -0.5 : 0.1;
      break;
    }
    case 'choir': {
      const raise = o.entrance ? -0.35 : o.windup ? -1.25 : o.attack ? 0.55 : 0.05 + Math.sin(t * 1.6) * 0.06;
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, raise, 10, dt);
        rig.armL.rotation.z = -(0.12 + (o.windup ? 0.32 : 0) + Math.sin(t * 1.7) * 0.04);
      }
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, raise, 10, dt);
        rig.armR.rotation.z = 0.12 + (o.windup ? 0.32 : 0) + Math.sin(t * 1.7) * 0.04;
      }
      break;
    }
    case 'miser': {
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, o.entrance ? -0.5 : o.windup ? -0.42 : 0.06 + Math.sin(t * 1.5) * 0.04, 10, dt);
        rig.armR.position.z = rig.armRBase.z - (o.attack ? 0.22 * attackK : 0);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.6 : o.windup ? -0.72 : o.attack ? 0.38 : 0.06, 10, dt);
        rig.armL.rotation.z = 0.1 + (o.windup ? 0.2 : 0);
      }
      break;
    }
    case 'crucible': {
      const armTarget = o.entrance ? -2.2 : o.windup ? -2.2 : o.attack ? 0.9 : 0.12 + Math.sin(t * 1.4) * 0.05;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, armTarget, o.entrance ? 9 : 15, dt);
        rig.armR.rotation.z = 0.2;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.entrance ? -0.25 : o.windup ? -0.4 + Math.sin(t * 26) * 0.03 : o.attack ? 0.3 : 0.08, 15, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -1.5 : o.windup ? -1.6 : o.attack ? 0.7 : 0.12 + Math.sin(t * 1.5 + 1) * 0.06, 11, dt);
        rig.armL.rotation.z = -0.22;
      }
      break;
    }
    case 'wyrm': {
      const reach = o.entrance ? -0.8 : o.windup ? -0.85 : o.attack ? 0.7 : 0.1 + Math.sin(t * 3) * 0.1;
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, reach, 12, dt);
        rig.armL.rotation.z = -0.15;
      }
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, reach, 12, dt);
        rig.armR.rotation.z = 0.15;
      }
      break;
    }
    case 'secret': {
      // Sceptre levé au repos, brandi en télégraphe puis abattu en attaque ; bras gauche en garde.
      const scepter = o.entrance ? -0.55 : o.windup ? -0.85 + Math.sin(t * 24) * 0.04 : o.attack ? 0.72 : 0.08 + Math.sin(t * 1.8) * 0.05;
      if (rig.armR) {
        rig.armR.rotation.x = dampAngle(rig.armR.rotation.x, scepter, o.entrance ? 8 : 14, dt);
        rig.armR.rotation.z = 0.16;
      }
      if (rig.weapon) {
        rig.weapon.rotation.x = dampAngle(rig.weapon.rotation.x, o.attack ? 0.22 : o.windup ? -0.18 : 0.04, 14, dt);
      }
      if (rig.armL) {
        rig.armL.rotation.x = dampAngle(rig.armL.rotation.x, o.entrance ? -0.9 : o.windup ? -1.05 : o.attack ? 0.5 : 0.06 + Math.sin(t * 1.6 + 1) * 0.05, 10, dt);
        rig.armL.rotation.z = -0.2;
      }
      break;
    }
    default:
      break;
  }

  // Lueurs : dorées au repos, rouges/incandescentes en phase 2, blanches en télégraphe.
  if (o.hit || o.parry) {
    rig.mats.glow.color.setRGB(2.5, 2.5, 2.5);
  } else if (o.phase2) {
    rig.mats.glow.color.setRGB(1.05, 0.62, 0.42);
  } else {
    rig.mats.glow.color.setRGB(1, 1, 1);
  }
  rig.aura.color.setHex(o.phase2 ? rig.auraRage : rig.auraColor);
  rig.aura.intensity = (o.entrance ? 50 : 34) + Math.sin(t * (o.phase2 ? 9 : 5)) * 7;
}

// Libère les géométries et matériaux d'un rig.
export function disposeBossRig(rig: BossRig): void {
  rig.group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) obj.geometry.dispose();
  });
  rig.mats.body.dispose();
  rig.mats.glow.dispose();
}

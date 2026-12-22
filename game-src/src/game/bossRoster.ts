// Identité des boss du module de jeu : archétype, nom propre au niveau, sous-titre et
// multiplicateur de PV. Module pur (sans three.js) partagé par enemies/bosses.ts et le guide.

import { LEVELS_PER_CHAPTER } from './levels';

export type BossKind =
  | 'boss'
  | 'warden'
  | 'hive'
  | 'choir'
  | 'miser'
  | 'crucible'
  | 'wyrm'
  | 'secret'
  | 'titan'
  | 'oracle'
  | 'duelliste'
  | 'inquisiteur'
  | 'horloge'
  | 'machine'
  | 'metamorphe'
  | 'invocateur';

/** Les trois archétypes de boss ajoutés par la vague v1.16 (motifs d'attaque propres + phase 2). */
export type NewBossKind = 'titan' | 'oracle' | 'duelliste';
export const NEW_BOSS_KINDS: NewBossKind[] = ['titan', 'oracle', 'duelliste'];

/** L'archétype de boss ajouté par la vague v1.18 (motif SENTENCE DE FEU + phase 2). */
export type V118BossKind = 'inquisiteur';
export const V118_BOSS_KINDS: V118BossKind[] = ['inquisiteur'];

/** Les deux archétypes de boss ajoutés par la vague v1.19 (L'HORLOGER et LE CŒUR DE LA MACHINE-MONDE). */
export type V119BossKind = 'horloge' | 'machine';
export const V119_BOSS_KINDS: V119BossKind[] = ['horloge', 'machine'];

/** Les deux archétypes de boss ajoutés par la vague v1.24 (chapitre 7, LA PORTE DE CUIVRE) :
 *  le MÉTAMORPHE change de phase à chaque palier de PV, l'INVOCATEUR appelle des renforts dans la salle. */
export type V124BossKind = 'metamorphe' | 'invocateur';
export const V124_BOSS_KINDS: V124BossKind[] = ['metamorphe', 'invocateur'];

/**
 * Les 60 premiers boss des niveaux 0..59 gardent leur nom et leur sous-titre ; seuls quelques
 * niveaux passent sur un nouvel archétype (v1.16) :
 *  7 → duelliste (LE BOURREAU), 17 → oracle (LE PONTIFE), 28 → titan (L’ENCLUME ROUGE),
 *  36 → oracle (L’HYMNE FUNÈBRE), 38 → duelliste (LE VEILLEUR), 47 → titan (LE GARDIEN DU TRÔNE).
 * La v1.18 ajoute l'Inquisiteur (SENTENCE DE FEU) : 22 → inquisiteur (LE HAUT-FOURNEAU),
 *  43 → inquisiteur (LA REINE DES ANGES).
 */
export type BossKindOverride = NewBossKind | V118BossKind;
export const BOSS_KIND_OVERRIDES: Record<number, BossKindOverride> = {
  7: 'duelliste',
  17: 'oracle',
  22: 'inquisiteur',
  28: 'titan',
  36: 'oracle',
  38: 'duelliste',
  43: 'inquisiteur',
  47: 'titan',
};

/** Niveaux dont le boss utilise un nouvel archétype (triés par niveau). */
export const NEW_BOSS_LEVELS: { level: number; kind: NewBossKind; name: string; subtitle: string }[] = [];

export interface BossIdentity {
  kind: BossKind;
  name: string;
  subtitle: string;
  /** Multiplicateur de PV appliqué aux PV de base de l'archétype. */
  mul: number;
}

// Niveau 0 (Prélude) : l'archétype historique, repris par BOSS_DEFS.boss.
export const BASE_BOSS_IDENTITY = { kind: 'boss' as BossKind, name: 'GABRIEL-LIKE', subtitle: 'L’ANGE DE LA MINE' };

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

// Chapitre 6 — La Machine-Monde (niveaux 50..59) : le cœur de l'horloge du monde, dix boss
// nommés, du grand engrenage jusqu'au Cœur de la Machine-Monde. PV ×1,8 à ×2,25 (plus durs que le Panthéon).
const MACHINE_BOSSES: { kind: BossKind; name: string; subtitle: string }[] = [
  { kind: 'titan', name: 'LE GRAND ENGRENAGE', subtitle: 'IL TOURNE POUR PERSONNE' },
  { kind: 'crucible', name: 'LE FORGERON DES ÂMES', subtitle: 'IL BAT LE FER ET LES HOMMES' },
  { kind: 'hive', name: 'LA CHAUDIÈRE', subtitle: 'ELLE BOUT DE COLÈRE' },
  { kind: 'wyrm', name: 'L’AILE DE CUIVRE', subtitle: 'ELLE SOUFFLE LA VAPEUR' },
  { kind: 'horloge', name: 'L’HORLOGER', subtitle: 'IL REMONTE LE TEMPS À L’ENVERS' },
  { kind: 'choir', name: 'LE CHŒUR DES ROUAGES', subtitle: 'ILS GRINCENT EN MESURE' },
  { kind: 'warden', name: 'LE PILON', subtitle: 'CHAQUE COUP ÉCRASE L’ACIER' },
  { kind: 'hive', name: 'LA REINE-DYNAMO', subtitle: 'ELLE POND DES ÉTINCELLES' },
  { kind: 'miser', name: 'LE GRAND VERROU', subtitle: 'RIEN NE S’OUVRE' },
  { kind: 'machine', name: 'LE CŒUR DE LA MACHINE-MONDE', subtitle: 'LE MOTEUR DE TOUT' },
];

// Chapitre 7 — La Porte de Cuivre (niveaux 60..69, v1.24) : dix boss nommés, du gardien du seuil jusqu'à la Porte elle-même.
// Trois MÉTAMORPHES (7-02, 7-05, 7-10 : phase nouvelle à chaque palier de PV), trois INVOCATEURS (7-04, 7-07, 7-09 :
// renforts appelés dans la salle) et quatre archétypes connus. Multiplicateur propre à chaque niveau : 420 à 700 PV.
const COPPER_BOSSES: { kind: BossKind; name: string; subtitle: string; mul: number }[] = [
  { kind: 'warden', name: 'LE GARDIEN DE CUIVRE', subtitle: 'SA HERSE NE S’OUVRE POUR PERSONNE', mul: 2.8 },
  { kind: 'metamorphe', name: 'LE MÉTAMORPHE DE CUIVRE', subtitle: 'CHAQUE BLESSURE CHANGE DE VISAGE', mul: 2.15 },
  { kind: 'crucible', name: 'LA FONTE DES CLOCHES', subtitle: 'ELLE COULE LES HEURES ET LES HOMMES', mul: 2.55 },
  { kind: 'invocateur', name: 'LE MAÎTRE DES PASSAGES', subtitle: 'IL OUVRE LA PORTE À SES CHIENS', mul: 2.05 },
  { kind: 'metamorphe', name: 'LE CHANGEUR DE PEAU', subtitle: 'IL PORTE TOUS LES VISAGES DU CUIVRE', mul: 2.4 },
  { kind: 'choir', name: 'LE CHŒUR DES GOULOTTES', subtitle: 'LES CONDUITES CHANTENT POUR LUI', mul: 2.9 },
  { kind: 'invocateur', name: 'L’APPELANT D’ÉTAIN', subtitle: 'IL SONNE ET LA SALLE SE VIDE', mul: 2.3 },
  { kind: 'miser', name: 'LA PRESSE DES PORTES', subtitle: 'ELLE COMPTE CHAQUE SERRURE', mul: 2.45 },
  { kind: 'invocateur', name: 'LE SEIGNEUR DES SERRURES', subtitle: 'CHAQUE PORTE EST UNE BOUCHE', mul: 2.4 },
  { kind: 'metamorphe', name: 'LA PORTE DE CUIVRE', subtitle: 'ELLE CHANGE DE FORME À CHAQUE COUP', mul: 3.5 },
];

// Identité du boss d'un niveau (0..69) : archétype, nom propre au niveau, sous-titre et multiplicateur de PV.
export function bossIdentityForLevel(level: number): BossIdentity {
  if (level <= 0) return { ...BASE_BOSS_IDENTITY, mul: 1 };
  const base = bossIdentityBase(level);
  const override = BOSS_KIND_OVERRIDES[level];
  return override ? { ...base, kind: override } : base;
}

function bossIdentityBase(level: number): BossIdentity {
  if (level <= 0) return { ...BASE_BOSS_IDENTITY, mul: 1 };
  const ch = Math.floor(level / LEVELS_PER_CHAPTER);
  const slot = level % LEVELS_PER_CHAPTER;
  if (ch >= 6) {
    const entry = COPPER_BOSSES[slot % COPPER_BOSSES.length]!;
    return { kind: entry.kind, name: entry.name, subtitle: entry.subtitle, mul: entry.mul };
  }
  if (ch >= 5) {
    const entry = MACHINE_BOSSES[slot % MACHINE_BOSSES.length]!;
    return { kind: entry.kind, name: entry.name, subtitle: entry.subtitle, mul: 1.8 + slot * 0.05 };
  }
  if (ch >= 4) {
    const entry = PANTHEON_BOSSES[slot % PANTHEON_BOSSES.length]!;
    return { kind: entry.kind, name: entry.name, subtitle: entry.subtitle, mul: 1.3 + slot * 0.05 };
  }
  if (ch >= 3) {
    const entry = ABYSS_BOSSES[slot % ABYSS_BOSSES.length]!;
    return {
      kind: entry.kind,
      name: entry.name,
      subtitle: entry.subtitle,
      mul: 1 + slot * 0.045 + ch * 0.1,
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
  const fallback: Record<BossKind, [string, string]> = {
    boss: [BASE_BOSS_IDENTITY.name, BASE_BOSS_IDENTITY.subtitle],
    warden: ['LE GARDIEN', 'MARTEAU DU SEUIL'],
    hive: ['LA MÈRE DES LARVES', 'LE NID RAMPE'],
    choir: ['LE CHŒUR DORÉ', 'CHANTEUR DES VOÛTES'],
    miser: ['L’AVARE', 'IL COMPTE CHAQUE GOUTTE'],
    crucible: ['LE CREUSET', 'CŒUR DE FONTE'],
    wyrm: ['LE WYRM DE BRAISE', 'SERPENT DES CHEMINÉES'],
    secret: ['L’ÉCHO DU TRÔNE', 'LE GARDE DE LA NEF'],
    titan: ['LE TITAN', 'IL PORTE LA VOÛTE'],
    oracle: ['L’ORACLE', 'SA LUMIÈRE JUGE'],
    duelliste: ['LE DUELLISTE', 'UNE LAME, UN SEUL COUP'],
    inquisiteur: ['L’INQUISITEUR', 'SA SENTENCE TOMBE DU CIEL'],
    horloge: ['L’HORLOGER', 'IL REMONTE LE TEMPS À L’ENVERS'],
    machine: ['LE CŒUR DE LA MACHINE-MONDE', 'LE MOTEUR DE TOUT'],
    metamorphe: ['LE MÉTAMORPHE', 'CHAQUE BLESSURE CHANGE DE VISAGE'],
    invocateur: ['L’INVOCATEUR', 'IL OUVRE LA PORTE À SES CHIENS'],
  };
  const nm = table[idx % table.length] ?? fallback[kind];
  return {
    kind,
    name: nm[0],
    subtitle: nm[1],
    mul: 1 + slot * 0.045 + ch * 0.1,
  };
}

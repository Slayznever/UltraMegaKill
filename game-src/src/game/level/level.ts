// Les niveaux : 4 chapitres de 10 niveaux (40 au total).
// Le premier niveau de chaque chapitre est une zone historique (Prelude, Le Coffre,
// La Fournaise, L'Abîme) ; les 36 autres sont des zones procédurales générées dans le même monde.
// Chaque niveau a ses interrupteurs, son portail et ses ennemis.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Axe Z unitaire partagé (rotation propre des rouages instanciés, v1.23). */
const Z_AXIS_V123 = new THREE.Vector3(0, 0, 1);
import type { World, Box } from '../engine/physics';
import type { TextureSet } from '../engine/textures';
import type { Fx } from '../fx/fx';
import type { QualityLevel } from '../engine/post';
import { ENEMY_ROSTER_BY_TYPE } from '../enemyRoster';
import { ambienceIndexForLevel } from '../engine/ambience';
import type { BossArena, EnemyType } from '../enemies/enemies';
import { clamp, damp, mulberry32, rand } from '../engine/mathx';
import { MIRROR_DOOR_LABELS, type MirrorDoorDef } from '../mirrorData';
import { roomBossForLevel } from '../bossData';
import {
  CHAPTERS,
  LEVELS_PER_CHAPTER,
  PANTHEON_CHAPTER,
  MACHINE_CHAPTER,
  COPPER_CHAPTER,
  LEVEL_META,
  levelHasSecret,
  secretVariantFor,
  type SecretKind,
} from '../levels';

export {
  CHAPTERS,
  LEVELS_PER_CHAPTER,
  BASE_LEVEL_COUNT,
  PANTHEON_CHAPTER,
  MACHINE_CHAPTER,
  COPPER_CHAPTER,
  LEVEL_COUNT,
  LEVEL_META,
  levelHasSecret,
  secretVariantFor,
} from '../levels';
export type { ChapterInfo, LevelMeta, SecretKind } from '../levels';

export interface LevelHooks {
  onQuote: () => void;
  onRoom1: () => void;
  onRoom2: () => void;
  onArena: () => void;
  onBoss: (level: number) => void;
  onCheckpoint: (index: number, pos: THREE.Vector3, yaw: number) => void;
  onSecret: () => void;
  onCollectible: (level: number) => void;
  /** Secret verrouillé repéré de près : indice affiché une fois par tentative. */
  onSecretHint: (level: number, kind: SecretKind) => void;
  /** Un sceau doré abattu (défi de la cage). */
  onSecretSeal: (level: number, hits: number, total: number, kind: 'seal' | 'crate') => void;
  /** Défi doré réussi : la cage s'ouvre ou la caisse libère le crâne. */
  onSecretUnlocked: (level: number, kind: SecretKind) => void;
  onBarrel: (pos: THREE.Vector3) => void;
  /** v1.34 — 4-08 : la LENTILLE DE FAILLE brisée (l'ŒIL DE LA FAILLE est aveuglé 6 s). */
  onFailleLens?: (pos: THREE.Vector3) => void;
  onPuzzleProgress: (level: number, active: number, total: number, reset: boolean) => void;
  onPuzzleSolved: (level: number) => void;
  onLevelComplete: (level: number) => void;
  /** Arme ramassée sur son socle (v1.25 : le LANCE-CUIVRE dans la salle cachée du 7-01). */
  onWeaponPickup: (weapon: 'copper') => void;
}

export interface Checkpoint {
  pos: THREE.Vector3;
  yaw: number;
  active: boolean;
  mesh: THREE.Mesh;
  ring: THREE.Mesh;
}

type SurfaceKind = 'rust' | 'concrete' | 'steel' | 'grate' | 'blood' | 'hazard' | 'ember' | 'tile' | 'abyss' | 'brass' | 'marble';

// Réglages PBR (qualité moyenne / haute) : rugosité, métallicité, relief et force des reflets.
// v1.37 : `normal` = force de la carte de normales (relief réel des joints, rivets, dalles et fissures).
const SURFACE_PBR: Record<SurfaceKind, { rough: number; metal: number; normal: number; env: number }> = {
  // v1.36 : reflets plus nets (rugosité abaissée, environnement rehaussé) — mêmes teintes, mêmes formes.
  // v1.90 — passe visuelle : rouille, balisage et braise un peu plus réfléchissants (reflets d'environnement × 1,08 environ) :
  // mêmes teintes, mêmes formes, aucune lumière ni appel de dessin en plus, aucun chiffre de gameplay.
  rust: { rough: 0.64, metal: 0.45, normal: 0.16, env: 0.92 },
  // v1.89 — passe visuelle : béton, acier, grille et marbre un peu plus réfléchissants (reflets d'environnement × 1,14 environ,
  // rugosité de l'acier et de la grille − 0,02) : mêmes teintes, mêmes formes, aucune lumière ni appel de dessin en plus.
  concrete: { rough: 0.82, metal: 0.02, normal: 0.18, env: 0.48 },
  // v1.91 — passe visuelle : acier et carrelage d'acier un peu plus réfléchissants (reflets d'environnement × 1,03 / 1,04) :
  // mêmes teintes, mêmes formes, aucune lumière ni appel de dessin en plus hors de la nouvelle disposition LA VOIE, aucun chiffre de gameplay.
  steel: { rough: 0.25, metal: 0.86, normal: 0.14, env: 1.36 },
  grate: { rough: 0.4, metal: 0.82, normal: 0.14, env: 1.02 },
  blood: { rough: 0.17, metal: 0.12, normal: 0.1, env: 1.1 },
  hazard: { rough: 0.52, metal: 0.28, normal: 0.14, env: 0.78 },
  // v1.26 — La Fournaise : braise plus profonde et plus réfléchissante (relief accentué, teinte inchangée).
  // v1.27 — braise encore plus chaude et plus contrastée : rugosité basse, relief et reflets rehaussés.
  ember: { rough: 0.52, metal: 0.38, normal: 0.2, env: 0.9 },
  // v1.27 — Le Coffre : carrelage d'acier plus poli et plus métallique (reflets bleu froid), relief creusé.
  tile: { rough: 0.25, metal: 0.66, normal: 0.16, env: 1.3 },
  // v1.26 — L'Abîme : pierre sombre plus polie, reflets violets plus nets (métallicité et relief rehaussés).
  abyss: { rough: 0.16, metal: 0.72, normal: 0.18, env: 1.3 },
  // v1.92 — passe visuelle : laiton un peu plus réfléchissant (environnement 1,45 → 1,50) : même teinte, même forme, aucun appel de
  // dessin ni lumière en plus, aucun chiffre de gameplay.
  brass: { rough: 0.2, metal: 0.95, normal: 0.16, env: 1.5 },
  marble: { rough: 0.28, metal: 0.08, normal: 0.14, env: 1.02 },
};

interface Destructible {
  box: Box;
  mesh: THREE.Mesh;
  kind: 'grate' | 'barrel' | 'pillar' | 'goldCrate' | 'failleLens';
  hp: number;
  maxHp: number;
}

/** Sceau doré flottant : touché par un tir, il ouvre la cage du crâne. */
interface GoldSeal {
  mesh: THREE.Mesh;
  box: Box;
  hit: boolean;
}

/** Défi qui verrouille un crâne d'or : cage (3 sceaux à abattre) ou caisse dorée (3 tirs de revolver à porter). */
interface SecretChallenge {
  seals: GoldSeal[];
  cage: THREE.Group | null;
  cageBox: Box | null;
  crate: Destructible | null;
}

interface Collectible {
  level: number;
  kind: SecretKind;
  pos: THREE.Vector3;
  mesh: THREE.Group;
  taken: boolean;
  locked: boolean;
  hinted: boolean;
  challenge: SecretChallenge | null;
}

interface BloodZone {
  pos: THREE.Vector3;
  radius: number;
  heal: number;
}

interface PuzzleSwitch {
  mesh: THREE.Mesh;
  box: Box;
  index: number;
  active: boolean;
  color: number;
  material: THREE.MeshBasicMaterial;
}

interface PuzzleState {
  level: number;
  switches: PuzzleSwitch[];
  gate: THREE.Mesh;
  gateBox: Box;
  gateClosedY: number;
  gateOpenY: number;
  exit: THREE.Mesh;
  exitPos: THREE.Vector3;
  solved: boolean;
  /** Le boss du niveau a été invoqué (une seule fois par tentative). */
  bossFired: boolean;
  /** Le boss est mort : le portail s'ouvre. */
  bossDead: boolean;
  completed: boolean;
  order: number[] | null;
  next: number;
}

/** Danger de salle (v1.22) : cycle avertissement → actif → repos, propre au niveau actif. */
interface RoomHazardDef {
  level: number;
  kind: HazardKind;
  x: number;
  z: number;
  r: number;
  /** Décalage de phase dans le cycle (s) pour désynchroniser les dangers d'une même salle. */
  phase: number;
  timer: number;
  core: THREE.Group;
  ring: THREE.Mesh;
  spin: THREE.Object3D | null;
  jetT: number;
  /** v1.62 — DALLES À POINTES : état du déclenchement et temps écoulé dans cet état (s). */
  trig: 'idle' | 'warn' | 'active' | 'cool';
  trigT: number;
}

export interface LevelInfo {
  index: number;
  name: string;
  subtitle: string;
  start: THREE.Vector3;
  yaw: number;
  objective: string;
  chapter: number;
  code: string;
  boss: boolean;
}

export const ARENA_CENTER = new THREE.Vector3(0, 0, -80);
export const BOSS_CENTER = new THREE.Vector3(0, -40, -124);
export const START_POS = new THREE.Vector3(0, 0, 14);

const SEAL_COLORS: [number, number, number][] = [
  [0xff3020, 0x40a0ff, 0xffd040],
  [0x40a0ff, 0xffd040, 0xff3020],
  [0x40a0ff, 0xff3020, 0xffd040],
  [0xb060ff, 0x40ffd0, 0xff40a0],
  [0xff9ad0, 0x40ffd0, 0xffd040],
  [0xffa050, 0x5af0e0, 0xfff2e0],
  [0xffb050, 0x7dffc8, 0xff7a3a],
];
const SEAL_NAMES: Record<number, string> = {
  0xff3020: 'ROUGE',
  0x40a0ff: 'BLEU',
  0xffd040: 'JAUNE',
  0xb060ff: 'VIOLET',
  0x40ffd0: 'TURQUOISE',
  0xff40a0: 'MAGENTA',
  0xff9ad0: 'ROSE',
  0xffa050: 'CUIVRE',
  0xffb050: 'CUIVRE',
  0x7dffc8: 'VERT-DE-GRIS',
  0xff7a3a: 'ORANGE',
  0x5af0e0: 'TURQUOISE',
  0xfff2e0: 'BLANC',
};
// Zones historiques : les quatre premiers chapitres, le Panthéon (chapitre 5, post-game),
// puis la Machine-Monde (chapitre 6, final).
const HANDCRAFTED_X = [0, 80, 160, 2880, 3600, 4464, 4824];
const HANDCRAFTED_Z = [14, 14, 14, 14, 14, 14, 14];
// Objectif des zones historiques (le niveau 0 et le Coffre ont un cas particulier).
const HANDCRAFTED_OBJECTIVES: (string | null)[] = [
  null,
  null,
  'ACTIVE LES SCEAUX DANS L’ORDRE : BLEU → ROUGE → JAUNE.',
  'ACTIVE LES SCEAUX DANS L’ORDRE : MAGENTA → VIOLET → TURQUOISE.',
  'ACTIVE LES SCEAUX DANS L’ORDRE : JAUNE → ROSE → TURQUOISE.',
  'ACTIVE LES SCEAUX DANS L’ORDRE : CUIVRE → TURQUOISE → BLANC.',
  'ACTIVE LES SCEAUX DANS L’ORDRE : CUIVRE → VERT-DE-GRIS → BLANC.',
];

export interface ProceduralParams {
  x: number;
  w: number;
  len: number;
  h: number;
  seed: number;
  order: [number, number, number] | null;
  colors: [number, number, number];
}

// Paramètres déterministes d'une zone générée : même niveau = même salle.
export function proceduralParams(level: number): ProceduralParams {
  const chapter = Math.floor(level / LEVELS_PER_CHAPTER);
  const slot = level % LEVELS_PER_CHAPTER;
  const seed = (level + 3) * 7919 + 17;
  const rng = mulberry32(seed);
  const w = 10 + Math.floor(rng() * 3);
  const len = 28 + Math.floor(rng() * 3) * 2;
  const h = 8 + Math.floor(rng() * 3);
  const colors = SEAL_COLORS[chapter] ?? SEAL_COLORS[0]!;
  let order: [number, number, number] | null = null;
  if (rng() < 0.45) {
    const variants: [number, number, number][] = [
      [1, 0, 2],
      [2, 1, 0],
      [0, 2, 1],
    ];
    order = variants[Math.floor(rng() * variants.length)]!;
  }
  // Le Panthéon (chapitre 5) commence après sa zone historique (x = 3600) : décalage dédié.
  const x = 240 + (chapter * (LEVELS_PER_CHAPTER - 1) + (slot - 1)) * 72 + (chapter >= PANTHEON_CHAPTER ? 1056 : 0);
  return { x, w, len, h, seed, order, colors };
}

// Disposition de la salle d'une zone procédurale : change le combat, pas seulement la déco.
export type RoomLayout =
  | 'standard'
  | 'piliers'
  | 'couloir'
  | 'galerie'
  | 'machinerie'
  | 'cables'
  | 'coffres'
  | 'forges'
  | 'ilots'
  | 'colonnade'
  | 'passages'
  | 'herses'
  | 'machoires'
  | 'turbines'
  | 'engrenages'
  | 'nef'
  | 'cour'
  | 'cuves'
  | 'puits'
  | 'rotonde'
  | 'conduites'
  | 'jube'
  | 'tremie'
  | 'pont'
  | 'cloches'
  | 'terrasses'
  | 'estrade'
  | 'martyrs'
  | 'remparts'
  | 'belvedere'
  | 'amphitheatre'
  | 'bastion'
  | 'dedale'
  | 'arete'
  | 'enclume'
  | 'cage'
  | 'cloitre'
  | 'echiquier'
  | 'peigne'
  | 'calvaire'
  | 'orgues'
  | 'stalles'
  | 'diagonale'
  | 'tirebouchon'
  | 'ratelier'
  | 'croisillon'
  | 'reduit'
  | 'cirque'
  | 'chas'
  | 'gradin'
  | 'carrefour'
  | 'trepied'
  | 'clef'
  | 'cadran'
  | 'passerelle'
  | 'chariot'
  | 'voie'
  | 'bascule'
  | 'meurtriere'
  | 'cenotaphe'
  | 'chandelier'
  | 'citerne';

export const ROOM_LAYOUT_NAMES: Record<RoomLayout, string> = {
  standard: 'SALLE OUVERTE',
  piliers: 'PILIERS',
  couloir: 'COULOIR CENTRAL',
  galerie: 'GALERIES SURÉLEVÉES',
  machinerie: 'MACHINERIE CENTRALE',
  cables: 'CHICANE DES CÂBLES',
  coffres: 'SALLE DES COFFRES',
  forges: 'LIGNE DES FORGES',
  ilots: 'ÎLOTS SÉPARÉS',
  colonnade: 'COLONNADE CENTRALE',
  passages: 'PASSAGES DE CUIVRE',
  herses: 'HERSES DE CUIVRE',
  machoires: 'MÂCHOIRES DE PIERRE',
  turbines: 'TURBINES JUMELLES',
  engrenages: 'ENGRENAGES DE CUIVRE',
  nef: 'NEF DES GALERIES',
  cour: 'COUR DES PILIERS',
  cuves: 'HALLE AUX CUVES',
  puits: 'PUITS DES PASSERELLES',
  rotonde: 'ROTONDE DES STATUES',
  conduites: 'GALERIES DE CONDUITES',
  jube: 'JUBÉ DES ORANTS',
  tremie: 'TRÉMIE DES ROUAGES',
  pont: 'PONT DE CUIVRE',
  cloches: 'CLOCHES DE BASALTE',
  terrasses: 'TERRASSES DE MARBRE',
  estrade: 'ESTRADE DES NOYÉS',
  martyrs: 'COULOIR DES MARTYRS',
  remparts: 'REMPARTS CROISÉS',
  belvedere: 'BELVÉDÈRE SUR PILOTIS',
  amphitheatre: 'L’AMPHITHÉÂTRE',
  bastion: 'LE BASTION',
  dedale: 'LE DÉDALE',
  arete: 'L’ARÊTE',
  enclume: 'L’ENCLUME',
  cage: 'LA CAGE',
  cloitre: 'LE CLOÎTRE',
  echiquier: 'L’ÉCHIQUIER',
  peigne: 'LE PEIGNE',
  calvaire: 'LE CALVAIRE',
  orgues: 'LES ORGUES',
  stalles: 'LES STALLES',
  diagonale: 'LA DIAGONALE',
  tirebouchon: 'LE TIRE-BOUCHON',
  ratelier: 'LE RÂTELIER',
  croisillon: 'LE CROISILLON',
  reduit: 'LE RÉDUIT',
  cirque: 'LE CIRQUE',
  chas: 'LE CHAS',
  gradin: 'LE GRADIN',
  carrefour: 'LE CARREFOUR',
  trepied: 'LE TRÉPIED',
  clef: 'LA CLEF',
  cadran: 'LE CADRAN',
  passerelle: 'LA PASSERELLE',
  // v1.90 — 56e disposition, LE CHARIOT, pour le chapitre 3 (LA FOURNAISE, indice 2) : 3-03 LE CREUSET (22, ex-STALLES partagée
  // avec 5-06) et 3-07 LE MARTEAU (26, ex-RÉDUIT partagé avec 7-09). LES STALLES reste à la 5-06 (45) et LE RÉDUIT reste à la 7-09 (68).
  chariot: 'LE CHARIOT',
  // v1.91 — 57e disposition, LA VOIE, pour le chapitre 3 (LA FOURNAISE, indice 2) : 3-02 LES BRAISES (21, ex-AMPHITHÉÂTRE partagé
  // avec 2-05 ARCHIVES FROIDES). L'AMPHITHÉÂTRE reste à la 2-05 (14).
  voie: 'LA VOIE',
  // v1.92 — 58e disposition, LA BASCULE, pour le chapitre 7 (LA PORTE DE CUIVRE, indice 6) : 7-04 LE PONT DE LAMES (63, ex-CONDUITES,
  // partagée avec 6-03 LA CHAUDIÈRE). LES CONDUITES reste à la 6-03 (53). Quatre volumes solides derrière la herse : un fléau central
  // haut, deux contrepoids carrés en diagonale (gauche devant, droit derrière : circulation en S) et un plateau bas devant.
  bascule: 'LA BASCULE',
  // v1.93 — 59e disposition, LA MEURTRIÈRE, pour le chapitre 7 (LA PORTE DE CUIVRE, indice 6) : 7-06 LES GOULOTTES (65, ex-RÂTELIER,
  // partagé avec 3-09 LA CHEMINÉE). LE RÂTELIER reste à la 3-09 (28). Un mur-bouclier central bas (5,2 × 1,45 × 0,8 m) coupe la
  // ligne de vue et sert de couvert ; deux écrans latéraux décalés (1,6 × 2,2 × 0,6 m) ouvrent deux débouchés de flanc le long des murs.
  meurtriere: 'LA MEURTRIÈRE',
  // v1.94 — 60e disposition, LE CÉNOTAPHE, pour le chapitre 1 (LE PRÉLUDE, indice 0) : 1-02 LES CENDRES (1, ex-DÉDALE partagé avec
  // 2-06 LE PÉAGE (15)) et 1-10 LA VEILLE (9, ex-DIAGONALE partagée avec 4-10 LE CŒUR DE L'ABÎME (39)). LE DÉDALE reste à la 2-06 et
  // LA DIAGONALE reste à la 4-10. Un tombeau central bas (2,4 × 1,1 × 5,4 m), deux stèles (1,2 × 2,6 × 0,8 m) et deux dés de coin
  // (1,6 × 0,6 × 1,6 m) derrière la herse : deux jours de 1,1 m bordant le tombeau, des couloirs de flanc de 1,3 m au moins et un
  // passage central derrière le tombeau.
  cenotaphe: 'LE CÉNOTAPHE',
  // v1.95 — 61e disposition, LE CHANDELIER, pour le chapitre 3 (LA FOURNAISE, indice 2) et le chapitre 5 (LE PANTHÉON, indice 4) :
  // 3-08 SCORIES (27, ex-NEF DES GALERIES partagée avec 1-04 LE DÉTROIT (3)) et 5-04 LA NEF BLANCHE (43, ex-ROTONDE DES
  // STATUES partagée avec 5-07 LE TRÔNE VIDE (47)) ; LES GRANDES ORGUES est la 5-05 (44). LA NEF reste à la 1-04 (3) et LA ROTONDE reste à la 5-07 (47). Un fût de
  // pierre central (1,2 × 2,6 × 1,2 m) et deux coupes basses (2,0 × 0,9 × 2,0 m) à (x − 3,4 ; cz + 1,8) et (x + 3,4 ; cz − 1,8)
  // derrière la herse : deux jours de 1,8 m et de larges couloirs de flanc.
  chandelier: 'LE CHANDELIER',
  // v1.96 — 62e disposition, LA CITERNE, pour le chapitre 2 (LE COFFRE, indice 1) et le chapitre 7 (LA PORTE DE CUIVRE, indice 6) :
  // 2-02 SALLE DES COMPTES (11, ex-GRADIN partagé avec 4-02 LES FOSSES (31)) et 7-02 LES PASSAGES (61, ex-CADRAN partagé avec
  // 7-10 LA PORTE DE CUIVRE (69)). LE GRADIN reste à la 4-02 (31) et LE CADRAN reste à la 7-10 (69) ; LA NEF reste à la 1-04 (3),
  // LE CARREFOUR à la 6-05 (54) et LE CHANDELIER à la 3-08 SCORIES (27) et la 5-04 LA NEF BLANCHE (43). Une cuve centrale
  // solide (3,0 × 0,8 × 3,0 m) dans l'axe et deux auges basses (1,4 × 0,6 × 3,4 m) de part et d'autre, le tout derrière la herse.
  citerne: 'LA CITERNE',
};

// Sac de dispositions : chaque chapitre le mélange (même graine) → 2 salles ouvertes du sac
// (plus la salle historique du slot 0), 2 salles à piliers, 2 couloirs centraux et 2 salles à galeries.
const LAYOUT_BAG: RoomLayout[] = [
  'standard',
  'standard',
  'standard',
  'piliers',
  'piliers',
  'couloir',
  'couloir',
  'galerie',
  'galerie',
];

// Sac de la Machine-Monde (chapitre 6, v1.20) : le même équilibre, plus une salle MACHINERIE
// (bâti central et quatre socles de rouage) à la place d'une salle ouverte.
// v1.47 (lot 4) : la deuxième salle ouverte devient GALERIES DE CONDUITES (une salle neuve par chapitre).
const MACHINE_LAYOUT_BAG: RoomLayout[] = [
  'standard',
  'conduites',
  'piliers',
  'piliers',
  'couloir',
  'couloir',
  'galerie',
  'galerie',
  'machinerie',
];

// Salle propre à chaque chapitre 1 à 5 (v1.21) : une entrée du sac de base (une salle ouverte)
// est remplacée par la disposition du chapitre. Les autres salles restent la base du sac.
// Sac de la Porte de Cuivre (chapitre 7, v1.24) : deux salles PASSAGES (portiques de cuivre) et
// une salle HERSES (barrières en quinconce) remplacent une salle ouverte, un pilier et un couloir.
// v1.47 (lot 4) : une des deux salles PASSAGES devient GALERIES DE CONDUITES.
const COPPER_LAYOUT_BAG: RoomLayout[] = [
  'standard',
  'passages',
  'conduites',
  'herses',
  'piliers',
  'couloir',
  'couloir',
  'galerie',
  'piliers',
];

// v1.47 (lot 3) — Sac des chapitres 1 à 4 : quatre dispositions neuves (NEF, COUR, CUVES, PUITS)
// remplacent une salle ouverte, un pilier, un couloir et une galerie du sac de base ; le tirage
// reste déterministe et la salle du chapitre (CHAPTER_EXTRA_LAYOUT) garde sa place.
const EARLY_LAYOUT_BAG: RoomLayout[] = [
  'standard',
  'nef',
  'piliers',
  'cour',
  'couloir',
  'cuves',
  'galerie',
  'puits',
  'standard',
];

const CHAPTER_EXTRA_LAYOUT: Record<number, RoomLayout> = {
  0: 'cables',
  1: 'coffres',
  2: 'forges',
  3: 'ilots',
  4: 'colonnade',
};

// v1.30 — Dispositions imposées : MÂCHOIRES DE PIERRE en 1-07 (index 6) et 2-04 (index 13), une salle
// de chaque chapitre 1 et 2. Les autres niveaux gardent leur tirage déterministe.
// v1.45 — TURBINES JUMELLES en 6-05 (index 54, La Machine-Monde) et ENGRENAGES DE CUIVRE en 7-05
// (index 64, La Porte de Cuivre) : deux dispositions imposées de plus, les autres gardent leur tirage.
// v1.47 (lot 3) — quatre dispositions neuves des chapitres 1 à 4, deux salles chacune :
// NEF DES GALERIES en 1-04 (3) et 3-08 (27), COUR DES PILIERS en 2-02 (11) et 4-09 (38),
// HALLE AUX CUVES en 2-08 (17) et 3-04 (23), PUITS DES PASSERELLES en 1-06 (5) et 4-03 (32).
const FORCED_LAYOUT: Record<number, RoomLayout> = {
  6: 'machoires',
  13: 'machoires',
  // v1.85 — 51e disposition, LE CARREFOUR, pour le chapitre 6 (LA MACHINE-MONDE, indice 5) et le chapitre 7 (LA PORTE DE
  // CUIVRE, indice 6) : 6-05 L'HORLOGE MÈRE (54, ex-TURBINES, partagée avec 4-05) et 7-07 LE LABYRINTHE D'ÉTAIN (66,
  // ex-CHAS, partagée avec 3-10) ; deux niveaux sans gardien de salle dont l'arène reste libre, le carrefour étant derrière
  // la herse. Quatre blocs bas (1,1 m) en deux rangées de deux de part et d'autre de l'allée centrale de 3,0 m. 67 (7-08)
  // garde LE CHAS. La 6-06 (55) garde son décor et son tirage (salle de trame).
  // v1.87 : la 7-07 (66) passe du CARREFOUR à LA CLEF (53e disposition, partagée avec la 7-10) ; LE CARREFOUR reste à la 6-05 (54).
  54: 'carrefour',
  // v1.86 — 52e disposition, LE TRÉPIED, pour le chapitre 7 (LA PORTE DE CUIVRE, indice 6) seulement : 7-02 LES PASSAGES
  // (61, ex-ENCLUME, partagée avec 2-07) et 7-09 LE GRAND PASSAGE (68, ex-RÉDUIT, partagée avec 3-07) ; deux niveaux sans
  // gardien de salle jusque-là. Trois volumes SOLIDES : deux blocs bas à l'avant (x ± 3,4 m) et un bloc haut au fond.
  // 7-07 (66) garde LE CARREFOUR et 7-08 (67) garde LE CHAS. La 6-06 (55) garde son décor et son tirage (salle de trame).
  64: 'engrenages',
  3: 'nef',
  // v1.95 — 61e disposition, LE CHANDELIER : 3-08 SCORIES (27, ex-NEF DES GALERIES partagée avec 1-04 LE DÉTROIT (3)) et
  // 5-04 LA NEF BLANCHE (43, ex-ROTONDE DES STATUES partagée avec 5-07 LE TRÔNE VIDE (47)) ; LES GRANDES ORGUES est la 5-05 (44). LA NEF reste à la 1-04 (3) et
  // LA ROTONDE reste à la 5-07 (47). Fût central (1,2 × 2,6 × 1,2 m) et deux coupes basses (2,0 × 0,9 × 2,0 m) derrière la herse.
  27: 'chandelier',
  // v1.84 — 50e disposition, LE GRADIN, pour le chapitre 2 (LE COFFRE, indice 1) et le chapitre 4 (L'ABÎME, indice 3) :
  // 2-02 SALLE DES COMPTES (11, ex-COUR, partagée avec 4-09) et 4-02 LES FOSSES (31, ex-ESTRADE DES NOYÉS, partagée avec
  // 4-06 SANS FOND), deux niveaux sans gardien de salle et hors fin de chapitre. La 6-06 (55) garde son décor et son tirage.
  // v1.96 — 62e disposition, LA CITERNE : 2-02 SALLE DES COMPTES (11, ex-GRADIN partagé avec 4-02 LES FOSSES (31)) et
  // 7-02 LES PASSAGES (61, ex-CADRAN partagé avec 7-10 LA PORTE DE CUIVRE (69)). LE GRADIN reste à la 4-02 (31) et LE CADRAN
  // reste à la 7-10 (69) ; LA NEF reste à la 1-04 (3), LE CARREFOUR à la 6-05 (54) et LE CHANDELIER à la 3-08 SCORIES (27) et
  // la 5-04 LA NEF BLANCHE (43). Cuve centrale (3,0 × 0,8 × 3,0 m) et deux auges basses (1,4 × 0,6 × 3,4 m) derrière la herse.
  11: 'citerne',
  38: 'cour',
  17: 'cuves',
  23: 'cuves',
  5: 'puits',
  // v1.47 (lot 4) — deux dispositions neuves des chapitres 5 à 7, hors niveaux à gardien de salle :
  // ROTONDE DES STATUES (Panthéon) en 5-03 (43) et 5-07 (47) ; GALERIES DE CONDUITES en 6-03 (53),
  // 6-07 (57), 7-03 (63) et 7-07 (67). TURBINES JUMELLES (54) et ENGRENAGES DE CUIVRE (64) restent.
  43: 'chandelier',
  47: 'rotonde',
  53: 'conduites',
  // v1.92 : la 7-04 LE PONT DE LAMES (63) passe des CONDUITES à LA BASCULE (58e disposition) ; LES CONDUITES reste à la 6-03 (53).
  63: 'bascule',
  // v1.50 — trois dispositions neuves, une par chapitre 5 à 7, hors niveaux à gardien de salle et
  // hors niveaux de fin de chapitre : JUBÉ DES ORANTS en 5-07 (46, LE TRÔNE VIDE), TRÉMIE DES
  // ROUAGES en 6-02 (51, LES GRANDS ROUAGES) et PONT DE CUIVRE en 7-09 (68, LE GRAND PASSAGE).
  // La 6-06 (55) garde son décor et son tirage : c'est la salle de trame.
  46: 'jube',
  51: 'tremie',
  // v1.86 : la 7-09 (68) passe du RÉDUIT au TRÉPIED (52e disposition, partagée avec la 7-02) ; LE RÉDUIT reste à la 3-07 (26).
  68: 'trepied',
  // v1.52 — une disposition neuve pour le chapitre 4 (L'ABÎME), CLOCHES DE BASALTE : 4-04 LES CLOCHES
  // (33), salle du gardien LE SONNEUR, et 4-07 LE SILENCE (36). Les 24 autres dispositions gardent leurs
  // niveaux ; la 6-06 (55) garde son décor et son tirage (salle de trame).
  33: 'cloches',
  36: 'cloches',
  // v1.55 — 26e disposition, TERRASSES DE MARBRE, pour le chapitre 5 (LE PANTHÉON) : 5-03 LE CHŒUR DE MARBRE
  // (42), niveau sans gardien de salle et où LE PESE-OR est posé en dur. La 6-06 (55) garde son décor et son tirage.
  42: 'terrasses',
  // v1.58 — 27e disposition, ESTRADE DES NOYÉS, pour le chapitre 4 (L'ABÎME) : 4-02 LES FOSSES (31) et
  // 4-06 SANS FOND (35), deux niveaux sans gardien de salle et sans disposition imposée jusque-là.
  // La 6-06 (55) garde son décor et son tirage (salle de trame).
  // v1.84 : la 4-02 (31) passe de L'ESTRADE DES NOYÉS au GRADIN (50e disposition, partagée avec la 2-02) ; L'ESTRADE reste
  // à la 4-06 (35).
  31: 'gradin',
  35: 'estrade',
  // v1.59 — 28e disposition, COULOIR DES MARTYRS, pour le chapitre 5 (LE PANTHÉON) : 5-02 LES COLONNES (41) et
  // 5-06 LA COURONNE (45), deux niveaux sans gardien de salle et sans disposition imposée jusque-là. La 6-06 (55)
  // garde son décor et son tirage (salle de trame).
  41: 'martyrs',
  // v1.61 — 29e disposition, REMPARTS CROISÉS, pour le chapitre 3 (LA FOURNAISE, indices 2) : 3-05 LA COULÉE (24)
  // et 3-07 LE MARTEAU (26), deux niveaux sans gardien de salle et sans disposition imposée jusque-là. La 6-06 (55)
  // garde son décor et son tirage (salle de trame).
  24: 'remparts',
  // v1.81 — 47e disposition, LE RÉDUIT, pour le chapitre 3 (LA FOURNAISE, indices 2) et le chapitre 7 (LA PORTE DE CUIVRE,
  // indices 6) : 3-07 LE MARTEAU (26, ex-REMPARTS partagé avec 1-07) et 7-09 LE GRAND PASSAGE (68, ex-PONT DE CUIVRE), deux
  // niveaux sans gardien de salle dont l'arène reste libre. L'enceinte en U est derrière la herse. La 6-06 (55) garde son
  // décor et son tirage (salle de trame).
  // v1.90 : la 3-07 LE MARTEAU (26) passe du RÉDUIT au CHARIOT (56e disposition, partagée avec la 3-03 LE CREUSET) ; LE RÉDUIT reste à la 7-09 (68).
  26: 'chariot',
  // v1.82 — 48e disposition, LE CIRQUE, pour le chapitre 4 (L'ABÎME, indice 3) et le chapitre 6 (LA MACHINE-MONDE, indice 5) :
  // 4-03 LE LAC NOIR (32, ex-PUITS DES PASSERELLES, partagé avec 1-06) et 6-08 LA DYNAMO (57, ex-GALERIES DE CONDUITES,
  // partagé avec 6-03, 7-03 et 7-07), deux niveaux sans gardien de salle dont l'arène reste libre, l'anneau étant derrière
  // la herse. Six blocs bas (0,95 m) en anneau de 5,0 m autour du centre, deux ouvertures (entrée et fond). La 6-06 (55)
  // garde son décor et son tirage (salle de trame).
  32: 'cirque',
  // v1.89 : la 6-08 (57) passe du CIRQUE à LA PASSERELLE (55e disposition, partagée avec la 5-10) ; LE CIRQUE reste à la 4-03 (32).
  57: 'passerelle',
  // v1.83 — 49e disposition, LE CHAS, pour le chapitre 7 (LA PORTE DE CUIVRE, indice 6) : 7-07 LE LABYRINTHE D'ÉTAIN (66,
  // ex-ARÊTE, partagée avec 1-03) et 7-08 LA FORGE DES PORTES (67, ex-GALERIES DE CONDUITES, partagée avec 6-03 et 7-03),
  // deux niveaux de la Porte de Cuivre : 7-07 est sans gardien de salle, 7-08 est la salle du gardien LE VANTAIL (v1.83) dont
  // l'arène reste libre, le chas étant derrière la herse. Deux piliers de pierre de 1,6 m de côté et 3,2 m de haut à x ± 2,4 m
  // autour de z = −0,58 l : une porte étroite de 3,2 m de passage entre les deux. La 6-06 (55) garde son décor et son tirage (trame).
  // v1.87 : la 7-07 (66) porte LA CLEF (53e disposition) et devient la salle du gardien LE PIGNON (v1.87) ; son arène reste libre.
  66: 'clef',
  67: 'chas',
  // v1.63 — 30e disposition, BELVÉDÈRE SUR PILOTIS, pour le chapitre 1 (LE COFFRE, indices 1) et le chapitre 2
  // (LA FOURNAISE, indices 2) : 1-08 LE VENTRE (7) et 2-03 COFFRE-FORT 02 (12), deux niveaux sans gardien de
  // salle et sans disposition imposée jusque-là. La 6-06 (55) garde son décor et son tirage (salle de trame).
  7: 'belvedere',
  12: 'belvedere',
  // v1.64 — 31e disposition, L'AMPHITHÉÂTRE, pour le chapitre 1 (LE COFFRE, indices 1) et le chapitre 2
  // (LA FOURNAISE, indices 2) : 2-05 ARCHIVES FROIDES (14) et 3-02 LES BRAISES (21), deux niveaux sans gardien de
  // salle et sans disposition imposée jusque-là. La 6-06 (55) garde son décor et son tirage (salle de trame).
  14: 'amphitheatre',
  // v1.91 : la 3-02 LES BRAISES (21) passe de L'AMPHITHÉÂTRE à LA VOIE (57e disposition) ; L'AMPHITHÉÂTRE reste à la 2-05 ARCHIVES FROIDES (14).
  21: 'voie',
  // v1.65 — 32e disposition, LE BASTION, pour le chapitre 1 (LE COFFRE, indices 1) et le chapitre 3
  // (LA FOURNAISE, indices 2) : 1-05 LE DÉTROIT (4) et 3-03 LE CREUSET (22), deux niveaux sans gardien de
  // salle et sans disposition imposée jusque-là. La 6-06 (55) garde son décor et son tirage (salle de trame).
  4: 'bastion',
  // v1.66 — 33e disposition, LE DÉDALE, pour le chapitre 1 (LE PRÉLUDE, indices 0) et le chapitre 2
  // (LE COFFRE, indices 1) : 1-02 LES CENDRES (1) et 2-06 LE PÉAGE (15), deux niveaux sans gardien de salle et
  // sans disposition imposée jusque-là. La 6-06 (55) garde son décor et son tirage (salle de trame).
  // v1.94 — 60e disposition, LE CÉNOTAPHE : la 1-02 LES CENDRES (1) passe du DÉDALE au CÉNOTAPHE ; LE DÉDALE reste à la 2-06 LE PÉAGE (15).
  1: 'cenotaphe',
  15: 'dedale',
  // v1.67 — 34e disposition, L'ARÊTE, pour le chapitre 1 (LE PRÉLUDE, indices 0) et le chapitre 7
  // (LA PORTE DE CUIVRE, indices 6) : 1-03 LE CONVOYEUR (2) et 7-07 LE LABYRINTHE D'ÉTAIN (66), deux niveaux
  // sans gardien de salle et sans disposition imposée jusque-là. La 6-06 (55) garde son décor et son tirage
  // (salle de trame).
  2: 'arete',
  // v1.83 : la 7-07 (66) passe de L'ARÊTE au CHAS (49e disposition, partagée avec la 7-08) ; L'ARÊTE reste à la 1-03 (2).
  // v1.68 — 35e disposition, L'ENCLUME, pour le chapitre 2 (LE COFFRE, indices 1) et le chapitre 7
  // (LA PORTE DE CUIVRE, indices 6) : 2-07 CHAMBRE 404 (16, niveau à gardien de salle dont l'arène reste
  // libre, les cinq blocs étant derrière la herse) et 7-02 LES PASSAGES (61), deux niveaux sans disposition
  // imposée jusque-là. La 6-06 (55) garde son décor et son tirage (salle de trame).
  16: 'enclume',
  // v1.86 : la 7-02 (61) passe de L'ENCLUME au TRÉPIED (52e disposition) ; L'ENCLUME reste à la 2-07 (16).
  // v1.88 : la 7-02 (61) passe du TRÉPIED à LE CADRAN (54e disposition, partagée avec la 7-10) ; LE TRÉPIED reste à la 7-09 (68).
  // v1.96 : la 7-02 LES PASSAGES (61) passe à LA CITERNE (62e disposition, partagée avec la 2-02) ; LE CADRAN reste à la 7-10 (69).
  61: 'citerne',
  // v1.69 — 36e disposition, LA CAGE, pour le chapitre 4 (L'ABÎME, indices 3) et le chapitre 6 (LA MACHINE-MONDE,
  // indices 5) : 4-05 LE LABYRINTHE (34, niveau à gardien de salle dont l'arène reste libre, les cinq blocs étant
  // derrière la herse) et 6-03 LA CHAUDIÈRE (52, même cas). La 6-06 (55) garde son décor et son tirage (salle de trame).
  34: 'cage',
  52: 'cage',
  // v1.70 — 37e disposition, LE CLOÎTRE, pour le chapitre 1 (LE PRÉLUDE, indices 0) et le chapitre 6 (LA MACHINE-MONDE,
  // indices 5) : 1-09 ASCENSEUR ZÉRO (8) et 6-09 LE VERROU (58), deux niveaux à gardien de salle dont l'arène reste
  // libre, les neuf blocs étant derrière la herse. La 6-06 (55) garde son décor et son tirage (salle de trame).
  8: 'cloitre',
  58: 'cloitre',
  // v1.72 — 38e disposition, L'ÉCHIQUIER, pour le chapitre 3 (LA FOURNAISE, indices 2) et le chapitre 5 (LE PANTHÉON,
  // indices 4) : 3-06 MÉTAL EN FUSION (25) et 5-05 LES GRANDES ORGUES (44), deux niveaux à gardien de salle dont l'arène
  // reste libre, les cinq blocs étant derrière la herse. La 6-06 (55) garde son décor et son tirage (salle de trame).
  25: 'echiquier',
  44: 'echiquier',
  // v1.73 — 39e disposition, LE PEIGNE, pour le chapitre 2 (LE COFFRE, indices 1) et le chapitre 6 (LA MACHINE-MONDE,
  // indices 5) : 2-10 LE BUTIN (19) et 6-10 LE CŒUR DE LA MACHINE (59), deux niveaux sans gardien de salle et sans
  // disposition imposée jusque-là. La 6-06 (55) garde son décor et son tirage (salle de trame).
  19: 'peigne',
  59: 'peigne',
  // v1.74 — 40e disposition, LE CALVAIRE, pour le chapitre 4 (L'ABÎME, indices 3) et le chapitre 7 (LA PORTE DE CUIVRE,
  // indices 6) : 4-08 LES NOYÉS (37) et 7-03 LA FONTE DES CLOCHES (62), deux niveaux à gardien de salle dont l'arène reste
  // libre, la croix étant derrière la herse. La 6-06 (55) garde son décor et son tirage (salle de trame).
  37: 'calvaire',
  62: 'calvaire',
  // v1.75 — 41e disposition, LES ORGUES, pour le chapitre 1 (LE COFFRE, indices 1) et le chapitre 5 (LA MACHINE-MONDE,
  // indices 5) : 2-09 SERRURE D'OR (18) et 6-07 LE PILON (56), deux niveaux à gardien de salle dont l'arène reste
  // libre, les six tuyaux étant derrière la herse. La 6-06 (55) garde son décor et son tirage (salle de trame).
  18: 'orgues',
  56: 'orgues',
  // v1.76 — 42e disposition, LES STALLES, pour le chapitre 2 (LA FOURNAISE, indices 2) et le chapitre 5 (LE PANTHÉON,
  // indices 4) : 3-03 LE CREUSET (22, ex-BASTION, partagé avec 1-05) et 5-06 LA COURONNE (45, seul niveau intérieur sans
  // disposition imposée), deux niveaux sans gardien de salle dont l'arène reste libre, les six blocs étant derrière la
  // herse. La 6-06 (55) garde son décor et son tirage (salle de trame).
  // v1.90 : la 3-03 LE CREUSET (22) passe des STALLES au CHARIOT (56e disposition, partagée avec la 3-07 LE MARTEAU) ; LES STALLES reste à la 5-06 (45).
  22: 'chariot',
  45: 'stalles',
  // v1.77 — 43e disposition, LA DIAGONALE, pour le chapitre 1 (LE PRÉLUDE, indices 0) et le chapitre 4 (L'ABÎME, indices 3) :
  // 1-10 LA VEILLE (9) et 4-10 LE CŒUR DE L'ABÎME (39), deux niveaux sans gardien de salle et sans disposition imposée
  // jusque-là. L'escalier diagonal est entièrement derrière la herse. La 6-06 (55) garde son décor et son tirage (salle de trame).
  // v1.94 : la 1-10 LA VEILLE (9) passe de LA DIAGONALE au CÉNOTAPHE ; LA DIAGONALE reste à la 4-10 LE CŒUR DE L'ABÎME (39).
  9: 'cenotaphe',
  39: 'diagonale',
  // v1.78 — 44e disposition, LE TIRE-BOUCHON, pour le chapitre 3 (LA FOURNAISE, indices 2) et le chapitre 5 (LE PANTHÉON,
  // indices 4) : 3-10 CŒUR DU FOUR (29) et 5-10 L'ŒIL DE DIEU (49), deux niveaux sans gardien de salle et sans disposition
  // imposée jusque-là. Les quatre murs sont derrière la herse. La 6-06 (55) garde son décor et son tirage (salle de trame).
  29: 'tirebouchon',
  // v1.89 : la 5-10 (49) passe du TIRE-BOUCHON à LA PASSERELLE (55e disposition, partagée avec la 6-08) ; LE TIRE-BOUCHON reste à la 3-10 (29).
  49: 'passerelle',
  // v1.79 — 45e disposition, LE RÂTELIER, pour le chapitre 2 (LA FOURNAISE, indices 2) et le chapitre 6 (LA PORTE DE CUIVRE,
  // indices 6) : 3-09 LA CHEMINÉE (28) et 7-06 LES GOULOTTES (65), deux niveaux à gardien de salle dont l'arène reste libre,
  // les sept poteaux étant derrière la herse. La 6-06 (55) garde son décor et son tirage (salle de trame).
  28: 'ratelier',
  // v1.93 : la 7-06 LES GOULOTTES (65) passe du RÂTELIER à LA MEURTRIÈRE (59e disposition) ; LE RÂTELIER reste à la 3-09 (28).
  65: 'meurtriere',
  // v1.80 — 46e disposition, LE CROISILLON, pour le chapitre 5 (LE PANTHÉON, indices 4) et le chapitre 7 (LA PORTE DE CUIVRE,
  // indices 6) : 5-09 LE SANCTUAIRE (48, arène du gardien ŒIL DE SALLE) et 7-10 LA PORTE DE CUIVRE (69), deux niveaux sans
  // disposition imposée jusque-là (tous les autres niveaux hors slot 0 et 6-06 ont déjà la leur). La croix de murs et les
  // quatre couverts sont derrière la herse : l'arène reste libre. La 6-06 (55) garde son décor et son tirage (trame).
  // LE PEIGNE reste en 19 et 59.
  // v1.87 : la 7-10 (69) passe du CROISILLON à LA CLEF (53e disposition, partagée avec la 7-07) ; LE CROISILLON reste à la 5-09 (48).
  // v1.88 : la 7-10 (69) passe de LA CLEF à LE CADRAN (54e disposition, partagée avec la 7-02) ; LA CLEF reste à la 7-07 (66).
  48: 'croisillon',
  69: 'cadran',
};

export function roomLayoutFor(level: number): RoomLayout {
  const chapter = Math.floor(level / LEVELS_PER_CHAPTER);
  const slot = level % LEVELS_PER_CHAPTER;
  if (slot === 0) return 'standard';
  if (FORCED_LAYOUT[level]) return FORCED_LAYOUT[level]!;
  const rng = mulberry32((chapter + 23) * 7919 + 3);
  let base = LAYOUT_BAG;
  if (chapter === MACHINE_CHAPTER) base = MACHINE_LAYOUT_BAG;
  else if (chapter === COPPER_CHAPTER) base = COPPER_LAYOUT_BAG;
  else if (chapter <= 3) {
    // Chapitres 1 à 4 (v1.47, lot 3) : sac à quatre dispositions neuves.
    base = EARLY_LAYOUT_BAG.slice();
    base[0] = CHAPTER_EXTRA_LAYOUT[chapter]!;
  } else if (CHAPTER_EXTRA_LAYOUT[chapter]) {
    // Même sac de 9 entrées pour tous les chapitres : une salle ouverte devient la salle du chapitre.
    base = LAYOUT_BAG.slice();
    base[0] = CHAPTER_EXTRA_LAYOUT[chapter]!;
    // v1.47 (lot 4) : le Panthéon remplace un pilier par la ROTONDE DES STATUES.
    if (chapter === PANTHEON_CHAPTER) base[3] = 'rotonde';
  }
  const bag = base.slice();
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [bag[i], bag[j]] = [bag[j]!, bag[i]!];
  }
  return bag[slot - 1]!;
}

export interface LayoutBlock {
  x: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
}

// Blocs de couverture ajoutés par la disposition choisie (tous bas : le boss et les sauts
// restent lisibles). Déterministe, sans aléa : même niveau = mêmes blocs.
export function layoutBlocks(level: number): LayoutBlock[] {
  const layout = roomLayoutFor(level);
  if (layout === 'standard') return [];
  const p = proceduralParams(level);
  const { x, w, len: l } = p;
  const blocks: LayoutBlock[] = [];
  if (layout === 'piliers') {
    // Quatre piliers bas (1,55 m) : couverts contre les projectiles et les lignes de vue.
    for (const side of [-1, 1]) {
      for (const f of [0.3, 0.62]) {
        blocks.push({ x: x + side * w * 0.42, z: -l * f, sx: 1.6, sy: 1.55, sz: 1.6 });
      }
    }
  } else if (layout === 'couloir') {
    // Deux murs bas (1,15 m) de part et d'autre de l'axe central, percés d'une porte au milieu.
    for (const side of [-1, 1]) {
      const cx = x + side * 2.3;
      blocks.push({ x: cx, z: -l * 0.3, sx: 0.6, sy: 1.15, sz: l * 0.2 });
      blocks.push({ x: cx, z: -l * 0.6, sx: 0.6, sy: 1.15, sz: l * 0.2 });
    }
  } else if (layout === 'machinerie') {
    // Machinerie (chapitre 6) : un bâti central de 3,2 m (1,2 m de haut) autour duquel on tourne,
    // et quatre socles de rouage sur les flancs : le centre de la salle devient un obstacle.
    blocks.push({ x, z: -l * 0.45, sx: 3.2, sy: 1.2, sz: 3.2 });
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * (w - 2.3), z: -l * 0.3 - 2.2, sx: 1.5, sy: 0.95, sz: 1.5 });
      blocks.push({ x: x + side * (w - 2.3), z: -l * 0.3 + 2.2, sx: 1.5, sy: 0.95, sz: 1.5 });
    }
  } else if (layout === 'passages') {
    // Passages de cuivre (chapitre 7) : deux portiques bas (deux montants chacun) sur le chemin.
    for (const fz of [0.3, 0.62]) {
      for (const side of [-1, 1]) {
        blocks.push({ x: x + side * 2.7, z: -l * fz, sx: 0.95, sy: 1.7, sz: 2.1 });
      }
    }
  } else if (layout === 'herses') {
    // Herses de cuivre (chapitre 7) : trois barrières basses en quinconce, passages latéraux libres.
    blocks.push({ x, z: -l * 0.3, sx: 2.6, sy: 1.25, sz: 0.72 });
    blocks.push({ x: x - 3.3, z: -l * 0.5, sx: 2.4, sy: 1.25, sz: 0.72 });
    blocks.push({ x: x + 3.3, z: -l * 0.68, sx: 2.4, sy: 1.25, sz: 0.72 });
  } else if (layout === 'cables') {
    // Chicane des câbles (Prélude) : deux barrières basses décalées que le joueur contourne en S.
    blocks.push({ x: x - 1.8, z: -l * 0.28, sx: 3.4, sy: 1.0, sz: 0.7 });
    blocks.push({ x: x + 1.8, z: -l * 0.52, sx: 3.4, sy: 1.0, sz: 0.7 });
  } else if (layout === 'coffres') {
    // Salle des coffres (Coffre) : quatre coffres-forts bas (1,4 m) en deux paires, passage central libre.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 3.2, z: -l * 0.26, sx: 1.4, sy: 1.3, sz: 1.4 });
      blocks.push({ x: x + side * 3.2, z: -l * 0.58, sx: 1.4, sy: 1.3, sz: 1.4 });
    }
  } else if (layout === 'forges') {
    // Ligne des forges (Fournaise) : trois enclumes basses alignées au centre, couloirs latéraux larges.
    for (const f of [0.25, 0.47, 0.69]) {
      blocks.push({ x, z: -l * f, sx: 1.7, sy: 1.1, sz: 1.7 });
    }
  } else if (layout === 'ilots') {
    // Îlots séparés (Abîme) : quatre petits îlots bas dispersés, sans axe de passage imposé.
    blocks.push({ x: x - 3.4, z: -l * 0.36, sx: 1.8, sy: 0.8, sz: 1.8 });
    blocks.push({ x: x + 2.8, z: -l * 0.3, sx: 1.8, sy: 0.8, sz: 1.8 });
    blocks.push({ x: x - 1.4, z: -l * 0.6, sx: 1.8, sy: 0.8, sz: 1.8 });
    blocks.push({ x: x + 3.6, z: -l * 0.64, sx: 1.8, sy: 0.8, sz: 1.8 });
  } else if (layout === 'colonnade') {
    // Colonnade centrale (Panthéon) : trois colonnes basses alignées sur l'axe, nefs latérales libres.
    for (const f of [0.22, 0.42, 0.62]) {
      blocks.push({ x, z: -l * f, sx: 1.3, sy: 1.55, sz: 1.3 });
    }
  } else if (layout === 'machoires') {
    // Mâchoires de pierre (Prélude et Coffre, v1.30) : deux rangées de crocs de pierre bas en
    // quinconce (quatre dents puis trois) ; on passe en zigzag entre les dents, jamais par un mur.
    for (const dx of [-3.9, -1.3, 1.3, 3.9]) blocks.push({ x: x + dx, z: -l * 0.24, sx: 1.25, sy: 1.3, sz: 1.25 });
    for (const dx of [-2.6, 0, 2.6]) blocks.push({ x: x + dx, z: -l * 0.48, sx: 1.25, sy: 1.3, sz: 1.25 });
  } else if (layout === 'turbines') {
    // Turbines jumelles (La Machine-Monde, v1.45, 6-05) : deux cages de turbine basses (1,35 m) de part
    // et d'autre de l'axe, puis un pupitre bas au fond ; l'axe central (2,6 m) et les bas-côtés restent libres.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 2.6, z: -l * 0.44, sx: 2.6, sy: 1.35, sz: 2.6 });
    }
    blocks.push({ x, z: -l * 0.7, sx: 2.2, sy: 1.0, sz: 1.8 });
  } else if (layout === 'engrenages') {
    // Engrenages de cuivre (La Porte de Cuivre, v1.45, 7-05) : quatre socles à rouage (1,15 m) en losange ;
    // la nef centrale (4,7 m puis 2,1 m) et les passages latéraux restent libres.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 3.3, z: -l * 0.32, sx: 1.9, sy: 1.15, sz: 1.9 });
      blocks.push({ x: x + side * 2.0, z: -l * 0.58, sx: 1.9, sy: 1.15, sz: 1.9 });
    }
  } else if (layout === 'nef') {
    // Nef des galeries (chapitres 1 à 4, v1.47, lot 3) : deux galeries basses (0,85 m) le long des murs
    // et quatre piliers hauts (2,5 m) dans la nef ; l'axe central (4,5 m) et l'arène du gardien restent libres.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * (w - 1.3), z: -l * 0.48, sx: 2.6, sy: 0.85, sz: l * 0.72 });
      blocks.push({ x: x + side * 3.0, z: -l * 0.38, sx: 1.5, sy: 2.5, sz: 1.5 });
      blocks.push({ x: x + side * 3.0, z: -l * 0.64, sx: 1.5, sy: 2.5, sz: 1.5 });
    }
  } else if (layout === 'cour') {
    // Cour des piliers (chapitres 1 à 4, v1.47, lot 3) : grille de neuf piliers (3 × 3) hauts de 2,3 m ;
    // couloirs de 3,9 m entre les colonnes ; l'arène du gardien (z de −0,34 l à 0) reste vide.
    for (const dz of [0.42, 0.54, 0.66]) {
      for (const dx of [-5.4, 0, 5.4]) {
        blocks.push({ x: x + dx, z: -l * dz, sx: 1.5, sy: 2.3, sz: 1.5 });
      }
    }
  } else if (layout === 'cuves') {
    // Halle aux cuves (chapitres 1 à 4, v1.47, lot 3) : deux rangées de trois grosses cuves (2,6 m de
    // diamètre, 3 m de haut) ; l'allée centrale (6,6 m) et les bas-côtés restent libres.
    for (const dz of [0.42, 0.58, 0.72]) {
      for (const side of [-1, 1]) {
        blocks.push({ x: x + side * 4.6, z: -l * dz, sx: 2.6, sy: 3.0, sz: 2.6 });
      }
    }
  } else if (layout === 'puits') {
    // Puits des passerelles (chapitres 1 à 4, v1.47, lot 3) : quatre regards du puits (1,95 m de côté,
    // 0,95 m de haut) autour d'une croix de passerelles de 1,9 m de large ; on traverse le puits en croix.
    const cz = -l * 0.56;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        blocks.push({ x: x + sx * 1.925, z: cz + sz * 1.925, sx: 1.95, sy: 0.95, sz: 1.95 });
      }
    }
  } else if (layout === 'rotonde') {
    // Rotonde des statues (Panthéon, chapitre 5, v1.47 lot 4) : estrade centrale surélevée (0,55 m)
    // portant six colonnes de marbre (2,5 m) autour d'un obélisque d'or (4,2 m) ; on monte sur
    // l'estrade par les deux extrémités et l'arène du gardien reste libre.
    const cz = -l * 0.56;
    blocks.push({ x, z: cz, sx: 5.6, sy: 0.55, sz: 5.6 });
    blocks.push({ x, z: cz, sx: 1.2, sy: 4.2, sz: 1.2 });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        blocks.push({ x: x + sx * 2.45, z: cz + sz * 1.05, sx: 1.0, sy: 2.5, sz: 1.0 });
        blocks.push({ x: x + sx * 1.05, z: cz + sz * 2.45, sx: 1.0, sy: 2.5, sz: 1.0 });
      }
    }
  } else if (layout === 'conduites') {
    // Galeries de conduites (Machine-Monde et Porte de Cuivre, v1.47 lot 4) : deux galeries latérales
    // surélevées (1,15 m) le long des murs, quatre piles de conduites (2,2 m) et un collecteur central
    // bas (0,95 m) que l'on saute ; l'axe et l'arène du gardien restent libres.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * (w - 1.6), z: -l * 0.52, sx: 2.6, sy: 1.15, sz: l * 0.28 });
      blocks.push({ x: x + side * 3.2, z: -l * 0.42, sx: 1.3, sy: 2.2, sz: 1.3 });
      blocks.push({ x: x + side * 3.2, z: -l * 0.66, sx: 1.3, sy: 2.2, sz: 1.3 });
    }
    blocks.push({ x, z: -l * 0.54, sx: 2.8, sy: 0.95, sz: 1.2 });
  } else if (layout === 'jube') {
    // Jubé des orants (Panthéon, chapitre 5, v1.50) : deux galeries latérales surélevées (0,9 m) reliées
    // par une tribune au fond (deux niveaux reliés : on monte par les galeries ou la tribune), et quatre
    // balustrades de marbre (1,35 m) dans la nef : couvertures basses, allée centrale de 2,8 m libre.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * (w - 1.9), z: -l * 0.64, sx: 3.4, sy: 0.9, sz: l * 0.36 });
    }
    blocks.push({ x, z: -l * 0.82, sx: (w - 1.9) * 2, sy: 0.9, sz: 2.2 });
    for (const fz of [0.34, 0.52]) {
      for (const side of [-1, 1]) {
        blocks.push({ x: x + side * 2.2, z: -l * fz, sx: 1.6, sy: 1.35, sz: 0.7 });
      }
    }
  } else if (layout === 'tremie') {
    // Trémie des rouages (Machine-Monde, chapitre 6, v1.50) : une tranchée sombre (0,95 m) barre la salle
    // en travers (z = −0,5 l, 3,4 m de profondeur) ; deux passerelles étroites de 1,9 m la franchissent
    // à x ± 2,05 m ; deux piliers de rouages (1,6 m) couvrent l'arrière de la salle.
    const cz = -l * 0.5;
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * ((w + 3.0) / 2), z: cz, sx: w - 3.0, sy: 0.95, sz: 3.4 });
      blocks.push({ x: x + side * (w - 2.8), z: -l * 0.78, sx: 2.0, sy: 1.6, sz: 2.0 });
    }
    blocks.push({ x, z: cz, sx: 2.2, sy: 0.95, sz: 3.4 });
  } else if (layout === 'pont') {
    // Pont de cuivre (Porte de Cuivre, chapitre 7, v1.50) : une tranchée de 0,9 m longe l'axe sur la
    // travée centrale (z de −0,31 l à −0,73 l) ; seule une passerelle de 2,6 m la traverse ; deux piliers
    // de cuivre (1,6 m) couvrent la sortie du pont.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * ((w + 1.3) / 2), z: -l * 0.52, sx: w - 1.3, sy: 0.9, sz: l * 0.42 });
      blocks.push({ x: x + side * 2.8, z: -l * 0.86, sx: 1.8, sy: 1.6, sz: 1.8 });
    }
  } else if (layout === 'cloches') {
    // Cloches de basalte (Abîme, chapitre 4, v1.52) : quatre stèles de basalte en deux paires dans la nef
    // (deux stèles de 1,5 m à x ± 3,0, puis deux murets de 3,2 m à x ± 4,4) ; l'axe central (6 m) et
    // l'arène du gardien (z de −0,34 l à 0, cloches suspendues) restent libres.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 3.0, z: -l * 0.46, sx: 1.5, sy: 1.5, sz: 1.5 });
      blocks.push({ x: x + side * 4.4, z: -l * 0.68, sx: 1.4, sy: 0.85, sz: 3.2 });
    }
  } else if (layout === 'terrasses') {
    // Terrasses de marbre (Panthéon, chapitre 5, v1.55) : trois degrés de marbre (0,3 m, 0,6 m puis 0,9 m) au
    // fond de la salle, de z = −0,41 l à −0,60 l, coupés par un escalier central de 2,8 m ; deux balustrades
    // basses (1,1 m) bordent la nef à x ± 3,9 de z = −0,20 l à −0,34 l. Le sas d'entrée (z de 0 à −7 m) reste libre.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 5.1, z: -l * 0.43, sx: 7.4, sy: 0.3, sz: l * 0.05 + 0.3 });
      blocks.push({ x: x + side * 5.1, z: -l * 0.5, sx: 7.4, sy: 0.6, sz: l * 0.05 + 0.3 });
      blocks.push({ x: x + side * 5.1, z: -l * 0.57, sx: 7.4, sy: 0.9, sz: l * 0.05 + 0.3 });
      blocks.push({ x: x + side * 3.9, z: -l * 0.27, sx: 0.5, sy: 1.1, sz: l * 0.14 });
    }
  } else if (layout === 'estrade') {
    // Estrade des noyés (Abîme, chapitre 4, v1.58) : une estrade de basalte carrée (0,55 m) au centre de la salle
    // (z = −0,52 l, 5,6 m de côté) portant deux piliers de 2,1 m ; deux degrés d'accès (0,28 m puis 0,42 m) côté
    // entrée et quatre blocs de couvert bas (0,95 m) sur les flancs. L'axe central (entrée → estrade) et l'arène
    // du gardien (z de −0,34 l à 0) restent libres.
    const cz = -l * 0.52;
    blocks.push({ x, z: cz, sx: 5.6, sy: 0.55, sz: 5.6 });
    blocks.push({ x: x - 1.75, z: cz, sx: 1.0, sy: 2.1, sz: 1.0 });
    blocks.push({ x: x + 1.75, z: cz, sx: 1.0, sy: 2.1, sz: 1.0 });
    blocks.push({ x, z: cz + 4.15, sx: 3.6, sy: 0.28, sz: 0.9 });
    blocks.push({ x, z: cz + 3.25, sx: 3.6, sy: 0.42, sz: 0.9 });
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * (w - 2.2), z: -l * 0.36, sx: 1.8, sy: 0.95, sz: 1.8 });
      blocks.push({ x: x + side * (w - 2.2), z: -l * 0.74, sx: 1.8, sy: 0.95, sz: 1.8 });
    }
  } else if (layout === 'martyrs') {
    // Couloir des martyrs (Panthéon, chapitre 5, v1.59) : deux murs de marbre (1,15 m) à x ± 2,2 m de z = −0,42 l
    // à −0,72 l forment un couloir central de 3,6 m de large, ouvert aux deux bouts ; un muret de couvert de 0,95 m
    // (3,2 m de large) se dresse derrière le couloir, sur le flanc gauche à x − 4,0 m, z = −0,80 l ; sur le flanc
    // droit, une galerie surélevée de 0,95 m (2,8 m de large, z de −0,43 l à −0,73 l) se gravit par deux degrés de
    // 0,32 m et 0,64 m côté entrée ; sur le flanc gauche, deux blocs de couvert bas (0,95 m) à z = −0,46 l et −0,70 l.
    // Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres.
    // Huit blocs, tous solides (layoutBlocks).
    const cz = -l * 0.57;
    const zf = -l * 0.43;
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 2.2, z: cz, sx: 0.8, sy: 1.15, sz: l * 0.3 });
    }
    blocks.push({ x: x - 4.0, z: -l * 0.8, sx: 3.2, sy: 0.95, sz: 0.8 });
    const gx = x + (w - 1.8);
    blocks.push({ x: gx, z: -l * 0.58, sx: 2.8, sy: 0.95, sz: l * 0.3 });
    blocks.push({ x: gx, z: zf + 0.5, sx: 2.8, sy: 0.64, sz: 0.9 });
    blocks.push({ x: gx, z: zf + 1.4, sx: 2.8, sy: 0.32, sz: 0.9 });
    const lx = x - (w - 2.2);
    blocks.push({ x: lx, z: -l * 0.46, sx: 1.6, sy: 0.95, sz: 1.6 });
    blocks.push({ x: lx, z: -l * 0.7, sx: 1.6, sy: 0.95, sz: 1.6 });
  } else if (layout === 'remparts') {
    // Remparts croisés (Fournaise, chapitre 3, v1.61) : deux hauteurs de part et d'autre de la nef et un mur
    // haut au centre qui casse la ligne de vue. À gauche, un rempart bas (0,95 m) gravit par deux degrés
    // (0,32 m puis 0,64 m) ; à droite, un rempart haut (1,60 m) gravit par trois degrés (0,40 m, 0,80 m puis
    // 1,20 m) ; au centre, un mur de 4,2 m sur 2,4 m (z = −0,60 l) ; deux couverts bas (0,95 m) de part et
    // d'autre de l'axe, en avant du mur. Dix blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m)
    // et l'arène du gardien (z de −0,34 l à 0) restent libres.
    const cz = -l * 0.6;
    const lx = x - (w - 2.2);
    const rx = x + (w - 2.2);
    const lf = cz + l * 0.14;
    blocks.push({ x: lx, z: cz, sx: 3.6, sy: 0.95, sz: l * 0.28 });
    blocks.push({ x: lx, z: lf + 0.45, sx: 3.0, sy: 0.64, sz: 0.9 });
    blocks.push({ x: lx, z: lf + 1.35, sx: 3.0, sy: 0.32, sz: 0.9 });
    blocks.push({ x: rx, z: cz, sx: 3.6, sy: 1.6, sz: l * 0.28 });
    blocks.push({ x: rx, z: lf + 0.45, sx: 3.0, sy: 1.2, sz: 0.9 });
    blocks.push({ x: rx, z: lf + 1.35, sx: 3.0, sy: 0.8, sz: 0.9 });
    blocks.push({ x: rx, z: lf + 2.25, sx: 3.0, sy: 0.4, sz: 0.9 });
    blocks.push({ x, z: cz, sx: 4.2, sy: 2.4, sz: 0.8 });
    blocks.push({ x: x - 2.6, z: -l * 0.4, sx: 1.8, sy: 0.95, sz: 1.8 });
    blocks.push({ x: x + 2.6, z: -l * 0.38, sx: 1.8, sy: 0.95, sz: 1.8 });
  } else if (layout === 'amphitheatre') {
    // Amphithéâtre (chapitres 1 et 2, v1.64) : trois gradins solides en coin au fond à gauche (0,95 m, puis
    // 1,6 m et 2,3 m : on monte de marche en marche, 0,65 m puis 0,70 m d'écart, les trois gradins se touchent),
    // un pilier de pierre de 2,3 m à droite-sur et deux blocs de couvert bas (0,95 m) sur les flancs en avant.
    // Six blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 − 7 m) et l'axe central (entrée → fond)
    // restent libres.
    const bz0 = -l * 0.58;
    blocks.push({ x: x - 2.9, z: bz0, sx: 4.6, sy: 0.95, sz: 1.6 });
    blocks.push({ x: x - 3.5, z: bz0 - 1.5, sx: 3.4, sy: 1.6, sz: 1.4 });
    blocks.push({ x: x - 4.2, z: bz0 - 2.9, sx: 2.2, sy: 2.3, sz: 1.4 });
    blocks.push({ x: x + 2.9, z: -l * 0.66, sx: 1.9, sy: 2.3, sz: 1.9 });
    blocks.push({ x: x - 2.6, z: -l * 0.3, sx: 1.7, sy: 0.95, sz: 1.7 });
    blocks.push({ x: x + 2.6, z: -l * 0.3, sx: 1.7, sy: 0.95, sz: 1.7 });
  } else if (layout === 'bastion') {
    // Le Bastion (chapitres 1 et 3, v1.65) : deux bastions solides symétriques de 2,3 m (gauche et droite),
    // chacun précédé de deux degrés solides (1,6 m puis 0,95 m : on monte de marche en marche, 0,65 m puis
    // 0,70 m d'écart, les degrés touchent le bastion), et un muret central bas (0,95 m) au fond.
    // Sept blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et le passage central entre
    // les deux bastions restent libres.
    const tz = -l * 0.56;
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 3.4, z: tz, sx: 2.8, sy: 2.3, sz: 2.8 });
      blocks.push({ x: x + side * 4.3, z: tz + 2.05, sx: 2.4, sy: 1.6, sz: 1.3 });
      blocks.push({ x: x + side * 4.8, z: tz + 3.25, sx: 2.4, sy: 0.95, sz: 1.2 });
    }
    blocks.push({ x, z: -l * 0.72, sx: 3.6, sy: 0.95, sz: 1.2 });
  } else if (layout === 'dedale') {
    // Le Dédale (chapitres 1 et 2, v1.66) : trois murs solides de 2,2 m en chicane (couloir en S) ; chacun part
    // d'un mur latéral et s'arrête au-delà de l'axe (1,5 w de large, 0,8 m d'épaisseur), laissant un passage de
    // 0,5 w de l'autre côté : gauche, droite, gauche, à z = −0,42 l, −0,58 l et −0,74 l. Trois blocs, tous solides
    // (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres.
    for (let i = 0; i < 3; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      blocks.push({ x: x + side * 0.25 * w, z: -l * (0.42 + 0.16 * i), sx: 1.5 * w, sy: 2.2, sz: 0.8 });
    }
  } else if (layout === 'arete') {
    // L'Arête (chapitres 1 et 7, v1.67) : arête solide longitudinale de 2,2 m au centre de la salle (0,8 m d'épaisseur,
    // 0,32 l de long, à z = −0,58 l), quatre couverts bas de 1,7 m sur 0,95 m (un de chaque côté de l'arête, à
    // z = −0,40 l et −0,72 l), laissant deux couloirs de 1,55 m entre l'arête et chaque couvert et le tour des
    // couverts libre. Cinq blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et les deux flancs
    // (|dx| > 3,7 m) restent libres.
    blocks.push({ x, z: -l * 0.58, sx: 0.8, sy: 2.2, sz: l * 0.32 });
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 2.8, z: -l * 0.40, sx: 1.7, sy: 0.95, sz: 1.7 });
      blocks.push({ x: x + side * 2.8, z: -l * 0.72, sx: 1.7, sy: 0.95, sz: 1.7 });
    }
  } else if (layout === 'enclume') {
    // L'Enclume (chapitres 2 et 7, v1.68) : une enclume solide centrale de 2,3 m (3,4 m de large, 2,6 m de profondeur,
    // à z = −0,62 l), un socle bas de 0,95 m devant elle (2,2 × 1,4 m, à z = −0,44 l), deux bigorneaux bas de 0,95 m
    // sur les flancs (1,8 m de côté, à x ± 3,2 m et z = −0,58 l) et un bloc bas de 0,95 m au fond (1,8 × 1,2 m, à
    // z = −0,84 l). Cinq blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien
    // (z de −0,34 l à 0) restent libres.
    blocks.push({ x, z: -l * 0.62, sx: 3.4, sy: 2.3, sz: 2.6 });
    blocks.push({ x, z: -l * 0.44, sx: 2.2, sy: 0.95, sz: 1.4 });
    for (const side of [-1, 1]) blocks.push({ x: x + side * 3.2, z: -l * 0.58, sx: 1.8, sy: 0.95, sz: 1.8 });
    blocks.push({ x, z: -l * 0.84, sx: 1.8, sy: 0.95, sz: 1.2 });
  } else if (layout === 'cage') {
    // La Cage (chapitres 4 et 6, v1.69) : quatre montants de fer de 2,6 m (1,3 m de côté) aux coins d'un carré de
    // 4,8 m de côté centré à z = −0,52 l, et un bloc bas central de 0,95 m (2,2 m de côté) que l'on saute.
    // Cinq blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien
    // (z de −0,34 l à 0) restent libres.
    const cz = -l * 0.52;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) blocks.push({ x: x + sx * 2.4, z: cz + sz * 2.4, sx: 1.3, sy: 2.6, sz: 1.3 });
    }
    blocks.push({ x, z: cz, sx: 2.2, sy: 0.95, sz: 2.2 });
  } else if (layout === 'cloitre') {
    // Le Cloître (chapitres 1 et 6, v1.70, 1-09 et 6-09) : une enceinte carrée de quatre murs bas de 0,95 m
    // (0,8 m d'épaisseur, 7,2 m de côté, centrée à z = −0,56 l), chaque mur percé d'une porte de 2,4 m en son
    // milieu (deux segments de 2,4 m) ; un socle central de 0,95 m (1,6 m de côté) occupe le milieu de la cour.
    // Neuf blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien
    // (z de −0,34 l à 0) restent libres.
    const cz = -l * 0.56;
    const hs = 3.6;
    const seg = 2.4;
    const off = 2.4;
    for (const side of [-1, 1]) {
      for (const e of [-1, 1]) {
        blocks.push({ x: x + e * off, z: cz + side * hs, sx: seg, sy: 0.95, sz: 0.8 });
        blocks.push({ x: x + side * hs, z: cz + e * off, sx: 0.8, sy: 0.95, sz: seg });
      }
    }
    blocks.push({ x, z: cz, sx: 1.6, sy: 0.95, sz: 1.6 });
  } else if (layout === 'echiquier') {
    // L'Échiquier (chapitres 3 et 5, v1.72, 3-06 et 5-05) : cinq piliers bas de pierre (0,95 m de haut, 1,9 m de côté)
    // aux quatre coins et au centre d'un damier de 8,3 m de côté centré à z = −0,56 l ; couloirs de 1,3 m entre les
    // blocs. Cinq blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien
    // (z de −0,34 l à 0) restent libres.
    const cz = -l * 0.56;
    const sp = 3.2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) blocks.push({ x: x + sx * sp, z: cz + sz * sp, sx: 1.9, sy: 0.95, sz: 1.9 });
    }
    blocks.push({ x, z: cz, sx: 1.9, sy: 0.95, sz: 1.9 });
  } else if (layout === 'peigne') {
    // Le Peigne (chapitres 2 et 6, v1.73, 2-10 et 6-10) : une seule rangée de cinq dents hautes et fines (0,6 m de large,
    // 2,2 m de haut, 1,2 m de profondeur) en travers de la salle à z = −0,56 l, centrées à x − 3,8, − 1,9, 0, + 1,9 et
    // + 3,8 m : quatre passages de 1,3 m entre les dents, plus 0,9 m entre chaque dent extérieure et le mur (salle de
    // 10 m). Cinq blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien
    // (z de −0,34 l à 0) restent libres.
    const cz = -l * 0.56;
    for (const dx of [-3.8, -1.9, 0, 1.9, 3.8]) blocks.push({ x: x + dx, z: cz, sx: 0.6, sy: 2.2, sz: 1.2 });
  } else if (layout === 'calvaire') {
    // Le Calvaire (chapitres 4 et 7, v1.74, 4-08 et 7-03) : une croix de pierre au centre de la salle, à z = −0,56 l : un
    // noyau de 2,2 m de côté (0,95 m de haut) et quatre bras de 2,7 m sur 1,5 m (1,6 m de haut) placés à 2,45 m du centre
    // sur les quatre côtés (chaque bras touche le noyau : 2,45 − 1,35 = 1,10 m = demi-noyau, donc aucun jeu ; la croix
    // forme un bloc continu de 1,1 à 3,8 m du centre, soit 7,6 m d'un bout à l'autre). Cinq blocs, tous solides
    // (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres.
    const cz = -l * 0.56;
    blocks.push({ x, z: cz, sx: 2.2, sy: 0.95, sz: 2.2 });
    for (const s of [-1, 1]) {
      blocks.push({ x: x + s * 2.45, z: cz, sx: 2.7, sy: 1.6, sz: 1.5 });
      blocks.push({ x, z: cz + s * 2.45, sx: 1.5, sy: 1.6, sz: 2.7 });
    }
  } else if (layout === 'orgues') {
    // Les Orgues (chapitres 1 et 5, v1.75, 2-09 et 6-07) : une rangée de six tuyaux de pierre jointifs (1,2 m de large,
    // 1,4 m de profondeur, base y = 0) en travers de la salle à z = −0,56 l, centrés à x − 3,0, − 1,8, − 0,6, + 0,6,
    // + 1,8 et + 3,0 m, de hauteurs en gradins 1,4 / 2,0 / 2,6 / 2,6 / 2,0 / 1,4 m : la rangée fait 7,2 m de large, avec
    // 1,4 m entre chaque tuyau extérieur et le mur (salle de 10 m) ou 2,4 m (salle de 12 m). Six blocs, tous solides
    // (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres.
    const cz = -l * 0.56;
    const dxs = [-3.0, -1.8, -0.6, 0.6, 1.8, 3.0];
    const hts = [1.4, 2.0, 2.6, 2.6, 2.0, 1.4];
    for (let i = 0; i < 6; i++) blocks.push({ x: x + dxs[i]!, z: cz, sx: 1.2, sy: hts[i]!, sz: 1.4 });
  } else if (layout === 'stalles') {
    // Les Stalles (chapitres 2 et 5, v1.76, 3-03 et 5-06) : deux rangées de trois blocs de pierre (1,4 m de large, 2,0 m de
    // profondeur, 1,9 m de haut, base y = 0) face à face à x − 2,4 et + 2,4 m, à z = −0,50 l, −0,65 l et −0,80 l : allée
    // centrale de 3,4 m (x de −1,7 à +1,7 m), passages latéraux de 6,9 m (w = 10), 7,9 m (w = 11) ou 8,9 m (w = 12), jeux de
    // 2,2 m (l = 28), 2,5 m (l = 30) ou 2,8 m (l = 32) entre deux blocs d'une même rangée. Six blocs, tous solides
    // (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres : le premier
    // bloc est à plus de 3,4 m derrière la herse.
    const zs = [-0.5 * l, -0.65 * l, -0.8 * l];
    for (const side of [-1, 1]) {
      for (const bz of zs) blocks.push({ x: x + side * 2.4, z: bz, sx: 1.4, sy: 1.9, sz: 2.0 });
    }
  } else if (layout === 'diagonale') {
    // La Diagonale (chapitres 1 et 4, v1.77, 1-10 et 4-10) : un escalier de pierre de six marches solides qui monte en
    // diagonale de la gauche-sur (basse) vers la droite-sur (haute) : marches de 1,4 m de large, 2,2 m de profondeur, à
    // x = x − 3,5, − 2,1, − 0,7, + 0,7, + 2,1 et + 3,5 m, à z = −0,46 l, −0,51 l, −0,56 l, −0,61 l, −0,66 l et −0,71 l,
    // base y = 0, hauteurs en gradins 0,40 / 0,80 / 1,20 / 1,60 / 2,00 / 2,40 m (pas de 0,40 m) : six blocs jointifs (ils
    // se touchent en x et se recouvrent en z), tous solides (layoutBlocks). Passages latéraux de 5,8 m (w = 10), 6,8 m
    // (w = 11) ou 7,8 m (w = 12) de chaque côté ; on monte les marches depuis la gauche ou on contourne par les flancs.
    // Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres : la première marche est à
    // plus de 3,6 m derrière la herse.
    for (let i = 0; i < 6; i++) {
      blocks.push({ x: x - 3.5 + 1.4 * i, z: -l * (0.46 + 0.05 * i), sx: 1.4, sy: 0.4 * (i + 1), sz: 2.2 });
    }
  } else if (layout === 'tirebouchon') {
    // Le Tire-bouchon (chapitres 3 et 5, v1.78, 3-10 et 5-10) : quatre murs solides de 2,4 m en chicane serrée (double S) ;
    // chacun part d'un mur latéral et s'arrête au-delà de l'axe (1,6 w de large, 0,8 m d'épaisseur), laissant un passage
    // de 0,4 w de l'autre côté : gauche, droite, gauche, droite, à z = −0,40 l, −0,505 l, −0,61 l et −0,715 l. Quatre blocs,
    // tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres :
    // le premier mur est à −0,40 l (2,1 m au moins derrière la herse pour l = 28).
    for (let i = 0; i < 4; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      blocks.push({ x: x + side * 0.2 * w, z: -l * (0.40 + 0.105 * i), sx: 1.6 * w, sy: 2.4, sz: 0.8 });
    }
  } else if (layout === 'ratelier') {
    // Le Râtelier (v1.79, 45e disposition ; 3-09 LA CHEMINÉE (28) et 7-06 LES GOULOTTES (65)) : deux rangées décalées de
    // poteaux de pierre fins (0,5 m de côté, 2,4 m de haut, base y = 0) — quatre à z = −0,46 l (x = x − 3,3, − 1,1, + 1,1,
    // + 3,3 m) et trois à z = −0,64 l (x = x − 2,2, 0, + 2,2 m) : passages de 1,7 m entre deux poteaux d'une rangée et
    // 1,2 m au moins le long des murs (w = 10). Sept blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et
    // l'arène du gardien (z de −0,34 l à 0) restent libres : la première rangée est à −0,46 l (3,3 m au moins derrière la
    // herse pour l = 28).
    for (const dx of [-3.3, -1.1, 1.1, 3.3]) blocks.push({ x: x + dx, z: -l * 0.46, sx: 0.5, sy: 2.4, sz: 0.5 });
    for (const dx of [-2.2, 0, 2.2]) blocks.push({ x: x + dx, z: -l * 0.64, sx: 0.5, sy: 2.4, sz: 0.5 });
  } else if (layout === 'croisillon') {
    // Le Croisillon (v1.80, 46e disposition ; 5-09 LE SANCTUAIRE (48) et 7-10 LA PORTE DE CUIVRE (69)) : une croix solide au
    // centre de la salle — un mur de 6,0 m de long sur 0,8 m d'épaisseur et 2,4 m de haut le long de l'axe z (z = −0,56 l) et
    // un second mur perpendiculaire de mêmes dimensions le long de l'axe x (x = x), tous deux à base y = 0 — plus quatre
    // couverts bas de 1,6 m de côté et 0,95 m de haut aux quatre coins (x ± 3,2 ; z = −0,46 l et −0,76 l). Six blocs, tous
    // solides (layoutBlocks). Passages de 1,8 m au moins entre les couverts et les murs latéraux (w = 10) et larges détours
    // de 3,6 m et plus autour de la croix. Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent
    // libres : la première rangée de couverts est à −0,46 l (3,4 m au moins derrière la herse pour l = 28).
    const cz = -l * 0.56;
    blocks.push({ x, z: cz, sx: 6.0, sy: 2.4, sz: 0.8 });
    blocks.push({ x, z: cz, sx: 0.8, sy: 2.4, sz: 6.0 });
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 3.2, z: -l * 0.46, sx: 1.6, sy: 0.95, sz: 1.6 });
      blocks.push({ x: x + side * 3.2, z: -l * 0.76, sx: 1.6, sy: 0.95, sz: 1.6 });
    }
  } else if (layout === 'cirque') {
    // Le Cirque (v1.82, 48e disposition ; 4-03 LE LAC NOIR (32) et 6-08 LA DYNAMO (57)) : six blocs bas de 1,5 m de côté et
    // 0,95 m de haut (sautables) posés en anneau de 5,0 m de rayon autour du centre de la salle (x ; z = −0,58 l), aux angles
    // k × 45° sauf l'entrée (0°) et le fond (180°) : deux ouvertures de 7,1 m (arc) sur l'axe de la salle. Six blocs, tous
    // solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres : le
    // premier bloc est à z = −0,58 l + 3,54 m au moins.
    const cz = -l * 0.58;
    for (let k = 1; k < 8; k++) {
      if (k === 4) continue;
      const a = (k * Math.PI) / 4;
      blocks.push({ x: x + Math.sin(a) * 5.0, z: cz + Math.cos(a) * 5.0, sx: 1.5, sy: 0.95, sz: 1.5 });
    }
  } else if (layout === 'chas') {
    // Le Chas (v1.83, 49e disposition ; 7-07 LE LABYRINTE D'ÉTAIN (66) et 7-08 LA FORGE DES PORTES (67)) : deux piliers massifs
    // de 1,6 m de côté et 3,2 m de haut (solides) à x ± 2,4 m autour de z = −0,58 l : ils laissent entre eux une porte étroite de
    // 3,2 m (le chas) sur l'axe de la salle. Le sas d'entrée et l'arène du gardien (z de −0,34 l à 0) restent libres : les piliers
    // sont derrière la herse. Le linteau et les liserés sont du décor non solide (dressV183Layout).
    const cz = -l * 0.58;
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 2.4, z: cz, sx: 1.6, sy: 3.2, sz: 1.6 });
    }
  } else if (layout === 'trepied') {
    // Le Trépied (v1.86, 52e disposition ; 7-02 LES PASSAGES (61) et 7-09 LE GRAND PASSAGE (68)) : trois volumes SOLIDES
    // seulement — deux blocs bas à l'avant (x ± 3,4 m, 2,6 m de côté, 1,2 m de haut, z = −0,46 l) et un bloc haut au fond
    // (x, 3,4 × 2,4 × 3,0 m, z = −0,68 l) : allée centrale libre de 4,2 m entre les deux blocs avant (x − 2,1 à x + 2,1),
    // passages latéraux de chaque côté du bloc du fond. Le sas et l'arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26).
    blocks.push({ x: x - 3.4, z: -l * 0.46, sx: 2.6, sy: 1.2, sz: 2.6 });
    blocks.push({ x: x + 3.4, z: -l * 0.46, sx: 2.6, sy: 1.2, sz: 2.6 });
    blocks.push({ x, z: -l * 0.68, sx: 3.4, sy: 2.4, sz: 3.0 });
  } else if (layout === 'cadran') {
    // Le Cadran (v1.88, 54e disposition ; 7-02 LES PASSAGES (61) et 7-10 LA PORTE DE CUIVRE (69)) : un cadran de cuivre posé
    // derrière la herse — huit blocs de 1,2 m de côté autour d'un moyeu central (rayon 3,0 m, centre à z = −0,62 l) formant le
    // tour du cadran (quatre blocs cardinaux bas de 1,2 m, quatre blocs diagonaux hauts de 1,9 m), un moyeu de 1,0 × 1,1 × 1,0 m
    // et une aiguille de 0,4 m de large sur 2,4 m de long du moyeu vers le fond (z négatif, « midi »). On passe entre les blocs
    // du tour. Le sas et l'arène du gardien (z ≥ −0,34 l) restent libres. Liserés, halo, brume et lampe : dressV188Layout.
    const zc = -l * 0.62;
    const R = 3.0;
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const bx = x + Math.sin(a) * R;
      const bz = zc - Math.cos(a) * R;
      blocks.push({ x: bx, z: bz, sx: 1.2, sy: k % 2 === 0 ? 1.2 : 1.9, sz: 1.2 });
    }
    blocks.push({ x, z: zc, sx: 1.0, sy: 1.1, sz: 1.0 });
    blocks.push({ x, z: zc - 1.4, sx: 0.4, sy: 0.8, sz: 2.4 });
  } else if (layout === 'chariot') {
    // Le Chariot (v1.90, 56e disposition ; 3-03 LE CREUSET (22) et 3-07 LE MARTEAU (26)) : un chariot de mine de fonte posé derrière la herse —
    // caisse centrale de 3,0 m de large, 1,8 m de haut et 5,0 m de long (centre à z = −0,56 l), quatre roues basses de 1,0 × 1,0 × 1,2 m
    // (centres à x ± 2,0 m, z = cz ± 1,4 m) dont les faces intérieures touchent la caisse sans l'entamer, et deux brancards de 0,4 × 0,4 × 1,5 m
    // (x ± 1,0 m) qui prolongent la caisse vers l'avant (z = cz + 3,26 m, 1 cm devant la face avant, sans l'interpénétrer). Passages latéraux libres de 2,5 m entre chaque roue et le mur (salle de 10 m).
    // Le sas et l'arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Liserés, halos, brume et une lampe : dressV190Layout.
    const cz = -l * 0.56;
    blocks.push({ x, z: cz, sx: 3.0, sy: 1.8, sz: 5.0 });
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 2.0, z: cz + 1.4, sx: 1.0, sy: 1.0, sz: 1.2 });
      blocks.push({ x: x + side * 2.0, z: cz - 1.4, sx: 1.0, sy: 1.0, sz: 1.2 });
      blocks.push({ x: x + side * 1.0, z: cz + 3.26, sx: 0.4, sy: 0.4, sz: 1.5 });
    }
  } else if (layout === 'voie') {
    // La Voie (v1.91, 57e disposition ; 3-02 LES BRAISES (21)) : un wagonnet de fonte sur sa voie, posé derrière la herse —
    // caisse centrale de 2,4 m de large, 1,4 m de haut et 3,4 m de long (centre à z = cz = −0,58 l), quatre roues basses de 0,9 × 0,9 × 0,9 m
    // (centres à x ± 1,7 m, z = cz ± 1,2 m : faces intérieures à 1,25 m du centre, 5 cm après la caisse, sans l'entamer), deux rails de
    // 0,3 × 0,12 × 1,56 m (x ± 0,7 m, z = cz + 2,5 m : 2 cm devant la face avant, sans l'interpénétrer). Sept blocs SOLIDES. Passages latéraux
    // libres de 3,35 m entre chaque roue et le mur (salle de 11 m). Sas et arène du gardien (z ≥ −0,34 l) libres. Liserés, halos, brume et une lampe : dressV191Layout.
    const cz = -l * 0.58;
    blocks.push({ x, z: cz, sx: 2.4, sy: 1.4, sz: 3.4 });
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 1.7, z: cz + 1.2, sx: 0.9, sy: 0.9, sz: 0.9 });
      blocks.push({ x: x + side * 1.7, z: cz - 1.2, sx: 0.9, sy: 0.9, sz: 0.9 });
      blocks.push({ x: x + side * 0.7, z: cz + 2.5, sx: 0.3, sy: 0.12, sz: 1.56 });
    }
  } else if (layout === 'bascule') {
    // La Bascule (v1.92, 58e disposition ; 7-04 LE PONT DE LAMES (63)) : quatre volumes SOLIDES derrière la herse, centre à z = cz = −0,58 l.
    // 1) le fléau : mur de cuivre central de 1,8 m de large, 2,6 m de haut et 5,2 m de long, à (x ; cz) ; 2) contrepoids gauche de
    // 1,3 × 1,5 × 1,5 m à (x − 3,4 ; cz + 2,0) ; 3) contrepoids droit de 1,3 × 1,5 × 1,5 m à (x + 3,4 ; cz − 2,0) ; 4) plateau bas de
    // 3,4 × 0,55 × 1,3 m à (x ; cz + 4,4). Circulation en S : on entre par un côté du fléau, on passe entre le fléau et le contrepoids
    // (1,85 m), puis on ressort de l'autre côté (1,45 m le long des murs en 7-04, salle de 11 m). Sas et arène du gardien (z ≥ −0,34 l)
    // libres. Liserés, halos, brume et une lampe : dressV192Layout.
    const cz = -l * 0.58;
    blocks.push({ x, z: cz, sx: 1.8, sy: 2.6, sz: 5.2 });
    blocks.push({ x: x - 3.4, z: cz + 2.0, sx: 1.3, sy: 1.5, sz: 1.5 });
    blocks.push({ x: x + 3.4, z: cz - 2.0, sx: 1.3, sy: 1.5, sz: 1.5 });
    blocks.push({ x, z: cz + 4.4, sx: 3.4, sy: 0.55, sz: 1.3 });
  } else if (layout === 'meurtriere') {
    // La Meurtrière (v1.93, 59e disposition ; 7-06 LES GOULOTTES (65)) : trois volumes SOLIDES derrière la herse, à z = cz = −0,56 l.
    // 1) le mur-bouclier central : 5,2 m de large, 1,45 m de haut, 0,8 m d'épaisseur, à (x ; cz) — coupe la ligne de vue et sert de
    // couvert bas ; 2) l'écran de flanc gauche : 1,6 × 2,2 × 0,6 m à (x − 3,0 ; cz + 2,4) ; 3) l'écran de flanc droit : 1,6 × 2,2 × 0,6 m
    // à (x + 3,0 ; cz − 2,4). Deux débouchés de flanc de 1,2 m le long des murs (salle de 10 m), et deux jours de 1,7 m entre le mur
    // central et chaque écran. Sas et arène du gardien (z ≥ −0,34 l) libres. Liserés, halos, brume et une lampe : dressV193Layout.
    const cz = -l * 0.56;
    blocks.push({ x, z: cz, sx: 5.2, sy: 1.45, sz: 0.8 });
    blocks.push({ x: x - 3.0, z: cz + 2.4, sx: 1.6, sy: 2.2, sz: 0.6 });
    blocks.push({ x: x + 3.0, z: cz - 2.4, sx: 1.6, sy: 2.2, sz: 0.6 });
  } else if (layout === 'cenotaphe') {
    // Le Cénotaphe (v1.94, 60e disposition ; 1-02 LES CENDRES (1) et 1-10 LA VEILLE (9)) : cinq volumes SOLIDES derrière la herse,
    // à z = cz = −0,56 l. 1) le tombeau central : 2,4 m de large, 1,1 m de haut, 5,4 m de long, à (x ; cz) — couvert bas ; 2) les deux
    // stèles : 1,2 × 2,6 × 0,8 m à (x − 2,9 ; cz + 2,0) et (x + 2,9 ; cz − 2,0) ; 3) les deux dés de coin : 1,6 × 0,6 × 1,6 m à
    // (x − 2,9 ; cz − 3,4) et (x + 2,9 ; cz + 3,4). Deux jours de 1,1 m entre le tombeau et chaque stèle, deux couloirs de flanc
    // de 1,3 m au moins (salle de 10 à 12 m de large, bordée aux murs) et un passage central de 4,2 m derrière le tombeau. Sas et
    // arène du gardien (z ≥ −0,34 l) libres : le décor le plus avancé s'arrête au-delà de la herse. Liserés, halos et brume : dressV194Layout.
    const cz = -l * 0.56;
    blocks.push({ x, z: cz, sx: 2.4, sy: 1.1, sz: 5.4 });
    blocks.push({ x: x - 2.9, z: cz + 2.0, sx: 1.2, sy: 2.6, sz: 0.8 });
    blocks.push({ x: x + 2.9, z: cz - 2.0, sx: 1.2, sy: 2.6, sz: 0.8 });
    blocks.push({ x: x - 2.9, z: cz - 3.4, sx: 1.6, sy: 0.6, sz: 1.6 });
    blocks.push({ x: x + 2.9, z: cz + 3.4, sx: 1.6, sy: 0.6, sz: 1.6 });
  } else if (layout === 'chandelier') {
    // Le Chandelier (v1.95, 61e disposition ; 3-08 SCORIES (27) et 5-04 LA NEF BLANCHE (43) ; LES GRANDES ORGUES est la 5-05 (44)) : trois volumes SOLIDES derrière
    // la herse, à z = cz = −0,56 l. 1) le fût central : 1,2 m de large, 2,6 m de haut, 1,2 m de long, à (x ; cz) ; 2) les deux
    // coupes basses : 2,0 × 0,9 × 2,0 m à (x − 3,4 ; cz + 1,8) et (x + 3,4 ; cz − 1,8). Deux jours de 1,8 m entre le fût et chaque
    // coupe, deux couloirs de flanc de plus de 2,7 m (salle de 10 à 12 m de large) et un passage central derrière le fût. Sas et
    // arène du gardien (z ≥ −0,34 l) libres. Liserés, halos et brume : dressV195Layout.
    const cz = -l * 0.56;
    blocks.push({ x, z: cz, sx: 1.2, sy: 2.6, sz: 1.2 });
    blocks.push({ x: x - 3.4, z: cz + 1.8, sx: 2.0, sy: 0.9, sz: 2.0 });
    blocks.push({ x: x + 3.4, z: cz - 1.8, sx: 2.0, sy: 0.9, sz: 2.0 });
  } else if (layout === 'citerne') {
    // La Citerne (v1.96, 62e disposition ; 2-02 SALLE DES COMPTES (11) et 7-02 LES PASSAGES (61)) : trois volumes SOLIDES derrière
    // la herse, à z = cz = −0,56 l. 1) la cuve centrale : 3,0 m de large, 0,8 m de haut, 3,0 m de long, à (x ; cz) ; 2) les deux
    // auges basses : 1,4 × 0,6 × 3,4 m à (x − 3,4 ; cz) et (x + 3,4 ; cz). Deux passages de 1,2 m entre la cuve et chaque auge,
    // deux couloirs de flanc d'au moins 1,6 m (salle de 10 à 12 m de large) et un passage central derrière la cuve. Sas et arène
    // du gardien (z ≥ −0,34 l) libres. Liserés d'eau et de cuivre, halos et brume : dressV196Layout.
    const cz = -l * 0.56;
    blocks.push({ x, z: cz, sx: 3.0, sy: 0.8, sz: 3.0 });
    blocks.push({ x: x - 3.4, z: cz, sx: 1.4, sy: 0.6, sz: 3.4 });
    blocks.push({ x: x + 3.4, z: cz, sx: 1.4, sy: 0.6, sz: 3.4 });
  } else if (layout === 'passerelle') {
    // La Passerelle (v1.89, 55e disposition ; 5-10 L'ŒIL DE DIEU (49) et 6-08 LA DYNAMO (57)) : une passerelle de steel posée
    // derrière la herse — deux garde-corps bas (1,0 m de haut, 0,9 m de large, longueurs min(6,0 ; 0,22 l)) à x ± 2,6 m autour
    // de z = −0,56 l, chacun tenu par deux piliers hauts (1,5 × 2,1 × 1,4 m) à ses deux extrémités, et un bloc d'ancrage au fond
    // (3,2 × 2,4 × 1,8 m, z = −0,56 l − min(6,0 ; 0,22 l)/2 − 2,6 m). Allée centrale libre de 4,3 m (x − 2,15 à x + 2,15) de
    // bout en bout, passages latéraux libres de 1,95 m entre chaque garde-corps et le mur (salle de 10 m). Le sas et l'arène du
    // gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Liserés, halos, brume et lampe : dressV189Layout.
    const cz = -l * 0.56;
    const sz = Math.min(6.0, l * 0.22);
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 2.6, z: cz, sx: 0.9, sy: 1.0, sz });
      blocks.push({ x: x + side * 2.6, z: cz + sz * 0.5 + 0.7, sx: 1.5, sy: 2.1, sz: 1.4 });
      blocks.push({ x: x + side * 2.6, z: cz - sz * 0.5 - 0.7, sx: 1.5, sy: 2.1, sz: 1.4 });
    }
    blocks.push({ x, z: cz - sz * 0.5 - 2.6, sx: 3.2, sy: 2.4, sz: 1.8 });
  } else if (layout === 'clef') {
    // La Clef (v1.87, 53e disposition ; 7-07 LE LABYRINTHE D'ÉTAIN (66) et 7-10 LA PORTE DE CUIVRE (69)) : une clef de cuivre
    // posée derrière la herse — tige centrale (1,2 m de large, 1,6 m de haut, longueur min(4,6 ; 0,16 l)) centrée à
    // z = −0,64 l, anneau au fond (quatre blocs de 1,3 m d'épaisseur, 4,2 m de côté, 2,4 m de haut, centré sur l'axe à
    // z = tige − 4,4 m) et deux dents latérales (x ± 1,6 m, 2,0 × 1,5 × 1,2 m) près de l'avant de la tige. On passe sur les
    // côtés (|x| > 2,6 m). Le sas et l'arène du gardien (z ≥ −0,34 l) restent libres (l ≥ 26). Les liserés, halos et la
    // brume sont du décor non solide (dressV187Layout).
    const cz = -l * 0.64;
    const sz = Math.min(4.6, l * 0.16);
    const zf = cz - sz * 0.5 - 0.3;
    const bz = zf - 1.45;
    blocks.push({ x, z: cz, sx: 1.2, sy: 1.6, sz });
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 2.15, z: bz, sx: 1.3, sy: 2.4, sz: 4.2 });
      blocks.push({ x: x + side * 1.6, z: cz + sz * 0.5 - 0.9, sx: 2.0, sy: 1.5, sz: 1.2 });
    }
    blocks.push({ x, z: bz - 1.45, sx: 3.0, sy: 2.4, sz: 1.3 });
    blocks.push({ x, z: zf, sx: 3.0, sy: 2.4, sz: 1.3 });
  } else if (layout === 'carrefour') {
    // Le Carrefour (v1.85, 51e disposition ; 6-05 L'HORLOGE MÈRE (54) et 7-07 LE LABYRINTHE D'ÉTAIN (66)) : quatre blocs bas
    // (1,1 m de haut) en deux rangées de deux de part et d'autre de l'allée centrale : x ± 2,9 m, sx 2,8 m → allée libre de
    // 3,0 m (x − 1,5 à x + 1,5) ; rangée avant à z = −0,52 l, rangée arrière à z = −0,78 l, sz = min(3,8 ; 0,14 l) : une allée
    // transversale libre entre les deux rangées, et au moins 2,6 m derrière le bord avant pour la herse et l'arène du gardien
    // (l ≥ 26). Les liserés, plots et halos sont du décor non solide (dressV185Layout).
    const sz = Math.min(3.8, l * 0.14);
    for (const side of [-1, 1]) {
      for (const row of [0.52, 0.78]) {
        blocks.push({ x: x + side * 2.9, z: -l * row, sx: 2.8, sy: 1.1, sz });
      }
    }
  } else if (layout === 'gradin') {
    // Le Gradin (v1.84, 50e disposition ; 2-02 SALLE DES COMPTES (11) et 4-02 LES FOSSES (31)) : deux gradins latéraux à deux
    // degrés (0,6 m puis 1,2 m de haut) le long des parois, centrés sur z = −0,52 l, laissant entre eux une allée centrale
    // libre de 3,2 m (x − 1,6 à x + 1,6). L'arène du gardien (z de −0,34 l à 0) et le sas d'entrée restent libres : le bord
    // avant des gradins est à −0,52 l + 2,3 m (2,1 m au moins derrière la herse pour l = 28). Les rambardes et les liserés
    // sont du décor non solide (dressV184Layout).
    const cz = -l * 0.52;
    const sz = Math.min(4.6, l * 0.18);
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * 4.2, z: cz, sx: 2.8, sy: 0.6, sz });
      blocks.push({ x: x + side * 2.4, z: cz, sx: 1.6, sy: 1.2, sz });
    }
  } else if (layout === 'reduit') {
    // Le Réduit (v1.81, 47e disposition ; 3-07 LE MARTEAU (26) et 7-09 LE GRAND PASSAGE (68)) : une enceinte solide en U
    // ouverte vers l'entrée — deux murs latéraux de 0,8 m d'épaisseur, 4,0 m de long et 2,4 m de haut à x ± 2,4 m (z = −0,62 l)
    // et un mur de fond de 5,6 m sur 0,8 m et 2,4 m de haut à z = −0,62 l − 2,4 — plus un banc bas de 1,4 m de côté et 0,95 m
    // de haut au centre de la cour (x ; z = −0,62 l + 0,2). Quatre blocs, tous solides (layoutBlocks). L'ouverture fait 4,0 m
    // de large et 1,3 m de passage de chaque côté du banc ; le tour extérieur de l'enceinte est libre. Le sas d'entrée (z de 0
    // à −7 m) et l'arène du gardien (z de −0,34 l à 0) restent libres : l'enceinte commence à −0,62 l + 2,0 m.
    const cz = -l * 0.62;
    for (const side of [-1, 1]) blocks.push({ x: x + side * 2.4, z: cz, sx: 0.8, sy: 2.4, sz: 4.0 });
    blocks.push({ x, z: cz - 2.4, sx: 5.6, sy: 2.4, sz: 0.8 });
    blocks.push({ x, z: cz + 0.2, sx: 1.4, sy: 0.95, sz: 1.4 });
  } else if (layout === 'belvedere') {
    // Belvédère sur pilotis (chapitres 1 et 2, v1.63) : tour de guet carrée de 2,3 m (atteignable d'un saut) à
    // gauche-sur, promenade haute de 1,1 m le long du mur droit, retour sur pilotis de 1,1 m au fond qui la
    // relie, deux degrés d'accès à la promenade (0,72 m puis 0,36 m) et deux blocs de couvert bas (0,95 m) sur
    // les flancs en avant. Sept blocs, tous solides (layoutBlocks). Le sas d'entrée (z de 0 à −7 m) et l'axe
    // central (entrée → fond) restent libres.
    const cz = -l * 0.6;
    const rx = x + (w - 2.2);
    blocks.push({ x: x - 2.9, z: cz, sx: 2.4, sy: 2.3, sz: 2.4 });
    blocks.push({ x: rx, z: -l * 0.62, sx: 2.8, sy: 1.1, sz: l * 0.36 });
    blocks.push({ x: x + (w + 0.8) / 2, z: -l * 0.82, sx: w - 2.4, sy: 1.1, sz: 2.0 });
    blocks.push({ x: rx, z: -l * 0.44 + 0.95, sx: 2.4, sy: 0.72, sz: 0.9 });
    blocks.push({ x: rx, z: -l * 0.44 + 1.85, sx: 2.4, sy: 0.36, sz: 0.9 });
    blocks.push({ x: x - 2.6, z: -l * 0.3, sx: 1.7, sy: 0.95, sz: 1.7 });
    blocks.push({ x: x + 2.6, z: -l * 0.3, sx: 1.7, sy: 0.95, sz: 1.7 });
  } else {
    // Deux galeries latérales surélevées (0,65 m) le long des murs : haute main pour le joueur.
    for (const side of [-1, 1]) {
      blocks.push({ x: x + side * (w - 1.35), z: -l * 0.38, sx: 2.7, sy: 0.65, sz: l * 0.5 });
    }
  }
  return blocks;
}

// Vrai si le point (x, z) est à moins de r mètres d'un bloc de la disposition de la salle.
export function inLayoutBlocks(blocks: LayoutBlock[], x: number, z: number, r: number): boolean {
  return blocks.some((b) => Math.abs(x - b.x) < b.sx / 2 + r && Math.abs(z - b.z) < b.sz / 2 + r);
}

// ---------------------------------------------- DANGERS DE SALLE (v1.22)
// Un danger réutilisable par chapitre : visible, télégraphié (avertissement ~0,9 s), puis actif (~1,3 s,
// la zone blesse), puis repos (~2,4 s). Les dégâts sont appliqués par game.ts à partir de hazardZones().
// En qualité BAS, les meshes lourds sont masqués (trackHeavy) et les dangers ne s'arment jamais.
// v1.62 — huitième type, 'pointes' : dalle à pointes déclenchée au passage du joueur, placée dans trois niveaux seulement
// (V162_POINTES_LEVELS) et hors du choix automatique par chapitre (HAZARD_BY_CHAPTER reste à sept types).
export type HazardKind = 'brulures' | 'broyeurs' | 'forges' | 'failles' | 'lames' | 'vapeur' | 'courant' | 'pointes';

export interface HazardZone {
  x: number;
  z: number;
  r: number;
  kind: HazardKind;
}

export interface HazardMark extends HazardZone {
  level: number;
  phase: 'warn' | 'active' | 'rest';
}

/** Un type de danger par chapitre (indices 0..6, dans l'ordre de CHAPTERS). */
export const HAZARD_BY_CHAPTER: HazardKind[] = ['brulures', 'broyeurs', 'forges', 'failles', 'lames', 'vapeur', 'courant'];
export const HAZARD_PERIOD = 4.6;
export const HAZARD_WARN = 0.9;
export const HAZARD_ACTIVE = 1.3;
const HAZARD_RADIUS: Record<HazardKind, number> = { brulures: 1.8, broyeurs: 2.0, forges: 1.9, failles: 2.2, lames: 1.7, vapeur: 2.0, courant: 2.1, pointes: 1.9 };
/** v1.62 — Dalles à pointes : télégraphe (s), actif (s), repos (s) et rayon de déclenchement au passage du joueur (m). */
export const POINTES_WARN = 1.0;
export const POINTES_ACTIVE = 0.8;
export const POINTES_REST = 1.2;
export const POINTES_TRIGGER = 2.6;
/** v1.62 — Niveaux à dalle à pointes (trois seulement) : 4 = 1-05 FONDERIE 09, 14 = 2-05 ARCHIVES FROIDES, 46 = 5-07 LE TRÔNE VIDE. */
export const V162_POINTES_LEVELS: Set<number> = new Set([4, 14, 46]);

// Nom de la disposition d'une salle pour les cartons et les info-bulles (vide pour les salles historiques du slot 0).
export function roomLayoutLabel(level: number): string {
  return level % LEVELS_PER_CHAPTER === 0 ? '' : ROOM_LAYOUT_NAMES[roomLayoutFor(level)];
}

export const LEVELS: LevelInfo[] = LEVEL_META.map((meta) => {
  const { index, chapter: ch, code, name, subtitle } = meta;
  const n = index % LEVELS_PER_CHAPTER;
  let start: THREE.Vector3;
  let objective: string;
  if (n === 0) {
    start = new THREE.Vector3(HANDCRAFTED_X[ch] ?? ch * 80, 0, HANDCRAFTED_Z[ch] ?? 14);
    objective =
      ch === 0
        ? 'TROUVE LA SORTIE. DESCENDS.'
        : HANDCRAFTED_OBJECTIVES[ch] ?? 'TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS.';
  } else {
    const p = proceduralParams(index);
    start = new THREE.Vector3(p.x, 0, 9);
    objective = p.order
      ? ch === 3
        ? 'TROUVE L’ORDRE DES SCEAUX — CHAQUE ERREUR ROMPT LA SÉQUENCE.'
        : `ACTIVE LES SCEAUX DANS L’ORDRE : ${p.order.map((i) => SEAL_NAMES[p.colors[i]!] ?? '?').join(' → ')}.`
      : 'TROUVE ET TIRE SUR LES TROIS INTERRUPTEURS.';
  }
  return { index, name, subtitle, start, yaw: 0, objective, chapter: ch, code, boss: true };
});

// Arène du boss d'un niveau : où il apparaît, le centre de la pièce et la
// zone (cercle ou rectangle) où il reste retenu pendant le combat.
export interface BossArenaInfo {
  arena: BossArena;
  spawn: THREE.Vector3;
  center: THREE.Vector3;
  groundY: number;
}

export function bossArenaForLevel(level: number): BossArenaInfo {
  if (level === 0) {
    return {
      arena: { kind: 'circle', cx: 0, cz: -124, r: 19.5 },
      spawn: new THREE.Vector3(0, -24, -128),
      center: new THREE.Vector3(0, -40, -124),
      groundY: -40,
    };
  }
  if (level === 10) {
    return {
      arena: { kind: 'rect', minX: 70.6, maxX: 89.4, minZ: -23, maxZ: -3.6 },
      spawn: new THREE.Vector3(80, 0, -15),
      center: new THREE.Vector3(80, 0, -13),
      groundY: 0,
    };
  }
  if (level === 20) {
    return {
      arena: { kind: 'rect', minX: 149.8, maxX: 170.2, minZ: -27, maxZ: -3.8 },
      spawn: new THREE.Vector3(160, 0, -15),
      center: new THREE.Vector3(160, 0, -15),
      groundY: 0,
    };
  }
  if (level === 30) {
    const ax = HANDCRAFTED_X[3]!;
    return {
      arena: { kind: 'rect', minX: ax - 10.2, maxX: ax + 10.2, minZ: -27, maxZ: -3.6 },
      spawn: new THREE.Vector3(ax, 0, -16),
      center: new THREE.Vector3(ax, 0, -15),
      groundY: 0,
    };
  }
  if (level === 40) {
    // Arène du Panthéon : nef dorée de 30 m sur 30, sous le trône.
    const ax = HANDCRAFTED_X[4]!;
    return {
      arena: { kind: 'rect', minX: ax - 15.2, maxX: ax + 15.2, minZ: -29.4, maxZ: -3.6 },
      spawn: new THREE.Vector3(ax, 0, -16),
      center: new THREE.Vector3(ax, 0, -15),
      groundY: 0,
    };
  }
  if (level === 50) {
    // Arène de la Machine-Monde : halle des rouages de 30 m sur 30, sous le cœur de la machine.
    const ax = HANDCRAFTED_X[5]!;
    return {
      arena: { kind: 'rect', minX: ax - 15.2, maxX: ax + 15.2, minZ: -29.4, maxZ: -3.6 },
      spawn: new THREE.Vector3(ax, 0, -16),
      center: new THREE.Vector3(ax, 0, -15),
      groundY: 0,
    };
  }
  const p = proceduralParams(level);
  return {
    arena: { kind: 'rect', minX: p.x - p.w + 3.6, maxX: p.x + p.w - 3.6, minZ: -p.len + 2.6, maxZ: -3.4 },
    spawn: new THREE.Vector3(p.x, 0, -p.len * 0.55),
    center: new THREE.Vector3(p.x, 0, -p.len / 2),
    groundY: 0,
  };
}

export interface LevelSpawn {
  type: EnemyType;
  x: number;
  y: number;
  z: number;
  elite?: boolean;
}

// Pools par chapitre et par palier (0..4) : les cinq nouveaux types (v1.16) entrent
// progressivement — Guêpe et Martyr dès le Prélude, Baliste et Bélier au Coffre, Tisseur à la Fournaise.
// Les deux espèces v1.18 : Bombardier au Coffre (2-08), Lameur à la Fournaise (3-05).
// Les deux espèces v1.21 : Mineur au Coffre (2-08), Bobine à la Machine-Monde (6-07).
// Les quatre espèces v1.22 : Fouisseur au Coffre (2-06), Sosie à la Fournaise (3-07), Aimant au Panthéon (5-06), Carillon à la Machine-Monde (6-08).
// Les trois espèces v1.43 (chapitres 1 à 3) : BONDISSEUR dès 1-06, LUCARNE dès 2-03, TENAILLE dès 3-04.
const CHAPTER_POOLS: EnemyType[][][] = [
  [
    ['filth', 'filth', 'stray', 'schism'],
    ['filth', 'stray', 'schism', 'schism', 'drone', 'guepe'],
    ['filth', 'schism', 'streetcleaner', 'soldier', 'drone', 'guepe', 'martyr', 'bondisseur'],
    ['filth', 'stray', 'schism', 'streetcleaner', 'soldier', 'sentry', 'drone', 'guepe', 'martyr', 'bondisseur', 'lucarne'],
    ['filth', 'schism', 'streetcleaner', 'cerberus', 'soldier', 'sentry', 'malicious', 'drone', 'guepe', 'martyr', 'ballista', 'rafale', 'souriciere', 'bouclier', 'soufflet', 'bondisseur', 'lucarne'],
  ],
  [
    ['filth', 'stray', 'schism', 'soldier', 'guepe', 'martyr'],
    ['stray', 'schism', 'streetcleaner', 'drone', 'sentry', 'guepe', 'ballista', 'lucarne'],
    ['filth', 'schism', 'soldier', 'soldier', 'sentry', 'cerberus', 'martyr', 'ballista', 'belier', 'bombardier', 'fouisseur', 'lucarne', 'bondisseur'],
    ['streetcleaner', 'cerberus', 'soldier', 'drone', 'malicious', 'sentry', 'guepe', 'belier', 'ballista', 'bombardier', 'mineur', 'fouisseur', 'lucarne', 'bondisseur'],
    ['filth', 'schism', 'streetcleaner', 'streetcleaner', 'cerberus', 'malicious', 'soldier', 'sentry', 'belier', 'bombardier', 'martyr', 'guepe', 'mineur', 'fouisseur', 'rafale', 'souriciere', 'bouclier', 'soufflet', 'lucarne', 'bondisseur'],
  ],
  [
    ['filth', 'schism', 'streetcleaner', 'soldier', 'guepe', 'tisseur'],
    ['filth', 'streetcleaner', 'soldier', 'drone', 'cerberus', 'martyr', 'ballista', 'bombardier', 'tisseur', 'lameur', 'tenaille'],
    ['streetcleaner', 'cerberus', 'soldier', 'sentry', 'malicious', 'belier', 'guepe', 'bombardier', 'tisseur', 'lameur', 'sosie', 'tenaille', 'lucarne'],
    ['cerberus', 'cerberus', 'streetcleaner', 'soldier', 'drone', 'sentry', 'malicious', 'ballista', 'belier', 'bombardier', 'martyr', 'lameur', 'sosie', 'tenaille', 'bondisseur'],
    ['cerberus', 'malicious', 'streetcleaner', 'streetcleaner', 'soldier', 'sentry', 'drone', 'schism', 'tisseur', 'belier', 'bombardier', 'lameur', 'guepe', 'sosie', 'rafale', 'souriciere', 'bouclier', 'soufflet', 'tenaille', 'bondisseur', 'lucarne'],
  ],
  // L'ABÎME (chapitre 4) : v1.44 ajoute GUETTEUR (dès 4-02), BOURRON (dès 4-03), CROCHETEUR (dès 4-04).
  [
    ['filth', 'schism', 'streetcleaner', 'soldier', 'drone', 'guepe', 'martyr', 'guetteur'],
    ['streetcleaner', 'soldier', 'sentry', 'cerberus', 'malicious', 'ballista', 'belier', 'tisseur', 'guetteur', 'bourron', 'crocheteur'],
    ['cerberus', 'streetcleaner', 'soldier', 'sentry', 'malicious', 'drone', 'guepe', 'martyr', 'tisseur', 'soudeur', 'guetteur', 'bourron', 'crocheteur'],
    ['cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'schism', 'belier', 'ballista', 'bombardier', 'martyr', 'lameur', 'soudeur', 'guetteur', 'bourron', 'crocheteur'],
    ['malicious', 'cerberus', 'soldier', 'streetcleaner', 'sentry', 'drone', 'schism', 'tisseur', 'belier', 'ballista', 'bombardier', 'lameur', 'guepe', 'rafale', 'souriciere', 'bouclier', 'soufflet', 'soudeur', 'guetteur', 'bourron', 'crocheteur'],
  ],
  // LE PANTHÉON (chapitre 5) : GUETTEUR dès le premier palier, BOURRON et CROCHETEUR ensuite.
  [
    ['streetcleaner', 'soldier', 'sentry', 'cerberus', 'malicious', 'drone', 'guepe', 'martyr', 'soudeur', 'guetteur'],
    ['cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'drone', 'ballista', 'belier', 'tisseur', 'soudeur', 'guetteur', 'bourron', 'crocheteur'],
    ['cerberus', 'malicious', 'cerberus', 'soldier', 'sentry', 'drone', 'schism', 'guepe', 'martyr', 'tisseur', 'lameur', 'aimant', 'ricocheur', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
    ['malicious', 'cerberus', 'malicious', 'soldier', 'streetcleaner', 'sentry', 'drone', 'belier', 'ballista', 'bombardier', 'tisseur', 'lameur', 'aimant', 'harpon', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
    ['malicious', 'cerberus', 'cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'drone', 'schism', 'tisseur', 'belier', 'ballista', 'bombardier', 'lameur', 'guepe', 'aimant', 'pendu', 'ricocheur', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
  ],
  [
    ['bombardier', 'soldier', 'sentry', 'cerberus', 'malicious', 'guepe', 'martyr', 'tisseur', 'soudeur', 'guetteur'],
    ['cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'drone', 'ballista', 'belier', 'tisseur', 'bombardier', 'ricocheur', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
    ['cerberus', 'malicious', 'cerberus', 'soldier', 'sentry', 'drone', 'schism', 'guepe', 'martyr', 'tisseur', 'lameur', 'bombardier', 'harpon', 'pendu', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
    ['malicious', 'cerberus', 'malicious', 'soldier', 'streetcleaner', 'sentry', 'drone', 'belier', 'ballista', 'bombardier', 'tisseur', 'lameur', 'carillon', 'pavios', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
    ['malicious', 'cerberus', 'cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'drone', 'schism', 'tisseur', 'belier', 'ballista', 'bombardier', 'lameur', 'guepe', 'carillon', 'pavios', 'harpon', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
  ],
  // LA MACHINE-MONDE (chapitre 6) : v1.27 ajoute GÉMEAU et OUVREUR (dès 6-02/6-03), ÉPINE (dès 6-05), NOCTURNE (dès 6-07).
  [
    ['bombardier', 'soldier', 'sentry', 'cerberus', 'fouisseur', 'tisseur', 'fondeur', 'ricocheur', 'gemeau', 'ouvreur', 'soudeur', 'marteleur'],
    ['cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'drone', 'ballista', 'belier', 'lameur', 'fondeur', 'sosie', 'harpon', 'ouvreur', 'epine', 'soudeur', 'marteleur'],
    ['cerberus', 'malicious', 'cerberus', 'soldier', 'sentry', 'drone', 'schism', 'guepe', 'martyr', 'tisseur', 'lameur', 'fondeur', 'sosie', 'pendu', 'pavios', 'gemeau', 'nocturne', 'soudeur', 'marteleur'],
    ['malicious', 'cerberus', 'malicious', 'soldier', 'streetcleaner', 'sentry', 'drone', 'belier', 'ballista', 'bombardier', 'tisseur', 'lameur', 'carillon', 'fondeur', 'aimant', 'pavios', 'ricocheur', 'ouvreur', 'epine', 'gemeau', 'soudeur', 'marteleur'],
    ['malicious', 'cerberus', 'cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'drone', 'schism', 'tisseur', 'belier', 'ballista', 'bombardier', 'lameur', 'guepe', 'carillon', 'fondeur', 'aimant', 'bobine', 'harpon', 'pendu', 'pavios', 'gemeau', 'ouvreur', 'epine', 'nocturne', 'soudeur', 'marteleur'],
  ],
  // LA PORTE DE CUIVRE (chapitre 7) : les quatre espèces v1.27 dans tous les paliers.
  [
    ['bombardier', 'soldier', 'sentry', 'cerberus', 'fouisseur', 'tisseur', 'fondeur', 'ricocheur', 'gemeau', 'ouvreur', 'soudeur', 'marteleur', 'guetteur'],
    ['cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'drone', 'ballista', 'belier', 'lameur', 'fondeur', 'sosie', 'harpon', 'epine', 'nocturne', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
    ['cerberus', 'malicious', 'cerberus', 'soldier', 'sentry', 'drone', 'schism', 'guepe', 'martyr', 'tisseur', 'lameur', 'fondeur', 'sosie', 'pendu', 'pavios', 'ouvreur', 'epine', 'nocturne', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
    ['malicious', 'cerberus', 'malicious', 'soldier', 'streetcleaner', 'sentry', 'drone', 'belier', 'ballista', 'bombardier', 'tisseur', 'lameur', 'carillon', 'fondeur', 'aimant', 'pavios', 'ricocheur', 'gemeau', 'nocturne', 'epine', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
    ['malicious', 'cerberus', 'cerberus', 'malicious', 'soldier', 'sentry', 'streetcleaner', 'drone', 'schism', 'tisseur', 'belier', 'ballista', 'bombardier', 'lameur', 'guepe', 'carillon', 'fondeur', 'aimant', 'bobine', 'harpon', 'pendu', 'pavios', 'gemeau', 'ouvreur', 'epine', 'nocturne', 'soudeur', 'marteleur', 'guetteur', 'bourron', 'crocheteur'],
  ],
];

// v1.46 — les quatre nouvelles espèces (RIVETEUR, PORTE-SCEAU, BASCULEUR, CLAIRON) entrent dans les
// pools des chapitres 5, 6 et 7 (tous les paliers, mêmes effectifs).
for (const ch of [4, 5, 6]) {
  for (const stage of CHAPTER_POOLS[ch] ?? []) {
    stage.push('riveteur', 'portesceau', 'basculeur', 'clairon');
  }
}

// v1.46 — placement en dur : chacune des quatre espèces est posée dans 4 niveaux précis
// (au centre de la salle, à 5,5 m de l'entrée : hors herse et hors blocs).
const V146_FORCED: Record<number, EnemyType> = {
  41: 'riveteur', 45: 'riveteur', 54: 'riveteur', 64: 'riveteur',
  42: 'portesceau', 47: 'portesceau', 53: 'portesceau', 56: 'portesceau',
  43: 'basculeur', 48: 'basculeur', 51: 'basculeur', 61: 'basculeur',
  44: 'clairon', 49: 'clairon', 52: 'clairon', 62: 'clairon',
};

// v1.47 — les quatre nouvelles espèces (REPIQUEUR, LA SOUFFLERIE, LE CLOU, LE TISSERAND) entrent dans
// les pools des chapitres 1 à 4 à partir du deuxième palier (paliers 2 à 5 : dès le 2e niveau du chapitre).
const V147_POOL_CHAPTER: [number, EnemyType][] = [[0, 'repiqueur'], [1, 'soufflerie'], [2, 'clou'], [3, 'tisserand']];
for (const [ch, type] of V147_POOL_CHAPTER) {
  for (let stage = 1; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.47 — placement en dur : chacune des quatre espèces est posée dans 4 niveaux précis de son chapitre
// (mêmes emplacements que la v1.46 : un emplacement de la salle, même effectif, à 5,5 m de l'entrée).
const V147_FORCED: Record<number, EnemyType> = {
  1: 'repiqueur', 2: 'repiqueur', 3: 'repiqueur', 5: 'repiqueur',
  11: 'soufflerie', 12: 'soufflerie', 13: 'soufflerie', 15: 'soufflerie',
  21: 'clou', 22: 'clou', 23: 'clou', 25: 'clou',
  31: 'tisserand', 32: 'tisserand', 33: 'tisserand', 35: 'tisserand',
};

// v1.48 — les quatre nouvelles espèces (LA PRIEURE, LE VOLANT, LE SCELLEUR, LA COULÉE) entrent dans
// les pools des chapitres 5 à 7 ; LA COULÉE est répartie sur les trois chapitres, à partir du 2e palier.
const V148_POOL_CHAPTER: [number, EnemyType, number][] = [
  [4, 'prieure', 1], [5, 'volant', 1], [6, 'sceleur', 1],
  [4, 'coulee', 2], [5, 'coulee', 2], [6, 'coulee', 2],
];
for (const [ch, type, first] of V148_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.48 — placement en dur : quatre niveaux précis par espèce, hors niveaux à gardien de salle
// (5-05, 5-09, 6-03, 6-07, 6-09, 7-03, 7-06) et hors niveaux de fin de chapitre (5-10, 6-10, 7-10).
// Chaque niveau porte un SECOND emplacement imposé (même effectif : un emplacement existant change de type),
// pour ne jamais effacer les placements v1.46 et v1.47.
const V148_FORCED: Record<number, EnemyType> = {
  41: 'prieure', 42: 'prieure', 45: 'prieure', 46: 'prieure',      // 5-02, 5-03, 5-06, 5-07
  51: 'volant', 53: 'volant', 54: 'volant', 57: 'volant',           // 6-02, 6-04, 6-05, 6-08
  61: 'sceleur', 63: 'sceleur', 66: 'sceleur', 67: 'sceleur',       // 7-02, 7-04, 7-07, 7-08
  43: 'coulee', 55: 'coulee', 60: 'coulee', 68: 'coulee',           // 5-04, 6-06, 7-01, 7-09
};

// v1.51 — les quatre nouvelles espèces (LE RÉPÉTEUR, LE PERFORATEUR, L'ACCUMULATEUR, LE GRAVEUR) entrent dans
// les pools de leur chapitre (4 à 7) à partir du 2e palier (stage 1), comme les espèces v1.48.
const V151_POOL_CHAPTER: [number, EnemyType, number][] = [
  [3, 'repeteur', 1], [4, 'perforateur', 1], [5, 'accumulateur', 1], [6, 'graveur', 1],
];
for (const [ch, type, first] of V151_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.51 — placement en dur : quatre niveaux précis par espèce, dans son chapitre, hors niveaux à gardien de salle
// (4-05, 4-08, 5-05, 5-09, 6-03, 6-07, 6-09, 7-03, 7-06) et hors niveaux de fin de chapitre (4-10, 5-10, 6-10, 7-10).
// La 6-06 (55), salle de trame, reste sans espèce v1.51 imposée. Chaque niveau porte un emplacement imposé de plus
// (même effectif : un emplacement existant change de type), sans effacer les placements v1.46, v1.47 et v1.48.
const V151_FORCED: Record<number, EnemyType> = {
  31: 'repeteur', 33: 'repeteur', 36: 'repeteur', 38: 'repeteur',       // 4-02, 4-04, 4-07, 4-09
  41: 'perforateur', 43: 'perforateur', 45: 'perforateur', 47: 'perforateur', // 5-02, 5-04, 5-06, 5-08
  51: 'accumulateur', 53: 'accumulateur', 54: 'accumulateur', 57: 'accumulateur', // 6-02, 6-04, 6-05, 6-08
  63: 'graveur', 64: 'graveur', 66: 'graveur', 68: 'graveur',           // 7-04, 7-05, 7-07, 7-09
};

// v1.51 — les pools des chapitres 4 à 7 reçoivent aussi l'espèce neuve de leur chapitre (voir V151_POOL_CHAPTER).

// v1.53 — les deux nouvelles espèces (LE BALAYEUR en LA MACHINE-MONDE, LA CLOISON en LA PORTE DE CUIVRE) entrent dans
// le pool de leur chapitre à partir du 2e palier (stage 1), comme les espèces v1.48 et v1.51.
const V153_POOL_CHAPTER: [number, EnemyType, number][] = [
  [5, 'balayeur', 1], [6, 'cloison', 1],
];
for (const [ch, type, first] of V153_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.53 — placement en dur : quatre niveaux précis par espèce, dans son chapitre, hors niveaux à gardien de salle
// (6-03, 6-07, 6-09, 7-03, 7-06) et hors niveaux de fin de chapitre (6-10, 7-10). La 6-06 (55), salle de trame, reste
// sans espèce v1.53 imposée. Chaque niveau porte un QUATRIÈME emplacement imposé (même effectif : un emplacement
// existant change de type), sans effacer les placements v1.46 à v1.51.
const V153_FORCED: Record<number, EnemyType> = {
  51: 'balayeur', 53: 'balayeur', 54: 'balayeur', 57: 'balayeur',      // 6-02, 6-04, 6-05, 6-08
  61: 'cloison', 63: 'cloison', 66: 'cloison', 67: 'cloison',           // 7-02, 7-04, 7-07, 7-08
};

// v1.54 — les deux nouvelles espèces (LE MIROIR en LE COFFRE, LA LOUPE en LA FOURNAISE) entrent dans le pool de
// leur chapitre à partir du 2e palier (stage 1), comme les espèces v1.47.
const V154_POOL_CHAPTER: [number, EnemyType, number][] = [
  [1, 'miroir', 1], [2, 'loupe', 1],
];
for (const [ch, type, first] of V154_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.54 — placement en dur : quatre niveaux précis par espèce, dans son chapitre, hors niveaux à gardien de salle
// (2-07, 2-09, 3-06, 3-09) et hors niveaux de fin de chapitre (2-10, 3-10). Chaque niveau porte un CINQUIÈME emplacement
// imposé (même effectif : un emplacement existant change de type), à (p.x + 2,5 ; −5,5), sans effacer les placements
// v1.46 à v1.53.
const V154_FORCED: Record<number, EnemyType> = {
  12: 'miroir', 13: 'miroir', 14: 'miroir', 17: 'miroir',      // 2-03, 2-04, 2-05, 2-08
  21: 'loupe', 23: 'loupe', 24: 'loupe', 27: 'loupe',          // 3-02, 3-04, 3-05, 3-08
};

// v1.55 — les deux nouvelles espèces (LE PESE-OR en LE PANTHÉON, LA SOUPAPE en LA MACHINE-MONDE) entrent dans le
// pool de leur chapitre à partir du 2e palier (stage 1), comme les espèces v1.47 à v1.54.
const V155_POOL_CHAPTER: [number, EnemyType, number][] = [
  [4, 'peseor', 1], [5, 'soupape', 1],
];
for (const [ch, type, first] of V155_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.55 — placement en dur : quatre niveaux précis par espèce, dans son chapitre, hors niveaux à gardien de salle
// (5-05, 5-09, 6-03, 6-07, 6-09) et hors niveaux de fin de chapitre (5-10, 6-10). La 6-06 (55), salle de trame,
// reste sans espèce v1.55 imposée. Chaque niveau porte un SIXIÈME emplacement imposé (même effectif : un emplacement
// existant change de type), à (p.x − 2,5 ; −5,5), sans effacer les placements v1.46 à v1.54.
const V155_FORCED: Record<number, EnemyType> = {
  42: 'peseor', 43: 'peseor', 45: 'peseor', 47: 'peseor',      // 5-03, 5-04, 5-06, 5-08
  51: 'soupape', 53: 'soupape', 54: 'soupape', 57: 'soupape',  // 6-02, 6-04, 6-05, 6-08
};

// v1.58 — les deux nouvelles espèces (LE SUINTEMENT en L'ABÎME, L'ENRAYEUR en LA PORTE DE CUIVRE) entrent dans
// le pool de leur chapitre à partir du 2e palier (stage 1), comme les espèces v1.47 à v1.55.
const V158_POOL_CHAPTER: [number, EnemyType, number][] = [
  [3, 'suintement', 1], [6, 'enrayeur', 1],
];
for (const [ch, type, first] of V158_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.58 — placement en dur : quatre niveaux précis par espèce, dans son chapitre, hors niveaux à gardien de salle
// (4-04, 4-05, 4-08, 7-03, 7-06) et hors niveaux de fin de chapitre (4-10, 7-10). La 6-06 (55), salle de trame,
// reste sans espèce v1.58 imposée. Chaque niveau porte un SEPTIÈME emplacement imposé (même effectif : un emplacement
// existant change de type), à (p.x + 4,0 ; −5,5), sans effacer les placements v1.46 à v1.55.
const V158_FORCED: Record<number, EnemyType> = {
  31: 'suintement', 32: 'suintement', 35: 'suintement', 38: 'suintement',   // 4-02, 4-03, 4-06, 4-09
  61: 'enrayeur', 64: 'enrayeur', 67: 'enrayeur', 68: 'enrayeur',            // 7-02, 7-05, 7-08, 7-09
};

// v1.59 — les deux nouvelles espèces (LE BOUTOIR en LA FOURNAISE, LA RONDE en LA MACHINE-MONDE) entrent dans
// le pool de leur chapitre à partir du 2e palier (stage 1), comme les espèces v1.47 à v1.58.
const V159_POOL_CHAPTER: [number, EnemyType, number][] = [
  [2, 'boutoir', 1], [5, 'ronde', 1],
];
for (const [ch, type, first] of V159_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.59 — placement en dur : quatre niveaux précis par espèce, dans son chapitre, hors niveaux à gardien de salle
// (3-06, 3-09, 6-03, 6-07, 6-09) et hors niveaux de fin de chapitre (3-10, 6-10). La 6-06 (55), salle de trame,
// reste sans espèce v1.59 imposée. Chaque niveau porte un HUITIÈME emplacement imposé (même effectif : un emplacement
// existant change de type), à (p.x − 4,0 ; −5,5), sans effacer les placements v1.46 à v1.58.
const V159_FORCED: Record<number, EnemyType> = {
  22: 'boutoir', 24: 'boutoir', 26: 'boutoir', 27: 'boutoir',   // 3-03, 3-05, 3-07, 3-08
  51: 'ronde', 53: 'ronde', 54: 'ronde', 57: 'ronde',           // 6-02, 6-04, 6-05, 6-08
};

// v1.60 — les deux nouvelles espèces (LE MORTIER en L'ABÎME, LE CHANTRE en LE PANTHÉON) entrent dans le pool de
// leur chapitre à partir du 2e palier (stage 1), comme les espèces v1.47 à v1.59.
const V160_POOL_CHAPTER: [number, EnemyType, number][] = [
  [3, 'mortier', 1], [4, 'chantre', 1],
];
for (const [ch, type, first] of V160_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.60 — placement en dur : quatre niveaux précis par espèce, dans son chapitre, hors niveaux à gardien de salle
// (4-04, 4-05, 4-08, 5-05, 5-09) et hors niveaux de fin de chapitre (4-10, 5-10). La 6-06 (55), salle de trame,
// reste sans espèce v1.60 imposée. Chaque niveau porte un NEUVIÈME emplacement imposé (même effectif : un emplacement
// existant change de type), à (p.x + 5,5 ; −5,5), sans effacer les placements v1.46 à v1.59.
const V160_FORCED: Record<number, EnemyType> = {
  31: 'mortier', 32: 'mortier', 35: 'mortier', 38: 'mortier',   // 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-06 SANS FOND, 4-09 LA DERNIÈRE PORTE
  41: 'chantre', 43: 'chantre', 46: 'chantre', 47: 'chantre',   // 5-02 LES COLONNES, 5-04 LA NEF BLANCHE, 5-07 LE TRÔNE VIDE, 5-08 LES MARCHES D’OR
};

// v1.61 — les deux nouvelles espèces (LE RODEUR en LE COFFRE, LE PHARE en LA PORTE DE CUIVRE) entrent dans le pool de
// leur chapitre à partir du 2e palier (stage 1), comme les espèces v1.47 à v1.60.
const V161_POOL_CHAPTER: [number, EnemyType, number][] = [
  [1, 'rodeur', 1], [6, 'phare', 1],
];
for (const [ch, type, first] of V161_POOL_CHAPTER) {
  for (let stage = first; stage < 5; stage++) {
    const p = CHAPTER_POOLS[ch]?.[stage];
    if (p && !p.includes(type)) p.push(type);
  }
}

// v1.61 — placement en dur : quatre niveaux précis par espèce, dans son chapitre, hors niveaux à gardien de salle
// (2-07, 2-09, 7-03, 7-06) et hors niveaux de fin de chapitre (2-10, 7-10). La 6-06 (55), salle de trame,
// reste sans espèce v1.61 imposée. Chaque niveau porte un DIXIÈME emplacement imposé (même effectif : un emplacement
// existant change de type), à (p.x − 5,5 ; −5,5), sans effacer les placements v1.46 à v1.60.
const V161_FORCED: Record<number, EnemyType> = {
  11: 'rodeur', 13: 'rodeur', 14: 'rodeur', 15: 'rodeur',   // 2-02 SALLE DES COMPTES, 2-04 LE GRAND LIVRE, 2-05 ARCHIVES FROIDES, 2-06 LE PÉAGE
  61: 'phare', 63: 'phare', 66: 'phare', 68: 'phare',       // 7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-07 LA FORGE DES PORTES, 7-09 LE GRAND PASSAGE
};

// v1.63 — placement en dur : quatre niveaux précis par espèce (chapitres différents), hors niveaux à gardien de
// salle et hors niveaux de fin de chapitre. La 6-06 (55), salle de trame, reste sans espèce v1.63 imposée.
// Chaque niveau porte un emplacement imposé de plus (même effectif : un emplacement existant change de type),
// à (p.x + 7,0 ; −5,5) pour LE PIVOT et à (p.x − 7,0 ; −5,5) pour L'ENTRAVE, sans effacer les placements
// v1.46 à v1.62 (tous à |dx| ≤ 5,5).
const V163_FORCED_PIVOT: Record<number, EnemyType> = {
  12: 'pivot', 22: 'pivot', 32: 'pivot', 64: 'pivot',       // 2-03 COFFRE-FORT 02, 3-03 LE CREUSET, 4-03 LE LAC NOIR, 7-05 LA SALLE DES SERRURES
};
const V163_FORCED_ENTRAVE: Record<number, EnemyType> = {
  7: 'entrave', 15: 'entrave', 26: 'entrave', 46: 'entrave', // 1-08 LE VENTRE, 2-06 LE PÉAGE, 3-07 LE MARTEAU, 5-07 LE TRÔNE VIDE
};

// v1.64 — placement en dur : quatre niveaux précis par espèce (chapitres différents), hors niveaux à gardien de
// salle et hors niveaux de fin de chapitre. La 6-06 (55), salle de trame, reste sans espèce v1.64 imposée.
// Chaque niveau porte un emplacement imposé de plus (même effectif : un emplacement existant change de type),
// à (p.x + 7,0 ; −5,5) pour L'ÉCHO et à (p.x − 7,0 ; −5,5) pour L'ÉCUEIL, sans effacer les placements
// v1.46 à v1.63 (tous à |dx| ≤ 7,0).
const V164_FORCED_ECHO: Record<number, EnemyType> = {
  14: 'echo', 27: 'echo', 38: 'echo', 57: 'echo',         // 2-05 ARCHIVES FROIDES, 3-08 SCORIES, 4-09 LA DERNIÈRE PORTE, 6-08 LA DYNAMO
};
const V164_FORCED_ECUEIL: Record<number, EnemyType> = {
  4: 'ecueil', 21: 'ecueil', 42: 'ecueil', 61: 'ecueil',  // 1-05 LE DÉTROIT, 3-02 LES BRAISES, 5-03 LE CHŒUR DE MARBRE, 7-02 LES PASSAGES
};

  // v1.93 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (5, 6 ou 7), hors salles historiques (slot 0) et,
  // pour L'AMORCE, hors 6-06 LA CARILLON (55, salle de trame). LA NASSE en 5-04 LA NEF BLANCHE (43), 5-06 LA COURONNE (45),
  // 5-08 LES MARCHES D'OR (47) et 5-10 L'ŒIL DE DIEU (49) ; L'AMORCE en 6-04 LE CONVOYEUR CÉLESTE (53), 6-05 L'HORLOGE MÈRE (54),
  // 6-08 LA DYNAMO (57) et 6-10 LE CŒUR DE LA MACHINE (59) ; LE CONTRETEMPS en 7-03 LA FONTE DES CLOCHES (62), 7-05 LA SALLE DES
  // SERRURES (64), 7-07 LE LABYRINTHE D'ÉTAIN (66) et 7-08 LA FORGE DES PORTES (67).
  const V193_FORCED_NASSE: Record<number, EnemyType> = {
    43: 'nasse', 45: 'nasse', 47: 'nasse', 49: 'nasse',    // 5-04, 5-06, 5-08, 5-10
  };
  const V193_FORCED_AMORCE: Record<number, EnemyType> = {
    53: 'amorce', 54: 'amorce', 57: 'amorce', 59: 'amorce',    // 6-04, 6-05, 6-08, 6-10
  };
  const V193_FORCED_CONTRETEMPS: Record<number, EnemyType> = {
    62: 'contretemps', 64: 'contretemps', 66: 'contretemps', 67: 'contretemps',    // 7-03, 7-05, 7-07, 7-08
  };

  // v1.94 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (1, 3 ou 7), hors salles historiques (slot 0).
  // LA VIGIE en 1-02 LES CENDRES (1), 1-05 LE DÉTROIT (4), 1-07 LES FOURCHES (6) et 1-08 LE VENTRE (7) ; LA CENDRE en 3-02 LES BRAISES (21),
  // 3-03 LE CREUSET (22), 3-07 LE MARTEAU (26) et 3-10 CŒUR DU FOUR (29) ; LE GUET-APENS en 7-02 LES PASSAGES (61), 7-04 LE PONT DE LAMES (63),
  // 7-09 LE GRAND PASSAGE (68) et 7-10 LA PORTE DE CUIVRE (69).
  const V194_FORCED_VIGIE: Record<number, EnemyType> = {
    1: 'vigie', 4: 'vigie', 6: 'vigie', 7: 'vigie',    // 1-02, 1-05, 1-07, 1-08
  };
  const V194_FORCED_CENDRE: Record<number, EnemyType> = {
    21: 'cendre', 22: 'cendre', 26: 'cendre', 29: 'cendre',    // 3-02, 3-03, 3-07, 3-10
  };
  const V194_FORCED_GUETAPENS: Record<number, EnemyType> = {
    61: 'guetapens', 63: 'guetapens', 68: 'guetapens', 69: 'guetapens',    // 7-02, 7-04, 7-09, 7-10
  };

  // v1.95 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (2, 4 ou 5), hors salles historiques (slot 0).
  // LE COFFRE en 2-02 SALLE DES COMPTES (11), 2-05 ARCHIVES FROIDES (14), 2-06 LE PÉAGE (15) et 2-10 LE BUTIN (19) ; LE GLAS en
  // 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-09 LA DERNIÈRE PORTE (38) et 4-10 LE CŒUR DE L'ABÎME (39) ; LE PANTHÉON en
  // 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42), 5-07 LE TRÔNE VIDE (46) et 5-10 L'ŒIL DE DIEU (49).
  const V195_FORCED_COFFRE: Record<number, EnemyType> = {
    11: 'coffre', 14: 'coffre', 15: 'coffre', 19: 'coffre',    // 2-02, 2-05, 2-06, 2-10
  };
  const V195_FORCED_GLAS: Record<number, EnemyType> = {
    31: 'glas', 32: 'glas', 38: 'glas', 39: 'glas',    // 4-02, 4-03, 4-09, 4-10
  };
  const V195_FORCED_PANTHEON: Record<number, EnemyType> = {
    41: 'pantheon', 42: 'pantheon', 46: 'pantheon', 49: 'pantheon',    // 5-02, 5-03, 5-07, 5-10
  };

  // v1.96 — placement en dur : quatre niveaux précis par espèce, dans son chapitre. Salles de trame (6-06) et salles de gardien
  // évitées partout où c'était possible : LA PERSIENNE en 1-02 LES CENDRES, 1-05 LE DÉTROIT, 1-07 LES FOURCHES et 1-08 LE VENTRE
  // (quatre salles sans gardien) ; LA MONTÉE en 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE et 5-10 L'ŒIL
  // DE DIEU (quatre salles sans gardien) ; LE SIFFLET en 6-02 LES GRANDS ROUAGES, 6-03 LA CHAUDIÈRE, 6-05 L'HORLOGE MÈRE et
  // 6-08 LA DYNAMO — la 6-05 est la seule salle sans gardien du chapitre 6 hors 6-01 (zone historique) et 6-06 (salle de trame),
  // les trois autres salles étant donc des salles à gardien.
  const V196_FORCED_PERSIENNE: Record<number, EnemyType> = {
    1: 'persienne', 4: 'persienne', 6: 'persienne', 7: 'persienne',    // 1-02, 1-05, 1-07, 1-08
  };
  const V196_FORCED_MONTEE: Record<number, EnemyType> = {
    41: 'montee', 42: 'montee', 46: 'montee', 49: 'montee',    // 5-02, 5-03, 5-07, 5-10
  };
  const V196_FORCED_SIFFLET: Record<number, EnemyType> = {
    51: 'sifflet', 52: 'sifflet', 54: 'sifflet', 57: 'sifflet',    // 6-02, 6-03, 6-05, 6-08
  };

// Liste d'ennemis d'une zone générée (les zones historiques ont leurs vagues dédiées).
// v1.65 — placement en dur : quatre niveaux précis par espèce (chapitres différents, hors chapitres 4 et 7),
// hors niveaux à gardien de salle et hors niveaux de fin de chapitre. La 6-06 (55), salle de trame, reste sans
// espèce v1.65 imposée. Chaque niveau porte un emplacement imposé de plus (même effectif : un emplacement existant
// change de type), à (p.x + 8,2 ; −5,5) pour LE PISTEUR et à (p.x − 8,2 ; −5,5) pour L'ÉVENTAIL, sans effacer les
// placements v1.46 à v1.64 (tous à |dx| ≤ 7,0).
const V165_FORCED_PISTEUR: Record<number, EnemyType> = {
  1: 'pisteur', 13: 'pisteur', 24: 'pisteur', 43: 'pisteur',      // 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 5-04 LA NEF BLANCHE
};
const V165_FORCED_EVENTAIL: Record<number, EnemyType> = {
  2: 'eventail', 15: 'eventail', 26: 'eventail', 53: 'eventail',  // 1-03 LE CONVOYEUR, 2-06 LE PÉAGE, 3-07 LE MARTEAU, 6-04 LE CONVOYEUR CÉLESTE
};

// v1.66 — placement en dur : quatre niveaux précis par espèce (chapitres différents, hors chapitres 4 et 7),
// hors niveaux à gardien de salle et hors niveaux de fin de chapitre. La 6-06 (55), salle de trame, reste sans
// espèce v1.66 imposée. Chaque niveau porte un emplacement imposé de plus (même effectif : un emplacement existant
// change de type), à (p.x + 8,8 ; −5,5) pour L'AURÉOLE et à (p.x − 8,8 ; −5,5) pour LE DEVIN, sans effacer les
// placements v1.46 à v1.65 (tous à |dx| ≤ 8,4).
const V166_FORCED_AUREOLE: Record<number, EnemyType> = {
  3: 'aureole', 17: 'aureole', 21: 'aureole', 51: 'aureole',      // 1-04 SALLE DES PISTONS, 2-08 LA CHAMBRE FORTE, 3-02 LES BRAISES, 6-02 LES GRANDS ROUAGES
};
const V166_FORCED_DEVIN: Record<number, EnemyType> = {
  6: 'devin', 11: 'devin', 27: 'devin', 45: 'devin',              // 1-07 LES FOURCHES, 2-02 SALLE DES COMPTES, 3-08 SCORIES, 5-06 LA COURONNE
};

// v1.67 — placement en dur : quatre niveaux précis par espèce (chapitres différents, hors chapitres 4 et 7),
// hors niveaux à gardien de salle et hors niveaux de fin de chapitre. La 6-06 (55), salle de trame, reste sans
// espèce v1.67 imposée. Chaque niveau porte un emplacement imposé de plus (même effectif : un emplacement existant
// change de type), à (p.x + 8,9 ; −5,5) pour LE PROJECTEUR et à (p.x − 8,9 ; −5,5) pour LE VITRAIL, sans effacer
// les placements v1.46 à v1.66 (tous à |dx| ≤ 9,0 ; le filtre de prise du nouvel emplacement teste |dx| ≤ 9,1).
// 8,9 laisse 0,8 m entre le centre de l'ennemi et la face intérieure du mur latéral (à 9,7 m de l'axe en 1-03 et
// 2-03) : un rayon de 0,62 m ne touche pas le mur.
const V167_FORCED_PROJECTEUR: Record<number, EnemyType> = {
  2: 'projecteur', 14: 'projecteur', 22: 'projecteur', 46: 'projecteur',  // 1-03 LE CONVOYEUR, 2-05 ARCHIVES FROIDES, 3-03 LE CREUSET, 5-07 LE TRÔNE VIDE
};
const V167_FORCED_VITRAIL: Record<number, EnemyType> = {
  7: 'vitrail', 12: 'vitrail', 26: 'vitrail', 57: 'vitrail',             // 1-08 LE VENTRE, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU, 6-08 LA DYNAMO
};

// v1.68 — placement en dur : quatre niveaux précis par espèce (chapitres différents, hors chapitres 4 et 7 pour
// LE BÛCHER, hors chapitres 4, 6 et 7 pour LE DÉDOUBLÉ), hors niveaux à gardien de salle et hors niveaux de fin de
// chapitre. La 6-06 (55), salle de trame, reste sans espèce v1.68 imposée. Chaque niveau porte un emplacement imposé
// de plus (même effectif : un emplacement existant change de type), à (p.x + 9,0 ; −5,5) pour LE BÛCHER et à
// (p.x − 9,0 ; −5,5) pour LE DÉDOUBLÉ, sans effacer les placements v1.46 à v1.67 (tous à |dx| ≤ 9,0 ; le filtre de
// prise du nouvel emplacement teste |dx| ≤ 9,1).
const V168_FORCED_BUCHER: Record<number, EnemyType> = {
  4: 'bucher', 13: 'bucher', 24: 'bucher', 51: 'bucher',     // 1-05 LE DÉTROIT, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 6-02 LES GRANDS ROUAGES
};
const V168_FORCED_DEDOUBLE: Record<number, EnemyType> = {
  1: 'dedouble', 12: 'dedouble', 26: 'dedouble', 41: 'dedouble', // 1-02 LES CENDRES, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU, 5-02 LES COLONNES
};

// v1.69 — placement en dur : quatre niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle
// et hors niveaux de fin de chapitre. La 6-06 (55), salle de trame, reste sans espèce v1.69 imposée. Chaque niveau
// porte un emplacement imposé de plus (même effectif : un emplacement existant change de type), à (p.x + 0,9 ; −8,5)
// pour LA TRAPPE et à (p.x − 0,9 ; −8,5) pour LE TOURNIQUET : un autre z que −5,5 (les vingt emplacements à −5,5 sont
// déjà pris), hors sas d'entrée (z de 0 à −7 m) et hors des blocs des huit salles (vérifié par shots/v169-spawns.mjs).
const V169_FORCED_TRAPPE: Record<number, EnemyType> = {
  14: 'trappe', 31: 'trappe', 43: 'trappe', 63: 'trappe',   // 2-05 ARCHIVES FROIDES, 4-02 LES FOSSES, 5-04 LA NEF BLANCHE, 7-04 LE PONT DE LAMES
};
const V169_FORCED_TOURNIQUET: Record<number, EnemyType> = {
  3: 'tourniquet', 22: 'tourniquet', 35: 'tourniquet', 53: 'tourniquet', // 1-04 SALLE DES PISTONS, 3-03 LE CREUSET, 4-06 SANS FOND, 6-04 LE CONVOYEUR CÉLESTE
};

// v1.70 — placement en dur : quatre niveaux précis (chapitres différents : LE COFFRE, LA FOURNAISE, LA MACHINE-MONDE et LA
// PORTE DE CUIVRE, donc un dans le chapitre du gardien L'ÉQUERRE, 6-02), hors niveaux à gardien de salle et hors niveaux de
// fin de chapitre. La 6-06 (55), salle de trame, reste sans espèce v1.70 imposée. Chaque niveau porte un emplacement imposé
// de plus (même effectif : un emplacement existant change de type), à (p.x + 2,7 ; −8,5) pour LA GLU : le même z que la
// v1.69, à côté de LA TRAPPE (+0,9) et de LE TOURNIQUET (−0,9), hors sas d'entrée (z de 0 à −7 m), hors des blocs des
// salles et à 1,02 m au moins de la herse (vérifié par shots/v170-spawns.mjs).
const V170_FORCED_GLU: Record<number, EnemyType> = {
  15: 'glu', 24: 'glu', 57: 'glu', 64: 'glu',   // 2-06 LE PÉAGE, 3-05 LA COULÉE, 6-08 LA DYNAMO, 7-05 LA SALLE DES SERRURES
};

// v1.72 — placement en dur : trois niveaux précis par espèce, tous dans les chapitres 5 à 7 (LE PANTHÉON, LA
// MACHINE-MONDE, LA PORTE DE CUIVRE), hors niveaux à gardien de salle, hors niveaux de fin de chapitre et hors 6-06
// (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même effectif : un emplacement existant
// change de type), à (p.x + 4,5 ; −8,5) pour LE VERGLAS et à (p.x − 4,5 ; −8,5) pour LA VOÛTE : même z que la v1.69
// et la v1.70 (où LA TRAPPE occupe +0,9, LE TOURNIQUET −0,9 et LA GLU +2,7), hors sas d'entrée et hors des blocs.
const V172_FORCED_VERGLAS: Record<number, EnemyType> = {
  41: 'verglas', 54: 'verglas', 66: 'verglas',   // 5-02 LES COLONNES, 6-05 L’HORLOGE MÈRE, 7-07 LE LABYRINTHE D’ÉTAIN
};
const V172_FORCED_VOUTE: Record<number, EnemyType> = {
  46: 'voute', 57: 'voute', 67: 'voute',   // 5-07 LE TRÔNE VIDE, 6-08 LA DYNAMO, 7-08 LA FORGE DES PORTES
};

// v1.73 — placement en dur : trois niveaux précis par espèce (chapitres différents, dont un chapitre 6 ou 7), hors
// niveaux à gardien de salle, hors niveaux de fin de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un
// emplacement imposé de plus (même effectif : un emplacement existant change de type), à (p.x + 6,0 ; −8,5) pour LE
// CRIBLE et à (p.x − 6,0 ; −8,5) pour L’ENTONNOIR : même z que la v1.69, la v1.70 et la v1.72 (qui occupent ±0,9, +2,7
// et ±4,5), hors sas d’entrée et hors des blocs.
const V173_FORCED_CRIBLE: Record<number, EnemyType> = {
  1: 'crible', 22: 'crible', 66: 'crible',     // 1-02 LES CENDRES, 3-03 LE CREUSET, 7-07 LE LABYRINTHE D’ÉTAIN
};
const V173_FORCED_ENTONNOIR: Record<number, EnemyType> = {
  32: 'entonnoir', 45: 'entonnoir', 67: 'entonnoir',   // 4-03 LE LAC NOIR, 5-06 LA COURONNE, 7-08 LA FORGE DES PORTES
};

// v1.74 — placement en dur : quatre niveaux précis par espèce, tous dans les chapitres 5 à 7 (LE PANTHÉON, LA
// MACHINE-MONDE, LA PORTE DE CUIVRE), hors niveaux à gardien de salle, hors niveaux de fin de chapitre et hors 6-06
// (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même effectif : un emplacement existant
// change de type), à (p.x + 7,8 ; −8,5) pour LA BRIDE et à (p.x − 7,8 ; −8,5) pour LA CHAPELLE (sauf 5-02 : BRIDE à
// −8,0 ; 7-09 : CHAPELLE à −4,6, à cause d'une caisse et d'un baril) : même z que la v1.69, la v1.70, la v1.72 et la
// v1.73 (qui occupent ±0,9, +2,7, ±4,5 et ±6,0), hors sas d'entrée, hors des blocs et hors des caisses et barils
// (vérifié par shots/v174-plan.mjs).
const V174_FORCED_BRIDE: Record<number, EnemyType> = {
  41: 'bride', 46: 'bride', 54: 'bride', 64: 'bride',     // 5-02 LES COLONNES, 5-07 LE TRÔNE VIDE, 6-05 L’HORLOGE MÈRE, 7-05 LA SALLE DES SERRURES
};
const V174_FORCED_CHAPELLE: Record<number, EnemyType> = {
  43: 'chapelle', 57: 'chapelle', 61: 'chapelle', 68: 'chapelle',   // 5-04 LA NEF BLANCHE, 6-08 LA DYNAMO, 7-02 LES PASSAGES, 7-09 LE GRAND PASSAGE
};

// v1.75 — placement en dur : trois niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle,
  // hors niveaux de fin de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un emplacement imposé de plus
  // (même effectif : un emplacement existant change de type), à (p.x + 6,0 ; −8,5) pour L'ÉTAU (sauf 4-03 : −8,0) et à
  // (p.x + 6,0 ; −8,5) pour L'ARGUS (1-04 : +3,0 ; 5-03 : +6,5 ; 7-02 : +8,5) : même z que la v1.69, la v1.70, la v1.72, la v1.73 et la
  // v1.74 (qui occupent ±0,9, +2,7, ±4,5, ±6,0 et ±7,8), hors sas d'entrée, hors des blocs et hors des caisses et barils
  // (vérifié par shots/v175-spots.mjs).
  const V175_FORCED_ETAU: Record<number, EnemyType> = {
    11: 'etau', 21: 'etau', 32: 'etau',     // 2-02 SALLE DES COMPTES, 3-02 LES BRAISES, 4-03 LE LAC NOIR
  };
  const V175_FORCED_ARGUS: Record<number, EnemyType> = {
    3: 'argus', 42: 'argus', 61: 'argus',   // 1-04 SALLE DES PISTONS, 5-03 LE CHŒUR DE MARBRE, 7-02 LES PASSAGES
  };

// v1.76 — placement en dur : trois niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle, hors
  // niveaux de fin de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même
  // effectif : un emplacement existant change de type), à (p.x + 7,0 ; −8,5) pour LES CISEAUX (sauf 4-06 : −7,0) et à
  // (p.x + 6,0 ; −8,5) pour LA GIRANDOLE (3-05 : −6,5 ; 5-06 : +6,5) : même z que les vagues v1.69 à v1.75, hors blocs et
  // hors des caisses et barils.
  const V176_FORCED_CISEAUX: Record<number, EnemyType> = {
    13: 'ciseaux', 35: 'ciseaux', 67: 'ciseaux',   // 2-04 LE GRAND LIVRE, 4-06 SANS FOND, 7-08 LA FORGE DES PORTES
  };
  const V176_FORCED_GIRANDOLE: Record<number, EnemyType> = {
    4: 'girandole', 24: 'girandole', 45: 'girandole', // 1-05 LE DÉTROIT, 3-05 LA COULÉE, 5-06 LA COURONNE
  };

  // v1.77 — placement en dur : trois niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle, hors
  // niveaux de fin de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même
  // effectif : un emplacement existant change de type), à (p.x + 8,5 ; −8,5) pour LA NICHE et à (p.x − 8,5 ; −8,5) pour LE
  // BASILIC : même z que les vagues v1.69 à v1.76, hors blocs et hors des caisses et barils (vérifié par shots/v177-check.mjs).
  const V177_FORCED_NICHE: Record<number, EnemyType> = {
    6: 'niche', 29: 'niche', 68: 'niche',     // 1-07 LES FOURCHES, 3-10 CŒUR DU FOUR, 7-09 LE GRAND PASSAGE
  };
  const V177_FORCED_BASILIC: Record<number, EnemyType> = {
    31: 'basilic', 19: 'basilic', 53: 'basilic',    // 4-02 LES FOSSES, 2-10 LE BUTIN, 6-04 LE CONVOYEUR CÉLESTE
  };

  // v1.78 — placement en dur : trois niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle, hors
  // niveaux de fin de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même
  // effectif : un emplacement existant change de type), à (p.x + 9,0 ; −8,5) pour LE RESSAC et à (p.x − 9,0 ; −8,5) pour
  // L'ÉTREINTE : même z que les vagues v1.69 à v1.77, hors blocs, hors des caisses et barils et à 2,1 m au moins du mur
  // latéral (vérifié par shots/v178-check.mjs).
  const V178_FORCED_RESSAC: Record<number, EnemyType> = {
    4: 'ressac', 26: 'ressac', 42: 'ressac',     // 1-05 LE DÉTROIT, 3-07 LE MARTEAU, 5-03 LE CHŒUR DE MARBRE
  };
  const V178_FORCED_ETREINTE: Record<number, EnemyType> = {
    11: 'etreinte', 38: 'etreinte', 54: 'etreinte',    // 2-02 SALLE DES COMPTES, 4-09 LA DERNIÈRE PORTE, 6-05 L'HORLOGE MÈRE
  };

  // v1.79 — placement en dur : trois niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle, hors
  // niveaux de fin de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même
  // effectif : un emplacement existant change de type), à (p.x + 5,4 / + 3,8 / + 7,0 ; −8,5) pour LE SIPHON (1-08, 3-07,
  // 6-04) et à (p.x + 4,2 / − 3,2 / − 2,0 ; −8,5) pour LE TISON (2-10, 4-02, 7-08) : même z que les vagues v1.69 à v1.78,
  // hors blocs, hors des caisses et barils et hors des autres emplacements (vérifié par shots/v179-check.mjs).
  const V179_FORCED_SIPHON: Record<number, EnemyType> = {
    7: 'siphon', 26: 'siphon', 53: 'siphon',     // 1-08 LE VENTRE, 3-07 LE MARTEAU, 6-04 LE CONVOYEUR CÉLESTE
  };
  const V179_FORCED_TISON: Record<number, EnemyType> = {
    19: 'tison', 31: 'tison', 67: 'tison',    // 2-10 LE BUTIN, 4-02 LES FOSSES, 7-08 LA FORGE DES PORTES
  };

  // v1.80 — placement en dur : trois niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle, hors
  // niveaux de fin de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même
  // effectif : un emplacement existant change de type), à (p.x + 5,4 / + 8,6 / + 8,2 ; −8,5) pour LE FILET (2-03, 4-03,
  // 6-08) et à (p.x − 5,8 / − 4,4 / − 3,4 ; −8,5) pour LE VAN (3-02, 5-02, 7-07) : même z que les vagues v1.69 à v1.79,
  // hors blocs, hors des caisses et barils et hors des autres emplacements (vérifié par shots/v180-check.mjs).
  const V180_FORCED_FILET: Record<number, EnemyType> = {
    12: 'filet', 32: 'filet', 57: 'filet',     // 2-03 COFFRE-FORT 02, 4-03 LE LAC NOIR, 6-08 LA DYNAMO
  };
  const V180_FORCED_VAN: Record<number, EnemyType> = {
    21: 'van', 41: 'van', 66: 'van',    // 3-02 LES BRAISES, 5-02 LES COLONNES, 7-07 LE LABYRINTHE D'ÉTAIN
  };

  // v1.81 — placement en dur : trois niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle, hors
  // fins de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même effectif : un
  // emplacement existant change de type), à (p.x + 4,6 / + 6,8 / − 7,2 ; −8,5) pour LA SÈVE (1-05, 2-02, 5-06) et à
  // (p.x − 4,8 / − 6,4 / − 7,6 ; −8,5) pour L'ÉTOUPE (2-04, 3-03, 5-07).
  const V181_FORCED_SEVE: Record<number, EnemyType> = {
    4: 'seve', 11: 'seve', 45: 'seve',    // 1-05 LE DÉTROIT, 2-02 SALLE DES COMPTES, 5-06 LA COURONNE
  };
  const V181_FORCED_ETOUPE: Record<number, EnemyType> = {
    13: 'etoupe', 22: 'etoupe', 46: 'etoupe',    // 2-04 LE GRAND LIVRE, 3-03 LE CREUSET, 5-07 LE TRÔNE VIDE
  };

  // v1.82 — placement en dur : trois niveaux précis par espèce (chapitres différents), hors niveaux à gardien de salle, hors
  // fins de chapitre et hors 6-06 (55, salle de trame). Chaque niveau porte un emplacement imposé de plus (même effectif : un
  // emplacement existant change de type), à (p.x + 3,3 ; −8,5) pour LA SECOUSSE (1-07, 3-07, 5-03) et à (p.x − 3,4 ; −8,5)
  // pour LE MUET (3-03, 4-09, 7-02) : même z que les vagues v1.69 à v1.81, hors blocs, hors des caisses et barils et hors des
  // autres emplacements (positions libres : ni ±0,9, +2,7, ±4,5, ±6,0, ±7,0, ±7,8, ±8,5, +9,0, ni les dx propres aux v1.79–v1.81).
  const V182_FORCED_SECOUSSE: Record<number, EnemyType> = {
    6: 'secousse', 26: 'secousse', 42: 'secousse',    // 1-07 LES FOURCHES, 3-07 LE MARTEAU, 5-03 LE CHŒUR DE MARBRE
  };
  const V182_FORCED_MUET: Record<number, EnemyType> = {
    22: 'muet', 38: 'muet', 61: 'muet',    // 3-03 LE CREUSET, 4-09 LA DERNIÈRE PORTE, 7-02 LES PASSAGES
  };

  // v1.83 — placement en dur : trois niveaux précis par espèce, tous dans les chapitres 5 à 7 (LE PANTHÉON, LA MACHINE-MONDE,
  // LA PORTE DE CUIVRE), hors niveaux à gardien de salle, hors 6-06 (55, salle de trame) et hors salles historiques (slot 0).
  // Chaque niveau porte un emplacement imposé de plus (même effectif : un emplacement existant change de type), à
  // (p.x + 1,8 ; −8,5) pour LA LICE (5-06, 6-05, 7-09), (p.x − 1,9 ; −8,5) pour LE BOULET (5-10, 6-08, 7-02) et
  // (p.x + 8,9 ; −8,5) pour LE MENEUR (5-02, 6-10, 7-07) : même z que les vagues v1.69 à v1.82, hors blocs, hors des caisses et
  // barils et hors des autres emplacements (positions libres : ni ±0,9, +2,7, ±3,3/3,4, ±4,5, ±4,6/4,8, ±5,4/5,8, ±6,0/6,4,
  // ±6,5/6,8, ±7,0/7,8, ±8,0/8,6, ±9,0).
  const V183_FORCED_LICE: Record<number, EnemyType> = {
    45: 'lice', 54: 'lice', 68: 'lice',    // 5-06 LA COURONNE, 6-05 LE CARILLON, 7-09 LE GRAND PASSAGE
  };
  const V183_FORCED_BOULET: Record<number, EnemyType> = {
    49: 'boulet', 57: 'boulet', 61: 'boulet',    // 5-10 L'ŒIL DE DIEU, 6-08 LA DYNAMO, 7-02 LES PASSAGES
  };
  const V183_FORCED_MENEUR: Record<number, EnemyType> = {
    41: 'meneur', 59: 'meneur', 66: 'meneur',    // 5-02 LES COLONNES, 6-10 LE CŒUR DE LA MACHINE, 7-07 LE LABYRINTHE D'ÉTAIN
  };
  // v1.84 — placement en dur : trois niveaux précis par espèce, dans des chapitres variés (2 à 7), hors niveaux à gardien de
  // salle, hors 6-06 (55, salle de trame) et hors salles historiques (slot 0). À (p.x + 1,8 ; −8,5) pour LE PLANTON (3-02,
  // 4-09, 6-08) et à (p.x − 1,9 ; −8,5) pour LE CHAROGNARD (3-03, 4-02, 6-05) et LA FEINTE (2-03, 5-03, 7-09) : mêmes
  // emplacements libres que la v1.83, sans doublon avec les positions déjà posées dans ces niveaux (la 5-03 a un placement à
  // +9,0 et la 7-09 à +8,5 : −1,9 est libre dans les deux).
  const V184_FORCED_PLANTON: Record<number, EnemyType> = {
    21: 'planton', 38: 'planton', 57: 'planton',    // 3-02 LES BRAISES, 4-09 LA DERNIÈRE PORTE, 6-08 LA DYNAMO
  };
  const V184_FORCED_CHAROGNARD: Record<number, EnemyType> = {
    22: 'charognard', 31: 'charognard', 54: 'charognard',    // 3-03 LE CREUSET, 4-02 LES FOSSES, 6-05 L'HORLOGE MÈRE
  };
  const V184_FORCED_FEINTE: Record<number, EnemyType> = {
    12: 'feinte', 42: 'feinte', 68: 'feinte',    // 2-03 COFFRE-FORT 02, 5-03 LE CHŒUR DE MARBRE, 7-09 LE GRAND PASSAGE
  };
  // v1.85 — placement en dur : trois niveaux précis par espèce, en chapitres 5, 6 et 7, hors niveaux à gardien de salle,
  // hors 6-06 (55, salle de trame) et hors salles historiques (slot 0) : LA RANCUNE à (p.x + 1,8 ; −8,5) en 5-03 LE CHŒUR
  // DE MARBRE (42), 6-10 LE CŒUR DE LA MACHINE (59) et 7-02 LES PASSAGES (61) ; LA DÎME à (p.x − 1,9 ; −8,5) en 5-02 LES
  // COLONNES (41), 6-04 LE CONVOYEUR CÉLESTE (53) et 7-07 LE LABYRINTHE D'ÉTAIN (66) ; LE CORTÈGE à (p.x + 8,9 ; −8,5) en
  // 5-07 LE TRÔNE VIDE (46), 6-08 LA DYNAMO (57) et 7-09 LE GRAND PASSAGE (68). Aucun doublon avec les placements déjà posés.
  const V185_FORCED_RANCUNE: Record<number, EnemyType> = {
    42: 'rancune', 59: 'rancune', 61: 'rancune',    // 5-03 LE CHŒUR DE MARBRE, 6-10 LE CŒUR DE LA MACHINE, 7-02 LES PASSAGES
  };
  const V185_FORCED_DIME: Record<number, EnemyType> = {
    41: 'dime', 53: 'dime', 66: 'dime',    // 5-02 LES COLONNES, 6-04 LE CONVOYEUR CÉLESTE, 7-07 LE LABYRINTHE D'ÉTAIN
  };
  const V185_FORCED_CORTEGE: Record<number, EnemyType> = {
    46: 'cortege', 57: 'cortege', 68: 'cortege',    // 5-07 LE TRÔNE VIDE, 6-08 LA DYNAMO, 7-09 LE GRAND PASSAGE
  };
  // v1.86 — placement en dur : trois niveaux précis par espèce, un par chapitre récent (5, 6 et 7), hors 6-06 (55, salle de
  // trame) et hors salles historiques (slot 0) : LA POIGNE à (p.x − 6,5 ; −8,5) en 5-07 LE TRÔNE VIDE (46), 6-03 LA CHAUDIÈRE
  // (52) et 7-07 LE LABYRINTHE D'ÉTAIN (66) ; LE PALET à (p.x − 6,0 ; −8,5) en 5-02 LES COLONNES (41), 6-05 L'HORLOGE MÈRE
  // (54) et 7-02 LES PASSAGES (61) ; LA NOURRICE à (p.x + 4,4 ; −8,5) en 5-09 LE SANCTUAIRE (48), 6-08 LA DYNAMO (57) et
  // 7-03 LA FONTE DES CLOCHES (62). Aucun doublon avec les placements déjà posés (écart minimal 1,1 m).
  const V186_FORCED_POIGNE: Record<number, EnemyType> = {
    46: 'poigne', 52: 'poigne', 66: 'poigne',    // 5-07 LE TRÔNE VIDE, 6-03 LA CHAUDIÈRE, 7-07 LE LABYRINTHE D'ÉTAIN
  };
  const V186_FORCED_PALET: Record<number, EnemyType> = {
    41: 'palet', 54: 'palet', 61: 'palet',    // 5-02 LES COLONNES, 6-05 L'HORLOGE MÈRE, 7-02 LES PASSAGES
  };
  const V186_FORCED_NOURRICE: Record<number, EnemyType> = {
    48: 'nourrice', 57: 'nourrice', 62: 'nourrice',    // 5-09 LE SANCTUAIRE, 6-08 LA DYNAMO, 7-03 LA FONTE DES CLOCHES
  };
  // v1.87 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (5, 6 ou 7), hors 6-06 (55, salle de trame) et
  // hors salles historiques (slot 0) : LE FARAUD à (p.x − 0,5 ; −8,5) en 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42),
  // 5-07 LE TRÔNE VIDE (46) et 5-10 L'ŒIL DE DIEU (49) ; LA BIELLE à (p.x + 5,6 ; −8,5) en 6-02 LES GRANDS ROUAGES (51), 6-04 LE
  // CONVOYEUR CÉLESTE (53), 6-05 L'HORLOGE MÈRE (54) et 6-08 LA DYNAMO (57) ; LE COULIS à (p.x + 5,0 ; −8,5) en 7-02 LES PASSAGES
  // (61), 7-05 LA SALLE DES SERRURES (64), 7-08 LA FORGE DES PORTES (67) et 7-10 LA PORTE DE CUIVRE (69). Aucun doublon avec les
  // placements déjà posés à z = −8,5 (écart minimal 1,1 m).
  const V187_FORCED_FARAUD: Record<number, EnemyType> = {
    41: 'faraud', 42: 'faraud', 46: 'faraud', 49: 'faraud',    // 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE, 5-10 L'ŒIL DE DIEU
  };
  const V187_FORCED_BIELLE: Record<number, EnemyType> = {
    51: 'bielle', 53: 'bielle', 54: 'bielle', 57: 'bielle',    // 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L'HORLOGE MÈRE, 6-08 LA DYNAMO
  };
  const V187_FORCED_COULIS: Record<number, EnemyType> = {
    61: 'coulis', 64: 'coulis', 67: 'coulis', 69: 'coulis',    // 7-02 LES PASSAGES, 7-05 LA SALLE DES SERRURES, 7-08 LA FORGE DES PORTES, 7-10 LA PORTE DE CUIVRE
  };
  // v1.88 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (5, 6 ou 7), hors 6-06 (55, salle de trame) et
  // hors salles historiques (slot 0) : LE RÉPONS à (p.x + 6,0 ; −8,5) en 5-04 LA NEF BLANCHE (43), 5-05 LES GRANDES ORGUES (44),
  // 5-08 LES MARCHES D'OR (47) et 5-09 LE SANCTUAIRE (48) ; LE DÉCLIC à (p.x + 7,0 ; −8,5) en 6-03 LA CHAUDIÈRE (52), 6-07 LE
  // PILON (56), 6-09 LE VERROU (58) et 6-10 LE CŒUR DE LA MACHINE (59) ; L'AVANCE à (p.x − 4,6 ; −8,5) en 7-03 LA FONTE DES
  // CLOCHES (62), 7-04 LE PONT DE LAMES (63), 7-06 LES GOULOTTES (65) et 7-07 LE LABYRINTHE D'ÉTAIN (66). Aucun doublon avec les
  // placements déjà posés à z = −8,5 (écart minimal 1,1 m).
  const V188_FORCED_REPONS: Record<number, EnemyType> = {
    43: 'repons', 44: 'repons', 47: 'repons', 48: 'repons',    // 5-04 LA NEF BLANCHE, 5-05 LES GRANDES ORGUES, 5-08 LES MARCHES D'OR, 5-09 LE SANCTUAIRE
  };
  const V188_FORCED_DECLIC: Record<number, EnemyType> = {
    52: 'declic', 56: 'declic', 58: 'declic', 59: 'declic',    // 6-03 LA CHAUDIÈRE, 6-07 LE PILON, 6-09 LE VERROU, 6-10 LE CŒUR DE LA MACHINE
  };
  const V188_FORCED_AVANCE: Record<number, EnemyType> = {
    62: 'avance', 63: 'avance', 65: 'avance', 66: 'avance',    // 7-03 LA FONTE DES CLOCHES, 7-04 LE PONT DE LAMES, 7-06 LES GOULOTTES, 7-07 LE LABYRINTHE D'ÉTAIN
  };
  // v1.89 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (4, 5 ou 6), hors 6-06 (55, salle de trame) et
  // hors salles historiques (slot 0) : L'ÉTEINT à (p.x − 7,0 ; −8,5) en 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-09 LA
  // DERNIÈRE PORTE (38) et 4-10 LE CŒUR DE L'ABÎME (39) ; LE REVENANT à (p.x + 5,4 ; −8,5) en 5-02 LES COLONNES (41), 5-03 LE
  // CHŒUR DE MARBRE (42), 5-07 LE TRÔNE VIDE (46) et 5-10 L'ŒIL DE DIEU (49) ; LE CALQUE à (p.x − 2,8 ; −8,5) en 6-04 LE CONVOYEUR
  // CÉLESTE (53), 6-05 L'HORLOGE MÈRE (54), 6-08 LA DYNAMO (57) et 6-10 LE CŒUR DE LA MACHINE (59). Aucun doublon avec les
  // placements déjà posés à z = −8,5 (écart minimal 0,9 m).
  const V189_FORCED_ETEINT: Record<number, EnemyType> = {
    31: 'eteint', 32: 'eteint', 38: 'eteint', 39: 'eteint',    // 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-09 LA DERNIÈRE PORTE, 4-10 LE CŒUR DE L'ABÎME
  };
  const V189_FORCED_REVENANT: Record<number, EnemyType> = {
    41: 'revenant', 42: 'revenant', 46: 'revenant', 49: 'revenant',    // 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE, 5-10 L'ŒIL DE DIEU
  };
  const V189_FORCED_CALQUE: Record<number, EnemyType> = {
    53: 'calque', 54: 'calque', 57: 'calque', 59: 'calque',    // 6-04 LE CONVOYEUR CÉLESTE, 6-05 L'HORLOGE MÈRE, 6-08 LA DYNAMO, 6-10 LE CŒUR DE LA MACHINE
  };
  // v1.90 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (2, 3 ou 6), hors 6-06 (55, salle de trame), hors salles
  // historiques (slot 0) et hors niveaux à gardien de salle : LE BÂILLANT à (p.x − 0,6 ; −8,5) en 2-02 SALLE DES COMPTES (11), 2-03
  // COFFRE-FORT 02 (12), 2-05 ARCHIVES FROIDES (14) et 2-10 LE BUTIN (19) ; LA VRILLE à (p.x + 0,4 ; −8,5) en 3-02 LES BRAISES (21), 3-03 LE
  // CREUSET (22), 3-07 LE MARTEAU (26) et 3-09 LA CHEMINÉE (28) ; LE RENVOI à (p.x − 3,8 ; −8,5) en 6-03 LA CHAUDIÈRE (52), 6-05 L'HORLOGE
  // MÈRE (54), 6-07 LE PILON (56) et 6-09 LE VERROU (58). Aucun doublon avec les placements déjà posés à z = −8,5 (écart minimal 1,0 m).
  const V190_FORCED_BAILLANT: Record<number, EnemyType> = {
    11: 'baillant', 12: 'baillant', 14: 'baillant', 19: 'baillant',    // 2-02 SALLE DES COMPTES, 2-03 COFFRE-FORT 02, 2-05 ARCHIVES FROIDES, 2-10 LE BUTIN
  };
  const V190_FORCED_VRILLE: Record<number, EnemyType> = {
    21: 'vrille', 22: 'vrille', 26: 'vrille', 28: 'vrille',    // 3-02 LES BRAISES, 3-03 LE CREUSET, 3-07 LE MARTEAU, 3-09 LA CHEMINÉE
  };
  const V190_FORCED_RENVOI: Record<number, EnemyType> = {
    52: 'renvoi', 54: 'renvoi', 56: 'renvoi', 58: 'renvoi',    // 6-03 LA CHAUDIÈRE, 6-05 L'HORLOGE MÈRE, 6-07 LE PILON, 6-09 LE VERROU
  };
  // v1.91 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (4, 5 ou 6), hors 6-06 (55, salle de trame) et hors salles
  // historiques (slot 0) : LE RÂLE à (p.x + 3,8 ; −8,5) en 4-02 LES FOSSES (31), 4-03 LE LAC NOIR (32), 4-09 LA DERNIÈRE PORTE (38) et
  // 4-10 LE CŒUR DE L'ABÎME (39) ; L'UNIQUE à (p.x + 0,7 ; −8,5) en 5-02 LES COLONNES (41), 5-03 LE CHŒUR DE MARBRE (42), 5-07 LE TRÔNE
  // VIDE (46) et 5-10 L'ŒIL DE DIEU (49) ; LE LAMINOIR à (p.x − 2,2 ; −8,5) en 6-02 LES GRANDS ROUAGES (51), 6-03 LA CHAUDIÈRE (52),
  // 6-07 LE PILON (56) et 6-09 LE VERROU (58). Aucun doublon avec les placements déjà posés à z = −8,5 (écart minimal 1,1 m).
  const V191_FORCED_RALE: Record<number, EnemyType> = {
    31: 'rale', 32: 'rale', 38: 'rale', 39: 'rale',    // 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-09 LA DERNIÈRE PORTE, 4-10 LE CŒUR DE L'ABÎME
  };
  const V191_FORCED_UNIQUE: Record<number, EnemyType> = {
    41: 'unique', 42: 'unique', 46: 'unique', 49: 'unique',    // 5-02 LES COLONNES, 5-03 LE CHŒUR DE MARBRE, 5-07 LE TRÔNE VIDE, 5-10 L'ŒIL DE DIEU
  };
  const V191_FORCED_LAMINOIR: Record<number, EnemyType> = {
    51: 'laminoir', 52: 'laminoir', 56: 'laminoir', 58: 'laminoir',    // 6-02 LES GRANDS ROUAGES, 6-03 LA CHAUDIÈRE, 6-07 LE PILON, 6-09 LE VERROU
  };
  // v1.92 — placement en dur : quatre niveaux précis par espèce, dans son chapitre (4, 5 ou 6), hors 6-06 (55, salle de trame) et hors
  // salles historiques (slot 0) : LA GUEUSE à (p.x − 2,5 ; −8,5) en 4-04 LES CLOCHES (33), 4-05 LE LABYRINTHE (34), 4-07 LE SILENCE (36)
  // et 4-08 LES NOYÉS (37) ; LE CARREAU à (p.x + 2,5 ; −8,5) en 5-04 LA NEF BLANCHE (43), 5-05 LES GRANDES ORGUES (44), 5-08 LES
  // MARCHES D'OR (47) et 5-09 LE SANCTUAIRE (48) ; LE BLINDEUR à (p.x + 2,4 ; −8,5) en 6-02 LES GRANDS ROUAGES (51), 6-03 LA CHAUDIÈRE
  // (52), 6-07 LE PILON (56) et 6-09 LE VERROU (58). Aucun doublon avec les placements déjà posés à z = −8,5 dans ces niveaux (écart
  // minimal 1,1 m).
  const V192_FORCED_GUEUSE: Record<number, EnemyType> = {
    33: 'gueuse', 34: 'gueuse', 36: 'gueuse', 37: 'gueuse',    // 4-04 LES CLOCHES, 4-05 LE LABYRINTHE, 4-07 LE SILENCE, 4-08 LES NOYÉS
  };
  const V192_FORCED_CARREAU: Record<number, EnemyType> = {
    43: 'carreau', 44: 'carreau', 47: 'carreau', 48: 'carreau',    // 5-04 LA NEF BLANCHE, 5-05 LES GRANDES ORGUES, 5-08 LES MARCHES D'OR, 5-09 LE SANCTUAIRE
  };
  const V192_FORCED_BLINDEUR: Record<number, EnemyType> = {
    51: 'blinde', 52: 'blinde', 56: 'blinde', 58: 'blinde',    // 6-02 LES GRANDS ROUAGES, 6-03 LA CHAUDIÈRE, 6-07 LE PILON, 6-09 LE VERROU
  };

// Liste d'ennemis d'une zone générée (les zones historiques ont leurs vagues dédiées).
export function generatedSpawns(level: number): LevelSpawn[] {
  const ch = Math.floor(level / LEVELS_PER_CHAPTER);
  const n = level % LEVELS_PER_CHAPTER;
  if (n === 0) return [];
  const p = proceduralParams(level);
  const rng = mulberry32(p.seed + 99);
  // Les ennemis n'apparaissent jamais dans les blocs de couverture de la salle.
  const blocks = layoutBlocks(level);
  const blocked = (ex: number, ez: number): boolean => inLayoutBlocks(blocks, ex, ez, 0.9);
  const stage = clamp(Math.floor((n - 1) / 2), 0, 4);
  const pool = CHAPTER_POOLS[ch]?.[stage] ?? CHAPTER_POOLS[0]![0]!;
  // L'Abîme ajoute deux ennemis par salle, le Panthéon trois : les derniers chapitres sont les plus denses.
  const count = 4 + Math.min(5, Math.floor(n * 0.65)) + (ch === 3 ? 2 : ch === PANTHEON_CHAPTER ? 3 : ch === MACHINE_CHAPTER ? 4 : ch === COPPER_CHAPTER ? 5 : 0);
  const list: LevelSpawn[] = [];
  for (let i = 0; i < count; i++) {
    const type = pool[Math.floor(rng() * pool.length)]!;
    let ex = 0;
    let ez = 0;
    for (let t = 0; t < 10; t++) {
      ex = p.x + (rng() * 2 - 1) * Math.max(2, p.w - 3.2);
      ez = -(7 + rng() * (p.len - 13));
      if (!blocked(ex, ez)) break;
    }
    // Repli : l'axe central reste toujours dégagé, quel que soit la disposition.
    if (blocked(ex, ez)) {
      ex = p.x + ((i % 3) - 1) * 0.8;
      ez = -8 - ((i * 2.7) % (p.len - 15));
    }
    list.push({ type, x: Number(ex.toFixed(2)), y: 0, z: Number(ez.toFixed(2)) });
  }
  // Croisé : dans les chapitres avancés, un gardien à bouclier remplace parfois un ennemi
  // (même effectif, donc même équilibrage ; les Malicious Faces ne sont jamais remplacées).
  const croiseFrom = ch === 2 ? 5 : ch === 3 ? 3 : ch === PANTHEON_CHAPTER ? 2 : ch === MACHINE_CHAPTER || ch === COPPER_CHAPTER ? 1 : 99;
  if (n >= croiseFrom && rng() < 0.55) {
    const candidates = list.map((_, i) => i).filter((i) => list[i]!.type !== 'malicious');
    const pick = candidates[Math.floor(rng() * candidates.length)];
    if (pick !== undefined) list[pick]!.type = 'croise';
  }
  // Variété v1.16 : au moins un nouveau type par salle dès le 2e niveau du Prélude, et
  // un seul Tisseur par salle (pas d'invocation en chaîne).
  if (list.length >= 4 && (ch >= 1 || n >= 2)) {
    const isNew = (t: EnemyType): boolean =>
      (ENEMY_ROSTER_BY_TYPE as Partial<Record<EnemyType, { newcomer?: boolean }>>)[t]?.newcomer === true;
    const hasNew = list.some((s) => isNew(s.type));
    if (!hasNew) {
      const fresh = pool.filter((t) => isNew(t));
      const pick = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise');
      if (pick >= 0 && fresh.length > 0) {
        list[pick]!.type = fresh[Math.floor(rng() * fresh.length)]!;
      }
    }
    let weavers = 0;
    for (const s of list) {
      if (s.type === 'tisseur') {
        weavers++;
        if (weavers > 1) s.type = 'filth';
      }
    }
  }
  // Élites : un ennemi renforcé par salle, deux dans l'Abîme.
  if (list.length >= 4) {
    const order = list.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [order[i], order[j]] = [order[j]!, order[i]!];
    }
    const first = order[0]!;
    list[first]!.elite = true;
    if (ch >= 3 && list.length > 1) {
      // Deuxième élite (Abîme et Panthéon) : la plus éloignée possible de la première, jamais les deux au même endroit.
      let far = -1;
      let best = -1;
      for (let i = 0; i < list.length; i++) {
        if (i === first) continue;
        const dz = Math.abs(list[i]!.z - list[first]!.z);
        if (dz > best) {
          best = dz;
          far = i;
        }
      }
      if (far >= 0) list[far]!.elite = true;
    }
  }
  // v1.46 — placement en dur : un emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedType = V146_FORCED[level] ?? V147_FORCED[level];
  if (forcedType) {
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise');
    if (at >= 0) {
      list[at]!.type = forcedType;
      list[at]!.x = Number((p.x + 1.5).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedType, x: Number((p.x + 1.5).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.48 — placement en dur : un SECOND emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedV148 = V148_FORCED[level];
  if (forcedV148) {
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(forcedType && s.type === forcedType && s.z === -5.5 && s.x === Number((p.x + 1.5).toFixed(2))));
    if (at >= 0) {
      list[at]!.type = forcedV148;
      list[at]!.x = Number((p.x - 1.5).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV148, x: Number((p.x - 1.5).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.51 — placement en dur : un emplacement de plus (même effectif), distinct des emplacements v1.46 à v1.48.
  const forcedV151 = V151_FORCED[level];
  if (forcedV151) {
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 1.6;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = forcedV151;
      list[at]!.x = Number((p.x + 0.5).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV151, x: Number((p.x + 0.5).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.53 — placement en dur : un QUATRIÈME emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedV153 = V153_FORCED[level];
  if (forcedV153) {
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 1.6;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = forcedV153;
      list[at]!.x = Number((p.x - 0.5).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV153, x: Number((p.x - 0.5).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.54 — placement en dur : un CINQUIÈME emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedV154 = V154_FORCED[level];
  if (forcedV154) {
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 2.6;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = forcedV154;
      list[at]!.x = Number((p.x + 2.5).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV154, x: Number((p.x + 2.5).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.55 — placement en dur : un SIXIÈME emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedV155 = V155_FORCED[level];
  if (forcedV155) {
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 3.6;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = forcedV155;
      list[at]!.x = Number((p.x - 2.5).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV155, x: Number((p.x - 2.5).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.58 — placement en dur : un SEPTIÈME emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedV158 = V158_FORCED[level];
  if (forcedV158) {
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 4.6;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = forcedV158;
      list[at]!.x = Number((p.x + 4.0).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV158, x: Number((p.x + 4.0).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.59 — placement en dur : un HUITIÈME emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedV159 = V159_FORCED[level];
  if (forcedV159) {
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 4.6;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = forcedV159;
      list[at]!.x = Number((p.x - 4.0).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV159, x: Number((p.x - 4.0).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.60 — placement en dur : un NEUVIÈME emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedV160 = V160_FORCED[level];
  if (forcedV160) {
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 5.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = forcedV160;
      list[at]!.x = Number((p.x + 5.5).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV160, x: Number((p.x + 5.5).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.61 — placement en dur : un DIXIÈME emplacement de la salle porte l'espèce imposée (même effectif).
  const forcedV161 = V161_FORCED[level];
  if (forcedV161) {
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 5.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = forcedV161;
      list[at]!.x = Number((p.x - 5.5).toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type: forcedV161, x: Number((p.x - 5.5).toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.63 — placement en dur : un emplacement de plus porte LE PIVOT (à p.x + 7,0 ; −5,5) ou L'ENTRAVE (à
  // p.x − 7,0 ; −5,5), même effectif et sans effacer les placements précédents.
  const forcedV163Pivot = V163_FORCED_PIVOT[level];
  const forcedV163Entrave = V163_FORCED_ENTRAVE[level];
  if (forcedV163Pivot || forcedV163Entrave) {
    const type = (forcedV163Pivot ?? forcedV163Entrave)!;
    const fx = forcedV163Pivot ? p.x + 7.0 : p.x - 7.0;
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 7.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.64 — placement en dur : un emplacement de plus porte L'ÉCHO (à p.x + 7,0 ; −5,5) ou L'ÉCUEIL (à
  // p.x − 7,0 ; −5,5), même effectif et sans effacer les placements précédents.
  const forcedV164Echo = V164_FORCED_ECHO[level];
  const forcedV164Ecueil = V164_FORCED_ECUEIL[level];
  if (forcedV164Echo || forcedV164Ecueil) {
    const type = (forcedV164Echo ?? forcedV164Ecueil)!;
    const fx = forcedV164Echo ? p.x + 7.0 : p.x - 7.0;
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 7.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.65 — placement en dur : un emplacement de plus porte LE PISTEUR (à p.x + 8,2 ; −5,5) ou L'ÉVENTAIL (à
  // p.x − 8,2 ; −5,5), même effectif et sans effacer les placements précédents (tous à |dx| ≤ 7,0).
  const forcedV165Pisteur = V165_FORCED_PISTEUR[level];
  const forcedV165Eventail = V165_FORCED_EVENTAIL[level];
  if (forcedV165Pisteur || forcedV165Eventail) {
    const type = (forcedV165Pisteur ?? forcedV165Eventail)!;
    const fx = forcedV165Pisteur ? p.x + 8.2 : p.x - 8.2;
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 8.4;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.66 — placement en dur : un emplacement de plus porte L'AURÉOLE (à p.x + 8,8 ; −5,5) ou LE DEVIN (à
  // p.x − 8,8 ; −5,5), même effectif et sans effacer les placements précédents (tous à |dx| ≤ 8,4).
  const forcedV166Aureole = V166_FORCED_AUREOLE[level];
  const forcedV166Devin = V166_FORCED_DEVIN[level];
  // v1.67 — placement en dur : un emplacement de plus porte LE PROJECTEUR (à p.x + 8,9 ; −5,5) ou LE VITRAIL (à
  // p.x − 8,9 ; −5,5), même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV167Projecteur = V167_FORCED_PROJECTEUR[level];
  const forcedV167Vitrail = V167_FORCED_VITRAIL[level];
  if (forcedV167Projecteur || forcedV167Vitrail) {
    const type = (forcedV167Projecteur ?? forcedV167Vitrail)!;
    // v1.74 — contrôle des apparitions forcées v1.67 contre les caisses et barils (shots/v174-plan.mjs) : LE PROJECTEUR de
    // 1-03 (2), 2-05 (14) et 3-03 (22) chevauchait un baril à +8,9 ; il est déplacé à −6,3 (1-03), −4,0 (2-05) et −8,0
    // (3-03). LE VITRAIL de 2-03 (12) chevauchait un baril et LE DÉDOUBLÉ voisin (0,1 m) : il est déplacé à −6,0 ; celui de
    // 3-07 (26) chevauchait deux caisses : il est déplacé à +6,6. Aucun autre nombre ne change.
    const fx = forcedV167Projecteur
      ? level === 2 ? p.x - 6.3 : level === 14 ? p.x - 4.0 : level === 22 ? p.x - 8.0 : p.x + 8.9
      : level === 12 ? p.x - 6.0 : level === 26 ? p.x + 6.6 : p.x - 8.9;
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 9.1;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.68 — placement en dur : un emplacement de plus porte LE BÛCHER (à p.x + 9,0 ; −5,5) ou LE DÉDOUBLÉ (à
  // p.x − 9,0 ; −5,5), même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV168Bucher = V168_FORCED_BUCHER[level];
  const forcedV168Dedouble = V168_FORCED_DEDOUBLE[level];
  if (forcedV168Bucher || forcedV168Dedouble) {
    const type = (forcedV168Bucher ?? forcedV168Dedouble)!;
    // v1.74 — contrôle des apparitions forcées v1.68 contre les caisses, les barils et entre elles (shots/v174-plan.mjs) :
    // LE BÛCHER de 2-04 (13) chevauchait un baril à +9,0 et celui de 6-02 (51) était à 0,2 m de L'AURÉOLE : les deux
    // passent à −8,0. LE DÉDOUBLÉ de 2-03 (12) chevauchait un baril et LE VITRAIL voisin (0,1 m) : il passe à −4,0 ; celui
    // de 3-07 (26) chevauchait deux caisses : il passe à +5,0. LE BÛCHER de 3-05 (24) était à 0,8 m du PISTEUR (5-02, 3-05,
    // deux rayons de 0,6 et 0,58 m) : il passe aussi à −8,0. Aucun autre nombre ne change.
    const fx = forcedV168Bucher
      ? level === 13 || level === 24 || level === 51 ? p.x - 8.0 : p.x + 9.0
      : level === 12 ? p.x - 4.0 : level === 26 ? p.x + 5.0 : p.x - 9.0;
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 9.1;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -5.5 });
    }
  }
  if (forcedV166Aureole || forcedV166Devin) {
    const type = (forcedV166Aureole ?? forcedV166Devin)!;
    // v1.70 — contrôle des apparitions forcées v1.66 à v1.70 : en 3-08 SCORIES (27), la galerie basse de la NEF occupe
    // dx −11,0 à −8,4 de z −25,2 à −3,6 et couvrait l'emplacement à −8,8 ; LE DEVIN y est posé à −6,6 (libre : 1,8 m de
    // la galerie, 2,6 m du BOUTOIR à −4,0). Aucun autre nombre ne change.
    const fx = forcedV166Aureole ? p.x + 8.8 : level === 27 ? p.x - 6.6 : p.x - 8.8;
    const taken = (s: LevelSpawn): boolean => s.z === -5.5 && Math.abs(s.x - p.x) <= 9.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !taken(s));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -5.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -5.5 });
    }
  }
  // v1.69 — placement en dur, en dernier (après le bloc v1.66 qui prend le premier emplacement libre) : un emplacement
  // de plus porte LA TRAPPE (à p.x + 0,9 ; −8,5) ou LE TOURNIQUET (à p.x − 0,9 ; −8,5), même effectif et sans effacer
  // les placements précédents.
  const forcedV169Trappe = V169_FORCED_TRAPPE[level];
  const forcedV169Tourniquet = V169_FORCED_TOURNIQUET[level];
  if (forcedV169Trappe || forcedV169Tourniquet) {
    const type = (forcedV169Trappe ?? forcedV169Tourniquet)!;
    // v1.74 — en 4-06 SANS FOND (35), LE TOURNIQUET à −0,9 était à 1,0 m du BOURRON (−0,99 ; −9,5), rayons 0,6 et 0,7 m :
    // il passe à −5,5, même z. Aucun autre nombre ne change.
    const fx = forcedV169Trappe ? p.x + 0.9 : level === 35 ? p.x - 5.5 : p.x - 0.9;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 1.0)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.70 — placement en dur, en dernier : un emplacement de plus porte LA GLU (à p.x + 2,7 ; −8,5), même effectif et sans
  // effacer les placements précédents (LA TRAPPE occupe déjà p.x + 0,9 ; −8,5 et LE TOURNIQUET p.x − 0,9 ; −8,5).
  const forcedV170Glu = V170_FORCED_GLU[level];
  if (forcedV170Glu) {
    const fx = p.x + 2.7;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 3.0)));
    if (at >= 0) {
      list[at]!.type = forcedV170Glu;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: forcedV170Glu, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.72 — placement en dur, en dernier : un emplacement de plus porte LE VERGLAS (à p.x + 4,5 ; −8,5) ou LA VOÛTE
  // (à p.x − 4,5 ; −8,5), même effectif et sans effacer les placements précédents.
  const forcedV172Verglas = V172_FORCED_VERGLAS[level];
  const forcedV172Voute = V172_FORCED_VOUTE[level];
  if (forcedV172Verglas || forcedV172Voute) {
    const type = (forcedV172Verglas ?? forcedV172Voute)!;
    const fx = forcedV172Verglas ? p.x + 4.5 : p.x - 4.5;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 5.0)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.73 — placement en dur, en dernier : un emplacement de plus porte LE CRIBLE (à p.x + 6,0 ; −8,5) ou L’ENTONNOIR
  // (à p.x − 6,0 ; −8,5), même effectif et sans effacer les placements précédents (tous à |dx| ≤ 5,0).
  const forcedV173Crible = V173_FORCED_CRIBLE[level];
  const forcedV173Entonnoir = V173_FORCED_ENTONNOIR[level];
  if (forcedV173Crible || forcedV173Entonnoir) {
    const type = (forcedV173Crible ?? forcedV173Entonnoir)!;
    const fx = forcedV173Crible ? p.x + 6.0 : p.x - 6.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 6.2)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.74 — placement en dur, en dernier : un emplacement de plus porte LA BRIDE (à p.x + 7,8 ; −8,5) ou LA CHAPELLE
  // (à p.x − 7,8 ; −8,5), même effectif et sans effacer les placements précédents (tous à |dx| ≤ 6,0).
  const forcedV174Bride = V174_FORCED_BRIDE[level];
  const forcedV174Chapelle = V174_FORCED_CHAPELLE[level];
  if (forcedV174Bride || forcedV174Chapelle) {
    const type = (forcedV174Bride ?? forcedV174Chapelle)!;
    // v1.74 — contrôle contre les caisses et barils (shots/v174-plan.mjs) : en 5-02 (41), une caisse de 1,3 m occupe +8,4
    // à −8,5 et LA BRIDE est posée à −8,0 ; en 7-09 (68), un baril occupe −7,9 et LA CHAPELLE est posée à −4,6.
    const fx = forcedV174Bride ? (level === 41 ? p.x - 8.0 : p.x + 7.8) : level === 68 ? p.x - 4.6 : p.x - 7.8;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 8.0)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.75 — placement en dur, en dernier : un emplacement de plus porte L'ÉTAU (à p.x + 6,0 ; −8,5, sauf 4-03 : −8,0) ou
  // L'ARGUS (à p.x + 6,0 ; −8,5, sauf 1-04 : +3,0, 5-03 : +6,5 et 7-02 : +8,5), même effectif et sans effacer les placements précédents
  // (tous à |dx| ≤ 8,0).
  const forcedV175Etau = V175_FORCED_ETAU[level];
  const forcedV175Argus = V175_FORCED_ARGUS[level];
  if (forcedV175Etau || forcedV175Argus) {
    const type = (forcedV175Etau ?? forcedV175Argus)!;
    const fx = forcedV175Etau
      ? level === 32 ? p.x - 8.0 : p.x + 6.0
      : level === 42 ? p.x + 6.5 : level === 61 ? p.x + 8.5 : level === 3 ? p.x + 3.0 : p.x + 6.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 8.8)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.76 — placement en dur, en dernier : un emplacement de plus porte LES CISEAUX (à p.x + 7,0 ; −8,5, sauf 4-06 : −7,0)
  // ou LA GIRANDOLE (à p.x + 6,0 ; −8,5, sauf 3-05 : −6,5 et 5-06 : +6,5), même effectif et sans effacer les placements
  // précédents (tous à |dx| ≤ 8,8).
  const forcedV176Ciseaux = V176_FORCED_CISEAUX[level];
  const forcedV176Girandole = V176_FORCED_GIRANDOLE[level];
  if (forcedV176Ciseaux || forcedV176Girandole) {
    const type = (forcedV176Ciseaux ?? forcedV176Girandole)!;
    const fx = forcedV176Ciseaux
      ? level === 35 ? p.x - 7.0 : p.x + 7.0
      : level === 24 ? p.x - 6.5 : level === 45 ? p.x + 6.5 : p.x + 6.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.2)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.77 — placement en dur, en dernier : un emplacement de plus porte LA NICHE (à p.x + 8,5 ; −8,5) ou LE BASILIC (à p.x − 8,5 ;
  // −8,5), même effectif et sans effacer les placements précédents (tous à |dx| ≤ 8,5).
  const forcedV177Niche = V177_FORCED_NICHE[level];
  const forcedV177Basilic = V177_FORCED_BASILIC[level];
  if (forcedV177Niche || forcedV177Basilic) {
    const type = (forcedV177Niche ?? forcedV177Basilic)!;
    const fx = forcedV177Niche ? p.x + 8.5 : p.x - 8.5;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.6)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.78 — placement en dur, en dernier : un emplacement de plus porte LE RESSAC (à p.x + 9,0 ; −8,5) ou L'ÉTREINTE (à
  // p.x − 9,0 ; −8,5), même effectif et sans effacer les placements précédents (tous à |dx| ≤ 8,5).
  const forcedV178Ressac = V178_FORCED_RESSAC[level];
  const forcedV178Etreinte = V178_FORCED_ETREINTE[level];
  if (forcedV178Ressac || forcedV178Etreinte) {
    const type = (forcedV178Ressac ?? forcedV178Etreinte)!;
    const fx = forcedV178Ressac ? p.x + 9.0 : p.x - 9.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.7)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.79 — placement en dur, en dernier : un emplacement de plus porte LE SIPHON ou LE TISON (à z = −8,5), même effectif et
  // sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV179Siphon = V179_FORCED_SIPHON[level];
  const forcedV179Tison = V179_FORCED_TISON[level];
  if (forcedV179Siphon || forcedV179Tison) {
    const type = (forcedV179Siphon ?? forcedV179Tison)!;
    const fx = forcedV179Siphon
      ? level === 7 ? p.x + 5.4 : level === 53 ? p.x + 7.0 : p.x + 3.8
      : level === 19 ? p.x + 4.2 : level === 31 ? p.x - 3.2 : p.x - 2.0;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.80 — placement en dur, en dernier : un emplacement de plus porte LE FILET ou LE VAN (à z = −8,5), même effectif et
  // sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV180Filet = V180_FORCED_FILET[level];
  const forcedV180Van = V180_FORCED_VAN[level];
  if (forcedV180Filet || forcedV180Van) {
    const type = (forcedV180Filet ?? forcedV180Van)!;
    const fx = forcedV180Filet
      ? level === 12 ? p.x + 5.4 : level === 32 ? p.x + 8.6 : p.x + 8.2
      : level === 21 ? p.x - 5.8 : level === 41 ? p.x - 4.4 : p.x - 3.4;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.81 — placement en dur, en dernier : un emplacement de plus porte LA SÈVE ou L'ÉTOUPE (à z = −8,5), même effectif et
  // sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV181Seve = V181_FORCED_SEVE[level];
  const forcedV181Etoupe = V181_FORCED_ETOUPE[level];
  if (forcedV181Seve || forcedV181Etoupe) {
    const type = (forcedV181Seve ?? forcedV181Etoupe)!;
    const fx = forcedV181Seve
      ? level === 4 ? p.x + 4.6 : level === 11 ? p.x + 6.8 : p.x - 7.2
      : level === 13 ? p.x - 4.8 : level === 22 ? p.x - 6.4 : p.x - 7.6;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.82 — placement en dur, en dernier : un emplacement de plus porte LA SECOUSSE ou LE MUET (à z = −8,5), même effectif et
  // sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV182Secousse = V182_FORCED_SECOUSSE[level];
  const forcedV182Muet = V182_FORCED_MUET[level];
  if (forcedV182Secousse || forcedV182Muet) {
    const type = (forcedV182Secousse ?? forcedV182Muet)!;
    const fx = forcedV182Secousse ? p.x + 3.3 : p.x - 3.4;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.83 — placement en dur, en dernier : un emplacement de plus porte LA LICE, LE BOULET ou LE MENEUR (à z = −8,5), même
  // effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV183Lice = V183_FORCED_LICE[level];
  const forcedV183Boulet = V183_FORCED_BOULET[level];
  const forcedV183Meneur = V183_FORCED_MENEUR[level];
  if (forcedV183Lice || forcedV183Boulet || forcedV183Meneur) {
    const type = (forcedV183Lice ?? forcedV183Boulet ?? forcedV183Meneur)!;
    const fx = forcedV183Lice ? p.x + 1.8 : forcedV183Boulet ? p.x - 1.9 : p.x + 8.9;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.84 — placement en dur, en dernier : un emplacement de plus porte LE PLANTON, LE CHAROGNARD ou LA FEINTE (à z = −8,5),
  // même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV184Planton = V184_FORCED_PLANTON[level];
  const forcedV184Charognard = V184_FORCED_CHAROGNARD[level];
  const forcedV184Feinte = V184_FORCED_FEINTE[level];
  if (forcedV184Planton || forcedV184Charognard || forcedV184Feinte) {
    const type = (forcedV184Planton ?? forcedV184Charognard ?? forcedV184Feinte)!;
    const fx = forcedV184Planton ? p.x + 1.8 : p.x - 1.9;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = type;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.85 — placement en dur, en dernier : un emplacement libre de plus porte LA RANCUNE (+1,8), LA DÎME (−1,9) ou LE CORTÈGE
  // (+8,9) à z = −8,5, même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV185: [EnemyType, Record<number, EnemyType>, number][] = [
    ['rancune', V185_FORCED_RANCUNE, 1.8],
    ['dime', V185_FORCED_DIME, -1.9],
    ['cortege', V185_FORCED_CORTEGE, 8.9],
  ];
  for (const [kind, map, dx] of forcedV185) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.86 — placement en dur, en dernier : un emplacement libre de plus porte LA POIGNE (−6,5), LE PALET (−6,0) ou LA NOURRICE
  // (+4,4) à z = −8,5, même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV186: [EnemyType, Record<number, EnemyType>, number][] = [
    ['poigne', V186_FORCED_POIGNE, -6.5],
    ['palet', V186_FORCED_PALET, -6.0],
    ['nourrice', V186_FORCED_NOURRICE, 4.4],
  ];
  for (const [kind, map, dx] of forcedV186) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.87 — placement en dur, en dernier : un emplacement libre de plus porte LE FARAUD (−0,5), LA BIELLE (+5,6) ou LE COULIS (+5,0)
  // à z = −8,5, même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,0).
  const forcedV187: [EnemyType, Record<number, EnemyType>, number][] = [
    ['faraud', V187_FORCED_FARAUD, -0.5],
    ['bielle', V187_FORCED_BIELLE, 5.6],
    ['coulis', V187_FORCED_COULIS, 5.0],
  ];
  for (const [kind, map, dx] of forcedV187) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.88 — placement en dur, en dernier : un emplacement libre de plus porte LE RÉPONS (+6,0), LE DÉCLIC (+7,0) ou L'AVANCE (−4,6)
  // à z = −8,5, même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,8).
  const forcedV188: [EnemyType, Record<number, EnemyType>, number][] = [
    ['repons', V188_FORCED_REPONS, 6.0],
    ['declic', V188_FORCED_DECLIC, 7.0],
    ['avance', V188_FORCED_AVANCE, -4.6],
  ];
  for (const [kind, map, dx] of forcedV188) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.89 — placement en dur, en dernier : un emplacement libre de plus porte L'ÉTEINT (−7,0), LE REVENANT (+5,4) ou LE CALQUE (−2,8)
  // à z = −8,5, même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,8).
  const forcedV189: [EnemyType, Record<number, EnemyType>, number][] = [
    ['eteint', V189_FORCED_ETEINT, -7.0],
    ['revenant', V189_FORCED_REVENANT, 5.4],
    ['calque', V189_FORCED_CALQUE, -2.8],
  ];
  for (const [kind, map, dx] of forcedV189) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.90 — placement en dur, en dernier : un emplacement libre de plus porte LE BÂILLANT (−0,6), LA VRILLE (+0,4) ou LE RENVOI (−3,8)
  // à z = −8,5, même effectif et sans effacer les placements précédents (tous à |dx| ≤ 9,8).
  const forcedV190: [EnemyType, Record<number, EnemyType>, number][] = [
    ['baillant', V190_FORCED_BAILLANT, -0.6],
    ['vrille', V190_FORCED_VRILLE, 0.4],
    ['renvoi', V190_FORCED_RENVOI, -3.8],
  ];
  for (const [kind, map, dx] of forcedV190) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.91 — placement en dur, en dernier : un emplacement libre de plus porte LE RÂLE (+3,8), L'UNIQUE (+0,7) ou LE LAMINOIR (−2,2)
  // à z = −8,5, même effectif et sans effacer les placements précédents.
  const forcedV191: [EnemyType, Record<number, EnemyType>, number][] = [
    ['rale', V191_FORCED_RALE, 3.8],
    ['unique', V191_FORCED_UNIQUE, 0.7],
    ['laminoir', V191_FORCED_LAMINOIR, -2.2],
  ];
  for (const [kind, map, dx] of forcedV191) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.92 — placement en dur, en dernier : un emplacement libre de plus porte LA GUEUSE (−2,5), LE CARREAU (+2,5) ou LE BLINDEUR (+2,4)
  // à z = −8,5, même effectif et sans effacer les placements précédents.
  const forcedV192: [EnemyType, Record<number, EnemyType>, number][] = [
    ['gueuse', V192_FORCED_GUEUSE, -2.5],
    ['carreau', V192_FORCED_CARREAU, 2.5],
    ['blinde', V192_FORCED_BLINDEUR, 2.4],
  ];
  for (const [kind, map, dx] of forcedV192) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.93 — placement en dur, en dernier : un emplacement libre de plus porte LA NASSE (−3,2), L'AMORCE (+0,4) ou LE CONTRETEMPS (+0,6)
  // à z = −8,5, même effectif et sans effacer les placements précédents.
  const forcedV193: [EnemyType, Record<number, EnemyType>, number][] = [
    ['nasse', V193_FORCED_NASSE, -3.2],
    ['amorce', V193_FORCED_AMORCE, 0.4],
    ['contretemps', V193_FORCED_CONTRETEMPS, 0.6],
  ];
  for (const [kind, map, dx] of forcedV193) {
    if (!map[level]) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.94 — placement en dur, en dernier : un emplacement libre de plus porte LA VIGIE, LA CENDRE ou LE GUET-APENS à z = −8,5
  // (même effectif, aucun placement précédent effacé). L'écart latéral est choisi dans une courte liste de candidats, du préféré
  // au suivant : le premier qui reste à 1,5 m au moins de toute autre apparition du niveau, à 1,6 m au moins du mur et hors de tout
  // bloc de disposition (vérifié : LA VIGIE à 0,0 sur 1-02, 1-05, 1-07, 1-08 ; LA CENDRE à +8,2 sur 3-02 et 3-03, +7,0 sur 3-07 et
  // 3-10 ; LE GUET-APENS à +3,3 sur 7-02, 7-04, 7-09 et 7-10).
  const forcedV194: [EnemyType, Record<number, EnemyType>, number[]][] = [
    ['vigie', V194_FORCED_VIGIE, [0.0, -1.2, 2.2, -4.8]],
    ['cendre', V194_FORCED_CENDRE, [8.2, 7.0, 6.2, 5.4, 4.6, 3.6, 2.6, -2.5, -8.2]],
    ['guetapens', V194_FORCED_GUETAPENS, [3.3, 0.2, 4.4, -0.4]],
  ];
  const blk = layoutBlocks(level);
  for (const [kind, map, cands] of forcedV194) {
    if (!map[level]) continue;
    const dx = cands.find((d) => {
      const tx = p.x + d;
      if (Math.abs(d) > p.w - 1.6) return false;
      // Distance cercle (rayon 0,56 m de l'espèce) au rectangle du bloc : le point doit rester hors de tout bloc.
      if (blk.some((b) => Math.hypot(Math.max(Math.abs(tx - b.x) - b.sx / 2, 0), Math.max(Math.abs(-8.5 - b.z) - b.sz / 2, 0)) < 0.56)) return false;
      return !list.some((s) => s.type !== kind && Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - tx) < 1.5);
    });
    if (dx === undefined) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.95 — placement en dur, en dernier : un emplacement libre de plus porte LE COFFRE, LE GLAS ou LE PANTHÉON à z = −8,5
  // (même effectif, aucun placement précédent effacé). Même règle de choix que la v1.94 : premier candidat à 1,5 m au moins de
  // toute autre apparition du niveau, à 1,6 m au moins du mur et hors de tout bloc de disposition.
  const forcedV195: [EnemyType, Record<number, EnemyType>, number[]][] = [
    ['coffre', V195_FORCED_COFFRE, [0.0, -1.2, 2.2, -4.8, 4.6, 6.2, 7.4, -8.2]],
    ['glas', V195_FORCED_GLAS, [3.3, 0.2, 4.4, -0.4, 6.0, -2.4, 7.2]],
    ['pantheon', V195_FORCED_PANTHEON, [-1.2, 0.0, 2.2, -4.8, 4.6, 6.8, -8.2]],
  ];
  for (const [kind, map, cands] of forcedV195) {
    if (!map[level]) continue;
    const dx = cands.find((d) => {
      const tx = p.x + d;
      if (Math.abs(d) > p.w - 1.6) return false;
      if (blk.some((b) => Math.hypot(Math.max(Math.abs(tx - b.x) - b.sx / 2, 0), Math.max(Math.abs(-8.5 - b.z) - b.sz / 2, 0)) < 0.56)) return false;
      return !list.some((s) => s.type !== kind && Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - tx) < 1.5);
    });
    if (dx === undefined) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  // v1.96 — placement en dur, en dernier : un emplacement libre de plus porte LA PERSIENNE, LA MONTÉE ou LE SIFFLET à z = −8,5
  // (même effectif, aucun placement précédent effacé). Règle de la v1.95 : premier candidat hors de tout bloc de disposition et
  // à 1,6 m au moins du mur ; l'écart aux autres apparitions de z = −8,5 est de 1,5 m, ramené à 1,2 m (deux rayons de 0,58 m)
  // sur la 6-05 L'HORLOGE MÈRE et la 6-08 LA DYNAMO, dont le rang de z = −8,5 est déjà saturé à 1,5 m près par les lots passés.
  const forcedV196: [EnemyType, Record<number, EnemyType>, number[]][] = [
    ['persienne', V196_FORCED_PERSIENNE, [0.0, -1.2, 2.2, -4.8, 4.6, 6.2, -8.2]],
    ['montee', V196_FORCED_MONTEE, [-6.2, 7.2, 3.8, -2.5, 0.0, 2.2, -4.8, 4.6, 6.8, -8.2]],
    ['sifflet', V196_FORCED_SIFFLET, [3.2, -6.2, 0.2, 4.4, -0.4, 6.0, -2.4, 7.2]],
  ];
  for (const [kind, map, cands] of forcedV196) {
    if (!map[level]) continue;
    const dx = cands.find((d) => {
      const tx = p.x + d;
      if (Math.abs(d) > p.w - 1.6) return false;
      if (blk.some((b) => Math.hypot(Math.max(Math.abs(tx - b.x) - b.sx / 2, 0), Math.max(Math.abs(-8.5 - b.z) - b.sz / 2, 0)) < 0.56)) return false;
      return !list.some((s) => s.type !== kind && Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - tx) < 1.2);
    });
    if (dx === undefined) continue;
    const fx = p.x + dx;
    const at = list.findIndex((s) => s.type !== 'malicious' && s.type !== 'croise' && !(s.z === -5.5 || (Math.abs(s.z + 8.5) < 0.01 && Math.abs(s.x - p.x) <= 9.8)));
    if (at >= 0) {
      list[at]!.type = kind;
      list[at]!.x = Number(fx.toFixed(2));
      list[at]!.z = -8.5;
    } else {
      list.push({ type: kind, x: Number(fx.toFixed(2)), y: 0, z: -8.5 });
    }
  }
  return list;
}

export class Level {
  readonly group = new THREE.Group();
  readonly checkpoints: Checkpoint[] = [];
  readonly destructibles: Destructible[] = [];
  /** v1.34 — 4-08 : l'ŒIL DE LA FAILLE du décor (centre de l'œil) et son groupe, repris par le boss 'faille'. */
  private failleEye: { x: number; y: number; z: number } | null = null;
  private failleEyeGroup: THREE.Group | null = null;
  /** v1.34 — 4-08 : la LENTILLE DE FAILLE, objet de la salle à casser pour aveugler le gardien. */
  private failleLens: Destructible | null = null;
  arenaClosed = false;
  /** COOP : porte du boss (miroir de l'hôte côté invité). */
  private bossGateClosed = false;
  grateBroken = false;
  private scene: THREE.Scene;
  private world: World;
  private tex: TextureSet;
  private fx: Fx;
  private hooks: LevelHooks;
  private mats: Map<string, THREE.MeshLambertMaterial> = new Map();
  private stdMats: Map<string, THREE.MeshStandardMaterial> = new Map();
  private decoMats: Map<string, THREE.Material> = new Map();
  private solidMeshes: { mesh: THREE.Mesh; kind: SurfaceKind; cast: boolean }[] = [];
  private heavyDeco: THREE.Object3D[] = [];
  /** Niveau en cours de construction (v1.23) : étiquette chaque objet, lampe et halo par niveau. */
  private buildLevel = 0;
  /** Lampes statiques par niveau (this.light) : seules celles du niveau actif éclairent (3 plus proches en HAUT). */
  private staticLights = new Map<number, THREE.PointLight[]>();
  /** Halos additifs (addGlow) étiquetés par niveau : niveau actif, coupés par distance et plafonnés (v1.23). */
  private glows: { sp: THREE.Sprite; lvl: number }[] = [];
  private glowPick: { sp: THREE.Sprite; d: number }[] = [];
  /** Rouages (v1.23) : spécifications instanciées par niveau et par couleur (une InstancedMesh chacune). */
  private gearSpecs: { level: number; x: number; y: number; z: number; radius: number; color: number; axis: 'x' | 'y' | 'z'; speed: number; phase: number }[] = [];
  private gearBatches: {
    level: number;
    mesh: THREE.InstancedMesh;
    specs: { x: number; y: number; z: number; radius: number; axis: 'x' | 'y' | 'z'; speed: number; phase: number }[];
  }[] = [];
  private gearGeoCache: { deco: THREE.BufferGeometry | null; hub: THREE.BufferGeometry | null } = { deco: null, hub: null };
  /** Buses de vapeur (v1.23) : parties instanciées par niveau (fût acier, collerette, anneau). */
  private steamSpecs: { level: number; x: number; y: number; z: number; color: number; glow: number }[] = [];
  private tmpM = new THREE.Matrix4();
  private tmpQ = new THREE.Quaternion();
  private tmpQ2 = new THREE.Quaternion();
  private tmpP = new THREE.Vector3();
  private tmpS = new THREE.Vector3();
  private gearAxisQ = {
    x: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2),
    y: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2),
    z: new THREE.Quaternion(),
  };
  private lightCands: THREE.PointLight[] = [];
  private quality: QualityLevel = 'medium';
  /** v1.40 : base d'environnement PBR des surfaces (1 en HAUT, 0,6 sinon), modulée par le scintillement lent. */
  private stdEnv = 0.6;
  private signTextures: THREE.CanvasTexture[] = [];
  private gate: THREE.Mesh | null = null;
  private gateBox: Box | null = null;
  private secretObject: THREE.Group | null = null;
  private secretFound = false;
  private collectibles: Collectible[] = [];
  /** Socle du LANCE-CUIVRE (v1.25) : salle cachée du 7-01. */
  private pickup: { level: number; pos: THREE.Vector3; mesh: THREE.Group; taken: boolean } | null = null;
  private copperOwned = false;
  private quoteFired = false;
  private room1Fired = false;
  private room2Fired = false;
  private arenaFired = false;
  private bossFired = false;
  private steamTimer = 0;
  private steamVents: THREE.Vector3[] = [];
  private bloodZones: BloodZone[] = [];
  private bloodPlanes: THREE.Mesh[] = [];
  private conveyorBelts: THREE.Mesh[] = [];
  private time = 0;
  private spinners: { obj: THREE.Object3D; speed: number }[] = [];
  /** v1.39 : décors animés — pièces suspendues (chaînes, bannières) qui se balancent et pistons qui pompent. */
  private swings: { obj: THREE.Object3D; amp: number; speed: number; phase: number; axis: 'x' | 'z' }[] = [];
  private bobs: { obj: THREE.Object3D; baseY: number; amp: number; speed: number; phase: number }[] = [];
  /** v1.39 : poussière dans les faisceaux de lumière (un seul Points pour toute la scène). */
  private shaftSpecs: { x: number; z: number; h: number; rTop: number; rBottom: number; color: number }[] = [];
  private shaftDust: THREE.Points | null = null;
  private shaftDustPos: Float32Array | null = null;
  private shaftDustBase: Float32Array | null = null;
  private shaftDustSeed: Float32Array | null = null;
  /** v1.39 : braises montantes (poussées de fumée chaude) au pied des murs des salles de braise. */
  private emberVents: { level: number; x: number; y: number; z: number; timer: number; period: number; color?: number }[] = [];
  /** v1.42 : néons, vitraux et braises lumineuses qui palpitent (matériau additif, cadence et scintillement propres). */
  private pulsers: { mat: THREE.MeshBasicMaterial; base: number; amp: number; speed: number; phase: number; flicker: number }[] = [];
  /** v1.43 : brume volumétrique légère — cônes additifs fusionnés par niveau (lampes, gueules). */
  private fogSpecs: { level: number; x: number; y: number; z: number; dx: number; dy: number; dz: number; len: number; r0: number; r1: number; color: number; strength: number }[] = [];
  private fogMat: THREE.ShaderMaterial | null = null;
  private fogMeshes: THREE.Mesh[] = [];
  /** v1.43 : zones poussiéreuses (faisceaux, nefs) et halo de poussière qui suit la caméra. */
  private dustZones: { level: number; x: number; z: number; r: number }[] = [];
  private dustHalo: THREE.Sprite | null = null;
  private dustAmt = 0;
  /** Buses de vapeur (v1.20) : position, niveau propriétaire et cadence du jet. */
  private steamJets: { level: number; x: number; y: number; z: number; timer: number; period: number }[] = [];
  /** Lampes à arc (v1.20) : PointLight locale du niveau actif dont l'intensité pulse. */
  private pulseLamps: { light: THREE.PointLight; base: number; speed: number; phase: number }[] = [];
  /** Dangers de salle (v1.22) : un type par chapitre, cycle avertissement → actif → repos (éteints en BAS). */
  private hazards: RoomHazardDef[] = [];
  /** Fumées légères (v1.22) : émissions périodiques des salles des chapitres 1 à 5 (coupées en BAS). */
  private smokeVents: { level: number; x: number; y: number; z: number; timer: number; period: number }[] = [];
  private steamPos = new THREE.Vector3();
  /** v1.56 : buses et fumées du décor indexées par niveau. */
  private jetsByLevel: Map<number, { level: number; x: number; y: number; z: number; timer: number; period: number }[]> | null = null;
  private smokeByLevel: Map<number, { level: number; x: number; y: number; z: number; timer: number; period: number }[]> | null = null;
  private barrierWall: Box | null = null;
  private bossGateBox: Box | null = null;
  private bossGateMesh: THREE.Mesh | null = null;
  private activeLevel = 0;
  /** v1.26 — Portes-herses des salles de boss de salle (ROOM_BOSSES), une par niveau concerné. */
  private roomDoors = new Map<number, { mesh: THREE.Mesh; box: Box | null; closedY: number; openY: number; closed: boolean }>();
  private puzzles = new Map<number, PuzzleState>();
  private procLights = new Map<number, THREE.PointLight[]>();
  /** v1.56 : halos du décor indexés par niveau (un seul niveau parcouru par image). */
  private glowsByLevel: Map<number, { sp: THREE.Sprite }[]> | null = null;
  /** Portes de chaque niveau (sas, arène, boss ou porte scellée), dans l'ordre de progression : écarts du MIROIR. */
  private levelDoors = new Map<number, MirrorDoorDef[]>();

  constructor(scene: THREE.Scene, world: World, tex: TextureSet, fx: Fx, hooks: LevelHooks) {
    this.scene = scene;
    this.world = world;
    this.tex = tex;
    this.fx = fx;
    this.hooks = hooks;
    scene.add(this.group);
    this.build();
  }

  // Recette de base d'une surface : texture procédurale, teinte et émission.
  private surfaceBase(kind: SurfaceKind): {
    map: THREE.CanvasTexture;
    normal: THREE.CanvasTexture | null;
    color: number;
    emissive: number;
    emissiveIntensity: number;
  } {
    const maps: Record<SurfaceKind, THREE.CanvasTexture> = {
      rust: this.tex.rust,
      concrete: this.tex.concrete,
      steel: this.tex.steel,
      grate: this.tex.grate,
      blood: this.tex.blood,
      hazard: this.tex.hazard,
      ember: this.tex.ember,
      tile: this.tex.tile,
      abyss: this.tex.abyss,
      brass: this.tex.brass,
      marble: this.tex.marble,
    };
    const colors: Record<SurfaceKind, number> = {
      rust: 0xffe9dc,
      concrete: 0xf5f1e9,
      steel: 0xe9f1f8,
      grate: 0xa0a6aa,
      blood: 0x8a0a12,
      hazard: 0xffffff,
      ember: 0xffffff,
      tile: 0xf0f8ff,
      abyss: 0xf2eaff,
      brass: 0xfff0d0,
      marble: 0xffffff,
    };
    const emissives: Record<SurfaceKind, number> = {
      rust: 0x0f0c0a,
      concrete: 0x0f0c0a,
      steel: 0x0f0c0a,
      grate: 0x0f0c0a,
      blood: 0x240004,
      hazard: 0x1b1202,
      ember: 0x3a0d03,
      tile: 0x07111b,
      abyss: 0x0a0616,
      brass: 0x100c06,
      marble: 0x0a0908,
    };
    const map = maps[kind];
    // v1.88 — passe visuelle : famille d'ambiances sombres du cuivre (indices 8, 9, 10 : NUIT DE BRAISES ÉTOUFFÉES, REFLUX DE
    // CUIVRE, SALLE DES VOLANTS) — le LAITON (blocs des dispositions, ponts de cuivre) prend une teinte de patine dosée par ambiance
    // (10 %, 14 %, 20 % vers 0x8fd8c0), et surfaceMat baisse son poli dans la même famille. Aucun décor retiré, aucune couleur
    // de mur, de sol ou de plafond touchée, aucun chiffre de gameplay touché.
    let color = colors[kind];
    if (kind === 'brass') {
      const amb = ambienceIndexForLevel(this.buildLevel);
      const patinaMix = amb === 8 ? 0.1 : amb === 9 ? 0.14 : amb === 10 ? 0.2 : 0;
      if (patinaMix > 0) color = new THREE.Color(color).lerp(new THREE.Color(0x8fd8c0), patinaMix).getHex();
    }
    return {
      map,
      normal: (map.userData as { normal?: THREE.CanvasTexture }).normal ?? null,
      color,
      emissive: emissives[kind],
      emissiveIntensity: kind === 'ember' ? 1.15 : 1,
    };
  }

  // Matériau allégé (qualité « bas ») : Lambert sans reflets.
  private mat(kind: SurfaceKind): THREE.MeshLambertMaterial {
    const existing = this.mats.get(kind);
    if (existing) return existing;
    const base = this.surfaceBase(kind);
    const m = new THREE.MeshLambertMaterial({
      map: base.map,
      color: base.color,
      emissive: base.emissive,
      emissiveIntensity: base.emissiveIntensity,
      flatShading: true,
      transparent: kind === 'grate',
      alphaTest: kind === 'grate' ? 0.35 : 0,
      side: THREE.DoubleSide,
    });
    this.mats.set(kind, m);
    return m;
  }

  // Matériau PBR (qualités moyenne / haute) : reflets d'environnement, métaux, rugosité, relief.
  private surfaceMat(kind: SurfaceKind): THREE.Material {
    if (this.quality === 'low') return this.mat(kind);
    const existing = this.stdMats.get(kind);
    if (existing) return existing;
    const base = this.surfaceBase(kind);
    const p = SURFACE_PBR[kind];
    // v1.88 — passe visuelle : le laiton de la famille cuivre (ambiances 8, 9 et 10 : NUIT DE BRAISES ÉTOUFFÉES, REFLUX DE
    // CUIVRE, SALLE DES VOLANTS) est un peu plus mat et réfléchit un peu moins, dosé par ambiance (rugosité +0,04 / +0,07 /
    // +0,10 ; reflets × 0,94 / 0,90 / 0,86) : la patine de surfaceBase se voit.
    let rough = p.rough;
    let env = p.env;
    if (kind === 'brass') {
      const amb = ambienceIndexForLevel(this.buildLevel);
      if (amb === 8) {
        rough = p.rough + 0.04;
        env = p.env * 0.94;
      } else if (amb === 9) {
        rough = p.rough + 0.07;
        env = p.env * 0.9;
      } else if (amb === 10) {
        rough = p.rough + 0.1;
        env = p.env * 0.86;
      }
    }
    const m = new THREE.MeshStandardMaterial({
      map: base.map,
      normalMap: base.normal,
      normalScale: new THREE.Vector2(p.normal, p.normal),
      color: base.color,
      emissive: base.emissive,
      emissiveIntensity: base.emissiveIntensity,
      roughness: rough,
      metalness: p.metal,
      envMapIntensity: this.quality === 'high' ? env : env * 0.65,
      flatShading: true,
      transparent: kind === 'grate',
      alphaTest: kind === 'grate' ? 0.35 : 0,
      side: THREE.DoubleSide,
    });
    this.stdMats.set(kind, m);
    return m;
  }

  /** Applique la qualité graphique : PBR + ombres portées en « haut », décor dense masqué en « bas ». */
  setQuality(q: QualityLevel): void {
    if (this.quality === q) return;
    this.quality = q;
    const hi = q === 'high';
    const std = q !== 'low';
    for (const s of this.solidMeshes) {
      s.mesh.material = this.surfaceMat(s.kind);
      s.mesh.castShadow = hi && s.cast;
      s.mesh.receiveShadow = hi;
    }
    this.stdEnv = hi ? 1 : 0.6;
    for (const m of this.stdMats.values()) m.envMapIntensity = this.stdEnv;
    // v1.23 : lampes statiques et halos du seul niveau actif (le plafond de 3 lampes en HAUT est appliqué par update).
    for (const [lvl, lights] of this.staticLights) {
      const on = lvl === this.activeLevel;
      for (const l of lights) l.visible = on;
    }
    for (const g of this.glows) g.sp.visible = g.lvl === this.activeLevel;
    // Les décors unis suivent la qualité (Standard avec reflets, ou Lambert allégé).
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        const mat = obj.material as THREE.Material;
        const data = mat.userData as { deco?: boolean; decoColor?: number; decoBasic?: boolean };
        if (data && data.deco) {
          obj.material = this.decoMat(data.decoColor ?? 0xffffff, data.decoBasic === true);
        }
      }
    });
    for (const o of this.heavyDeco) {
      o.visible = std && Number(o.userData.lvl ?? 0) === this.activeLevel;
      if (!std) continue;
      o.traverse((c) => {
        if (c instanceof THREE.Mesh) {
          c.castShadow = hi && c.userData.noShadow !== true;
          c.receiveShadow = hi;
        }
      });
    }
  }

  getQuality(): QualityLevel {
    return this.quality;
  }

  // Matériau uni mis en cache pour les objets décoratifs (évite des dizaines de matériaux).
  private decoMat(color: number, basic = false): THREE.Material {
    const std = this.quality !== 'low';
    const key = `${basic ? 'b' : std ? 's' : 'l'}:${color}`;
    const cached = this.decoMats.get(key);
    if (cached) return cached;
    let mat: THREE.Material;
    if (basic) mat = new THREE.MeshBasicMaterial({ color });
    else if (std)
      mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.46,
        metalness: 0.46,
        envMapIntensity: this.quality === 'high' ? 1.05 : 0.6,
        flatShading: true,
      });
    else mat = new THREE.MeshLambertMaterial({ color, emissive: 0x0b0d10, flatShading: true });
    mat.userData.deco = true;
    mat.userData.decoColor = color;
    mat.userData.decoBasic = basic;
    this.decoMats.set(key, mat);
    return mat;
  }

  private glowMat(color: number, opacity: number): THREE.SpriteMaterial {
    return new THREE.SpriteMaterial({
      map: this.tex.glow,
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }

  // Solide : mesh + collider AABB.
  private solid(
    cx: number,
    baseY: number,
    cz: number,
    sx: number,
    sy: number,
    sz: number,
    kind: SurfaceKind = 'rust',
    collide = true,
    tag = 'world',
  ): { mesh: THREE.Mesh; box: Box | null } {
    const geo = new THREE.BoxGeometry(sx, sy, sz);
    // Densitée de texture homogène sur toutes les faces.
    const uv = geo.attributes.uv;
    const dims: [number, number][] = [
      [sz, sy],
      [sz, sy],
      [sx, sz],
      [sx, sz],
      [sx, sy],
      [sx, sy],
    ];
    for (let f = 0; f < 6; f++) {
      const d = dims[f]!;
      for (let k = 0; k < 4; k++) {
        const i = f * 4 + k;
        uv.setXY(i, uv.getX(i) * Math.max(1, d[0] / 3), uv.getY(i) * Math.max(1, d[1] / 3));
      }
    }
    uv.needsUpdate = true;
    const mesh = new THREE.Mesh(geo, this.surfaceMat(kind));
    mesh.position.set(cx, baseY + sy / 2, cz);
    const hi = this.quality === 'high';
    // Les grandes dalles (sols, plafonds) reçoivent les ombres mais n'en projettent pas.
    const slab = sy <= 0.62 && (sx > 5 || sz > 5);
    // v1.26 : étiquette de niveau et d'origine pour la fusion statique (mergeStaticGeometry).
    mesh.userData.lvl = this.buildLevel;
    mesh.userData.solidKind = kind;
    mesh.userData.solidCast = !slab;
    mesh.receiveShadow = hi;
    mesh.castShadow = hi && !slab;
    if (sy > 0.05) this.solidMeshes.push({ mesh, kind, cast: !slab });
    this.group.add(mesh);
    let box: Box | null = null;
    if (collide) {
      box = this.world.addBox(
        new THREE.Vector3(cx - sx / 2, baseY, cz - sz / 2),
        new THREE.Vector3(cx + sx / 2, baseY + sy, cz + sz / 2),
        tag,
      );
    }
    return { mesh, box };
  }

  private wallX(x: number, z0: number, z1: number, y0: number, height: number, kind: SurfaceKind = 'rust'): void {
    const len = Math.abs(z1 - z0);
    this.solid(x, y0, (z0 + z1) / 2, 0.6, height, len, kind);
  }

  private wallZ(z: number, x0: number, x1: number, y0: number, height: number, kind: SurfaceKind = 'rust'): void {
    const len = Math.abs(x1 - x0);
    this.solid((x0 + x1) / 2, y0, z, len, height, 0.6, kind);
  }

  private floor(x0: number, x1: number, z0: number, z1: number, y: number, kind: SurfaceKind = 'concrete'): void {
    this.solid((x0 + x1) / 2, y - 0.6, (z0 + z1) / 2, Math.abs(x1 - x0), 0.6, Math.abs(z1 - z0), kind);
  }

  private ceiling(x0: number, x1: number, z0: number, z1: number, y: number, kind: SurfaceKind = 'concrete'): void {
    this.solid((x0 + x1) / 2, y, (z0 + z1) / 2, Math.abs(x1 - x0), 0.5, Math.abs(z1 - z0), kind);
  }

  private light(pos: THREE.Vector3, color: number, intensity: number, distance: number): void {
    const l = new THREE.PointLight(color, intensity, distance, 1.8);
    l.position.copy(pos);
    // v1.23 : lumière rattachée au niveau en construction ; seules les lampes du niveau actif éclairent.
    l.visible = false;
    const lvl = this.buildLevel;
    const list = this.staticLights.get(lvl) ?? [];
    list.push(l);
    this.staticLights.set(lvl, list);
    this.group.add(l);
  }

  private decoPipe(x: number, y: number, z: number, length: number, radius: number, axis: 'x' | 'y' | 'z'): void {
    const geo = new THREE.CylinderGeometry(radius, radius, length, 6);
    const mesh = new THREE.Mesh(geo, this.surfaceMat('steel'));
    if (axis === 'x') mesh.rotation.z = Math.PI / 2;
    if (axis === 'z') mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    this.group.add(mesh);
  }

  // ------------------------------------------------------- DÉCOR & LUMIÈRES
  private addGlow(x: number, y: number, z: number, color: number, sx: number, sy = sx, opacity = 0.42): THREE.Sprite {
    const sp = new THREE.Sprite(this.glowMat(color, opacity));
    sp.position.set(x, y, z);
    sp.scale.set(sx, sy, 1);
    sp.userData.glowBase = opacity;
    this.group.add(sp);
    // v1.23 : halo étiqueté par niveau (coupé hors niveau actif, par distance et plafonné dans update).
    this.glows.push({ sp, lvl: this.buildLevel });
    return sp;
  }

  // Crâne d'or voxel : petit trophée lumineux posé sur une plateforme secrète.
  private makeSkull(color: number): THREE.Group {
    const g = new THREE.Group();
    const gold = new THREE.MeshBasicMaterial({ color });
    const light = new THREE.MeshBasicMaterial({ color: 0xfff0b0 });
    const dark = new THREE.MeshBasicMaterial({ color: 0x140d06 });
    const add = (sx: number, sy: number, sz: number, x: number, y: number, z: number, mat: THREE.Material): void => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
      m.position.set(x, y, z);
      g.add(m);
    };
    add(0.46, 0.34, 0.42, 0, 0.43, 0, gold);
    add(0.3, 0.16, 0.34, 0, 0.16, 0.03, gold);
    add(0.4, 0.06, 0.05, 0, 0.57, 0.22, light);
    add(0.1, 0.1, 0.05, -0.11, 0.43, 0.22, dark);
    add(0.1, 0.1, 0.05, 0.11, 0.43, 0.22, dark);
    add(0.05, 0.06, 0.05, 0, 0.31, 0.23, dark);
    return g;
  }

  // Crâne d'or : posé, en cage ou enfermé dans une caisse ; le halo suit le crâne.
  private addSkull(
    level: number,
    kind: SecretKind,
    x: number,
    baseY: number,
    z: number,
    locked: boolean,
    challenge: SecretChallenge | null = null,
  ): Collectible {
    const skull = this.makeSkull(0xffd24a);
    skull.position.set(x, baseY, z);
    const halo = this.addGlow(x, baseY + 0.61, z, 0xffc83a, 2.4, 2.4, 0.42);
    this.group.remove(halo);
    halo.position.set(0, 0.61, 0);
    skull.add(halo);
    skull.visible = false;
    this.group.add(skull);
    const c: Collectible = { level, kind, pos: new THREE.Vector3(x, baseY + 0.53, z), mesh: skull, taken: false, locked, hinted: false, challenge };
    this.collectibles.push(c);
    return c;
  }

  // Sceau doré : octaèdre flottant à abattre pour ouvrir une cage.
  private addGoldSeal(x: number, y: number, z: number): GoldSeal {
    const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), new THREE.MeshBasicMaterial({ color: 0xffd24a }));
    mesh.position.set(x, y, z);
    const halo = this.addGlow(x, y, z, 0xffc83a, 2.0, 2.0, 0.35);
    this.group.remove(halo);
    halo.position.set(0, 0, 0);
    mesh.add(halo);
    mesh.visible = false;
    this.group.add(mesh);
    // hp non nul : les tirs déclenchent onWorldHit, puis damageBox intercepte le sceau. Non solide : on le traverse.
    const box = this.world.addBox(
      new THREE.Vector3(x - 0.55, y - 0.55, z - 0.55),
      new THREE.Vector3(x + 0.55, y + 0.55, z + 0.55),
      'gold-seal',
      1,
      false,
    );
    box.alive = false;
    return { mesh, box, hit: false };
  }

  // Cage dorée : barreaux autour de l'emplacement du crâne.
  private makeCage(): THREE.Group {
    const g = new THREE.Group();
    const gold = new THREE.MeshBasicMaterial({ color: 0xffd24a });
    const dark = new THREE.MeshBasicMaterial({ color: 0x9a6a12 });
    const add = (sx: number, sy: number, sz: number, x: number, y: number, z: number, mat: THREE.Material): void => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
      m.position.set(x, y, z);
      g.add(m);
    };
    add(1.5, 0.1, 1.5, 0, 0.05, 0, dark);
    add(1.5, 0.1, 1.5, 0, 1.45, 0, gold);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) add(0.12, 1.4, 0.12, sx * 0.69, 0.75, sz * 0.69, gold);
    }
    for (const t of [-0.34, 0, 0.34]) {
      add(0.07, 1.3, 0.07, t, 0.75, 0.69, dark);
      add(0.07, 1.3, 0.07, t, 0.75, -0.69, dark);
      add(0.07, 1.3, 0.07, 0.69, 0.75, t, dark);
      add(0.07, 1.3, 0.07, -0.69, 0.75, t, dark);
    }
    const halo = new THREE.Sprite(this.glowMat(0xffc83a, 0.3));
    halo.scale.set(2.8, 2.2, 1);
    halo.position.set(0, 0.8, 0);
    g.add(halo);
    g.visible = false;
    return g;
  }

  // Herse de cuivre scellée (v1.24, chapitre 7) : cadre de cuivre et barreaux de herse autour du crâne.
  private makeCopperHerse(): THREE.Group {
    const g = new THREE.Group();
    const copper = new THREE.MeshBasicMaterial({ color: 0xd98a4a });
    const dark = new THREE.MeshBasicMaterial({ color: 0x6a3a16 });
    const glow = new THREE.MeshBasicMaterial({ color: 0x7dffc8 });
    const add = (sx: number, sy: number, sz: number, x: number, y: number, z: number, mat: THREE.Material): void => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
      m.position.set(x, y, z);
      g.add(m);
    };
    add(1.7, 0.12, 1.7, 0, 0.06, 0, dark);
    add(1.7, 0.12, 1.7, 0, 1.62, 0, copper);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) add(0.16, 1.56, 0.16, sx * 0.78, 0.8, sz * 0.78, copper);
    }
    // Barreaux de herse et liseré vert-de-gris.
    for (const t of [-0.42, -0.14, 0.14, 0.42]) {
      add(0.09, 1.4, 0.09, t, 0.8, 0.78, dark);
      add(0.09, 1.4, 0.09, t, 0.8, -0.78, dark);
      add(0.09, 1.4, 0.09, 0.78, 0.8, t, dark);
      add(0.09, 1.4, 0.09, -0.78, 0.8, t, dark);
    }
    add(1.3, 0.06, 0.06, 0, 1.2, 0.8, glow);
    add(1.3, 0.06, 0.06, 0, 0.42, 0.8, glow);
    const halo = new THREE.Sprite(this.glowMat(0xffc060, 0.3));
    halo.scale.set(2.8, 2.2, 1);
    halo.position.set(0, 0.9, 0);
    g.add(halo);
    g.visible = false;
    return g;
  }

  // Caisse dorée : mesh unique (centre = position) avec sangles et halo ; trois tirs ou une explosion.
  private makeGoldCrate(): THREE.Mesh {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), new THREE.MeshBasicMaterial({ color: 0xffd24a }));
    const dark = new THREE.MeshBasicMaterial({ color: 0x9a6a12 });
    const band = new THREE.BoxGeometry(1.58, 0.16, 1.58);
    for (const y of [-0.75, 0.75]) {
      const b = new THREE.Mesh(band, dark);
      b.position.set(0, y, 0);
      mesh.add(b);
    }
    const post = new THREE.BoxGeometry(0.16, 1.5, 0.16);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const p = new THREE.Mesh(post, dark);
        p.position.set(sx * 0.72, 0, sz * 0.72);
        mesh.add(p);
      }
    }
    const halo = new THREE.Sprite(this.glowMat(0xffc83a, 0.32));
    halo.scale.set(3.4, 3.4, 1);
    mesh.add(halo);
    mesh.visible = false;
    return mesh;
  }

  // Défi réussi : la cage s'ouvre ou la caisse libère le crâne, qui devient ramassable.
  private unlockSecret(c: Collectible): void {
    if (!c.locked) return;
    c.locked = false;
    const ch = c.challenge;
    if (ch) {
      if (ch.cage) ch.cage.visible = false;
      if (ch.cageBox) ch.cageBox.alive = false;
      for (const s of ch.seals) {
        s.hit = true;
        s.box.alive = false;
        s.mesh.visible = false;
      }
      if (ch.crate) {
        ch.crate.hp = 0;
        ch.crate.box.alive = false;
        ch.crate.mesh.visible = false;
      }
    }
    c.mesh.visible = c.level === this.activeLevel && !c.taken;
    this.fx.ring(c.pos.clone().setY(c.pos.y - 0.3), 3.6);
    this.fx.sparks(c.pos.clone(), new THREE.Vector3(0, 1, 0), 18, 0xffd24a);
    this.hooks.onSecretUnlocked(c.level, c.kind);
  }

  /** v1.43 : enregistre un volume de brume (cône additif le long de `dir`, du rayon r0 au rayon r1). */
  private fogVolume(x: number, y: number, z: number, dx: number, dy: number, dz: number, len: number, r0: number, r1: number, color: number, strength: number): void {
    this.fogSpecs.push({ level: this.buildLevel, x, y, z, dx, dy, dz, len, r0, r1, color, strength });
  }

  /** v1.43 : zone poussiéreuse d'un niveau (le halo de poussière s'allume quand la caméra y entre). */
  private dustZone(x: number, z: number, r: number): void {
    this.dustZones.push({ level: this.buildLevel, x, z, r });
  }

  // v1.43 : fusionne les volumes de brume en un maillage additif par niveau (un appel de dessin par niveau actif).
  // Le shader éclaire les bords du cône (rim) et éteint la brume loin de la source : lecture volumétrique, coût minime.
  private finalizeFog(): void {
    if (this.fogSpecs.length === 0) return;
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `attribute float fade;
varying vec3 vColor;
varying float vFade;
varying vec3 vN;
varying vec3 vV;
void main() {
  vColor = color;
  vFade = fade;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,
      fragmentShader: `uniform float uTime;
varying vec3 vColor;
varying float vFade;
varying vec3 vN;
varying vec3 vV;
void main() {
  float rim = 1.0 - abs(dot(normalize(vN), normalize(vV)));
  // Brume légère : bords du cône plus denses, cœur presque transparent ; jamais un volume plein.
  float a = vFade * (0.12 + 0.88 * rim) * 0.42 * (0.9 + 0.1 * sin(uTime * 0.9 + vFade * 6.0));
  if (!gl_FrontFacing) a *= 0.55;
  gl_FragColor = vec4(vColor * a, 1.0);
}`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexColors: true,
    });
    this.fogMat = mat;
    const byLevel = new Map<number, typeof this.fogSpecs>();
    for (const s of this.fogSpecs) {
      const arr = byLevel.get(s.level) ?? [];
      arr.push(s);
      byLevel.set(s.level, arr);
    }
    const segs = 9;
    const rings = 4;
    const dir = new THREE.Vector3();
    const up = new THREE.Vector3();
    const u = new THREE.Vector3();
    const v = new THREE.Vector3();
    for (const [level, specs] of byLevel) {
      const pos: number[] = [];
      const nor: number[] = [];
      const col: number[] = [];
      const fad: number[] = [];
      const c = new THREE.Color();
      for (const s of specs) {
        dir.set(s.dx, s.dy, s.dz).normalize();
        if (Math.abs(dir.y) > 0.95) up.set(1, 0, 0);
        else up.set(0, 1, 0);
        u.crossVectors(dir, up).normalize();
        v.crossVectors(dir, u).normalize();
        c.set(s.color).multiplyScalar(s.strength * 0.5);
        const P = (t: number, a: number, out: THREE.Vector3): THREE.Vector3 => {
          const rad = s.r0 + (s.r1 - s.r0) * t;
          const ox = Math.cos(a) * rad;
          const oy = Math.sin(a) * rad;
          return out.set(
            s.x + dir.x * s.len * t + u.x * ox + v.x * oy,
            s.y + dir.y * s.len * t + u.y * ox + v.y * oy,
            s.z + dir.z * s.len * t + u.z * ox + v.z * oy,
          );
        };
        const N = (a: number, out: THREE.Vector3): THREE.Vector3 => {
          const ox = Math.cos(a);
          const oy = Math.sin(a);
          return out.set(u.x * ox + v.x * oy, u.y * ox + v.y * oy, u.z * ox + v.z * oy);
        };
        const pA = new THREE.Vector3();
        const pB = new THREE.Vector3();
        const pC = new THREE.Vector3();
        const nA = new THREE.Vector3();
        const nB = new THREE.Vector3();
        const push = (p: THREE.Vector3, n: THREE.Vector3, t: number): void => {
          pos.push(p.x, p.y, p.z);
          nor.push(n.x, n.y, n.z);
          col.push(c.r, c.g, c.b);
          fad.push(Math.pow(1 - t, 1.6));
        };
        for (let j = 0; j < rings - 1; j++) {
          const t0 = j / (rings - 1);
          const t1 = (j + 1) / (rings - 1);
          for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2;
            const a1 = ((i + 1) / segs) * Math.PI * 2;
            P(t0, a0, pA);
            P(t1, a0, pB);
            P(t1, a1, pC);
            N(a0, nA);
            N(a1, nB);
            push(pA, nA, t0);
            push(pB, nA, t1);
            push(pC, nB, t1);
            P(t0, a1, pC);
            push(pA, nA, t0);
            push(pB, nB, t1);
            push(pC, nB, t0);
          }
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
      geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3));
      geo.setAttribute('fade', new THREE.BufferAttribute(new Float32Array(fad), 1));
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.userData.lvl = level;
      mesh.userData.noShadow = true;
      mesh.renderOrder = 3;
      mesh.visible = false;
      this.group.add(mesh);
      this.heavyDeco.push(mesh);
      this.fogMeshes.push(mesh);
    }
  }

  // v1.43 : halo de poussière qui suit la caméra quand elle traverse une zone poussiéreuse (un seul sprite).
  private updateDustHalo(dt: number, playerPos: THREE.Vector3): void {
    if (this.fogMat) this.fogMat.uniforms.uTime!.value = this.time;
    let inZone = false;
    for (const dz of this.dustZones) {
      if (dz.level !== this.activeLevel) continue;
      const dx = playerPos.x - dz.x;
      const dzz = playerPos.z - dz.z;
      if (dx * dx + dzz * dzz < dz.r * dz.r) {
        inZone = true;
        break;
      }
    }
    const target = inZone && this.quality !== 'low' ? 1 : 0;
    this.dustAmt = damp(this.dustAmt, target, 1.6, dt);
    if (this.dustAmt < 0.01 && !inZone) {
      if (this.dustHalo && this.dustHalo.visible) this.dustHalo.visible = false;
      return;
    }
    if (!this.dustHalo) {
      const sp = new THREE.Sprite(this.glowMat(0xffe2b8, 0.09));
      sp.scale.set(11, 11, 1);
      sp.renderOrder = 2;
      this.scene.add(sp);
      this.dustHalo = sp;
    }
    const ch = Math.floor(this.activeLevel / LEVELS_PER_CHAPTER);
    const tint = [0xffb070, 0xffd890, 0xff9a50, 0xb48cff, 0xffe6b8, 0x9ae8e0, 0xffc080][clamp(ch, 0, 6)]!;
    const mat = this.dustHalo.material as THREE.SpriteMaterial;
    mat.color.setHex(tint);
    mat.opacity = 0.085 * this.dustAmt * (0.9 + 0.1 * Math.sin(this.time * 0.8));
    this.dustHalo.position.set(playerPos.x, playerPos.y + 1.55, playerPos.z);
    const sc = 10.5 + Math.sin(this.time * 0.5) * 1.2;
    this.dustHalo.scale.set(sc, sc, 1);
    this.dustHalo.visible = true;
  }

  // Luminaire suspendu : boîtier sombre, dalle émissive et halo additif (faux bloom).
  private ceilLight(
    x: number,
    y: number,
    z: number,
    color: number,
    length = 2.6,
    axis: 'x' | 'z' = 'x',
    glow = 1,
  ): void {
    const sx = axis === 'x' ? length + 0.45 : 0.62;
    const sz = axis === 'x' ? 0.62 : length + 0.45;
    const housing = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.2, sz), this.decoMat(0x181d22));
    housing.position.set(x, y, z);
    this.group.add(housing);
    const lx = axis === 'x' ? length : 0.3;
    const lz = axis === 'x' ? 0.3 : length;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(lx, 0.08, lz), this.decoMat(color, true));
    panel.position.set(x, y - 0.13, z);
    this.group.add(panel);
    // Collerettes aux extrémités.
    for (const s of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(axis === 'x' ? 0.2 : 0.7, 0.26, axis === 'x' ? 0.7 : 0.2), this.decoMat(0x353e46));
      cap.position.set(x + (axis === 'x' ? s * (length / 2 + 0.12) : 0), y - 0.02, z + (axis === 'x' ? 0 : s * (length / 2 + 0.12)));
      this.group.add(cap);
    }
    this.addGlow(x, y - 0.6, z, color, length * 1.9 * glow, 2.1 * glow, 0.34);
    // v1.43 : brume légère sous le luminaire (cône additif, la source d'abord puis l'extinction).
    this.fogVolume(x, y - 0.16, z, 0, -1, 0, 3.4, Math.min(0.55, length * 0.22 + 0.2), Math.min(2.7, length * 0.7 + 0.9), color, 0.15 * glow);
  }

  // Barre lumineuse fine (mur, plafond, bord de plateforme).
  private lightBar(x: number, y: number, z: number, sx: number, sy: number, sz: number, color: number, opacity = 1): THREE.Mesh {
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: opacity < 1,
      opacity,
      blending: opacity < 1 ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: opacity >= 1,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
    mesh.position.set(x, y, z);
    mesh.userData.noShadow = true;
    // v1.35 : les barres lumineuses immobiles d'un même niveau sont fusionnées par teinte et opacité
    // dans mergeStaticGeometry (un seul appel de dessin par famille au lieu d'un par barre).
    mesh.userData.lightBar = `${color}|${opacity}`;
    mesh.userData.lvl = this.buildLevel;
    this.group.add(mesh);
    return mesh;
  }

  // Bande de sol décorative, posée juste au-dessus du sol (aucune collision).
  private floorBand(x0: number, x1: number, z0: number, z1: number, kind: SurfaceKind, y = 0): void {
    this.solid((x0 + x1) / 2, y + 0.012, (z0 + z1) / 2, Math.abs(x1 - x0), 0.024, Math.abs(z1 - z0), kind, false);
  }

  // Nervures verticales sur un mur latéral (x constant).
  private ribsAtX(x: number, z0: number, z1: number, y0: number, height: number, step: number, kind: SurfaceKind = 'steel'): void {
    const a = Math.min(z0, z1);
    const b = Math.max(z0, z1);
    for (let z = a + step * 0.5; z < b; z += step) {
      this.solid(x, y0, z, 0.3, height, 0.62, kind, false);
    }
  }

  // Nervures verticales sur un mur transversal (z constant).
  private ribsAtZ(z: number, x0: number, x1: number, y0: number, height: number, step: number, kind: SurfaceKind = 'steel'): void {
    const a = Math.min(x0, x1);
    const b = Math.max(x0, x1);
    for (let x = a + step * 0.5; x < b; x += step) {
      this.solid(x, y0, z, 0.62, height, 0.3, kind, false);
    }
  }

  // Poutre de plafond (traverse décorative).
  private roofBeam(x: number, y: number, z: number, width: number, kind: SurfaceKind = 'steel'): void {
    this.solid(x, y, z, width, 0.42, 0.46, kind, false);
    // Goussets d'extrémité.
    this.solid(x - width / 2 + 0.5, y - 0.45, z, 0.5, 0.5, 0.62, kind, false);
    this.solid(x + width / 2 - 0.5, y - 0.45, z, 0.5, 0.5, 0.62, kind, false);
  }

  // ------------------------------------------------- HABILLAGE DES SALLES (v1.16)
  private trackHeavy<T extends THREE.Object3D>(o: T): T {
    o.userData.lvl = this.buildLevel;
    if (this.quality === 'low') o.visible = false;
    else o.visible = this.buildLevel === this.activeLevel;
    if (this.quality === 'high') {
      o.traverse((c) => {
        if (c instanceof THREE.Mesh) {
          if (c.userData.noShadow !== true) c.castShadow = true;
          c.receiveShadow = true;
        }
      });
    }
    this.heavyDeco.push(o);
    return o;
  }

  // Rouage décoratif (v1.19) : jante, dents et moyeu qui tournent lentement autour de leur axe
  // ("x" ou "z" pour un rouage mural, "y" pour un plateau posé au sol). Réutilisé dans la halle
  // de la Machine-Monde et dans ses salles procédurales. Aucune collision.
  // Rouage décoratif (v1.19, réécrit v1.23) : jante, dents, rayons et moyeu. Les pièces sont fusionnées
  // en une géométrie unique de rayon 1, puis TOUS les rouages d'un niveau sont dessinés par instancing
  // (une InstancedMesh par niveau et par couleur de décor, plus une pour les moyeux acier) : 1 à 2 draw
  // calls par niveau au lieu d'environ 18 par rouage. La rotation est mise à jour par updateGears().
  private gearWheel(x: number, y: number, z: number, radius: number, color: number, axis: 'x' | 'y' | 'z', speed: number): void {
    this.gearSpecs.push({
      level: this.buildLevel,
      x,
      y,
      z,
      radius,
      color,
      axis,
      speed,
      phase: (x * 0.31 + z * 0.17) % (Math.PI * 2),
    });
  }

  /** Fusionne des pièces géométriques (transformation locale appliquée) en une seule BufferGeometry non indexée. */
  private mergeParts(parts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[]): THREE.BufferGeometry | null {
    const geos: THREE.BufferGeometry[] = [];
    for (const p of parts) {
      const g0 = p.geo.index ? p.geo.toNonIndexed() : p.geo.clone();
      if (p.matrix) g0.applyMatrix4(p.matrix);
      for (const name of Object.keys(g0.attributes)) {
        if (name !== 'position' && name !== 'normal' && name !== 'uv') g0.deleteAttribute(name);
      }
      if (!g0.attributes.normal) g0.computeVertexNormals();
      if (!g0.attributes.uv) {
        const count = g0.attributes.position.count;
        g0.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      }
      geos.push(g0);
    }
    if (geos.length === 0) return null;
    const merged = mergeGeometries(geos, false);
    for (const gg of geos) gg.dispose();
    if (merged) merged.computeBoundingSphere();
    return merged;
  }

  /** Géométries unitaires d'un rouage (rayon 1, plan XY, axe Z) : décor fusionné et moyeu. */
  private gearUnitGeos(): { deco: THREE.BufferGeometry; hub: THREE.BufferGeometry } {
    if (this.gearGeoCache.deco && this.gearGeoCache.hub) {
      return { deco: this.gearGeoCache.deco, hub: this.gearGeoCache.hub };
    }
    const parts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
    const put = (geo: THREE.BufferGeometry, px: number, py: number, pz: number, rz = 0): void => {
      this.tmpQ.setFromAxisAngle(new THREE.Vector3(0, 0, 1), rz);
      this.tmpP.set(px, py, pz);
      this.tmpS.set(1, 1, 1);
      parts.push({ geo, matrix: new THREE.Matrix4().compose(this.tmpP, this.tmpQ, this.tmpS) });
    };
    put(new THREE.TorusGeometry(0.78, 0.1, 6, 20), 0, 0, 0);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      put(new THREE.BoxGeometry(0.24, 0.2, 0.3), Math.cos(a) * 0.94, Math.sin(a) * 0.94, 0, a);
      if (i % 3 === 0) put(new THREE.BoxGeometry(0.62, 0.12, 0.14), Math.cos(a) * 0.44, Math.sin(a) * 0.44, 0, a);
    }
    const deco = this.mergeParts(parts)!;
    const hubSrc = new THREE.CylinderGeometry(0.32, 0.32, 0.34, 10).rotateX(Math.PI / 2);
    const hub = hubSrc.index ? hubSrc.toNonIndexed() : hubSrc;
    hubSrc.dispose();
    hub.computeBoundingSphere();
    this.gearGeoCache = { deco, hub };
    return { deco, hub };
  }

  /** v1.23 : construit les lots instanciés (rouages, buses de vapeur) à la fin de la construction du monde. */
  private finalizeInstancing(): void {
    const hi = this.quality === 'high';
    const std = this.quality !== 'low';
    // v1.39 : poussière en suspension dans les faisceaux de lumière (un seul Points, dérive CPU).
    if (this.shaftSpecs.length > 0) {
      const per = 22;
      const n = this.shaftSpecs.length * per;
      const pos = new Float32Array(n * 3);
      const base = new Float32Array(n * 3);
      const seed = new Float32Array(n * 2);
      const col = new Float32Array(n * 3);
      const c = new THREE.Color();
      let k = 0;
      for (const s of this.shaftSpecs) {
        c.set(s.color);
        for (let i = 0; i < per; i++) {
          const y = 0.5 + Math.random() * (s.h * 0.9);
          const rad = (s.rTop + (s.rBottom - s.rTop) * (y / s.h)) * 0.82 * Math.sqrt(Math.random());
          const a = Math.random() * Math.PI * 2;
          const px = s.x + Math.cos(a) * rad;
          const pz = s.z + Math.sin(a) * rad;
          base[k * 3] = px;
          base[k * 3 + 1] = y;
          base[k * 3 + 2] = pz;
          pos[k * 3] = px;
          pos[k * 3 + 1] = y;
          pos[k * 3 + 2] = pz;
          seed[k * 2] = Math.random() * Math.PI * 2;
          seed[k * 2 + 1] = 0.5 + Math.random() * 0.8;
          const b = 0.55 + Math.random() * 0.45;
          col[k * 3] = c.r * b;
          col[k * 3 + 1] = c.g * b;
          col[k * 3 + 2] = c.b * b;
          k++;
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 900);
      const mat = new THREE.PointsMaterial({
        map: this.tex.glow,
        size: 0.085,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.6,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.shaftDust = new THREE.Points(geo, mat);
      this.shaftDust.frustumCulled = false;
      this.group.add(this.shaftDust);
      this.shaftDustPos = pos;
      this.shaftDustBase = base;
      this.shaftDustSeed = seed;
    }
    // ---- Rouages : InstancedMesh par niveau et par couleur (décor) + moyeux acier par niveau.
    const gg = this.gearUnitGeos();
    const byLevel = new Map<number, typeof this.gearSpecs>();
    for (const s of this.gearSpecs) {
      const arr = byLevel.get(s.level) ?? [];
      arr.push(s);
      byLevel.set(s.level, arr);
    }
    for (const [level, specs] of byLevel) {
      const byColor = new Map<number, typeof specs>();
      for (const s of specs) {
        const arr = byColor.get(s.color) ?? [];
        arr.push(s);
        byColor.set(s.color, arr);
      }
      for (const [color, arr] of byColor) {
        const im = new THREE.InstancedMesh(gg.deco, this.decoMat(color), arr.length);
        im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        im.frustumCulled = true;
        im.userData.lvl = level;
        im.castShadow = hi;
        im.receiveShadow = hi;
        this.group.add(im);
        this.heavyDeco.push(im);
        this.gearBatches.push({ level, mesh: im, specs: arr });
        im.visible = std && level === this.activeLevel;
        this.updateGearBatch(this.gearBatches[this.gearBatches.length - 1]!, 0);
      }
      const hubs = new THREE.InstancedMesh(gg.hub, this.surfaceMat('steel'), specs.length);
      hubs.userData.lvl = level;
      hubs.frustumCulled = true;
      hubs.castShadow = hi;
      hubs.receiveShadow = hi;
      specs.forEach((s, i) => {
        this.tmpP.set(s.x, s.y, s.z);
        this.tmpS.set(s.radius, s.radius, 1);
        this.tmpM.compose(this.tmpP, this.gearAxisQ[s.axis], this.tmpS);
        hubs.setMatrixAt(i, this.tmpM);
      });
      hubs.instanceMatrix.needsUpdate = true;
      this.group.add(hubs);
      this.heavyDeco.push(hubs);
      hubs.visible = std && level === this.activeLevel;
    }

    // ---- Buses de vapeur : fût acier par niveau, collerettes par couleur, anneaux lumineux par teinte.
    const pipeGeo = new THREE.CylinderGeometry(0.2, 0.3, 1.5, 8);
    const collarGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.16, 8);
    const ringGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.07, 8, 1, true);
    const stacksByLevel = new Map<number, typeof this.steamSpecs>();
    for (const s of this.steamSpecs) {
      const arr = stacksByLevel.get(s.level) ?? [];
      arr.push(s);
      stacksByLevel.set(s.level, arr);
    }
    const makeStackBatch = (geo: THREE.BufferGeometry, mat: THREE.Material, arr: typeof this.steamSpecs, yOff: number, level: number, cast: boolean): void => {
      if (arr.length === 0) return;
      const im = new THREE.InstancedMesh(geo, mat, arr.length);
      arr.forEach((s, i) => {
        this.tmpM.makeTranslation(s.x, s.y + yOff, s.z);
        im.setMatrixAt(i, this.tmpM);
      });
      im.instanceMatrix.needsUpdate = true;
      im.frustumCulled = true;
      im.userData.lvl = level;
      if (!cast) im.userData.noShadow = true;
      im.castShadow = hi && cast;
      im.receiveShadow = hi;
      this.group.add(im);
      this.heavyDeco.push(im);
      im.visible = std && level === this.activeLevel;
    };
    for (const [level, arr] of stacksByLevel) {
      makeStackBatch(pipeGeo, this.surfaceMat('steel'), arr, 0.75, level, true);
      const byColor = new Map<number, typeof arr>();
      const byGlow = new Map<number, typeof arr>();
      for (const s of arr) {
        const a1 = byColor.get(s.color) ?? [];
        a1.push(s);
        byColor.set(s.color, a1);
        const a2 = byGlow.get(s.glow) ?? [];
        a2.push(s);
        byGlow.set(s.glow, a2);
      }
      for (const [color, list] of byColor) makeStackBatch(collarGeo, this.decoMat(color), list, 1.46, level, true);
      for (const [glow, list] of byGlow) makeStackBatch(ringGeo, this.decoMat(glow, true), list, 1.58, level, false);
    }
    // v1.43 : volumes de brume fusionnés par niveau.
    this.finalizeFog();
  }

  /** Met à jour les matrices d'instance d'un lot de rouages (rotation autour de l'axe propre, puis alignement). */
  private updateGearBatch(batch: { level: number; mesh: THREE.InstancedMesh; specs: { x: number; y: number; z: number; radius: number; axis: 'x' | 'y' | 'z'; speed: number; phase: number }[] }, time: number): void {
    const zAxis = Z_AXIS_V123;
    batch.specs.forEach((s, i) => {
      this.tmpQ.setFromAxisAngle(Z_AXIS_V123, time * s.speed + s.phase);
      this.tmpQ2.copy(this.gearAxisQ[s.axis]).multiply(this.tmpQ);
      this.tmpP.set(s.x, s.y, s.z);
      this.tmpS.set(s.radius, s.radius, s.radius);
      this.tmpM.compose(this.tmpP, this.tmpQ2, this.tmpS);
      batch.mesh.setMatrixAt(i, this.tmpM);
    });
    batch.mesh.instanceMatrix.needsUpdate = true;
  }

  private updateGears(time: number): void {
    if (this.quality === 'low') return;
    for (const b of this.gearBatches) {
      if (b.level !== this.activeLevel || !b.mesh.visible) continue;
      this.updateGearBatch(b, time);
    }
  }

  /** v1.23 : lampes limitées au niveau actif (3 plus proches en HAUT), halos coupés par distance et plafonnés. */
  private updateLightAndGlowBudget(playerPos: THREE.Vector3): void {
    const proc = this.procLights.get(this.activeLevel);
    const stat = this.staticLights.get(this.activeLevel);
    const cands = this.lightCands;
    cands.length = 0;
    if (proc) for (const l of proc) cands.push(l);
    if (stat) for (const l of stat) cands.push(l);
    const q = this.quality;
    // v1.25 : plafond de lampes pour TOUTES les qualités (3 / 3 / 2 en HAUT / MOYEN / BAS). Avant, MOYEN et
    // BAS allumaient toutes les lampes du niveau (11 à 14 de plus) : coût fixe par fragment qui rendait BAS
    // plus lourd que HAUT en rendu logiciel.
    const lightCap = q === 'high' ? 3 : q === 'medium' ? 3 : 2;
    if (lightCap < cands.length) {
      const best: THREE.PointLight[] = [];
      const bestD: number[] = [];
      for (const l of cands) {
        const dx = l.position.x - playerPos.x;
        const dy = l.position.y - playerPos.y;
        const dz = l.position.z - playerPos.z;
        const d = dx * dx + dy * dy + dz * dz;
        if (best.length < lightCap) {
          best.push(l);
          bestD.push(d);
        } else {
          let w = 0;
          for (let i = 1; i < bestD.length; i++) if (bestD[i]! > bestD[w]!) w = i;
          if (d < bestD[w]!) {
            best[w] = l;
            bestD[w] = d;
          }
        }
      }
      for (const l of cands) {
        const on = best.indexOf(l) >= 0;
        if (l.visible !== on) l.visible = on;
      }
    } else {
      for (const l of cands) if (!l.visible) l.visible = true;
    }
    // Halos additifs : niveau actif seulement, coupés par distance et plafonnés (18 / 12 / 8 en HAUT / MOYEN / BAS).
    const hi = this.quality === 'high';
    const maxD = q === 'high' ? 30 : q === 'medium' ? 26 : 20;
    const maxD2 = maxD * maxD;
    const cap = q === 'high' ? 18 : q === 'medium' ? 12 : 8;
    const pick = this.glowPick;
    pick.length = 0;
    // v1.56 : index des halos par niveau (construit une fois) — on ne parcourt que le niveau actif au
    // lieu des ~70 salles à chaque image. Les halos des autres niveaux sont déjà masqués par setActiveLevel/setQuality.
    if (!this.glowsByLevel) {
      this.glowsByLevel = new Map();
      for (const g of this.glows) {
        const a = this.glowsByLevel.get(g.lvl) ?? [];
        a.push(g);
        this.glowsByLevel.set(g.lvl, a);
      }
    }
    const glowsActive = this.glowsByLevel.get(this.activeLevel) ?? [];
    for (const g of glowsActive) {
      const dx = g.sp.position.x - playerPos.x;
      const dy = g.sp.position.y - playerPos.y;
      const dz = g.sp.position.z - playerPos.z;
      const d = dx * dx + dy * dy + dz * dz;
      if (d <= maxD2) pick.push({ sp: g.sp, d });
      else if (g.sp.visible) g.sp.visible = false;
    }
    pick.sort((a, b) => a.d - b.d);
    for (let i = 0; i < pick.length; i++) {
      const on = i < cap;
      const sp = pick[i]!.sp;
      if (sp.visible !== on) sp.visible = on;
    }
    // v1.36 : les halos visibles respirent légèrement (braises, torches, néons) — même nombre de sprites.
    const pulseT = this.time;
    for (let i = 0; i < pick.length && i < cap; i++) {
      const sp = pick[i]!.sp;
      if (!sp.visible) continue;
      const sm = sp.material as THREE.SpriteMaterial;
      const base = (sp.userData as { glowBase?: number }).glowBase ?? sm.opacity;
      const phase = sp.position.x * 0.7 + sp.position.z * 1.3 + sp.position.y * 0.5;
      // v1.39 : respiration + léger vacillement rapide des lampes et braises.
      sm.opacity = base * (0.86 + 0.11 * Math.sin(pulseT * 2.2 + phase) + 0.05 * Math.sin(pulseT * 11.3 + phase * 2.7));
    }
  }

  // Chaudière de cuivre (v1.19) : cuve cylindrique à cerclages d'acier, jauge luminescente, chapeau
  // et halo de chaleur. Réutilisée dans la Machine-Monde (halle, salles et chambre du portail).
  private engineTank(x: number, z: number, color: number, glow: number): void {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, 3.4, 12), this.decoMat(color));
    body.position.y = 1.7;
    g.add(body);
    // v1.23 : chapeau et cerclages acier fusionnés en une seule géométrie (au lieu de 4 meshes).
    const parts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
    const put = (geo: THREE.BufferGeometry, y: number): void => {
      parts.push({ geo, matrix: new THREE.Matrix4().makeTranslation(0, y, 0) });
    };
    put(new THREE.CylinderGeometry(0.72, 1.05, 0.5, 12), 3.62);
    for (const by of [0.5, 1.7, 2.9]) put(new THREE.CylinderGeometry(1.17, 1.17, 0.18, 12), by);
    const shell = this.mergeParts(parts);
    if (shell) {
      const shellMesh = new THREE.Mesh(shell, this.surfaceMat('steel'));
      shellMesh.matrixAutoUpdate = false;
      g.add(shellMesh);
    }
    const gauge = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.3, 12, 1, true), this.decoMat(glow, true));
    gauge.position.y = 2.3;
    gauge.userData.noShadow = true;
    g.add(gauge);
    g.position.set(x, 0, z);
    this.group.add(g);
    this.trackHeavy(g);
    this.addGlow(x, 2.3, z, glow, 3.4, 3.0, 0.2);
  }

  // Buse de vapeur (v1.20) : fût d'acier à collerette de cuivre, anneau turquoise et jet de vapeur
  // périodique. Réutilisée dans la halle, la machinerie et les salles de la Machine-Monde. Aucune collision.
  // Buse de vapeur (v1.20, instanciée v1.23) : la géométrie (fût, collerette, anneau) est enregistrée ici et
  // toutes les buses d'un niveau sont dessinées par InstancedMesh dans finalizeInstancing(). Le jet de
  // vapeur et le halo restent créés ici.
  private steamStack(level: number, x: number, y: number, z: number, color: number, glow: number): void {
    this.steamSpecs.push({ level, x, y, z, color, glow });
    this.addGlow(x, y + 1.66, z, glow, 2.2, 2.2, 0.24);
    this.steamJets.push({ level, x, y: y + 1.7, z, timer: (this.steamJets.length % 5) * 0.4, period: 2.4 });
  }

  // Lampe à arc pulsante (v1.20) : PointLight locale animée, rattachée au niveau `level` (éteinte hors
  // niveau actif, comme les lumières de zone). Mode BAS : la lumière reste allumée, le décor lourd est masqué.
  private pulseLamp(level: number, x: number, y: number, z: number, color: number, intensity: number, distance: number, speed: number): void {
    const l = new THREE.PointLight(color, intensity, distance, 1.7);
    l.position.set(x, y, z);
    l.visible = false;
    this.group.add(l);
    const list = this.procLights.get(level) ?? [];
    list.push(l);
    this.procLights.set(level, list);
    this.pulseLamps.push({ light: l, base: intensity, speed, phase: x * 0.37 + z * 0.21 });
    this.addGlow(x, y, z, color, 2.6, 2.6, 0.22);
  }

  // ------------------------------------------------- DANGERS DE SALLE (v1.22)
  // Construit un danger de salle à (x, z) : plaque au sol, anneau de télégraphe et cœur spécifique au type
  // (flammes, rouleaux broyeurs, gueule de forge, faille du vide, lames dorées, jet de vapeur brûlante).
  // Le groupe entier passe par trackHeavy : masqué et éteint en qualité BAS. Aucune collision.
  private chapterHazard(level: number, kind: HazardKind, x: number, z: number, phase: number): void {
    const r = HAZARD_RADIUS[kind];
    const col =
      kind === 'brulures' ? 0xff5a24 : kind === 'broyeurs' ? 0xffc040 : kind === 'forges' ? 0xff7030 : kind === 'failles' ? 0xb46cff : kind === 'lames' ? 0xffe08a : kind === 'courant' ? 0xffb050 : kind === 'pointes' ? 0xff4a5a : 0xffa050;
    const coreCol =
      kind === 'brulures' ? 0xffa040 : kind === 'broyeurs' ? 0xff4a30 : kind === 'forges' ? 0xffd060 : kind === 'failles' ? 0x45f0d0 : kind === 'lames' ? 0xfff2c0 : kind === 'courant' ? 0xbffff0 : kind === 'pointes' ? 0xffe0e0 : 0xfff0d8;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    // Plaque au sol (grille sombre) et anneau de télégraphe.
    const plate = new THREE.Mesh(
      new THREE.CircleGeometry(r * 0.96, 20),
      new THREE.MeshBasicMaterial({ color: 0x120c0a, transparent: true, opacity: 0.72, depthWrite: false }),
    );
    plate.rotation.x = -Math.PI / 2;
    plate.position.y = 0.03;
    g.add(plate);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(r * 0.82, r, 24),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    g.add(ring);
    // Cœur actif (masqué au repos).
    const core = new THREE.Group();
    let spin: THREE.Object3D | null = null;
    if (kind === 'brulures' || kind === 'forges') {
      const flameMat = this.decoMat(coreCol, true);
      const n = kind === 'forges' ? 5 : 4;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + 0.4;
        const hh = (kind === 'forges' ? 2.6 : 2.0) * (0.7 + (i % 2) * 0.3);
        const flame = new THREE.Mesh(new THREE.ConeGeometry(kind === 'forges' ? 0.42 : 0.36, hh, 6), flameMat);
        flame.position.set(Math.cos(a) * r * 0.35, hh / 2, Math.sin(a) * r * 0.35);
        core.add(flame);
      }
      const glare = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.72, 16),
        new THREE.MeshBasicMaterial({ color: coreCol, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      glare.rotation.x = -Math.PI / 2;
      glare.position.y = 0.07;
      core.add(glare);
    } else if (kind === 'broyeurs') {
      // Deux rouleaux à dents parallèles qui tournent quand le danger s'arme.
      const steel = this.surfaceMat('steel');
      const toothMat = this.decoMat(coreCol, true);
      for (const zz of [-0.7, 0.7]) {
        const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, r * 1.7, 10), steel);
        roller.rotation.z = Math.PI / 2;
        roller.position.set(0, 0.62, zz);
        core.add(roller);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.2), toothMat);
          tooth.position.set(-r * 0.62 + (i / 8) * r * 1.24, 0.62 + Math.cos(a) * 0.6, zz + Math.sin(a) * 0.6);
          tooth.rotation.x = -a;
          core.add(tooth);
        }
      }
      spin = core;
    } else if (kind === 'failles') {
      const dark = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.8, 20),
        new THREE.MeshBasicMaterial({ color: 0x07030c, transparent: true, opacity: 0.92, depthWrite: false }),
      );
      dark.rotation.x = -Math.PI / 2;
      dark.position.y = 0.08;
      core.add(dark);
      const vortex = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const arm = new THREE.Mesh(new THREE.TorusGeometry(r * (0.32 + i * 0.16), 0.07, 5, 16, Math.PI * 1.2), this.decoMat(i % 2 ? 0xb46cff : 0x45f0d0, true));
        arm.rotation.x = Math.PI / 2;
        arm.position.y = 0.12 + i * 0.02;
        vortex.add(arm);
      }
      core.add(vortex);
      spin = vortex;
    } else if (kind === 'lames') {
      const beamMat = new THREE.MeshBasicMaterial({ color: coreCol, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      for (const rot of [0, Math.PI / 2]) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.4, r * 1.6), beamMat);
        blade.rotation.y = rot;
        blade.position.y = 1.7;
        core.add(blade);
      }
      const gl = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.6, 16),
        new THREE.MeshBasicMaterial({ color: coreCol, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      gl.rotation.x = -Math.PI / 2;
      gl.position.y = 0.07;
      core.add(gl);
    } else if (kind === 'courant') {
      // Courant de cuivre (chapitre 7) : deux électrodes de cuivre et arcs électriques croisés.
      const elec = this.surfaceMat('steel');
      for (const zz of [-0.8, 0.8]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 2.2, 8), elec);
        post.position.set(0, 1.1, zz);
        core.add(post);
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.18, 8), this.decoMat(0xffb050, true));
        tip.position.set(0, 2.2, zz);
        core.add(tip);
      }
      const arcMat = new THREE.MeshBasicMaterial({ color: coreCol, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending });
      for (let i = 0; i < 3; i++) {
        const arc = new THREE.Mesh(new THREE.BoxGeometry(0.12 + i * 0.05, 0.14, r * 1.5), arcMat);
        arc.position.set((i - 1) * 0.3, 0.7 + i * 0.38, 0);
        arc.rotation.y = (i - 1) * 0.35;
        core.add(arc);
      }
      const gl = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.62, 16),
        new THREE.MeshBasicMaterial({ color: coreCol, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      gl.rotation.x = -Math.PI / 2;
      gl.position.y = 0.07;
      core.add(gl);
    } else if (kind === 'pointes') {
      // Dalles à pointes (v1.62) : neuf piquets de fer à pointe claire qui jaillissent quand la dalle est active.
      const steel = this.surfaceMat('steel');
      const tipMat = this.decoMat(coreCol, true);
      for (let ix = -1; ix <= 1; ix++) {
        for (let iz = -1; iz <= 1; iz++) {
          const px = ix * r * 0.48;
          const pz = iz * r * 0.48;
          const hh = 1.05 + ((Math.abs(ix) + Math.abs(iz)) % 2) * 0.25;
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.22, hh, 5), steel);
          spike.position.set(px, hh / 2, pz);
          core.add(spike);
          const tip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 5), tipMat);
          tip.position.set(px, hh + 0.12, pz);
          core.add(tip);
        }
      }
    } else {
      // Vapeur brûlante : buse centrale et jet épais.
      const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.5, 10), this.surfaceMat('steel'));
      vent.position.y = 0.27;
      core.add(vent);
      const jet = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.7, 2.8, 10, 1, true),
        new THREE.MeshBasicMaterial({ color: coreCol, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }),
      );
      jet.position.y = 1.7;
      core.add(jet);
    }
    core.visible = false;
    g.add(core);
    // Les meshes lumineux (additifs) ne projettent pas d'ombre, même en qualité HAUT.
    g.traverse((c) => {
      if (c instanceof THREE.Mesh && c.material instanceof THREE.MeshBasicMaterial) c.userData.noShadow = true;
    });
    this.group.add(g);
    this.trackHeavy(g);
    this.hazards.push({ level, kind, x, z, r, phase, timer: 0, core, ring, spin, jetT: 0, trig: 'idle', trigT: 0 });
  }

  // Habillage approfondi des chapitres 1 à 5 (v1.22) : tuyauteries murales et de plafond, caisses et
  // fûts décoratifs non collisionnants, halos de sol additifs, couronne animée, une lampe à arc
  // supplémentaire teintée pour le chapitre et une fumée légère. Tout le lourd passe par trackHeavy
  // (masqué en qualité BAS) ; la lampe et la fumée sont coupées en BAS (la lampe reste allumée en BAS).
  private dressChapterDeep(info: LevelInfo, ch: number, blocks: LayoutBlock[], rng: () => number): void {
    const p = proceduralParams(info.index);
    const { x, w, len: l, h } = p;
    const pal = [
      { main: 0xff6a3a, glow: 0xffb070, fog: 0xff8a5a, pipe: 0xa85830, metal: 0x8a4a28 },
      { main: 0x5ac8ff, glow: 0xffc040, fog: 0x6ac8ff, pipe: 0x4a90c0, metal: 0xb8a060 },
      { main: 0xff6a28, glow: 0xffd040, fog: 0xff9a50, pipe: 0xb04520, metal: 0x9a3a1a },
      { main: 0xb46cff, glow: 0x45f0d0, fog: 0xc878ff, pipe: 0x2a5a70, metal: 0x3a2a5a },
      { main: 0xffd870, glow: 0xfff2d8, fog: 0xffe6a8, pipe: 0xd8b070, metal: 0xc8a860 },
      { main: 0xffb050, glow: 0x7dffc8, fog: 0xffb060, pipe: 0xc87838, metal: 0x9a5a2a },
    ][clamp(ch, 0, 5)]!;
    const g = new THREE.Group();
    // v1.23 : le décor statique de la salle est fusionné par matériau (tuyaux, caisses/fûts, bandes,
    // halos, couronne) : quelques meshes par salle au lieu d'une trentaine, sans retirer un seul prop.
    const M = (px: number, py: number, pz: number, rx = 0, ry = 0, rz = 0): THREE.Matrix4 => {
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
      return new THREE.Matrix4().compose(new THREE.Vector3(px, py, pz), q, new THREE.Vector3(1, 1, 1));
    };
    const addMerged = (parts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[], mat: THREE.Material): void => {
      if (parts.length === 0) return;
      const geo = this.mergeParts(parts);
      if (!geo) return;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      // Petit décor statique : pas de projection d'ombre (le rendu HAUT reste identique côté lumière).
      mesh.userData.noShadow = true;
      g.add(mesh);
    };
    // 1) Tuyauteries murales (deux niveaux) et deux tuyaux de plafond : un seul mesh.
    const pipeMat = this.decoMat(pal.pipe);
    const pipeParts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
    for (const side of [-1, 1]) {
      for (const [py, pr] of [
        [2.05, 0.16],
        [2.5, 0.1],
      ] as const) {
        pipeParts.push({
          geo: new THREE.CylinderGeometry(pr, pr, l * 0.72, 6),
          matrix: M(x + side * (w - 0.42), py + (side > 0 ? 0.12 : 0), -l * 0.46, Math.PI / 2, 0, 0),
        });
      }
    }
    for (let i = 0; i < 2; i++) {
      pipeParts.push({
        geo: new THREE.CylinderGeometry(0.13, 0.13, w * 1.7, 6),
        matrix: M(x, h - 1.05 - i * 0.3, -l * (0.24 + i * 0.34), 0, 0, Math.PI / 2),
      });
    }
    addMerged(pipeParts, pipeMat);
    // 2) Caisses et fûts décoratifs le long des murs (aucune collision, aucun danger) : un mesh par matériau.
    const crateMat = this.decoMat(pal.metal);
    const glowMat = this.decoMat(pal.glow, true);
    const crateParts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
    const stripParts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
    for (let i = 0; i < 4; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const pz = -l * (0.22 + rng() * 0.52);
      const px = x + side * (w - 1.05 - rng() * 0.25);
      if (inLayoutBlocks(blocks, px, pz, 0.55)) continue;
      if (i < 2) {
        const s = 0.62 + rng() * 0.3;
        crateParts.push({ geo: new THREE.BoxGeometry(s, s, s), matrix: M(px, s / 2, pz, 0, rng() * 0.6, 0) });
        stripParts.push({ geo: new THREE.BoxGeometry(s * 0.8, 0.06, 0.05), matrix: M(px, s * 0.78, pz + s / 2 + 0.01) });
      } else {
        crateParts.push({ geo: new THREE.CylinderGeometry(0.34, 0.36, 1.15, 8), matrix: M(px, 0.58, pz) });
        stripParts.push({ geo: new THREE.CylinderGeometry(0.37, 0.37, 0.1, 8, 1, true), matrix: M(px, 0.82, pz) });
      }
    }
    addMerged(crateParts, crateMat);
    addMerged(stripParts, glowMat);
    // 3) Effets de sol : deux halos additifs du chapitre, fusionnés en un seul mesh.
    const haloParts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
    for (const [fz, sc] of [
      [-l * 0.3, 1],
      [-l * 0.68, 0.85],
    ] as const) {
      haloParts.push({ geo: new THREE.CircleGeometry(4.2 * sc, 20), matrix: M(x, 0.035, fz, -Math.PI / 2, 0, 0) });
    }
    addMerged(
      haloParts,
      new THREE.MeshBasicMaterial({ color: pal.main, transparent: true, opacity: 0.075, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    // 4) Couronne animée suspendue au-dessus du centre de la salle : anneau et gemme fusionnés en un mesh.
    if (!inLayoutBlocks(blocks, x, -l * 0.5, 1.5)) {
      const haloGrp = new THREE.Group();
      const haloMat = this.decoMat(pal.glow, true);
      const crown = this.mergeParts([
        { geo: new THREE.TorusGeometry(1.15, 0.09, 5, 18), matrix: M(0, 0.42, 0, Math.PI / 2, 0, 0) },
        { geo: new THREE.OctahedronGeometry(0.42, 0), matrix: M(0, 0.42, 0) },
      ]);
      if (crown) {
        const cm = new THREE.Mesh(crown, haloMat);
        cm.userData.noShadow = true;
        haloGrp.add(cm);
      }
      haloGrp.position.set(x, h - 2.2, -l * 0.5);
      g.add(haloGrp);
      this.spinners.push({ obj: haloGrp, speed: 0.45 });
    }
    g.traverse((c) => {
      if (c instanceof THREE.Mesh && c.material instanceof THREE.MeshBasicMaterial) c.userData.noShadow = true;
    });
    this.group.add(g);
    this.trackHeavy(g);
    // 5) Éclairage de chapitre plus marqué : une lampe à arc teintée en plus (reste allumée en BAS).
    this.pulseLamp(info.index, x, Math.min(h - 1.8, 5.6), -l * 0.5, pal.fog, 48, 30, 0.9 + ch * 0.13);
    // 6) Fumée légère : une émission au sol par salle (coupée en BAS).
    this.smokeVents.push({
      level: info.index,
      x: x + (rng() < 0.5 ? -1 : 1) * Math.min(2.2, w * 0.2),
      y: 0.35,
      z: -l * (0.36 + rng() * 0.26),
      timer: rng() * 1.8,
      period: 1.5 + rng() * 0.9,
    });
    // 7) Props propres au chapitre (briques v1.20 : buses, rouages, chaudières).
    if (ch === 0) {
      this.steamStack(info.index, x - 2.2, 0, -l * 0.14, 0xa85830, 0xff8a5a);
      this.steamStack(info.index, x + 2.2, 0, -l * 0.86, 0xa85830, 0xff8a5a);
      this.gearWheel(x - w + 0.5, Math.min(h - 3.2, 4.6), -l * 0.3, 1.1, 0xd88040, 'x', 0.9);
      this.gearWheel(x + w - 0.5, Math.min(h - 3.2, 4.6), -l * 0.62, 1.1, 0xd88040, 'x', -0.9);
    } else if (ch === 1) {
      this.engineTank(x - w + 1.3, -l * 0.46, 0x4a7a9a, 0x6ac8ff);
      this.steamStack(info.index, x + w - 2.6, 0, -l * 0.3, 0x4a90c0, 0x6ac8ff);
      this.gearWheel(x + w - 0.5, Math.min(h - 3.2, 4.6), -l * 0.5, 1.0, 0xd8a850, 'x', 0.8);
    } else if (ch === 2) {
      this.steamStack(info.index, x - 2.2, 0, -l * 0.16, 0xb04520, 0xff7030);
      this.steamStack(info.index, x + 2.2, 0, -l * 0.84, 0xb04520, 0xffd040);
      this.gearWheel(x + w - 0.5, Math.min(h - 3.2, 4.6), -l * 0.32, 1.15, 0xff9a50, 'x', 1.0);
    } else if (ch === 3) {
      this.steamStack(info.index, x - w + 2.6, 0, -l * 0.28, 0x2a5a70, 0x45f0d0);
      this.steamStack(info.index, x + w - 2.6, 0, -l * 0.72, 0x2a5a70, 0xb46cff);
      this.gearWheel(x - w + 0.5, Math.min(h - 3.2, 4.6), -l * 0.42, 1.0, 0x45f0d0, 'x', -0.9);
    } else if (ch === PANTHEON_CHAPTER) {
      this.steamStack(info.index, x - w + 2.8, 0, -l * 0.3, 0xd8b070, 0xffe6a8);
      this.steamStack(info.index, x + w - 2.8, 0, -l * 0.7, 0xd8b070, 0xfff2d8);
      this.gearWheel(x - w + 0.5, Math.min(h - 3.4, 5.0), -l * 0.3, 1.3, 0xe8c060, 'x', 0.7);
      this.gearWheel(x + w - 0.5, Math.min(h - 3.4, 5.0), -l * 0.62, 1.3, 0xe8c060, 'x', -0.7);
    } else if (ch === MACHINE_CHAPTER) {
      this.steamStack(info.index, x - w + 2.6, 0, -l * 0.24, 0xb86a30, 0x5af0e0);
      this.steamStack(info.index, x + w - 2.6, 0, -l * 0.76, 0xb86a30, 0xffa050);
      this.gearWheel(x - w + 0.5, Math.min(h - 3.2, 4.8), -l * 0.4, 1.2, 0xe8a050, 'x', 0.9);
      this.gearWheel(x + w - 0.5, Math.min(h - 3.2, 4.8), -l * 0.6, 1.1, 0x5ad8cc, 'x', -1.2);
    } else {
      // Porte de Cuivre (chapitre 7) : buses de cuivre à liseré vert-de-gris, rouages de cuivre et de vert-de-gris.
      this.steamStack(info.index, x - w + 2.6, 0, -l * 0.24, 0xb87038, 0x7dffc8);
      this.steamStack(info.index, x + w - 2.6, 0, -l * 0.76, 0xb87038, 0xffb050);
      this.gearWheel(x - w + 0.5, Math.min(h - 3.2, 4.8), -l * 0.34, 1.2, 0xe8a050, 'x', 0.9);
      this.gearWheel(x + w - 0.5, Math.min(h - 3.2, 4.8), -l * 0.66, 1.2, 0x7dffc8, 'x', -1.1);
    }
  }

  // Colonne engagée contre un mur (base, fût octogonal, chapiteau, anneau néon).
  private engagedPillar(x: number, z: number, h: number, kind: SurfaceKind, accent: number): void {
    const g = new THREE.Group();
    const mat = this.surfaceMat(kind);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.72, 0.36, 8), mat);
    base.position.y = 0.18;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, h - 0.86, 8), mat);
    shaft.position.y = 0.36 + (h - 0.86) / 2;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.4, 0.5, 8), mat);
    cap.position.y = h - 0.25;
    g.add(base, shaft, cap);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.47, 0.16, 8), mat);
    collar.position.y = h - 1.05;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.08, 8, 1, true), this.decoMat(accent, true));
    ring.position.y = h - 1.05;
    ring.userData.noShadow = true;
    g.add(collar, ring);
    g.position.set(x, 0, z);
    this.group.add(g);
    this.trackHeavy(g);
  }

  // Arche bombée sous le plafond (tube métallique + liseré néon) : traverse toute la salle.
  private ceilingArch(cx: number, w: number, z: number, h: number, kind: SurfaceKind, accent: number, sag = 1.7): void {
    const g = new THREE.Group();
    const yTop = h - 0.62;
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(cx - w + 0.4, yTop, z),
      new THREE.Vector3(cx, yTop - sag, z),
      new THREE.Vector3(cx + w - 0.4, yTop, z),
    );
    const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.17, 4, false), this.surfaceMat(kind));
    g.add(rib);
    const neonCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(cx - w + 2.2, yTop - 0.02, z + 0.2),
      new THREE.Vector3(cx, yTop - sag - 0.02, z + 0.2),
      new THREE.Vector3(cx + w - 2.2, yTop - 0.02, z + 0.2),
    );
    const neon = new THREE.Mesh(new THREE.TubeGeometry(neonCurve, 14, 0.035, 4, false), this.decoMat(accent, true));
    neon.userData.noShadow = true;
    g.add(neon);
    const boss = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.34, 0.6), this.surfaceMat(kind));
    boss.position.set(cx, yTop - sag + 0.05, z);
    g.add(boss);
    this.group.add(g);
    this.trackHeavy(g);
  }

  // Câble pendant (chaînette) entre deux points.
  private cable(a: THREE.Vector3, b: THREE.Vector3, sag: number, radius = 0.045, color = 0x14171b): void {
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.y -= sag;
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, radius, 4, false), this.decoMat(color));
    this.group.add(mesh);
    this.trackHeavy(mesh);
  }

  // Tas de débris (tôles tordues, éclats de béton) contre un mur.
  private debrisPile(x: number, z: number, size: number, rng: () => number, kind: SurfaceKind = 'rust', accent?: number): void {
    const g = new THREE.Group();
    const n = 5 + Math.floor(rng() * 4);
    for (let i = 0; i < n; i++) {
      const sw = 0.16 + rng() * 0.5 * size;
      const sh = 0.06 + rng() * 0.14;
      const sd = 0.16 + rng() * 0.5 * size;
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(sw, sh, sd),
        i % 3 === 0 ? this.decoMat(0x1c1a1a) : this.surfaceMat(kind),
      );
      const a = rng() * Math.PI * 2;
      const r = rng() * 0.9 * size;
      m.position.set(Math.cos(a) * r, sh / 2 + rng() * 0.12, Math.sin(a) * r);
      m.rotation.set((rng() - 0.5) * 0.5, rng() * Math.PI, (rng() - 0.5) * 0.5);
      g.add(m);
    }
    if (accent !== undefined) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.5 * size, 0.05, 0.07), this.decoMat(accent, true));
      bar.position.set(0.1, 0.16, 0.12);
      bar.rotation.y = rng() * 2;
      bar.userData.noShadow = true;
      g.add(bar);
    }
    g.position.set(x, 0, z);
    this.group.add(g);
    this.trackHeavy(g);
  }

  // Bannière suspendue (étoffe sombre, hampe d'acier, liseré et emblème néon).
  private banner(x: number, z: number, yTop: number, w: number, h: number, color: number, accent: number, rotY = 0): void {
    const g = new THREE.Group();
    const cloth = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, 0.05),
      new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0.0, side: THREE.DoubleSide }),
    );
    cloth.position.y = -h / 2 - 0.12;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, w + 0.5, 6), this.surfaceMat('steel'));
    rod.rotation.z = Math.PI / 2;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, 0.08, 0.07), this.decoMat(accent, true));
    trim.position.set(0, -h * 0.66, 0.05);
    trim.userData.noShadow = true;
    const emblem = new THREE.Mesh(new THREE.BoxGeometry(w * 0.34, w * 0.34, 0.07), this.decoMat(accent, true));
    emblem.position.set(0, -h * 0.34, 0.05);
    emblem.userData.noShadow = true;
    g.add(rod, cloth, trim, emblem);
    g.position.set(x, yTop, z);
    g.rotation.y = rotY;
    this.group.add(g);
    this.trackHeavy(g);
    // v1.39 : l'étoffe ondule doucement autour de sa hampe.
    this.swings.push({ obj: g, amp: 0.045, speed: 0.85, phase: x * 0.7 + z * 0.3, axis: 'x' });
  }

  // Chaîne suspendue (v1.39) : maillons fusionnés en un seul mesh, pivot en haut, balancement doux.
  private chain(x: number, z: number, yTop: number, links: number, color = 0x2a2d33): void {
    const g = new THREE.Group();
    const parts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    for (let i = 0; i < links; i++) {
      e.set(Math.PI / 2, (i % 2) * (Math.PI / 2), 0);
      q.setFromEuler(e);
      this.tmpM.compose(this.tmpP.set(0, -0.11 - i * 0.155, 0), q, this.tmpS.set(1, 1.55, 1));
      parts.push({ geo: new THREE.TorusGeometry(0.085, 0.026, 5, 8), matrix: this.tmpM.clone() });
    }
    const merged = this.mergeParts(parts);
    if (merged) g.add(new THREE.Mesh(merged, this.decoMat(color)));
    const hook = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.22), this.decoMat(0x17191d));
    hook.position.y = -0.02;
    g.add(hook);
    g.position.set(x, yTop, z);
    this.group.add(g);
    this.trackHeavy(g);
    this.swings.push({ obj: g, amp: 0.06, speed: 0.7 + (Math.abs(x) % 3) * 0.08, phase: x * 0.4 + z * 0.9, axis: 'z' });
  }

  // Piston de plafond (v1.39, Machine-Monde) : tige et tête qui pompent verticalement.
  private piston(x: number, z: number, yTop: number, color: number, accent: number): void {
    const g = new THREE.Group();
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.7, 8), this.surfaceMat('steel'));
    rod.position.y = -0.85;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.52, 12), this.decoMat(color));
    head.position.y = -1.74;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.385, 0.385, 0.09, 12), this.decoMat(accent, true));
    ring.position.y = -2.02;
    ring.userData.noShadow = true;
    g.add(rod, head, ring);
    g.position.set(x, yTop, z);
    this.group.add(g);
    this.trackHeavy(g);
    this.bobs.push({ obj: g, baseY: yTop, amp: 0.36, speed: 1.35, phase: x * 0.6 + z * 0.35 });
  }

  // Câble pendant (v1.42) : câble d'alimentation qui descend du plafond, gaine sombre, fiche de cuivre
  // au bout ; pivot en haut, il se balance doucement. Décor seul (aucune collision).
  private hangingCable(x: number, z: number, yTop: number, drop: number, color: number): void {
    const g = new THREE.Group();
    const a = new THREE.Vector3(0, 0, 0);
    const m = new THREE.Vector3(0.16, -drop * 0.55, 0.06);
    const b = new THREE.Vector3(0.3, -drop, 0.12);
    const curve = new THREE.QuadraticBezierCurve3(a, m, b);
    // v1.42 : gaine et fiche fusionnées en une seule géométrie (un appel de dessin par câble).
    const merged = this.mergeParts([
      { geo: new THREE.TubeGeometry(curve, 8, 0.05, 4, false) },
      { geo: new THREE.BoxGeometry(0.2, 0.26, 0.2), matrix: new THREE.Matrix4().makeTranslation(b.x, b.y - 0.12, b.z) },
    ]);
    if (merged) g.add(new THREE.Mesh(merged, this.decoMat(color)));
    g.position.set(x, yTop, z);
    this.group.add(g);
    this.trackHeavy(g);
    this.swings.push({ obj: g, amp: 0.085, speed: 0.62 + (Math.abs(z) % 3) * 0.07, phase: x * 0.5 + z * 0.8, axis: z > 0 ? 'x' : 'z' });
  }

  // Rideau de cuivre (v1.42, Panthéon et Porte de Cuivre) : lanières de laiton martelé suspendues à une
  // tringle, fusionnées en un seul mesh ; pivot en haut, léger balancement. Décor seul.
  private copperCurtain(x: number, z: number, yTop: number, w: number, h: number, color: number, accent: number): void {
    const g = new THREE.Group();
    const n = Math.max(5, Math.min(9, Math.floor(w / 0.24)));
    const strips: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
    const stripW = (w / n) * 0.72;
    for (let i = 0; i < n; i++) {
      const sx = -w / 2 + ((i + 0.5) / n) * w;
      const len = h * (0.78 + 0.22 * Math.abs(Math.sin(i * 1.7 + x * 0.3)));
      strips.push({
        geo: new THREE.BoxGeometry(stripW, len, 0.035),
        matrix: new THREE.Matrix4().makeTranslation(sx, -len / 2 - 0.08, (i % 2) * 0.05),
      });
    }
    const merged = this.mergeParts(strips);
    if (merged) g.add(new THREE.Mesh(merged, this.decoMat(color)));
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, w + 0.3, 6), this.decoMat(accent));
    rod.rotation.z = Math.PI / 2;
    rod.userData.noShadow = true;
    g.add(rod);
    g.position.set(x, yTop, z);
    this.group.add(g);
    this.trackHeavy(g);
    this.swings.push({ obj: g, amp: 0.03, speed: 0.55 + (Math.abs(x) % 2) * 0.12, phase: z * 0.6 + x * 0.2, axis: 'x' });
  }

  // Vitrail (v1.42, Panthéon) : rosace peinte au canvas sur une plaque additive qui palpite doucement.
  private stainedGlass(x: number, y: number, z: number, w: number, h: number, rotY: number, color: number, accent: number): void {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const col = (c: number, a = 1): string => `rgba(${(c >> 16) & 255},${(c >> 8) & 255},${c & 255},${a})`;
    ctx.fillStyle = 'rgba(6,5,4,0.92)';
    ctx.fillRect(0, 0, 128, 160);
    // Trois verrières en arc : panneaux colorés séparés par des meneaux sombres.
    for (let i = 0; i < 3; i++) {
      const px = 10 + i * 38;
      const top = i === 1 ? 14 : 26;
      ctx.fillStyle = col(i === 1 ? accent : color, 0.78);
      ctx.fillRect(px, top, 32, 124 - (top - 14));
      ctx.fillStyle = col(0xffffff, 0.25);
      ctx.fillRect(px + 4, top + 6, 6, 110);
      ctx.fillStyle = 'rgba(6,5,4,0.75)';
      for (let gy = top + 28; gy < 140; gy += 28) ctx.fillRect(px, gy, 32, 3);
    }
    // Rosace sommitale : anneau d'or et cœur clair.
    ctx.strokeStyle = col(0xffd870, 0.9);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(64, 14, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = col(0xfff0c0, 0.9);
    ctx.beginPath();
    ctx.arc(64, 14, 5, 0, Math.PI * 2);
    ctx.fill();
    // Cadre de plomb.
    ctx.strokeStyle = 'rgba(10,9,8,0.95)';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 122, 154);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.82, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.userData.noShadow = true;
    this.group.add(mesh);
    this.trackHeavy(mesh);
    this.pulsers.push({ mat, base: 0.8, amp: 0.2, speed: 1.25 + (Math.abs(z) % 2) * 0.2, phase: x * 0.5 + z * 0.35, flicker: 0.04 });
    this.addGlow(x + Math.sin(rotY) * 0.25, y, z + Math.cos(rotY) * 0.25, accent, w * 1.5, h * 1.15, 0.2);
  }

  // Néon clignotant (v1.42) : tube additif qui grésille par instants (Machine-Monde, Porte de Cuivre, Coffre).
  private flickerNeon(x: number, y: number, z: number, sx: number, sy: number, sz: number, color: number, speed = 5.2): void {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
    mesh.position.set(x, y, z);
    mesh.userData.noShadow = true;
    mesh.userData.lvl = this.buildLevel;
    this.group.add(mesh);
    this.pulsers.push({ mat, base: 0.92, amp: 0.08, speed, phase: x * 0.9 + z * 0.7 + y * 0.4, flicker: 0.55 });
    this.addGlow(x, y, z, color, Math.max(sx, sy, sz) * 1.9 + 0.9, 1.2, 0.28);
  }

  // Faisceau de lumière (oculus) : cône additif du plafond jusqu'au sol.
  private lightShaft(x: number, z: number, h: number, rTop: number, rBottom: number, color: number): void {
    this.shaftSpecs.push({ x, z, h, rTop, rBottom, color });
    // v1.43 : le faisceau rend la nef poussiéreuse (halo de poussière autour de la caméra).
    this.dustZone(x, z, Math.max(4.6, rBottom * 1.8));
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.055,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h - 0.6, 14, 1, true), mat);
    mesh.position.set(x, (h - 0.6) / 2, z);
    mesh.userData.noShadow = true;
    this.group.add(mesh);
    this.trackHeavy(mesh);
  }

  // Plafond à oculus : quatre dalles autour d'une ouverture centrale cerclée d'acier, par
  // laquelle on voit le dôme céleste du chapitre (le passage reste bloqué par un collider invisible).
  private oculusCeiling(x0: number, x1: number, z0: number, z1: number, h: number, accent: number, kind: SurfaceKind = 'concrete'): void {
    const xa = Math.min(x0, x1);
    const xb = Math.max(x0, x1);
    const za = Math.min(z0, z1);
    const zb = Math.max(z0, z1);
    const cx = (xa + xb) / 2;
    const cz = (za + zb) / 2;
    const halfW = (xb - xa) * 0.42;
    const halfL = Math.min(4.4, (zb - za) * 0.17);
    const ox0 = cx - halfW;
    const ox1 = cx + halfW;
    const oz0 = cz - halfL;
    const oz1 = cz + halfL;
    this.solid(cx, h, (za + oz0) / 2, xb - xa, 0.5, oz0 - za, kind);
    this.solid(cx, h, (oz1 + zb) / 2, xb - xa, 0.5, zb - oz1, kind);
    this.solid((xa + ox0) / 2, h, cz, ox0 - xa, 0.5, oz1 - oz0, kind);
    this.solid((ox1 + xb) / 2, h, cz, xb - ox1, 0.5, oz1 - oz0, kind);
    this.world.addBox(new THREE.Vector3(ox0, h - 0.2, oz0), new THREE.Vector3(ox1, h + 1.6, oz1), 'world');
    // Cerclage d'acier, liseré néon et barreaudage décoratif au-dessus de l'ouverture.
    const frame = this.surfaceMat('steel');
    for (const z of [oz0, oz1]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 1.2, 0.5, 0.55), frame);
      beam.position.set(cx, h - 0.18, z);
      this.group.add(beam);
      this.trackHeavy(beam);
      this.lightBar(cx, h - 0.46, z, halfW * 2 - 0.4, 0.06, 0.1, accent, 0.85);
    }
    for (const x of [ox0, ox1]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, halfL * 2 + 1.2), frame);
      beam.position.set(x, h - 0.18, cz);
      this.group.add(beam);
      this.trackHeavy(beam);
    }
    for (let z = oz0 + 2.2; z < oz1 - 0.5; z += 2.2) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 - 0.4, 0.12, 0.16), frame);
      bar.position.set(cx, h + 0.28, z);
      this.group.add(bar);
      this.trackHeavy(bar);
    }
    this.addGlow(cx, h - 0.6, cz, accent, halfW * 1.4, 2.6, 0.16);
  }

  // v1.47 (lot 3) — décor des quatre dispositions neuves des chapitres 1 à 4 (NEF DES GALERIES,
  // COUR DES PILIERS, HALLE AUX CUVES, PUITS DES PASSERELLES) : relief, corniches, câbles, cuves et
  // passerelles. Déterministe, aucune collision nouvelle (les blocs de la disposition font foi) ;
  // tout est fusionné par matériau au build (solid décoratif, barres lumineuses, halos, brume).
  private dressV147Layout(
    layout: 'nef' | 'cour' | 'cuves' | 'puits',
    x: number,
    w: number,
    l: number,
    h: number,
    ch: number,
    accent: number,
    accent2: number,
  ): void {
    const cold = accent2 || 0xffc040;
    const rng = mulberry32(ch * 977 + (layout === 'nef' ? 11 : layout === 'cour' ? 23 : layout === 'cuves' ? 37 : 53));
    const metal: SurfaceKind = ch === 3 ? 'abyss' : ch === 2 ? 'steel' : 'brass';
    const stone: SurfaceKind = ch === 3 ? 'abyss' : ch === 1 ? 'tile' : ch === 2 ? 'steel' : 'concrete';
    const rim = ch === 0 ? 0xffb070 : ch === 1 ? 0xffc040 : ch === 2 ? 0xffd040 : 0x45f0d0;
    if (layout === 'nef') {
      // Colonnes engagées du sol au plafond, deux corniches par côté (galerie basse et haut de nef).
      const colH = h - 1.2;
      for (const side of [-1, 1]) {
        for (const f of [0.09, 0.2, 0.32, 0.56, 0.8, 0.95]) {
          this.engagedPillar(x + side * (w - 0.85), -l * f, colH, stone, rim);
        }
        this.solid(x + side * (w - 1.3), 2.92, -l * 0.48, 0.5, 0.28, l * 0.74, stone, false);
        this.lightBar(x + side * (w - 2.82), 0.92, -l * 0.48, 0.07, 0.07, l * 0.7, accent, 0.85);
        this.lightBar(x + side * (w - 0.62), 3.16, -l * 0.48, 0.08, 0.06, l * 0.72, cold, 0.8);
        this.solid(x + side * (w - 0.55), h - 2.1, -l * 0.46, 0.42, 0.24, l * 0.82, metal, false);
        this.lightBar(x + side * (w - 0.82), h - 1.95, -l * 0.46, 0.06, 0.06, l * 0.8, rim, 0.55);
      }
      // Grands arcs de la nef : quatre travées, plus hautes que l'habillage commun.
      for (const f of [0.18, 0.39, 0.6, 0.83]) {
        this.ceilingArch(x, w - 0.2, -l * f, h, metal, f === 0.39 || f === 0.6 ? cold : accent, Math.min(2.4, h * 0.26));
      }
      // Deux puits de lumière froids tombent de la voûte sur l'axe de la nef.
      this.lightShaft(x, -l * 0.3, h, 1.3, 3.4, cold);
      this.lightShaft(x, -l * 0.68, h, 1.3, 3.4, cold);
      // Câbles tendus d'une corniche à l'autre et lanternes de chaîne dans l'axe.
      for (const f of [0.25, 0.5, 0.74]) {
        this.cable(new THREE.Vector3(x - w + 1.5, 3.08, -l * f), new THREE.Vector3(x + w - 1.5, 3.08, -l * f), 1.2, 0.04);
        this.chain(x, -l * f - 1.3, h - 0.72, 5);
        this.lightBar(x, h - 1.92, -l * f - 1.3, 0.55, 0.5, 0.55, rim, 0.9);
        this.addGlow(x, h - 1.92, -l * f - 1.3, rim, 2.6, 2.4, 0.26);
      }
      // Chapiteaux et socles à liseré sur les quatre piliers de la nef.
      for (const side of [-1, 1]) {
        for (const f of [0.38, 0.64]) {
          const px = x + side * 3.0;
          const pz = -l * f;
          this.solid(px, 2.5, pz, 1.74, 0.16, 1.74, stone, false);
          this.solid(px, 0, pz, 1.72, 0.12, 1.72, metal, false);
          this.lightBar(px, 2.71, pz, 1.3, 0.05, 1.3, accent, 0.85);
        }
      }
      // Brume basse de la nef, sous les galeries.
      this.fogVolume(x, 0.5, -l * 0.5, 0, 1, 0, 2.6, 2.2, 5.5, cold, 0.12);
    } else if (layout === 'cour') {
      // Chapiteaux, socles et liserés des neuf piliers ; certains reçoivent un collier de lumière.
      let pi = 0;
      for (const dz of [0.42, 0.54, 0.66]) {
        for (const dx of [-5.4, 0, 5.4]) {
          const px = x + dx;
          const pz = -l * dz;
          this.solid(px, 2.3, pz, 1.78, 0.2, 1.78, stone, false);
          this.solid(px, 2.06, pz, 1.62, 0.1, 1.62, metal, false);
          this.solid(px, 0, pz, 1.76, 0.14, 1.76, metal, false);
          this.lightBar(px, 2.54, pz, 1.2, 0.05, 1.2, accent, 0.9);
          this.addGlow(px, 2.25, pz, accent, 2.2, 1.8, 0.15);
          if (pi % 2 === 0) this.lightBar(px, 1.25, pz + 0.78, 0.32, 0.7, 0.05, cold, 0.85);
          pi++;
        }
      }
      // Guirlandes de câbles entre les piliers d'une même rangée et de la rangée au mur.
      for (const dz of [0.42, 0.54, 0.66]) {
        const pz = -l * dz;
        for (const sx of [-1, 1]) {
          this.cable(new THREE.Vector3(x + sx * 0.75, 2.7, pz), new THREE.Vector3(x + sx * 5.4 - sx * 0.75, 2.7, pz), 0.7, 0.04);
          this.cable(new THREE.Vector3(x + sx * 5.4, 2.5, pz), new THREE.Vector3(x + sx * (w - 0.4), 3.1, pz + (rng() - 0.5) * 1.2), 0.55, 0.035);
        }
      }
      // Deux lanternes tendues au-dessus des allées, entre les rangées.
      for (const f of [0.36, 0.6]) {
        const pz = -l * f;
        this.chain(x, pz, h - 0.72, 6);
        this.lightBar(x, h - 2.0, pz, 0.6, 0.55, 0.6, rim, 0.9);
        this.addGlow(x, h - 2.0, pz, rim, 2.8, 2.6, 0.26);
        this.fogVolume(x, h - 2.1, pz, 0, -1, 0, 2.8, 0.6, 2.4, cold, 0.13);
      }
      // Corniche d'enceinte à 3,3 m sur les deux murs latéraux et le fond.
      for (const side of [-1, 1]) {
        this.solid(x + side * (w - 0.45), 3.3, -l * 0.48, 0.42, 0.24, l * 0.9, stone, false);
        this.lightBar(x + side * (w - 0.7), 3.44, -l * 0.48, 0.06, 0.06, l * 0.88, cold, 0.6);
      }
      this.cable(new THREE.Vector3(x - w + 0.6, h - 0.8, -l * 0.3), new THREE.Vector3(x + w - 0.6, h - 0.8, -l * 0.72), 1.0, 0.04);
      this.cable(new THREE.Vector3(x + w - 0.6, h - 0.8, -l * 0.3), new THREE.Vector3(x - w + 0.6, h - 0.8, -l * 0.72), 1.3, 0.04);
    } else if (layout === 'cuves') {
      // Chaque cuve : cylindre de fer, triple cerclage, couvercle luisant, riser vers le plafond et buée.
      const cols = [cold, accent, cold, accent, cold, accent];
      let ci = 0;
      for (const dz of [0.42, 0.58, 0.72]) {
        for (const side of [-1, 1]) {
          const cx = x + side * 4.6;
          const cz = -l * dz;
          const col = cols[ci % cols.length]!;
          const g = new THREE.Group();
          const body = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.36, 2.84, 14), this.surfaceMat(metal));
          body.position.y = 1.46;
          g.add(body);
          for (const y of [0.24, 1.48, 2.74]) {
            const band = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.18, 14, 1, true), this.surfaceMat(stone));
            band.position.y = y;
            g.add(band);
          }
          g.position.set(cx, 0, cz);
          this.group.add(g);
          this.trackHeavy(g);
          // Couvercle : disque luisant et anneau de chauffe.
          const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.24, 0.1, 14), this.decoMat(col, true));
          lid.position.set(cx, 2.93, cz);
          lid.userData.noShadow = true;
          this.group.add(lid);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.05, 5, 16), this.decoMat(col, true));
          ring.rotation.x = Math.PI / 2;
          ring.position.set(cx, 2.9, cz);
          ring.userData.noShadow = true;
          this.group.add(ring);
          // Liseré vertical côté allée, halo au-dessus, buée qui monte et riser jusqu'au plafond.
          this.lightBar(cx - side * 1.39, 1.5, cz, 0.06, 2.0, 0.5, col, 0.9);
          this.addGlow(cx, 3.2, cz, col, 3.0, 2.4, 0.24);
          this.fogVolume(cx, 3.0, cz, 0, 1, 0, Math.max(1.6, h - 3.6), 0.7, 1.5, col, 0.16);
          this.decoPipe(cx + side * 0.7, 3.0 + (h - 3.0) / 2, cz, h - 3.0, 0.09, 'y');
          // Câble de chaîne entre la cuve et la voûte voisine.
          this.cable(new THREE.Vector3(cx, 3.6, cz), new THREE.Vector3(cx - side * 2.4, h - 0.7, cz + (dz === 0.58 ? 2.2 : -2.2)), 0.5, 0.035);
          this.floorBand(cx - 1.7, cx + 1.7, cz - 1.7, cz + 1.7, 'hazard');
          ci++;
        }
      }
      // Conduites de liaison le long des murs, en hauteur, et une lampe à arc au-dessus de l'allée.
      for (const side of [-1, 1]) {
        this.decoPipe(x + side * (w - 0.75), 2.3, -l * 0.56, l * 0.38, 0.11, 'z');
        this.decoPipe(x + side * (w - 0.95), 2.52, -l * 0.56, l * 0.38, 0.07, 'z');
        this.solid(x + side * (w - 0.4), 3.1, -l * 0.48, 0.36, 0.22, l * 0.86, stone, false);
        this.lightBar(x + side * (w - 0.62), 3.24, -l * 0.48, 0.06, 0.06, l * 0.84, cold, 0.55);
      }
      this.pulseLamp(this.buildLevel, x, h - 2.1, -l * 0.56, cold, 34, 24, 1.3);
      this.cable(new THREE.Vector3(x + 1.9, h - 0.7, -l * 0.44), new THREE.Vector3(x + 1.9, h - 0.7, -l * 0.7), 1.1, 0.04);
      this.cable(new THREE.Vector3(x - 1.9, h - 0.7, -l * 0.44), new THREE.Vector3(x - 1.9, h - 0.7, -l * 0.7), 1.1, 0.04);
    } else {
      // PUITS DES PASSERELLES : quatre regards sombres, croix de passerelles, garde-corps et chaînes.
      const cz = -l * 0.56;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const px = x + sx * 1.925;
          const pz = cz + sz * 1.925;
          // Plaque du vide (noire, mate) au sommet du bloc, cadre d'acier et lueur froide des profondeurs.
          const hole = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.04, 1.62), this.decoMat(0x03050a, true));
          hole.position.set(px, 0.975, pz);
          hole.userData.noShadow = true;
          this.group.add(hole);
          this.lightBar(px - sx * 0.62, 0.996, pz, 0.05, 0.02, 1.2, accent2, 0.75);
          this.lightBar(px + sx * 0.62, 0.996, pz, 0.05, 0.02, 1.2, accent2, 0.55);
          this.lightBar(px, 0.996, pz - sz * 0.62, 1.2, 0.02, 0.05, accent2, 0.55);
          this.addGlow(px, 1.2, pz, accent2, 2.2, 1.3, 0.26);
          this.fogVolume(px, 1.0, pz, 0, 1, 0, 2.4, 0.95, 0.45, cold, 0.2);
        }
      }
      // Liserés et bandes de danger des deux passerelles (croix de 1,9 m de large).
      for (const s of [-1, 1]) {
        this.lightBar(x + s * 1.04, 0.972, cz, 0.07, 0.05, 5.7, accent, 0.9);
        this.lightBar(x, 0.972, cz + s * 1.04, 5.7, 0.05, 0.07, accent, 0.9);
        this.floorBand(x + s * 1.0, x + s * 1.16, cz - 2.9, cz + 2.9, 'hazard');
        this.floorBand(x - 2.9, x + 2.9, cz + s * 1.0, cz + s * 1.16, 'hazard');
      }
      // Poteaux d'angle du puits (garde-corps) avec feu au sommet.
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const px = x + sx * 2.92;
          const pz = cz + sz * 2.92;
          this.solid(px, 0, pz, 0.26, 1.7, 0.26, metal, false);
          this.solid(px, 1.7, pz, 0.38, 0.12, 0.38, stone, false);
          this.lightBar(px, 1.86, pz, 0.2, 0.2, 0.2, rim, 0.95);
          this.addGlow(px, 1.9, pz, rim, 1.7, 1.7, 0.2);
        }
      }
      // Poutres de rive au-dessus du puits, chaînes et lanternes suspendues.
      for (const sx of [-1, 1]) {
        this.solid(x + sx * 2.92, h - 1.7, cz, 0.3, 0.34, l * 0.34, metal, false);
        this.lightBar(x + sx * 2.74, h - 1.62, cz, 0.06, 0.06, l * 0.32, cold, 0.6);
      }
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          this.chain(x + sx * 1.95, cz + sz * 1.95, h - 1.5, 9);
          this.lightBar(x + sx * 1.95, h - 2.95, cz + sz * 1.95, 0.4, 0.38, 0.4, rim, 0.9);
          this.addGlow(x + sx * 1.95, h - 2.9, cz + sz * 1.95, rim, 2.2, 2.2, 0.24);
        }
      }
      // Faisceau du plafond sur le puits et brume froide qui monte du vide.
      this.lightShaft(x, cz, h, 1.7, 4.0, accent2);
      this.fogVolume(x, 1.0, cz, 0, 1, 0, 2.8, 2.4, 0.8, cold, 0.16);
    }
  }

  // v1.47 (lot 4) — décor des deux dispositions neuves des chapitres 5 à 7 : ROTONDE DES STATUES
  // (Panthéon, marbre et or) et GALERIES DE CONDUITES (Machine-Monde et Porte de Cuivre, fonte, cuivre
  // et turquoise). Déterministe, aucune collision nouvelle (les blocs de la disposition font foi) ;
  // tout est fusionné par matériau au build comme dressV147Layout.
  private dressV147bLayout(
    layout: 'rotonde' | 'conduites',
    x: number,
    w: number,
    l: number,
    h: number,
    ch: number,
    accent: number,
    accent2: number,
  ): void {
    const gold = 0xffd870;
    const marble: SurfaceKind = ch === 4 ? 'marble' : 'steel';
    const form: SurfaceKind = ch === 4 ? 'tile' : 'steel';
    const trim: SurfaceKind = ch === 4 ? 'marble' : 'brass';
    void accent;
    void accent2;
    if (layout === 'rotonde') {
      const cz = -l * 0.56;
      // Estrade de marbre : tablette débordante à liseré d'or, marches aux deux extrémités.
      this.solid(x, 0.5, cz, 5.9, 0.1, 5.9, marble, false);
      for (const s of [-1, 1]) {
        this.solid(x, 0, cz + s * 3.18, 2.7, 0.19, 0.5, marble, false);
        this.solid(x, 0.19, cz + s * 3.0, 2.7, 0.19, 0.42, marble, false);
        this.lightBar(x, 0.2, cz + s * 3.45, 2.4, 0.04, 0.06, gold, 0.7);
      }
      for (const s of [-1, 1]) {
        this.lightBar(x, 0.62, cz + s * 2.86, 5.4, 0.05, 0.07, gold, 0.9);
        this.lightBar(x + s * 2.86, 0.62, cz, 0.07, 0.05, 5.4, gold, 0.9);
      }
      // Colonnes : bases, chapiteaux et colliers d'or sur les six piliers de marbre.
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          for (const [px, pz] of [[x + sx * 2.45, cz + sz * 1.05], [x + sx * 1.05, cz + sz * 2.45]] as [number, number][]) {
            this.solid(px, 0.55, pz, 1.26, 0.2, 1.26, trim, false);
            this.solid(px, 2.5, pz, 1.3, 0.2, 1.3, marble, false);
            this.solid(px, 2.98, pz, 1.5, 0.16, 1.5, marble, false);
            this.lightBar(px, 3.18, pz, 1.0, 0.05, 1.0, gold, 0.9);
            this.addGlow(px, 3.3, pz, gold, 2.0, 1.9, 0.18);
          }
        }
      }
      // Obélisque d'or : pointe, liserés sur les quatre faces et halo.
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.78, 1.2, 4), this.decoMat(gold, true));
      tip.position.set(x, 4.8, cz);
      tip.rotation.y = Math.PI / 4;
      tip.userData.noShadow = true;
      this.group.add(tip);
      this.solid(x, 4.2, cz, 1.46, 0.2, 1.46, trim, false);
      this.solid(x, 0, cz, 1.5, 0.24, 1.5, trim, false);
      for (const [ox, oz, sx, sz] of [[0, 0.63, 0.16, 0.05], [0, -0.63, 0.16, 0.05], [0.63, 0, 0.05, 0.16], [-0.63, 0, 0.05, 0.16]] as [number, number, number, number][]) {
        this.lightBar(x + ox, 2.3, cz + oz, sx, 3.5, sz, 0xffe08a, 0.85);
      }
      this.addGlow(x, 4.6, cz, gold, 4.4, 4.0, 0.26);
      // Lustre annulaire suspendu au-dessus de l'estrade : anneau d'or, six cierges, quatre chaînes.
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.08, 6, 20), this.decoMat(gold, true));
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, h - 2.5, cz);
      ring.userData.noShadow = true;
      this.group.add(ring);
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.3;
        const cx = x + Math.cos(a) * 2.55;
        const cz2 = cz + Math.sin(a) * 2.55;
        this.lightBar(cx, h - 2.34, cz2, 0.14, 0.26, 0.14, 0xffe6b0, 0.95);
        this.addGlow(cx, h - 2.2, cz2, 0xffe0a0, 1.5, 1.5, 0.2);
      }
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          this.chain(x + sx * 1.8, cz + sz * 1.8, h - 0.72, Math.max(4, Math.floor((h - 3.1) / 0.16)));
        }
      }
      // Deux arcs dorés, deux faisceaux de lumière sur l'estrade et brume dorée basse.
      this.ceilingArch(x, w - 0.2, cz - 2.6, h, 'marble', gold, Math.min(2.2, h * 0.24));
      this.ceilingArch(x, w - 0.2, cz + 2.6, h, 'marble', gold, Math.min(2.2, h * 0.24));
      this.lightShaft(x, cz, h, 1.5, 3.8, 0xffe0a0);
      this.fogVolume(x, 0.62, cz, 0, 1, 0, 2.6, 2.2, 4.8, 0xffd890, 0.14);
      this.pulseLamp(this.buildLevel, x, h - 2.9, cz, 0xffe2a8, 42, 26, 1.2);
      // Corniche d'enceinte à 3,4 m sur les deux murs latéraux, liseré d'or.
      for (const side of [-1, 1]) {
        this.solid(x + side * (w - 0.45), 3.4, -l * 0.48, 0.42, 0.24, l * 0.9, marble, false);
        this.lightBar(x + side * (w - 0.7), 3.54, -l * 0.48, 0.06, 0.06, l * 0.88, gold, 0.6);
      }
    } else {
      // GALERIES DE CONDUITES : fonte et cuivre (Machine-Monde) ou cuivre et turquoise (Porte de Cuivre).
      const cu = ch === 6 ? 0xffb050 : 0xffa050;
      const teal = ch === 6 ? 0x7dffc8 : 0x5af0e0;
      for (const side of [-1, 1]) {
        const gx = x + side * (w - 1.6);
        // Galerie : tablette, garde-corps à poteaux, liserés turquoise et bande de danger.
        this.solid(gx, 1.15, -l * 0.52, 2.74, 0.08, l * 0.26, form, false);
        this.lightBar(gx - side * 1.42, 1.2, -l * 0.52, 0.08, 0.07, l * 0.26, teal, 0.85);
        this.lightBar(gx + side * 1.42, 1.2, -l * 0.52, 0.08, 0.07, l * 0.26, teal, 0.85);
        for (let k = 0; k < 5; k++) {
          const pz = -l * (0.39 + k * 0.065);
          this.solid(gx - side * 1.38, 1.23, pz, 0.12, 0.82, 0.12, trim, false);
          if (k < 4) this.lightBar(gx - side * 1.38, 2.03, pz - l * 0.0325, 0.05, 0.05, l * 0.062, cu, 0.8);
        }
        this.floorBand(gx - 1.45, gx + 1.45, -l * 0.65, -l * 0.39, 'hazard');
        // Piles de conduites : quatre tubes verticaux, deux brides, manomètre luisant, riser au plafond.
        for (const f of [0.42, 0.66]) {
          const px = x + side * 3.2;
          const pz = -l * f;
          for (const [ox, oz, rr] of [[-0.36, -0.3, 0.2], [0.34, -0.32, 0.16], [-0.32, 0.34, 0.16], [0.36, 0.32, 0.2]] as [number, number, number][]) {
            this.decoPipe(px + ox, 1.2, pz + oz, 2.4, rr, 'y');
          }
          this.decoPipe(px, 2.2 + (h - 2.2) / 2, pz, h - 2.2, 0.22, 'y');
          for (const y of [0.5, 2.16]) {
            this.solid(px, y, pz, 1.48, 0.14, 1.48, trim, false);
            this.lightBar(px, y + 0.16, pz, 1.1, 0.04, 0.55, cu, 0.75);
          }
          this.addGlow(px - side * 0.72, 1.55, pz, teal, 2.0, 2.4, 0.22);
          this.lightBar(px - side * 0.69, 1.95, pz, 0.05, 0.5, 0.5, teal, 0.9);
        }
        // Grands collecteurs muraux à 2,7 m et 3,0 m, avec colliers, et corniche d'enceinte.
        this.decoPipe(x + side * (w - 0.55), 2.7, -l * 0.5, l * 0.62, 0.16, 'z');
        this.decoPipe(x + side * (w - 0.55), 3.02, -l * 0.5, l * 0.62, 0.1, 'z');
        for (let k = 0; k < 4; k++) {
          this.solid(x + side * (w - 0.55), 2.52, -l * (0.26 + k * 0.16), 0.44, 0.66, 0.18, trim, false);
        }
        this.solid(x + side * (w - 0.42), 3.3, -l * 0.48, 0.38, 0.22, l * 0.84, form, false);
        this.lightBar(x + side * (w - 0.64), 3.44, -l * 0.48, 0.06, 0.06, l * 0.82, cu, 0.55);
      }
      // Collecteur central bas : platine, tube, liseré et halo.
      this.solid(x, 0.95, -l * 0.54, 2.94, 0.08, 1.34, trim, false);
      this.decoPipe(x, 1.36, -l * 0.54, 2.6, 0.26, 'x');
      this.lightBar(x, 1.0, -l * 0.54, 2.5, 0.05, 0.07, cu, 0.85);
      this.addGlow(x, 1.5, -l * 0.54, cu, 2.8, 1.8, 0.22);
      // Traverses de conduites au plafond, d'un mur à l'autre, avec liseré turquoise.
      for (const f of [0.4, 0.6]) {
        this.decoPipe(x, h - 1.3, -l * f, w * 2 - 1.2, 0.17, 'x');
        this.decoPipe(x, h - 1.62, -l * f, w * 2 - 1.2, 0.11, 'x');
        this.lightBar(x, h - 1.14, -l * f, w * 1.7, 0.05, 0.07, teal, 0.6);
      }
      // Deux lampes à arc (cuivre et turquoise), buée qui monte des piles, câble tendu au plafond.
      this.pulseLamp(this.buildLevel, x, h - 2.2, -l * 0.42, cu, 36, 24, 1.3);
      this.pulseLamp(this.buildLevel, x, h - 2.2, -l * 0.66, teal, 34, 24, 1.8);
      for (const side of [-1, 1]) {
        for (const f of [0.42, 0.66]) {
          this.fogVolume(x + side * 3.2, 2.25, -l * f, 0, 1, 0, Math.max(1.4, h - 2.6), 0.6, 1.4, teal, 0.14);
        }
      }
      this.cable(new THREE.Vector3(x - w + 1.0, h - 0.8, -l * 0.32), new THREE.Vector3(x + w - 1.0, h - 0.8, -l * 0.72), 1.2, 0.04);
    }
  }

  // v1.50 — décor des trois dispositions neuves des chapitres 5 à 7 : JUBÉ DES ORANTS (Panthéon,
  // marbre et or), TRÉMIE DES ROUAGES (Machine-Monde, acier, cuivre et turquoise) et PONT DE CUIVRE
  // (Porte de Cuivre, cuivre et vert-de-gris). Déterministe, aucune collision nouvelle (les blocs de
  // la disposition font foi) ; tout réutilise les matériaux et kits existants (mêmes programmes de
  // shader : marbre, laiton, acier, cuivre, barres lumineuses, halos, brume) et se fusionne par
  // matériau au build comme dressV147Layout.
  // v1.52 — décor de la disposition CLOCHES DE BASALTE (Abîme, chapitre 4) : chaque stèle de basalte porte une
  // cloche de laiton (fût, jupe, cerveau, battant) avec liseré et halo violets ; deux lampes à arc. Déterministe,
  // aucune collision nouvelle (les blocs de la disposition font foi), matériaux et shaders existants.
  private dressV152Layout(x: number, l: number, h: number, seed: number, accent: number): void {
    for (const side of [-1, 1]) {
      const tops: [number, number, number][] = [
        [x + side * 3.0, -l * 0.46, 1.5],
        [x + side * 4.4, -l * 0.68, 0.85],
      ];
      for (const [bx, bz, top] of tops) {
        this.solid(bx, top, bz, 0.7, 0.55, 0.7, 'brass', false);
        this.solid(bx, top + 0.55, bz, 0.92, 0.22, 0.92, 'brass', false);
        this.solid(bx, top + 0.77, bz, 0.22, 0.24, 0.22, 'steel', false);
        this.lightBar(bx, top + 0.3, bz, 0.76, 0.05, 0.76, 0xb46cff, 0.8);
        this.addGlow(bx, top + 0.5, bz, accent, 2.4, 2.0, 0.22);
      }
    }
    this.pulseLamp(seed, x, Math.min(h - 2.2, 3.8), -l * 0.48, accent, 40, 24, 1.4);
    this.pulseLamp(seed, x, Math.min(h - 2.2, 3.8), -l * 0.68, 0x45f0d0, 34, 22, 1.9);
  }

  // v1.55 — TERRASSES DE MARBRE (Panthéon, chapitre 5, 5-03) : décor des trois degrés et des deux balustrades.
  // Déterministe, aucune collision nouvelle (les blocs de layoutBlocks font foi), matériaux et kits existants
  // (marbre, or, barres lumineuses, halos, faisceaux, brume, lampes à arc).
  private dressV155Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffd870;
    const ivory = 0xfff2d8;
    // Trois degrés : liseré d'or sur le nez de chaque marche et tablette de marbre débordante.
    for (const side of [-1, 1]) {
      const tx = x + side * 5.1;
      for (const [fz, top] of [[0.43, 0.3], [0.5, 0.6], [0.57, 0.9]] as [number, number][]) {
        this.solid(tx, top, -l * fz, 7.44, 0.06, l * 0.05 + 0.34, 'marble', false);
        this.lightBar(tx, top + 0.04, -l * fz + (l * 0.05 + 0.34) / 2 - 0.05, 7.2, 0.05, 0.06, gold, 0.85);
      }
      // Balustrade : couronnement de marbre, liseré d'or, urne lumineuse à chaque extrémité.
      const bx = x + side * 3.9;
      const bz = -l * 0.27;
      this.solid(bx, 1.1, bz, 0.6, 0.1, l * 0.14, 'marble', false);
      this.lightBar(bx, 1.17, bz, 0.07, 0.06, l * 0.13, gold, 0.85);
      for (const e of [-1, 1]) {
        this.solid(bx, 0, bz + e * (l * 0.07), 0.66, 1.42, 0.3, 'marble', false);
        this.lightBar(bx, 1.47, bz + e * (l * 0.07), 0.2, 0.1, 0.2, ivory, 0.95);
        this.addGlow(bx, 1.56, bz + e * (l * 0.07), gold, 1.6, 1.6, 0.22);
      }
      this.engagedPillar(x + side * (w - 0.55), -l * 0.3, h - 1, 'marble', gold);
    }
    // Tablier du fond au-delà du troisième degré : liseré et urne centrale.
    this.lightBar(x, 0.94, -l * 0.6, 7.2, 0.05, 0.07, gold, 0.7);
    this.addGlow(x, 1.4, -l * 0.475, ivory, 3.0, 2.4, 0.18);
    // Deux faisceaux de lumière froids sur les terrasses, brume dorée basse, deux lampes à arc.
    this.ceilingArch(x, w - 0.2, -l * 0.42, h, 'marble', gold, Math.min(2.2, h * 0.24));
    this.lightShaft(x, -l * 0.47, h, 1.3, 3.4, ivory);
    this.fogVolume(x, 0.62, -l * 0.47, 0, 1, 0, 2.4, 2.0, 5.0, gold, 0.12);
    this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.3, gold, 40, 24, 1.3);
    this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.56, ivory, 38, 24, 1.8);
  }

  // v1.58 — ESTRADE DES NOYÉS (Abîme, chapitre 4, 4-02 et 4-06) : décor de l'estrade, des deux degrés, des deux
  // piliers et des quatre blocs de couvert. Déterministe, aucune collision nouvelle (les blocs de layoutBlocks font
  // foi), matériaux et kits existants (basalte, barres lumineuses, halos, faisceaux, brume, lampes à arc).
  private dressV158Layout(x: number, w: number, l: number, h: number): void {
    const teal = 0x45f0d0;
    const pale = 0xcfc0ee;
    const cz = -l * 0.52;
    // Estrade : tablette de basalte clair sur le nez, liseré turquoise, capuchon et halo sur chaque pilier.
    this.solid(x, 0.55, cz + 2.82, 5.68, 0.08, 0.1, 'abyss', false);
    this.lightBar(x, 0.68, cz + 2.88, 5.4, 0.05, 0.07, teal, 0.85);
    for (const side of [-1, 1]) {
      const px = x + side * 1.75;
      this.solid(px, 2.1, cz, 1.12, 0.1, 1.12, 'abyss', false);
      this.lightBar(px, 2.26, cz, 1.0, 0.05, 0.07, teal, 0.85);
      this.addGlow(px, 2.4, cz, teal, 1.8, 1.8, 0.2);
      // Blocs de couvert : couronnement de basalte, liseré pâle et halo.
      for (const dz of [0.36, 0.74]) {
        const bx = x + side * (w - 2.2);
        const bz = -l * dz;
        this.solid(bx, 0.95, bz, 1.88, 0.08, 1.88, 'abyss', false);
        this.lightBar(bx, 1.08, bz, 1.5, 0.05, 0.07, pale, 0.75);
        this.addGlow(bx, 1.24, bz, teal, 1.5, 1.5, 0.16);
      }
      this.engagedPillar(x + side * (w - 0.55), cz, h - 1, 'abyss', teal);
    }
    // Deux degrés d'accès : tablette et liseré turquoise sur le nez de chaque marche.
    this.solid(x, 0.42, cz + 3.25, 3.68, 0.06, 0.94, 'abyss', false);
    this.lightBar(x, 0.52, cz + 3.7, 3.5, 0.05, 0.06, teal, 0.8);
    this.solid(x, 0.28, cz + 4.15, 3.68, 0.06, 0.94, 'abyss', false);
    this.lightBar(x, 0.38, cz + 4.6, 3.5, 0.05, 0.06, teal, 0.8);
    // Brume basse sur l'estrade, faisceau froid, arche de basalte, deux lampes à arc.
    this.fogVolume(x, 0.5, cz, 0, 1, 0, 2.2, 1.6, 4.0, teal, 0.1);
    this.lightShaft(x, cz, h, 1.2, 3.2, pale);
    this.ceilingArch(x, w - 0.2, cz, h, 'abyss', teal, Math.min(2.0, h * 0.22));
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz + 1.2, teal, 38, 24, 1.2);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz - 1.6, pale, 36, 24, 1.9);
  }

  // v1.63 — BELVÉDÈRE SUR PILOTIS (chapitres 1 et 2, 1-08 et 2-03) : décor de la tour de guet, de la promenade
  // haute, du retour sur pilotis, des deux degrés et des deux blocs de couvert. Déterministe, aucune collision
  // nouvelle (les sept blocs de layoutBlocks font foi), matériaux et kits existants (acier, barres lumineuses,
  // halos, faisceaux, brume, arche, lampes à arc).
  private dressV163Layout(x: number, w: number, l: number, h: number): void {
    const amber = 0xffb050;
    const pale = 0xfff0d0;
    const cz = -l * 0.6;
    const rx = x + (w - 2.2);
    // Tour de guet : couronnement d'acier, liseré ambre, halo, faisceau vertical et arche.
    this.solid(x - 2.9, 2.3, cz, 2.56, 0.08, 2.56, 'steel', false);
    this.lightBar(x - 2.9, 2.44, cz, 2.2, 0.05, 0.08, amber, 0.85);
    this.addGlow(x - 2.9, 2.6, cz, amber, 1.8, 1.8, 0.2);
    this.lightShaft(x - 2.9, cz, h, 1.0, 2.8, pale);
    this.ceilingArch(x - 2.9, 2.9, cz, h, 'steel', amber, Math.min(1.6, h * 0.2));
    // Promenade haute : liseré de crête, fentes lumineuses sur la face intérieure, deux halos d'extrémité.
    this.lightBar(rx, 1.22, -l * 0.62, 0.08, 0.05, l * 0.34, amber, 0.8);
    for (const lz of [-0.76, -0.62, -0.48]) {
      this.lightBar(rx - 1.42, 0.6, -l * lz, 0.05, 0.5, 0.08, pale, 0.6);
    }
    for (const lz of [-0.79, -0.45]) this.addGlow(rx, 1.36, -l * lz, pale, 1.5, 1.5, 0.16);
    // Retour sur pilotis : liseré de crête et deux halos.
    const bx = x + (w + 0.8) / 2;
    this.lightBar(bx, 1.22, -l * 0.82 + 0.98, w - 2.9, 0.05, 0.06, amber, 0.8);
    for (const side of [-1, 1]) this.addGlow(bx + side * (w - 3.6) * 0.34, 1.36, -l * 0.82, pale, 1.4, 1.4, 0.16);
    // Deux degrés d'accès : liseré ambre sur le nez de chaque marche.
    this.lightBar(rx, 0.78, -l * 0.44 + 0.95, 2.1, 0.05, 0.06, amber, 0.8);
    this.lightBar(rx, 0.42, -l * 0.44 + 1.85, 2.1, 0.05, 0.06, amber, 0.8);
    // Blocs de couvert : couronnement d'acier, liseré pâle et halo.
    for (const side of [-1, 1]) {
      const cx = x + side * 2.6;
      const bz = -l * 0.3;
      this.solid(cx, 0.95, bz, 1.78, 0.08, 1.78, 'steel', false);
      this.lightBar(cx, 1.08, bz, 1.4, 0.05, 0.07, pale, 0.75);
      this.addGlow(cx, 1.24, bz, amber, 1.5, 1.5, 0.16);
    }
    // Brume basse sur le belvédère et deux lampes à arc.
    this.fogVolume(x - 1.0, 0.5, cz, 0, 1, 0, 2.2, 1.6, 4.0, amber, 0.1);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz + 1.2, amber, 38, 24, 1.2);
    this.pulseLamp(this.buildLevel, rx, h - 2.4, -l * 0.44 + 0.4, pale, 36, 24, 1.9);
  }

  // v1.64 — L'AMPHITHÉÂTRE (chapitres 1 et 2, 2-05 et 3-02) : décor des trois gradins, du pilier de pierre et
  // des deux couverts. Déterministe, aucune collision nouvelle (les six blocs de layoutBlocks font foi),
  // matériaux et kits existants (acier, barres lumineuses, halos, faisceaux, brume, arche, lampes à arc).
  private dressV164Layout(x: number, w: number, l: number, h: number): void {
    void w;
    const gold = 0xffc060;
    const pale = 0xfff0d8;
    // Trois gradins : liseré doré et halo au nez de chaque marche.
    const bz0 = -l * 0.58;
    const gx = [x - 2.9, x - 3.5, x - 4.2];
    const gz = [bz0, bz0 - 1.5, bz0 - 2.9];
    const gh = [0.95, 1.6, 2.3];
    const gs = [4.6, 3.4, 2.2];
    for (let i = 0; i < 3; i++) {
      this.lightBar(gx[i]!, gh[i]! + 0.05, gz[i]! + 0.72, gs[i]! - 0.4, 0.05, 0.07, gold, 0.8);
      this.addGlow(gx[i]!, gh[i]! + 0.24, gz[i]! + 0.5, gold, 1.4, 1.4, 0.15);
    }
    // Gradin haut : faisceau vertical et arche.
    this.lightShaft(x - 4.2, gz[2]!, h, 1.0, 2.6, pale);
    this.ceilingArch(x - 4.2, 2.9, gz[2]!, h, 'steel', gold, Math.min(1.6, h * 0.2));
    // Pilier de pierre à droite : liseré, halo et faisceau court.
    this.lightBar(x + 2.9, 2.42, -l * 0.66, 1.5, 0.05, 0.08, pale, 0.8);
    this.addGlow(x + 2.9, 2.56, -l * 0.66, gold, 1.8, 1.8, 0.2);
    this.lightShaft(x + 2.9, -l * 0.66, h, 0.8, 2.4, pale);
    // Deux couverts bas : couronnement, liseré et halo.
    for (const side of [-1, 1]) {
      const cx = x + side * 2.6;
      const cz = -l * 0.3;
      this.solid(cx, 0.95, cz, 1.78, 0.08, 1.78, 'steel', false);
      this.lightBar(cx, 1.08, cz, 1.4, 0.05, 0.07, gold, 0.75);
      this.addGlow(cx, 1.24, cz, pale, 1.5, 1.5, 0.16);
    }
    // Brume basse sur les gradins et deux lampes à arc.
    this.fogVolume(x - 1.6, 0.5, bz0, 0, 1, 0, 2.2, 1.6, 4.0, gold, 0.1);
    this.pulseLamp(this.buildLevel, x, h - 2.4, bz0 + 1.0, gold, 38, 24, 1.4);
    this.pulseLamp(this.buildLevel, x + 2.9, h - 2.4, -l * 0.66 + 0.6, pale, 36, 24, 1.9);
  }

  // v1.65 — LE BASTION (chapitres 1 et 3, 1-05 et 3-03) : décor des deux bastions de pierre et de leurs deux
  // degrés, du muret central. Déterministe, aucune collision nouvelle (les sept blocs de layoutBlocks font foi),
  // matériaux et kits existants (acier, barres lumineuses, halos, faisceaux, brume, arche, lampes à arc).
  private dressV165Layout(x: number, w: number, l: number, h: number): void {
    void w;
    const azur = 0x60c8ff;
    const pale = 0xe8f4ff;
    const tz = -l * 0.56;
    for (const side of [-1, 1]) {
      const tx = x + side * 3.4;
      // Couronnement du bastion : liseré, halo et faisceau vertical.
      this.solid(tx, 2.3, tz, 2.9, 0.08, 2.9, 'steel', false);
      this.lightBar(tx, 2.44, tz + 1.3, 2.2, 0.05, 0.07, azur, 0.8);
      this.addGlow(tx, 2.6, tz, azur, 1.8, 1.8, 0.18);
      this.lightShaft(tx, tz, h, 0.9, 2.6, pale);
      // Nez des deux degrés : liseré et halo.
      const mx = x + side * 4.3;
      this.lightBar(mx, 1.64, tz + 2.7, 1.8, 0.05, 0.07, pale, 0.75);
      this.addGlow(mx, 1.8, tz + 2.55, azur, 1.4, 1.4, 0.14);
      const lx = x + side * 4.8;
      this.lightBar(lx, 0.99, tz + 3.85, 1.8, 0.05, 0.07, azur, 0.7);
      this.addGlow(lx, 1.14, tz + 3.7, pale, 1.3, 1.3, 0.14);
    }
    // Muret central : couronnement, liseré et halo.
    this.solid(x, 0.95, -l * 0.72, 3.7, 0.08, 1.3, 'steel', false);
    this.lightBar(x, 1.08, -l * 0.72, 3.0, 0.05, 0.07, azur, 0.75);
    this.addGlow(x, 1.24, -l * 0.72, pale, 1.6, 1.6, 0.16);
    // Arche au-dessus du passage central, brume basse entre les bastions et deux lampes à arc.
    this.ceilingArch(x, 2.9, tz - 0.2, h, 'steel', azur, Math.min(1.8, h * 0.22));
    this.fogVolume(x, 0.5, tz, 0, 1, 0, 4.0, 1.8, 5.0, azur, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.4, h - 2.4, tz + 1.0, azur, 38, 24, 1.4);
    this.pulseLamp(this.buildLevel, x + 3.4, h - 2.4, tz + 1.0, pale, 36, 24, 1.9);
  }

  // v1.66 — LE DÉDALE (chapitres 1 et 2, 1-02 et 2-06) : décor des trois murs de la chicane (couronnement d'acier,
  // liseré et halo émeraude 0x8affd0 au nez libre, faisceau vertical, arche au-dessus de la chicane, brume basse,
  // deux lampes à arc). Déterministe, aucune collision nouvelle (les trois blocs de layoutBlocks font foi),
  // matériaux et kits existants (acier, barres lumineuses, halos, faisceaux, brume, arche, lampes à arc).
  private dressV166Layout(x: number, w: number, l: number, h: number): void {
    const emerald = 0x8affd0;
    const pale = 0xe8fff4;
    for (let i = 0; i < 3; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = -l * (0.42 + 0.16 * i);
      const cx = x + side * 0.25 * w;
      const tipX = x - side * 0.5 * w;
      this.solid(cx, 2.2, z, 1.5 * w + 0.1, 0.08, 0.9, 'steel', false);
      this.lightBar(tipX, 2.32, z, 0.08, 0.07, 0.7, emerald, 0.8);
      this.addGlow(tipX, 2.46, z, emerald, 1.6, 1.6, 0.16);
      this.lightShaft(tipX, z, h, 0.8, 2.4, pale);
      this.lightBar(cx + side * 0.3 * w, 2.32, z, 2.6, 0.05, 0.07, pale, 0.7);
    }
    this.ceilingArch(x, w - 0.2, -l * 0.58, h, 'steel', emerald, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, -l * 0.58, 0, 1, 0, w * 0.5, 1.6, 4.0, emerald, 0.1);
    this.pulseLamp(this.buildLevel, x - 0.5 * w, h - 2.4, -l * 0.5, emerald, 38, 24, 1.4);
    this.pulseLamp(this.buildLevel, x + 0.5 * w, h - 2.4, -l * 0.66, pale, 36, 24, 1.9);
  }

  // v1.67 — L'ARÊTE (chapitres 1 et 7, 1-03 et 7-07) : décor de l'arête centrale et des quatre couverts (couronnement
  // d'acier, liseré et halo ambre 0xffb050 aux deux bouts de l'arête, faisceaux verticaux, barres lumineuses sur les
  // couverts, arche au-dessus de l'arête, brume basse, deux lampes à arc). Déterministe, aucune collision nouvelle
  // (les cinq blocs de layoutBlocks font foi), matériaux et kits existants (acier, barres lumineuses, halos,
  // faisceaux, brume, arche, lampes à arc).
  private dressV167Layout(x: number, w: number, l: number, h: number): void {
    const amber = 0xffb050;
    const pale = 0xfff0d8;
    const az = l * 0.32;
    for (const side of [-1, 1]) {
      const z = -l * 0.58 + side * (az / 2 + 0.05);
      this.lightBar(x, 2.34, z, 0.78, 0.07, 0.1, amber, 0.8);
      this.addGlow(x, 2.5, z, amber, 1.6, 1.6, 0.16);
      this.lightShaft(x, z, h, 0.8, 2.4, pale);
    }
    this.solid(x, 2.24, -l * 0.58, 0.9, 0.08, az + 0.1, 'steel', false);
    for (const sx of [-1, 1]) {
      for (const f of [0.4, 0.72]) {
        const cx = x + sx * 2.8;
        const cz = -l * f;
        this.solid(cx, 1.0, cz, 1.78, 0.06, 1.78, 'steel', false);
        this.lightBar(cx + sx * 0.9, 0.72, cz, 0.06, 0.5, 0.5, amber, 0.7);
        this.addGlow(cx + sx * 0.96, 0.72, cz, amber, 0.9, 0.9, 0.12);
      }
    }
    this.ceilingArch(x, w - 0.2, -l * 0.58, h, 'steel', amber, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, -l * 0.58, 0, 1, 0, w * 0.35, 1.6, l * 0.18, amber, 0.1);
    this.pulseLamp(this.buildLevel, x - 2.8, h - 2.4, -l * 0.56, amber, 38, 24, 1.4);
    this.pulseLamp(this.buildLevel, x + 2.8, h - 2.4, -l * 0.56, pale, 36, 24, 1.9);
  }

  // v1.68 — L'ENCLUME (chapitres 2 et 7, 2-07 et 7-02) : décor de l'enclume centrale, du socle, des deux bigorneaux
  // et du bloc du fond (couronnements d'acier, liserés et halos ambre 0xff9a40, barres pâles 0xffe8c8, faisceaux
  // verticaux, arche au-dessus de l'enclume, brume basse ambre, deux lampes à arc). Déterministe, aucune collision
  // nouvelle (les cinq blocs de layoutBlocks font foi), matériaux et kits existants (acier, barres lumineuses, halos,
  // faisceaux, brume, arche, lampes à arc).
  private dressV168Layout(x: number, w: number, l: number, h: number): void {
    const amber = 0xff9a40;
    const pale = 0xffe8c8;
    const az = -l * 0.62;
    this.solid(x, 2.38, az, 3.5, 0.08, 2.7, 'steel', false);
    this.lightBar(x, 2.48, az, 3.0, 0.06, 0.1, amber, 0.8);
    this.addGlow(x, 2.62, az, amber, 1.8, 1.8, 0.16);
    this.lightShaft(x, az, h, 0.9, 2.6, pale);
    this.lightBar(x, 1.02, -l * 0.44, 2.2, 0.05, 0.1, pale, 0.7);
    for (const side of [-1, 1]) {
      const cx = x + side * 3.2;
      const cz = -l * 0.58;
      this.solid(cx, 1.0, cz, 1.86, 0.06, 1.86, 'steel', false);
      this.lightBar(cx, 1.0, cz, 1.7, 0.05, 0.1, amber, 0.7);
      this.addGlow(cx, 1.16, cz, amber, 1.0, 1.0, 0.12);
    }
    this.lightBar(x, 1.02, -l * 0.84, 1.8, 0.05, 0.1, pale, 0.6);
    this.ceilingArch(x, w - 0.2, az, h, 'steel', amber, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, az, 0, 1, 0, w * 0.32, 1.6, 2.6, amber, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.2, h - 2.4, az, amber, 38, 24, 1.4);
    this.pulseLamp(this.buildLevel, x + 3.2, h - 2.4, az, pale, 36, 24, 1.9);
  }

  // v1.69 — LA CAGE (chapitres 4 et 6, 4-05 et 6-03) : élément de décor non solide au-dessus des quatre montants —
  // couronne de la cage (quatre barres lumineuses ambre 0xffc060 en cadre), barreaux verticaux décoratifs, chaîne et
  // lanterne pâle 0xfff0d0 suspendue au centre (halo + faisceau), liseré du bloc bas central, arche au-dessus de la
  // cage, brume basse ambre et deux lampes à arc. Déterministe, aucune collision nouvelle (les cinq blocs de
  // layoutBlocks font foi), matériaux et kits existants (barres lumineuses, halos, faisceaux, brume, arche, lampes).
  private dressV169Layout(x: number, w: number, l: number, h: number): void {
    const amber = 0xffc060;
    const pale = 0xfff0d0;
    const cz = -l * 0.52;
    const half = 2.4;
    // Couronne de la cage (non solide) : cadre carré de barres lumineuses au sommet des montants.
    for (const side of [-1, 1]) {
      this.lightBar(x, 2.78, cz + side * half, half * 2 + 0.2, 0.08, 0.1, amber, 0.85);
      this.lightBar(x + side * half, 2.78, cz, 0.1, 0.08, half * 2 + 0.2, amber, 0.85);
    }
    // Barreaux décoratifs (non solides) sur les deux faces latérales, de la couronne au sol.
    for (const side of [-1, 1]) {
      for (const d of [-1.2, 0, 1.2]) {
        this.lightBar(x + side * half, 1.6, cz + d, 0.06, 2.2, 0.06, amber, 0.5);
      }
    }
    // Chaîne et lanterne pâle suspendue au-dessus du bloc bas central, halo et faisceau.
    this.lightBar(x, (h + 2.8) / 2, cz, 0.06, Math.max(0.4, h - 2.8), 0.06, amber, 0.7);
    this.addGlow(x, 2.55, cz, pale, 1.8, 1.8, 0.2);
    this.lightShaft(x, cz, h, 0.9, 2.8, pale);
    this.lightBar(x, 1.02, cz, 2.2, 0.05, 2.2, amber, 0.7);
    // Arche au-dessus de la cage, brume basse ambre et deux lampes à arc.
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', amber, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.36, 1.8, 3.4, amber, 0.1);
    this.pulseLamp(this.buildLevel, x - 2.8, h - 2.4, cz, amber, 38, 24, 1.4);
    this.pulseLamp(this.buildLevel, x + 2.8, h - 2.4, cz, pale, 36, 24, 1.9);
  }

  // v1.69 — FORME : 5-09 LE SANCTUAIRE (niveau 48, SALLE OUVERTE sans bloc ni décor propre, Panthéon). Rendu seul :
  // aucune collision nouvelle (tout est posé en collide = false), aucun ennemi ni placement modifié. Trois paires de
  // pilastres d'ivoire non solides le long des deux murs (fût, base, chapiteau doré, fente lumineuse et halo), trois
  // arches de plafond, une bande de sol le long des murs, un faisceau sur l'arène, une brume basse pâle et quatre
  // lampes à arc dorées/pâles : les murs cessent d'être noirs et la salle prend un rythme lisible.
  private dressV169Sanctuaire(x: number, w: number, l: number, h: number): void {
    const gold = 0xffe08a;
    const pale = 0xfff6e0;
    for (const side of [-1, 1]) {
      const px = x + side * (w - 0.6);
      this.floorBand(px - 0.45, px + 0.45, -0.5, -l + 0.5, 'hazard');
      for (const f of [0.12, 0.4, 0.68]) {
        const z = -l * f;
        this.solid(px, 0, z, 0.78, h - 1.5, 0.78, 'tile', false);
        this.solid(px, 0, z, 1.1, 0.36, 1.1, 'tile', false);
        this.lightBar(px, h - 1.64, z, 1.02, 0.07, 1.02, gold, 0.9);
        this.lightBar(px - side * 0.42, 3.0, z, 0.06, 3.0, 0.14, pale, 0.5);
        this.addGlow(px, h - 1.3, z, gold, 1.7, 1.7, 0.18);
        this.addGlow(px - side * 0.5, 3.0, z, pale, 1.2, 2.6, 0.12);
      }
    }
    for (const f of [0.24, 0.54, 0.84]) this.ceilingArch(x, w - 0.2, -l * f, h, 'steel', gold, Math.min(2.0, h * 0.2));
    this.lightShaft(x, -l * 0.28, h, 1.2, 3.4, pale);
    this.fogVolume(x, 0.5, -l * 0.4, 0, 1, 0, w * 0.5, 1.8, 4.0, gold, 0.08);
    this.pulseLamp(this.buildLevel, x - (w - 2.4), 3.2, -l * 0.18, gold, 40, 26, 1.3);
    this.pulseLamp(this.buildLevel, x + (w - 2.4), 3.2, -l * 0.18, pale, 38, 26, 1.8);
    this.pulseLamp(this.buildLevel, x - (w - 2.4), 3.2, -l * 0.62, pale, 40, 26, 1.5);
    this.pulseLamp(this.buildLevel, x + (w - 2.4), 3.2, -l * 0.62, gold, 38, 26, 2.0);
  }

  // v1.70 — LE CLOÎTRE (chapitres 1 et 6, 1-09 et 6-09) : décor non solide de l'enceinte — liseré doré 0xffd27a au
  // sommet du socle central, lanterne pâle 0xfff0d8 au-dessus du socle (halo + faisceau), quatre halos pâles aux angles
  // de l'enceinte, arche au-dessus du cloître, brume basse ambre et deux lampes à arc. Déterministe, aucune collision
  // nouvelle (les neuf blocs de layoutBlocks font foi), matériaux et kits existants (barres lumineuses, halos,
  // faisceaux, brume, arche, lampes à arc).
  private dressV170Layout(x: number, w: number, l: number, h: number): void {
    const amber = 0xffd27a;
    const pale = 0xfff0d8;
    const cz = -l * 0.56;
    this.lightBar(x, 1.02, cz, 1.2, 0.05, 1.2, amber, 0.75);
    this.addGlow(x, 2.5, cz, pale, 1.8, 1.8, 0.18);
    this.lightShaft(x, cz, h, 0.9, 2.8, pale);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.addGlow(x + sx * 3.6, 1.25, cz + sz * 3.6, amber, 1.3, 1.3, 0.14);
      }
    }
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', amber, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.34, 1.7, 3.0, amber, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.2, h - 2.4, cz, amber, 38, 24, 1.4);
    this.pulseLamp(this.buildLevel, x + 3.2, h - 2.4, cz, pale, 36, 24, 1.9);
  }

  // v1.72 — L'ÉCHIQUIER (chapitres 3 et 5, 3-06 et 5-05) : décor non solide du damier — liseré turquoise pâle
  // 0x9ae0d0 au sommet de chacun des cinq piliers bas, lanterne crème 0xffe6b0 au-dessus du pilier central (halo +
  // faisceau), quatre halos pâles aux coins du damier, arche au-dessus, brume basse et deux lampes à arc.
  // Déterministe, aucune collision nouvelle (les cinq blocs de layoutBlocks font foi), kits existants.
  private dressV172Layout(x: number, w: number, l: number, h: number): void {
    const teal = 0x9ae0d0;
    const cream = 0xffe6b0;
    const cz = -l * 0.56;
    const sp = 3.2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        this.lightBar(x + sx * sp, 1.02, cz + sz * sp, 1.0, 0.05, 1.0, teal, 0.7);
        this.addGlow(x + sx * sp, 1.35, cz + sz * sp, cream, 1.4, 1.4, 0.14);
      }
    }
    this.lightBar(x, 1.02, cz, 1.0, 0.05, 1.0, teal, 0.85);
    this.addGlow(x, 2.5, cz, cream, 1.9, 1.9, 0.18);
    this.lightShaft(x, cz, h, 0.9, 2.8, cream);
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', teal, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.34, 1.7, 3.0, teal, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.2, h - 2.4, cz, cream, 38, 24, 1.5);
    this.pulseLamp(this.buildLevel, x + 3.2, h - 2.4, cz, teal, 36, 24, 2.0);
  }

  // v1.73 — LE PEIGNE (chapitres 2 et 6, 2-10 et 6-10) : décor non solide de la rangée de dents — liseré cuivré
  // 0xffb86a au sommet de chacune des cinq dents, halo crème 0xfff0d0 au-dessus de la dent centrale (halo + faisceau),
  // arche au-dessus, brume basse et deux lampes à arc. Déterministe, aucune collision nouvelle (les cinq blocs de
  // layoutBlocks font foi), kits existants.
  // v1.74 — LE CALVAIRE (chapitres 4 et 7, 4-08 et 7-03) : décor non solide de la croix — liserés d'or sur la crête des quatre
  // bras et du noyau, halo rouge braise à la croisée, faisceau d'ivoire, arche de marbre, brume dorée basse et deux lampes à
  // arc. Déterministe, aucune collision nouvelle (les cinq blocs de layoutBlocks font foi), marbre, or et kits existants,
  // aucun shader neuf.
  // v1.75 — LES ORGUES (chapitres 1 et 5, 2-09 et 6-07) : décor non solide des six tuyaux — liseré d'or sur la crête de
  // chacun, lanterne ivoire au-dessus du tuyau central (halo + faisceau), arche de cuivre, brume dorée basse et deux
  // lampes à arc. Déterministe, aucune collision nouvelle (les six blocs de layoutBlocks font foi), marbre, or et kits
  // existants, aucun shader neuf.
  private dressV175Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffd870;
    const ivory = 0xfff2d8;
    const cz = -l * 0.56;
    const dxs = [-3.0, -1.8, -0.6, 0.6, 1.8, 3.0];
    const hts = [1.4, 2.0, 2.6, 2.6, 2.0, 1.4];
    for (let i = 0; i < 6; i++) {
      const px = x + dxs[i]!;
      const top = hts[i]! + 0.04;
      this.lightBar(px, top, cz, 1.0, 0.05, 0.08, gold, 0.8);
      this.lightBar(px, top - hts[i]! / 2, cz + 0.71, 0.1, hts[i]! - 0.3, 0.05, ivory, 0.35);
      this.addGlow(px, hts[i]! + 0.35, cz, gold, 1.1, 1.1, 0.12);
    }
    // Tuyau central : lanterne d'ivoire, halo, faisceau, arche, brume et deux lampes.
    this.lightBar(x, 2.66, cz, 0.5, 0.06, 0.5, ivory, 0.95);
    this.addGlow(x, 3.1, cz, ivory, 1.9, 1.9, 0.18);
    this.lightShaft(x, cz, h, 0.9, 2.6, ivory);
    this.ceilingArch(x, w - 0.2, cz, h, 'brass', gold, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.3, 1.5, 2.8, gold, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.2, h - 2.4, cz, ivory, 38, 24, 1.5);
    this.pulseLamp(this.buildLevel, x + 3.2, h - 2.4, cz, gold, 36, 24, 2.0);
  }

  // v1.76 — LES STALLES (chapitres 2 et 5, 3-03 et 5-06) : décor non solide des six blocs — liseré d'or sur la crête de
  // chacun, lanterne ivoire dans l'allée centrale (halo + faisceau), arche d'acier, brume dorée basse et deux lampes à
  // arc. Déterministe, aucune collision nouvelle (les six blocs de layoutBlocks font foi), marbre, or et kits existants,
  // aucun shader neuf.
  private dressV176Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffd870;
    const ivory = 0xfff2d8;
    const cz = -l * 0.65;
    const zs = [-0.5 * l, -0.65 * l, -0.8 * l];
    for (const side of [-1, 1]) {
      for (const bz of zs) {
        const px = x + side * 2.4;
        this.lightBar(px, 1.94, bz, 1.2, 0.05, 0.08, gold, 0.85);
        this.lightBar(px, 1.32, bz + side * 1.01, 0.8, 0.06, 0.05, ivory, 0.4);
        this.addGlow(px, 2.3, bz, gold, 1.0, 1.0, 0.1);
      }
    }
    // Allée centrale : lanterne d'ivoire, halo, faisceau, arche, brume et deux lampes.
    this.lightBar(x, 2.9, cz, 0.5, 0.06, 0.5, ivory, 0.95);
    this.addGlow(x, 3.35, cz, ivory, 1.8, 1.8, 0.16);
    this.lightShaft(x, cz, h, 0.9, 2.6, ivory);
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', gold, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.28, 1.5, 2.8, gold, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.2, h - 2.4, cz, ivory, 38, 24, 1.5);
    this.pulseLamp(this.buildLevel, x + 3.2, h - 2.4, cz, gold, 36, 24, 2.0);
  }

  // v1.77 — LA DIAGONALE (chapitres 1 et 4, 1-10 et 4-10) : décor non solide des six marches — liseré d'or sur la crête de
  // chacune, liseré d'ivoire sur la contremarche (face vers l'entrée), halo doré par marche, fanal d'ivoire au sommet de
  // l'escalier (halo + faisceau), arche d'acier, brume dorée basse et deux lampes à arc. Déterministe, aucune collision
  // nouvelle (les six marches de layoutBlocks font foi), marbre, or et kits existants, aucun shader neuf.
  private dressV177Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffd870;
    const ivory = 0xfff2d8;
    for (let i = 0; i < 6; i++) {
      const px = x - 3.5 + 1.4 * i;
      const pz = -l * (0.46 + 0.05 * i);
      const top = 0.4 * (i + 1);
      this.lightBar(px, top + 0.04, pz, 1.4, 0.05, 0.1, gold, 0.85);
      this.lightBar(px, top * 0.5, pz + 1.12, 1.1, 0.05, 0.05, ivory, 0.35);
      this.lightBar(px, 0.06, pz + 1.12, 1.4, 0.05, 0.05, gold, 0.25);
      this.addGlow(px, top + 0.35, pz, gold, 0.9, 0.9, 0.08);
    }
    // Fanal d'ivoire au sommet de l'escalier (droite-sur), halo, faisceau, arche, brume et deux lampes.
    const sx = x + 3.5;
    const sz = -l * 0.71;
    this.lightBar(sx, 3.1, sz, 0.5, 0.06, 0.5, ivory, 0.95);
    this.addGlow(sx, 3.55, sz, ivory, 1.8, 1.8, 0.16);
    this.lightShaft(sx, sz, h, 0.9, 2.4, ivory);
    this.ceilingArch(x, w - 0.2, -l * 0.58, h, 'steel', gold, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, -l * 0.58, 0, 1, 0, w * 0.28, 1.5, 2.8, gold, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.4, h - 2.4, -l * 0.46, ivory, 38, 24, 1.5);
    this.pulseLamp(this.buildLevel, x + 3.4, h - 2.4, -l * 0.71, gold, 36, 24, 2.0);
  }

  // v1.78 — LE TIRE-BOUCHON (chapitres 3 et 5, 3-10 et 5-10) : décor non solide des quatre murs — couronnement d'acier,
  // liseré de cuivre au bout du passage, halo orange, faisceau, barre lumineuse le long du mur, arche d'acier, brume basse
  // et deux lampes à arc. Déterministe, aucune collision nouvelle (les quatre murs de layoutBlocks font foi), acier, cuivre
  // et kits existants, aucun shader neuf.
  private dressV178Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xe08a4a;
    const amber = 0xffb070;
    for (let i = 0; i < 4; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = -l * (0.40 + 0.105 * i);
      const cx = x + side * 0.2 * w;
      const tipX = x - side * 0.3 * w;
      this.solid(cx, 2.4, z, 1.6 * w + 0.1, 0.08, 0.9, 'steel', false);
      this.lightBar(tipX, 2.52, z, 0.08, 0.07, 0.7, copper, 0.8);
      this.addGlow(tipX, 2.66, z, amber, 1.6, 1.6, 0.16);
      this.lightBar(cx + side * 0.3 * w, 0.12, z + 0.46, 2.6, 0.06, 0.08, copper, 0.55);
      this.lightBar(cx + side * 0.3 * w, 2.52, z, 2.6, 0.05, 0.07, amber, 0.7);
    }
    this.ceilingArch(x, w - 0.2, -l * 0.56, h, 'steel', copper, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, -l * 0.56, 0, 1, 0, w * 0.42, 1.6, 4.0, copper, 0.1);
    this.pulseLamp(this.buildLevel, x - 0.4 * w, h - 2.4, -l * 0.46, amber, 38, 24, 1.4);
    this.pulseLamp(this.buildLevel, x + 0.4 * w, h - 2.4, -l * 0.66, copper, 36, 24, 1.9);
  }

  // v1.78 — SALLE DU PISTON (1-04 SALLE DES PISTONS, niveau 3) : décor non solide de la salle du 27e gardien — deux vérins
  // de cuivre factices le long des murs de l'arène (fût d'acier, culasse, bague luisante, halo), bande de cuivre au sol
  // sous le gardien, arche d'acier, brume basse et une lampe à arc orange. Aucune collision nouvelle, kits existants.
  private dressV178Piston(x: number, w: number, l: number, h: number): void {
    const copper = 0xe08a4a;
    const amber = 0xffb070;
    for (const side of [-1, 1]) {
      const px = x + side * (w - 1.7);
      const pz = -l * 0.17;
      this.solid(px, 0, pz, 0.9, 3.2, 0.9, 'steel', false);
      this.solid(px, 3.2, pz, 1.15, 0.22, 1.15, 'steel', false);
      this.lightBar(px, 1.5, pz + 0.48, 0.7, 0.07, 0.06, copper, 0.9);
      this.lightBar(px, 0.08, pz, 1.5, 0.06, 1.5, amber, 0.4);
      this.addGlow(px, 2.2, pz, amber, 1.6, 2.0, 0.12);
    }
    this.floorBand(x - 3.0, x + 3.0, -l * 0.34 - 0.5, -l * 0.34 - 0.25, 'hazard');
    this.lightBar(x, 0.045, -l * 0.17, 0.1, 0.02, Math.min(6.0, l * 0.2), copper, 0.5);
    this.ceilingArch(x, w - 0.2, -l * 0.17, h, 'steel', amber, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, -l * 0.17, 0, 1, 0, w * 0.3, 1.4, 2.8, copper, 0.09);
    this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.17, amber, 42, 26, 1.6);
  }

  // v1.79 — LE RÂTELIER (3-09 LA CHEMINÉE et 7-06 LES GOULOTTES) : décor non solide des sept poteaux — chapeau de cuivre au
  // sommet, halo vert-de-gris, deux lisses de cuivre non solides qui relient les poteaux de chaque rangée, liserés, arche
  // d'acier, brume basse et deux lampes à arc. Déterministe, aucune collision nouvelle (les sept poteaux de layoutBlocks font
  // foi), acier et kits existants, aucun shader neuf.
  private dressV179Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xe08a4a;
    const patina = 0x4affd0;
    const zA = -l * 0.46;
    const zB = -l * 0.64;
    for (const dx of [-3.3, -1.1, 1.1, 3.3]) {
      this.lightBar(x + dx, 2.44, zA, 0.56, 0.07, 0.56, copper, 0.85);
      this.addGlow(x + dx, 2.62, zA, patina, 1.3, 1.3, 0.14);
    }
    for (const dx of [-2.2, 0, 2.2]) {
      this.lightBar(x + dx, 2.44, zB, 0.56, 0.07, 0.56, copper, 0.85);
      this.addGlow(x + dx, 2.62, zB, patina, 1.3, 1.3, 0.14);
    }
    this.solid(x, 0.52, zA, 7.3, 0.08, 0.12, 'steel', false);
    this.solid(x, 0.52, zB, 5.1, 0.08, 0.12, 'steel', false);
    this.lightBar(x, 1.7, zA, 7.3, 0.05, 0.08, copper, 0.5);
    this.lightBar(x, 1.7, zB, 5.1, 0.05, 0.08, copper, 0.5);
    this.lightBar(x, 0.98, zA, 7.0, 0.04, 0.06, patina, 0.35);
    this.lightBar(x, 0.98, zB, 4.8, 0.04, 0.06, patina, 0.35);
    this.ceilingArch(x, w - 0.2, -l * 0.55, h, 'steel', copper, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, -l * 0.55, 0, 1, 0, w * 0.34, 1.5, 3.2, patina, 0.09);
    this.pulseLamp(this.buildLevel, x - 3.3, h - 2.4, zA, copper, 38, 24, 1.5);
    this.pulseLamp(this.buildLevel, x + 3.3, h - 2.4, zB, patina, 36, 24, 2.0);
  }

  // v1.79 — SALLE DU PÊNE (7-05 LA SALLE DES SERRURES, niveau 64) : décor non solide de la salle du 28e gardien — deux
  // piliers-verrous de cuivre le long des murs de l'arène (fût d'acier, tête d'acier, pointe vert-de-gris luisante), croix
  // de liserés au sol sous le gardien, arche d'acier, brume basse et une lampe à arc turquoise. Aucune collision nouvelle.
  private dressV179Pene(x: number, w: number, l: number, h: number): void {
    const copper = 0xe08a4a;
    const patina = 0x4affd0;
    const cz = -l * 0.17;
    for (const side of [-1, 1]) {
      const px = x + side * (w - 1.7);
      this.solid(px, 0, cz, 0.9, 3.0, 0.9, 'steel', false);
      this.solid(px, 3.0, cz, 1.15, 0.24, 1.15, 'steel', false);
      this.lightBar(px, 3.3, cz, 0.26, 0.1, 0.26, patina, 0.9);
      this.lightBar(px, 0.08, cz, 1.5, 0.06, 1.5, patina, 0.35);
      this.addGlow(px, 3.45, cz, patina, 1.6, 2.0, 0.12);
    }
    this.lightBar(x, 0.045, cz, 0.08, 0.02, 5.2, copper, 0.45);
    this.lightBar(x, 0.045, cz, 4.2, 0.02, 0.08, patina, 0.4);
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', patina, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.3, 1.4, 2.8, copper, 0.09);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, patina, 42, 26, 1.6);
  }

  // v1.80 — LE CROISILLON (5-09 LE SANCTUAIRE et 7-10 LA PORTE DE CUIVRE) : décor non solide de la croix et des quatre couverts —
  // liserés de cuivre sur la croix (crête à 2,44 m et ceinture à 1,2 m), halos oranges aux quatre bras, liserés et couronnements
  // des quatre couverts, halo au cœur de la croix, arche d'acier, brume basse et deux lampes à arc. Déterministe, aucune
  // collision nouvelle (les six blocs de layoutBlocks font foi), acier et kits existants, aucun shader neuf.
  private dressV180Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xe08a4a;
    const ember = 0xff8a3c;
    const cz = -l * 0.56;
    this.lightBar(x, 2.44, cz, 6.0, 0.07, 0.1, copper, 0.85);
    this.lightBar(x, 2.44, cz, 0.1, 0.07, 6.0, copper, 0.85);
    this.lightBar(x, 1.2, cz, 5.6, 0.05, 0.07, ember, 0.45);
    this.lightBar(x, 1.2, cz, 0.07, 0.05, 5.6, ember, 0.45);
    for (const s of [-1, 1]) {
      this.addGlow(x + s * 3.0, 2.64, cz, ember, 1.4, 1.4, 0.16);
      this.addGlow(x, 2.64, cz + s * 3.0, ember, 1.4, 1.4, 0.16);
      this.lightBar(x + s * 3.2, 0.99, -l * 0.46, 1.7, 0.05, 1.7, copper, 0.75);
      this.lightBar(x + s * 3.2, 0.99, -l * 0.76, 1.7, 0.05, 1.7, copper, 0.75);
      this.addGlow(x + s * 3.2, 1.2, -l * 0.46, ember, 1.2, 1.2, 0.12);
      this.addGlow(x + s * 3.2, 1.2, -l * 0.76, ember, 1.2, 1.2, 0.12);
    }
    this.addGlow(x, 2.05, cz, copper, 2.2, 2.2, 0.22);
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', copper, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.34, 1.5, 3.0, copper, 0.09);
    this.pulseLamp(this.buildLevel, x - 3.2, h - 2.4, -l * 0.46, copper, 38, 24, 1.5);
    this.pulseLamp(this.buildLevel, x + 3.2, h - 2.4, -l * 0.76, ember, 36, 24, 2.0);
  }

  // v1.80 — SALLE DU MASSICOT (3-05 LA COULÉE, niveau 24) : décor non solide de la salle du 29e gardien — deux montants de
  // massicot en fonte le long des murs de l'arène (fût d'acier, chape de cuivre, lame luisante), deux rails de cuivre au sol
  // sous le gardien, arche d'acier, brume basse et une lampe à arc cuivre. Aucune collision nouvelle.
  private dressV180Massicot(x: number, w: number, l: number, h: number): void {
    const copper = 0xe08a4a;
    const ember = 0xffb050;
    const cz = -l * 0.17;
    for (const side of [-1, 1]) {
      const px = x + side * (w - 1.7);
      this.solid(px, 0, cz, 0.9, 3.2, 0.8, 'steel', false);
      this.solid(px, 3.2, cz, 1.2, 0.26, 1.05, 'steel', false);
      this.lightBar(px, 3.55, cz, 0.3, 0.1, 0.3, ember, 0.9);
      this.lightBar(px - side * 0.55, 1.6, cz, 0.12, 2.4, 0.2, copper, 0.55);
      this.lightBar(px, 0.08, cz, 1.5, 0.06, 1.5, copper, 0.35);
      this.addGlow(px, 3.7, cz, ember, 1.6, 2.0, 0.12);
    }
    this.lightBar(x, 0.045, cz, 0.08, 0.02, 6.0, copper, 0.45);
    this.lightBar(x - 1.6, 0.045, cz, 0.06, 0.02, 5.2, ember, 0.35);
    this.lightBar(x + 1.6, 0.045, cz, 0.06, 0.02, 5.2, ember, 0.35);
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', copper, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.3, 1.4, 2.8, copper, 0.1);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, ember, 42, 26, 1.6);
  }

  // v1.81 — LE RÉDUIT (3-07 LE MARTEAU et 7-09 LE GRAND PASSAGE) : décor non solide de l'enceinte en U et du banc — liserés
  // de cuivre sur les crêtes (2,44 m) et les arêtes des murs latéraux et du fond, halos bleu nuit aux angles et sur le banc,
  // arche d'acier, brume basse et deux lampes à arc. Déterministe, aucune collision nouvelle (les quatre blocs de layoutBlocks
  // font foi), acier et kits existants, aucun shader neuf.
  private dressV181Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xe08a4a;
    const night = 0x6a9aff;
    const cz = -l * 0.62;
    for (const s of [-1, 1]) {
      this.lightBar(x + s * 2.4, 2.44, cz, 0.9, 0.07, 4.0, copper, 0.8);
      this.lightBar(x + s * 2.4, 1.2, cz + 2.0, 0.12, 0.05, 0.12, night, 0.6);
      this.addGlow(x + s * 2.4, 2.64, cz + 2.0, night, 1.3, 1.3, 0.15);
      this.addGlow(x + s * 2.4, 2.64, cz - 2.0, night, 1.3, 1.3, 0.15);
    }
    this.lightBar(x, 2.44, cz - 2.4, 5.6, 0.07, 0.9, copper, 0.8);
    this.lightBar(x, 1.0, cz + 0.2, 1.5, 0.05, 1.5, copper, 0.7);
    this.addGlow(x, 1.2, cz + 0.2, night, 1.5, 1.5, 0.16);
    this.addGlow(x, 2.64, cz - 2.4, night, 1.8, 1.8, 0.16);
    this.ceilingArch(x, w - 0.2, cz - 0.4, h, 'steel', copper, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.32, 1.5, 3.0, night, 0.09);
    this.pulseLamp(this.buildLevel, x - 2.4, h - 2.4, cz + 1.6, copper, 38, 24, 1.5);
    this.pulseLamp(this.buildLevel, x + 2.4, h - 2.4, cz - 1.6, night, 36, 24, 1.9);
  }

  // v1.81 — SALLE DU GOUFFRE (4-06 SANS FOND, niveau 35) : décor non solide de la salle du 30e gardien — deux rampes de
  // pierre le long de l'arène (dalles et liseré bleu nuit), deux cercles de cuivre au sol sous le gardien, arche d'acier,
  // brume basse et une lampe à arc bleu nuit. Aucune collision nouvelle.
  private dressV181Gouffre(x: number, w: number, l: number, h: number): void {
    const stone = 0x7a86b8;
    const night = 0x6a9aff;
    const cz = -l * 0.17;
    for (const side of [-1, 1]) {
      const px = x + side * (w - 1.7);
      this.solid(px, 0, cz, 0.9, 3.0, 0.9, 'marble', false);
      this.solid(px, 3.0, cz, 1.2, 0.24, 1.05, 'marble', false);
      this.lightBar(px, 3.3, cz, 0.3, 0.1, 0.3, night, 0.9);
      this.lightBar(px - side * 0.55, 1.5, cz, 0.1, 2.2, 0.2, stone, 0.55);
      this.lightBar(px, 0.08, cz, 1.5, 0.06, 1.5, night, 0.35);
      this.addGlow(px, 3.45, cz, night, 1.6, 2.0, 0.12);
    }
    this.lightBar(x, 0.045, cz, 0.08, 0.02, 6.0, night, 0.45);
    this.lightBar(x - 1.6, 0.045, cz, 0.06, 0.02, 5.2, stone, 0.35);
    this.lightBar(x + 1.6, 0.045, cz, 0.06, 0.02, 5.2, stone, 0.35);
    this.ceilingArch(x, w - 0.2, cz, h, 'marble', night, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.3, 1.4, 2.8, night, 0.1);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, night, 42, 26, 1.6);
  }

  // v1.82 — LE CIRQUE (4-03 LE LAC NOIR et 6-08 LA DYNAMO) : décor non solide de l'anneau de six blocs — plateau d'or
  // sur chaque bloc, halo doré, anneau de lumière au centre du cercle, arche d'acier à liseré or, brume basse et deux
  // lampes à arc. Déterministe, aucune collision nouvelle (les six blocs de layoutBlocks font foi), kits existants.
  private dressV182Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffc05a;
    const night = 0x6a9aff;
    const cz = -l * 0.58;
    for (let k = 1; k < 8; k++) {
      if (k === 4) continue;
      const a = (k * Math.PI) / 4;
      const bx = x + Math.sin(a) * 5.0;
      const bz = cz + Math.cos(a) * 5.0;
      this.lightBar(bx, 1.0, bz, 1.6, 0.07, 1.6, gold, 0.8);
      this.addGlow(bx, 1.2, bz, gold, 1.5, 1.5, 0.14);
    }
    this.lightBar(x, 0.05, cz, 2.6, 0.03, 2.6, gold, 0.5);
    this.lightBar(x, 0.055, cz, 1.2, 0.03, 1.2, night, 0.5);
    this.addGlow(x, 0.5, cz, gold, 3.0, 3.0, 0.12);
    this.ceilingArch(x, w - 0.2, cz - 0.4, h, 'steel', gold, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.32, 1.5, 2.6, gold, 0.08);
    this.pulseLamp(this.buildLevel, x - 3.2, h - 2.4, cz + 1.6, gold, 40, 26, 1.6);
    this.pulseLamp(this.buildLevel, x + 3.2, h - 2.4, cz - 1.6, night, 36, 24, 1.7);
  }

  // v1.82 — SALLE DU BALANCIER (6-04 LE CONVOYEUR CÉLESTE, niveau 53) : décor non solide — deux colonnes de cuivre à
  // liseré or le long de l'arène, deux bras de fléau factices, cercle de cuivre au sol sous le gardien, arche d'acier à
  // liseré or, brume basse et une lampe à arc dorée. Aucune collision nouvelle.
  private dressV182Balancier(x: number, w: number, l: number, h: number): void {
    const gold = 0xffc05a;
    const brass = 0xb06a2a;
    const cz = -l * 0.17;
    for (const side of [-1, 1]) {
      const px = x + side * (w - 1.7);
      this.solid(px, 0, cz, 0.9, 3.2, 0.9, 'brass', false);
      this.solid(px, 3.2, cz, 1.2, 0.22, 1.05, 'steel', false);
      this.lightBar(px, 3.45, cz, 0.32, 0.1, 0.32, gold, 0.9);
      this.lightBar(px - side * 0.75, 1.6, cz, 1.4, 0.12, 0.16, brass, 0.6);
      this.lightBar(px, 0.08, cz, 1.6, 0.06, 1.6, gold, 0.35);
      this.addGlow(px, 3.6, cz, gold, 1.6, 2.0, 0.12);
    }
    this.lightBar(x, 0.045, cz, 0.08, 0.02, 6.0, brass, 0.45);
    this.lightBar(x - 1.8, 0.045, cz, 0.06, 0.02, 5.2, gold, 0.35);
    this.lightBar(x + 1.8, 0.045, cz, 0.06, 0.02, 5.2, gold, 0.35);
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', gold, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.32, 1.5, 3.0, gold, 0.08);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, gold, 42, 26, 1.7);
  }

  // v1.83 — LE CHAS (7-07 LE LABYRINTHE D'ÉTAIN et 7-08 LA FORGE DES PORTES) : décor non solide des deux piliers — linteau
  // de cuivre à liseré vert-de-gris au-dessus de la porte étroite, liserés verticaux cuivre sur les faces intérieures, halos,
  // cercle de seuil au sol, brume basse et une lampe à arc. Déterministe, aucune collision nouvelle (les deux piliers de
  // layoutBlocks font foi), kits existants.
  private dressV183Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const patina = 0x7dffc8;
    const cz = -l * 0.58;
    const topY = Math.min(h - 0.9, 3.44);
    this.solid(x, topY, cz, 6.4, 0.5, 1.3, 'brass', false);
    this.lightBar(x, topY + 0.5, cz, 5.6, 0.08, 0.12, patina, 0.7);
    this.lightBar(x, topY - 0.04, cz + 0.68, 5.8, 0.06, 0.06, copper, 0.6);
    for (const side of [-1, 1]) {
      const px = x + side * 2.4;
      this.lightBar(px - side * 0.84, 1.6, cz, 0.06, 2.6, 0.3, copper, 0.7);
      this.lightBar(px - side * 0.84, 1.5, cz + 0.72, 0.5, 0.08, 0.06, patina, 0.6);
      this.addGlow(px - side * 0.95, 1.7, cz, copper, 1.8, 2.6, 0.14);
      this.solid(x + side * 2.4, 3.2, cz, 1.9, 0.24, 1.9, 'steel', false);
      this.addGlow(x + side * 2.4, 3.6, cz, patina, 1.6, 1.4, 0.12);
    }
    this.lightBar(x, 0.05, cz, 1.4, 0.03, 2.6, patina, 0.5);
    this.addGlow(x, 0.6, cz, patina, 2.4, 2.4, 0.1);
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(4.0, w * 0.28), 1.2, 2.4, copper, 0.08);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, copper, 40, 26, 1.5);
  }

  // v1.83 — SALLE DU VANTAIL (7-08 LA FORGE DES PORTES, niveau 67) : décor non solide — deux grands battants de cuivre
  // factices contre les parois (rivets, anneaux, liseré vert-de-gris), seuil de cuivre au sol sous le gardien, arche de
  // cuivre à liseré vert-de-gris, chaînes de herse au plafond, brume basse et une lampe à arc cuivrée. Aucune collision.
  private dressV183Vantail(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const copperHi = 0xe89a4a;
    const patina = 0x7dffc8;
    const cz = -l * 0.17;
    for (const side of [-1, 1]) {
      const px = x + side * (w - 1.4);
      this.solid(px, 0, cz, 0.7, 4.2, 3.4, 'brass', false);
      this.solid(px - side * 0.1, 4.2, cz, 0.9, 0.26, 3.6, 'steel', false);
      this.solid(px - side * 0.36, 2.1, cz, 0.16, 3.6, 0.5, 'brass', false);
      this.lightBar(px - side * 0.46, 2.1, cz, 0.06, 3.2, 0.16, patina, 0.75);
      this.lightBar(px - side * 0.4, 3.8, cz, 0.08, 0.08, 2.6, copper, 0.6);
      this.addGlow(px - side * 0.7, 2.2, cz, copper, 2.0, 3.2, 0.14);
      for (const k of [-1, 1]) {
        this.lightBar(px - side * 0.44, 1.2, cz + k * 1.1, 0.1, 0.3, 0.3, copperHi, 0.6);
      }
    }
    this.lightBar(x, 0.045, cz, 0.1, 0.02, 6.4, copper, 0.5);
    this.lightBar(x, 0.045, cz + 2.0, 3.6, 0.02, 0.08, patina, 0.45);
    this.lightBar(x, 0.045, cz - 2.0, 3.6, 0.02, 0.08, patina, 0.45);
    this.addGlow(x, 0.5, cz, copper, 3.0, 3.0, 0.1);
    this.ceilingArch(x, w - 0.2, cz, h, 'brass', patina, Math.min(2.0, h * 0.22));
    for (const k of [-1.6, 1.6]) {
      this.cable(new THREE.Vector3(x + k, h - 0.7, cz - 1.4), new THREE.Vector3(x + k * 0.8, h - 2.6, cz + 0.6), 0.3, 0.05, 0xb87038);
    }
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.3, 1.5, 3.0, copper, 0.08);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, copper, 42, 26, 1.6);
  }

  // v1.83 — PASSE VISUELLE, LA MACHINE-MONDE (chapitre 6, index 5, hors 6-06 = salle de trame) : silhouette et éclairage des
  // machines — grand volant de cuivre au fond derrière le passage, deux chaudières de cuivre à bandes vert-de-gris, arbre de
  // transmission et poulies au plafond, liserés d'usure (graisse sombre, patine turquoise) le long des parois, lampe à arc
  // cuivrée au fond. Aucune collision nouvelle, aucun décor retiré ; tout le décor ajouté est non solide et fusionné au build.
  private dressV183Machine(info: LevelInfo, x: number, w: number, l: number, h: number, blocks: LayoutBlock[]): void {
    const copper = 0xffb050;
    const teal = 0x5af0e0;
    const patina = 0x4ac8a0;
    const zBack = -l + 0.95;
    // Grand volant de cuivre au fond, à plat contre le mur, dans l'axe de la salle.
    this.gearWheel(x, Math.min(h - 3.0, 4.4), zBack, Math.min(2.6, h * 0.3), 0xe8a050, 'z', 0.55);
    this.addGlow(x, Math.min(h - 3.0, 4.4), zBack + 0.5, copper, 5.0, 5.0, 0.2);
    this.lightBar(x, Math.min(h - 0.55, 6.3), zBack + 0.45, 1.8, 0.08, 0.1, teal, 0.6);
    // Deux chaudières verticales jumelles de part et d'autre du volant : cuivre, bandes vert-de-gris, regard lumineux.
    for (const side of [-1, 1]) {
      const bx = x + side * Math.min(w - 2.6, 5.2);
      if (inLayoutBlocks(blocks, bx, zBack + 0.4, 0.9)) continue;
      const bh = Math.min(h - 1.6, 4.8);
      this.solid(bx, 0, zBack + 0.2, 1.5, bh, 1.4, 'brass', false);
      this.solid(bx, bh, zBack + 0.2, 1.7, 0.24, 1.6, 'steel', false);
      this.lightBar(bx, bh * 0.62, zBack + 0.92, 1.1, 0.12, 0.06, patina, 0.65);
      this.lightBar(bx, bh * 0.34, zBack + 0.92, 1.1, 0.12, 0.06, patina, 0.55);
      this.lightBar(bx, bh * 0.86, zBack + 0.92, 0.6, 0.16, 0.06, copper, 0.8);
      this.addGlow(bx, bh * 0.8, zBack + 1.0, copper, 1.8, 2.0, 0.16);
    }
    // Arbre de transmission au plafond : deux tronçons de cuivre et deux poulies tournantes (mouvement existant gearWheel).
    this.solid(x, h - 1.05, -l * 0.42, w * 1.5, 0.14, 0.14, 'steel', false);
    for (const k of [-0.3, 0.3]) {
      this.gearWheel(x + k * w * 2, h - 1.05, -l * 0.42, 0.7, 0x5ad8cc, 'x', 1.4);
    }
    // Usure des parois : coulures de graisse sombres et filets de patine turquoise, de part et d'autre du passage.
    const zDoor = -l * 0.34;
    for (const side of [-1, 1]) {
      const wx = x + side * (w - 0.16);
      for (let i = 0; i < 4; i++) {
        const fz = -l * (0.1 + i * 0.22);
        if (Math.abs(fz - zDoor) < 1.4) continue;
        this.lightBar(wx, 0.55 + (i % 2) * 0.5, fz, 0.06, 0.9 + (i % 2) * 0.5, 0.1, 0x241a12, 0.55);
        if (i % 2 === 0) this.lightBar(wx - side * 0.04, 2.6, fz, 0.05, 0.7, 0.08, patina, 0.4);
      }
      this.lightBar(x + side * (w - 0.36), 0.05, -l * 0.5, 0.07, 0.02, l * 0.74, teal, 0.32);
    }
    // Lampe à arc cuivrée au fond, au-dessus du volant.
    this.pulseLamp(info.index, x, Math.min(h - 1.3, 6.4), -l * 0.88, copper, 40, 26, 1.35);
  }


  // v1.93 — PASSE 3D POUSSÉE, LA MACHINE-MONDE (chapitre 6, index 5, hors 6-06 LE CARILLON = salle de trame) : structures en
  // plusieurs plans — portique d'acier en plan arrière (z = −0,82 l), conduites de cuivre en trois hauteurs le long des deux parois
  // (de z = −0,34 l à −0,86 l), deux cheminées de cuivre à collerettes d'acier dans les angles du fond, trois rouages sur trois plans
  // de profondeur (−0,66 l, −0,58 l et −0,74 l), éclairage plus tranché (liserés turquoise sur le portique et la paroi, halos
  // cuivrés et turquoise, une lampe à arc turquoise de plus au milieu de la salle), brume basse turquoise, brume haute cuivrée et
  // poussière de salle (dustZone). Aucune collision nouvelle : tout le décor ajouté est non solide et fusionné au build. Aucun décor
  // retiré, aucune lampe existante changée, aucun chiffre de gameplay.
  private dressV193Machine(info: LevelInfo, x: number, w: number, l: number, h: number, blocks: LayoutBlock[]): void {
    const copper = 0xffb050;
    const teal = 0x5af0e0;
    const patina = 0x4ac8a0;
    const zGantry = -l * 0.82;
    // 1) Portique d'acier en plan arrière : deux montants, une traverse et un liseré turquoise côté caméra.
    for (const side of [-1, 1]) {
      const gx = x + side * Math.min(w - 3.0, 3.8);
      if (inLayoutBlocks(blocks, gx, zGantry, 0.7)) continue;
      this.solid(gx, 0, zGantry, 0.34, Math.min(h - 0.6, 6.2), 0.34, 'steel', false);
      this.lightBar(gx, Math.min(h - 2.2, 3.8), zGantry + 0.2, 0.1, 2.2, 0.06, teal, 0.55);
    }
    this.solid(x, Math.min(h - 1.2, 6.4) - 0.3, zGantry, Math.min(w * 1.5, 8.8), 0.3, 0.34, 'steel', false);
    this.lightBar(x, Math.min(h - 1.2, 6.4) + 0.07, zGantry + 0.2, Math.min(w * 1.3, 7.6), 0.07, 0.06, teal, 0.6);
    // 2) Conduites de cuivre en trois hauteurs le long des deux parois, avec colliers de patine.
    for (const side of [-1, 1]) {
      const px = x + side * (w - 0.42);
      const zc = -l * 0.6;
      const len = l * 0.52;
      for (const [hy, pr] of [[2.3, 0.12], [2.9, 0.1], [3.55, 0.14]] as [number, number][]) {
        this.solid(px, hy - pr / 2, zc, pr, pr, len, 'brass', false);
      }
      for (let i = 0; i < 3; i++) {
        const fz = -l * (0.42 + i * 0.16);
        this.lightBar(px - side * 0.1, 2.9, fz, 0.06, 1.5, 0.14, patina, 0.6);
      }
      this.lightBar(px - side * 0.12, 2.34, zc, 0.05, 0.05, len * 0.92, copper, 0.5);
    }
    // 3) Deux cheminées de cuivre à collerettes d'acier dans les angles du fond.
    for (const side of [-1, 1]) {
      const cx = x + side * Math.min(w - 1.7, 4.4);
      const cz2 = -l * 0.93;
      if (inLayoutBlocks(blocks, cx, cz2, 0.6)) continue;
      const chH = Math.min(h - 0.8, 5.6);
      this.solid(cx, 0, cz2, 0.7, chH, 0.7, 'brass', false);
      for (const hy of [chH * 0.46, chH * 0.68, chH * 0.86]) {
        this.solid(cx, hy - 0.07, cz2, 0.94, 0.14, 0.94, 'steel', false);
      }
      this.lightBar(cx, chH * 0.92, cz2 + 0.36, 0.5, 0.12, 0.05, copper, 0.7);
      this.addGlow(cx, chH * 0.96, cz2 + 0.42, copper, 1.5, 1.5, 0.14);
    }
    // 4) Trois rouages plus lisibles, sur trois plans de profondeur différents.
    this.gearWheel(x - w * 0.26, Math.min(h - 2.6, 3.9), -l * 0.66, Math.min(1.7, h * 0.22), 0x5ad8cc, 'z', 0.7);
    this.gearWheel(x + w * 0.27, Math.min(h - 2.2, 4.4), -l * 0.58, Math.min(1.3, h * 0.18), 0xe8a050, 'z', -0.9);
    this.gearWheel(x, Math.min(h - 1.5, 5.4), -l * 0.74, Math.min(0.9, h * 0.12), 0xffd080, 'z', 1.2);
    // 5) Éclairage plus tranché : halos ciblés et une lampe à arc turquoise de plus au milieu de la salle.
    this.addGlow(x - w * 0.26, Math.min(h - 2.6, 3.9), -l * 0.64, teal, 2.2, 2.2, 0.14);
    this.addGlow(x + w * 0.27, Math.min(h - 2.2, 4.4), -l * 0.56, copper, 2.0, 2.0, 0.14);
    this.pulseLamp(info.index, x, Math.min(h - 1.6, 5.2), -l * 0.52, teal, 36, 24, 1.85);
    // 6) Brume et poussière par salle : nappe basse turquoise, nappe haute cuivrée, poussière de salle.
    this.fogVolume(x, 0.6, -l * 0.5, 0, 1, 0, Math.min(10, w * 0.7), 1.8, 3.4, teal, 0.08);
    this.fogVolume(x, Math.min(h - 2.2, 4.6), -l * 0.62, 0, -0.4, 0, Math.min(8, w * 0.55), 1.4, 2.8, copper, 0.06);
    this.dustZone(x, -l * 0.5, Math.min(10, Math.max(5, w * 0.75)));
  }

  // v1.96 — PETITE PASSE VISUELLE, LA PORTE DE CUIVRE seulement (chapitre 7, index 6) : profondeur, cuivre, braises. Aucune
  // collision nouvelle (tout le décor ajouté est non solide et fusionné au build), aucun décor retiré, aucune lampe existante
  // changée, aucun chiffre de gameplay. 1) Profondeur : trois portiques de cuivre étagés vers le fond de la salle
  // (z = −0,78 l, −0,86 l, −0,94 l) et trois nervures verticales de cuivre sur chaque paroi. 2) Cuivre : liserés de cuivre sur
  // les portiques, les nervures et au plafond. 3) Braises : lits de braises au pied des portiques et le long des parois de
  // l'arène, halos braise et nappe braise basse.
  private dressV196Cuivre(info: LevelInfo, x: number, w: number, l: number, h: number, blocks: LayoutBlock[]): void {
    void info;
    const copper = 0xffb050;
    const copperDk = 0xb87038;
    const ember = 0xff8a3a;
    // 1) Portiques étagés vers le fond : profondeur de la porte.
    for (let i = 0; i < 3; i++) {
      const pz = -l * (0.78 + i * 0.08);
      if (inLayoutBlocks(blocks, x, pz, 0.6)) continue;
      const halfW = Math.max(1.6, Math.min(w * 0.5 - 0.9, 3.6 - i * 0.3));
      const barY = Math.min(h - 1.6 - i * 0.2, 4.8 - i * 0.25);
      for (const side of [-1, 1]) {
        const px = x + side * halfW;
        this.solid(px, 0, pz, 0.3, barY, 0.3, 'brass', false);
        this.lightBar(px, barY * 0.62, pz + 0.17, 0.05, barY * 0.5, 0.06, copper, 0.42);
      }
      this.solid(x, barY, pz, halfW * 2 + 0.3, 0.28, 0.3, 'brass', false);
      this.lightBar(x, barY + 0.2, pz + 0.16, halfW * 2 - 0.4, 0.06, 0.06, copper, 0.55);
      this.addGlow(x, barY, pz + 0.3, copperDk, Math.min(3.0, halfW * 0.9), 1.2, 0.08);
      // 3) Lit de braises des deux côtés du portique : liseré braise au sol et halo.
      for (const side of [-1, 1]) {
        const bx = x + side * Math.max(1.4, halfW - 0.7);
        this.lightBar(bx, 0.06, pz + 0.5, 0.9, 0.03, 0.22, ember, 0.75);
        this.addGlow(bx, 0.35, pz + 0.5, ember, 1.4, 0.9, 0.12);
      }
    }
    // 2) Nervures verticales de cuivre le long des parois (profondeur + cuivre) et liseré de cuivre au plafond.
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const rz = -l * (0.42 + i * 0.17);
        const rx = x + side * (w - 0.5);
        if (inLayoutBlocks(blocks, rx, rz, 0.5)) continue;
        this.solid(rx, 0, rz, 0.22, Math.min(h - 1.8, 4.4), 0.4, 'brass', false);
        this.lightBar(rx - side * 0.15, 1.9, rz, 0.05, 2.4, 0.1, copper, 0.45);
      }
    }
    this.lightBar(x, Math.min(h - 0.72, 6.0), -l * 0.5, w * 1.05, 0.05, 0.07, copperDk, 0.35);
    // 3) Braises : deux lits bas le long des parois de l'arène et nappe braise au ras du sol.
    for (const side of [-1, 1]) {
      const ex = x + side * Math.min(w * 0.5 - 0.9, 3.2);
      this.lightBar(ex, 0.055, -l * 0.46, 0.3, 0.03, l * 0.16, ember, 0.6);
      this.addGlow(ex, 0.4, -l * 0.46, ember, 2.0, 1.0, 0.1);
    }
    this.fogVolume(x, 0.5, -l * 0.55, 0, 1, 0, Math.min(5.0, w * 0.34), 1.2, 2.4, ember, 0.05);
  }

  // v1.83 — PASSE VISUELLE, LA PORTE DE CUIVRE (chapitre 7, index 6) : silhouette de porte — herse de cuivre à dents pendantes
  // au-dessus du passage du fond, deux piliers de patine le long des parois, chaînes à crochets, liseré de cuivre chaud au sol
  // et au plafond, patine vert-de-gris sur les parois, lampe à arc vert-de-gris au fond. Aucune collision nouvelle, aucun décor
  // retiré ; tout le décor ajouté est non solide et fusionné au build.
  private dressV183Cuivre(info: LevelInfo, x: number, w: number, l: number, h: number, blocks: LayoutBlock[]): void {
    const copper = 0xffb050;
    const copperDk = 0xb87038;
    const patina = 0x7dffc8;
    const zBack = -l + 0.8;
    // Herse du fond : barreau de cuivre et cinq dents pendantes au-dessus du passage.
    const barY = Math.min(h - 1.9, 4.6);
    this.solid(x, barY, zBack, Math.min(5.6, w * 1.2), 0.34, 0.34, 'brass', false);
    for (let i = -2; i <= 2; i++) {
      this.solid(x + i * 1.05, barY - 1.3, zBack, 0.26, 1.3, 0.26, 'brass', false);
      this.lightBar(x + i * 1.05, barY - 1.38, zBack + 0.16, 0.16, 0.14, 0.06, patina, 0.75);
    }
    this.lightBar(x, barY + 0.4, zBack + 0.2, Math.min(5.2, w * 1.1), 0.08, 0.08, patina, 0.55);
    this.addGlow(x, barY - 0.2, zBack + 0.5, patina, 5.0, 3.2, 0.16);
    // Deux piliers de patine le long des parois, derrière la herse, avec liseré de cuivre.
    for (const side of [-1, 1]) {
      const px = x + side * (w - 1.1);
      const pz = -l * 0.66;
      if (inLayoutBlocks(blocks, px, pz, 0.8)) continue;
      this.solid(px, 0, pz, 0.85, Math.min(h - 1.4, 5.0), 0.85, 'steel', false);
      this.lightBar(px - side * 0.46, 1.8, pz, 0.05, 3.2, 0.14, patina, 0.7);
      this.lightBar(px - side * 0.44, 0.4, pz, 0.08, 0.1, 0.7, copper, 0.65);
      this.addGlow(px - side * 0.7, 2.2, pz, patina, 1.8, 2.8, 0.14);
    }
    // Chaînes à crochets suspendues, de part et d'autre du passage.
    for (const side of [-1, 1]) {
      for (let c = 0; c < 2; c++) {
        const kx = x + side * Math.min(w * 0.5, 3.6);
        const kz = -l * (0.5 + c * 0.28);
        if (inLayoutBlocks(blocks, kx, kz, 0.7)) continue;
        for (let s = 0; s < 5; s++) this.solid(kx, h - 0.7 - (s + 1) * 0.4, kz, 0.16, 0.32, 0.16, 'brass', false);
        this.solid(kx, h - 3.0, kz, 0.42, 0.22, 0.42, 'steel', false);
        this.addGlow(kx, h - 3.0, kz, copper, 1.4, 1.4, 0.12);
      }
    }
    // Liserés de cuivre chaud au sol et au plafond, patine sur les parois.
    this.lightBar(x, 0.05, -l * 0.5, 0.1, 0.02, l * 0.8, copper, 0.42);
    for (const side of [-1, 1]) {
      this.lightBar(x + side * (w - 0.34), 0.06, -l * 0.5, 0.07, 0.02, l * 0.72, patina, 0.3);
      for (let i = 0; i < 3; i++) {
        const fz = -l * (0.14 + i * 0.28);
        this.lightBar(x + side * (w - 0.18), 2.2 + (i % 2) * 0.5, fz, 0.05, 0.8, 0.5, patina, 0.35);
      }
    }
    this.lightBar(x, Math.min(h - 0.62, 6.2), -l * 0.5, w * 1.1, 0.06, 0.08, copperDk, 0.4);
    // Lampe à arc vert-de-gris au fond.
    this.pulseLamp(info.index, x, Math.min(h - 1.4, 6.3), -l * 0.86, patina, 38, 24, 1.55);
  }

  // v1.84 — LE GRADIN (2-02 SALLE DES COMPTES et 4-02 LES FOSSES) : décor non solide des deux gradins — rambardes de cuivre
  // (poteaux et lisse), nez de marche lumineux vert d'eau et cuivre, halos, brume basse et une lampe à arc. Déterministe,
  // aucune collision nouvelle (les gradins de layoutBlocks font foi), kits existants.
  // v1.85 — LE CARREFOUR (6-05 et 7-07) : liserés de seuil (cyan sur la rangée avant, cuivre sur la rangée arrière), plots
  // d'angle, halos, brume basse, deux arcs et une lampe ; acier et kits existants, aucun shader neuf. Décor non solide.
  // v1.86 — LE TRÉPIED (7-02 LES PASSAGES et 7-09 LE GRAND PASSAGE) : liserés vert-de-gris sur les deux blocs bas, liserés
  // de cuivre sur le bloc haut, halos, brume basse et une lampe ; kits existants, aucun shader neuf. Décor non solide.
  private dressV187Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const patina = 0x8ce8d0;
    const cz = -l * 0.64;
    const sz = Math.min(4.6, l * 0.16);
    const zf = cz - sz * 0.5 - 0.3;
    const bz = zf - 1.45;
    // Liseré de cuivre sur la tige et les quatre barres de l'anneau.
    this.lightBar(x, 1.62, cz, 0.1, 0.05, sz, copper, 0.55);
    for (const side of [-1, 1]) {
      this.lightBar(x + side * 2.15, 2.42, bz, 0.1, 0.05, 4.2, copper, 0.55);
      this.lightBar(x + side * 1.6, 1.52, cz + sz * 0.5 - 0.9, 2.0, 0.05, 0.08, patina, 0.5);
      this.addGlow(x + side * 1.6, 1.62, cz + sz * 0.5 - 0.9, patina, 2.2, 1.8, 0.1);
    }
    this.lightBar(x, 2.42, bz - 1.45, 3.0, 0.05, 0.08, copper, 0.55);
    this.lightBar(x, 2.42, zf, 3.0, 0.05, 0.08, copper, 0.55);
    this.addGlow(x, 2.6, bz, copper, 3.0, 2.6, 0.12);
    this.addGlow(x, 1.0, cz, patina, 2.4, 2.2, 0.08);
    this.fogVolume(x, 0.5, bz, 0, 1, 0, Math.min(3.8, w * 0.26), 1.2, 2.2, patina, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.4, bz, copper, 38, 26, 1.55);
  }

  private dressV191Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const steel = 0xa8e8e0;
    const cz = -l * 0.58;
    // Liseré de cuivre sur le dessus de la caisse du wagonnet, d'acier sur les quatre moyeux de roues et sur les deux rails.
    this.lightBar(x, 1.42, cz, 2.1, 0.05, 3.1, copper, 0.55);
    // v1.92 — passe visuelle : deux liserés de cuivre sur les flancs de la caisse du wagonnet (décor existant de LA VOIE, 3-02 seulement).
    for (const side of [-1, 1]) {
      this.lightBar(x + side * 1.21, 1.02, cz, 0.05, 0.06, 3.0, copper, 0.5);
      for (const dz of [-1.2, 1.2]) {
        this.lightBar(x + side * 1.7, 0.92, cz + dz, 0.7, 0.05, 0.7, steel, 0.5);
        this.addGlow(x + side * 1.7, 1.1, cz + dz, copper, 1.1, 0.9, 0.1);
      }
      this.lightBar(x + side * 0.7, 0.14, cz + 2.5, 0.24, 0.05, 1.4, steel, 0.5);
    }
    // Halos de passage, brume basse et une lampe.
    this.addGlow(x, 1.2, cz, copper, 2.4, 1.8, 0.09);
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.4, w * 0.24), 1.2, 2.2, steel, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, copper, 34, 26, 1.5);
  }

  private dressV192Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const steel = 0xa8e8e0;
    const brass = 0xffe08a;
    const cz = -l * 0.58;
    // Liseré de cuivre au sommet du fléau et sur le plateau bas, liserés d'acier sur les deux contrepoids, halos de passage.
    this.lightBar(x, 2.64, cz, 1.6, 0.05, 4.9, copper, 0.55);
    this.lightBar(x, 0.58, cz + 4.4, 3.1, 0.05, 1.1, brass, 0.5);
    this.lightBar(x - 3.4, 1.54, cz + 2.0, 1.1, 0.05, 1.1, steel, 0.5);
    this.lightBar(x + 3.4, 1.54, cz - 2.0, 1.1, 0.05, 1.1, steel, 0.5);
    this.addGlow(x - 3.4, 1.8, cz + 2.0, copper, 1.3, 1.0, 0.1);
    this.addGlow(x + 3.4, 1.8, cz - 2.0, copper, 1.3, 1.0, 0.1);
    this.addGlow(x, 2.9, cz, copper, 2.2, 1.7, 0.09);
    // Brume basse et une lampe de cuivre au-dessus du fléau.
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.6, w * 0.26), 1.2, 2.2, steel, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, copper, 34, 26, 1.5);
  }


  // v1.96 — LA CITERNE (2-02 SALLE DES COMPTES et 7-02 LES PASSAGES) : liseré d'eau sur le bord de la cuve centrale, liserés de
  // cuivre sur les deux auges basses, halos et brume basse (aucune lampe dynamique en plus). Décor non solide.
  private dressV196Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const water = 0x6ad8ff;
    const cz = -l * 0.56;
    this.lightBar(x, 0.84, cz, 2.6, 0.05, 2.6, water, 0.6);
    this.lightBar(x, 0.86, cz, 1.8, 0.05, 1.8, 0xe8f8ff, 0.5);
    this.addGlow(x, 1.1, cz, water, 2.4, 1.8, 0.12);
    this.lightBar(x - 3.4, 0.64, cz, 1.2, 0.05, 3.2, copper, 0.5);
    this.lightBar(x + 3.4, 0.64, cz, 1.2, 0.05, 3.2, copper, 0.5);
    this.addGlow(x - 3.4, 0.9, cz, copper, 2.0, 1.4, 0.1);
    this.addGlow(x + 3.4, 0.9, cz, copper, 2.0, 1.4, 0.1);
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.8, w * 0.28), 1.2, 2.2, water, 0.07);
  }

  private dressV195Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffe08a;
    const copper = 0xffb050;
    const cz = -l * 0.56;
    // Liseré d'or au sommet du fût, liserés de cuivre sur les deux coupes, halos et brume basse (aucune lampe dynamique en plus).
    this.lightBar(x, 2.64, cz, 1.0, 0.05, 1.0, gold, 0.6);
    this.lightBar(x - 3.4, 0.94, cz + 1.8, 1.8, 0.05, 1.8, copper, 0.5);
    this.lightBar(x + 3.4, 0.94, cz - 1.8, 1.8, 0.05, 1.8, copper, 0.5);
    this.addGlow(x, 2.9, cz, gold, 1.6, 1.4, 0.12);
    this.addGlow(x - 3.4, 1.3, cz + 1.8, copper, 2.2, 1.2, 0.1);
    this.addGlow(x + 3.4, 1.3, cz - 1.8, copper, 2.2, 1.2, 0.1);
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.4, w * 0.26), 1.2, 2.2, gold, 0.06);
  }

  private dressV194Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffe0a0;
    const copper = 0xffb050;
    const cz = -l * 0.56;
    // Liseré d'or au sommet du tombeau, des deux stèles et des deux dés de coin, halos des trois passages.
    this.lightBar(x, 1.14, cz, 2.2, 0.06, 5.2, gold, 0.55);
    this.lightBar(x - 2.9, 2.64, cz + 2.0, 1.0, 0.05, 0.6, gold, 0.5);
    this.lightBar(x + 2.9, 2.64, cz - 2.0, 1.0, 0.05, 0.6, gold, 0.5);
    this.lightBar(x - 2.9, 0.64, cz - 3.4, 1.4, 0.05, 1.4, copper, 0.5);
    this.lightBar(x + 2.9, 0.64, cz + 3.4, 1.4, 0.05, 1.4, copper, 0.5);
    this.addGlow(x, 1.6, cz, gold, 2.4, 1.2, 0.1);
    this.addGlow(x - 2.9, 2.8, cz + 2.0, gold, 1.1, 1.4, 0.1);
    this.addGlow(x + 2.9, 2.8, cz - 2.0, gold, 1.1, 1.4, 0.1);
    // Brume basse le long du tombeau (aucune lampe dynamique en plus : budget de trame inchangé).
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.4, w * 0.26), 1.2, 2.2, gold, 0.06);
  }

  private dressV193Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const steel = 0xa8e8e0;
    const brass = 0xffe08a;
    const cz = -l * 0.56;
    // Liseré d'acier au sommet du mur-bouclier, liserés de cuivre sur les deux écrans de flanc, halos des trois passages.
    this.lightBar(x, 1.48, cz, 5.0, 0.06, 0.06, steel, 0.55);
    this.lightBar(x - 3.0, 2.23, cz + 2.4, 1.5, 0.05, 0.5, copper, 0.5);
    this.lightBar(x + 3.0, 2.23, cz - 2.4, 1.5, 0.05, 0.5, copper, 0.5);
    this.addGlow(x, 1.7, cz, steel, 2.2, 1.2, 0.1);
    this.addGlow(x - 3.0, 2.4, cz + 2.4, copper, 1.1, 1.4, 0.1);
    this.addGlow(x + 3.0, 2.4, cz - 2.4, copper, 1.1, 1.4, 0.1);
    // Brume basse le long du mur central et une lampe de laiton au-dessus.
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.4, w * 0.26), 1.2, 2.2, brass, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, copper, 34, 26, 1.5);
  }

  private dressV190Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const steel = 0xa8e8e0;
    const cz = -l * 0.56;
    // Liseré de cuivre sur le dessus de la caisse du chariot, de steel sur les quatre moyeux de roues et sur les brancards.
    this.lightBar(x, 1.82, cz, 2.6, 0.05, 4.4, copper, 0.55);
    for (const side of [-1, 1]) {
      for (const dz of [-1.4, 1.4]) {
        this.lightBar(x + side * 2.0, 1.02, cz + dz, 0.8, 0.05, 0.9, steel, 0.5);
        this.addGlow(x + side * 2.0, 1.2, cz + dz, copper, 1.2, 1.0, 0.11);
      }
      this.lightBar(x + side * 1.0, 0.42, cz + 3.26, 0.28, 0.05, 1.3, steel, 0.5);
    }
    // Halos de passage, brume basse et une lampe.
    this.addGlow(x, 1.4, cz, copper, 2.8, 2.0, 0.1);
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.8, w * 0.26), 1.2, 2.2, steel, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, copper, 34, 26, 1.5);
  }

  private dressV189Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const steel = 0xa8e8e0;
    const cz = -l * 0.56;
    const sz = Math.min(6.0, l * 0.22);
    // Liseré de cuivre sur les garde-corps, de steel sur les piliers et sur le bloc d'ancrage.
    for (const side of [-1, 1]) {
      this.lightBar(x + side * 2.6, 1.02, cz, 0.5, 0.05, sz * 0.86, copper, 0.55);
      for (const e of [-1, 1]) {
        const pz = cz + e * (sz * 0.5 + 0.7);
        this.lightBar(x + side * 2.6, 2.12, pz, 1.0, 0.05, 0.9, steel, 0.5);
        this.addGlow(x + side * 2.6, 2.5, pz, copper, 1.3, 1.1, 0.12);
      }
    }
    const bz = cz - sz * 0.5 - 2.6;
    this.lightBar(x, 2.42, bz, 2.6, 0.05, 1.3, steel, 0.55);
    this.addGlow(x, 2.8, bz, steel, 2.2, 1.6, 0.11);
    // Halos de passage, brume basse et une lampe.
    this.addGlow(x, 1.2, cz, copper, 2.8, 2.0, 0.1);
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.8, w * 0.26), 1.2, 2.2, steel, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.4, cz, copper, 34, 26, 1.5);
  }

  private dressV188Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const patina = 0x8ce8d0;
    const zc = -l * 0.62;
    // Liseré de cuivre sur les quatre blocs cardinaux, de patine sur les quatre blocs diagonaux et sur le moyeu.
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const bx = x + Math.sin(a) * 3.0;
      const bz = zc - Math.cos(a) * 3.0;
      const top = k % 2 === 0 ? 1.22 : 1.92;
      this.lightBar(bx, top, bz, 0.9, 0.05, 0.9, k % 2 === 0 ? copper : patina, 0.5);
    }
    this.lightBar(x, 1.12, zc, 0.7, 0.05, 0.7, patina, 0.5);
    // Aiguille : liseré de cuivre et pointe lumineuse vers le fond.
    this.lightBar(x, 0.84, zc - 1.4, 0.24, 0.05, 2.3, copper, 0.55);
    this.addGlow(x, 1.0, zc - 2.7, patina, 1.8, 1.4, 0.12);
    // Moyeu : halo de cuivre, brume basse et une lampe.
    this.addGlow(x, 1.3, zc, copper, 2.6, 2.2, 0.12);
    this.fogVolume(x, 0.5, zc, 0, 1, 0, Math.min(3.6, w * 0.26), 1.1, 2.0, patina, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.4, zc, copper, 34, 26, 1.5);
  }

  private dressV186Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const patina = 0x8ce8d0;
    for (const side of [-1, 1]) {
      this.lightBar(x + side * 3.4, 1.22, -l * 0.46 + 1.28, 2.4, 0.05, 0.06, patina, 0.6);
      this.lightBar(x + side * 3.4, 1.22, -l * 0.46 - 1.28, 2.4, 0.05, 0.06, patina, 0.5);
      this.addGlow(x + side * 3.4, 1.35, -l * 0.46, patina, 2.2, 2.0, 0.1);
    }
    this.lightBar(x, 2.42, -l * 0.68 + 1.48, 3.0, 0.05, 0.06, copper, 0.6);
    this.lightBar(x - 1.68, 2.42, -l * 0.68, 0.06, 0.05, 2.6, copper, 0.5);
    this.lightBar(x + 1.68, 2.42, -l * 0.68, 0.06, 0.05, 2.6, copper, 0.5);
    this.addGlow(x, 2.55, -l * 0.68, copper, 2.8, 2.4, 0.12);
    this.fogVolume(x, 0.5, -l * 0.56, 0, 1, 0, Math.min(4.0, w * 0.28), 1.2, 2.4, patina, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.56, copper, 40, 26, 1.6);
  }

  private dressV185Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const teal = 0x8ce8d0;
    const sz = Math.min(3.8, l * 0.14);
    for (const side of [-1, 1]) {
      for (const row of [0.52, 0.78]) {
        const cz = -l * row;
        const col = row === 0.52 ? teal : copper;
        // Liseré de seuil sur le dessus de chaque bloc (bord avant et bord intérieur).
        this.lightBar(x + side * 2.9, 1.12, cz + sz * 0.5, 2.6, 0.05, 0.06, col, 0.55);
        this.lightBar(x + side * 1.52, 1.12, cz, 0.06, 0.05, sz * 0.86, col, 0.5);
        this.addGlow(x + side * 2.9, 1.2, cz, col, 2.4, 2.0, 0.1);
        // Plot de passage à l'angle intérieur avant.
        this.solid(x + side * 1.62, 0.56, cz + sz * 0.46, 0.1, 1.34, 0.1, 'brass', false);
      }
    }
    // Halos et brume de l'allée transversale, lampe au-dessus du croisement.
    this.addGlow(x, 0.5, -l * 0.65, copper, 2.8, 2.8, 0.1);
    this.fogVolume(x, 0.5, -l * 0.65, 0, 1, 0, Math.min(4.0, w * 0.28), 1.2, 2.2, teal, 0.06);
    this.pulseLamp(this.buildLevel, x, h - 2.5, -l * 0.65, copper, 38, 26, 1.55);
  }

  private dressV184Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb050;
    const teal = 0x8ce8d0;
    const cz = -l * 0.52;
    const sz = Math.min(4.6, l * 0.18);
    for (const side of [-1, 1]) {
      // Nez des deux degrés : liseré vert d'eau sur la marche basse, cuivre sur la marche haute.
      this.lightBar(x + side * 2.84, 0.62, cz, 0.06, 0.05, sz, teal, 0.6);
      this.lightBar(x + side * 1.62, 1.22, cz, 0.06, 0.05, sz, copper, 0.55);
      // Rambarde de cuivre sur le degré bas : deux poteaux et une lisse.
      this.solid(x + side * 4.2, 0.6, cz + sz * 0.42, 0.08, 0.78, 0.08, 'brass', false);
      this.solid(x + side * 4.2, 0.6, cz - sz * 0.42, 0.08, 0.78, 0.08, 'brass', false);
      this.solid(x + side * 4.2, 1.38, cz, 0.08, 0.08, sz * 0.88, 'brass', false);
      this.addGlow(x + side * 3.0, 1.1, cz, teal, 2.2, 1.8, 0.12);
    }
    this.addGlow(x, 0.5, cz, copper, 2.6, 2.6, 0.1);
    this.fogVolume(x, 0.5, cz, 0, 1, 0, Math.min(3.6, w * 0.26), 1.2, 2.2, teal, 0.07);
    this.pulseLamp(this.buildLevel, x, h - 2.5, cz, copper, 40, 26, 1.5);
  }

  // v1.84 — PASSE VISUELLE, L'ABÎME (chapitre 4, index 3) : décor non solide — deux colonnes de basalte à liseré violet le long
  // de chaque paroi (hors blocs de la disposition), fissure lumineuse violette au sol près des murs, coulures sombres et
  // filets turquoise sur les parois, trait de gouffre au fond derrière le passage, brume violette et une lampe à arc froide.
  // Aucune collision nouvelle, aucun décor retiré ; tout le décor ajouté est non solide et fusionné au build.
  private dressV184Abime(info: LevelInfo, x: number, w: number, l: number, h: number, blocks: LayoutBlock[]): void {
    const abyss = 0xb46cff;
    const teal = 0x5cf0dc;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const px = x + side * (w - 1.5);
        const pz = -l * (0.26 + i * 0.36);
        if (inLayoutBlocks(blocks, px, pz, 0.95)) continue;
        const ph = Math.min(h - 1.8, 3.6 + i * 0.5);
        this.solid(px, 0, pz, 1.0, ph, 1.0, 'tile', false);
        this.solid(px, ph, pz, 1.2, 0.22, 1.2, 'steel', false);
        this.lightBar(px - side * 0.55, ph * 0.55, pz, 0.05, ph * 0.7, 0.12, abyss, 0.65);
        this.addGlow(px - side * 0.75, ph * 0.62, pz, abyss, 1.8, 2.6, 0.14);
      }
      // Fissure lumineuse au sol le long de la paroi.
      this.lightBar(x + side * (w - 0.5), 0.05, -l * 0.5, 0.08, 0.02, l * 0.72, abyss, 0.34);
      // Coulures sombres et filets turquoise sur les parois.
      for (let i = 0; i < 3; i++) {
        const fz = -l * (0.16 + i * 0.26);
        this.lightBar(x + side * (w - 0.14), 0.9 + (i % 2) * 0.6, fz, 0.05, 1.1, 0.09, 0x0e0a18, 0.5);
        if (i % 2 === 0) this.lightBar(x + side * (w - 0.18), 2.8, fz, 0.05, 0.6, 0.07, teal, 0.36);
      }
    }
    // Trait de gouffre au fond, derrière le passage.
    const zBack = -l + 0.7;
    this.lightBar(x, Math.min(h - 1.2, 3.6), zBack, Math.min(6.2, w * 1.2), 0.1, 0.1, abyss, 0.6);
    this.addGlow(x, Math.min(h - 1.2, 3.6), zBack + 0.4, abyss, 4.6, 3.4, 0.16);
    this.fogVolume(x, 0.5, -l * 0.45, 0, 1, 0, w * 0.32, 1.4, 2.8, abyss, 0.08);
    this.pulseLamp(info.index, x, Math.min(h - 1.4, 6.2), -l * 0.86, abyss, 38, 26, 1.4);
  }

  // v1.84 — PASSE VISUELLE, LE PANTHÉON (chapitre 5, index 4) : décor non solide — deux files de colonnes de marbre doré
  // (fût de marbre, base et chapiteau d'or, liseré lumineux ivoire) le long des parois derrière la herse (hors blocs de la
  // disposition), liserés d'or au sol et au plafond de la nef, guirlande de points d'or au fond au-dessus du passage,
  // brume ivoire et une lampe à arc dorée. Aucune collision nouvelle, aucun décor retiré.
  private dressV184Pantheon(info: LevelInfo, x: number, w: number, l: number, h: number, blocks: LayoutBlock[]): void {
    const gold = 0xffd870;
    const goldDk = 0xb8904a;
    const ivory = 0xfff2d8;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const px = x + side * (w - 1.6);
        const pz = -l * (0.42 + i * 0.26);
        if (inLayoutBlocks(blocks, px, pz, 0.95)) continue;
        const ch = Math.min(h - 1.2, 5.0);
        this.solid(px, 0, pz, 1.4, 0.34, 1.4, 'marble', false);
        this.solid(px, 0.34, pz, 1.15, ch - 0.34, 1.15, 'marble', false);
        this.solid(px, ch, pz, 1.45, 0.24, 1.45, 'brass', false);
        this.lightBar(px - side * 0.62, ch * 0.56, pz, 0.05, ch * 0.62, 0.1, ivory, 0.5);
        this.lightBar(px, ch + 0.3, pz, 1.3, 0.07, 0.1, gold, 0.6);
        this.addGlow(px - side * 0.8, ch * 0.66, pz, gold, 1.8, 2.6, 0.13);
      }
      // Liseré de marbre clair et filet d'or au sol le long des parois.
      this.lightBar(x + side * (w - 0.4), 0.05, -l * 0.5, 0.07, 0.02, l * 0.74, gold, 0.34);
      // Pilastres d'or sur les parois.
      for (let i = 0; i < 3; i++) {
        const fz = -l * (0.14 + i * 0.28);
        this.lightBar(x + side * (w - 0.16), 2.3, fz, 0.05, 3.0, 0.34, goldDk, 0.42);
        if (i % 2 === 0) this.lightBar(x + side * (w - 0.2), 3.5, fz, 0.05, 0.1, 0.5, ivory, 0.45);
      }
    }
    // Frise d'or au plafond et guirlande de points d'or au fond derrière le passage.
    this.lightBar(x, Math.min(h - 0.6, 6.3), -l * 0.5, w * 1.1, 0.06, 0.08, goldDk, 0.4);
    const zBack = -l + 0.75;
    const gy = Math.min(h - 1.4, 4.2);
    for (let i = -2; i <= 2; i++) {
      this.lightBar(x + i * 1.15, gy + (i % 2 === 0 ? 0.4 : 0), zBack, 0.24, 0.24, 0.08, gold, 0.65);
    }
    this.lightBar(x, gy - 0.5, zBack, Math.min(5.4, w * 1.1), 0.08, 0.08, ivory, 0.5);
    this.addGlow(x, gy, zBack + 0.4, gold, 4.6, 3.2, 0.16);
    this.fogVolume(x, 0.5, -l * 0.45, 0, 1, 0, w * 0.3, 1.3, 2.6, ivory, 0.06);
    this.pulseLamp(info.index, x, Math.min(h - 1.3, 6.3), -l * 0.86, gold, 40, 26, 1.45);
  }

  private dressV174Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffd870;
    const ivory = 0xfff2d8;
    const ember = 0xff7a5a;
    const cz = -l * 0.56;
    // Noyau : liseré d'or en croix sur sa table (0,95 m).
    this.lightBar(x, 0.99, cz, 1.9, 0.05, 0.07, gold, 0.8);
    this.lightBar(x, 0.99, cz, 0.07, 0.05, 1.9, gold, 0.8);
    // Quatre bras : liseré d'or sur la crête (1,6 m).
    for (const s of [-1, 1]) {
      this.lightBar(x + s * 2.45, 1.64, cz, 2.5, 0.07, 0.07, gold, 0.9);
      this.lightBar(x, 1.64, cz + s * 2.45, 0.07, 0.07, 2.5, gold, 0.9);
      this.addGlow(x + s * 3.7, 1.7, cz, ember, 1.4, 1.4, 0.18);
      this.addGlow(x, 1.7, cz + s * 3.7, ember, 1.4, 1.4, 0.18);
    }
    // Croisée : halo rouge braise au-dessus du noyau, faisceau d'ivoire, arche, brume et deux lampes.
    this.addGlow(x, 1.85, cz, ember, 2.2, 2.2, 0.24);
    this.lightShaft(x, cz, h, 1.0, 2.8, ivory);
    this.ceilingArch(x, w - 0.2, cz, h, 'marble', gold, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.3, 1.5, 2.8, gold, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.4, h - 2.4, cz, ivory, 38, 24, 1.6);
    this.pulseLamp(this.buildLevel, x + 3.4, h - 2.4, cz, ember, 36, 24, 2.1);
  }

  private dressV173Layout(x: number, w: number, l: number, h: number): void {
    const copper = 0xffb86a;
    const cream = 0xfff0d0;
    const cz = -l * 0.56;
    for (const dx of [-3.8, -1.9, 0, 1.9, 3.8]) {
      this.lightBar(x + dx, 2.26, cz, 0.5, 0.05, 1.0, copper, 0.75);
      this.addGlow(x + dx, 2.6, cz, cream, 1.2, 1.2, 0.12);
    }
    this.addGlow(x, 3.6, cz, cream, 1.8, 1.8, 0.16);
    this.lightShaft(x, cz, h, 0.9, 2.6, cream);
    this.ceilingArch(x, w - 0.2, cz, h, 'steel', copper, Math.min(2.0, h * 0.22));
    this.fogVolume(x, 0.5, cz, 0, 1, 0, w * 0.34, 1.5, 2.8, copper, 0.1);
    this.pulseLamp(this.buildLevel, x - 3.2, h - 2.4, cz, cream, 38, 24, 1.5);
    this.pulseLamp(this.buildLevel, x + 3.2, h - 2.4, cz, copper, 36, 24, 2.0);
  }

  // v1.59 — COULOIR DES MARTYRS (Panthéon, chapitre 5, 5-02 et 5-06) : décor des deux murs du couloir, du muret
  // du fond, de la galerie surélevée et de ses deux degrés, des deux blocs de couvert.
  // Déterministe, aucune collision nouvelle (les huit blocs de layoutBlocks font foi), matériaux et kits existants
  // (marbre, or, ivoire, barres lumineuses, halos, faisceaux, brume, arche, lampes à arc, piliers de salle).
  private dressV159Layout(x: number, w: number, l: number, h: number): void {
    const gold = 0xffd870;
    const ivory = 0xfff2d8;
    const cz = -l * 0.57;
    const zf = -l * 0.43;
    // Couloir central : couronnement de marbre, liseré d'or sur la crête, nez clair vers le couloir, deux
    // poteaux à urne lumineuse aux deux extrémités de chaque mur.
    for (const side of [-1, 1]) {
      const wx = x + side * 2.2;
      this.solid(wx, 1.15, cz, 0.9, 0.08, l * 0.3 + 0.06, 'marble', false);
      this.lightBar(wx, 1.27, cz, 0.08, 0.05, l * 0.28, gold, 0.85);
      this.lightBar(wx - side * 0.43, 0.62, cz, 0.05, 0.06, l * 0.26, ivory, 0.5);
      for (const e of [-1, 1]) {
        const pz = cz + e * l * 0.16;
        this.solid(wx, 0, pz, 0.96, 1.5, 0.3, 'marble', false);
        this.lightBar(wx, 0.72, pz + e * 0.15, 0.07, 0.5, 0.05, ivory, 0.75);
        this.lightBar(wx, 1.58, pz, 0.24, 0.12, 0.24, ivory, 0.95);
        this.addGlow(wx, 1.68, pz, gold, 1.6, 1.6, 0.22);
      }
      this.engagedPillar(x + side * (w - 0.55), -l * 0.46, h - 1.1, 'marble', gold);
      this.engagedPillar(x + side * (w - 0.55), -l * 0.7, h - 1.1, 'marble', gold);
    }
    // Muret de couvert derrière le couloir (flanc gauche, x − 4,0 m) : tablette de marbre, liseré d'or, halo.
    this.solid(x - 4.0, 0.95, -l * 0.8, 3.28, 0.08, 0.86, 'marble', false);
    this.lightBar(x - 4.0, 1.07, -l * 0.8, 2.9, 0.06, 0.07, gold, 0.85);
    this.addGlow(x - 4.0, 1.32, -l * 0.8, ivory, 2.6, 2.0, 0.18);
    // Galerie droite : tablette de marbre, liseré d'or sur la rive du couloir, garde-corps à poteaux et
    // main courante d'ivoire, deux degrés à nez doré côté entrée.
    const gx = x + (w - 1.8);
    this.solid(gx, 0.95, -l * 0.58, 2.88, 0.08, l * 0.3 + 0.06, 'marble', false);
    this.lightBar(gx - 1.38, 1.07, -l * 0.58, 0.07, 0.06, l * 0.28, gold, 0.85);
    this.lightBar(gx, 1.07, -l * 0.73, 2.6, 0.05, 0.07, gold, 0.6);
    this.lightBar(gx - 1.38, 1.74, -l * 0.58, 0.06, 0.06, l * 0.28, ivory, 0.7);
    for (let k = 0; k < 5; k++) {
      this.solid(gx - 1.38, 0.95, -l * (0.455 + k * 0.06), 0.14, 0.78, 0.14, 'marble', false);
    }
    for (const [top, zc] of [[0.64, zf + 0.5], [0.32, zf + 1.4]] as [number, number][]) {
      this.solid(gx, top, zc, 2.88, 0.06, 0.92, 'marble', false);
      this.lightBar(gx, top + 0.05, zc + 0.42, 2.6, 0.05, 0.06, gold, 0.85);
    }
    // Blocs de couvert du flanc gauche : couronnement de marbre, liseré d'or et halo d'ivoire.
    for (const fz of [0.46, 0.7]) {
      const bx = x - (w - 2.2);
      const bz = -l * fz;
      this.solid(bx, 0.95, bz, 1.68, 0.08, 1.68, 'marble', false);
      this.lightBar(bx, 1.07, bz, 1.34, 0.05, 0.07, gold, 0.75);
      this.addGlow(bx, 1.24, bz, ivory, 1.5, 1.5, 0.16);
    }
    // Arche de marbre sur le couloir, faisceau froid, brume dorée basse, deux lampes à arc.
    this.ceilingArch(x, w - 0.2, cz, h, 'marble', gold, Math.min(2.2, h * 0.24));
    this.lightShaft(x, cz, h, 1.2, 3.2, ivory);
    this.fogVolume(x, 0.6, cz, 0, 1, 0, 1.7, 2.0, 4.0, gold, 0.1);
    this.pulseLamp(this.buildLevel, x, h - 2.4, zf + 1.8, gold, 40, 24, 1.3);
    this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.72, ivory, 38, 24, 1.8);
  }

  // v1.52 — LE SONNEUR (4-04 LES CLOCHES) : quatre cloches de laiton suspendues au plafond de l'arène, aux
  // mêmes décalages que SONNEUR_BELL_OFFS dans enemies.ts (depuis (p.x, zDoor + 5), zDoor = −0,34 l). Aucune
  // collision (solid avec collide = false) : ce sont les cloches du GLAS, le télégraphe est dessiné au sol.
  private dressSonneurBells(x: number, l: number, h: number): void {
    void l;
    const zAnchor = -l * 0.34 + 5.0;
    const bellY = Math.min(h - 3.4, 3.9);
    for (const [ox, oz] of [[-4.8, 0], [4.8, 0], [0, 3.6], [0, -3.6]] as [number, number][]) {
      const bx = x + ox;
      const bz = zAnchor + oz;
      this.chain(bx, bz, h - 0.3, Math.max(4, Math.round((h - 0.8 - (bellY + 1.95)) / 0.155)));
      this.solid(bx, bellY + 0.95, bz, 0.9, 0.75, 0.9, 'brass', false);
      this.solid(bx, bellY + 1.7, bz, 0.55, 0.35, 0.55, 'brass', false);
      this.solid(bx, bellY, bz, 0.22, 0.22, 0.22, 'steel', false);
      this.lightBar(bx, bellY + 0.35, bz, 0.96, 0.06, 0.96, 0xc9a0ff, 0.85);
      this.addGlow(bx, bellY + 1.0, bz, 0xc9a0ff, 3.0, 2.6, 0.24);
    }
  }

  private dressV150Layout(
    layout: 'jube' | 'tremie' | 'pont',
    x: number,
    w: number,
    l: number,
    h: number,
    ch: number,
    accent: number,
    accent2: number,
  ): void {
    const cold = accent2 || 0xffc040;
    void ch;
    if (layout === 'jube') {
      const gold = 0xffd870;
      const ivory = 0xfff2d8;
      // Galeries latérales : tablette de marbre débordante, liseré d'or, garde-corps à poteaux et
      // pilastres engagés contre les murs.
      for (const side of [-1, 1]) {
        const gx = x + side * (w - 1.9);
        this.solid(gx, 0.9, -l * 0.64, 3.44, 0.08, l * 0.36 + 0.06, 'marble', false);
        this.lightBar(gx - side * 1.64, 0.99, -l * 0.64, 0.07, 0.06, l * 0.34, gold, 0.85);
        this.lightBar(gx + side * 1.64, 0.99, -l * 0.64, 0.07, 0.06, l * 0.34, gold, 0.6);
        this.lightBar(gx - side * 1.62, 1.76, -l * 0.64, 0.06, 0.06, l * 0.35, ivory, 0.8);
        for (let k = 0; k < 6; k++) {
          const pz = -l * (0.47 + k * 0.066);
          this.solid(gx - side * 1.62, 0.96, pz, 0.14, 0.78, 0.14, 'marble', false);
        }
        for (const f of [0.5, 0.66, 0.82]) {
          this.engagedPillar(x + side * (w - 0.55), -l * f, h - 1.1, 'marble', gold);
        }
        this.fogVolume(gx, 1.1, -l * 0.64, 0, 1, 0, 1.8, 2.2, 0.9, gold, 0.12);
      }
      // Tribune du fond : tablette, balustrade ajourée, autel de marbre à liseré d'or, candélabres.
      this.solid(x, 0.9, -l * 0.82, (w - 1.9) * 2, 0.08, 2.24, 'marble', false);
      this.lightBar(x, 0.99, -l * 0.82 + 1.13, (w - 1.9) * 1.8, 0.06, 0.07, gold, 0.9);
      this.lightBar(x, 1.76, -l * 0.82 + 1.08, (w - 1.9) * 2 - 0.4, 0.06, 0.06, ivory, 0.8);
      for (let k = -3; k <= 3; k++) {
        this.solid(x + k * 1.5, 0.96, -l * 0.82 + 1.08, 0.14, 0.78, 0.14, 'marble', false);
      }
      this.solid(x, 0.9, -l * 0.82, 1.8, 0.9, 1.0, 'brass', false);
      this.solid(x, 1.8, -l * 0.82, 2.1, 0.14, 1.3, 'marble', false);
      this.lightBar(x, 1.99, -l * 0.82, 1.7, 0.06, 0.06, gold, 0.95);
      this.addGlow(x, 2.2, -l * 0.82, gold, 3.4, 3.0, 0.24);
      for (const side of [-1, 1]) {
        this.chain(x + side * 3.4, -l * 0.82, h - 0.72, Math.max(4, Math.floor((h - 2.4) / 0.16)));
        this.lightBar(x + side * 3.4, h - 2.26, -l * 0.82, 0.34, 0.36, 0.34, gold, 0.9);
        this.addGlow(x + side * 3.4, h - 2.2, -l * 0.82, gold, 2.0, 2.0, 0.22);
      }
      // Balustrades de la nef : couronnement, liseré et urne lumineuse à chaque extrémité.
      for (const fz of [0.34, 0.52]) {
        for (const side of [-1, 1]) {
          const bx = x + side * 2.2;
          const bz = -l * fz;
          this.solid(bx, 1.35, bz, 1.72, 0.14, 0.82, 'marble', false);
          this.lightBar(bx, 1.52, bz, 1.44, 0.06, 0.07, gold, 0.9);
          for (const e of [-1, 1]) {
            this.solid(bx + e * 0.74, 0, bz, 0.16, 1.62, 0.86, 'marble', false);
            this.lightBar(bx + e * 0.74, 1.66, bz, 0.16, 0.12, 0.16, ivory, 0.95);
            this.addGlow(bx + e * 0.74, 1.74, bz, ivory, 1.5, 1.5, 0.22);
          }
        }
      }
      // Grands arcs, faisceaux de lumière froids sur la nef et lampes à arc dorées.
      this.ceilingArch(x, w - 0.2, -l * 0.3, h, 'marble', gold, Math.min(2.2, h * 0.24));
      this.ceilingArch(x, w - 0.2, -l * 0.58, h, 'marble', cold, Math.min(2.2, h * 0.24));
      this.lightShaft(x, -l * 0.42, h, 1.3, 3.6, ivory);
      this.lightShaft(x, -l * 0.72, h, 1.3, 3.6, ivory);
      this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.42, gold, 40, 24, 1.3);
      this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.78, ivory, 38, 24, 1.8);
      this.fogVolume(x, 0.5, -l * 0.42, 0, 1, 0, 2.4, 2.0, 5.0, gold, 0.12);
      this.cable(new THREE.Vector3(x - w + 1.0, h - 0.8, -l * 0.34), new THREE.Vector3(x + w - 1.0, h - 0.8, -l * 0.62), 1.2, 0.04);
    } else if (layout === 'tremie') {
      const cu = 0xffa050;
      const teal = 0x5af0e0;
      const cz = -l * 0.5;
      // Tranchée : trois plaques noires mates au sommet des blocs, liserés turquoise, lueur et buée froide.
      for (const side of [-1, 1]) {
        const px = x + side * ((w + 3.0) / 2);
        const hole = new THREE.Mesh(new THREE.BoxGeometry(w - 3.3, 0.04, 3.1), this.decoMat(0x03080a, true));
        hole.position.set(px, 0.99, cz);
        hole.userData.noShadow = true;
        this.group.add(hole);
        this.lightBar(px, 1.01, cz + 1.58, w - 4.0, 0.05, 0.07, teal, 0.75);
        this.lightBar(px, 1.01, cz - 1.58, w - 4.0, 0.05, 0.07, teal, 0.55);
        for (const e of [-1, 1]) {
          this.lightBar(px + e * (w - 3.75), 1.01, cz, 0.07, 0.05, 3.0, teal, 0.6);
        }
        this.addGlow(px, 1.25, cz, teal, 4.6, 2.4, 0.2);
        this.fogVolume(px, 1.0, cz, 0, 1, 0, 3.2, 1.8, 0.7, teal, 0.17);
        this.gearWheel(px, 1.1, cz, 0.78, side > 0 ? 0xd8a850 : cu, 'y', side * 0.8);
      }
      {
        const hole = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.04, 3.1), this.decoMat(0x03080a, true));
        hole.position.set(x, 0.99, cz);
        hole.userData.noShadow = true;
        this.group.add(hole);
        this.addGlow(x, 1.3, cz, teal, 3.4, 2.2, 0.22);
        this.fogVolume(x, 1.0, cz, 0, 1, 0, 2.6, 1.5, 0.6, teal, 0.17);
      }
      // Passerelles étroites : bandes de danger et liseré cuivré sur les deux rives de chaque pont.
      for (const side of [-1, 1]) {
        const bx = x + side * 2.05;
        this.lightBar(bx - 0.94, 0.05, cz, 0.07, 0.05, 3.3, cu, 0.9);
        this.lightBar(bx + 0.94, 0.05, cz, 0.07, 0.05, 3.3, cu, 0.9);
        this.floorBand(bx - 0.86, bx - 0.72, cz - 1.65, cz + 1.65, 'hazard');
        this.floorBand(bx + 0.72, bx + 0.86, cz - 1.65, cz + 1.65, 'hazard');
      }
      // Piliers de rouages : tablette, rouage horizontal, liseré, buée et conduite de vapeur.
      for (const side of [-1, 1]) {
        const gx = x + side * (w - 2.8);
        const gz = -l * 0.78;
        this.solid(gx, 1.6, gz, 2.14, 0.12, 2.14, 'steel', false);
        this.lightBar(gx, 1.76, gz + 1.02, 1.8, 0.05, 0.07, cu, 0.9);
        this.lightBar(gx, 1.76, gz - 1.02, 1.8, 0.05, 0.07, cu, 0.6);
        this.gearWheel(gx, 1.72, gz, 0.58, side > 0 ? 0x5ad8cc : 0xe8a050, 'y', side * 1.1);
        this.lightBar(gx - side * 0.98, 0.85, gz, 0.06, 1.4, 0.6, teal, 0.85);
        this.addGlow(gx, 2.0, gz, teal, 2.8, 2.2, 0.22);
        this.steamStack(this.buildLevel, gx + side * 1.35, 0, gz - side * 0.4, 0xb86a30, teal);
      }
      // Traverses de conduites au plafond, câble et deux lampes à arc.
      for (const f of [0.38, 0.64]) {
        this.decoPipe(x, h - 1.3, -l * f, w * 2 - 1.2, 0.17, 'x');
        this.lightBar(x, h - 1.14, -l * f, w * 1.7, 0.05, 0.07, teal, 0.6);
      }
      this.cable(new THREE.Vector3(x - w + 1.0, h - 0.8, -l * 0.3), new THREE.Vector3(x + w - 1.0, h - 0.8, -l * 0.72), 1.2, 0.04);
      this.pulseLamp(this.buildLevel, x, h - 2.2, -l * 0.36, cu, 38, 24, 1.4);
      this.pulseLamp(this.buildLevel, x, h - 2.2, -l * 0.66, teal, 34, 24, 1.9);
    } else {
      // PONT DE CUIVRE : tranchée de cuivre le long de l'axe, passerelle centrale, piliers de sortie.
      const cu = 0xffb050;
      const patina = 0x7dffc8;
      const zc = -l * 0.52;
      const half = l * 0.21;
      for (const side of [-1, 1]) {
        const px = x + side * ((w + 1.3) / 2);
        const hole = new THREE.Mesh(new THREE.BoxGeometry(w - 1.6, 0.04, l * 0.42 - 0.3), this.decoMat(0x040a08, true));
        hole.position.set(px, 0.94, zc);
        hole.userData.noShadow = true;
        this.group.add(hole);
        this.lightBar(px, 0.97, zc + half - 0.05, w - 2.2, 0.05, 0.07, cu, 0.8);
        this.lightBar(px, 0.97, zc - half + 0.05, w - 2.2, 0.05, 0.07, cu, 0.55);
        for (let k = 0; k < 3; k++) {
          const fz = zc + (k - 1) * l * 0.11;
          this.addGlow(px, 1.2, fz, patina, 3.6, 2.0, 0.18);
          this.fogVolume(px, 0.95, fz, 0, 1, 0, 2.6, 1.8, 0.55, patina, 0.16);
        }
      }
      // Passerelle de 2,6 m : rives de cuivre, bandes de danger et garde-fous bas ajourés.
      for (const side of [-1, 1]) {
        const bx = x + side * 1.28;
        this.lightBar(bx, 0.06, zc, 0.08, 0.06, l * 0.41, cu, 0.9);
        this.floorBand(bx - 0.2, bx - 0.05, zc - half + 0.2, zc + half - 0.2, 'hazard');
        for (let k = 0; k < 4; k++) {
          const pz = zc + (k - 1.5) * l * 0.095;
          this.solid(bx, 0.06, pz, 0.12, 0.82, 0.12, 'brass', false);
        }
        this.lightBar(bx, 0.9, zc, 0.06, 0.05, l * 0.36, patina, 0.85);
      }
      // Chapiteaux à lanterne aux deux extrémités de la passerelle.
      for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
          const px = x + sx * 1.36;
          const pz = zc + sz * (half + 0.36);
          this.solid(px, 0, pz, 0.22, 1.9, 0.22, 'brass', false);
          this.lightBar(px, 1.96, pz, 0.3, 0.24, 0.3, patina, 0.95);
          this.addGlow(px, 1.98, pz, patina, 1.8, 1.8, 0.24);
        }
      }
      // Piliers de sortie : tablette, liseré cuivré, conduite verticale et lueur chaude.
      for (const side of [-1, 1]) {
        const gx = x + side * 2.8;
        const gz = -l * 0.86;
        this.solid(gx, 1.6, gz, 1.94, 0.12, 1.94, 'brass', false);
        this.lightBar(gx, 1.76, gz + 0.92, 1.6, 0.05, 0.07, cu, 0.9);
        this.lightBar(gx, 1.76, gz - 0.92, 1.6, 0.05, 0.07, cu, 0.6);
        this.lightBar(gx - side * 0.88, 0.82, gz, 0.06, 1.4, 0.6, cu, 0.85);
        this.decoPipe(gx + side * 0.72, 2.2 + (h - 2.2) / 2, gz, h - 2.2, 0.14, 'y');
        this.addGlow(gx, 1.95, gz, cu, 2.8, 2.2, 0.22);
      }
      // Grands arcs de cuivre, chaînes à lanterne au-dessus du pont et deux lampes à arc.
      this.ceilingArch(x, w - 0.2, -l * 0.36, h, 'steel', cu, Math.min(2.2, h * 0.24));
      this.ceilingArch(x, w - 0.2, -l * 0.68, h, 'steel', patina, Math.min(2.2, h * 0.24));
      for (const f of [0.42, 0.62]) {
        this.chain(x, -l * f, h - 0.72, 6);
        this.lightBar(x, h - 2.02, -l * f, 0.5, 0.44, 0.5, patina, 0.9);
        this.addGlow(x, h - 2.0, -l * f, patina, 2.6, 2.4, 0.24);
        this.fogVolume(x, h - 2.1, -l * f, 0, -1, 0, 2.6, 0.6, 2.2, patina, 0.12);
      }
      this.cable(new THREE.Vector3(x - w + 0.6, h - 0.8, -l * 0.3), new THREE.Vector3(x + w - 0.6, h - 0.8, -l * 0.72), 1.1, 0.04);
      this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.36, cu, 38, 24, 1.3);
      this.pulseLamp(this.buildLevel, x, h - 2.4, -l * 0.74, patina, 34, 24, 1.8);
      this.fogVolume(x, 0.4, zc, 0, 1, 0, 2.2, 1.6, 4.0, cu, 0.12);
    }
  }

  // Habillage complet d'une grande salle : arches, colonnes engagées, câbles, bannières,
  // débris, puits de lumière. Déterministe (même salle = même décor) et sans collision.
  private dressHall(
    cx: number,
    w: number,
    z0: number,
    z1: number,
    h: number,
    ch: number,
    opts: { arches?: number; pillars?: boolean; cables?: boolean; banners?: boolean; debris?: boolean; shafts?: boolean; avoidZ?: number[]; seed?: number } = {},
  ): void {
    const pal = [
      { main: 0xff6a3a, alt: 0xffb070, metal: 'steel' as SurfaceKind, cloth: 0x4a1a12, floorKind: 'rust' as SurfaceKind },
      { main: 0x5ac8ff, alt: 0xffc040, metal: 'steel' as SurfaceKind, cloth: 0x122a52, floorKind: 'rust' as SurfaceKind },
      { main: 0xff7a30, alt: 0xffd040, metal: 'steel' as SurfaceKind, cloth: 0x5a1408, floorKind: 'rust' as SurfaceKind },
      { main: 0xb46cff, alt: 0x45f0d0, metal: 'steel' as SurfaceKind, cloth: 0x24104a, floorKind: 'abyss' as SurfaceKind },
      { main: 0xffd870, alt: 0xffe6c8, metal: 'marble' as SurfaceKind, cloth: 0x6a4a1a, floorKind: 'marble' as SurfaceKind },
      { main: 0xffa050, alt: 0x5af0e0, metal: 'steel' as SurfaceKind, cloth: 0x143a3a, floorKind: 'steel' as SurfaceKind },
      { main: 0xffb050, alt: 0x7dffc8, metal: 'steel' as SurfaceKind, cloth: 0x163a32, floorKind: 'steel' as SurfaceKind },
    ][clamp(ch, 0, 6)]!;
    const zA = Math.min(z0, z1);
    const zB = Math.max(z0, z1);
    const len = zB - zA;
    const rng = mulberry32((opts.seed ?? 1) * 2654435761 + 7);
    const avoid = opts.avoidZ ?? [];
    const farFromAvoid = (z: number, r: number): boolean => avoid.every((az) => Math.abs(z - az) > r);

    const nArch = opts.arches ?? Math.max(2, Math.min(3, Math.floor(len / 10)));
    if (h >= 7.5) {
      for (let i = 0; i < nArch; i++) {
        const z = zA + ((i + 0.5) / nArch) * len;
        this.ceilingArch(cx, w - 0.2, z, h, pal.metal, i % 2 === 0 ? pal.main : pal.alt, Math.min(1.9, h * 0.2));
      }
    }
    if (opts.pillars !== false) {
      const ph = Math.min(h - 0.9, 9.5);
      for (const side of [-1, 1]) {
        for (let z = zA + 4.2; z <= zB - 4.2; z += 6.8) {
          const zz = z + (side > 0 ? 1.9 : 0);
          if (zz < zA + 2.6 || zz > zB - 2.6) continue;
          if (!farFromAvoid(zz, 3.4)) continue;
          this.engagedPillar(cx + side * (w - 0.06), zz, ph, pal.metal, pal.main);
        }
      }
    }
    if (opts.cables !== false) {
      for (let i = 0; i < nArch + 1; i++) {
        const z = zA + ((i + 0.25) / (nArch + 1)) * len;
        if (!farFromAvoid(z, 1.2)) continue;
        const y = h - 0.5;
        const x1 = cx - w + 0.5;
        const x2 = cx + w - 0.5;
        this.cable(new THREE.Vector3(x1, y, z), new THREE.Vector3(x2, y, z + (rng() - 0.5) * 2), 0.7 + rng() * 1.1, 0.035 + rng() * 0.02);
        if (i % 2 === 0) {
          this.cable(new THREE.Vector3(x1, y - 0.1, z), new THREE.Vector3(x1 + 4 + rng() * 3, y - 1.2, z + (rng() - 0.5) * 4), 0.5, 0.028, 0x26201c);
          this.cable(new THREE.Vector3(x2, y - 0.1, z + 1.4), new THREE.Vector3(x2 - 4 - rng() * 3, y - 1.1, z + 1.4 + (rng() - 0.5) * 4), 0.5, 0.028, 0x26201c);
        }
      }
    }
    if (opts.banners !== false && h >= 8) {
      const bh = Math.min(3.4, h * 0.3);
      const bw = bh * 0.42;
      const by = h - 0.95;
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.3 : 0.72) * len;
        if (!farFromAvoid(z, 2)) continue;
        this.banner(cx + side * (w - 2.1), z, by, bw, bh, pal.cloth, side > 0 ? pal.alt : pal.main);
      }
    }
    if (opts.debris !== false) {
      const spots: [number, number][] = [
        [cx - (w - 1.2), zA + 2.2],
        [cx + (w - 1.2), zB - 2.6],
        [cx - (w - 1.4), zA + len * 0.6],
      ];
      for (let i = 0; i < spots.length; i++) {
        const [dx, dz] = spots[i]!;
        if (i === 2 && !farFromAvoid(dz, 2.6)) continue;
        this.debrisPile(dx, dz, 0.7 + rng() * 0.6, rng, pal.floorKind, i === 0 ? pal.main : undefined);
      }
    }
    if (opts.shafts !== false && h >= 10) {
      const z = zA + len * 0.5;
      this.lightShaft(cx, z, h, 1.1, 3.6, pal.alt);
      this.addGlow(cx, h - 0.2, z, pal.alt, 7.5, 2.2, 0.2);
    }
    // v1.39 : chaînes suspendues (deux par grande salle), pistons (Machine-Monde) et braises montantes
    // au pied des murs (Prélude, Fournaise). Décor seul : aucune collision.
    if (opts.banners !== false) {
      const nc = Math.min(2, Math.max(1, Math.floor(len / 20)));
      for (let i = 0; i < nc; i++) {
        const z = zA + ((i + 0.5) / nc) * len + (i === 0 ? 2.6 : -3.2);
        if (!farFromAvoid(z, 1.4)) continue;
        this.chain(cx - w * 0.56, z, h - 0.28, 6 + (i % 2) * 2, 0x2a2d33);
        this.chain(cx + w * 0.5, z + 3.1, h - 0.28, 5 + (i % 2), 0x2a2d33);
      }
    }
    if (ch === 5) {
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.34 : 0.68) * len;
        if (!farFromAvoid(z, 1.6)) continue;
        this.piston(cx + side * (w * 0.4), z, h - 0.62, 0x7a5a2c, pal.alt);
      }
    }
    if (ch === 0 || ch === 2) {
      for (const side of [-1, 1]) {
        this.emberVents.push({
          level: this.buildLevel,
          x: cx + side * (w - 1.5),
          y: 0.25,
          z: zA + (side > 0 ? 0.3 : 0.68) * len,
          timer: 0.15 + (side + 1) * 0.16,
          period: 0.3,
        });
      }
    }
    // v1.42 : objets animés propres aux chapitres 4 à 7, posés contre les murs ou sous le plafond
    // (aucune collision, aucun blocage des tirs : ce sont des meshes décoratifs sans boîte).
    this.dressChapterAnim(cx, w, zA, zB, h, ch, pal.main, pal.alt, farFromAvoid);
    // v1.43 : la grande salle est une zone poussiéreuse (halo de poussière autour de la caméra).
    if (len >= 12) this.dustZone(cx, zA + len * 0.5, Math.min(10, Math.max(5, w * 0.8)));
  }

  // v1.42 : habillage animé par chapitre — braises violettes de l'Abîme, rideaux de cuivre et vitraux
  // du Panthéon, câbles pendants et rouages de la Machine-Monde, cuivre et néons de la Porte de Cuivre.
  private dressChapterAnim(
    cx: number,
    w: number,
    zA: number,
    zB: number,
    h: number,
    ch: number,
    main: number,
    alt: number,
    farFromAvoid: (z: number, r: number) => boolean,
  ): void {
    const len = zB - zA;
    if (len < 12) return;
    if (ch === 3) {
      // L'AB\u00ceME : braises froides montantes au pied des murs, câbles d'amarrage pendants, runes néon.
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.36 : 0.7) * len;
        if (!farFromAvoid(z, 1.6)) continue;
        this.emberVents.push({
          level: this.buildLevel,
          x: cx + side * (w - 1.4),
          y: 0.3,
          z,
          timer: 0.15 + (side + 1) * 0.16,
          period: 0.34,
          color: 0x9a6cff,
        });
      }
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.28 : 0.64) * len + 1.3;
        if (!farFromAvoid(z, 1.4)) continue;
        this.hangingCable(cx + side * (w * 0.3), z, h - 0.45, Math.min(4.6, h * 0.34), 0x2a2038);
      }
      for (const side of [-1, 1]) {
        const z = zA + len * 0.5 + side * 3.4;
        if (!farFromAvoid(z, 2)) continue;
        this.flickerNeon(cx + side * (w - 0.42), Math.min(h - 1.8, 4.4), z, 0.08, 1.5, 2.6, alt, 3.1);
      }
    } else if (ch === 4) {
      // LE PANTH\u00c9ON : vitraux qui palpitent entre les piliers, rideaux de cuivre sous les arches.
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.3 : 0.7) * len;
        if (!farFromAvoid(z, 2.2)) continue;
        this.stainedGlass(cx + side * (w - 0.1), Math.min(h - 3.4, 6.4), z, 3.4, 4.6, -side * Math.PI / 2, main, alt);
      }
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.56 : 0.42) * len;
        if (!farFromAvoid(z, 1.8)) continue;
        this.copperCurtain(cx + side * (w * 0.42), z, h - 0.5, 2.2, Math.min(4.4, h * 0.34), 0xb87333, main);
      }
    } else if (ch === 5) {
      // LA MACHINE-MONDE : câbles d'alimentation pendants, rouages muraux, néons qui clignotent.
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.3 : 0.66) * len + 1.1;
        if (!farFromAvoid(z, 1.4)) continue;
        this.hangingCable(cx + side * (w * 0.52), z, h - 0.45, Math.min(5.2, h * 0.42), 0x1c1a1e);
      }
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.48 : 0.52) * len;
        if (!farFromAvoid(z, 1.8)) continue;
        // Rouage mural supplémentaire : mêmes teintes que les rouages existants du chapitre (lot instancié partagé).
        this.gearWheel(cx + side * (w - 0.42), Math.min(h - 3.2, 4.8), z, 1.2, side > 0 ? 0x5ad8cc : 0xe8a050, 'x', -1.1 * side);
      }
      for (const side of [-1, 1]) {
        const z = zA + len * 0.5 + side * 2.2;
        if (!farFromAvoid(z, 2)) continue;
        this.flickerNeon(cx + side * (w - 0.42), Math.min(h - 1.6, 5.2), z, 0.08, 0.16, 3.0, alt, 7.4);
      }
    } else if (ch === 6) {
      // LA PORTE DE CUIVRE : rideaux de cuivre, chaînes de cuivre et néons verts qui clignotent.
      for (const side of [-1, 1]) {
        const z = zA + (side > 0 ? 0.32 : 0.68) * len;
        if (!farFromAvoid(z, 1.6)) continue;
        this.copperCurtain(cx + side * (w * 0.5), z, h - 0.5, 2.4, Math.min(4.8, h * 0.36), 0xb87333, alt);
        this.chain(cx + side * (w * 0.24), z + 3.3, h - 0.3, 7, 0x9a5f2c);
      }
      for (const side of [-1, 1]) {
        const z = zA + len * 0.5 + side * 2.6;
        if (!farFromAvoid(z, 2)) continue;
        this.flickerNeon(cx + side * (w - 0.42), Math.min(h - 1.9, 5.0), z, 0.08, 2.0, 0.22, alt, 6.3);
        this.flickerNeon(cx + side * (w - 0.42), Math.min(h - 1.9, 5.0) + 0.9, z, 0.5, 0.08, 0.22, main, 8.1);
      }
    }
  }

  // v1.43 : relief réel des chapitres 1 à 3 — la géométrie dépasse des murs et du sol : corniches,
  // tuyaux courants, niches à lampe, seuils, grilles affleurantes et poutres secondaires. Placement
  // déterministe par chapitre et par salle ; jamais devant la herse, un bloc de couverture, une
  // plateforme secrète ni dans les coins à crâne (fond de salle). Seules les corniches ont une
  // collision (on peut s'y poser) ; le reste est décoratif et ne bloque ni passage ni tir.
  private dressChapterRelief(
    x: number,
    w: number,
    l: number,
    h: number,
    ch: number,
    blocks: LayoutBlock[],
    accent: number,
    accent2: number,
  ): void {
    if (ch > 2) {
      if (ch >= 3 && ch <= 6) this.dressChapterReliefDeep(x, w, l, h, ch, blocks, accent, accent2);
      return;
    }
    const zDoor = -l * 0.34;
    const zMin = -l + 6.4;
    const zMax = -1.4;
    const clearOf = (px: number, pz: number, r: number): boolean => {
      if (Math.abs(pz - zDoor) < 2.8) return false;
      if (pz < zMin || pz > zMax) return false;
      return !inLayoutBlocks(blocks, px, pz, r);
    };
    const wallFace = w - 0.3;
    const stone: SurfaceKind = ch === 1 ? 'brass' : ch === 2 ? 'steel' : 'concrete';
    const trim: SurfaceKind = ch === 1 ? 'steel' : ch === 2 ? 'brass' : 'steel';
    const pipe: SurfaceKind = ch === 1 ? 'brass' : 'steel';
    const nicheBack = this.decoMat(ch === 1 ? 0x1a1610 : ch === 2 ? 0x1c1210 : 0x14100c, true);
    const lampColor = ch === 1 ? (accent2 || 0xffc040) : ch === 2 ? 0xff8a3a : 0xffb070;
    for (const side of [-1, 1]) {
      // 1) Corniches : segments de 4,4 m à 2,75 m du sol, 0,42 m de saillie, collision (on s'y pose).
      for (let z = -l + 5.6; z <= -3.4; z += 5.0) {
        const zc = z + 2.2;
        const cx = x + side * (wallFace - 0.21);
        if (!clearOf(cx, zc, 1.0)) continue;
        this.solid(cx, 2.75, +zc, 0.42, 0.32, 4.4, stone, true);
        this.solid(x + side * (wallFace - 0.1), 2.62, +zc, 0.2, 0.13, 4.4, trim, false);
        for (const e of [-1, 1]) this.solid(x + side * (wallFace - 0.15), 2.3, zc + e * 2.0, 0.3, 0.32, 0.34, stone, false);
      }
      // 2) Tuyaux qui courent le long du mur : deux conduites (3,46 m et 3,66 m) avec colliers.
      const segLen = 5.6;
      const total = zMax - zMin;
      const n = Math.max(1, Math.floor(total / segLen));
      const span = total / n;
      for (const [py, pr, kind] of [[3.46, 0.1, pipe], [3.66, 0.07, pipe]] as [number, number, SurfaceKind][]) {
        for (let i = 0; i < n; i++) {
          const zc = zMin + (i + 0.5) * span;
          this.decoPipe(x + side * (wallFace - 0.26), py, zc, span - 0.26, pr, 'z');
          this.solid(x + side * (wallFace - 0.26), py - 0.07, zc - span * 0.34, pr * 2.6, 0.14, 0.18, trim, false);
          if (i % 2 === 0) this.solid(x + side * (wallFace - 0.2), py - 0.03, zc + span * 0.18, pr * 2.2, 0.06, 0.12, 'steel', false);
        }
      }
      // 3) Niches murales à lampe : cadre en saillie, fond sombre, lampe et halo à l'intérieur.
      for (const [nzF, nw] of [[-l * 0.22, 1.35], [-l * 0.64, 1.35]] as [number, number][]) {
        let nz = nzF + (side > 0 ? -l * 0.06 : 0);
        if (Math.abs(nz - zDoor) < 3.0) nz += nz > zDoor ? 3.2 : -3.2;
        const nx = x + side * (wallFace - 0.17);
        if (!clearOf(nx, nz, 1.3)) continue;
        const ny = 1.55;
        const depth = 0.34;
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.05, nw - 0.16, nw - 0.16), nicheBack);
        back.position.set(x + side * (wallFace - 0.07), ny, nz);
        back.userData.noShadow = true;
        this.group.add(back);
        this.solid(x + side * (wallFace - depth / 2), ny + nw / 2, nz, depth, 0.14, nw + 0.28, stone, false);
        this.solid(x + side * (wallFace - depth / 2), ny - nw / 2 - 0.14, nz, depth, 0.14, nw + 0.28, stone, false);
        for (const e of [-1, 1]) this.solid(x + side * (wallFace - depth / 2), ny - nw / 2, nz + e * (nw / 2), depth, nw, 0.14, stone, false);
        this.lightBar(x + side * (wallFace - 0.12), ny + 0.06, nz, 0.05, 0.42, 0.42, lampColor, 0.9);
        this.addGlow(x + side * (wallFace - 0.36), ny, nz, lampColor, 2.0, 2.0, 0.26);
        this.floorBand(x + side * (wallFace - 0.75), x + side * (wallFace - 0.15), nz - 0.55, nz + 0.55, 'hazard');
      }
      // 4) Seuils et petites marches au pied du mur (aucune collision : on passe par-dessus).
      for (const f of [0.16, 0.78]) {
        const tz = -l * f;
        const tx = x + side * (w - 2.2);
        if (!clearOf(tx, tz, 1.2)) continue;
        this.solid(tx, 0, tz, 1.8, 0.09, 0.72, 'steel', false);
        this.solid(tx, 0.09, tz - 0.56, 2.2, 0.05, 0.48, stone, false);
      }
      // 5) Grilles au sol : plaques en fonte à cadre d'acier, affleurantes (aucune collision).
      for (const f of [0.3, 0.58]) {
        const gz = -l * f + (side > 0 ? -l * 0.08 : 0);
        const gx = x + side * (w - 3.1);
        if (!clearOf(gx, gz, 1.5)) continue;
        this.solid(gx, 0, gz, 2.0, 0.045, 1.3, 'grate', false);
        this.solid(gx - 1.05, 0, gz, 0.12, 0.06, 1.44, 'steel', false);
        this.solid(gx + 1.05, 0, gz, 0.12, 0.06, 1.44, 'steel', false);
        this.solid(gx, 0, gz - 0.7, 2.22, 0.06, 0.12, 'steel', false);
        this.solid(gx, 0, gz + 0.7, 2.22, 0.06, 0.12, 'steel', false);
      }
    }
    // Seuil de la porte d'entrée (franchi sans collision) et liseré au sol.
    this.solid(x, 0, -0.62, 5.4, 0.06, 0.5, 'steel', false);
    this.floorBand(x - 2.7, x + 2.7, -0.92, -0.88, 'hazard');
    // 6) Poutres secondaires au plafond : deux liernes longitudinales et deux sablières contre les murs.
    if (h >= 6) {
      for (const side of [-1, 1]) {
        this.solid(x + side * w * 0.5, h - 0.84, -l * 0.5, 0.26, 0.34, l - 3.2, 'steel', false);
        this.solid(x + side * (wallFace - 0.14), h - 0.52, -l * 0.5, 0.28, 0.3, l - 1.6, stone, false);
        for (const e of [-1, 1]) {
          this.solid(x + side * w * 0.5, h - 1.16, -l * 0.5 + e * (l * 0.5 - 3.2), 0.5, 0.34, 0.4, trim, false);
        }
      }
    }
    void accent;
  }

  // v1.44 : relief réel des chapitres 4 à 7 — passerelles et balcons de fonte dans L'ABÎME (index 3 = chapitre 4),
  // arcatures et statues en niche dans LE PANTHÉON (ch 4), conduites et passerelles techniques dans
  // LA MACHINE-MONDE (ch 5), linteaux et grilles de cuivre dans LA PORTE DE CUIVRE (ch 6).
  // Mêmes règles de placement que la v1.43 : hors herse (±2,8 m), hors blocs de la disposition et
  // hors coins à crâne (z de −l + 6,4 à −1,4) ; aucune ouverture de passage bouchée. Seules les
  // passerelles, les balcons et les passerelles techniques ont une collision (on peut s'y poser) ;
  // le reste est décoratif. Tout est fusionné par matériau au build.
  private dressChapterReliefDeep(
    x: number,
    w: number,
    l: number,
    h: number,
    ch: number,
    blocks: LayoutBlock[],
    accent: number,
    accent2: number,
  ): void {
    const zDoor = -l * 0.34;
    const zMin = -l + 6.4;
    const zMax = -1.4;
    const clearOf = (px: number, pz: number, r: number): boolean => {
      if (Math.abs(pz - zDoor) < 2.8) return false;
      if (pz < zMin || pz > zMax) return false;
      return !inLayoutBlocks(blocks, px, pz, r);
    };
    const wallFace = w - 0.3;
    const nicheBack = this.decoMat(ch === 4 ? 0x241c10 : ch === 6 ? 0x1c140c : 0x101216, true);
    const lampColor = ch === 3 ? 0xb46cff : ch === 4 ? 0xffe08a : ch === 5 ? 0x5af0e0 : 0xffb050;
    for (const side of [-1, 1]) {
      if (ch === 3) {
        // L'ABÎME — 1) Passerelles de fonte : platelage en caillebotis à 2,75 m (4,8 m, 0,56 m de
        // saillie, collision : on s'y pose), cadres d'acier, poteaux et main courante, consoles.
        for (let z = -l + 5.6; z <= -3.4; z += 5.4) {
          const zc = z + 2.4;
          const cx = x + side * (wallFace - 0.28);
          if (!clearOf(cx, zc, 1.15)) continue;
          this.solid(cx, 2.75, +zc, 0.56, 0.1, 4.8, 'grate', true);
          this.solid(x + side * (wallFace - 0.06), 2.58, +zc, 0.14, 0.2, 4.8, 'steel', false);
          this.solid(x + side * (wallFace - 0.56), 2.62, +zc, 0.1, 0.16, 4.8, 'steel', false);
          for (const e of [-1, 1]) {
            this.solid(x + side * (wallFace - 0.56), 2.85, zc + e * 2.2, 0.07, 0.9, 0.07, 'steel', false);
            this.solid(x + side * (wallFace - 0.44), 2.4, zc + e * 1.9, 0.36, 0.34, 0.26, 'steel', false);
          }
          this.solid(x + side * (wallFace - 0.56), 3.74, +zc, 0.09, 0.08, 4.64, 'steel', false);
        }
        // 2) Balcons de fonte : dalle à 3,6 m (2,4 m, 0,68 m de saillie, collision), balustrade à
        // barreaux et main courante, console pleine sous la dalle.
        for (const f of [0.34, 0.66]) {
          const bz = -l * f + (side > 0 ? -l * 0.05 : 0);
          const bx = x + side * (wallFace - 0.34);
          if (!clearOf(bx, bz, 1.2)) continue;
          this.solid(bx, 3.6, bz, 0.68, 0.12, 2.4, 'steel', true);
          for (const e of [-1, 1]) this.solid(x + side * (wallFace - 0.66), 3.72, bz + e * 1.1, 0.08, 0.95, 0.08, 'steel', false);
          this.solid(x + side * (wallFace - 0.66), 4.67, bz, 0.09, 0.08, 2.3, 'steel', false);
          for (let k = -2; k <= 2; k++) this.solid(x + side * (wallFace - 0.66), 3.82, bz + k * 0.42, 0.05, 0.8, 0.05, 'steel', false);
          this.solid(x + side * (wallFace - 0.44), 3.24, bz, 0.4, 0.36, 0.6, 'steel', false);
          this.floorBand(x + side * (wallFace - 0.62), x + side * (wallFace - 0.1), bz - 0.4, bz + 0.4, 'hazard');
        }
        // 3) Œils-de-bœuf en fonte au-dessus des balcons : cadre d'acier et fond sombre à lueur violette.
        for (const f of [0.24, 0.56]) {
          const oz = -l * f + (side > 0 ? -l * 0.08 : 0);
          const ox = x + side * (wallFace - 0.12);
          if (!clearOf(ox, oz, 1.1)) continue;
          const oy = 5.2;
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.78, 0.78), nicheBack);
          back.position.set(x + side * (wallFace - 0.06), oy, oz);
          back.userData.noShadow = true;
          this.group.add(back);
          this.solid(x + side * (wallFace - 0.14), oy + 0.42, oz, 0.2, 0.12, 1.04, 'steel', false);
          this.solid(x + side * (wallFace - 0.14), oy - 0.42, oz, 0.2, 0.12, 1.04, 'steel', false);
          for (const e of [-1, 1]) this.solid(x + side * (wallFace - 0.14), oy - 0.36, oz + e * 0.46, 0.2, 0.78, 0.12, 'steel', false);
          this.lightBar(x + side * (wallFace - 0.13), oy, oz, 0.05, 0.34, 0.34, 0xb46cff, 0.85);
          this.addGlow(x + side * (wallFace - 0.36), oy, oz, 0xb46cff, 1.8, 1.8, 0.22);
        }
      } else if (ch === 4) {
        // LE PANTHÉON — 1) Arcatures murales : deux pilastres d'ivoire à base et chapiteau d'or,
        // archivolte en trois blocs, clé de voûte dorée et bande de sol « danger » au pied.
        for (const f of [0.22, 0.58]) {
          let az = -l * f + (side > 0 ? -l * 0.06 : 0);
          if (Math.abs(az - zDoor) < 3.0) az += az > zDoor ? 3.2 : -3.2;
          const ax = x + side * (wallFace - 0.18);
          if (!clearOf(ax, az, 1.55)) continue;
          for (const e of [-1, 1]) {
            this.solid(x + side * (wallFace - 0.18), 0.4, az + e * 1.1, 0.4, 0.42, 0.44, 'marble', false);
            this.solid(x + side * (wallFace - 0.18), 0.82, az + e * 1.1, 0.34, 2.12, 0.36, 'marble', false);
            this.solid(x + side * (wallFace - 0.18), 2.94, az + e * 1.1, 0.42, 0.14, 0.44, 'brass', false);
          }
          this.solid(x + side * (wallFace - 0.2), 3.08, az, 0.4, 0.22, 2.56, 'marble', false);
          this.solid(x + side * (wallFace - 0.22), 3.3, az, 0.44, 0.2, 1.8, 'marble', false);
          this.solid(x + side * (wallFace - 0.26), 3.5, az, 0.46, 0.16, 1.0, 'brass', false);
          this.floorBand(x + side * (wallFace - 0.7), x + side * (wallFace - 0.1), az - 1.3, az + 1.3, 'hazard');
        }
        // 2) Statues en niche : cadre d'ivoire en saillie, fond sombre doré, statue (socle d'or,
        // robe, épaules, tête et couronne), barre lumineuse et halo.
        for (const [nzF, nw] of [[-l * 0.4, 1.5], [-l * 0.74, 1.5]] as [number, number][]) {
          const nz = nzF;
          const nx = x + side * (wallFace - 0.2);
          if (!clearOf(nx, nz, 1.75)) continue;
          const ny = 1.9;
          const depth = 0.4;
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.05, nw - 0.16, nw - 0.16), nicheBack);
          back.position.set(x + side * (wallFace - 0.07), ny, nz);
          back.userData.noShadow = true;
          this.group.add(back);
          this.solid(x + side * (wallFace - depth / 2), ny + nw / 2, nz, depth, 0.14, nw + 0.28, 'marble', false);
          this.solid(x + side * (wallFace - depth / 2), ny - nw / 2 - 0.14, nz, depth, 0.14, nw + 0.28, 'marble', false);
          for (const e of [-1, 1]) this.solid(x + side * (wallFace - depth / 2), ny - nw / 2, nz + e * (nw / 2), depth, nw, 0.14, 'marble', false);
          // La statue : socle, robe, épaules, tête, couronne et auréole.
          this.solid(x + side * (wallFace - 0.26), ny - 0.64, nz, 0.34, 0.2, 0.62, 'brass', false);
          this.solid(x + side * (wallFace - 0.26), ny - 0.44, nz, 0.28, 0.92, 0.42, 'marble', false);
          this.solid(x + side * (wallFace - 0.26), ny + 0.46, nz, 0.32, 0.18, 0.58, 'marble', false);
          this.solid(x + side * (wallFace - 0.26), ny + 0.64, nz, 0.24, 0.26, 0.26, 'marble', false);
          this.solid(x + side * (wallFace - 0.26), ny + 0.8, nz, 0.28, 0.1, 0.32, 'brass', false);
          this.lightBar(x + side * (wallFace - 0.1), ny + 0.58, nz, 0.05, 0.3, 0.3, lampColor, 0.85);
          this.addGlow(x + side * (wallFace - 0.42), ny + 0.1, nz, lampColor, 2.1, 2.1, 0.24);
          this.floorBand(x + side * (wallFace - 0.85), x + side * (wallFace - 0.15), nz - 0.6, nz + 0.6, 'hazard');
        }
      } else if (ch === 5) {
        // LA MACHINE-MONDE — 1) Conduites : trois tuyaux le long du mur (3,3 / 3,5 / 3,68 m), colliers
        // et brides, boîtiers de jonction et volants de manœuvre.
        const segLen = 5.6;
        const total = zMax - zMin;
        const n = Math.max(1, Math.floor(total / segLen));
        const span = total / n;
        for (const [py, pr] of [[3.3, 0.12], [3.5, 0.09], [3.68, 0.06]] as [number, number][]) {
          for (let i = 0; i < n; i++) {
            const zc = zMin + (i + 0.5) * span;
            this.decoPipe(x + side * (wallFace - 0.28), py, zc, span - 0.24, pr, 'z');
            this.solid(x + side * (wallFace - 0.28), py - 0.08, zc - span * 0.34, pr * 2.6, 0.16, 0.2, 'brass', false);
            if (i % 2 === 0) this.solid(x + side * (wallFace - 0.2), py - 0.03, zc + span * 0.2, pr * 2.2, 0.07, 0.14, 'steel', false);
          }
        }
        for (const f of [0.26, 0.72]) {
          const jz = -l * f + (side > 0 ? -l * 0.07 : 0);
          const jx = x + side * (wallFace - 0.24);
          if (!clearOf(jx, jz, 1.3)) continue;
          this.solid(jx, 2.78, jz, 0.42, 0.78, 0.86, 'steel', false);
          this.solid(x + side * (wallFace - 0.46), 3.08, jz, 0.08, 0.2, 0.5, 'brass', false);
          this.lightBar(x + side * (wallFace - 0.36), 3.0, jz, 0.05, 0.14, 0.5, lampColor, 0.9);
          this.addGlow(x + side * (wallFace - 0.58), 3.1, jz, lampColor, 1.7, 1.7, 0.22);
        }
        // 2) Passerelles techniques : caillebotis à 3,0 m (4,6 m, 0,5 m de saillie, collision),
        // cadre d'acier, garde-corps, bande « danger » et chemin de câbles dessous.
        for (let z = -l + 5.6; z <= -3.4; z += 5.4) {
          const zc = z + 2.3;
          const cx = x + side * (wallFace - 0.25);
          if (!clearOf(cx, zc, 1.15)) continue;
          this.solid(cx, 3.0, +zc, 0.5, 0.1, 4.6, 'grate', true);
          this.solid(x + side * (wallFace - 0.06), 2.84, +zc, 0.14, 0.18, 4.6, 'steel', false);
          this.solid(x + side * (wallFace - 0.5), 2.88, +zc, 0.1, 0.14, 4.6, 'steel', false);
          for (const e of [-1, 1]) {
            this.solid(x + side * (wallFace - 0.5), 3.1, zc + e * 2.1, 0.07, 0.9, 0.07, 'steel', false);
            this.solid(x + side * (wallFace - 0.4), 2.66, zc + e * 1.8, 0.34, 0.32, 0.24, 'steel', false);
          }
          this.solid(x + side * (wallFace - 0.5), 3.98, +zc, 0.09, 0.08, 4.44, 'steel', false);
          this.solid(x + side * (wallFace - 0.3), 2.58, +zc, 0.24, 0.16, 4.2, 'steel', false);
          this.solid(x + side * (wallFace - 0.34), 2.54, +zc, 0.1, 0.1, 4.0, 'brass', false);
          this.floorBand(x + side * (wallFace - 0.48), x + side * (wallFace - 0.06), zc - 2.2, zc + 2.2, 'hazard');
        }
      } else {
        // LA PORTE DE CUIVRE — 1) Linteaux : deux poutres de cuivre en saillie à 3,2 m par côté
        // (3,4 m de long, 0,5 m de saillie), consoles, chapiteaux et clous de cuivre ; aucune collision.
        for (const f of [0.2, 0.54, 0.82]) {
          const lz = -l * f + (side > 0 ? -l * 0.03 : 0);
          const lx = x + side * (wallFace - 0.26);
          if (!clearOf(lx, lz, 1.35)) continue;
          this.solid(lx, 3.2, lz, 0.52, 0.26, 3.4, 'brass', false);
          this.solid(x + side * (wallFace - 0.12), 3.46, lz, 0.28, 0.14, 3.6, 'steel', false);
          this.solid(x + side * (wallFace - 0.56), 3.3, lz, 0.1, 0.14, 3.3, 'brass', false);
          for (const e of [-1, 1]) {
            this.solid(x + side * (wallFace - 0.3), 2.82, lz + e * 1.35, 0.44, 0.4, 0.34, 'brass', false);
            this.solid(x + side * (wallFace - 0.22), 3.54, lz + e * 1.55, 0.34, 0.2, 0.3, 'brass', false);
          }
          for (let k = -3; k <= 3; k++) this.solid(x + side * (wallFace - 0.53), 3.32, lz + k * 0.46, 0.05, 0.05, 0.05, 'brass', false);
        }
        // 2) Grilles de cuivre : plaques affleurantes au sol (barreaux de cuivre sur caillebotis,
        // cadre et coins de cuivre), sans collision ; grilles murales verticales en saillie de 0,16 m.
        for (const f of [0.32, 0.66]) {
          const gz = -l * f + (side > 0 ? -l * 0.08 : 0);
          const gx = x + side * (w - 3.1);
          if (!clearOf(gx, gz, 1.5)) continue;
          this.solid(gx, 0, gz, 2.0, 0.045, 1.3, 'grate', false);
          for (let k = -2; k <= 2; k++) this.solid(gx + k * 0.4, 0, gz, 0.08, 0.06, 1.36, 'brass', false);
          this.solid(gx - 1.02, 0, gz, 0.14, 0.065, 1.48, 'brass', false);
          this.solid(gx + 1.02, 0, gz, 0.14, 0.065, 1.48, 'brass', false);
          this.solid(gx, 0, gz - 0.72, 2.2, 0.065, 0.14, 'steel', false);
          this.solid(gx, 0, gz + 0.72, 2.2, 0.065, 0.14, 'steel', false);
        }
        for (const f of [0.28, 0.6]) {
          const vz = -l * f + (side > 0 ? -l * 0.06 : 0);
          const vx = x + side * (wallFace - 0.12);
          if (!clearOf(vx, vz, 1.25)) continue;
          this.solid(vx, 1.3, vz, 0.12, 1.5, 1.6, 'steel', false);
          for (let k = -3; k <= 3; k++) this.solid(x + side * (wallFace - 0.2), 1.36, vz + k * 0.22, 0.08, 1.38, 0.07, 'brass', false);
          for (const e of [-1, 1]) this.solid(x + side * (wallFace - 0.2), 1.3, vz + e * 0.82, 0.1, 1.55, 0.12, 'brass', false);
          this.solid(x + side * (wallFace - 0.2), 2.78, vz, 0.14, 0.14, 1.76, 'brass', false);
          this.solid(x + side * (wallFace - 0.2), 1.22, vz, 0.14, 0.14, 1.76, 'brass', false);
        }
      }
    }
    // Seuil de la porte d'entrée (franchi sans collision), commun aux quatre chapitres.
    const sill = ch === 4 ? 'marble' : ch === 6 ? 'brass' : 'steel';
    this.solid(x, 0, -0.62, 5.4, 0.06, 0.5, sill, false);
    this.floorBand(x - 2.7, x + 2.7, -0.92, -0.88, 'hazard');
    // Poutres secondaires au plafond dès 6 m : deux liernes longitudinales et deux sablières.
    if (h >= 6) {
      for (const side of [-1, 1]) {
        this.solid(x + side * w * 0.5, h - 0.84, -l * 0.5, 0.26, 0.34, l - 3.2, 'steel', false);
        this.solid(x + side * (wallFace - 0.14), h - 0.52, -l * 0.5, 0.28, 0.3, l - 1.6, sill, false);
        for (const e of [-1, 1]) {
          this.solid(x + side * w * 0.5, h - 1.16, -l * 0.5 + e * (l * 0.5 - 3.2), 0.5, 0.34, 0.4, 'brass', false);
        }
      }
    }
    void accent;
    void accent2;
  }

  // Enseigne peinte au canvas (texte net, original, français).
  private wallSign(
    text: string,
    x: number,
    y: number,
    z: number,
    color: number,
    width = 4.6,
    rotY = 0,
    sub = '',
  ): void {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const accent = `#${(color & 0xffffff).toString(16).padStart(6, '0')}`;
    ctx.fillStyle = 'rgba(7,9,12,0.92)';
    ctx.fillRect(0, 0, 768, 192);
    ctx.strokeStyle = 'rgba(160,172,184,0.5)';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 752, 176);
    ctx.fillStyle = accent;
    ctx.fillRect(8, 8, 18, 176);
    ctx.fillRect(742, 8, 18, 176);
    ctx.fillStyle = accent;
    ctx.font = '700 74px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 384, sub ? 78 : 96, 690);
    if (sub) {
      ctx.fillStyle = '#9aa6b2';
      ctx.font = '700 26px "Courier New", monospace';
      ctx.fillText(sub, 384, 146, 690);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    this.signTextures.push(tex);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, width * 0.25),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
    );
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.renderOrder = 2;
    this.group.add(mesh);
  }

  // Socle décoratif sous un interrupteur (aucune collision, ne gêne pas les tirs).
  private pedestal(x: number, z: number, color: number, kind: SurfaceKind = 'steel'): void {
    this.solid(x, 0, z, 0.92, 1.32, 0.92, kind, false);
    this.solid(x, 1.32, z, 1.16, 0.14, 1.16, 'steel', false);
    this.solid(x, 0, z, 1.18, 0.14, 1.18, 'steel', false);
    this.lightBar(x, 1.49, z, 0.82, 0.05, 0.82, color);
    this.addGlow(x, 2.15, z, color, 2.3, 2.3, 0.34);
  }

  private build(): void {
    this.buildLevel = 0;
    // ---------------------------------------------------------- SAS D’ENTRÉE
    this.floor(-3.2, 3.2, 0, 17, 0, 'steel');
    this.ceiling(-3.2, 3.2, 0, 17, 4.6);
    this.wallX(-3.2, 0, 17, 0, 4.6);
    this.wallX(3.2, 0, 17, 0, 4.6);
    this.wallZ(17, -3.2, 3.2, 0, 4.6);
    this.wallZ(2, -3.2, -2.4, 0, 4.6);
    this.wallZ(2, 2.4, 3.2, 0, 4.6);
    // Porte encadrée (le passage reste ouvert).
    this.solid(0, 4, 2, 5.4, 0.6, 0.7, 'steel');
    this.solid(-2.85, 0, 2, 0.7, 4, 0.7, 'steel');
    this.solid(2.85, 0, 2, 0.7, 4, 0.7, 'steel');
    this.light(new THREE.Vector3(0, 3.8, 8), 0xffd8a8, 26, 18);
    this.light(new THREE.Vector3(0, 3.2, 2), 0xff3020, 10, 8);
    this.light(new THREE.Vector3(0, 3.9, 13), 0xffc090, 14, 10);
    this.light(new THREE.Vector3(0, 3.4, -3.5), 0xffa060, 18, 12);
    this.decoPipe(-2.7, 3.6, 9, 12, 0.12, 'z');
    this.decoPipe(2.7, 3.9, 9, 12, 0.08, 'z');
    this.decoPipe(-2.3, 4.2, 9, 13.5, 0.05, 'z');
    // Habillage du sas : luminaires, nervures, guides au sol et enseigne.
    this.ceilLight(0, 4.5, 13.2, 0xffd8a8, 2.0, 'x', 1);
    this.ceilLight(0, 4.5, 7, 0xffc890, 1.9, 'x', 0.95);
    this.ceilLight(0, 4.5, 3.2, 0xff5a3a, 1.6, 'x', 0.8);
    this.ribsAtX(-2.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(2.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.solid(-2.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(2.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.floorBand(-3.2, 3.2, 2.15, 2.6, 'hazard');
    this.floorBand(-2.9, -2.62, 3, 16.4, 'hazard');
    this.floorBand(2.62, 2.9, 3, 16.4, 'hazard');
    this.lightBar(0, 0.036, 9.6, 0.05, 0.02, 11.5, 0xc82018, 0.28);
    this.wallSign('SECTEUR 01', 2.86, 3.05, 9.8, 0xff5a3a, 2.9, -Math.PI / 2, 'PRELUDE // ACCÈS');
    this.addGlow(0, 2.6, 2.4, 0xff4a28, 3.4, 3.4, 0.2);
    for (let i = 0; i < 5; i++) {
      this.steamVents.push(new THREE.Vector3(-2.6, 0.1, 5 + i * 2.4));
    }
    // Convoyeur décoratif.
    const belt = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.18, 6), this.mat('steel'));
    belt.position.set(1.9, 0.9, 7.5);
    this.group.add(belt);
    this.conveyorBelts.push(belt);
    for (let i = 0; i < 6; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.6), this.mat('rust'));
      slat.position.set(1.9, 1.0, 5 + i * 1);
      this.group.add(slat);
    }

    // --------------------------------------------------------------- SALLE 1
    this.floor(-12, 12, -24, 0, 0);
    this.ceiling(-12, 12, -24, 0, 9);
    this.wallX(-12, -24, 0, 0, 9);
    this.wallX(12, -24, 0, 0, 9);
    this.wallZ(0, -12, -3, 0, 9);
    this.wallZ(0, 3, 12, 0, 9);
    this.wallZ(-24, -12, -2.5, 0, 9);
    this.wallZ(-24, 2.5, 12, 0, 9);
    this.light(new THREE.Vector3(0, 7.5, -6), 0xffd0a0, 60, 26);
    this.light(new THREE.Vector3(-7, 6, -18), 0xa0c8ff, 26, 18);
    this.light(new THREE.Vector3(7, 5, -12), 0xff5030, 18, 14);
    this.light(new THREE.Vector3(0, 8.2, -18), 0xffc890, 40, 22);
    this.light(new THREE.Vector3(-9, 8.2, -8), 0xffb070, 26, 18);
    // Luminaires suspendus, poutres et nervures murales.
    this.ceilLight(0, 8.72, -6, 0xffe0b0, 3.4, 'x', 1.05);
    this.ceilLight(-7, 8.72, -14, 0xffa060, 2.8, 'z', 0.95);
    this.ceilLight(7, 8.72, -12, 0xbcd8ff, 2.8, 'z', 0.95);
    this.ceilLight(0, 8.72, -20, 0xffd2a0, 3.0, 'x', 1);
    for (let z = -4; z >= -20; z -= 4) this.roofBeam(0, 8.55, z, 23.5, 'steel');
    this.ribsAtX(-11.52, -24, 0, 0, 8.5, 4, 'steel');
    this.ribsAtX(11.52, -24, 0, 0, 8.5, 4, 'steel');
    this.solid(-11.45, 1.15, -12, 0.14, 0.24, 22.6, 'steel', false);
    this.solid(11.45, 1.15, -12, 0.14, 0.24, 22.6, 'steel', false);
    this.floorBand(-12, -11.5, -24, 0, 'hazard');
    this.floorBand(11.5, 12, -24, 0, 'hazard');
    this.floorBand(-12, -3.4, -23.95, -23.5, 'hazard');
    this.floorBand(3.4, 12, -23.95, -23.5, 'hazard');
    this.floorBand(-9.5, -5.5, -17, -13, 'grate');
    this.floorBand(4.5, 8, -9, -6, 'grate');
    this.floorBand(-2.2, -1.85, -23.2, -1.2, 'steel');
    this.floorBand(1.85, 2.2, -23.2, -1.2, 'steel');
    this.lightBar(-10.9, 0.036, -12, 0.07, 0.02, 21.5, 0xd0281e, 0.4);
    this.lightBar(10.9, 0.036, -12, 0.07, 0.02, 21.5, 0xd0281e, 0.4);
    this.wallSign('BROYAGE — 01', -11.53, 5.3, -12, 0xffb070, 5.2, Math.PI / 2, 'ZONE INDUSTRIELLE');
    this.wallSign('DANGER', 11.53, 4.6, -16, 0xff4a32, 3.0, -Math.PI / 2, 'LAMES ACTIVES');
    this.dressHall(0, 11.5, -24, 0, 9, 0, { arches: 2, pillars: false, seed: 101, avoidZ: [-10] });
    // Broyeur décoratif (cylindre à dents).
    const grinder = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 4, 8), this.mat('steel'));
    grinder.rotation.z = Math.PI / 2;
    grinder.position.set(-8.5, 2.2, -10);
    this.group.add(grinder);
    for (let i = 0; i < 8; i++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.25, 0.25), this.mat('rust'));
      tooth.position.set(-8.5, 2.2, -10);
      tooth.rotation.x = (i / 8) * Math.PI * 2;
      tooth.rotation.y = (i / 8) * Math.PI;
      this.group.add(tooth);
    }
    // Caisses.
    for (let i = 0; i < 5; i++) {
      const s = rand(0.8, 1.4);
      this.solid(
        rand(4, 9),
        0,
        rand(-21, -15),
        s,
        s,
        s,
        'rust',
        true,
        'crate',
      );
    }
    for (let i = 0; i < 4; i++) this.steamVents.push(new THREE.Vector3(rand(-10, 10), 0.1, rand(-22, -2)));

    // Couloir entre la salle 1 et la salle 2 (le sol ne doit jamais manquer).
    this.floor(-3.2, 3.2, -32, -24, 0, 'rust');
    this.ceiling(-3.2, 3.2, -32, -24, 4.6);
    this.wallX(-3.2, -32, -24, 0, 4.6);
    this.wallX(3.2, -32, -24, 0, 4.6);
    this.light(new THREE.Vector3(0, 3.8, -28), 0xffb080, 18, 11);
    this.ceilLight(0, 4.5, -28, 0xffb080, 2.0, 'x', 0.9);
    this.ribsAtX(-2.85, -32, -24, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(2.85, -32, -24, 0, 4.35, 2.6, 'steel');
    this.floorBand(-3.2, 3.2, -32, -24, 'grate');
    this.floorBand(-3.2, 3.2, -32.2, -31.8, 'hazard');
    this.lightBar(0, 0.05, -28, 0.08, 0.02, 7.4, 0xff6a3a, 0.55);

    // --------------------------------------------------------------- SALLE 2
    this.floor(-13, 13, -58, -32, 0);
    this.ceiling(-13, 13, -58, -32, 22);
    this.dressHall(0, 12.5, -58, -32, 22, 0, { arches: 3, pillars: false, shafts: false, seed: 102 });
    this.wallX(-13, -58, -45.5, 0, 22);
    this.wallX(-13, -41.5, -32, 0, 22);
    this.wallX(13, -58, -45, 0, 22);
    this.wallX(13, -42, -32, 0, 22);
    this.wallZ(-32, -13, -2.5, 0, 22);
    this.wallZ(-32, 2.5, 13, 0, 22);
    this.wallZ(-58, -13, -2.5, 0, 22);
    this.wallZ(-58, 2.5, 13, 0, 22);
    // Plateformes pour le saut mural / la visée verticale.
    this.solid(-5, 4, -36, 6, 0.5, 4, 'steel');
    this.solid(5, 8, -40, 6, 0.5, 4, 'steel');
    this.solid(-5, 12, -44, 6, 0.5, 4, 'steel');
    this.solid(6, 16, -49, 6, 0.5, 4.5, 'steel');
    this.solid(-8, 9, -53, 4, 0.5, 3, 'steel');
    // Piliers de soutien.
    this.solid(-10.6, 0, -48, 1.4, 22, 1.4, 'concrete');
    this.solid(10.6, 0, -36, 1.4, 22, 1.4, 'concrete');
    this.light(new THREE.Vector3(0, 16, -45), 0xffe0b0, 80, 34);
    this.light(new THREE.Vector3(-7, 5, -50), 0xff4020, 26, 16);
    this.light(new THREE.Vector3(7, 10, -36), 0x90c0ff, 26, 18);
    for (let i = 0; i < 5; i++) this.steamVents.push(new THREE.Vector3(rand(-11, 11), 0.1, rand(-56, -34)));
    this.decoPipe(-12.4, 3, -45, 26, 0.16, 'z');
    this.decoPipe(12.35, 14, -45, 24, 0.14, 'z');
    // Salle verticale : poutres, nervures, liserés lumineux sur les plateformes.
    for (let z = -36; z >= -56; z -= 5) this.roofBeam(0, 21.55, z, 25.6, 'steel');
    this.ribsAtX(-12.52, -58, -32, 0, 21.2, 4.4, 'steel');
    this.ribsAtX(12.52, -58, -32, 0, 21.2, 4.4, 'steel');
    this.solid(-12.45, 10.2, -45, 0.16, 0.26, 25.6, 'steel', false);
    this.solid(12.45, 10.2, -45, 0.16, 0.26, 25.6, 'steel', false);
    this.ceilLight(-5, 21.72, -40, 0x9ac8ff, 3.6, 'z', 1.1);
    this.ceilLight(5, 21.72, -52, 0xffb070, 3.6, 'z', 1.1);
    this.ceilLight(0, 21.72, -46, 0xd8e8ff, 3.0, 'x', 0.9);
    const ledges: [number, number, number, number, number, number][] = [
      [-5, 4, -36, 6, 4, 0x6ac8ff],
      [5, 8, -40, 6, 4, 0xffb060],
      [-5, 12, -44, 6, 4, 0x6ac8ff],
      [6, 16, -49, 6, 4.5, 0xff8a50],
      [-8, 9, -53, 4, 3, 0x9ad8ff],
    ];
    for (const [lx, ly, lz, lw, ld, col] of ledges) {
      this.lightBar(lx, ly + 0.3, lz + ld / 2 - 0.03, lw - 0.5, 0.08, 0.12, col);
      this.addGlow(lx, ly + 0.5, lz + ld / 2 + 0.1, col, lw * 1.1, 1.5, 0.22);
      this.floorBand(lx - lw / 2, lx + lw / 2, lz - ld / 2, lz - ld / 2 + 0.3, 'hazard', ly);
    }
    this.floorBand(-13, -12.5, -58, -32, 'hazard');
    this.floorBand(12.5, 13, -58, -32, 'hazard');
    this.wallSign('SALLE VERTICALE', -12.53, 8.4, -45, 0x9ac8ff, 5.6, Math.PI / 2, 'SAUT MURAL // ÉTAGE 02');

    // Couloir entre la salle 2 et la salle 3.
    this.floor(-3.2, 3.2, -66, -58, 0, 'rust');
    this.ceiling(-3.2, 3.2, -66, -58, 4.6);
    this.wallX(-3.2, -66, -58, 0, 4.6);
    this.wallX(3.2, -66, -58, 0, 4.6);
    this.light(new THREE.Vector3(0, 3.8, -62), 0xffb080, 16, 10);
    this.ceilLight(0, 4.5, -62, 0xffb080, 2.0, 'x', 0.9);
    this.ribsAtX(-2.85, -66, -58, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(2.85, -66, -58, 0, 4.35, 2.6, 'steel');
    this.floorBand(-3.2, 3.2, -65.8, -65.5, 'hazard');
    this.floorBand(-3.2, 3.2, -58.2, -58, 'hazard');
    this.lightBar(0, 0.036, -62, 0.08, 0.02, 7.4, 0xff6a3a, 0.55);

    // ---------------------------------------------------------- COULOIR SECRET
    this.floor(13, 22, -46, -42, 0, 'steel');
    this.ceiling(13, 22, -46, -42, 3.4);
    this.wallZ(-46, 13, 22, 0, 3.4);
    this.wallZ(-42, 13, 22, 0, 3.4);
    this.wallX(22, -46, -42, 0, 3.4);
    // Grille cassable.
    const grate = this.solid(13, 0, -44, 0.35, 3.4, 4, 'grate', true, 'grate');
    if (grate.box) {
      grate.box.hp = 2;
      grate.box.maxHp = 2;
      this.destructibles.push({ box: grate.box, mesh: grate.mesh, kind: 'grate', hp: 2, maxHp: 2 });
    }
    this.light(new THREE.Vector3(18, 2.6, -44), 0x60d0ff, 20, 12);
    // Objet de lore : un crâne de machine sur un socle.
    const lore = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 1, 6), this.mat('steel'));
    base.position.y = 0.5;
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), this.mat('concrete'));
    skull.position.y = 1.55;
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.1), new THREE.MeshBasicMaterial({ color: 0xff2010 }));
    eyeL.position.set(-0.18, 1.62, 0.37);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.18;
    lore.add(base, skull, eyeL, eyeR);
    lore.position.set(20, 0, -44);
    this.group.add(lore);
    this.secretObject = lore;
    // Couloir secret : liserés cyan et halo autour du crâne.
    this.lightBar(17.5, 3.22, -45.8, 8.2, 0.08, 0.12, 0x60d0ff);
    this.lightBar(17.5, 3.22, -42.2, 8.2, 0.08, 0.12, 0x60d0ff);
    this.lightBar(17.5, 0.04, -44, 7.2, 0.02, 0.1, 0x60d0ff, 0.55);
    this.addGlow(20, 2.1, -44, 0x60d0ff, 5.2, 5.2, 0.42);
    this.ceilLight(17.5, 3.35, -44, 0x70d8ff, 1.8, 'x', 0.8);

    // ---------------------------------------------------------------- SALLE 3
    this.floor(-16, 16, -94, -66, 0);
    this.ceiling(-16, 16, -94, -66, 12);
    this.dressHall(0, 15.5, -94, -66, 12, 0, { arches: 2, pillars: false, seed: 103 });
    this.wallX(-16, -94, -66, 0, 12);
    this.wallX(16, -94, -66, 0, 12);
    this.wallZ(-66, -16, -2.5, 0, 12);
    this.wallZ(-66, 2.5, 16, 0, 12);
    this.wallZ(-94, -16, -2.5, 0, 12);
    this.wallZ(-94, 2.5, 16, 0, 12);
    this.light(new THREE.Vector3(0, 10, -80), 0xff4030, 70, 34);
    this.light(new THREE.Vector3(-11, 6, -72), 0xffc080, 30, 20);
    this.light(new THREE.Vector3(11, 6, -88), 0xffc080, 30, 20);
    // Arène : charpente, nervures, marquages au sol et halos rougeoyants.
    for (let z = -70; z >= -90; z -= 5) this.roofBeam(0, 11.55, z, 31.6, 'steel');
    this.ribsAtX(-15.52, -94, -66, 0, 11.4, 4.4, 'steel');
    this.ribsAtX(15.52, -94, -66, 0, 11.4, 4.4, 'steel');
    this.ceilLight(-9, 11.72, -72, 0xffb070, 3.4, 'x', 1.05);
    this.ceilLight(9, 11.72, -72, 0xffc890, 3.4, 'x', 1.05);
    this.ceilLight(-9, 11.72, -88, 0xff6a4a, 3.4, 'x', 1.05);
    this.ceilLight(9, 11.72, -88, 0xffb070, 3.4, 'x', 1.05);
    this.ceilLight(0, 11.72, -80, 0xff9a60, 4.0, 'x', 1.1);
    this.floorBand(-16, -15.5, -94, -66, 'hazard');
    this.floorBand(15.5, 16, -94, -66, 'hazard');
    this.floorBand(-16, 16, -67.6, -67.2, 'hazard');
    this.floorBand(-16, -3.4, -93.6, -93.2, 'hazard');
    this.floorBand(3.4, 16, -93.6, -93.2, 'hazard');
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(6.1, 6.45, 56),
      new THREE.MeshBasicMaterial({
        color: 0xc83020,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.045, -80);
    this.group.add(ring);
    this.lightBar(0, 0.042, -80, 12.2, 0.02, 0.12, 0xc83020, 0.42);
    this.lightBar(0, 0.042, -80, 0.12, 0.02, 12.2, 0xc83020, 0.42);
    this.wallSign('ARÈNE — 03', 0, 9.8, -93.58, 0xff5a3a, 6.2, 0, 'TROIS VAGUES // SURVIS');
    this.addGlow(0, 7.4, -80, 0xff4a28, 9, 6, 0.2);
    // Barils explosifs.
    const barrelSpots: [number, number][] = [
      [-12, -72],
      [12, -72],
      [-12, -88],
      [12, -88],
      [0, -90],
      [-6, -76],
      [7, -85],
    ];
    for (const [bx, bz] of barrelSpots) {
      const b = this.solid(bx, 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }
    // Porte d'arène qui se ferme pendant les vagues.
    const gate = this.solid(0, 0, -66, 5.4, 6.5, 0.5, 'steel', true, 'gate');
    gate.mesh.visible = false;
    if (gate.box) gate.box.alive = false;
    this.gate = gate.mesh;
    this.gateBox = gate.box;
    // Barrière invisible de l'autre côté (le passage vers le puits reste fermé pendant les vagues).
    const barrier = this.world.addBox(
      new THREE.Vector3(-3, 0, -93.6),
      new THREE.Vector3(3, 8, -93.0),
      'barrier',
    );
    barrier.alive = false;
    this.barrierWall = barrier;

    // ------------------------------------------------------- PUITS DE DESCENTE
    this.floor(-7, 7, -100, -94, -40, 'steel');
    this.wallX(-7, -100, -94, -40, 40);
    this.wallX(7, -100, -94, -40, 40);
    this.wallZ(-94, -7, -2.5, -40, 40);
    this.wallZ(-94, 2.5, 7, -40, 40);
    // Plateformes en spirale.
    this.solid(-3, -8, -96.5, 6, 0.5, 3.4, 'steel');
    this.solid(3.4, -16, -99, 5.5, 0.5, 3.2, 'steel');
    this.solid(-3.6, -24, -95.5, 5, 0.5, 3, 'steel');
    this.solid(2.8, -32, -98.5, 5.5, 0.5, 3.4, 'steel');
    this.light(new THREE.Vector3(0, -6, -97), 0xff5030, 26, 22);
    this.light(new THREE.Vector3(0, -36, -97), 0xff1a10, 40, 20);
    this.addGlow(0, -6, -97, 0xff5030, 10, 10, 0.3);
    this.addGlow(0, -36, -97, 0xff2a12, 12, 12, 0.36);
    this.lightBar(-6.66, -20, -97, 0.07, 33, 0.18, 0xff5a30, 0.55);
    this.lightBar(6.66, -20, -97, 0.07, 33, 0.18, 0xff5a30, 0.55);
    const pitSteps: [number, number, number, number][] = [
      [-3, -8, -96.5, 6],
      [3.4, -16, -99, 5.5],
      [-3.6, -24, -95.5, 5],
      [2.8, -32, -98.5, 5.5],
    ];
    for (const [sx, sy, sz, sw] of pitSteps) {
      this.lightBar(sx, sy + 0.3, sz + 1.4, sw - 0.6, 0.07, 0.12, 0xff7a3a);
      this.addGlow(sx, sy + 0.6, sz + 1.5, 0xff5a28, 3.2, 1.8, 0.24);
    }
    this.floorBand(-7, -6.6, -100, -94, 'hazard', -40);
    this.floorBand(6.6, 7, -100, -94, 'hazard', -40);
    for (let i = 0; i < 6; i++) this.steamVents.push(new THREE.Vector3(rand(-5, 5), rand(-30, -5), rand(-99, -95)));
    // Sang au fond.
    const blood = new THREE.Mesh(new THREE.CircleGeometry(6.5, 20), new THREE.MeshBasicMaterial({
      color: 0x8a050c,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    }));
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(0, -39.9, -97);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(0, -40, -97), radius: 6.5, heal: 8 });
    this.fx.bloodPool(new THREE.Vector3(0, -40, -97), 12);

    // --------------------------------------------------------- ARÈNE DU BOSS
    const arenaFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(24, 24, 1.2, 28),
      this.mat('concrete'),
    );
    arenaFloor.position.set(0, -40.6, -124);
    this.group.add(arenaFloor);
    // Collider du sol : boîte large.
    this.world.addBox(new THREE.Vector3(-24, -41.2, -148), new THREE.Vector3(24, -39.98, -100), 'world');
    // Litage du sol en cercle (approximation par segments).
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const x = Math.cos(a) * 23.6;
      const z = -124 + Math.sin(a) * 23.6;
      // Laisse béante l’entrée nord (le puits débouche ici).
      if (Math.abs(x) < 6.5 && z > -106) continue;
      const w = 7.2;
      const d = 1.8;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 14, d), this.mat('rust'));
      mesh.position.set(x, -33, z);
      mesh.rotation.y = -a;
      this.group.add(mesh);
      // Collider AABB recouvrant, sans trous.
      const halfX = Math.abs(Math.cos(a)) * (w / 2) + Math.abs(Math.sin(a)) * (d / 2) + 0.6;
      const halfZ = Math.abs(Math.sin(a)) * (w / 2) + Math.abs(Math.cos(a)) * (d / 2) + 0.6;
      this.world.addBox(
        new THREE.Vector3(x - halfX, -40, z - halfZ),
        new THREE.Vector3(x + halfX, -26, z + halfZ),
        'world',
      );
    }
    // Piliers destructibles.
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      const px = Math.cos(a) * 13;
      const pz = -124 + Math.sin(a) * 13;
      const p = this.solid(px, -40, pz, 2, 9, 2, 'concrete', true, 'pillar');
      if (p.box) {
        p.box.hp = 24;
        p.box.maxHp = 24;
        this.destructibles.push({ box: p.box, mesh: p.mesh, kind: 'pillar', hp: 24, maxHp: 24 });
      }
      this.lightBar(px, -31.06, pz, 1.5, 0.12, 1.5, 0xff5a30);
      this.addGlow(px, -32.3, pz, 0xff4a24, 4.2, 4.2, 0.25);
      this.floorBand(px - 1.2, px + 1.2, pz - 1.2, pz + 1.2, 'hazard', -40);
    }
    // Sang au sol, qui bouge.
    const arenaBlood = new THREE.Mesh(
      new THREE.CircleGeometry(22, 26),
      new THREE.MeshBasicMaterial({ color: 0x8c050c, transparent: true, opacity: 0.5, depthWrite: false }),
    );
    arenaBlood.rotation.x = -Math.PI / 2;
    arenaBlood.position.set(0, -39.97, -124);
    this.group.add(arenaBlood);
    this.bloodPlanes.push(arenaBlood);
    this.bloodZones.push({ pos: BOSS_CENTER.clone(), radius: 21, heal: 6 });
    // Cercle rituel lumineux au sol et halo des grandes lumières.
    for (const [r0, r1, col, op] of [[19.6, 20.0, 0xff3a20, 0.5], [12.6, 12.9, 0xff7a30, 0.42], [5.2, 5.45, 0xffc060, 0.45]] as [number, number, number, number][]) {
      const rune = new THREE.Mesh(
        new THREE.RingGeometry(r0, r1, 64),
        new THREE.MeshBasicMaterial({
          color: col,
          transparent: true,
          opacity: op,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        }),
      );
      rune.rotation.x = -Math.PI / 2;
      rune.position.set(0, -39.92, -124);
      this.group.add(rune);
    }
    this.lightBar(0, -39.94, -124, 38, 0.02, 0.22, 0xff3a20, 0.38);
    this.lightBar(0, -39.94, -124, 0.22, 0.02, 38, 0xff3a20, 0.38);
    this.addGlow(0, -30, -124, 0xffd090, 24, 20, 0.22);
    this.addGlow(-16, -35, -114, 0xff3a20, 10, 10, 0.28);
    this.addGlow(16, -35, -134, 0xff3a20, 10, 10, 0.28);
    this.lightBar(0, -37.53, -143, 4.5, 0.08, 0.22, 0xff6030);
    this.light(new THREE.Vector3(0, -26, -124), 0xffdfa0, 120, 50);
    this.light(new THREE.Vector3(-16, -34, -114), 0xff2a20, 50, 24);
    this.light(new THREE.Vector3(16, -34, -134), 0xff2a20, 50, 24);
    this.light(new THREE.Vector3(-14, -33, -136), 0xffb070, 40, 26);
    this.light(new THREE.Vector3(14, -33, -112), 0xffb070, 40, 26);
    this.light(new THREE.Vector3(0, -34, -146), 0xff5030, 45, 28);
    // Trône brisé / autel.
    this.solid(0, -40, -143, 5, 2.4, 3, 'steel');
    this.solid(-2, -40, -144, 0.8, 5, 0.8, 'steel');
    this.solid(2, -40, -144, 0.8, 5, 0.8, 'steel');
    // Porte du boss (se referme pendant le combat).
    const bg = this.solid(0, -40, -100, 6, 9, 0.6, 'steel', true, 'gate');
    bg.mesh.visible = false;
    if (bg.box) bg.box.alive = false;
    this.bossGateMesh = bg.mesh;
    this.bossGateBox = bg.box;

    // ------------------------------------------------------------ CHECKPOINTS
    this.addCheckpoint(new THREE.Vector3(0, 0, -3), Math.PI, 0);
    this.addCheckpoint(new THREE.Vector3(0, 0, -63), Math.PI, 1);
    this.addCheckpoint(new THREE.Vector3(0, -40, -99), Math.PI, 2);
    this.levelDoors.set(0, [
      { id: 'sas', label: MIRROR_DOOR_LABELS.sas, x: 0, z: 2, halfWidth: 2.8 },
      { id: 'arene', label: MIRROR_DOOR_LABELS.arene, x: 0, z: -66, halfWidth: 3.0 },
      { id: 'boss', label: MIRROR_DOOR_LABELS.boss, x: 0, z: -100, halfWidth: 3.6 },
    ]);

    // Détails supplémentaires dans Prelude : tuyaux et caisses près du sas.
    this.decoPipe(2.8, 2.4, 8, 10, 0.1, 'z');
    this.solid(-2.2, 0, 6, 1.1, 1.1, 1.1, 'rust', true, 'crate');
    this.solid(2.4, 0, 11, 0.9, 0.9, 0.9, 'rust', true, 'crate');

    this.buildLevel = 10;
    this.buildVault();
    this.buildLevel = 20;
    this.buildFurnace();
    this.buildLevel = 30;
    this.buildAbyss();
    this.buildLevel = 40;
    this.buildPantheon();
    this.buildLevel = 50;
    this.buildMachineMonde();
    this.buildLevel = 60;
    this.buildCopperGate();
    // Le Coffre (niveau 10), La Fournaise (20), L'Abîme (30), Le Panthéon (40), La Machine-Monde (50) : sas puis porte scellée.
    this.levelDoors.set(10, [
      { id: 'sas', label: MIRROR_DOOR_LABELS.sas, x: 80, z: 0, halfWidth: 2.8 },
      { id: 'scellee', label: MIRROR_DOOR_LABELS.scellee, x: 80, z: -26, halfWidth: 3.4 },
    ]);
    this.levelDoors.set(20, [
      { id: 'sas', label: MIRROR_DOOR_LABELS.sas, x: 160, z: 0, halfWidth: 2.8 },
      { id: 'scellee', label: MIRROR_DOOR_LABELS.scellee, x: 160, z: -30, halfWidth: 3.4 },
    ]);
    this.levelDoors.set(30, [
      { id: 'sas', label: MIRROR_DOOR_LABELS.sas, x: HANDCRAFTED_X[3]!, z: 0, halfWidth: 2.8 },
      { id: 'scellee', label: MIRROR_DOOR_LABELS.scellee, x: HANDCRAFTED_X[3]!, z: -30, halfWidth: 3.4 },
    ]);
    this.levelDoors.set(40, [
      { id: 'sas', label: MIRROR_DOOR_LABELS.sas, x: HANDCRAFTED_X[4]!, z: 0, halfWidth: 2.8 },
      { id: 'scellee', label: MIRROR_DOOR_LABELS.scellee, x: HANDCRAFTED_X[4]!, z: -30, halfWidth: 3.4 },
    ]);
    this.levelDoors.set(50, [
      { id: 'sas', label: MIRROR_DOOR_LABELS.sas, x: HANDCRAFTED_X[5]!, z: 0, halfWidth: 2.8 },
      { id: 'scellee', label: MIRROR_DOOR_LABELS.scellee, x: HANDCRAFTED_X[5]!, z: -30, halfWidth: 3.4 },
    ]);
    this.levelDoors.set(60, [
      { id: 'sas', label: MIRROR_DOOR_LABELS.sas, x: HANDCRAFTED_X[6]!, z: 0, halfWidth: 2.8 },
      { id: 'scellee', label: MIRROR_DOOR_LABELS.scellee, x: HANDCRAFTED_X[6]!, z: -30, halfWidth: 3.4 },
    ]);
    for (const info of LEVELS) {
      if (info.index % LEVELS_PER_CHAPTER === 0) continue;
      this.buildLevel = info.index;
      this.buildProceduralZone(info);
    }
    // v1.23 : lots instanciés (rouages, buses de vapeur) construits une fois tout le monde bâti.
    this.finalizeInstancing();
    // v1.26 : fusion du décor statique par matériau (appels de dessin divisés par ~3).
    this.mergeStaticGeometry();
    this.buildLevel = 0;
  }

  /**
   * v1.26 : fusionne le décor statique en un seul maillage par matériau (et par niveau, ou par racine de
   * décor lourd). Les pièces animées ou pilotées au runtime (portes, énigmes, crânes, dangers, tourelles,
   * checkpoints, socles, sang, tapis, objets en rotation) sont protégées et restent séparées.
   * Les pièces de surface (murs, sols, caisses, poutres) vont dans `solidMeshes` pour suivre la qualité.
   */
  private mergeStaticGeometry(): void {
    this.group.updateMatrixWorld(true);
    const protectedSet = new Set<THREE.Object3D>();
    const markTree = (o: THREE.Object3D | null | undefined): void => {
      if (o) o.traverse((c) => protectedSet.add(c));
    };
    const mark = (o: THREE.Object3D | null | undefined): void => {
      if (o) protectedSet.add(o);
    };
    for (const c of this.collectibles) {
      // v1.57 : le crâne d'or est un groupe (barreaux, socle, halo) : markTree pour que ses enfants
      // suivent la rotation du groupe au lieu de rester figés à leur matrice monde de la fusion.
      markTree(c.mesh);
      const ch = c.challenge;
      if (ch) {
        if (ch.crate) markTree(ch.crate.mesh);
        markTree(ch.cage);
        for (const s of ch.seals) markTree(s.mesh);
      }
    }
    for (const d of this.destructibles) markTree(d.mesh);
    for (const d of this.roomDoors.values()) markTree(d.mesh);
    for (const pz of this.puzzles.values()) {
      markTree(pz.gate);
      markTree(pz.exit);
      for (const sw of pz.switches) markTree(sw.mesh);
    }
    mark(this.gate);
    mark(this.bossGateMesh);
    // v1.57 : l'objet de lore est un groupe (socle, crâne, yeux) : markTree pour que ses enfants
    // suivent l'oscillation et la rotation du groupe.
    markTree(this.secretObject);
    if (this.pickup) markTree(this.pickup.mesh);
    for (const cp of this.checkpoints) {
      mark(cp.mesh);
      mark(cp.ring);
    }
    for (const p of this.bloodPlanes) mark(p);
    for (const b of this.conveyorBelts) mark(b);
    for (const hz of this.hazards) {
      markTree(hz.core);
      mark(hz.ring);
      if (hz.spin) markTree(hz.spin);
    }
    for (const sp of this.spinners) markTree(sp.obj);
    // Matériaux fusionnables : surfaces (kind) et décors unis (decoMat). Les autres restent tels quels.
    const matKind = new Map<THREE.Material, SurfaceKind>();
    for (const k of Object.keys(this.surfaceBaseKinds()) as SurfaceKind[]) matKind.set(this.surfaceMat(k), k);
    const heavyRoots = new Set<THREE.Object3D>(this.heavyDeco);
    // Racine lourde (ou group) la plus proche du maillage.
    const rootOf = (o: THREE.Object3D): THREE.Object3D => {
      let p: THREE.Object3D | null = o.parent;
      while (p && p !== this.group) {
        if (heavyRoots.has(p)) return p;
        p = p.parent;
      }
      return this.group;
    };
    const buckets = new Map<string, { root: THREE.Object3D; mat: THREE.Material; kind: SurfaceKind | null; cast: boolean; lvl: number; meshes: THREE.Mesh[] }>();
    this.group.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || (o as THREE.InstancedMesh).isInstancedMesh) return;
      if (protectedSet.has(o) || !o.visible) return;
      const mat = o.material as THREE.Material;
      const kind = matKind.get(mat) ?? null;
      const deco = (mat.userData as { deco?: boolean }).deco === true;
      const lbTag = (o.userData as { lightBar?: string }).lightBar;
      if (kind === null && !deco && lbTag === undefined) return;
      const root = rootOf(o);
      const heavy = root !== this.group;
      const lvl = heavy ? Number(root.userData.lvl ?? 0) : Number((o.userData as { lvl?: number }).lvl ?? -1);
      const cast = heavy ? (o.userData as { noShadow?: boolean }).noShadow !== true : kind !== null && (o.userData as { solidCast?: boolean }).solidCast === true;
      // v1.35 : barres lumineuses (matériau propre à chaque barre) → un lot par niveau, teinte et opacité.
      const key = lbTag !== undefined && kind === null && !deco && !heavy ? `lb|${lvl}|${lbTag}` : `${root.uuid}|${lvl}|${mat.uuid}|${cast ? 1 : 0}|${kind ?? 'd'}`;
      let b = buckets.get(key);
      if (!b) {
        b = { root, mat, kind, cast, lvl, meshes: [] };
        buckets.set(key, b);
      }
      b.meshes.push(o);
    });
    const inv = new THREE.Matrix4();
    const hi = this.quality === 'high';
    for (const b of buckets.values()) {
      if (b.meshes.length < 2) continue;
      inv.copy(b.root.matrixWorld).invert();
      const parts: { geo: THREE.BufferGeometry; matrix?: THREE.Matrix4 }[] = [];
      for (const m of b.meshes) {
        const rel = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld);
        parts.push({ geo: m.geometry, matrix: rel });
      }
      const merged = this.mergeParts(parts);
      if (!merged) continue;
      for (const m of b.meshes) m.removeFromParent();
      const mm = new THREE.Mesh(merged, b.mat);
      mm.frustumCulled = true;
      if (b.kind !== null) {
        // Surface : suit la qualité comme les autres solides.
        mm.userData.lvl = b.lvl;
        mm.receiveShadow = hi;
        mm.castShadow = hi && b.cast;
        this.solidMeshes.push({ mesh: mm, kind: b.kind, cast: b.cast });
      } else {
        // Décor : même règle d'ombre que trackHeavy (la racine lourde pilote ses enfants dans setQuality).
        if (b.root === this.group) {
          mm.receiveShadow = false;
          mm.castShadow = false;
        } else {
          if (!b.cast) mm.userData.noShadow = true;
          mm.receiveShadow = hi;
          mm.castShadow = hi && b.cast;
        }
      }
      b.root.add(mm);
    }
    // v1.56 : matrices figées du décor statique. Le niveau entier (70 salles, ~16 000 objets) était
    // recomposé à chaque image (scene.updateMatrixWorld force=true) alors que seuls les objets animés
    // bougent. Les objets animés (listes swings/bobs/spinners + objets protégés et leurs parents)
    // gardent leur mise à jour ; tout le reste est figé une fois pour toutes.
    this.group.updateMatrixWorld(true);
    const moving = new Set<THREE.Object3D>();
    const addTree = (o: THREE.Object3D | null | undefined): void => {
      if (o) o.traverse((c) => moving.add(c));
    };
    for (const sp of this.spinners) addTree(sp.obj);
    for (const sw of this.swings) addTree(sw.obj);
    for (const b of this.bobs) addTree(b.obj);
    for (const o of protectedSet) addTree(o);
    const keep = new Set<THREE.Object3D>();
    const keepUp = (o: THREE.Object3D): void => {
      let p: THREE.Object3D | null = o;
      while (p && p !== this.group) {
        keep.add(p);
        p = p.parent;
      }
    };
    for (const o of moving) keepUp(o);
    for (const o of protectedSet) keepUp(o);
    this.group.traverse((o) => {
      if (keep.has(o) || moving.has(o)) return;
      o.matrixAutoUpdate = false;
      o.matrixWorldAutoUpdate = false;
    });
    this.group.matrixAutoUpdate = false;
    this.group.matrixWorldAutoUpdate = true;
    // La racine de scène ne bouge jamais : sans cela, updateMatrixWorld force=true chaque image.
    this.scene.matrixAutoUpdate = false;
  }

  /** Liste des kinds de surface connus (pour la fusion statique). */
  private surfaceBaseKinds(): Record<SurfaceKind, true> {
    return { rust: true, concrete: true, steel: true, grate: true, blood: true, hazard: true, ember: true, tile: true, abyss: true, brass: true, marble: true };
  }

  // ------------------------------------------------- NIVEAUX PROCÉDURAUX (36)
  // Sas, salle à trois sceaux, chambre de portail. Aucune lumière dynamique
  // permanente : deux PointLight par zone, activées seulement pour le niveau choisi.
  private buildProceduralZone(info: LevelInfo): void {
    const ch = info.chapter;
    const p = proceduralParams(info.index);
    const { x, w, len: l, h, colors } = p;
    const rng = mulberry32(p.seed + 31337);
    const layout = roomLayoutFor(info.index);
    const blocks = layoutBlocks(info.index);
    const theme =
      ch === 0
        ? {
            wall: 'rust' as SurfaceKind,
            hall: 'concrete' as SurfaceKind,
            chamber: 'steel' as SurfaceKind,
            panel: 0xff5a3a,
            panel2: 0xffb070,
            portal: 0xff6a3a,
            sign: 0xff8a5a,
          }
        : ch === 1
          ? {
              wall: 'tile' as SurfaceKind,
              hall: 'concrete' as SurfaceKind,
              chamber: 'tile' as SurfaceKind,
              panel: 0x5ac8ff,
              panel2: 0xffc040,
              portal: 0x60d0ff,
              sign: 0x6ac8ff,
            }
          : ch === 2
            ? {
                wall: 'ember' as SurfaceKind,
                hall: 'ember' as SurfaceKind,
                chamber: 'concrete' as SurfaceKind,
                panel: 0xff7030,
                panel2: 0xffd040,
                portal: 0xffd040,
                sign: 0xff8a50,
              }
            : ch === 3
              ? {
                  wall: 'abyss' as SurfaceKind,
                  hall: 'abyss' as SurfaceKind,
                  chamber: 'tile' as SurfaceKind,
                  panel: 0xb46cff,
                  panel2: 0x45f0d0,
                  portal: 0xc878ff,
                  sign: 0xcf9bff,
                }
              : ch === PANTHEON_CHAPTER
                ? {
                    // Panthéon (chapitre 5) : marbre blanc, or et rose, vitraux au-dessus de la nef.
                    wall: 'tile' as SurfaceKind,
                    hall: 'concrete' as SurfaceKind,
                    chamber: 'tile' as SurfaceKind,
                    panel: 0xffd870,
                    panel2: 0xfff2d8,
                    portal: 0xffe08a,
                    sign: 0xffe6a8,
                  }
                : ch === COPPER_CHAPTER
                  ? {
                      // Porte de Cuivre (chapitre 7) : cuivre chaud, vert-de-gris et portiques de passage.
                      wall: 'steel' as SurfaceKind,
                      hall: 'concrete' as SurfaceKind,
                      chamber: 'steel' as SurfaceKind,
                      panel: 0xffb050,
                      panel2: 0x7dffc8,
                      portal: 0xffd08a,
                      sign: 0xffd0a0,
                    }
                  : {
                    // Machine-Monde (chapitre 6) : acier, cuivre et turquoise, rouages et chaudières.
                    wall: 'steel' as SurfaceKind,
                    hall: 'concrete' as SurfaceKind,
                    chamber: 'steel' as SurfaceKind,
                    panel: 0xffa050,
                    panel2: 0x5af0e0,
                    portal: 0x6affd8,
                    sign: 0xffc080,
                  };

    // Sas d'entrée.
    this.floor(x - 4, x + 4, 0, 14, 0, 'steel');
    this.ceiling(x - 4, x + 4, 0, 14, 4.6);
    this.wallX(x - 4, 0, 14, 0, 4.6, 'steel');
    this.wallX(x + 4, 0, 14, 0, 4.6, 'steel');
    this.wallZ(14, x - 4, x + 4, 0, 4.6, 'steel');
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6, theme.wall);
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6, theme.wall);
    this.ceilLight(x, 4.5, 10, theme.panel2, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 4, theme.panel, 1.8, 'x', 0.95);
    this.ribsAtX(x - 3.85, 2.6, 14, 0, 4.35, 2.8, 'steel');
    this.ribsAtX(x + 3.85, 2.6, 14, 0, 4.35, 2.8, 'steel');
    this.floorBand(x - 4, x + 4, 2.0, 2.45, 'hazard');
    this.lightBar(x - 3.5, 0.036, 7, 0.07, 0.02, 10, theme.panel, 0.35);
    this.lightBar(x + 3.5, 0.036, 7, 0.07, 0.02, 10, theme.panel, 0.35);
    this.wallSign(
      info.name,
      x + 3.66,
      3.05,
      7.5,
      theme.sign,
      3.0,
      -Math.PI / 2,
      `${info.code} // ${CHAPTERS[ch]?.name ?? ''}`,
    );
    this.addGlow(x, 2.6, 2.2, theme.panel, 3.4, 3.4, 0.22);

    // Salle principale.
    this.floor(x - w, x + w, -l, 0, 0, theme.hall);
    this.oculusCeiling(x - w, x + w, -l, 0, h, theme.panel2, 'concrete');
    this.wallX(x - w, -l, 0, 0, h, theme.wall);
    this.wallX(x + w, -l, 0, 0, h, theme.wall);
    this.wallZ(0, x - w, x - 2.5, 0, h, theme.wall);
    this.wallZ(0, x + 2.5, x + w, 0, h, theme.wall);
    this.wallZ(-l, x - w, x - 3, 0, h, theme.wall);
    this.wallZ(-l, x + 3, x + w, 0, h, theme.wall);
    for (let z = -4; z >= -l + 2; z -= 5) this.roofBeam(x, h - 0.45, z, w * 2 - 0.4, 'steel');
    this.ribsAtX(x - w + 0.48, -l, 0, 0, h - 0.3, 4.4, 'steel');
    this.ribsAtX(x + w - 0.48, -l, 0, 0, h - 0.3, 4.4, 'steel');
    this.ceilLight(x, h - 0.28, -l * 0.25, theme.panel2, 3.4, 'x', 1.05);
    this.ceilLight(x, h - 0.28, -l * 0.72, theme.panel, 3.2, 'x', 1);
    this.ceilLight(x - w * 0.45, h - 0.28, -l * 0.5, theme.panel, 2.4, 'z', 0.85);
    this.floorBand(x - w, x - w + 0.5, -l, 0, 'hazard');
    this.floorBand(x + w - 0.5, x + w, -l, 0, 'hazard');
    this.floorBand(x - w, x + w, -l, -l + 0.45, 'hazard');
    this.floorBand(x - w, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + w, -0.45, 0, 'hazard');
    this.lightBar(x - w + 0.55, 0.036, -l / 2, 0.07, 0.02, l - 1, theme.panel, 0.4);
    this.lightBar(x + w - 0.55, 0.036, -l / 2, 0.07, 0.02, l - 1, theme.panel, 0.4);
    this.lightBar(x, 0.045, -l / 2, 0.08, 0.02, l - 3, theme.panel2, 0.3);
    this.wallSign(
      info.name,
      x,
      h - 2.1,
      -l + 0.38,
      theme.sign,
      5.6,
      0,
      ch === 3 ? `NIVEAU ${info.code} // ORDRE CACHÉ` : `NIVEAU ${info.code} // TROIS SCEAUX`,
    );
    this.addGlow(x, h - 4, -l / 2, theme.panel, 9, 6, 0.18);
    // Habillage v1.16 : arches, colonnes, câbles, bannières, débris et puits de lumière.
    this.dressHall(x, w, -l, 0, h, ch, { avoidZ: [-l * 0.48, -l * 0.8], seed: info.index + 1 });
    // v1.26 — Boss de salle : la salle intermédiaire (z de -l*0.34 à 0) est fermée par une herse tant que
    // le gardien du niveau (ROOM_BOSSES, un par chapitre 2 à 7) n'est pas vaincu. La herse monte au plafond.
    if (roomBossForLevel(info.index)) {
      const zDoor = -l * 0.34;
      const gate = this.solid(x, 0, zDoor, w * 2 - 0.8, h - 0.9, 0.5, 'steel', true, 'room-gate');
      gate.mesh.visible = false;
      if (gate.box) gate.box.alive = false;
      this.roomDoors.set(info.index, {
        mesh: gate.mesh,
        box: gate.box,
        closedY: gate.mesh.position.y,
        openY: gate.mesh.position.y + (h - 0.9) * 0.5 + 0.8,
        closed: false,
      });
      // v1.87 — passe visuelle : seuil de gardien — deux bandes lumineuses au sol à l'aplomb de la herse, deux montants lumineux
      // sur les parois et un halo au-dessus de la herse, teintés selon l'ambiance. Décor non solide, aucune lampe dynamique en
      // plus, aucun chiffre de gameplay touché.
      const ambB = ambienceIndexForLevel(info.index);
      const colB =
        ambB === 0 ? 0xff9a70 : ambB === 1 ? 0x9ad8ff : ambB === 2 ? 0xffb060 : ambB === 3 ? 0xc8a0ff : ambB === 4 ? 0xffe6a8 : ambB === 5 ? 0x8af0e4 : ambB === 6 ? 0xffc080 : ambB === 8 ? 0xffb070 : ambB === 9 ? 0xffc890 : ambB === 10 ? 0xa8e8e0 : 0xbfe0ff;
      this.lightBar(x, 0.07, zDoor + 0.45, w * 2 - 1.8, 0.05, 0.12, colB, 0.5);
      this.lightBar(x, 0.07, zDoor - 0.45, w * 2 - 1.8, 0.05, 0.12, colB, 0.32);
      for (const side of [-1, 1]) {
        this.lightBar(x + side * (w - 0.25), 1.1, zDoor, 0.12, 1.6, 0.14, colB, 0.45);
      }
      this.addGlow(x, 2.6, zDoor, colB, 5.0, 2.4, 0.14);
      // v1.94 — PASSE D'ARÈNE : un seul ajout de décor, commun aux 43 arènes de gardien de salle — LE SCEAU D'ARÈNE, un carré doré
      // 0xffd27a de 7,0 m de côté tracé au sol par quatre barres lumineuses fines (0,10 m de large, à 7 cm du sol) et quatre éclats
      // d'angle, centré sur le point d'apparition du gardien (x ; zDoor + 5,0). Décor non solide, aucune lampe dynamique en plus,
      // aucun décor retiré, aucun chiffre de gameplay touché.
      const sealZ = zDoor + 5.0;
      const sealS = 3.5;
      this.lightBar(x, 0.07, sealZ - sealS, sealS * 2 + 0.1, 0.05, 0.1, 0xffd27a, 0.42);
      this.lightBar(x, 0.07, sealZ + sealS, sealS * 2 + 0.1, 0.05, 0.1, 0xffd27a, 0.42);
      this.lightBar(x - sealS, 0.07, sealZ, 0.1, 0.05, sealS * 2 + 0.1, 0xffd27a, 0.42);
      this.lightBar(x + sealS, 0.07, sealZ, 0.1, 0.05, sealS * 2 + 0.1, 0xffd27a, 0.42);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          this.lightBar(x + sx * (sealS - 0.6), 0.07, sealZ + sz * (sealS - 0.6), 0.9, 0.05, 0.1, 0xffd27a, 0.42);
        }
      }
      // v1.95 — PASSE VISUELLE : LES ARÈNES RESPIRENT — deux braseros allumés aux deux angles du carré de 7,0 m, en diagonale :
      // (x − 3,5 ; sealZ − 3,5) et (x + 3,5 ; sealZ + 3,5). Rien d'autre : piédestal et cuve de fer (décor non solide, decoMat),
      // braise, deux flammes en cônes additifs qui vacillent (pulsers, même animation que les braises et néons existants) et un
      // halo additif (addGlow). Aucune lampe dynamique en plus : les 8 lampes restent 8 ; aucun décor existant retiré.
      for (const [bx, bz] of [[x - sealS, sealZ - sealS], [x + sealS, sealZ + sealS]] as [number, number][]) {
        const iron = this.decoMat(0x2e2620);
        const g = new THREE.Group();
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.46), iron);
        base.position.set(bx, 0.05, bz);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.9, 0.22), iron);
        post.position.set(bx, 0.45, bz);
        const bowl = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.28, 0.72), iron);
        bowl.position.set(bx, 1.04, bz);
        g.add(base, post, bowl);
        this.group.add(g);
        this.trackHeavy(g);
        // Braise au fond de la cuve.
        this.lightBar(bx, 1.2, bz, 0.5, 0.06, 0.5, 0xff8a3a, 0.9);
        // Deux flammes : cône extérieur ambre, cône intérieur pâle, matériaux additifs qui vacillent (pulsers).
        const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa050, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
        const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
        const outer = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.78, 6), flameMat);
        outer.position.set(bx, 1.6, bz);
        const inner = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.46, 6), coreMat);
        inner.position.set(bx, 1.5, bz);
        outer.userData.noShadow = true;
        inner.userData.noShadow = true;
        outer.userData.lvl = this.buildLevel;
        inner.userData.lvl = this.buildLevel;
        this.group.add(outer, inner);
        this.pulsers.push({ mat: flameMat, base: 0.82, amp: 0.2, speed: 5.6, phase: bx * 0.7 + bz * 0.5, flicker: 0.5 });
        this.pulsers.push({ mat: coreMat, base: 0.9, amp: 0.14, speed: 6.4, phase: bx * 0.9 + bz * 0.4 + 1.3, flicker: 0.35 });
        this.addGlow(bx, 1.75, bz, 0xffa050, 2.2, 2.0, 0.2);
      }
    }

    // L'Abîme : deux monolithes de basalte à liserés lumineux de chaque côté.
    if (ch === 3) {
      const mh = Math.min(h - 1, 6.8);
      for (const side of [-1, 1]) {
        const mx = x + side * (w - 3.4);
        const mz = -l * 0.66;
        this.solid(mx, 0, mz, 1.3, mh, 1.3, 'abyss');
        this.solid(mx, mh, mz, 1.6, 0.3, 1.6, 'steel', false);
        this.lightBar(mx, mh + 0.34, mz, 1.0, 0.07, 1.0, theme.panel2);
        this.addGlow(mx, mh * 0.7, mz, theme.panel, 4.0, 4.0, 0.22);
        this.floorBand(mx - 1.0, mx + 1.0, mz - 1.0, mz + 1.0, 'hazard');
      }
    }
    // Le Panthéon : deux colonnes d'ivoire à chapiteau d'or de chaque côté de la nef.
    if (ch === PANTHEON_CHAPTER) {
      const mh = Math.min(h - 1, 7.2);
      for (const side of [-1, 1]) {
        const mx = x + side * (w - 3.4);
        const mz = -l * 0.66;
        this.solid(mx, 0, mz, 1.4, mh, 1.4, 'tile');
        this.solid(mx, 0, mz, 1.8, 0.35, 1.8, 'tile', false);
        this.solid(mx, mh - 0.3, mz, 1.8, 0.35, 1.8, 'tile', false);
        this.lightBar(mx, mh + 0.1, mz, 1.2, 0.08, 1.2, 0xffe08a);
        this.addGlow(mx, mh * 0.62, mz, theme.panel, 4.2, 4.6, 0.24);
        this.floorBand(mx - 1.05, mx + 1.05, mz - 1.05, mz + 1.05, 'hazard');
      }
    }

    // La Machine-Monde : deux grands rouages muraux qui tournent, deux chaudières de cuivre
    // près du mur du fond et un éclairage local turquoise qui révèle la mécanique.
    if (ch === MACHINE_CHAPTER) {
      const gy = Math.min(h - 3.2, 4.8);
      for (const side of [-1, 1]) {
        this.gearWheel(x + side * (w - 0.55), gy, -l * 0.3, Math.min(2.1, h * 0.24), 0xe8a050, 'x', side * 1.1);
        this.addGlow(x + side * (w - 1.0), gy, -l * 0.3, 0xffa050, 4.6, 4.6, 0.22);
        this.gearWheel(x + side * (w - 0.55), gy - 1.8, -l * 0.55, 1.15, 0x5ad8cc, 'x', -side * 1.6);
        this.engineTank(x + side * (w - 0.95), -l + 0.98, 0xb86a30, 0x5af0e0);
      }
      this.decoPipe(x - w + 0.7, h - 0.9, -l * 0.5, l - 3, 0.16, 'z');
      this.decoPipe(x + w - 0.7, h - 0.9, -l * 0.5, l - 3, 0.16, 'z');
      this.lightBar(x, 0.05, -l * 0.5, w * 1.4, 0.02, 0.1, 0x5af0e0, 0.45);
      // v1.20 : buses de vapeur près des chaudières et deux lampes à arc (turquoise devant, cuivre au fond).
      this.steamStack(info.index, x - w + 2.4, 0, -l + 2.5, 0xb86a30, 0x5af0e0);
      this.steamStack(info.index, x + w - 2.4, 0, -l + 2.5, 0xb86a30, 0x5af0e0);
      this.pulseLamp(info.index, x, Math.min(h - 1.6, 6.2), -l * 0.36, 0x5af0e0, 44, 26, 1.6);
      this.pulseLamp(info.index, x, Math.min(h - 2.2, 5.4), -l * 0.76, 0xffa050, 36, 22, 1.1);
    }

    // La Porte de Cuivre (chapitre 7, v1.24) : deux herses-rouages murales, des portiques de cuivre sur
    // le passage, deux chaudières de cuivre à vert-de-gris et un éclairage local cuivre + vert-de-gris.
    // Rouages et buses passent par les lots instanciés, les chaudières par trackHeavy : budget v1.23 conservé.
    if (ch === COPPER_CHAPTER) {
      const gy = Math.min(h - 3.2, 4.8);
      for (const side of [-1, 1]) {
        this.gearWheel(x + side * (w - 0.55), gy, -l * 0.26, Math.min(1.9, h * 0.22), 0xe8a050, 'x', side * 0.95);
        this.addGlow(x + side * (w - 1.0), gy, -l * 0.26, 0xffb050, 4.4, 4.4, 0.22);
        this.gearWheel(x + side * (w - 0.55), gy - 1.7, -l * 0.6, 1.05, 0x7dffc8, 'x', -side * 1.4);
        this.engineTank(x + side * (w - 0.95), -l + 0.98, 0xb87038, 0x7dffc8);
      }
      this.decoPipe(x - w + 0.7, h - 0.9, -l * 0.5, l - 3, 0.16, 'z');
      this.decoPipe(x + w - 0.7, h - 0.9, -l * 0.5, l - 3, 0.16, 'z');
      this.lightBar(x, 0.05, -l * 0.5, w * 1.4, 0.02, 0.1, 0xffb050, 0.45);
      // Portiques de cuivre : deux montants de chaque côté du passage, liseré vert-de-gris et halo de linteau.
      const pxOff = Math.min(4.2, w * 0.42);
      for (const fz of [0.17, 0.84]) {
        for (const side of [-1, 1]) {
          if (inLayoutBlocks(blocks, x + side * pxOff, -l * fz, 0.7)) continue;
          this.solid(x + side * pxOff, 0, -l * fz, 0.55, Math.min(h - 1.2, 5.2), 0.55, 'steel', false);
          this.lightBar(x + side * pxOff, Math.min(h - 1.1, 5.3), -l * fz, 0.1, 0.12, 0.6, 0x7dffc8, 0.7);
        }
        this.addGlow(x, Math.min(h - 1.6, 5.0), -l * fz, 0xffb050, 6.2, 1.6, 0.16);
      }
      // v1.26 — Porte de Cuivre enrichie : structures de cuivre en couches, câbles, chaînes et poussière
      // dorée en suspension. Trois lectures de salle selon le niveau (index % 3) ; tous les volumes
      // passent par solid()/cable() et sont fusionnés par matériau au build (mergeStaticGeometry), les
      // câbles sont du décor lourd (masqués en qualité BAS).
      const look = info.index % 3;
      for (const side of [-1, 1]) {
        const bx = side * (w - 0.55);
        for (let i = 0; i < 3; i++) {
          const cz = -l * (0.1 + i * 0.3 + (look === 1 ? 0.05 : 0));
          if (inLayoutBlocks(blocks, x + bx, cz, 0.9)) continue;
          const cw = look === 2 ? 0.9 : 0.55;
          const chh = Math.min(h - 1.4, 1.4 + i * 0.9);
          this.solid(x + bx, 0, cz, cw, chh, 2.6, 'brass', false);
          this.lightBar(x + bx - side * (cw * 0.5 + 0.04), chh - 0.16, cz, 0.06, 0.08, 2.2, look === 1 ? 0x7dffc8 : 0xffb050, 0.5);
        }
        for (let k = 0; k < (look === 1 ? 2 : 3); k++) {
          const kz = -l * (0.22 + k * 0.26);
          const kx = x + side * w * (0.3 + 0.12 * (k % 2));
          if (inLayoutBlocks(blocks, kx, kz, 0.8)) continue;
          const links = 4 + ((k + (side > 0 ? 1 : 0)) % 3);
          for (let s = 0; s < links; s++) this.solid(kx, h - 0.6 - (s + 1) * 0.42, kz, 0.16, 0.34, 0.16, 'brass', false);
          this.addGlow(kx, h - 0.9, kz, 0xffd9a0, 1.4, 1.4, 0.12);
        }
      }
      for (let c = 0; c < 3; c++) {
        const cz = -l * (look === 0 ? 0.2 + c * 0.28 : 0.16 + c * 0.3);
        const cz2 = cz - 2.2 - c * 0.8;
        const cy = h - 1.2 - (c % 2) * 0.35;
        this.cable(new THREE.Vector3(x - w + 0.4, cy, cz), new THREE.Vector3(x + w - 0.4, cy, cz2), 0.9 + c * 0.25, 0.055, 0xb87038);
        if (look !== 2) {
          this.cable(new THREE.Vector3(x - w + 0.4, cy - 0.15, cz2 + 1.0), new THREE.Vector3(x + w - 0.4, cy - 0.15, cz + 1.0), 0.7, 0.04, 0x7dffc8);
        }
      }
      for (let d = 0; d < 6; d++) {
        const dx = x + (rng() * 2 - 1) * (w - 2.2);
        const dz = -l * (0.18 + rng() * 0.66);
        this.addGlow(dx, 2.6 + rng() * (h - 4.2), dz, 0xffcf90, 0.55 + rng() * 0.5, 0.55 + rng() * 0.5, 0.1);
      }
      this.steamStack(info.index, x - w + 2.4, 0, -l + 2.5, 0xb87038, 0x7dffc8);
      this.steamStack(info.index, x + w - 2.4, 0, -l + 2.5, 0xb87038, 0xffb050);
      this.pulseLamp(info.index, x, Math.min(h - 1.6, 6.2), -l * 0.36, 0xffb050, 44, 26, 1.3);
      this.pulseLamp(info.index, x, Math.min(h - 2.2, 5.4), -l * 0.74, 0x7dffc8, 38, 24, 1.7);
    }

    // v1.28 — PASSE DE DESIGN, LE PRÉLUDE (chapitre 1) : la bouche de l'enfer. Côtes de pierre
    // rougeoyantes le long des deux parois (arcs de segments qui se resserrent vers le plafond),
    // braseros de fer à la flamme orange, mâchoire de la gueule au-dessus du fond (crocs et liseré
    // de braise), fentes de lave au sol qui rampent vers la herse. Aucune collision ajoutée ; la
    // gueule et les côtes passent par trackHeavy (masquées en qualité BAS), le reste est fusionné
    // par matériau au build (mergeStaticGeometry).
    if (ch === 0) {
      const zDoor = -l * 0.34;
      for (const side of [-1, 1]) {
        // Côtes : quatre arcs par paroi, cinq segments chacun, de plus en plus inclinés vers le centre.
        for (let i = 0; i < 4; i++) {
          const rz = -l * (0.13 + i * 0.2);
          if (Math.abs(rz - zDoor) < 2.4) continue;
          if (inLayoutBlocks(blocks, x + side * (w - 0.7), rz, 0.9)) continue;
          const rib = new THREE.Group();
          for (let s = 0; s < 5; s++) {
            const ry = 0.6 + s * 1.05;
            const inset = 0.55 + s * 0.34;
            // v1.30 — pierre plus claire et plus large : les côtes se lisent sous la lumière rouge.
            const seg = new THREE.Mesh(new THREE.BoxGeometry(0.58 - s * 0.04, 1.0, 0.62), this.decoMat(s % 2 === 0 ? 0x9a5a44 : 0xae6c50));
            seg.position.set(x + side * (w - inset), ry, rz);
            rib.add(seg);
          }
          this.group.add(rib);
          this.trackHeavy(rib);
          this.lightBar(x + side * (w - 0.66), 1.2, rz, 0.08, 0.1, 0.95, 0xff8a4a, 0.85);
          this.addGlow(x + side * (w - 0.5), 1.5, rz, 0xff6a3a, 2.0, 2.2, 0.22);
        }
        // Braseros de fer : cuve, pied et flammes sur les deux parois.
        for (let k = 0; k < 2; k++) {
          const bz = -l * (0.28 + k * 0.34 + (side > 0 ? 0.05 : 0));
          if (Math.abs(bz - zDoor) < 2.2 || inLayoutBlocks(blocks, x + side * (w - 1.0), bz, 0.9)) continue;
          this.solid(x + side * (w - 1.0), 0, bz, 0.3, 1.0, 0.3, 'steel', false);
          this.solid(x + side * (w - 1.0), 1.0, bz, 0.86, 0.34, 0.86, 'steel', false);
          this.lightBar(x + side * (w - 1.0), 1.2, bz, 0.6, 0.1, 0.6, 0xff8a3a, 0.9);
          this.addGlow(x + side * (w - 1.0), 1.7, bz, 0xffa050, 2.6, 2.2, 0.22);
        }
      }
      // Fentes de lave au sol : deux liserés qui serpentent jusqu'à la herse.
      for (let s = 0; s < 6; s++) {
        const cz = -l * (0.06 + s * 0.11);
        if (Math.abs(cz - zDoor) < 1.6 || inLayoutBlocks(blocks, x, cz, 1.0)) continue;
        const wob = Math.sin(s * 1.3 + info.index) * Math.min(1.3, w * 0.1);
        this.lightBar(x + wob - 0.2, 0.04, cz, 0.06, 0.02, l * 0.085, 0xff5a3a, 0.5);
        this.lightBar(x + wob + 0.2, 0.04, cz, 0.06, 0.02, l * 0.085, 0xffb070, 0.4);
        if (s % 2 === 0) this.addGlow(x + wob, 0.35, cz, 0xff6a3a, 1.6, 1.0, 0.14);
      }
      // La gueule au fond : mâchoire supérieure de pierre, crocs et liseré de braise au-dessus du passage.
      const jawY = Math.min(4.6, Math.max(2.8, h - 2.6));
      const jawZ = -l + 0.5;
      const maw = new THREE.Group();
      const palate = new THREE.Mesh(new THREE.BoxGeometry(Math.min(7.2, w * 1.6), 1.25, 1.3), this.decoMat(0x6a3c2c));
      palate.position.set(x, jawY + 0.9, jawZ);
      maw.add(palate);
      for (let i = -3; i <= 3; i++) {
        const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.2 - Math.abs(i) * 0.1, 6), this.decoMat(0xf0e4c8));
        tooth.rotation.x = Math.PI;
        tooth.position.set(x + i * 0.82, jawY + 0.06, jawZ + 0.52);
        maw.add(tooth);
      }
      this.group.add(maw);
      this.trackHeavy(maw);
      this.lightBar(x, jawY + 0.34, jawZ + 0.56, Math.min(6.0, w * 1.35), 0.1, 0.08, 0xffa050, 1.0);
      this.addGlow(x, jawY + 0.1, jawZ + 0.9, 0xff7a3a, 7.0, 3.2, 0.26);
      // v1.43 : la gueule exhale une brume chaude (cône additif vers le centre de la salle).
      this.fogVolume(x, jawY + 0.1, jawZ + 1.0, 0, -0.32, 1, 5.5, 1.3, 3.1, 0xff7a3a, 0.2);
      // Braise montante au pied des murs.
      this.lightBar(x - w + 0.4, 0.06, -l * 0.5, 0.08, 0.03, l * 0.82, 0xff5a3a, 0.36);
      this.lightBar(x + w - 0.4, 0.06, -l * 0.5, 0.08, 0.03, l * 0.82, 0xff5a3a, 0.36);
    }

    // v1.27 — PASSE DE DESIGN, LE COFFRE (chapitre 2) : le dépôt-fort. Casiers muraux étagés en acier
    // et laiton le long des deux parois, porte de coffre monumentale au fond, lingots épars au sol.
    // La lumière raconte la convoitise : un faisceau froid bleu tombe du plafond sur la nef, des lueurs
    // d'or chaudes s'accrochent aux casiers. Aucune collision ajoutée (collide = false) ; le décor lourd
    // (porte, faisceau) passe par trackHeavy et disparaît en qualité BAS ; les volumes simples sont
    // fusionnés par matériau au build (mergeStaticGeometry).
    if (ch === 1) {
      const zDoor = -l * 0.34;
      for (const side of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
          const vz = -l * (0.1 + i * 0.2);
          if (Math.abs(vz - zDoor) < 2.4) continue;
          if (inLayoutBlocks(blocks, x + side * (w - 0.7), vz, 0.9)) continue;
          const vh = 1.5 + (i % 2) * 0.65;
          this.solid(x + side * (w - 0.55), 0, vz, 1.0, vh, 2.6, 'steel', false);
          this.solid(x + side * (w - 1.1), 0, vz, 0.16, vh * 0.92, 2.2, 'brass', false);
          this.solid(x + side * (w - 0.95), vh, vz, 0.5, 0.14, 2.8, 'steel', false);
          this.lightBar(x + side * (w - 1.2), vh * 0.72, vz + 0.5, 0.06, 0.1, 0.3, 0xffd24a, 0.85);
          this.addGlow(x + side * (w - 1.32), vh * 0.7, vz, 0xffc83a, 1.6, 1.6, 0.16);
        }
      }
      // Porte de coffre monumentale au fond : disque d'acier, bague et barres de laiton, poignée à molette.
      const doorY = Math.min(4.4, Math.max(2.6, h - 3.2));
      const doorZ = -l + 0.44;
      const vg = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.34, 28), this.decoMat(0x4a5560));
      disc.rotation.x = Math.PI / 2;
      disc.position.set(x, doorY, doorZ);
      vg.add(disc);
      const bezel = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.17, 8, 28), this.decoMat(0xc8a04a));
      bezel.position.set(x, doorY, doorZ + 0.24);
      vg.add(bezel);
      for (let i = 0; i < 3; i++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.16), this.decoMat(0x9aa4b2));
        bar.position.set(x, doorY + (i - 1) * 0.62, doorZ + 0.3);
        bar.rotation.z = i === 1 ? 0 : (i === 0 ? 1 : -1) * 0.5;
        vg.add(bar);
      }
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 12), this.decoMat(0xc8a04a));
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(x, doorY, doorZ + 0.4);
      vg.add(wheel);
      this.group.add(vg);
      this.trackHeavy(vg);
      this.addGlow(x, doorY, doorZ + 0.6, 0xffd870, 5.4, 5.4, 0.16);
      // Faisceau froid bleu du plafond sur le centre de la nef (la lumière du dépôt).
      this.lightShaft(x, -l * 0.5, h, 1.0, 3.4, 0x6ac8ff);
      this.addGlow(x, h - 0.3, -l * 0.5, 0x5ac8ff, 7.5, 2.4, 0.16);
      // Lingots épars près des murs (aucune collision, décor bas).
      for (let i = 0; i < 5; i++) {
        const sx = x + (i % 2 === 0 ? -1 : 1) * (w - 2.5 - (i % 3) * 0.55);
        const sz = -l * (0.2 + i * 0.15) + (rng() - 0.5) * 1.2;
        if (Math.abs(sz - zDoor) < 2.6 || inLayoutBlocks(blocks, sx, sz, 0.8)) continue;
        for (let k = 0; k < 2; k++) {
          this.solid(sx + k * 0.34, 0, sz, 0.62, 0.2, 0.26, 'brass', false);
          this.solid(sx + k * 0.34, 0.2, sz, 0.5, 0.18, 0.22, 'brass', false);
        }
        this.addGlow(sx, 0.5, sz, 0xffd24a, 1.4, 1.2, 0.18);
      }
      // Liserés : froid bleu au linteau d'entrée, or chaud le long des casiers.
      this.lightBar(x, h - 0.55, -l * 0.02, w * 1.1, 0.05, 0.08, 0x5ac8ff, 0.5);
      this.lightBar(x - w + 0.36, 1.1, -l * 0.5, 0.07, 0.06, l * 0.7, 0x5ac8ff, 0.35);
      this.lightBar(x + w - 0.36, 1.1, -l * 0.5, 0.07, 0.06, l * 0.7, 0xffd24a, 0.35);
    }

    // v1.27 — PASSE DE DESIGN, LA FOURNAISE (chapitre 3) : gueules de four le long des parois (hottes
    // sombres, grilles embrasées, halos chauds), conduits de fonte verticaux, coulée de braise au sol qui
    // trace le chemin jusqu'à la herse, hotte au fond. La lumière vient d'en bas : elle monte des gueules
    // et des liserés au sol au lieu de tomber du plafond. Aucune collision ajoutée ; gueules en décor lourd.
    if (ch === 2) {
      const zDoor = -l * 0.34;
      for (const side of [-1, 1]) {
        for (let i = 0; i < 2; i++) {
          const fz = -l * (0.22 + i * 0.4);
          if (Math.abs(fz - zDoor) < 2.6) continue;
          if (inLayoutBlocks(blocks, x + side * (w - 0.8), fz, 1.3)) continue;
          const fg = new THREE.Group();
          const mx = x + side * (w - 0.42);
          const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.7, 2.3, 2.6), this.decoMat(0x2a2220));
          mouth.position.set(mx, 1.15, fz);
          fg.add(mouth);
          const grate = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 1.9), this.decoMat(0xff7a30, true));
          grate.position.set(mx - side * 0.38, 1.05, fz);
          grate.userData.noShadow = true;
          fg.add(grate);
          const hood = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.34, 3.0), this.decoMat(0x6a5a50));
          hood.position.set(mx - side * 0.12, 2.46, fz);
          fg.add(hood);
          this.group.add(fg);
          this.trackHeavy(fg);
          this.addGlow(mx - side * 0.86, 1.1, fz, 0xff7a30, 3.2, 2.6, 0.24);
          // v1.43 : brume de la gueule de four (cône additif vers la nef).
          this.fogVolume(mx - side * 0.5, 1.2, fz, -side, 0.08, 0, 3.6, 0.8, 1.9, 0xff7a30, 0.2);
          this.floorBand(x + side * (w - 1.7), x + side * (w - 0.9), fz - 1.2, fz + 1.2, 'hazard');
        }
        // Conduits de fonte verticaux le long de chaque paroi.
        for (let k = 0; k < 2; k++) {
          const pz = -l * (0.14 + k * 0.48 + (side > 0 ? 0.06 : 0));
          if (Math.abs(pz - zDoor) < 2.2 || inLayoutBlocks(blocks, x + side * (w - 0.9), pz, 0.8)) continue;
          this.decoPipe(x + side * (w - 0.9), 0.4 + (h - 1.0) * 0.5, pz, h - 1.0, 0.13, 'y');
          this.lightBar(x + side * (w - 0.86), 2.2, pz, 0.05, 0.7, 0.05, 0xff8a3a, 0.55);
          this.addGlow(x + side * (w - 1.02), 2.3, pz, 0xff7030, 1.4, 2.0, 0.14);
        }
      }
      // Coulée de braise au centre du sol : deux liserés qui serpentent jusqu'à la herse.
      for (let s = 0; s < 6; s++) {
        const cz = -l * (0.08 + s * 0.105);
        if (Math.abs(cz - zDoor) < 1.6 || inLayoutBlocks(blocks, x, cz, 1.0)) continue;
        const wob = Math.sin(s * 1.7 + info.index) * Math.min(1.4, w * 0.12);
        this.lightBar(x + wob - 0.22, 0.04, cz, 0.07, 0.02, l * 0.08, 0xff7a30, 0.5);
        this.lightBar(x + wob + 0.22, 0.04, cz, 0.07, 0.02, l * 0.08, 0xffb050, 0.42);
        if (s % 2 === 0) this.addGlow(x + wob, 0.35, cz, 0xff7a30, 1.6, 1.0, 0.14);
      }
      // Hotte de cheminée au-dessus de la nef, près du fond : volume sombre + gueule embrasée.
      this.solid(x, Math.min(h - 1.4, 5.2), -l * 0.86, Math.min(3.4, w * 0.6), 1.2, 1.4, 'steel', false);
      this.lightBar(x, Math.min(h - 1.4, 5.2) - 0.06, -l * 0.86 + 0.72, Math.min(2.6, w * 0.44), 0.08, 0.06, 0xff9a3a, 0.8);
      this.addGlow(x, Math.min(h - 1.4, 5.2), -l * 0.86 + 0.9, 0xff8a3a, 4.4, 2.2, 0.2);
      // Braise montante au pied des murs.
      this.lightBar(x - w + 0.4, 0.06, -l * 0.5, 0.08, 0.03, l * 0.82, 0xff6a28, 0.4);
      this.lightBar(x + w - 0.4, 0.06, -l * 0.5, 0.08, 0.03, l * 0.82, 0xff6a28, 0.4);
    }

    // v1.31 — PASSE DE DESIGN, L'ABÎME (chapitre 4) : la faille d'obsidienne. Ogives brisées le long
    // des deux parois (segments d'obsidienne inclinés vers le centre, liseré turquoise), grappes de
    // cristaux de faille au sol (violet et cyan), veines lumineuses au sol qui rampent vers la herse,
    // et au fond l'ŒIL DE LA FAILLE (anneau d'obsidienne tournant, prunelle cyan) au-dessus du passage.
    // Aucune collision ajoutée ; ogives, cristaux et œil passent par trackHeavy (masqués en BAS).
    if (ch === 3) {
      const zDoor = -l * 0.34;
      const OBS = 0x3a2e5c;
      const OBS_HI = 0x54427e;
      const VIOLET = 0xb46cff;
      const TEAL = 0x45f0d0;
      for (const side of [-1, 1]) {
        // Ogives brisées : trois arcs par paroi, cinq segments d'obsidienne inclinés vers le centre.
        for (let i = 0; i < 3; i++) {
          const rz = -l * (0.15 + i * 0.25 + (side > 0 ? 0.05 : 0));
          if (Math.abs(rz - zDoor) < 2.4) continue;
          if (inLayoutBlocks(blocks, x + side * (w - 0.8), rz, 0.9)) continue;
          const arch = new THREE.Group();
          for (let s = 0; s < 5; s++) {
            const ry = 0.7 + s * 1.12;
            const inset = 0.5 + s * 0.4;
            const seg = new THREE.Mesh(new THREE.BoxGeometry(0.5 - s * 0.04, 1.1, 0.66), this.decoMat(s % 2 === 0 ? OBS : OBS_HI));
            seg.position.set(x + side * (w - inset), ry, rz);
            seg.rotation.z = side * (0.08 + s * 0.11);
            arch.add(seg);
          }
          this.group.add(arch);
          this.trackHeavy(arch);
          // Liseré turquoise sur l'arête intérieure de l'ogive.
          for (let s = 0; s < 4; s++) {
            this.lightBar(x + side * (w - 0.78 - s * 0.4), 1.1 + s * 1.12, rz, 0.07, 0.8, 0.09, TEAL, 0.6);
          }
          this.addGlow(x + side * (w - 1.0), 2.3, rz, VIOLET, 2.6, 3.0, 0.22);
        }
        // Cristaux de faille : deux grappes de pointes lumineuses par paroi, au sol.
        for (let k = 0; k < 2; k++) {
          const cz = -l * (0.25 + k * 0.36 + (side > 0 ? 0.06 : 0));
          const cx = x + side * (w - 1.25);
          if (Math.abs(cz - zDoor) < 1.8 || inLayoutBlocks(blocks, cx, cz, 1.0)) continue;
          const cluster = new THREE.Group();
          for (let c = 0; c < 4; c++) {
            const shard = new THREE.Mesh(
              new THREE.ConeGeometry(0.2 + (c % 2) * 0.08, 1.3 + (c % 3) * 0.45, 5),
              this.decoMat(c % 2 === 0 ? VIOLET : 0x8a5ae0, true),
            );
            shard.position.set((c - 1.5) * 0.26 * side, 0.72 + (c % 3) * 0.18, (c % 2 === 0 ? -1 : 1) * 0.22);
            shard.rotation.z = side * (c - 1.5) * 0.16;
            shard.userData.noShadow = true;
            cluster.add(shard);
          }
          cluster.position.set(cx, 0, cz);
          this.group.add(cluster);
          this.trackHeavy(cluster);
          this.addGlow(cx, 1.1, cz, k === 0 ? VIOLET : TEAL, 3.0, 2.6, 0.26);
          this.floorBand(cx - 0.8, cx + 0.8, cz - 0.8, cz + 0.8, 'hazard');
        }
      }
      // Veines de la faille au sol : deux liserés violet et cyan qui serpentent jusqu'à la herse.
      for (let s = 0; s < 6; s++) {
        const cz = -l * (0.07 + s * 0.11);
        if (Math.abs(cz - zDoor) < 1.6 || inLayoutBlocks(blocks, x, cz, 1.0)) continue;
        const wob = Math.sin(s * 1.4 + info.index) * Math.min(1.5, w * 0.11);
        this.lightBar(x + wob - 0.2, 0.04, cz, 0.07, 0.02, l * 0.09, VIOLET, 0.55);
        this.lightBar(x + wob + 0.2, 0.04, cz, 0.07, 0.02, l * 0.09, 0x6af0e0, 0.42);
        if (s % 2 === 0) this.addGlow(x + wob, 0.4, cz, TEAL, 1.8, 1.1, 0.16);
      }
      // L'ŒIL DE LA FAILLE au fond, au-dessus du passage : anneau tournant, prunelle cyan, liseré violet.
      // v1.34 — en 4-08 (index 37) il devient le gardien de la salle : il est placé au fond de l'arène du
      // boss, devant la herse et face au joueur, et level.ts garde sa position pour game.ts ; quand la
      // herse tombe, le boss 'faille' (enemies.ts) prend sa place et le décor s'efface.
      const isFailleRoom = info.index === 37;
      const eyeY = isFailleRoom ? Math.min(4.9, Math.max(3.4, h - 3.0)) : Math.min(5.0, Math.max(3.0, h - 2.4));
      const eyeZ = isFailleRoom ? zDoor + 0.9 : -l + 0.75;
      const eye = new THREE.Group();
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.26, 6, 20), this.decoMat(OBS));
      eye.add(ringA);
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.1, 6, 18), this.decoMat(VIOLET, true));
      ringB.position.z = 0.16;
      ringB.userData.noShadow = true;
      eye.add(ringB);
      const pupil = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.95, 8), this.decoMat(TEAL, true));
      pupil.rotation.x = Math.PI / 2;
      pupil.position.z = 0.3;
      pupil.userData.noShadow = true;
      eye.add(pupil);
      eye.position.set(x, eyeY, eyeZ);
      this.group.add(eye);
      this.trackHeavy(eye);
      this.spinners.push({ obj: eye, speed: isFailleRoom ? 0.12 : 0.35 });
      this.addGlow(x, eyeY, eyeZ + 0.7, TEAL, 6.2, 4.0, 0.26);
      this.lightBar(x, eyeY - 1.9, eyeZ + 0.55, Math.min(6.4, w * 1.2), 0.08, 0.08, VIOLET, 0.7);
      if (isFailleRoom) {
        this.failleEye = { x, y: eyeY, z: eyeZ };
        this.failleEyeGroup = eye;
      }
      // v1.34 — 4-08 : la LENTILLE DE FAILLE, objet de la salle à casser pour aveugler l'ŒIL DE LA FAILLE.
      // Monolithe d'obsidienne à pointe cyan (6 PV, non d'or) posé dans l'arène du boss, à droite ; brisé,
      // il prévient game.ts (onFailleLens) et se reforme au réveil de l'œil (resetFailleLens).
      if (isFailleRoom) {
        const lx = x + w * 0.5;
        const lz = zDoor + 4.2;
        const lensBase = this.solid(lx, 0, lz, 1.4, 2.3, 1.4, 'abyss', true, 'faille-lens');
        if (lensBase.box) {
          lensBase.box.hp = 6;
          lensBase.box.maxHp = 6;
          const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), this.decoMat(0x45f0d0, true));
          shard.position.set(0, 1.65, 0);
          shard.userData.noShadow = true;
          lensBase.mesh.add(shard);
          const halo = this.addGlow(lx, 1.7, lz, 0x45f0d0, 2.6, 2.6, 0.4);
          this.group.remove(halo);
          halo.position.set(0, 1.7, 0);
          lensBase.mesh.add(halo);
          const dest: Destructible = { box: lensBase.box, mesh: lensBase.mesh, kind: 'failleLens', hp: 6, maxHp: 6 };
          this.destructibles.push(dest);
          this.failleLens = dest;
        }
      }
      // Lueur pulsée de la faille : deux lampes, violette au centre et cyan près du fond.
      this.pulseLamp(info.index, x, Math.min(h - 1.8, 5.6), -l * 0.5, VIOLET, 44, 28, 1.3);
      this.pulseLamp(info.index, x, Math.min(h - 1.8, 5.2), -l * 0.78, TEAL, 34, 24, 1.8);
      // Veines murales : liseré cyan au pied des parois et liseré violet en crête.
      this.lightBar(x - w + 0.4, 0.06, -l * 0.5, 0.08, 0.03, l * 0.82, TEAL, 0.4);
      this.lightBar(x + w - 0.4, 0.06, -l * 0.5, 0.08, 0.03, l * 0.82, VIOLET, 0.4);
      this.lightBar(x - w + 0.42, Math.min(h - 0.9, 6.2), -l * 0.5, 0.07, 0.08, l * 0.8, VIOLET, 0.5);
      this.lightBar(x + w - 0.42, Math.min(h - 0.9, 6.2), -l * 0.5, 0.07, 0.08, l * 0.8, TEAL, 0.5);
    }

    // v1.31 — PASSE DE DESIGN, LE PANTHÉON (chapitre 5) : la nef d'ivoire et d'or. Colonnes d'ivoire à
    // chapiteau d'or le long des deux parois, vitraux hauts rose, turquoise et or avec leur traînée de
    // lumière au sol, rose des vitraux tournante au fond au-dessus du passage, couronne de lumières
    // suspendue et lampes dorées. Aucune collision ajoutée ; colonnes, vitraux et rose en décor lourd.
    if (ch === PANTHEON_CHAPTER) {
      const zDoor = -l * 0.34;
      const GOLD = 0xffd870;
      const ROSE = 0xff9ad0;
      const TEAL = 0x40ffd0;
      for (const side of [-1, 1]) {
        // Colonnes d'ivoire engagées contre la paroi (matériau ivoire clair, pas le carrelage sombre),
        // chapiteau et bouclier d'or, liseré rose ou turquoise.
        for (let i = 0; i < 3; i++) {
          const cz = -l * (0.16 + i * 0.25 + (side > 0 ? 0.06 : 0));
          if (Math.abs(cz - zDoor) < 2.2) continue;
          const cx = x + side * (w - 0.95);
          if (inLayoutBlocks(blocks, cx, cz, 0.9)) continue;
          const colGrp = new THREE.Group();
          const ivory = this.decoMat(0xf2e8ce);
          const ivoryDk = this.decoMat(0xd6c49a);
          const goldMat = this.decoMat(0xe8c060);
          const shaftH = h - 2.2;
          const base = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.5, 1.0), ivoryDk);
          base.position.set(cx, 0.25, cz);
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, shaftH, 8), ivory);
          shaft.position.set(cx, 0.5 + shaftH / 2, cz);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.42, 1.1), goldMat);
          cap.position.set(cx, 0.5 + shaftH + 0.21, cz);
          const abacus = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.26, 1.3), ivoryDk);
          abacus.position.set(cx, 0.5 + shaftH + 0.55, cz);
          colGrp.add(base, shaft, cap, abacus);
          this.group.add(colGrp);
          this.trackHeavy(colGrp);
          this.lightBar(cx, 0.5 + shaftH + 0.44, cz, 1.0, 0.08, 1.0, GOLD, 0.9);
          this.lightBar(x + side * (w - 1.34), 3.2, cz, 0.06, 4.4, 0.08, side < 0 ? ROSE : TEAL, 0.65);
          this.addGlow(cx, 0.5 + shaftH + 0.2, cz, GOLD, 2.8, 2.8, 0.26);
          this.floorBand(cx - 0.6, cx + 0.6, cz - 0.6, cz + 0.6, 'hazard');
        }
        // Vitraux hauts : verrière cintrée à trois panneaux (rose, turquoise, or), montants d'or,
        // halo coloré et traînée de lumière sur le sol.
        for (let i = 0; i < 4; i++) {
          const vz = -l * (0.13 + i * 0.22 + (side > 0 ? 0.07 : 0));
          if (Math.abs(vz - zDoor) < 1.9) continue;
          const wx = x + side * (w - 0.4);
          const wy = Math.min(h - 2.2, 5.2);
          const frame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.3, 1.9), this.decoMat(0x2a2a3a));
          frame.position.set(wx, wy, vz);
          const sill = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 2.1), this.decoMat(0xe8c060));
          sill.position.set(wx - side * 0.06, wy - 1.66, vz);
          this.group.add(frame, sill);
          this.trackHeavy(frame);
          this.trackHeavy(sill);
          // Trois panneaux colorés côte à côte, séparés par des meneaux d'or, et le cintre clair.
          const panes = [ROSE, GOLD, TEAL];
          for (let k = 0; k < 3; k++) {
            this.lightBar(wx - side * 0.11, wy - 0.25, vz + (k - 1) * 0.56, 0.05, 2.35 - Math.abs(k - 1) * 0.35, 0.46, panes[k]!, 0.92);
          }
          this.lightBar(wx - side * 0.12, wy, vz - 0.5, 0.06, 2.6, 0.07, GOLD, 0.95);
          this.lightBar(wx - side * 0.12, wy, vz, 0.06, 2.6, 0.07, GOLD, 0.95);
          this.lightBar(wx - side * 0.12, wy, vz + 0.5, 0.06, 2.6, 0.07, GOLD, 0.95);
          this.lightBar(wx - side * 0.12, wy - 0.55, vz, 0.06, 0.08, 1.5, GOLD, 0.95);
          this.lightBar(wx - side * 0.12, wy + 1.45, vz, 0.06, 0.34, 1.1, 0xfff2d8, 0.9);
          this.addGlow(wx - side * 0.5, wy, vz, i % 2 === 0 ? ROSE : TEAL, 4.2, 5.4, 0.26);
          this.lightBar(x + side * (w - 3.0), 0.04, vz, 2.4, 0.02, 0.9, i % 2 === 0 ? ROSE : TEAL, 0.2);
        }
      }
      // Colonnes libres de la nef : deux colonnes d'ivoire à chapiteau d'or de chaque côté, près du fond.
      for (const side of [-1, 1]) {
        for (const fz of [0.5, 0.76]) {
          const cx = x + side * (w - 3.0);
          const cz = -l * fz;
          if (inLayoutBlocks(blocks, cx, cz, 1.0)) continue;
          const grp = new THREE.Group();
          const ivory = this.decoMat(0xf2e8ce);
          const goldMat = this.decoMat(0xe8c060);
          const shaftH = h - 1.4;
          const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 1.1), this.decoMat(0xd6c49a));
          base.position.set(cx, 0.275, cz);
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, shaftH, 8), ivory);
          shaft.position.set(cx, 0.55 + shaftH / 2, cz);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.44, 1.2), goldMat);
          cap.position.set(cx, 0.55 + shaftH + 0.22, cz);
          grp.add(base, shaft, cap);
          this.group.add(grp);
          this.trackHeavy(grp);
          this.addGlow(cx, 0.55 + shaftH + 0.2, cz, GOLD, 2.8, 2.8, 0.26);
          this.floorBand(cx - 0.7, cx + 0.7, cz - 0.7, cz + 0.7, 'hazard');
          // Bannière dorée suspendue à la colonne.
          const banner = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.0, 0.08), this.decoMat(side < 0 ? 0x9a2a48 : 0x8a5a1e));
          banner.position.set(cx, h - 2.6, cz + 0.52);
          const trim = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 0.1), this.decoMat(0xffd870, true));
          trim.position.set(cx, h - 4.1, cz + 0.52);
          trim.userData.noShadow = true;
          this.group.add(banner, trim);
          this.trackHeavy(banner);
          this.trackHeavy(trim);
        }
      }
      // Sol doré : deux liserés d'or et d'ivoire qui mènent à la herse.
      for (let s = 0; s < 6; s++) {
        const cz = -l * (0.07 + s * 0.11);
        if (Math.abs(cz - zDoor) < 1.6 || inLayoutBlocks(blocks, x, cz, 1.0)) continue;
        this.lightBar(x - 0.35, 0.04, cz, 0.08, 0.02, l * 0.09, GOLD, 0.55);
        this.lightBar(x + 0.35, 0.04, cz, 0.08, 0.02, l * 0.09, 0xfff2d8, 0.42);
        if (s % 2 === 0) this.addGlow(x, 0.4, cz, GOLD, 1.8, 1.1, 0.16);
      }
      // Rose des vitraux au fond, dans l'ouverture au-dessus du passage (devant l'enseigne) : disque de
      // lumière, huit rayons et cercle d'or tournants.
      const roseY = Math.min(4.9, Math.max(3.2, h - 3.6));
      const roseZ = -l + 1.35;
      const rose = new THREE.Group();
      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(2.0, 28),
        new THREE.MeshBasicMaterial({ color: 0xffe6a8, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      );
      disc.userData.noShadow = true;
      rose.add(disc);
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const ray = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.55, 0.08), this.decoMat(k % 2 === 0 ? GOLD : ROSE, true));
        ray.position.set(Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0.06);
        ray.rotation.z = a + Math.PI / 2;
        ray.userData.noShadow = true;
        rose.add(ray);
      }
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.05), this.decoMat(k % 2 === 0 ? ROSE : TEAL, true));
        pane.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0.05);
        pane.rotation.z = a + Math.PI / 2;
        pane.userData.noShadow = true;
        rose.add(pane);
      }
      const haloRing = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.22, 6, 24), this.decoMat(0xe8c060));
      rose.add(haloRing);
      rose.position.set(x, roseY, roseZ);
      this.group.add(rose);
      this.trackHeavy(rose);
      this.spinners.push({ obj: rose, speed: -0.25 });
      this.addGlow(x, roseY, roseZ + 0.7, GOLD, 8.0, 5.2, 0.28);
      this.lightBar(x, roseY - 2.5, roseZ + 0.55, Math.min(6.8, w * 1.3), 0.08, 0.08, GOLD, 0.85);
      // Couronne de lumières suspendue au-dessus du centre de la salle : trois anneaux tournants.
      const crown = new THREE.Group();
      for (const [radius, tube, col, tilt] of [[1.5, 0.07, GOLD, 0], [1.05, 0.05, 0xfff2d8, 0.5], [0.62, 0.05, ROSE, -0.6]] as [number, number, number, number][]) {
        const ringMesh = new THREE.Mesh(
          new THREE.TorusGeometry(radius, tube, 6, 22),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }),
        );
        ringMesh.rotation.x = Math.PI / 2 + tilt;
        ringMesh.userData.noShadow = true;
        crown.add(ringMesh);
      }
      crown.position.set(x, Math.min(h - 2.0, 5.8), -l * 0.5);
      this.group.add(crown);
      this.trackHeavy(crown);
      this.spinners.push({ obj: crown, speed: 0.3 });
      // Lampes dorées et ivoire pulsées.
      this.pulseLamp(info.index, x, Math.min(h - 1.8, 5.6), -l * 0.5, 0xffe08a, 46, 30, 1.1);
      this.pulseLamp(info.index, x, Math.min(h - 1.8, 5.2), -l * 0.78, 0xfff2d8, 34, 24, 1.7);
      // Bande dorée au pied des parois.
      this.lightBar(x - w + 0.4, 0.06, -l * 0.5, 0.08, 0.03, l * 0.82, GOLD, 0.4);
      this.lightBar(x + w - 0.4, 0.06, -l * 0.5, 0.08, 0.03, l * 0.82, GOLD, 0.4);
    }

    // Plateformes latérales surélevées (1 ou 2).
    const platN = w >= 11 ? 2 : 1;
    let platSecret: { x: number; z: number } | null = null;
    for (let i = 0; i < platN; i++) {
      const side = i === 0 ? -1 : 1;
      const pz = -l * (i === 0 ? 0.48 : 0.8) + (rng() - 0.5) * 1.5;
      // En salle à galeries, la plateforme secrète gauche se pose juste contre la galerie (pas de blocs imbriqués).
      const px = x + side * (w - (i === 0 && layout === 'galerie' ? 4.35 : 2.6));
      if (i === 0) platSecret = { x: px, z: pz };
      this.solid(px, 0, pz, 3.2, 1.25, 3.8, 'steel');
      this.lightBar(px, 1.55, pz + 1.88, 2.6, 0.07, 0.12, theme.panel2);
      this.addGlow(px, 1.9, pz + 2.1, theme.panel, 3.4, 1.8, 0.2);
      this.floorBand(px - 1.6, px + 1.6, pz - 1.9, pz - 1.6, 'hazard', 1.25);
    }
    // Secret doré : une variante par zone — plateforme, nacelle en hauteur, cage scellée, caisse dorée
    // ou engrenage doré. La Machine-Monde ne cache que cinq crânes (niveaux pairs hors 6-01).
    const secretKind = secretVariantFor(info.index);
    if (levelHasSecret(info.index) && secretKind === 'plateforme' && platSecret) {
      this.addSkull(info.index, 'plateforme', platSecret.x - 0.5, 1.25, platSecret.z + 0.6, false);
    } else if (levelHasSecret(info.index) && secretKind === 'hauteur') {
      // Nacelle dorée au fond côté gauche : un relais surélevé puis un saut (double saut, saut mural ou dash).
      const hx = x - (w - 2.0);
      const hz = -l * 0.83;
      const topY = 3.3;
      this.solid(hx, topY - 0.32, hz, 3.0, 0.32, 3.0, 'steel', true);
      this.floorBand(hx - 1.5, hx + 1.5, hz + 1.35, hz + 1.5, 'hazard', topY);
      this.lightBar(hx, topY + 0.03, hz + 1.36, 2.4, 0.06, 0.1, 0xffd24a, 0.8);
      this.addGlow(hx, topY + 1.1, hz, 0xffc83a, 3.6, 2.6, 0.26);
      const mx = x - (w - 1.7);
      const mz = -l * 0.665;
      this.solid(mx, 1.9, mz, 1.6, 0.26, 1.6, 'steel', true);
      this.lightBar(mx, 2.19, mz, 1.2, 0.05, 0.1, 0xffd24a, 0.7);
      this.addSkull(info.index, 'hauteur', hx + 0.2, topY, hz + 0.2, false);
    } else if (levelHasSecret(info.index) && secretKind === 'cage') {
      // Cage dorée au sol dans le coin arrière gauche : abattre les trois sceaux dorés pour l'ouvrir.
      const gx = x - (w - 3.4);
      const gz = -l + 3.4;
      const cage = this.makeCage();
      cage.position.set(gx, 0, gz);
      this.group.add(cage);
      const cageBox = this.world.addBox(
        new THREE.Vector3(gx - 0.8, 0, gz - 0.8),
        new THREE.Vector3(gx + 0.8, 1.55, gz + 0.8),
        'gold-cage',
        0,
      );
      cageBox.alive = false;
      const seals = [
        this.addGoldSeal(x - w * 0.5, 3.0, -l * 0.16),
        this.addGoldSeal(x + w * 0.5, 3.3, -l * 0.4),
        this.addGoldSeal(x, 3.7, -l * 0.62),
      ];
      this.addSkull(info.index, 'cage', gx, 0, gz, true, { seals, cage, cageBox, crate: null });
    } else if (levelHasSecret(info.index) && secretKind === 'engrenage') {
      // Engrenage doré (v1.19) : un grand rouage d'or posé à plat près du mur du fond tourne lentement,
      // le crâne est posé en son centre ; abattre les trois sceaux dorés pour le libérer.
      const gx = x - w * 0.45;
      const gz = -l + 3.6;
      const gearRing = new THREE.Group();
      const goldMat = new THREE.MeshBasicMaterial({ color: 0xffd24a });
      const darkGold = new THREE.MeshBasicMaterial({ color: 0x9a6a12 });
      const rimGear = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.14, 6, 20), goldMat);
      rimGear.rotation.x = Math.PI / 2;
      rimGear.position.y = 0.12;
      gearRing.add(rimGear);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.26), i % 2 === 0 ? goldMat : darkGold);
        tooth.position.set(Math.cos(a) * 1.48, 0.12, Math.sin(a) * 1.48);
        tooth.rotation.y = -a;
        gearRing.add(tooth);
      }
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 0.18), darkGold);
        spoke.position.set(Math.cos(a) * 0.62, 0.1, Math.sin(a) * 0.62);
        spoke.rotation.y = -a;
        gearRing.add(spoke);
      }
      gearRing.position.set(gx, 0, gz);
      this.group.add(gearRing);
      this.spinners.push({ obj: gearRing, speed: 0.55 });
      this.addGlow(gx, 0.6, gz, 0xffc83a, 4.4, 3.0, 0.26);
      this.lightBar(gx - 1.3, 0.035, gz + 1.5, 2.6, 0.02, 0.08, 0xffd24a, 0.6);
      const gearSeals = [
        this.addGoldSeal(x - w * 0.5, 3.0, -l * 0.18),
        this.addGoldSeal(x + w * 0.5, 3.3, -l * 0.42),
        this.addGoldSeal(x - w * 0.2, 3.7, -l * 0.64),
      ];
      this.addSkull(info.index, 'engrenage', gx, 0.14, gz, true, { seals: gearSeals, cage: null, cageBox: null, crate: null });
    } else if (levelHasSecret(info.index) && secretKind === 'porte') {
      // Porte de cuivre scellée (v1.24, chapitre 7) : une herse de cuivre au sol dans le coin arrière gauche,
      // le crâne est derrière les barreaux ; abattre les trois sceaux dorés pour lever la herse.
      const gx = x - (w - 3.4);
      const gz = -l + 3.4;
      const herse = this.makeCopperHerse();
      herse.position.set(gx, 0, gz);
      this.group.add(herse);
      const herseBox = this.world.addBox(
        new THREE.Vector3(gx - 0.85, 0, gz - 0.85),
        new THREE.Vector3(gx + 0.85, 1.7, gz + 0.85),
        'gold-cage',
        0,
      );
      herseBox.alive = false;
      const herseSeals = [
        this.addGoldSeal(x - w * 0.5, 3.0, -l * 0.16),
        this.addGoldSeal(x + w * 0.5, 3.3, -l * 0.4),
        this.addGoldSeal(x - w * 0.25, 3.7, -l * 0.64),
      ];
      this.addSkull(info.index, 'porte', gx, 0, gz, true, { seals: herseSeals, cage: herse, cageBox: herseBox, crate: null });
    } else if (levelHasSecret(info.index) && secretKind === 'caisse') {
      // Caisse dorée au sol dans le coin arrière droit, près du mur du fond (sans toucher la plateforme latérale) :
      // trois tirs de revolver (5 dégâts) ou une explosion pour libérer le crâne.
      const kx = x + (w - 3.0);
      const kz = -l + 2.0;
      const crateMesh = this.makeGoldCrate();
      crateMesh.position.set(kx, 0.75, kz);
      this.group.add(crateMesh);
      const crateBox = this.world.addBox(
        new THREE.Vector3(kx - 0.78, 0, kz - 0.78),
        new THREE.Vector3(kx + 0.78, 1.5, kz + 0.78),
        'gold-crate',
        15,
      );
      crateBox.alive = false;
      const crate: Destructible = { box: crateBox, mesh: crateMesh, kind: 'goldCrate', hp: 15, maxHp: 15 };
      this.destructibles.push(crate);
      this.addSkull(info.index, 'caisse', kx, 0, kz, true, { seals: [], cage: null, cageBox: null, crate });
    }

    // Disposition de la salle (piliers, couloir central ou galeries surélevées) : des blocs
    // bas qui changent le combat — couverts contre les projectiles, couloirs, haute main.
    for (const b of blocks) {
      const fang = layout === 'machoires';
      // v1.50 : matière des blocs de la disposition — basalte pour les mâchoires, marbre pour le jubé,
      // laiton/cuivre pour le pont de cuivre et LA CLEF (v1.87), acier pour le reste (tremie comprise).
      const blockKind: SurfaceKind =
        fang
          ? 'concrete'
          : layout === 'jube' || layout === 'terrasses' || layout === 'martyrs'
            ? 'marble'
            : layout === 'pont' || layout === 'clef' || layout === 'cadran'
              ? 'brass'
              : layout === 'cloches' || layout === 'estrade'
                ? 'abyss'
                : 'steel';
      this.solid(b.x, 0, b.z, b.sx, b.sy, b.sz, blockKind);
      // Liseré lumineux et bande de sol : la couverture reste lisible dans la pénombre.
      if (b.sx > b.sz) this.lightBar(b.x, b.sy + 0.03, b.z, b.sx * 0.72, 0.05, 0.1, theme.panel2, 0.75);
      else this.lightBar(b.x, b.sy + 0.03, b.z, 0.1, 0.05, b.sz * 0.72, theme.panel2, 0.75);
      this.floorBand(b.x - b.sx / 2 - 0.14, b.x + b.sx / 2 + 0.14, b.z - b.sz / 2 - 0.14, b.z + b.sz / 2 + 0.14, 'hazard');
    }
    // Mâchoires de pierre (v1.30) : chaque dent porte une pointe de basalte et une lueur de braise.
    if (layout === 'machoires') {
      for (const b of blocks) {
        const tip = new THREE.Mesh(new THREE.ConeGeometry(Math.min(b.sx, b.sz) * 0.46, 0.85, 4), this.surfaceMat('rust'));
        tip.position.set(b.x, b.sy + 0.42, b.z);
        tip.rotation.y = Math.PI / 4;
        this.group.add(tip);
        this.trackHeavy(tip);
        this.addGlow(b.x, b.sy + 0.55, b.z, 0xff6a3a, 1.8, 1.4, 0.18);
      }
    }
    // Machinerie (chapitre 6, v1.20) : le bâti central porte un grand rouage horizontal, les quatre
    // socles chacun un petit rouage, deux buses de vapeur flanquent le bâti et une lampe à arc pulse.
    if (layout === 'machinerie') {
      this.gearWheel(x, 1.28, -l * 0.45, 1.35, 0xe8a050, 'y', 0.7);
      this.addGlow(x, 1.95, -l * 0.45, 0xffa050, 4.2, 2.8, 0.22);
      for (const side of [-1, 1]) {
        for (const zSide of [-1, 1]) {
          this.gearWheel(x + side * (w - 2.3), 0.99, -l * 0.3 + zSide * 2.2, 0.5, side * zSide > 0 ? 0x5ad8cc : 0xe8a050, 'y', -side * zSide * 1.3);
        }
      }
      this.steamStack(info.index, x - 2.75, 0, -l * 0.45 + 1.35, 0xb86a30, 0x5af0e0);
      this.steamStack(info.index, x + 2.75, 0, -l * 0.45 + 1.35, 0xb86a30, 0x5af0e0);
      this.pulseLamp(info.index, x, 3.8, -l * 0.45, 0x5af0e0, 46, 26, 1.8);
    }
    // Salles propres aux chapitres 1 à 5 (v1.21) : mêmes briques que la Machine-Monde (buses de
    // vapeur, lampes à arc, rouages) avec l'identité de chaque ambiance. Le décor lourd passe par
    // trackHeavy (masqué en qualité BAS) ; seules les lampes à arc restent allumées.
    if (layout === 'cables') {
      // Prélude : vapeur de rouille et lampes orange sur la chicane de câbles.
      this.steamStack(info.index, x - 4.1, 0, -l * 0.28, 0xa85830, 0xff8a5a);
      this.steamStack(info.index, x + 4.1, 0, -l * 0.52, 0xa85830, 0xff8a5a);
      this.pulseLamp(info.index, x, 3.4, -l * 0.4, 0xff5a3a, 42, 24, 1.5);
      this.gearWheel(x - 1.0, 0.55, -l * 0.28 + 0.38, 0.42, 0xd88040, 'z', 1.2);
      this.gearWheel(x + 1.0, 0.55, -l * 0.52 - 0.38, 0.42, 0xd88040, 'z', -1.2);
    } else if (layout === 'coffres') {
      // Coffre : rouages de cuivre posés sur les coffres-forts, vapeur froide et lampes bleues.
      for (const side of [-1, 1]) {
        this.gearWheel(x + side * 3.2, 1.34, -l * 0.26, 0.5, 0xd8a850, 'y', side * 0.9);
        this.gearWheel(x + side * 3.2, 1.34, -l * 0.58, 0.5, 0xd8a850, 'y', -side * 0.9);
        this.steamStack(info.index, x + side * (w - 4.6), 0, -l * 0.42, 0x4a90c0, 0x6ac8ff);
      }
      this.pulseLamp(info.index, x, 3.6, -l * 0.42, 0x6ac8ff, 44, 26, 1.4);
      this.pulseLamp(info.index, x, 3.2, -l * 0.64, 0xffc040, 34, 22, 1.9);
    } else if (layout === 'forges') {
      // Fournaise : buses de vapeur embrasées de part et d'autre des enclumes et lampes orange.
      for (const f of [0.25, 0.69]) {
        this.steamStack(info.index, x - 1.25, 0, -l * f, 0xb04520, 0xff7030);
        this.steamStack(info.index, x + 1.25, 0, -l * f, 0xb04520, 0xffd040);
      }
      this.pulseLamp(info.index, x, 3.8, -l * 0.25, 0xff7030, 48, 26, 1.6);
      this.pulseLamp(info.index, x, 3.8, -l * 0.69, 0xffb040, 44, 26, 2.0);
      this.gearWheel(x, 1.14, -l * 0.47, 0.48, 0xff9a50, 'y', 0.8);
    } else if (layout === 'ilots') {
      // Abîme : lampes violettes, rouages turquoise et vapeur sombre posés sur les îlots.
      this.steamStack(info.index, x - 3.4, 0.8, -l * 0.36, 0x2a5a70, 0x45f0d0);
      this.steamStack(info.index, x + 3.6, 0.8, -l * 0.64, 0x2a5a70, 0xb46cff);
      this.gearWheel(x + 2.8, 0.84, -l * 0.3, 0.46, 0x45f0d0, 'y', 0.9);
      this.gearWheel(x - 1.4, 0.84, -l * 0.6, 0.46, 0x45f0d0, 'y', -0.9);
      this.pulseLamp(info.index, x - 1.5, 3.6, -l * 0.34, 0xb46cff, 44, 26, 1.3);
      this.pulseLamp(info.index, x + 2.2, 3.4, -l * 0.62, 0x45f0d0, 36, 22, 1.8);
    } else if (layout === 'colonnade') {
      // Panthéon : grands rouages dorés aux parois, vapeur d'encens et lampes dorées/ivoire.
      for (const side of [-1, 1]) {
        this.gearWheel(x + side * (w - 0.55), Math.min(h - 3.4, 4.8), -l * 0.42, 1.5, 0xe8c060, 'x', side * 0.8);
        this.steamStack(info.index, x + side * (w - 3.2), 0, -l * 0.22, 0xd8b070, 0xffe6a8);
      }
      this.pulseLamp(info.index, x, 3.8, -l * 0.22, 0xffe08a, 40, 24, 1.2);
      this.pulseLamp(info.index, x, 3.8, -l * 0.62, 0xfff2d8, 44, 26, 1.7);
      this.gearWheel(x, 1.59, -l * 0.42, 0.5, 0xe8c060, 'y', 0.6);
    } else if (layout === 'turbines') {
      // Turbines jumelles (v1.45, La Machine-Monde) : rouage sur chaque cage, buse de vapeur derrière
      // chacune et lampe à arc turquoise sur l'axe.
      for (const side of [-1, 1]) {
        this.gearWheel(x + side * 2.6, 1.39, -l * 0.44, 0.72, side > 0 ? 0x5ad8cc : 0xe8a050, 'y', side * 1.1);
        this.steamStack(info.index, x + side * 4.25, 0, -l * 0.44, 0xb86a30, 0x5af0e0);
      }
      this.gearWheel(x, 1.04, -l * 0.7, 0.46, 0xe8a050, 'y', 0.8);
      this.pulseLamp(info.index, x, 3.8, -l * 0.5, 0x5af0e0, 46, 26, 1.6);
      this.addGlow(x, 1.5, -l * 0.7, 0x5af0e0, 3.0, 2.0, 0.2);
    } else if (layout === 'engrenages') {
      // Engrenages de cuivre (v1.45, La Porte de Cuivre) : un rouage horizontal sur chacun des quatre
      // socles, deux buses de vapeur et deux lampes à arc cuivrées.
      const copper = [0xe8a050, 0xffb860, 0xe8a050, 0xffb860];
      for (const side of [-1, 1]) {
        this.gearWheel(x + side * 3.3, 1.19, -l * 0.32, 0.62, copper[side > 0 ? 1 : 0]!, 'y', side * 0.95);
        this.gearWheel(x + side * 2.0, 1.19, -l * 0.58, 0.62, copper[side > 0 ? 3 : 2]!, 'y', -side * 0.95);
        this.steamStack(info.index, x + side * (w - 2.8), 0, -l * 0.3, 0xb87040, 0xffb070);
      }
      this.pulseLamp(info.index, x, 3.7, -l * 0.32, 0xffb070, 42, 24, 1.4);
      this.pulseLamp(info.index, x, 3.7, -l * 0.6, 0xffd8a0, 38, 24, 1.9);
    }
    // v1.47 (lot 3) — décor, relief et lumières des quatre dispositions neuves des chapitres 1 à 4.
    if (layout === 'nef' || layout === 'cour' || layout === 'cuves' || layout === 'puits') {
      this.dressV147Layout(layout, x, w, l, h, ch, theme.panel, theme.panel2);
    }
    // v1.47 (lot 4) — décor, relief et lumières des deux dispositions neuves des chapitres 5 à 7.
    if (layout === 'rotonde' || layout === 'conduites') {
      this.dressV147bLayout(layout, x, w, l, h, ch, theme.panel, theme.panel2);
    }
    // v1.50 — décor, relief et lumières des trois dispositions neuves des chapitres 5 à 7.
    if (layout === 'jube' || layout === 'tremie' || layout === 'pont') {
      this.dressV150Layout(layout, x, w, l, h, ch, theme.panel, theme.panel2);
    }
    // v1.52 — CLOCHES DE BASALTE (chapitre 4) : cloches de laiton sur les stèles ; dans la salle du SONNEUR
    // (4-04), quatre cloches suspendues au plafond marquent les zones du GLAS.
    if (layout === 'cloches') {
      this.dressV152Layout(x, l, h, info.index + 1, theme.panel);
      if (roomBossForLevel(info.index)?.id === 'sonneur') this.dressSonneurBells(x, l, h);
    }
    // v1.55 — TERRASSES DE MARBRE (chapitre 5) : liserés d'or sur les trois degrés, urnes lumineuses aux
    // balustrades, deux faisceaux et deux lampes ; marbre et or existants, aucun shader neuf.
    if (layout === 'terrasses') this.dressV155Layout(x, w, l, h);
    // v1.58 — ESTRADE DES NOYÉS (chapitre 4) : estrade de basalte, deux degrés, deux piliers et quatre blocs de
    // couvert ; basalte et kits existants, aucun shader neuf.
    if (layout === 'estrade') this.dressV158Layout(x, w, l, h);
    // v1.59 — COULOIR DES MARTYRS (chapitre 5) : murs du couloir, muret du fond, galerie et ses deux degrés,
    // blocs de couvert ; marbre et or existants, aucun shader neuf.
    if (layout === 'martyrs') this.dressV159Layout(x, w, l, h);
    // v1.63 — BELVÉDÈRE SUR PILOTIS (chapitres 1 et 2) : tour de guet, promenade haute, retour sur pilotis,
    // deux degrés et deux blocs de couvert ; acier et kits existants, aucun shader neuf.
    if (layout === 'belvedere') this.dressV163Layout(x, w, l, h);
    // v1.64 — L'AMPHITHÉÂTRE (chapitres 1 et 2) : trois gradins, un pilier de pierre et deux couverts ; acier
    // et kits existants, aucun shader neuf.
    if (layout === 'amphitheatre') this.dressV164Layout(x, w, l, h);
    // v1.65 — LE BASTION (chapitres 1 et 3) : deux bastions de pierre, leurs degrés et un muret central ; acier
    // et kits existants, aucun shader neuf.
    if (layout === 'bastion') this.dressV165Layout(x, w, l, h);
    // v1.66 — LE DÉDALE (chapitres 1 et 2) : trois murs en chicane, couronnements, liserés, halos, faisceaux,
    // arche, brume et deux lampes ; acier et kits existants, aucun shader neuf.
    if (layout === 'dedale') this.dressV166Layout(x, w, l, h);
    // v1.67 — L'ARÊTE (chapitres 1 et 7) : arête centrale, quatre couverts, liserés, halos, faisceaux, arche, brume
    // et deux lampes ; acier et kits existants, aucun shader neuf.
    if (layout === 'arete') this.dressV167Layout(x, w, l, h);
    // v1.68 — L'ENCLUME (chapitres 2 et 7) : enclume centrale, socle, deux bigorneaux, bloc du fond, liserés, halos,
    // faisceaux, arche, brume et deux lampes ; acier et kits existants, aucun shader neuf.
    if (layout === 'enclume') this.dressV168Layout(x, w, l, h);
    // v1.69 — LA CAGE (chapitres 4 et 6) : couronne, barreaux décoratifs, lanterne, faisceau, arche, brume et deux
    // lampes ; acier et kits existants, aucun shader neuf.
    if (layout === 'cage') this.dressV169Layout(x, w, l, h);
    // v1.70 — LE CLOÎTRE (chapitres 1 et 6) : liseré, lanterne, halos d'angle, faisceau, arche, brume et deux lampes ;
    // acier et kits existants, aucun shader neuf.
    if (layout === 'cloitre') this.dressV170Layout(x, w, l, h);
    // v1.72 — L'ÉCHIQUIER (chapitres 3 et 5) : liseré, lanterne, halos d'angle, faisceau, arche, brume et deux lampes ;
    // acier et kits existants, aucun shader neuf.
    if (layout === 'echiquier') this.dressV172Layout(x, w, l, h);
    // v1.73 — LE PEIGNE (chapitres 2 et 6) : liseré cuivré, halo crème, faisceau, arche, brume et deux lampes ;
    // acier et kits existants, aucun shader neuf.
    if (layout === 'peigne') this.dressV173Layout(x, w, l, h);
    // v1.74 — LE CALVAIRE (chapitres 4 et 7) : liserés d'or, halos braise, faisceau, arche, brume et deux lampes ; marbre,
    // or et kits existants, aucun shader neuf.
    if (layout === 'calvaire') this.dressV174Layout(x, w, l, h);
    // v1.75 — LES ORGUES (chapitres 1 et 5) : liserés d'or, lanterne d'ivoire, faisceau, arche, brume et deux lampes ;
    // marbre, or et kits existants, aucun shader neuf.
    if (layout === 'orgues') this.dressV175Layout(x, w, l, h);
    // v1.76 — LES STALLES (chapitres 2 et 5) : liserés d'or, lanterne d'ivoire, faisceau, arche, brume et deux lampes ;
    // marbre, or et kits existants, aucun shader neuf.
    if (layout === 'stalles') this.dressV176Layout(x, w, l, h);
    // v1.77 — LA DIAGONALE (chapitres 1 et 4, 1-10 et 4-10) : liserés d'or et d'ivoire sur les six marches, fanal d'ivoire
    // au sommet, arche, brume et deux lampes ; marbre, or et kits existants, aucun shader neuf.
    if (layout === 'diagonale') this.dressV177Layout(x, w, l, h);
    // v1.78 — LE TIRE-BOUCHON (chapitres 3 et 5, 3-10 et 5-10) : couronnements, liserés de cuivre, halos, faisceaux, arche,
    // brume et deux lampes ; acier et kits existants, aucun shader neuf.
    if (layout === 'tirebouchon') this.dressV178Layout(x, w, l, h);
    // v1.78 — SALLE DU PISTON (1-04, niveau 3) : deux vérins de cuivre factices, bande au sol, arche, brume et une lampe.
    if (info.index === 3) this.dressV178Piston(x, w, l, h);
    // v1.79 — LE RÂTELIER (3-09 et 7-06) : chapeaux de cuivre, halos vert-de-gris, lisses non solides, arche, brume et deux
    // lampes ; acier et kits existants, aucun shader neuf.
    if (layout === 'ratelier') this.dressV179Layout(x, w, l, h);
    // v1.79 — SALLE DU PÊNE (7-05, niveau 64) : deux piliers-verrous de cuivre, croix au sol, arche, brume et une lampe.
    if (info.index === 64) this.dressV179Pene(x, w, l, h);
    // v1.80 — LE CROISILLON (5-09 et 7-10) : liserés de la croix et des quatre couverts, halos, arche, brume et deux lampes ;
    // acier et kits existants, aucun shader neuf.
    if (layout === 'croisillon') this.dressV180Layout(x, w, l, h);
    // v1.80 — SALLE DU MASSICOT (3-05, niveau 24) : deux montants de massicot en fonte et cuivre, rails au sol, arche, brume et une lampe.
    if (info.index === 24) this.dressV180Massicot(x, w, l, h);
    // v1.81 — LE RÉDUIT (3-07 et 7-09) : liserés de l'enceinte en U et du banc, halos bleu nuit, arche, brume et deux lampes.
    if (layout === 'reduit') this.dressV181Layout(x, w, l, h);
    // v1.82 — LE CIRQUE (4-03 et 6-08) : plateaux d'or sur les six blocs, anneau central, arche, brume et deux lampes.
    if (layout === 'cirque') this.dressV182Layout(x, w, l, h);
    // v1.83 — LE CHAS (7-07 et 7-08) : linteau de cuivre à liseré vert-de-gris, liserés des piliers, seuil, brume et une lampe.
    if (layout === 'chas') this.dressV183Layout(x, w, l, h);
    // v1.84 — LE GRADIN (2-02 et 4-02) : rambardes de cuivre, nez de marche lumineux, halos, brume basse et une lampe.
    if (layout === 'gradin') this.dressV184Layout(x, w, l, h);
    // v1.85 — LE CARREFOUR (6-05 et 7-07) : liserés de seuil, plots, halos, brume basse et une lampe.
    if (layout === 'carrefour') this.dressV185Layout(x, w, l, h);
    // v1.86 — LE TRÉPIED (7-02 et 7-09) : liserés, halos, brume basse et une lampe.
    if (layout === 'trepied') this.dressV186Layout(x, w, l, h);
    // v1.87 — LA CLEF (7-07 et 7-10) : liserés de cuivre sur la tige et l'anneau, liserés vert-de-gris sur les dents, halos, brume basse et une lampe.
    if (layout === 'clef') this.dressV187Layout(x, w, l, h);
    // v1.88 — LE CADRAN (7-02 et 7-10) : liserés de cuivre et de patine sur le tour, aiguille, halos, brume basse et une lampe.
    if (layout === 'cadran') this.dressV188Layout(x, w, l, h);
    // v1.89 — LA PASSERELLE (5-10 et 6-08) : liserés de cuivre sur les garde-corps, de steel sur les piliers et le bloc d'ancrage, halos, brume basse et une lampe.
    if (layout === 'passerelle') this.dressV189Layout(x, w, l, h);
    // v1.90 — LE CHARIOT (3-03 et 3-07) : liserés de cuivre sur la caisse du chariot, de steel sur les moyeux et les brancards, halos, brume basse et une lampe.
    if (layout === 'chariot') this.dressV190Layout(x, w, l, h);
    // v1.91 — LA VOIE (3-02) : liserés de cuivre sur la caisse du wagonnet, d'acier sur les moyeux et les rails, halos, brume basse et une lampe.
    if (layout === 'voie') this.dressV191Layout(x, w, l, h);
    // v1.92 — LA BASCULE (7-04) : liserés de cuivre sur le fléau et le plateau, d'acier sur les contrepoids, halos, brume basse et une lampe.
    if (layout === 'bascule') this.dressV192Layout(x, w, l, h);
    // v1.93 — LA MEURTRIÈRE (7-06) : liserés d'acier sur le mur-bouclier, de cuivre sur les écrans de flanc, halos, brume basse et une lampe.
    if (layout === 'meurtriere') this.dressV193Layout(x, w, l, h);
    // v1.94 — LE CÉNOTAPHE (1-02 et 1-10) : liserés d'or sur le tombeau et les stèles, de cuivre sur les dés, halos et brume basse.
    if (layout === 'cenotaphe') this.dressV194Layout(x, w, l, h);
    // v1.95 — LE CHANDELIER (3-08 et 5-04) : liserés d'or sur le fût, de cuivre sur les coupes, halos et brume basse.
    if (layout === 'chandelier') this.dressV195Layout(x, w, l, h);
    // v1.96 — LA CITERNE (2-02 et 7-02) : liseré d'eau sur la cuve, liserés de cuivre sur les auges, halos et brume basse.
    if (layout === 'citerne') this.dressV196Layout(x, w, l, h);
    // v1.86 — passe visuelle : éclairage des couloirs — une lampe d'extrémité dans l'axe du COULOIR CENTRAL (layout couloir),
    // teintée selon l'ambiance. Aucun décor retiré, aucune collision, aucun chiffre de gameplay touché.
    if (layout === 'couloir') {
      const ambC = ambienceIndexForLevel(info.index);
      const colC =
        ambC === 0 ? 0xff9a70 : ambC === 1 ? 0x9ad8ff : ambC === 2 ? 0xffb060 : ambC === 3 ? 0xc8a0ff : ambC === 4 ? 0xffe6a8 : ambC === 5 ? 0x8af0e4 : ambC === 6 ? 0xffc080 : ambC === 8 ? 0xffb070 : ambC === 9 ? 0xffc890 : ambC === 10 ? 0xa8e8e0 : 0xbfe0ff;
      this.pulseLamp(this.buildLevel, x, Math.min(h - 1.6, 4.0), -l * 0.72, colC, 24, 26, 1.4);
    }
    // v1.85 — PASSE DE LISIBILITÉ des salles sombres (ambiances 8 à 11 : NUIT DE BRAISES ÉTOUFFÉES, REFLUX DE CUIVRE, SALLE
    // DES VOLANTS, SEUIL DE PATINE) : une lampe locale de salle au-dessus du passage central, teintée selon l'ambiance, pour
    // détacher le sol, les blocs et les silhouettes. Aucun décor retiré, aucune collision, aucun chiffre de gameplay touché.
    const ambV185 = ambienceIndexForLevel(info.index);
    if (ambV185 >= 8) {
      const fillV185 = ambV185 === 8 ? 0xffb070 : ambV185 === 9 ? 0xffc890 : ambV185 === 10 ? 0xa8e8e0 : 0xbfe0ff;
      this.pulseLamp(this.buildLevel, x, Math.min(h - 1.6, 4.0), -l * 0.34, fillV185, 22, 24, 1.35);
    }
    // v1.83 — SALLE DU VANTAIL (7-08, niveau 67) : deux battants de cuivre factices, seuil, arche, chaînes, brume et une lampe.
    if (info.index === 67) this.dressV183Vantail(x, w, l, h);
    // v1.81 — SALLE DU GOUFFRE (4-06, niveau 35) : deux rampes de pierre à liseré bleu nuit, rails au sol, arche, brume et une lampe.
    if (info.index === 35) this.dressV181Gouffre(x, w, l, h);
    // v1.82 — SALLE DU BALANCIER (6-04, niveau 53) : deux colonnes de cuivre à liseré or, bras factices, arche, brume et une lampe.
    if (info.index === 53) this.dressV182Balancier(x, w, l, h);
    // v1.69 — FORME : 5-09 LE SANCTUAIRE (niveau 48) seulement ; décor et lumière non solides, ni blocs ni ennemis.
    if (info.index === 48) this.dressV169Sanctuaire(x, w, l, h);
    // Dangers de salle (v1.22) : un type par chapitre, 1 à 2 par salle procédurale, à des emplacements
    // déterministes et sûrs (hors blocs de couverture, hors sas de départ et hors chambre du portail).
    {
      const kind = HAZARD_BY_CHAPTER[clamp(ch, 0, HAZARD_BY_CHAPTER.length - 1)]!;
      const hr = HAZARD_RADIUS[kind];
      const hCandidates: [number, number][] = [
        [x - Math.min(3.0, w * 0.3), -l * 0.34],
        [x + Math.min(3.0, w * 0.3), -l * 0.6],
        [x, -l * 0.62],
        [x - Math.min(2.6, w * 0.26), -l * 0.72],
      ];
      const want = l >= 26 ? 2 : 1;
      let placed = 0;
      // Repli (v1.22) : balayage déterministe de la salle si les emplacements types sont tous couverts par
      // une disposition (ex. LIGNE DES FORGES en 3-09) : au moins un danger par salle de chapitre est garanti.
      const fallbackCandidates: [number, number][] = [];
      // Balayage dense de la salle (du centre vers les murs, du milieu vers le fond), pas de 1 m :
      // passe entre les blocs des dispositions (couloir central, galeries, piliers, etc.).
      const fxOffsets: number[] = [0];
      for (let d = 1; d <= w * 0.5 - 0.8; d += 1) fxOffsets.push(d, -d);
      const fzLines: number[] = [];
      for (let fz = -l * 0.3; fz >= -l * 0.7; fz -= 1) fzLines.push(fz);
      for (let k = 0; k < fzLines.length; k++) {
        for (const dx of fxOffsets) fallbackCandidates.push([x + dx, fzLines[k]!]);
        const back = fzLines.length - 1 - k;
        if (back !== k) for (const dx of fxOffsets) fallbackCandidates.push([x + dx, fzLines[back]!]);
      }
      // Dernier recours : on relâche la marge autour des blocs (le danger reste au sol, visible).
      const allCandidates: [number, number, number][] = [];
      for (const c of [...hCandidates, ...fallbackCandidates]) allCandidates.push([c[0], c[1], hr + 0.5]);
      for (const c of fallbackCandidates) allCandidates.push([c[0], c[1], 0.9]);
      for (const c of fallbackCandidates) allCandidates.push([c[0], c[1], -10]);
      for (const [hx, hz, pad] of allCandidates) {
        if (placed >= want) break;
        if (inLayoutBlocks(blocks, hx, hz, pad)) continue;
        if (hz > -l * 0.24) continue;
        if (this.hazards.some((o) => o.level === info.index && Math.hypot(o.x - hx, o.z - hz) < (o.r + hr) * 1.6)) continue;
        this.chapterHazard(info.index, kind, hx, hz, (placed + info.index * 0.37) * 1.9);
        placed++;
        if (placed === 1) {
          // Une lampe à arc (légère, conservée en qualité BAS) signale le danger de loin.
          const lampColor = ch === 0 ? 0xff7a40 : ch === 1 ? 0xffc040 : ch === 2 ? 0xff8a40 : ch === 3 ? 0xb46cff : ch === 4 ? 0xffe08a : ch === 5 ? 0xffb070 : 0x7dffc8;
          this.pulseLamp(info.index, hx, 2.4, hz, lampColor, 30, 20, 2.2);
        }
      }
    }
    // v1.62 — DALLES À POINTES : danger à déclenchement, posé dans TROIS niveaux seulement (V162_POINTES_LEVELS :
    // 1-05 FONDERIE 09, 2-05 ARCHIVES FROIDES, 5-07 LE TRÔNE VIDE). Un seul par salle, au centre du passage, hors
    // blocs de la disposition et hors des autres dangers ; les dangers de chapitre restent inchangés.
    if (V162_POINTES_LEVELS.has(info.index)) {
      const pr = HAZARD_RADIUS.pointes;
      const pc: [number, number, number][] = [];
      for (const fz of [0.26, 0.48, 0.36, 0.58, 0.2]) {
        for (const dx of [0, 2, -2, 3.4, -3.4, 4.8, -4.8]) pc.push([x + dx, -l * fz, pr + 0.5]);
      }
      for (const c of [...pc]) pc.push([c[0], c[1], 0.9]);
      for (const [hx, hz, pad] of pc) {
        if (hz > -l * 0.2) continue;
        if (inLayoutBlocks(blocks, hx, hz, pad)) continue;
        if (this.hazards.some((o) => o.level === info.index && Math.hypot(o.x - hx, o.z - hz) < (o.r + pr) * 1.6)) continue;
        this.chapterHazard(info.index, 'pointes', hx, hz, 0);
        break;
      }
    }
    // Habillage approfondi des chapitres 1 à 5 (v1.22) : plus de props, tuyaux, décors de sol, fumée,
    // et une lampe à arc supplémentaire par chambre. Chapitre 6 : inchangé (v1.21).
    // v1.83 — la Machine-Monde (chapitre 6) reçoit aussi l'habillage approfondi (palier 5 déjà prévu dans dressChapterDeep),
    // sauf la 6-06 (55), salle de trame, qui garde son décor et son tirage.
    if (ch <= 4 || ch === COPPER_CHAPTER || (ch === MACHINE_CHAPTER && info.index !== 55)) this.dressChapterDeep(info, ch, blocks, rng);
    // v1.83 — PASSE VISUELLE des chapitres 6 LA MACHINE-MONDE (index 5, hors 6-06) et 7 LA PORTE DE CUIVRE (index 6) :
    // silhouette et éclairage des machines, usure des parois, lampe à arc au fond. Aucune collision, aucun décor retiré.
    if (ch === MACHINE_CHAPTER && info.index !== 55) this.dressV183Machine(info, x, w, l, h, blocks);
    // v1.93 — PASSE 3D POUSSÉE de LA MACHINE-MONDE (hors 6-06 LE CARILLON, salle de trame) : portique, conduites en trois hauteurs,
    // cheminées, trois rouages sur trois plans, éclairage tranché, brume basse et haute, poussière de salle. Aucune collision nouvelle.
    if (ch === MACHINE_CHAPTER && info.index !== 55) this.dressV193Machine(info, x, w, l, h, blocks);
    if (ch === COPPER_CHAPTER) this.dressV183Cuivre(info, x, w, l, h, blocks);
    // v1.96 — petite passe visuelle de LA PORTE DE CUIVRE : profondeur (portiques étagés, nervures), cuivre, braises.
    if (ch === COPPER_CHAPTER) this.dressV196Cuivre(info, x, w, l, h, blocks);
    // v1.84 — PASSE VISUELLE des chapitres 4 L'ABÎME (index 3) et 5 LE PANTHÉON (index 4) : colonnes de basalte et fissures
    // violette, colonnes de marbre doré et liserés d'or de la nef. Aucune collision nouvelle, aucun décor retiré.
    if (ch === 3) this.dressV184Abime(info, x, w, l, h, blocks);
    if (ch === PANTHEON_CHAPTER) this.dressV184Pantheon(info, x, w, l, h, blocks);
    const inLayout = (bx: number, bz: number, r: number): boolean => inLayoutBlocks(blocks, bx, bz, r);

    // Caisses et barils explosifs (jamais dans les blocs de la disposition).
    const crateN = 2 + Math.floor(rng() * 2);
    for (let i = 0; i < crateN; i++) {
      const s = 0.8 + rng() * 0.6;
      const side = rng() < 0.5 ? -1 : 1;
      let cz = -4 - rng() * (l - 9);
      for (let t = 0; t < 6 && inLayout(x + side * (w - 1.6), cz, s / 2 + 0.15); t++) cz = -4 - rng() * (l - 9);
      if (inLayout(x + side * (w - 1.6), cz, s / 2 + 0.15)) continue;
      this.solid(x + side * (w - 1.6), 0, cz, s, s, s, 'rust', true, 'crate');
    }
    const barrelN = 2 + Math.floor(rng() * 3);
    for (let i = 0; i < barrelN; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      let bz = -5 - rng() * (l - 11);
      for (let t = 0; t < 6 && inLayout(x + side * (w - 2.1), bz, 0.7); t++) bz = -5 - rng() * (l - 11);
      if (inLayout(x + side * (w - 2.1), bz, 0.7)) continue;
      const b = this.solid(x + side * (w - 2.1), 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }

    // Sang au sol : soin lent et style. Dans le couloir central, la flaque reste au milieu.
    const bloodR = 3.2 + rng() * 1.4;
    const bloodZ = layout === 'couloir' ? -l * 0.45 : -l * (0.42 + rng() * 0.14);
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(bloodR, 20),
      new THREE.MeshBasicMaterial({ color: 0x8a050c, transparent: true, opacity: 0.65, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, bloodZ);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    // À l'Abîme, le sang soigne davantage (8 PV au lieu de 5) ; au Panthéon, 9 PV ; à la Machine-Monde, 10 PV.
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, bloodZ), radius: bloodR, heal: ch >= MACHINE_CHAPTER ? 10 : ch >= PANTHEON_CHAPTER ? 9 : ch === 3 ? 8 : 5 });

    // Deux lumières par zone, activées uniquement quand le niveau est sélectionné.
    const l1 = new THREE.PointLight(theme.panel2, 60, 36, 1.7);
    l1.position.set(x, h - 1.4, -l * 0.4);
    l1.visible = false;
    this.group.add(l1);
    const l2 = new THREE.PointLight(theme.panel, 40, 28, 1.7);
    l2.position.set(x, 4, -l - 7);
    l2.visible = false;
    this.group.add(l2);
    // Les lampes à arc de la Machine-Monde (pulseLamp) sont déjà dans la liste : on les garde.
    this.procLights.set(info.index, [...(this.procLights.get(info.index) ?? []), l1, l2]);
    // v1.43 : relief réel des chapitres 1 à 3 (corniches, tuyaux, niches à lampe, seuils, grilles, poutres).
    this.dressChapterRelief(x, w, l, h, ch, blocks, theme.panel, theme.panel2);

    // Chambre du portail.
    const ex = -l - 9;
    this.floor(x - 6, x + 6, -l - 14, -l, 0, theme.chamber);
    this.ceiling(x - 6, x + 6, -l - 14, -l, 6, 'concrete');
    this.wallX(x - 6, -l - 14, -l, 0, 6, theme.chamber);
    this.wallX(x + 6, -l - 14, -l, 0, 6, theme.chamber);
    this.wallZ(-l - 14, x - 6, x + 6, 0, 6, theme.chamber);
    this.ceilLight(x, 5.72, ex, theme.portal, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -l - 14, -l, 0, 5.8, 2.8, 'steel');
    this.ribsAtX(x + 5.52, -l - 14, -l, 0, 5.8, 2.8, 'steel');
    this.floorBand(x - 6, x - 5.55, -l - 14, -l, 'hazard');
    this.floorBand(x + 5.55, x + 6, -l - 14, -l, 'hazard');
    this.floorBand(x - 6, x + 6, -l - 14, -l - 13.55, 'hazard');
    this.lightBar(x - 1.92, 0.04, ex, 0.08, 0.02, 11, theme.portal, 0.55);
    this.lightBar(x + 1.92, 0.04, ex, 0.08, 0.02, 11, theme.portal, 0.55);
    this.lightBar(x, 0.04, -l - 13.55, 3.8, 0.02, 0.08, theme.panel2, 0.5);
    this.addGlow(x, 3.0, -l - 12.8, theme.portal, 6.4, 5.2, 0.26);
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: theme.portal, transparent: true, opacity: 0.55 }),
    );
    arch.position.set(x, 2.2, -l - 13.55);
    this.group.add(arch);

    // Porte scellée, cadre et portail de sortie.
    const gate = this.solid(x, 0, -l, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    this.solid(x - 3.55, 0, -l + 0.65, 0.9, 6.5, 0.6, theme.chamber, false);
    this.solid(x + 3.55, 0, -l + 0.65, 0.9, 6.5, 0.6, theme.chamber, false);
    this.solid(x, 6.25, -l + 0.65, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -l + 0.97, 0.08, 5.8, 0.08, theme.panel);
    this.lightBar(x + 3.06, 3.15, -l + 0.97, 0.08, 5.8, 0.08, theme.panel);
    this.lightBar(x, 5.9, -l + 0.97, 6.0, 0.08, 0.08, theme.panel2);
    this.addGlow(x, 3.3, -l + 0.8, theme.panel2, 5.4, 4.2, 0.24);
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: theme.portal, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, ex);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: info.index,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, ex),
      solved: false,
      bossFired: false,
      bossDead: false,
      completed: false,
      order: p.order,
      next: 0,
    };
    this.puzzles.set(info.index, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - w + 1.15, 2.2, -l * 0.3), colors[0]);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + w - 1.15, 2.2, -l * 0.64), colors[1]);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -l + 1.7), colors[2]);

    this.addCheckpoint(new THREE.Vector3(x, 0, 3.4), 0, 0, false);
    this.levelDoors.set(info.index, [
      { id: 'sas', label: MIRROR_DOOR_LABELS.sas, x, z: 0, halfWidth: 2.8 },
      { id: 'scellee', label: MIRROR_DOOR_LABELS.scellee, x, z: -l, halfWidth: 3.4 },
    ]);
  }

  // ------------------------------------------------------------- LE COFFRE
  private buildVault(): void {
    const x = 80;
    // Sas d'entrée.
    this.floor(x - 4, x + 4, 0, 17, 0, 'steel');
    this.ceiling(x - 4, x + 4, 0, 17, 4.6);
    this.wallX(x - 4, 0, 17, 0, 4.6);
    this.wallX(x + 4, 0, 17, 0, 4.6);
    this.wallZ(17, x - 4, x + 4, 0, 4.6);
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6);
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6);
    this.light(new THREE.Vector3(x, 3.8, 8), 0xffd8a8, 24, 16);
    this.decoPipe(x - 3.5, 3.6, 8, 12, 0.12, 'z');
    this.decoPipe(x + 3.5, 3.9, 8, 12, 0.08, 'z');
    // Sas du Coffre : métal bleu, liserés froids et enseigne.
    this.ceilLight(x, 4.5, 13, 0xbfe0ff, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 6.8, 0xffd28a, 1.9, 'x', 0.95);
    this.ceilLight(x, 4.5, 3, 0x5ab8ff, 1.6, 'x', 0.8);
    this.ribsAtX(x - 3.85, 2.7, 17, 0, 4.35, 2.6, 'tile');
    this.ribsAtX(x + 3.85, 2.7, 17, 0, 4.35, 2.6, 'tile');
    this.solid(x - 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(x + 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.floorBand(x - 4, x + 4, 2.2, 2.65, 'hazard');
    this.floorBand(x - 3.25, x - 2.95, 3, 16.4, 'steel');
    this.floorBand(x + 2.95, x + 3.25, 3, 16.4, 'steel');
    this.lightBar(x, 0.036, 9.5, 0.05, 0.02, 11.5, 0x4ab8ff, 0.32);
    this.wallSign('LE COFFRE', x + 3.86, 3.05, 9.8, 0x6ac8ff, 2.9, -Math.PI / 2, 'SECTEUR 02 // ACCÈS');
    this.addGlow(x, 2.6, 2.4, 0x4ab0ff, 3.4, 3.4, 0.22);

    // Salle du coffre.
    this.floor(x - 12, x + 12, -26, 0, 0);
    this.ceiling(x - 12, x + 12, -26, 0, 10);
    this.wallX(x - 12, -26, 0, 0, 10);
    this.wallX(x + 12, -26, 0, 0, 10);
    this.wallZ(0, x - 12, x - 2.5, 0, 10);
    this.wallZ(0, x + 2.5, x + 12, 0, 10);
    this.wallZ(-26, x - 12, x - 3, 0, 10);
    this.wallZ(-26, x + 3, x + 12, 0, 10);
    this.light(new THREE.Vector3(x, 8, -8), 0xffc890, 50, 26);
    this.light(new THREE.Vector3(x - 8, 4, -20), 0xff4020, 20, 14);
    this.light(new THREE.Vector3(x + 8, 4, -20), 0x60a0ff, 20, 14);
    this.decoPipe(x - 11.4, 4, -13, 22, 0.16, 'z');
    this.decoPipe(x + 11.4, 6, -13, 22, 0.12, 'z');
    this.dressHall(x, 11.5, -26, 0, 10, 1, { arches: 2, pillars: false, seed: 110 });
    // Salle du coffre : tôles bleues, poutres, dallage central et lunaires.
    for (let z = -4; z >= -24; z -= 5) this.roofBeam(x, 9.55, z, 23.6, 'steel');
    this.ribsAtX(x - 11.52, -26, 0, 0, 9.5, 4, 'tile');
    this.ribsAtX(x + 11.52, -26, 0, 0, 9.5, 4, 'tile');
    this.solid(x - 11.45, 1.15, -13, 0.14, 0.24, 25, 'steel', false);
    this.solid(x + 11.45, 1.15, -13, 0.14, 0.24, 25, 'steel', false);
    this.ceilLight(x, 9.72, -6, 0xffe0b0, 3.6, 'x', 1.05);
    this.ceilLight(x - 7, 9.72, -15, 0x7ac8ff, 3.0, 'z', 0.95);
    this.ceilLight(x + 7, 9.72, -15, 0xffc070, 3.0, 'z', 0.95);
    this.ceilLight(x, 9.72, -22, 0xffd8a0, 3.2, 'x', 1);
    this.floorBand(x - 12, x - 11.5, -26, 0, 'hazard');
    this.floorBand(x + 11.5, x + 12, -26, 0, 'hazard');
    this.floorBand(x - 12, x + 12, -26, -25.55, 'hazard');
    this.floorBand(x - 12, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + 12, -0.45, 0, 'hazard');
    this.floorBand(x - 7, x + 7, -23.5, -14.5, 'tile');
    this.floorBand(x - 7.25, x + 7.25, -23.75, -23.5, 'hazard');
    this.floorBand(x - 7.25, x + 7.25, -14.5, -14.25, 'hazard');
    this.floorBand(x - 7.25, x - 7, -23.5, -14.5, 'hazard');
    this.floorBand(x + 7, x + 7.25, -23.5, -14.5, 'hazard');
    this.lightBar(x - 10.9, 0.036, -13, 0.07, 0.02, 24.5, 0x3aa8e8, 0.4);
    this.lightBar(x + 10.9, 0.036, -13, 0.07, 0.02, 24.5, 0xe0a040, 0.4);
    this.wallSign('LE COFFRE', x, 7.75, -25.62, 0xffc040, 5.6, 0, 'TROIS SCEAUX // UN PORTAIL');
    this.wallSign('SECTEUR 02', x - 11.53, 5.3, -13, 0x6ac8ff, 4.6, Math.PI / 2, 'CHAMBRE FORTE');
    // Cadre monumental de la porte verrouillée.
    this.solid(x - 3.55, 0, -25.35, 0.9, 6.5, 0.6, 'tile', false);
    this.solid(x + 3.55, 0, -25.35, 0.9, 6.5, 0.6, 'tile', false);
    this.solid(x, 6.25, -25.35, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -25.03, 0.08, 5.8, 0.08, 0x67d0ff);
    this.lightBar(x + 3.06, 3.15, -25.03, 0.08, 5.8, 0.08, 0x67d0ff);
    this.lightBar(x, 5.9, -25.03, 6.0, 0.08, 0.08, 0xffc040);
    this.addGlow(x, 3.3, -25.2, 0xffb040, 5.4, 4.2, 0.24);

    // Chambre du portail : tôles bleues, liserés cyan.
    this.floor(x - 6, x + 6, -40, -26, 0, 'tile');
    this.ceiling(x - 6, x + 6, -40, -26, 6);
    this.wallX(x - 6, -40, -26, 0, 6, 'tile');
    this.wallX(x + 6, -40, -26, 0, 6, 'tile');
    this.wallZ(-40, x - 6, x + 6, 0, 6, 'tile');
    this.light(new THREE.Vector3(x, 4.5, -33), 0x60d0ff, 30, 18);
    this.ceilLight(x, 5.72, -33, 0x7ad8ff, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -40, -26, 0, 5.8, 2.8, 'steel');
    this.ribsAtX(x + 5.52, -40, -26, 0, 5.8, 2.8, 'steel');
    this.ribsAtZ(-39.52, x - 6, x + 6, 0, 5.8, 3, 'steel');
    this.floorBand(x - 6, x - 5.55, -40, -26, 'hazard');
    this.floorBand(x + 5.55, x + 6, -40, -26, 'hazard');
    this.floorBand(x - 6, x + 6, -40, -39.55, 'hazard');
    this.floorBand(x - 1.9, x + 1.9, -39.7, -30.6, 'steel');
    this.lightBar(x - 1.92, 0.04, -35.2, 0.08, 0.02, 8.6, 0x66d8ff, 0.55);
    this.lightBar(x + 1.92, 0.04, -35.2, 0.08, 0.02, 8.6, 0x66d8ff, 0.55);
    this.lightBar(x, 0.04, -39.55, 3.8, 0.02, 0.08, 0xffd070, 0.5);
    this.addGlow(x, 3.0, -38.8, 0x4ac8ff, 6.4, 5.2, 0.24);
    const gateArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0x4aa8d8, transparent: true, opacity: 0.55 }),
    );
    gateArch.position.set(x, 2.2, -39.55);
    this.group.add(gateArch);

    // Porte verrouillée et portail de sortie.
    const gate = this.solid(x, 0, -26, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x60d0ff, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, -35);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: 10,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, -35),
      solved: false,
      bossFired: false,
      bossDead: false,
      completed: false,
      order: null,
      next: 0,
    };
    this.puzzles.set(10, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - 11.6, 2.2, -8), 0xff3020);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + 11.6, 2.2, -8), 0x40a0ff);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -24.8), 0xffd040);

    // Caisses, plateformes et sang.
    for (let i = 0; i < 6; i++) {
      const s = rand(0.8, 1.5);
      this.solid(x + rand(-9, 9), 0, rand(-22, -4), s, s, s, 'rust', true, 'crate');
    }
    this.solid(x - 6, 0, -14, 3, 1.2, 3, 'steel');
    this.solid(x + 6, 0, -18, 3, 1.2, 3, 'steel');
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(4, 18),
      new THREE.MeshBasicMaterial({ color: 0x8a050c, transparent: true, opacity: 0.7, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, -12);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, -12), radius: 4, heal: 5 });
  }

  // ----------------------------------------------------------- LA FOURNAISE
  private buildFurnace(): void {
    const x = 160;
    // Sas d'entrée.
    this.floor(x - 4, x + 4, 0, 17, 0, 'steel');
    this.ceiling(x - 4, x + 4, 0, 17, 4.6);
    this.wallX(x - 4, 0, 17, 0, 4.6);
    this.wallX(x + 4, 0, 17, 0, 4.6);
    this.wallZ(17, x - 4, x + 4, 0, 4.6);
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6);
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6);
    this.light(new THREE.Vector3(x, 3.8, 8), 0xffb080, 24, 16);
    this.decoPipe(x - 3.5, 3.6, 8, 12, 0.12, 'z');
    // Sas de la Fournaise : lumière de braise et plaques chauffées.
    this.ceilLight(x, 4.5, 13, 0xffb070, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 6.8, 0xff6a30, 1.9, 'x', 1);
    this.ceilLight(x, 4.5, 3, 0xff4a20, 1.6, 'x', 0.85);
    this.ribsAtX(x - 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(x + 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.solid(x - 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(x + 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.floorBand(x - 4, x + 4, 2.2, 2.65, 'hazard');
    this.floorBand(x - 2.9, x - 2.62, 3, 16.4, 'hazard');
    this.floorBand(x + 2.62, x + 2.9, 3, 16.4, 'hazard');
    this.lightBar(x, 0.036, 9.5, 0.05, 0.02, 11.5, 0xff6a20, 0.36);
    this.wallSign('LA FOURNAISE', x + 3.86, 3.05, 9.8, 0xff7030, 3.1, -Math.PI / 2, 'SECTEUR 03 // ACCÈS');
    this.addGlow(x, 2.6, 2.4, 0xff5a20, 3.6, 3.6, 0.25);

    // Arène de la fournaise : basalte, lave et tôles chauffées.
    this.floor(x - 15, x + 15, -30, 0, 0, 'ember');
    this.ceiling(x - 15, x + 15, -30, 0, 14);
    this.wallX(x - 15, -30, 0, 0, 14, 'ember');
    this.wallX(x + 15, -30, 0, 0, 14, 'ember');
    this.wallZ(0, x - 15, x - 2.5, 0, 14, 'ember');
    this.wallZ(0, x + 2.5, x + 15, 0, 14, 'ember');
    this.wallZ(-30, x - 15, x - 3, 0, 14, 'ember');
    this.wallZ(-30, x + 3, x + 15, 0, 14, 'ember');
    this.light(new THREE.Vector3(x, 11, -12), 0xff4020, 80, 38);
    this.light(new THREE.Vector3(x - 10, 6, -22), 0xffc080, 30, 20);
    this.light(new THREE.Vector3(x + 10, 6, -22), 0xffc080, 30, 20);
    this.decoPipe(x - 14.4, 5, -15, 26, 0.18, 'z');
    this.decoPipe(x + 14.4, 8, -15, 26, 0.14, 'z');
    this.dressHall(x, 14.5, -30, 0, 14, 2, { arches: 3, pillars: false, seed: 120 });
    // Charpente et nervures.
    for (let z = -4; z >= -28; z -= 6) this.roofBeam(x, 13.55, z, 29.6, 'steel');
    this.ribsAtX(x - 14.56, -30, 0, 0, 13.5, 4.5, 'steel');
    this.ribsAtX(x + 14.56, -30, 0, 0, 13.5, 4.5, 'steel');
    this.solid(x - 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.solid(x + 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.ceilLight(x, 13.72, -6, 0xffb070, 3.4, 'z', 1.05);
    this.ceilLight(x, 13.72, -15, 0xff5a30, 4.0, 'x', 1.15);
    this.ceilLight(x, 13.72, -25, 0xffc070, 3.4, 'x', 1.05);
    this.ceilLight(x - 10, 13.72, -15, 0xff8a40, 3.0, 'z', 0.95);
    this.ceilLight(x + 10, 13.72, -15, 0xff8a40, 3.0, 'z', 0.95);
    // Sol : passage central en acier, bordures de danger et canaux de lave.
    this.floorBand(x - 3.3, x + 3.3, -29.4, -1.2, 'steel');
    this.floorBand(x - 3.55, x - 3.3, -29.4, -1.2, 'hazard');
    this.floorBand(x + 3.3, x + 3.55, -29.4, -1.2, 'hazard');
    this.floorBand(x - 15, x - 14.55, -30, 0, 'hazard');
    this.floorBand(x + 14.55, x + 15, -30, 0, 'hazard');
    this.floorBand(x - 15, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + 15, -0.45, 0, 'hazard');
    for (const side of [-1, 1]) {
      const cx = x + side * 11.7;
      this.floorBand(cx - 1.4, cx + 1.4, -27.5, -4.2, 'hazard');
      this.lightBar(cx, 0.045, -15.8, 1.9, 0.02, 22.6, 0xff4a12, 0.78);
      this.lightBar(cx, 0.056, -15.8, 0.85, 0.02, 22.6, 0xffb64a, 0.8);
      this.lightBar(cx, 0.064, -15.8, 0.25, 0.02, 22.6, 0xfff0b0, 0.8);
      for (const gz of [-6, -12, -18, -24]) this.addGlow(cx, 1.1, gz, 0xff5a20, 6.5, 3.4, 0.32);
    }
    this.wallSign('LA FOURNAISE', x, 8.5, -29.62, 0xff7030, 5.8, 0, 'BLEU → ROUGE → JAUNE');
    this.wallSign('SECTEUR 03', x - 14.53, 6.4, -15, 0xff8a50, 5.0, Math.PI / 2, 'FOURNAISE // ARÈNE');

    // Chambre du portail : basalte et or fondu.
    this.floor(x - 6, x + 6, -44, -30, 0, 'ember');
    this.ceiling(x - 6, x + 6, -44, -30, 6);
    this.wallX(x - 6, -44, -30, 0, 6, 'concrete');
    this.wallX(x + 6, -44, -30, 0, 6, 'concrete');
    this.wallZ(-44, x - 6, x + 6, 0, 6, 'concrete');
    this.light(new THREE.Vector3(x, 4.5, -37), 0xffd040, 30, 18);
    this.ceilLight(x, 5.72, -37, 0xffd060, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -44, -30, 0, 5.8, 2.8, 'ember');
    this.ribsAtX(x + 5.52, -44, -30, 0, 5.8, 2.8, 'ember');
    this.ribsAtZ(-43.52, x - 6, x + 6, 0, 5.8, 3, 'ember');
    this.floorBand(x - 6, x - 5.55, -44, -30, 'hazard');
    this.floorBand(x + 5.55, x + 6, -44, -30, 'hazard');
    this.floorBand(x - 6, x + 6, -44, -43.55, 'hazard');
    this.lightBar(x - 1.92, 0.04, -37, 0.08, 0.02, 11, 0xffb030, 0.55);
    this.lightBar(x + 1.92, 0.04, -37, 0.08, 0.02, 11, 0xffb030, 0.55);
    this.addGlow(x, 3.0, -42.8, 0xffb030, 6.6, 5.4, 0.28);
    const gateArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xd8a030, transparent: true, opacity: 0.55 }),
    );
    gateArch.position.set(x, 2.2, -43.55);
    this.group.add(gateArch);

    const gate = this.solid(x, 0, -30, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xffd040, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, -39);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: 20,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, -39),
      solved: false,
      bossFired: false,
      bossDead: false,
      completed: false,
      order: [1, 0, 2],
      next: 0,
    };
    this.puzzles.set(20, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - 14.6, 2.2, -8), 0xff3020);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + 14.6, 2.2, -8), 0x40a0ff);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -28.8), 0xffd040);
    // Cadre de la porte scellée.
    this.solid(x - 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'ember', false);
    this.solid(x + 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'ember', false);
    this.solid(x, 6.25, -29.35, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, 0xff7a30);
    this.lightBar(x + 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, 0xff7a30);
    this.lightBar(x, 5.9, -29.03, 6.0, 0.08, 0.08, 0xffd040);
    this.addGlow(x, 3.3, -29.1, 0xff7a30, 5.6, 4.4, 0.26);

    // Piliers, barils, caisses et sang.
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const px = x + Math.cos(a) * 9;
      const pz = -15 + Math.sin(a) * 9;
      this.solid(px, 0, pz, 2, 7, 2, 'concrete');
      this.solid(px, 0, pz, 2.35, 0.45, 2.35, 'steel', false);
      this.solid(px, 6.7, pz, 2.35, 0.4, 2.35, 'steel', false);
      this.lightBar(px, 6.55, pz, 2.05, 0.08, 2.05, 0xff6a28);
      this.addGlow(px, 5.4, pz, 0xff5a24, 4.4, 4.4, 0.24);
      this.floorBand(px - 1.35, px + 1.35, pz - 1.35, pz + 1.35, 'hazard');
    }
    for (const [bx, bz] of [[x - 11, -6], [x + 11, -6], [x - 11, -24], [x + 11, -24]] as [number, number][]) {
      const b = this.solid(bx, 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }
    for (let i = 0; i < 5; i++) {
      const s = rand(0.8, 1.4);
      this.solid(x + rand(-12, 12), 0, rand(-27, -3), s, s, s, 'rust', true, 'crate');
    }
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(6, 22),
      new THREE.MeshBasicMaterial({ color: 0x8c050c, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, -15);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, -15), radius: 6, heal: 6 });
    for (let i = 0; i < 6; i++) this.steamVents.push(new THREE.Vector3(x + rand(-12, 12), 0.1, rand(-28, -2)));
  }

  // --------------------------------------------------------------- L'ABÎME
  // Zone historique du 4e chapitre (niveau 30) : arène d'obsidienne, halos
  // tournants au-dessus du sang et trois sceaux magenta / violet / turquoise.
  private buildAbyss(): void {
    const x = HANDCRAFTED_X[3]!;
    const VIOLET = 0xb46cff;
    const TEAL = 0x45f0d0;
    const MAGENTA = 0xff40a0;
    // Sas d'entrée.
    this.floor(x - 4, x + 4, 0, 17, 0, 'steel');
    this.ceiling(x - 4, x + 4, 0, 17, 4.6);
    this.wallX(x - 4, 0, 17, 0, 4.6, 'abyss');
    this.wallX(x + 4, 0, 17, 0, 4.6, 'abyss');
    this.wallZ(17, x - 4, x + 4, 0, 4.6, 'abyss');
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6, 'abyss');
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6, 'abyss');
    this.light(new THREE.Vector3(x, 3.8, 8), 0xb8a0ff, 24, 16);
    this.decoPipe(x - 3.5, 3.6, 8, 12, 0.12, 'z');
    this.ceilLight(x, 4.5, 13, 0xcfb0ff, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 6.8, VIOLET, 1.9, 'x', 1);
    this.ceilLight(x, 4.5, 3, TEAL, 1.6, 'x', 0.85);
    this.ribsAtX(x - 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(x + 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.solid(x - 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(x + 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.floorBand(x - 4, x + 4, 2.2, 2.65, 'hazard');
    this.floorBand(x - 2.9, x - 2.62, 3, 16.4, 'hazard');
    this.floorBand(x + 2.62, x + 2.9, 3, 16.4, 'hazard');
    this.lightBar(x, 0.036, 9.5, 0.05, 0.02, 11.5, VIOLET, 0.42);
    this.wallSign('L’ABÎME', x + 3.86, 3.05, 9.8, 0xcf9bff, 3.0, -Math.PI / 2, 'SECTEUR 04 // ACCÈS');
    this.addGlow(x, 2.6, 2.4, VIOLET, 3.8, 3.8, 0.26);

    // Arène de l'Abîme : obsidienne, veines violettes et halos cyan.
    this.floor(x - 15, x + 15, -30, 0, 0, 'abyss');
    this.ceiling(x - 15, x + 15, -30, 0, 15, 'concrete');
    this.wallX(x - 15, -30, 0, 0, 15, 'abyss');
    this.wallX(x + 15, -30, 0, 0, 15, 'abyss');
    this.wallZ(0, x - 15, x - 2.5, 0, 15, 'abyss');
    this.wallZ(0, x + 2.5, x + 15, 0, 15, 'abyss');
    this.wallZ(-30, x - 15, x - 3, 0, 15, 'abyss');
    this.wallZ(-30, x + 3, x + 15, 0, 15, 'abyss');
    this.light(new THREE.Vector3(x, 12, -14), VIOLET, 90, 42);
    this.light(new THREE.Vector3(x - 10, 6, -22), TEAL, 34, 22);
    this.light(new THREE.Vector3(x + 10, 6, -22), 0xff5ac0, 30, 22);
    this.light(new THREE.Vector3(x, 7, -4), 0x9a8aff, 30, 22);
    for (let z = -4; z >= -28; z -= 6) this.roofBeam(x, 14.55, z, 29.6, 'steel');
    this.ribsAtX(x - 14.56, -30, 0, 0, 14.5, 4.5, 'steel');
    this.ribsAtX(x + 14.56, -30, 0, 0, 14.5, 4.5, 'steel');
    this.solid(x - 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.solid(x + 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.ceilLight(x, 14.72, -6, 0xc8a8ff, 3.4, 'x', 1.05);
    this.ceilLight(x, 14.72, -15, TEAL, 4.0, 'x', 1.1);
    this.ceilLight(x, 14.72, -25, VIOLET, 3.4, 'x', 1.05);
    this.ceilLight(x - 9.5, 14.72, -15, VIOLET, 3.0, 'z', 0.95);
    this.ceilLight(x + 9.5, 14.72, -15, MAGENTA, 3.0, 'z', 0.95);
    // Sol : passage central en acier, bordures de danger et veines lumineuses.
    this.floorBand(x - 3.3, x + 3.3, -29.4, -1.2, 'steel');
    this.floorBand(x - 3.55, x - 3.3, -29.4, -1.2, 'hazard');
    this.floorBand(x + 3.3, x + 3.55, -29.4, -1.2, 'hazard');
    this.floorBand(x - 15, x - 14.55, -30, 0, 'hazard');
    this.floorBand(x + 14.55, x + 15, -30, 0, 'hazard');
    this.floorBand(x - 15, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + 15, -0.45, 0, 'hazard');
    this.lightBar(x, 0.045, -15.4, 0.1, 0.02, 25, VIOLET, 0.5);
    this.lightBar(x, 0.05, -15.4, 0.04, 0.02, 25, 0x8af0ff, 0.55);
    this.lightBar(x - 7.5, 0.045, -15, 13.5, 0.02, 0.08, TEAL, 0.4);
    this.lightBar(x + 7.5, 0.045, -15, 13.5, 0.02, 0.08, MAGENTA, 0.4);
    this.dressHall(x, 14.5, -30, 0, 15, 3, { arches: 3, pillars: false, seed: 130 });
    // Grands cercles runiques au sol (autour de la flaque de sang).
    for (const [r0, r1, col, op] of [[6.9, 7.06, VIOLET, 0.55], [8.3, 8.42, TEAL, 0.42], [10.6, 10.74, MAGENTA, 0.36]] as [number, number, number, number][]) {
      const rune = new THREE.Mesh(
        new THREE.RingGeometry(r0, r1, 56),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      );
      rune.rotation.x = -Math.PI / 2;
      rune.position.set(x, 0.052, -15);
      this.group.add(rune);
    }
    // Halos tournants au-dessus de l'arène (l'œil de l'Abîme).
    const halo = new THREE.Group();
    for (const [radius, tube, col, tilt] of [[4.6, 0.11, VIOLET, 0], [3.2, 0.08, TEAL, 0.5], [2.1, 0.06, MAGENTA, -0.6]] as [number, number, number, number][]) {
      const ringMesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 40),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      ringMesh.rotation.x = Math.PI / 2 + tilt;
      halo.add(ringMesh);
    }
    halo.position.set(x, 11.4, -15);
    this.group.add(halo);
    this.spinners.push({ obj: halo, speed: 0.32 });
    this.addGlow(x, 10.6, -15, VIOLET, 12, 8, 0.24);
    this.wallSign('L’ABÎME', x, 8.6, -29.62, 0xcf9bff, 5.8, 0, 'MAGENTA → VIOLET → TURQUOISE');
    this.wallSign('SECTEUR 04', x - 14.53, 6.6, -15, 0xbf9bff, 5.0, Math.PI / 2, 'ABÎME // ARÈNE');

    // Monolithes (piliers) autour de l'arène.
    for (const [px, pz] of [[-8.4, -6.6], [8.4, -6.6], [-8.4, -23.4], [8.4, -23.4]] as [number, number][]) {
      const mx = x + px;
      this.solid(mx, 0, pz, 1.9, 8.2, 1.9, 'abyss');
      this.solid(mx, 0, pz, 2.2, 0.42, 2.2, 'steel', false);
      this.solid(mx, 7.8, pz, 2.2, 0.42, 2.2, 'steel', false);
      this.lightBar(mx, 7.68, pz, 1.3, 0.1, 1.3, px < 0 ? TEAL : MAGENTA);
      this.lightBar(mx, 4.1, pz + 0.98, 0.14, 5.6, 0.06, px < 0 ? TEAL : MAGENTA);
      this.addGlow(mx, 6.4, pz, px < 0 ? TEAL : VIOLET, 4.6, 4.6, 0.24);
      this.floorBand(mx - 1.35, mx + 1.35, pz - 1.35, pz + 1.35, 'hazard');
    }
    // Barils explosifs et caisses.
    for (const [bx, bz] of [[x - 12.2, -5.5], [x + 12.2, -5.5], [x - 12.2, -24.5], [x + 12.2, -24.5]] as [number, number][]) {
      const b = this.solid(bx, 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }
    for (let i = 0; i < 5; i++) {
      const s = rand(0.8, 1.4);
      const cx = x + (i % 2 === 0 ? -1 : 1) * rand(11, 13);
      this.solid(cx, 0, rand(-26, -4), s, s, s, 'rust', true, 'crate');
    }
    // Sang au centre : soin et style.
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(6.4, 24),
      new THREE.MeshBasicMaterial({ color: 0x8c050c, transparent: true, opacity: 0.6, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, -15);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, -15), radius: 6.4, heal: 6 });

    // Chambre du portail : obsidienne et lueur cyan.
    this.floor(x - 6, x + 6, -44, -30, 0, 'abyss');
    this.ceiling(x - 6, x + 6, -44, -30, 6);
    this.wallX(x - 6, -44, -30, 0, 6, 'abyss');
    this.wallX(x + 6, -44, -30, 0, 6, 'abyss');
    this.wallZ(-44, x - 6, x + 6, 0, 6, 'abyss');
    this.light(new THREE.Vector3(x, 4.5, -37), TEAL, 30, 18);
    this.ceilLight(x, 5.72, -37, 0x7af0e0, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -44, -30, 0, 5.8, 2.8, 'steel');
    this.ribsAtX(x + 5.52, -44, -30, 0, 5.8, 2.8, 'steel');
    this.ribsAtZ(-43.52, x - 6, x + 6, 0, 5.8, 3, 'steel');
    this.floorBand(x - 6, x - 5.55, -44, -30, 'hazard');
    this.floorBand(x + 5.55, x + 6, -44, -30, 'hazard');
    this.floorBand(x - 6, x + 6, -44, -43.55, 'hazard');
    this.lightBar(x - 1.92, 0.04, -37, 0.08, 0.02, 11, TEAL, 0.55);
    this.lightBar(x + 1.92, 0.04, -37, 0.08, 0.02, 11, TEAL, 0.55);
    this.lightBar(x, 0.04, -43.55, 3.8, 0.02, 0.08, VIOLET, 0.55);
    this.addGlow(x, 3.0, -42.8, VIOLET, 6.6, 5.4, 0.28);
    const gateArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0x8a6ad8, transparent: true, opacity: 0.55 }),
    );
    gateArch.position.set(x, 2.2, -43.55);
    this.group.add(gateArch);

    const gate = this.solid(x, 0, -30, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xc878ff, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, -39);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: 30,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, -39),
      solved: false,
      bossFired: false,
      bossDead: false,
      completed: false,
      order: [2, 0, 1],
      next: 0,
    };
    this.puzzles.set(30, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - 14.6, 2.2, -8), VIOLET);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + 14.6, 2.2, -8), TEAL);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -28.8), MAGENTA);
    // Cadre de la porte scellée.
    this.solid(x - 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'abyss', false);
    this.solid(x + 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'abyss', false);
    this.solid(x, 6.25, -29.35, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, VIOLET);
    this.lightBar(x + 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, VIOLET);
    this.lightBar(x, 5.9, -29.03, 6.0, 0.08, 0.08, TEAL);
    this.addGlow(x, 3.3, -29.1, VIOLET, 5.6, 4.4, 0.26);
    for (let i = 0; i < 5; i++) this.steamVents.push(new THREE.Vector3(x + rand(-12, 12), 0.1, rand(-28, -2)));
    this.addCheckpoint(new THREE.Vector3(x, 0, 3.4), 0, 0, false);
  }

  // ------------------------------------------------------------ LE PANTHÉON
  // Chapitre 5 (post-game) : cathédrale d'ivoire et d'or bâtie au-dessus de l'Abîme.
  // Sas, nef de 30 m (arène du boss), chambre du portail, trois sceaux (jaune, rose, turquoise)
  // et un crâne d'or sur une plateforme latérale.
  private buildPantheon(): void {
    const x = HANDCRAFTED_X[4]!;
    const GOLD = 0xffd870;
    const IVORY = 0xfff2d8;
    const ROSE = 0xff9ad0;
    const TEAL = 0x40ffd0;
    // Sas d'entrée : marbre clair et liseré d'or.
    this.floor(x - 4, x + 4, 0, 17, 0, 'tile');
    this.ceiling(x - 4, x + 4, 0, 17, 4.6);
    this.wallX(x - 4, 0, 17, 0, 4.6, 'tile');
    this.wallX(x + 4, 0, 17, 0, 4.6, 'tile');
    this.wallZ(17, x - 4, x + 4, 0, 4.6, 'tile');
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6, 'tile');
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6, 'tile');
    this.light(new THREE.Vector3(x, 3.8, 8), IVORY, 24, 16);
    this.ceilLight(x, 4.5, 13, 0xfff6e0, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 6.8, GOLD, 1.9, 'x', 1);
    this.ceilLight(x, 4.5, 3, ROSE, 1.6, 'x', 0.85);
    this.ribsAtX(x - 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(x + 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.solid(x - 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(x + 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.floorBand(x - 4, x + 4, 2.2, 2.65, 'hazard');
    this.floorBand(x - 2.9, x - 2.62, 3, 16.4, 'hazard');
    this.floorBand(x + 2.62, x + 2.9, 3, 16.4, 'hazard');
    this.lightBar(x, 0.036, 9.5, 0.05, 0.02, 11.5, GOLD, 0.42);
    this.wallSign('LE PANTHÉON', x + 3.86, 3.05, 9.8, 0xffe6a8, 3.0, -Math.PI / 2, 'SECTEUR 05 // ACCÈS');
    this.addGlow(x, 2.6, 2.4, GOLD, 3.8, 3.8, 0.26);

    // Nef dorée : arène du boss, 30 m sous le trône.
    this.floor(x - 15, x + 15, -30, 0, 0, 'tile');
    this.ceiling(x - 15, x + 15, -30, 0, 15, 'concrete');
    this.wallX(x - 15, -30, 0, 0, 15, 'tile');
    this.wallX(x + 15, -30, 0, 0, 15, 'tile');
    this.wallZ(0, x - 15, x - 2.5, 0, 15, 'tile');
    this.wallZ(0, x + 2.5, x + 15, 0, 15, 'tile');
    this.wallZ(-30, x - 15, x - 3, 0, 15, 'tile');
    this.wallZ(-30, x + 3, x + 15, 0, 15, 'tile');
    this.light(new THREE.Vector3(x, 12, -14), IVORY, 90, 42);
    this.light(new THREE.Vector3(x - 10, 6, -22), ROSE, 34, 22);
    this.light(new THREE.Vector3(x + 10, 6, -22), TEAL, 30, 22);
    this.light(new THREE.Vector3(x, 7, -4), GOLD, 32, 22);
    for (let z = -4; z >= -28; z -= 6) this.roofBeam(x, 14.55, z, 29.6, 'steel');
    this.dressHall(x, 14.5, -30, 0, 15, 4, { arches: 3, pillars: false, seed: 140 });
    // Vitraux : hautes verrières rose, turquoise et or sur les murs de la nef.
    for (const side of [-1, 1]) {
      const wx = x + side * 14.86;
      for (let i = 0; i < 5; i++) {
        const vz = -4.6 - i * 5.3;
        const col = i % 3 === 0 ? ROSE : i % 3 === 1 ? TEAL : GOLD;
        this.lightBar(wx, 9.4, vz, 0.09, 5.6, 0.5, col, 0.8);
        this.lightBar(wx - side * 0.03, 9.4, vz, 0.06, 3.0, 0.16, IVORY, 0.75);
        this.addGlow(wx - side * 0.25, 9.4, vz, col, 3.6, 6.8, 0.2);
      }
    }
    // Lumière d'appoint le long de la nef pour lire les murs et le sol.
    this.light(new THREE.Vector3(x - 8, 8.5, -8), 0xffe0a8, 22, 18);
    this.light(new THREE.Vector3(x + 8, 8.5, -22), 0xffe0a8, 22, 18);
    this.ribsAtX(x - 14.56, -30, 0, 0, 14.5, 4.5, 'steel');
    this.ribsAtX(x + 14.56, -30, 0, 0, 14.5, 4.5, 'steel');
    this.solid(x - 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.solid(x + 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.ceilLight(x, 14.72, -6, 0xfff2d0, 3.4, 'x', 1.05);
    this.ceilLight(x, 14.72, -15, GOLD, 4.0, 'x', 1.1);
    this.ceilLight(x, 14.72, -25, 0xfff2d0, 3.4, 'x', 1.05);
    this.ceilLight(x - 9.5, 14.72, -15, GOLD, 3.0, 'z', 0.95);
    this.ceilLight(x + 9.5, 14.72, -15, ROSE, 3.0, 'z', 0.95);
    // Sol : passage central clair, bordures de danger et veines dorées.
    this.floorBand(x - 3.3, x + 3.3, -29.4, -1.2, 'steel');
    this.floorBand(x - 3.55, x - 3.3, -29.4, -1.2, 'hazard');
    this.floorBand(x + 3.3, x + 3.55, -29.4, -1.2, 'hazard');
    this.floorBand(x - 15, x - 14.55, -30, 0, 'hazard');
    this.floorBand(x + 14.55, x + 15, -30, 0, 'hazard');
    this.floorBand(x - 15, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + 15, -0.45, 0, 'hazard');
    this.lightBar(x, 0.045, -15.4, 0.1, 0.02, 25, GOLD, 0.5);
    this.lightBar(x, 0.05, -15.4, 0.04, 0.02, 25, 0xfff6e0, 0.55);
    this.lightBar(x - 7.5, 0.045, -15, 13.5, 0.02, 0.08, TEAL, 0.4);
    this.lightBar(x + 7.5, 0.045, -15, 13.5, 0.02, 0.08, ROSE, 0.4);
    // Grands cercles dorés au sol (vitrail vu d'en haut) autour de la flaque de sang.
    for (const [r0, r1, col, op] of [[6.9, 7.06, GOLD, 0.55], [8.3, 8.42, ROSE, 0.42], [10.6, 10.74, TEAL, 0.36]] as [number, number, number, number][]) {
      const rune = new THREE.Mesh(
        new THREE.RingGeometry(r0, r1, 56),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      );
      rune.rotation.x = -Math.PI / 2;
      rune.position.set(x, 0.052, -15);
      this.group.add(rune);
    }
    // Couronne tournante au-dessus de l'arène (l'œil de Dieu).
    const crown = new THREE.Group();
    for (const [radius, tube, col, tilt] of [[4.6, 0.11, GOLD, 0], [3.2, 0.08, IVORY, 0.5], [2.1, 0.06, ROSE, -0.6]] as [number, number, number, number][]) {
      const ringMesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 40),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }),
      );
      ringMesh.rotation.x = Math.PI / 2 + tilt;
      crown.add(ringMesh);
    }
    crown.position.set(x, 11.4, -15);
    this.group.add(crown);
    this.spinners.push({ obj: crown, speed: 0.26 });
    this.addGlow(x, 10.6, -15, GOLD, 12, 8, 0.24);
    this.wallSign('LE PANTHÉON', x, 8.6, -29.62, 0xffe6a8, 5.8, 0, 'JAUNE → ROSE → TURQUOISE');
    this.wallSign('SECTEUR 05', x - 14.53, 6.6, -15, 0xffe0a0, 5.0, Math.PI / 2, 'PANTHÉON // NEF');

    // Colonnes d'ivoire à chapiteau d'or autour de la nef.
    for (const [px, pz] of [[-8.4, -6.6], [8.4, -6.6], [-8.4, -23.4], [8.4, -23.4]] as [number, number][]) {
      const cx = x + px;
      this.solid(cx, 0, pz, 1.9, 8.6, 1.9, 'tile');
      this.solid(cx, 0, pz, 2.2, 0.42, 2.2, 'steel', false);
      this.solid(cx, 8.2, pz, 2.2, 0.42, 2.2, 'steel', false);
      this.lightBar(cx, 8.08, pz, 1.3, 0.1, 1.3, GOLD);
      this.lightBar(cx, 4.3, pz + 0.98, 0.14, 6.2, 0.06, px < 0 ? TEAL : ROSE);
      this.addGlow(cx, 6.4, pz, GOLD, 4.6, 4.6, 0.24);
      this.floorBand(cx - 1.35, cx + 1.35, pz - 1.35, pz + 1.35, 'hazard');
    }
    // Barils explosifs et caisses.
    for (const [bx, bz] of [[x - 12.2, -5.5], [x + 12.2, -5.5], [x + 12.2, -24.5]] as [number, number][]) {
      const b = this.solid(bx, 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }
    for (let i = 0; i < 4; i++) {
      const s = rand(0.8, 1.4);
      const cx = x + (i % 2 === 0 ? -1 : 1) * rand(11, 13);
      this.solid(cx, 0, rand(-26, -4), s, s, s, 'rust', true, 'crate');
    }
    // Crâne d'or du Panthéon : plateforme latérale gauche (le 47e secret du jeu).
    this.solid(x - 11.5, 0, -21.8, 3.2, 1.25, 3.4, 'steel');
    this.lightBar(x - 11.5, 1.55, -20.08, 2.6, 0.07, 0.12, GOLD);
    this.addGlow(x - 11.5, 1.9, -19.9, GOLD, 3.4, 1.8, 0.22);
    this.floorBand(x - 13.1, x - 9.9, -23.5, -23.2, 'hazard', 1.25);
    this.addSkull(40, 'plateforme', x - 12.0, 1.25, -21.2, false);
    // Sang au centre : soin et style.
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(6.4, 24),
      new THREE.MeshBasicMaterial({ color: 0x8c050c, transparent: true, opacity: 0.6, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, -15);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, -15), radius: 6.4, heal: 9 });

    // Chambre du portail : ivoire et lueur dorée.
    this.floor(x - 6, x + 6, -44, -30, 0, 'tile');
    this.ceiling(x - 6, x + 6, -44, -30, 6);
    this.wallX(x - 6, -44, -30, 0, 6, 'tile');
    this.wallX(x + 6, -44, -30, 0, 6, 'tile');
    this.wallZ(-44, x - 6, x + 6, 0, 6, 'tile');
    this.light(new THREE.Vector3(x, 4.5, -37), GOLD, 30, 18);
    this.ceilLight(x, 5.72, -37, 0xffe08a, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -44, -30, 0, 5.8, 2.8, 'steel');
    this.ribsAtX(x + 5.52, -44, -30, 0, 5.8, 2.8, 'steel');
    this.ribsAtZ(-43.52, x - 6, x + 6, 0, 5.8, 3, 'steel');
    this.floorBand(x - 6, x - 5.55, -44, -30, 'hazard');
    this.floorBand(x + 5.55, x + 6, -44, -30, 'hazard');
    this.floorBand(x - 6, x + 6, -44, -43.55, 'hazard');
    this.lightBar(x - 1.92, 0.04, -37, 0.08, 0.02, 11, GOLD, 0.55);
    this.lightBar(x + 1.92, 0.04, -37, 0.08, 0.02, 11, GOLD, 0.55);
    this.lightBar(x, 0.04, -43.55, 3.8, 0.02, 0.08, ROSE, 0.5);
    this.addGlow(x, 3.0, -42.8, 0xffe08a, 6.6, 5.4, 0.28);
    const gateArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.55 }),
    );
    gateArch.position.set(x, 2.2, -43.55);
    this.group.add(gateArch);

    const gate = this.solid(x, 0, -30, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, -39);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: 40,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, -39),
      solved: false,
      bossFired: false,
      bossDead: false,
      completed: false,
      order: [0, 1, 2],
      next: 0,
    };
    this.puzzles.set(40, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - 14.6, 2.2, -8), 0xffd040);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + 14.6, 2.2, -8), ROSE);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -28.8), TEAL);
    // Cadre de la porte scellée.
    this.solid(x - 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'tile', false);
    this.solid(x + 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'tile', false);
    this.solid(x, 6.25, -29.35, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, GOLD);
    this.lightBar(x + 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, GOLD);
    this.lightBar(x, 5.9, -29.03, 6.0, 0.08, 0.08, ROSE);
    this.addGlow(x, 3.3, -29.1, GOLD, 5.6, 4.4, 0.26);
    for (let i = 0; i < 5; i++) this.steamVents.push(new THREE.Vector3(x + rand(-12, 12), 0.1, rand(-28, -2)));
    this.addCheckpoint(new THREE.Vector3(x, 0, 3.4), 0, 0, false);
  }

  // ------------------------------------------------------- LA MACHINE-MONDE (v1.19)
  // Halle des rouages (niveau 6-01) : acier et cuivre, grands rouages muraux qui tournent, chaudières
  // de cuivre, plateau-rouage suspendu au-dessus de l'arène et éclairage turquoise local.
  private buildMachineMonde(): void {
    const x = HANDCRAFTED_X[5]!;
    const COPPER = 0xffa050;
    const COPPER_HI = 0xffd08a;
    const TEAL = 0x5af0e0;
    const WHITE = 0xfff2e0;
    // Sas d'entrée : acier et liseré de cuivre.
    this.floor(x - 4, x + 4, 0, 17, 0, 'steel');
    this.ceiling(x - 4, x + 4, 0, 17, 4.6);
    this.wallX(x - 4, 0, 17, 0, 4.6, 'steel');
    this.wallX(x + 4, 0, 17, 0, 4.6, 'steel');
    this.wallZ(17, x - 4, x + 4, 0, 4.6, 'steel');
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6, 'steel');
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6, 'steel');
    this.light(new THREE.Vector3(x, 3.8, 8), COPPER_HI, 24, 16);
    this.light(new THREE.Vector3(x, 3.4, 14), TEAL, 12, 10);
    this.ceilLight(x, 4.5, 13, COPPER_HI, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 6.8, COPPER, 1.9, 'x', 1);
    this.ceilLight(x, 4.5, 3, TEAL, 1.6, 'x', 0.85);
    this.ribsAtX(x - 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(x + 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.solid(x - 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(x + 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.decoPipe(x - 3.4, 3.9, 9, 12, 0.14, 'z');
    this.decoPipe(x + 3.4, 4.1, 9, 12, 0.1, 'z');
    this.floorBand(x - 4, x + 4, 2.2, 2.65, 'hazard');
    this.floorBand(x - 2.9, x - 2.62, 3, 16.4, 'hazard');
    this.floorBand(x + 2.62, x + 2.9, 3, 16.4, 'hazard');
    this.lightBar(x, 0.036, 9.5, 0.05, 0.02, 11.5, COPPER, 0.45);
    this.wallSign('LA MACHINE-MONDE', x + 3.86, 3.05, 9.8, 0xffc080, 3.0, -Math.PI / 2, 'SECTEUR 06 // ACCÈS');
    this.addGlow(x, 2.6, 2.4, TEAL, 3.8, 3.8, 0.26);
    this.gearWheel(x + 3.6, 2.9, 12.5, 0.9, COPPER_HI, 'x', 1.1);
    this.gearWheel(x - 3.6, 2.9, 12.5, 0.9, TEAL, 'x', -1.1);

    // Halle des rouages : arène du boss, 30 m sous le plateau-rouage.
    this.floor(x - 15, x + 15, -30, 0, 0, 'steel');
    this.ceiling(x - 15, x + 15, -30, 0, 13, 'concrete');
    this.wallX(x - 15, -30, 0, 0, 13, 'steel');
    this.wallX(x + 15, -30, 0, 0, 13, 'steel');
    this.wallZ(0, x - 15, x - 2.5, 0, 13, 'steel');
    this.wallZ(0, x + 2.5, x + 15, 0, 13, 'steel');
    this.wallZ(-30, x - 15, x - 3, 0, 13, 'steel');
    this.wallZ(-30, x + 3, x + 15, 0, 13, 'steel');
    this.light(new THREE.Vector3(x, 10.5, -14), COPPER_HI, 88, 42);
    this.light(new THREE.Vector3(x - 10, 6, -22), TEAL, 36, 24);
    this.light(new THREE.Vector3(x + 10, 6, -22), COPPER, 34, 24);
    this.light(new THREE.Vector3(x, 7, -4), TEAL, 30, 22);
    this.light(new THREE.Vector3(x - 8, 8.5, -8), COPPER_HI, 22, 18);
    this.light(new THREE.Vector3(x + 8, 8.5, -22), COPPER_HI, 22, 18);
    for (let z = -4; z >= -28; z -= 6) this.roofBeam(x, 12.55, z, 29.6, 'steel');
    this.dressHall(x, 14.5, -30, 0, 13, 5, { arches: 3, pillars: false, seed: 160 });
    this.ribsAtX(x - 14.56, -30, 0, 0, 12.5, 4.5, 'steel');
    this.ribsAtX(x + 14.56, -30, 0, 0, 12.5, 4.5, 'steel');
    this.solid(x - 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.solid(x + 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.ceilLight(x, 12.72, -6, COPPER_HI, 3.4, 'x', 1.05);
    this.ceilLight(x, 12.72, -15, COPPER, 4.0, 'x', 1.1);
    this.ceilLight(x, 12.72, -25, COPPER_HI, 3.4, 'x', 1.05);
    this.ceilLight(x - 9.5, 12.72, -15, TEAL, 3.0, 'z', 0.95);
    this.ceilLight(x + 9.5, 12.72, -15, TEAL, 3.0, 'z', 0.95);

    // Grands rouages muraux qui tournent le long des deux parois.
    for (const side of [-1, 1]) {
      const gx = x + side * 14.1;
      const dir = side;
      this.gearWheel(gx, 7.4, -6.6, 3.3, 0xe8a050, 'x', dir * 0.45);
      this.gearWheel(gx, 4.0, -12.4, 1.7, TEAL, 'x', -dir * 0.9);
      this.gearWheel(gx, 7.8, -15.6, 2.5, 0xd88a40, 'x', -dir * 0.62);
      this.gearWheel(gx, 4.2, -20.6, 1.9, 0xe8a050, 'x', dir * 0.8);
      this.gearWheel(gx, 7.2, -24.4, 2.9, TEAL, 'x', -dir * 0.5);
      this.addGlow(gx - side * 0.5, 6.6, -15.5, COPPER, 10, 9, 0.14);
      this.addGlow(gx - side * 0.5, 4.6, -6.6, TEAL, 6, 6, 0.16);
    }
    // Chaudières de cuivre aux quatre coins et tuyaux de vapeur.
    for (const [tx, tz] of [[-12.4, -5.2], [12.4, -5.2], [-12.4, -24.8], [12.4, -24.8]] as [number, number][]) {
      this.engineTank(x + tx, tz, 0xb86a30, TEAL);
      this.world.addBox(new THREE.Vector3(x + tx - 1.05, 0, tz - 1.05), new THREE.Vector3(x + tx + 1.05, 3.4, tz + 1.05), 'world');
    }
    this.decoPipe(x - 13.3, 4.6, -15, 13, 0.16, 'z');
    this.decoPipe(x + 13.3, 4.6, -15, 13, 0.16, 'z');
    this.decoPipe(x - 12.4, 3.8, -7.5, 6, 0.12, 'z');
    this.decoPipe(x + 12.4, 3.8, -22.5, 6, 0.12, 'z');
    // v1.20 : buses de vapeur des chaudières et lampes à arc qui pulsent au-dessus de l'arène.
    for (const [sx, sz] of [[-13.6, -2.6], [13.6, -2.6], [-13.6, -27.4], [13.6, -27.4]] as [number, number][]) {
      this.steamStack(50, x + sx, 0, sz, 0xb86a30, TEAL);
    }
    this.pulseLamp(50, x, 9.0, -15, TEAL, 70, 34, 1.3);
    this.pulseLamp(50, x - 9, 6.6, -9, COPPER, 40, 24, 1.7);
    this.pulseLamp(50, x + 9, 6.6, -21, COPPER, 40, 24, 1.5);

    // Plateau-rouage suspendu au-dessus de l'arène.
    const crown = new THREE.Group();
    const ringMat = (col: number, op: number): THREE.MeshBasicMaterial =>
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false });
    const outerRim = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.14, 8, 40), ringMat(COPPER, 0.85));
    outerRim.rotation.x = Math.PI / 2;
    const innerRim = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.1, 8, 36), ringMat(TEAL, 0.8));
    innerRim.rotation.x = Math.PI / 2;
    crown.add(outerRim, innerRim);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.34, 0.5), this.decoMat(0xe8a050));
      tooth.position.set(Math.cos(a) * 5.2, 0, Math.sin(a) * 5.2);
      tooth.rotation.y = -a;
      crown.add(tooth);
      if (i % 3 === 0) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 0.3), this.decoMat(0xd88a40));
        spoke.position.set(Math.cos(a) * 2.5, 0.1, Math.sin(a) * 2.5);
        spoke.rotation.y = -a;
        crown.add(spoke);
      }
    }
    crown.position.set(x, 10.8, -15);
    this.group.add(crown);
    this.spinners.push({ obj: crown, speed: 0.3 });
    this.addGlow(x, 10.0, -15, COPPER, 12, 8, 0.24);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 0), new THREE.MeshBasicMaterial({ color: 0xffd08a }));
    core.position.set(x, 10.8, -15);
    this.group.add(core);
    this.addGlow(x, 10.8, -15, 0xffe6b0, 5.2, 5.2, 0.35);

    // Sol : passage central en acier, bordures de danger, lignes turquoise.
    this.floorBand(x - 3.3, x + 3.3, -29.4, -1.2, 'hazard');
    this.floorBand(x - 3.6, x - 3.3, -29.4, -1.2, 'steel');
    this.floorBand(x + 3.3, x + 3.6, -29.4, -1.2, 'steel');
    this.floorBand(x - 15, x - 14.55, -30, 0, 'hazard');
    this.floorBand(x + 14.55, x + 15, -30, 0, 'hazard');
    this.floorBand(x - 15, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + 15, -0.45, 0, 'hazard');
    this.lightBar(x - 7.5, 0.045, -15, 13.5, 0.02, 0.08, TEAL, 0.45);
    this.lightBar(x + 7.5, 0.045, -15, 13.5, 0.02, 0.08, COPPER, 0.45);
    for (const [r0, r1, col, op] of [[6.2, 6.36, COPPER, 0.55], [7.6, 7.72, TEAL, 0.42], [9.6, 9.74, COPPER_HI, 0.3]] as [number, number, number, number][]) {
      const ringMesh = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 56), ringMat(col, op));
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.set(x, 0.052, -15);
      this.group.add(ringMesh);
    }
    this.wallSign('LA MACHINE-MONDE', x, 8.4, -29.62, 0xffc080, 5.8, 0, 'CUIVRE → TURQUOISE → BLANC');
    this.wallSign('SECTEUR 06', x - 14.53, 6.6, -15, 0xffd0a0, 5.0, Math.PI / 2, 'MACHINE-MONDE // HALLE');

    // Barils explosifs et caisses.
    for (const [bx, bz] of [[x - 9.4, -3.6], [x + 9.4, -3.6], [x + 9.4, -26.2]] as [number, number][]) {
      const b = this.solid(bx, 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }
    for (let i = 0; i < 4; i++) {
      const s = rand(0.8, 1.4);
      const cx = x + (i % 2 === 0 ? -1 : 1) * rand(8.5, 10.5);
      this.solid(cx, 0, rand(-11, -4), s, s, s, 'rust', true, 'crate');
    }
    // Sang au centre : soin (10 PV) et style.
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(5.8, 24),
      new THREE.MeshBasicMaterial({ color: 0x8c050c, transparent: true, opacity: 0.58, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, -15);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, -15), radius: 5.8, heal: 10 });

    // Chambre du portail : acier et lueur turquoise.
    this.floor(x - 6, x + 6, -44, -30, 0, 'steel');
    this.ceiling(x - 6, x + 6, -44, -30, 6);
    this.wallX(x - 6, -44, -30, 0, 6, 'steel');
    this.wallX(x + 6, -44, -30, 0, 6, 'steel');
    this.wallZ(-44, x - 6, x + 6, 0, 6, 'steel');
    this.light(new THREE.Vector3(x, 4.5, -37), TEAL, 30, 18);
    this.ceilLight(x, 5.72, -37, 0x6affd8, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -44, -30, 0, 5.8, 2.8, 'steel');
    this.ribsAtX(x + 5.52, -44, -30, 0, 5.8, 2.8, 'steel');
    this.ribsAtZ(-43.52, x - 6, x + 6, 0, 5.8, 3, 'steel');
    this.floorBand(x - 6, x - 5.55, -44, -30, 'hazard');
    this.floorBand(x + 5.55, x + 6, -44, -30, 'hazard');
    this.floorBand(x - 6, x + 6, -44, -43.55, 'hazard');
    this.lightBar(x - 1.92, 0.04, -37, 0.08, 0.02, 11, COPPER, 0.55);
    this.lightBar(x + 1.92, 0.04, -37, 0.08, 0.02, 11, COPPER, 0.55);
    this.lightBar(x, 0.04, -43.55, 3.8, 0.02, 0.08, TEAL, 0.5);
    this.addGlow(x, 3.0, -42.8, 0x6affd8, 6.6, 5.4, 0.28);
    this.engineTank(x - 4.6, -42.6, 0xb86a30, TEAL);
    this.engineTank(x + 4.6, -42.6, 0xb86a30, TEAL);
    this.gearWheel(x - 5.6, 3.9, -37, 1.2, COPPER_HI, 'x', 1.2);
    this.gearWheel(x + 5.6, 3.9, -37, 1.2, TEAL, 'x', -1.2);
    const gateArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0x6affd8, transparent: true, opacity: 0.55 }),
    );
    gateArch.position.set(x, 2.2, -43.55);
    this.group.add(gateArch);

    const gate = this.solid(x, 0, -30, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x6affd8, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, -39);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: 50,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, -39),
      solved: false,
      bossFired: false,
      bossDead: false,
      completed: false,
      order: [0, 1, 2],
      next: 0,
    };
    this.puzzles.set(50, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - 14.6, 2.2, -8), COPPER);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + 14.6, 2.2, -8), TEAL);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -28.8), WHITE);
    // Cadre de la porte scellée.
    this.solid(x - 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'steel', false);
    this.solid(x + 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'steel', false);
    this.solid(x, 6.25, -29.35, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, COPPER);
    this.lightBar(x + 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, COPPER);
    this.lightBar(x, 5.9, -29.03, 6.0, 0.08, 0.08, TEAL);
    this.addGlow(x, 3.3, -29.1, TEAL, 5.6, 4.4, 0.26);
    for (let i = 0; i < 6; i++) this.steamVents.push(new THREE.Vector3(x + rand(-12, 12), 0.1, rand(-28, -2)));
    this.addCheckpoint(new THREE.Vector3(x, 0, 3.4), 0, 0, false);
  }

  // ------------------------------------------------------- LA PORTE DE CUIVRE (v1.24)
  // Seuil de cuivre (niveau 7-01) : salle des portiques, cuivre chaud et vert-de-gris, herses murales et
  // portiques massifs, chaudières de cuivre, plateau-couronne en forme de porte au-dessus de l'arène.
  private buildCopperGate(): void {
    const x = HANDCRAFTED_X[6]!;
    const COPPER = 0xffb050;
    const COPPER_HI = 0xffd08a;
    const VERD = 0x7dffc8;
    const WHITE = 0xfff2e0;
    // Sas d'entrée : acier et cuivre.
    this.floor(x - 4, x + 4, 0, 17, 0, 'steel');
    this.ceiling(x - 4, x + 4, 0, 17, 4.6);
    this.wallX(x - 4, 0, 17, 0, 4.6, 'steel');
    this.wallX(x + 4, 0, 17, 0, 4.6, 'steel');
    // Mur du fond percé d'une porte basse (x+1,6 .. x+3,4) vers la salle cachée du LANCE-CUIVRE (v1.25).
    this.wallZ(17, x - 4, x + 1.6, 0, 4.6, 'steel');
    this.wallZ(17, x + 3.4, x + 8.5, 0, 4.6, 'steel');
    this.wallZ(0, x - 4, x - 2.5, 0, 4.6, 'steel');
    this.wallZ(0, x + 2.5, x + 4, 0, 4.6, 'steel');
    this.light(new THREE.Vector3(x, 3.8, 8), COPPER_HI, 24, 16);
    this.light(new THREE.Vector3(x, 3.4, 14), VERD, 12, 10);
    this.ceilLight(x, 4.5, 13, COPPER_HI, 2.0, 'x', 1);
    this.ceilLight(x, 4.5, 6.8, COPPER, 1.9, 'x', 1);
    this.ceilLight(x, 4.5, 3, VERD, 1.6, 'x', 0.85);
    this.ribsAtX(x - 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.ribsAtX(x + 3.85, 2.7, 17, 0, 4.35, 2.6, 'steel');
    this.solid(x - 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.solid(x + 3.8, 1.05, 9.5, 0.14, 0.22, 11.5, 'steel', false);
    this.decoPipe(x - 3.4, 3.9, 9, 12, 0.14, 'z');
    this.decoPipe(x + 3.4, 4.1, 9, 12, 0.1, 'z');
    this.floorBand(x - 4, x + 4, 2.2, 2.65, 'hazard');
    this.floorBand(x - 2.9, x - 2.62, 3, 16.4, 'hazard');
    this.floorBand(x + 2.62, x + 2.9, 3, 16.4, 'hazard');
    this.lightBar(x, 0.036, 9.5, 0.05, 0.02, 11.5, COPPER, 0.45);
    this.wallSign('LA PORTE DE CUIVRE', x + 3.86, 3.05, 9.8, 0xffd0a0, 3.0, -Math.PI / 2, 'SECTEUR 07 // ACCÈS');
    this.addGlow(x, 2.6, 2.4, VERD, 3.8, 3.8, 0.26);
    this.gearWheel(x + 3.6, 2.9, 12.5, 0.9, COPPER_HI, 'x', 1.1);
    this.gearWheel(x - 3.6, 2.9, 12.5, 0.9, VERD, 'x', -1.1);

    // Halle des portiques : arène du boss, 30 m sous la porte de cuivre suspendue.
    this.floor(x - 15, x + 15, -30, 0, 0, 'steel');
    this.ceiling(x - 15, x + 15, -30, 0, 13, 'concrete');
    this.wallX(x - 15, -30, 0, 0, 13, 'steel');
    this.wallX(x + 15, -30, 0, 0, 13, 'steel');
    this.wallZ(0, x - 15, x - 2.5, 0, 13, 'steel');
    this.wallZ(0, x + 2.5, x + 15, 0, 13, 'steel');
    this.wallZ(-30, x - 15, x - 3, 0, 13, 'steel');
    this.wallZ(-30, x + 3, x + 15, 0, 13, 'steel');
    this.light(new THREE.Vector3(x, 10.5, -14), COPPER_HI, 88, 42);
    this.light(new THREE.Vector3(x - 10, 6, -22), VERD, 34, 24);
    this.light(new THREE.Vector3(x + 10, 6, -22), COPPER, 34, 24);
    this.light(new THREE.Vector3(x, 7, -4), VERD, 28, 22);
    for (let z = -4; z >= -28; z -= 6) this.roofBeam(x, 12.55, z, 29.6, 'steel');
    this.dressHall(x, 14.5, -30, 0, 13, 6, { arches: 3, pillars: false, seed: 170 });
    this.ribsAtX(x - 14.56, -30, 0, 0, 12.5, 4.5, 'steel');
    this.ribsAtX(x + 14.56, -30, 0, 0, 12.5, 4.5, 'steel');
    this.solid(x - 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.solid(x + 14.5, 1.15, -15, 0.14, 0.24, 28.5, 'steel', false);
    this.ceilLight(x, 12.72, -6, COPPER_HI, 3.4, 'x', 1.05);
    this.ceilLight(x, 12.72, -15, COPPER, 4.0, 'x', 1.1);
    this.ceilLight(x, 12.72, -25, COPPER_HI, 3.4, 'x', 1.05);
    this.ceilLight(x - 9.5, 12.72, -15, VERD, 3.0, 'z', 0.95);
    this.ceilLight(x + 9.5, 12.72, -15, VERD, 3.0, 'z', 0.95);

    // Herses murales : grands rouages de cuivre et de vert-de-gris le long des deux parois.
    for (const side of [-1, 1]) {
      const gx = x + side * 14.1;
      const dir = side;
      this.gearWheel(gx, 7.4, -6.6, 3.3, 0xe8a050, 'x', dir * 0.45);
      this.gearWheel(gx, 4.0, -12.4, 1.7, VERD, 'x', -dir * 0.9);
      this.gearWheel(gx, 7.8, -15.6, 2.5, 0xd88a40, 'x', -dir * 0.62);
      this.gearWheel(gx, 4.2, -20.6, 1.9, 0xe8a050, 'x', dir * 0.8);
      this.gearWheel(gx, 7.2, -24.4, 2.9, VERD, 'x', -dir * 0.5);
      this.addGlow(gx - side * 0.5, 6.6, -15.5, COPPER, 10, 9, 0.14);
      this.addGlow(gx - side * 0.5, 4.6, -6.6, VERD, 6, 6, 0.16);
    }
    // Deux portiques massifs au-dessus du passage central (montants de cuivre, linteau vert-de-gris).
    for (const pz of [-8.5, -21.5]) {
      for (const side of [-1, 1]) {
        this.solid(x + side * 5.6, 0, pz, 1.0, 9.2, 1.0, 'steel');
        this.lightBar(x + side * 5.6, 9.25, pz, 0.14, 0.16, 1.1, VERD, 0.8);
        this.floorBand(x + side * 5.6 - 0.62, x + side * 5.6 + 0.62, pz - 0.62, pz + 0.62, 'hazard');
      }
      this.solid(x, 9.2, pz, 12.2, 0.6, 1.0, 'steel', false);
      this.lightBar(x, 8.86, pz, 10.4, 0.08, 0.1, COPPER, 0.8);
      this.addGlow(x, 8.4, pz, COPPER, 11, 2.2, 0.16);
    }
    // Chaudières de cuivre aux quatre coins et tuyaux.
    for (const [tx, tz] of [[-12.6, -5.2], [12.6, -5.2], [-12.6, -24.8], [12.6, -24.8]] as [number, number][]) {
      this.engineTank(x + tx, tz, 0xb87038, VERD);
      this.world.addBox(new THREE.Vector3(x + tx - 1.05, 0, tz - 1.05), new THREE.Vector3(x + tx + 1.05, 3.4, tz + 1.05), 'world');
    }
    this.decoPipe(x - 13.3, 4.6, -15, 13, 0.16, 'z');
    this.decoPipe(x + 13.3, 4.6, -15, 13, 0.16, 'z');
    for (const [sx, sz] of [[-13.6, -2.6], [13.6, -2.6], [-13.6, -27.4], [13.6, -27.4]] as [number, number][]) {
      this.steamStack(60, x + sx, 0, sz, 0xb87038, VERD);
    }
    this.pulseLamp(60, x, 9.0, -15, COPPER, 70, 34, 1.3);
    this.pulseLamp(60, x - 9, 6.6, -9, VERD, 40, 24, 1.7);
    this.pulseLamp(60, x + 9, 6.6, -21, VERD, 40, 24, 1.5);

    // Porte de cuivre suspendue au-dessus de l'arène : cadre monumental, barreaux et gemme vert-de-gris.
    const gateCrown = new THREE.Group();
    const ringMat = (col: number, op: number): THREE.MeshBasicMaterial =>
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false });
    const frame = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.22, 8, 40), ringMat(COPPER, 0.85));
    frame.rotation.x = Math.PI / 2;
    gateCrown.add(frame);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 8, 36), ringMat(VERD, 0.8));
    inner.rotation.x = Math.PI / 2;
    gateCrown.add(inner);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.5, 0.3), this.decoMat(i % 2 === 0 ? 0xe8a050 : 0xd88a40));
      bar.position.set(Math.cos(a) * 3.7, 0, Math.sin(a) * 3.7);
      bar.rotation.y = -a;
      gateCrown.add(bar);
    }
    gateCrown.position.set(x, 10.9, -15);
    this.group.add(gateCrown);
    this.spinners.push({ obj: gateCrown, speed: -0.26 });
    this.addGlow(x, 10.0, -15, COPPER, 12, 8, 0.24);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), new THREE.MeshBasicMaterial({ color: 0xbffff0 }));
    core.position.set(x, 10.9, -15);
    this.group.add(core);
    this.addGlow(x, 10.9, -15, VERD, 5.2, 5.2, 0.35);

    // Sol : passage central en acier, bordures de danger, lignes cuivre et vert-de-gris.
    this.floorBand(x - 3.3, x + 3.3, -29.4, -1.2, 'hazard');
    this.floorBand(x - 3.6, x - 3.3, -29.4, -1.2, 'steel');
    this.floorBand(x + 3.3, x + 3.6, -29.4, -1.2, 'steel');
    this.floorBand(x - 15, x - 14.55, -30, 0, 'hazard');
    this.floorBand(x + 14.55, x + 15, -30, 0, 'hazard');
    this.floorBand(x - 15, x - 3.4, -0.45, 0, 'hazard');
    this.floorBand(x + 3.4, x + 15, -0.45, 0, 'hazard');
    this.lightBar(x - 7.5, 0.045, -15, 13.5, 0.02, 0.08, COPPER, 0.45);
    this.lightBar(x + 7.5, 0.045, -15, 13.5, 0.02, 0.08, VERD, 0.45);
    for (const [r0, r1, col, op] of [[6.2, 6.36, COPPER, 0.55], [7.6, 7.72, VERD, 0.42], [9.6, 9.74, COPPER_HI, 0.3]] as [number, number, number, number][]) {
      const ringMesh = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 56), ringMat(col, op));
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.set(x, 0.052, -15);
      this.group.add(ringMesh);
    }
    this.wallSign('LA PORTE DE CUIVRE', x, 8.4, -29.62, 0xffd0a0, 5.8, 0, 'CUIVRE → VERT-DE-GRIS → BLANC');
    this.wallSign('SECTEUR 07', x - 14.53, 6.6, -15, 0xffd0a0, 5.0, Math.PI / 2, 'PORTE DE CUIVRE // SEUIL');

    // Barils explosifs et caisses.
    for (const [bx, bz] of [[x - 9.4, -3.6], [x + 9.4, -3.6], [x + 9.4, -26.2]] as [number, number][]) {
      const b = this.solid(bx, 0, bz, 1.1, 1.4, 1.1, 'rust', true, 'barrel');
      if (b.box) {
        b.box.hp = 2;
        b.box.maxHp = 2;
        this.destructibles.push({ box: b.box, mesh: b.mesh, kind: 'barrel', hp: 2, maxHp: 2 });
      }
    }
    for (let i = 0; i < 4; i++) {
      const s = rand(0.8, 1.4);
      const cx = x + (i % 2 === 0 ? -1 : 1) * rand(8.5, 10.5);
      this.solid(cx, 0, rand(-11, -4), s, s, s, 'rust', true, 'crate');
    }
    // Sang au centre : soin (10 PV) et style.
    const blood = new THREE.Mesh(
      new THREE.CircleGeometry(5.8, 24),
      new THREE.MeshBasicMaterial({ color: 0x8c050c, transparent: true, opacity: 0.58, depthWrite: false }),
    );
    blood.rotation.x = -Math.PI / 2;
    blood.position.set(x, 0.02, -15);
    this.group.add(blood);
    this.bloodPlanes.push(blood);
    this.bloodZones.push({ pos: new THREE.Vector3(x, 0, -15), radius: 5.8, heal: 10 });

    // Chambre du portail : acier et lueur cuivre.
    this.floor(x - 6, x + 6, -44, -30, 0, 'steel');
    this.ceiling(x - 6, x + 6, -44, -30, 6);
    this.wallX(x - 6, -44, -30, 0, 6, 'steel');
    this.wallX(x + 6, -44, -30, 0, 6, 'steel');
    this.wallZ(-44, x - 6, x + 6, 0, 6, 'steel');
    this.light(new THREE.Vector3(x, 4.5, -37), COPPER, 30, 18);
    this.ceilLight(x, 5.72, -37, 0xffd08a, 3.6, 'z', 1.05);
    this.ribsAtX(x - 5.52, -44, -30, 0, 5.8, 2.8, 'steel');
    this.ribsAtX(x + 5.52, -44, -30, 0, 5.8, 2.8, 'steel');
    this.ribsAtZ(-43.52, x - 6, x + 6, 0, 5.8, 3, 'steel');
    this.floorBand(x - 6, x - 5.55, -44, -30, 'hazard');
    this.floorBand(x + 5.55, x + 6, -44, -30, 'hazard');
    this.floorBand(x - 6, x + 6, -44, -43.55, 'hazard');
    this.lightBar(x - 1.92, 0.04, -37, 0.08, 0.02, 11, COPPER, 0.55);
    this.lightBar(x + 1.92, 0.04, -37, 0.08, 0.02, 11, COPPER, 0.55);
    this.lightBar(x, 0.04, -43.55, 3.8, 0.02, 0.08, VERD, 0.5);
    this.addGlow(x, 3.0, -42.8, 0xffd08a, 6.6, 5.4, 0.28);
    this.engineTank(x - 4.6, -42.6, 0xb87038, VERD);
    this.engineTank(x + 4.6, -42.6, 0xb87038, VERD);
    this.gearWheel(x - 5.6, 3.9, -37, 1.2, COPPER_HI, 'x', 1.2);
    this.gearWheel(x + 5.6, 3.9, -37, 1.2, VERD, 'x', -1.2);
    const gateArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.07, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xffd08a, transparent: true, opacity: 0.55 }),
    );
    gateArch.position.set(x, 2.2, -43.55);
    this.group.add(gateArch);

    const gate = this.solid(x, 0, -30, 6, 6, 0.6, 'steel', true, 'puzzle-gate');
    const exit = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xffd08a, transparent: true, opacity: 0.9 }),
    );
    exit.position.set(x, 2.2, -39);
    exit.visible = false;
    this.group.add(exit);
    const puzzle: PuzzleState = {
      level: 60,
      switches: [],
      gate: gate.mesh,
      gateBox: gate.box!,
      gateClosedY: gate.mesh.position.y,
      gateOpenY: gate.mesh.position.y + 5,
      exit,
      exitPos: new THREE.Vector3(x, 0, -39),
      solved: false,
      bossFired: false,
      bossDead: false,
      completed: false,
      order: [0, 1, 2],
      next: 0,
    };
    this.puzzles.set(60, puzzle);
    this.addPuzzleSwitch(puzzle, 0, new THREE.Vector3(x - 14.6, 2.2, -8), COPPER);
    this.addPuzzleSwitch(puzzle, 1, new THREE.Vector3(x + 14.6, 2.2, -8), VERD);
    this.addPuzzleSwitch(puzzle, 2, new THREE.Vector3(x, 2.2, -28.8), WHITE);
    // Cadre de la porte scellée.
    this.solid(x - 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'steel', false);
    this.solid(x + 3.55, 0, -29.35, 0.9, 6.5, 0.6, 'steel', false);
    this.solid(x, 6.25, -29.35, 8, 0.65, 0.6, 'steel', false);
    this.lightBar(x - 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, COPPER);
    this.lightBar(x + 3.06, 3.15, -29.03, 0.08, 5.8, 0.08, COPPER);
    this.lightBar(x, 5.9, -29.03, 6.0, 0.08, 0.08, VERD);
    this.addGlow(x, 3.3, -29.1, VERD, 5.6, 4.4, 0.26);
    for (let i = 0; i < 6; i++) this.steamVents.push(new THREE.Vector3(x + rand(-12, 12), 0.1, rand(-28, -2)));

    // Salle cachée derrière le sas : petite chambre de cuivre et socle du LANCE-CUIVRE (v1.25).
    // Aucun baril ni caisse ici : la chambre ne touche ni aux sceaux ni à la porte scellée ni au portail.
    this.floor(x + 1.8, x + 8.5, 17, 23.5, 0, 'steel');
    this.ceiling(x + 1.8, x + 8.5, 17, 23.5, 4.6, 'steel');
    this.wallX(x + 1.8, 17, 23.5, 0, 4.6, 'steel');
    this.wallX(x + 8.5, 17, 23.5, 0, 4.6, 'steel');
    this.wallZ(23.5, x + 1.8, x + 8.5, 0, 4.6, 'steel');
    this.light(new THREE.Vector3(x + 5.2, 3.7, 20.5), COPPER, 22, 13);
    this.light(new THREE.Vector3(x + 2.6, 2.2, 17.4), COPPER_HI, 10, 7);
    this.ribsAtX(x + 2.12, 17.6, 23.2, 0, 4.35, 2.4, 'steel');
    this.ribsAtX(x + 8.18, 17.6, 23.2, 0, 4.35, 2.4, 'steel');
    this.floorBand(x + 4.0, x + 6.4, 19.3, 21.7, 'hazard');
    this.floorBand(x + 1.8, x + 8.5, 17.05, 17.45, 'hazard');
    this.decoPipe(x + 5.2, 4.15, 20.5, 6.2, 0.12, 'z');
    this.gearWheel(x + 8.2, 2.8, 20.5, 0.8, COPPER_HI, 'x', 0.9);
    this.pedestal(x + 5.2, 20.5, COPPER_HI, 'steel');
    this.spawnCopperPickup(x + 5.2, 2.12, 20.5);
    this.addCheckpoint(new THREE.Vector3(x, 0, 3.4), 0, 0, false);
  }

  // LANCE-CUIVRE posé sur le socle de la salle cachée : canon de cuivre, bobines et lueur de fonte.
  private spawnCopperPickup(x: number, y: number, z: number): void {
    const g = new THREE.Group();
    const cu = this.decoMat(0xe0904a);
    const hi = this.decoMat(0xffd08a, true);
    const dark = this.decoMat(0x2a2622);
    const add = (
      sx: number,
      sy: number,
      sz: number,
      px: number,
      py: number,
      pz: number,
      mat: THREE.Material,
      rx = 0,
      rz = 0,
    ): void => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
      m.position.set(px, py, pz);
      m.rotation.x = rx;
      m.rotation.z = rz;
      g.add(m);
    };
    add(0.62, 0.12, 0.14, 0, 0.06, 0, cu);
    add(0.2, 0.17, 0.19, 0.24, 0, 0, dark);
    add(0.1, 0.22, 0.22, -0.34, 0.02, 0, hi);
    add(0.05, 0.24, 0.24, 0.02, 0.06, 0, cu);
    add(0.05, 0.24, 0.24, 0.13, 0.06, 0, hi);
    add(0.16, 0.34, 0.1, 0.14, -0.2, 0, dark, 0, -0.28);
    g.position.set(x, y, z);
    g.rotation.y = -0.5;
    g.visible = false;
    this.group.add(g);
    this.addGlow(x, y + 0.06, z, 0xffb050, 3.6, 3.6, 0.4);
    this.pickup = { level: 60, pos: new THREE.Vector3(x, y, z), mesh: g, taken: false };
  }

  /** Le joueur possède déjà le LANCE-CUIVRE (sauvegarde ou mode qui l'offre) : le socle du 7-01 est vide. */
  setCopperOwned(owned: boolean): void {
    this.copperOwned = owned;
    if (this.pickup) {
      this.pickup.taken = owned;
      if (owned) this.pickup.mesh.visible = false;
    }
  }

  private addPuzzleSwitch(puzzle: PuzzleState, index: number, pos: THREE.Vector3, color: number): void {
    const material = new THREE.MeshBasicMaterial({ color });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), material);
    mesh.position.copy(pos);
    this.group.add(mesh);
    // hp non nul : les tirs ne déclenchent onWorldHit que sur les boîtes avec hp > 0.
    // damageBox intercepte les interrupteurs avant toute déduction de PV.
    const box = this.world.addBox(
      new THREE.Vector3(pos.x - 0.45, pos.y - 0.45, pos.z - 0.45),
      new THREE.Vector3(pos.x + 0.45, pos.y + 0.45, pos.z + 0.45),
      'switch',
      9999,
    );
    // Une lumière par interrupteur uniquement dans les zones historiques
    // (les zones générées se contentent de leurs deux lumières de zone).
    if (puzzle.level % LEVELS_PER_CHAPTER === 0) this.light(pos.clone(), color, 8, 6);
    this.pedestal(pos.x, pos.z, color, puzzle.level >= 50 ? 'steel' : puzzle.level >= 40 ? 'tile' : puzzle.level >= 30 ? 'abyss' : puzzle.level >= 20 ? 'ember' : 'tile');
    puzzle.switches.push({ mesh, box, index, active: false, color, material });
  }

  private resetPuzzle(puzzle: PuzzleState): void {
    // (COOP invité : resetPuzzle remet la porte et le portail à l'état neuf du niveau.)
    puzzle.solved = false;
    puzzle.bossFired = false;
    puzzle.bossDead = false;
    puzzle.completed = false;
    puzzle.next = 0;
    for (const sw of puzzle.switches) {
      sw.active = false;
      sw.material.color.setHex(sw.color);
    }
    puzzle.gateBox.alive = true;
    puzzle.gate.position.y = puzzle.gateClosedY;
    puzzle.gate.visible = true;
    puzzle.exit.visible = false;
  }

  /** Portes franchies dans l'ordre de progression (du sas vers la sortie) : sert aux écarts du MIROIR. */
  doorsFor(level: number): MirrorDoorDef[] {
    return this.levelDoors.get(level) ?? [];
  }

  /** Dangers de salle ACTIFS du niveau actif (zone qui blesse, rayon r en mètres autour de x,z).
   *  Vide en qualité BAS ou quand aucun danger n'est dans sa phase active. Dégâts appliqués par game.ts. */
  hazardZones(): HazardZone[] {
    if (this.quality === 'low') return [];
    const out: HazardZone[] = [];
    for (const hz of this.hazards) {
      if (hz.level !== this.activeLevel) continue;
      // v1.62 — Dalle à pointes : elle ne blesse que pendant son état actif (0,8 s après le télégraphe de 1,0 s).
      if (hz.kind === 'pointes') {
        if (hz.trig === 'active') out.push({ x: hz.x, z: hz.z, r: hz.r, kind: hz.kind });
        continue;
      }
      const t = (hz.timer + hz.phase) % HAZARD_PERIOD;
      if (t >= HAZARD_WARN && t < HAZARD_WARN + HAZARD_ACTIVE) out.push({ x: hz.x, z: hz.z, r: hz.r, kind: hz.kind });
    }
    return out;
  }

  /** Tous les dangers du niveau actif avec leur phase (avertissement, actif, repos) — HUD, debug, tests. */
  hazardMarks(): HazardMark[] {
    const out: HazardMark[] = [];
    for (const hz of this.hazards) {
      if (hz.level !== this.activeLevel) continue;
      const t = (hz.timer + hz.phase) % HAZARD_PERIOD;
      const phase: HazardMark['phase'] =
        this.quality === 'low'
          ? 'rest'
          : hz.kind === 'pointes'
            ? hz.trig === 'warn'
              ? 'warn'
              : hz.trig === 'active'
                ? 'active'
                : 'rest'
            : t < HAZARD_WARN
              ? 'warn'
              : t < HAZARD_WARN + HAZARD_ACTIVE
                ? 'active'
                : 'rest';
      out.push({ level: hz.level, x: hz.x, z: hz.z, r: hz.r, kind: hz.kind, phase });
    }
    return out;
  }

  setActiveLevel(level: number): void {
    this.activeLevel = level;
    this.quoteFired = false;
    this.room1Fired = false;
    this.room2Fired = false;
    this.arenaFired = false;
    this.bossFired = false;
    this.secretFound = false;
    for (const c of this.collectibles) {
      c.taken = false;
      c.hinted = false;
      const active = c.level === level;
      const ch = c.challenge;
      c.locked = ch !== null;
      c.mesh.visible = active && !c.locked;
      if (ch) {
        if (ch.cage) ch.cage.visible = active;
        if (ch.cageBox) ch.cageBox.alive = active;
        for (const s of ch.seals) {
          s.hit = false;
          s.box.alive = active;
          s.mesh.visible = active;
        }
        if (ch.crate) {
          ch.crate.hp = ch.crate.maxHp;
          ch.crate.box.alive = active;
          ch.crate.mesh.visible = active;
          ch.crate.mesh.scale.setScalar(1);
          ch.crate.mesh.rotation.y = 0;
        }
      }
    }
    this.arenaClosed = false;
    this.bossGateClosed = false;
    for (const cp of this.checkpoints) cp.active = false;
    if (this.gate && this.gateBox) {
      this.gate.visible = false;
      this.gateBox.alive = false;
    }
    if (this.barrierWall) this.barrierWall.alive = false;
    if (this.bossGateMesh && this.bossGateBox) {
      this.bossGateMesh.visible = false;
      this.bossGateBox.alive = false;
    }
    for (const puzzle of this.puzzles.values()) this.resetPuzzle(puzzle);
    for (const [lvl, lights] of this.procLights) {
      const on = lvl === level;
      for (const li of lights) li.visible = on;
    }
    // v1.23 : lampes statiques, halos et décor lourd du seul niveau actif (les autres niveaux sont coupés).
    for (const [lvl, lights] of this.staticLights) {
      const on = lvl === level;
      for (const li of lights) li.visible = on;
    }
    for (const g of this.glows) g.sp.visible = g.lvl === level;
    const std = this.quality !== 'low';
    for (const o of this.heavyDeco) o.visible = std && Number(o.userData.lvl ?? 0) === level;
    // Dangers de salle (v1.22) : les cycles du niveau choisi repartent de zéro.
    for (const hz of this.hazards) {
      if (hz.level === level) {
        hz.timer = 0;
        hz.jetT = 0;
        hz.core.visible = false;
        hz.core.scale.y = 1;
        hz.core.rotation.y = 0;
        // v1.62 : une dalle à pointes repart au repos à chaque entrée dans la salle.
        hz.trig = 'idle';
        hz.trigT = 0;
        hz.ring.scale.set(1, 1, 1);
      }
    }
  }

  private addCheckpoint(pos: THREE.Vector3, yaw: number, index: number, withLight = true): void {
    const mesh = new THREE.Mesh(
      new THREE.CircleGeometry(1.3, 16),
      new THREE.MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(pos.x, pos.y + 0.02, pos.z);
    this.group.add(mesh);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.3, 1.45, 16),
      new THREE.MeshBasicMaterial({ color: 0xff5050, side: THREE.DoubleSide, transparent: true, opacity: 0.8 }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pos.x, pos.y + 0.04, pos.z);
    this.group.add(ring);
    this.checkpoints.push({ pos: pos.clone(), yaw, active: false, mesh, ring });
    if (withLight) this.light(pos.clone().setY(pos.y + 1.4), 0xff2010, 8, 7);
    // Colonne de lumière : le checkpoint se lit de loin.
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.35, 7, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xff2a20,
        transparent: true,
        opacity: 0.07,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    beam.position.set(pos.x, pos.y + 3.5, pos.z);
    this.group.add(beam);
  }

  // ---------------------------------------------------------------- update
  update(dt: number, playerPos: THREE.Vector3): void {
    this.time += dt;
    // v1.23 : budget d'éclairage et de halos (niveau actif, 3 lampes les plus proches en HAUT) et rouages instanciés.
    this.updateLightAndGlowBudget(playerPos);
    this.updateGears(this.time);
    // v1.43 : brume des lampes et des gueules (animation lente) et halo de poussière autour de la caméra.
    this.updateDustHalo(dt, playerPos);
    // v1.39 : décors animés — pièces suspendues, pistons, poussière des faisceaux, lave qui ondule, braises.
    for (const sw of this.swings) sw.obj.rotation[sw.axis] = Math.sin(this.time * sw.speed + sw.phase) * sw.amp;
    for (const b of this.bobs) b.obj.position.y = b.baseY + Math.sin(this.time * b.speed + b.phase) * b.amp;
    // v1.42 : vitraux et néons — palpitation lente et grésillement bref des tubes.
    for (const pu of this.pulsers) {
      const tt = this.time * pu.speed + pu.phase;
      let k = pu.base + pu.amp * Math.sin(tt);
      if (pu.flicker > 0) {
        const f = Math.sin(tt * 1.7) * Math.sin(tt * 4.3 + 1.1);
        if (f > 0.62) k -= pu.flicker;
        else if (f < -0.78) k += pu.flicker * 0.5;
      }
      pu.mat.opacity = clamp(k, 0.04, 1);
    }
    if (this.shaftDustPos && this.shaftDustBase && this.shaftDustSeed) {
      const dp = this.shaftDustPos;
      const db = this.shaftDustBase;
      const ds = this.shaftDustSeed;
      const dn = dp.length / 3;
      const tt = this.time;
      for (let i = 0; i < dn; i++) {
        const s0 = ds[i * 2]!;
        const s1 = ds[i * 2 + 1]!;
        dp[i * 3] = db[i * 3]! + Math.sin(tt * 0.27 * s1 + s0) * 0.3;
        dp[i * 3 + 1] = db[i * 3 + 1]! + Math.sin(tt * 0.21 * s1 + s0 * 1.7) * 0.38;
        dp[i * 3 + 2] = db[i * 3 + 2]! + Math.cos(tt * 0.24 * s1 + s0 * 1.3) * 0.3;
      }
      if (this.shaftDust && this.shaftDust.geometry.attributes.position) {
        (this.shaftDust.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      }
    }
    const emberTex = this.tex.ember;
    if (emberTex) {
      emberTex.offset.x = (Math.sin(this.time * 0.11) * 0.02 + this.time * 0.006) % 1;
      emberTex.offset.y = Math.sin(this.time * 0.07) * 0.016;
    }
    // v1.40 : les reflets PBR des surfaces respirent lentement (scintillement discret du métal, du cuivre et du marbre).
    {
      let si = 0;
      for (const m of this.stdMats.values()) {
        m.envMapIntensity = this.stdEnv * (1 + 0.08 * Math.sin(this.time * 0.7 + si * 1.37));
        si++;
      }
    }
    if (this.quality !== 'low') {
      for (let i = 0; i < this.emberVents.length; i++) {
        const ev = this.emberVents[i]!;
        if (ev.level !== this.activeLevel) continue;
        const ex = ev.x - playerPos.x;
        const ez = ev.z - playerPos.z;
        if (ex * ex + ez * ez > 26 * 26) continue;
        ev.timer -= dt;
        if (ev.timer <= 0) {
          ev.timer = ev.period;
          this.steamPos.set(ev.x + Math.sin(this.time * 1.3 + i) * 0.25, ev.y, ev.z + Math.cos(this.time * 1.1 + i) * 0.25);
          this.fx.smoke(this.steamPos, 1, 0.34, ev.color ?? 0xff7a2a);
        }
      }
    }
    this.steamTimer -= dt;
    if (this.steamTimer <= 0) {
      this.steamTimer = 0.22;
      const vent = this.steamVents[Math.floor(Math.random() * this.steamVents.length)];
      if (vent) this.fx.steam(vent, 1);
    }
    for (const belt of this.conveyorBelts) {
      belt.position.z = 7.5 + Math.sin(this.time * 0.7) * 0.06;
    }
    // Sang : teinte et soin lent quand on marche dedans.
    for (const plane of this.bloodPlanes) {
      plane.rotation.z = Math.sin(this.time * 0.25) * 0.05;
      (plane.material as THREE.MeshBasicMaterial).opacity = 0.42 + Math.sin(this.time * 0.9) * 0.06;
    }
    for (const cp of this.checkpoints) {
      const pulse = 0.45 + Math.sin(this.time * 3) * 0.15;
      (cp.mesh.material as THREE.MeshBasicMaterial).opacity = cp.active ? pulse + 0.25 : pulse;
      (cp.ring.material as THREE.MeshBasicMaterial).opacity = cp.active ? 0.95 : 0.4;
      cp.ring.rotation.z += dt * 0.8;
    }
    if (this.secretObject) {
      this.secretObject.rotation.y += dt * 0.6;
      this.secretObject.position.y = Math.sin(this.time * 1.4) * 0.08;
    }
    // Crânes d'or : rotation, défi doré (sceaux, indice) et ramassage sur le niveau actif.
    for (const c of this.collectibles) {
      if (c.level !== this.activeLevel || c.taken) continue;
      const ch = c.challenge;
      if (c.locked && ch) {
        for (const s of ch.seals) {
          if (s.hit) continue;
          s.mesh.rotation.y += dt * 1.9;
          s.mesh.rotation.x = Math.sin(this.time * 1.6 + s.mesh.position.z) * 0.25;
        }
        if (!c.hinted && playerPos.distanceTo(c.pos) < 12) {
          c.hinted = true;
          this.hooks.onSecretHint(c.level, c.kind);
        }
        continue;
      }
      c.mesh.rotation.y += dt * 1.6;
      if (playerPos.distanceTo(c.pos) < 1.45) {
        c.taken = true;
        c.mesh.visible = false;
        this.hooks.onCollectible(c.level);
      }
    }
    // Socle du LANCE-CUIVRE (v1.25) : l'arme flotte au-dessus du piédestal et se ramasse au contact.
    if (this.pickup) {
      const on = this.pickup.level === this.activeLevel && !this.pickup.taken && !this.copperOwned;
      if (on) {
        this.pickup.mesh.rotation.y += dt * 1.1;
        this.pickup.mesh.position.y = this.pickup.pos.y + Math.sin(this.time * 1.6) * 0.09;
        this.pickup.mesh.visible = true;
        // Ramassage au contact : distance au sol (l'arme flotte au-dessus du socle, à 2,1 m du sol).
        const ddx = playerPos.x - this.pickup.pos.x;
        const ddz = playerPos.z - this.pickup.pos.z;
        if (Math.hypot(ddx, ddz) < 1.9 && Math.abs(playerPos.y - (this.pickup.pos.y - 2.12)) < 2.5) {
          this.pickup.taken = true;
          this.pickup.mesh.visible = false;
          this.copperOwned = true;
          this.hooks.onWeaponPickup('copper');
        }
      } else {
        this.pickup.mesh.visible = false;
      }
    }
    if (this.gate) this.gate.position.y = clamp(this.gate.position.y, 0, 6.5);
    if (this.bossGateMesh) this.bossGateMesh.position.y += 0;
    for (const spin of this.spinners) spin.obj.rotation.y += dt * spin.speed;
    // Machine-Monde (v1.20) : jets de vapeur des buses du niveau actif et lampes à arc qui pulsent.
    // v1.23 : en HAUT, seules les 3 buses du niveau actif les plus proches du joueur émettent (particules plafonnées).
    const hiQ = this.quality === 'high';
    const jetPick: { jet: { level: number; x: number; y: number; z: number; timer: number; period: number }; d: number }[] = [];
    // v1.56 : buses et fumées indexées par niveau (une seule salle parcourue par image).
    if (!this.jetsByLevel) {
      this.jetsByLevel = new Map();
      this.smokeByLevel = new Map();
      for (const jet of this.steamJets) {
        const a = this.jetsByLevel.get(jet.level) ?? [];
        a.push(jet);
        this.jetsByLevel.set(jet.level, a);
      }
      for (const sm of this.smokeVents) {
        const a = this.smokeByLevel.get(sm.level) ?? [];
        a.push(sm);
        this.smokeByLevel.set(sm.level, a);
      }
    }
    for (const jet of this.jetsByLevel.get(this.activeLevel) ?? []) {
      if (!hiQ) {
        jet.timer -= dt;
        if (jet.timer <= 0) {
          jet.timer = jet.period;
          this.steamPos.set(jet.x, jet.y, jet.z);
          this.fx.steam(this.steamPos, 1);
        }
        continue;
      }
      const dx = jet.x - playerPos.x;
      const dz = jet.z - playerPos.z;
      const d = dx * dx + dz * dz;
      if (d <= 28 * 28) jetPick.push({ jet, d });
    }
    if (hiQ && jetPick.length > 0) {
      jetPick.sort((a, b) => a.d - b.d);
      const maxJets = 3;
      for (let i = 0; i < jetPick.length; i++) {
        const jet = jetPick[i]!.jet;
        if (i >= maxJets) {
          jet.timer = Math.max(jet.timer, 0.4);
          continue;
        }
        jet.timer -= dt;
        if (jet.timer <= 0) {
          jet.timer = jet.period;
          this.steamPos.set(jet.x, jet.y, jet.z);
          this.fx.steam(this.steamPos, 1);
        }
      }
    }
    for (const lamp of this.pulseLamps) {
      if (!lamp.light.visible) continue;
      lamp.light.intensity = lamp.base * (0.72 + 0.23 * Math.sin(this.time * lamp.speed + lamp.phase) + 0.07 * Math.sin(this.time * 9.7 + lamp.phase * 3.1));
    }
    // Dangers de salle (v1.22) : cycle avertissement → actif → repos, uniquement pour le niveau actif.
    // En qualité BAS, les dangers sont éteints (décor lourd masqué, aucune zone blessante).
    for (const hz of this.hazards) {
      if (hz.level !== this.activeLevel || this.quality === 'low') {
        hz.core.visible = false;
        continue;
      }
      const ringMat = hz.ring.material as THREE.MeshBasicMaterial;
      if (hz.kind === 'pointes') {
        // v1.62 — Dalle à pointes : elle se déclenche au passage du joueur (2,6 m au sol au plus), télégraphie
        // 1,0 s (anneau rouge clignotant qui grandit de 0,45 à 1 × le rayon), frappe 0,8 s (piquets sortis) puis
        // se repose 1,2 s avant de pouvoir se réarmer.
        const dxp = playerPos.x - hz.x;
        const dzp = playerPos.z - hz.z;
        const near = dxp * dxp + dzp * dzp <= POINTES_TRIGGER * POINTES_TRIGGER && Math.abs(playerPos.y) < 1.5;
        if (hz.trig === 'idle') {
          ringMat.opacity = 0.34;
          hz.ring.scale.set(1, 1, 1);
          hz.core.visible = false;
          if (near) {
            hz.trig = 'warn';
            hz.trigT = 0;
          }
        } else if (hz.trig === 'warn') {
          hz.trigT += dt;
          const k = Math.min(1, hz.trigT / POINTES_WARN);
          ringMat.opacity = 0.35 + 0.55 * Math.abs(Math.sin(hz.trigT * 12));
          hz.ring.scale.set(0.45 + 0.55 * k, 0.45 + 0.55 * k, 1);
          hz.core.visible = false;
          if (hz.trigT >= POINTES_WARN) {
            hz.trig = 'active';
            hz.trigT = 0;
            hz.ring.scale.set(1, 1, 1);
            hz.core.visible = true;
            hz.core.scale.y = 1;
          }
        } else if (hz.trig === 'active') {
          hz.trigT += dt;
          ringMat.opacity = 0.95;
          hz.core.visible = true;
          hz.core.scale.y = Math.min(1, 0.25 + hz.trigT / 0.12);
          if (hz.trigT >= POINTES_ACTIVE) {
            hz.trig = 'cool';
            hz.trigT = 0;
            hz.core.visible = false;
          }
        } else {
          hz.trigT += dt;
          ringMat.opacity = 0.22;
          hz.core.visible = false;
          if (hz.trigT >= POINTES_REST) {
            hz.trig = 'idle';
            hz.trigT = 0;
          }
        }
        continue;
      }
      hz.timer += dt;
      const t = (hz.timer + hz.phase) % HAZARD_PERIOD;
      if (t < HAZARD_WARN) {
        // Avertissement : anneau clignotant, cœur encore éteint.
        ringMat.opacity = 0.35 + 0.55 * Math.abs(Math.sin(t * 12));
        hz.core.visible = false;
      } else if (t < HAZARD_WARN + HAZARD_ACTIVE) {
        const a = (t - HAZARD_WARN) / HAZARD_ACTIVE;
        ringMat.opacity = 0.95;
        hz.core.visible = true;
        if (hz.spin) hz.spin.rotation.y += dt * (hz.kind === 'broyeurs' ? 9 : 3.2);
        if (hz.kind === 'brulures' || hz.kind === 'forges') hz.core.scale.y = 0.75 + 0.35 * Math.abs(Math.sin(a * Math.PI * 3));
        if (hz.kind === 'lames') hz.core.rotation.y += dt * 1.6;
        if (hz.kind === 'vapeur' || hz.kind === 'forges') {
          hz.jetT -= dt;
          if (hz.jetT <= 0) {
            hz.jetT = 0.26;
            this.steamPos.set(hz.x, 0.9, hz.z);
            this.fx.steam(this.steamPos, 1);
          }
        }
      } else {
        ringMat.opacity = 0.22;
        hz.core.visible = false;
      }
    }
    // Fumées légères (v1.22) des salles des chapitres 1 à 5 (coupées en qualité BAS).
    // v1.23 : plafonnées aux 2 émissions du niveau actif les plus proches du joueur (et à 30 m).
    if (this.quality !== 'low') {
      const smokePick: { sm: { level: number; x: number; y: number; z: number; timer: number; period: number }; d: number }[] = [];
      for (const sm of this.smokeByLevel?.get(this.activeLevel) ?? []) {
        const dx = sm.x - playerPos.x;
        const dz = sm.z - playerPos.z;
        const d = dx * dx + dz * dz;
        if (d <= 30 * 30) smokePick.push({ sm, d });
      }
      smokePick.sort((a, b) => a.d - b.d);
      for (let i = 0; i < smokePick.length; i++) {
        const sm = smokePick[i]!.sm;
        if (i >= 2) {
          sm.timer = Math.max(sm.timer, 0.35);
          continue;
        }
        sm.timer -= dt;
        if (sm.timer <= 0) {
          sm.timer = sm.period;
          this.steamPos.set(sm.x, sm.y, sm.z);
          this.fx.steam(this.steamPos, 1);
        }
      }
    }

    // Portails d'énigme : rotation et détection de sortie.
    const activePuzzle = this.puzzles.get(this.activeLevel);
    for (const puzzle of this.puzzles.values()) {
      if (puzzle.exit.visible) {
        puzzle.exit.rotation.z += dt * 1.2;
        puzzle.exit.rotation.y += dt * 0.4;
      }
      for (const sw of puzzle.switches) {
        if (!puzzle.solved && !sw.active) {
          sw.mesh.rotation.y += dt * 0.55;
          sw.mesh.rotation.x = Math.sin(this.time * 1.4 + sw.index) * 0.12;
        } else {
          sw.mesh.rotation.y += dt * 2.2;
          sw.mesh.rotation.x = damp(sw.mesh.rotation.x, 0, 8, dt);
        }
      }
    }
    // Énigme résolue : le boss du niveau est invoqué (une fois).
    if (activePuzzle && activePuzzle.solved && !activePuzzle.bossFired) {
      activePuzzle.bossFired = true;
      this.hooks.onBoss(activePuzzle.level);
    }
    // Le portail ne s'active qu'après la mort du boss.
    if (
      activePuzzle?.solved &&
      activePuzzle.bossDead &&
      !activePuzzle.completed &&
      playerPos.distanceTo(activePuzzle.exitPos) < 2.4
    ) {
      activePuzzle.completed = true;
      this.hooks.onLevelComplete(activePuzzle.level);
    }

    // Déclencheurs de Prelude uniquement.
    if (this.activeLevel === 0 && !this.quoteFired && playerPos.z < 1.4) {
      this.quoteFired = true;
      this.hooks.onQuote();
    }
    if (this.activeLevel === 0 && !this.room1Fired && playerPos.z < -1.5) {
      this.room1Fired = true;
      this.hooks.onRoom1();
    }
    if (this.activeLevel === 0 && !this.room2Fired && playerPos.z < -33) {
      this.room2Fired = true;
      this.hooks.onRoom2();
    }
    if (this.activeLevel === 0 && !this.arenaFired && playerPos.z < -67) {
      this.arenaFired = true;
      this.hooks.onArena();
    }
    if (this.activeLevel === 0 && !this.bossFired && playerPos.distanceTo(BOSS_CENTER) < 21) {
      this.bossFired = true;
      this.hooks.onBoss(0);
    }
    if (this.activeLevel === 0 && !this.secretFound && playerPos.x > 14.2 && playerPos.z > -46.5 && playerPos.z < -41.5) {
      this.secretFound = true;
      this.hooks.onSecret();
    }
    for (const cp of this.checkpoints) {
      if (cp.active) continue;
      const dx = playerPos.x - cp.pos.x;
      const dz = playerPos.z - cp.pos.z;
      if (Math.hypot(dx, dz) < 1.6 && Math.abs(playerPos.y - cp.pos.y) < 2) {
        cp.active = true;
        const idx = this.checkpoints.indexOf(cp);
        this.hooks.onCheckpoint(idx, cp.pos, cp.yaw);
        this.fx.ring(cp.pos.clone(), 2.2);
      }
    }
  }

  inBlood(pos: THREE.Vector3): boolean {
    for (const zone of this.bloodZones) {
      if (Math.hypot(pos.x - zone.pos.x, pos.z - zone.pos.z) < zone.radius && Math.abs(pos.y - zone.pos.y) < 1.6) {
        return true;
      }
    }
    return false;
  }

  bloodHeal(pos: THREE.Vector3): number {
    for (const zone of this.bloodZones) {
      if (Math.hypot(pos.x - zone.pos.x, pos.z - zone.pos.z) < zone.radius && Math.abs(pos.y - zone.pos.y) < 1.6) {
        return zone.heal;
      }
    }
    return 0;
  }

  setArenaClosed(closed: boolean): void {
    this.arenaClosed = closed;
    if (this.gate && this.gateBox) {
      this.gate.visible = true;
      this.gate.position.y = closed ? 3.25 : 9;
      this.gateBox.alive = closed;
      this.gateMeshSync();
    }
    if (this.barrierWall) this.barrierWall.alive = closed;
    if (this.bossGateMesh && this.bossGateBox) {
      // La porte du boss ne se ferme qu'à l'entrée du boss (gérée séparément).
      void this.bossGateMesh;
      void this.bossGateBox;
    }
  }

  private gateMeshSync(): void {
    if (!this.gate || !this.gateBox) return;
    if (this.gateBox.alive) {
      this.gate.position.y = 3.25;
    } else {
      this.gate.position.y = 6.6;
    }
  }

  setBossGateClosed(closed: boolean): void {
    this.bossGateClosed = closed;
    if (this.bossGateMesh && this.bossGateBox) {
      this.bossGateMesh.visible = true;
      this.bossGateBox.alive = closed;
      this.bossGateMesh.position.y = closed ? -35.5 : -31;
    }
  }

  /** v1.26 — Herse du boss de salle du niveau actif : fermée = bloquée et visible, ouverte = levée au plafond. */
  setRoomDoorClosed(closed: boolean): void {
    const d = this.roomDoors.get(this.activeLevel);
    if (!d) return;
    d.closed = closed;
    d.mesh.visible = true;
    if (d.box) d.box.alive = closed;
    d.mesh.position.y = closed ? d.closedY : d.openY;
  }

  // Appelé à la mort du boss : le portail du niveau s'allume derrière la porte.
  openExit(level: number): void {
    const puzzle = this.puzzles.get(level);
    if (!puzzle) return;
    puzzle.bossDead = true;
    puzzle.exit.visible = true;
    this.fx.ring(puzzle.exitPos.clone().setY(0.4), 6);
  }

  // Annule une validation en cours (mort pendant le compte à rebours) : le portail reste à reprendre.
  cancelComplete(level: number): void {
    const puzzle = this.puzzles.get(level);
    if (puzzle) puzzle.completed = false;
  }

  /** COOP : état de progression du niveau actif, envoyé par l'hôte dans chaque snapshot. */
  netState(): { solved: boolean; bossDead: boolean; completed: boolean; arenaClosed: boolean; bossGateClosed: boolean; roomDoorClosed: boolean } {
    const pz = this.puzzles.get(this.activeLevel);
    return {
      solved: Boolean(pz?.solved),
      bossDead: Boolean(pz?.bossDead),
      completed: Boolean(pz?.completed),
      arenaClosed: this.arenaClosed,
      bossGateClosed: this.bossGateClosed,
      roomDoorClosed: this.roomDoors.get(this.activeLevel)?.closed ?? false,
    };
  }

  /** COOP invité : applique l'état de l'hôte (porte d'énigme ouverte, portail allumé, arène fermée). */
  applyNetState(st: { solved: boolean; bossDead: boolean; completed: boolean; arenaClosed: boolean; bossGateClosed: boolean; roomDoorClosed?: boolean }): void {
    const pz = this.puzzles.get(this.activeLevel);
    if (pz) {
      if (st.solved && !pz.solved) {
        pz.solved = true;
        pz.bossFired = true;
        for (const sw of pz.switches) {
          sw.active = true;
          sw.material.color.setHex(0xffffff);
        }
        pz.gateBox.alive = false;
        pz.gate.position.y = pz.gateOpenY;
        this.fx.ring(pz.gate.position.clone(), 3.5);
      }
      if (st.bossDead && !pz.bossDead) {
        pz.bossDead = true;
        pz.exit.visible = true;
        this.fx.ring(pz.exitPos.clone().setY(0.4), 6);
      }
      if (!st.completed && pz.completed) pz.completed = false;
    }
    if (st.arenaClosed !== this.arenaClosed) this.setArenaClosed(st.arenaClosed);
    if (st.bossGateClosed !== this.bossGateClosed) this.setBossGateClosed(st.bossGateClosed);
    const rd = this.roomDoors.get(this.activeLevel);
    if (rd && st.roomDoorClosed !== undefined && st.roomDoorClosed !== rd.closed) this.setRoomDoorClosed(st.roomDoorClosed);
  }

  damageBox(box: Box, damage: number, hitPoint?: THREE.Vector3): boolean {
    for (const puzzle of this.puzzles.values()) {
      const sw = puzzle.switches.find((s) => s.box === box);
      if (!sw) continue;
      if (puzzle.solved || sw.active) return true;
      if (puzzle.order && puzzle.order[puzzle.next] !== sw.index) {
        for (const s of puzzle.switches) {
          s.active = false;
          s.material.color.setHex(s.color);
        }
        puzzle.next = 0;
        this.hooks.onPuzzleProgress(puzzle.level, 0, puzzle.switches.length, true);
        this.fx.sparks(hitPoint ?? sw.mesh.position.clone(), new THREE.Vector3(0, 1, 0), 10, 0xff3020);
        return true;
      }
      sw.active = true;
      sw.material.color.setHex(0xffffff);
      puzzle.next++;
      this.fx.sparks(hitPoint ?? sw.mesh.position.clone(), new THREE.Vector3(0, 1, 0), 10, sw.color);
      const active = puzzle.switches.filter((s) => s.active).length;
      this.hooks.onPuzzleProgress(puzzle.level, active, puzzle.switches.length, false);
      if (active === puzzle.switches.length) {
        puzzle.solved = true;
        puzzle.gateBox.alive = false;
        puzzle.gate.position.y = puzzle.gateOpenY;
        this.hooks.onPuzzleSolved(puzzle.level);
      }
      return true;
    }
    // Sceaux dorés : un tir les éteint ; le dernier ouvre la cage du crâne.
    for (const c of this.collectibles) {
      const ch = c.challenge;
      if (!ch || c.level !== this.activeLevel || c.taken) continue;
      const seal = ch.seals.find((s) => s.box === box);
      if (!seal) continue;
      if (seal.hit || !c.locked) return true;
      seal.hit = true;
      seal.box.alive = false;
      seal.mesh.visible = false;
      this.fx.sparks(hitPoint ?? seal.mesh.position.clone(), new THREE.Vector3(0, 1, 0), 14, 0xffd24a);
      this.fx.ring(seal.mesh.position.clone(), 2.4);
      const hits = ch.seals.filter((s) => s.hit).length;
      if (hits >= ch.seals.length) {
        this.unlockSecret(c);
      } else {
        this.hooks.onSecretSeal(c.level, hits, ch.seals.length, 'seal');
      }
      return true;
    }
    const dest = this.destructibles.find((d) => d.box === box);
    if (!dest) return false;
    dest.hp -= damage;
    if (dest.hp > 0) {
      if (dest.kind === 'goldCrate') {
        // Retour par tir : la caisse se fendille (elle rétrécit) et annonce ses paliers sur trois.
        const total = 3;
        const hits = Math.min(total - 1, Math.max(1, Math.ceil(((dest.maxHp - dest.hp) / dest.maxHp) * total)));
        dest.mesh.scale.setScalar(0.86 + 0.14 * (dest.hp / dest.maxHp));
        dest.mesh.rotation.y += 0.14;
        this.fx.sparks(hitPoint ?? dest.mesh.position.clone(), new THREE.Vector3(0, 1, 0), 8, 0xffd24a);
        const c = this.collectibles.find((k) => k.challenge?.crate === dest);
        if (c) this.hooks.onSecretSeal(c.level, hits, total, 'crate');
        return true;
      }
      this.fx.sparks(hitPoint ?? dest.mesh.position.clone(), new THREE.Vector3(0, 1, 0), 4, dest.kind === 'failleLens' ? 0x45f0d0 : 0xffc080);
      return true;
    }
    box.alive = false;
    dest.mesh.visible = false;
    const pos = dest.mesh.position.clone();
    if (dest.kind === 'barrel') {
      this.fx.explosion(pos, 5);
      this.fx.ring(pos.clone().setY(this.world.groundAt(pos.x, pos.y + 1, pos.z)), 6);
      this.hooks.onBarrel(pos);
    } else if (dest.kind === 'goldCrate') {
      // Caisse dorée brisée : le crâne qu'elle enfermait apparaît.
      this.fx.gib(pos, new THREE.Vector3(0, 1, 0), 18, 6);
      this.fx.sparks(pos, new THREE.Vector3(0, 1, 0), 24, 0xffd24a);
      this.fx.explosion(pos, 4);
      const c = this.collectibles.find((k) => k.challenge?.crate === dest);
      if (c) this.unlockSecret(c);
      return true;
    } else if (dest.kind === 'grate') {
      this.grateBroken = true;
      dest.mesh.visible = false;
      this.fx.gib(pos, new THREE.Vector3(1, 0.4, 0), 10, 5);
      this.fx.sparks(pos, new THREE.Vector3(1, 0, 0), 12, 0xffe0a0);
    } else if (dest.kind === 'failleLens') {
      // v1.34 — 4-08 : la LENTILLE DE FAILLE éclate en éclats cyan et aveugle l'ŒIL DE LA FAILLE (hooks game.ts).
      this.fx.gib(pos, new THREE.Vector3(0, 1, 0), 16, 5);
      this.fx.sparks(pos.clone().setY(pos.y + 0.6), new THREE.Vector3(0, 1, 0), 26, 0x45f0d0);
      this.fx.ring(pos.clone().setY(0.2), 3.5);
      this.fx.explosion(pos, 3);
      this.hooks.onFailleLens?.(pos.clone());
      return true;
    } else {
      this.fx.gib(pos, new THREE.Vector3(0, 1, 0), 16, 6);
      this.fx.explosion(pos, 4);
    }
    this.fx.bloodPool(pos.clone().setY(this.world.groundAt(pos.x, pos.y + 1, pos.z)), 3);
    return true;
  }

  damageArea(pos: THREE.Vector3, radius: number, damage: number): void {
    for (const dest of [...this.destructibles]) {
      if (!dest.box.alive) continue;
      const d = dest.mesh.position.distanceTo(pos);
      if (d < radius + 2) {
        this.damageBox(dest.box, damage * clamp(1 - d / (radius + 2), 0.25, 1), pos);
      }
    }
  }

  /** v1.34 — 4-08 : position du centre de l'ŒIL DE LA FAILLE du décor (null hors 4-08). */
  failleEyePos(): { x: number; y: number; z: number } | null {
    return this.failleEye;
  }

  /** v1.34 — 4-08 : le décor s'efface quand le gardien 'faille' prend la place de l'ŒIL DE LA FAILLE. */
  setFailleEyeTaken(taken: boolean): void {
    if (this.failleEyeGroup) this.failleEyeGroup.visible = !taken;
  }

  /** v1.34 — 4-08 : la LENTILLE DE FAILLE se reforme quand l'ŒIL DE LA FAILLE recouvre la vue. */
  resetFailleLens(): void {
    const d = this.failleLens;
    if (!d) return;
    d.hp = d.maxHp;
    d.box.hp = d.maxHp;
    d.box.alive = true;
    d.mesh.visible = true;
  }

  getSecretObject(): THREE.Group | null {
    return this.secretObject;
  }

  dispose(): void {
    this.scene.remove(this.group);
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mat = obj.material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat.dispose();
      } else if (obj instanceof THREE.Sprite) {
        obj.material.dispose();
      }
    });
    for (const tex of this.signTextures) tex.dispose();
    this.signTextures.length = 0;
    for (const m of this.stdMats.values()) m.dispose();
    for (const m of this.mats.values()) m.dispose();
    this.decoMats.clear();
    this.mats.clear();
    this.stdMats.clear();
    this.solidMeshes.length = 0;
    this.heavyDeco.length = 0;
    this.staticLights.clear();
    this.swings.length = 0;
    this.bobs.length = 0;
    this.pulsers.length = 0;
    this.shaftSpecs.length = 0;
    this.shaftDust = null;
    this.shaftDustPos = null;
    this.shaftDustBase = null;
    this.shaftDustSeed = null;
    this.emberVents.length = 0;
    this.fogSpecs.length = 0;
    this.fogMeshes.length = 0;
    this.fogMat = null;
    this.dustZones.length = 0;
    if (this.dustHalo) {
      this.scene.remove(this.dustHalo);
      (this.dustHalo.material as THREE.SpriteMaterial).dispose();
      this.dustHalo = null;
    }
    this.dustAmt = 0;
    this.glows.length = 0;
    this.glowPick.length = 0;
    this.gearSpecs.length = 0;
    this.gearBatches.length = 0;
    this.steamSpecs.length = 0;
    this.gearGeoCache.deco = null;
    this.gearGeoCache.hub = null;
    this.failleEye = null;
    this.failleEyeGroup = null;
    this.failleLens = null;
    this.destructibles.length = 0;
    this.spinners.length = 0;
    this.steamJets.length = 0;
    this.pulseLamps.length = 0;
    this.hazards.length = 0;
    this.smokeVents.length = 0;
    this.collectibles.length = 0;
    this.pickup = null;
    this.copperOwned = false;
    this.checkpoints.length = 0;
    this.bloodZones.length = 0;
    this.bloodPlanes.length = 0;
    this.puzzles.clear();
    this.procLights.clear();
  }
}

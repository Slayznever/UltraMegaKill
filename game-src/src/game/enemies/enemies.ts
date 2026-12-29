// Ennemis : quinze espèces (dont le Croisé à bouclier et les cinq espèces de la v1.16 :
// Guêpe, Martyr, Baliste, Bélier, Tisseur), la cible d'entraînement + les dix archétypes de boss
// (Gabriel, six historiques et trois nouveaux : Titan, Oracle, Duelliste). IA lisible,
// télégraphes francs, faiblesses (tête ×2), fenêtres de parry, gibs et cadavres
// persistants. Les corps sont des modèles voxel 3D (un InstancedMesh par type),
// les boss des rigs voxel articulés ; les mêmes modèles génèrent les sprites.

import * as THREE from 'three';
import type { World } from '../engine/physics';
import type { Fx } from '../fx/fx';
import type { AudioEngine } from '../engine/audio';
import type { Player } from '../player/player';
import type { EnemyLike, HitInfo } from '../types';
import { clamp, damp, rand, randInt } from '../engine/mathx';
import { ENEMY_MODELS, BALANCIER_BOSS, GOUFFRE_BOSS, LUSTRE_BOSS, MASSICOT_BOSS, NOYAU_BOSS, PENE_BOSS, PISTON_BOSS, VANTAIL_BOSS, type EnemyModelType } from '../engine/enemyModels';
import { disposeVoxMats, makeVoxMats, voxGeometry, type VoxMats } from '../engine/voxel';
import { ENEMY_ROSTER, type EnemyType, type RegularEnemyType } from '../enemyRoster';
import { BOSS_PATTERNS } from '../bossData';
import {
  BOSS_DEFS,
  BOSS_SPECIALS,
  animateBossRig,
  buildBossRig,
  disposeBossRig,
  type BossDef,
  type BossKind,
  type BossRig,
  type BossSpecial,
} from './bosses';
import { NG_PLUS } from '../ranking';

export type { EnemyType };

// Nouveau Jeu + : configuration pure partagée (ranking.ts), ré-exportée pour les appelants historiques.
export { NG_PLUS };

// Taille du pool de projectiles ennemis (double couronne NG+ comprise).
const PROJECTILE_POOL = 96;

// Courbe du Boss Rush : linéaire jusqu'au palier 12, puis adoucie (logarithmique) pour rester
// jouable sans plafond (chaque palier supplémentaire rapporte de moins en moins).
export function rushSoft(x: number): number {
  return 18 * Math.log1p(Math.max(0, x) / 18);
}

// Multiplicateurs d'un palier du Boss Rush (palier 1 = aucun bonus) : PV, dégâts, vitesse, cadence.
export function rushTierMul(tier: number): { hp: number; dmg: number; speed: number; rate: number } {
  const t = Math.max(0, tier - 1);
  const early = Math.min(t, 12);
  const soft = rushSoft(t - 12);
  return {
    hp: 1 + 0.25 * early + 0.08 * soft,
    dmg: 1 + 0.07 * early + 0.02 * soft,
    speed: 1 + 0.025 * early + 0.008 * soft,
    rate: 1 / (1 + 0.05 * early + 0.015 * soft),
  };
}

// Croissance par numéro de boss dans un run : +5 % sur les 20 premiers, puis +1,5 % adouci.
export function rushIndexMul(idx: number): number {
  return 1 + 0.05 * Math.min(Math.max(0, idx), 20) + 0.015 * rushSoft(Math.max(0, idx - 20));
}

/** Limite de l'arène où le boss est retenu (cercle ou rectangle au sol). */
export type BossArena =
  | { kind: 'circle'; cx: number; cz: number; r: number }
  | { kind: 'rect'; minX: number; maxX: number; minZ: number; maxZ: number };

export interface BossSpawnOpts {
  bossKind?: BossKind;
  /** v1.23 — Sentinelle : variante de comportement — 'brute' (mêlée, défaut) ou 'tireuse' (distance). v1.26 : variante de boss de salle. */
  variant?: SentinelleVariant | RoomBossVariant;
  name?: string;
  hp?: number;
  radius?: number;
  height?: number;
  arena?: BossArena;
  /** Sol de l'arène : le boss flotte à hauteur fixe au-dessus. */
  arenaGroundY?: number;
  /** Ennemi d'élite : plus résistant, violet, ×2 points et soin renforcé. */
  elite?: boolean;
  /** Cible d'entraînement : rayon et vitesse de son orbite autour de `spawnPoint`. */
  orbitR?: number;
  orbitSpeed?: number;
}

// Les espèces, leurs stats et leurs fiches vivent dans enemyRoster.ts (source unique).
/** v1.23 / v1.24 — Trois sentinelles (mini-boss de salle, hors bestiaire) : la brute de mêlée, la tireuse à distance et celle de zone (champ de force temporaire). */
export type SentinelleVariant = 'brute' | 'tireuse' | 'zone';
/** v1.26 — Quatre boss de salle (chapitres 4 à 7) : BRISEUR (mêlée), ŒIL (tir), FORGE (zone), LIEN (contrôle).
 *  v1.27 — Deux de plus, chapitres 2 et 3 : VERROU (mêlée simple) et VEILLEUR (tir).
 *  v1.30 — Un de plus, chapitre 1 : BRASIER (zone, flammes et braises).
 *  v1.34 — Un de plus, chapitre 4 en 4-08 : FAILLE (l'ŒIL DE LA FAILLE du décor, zone : regard balayant).
 *  v1.42 — Un de plus, chapitre 7 en 7-03 : PILON (zone, orbes de cuivre en pluie et anneau au sol).
 *  v1.43 — Un de plus, chapitre 5 en 5-05 : COURONNE (zone, ruée dorée et pluie de trois orbes d'or).
 *  v1.44 — Un de plus, chapitre 6 en 6-03 : REGULATEUR (tir et mêlée, balayage de cinq orbes et presse en ligne).
 *  v1.57 — Un de plus, chapitre 3 en 3-04 : TAMBOUR (zone, BATTUE de deux cercles et BANDE en ligne).
 *  v1.60 — Un de plus, index de chapitre 3 = chapitre 4 L'ABÎME, en 4-07 LE SILENCE (niveau 36) : NOYEUR (zone, MARÉE en onde, BOURBIER de quatre cercles et CRUE/NOYADE en phase 2).
 *  v1.61 — Deux espèces de plus : RODEUR (invisible en approche, embuscade de 1,0 s) en LE COFFRE et PHARE (rayon continu de 2,2 s) en LA PORTE DE CUIVRE.
 *  v1.62 — Un de plus, chapitre 1 (LE PRÉLUDE, index 0) en 1-06 LES FOURCHES (niveau 5) : FOURCHEUR (zone, FOURCHE en V et POINTE en cercle).
 *  v1.67 — Un de plus, chapitre 5 (LE PANTHÉON, index 4) en 5-08 LES MARCHES D'OR (niveau 47) : CARROUSEL (zone, RONDE le long du pourtour de l'arène et COUPE au contact).
 *  v1.70 — Un de plus, chapitre 6 (LA MACHINE-MONDE, index 5) en 6-02 LES GRANDS ROUAGES (niveau 51) : ÉQUERRE (zone, AXE puis DIAGONALE).
 *  v1.72 — Un de plus, chapitre 2 (LE COFFRE, index 1) en 2-06 LE PÉAGE (niveau 15) : MOULIN (zone, deux ailes opposées qui tournent).
 *  v1.73 — Un de plus, chapitre 7 (LA PORTE DE CUIVRE, index 6) en 7-04 LE PONT DE LAMES (niveau 63) : BATTANT (zone, LA LAME en couloir puis LE BATTANT en grand cercle au même point verrouillé).
 *  v1.74 — Un de plus, chapitre 1 (LE PRÉLUDE, index 0) en 1-03 LE CONVOYEUR (niveau 2) : TREUIL (zone, LA CORDE en six cercles autour de lui puis LA MANILLE sous lui et sur le joueur).
 *  v1.75 — Un de plus, chapitre 2 (LA FOURNAISE, index 2) en 3-08 SCORIES (niveau 27) : LINGOT (zone, LA COULÉE en un cercle fixe verrouillé sur le joueur).
 *  v1.76 — Un de plus, chapitre 1 (LE COFFRE, index 1) en 2-08 LA CHAMBRE FORTE (niveau 17) : RESSORT (zone, LA POUTRE en bande droite de lui vers le joueur).
 *  v1.77 — Un de plus, chapitre 4 (LE PANTHÉON, index 4) en 5-04 LA NEF BLANCHE (niveau 43) : RELIQUAIRE (zone, LA RELIQUE puis LA RIPOSTE au même point verrouillé).
 *  v1.78 — Un de plus, chapitre 1 (LE PRÉLUDE, index 0) en 1-04 SALLE DES PISTONS (niveau 3) : PISTON (zone, LA PRESSE en cercle puis LE REFOULEMENT en anneau creux).
 *  v1.79 — Un de plus, chapitre 6 (LA PORTE DE CUIVRE, index 6) en 7-05 LA SALLE DES SERRURES (niveau 64) : PÊNE (zone, LE VERROU sur ta position puis LE CONTRE-VERROU qui reverrouille là où tu te tiens quand la première frappe tombe).
 *  v1.80 — Un de plus, chapitre 2 (LA FOURNAISE, index 2) en 3-05 LA COULÉE (niveau 24) : MASSICOT (zone, LE COULOIR en deux rangées parallèles de quatre cercles puis LE POINÇON en grand cercle verrouillé).
 *  v1.81 — Un de plus, chapitre 4 (L'ABÎME, index 3) en 4-06 SANS FOND (niveau 35) : GOUFFRE (zone, LES RIVES en deux bandes le long des murs latéraux puis LE FOND en cercle verrouillé).
 *  v1.82 — Un de plus, chapitre 6 (LA MACHINE-MONDE, index 5) en 6-04 LE CONVOYEUR CÉLESTE (niveau 53) : BALANCIER (zone, LE CONTRE-POIDS en cercle verrouillé puis LE BALAYAGE en éventail de sept cercles devant lui, en alternance).
 *  v1.83 — Un de plus, chapitre 7 (LA PORTE DE CUIVRE, index 6) en 7-08 LA FORGE DES PORTES (niveau 67) : VANTAIL (zone, LA FERMETURE : deux battants de cuivre de 2,4 m qui glissent l’un vers l’autre depuis 5,0 m et se referment à 1,4 m du point verrouillé).
 *  v1.84 — Un de plus, chapitre 5 (LE PANTHÉON, index 4) en 5-06 LA COURONNE (niveau 45) : LUSTRE (zone, LE CERCLE D’OR : un anneau de danger rouge de 11,0 m et un cercle-refuge vert de 1,7 m qui glisse du gardien vers le point verrouillé).
 *  v1.85 — Un de plus, chapitre 6 (LA MACHINE-MONDE, index 5) en 6-10 LE CŒUR DE LA MACHINE (niveau 59) : NOYAU (zone, coque fermée — invulnérable hors récupération —, LE COURT-CIRCUIT en croix de quatre cercles et LES DEUX PÔLES sur le point verrouillé et sur lui). */
export type RoomBossVariant = 'briseur' | 'oeil' | 'forge' | 'lien' | 'verrou' | 'veilleur' | 'brasier' | 'faille' | 'pilon' | 'couronne' | 'regulateur' | 'contrepoids' | 'soupirail' | 'fondeur' | 'sonneur' | 'tambour' | 'noyeur' | 'fourcheur' | 'carrousel' | 'equerre' | 'moulin' | 'battant' | 'treuil' | 'lingot' | 'ressort' | 'reliquaire' | 'piston' | 'pene' | 'massicot' | 'gouffre' | 'balancier' | 'vantail' | 'lustre' | 'noyau';
/** v1.26 — Nom affiché d'un boss de salle (barre de vie, musée, coop). */
export const ROOM_BOSS_NAMES: Record<RoomBossVariant, string> = {
  briseur: 'BRISEUR',
  oeil: 'ŒIL DE SALLE',
  forge: 'FORGE',
  lien: 'LIEN',
  verrou: 'VERROU',
  veilleur: 'VEILLEUR',
  brasier: 'BRASIER',
  faille: 'ŒIL DE LA FAILLE',
  pilon: 'PILON',
  couronne: 'COURONNE',
  regulateur: 'RÉGULATEUR',
  contrepoids: 'CONTREPOIDS',
  soupirail: 'SOUPIRAIL',
  fondeur: 'FONDEUR',
  sonneur: 'SONNEUR',
  tambour: 'TAMBOUR',
  noyeur: 'NOYEUR',
  fourcheur: 'FOURCHEUR',
  carrousel: 'CARROUSEL',
  equerre: 'ÉQUERRE',
  moulin: 'MOULIN',
  battant: 'BATTANT',
  treuil: 'TREUIL',
  lingot: 'LINGOT',
  ressort: 'RESSORT',
  reliquaire: 'RELIQUAIRE',
  piston: 'PISTON',
  pene: 'PÊNE',
  massicot: 'MASSICOT',
  gouffre: 'GOUFFRE',
  balancier: 'BALANCIER',
  vantail: 'VANTAIL',
  lustre: 'LUSTRE',
  noyau: 'NOYAU',
};
/** v1.27 / v1.30 / v1.34 / v1.42 / v1.43 / v1.44 / v1.70 / v1.72 / v1.73 / v1.74 / v1.75 / v1.76 / v1.77 / v1.78 / v1.79 / v1.80 / v1.81 / v1.82 — Variante de boss de salle ↔ numéro de snapshot coop (1..31). */
export function roomBossVariantCode(v: RoomBossVariant): number {
  return v === 'briseur' ? 1 : v === 'oeil' ? 2 : v === 'forge' ? 3 : v === 'lien' ? 4 : v === 'verrou' ? 5 : v === 'veilleur' ? 6 : v === 'brasier' ? 7 : v === 'faille' ? 8 : v === 'pilon' ? 9 : v === 'couronne' ? 10 : v === 'regulateur' ? 11 : v === 'contrepoids' ? 12 : v === 'soupirail' ? 13 : v === 'fondeur' ? 14 : v === 'sonneur' ? 15 : v === 'tambour' ? 16 : v === 'noyeur' ? 17 : v === 'fourcheur' ? 18 : v === 'carrousel' ? 19 : v === 'equerre' ? 20 : v === 'moulin' ? 21 : v === 'battant' ? 22 : v === 'treuil' ? 23 : v === 'lingot' ? 24 : v === 'ressort' ? 25 : v === 'reliquaire' ? 26 : v === 'piston' ? 27 : v === 'pene' ? 28 : v === 'massicot' ? 29 : v === 'gouffre' ? 30 : v === 'balancier' ? 31 : v === 'vantail' ? 32 : v === 'lustre' ? 33 : 34;
}
export function roomBossVariantFromCode(code: number): RoomBossVariant {
  return code === 2 ? 'oeil' : code === 3 ? 'forge' : code === 4 ? 'lien' : code === 5 ? 'verrou' : code === 6 ? 'veilleur' : code === 7 ? 'brasier' : code === 8 ? 'faille' : code === 9 ? 'pilon' : code === 10 ? 'couronne' : code === 11 ? 'regulateur' : code === 12 ? 'contrepoids' : code === 13 ? 'soupirail' : code === 14 ? 'fondeur' : code === 15 ? 'sonneur' : code === 16 ? 'tambour' : code === 17 ? 'noyeur' : code === 18 ? 'fourcheur' : code === 19 ? 'carrousel' : code === 20 ? 'equerre' : code === 21 ? 'moulin' : code === 22 ? 'battant' : code === 23 ? 'treuil' : code === 24 ? 'lingot' : code === 25 ? 'ressort' : code === 26 ? 'reliquaire' : code === 27 ? 'piston' : code === 28 ? 'pene' : code === 29 ? 'massicot' : code === 30 ? 'gouffre' : code === 31 ? 'balancier' : code === 32 ? 'vantail' : code === 33 ? 'lustre' : code === 34 ? 'noyau' : 'briseur';
}
/** Nombre de coups dans le dos qui brisent le pavois du PAVIOS. */
const PAVIOS_GUARD = 3;
/** v1.47 — LE SOUPIRAIL : longueur du cône de froid (m) et demi-largeur au bout (m). */
const SOUPIRAIL_LEN = 12;
const SOUPIRAIL_HALF = 5.5;
/** v1.49 — LE FONDEUR : bande du jet de fonte (9 m de long, demi-largeur 1,3 m) et rayon des plaques froides (1,8 m). */
const FONDEUR_JET_LEN = 9;
const FONDEUR_JET_HALF = 1.3;
const FONDEUR_PLATE_R = 1.8;
/** v1.52 — LE SONNEUR : rayon de la zone du GLAS sous chaque cloche (m), et les quatre cloches de l'arène
 *  (décalages [dx, dz] depuis le point d'apparition du gardien : x = p.x, z = zDoor + 5 ; mêmes valeurs dans level/level.ts). */
const SONNEUR_BELL_R = 3.4;
const SONNEUR_BELL_OFFS: [number, number][] = [[-4.8, 0], [4.8, 0], [0, 3.6], [0, -3.6]];
/** v1.60 — LE MORTIER : rayon du cercle d'impact de l'obus (m). */
const MORTIER_R = 2.8;
/** v1.60 — LE CHANTRE : rayon du chant (m), points de RENFORT absorbés, durée du renfort (s) et alliés liés au plus. */
const CHANTRE_RADIUS = 7.0;
const CHANTRE_RENFORT = 24;
const CHANTRE_RENFORT_T = 6.0;
const CHANTRE_MAX = 4;
/** v1.61 — LE RODEUR : rayon du cercle d'embuscade (m), durée de l'armement (s) et dégâts au centre. */
const RODEUR_R = 2.8;
const RODEUR_WINDUP = 1.0;
const RODEUR_DMG = 14;
/** v1.61 — LE PHARE : longueur du rayon continu (m), demi-largeur de la bande blessante (m),
 *  durée du rayon (s), intervalle entre deux touches (s) et dégâts par touche. */
const PHARE_LEN = 16;
const PHARE_HALF = 0.75;
const PHARE_BEAM_T = 2.2;
const PHARE_TICK = 0.7;
const PHARE_DMG = 6;
/** v1.62 — LE FOURCHEUR : longueur d'une branche de la FOURCHE (m), demi-largeur (m), demi-angle entre les
 *  deux branches (rad) et rayon du cercle de la POINTE (m). */
const FOURCHEUR_LEN = 14;
const FOURCHEUR_HALF = 1.1;
const FOURCHEUR_ANGLE = 0.42;
const FOURCHEUR_R = 2.8;
/** v1.63 — LE PIVOT : rayon du cercle d'échange (m), durée de l'armement (s) et dégâts si le joueur est dedans. */
const PIVOT_R = 2.9;
const PIVOT_WINDUP = 1.0;
const PIVOT_DMG = 6;
/** v1.63 — L'ENTRAVE : rayon du cercle de la chaîne (m), durée de l'armement (s), durée de la chaîne (s) et dégâts. */
const ENTRAVE_R = 2.6;
const ENTRAVE_WINDUP = 1.0;
const ENTRAVE_CHAIN_T = 2.0;
const ENTRAVE_DMG = 5;
/** v1.64 — L'ÉCHO : rayon du cercle verrouillé (m), durée de l'armement (s), décalage de copie (m) et dégâts. */
const ECHO_R = 2.7;
const ECHO_WINDUP = 1.0;
const ECHO_OFFSET_MIN = 6.0;
const ECHO_OFFSET_MAX = 8.0;
const ECHO_DMG = 5;
/** v1.64 — L'ÉCUEIL : rayon du cercle solide (m), durée de l'armement (s), durée du cercle solide (s) et dégâts. */
const ECUEIL_R = 3.0;
const ECUEIL_WINDUP = 1.0;
const ECUEIL_WARD_T = 3.0;
const ECUEIL_DMG = 4;
/** v1.65 — LE PISTEUR : rayon du cercle à la frappe (m), rayon au début de l'armement (m), durée de la traque (s),
 *  vitesse de poursuite du centre du cercle (m/s) et dégâts. */
const PISTEUR_R = 2.4;
const PISTEUR_R0 = 3.2;
const PISTEUR_WINDUP = 1.2;
const PISTEUR_SPEED = 4.0;
const PISTEUR_DMG = 7;
/** v1.65 — L'ÉVENTAIL : nombre de cercles, pas angulaire (rad), rayon à la frappe (m), rayon au début (m),
 *  durée de l'armement (s) et dégâts. */
const EVENTAIL_COUNT = 5;
const EVENTAIL_STEP = 0.36;
const EVENTAIL_R = 2.0;
const EVENTAIL_R0 = 1.5;
const EVENTAIL_WINDUP = 1.1;
const EVENTAIL_DMG = 8;
/** v1.66 — L’AURÉOLE : rayon intérieur de la couronne (m), rayon extérieur (m), durée de l’armement (s) et dégâts. */
const AUREOLE_R_IN = 1.8;
const AUREOLE_R_OUT = 4.2;
const AUREOLE_WINDUP = 1.0;
const AUREOLE_DMG = 6;
/** v1.66 — LE DEVIN : avance de prédiction (s), décalage maximal prévu (m), rayon à la frappe (m), rayon au début
 *  de l’armement (m), durée de l’armement (s) et dégâts. */
const DEVIN_LEAD = 1.0;
const DEVIN_LEAD_MAX = 9.0;
const DEVIN_R = 2.2;
const DEVIN_R0 = 1.4;
const DEVIN_WINDUP = 1.0;
const DEVIN_DMG = 7;
/** v1.67 — LE PROJECTEUR : demi-longueur du faisceau (m), demi-largeur blessante (m), angle du balayage (rad), durée du
 *  balayage (s), durée de l'armement (s) et dégâts au passage. */
const PROJ_LEN = 11.0;
const PROJ_HALF = 0.85;
const PROJ_SWEEP = 1.75;
const PROJ_SWEEP_T = 1.3;
const PROJ_WINDUP = 1.0;
const PROJ_DMG = 6;
/** v1.67 — LE VITRAIL : rayon de la bulle (m), dégâts légers absorbés par la bulle, durée de la bulle (s), durée de
 *  l'armement (s) et recharge (s) après la fin ou la rupture de la bulle. */
const VITRAIL_R = 2.8;
const VITRAIL_HP = 30;
const VITRAIL_T = 14.0;
const VITRAIL_WINDUP = 0.9;
const VITRAIL_CD_MIN = 4.5;
const VITRAIL_CD_MAX = 5.5;
/** v1.68 — LE BÛCHER : rayon d'un disque du mur de feu (m), pas entre deux disques (m), nombre de disques, distance du
 *  mur devant lui (m), durée de l'armement (s), durée des flammes (s), intervalle entre deux brûlures (s) et dégâts. */
const BUCHER_R = 0.75;
const BUCHER_STEP = 0.85;
const BUCHER_COUNT = 7;
const BUCHER_DIST = 4.0;
const BUCHER_WINDUP = 1.0;
const BUCHER_T = 3.0;
const BUCHER_TICK = 0.5;
const BUCHER_DMG = 5;
/** v1.68 — LE DÉDOUBLÉ : rayon du cercle d'attaque (m), rayon au début (m), armement de l'attaque (s), dégâts,
 *  armement du dédoublement (s), PV de la copie et écart latéral de la copie (m). */
const DEDOUBLE_R = 2.2;
const DEDOUBLE_R0 = 1.4;
const DEDOUBLE_WINDUP = 0.95;
const DEDOUBLE_DMG = 5;
const DEDOUBLE_SPLIT_WINDUP = 0.9;
const DEDOUBLE_COPY_HP = 24;
const DEDOUBLE_COPY_OFFSET = 1.8;
/** v1.69 — LA TRAPPE : rayon du cercle qui suit le joueur (m), armement (s), fenêtre d'immobilité (s), distance à
 *  parcourir dans cette fenêtre pour être à l'abri (m) et dégâts si la trappe se referme. */
const TRAPPE_R = 1.6;
const TRAPPE_WINDUP = 1.0;
const TRAPPE_STILL = 0.4;
const TRAPPE_MOVE = 1.6;
const TRAPPE_DMG = 6;
/** v1.69 — LE TOURNIQUET : rayon d'orbite autour du joueur (m), rayon du cercle d'attaque (m), rayon au début (m),
 *  armement de l'attaque (s), dégâts, durée de la frappe (s). */
const TOURNIQUET_ORBIT = 6.5;
const TOURNIQUET_R = 2.0;
const TOURNIQUET_R0 = 1.2;
const TOURNIQUET_WINDUP = 0.95;
const TOURNIQUET_DMG = 5;
const TOURNIQUET_STRIKE = 0.45;
/** v1.70 — LA GLU : rayon de la flaque de colle (m), rayon au début du télégraphe (m), armement (s), durée de la flaque
 *  au sol (s), durée de la frappe (s), récupération (s). */
const GLU_R = 1.9;
const GLU_R0 = 0.8;
const GLU_WINDUP = 0.85;
const GLU_PUDDLE_T = 3.5;
const GLU_STRIKE = 0.4;
/** v1.70 — L'ÉQUERRE : demi-largeur d'une bande (m), demi-longueur d'une bande (m), armement de l'AXE (s), armement de
 *  la DIAGONALE (s), dégâts d'une bande, pas des cercles du télégraphe (m), récupération (s). */
const EQUERRE_HALF = 1.1;
const EQUERRE_LEN = 13;
const EQUERRE_WINDUP_AXE = 1.0;
const EQUERRE_WINDUP_DIAG = 0.9;
const EQUERRE_DMG = 13;
const EQUERRE_STEP = 2.6;
const EQUERRE_RECOVER = 1.4;
/** v1.72 — LE VERGLAS : rayon du cercle de gel (m), rayon au début du télégraphe (m), armement (s), durée du gel du
 *  dash (s), durée de la frappe (s), récupération (s). */
const VERGLAS_R = 2.4;
const VERGLAS_R0 = 0.9;
const VERGLAS_WINDUP = 0.9;
const VERGLAS_ICE_T = 3.0;
const VERGLAS_STRIKE = 0.35;
const VERGLAS_RECOVER = 0.6;
/** v1.72 — LA VOÛTE : rayon du télégraphe au début (m) et à la fin (m), armement (s), rayon de départ de l'onde (m),
 *  rayon maximal (m), durée de l'onde (s), demi-épaisseur blessante du front (m), dégâts, récupération (s). */
const VOUTE_R0 = 0.8;
const VOUTE_R1 = 1.8;
const VOUTE_WINDUP = 0.9;
const VOUTE_WAVE_R0 = 1.5;
const VOUTE_WAVE_R1 = 14.5;
const VOUTE_WAVE_T = 0.8;
const VOUTE_WAVE_HALF = 1.2;
const VOUTE_DMG = 11;
const VOUTE_RECOVER = 0.7;
/** v1.72 — LE MOULIN (gardien) : longueur d'une aile (m), rayon d'un cercle de l'aile (m), pas des cercles (m), nombre
 *  de cercles par aile, armement (s), durée de la rotation (s), vitesse angulaire (rad/s), dégâts, récupération (s). */
const MOULIN_LEN = 10;
const MOULIN_HALF = 1.0;
const MOULIN_STEP = 2.0;
const MOULIN_COUNT = 5;
const MOULIN_WINDUP = 1.0;
const MOULIN_SPIN = 2.4;
const MOULIN_OMEGA = 1.2;
const MOULIN_DMG = 12;
const MOULIN_RECOVER = 1.3;
/** v1.73 — LE CRIBLE : rayon d'une case de la grille (m), pas entre deux cases (m), rayon au début du télégraphe (m),
 *  armement (s), dégâts d'une case pleine, durée de la frappe (s), récupération (s). */
const CRIBLE_CELL = 1.2;
const CRIBLE_STEP = 2.4;
const CRIBLE_R0 = 0.8;
const CRIBLE_WINDUP = 1.2;
const CRIBLE_DMG = 9;
const CRIBLE_STRIKE = 0.3;
const CRIBLE_RECOVER = 0.9;
/** v1.73 — L'ENTONNOIR : rayon du télégraphe au début (m) et à la fin (m), armement (s), rayon où le front s'arrête (m),
 *  rayon de départ du front (m), durée de la fermeture (s), demi-épaisseur blessante du front (m), dégâts, récupération (s). */
const ENTONNOIR_R0 = 0.8;
const ENTONNOIR_R1 = 9.0;
const ENTONNOIR_WINDUP = 1.0;
const ENTONNOIR_WAVE_R1 = 2.4;
const ENTONNOIR_WAVE_T = 1.8;
const ENTONNOIR_WAVE_HALF = 0.6;
const ENTONNOIR_DMG = 12;
const ENTONNOIR_RECOVER = 0.8;
/** v1.73 — LE BATTANT (gardien) : rayon d'un cercle de la lame (m), distance du premier centre (m), pas des centres (m),
 *  nombre de cercles, armement du 1er temps (s), dégâts du 1er temps, rayon du grand cercle du 2e temps (m), armement
 *  du 2e temps (s), dégâts du 2e temps, durée de la frappe (s), récupération (s). */
const BATTANT_HALF = 1.3;
const BATTANT_D0 = 2.2;
const BATTANT_STEP = 2.5;
const BATTANT_COUNT = 5;
const BATTANT_WINDUP = 0.95;
const BATTANT_DMG = 11;
const BATTANT_R2 = 3.2;
const BATTANT_WINDUP2 = 0.9;
const BATTANT_DMG2 = 14;
const BATTANT_STRIKE = 0.35;
const BATTANT_RECOVER = 1.3;
/** v1.74 — LA BRIDE : rayon du cercle verrouillé au début (m) et à la fin (m), armement (s), dégâts du cercle, distance
 *  maximale où un dash pendant l'armement te dénonce (m), durée de la frappe (s), récupération (s). */
const BRIDE_R0 = 0.8;
const BRIDE_R1 = 4.6;
const BRIDE_WINDUP = 1.1;
const BRIDE_DMG = 10;
const BRIDE_DASH_RANGE = 16;
const BRIDE_STRIKE = 0.35;
const BRIDE_RECOVER = 0.8;
/** v1.74 — LA CHAPELLE : rayon du grand cercle au début (m) et à la fin (m), rayon du petit cercle refuge au début (m) et
 *  à la fin (m), distance du petit cercle à elle (m), armement (s), dégâts, durée de la frappe (s), récupération (s). */
const CHAPELLE_R0 = 0.8;
const CHAPELLE_R1 = 15.0;
const CHAPELLE_SAFE_R0 = 0.8;
const CHAPELLE_SAFE_R = 1.7;
const CHAPELLE_SAFE_OFF = 6.0;
const CHAPELLE_WINDUP = 1.4;
const CHAPELLE_DMG = 12;
const CHAPELLE_STRIKE = 0.35;
const CHAPELLE_RECOVER = 0.9;
/** v1.74 — LE TREUIL (gardien) : rayon d'un cercle de LA CORDE (m), distance de ces cercles à lui (m), nombre de cercles,
 *  armement de LA CORDE (s), dégâts de LA CORDE, rayon du cercle sous lui au début (m) et à la fin (m) pour LA MANILLE, rayon
 *  du cercle sur le joueur au début (m) et à la fin (m), armement de LA MANILLE (s), dégâts de LA MANILLE, frappe (s),
 *  récupération (s). */
const TREUIL_CORD_R = 1.4;
const TREUIL_CORD_D = 3.6;
const TREUIL_CORD_N = 6;
const TREUIL_CORD_WINDUP = 1.0;
const TREUIL_CORD_DMG = 12;
const TREUIL_MAN_R0 = 1.8;
const TREUIL_MAN_R1 = 2.6;
const TREUIL_MAN_RP0 = 1.6;
const TREUIL_MAN_RP1 = 3.0;
const TREUIL_MAN_WINDUP = 0.95;
const TREUIL_MAN_DMG = 13;
const TREUIL_STRIKE = 0.35;
const TREUIL_RECOVER = 1.3;
/** v1.75 — L'ÉTAU : rayon fixe de chacun des deux cercles (m), écart de chaque centre au point verrouillé (m), armement (s),
 *  dégâts, durée de la frappe (s), récupération (s). */
const ETAU_R = 2.8;
const ETAU_OFF = 2.2;
const ETAU_WINDUP = 1.0;
const ETAU_DMG = 11;
const ETAU_STRIKE = 0.35;
const ETAU_RECOVER = 0.8;
/** v1.75 — L'ARGUS : rayon fixe du cercle verrouillé (m), armement (s), dégâts, durée de la frappe (s), récupération (s). */
const ARGUS_R = 4.6;
const ARGUS_WINDUP = 1.1;
const ARGUS_DMG = 10;
const ARGUS_STRIKE = 0.35;
const ARGUS_RECOVER = 0.85;
/** v1.75 — LE LINGOT (gardien) : rayon fixe du cercle de LA COULÉE (m), armement (s), dégâts, frappe (s), récupération (s). */
const LINGOT_R = 4.2;
const LINGOT_WINDUP = 1.1;
const LINGOT_DMG = 12;
const LINGOT_STRIKE = 0.35;
const LINGOT_RECOVER = 1.3;
/** v1.76 — LES CISEAUX : rayon fixe de chacun des deux cercles (m), écart du second centre derrière le point verrouillé sur
 *  l'axe ennemi → point verrouillé (m), armement (s), dégâts, frappe (s), récupération (s). */
const CISEAUX_R = 3.0;
const CISEAUX_OFF = 1.6;
const CISEAUX_WINDUP = 1.1;
const CISEAUX_DMG = 11;
const CISEAUX_STRIKE = 0.35;
const CISEAUX_RECOVER = 0.85;
/** v1.76 — LA GIRANDOLE : rayon fixe des trois disques (m), distance de chaque centre au point verrouillé (m), vitesse de
 *  rotation pendant l'armement (rad/s), armement (s), dégâts, frappe (s), récupération (s). */
const GIRANDOLE_R = 1.5;
const GIRANDOLE_OFF = 3.0;
const GIRANDOLE_SPIN = Math.PI / 3;
const GIRANDOLE_WINDUP = 1.1;
const GIRANDOLE_DMG = 12;
const GIRANDOLE_STRIKE = 0.35;
const GIRANDOLE_RECOVER = 0.9;
/** v1.76 — LE RESSORT (gardien) : demi-largeur de LA POUTRE (m), portée (m), rayon des cercles du télégraphe (m),
 *  armement (s), dégâts, frappe (s), récupération (s). */
const RESSORT_HALF = 1.2;
const RESSORT_LEN = 14.0;
const RESSORT_MARK_R = 1.4;
const RESSORT_WINDUP = 1.1;
const RESSORT_DMG = 13;
const RESSORT_STRIKE = 0.35;
const RESSORT_RECOVER = 1.3;
/** v1.77 — LA NICHE : rayon fixe du cercle-refuge (m), distance de son centre au point verrouillé sur la perpendiculaire à
 *  l'axe ennemi → point verrouillé (m), armement (s), dégâts, frappe (s), récupération (s). */
const NICHE_R = 2.6;
const NICHE_OFF = 4.0;
const NICHE_WINDUP = 1.1;
const NICHE_DMG = 12;
const NICHE_STRIKE = 0.35;
const NICHE_RECOVER = 0.9;
/** v1.77 — LE BASILIC : rayon fixe du cercle verrouillé (m), cosinus du demi-angle du regard qui pétrifie (50°), armement
 *  (s), dégâts, frappe (s), récupération (s). */
const BASILIC_R = 3.0;
const BASILIC_GAZE = Math.cos((50 * Math.PI) / 180);
const BASILIC_WINDUP = 1.0;
const BASILIC_DMG = 11;
const BASILIC_STRIKE = 0.35;
const BASILIC_RECOVER = 0.85;
/** v1.77 — LE RELIQUAIRE (gardien) : rayon fixe du cercle de LA RELIQUE et de LA RIPOSTE (m), armement de LA RELIQUE (s),
 *  dégâts de LA RELIQUE, armement de LA RIPOSTE (s), dégâts de LA RIPOSTE, frappe (s), récupération (s). */
const RELIQUE_R = 3.2;
const RELIQUE_WINDUP = 1.0;
const RELIQUE_DMG = 12;
const RIPOSTE_WINDUP = 0.5;
const RIPOSTE_DMG = 11;
const RELIQUE_STRIKE = 0.35;
const RELIQUE_RECOVER = 1.5;
/** v1.78 — LE RESSAC : rayon du demi-cercle arrière (m), armement (s), dégâts, frappe (s), récupération (s). */
const RESSAC_R = 4.0;
const RESSAC_MARK_R = 1.9;
const RESSAC_MARK_D = 2.1;
const RESSAC_WINDUP = 1.0;
const RESSAC_DMG = 12;
const RESSAC_STRIKE = 0.35;
const RESSAC_RECOVER = 0.9;
/** v1.78 — L'ÉTREINTE : rayon initial (m) et rayon final (m) du cercle qui se referme, armement (s), dégâts, frappe (s),
 *  récupération (s). */
const ETREINTE_R0 = 6.0;
const ETREINTE_R1 = 2.0;
const ETREINTE_WINDUP = 1.2;
const ETREINTE_DMG = 12;
const ETREINTE_STRIKE = 0.35;
const ETREINTE_RECOVER = 0.9;
/** v1.78 — LE PISTON (gardien) : rayon de LA PRESSE (m), armement de LA PRESSE (s), dégâts de LA PRESSE ; rayons intérieur
 *  et extérieur de l'anneau du REFOULEMENT (m), armement du REFOULEMENT (s), dégâts du REFOULEMENT ; frappe (s),
 *  récupération (s). */
const PISTON_PRESS_R = 3.0;
const PISTON_PRESS_WINDUP = 1.0;
const PISTON_PRESS_DMG = 13;
const PISTON_REF_RIN = 1.4;
const PISTON_REF_ROUT = 4.6;
const PISTON_REF_WINDUP = 1.1;
const PISTON_REF_DMG = 14;
const PISTON_STRIKE = 0.35;
const PISTON_RECOVER = 1.4;
/** v1.79 — LE SIPHON : rayon du cercle (m), armement (s), dégâts, soin rendu à l'ennemi (PV), frappe (s), récupération (s). */
const SIPHON_R = 2.8;
const SIPHON_WINDUP = 0.95;
const SIPHON_DMG = 10;
const SIPHON_HEAL = 12;
const SIPHON_STRIKE = 0.35;
const SIPHON_RECOVER = 0.85;
/** v1.79 — LE TISON : rayon de la couronne de feu (m), rayon au début de l'armement (m), armement (s), durée de la poursuite
 *  enflammée (s), vitesse de marche pendant la poursuite (m/s), dégâts, récupération (s). */
const TISON_R = 3.4;
const TISON_R0 = 2.2;
const TISON_WINDUP = 0.95;
const TISON_CHASE = 2.4;
const TISON_SPEED = 4.6;
const TISON_DMG = 12;
const TISON_RECOVER = 0.9;
/** v1.79 — LE PÊNE (gardien) : rayon et armement de LE VERROU (m, s), dégâts ; rayon et armement de LE CONTRE-VERROU
 *  (m, s), dégâts ; frappe (s), récupération (s). */
const PENE_R = 3.0;
const PENE_WINDUP = 1.0;
const PENE_DMG = 14;
const PENE_R2 = 2.8;
const PENE_WINDUP2 = 0.9;
const PENE_DMG2 = 15;
const PENE_STRIKE = 0.35;
const PENE_RECOVER = 1.4;
/** v1.80 — LE FILET : rayon du cercle traqueur (m), armement (s), vitesse de glissement du cercle vers le joueur (m/s),
 *  dégâts, frappe (s), récupération (s). */
const FILET_R = 2.6;
const FILET_WINDUP = 1.1;
const FILET_TRACK = 2.6;
const FILET_DMG = 11;
const FILET_STRIKE = 0.35;
const FILET_RECOVER = 0.85;
/** v1.80 — LE VAN : rayon de l'anneau au départ (m) et au bout (m), armement (s), durée de l'agrandissement (s),
 *  demi-épaisseur blessante du front (m), dégâts, récupération (s). */
const VAN_R0 = 0.9;
const VAN_R1 = 5.6;
const VAN_WINDUP = 1.0;
const VAN_T = 0.9;
const VAN_HALF = 0.55;
const VAN_DMG = 12;
const VAN_RECOVER = 0.9;
/** v1.80 — LE MASSICOT (gardien) : LE COULOIR (décalage latéral des deux rangées en m, rayon d'un cercle en m, distances
 *  des quatre cercles le long de l'axe en m, armement en s, dégâts) puis LE POINÇON (rayon en m, armement en s, dégâts) ;
 *  frappe (s), récupération (s). */
const MASSICOT_ROW_OFF = 2.4;
const MASSICOT_ROW_R = 1.5;
const MASSICOT_ROW_D: number[] = [2.5, 6.2, 9.9, 13.6];
const MASSICOT_ROW_WINDUP = 1.0;
const MASSICOT_ROW_DMG = 13;
const MASSICOT_PIN_R = 3.2;
const MASSICOT_PIN_WINDUP = 0.9;
const MASSICOT_PIN_DMG = 15;
const MASSICOT_STRIKE = 0.35;
const MASSICOT_RECOVER = 1.4;
/** v1.81 — LA SÈVE : rayon de la sève (m), PV rendus par allié soigné, armement (s), frappe (s), récupération (s). */
const SEVE_RADIUS = 8.0;
const SEVE_HEAL = 10;
const SEVE_WINDUP = 0.85;
const SEVE_STRIKE = 0.35;
const SEVE_RECOVER = 0.7;
/** v1.81 — L'ÉTOUPE : rayon du cercle (m), armement (s), durée de l'enrayement (s), frappe (s), récupération (s). */
const ETOUPE_R = 2.8;
const ETOUPE_WINDUP = 0.95;
const ETOUPE_JAM = 3.0;
const ETOUPE_STRIKE = 0.35;
const ETOUPE_RECOVER = 0.85;
/** v1.81 — LE GOUFFRE (gardien) : LES RIVES (largeur de chaque bande le long des murs en m, armement en s, dégâts) puis
 *  LE FOND (rayon en m, armement en s, dégâts) ; frappe (s), récupération (s). */
const GOUFFRE_EDGE = 3.0;
const GOUFFRE_RIVES_WINDUP = 1.0;
const GOUFFRE_RIVES_DMG = 14;
const GOUFFRE_FOND_R = 3.2;
const GOUFFRE_FOND_WINDUP = 0.9;
const GOUFFRE_FOND_DMG = 15;
const GOUFFRE_STRIKE = 0.35;
const GOUFFRE_RECOVER = 1.4;

/** v1.82 — LA SECOUSSE : rayon du cercle verrouillé (m), armement (s), dégâts si les pieds touchent le sol, seuil d'air (m). */
const SECOUSSE_R = 3.0;
const SECOUSSE_WINDUP = 0.9;
const SECOUSSE_DMG = 13;
const SECOUSSE_AIR = 0.6;
const SECOUSSE_STRIKE = 0.35;
const SECOUSSE_RECOVER = 0.85;
/** v1.82 — LE MUET : rayon du cercle verrouillé (m), armement (s), dégâts si un tir a été compté dans le cercle. */
const MUET_R = 2.9;
const MUET_WINDUP = 0.95;
const MUET_DMG = 14;
const MUET_STRIKE = 0.35;
const MUET_RECOVER = 0.85;
/** v1.82 — LE BALANCIER (31e gardien, 6-04 LE CONVOYEUR CÉLESTE, niveau 53) : alterne LE CONTRE-POIDS (cercle de 3,2 m
 *  verrouillé ; 0,9 s ; 15 dégâts) et LE BALAYAGE (éventail de 7 cercles de 1,7 m sur un arc de 4,6 m à ±60° devant lui ;
 *  1,0 s ; 14 dégâts), en commençant par LE CONTRE-POIDS. Récupération 1,4 s (dégâts ×1,5), frappe 0,35 s, recharge 1,5 à 2,0 s. */
const BALANCIER_ARC_R = 4.6;
const BALANCIER_ARC_HALF = Math.PI / 3;
const BALANCIER_MARK_R = 1.7;
const BALANCIER_SWEEP_WINDUP = 1.0;
const BALANCIER_SWEEP_DMG = 14;
const BALANCIER_POIDS_R = 3.2;
const BALANCIER_POIDS_WINDUP = 0.9;
const BALANCIER_POIDS_DMG = 15;
const BALANCIER_STRIKE = 0.35;
const BALANCIER_RECOVER = 1.4;
/** v1.83 — LA LICE : rayon du cercle verrouillé (m), armement (s), dégâts si la cible s'est rapprochée, seuil de
 *  rapprochement (m), frappe (s), récupération (s). */
const LICE_R = 3.0;
const LICE_WINDUP = 1.0;
const LICE_DMG = 13;
const LICE_APPROACH = 0.5;
const LICE_STRIKE = 0.35;
const LICE_RECOVER = 0.85;
/** v1.83 — LE BOULET : armement (s), vitesse du boulet (m/s), hauteur du boulet au-dessus du sol (m), dégâts, frappe (s),
 *  récupération (s). */
const BOULET_WINDUP = 0.75;
const BOULET_SPEED = 9.0;
const BOULET_ROLL_Y = 0.35;
const BOULET_DMG = 15;
const BOULET_STRIKE = 0.35;
const BOULET_RECOVER = 0.6;
/** v1.83 — LE MENEUR : rayon de l'aura (m), gain de recharge accordé par seconde (s/s), portée de fuite (m). */
const MENEUR_AURA = 9.0;
const MENEUR_HASTE = 0.6;
/** v1.83 — LE VANTAIL (32e gardien, 7-08 LA FORGE DES PORTES, niveau 67) : LA FERMETURE — deux battants de rayon 2,4 m,
 *  partis à 5,0 m du point verrouillé sur la perpendiculaire et refermés à 1,4 m ; 1,1 s ; 15 dégâts. Récupération 1,4 s
 *  (dégâts ×1,5), frappe 0,35 s, recharge 1,5 à 2,0 s. */
const VANTAIL_R = 2.4;
const VANTAIL_START = 5.0;
const VANTAIL_END = 1.4;
const VANTAIL_WINDUP = 1.1;
const VANTAIL_DMG = 15;
const VANTAIL_STRIKE = 0.35;
const VANTAIL_RECOVER = 1.4;
/** v1.84 — LE PLANTON : rayon du cercle (m), armement (s), dégâts si la cible a bougé, déplacement minimal (m), frappe (s),
 *  récupération (s). */
const PLANTON_R = 3.0;
const PLANTON_WINDUP = 1.0;
const PLANTON_DMG = 13;
const PLANTON_MOVE = 1.2;
const PLANTON_STRIKE = 0.35;
const PLANTON_RECOVER = 0.9;
/** v1.84 — LE CHAROGNARD : rayon du cercle (m), armement (s), dégâts si la cible est sous la moitié de ses PV, fraction de
 *  PV maximale (0,5 = la moitié), frappe (s), récupération (s). */
const CHAROGNARD_R = 3.2;
const CHAROGNARD_WINDUP = 1.05;
const CHAROGNARD_DMG = 15;
const CHAROGNARD_FRAC = 0.5;
const CHAROGNARD_STRIKE = 0.35;
const CHAROGNARD_RECOVER = 0.9;
/** v1.84 — LA FEINTE : rayon du cercle (m), durée de la feinte (s), durée du second temps (s), dégâts du second temps,
 *  récupération (s). */
const FEINTE_R = 3.2;
const FEINTE_TIME = 0.9;
const FEINTE_BEAT = 0.55;
const FEINTE_DMG = 15;
const FEINTE_RECOVER = 0.8;
/** v1.84 — LE LUSTRE (33e gardien, 5-06 LA COURONNE, niveau 45) : LE CERCLE D'OR — anneau de danger rouge 0xff5a4a de 11,0 m,
 *  cercle-refuge vert 0x8affb0 de 1,7 m qui glisse du gardien au point verrouillé en 1,2 s ; 15 dégâts hors du refuge ;
 *  récupération 1,4 s (dégâts ×1,5), frappe 0,35 s, recharge 1,6 à 2,1 s. */
const LUSTRE_SAFE = 1.7;
const LUSTRE_DANGER = 11.0;
const LUSTRE_WINDUP = 1.2;
const LUSTRE_DMG = 15;
const LUSTRE_STRIKE = 0.35;
const LUSTRE_RECOVER = 1.4;
/** v1.85 — LE NOYAU (34e gardien, 6-10 LE CŒUR DE LA MACHINE, niveau 59) : coque fermée (invulnérable hors récupération), LE
 *  COURT-CIRCUIT (quatre cercles 0xff7a3a de 1,8 m en croix autour du point verrouillé, centres à 3,6 m ; 1,0 s ; 14 dégâts) et
 *  LES DEUX PÔLES (deux cercles 0x7ae0ff de 2,8 m, sur le point verrouillé et sur le gardien ; 1,1 s ; 15 dégâts) ; récupération
 *  1,6 s (seule fenêtre où il prend des dégâts, anneau doré 1,5 → 2,5 m), frappe 0,35 s, recharge 1,5 à 2,0 s. */
const NOYAU_CROSS_R = 1.8;
const NOYAU_CROSS_DIST = 3.6;
const NOYAU_CROSS_WINDUP = 1.0;
const NOYAU_CROSS_DMG = 14;
const NOYAU_POLES_R = 2.8;
const NOYAU_POLES_WINDUP = 1.1;
const NOYAU_POLES_DMG = 15;
const NOYAU_STRIKE = 0.35;
const NOYAU_RECOVER = 1.6;
/** v1.85 — LA RANCUNE : rayon du cercle (m), armement (s), dégâts si la cible l'a blessée pendant l'armement, frappe (s),
 *  récupération (s). */
const RANCUNE_R = 3.0;
const RANCUNE_WINDUP = 1.0;
const RANCUNE_DMG = 13;
const RANCUNE_STRIKE = 0.35;
const RANCUNE_RECOVER = 0.9;
/** v1.85 — LA DÎME : rayon du cercle (m), armement (s), dégâts si la cible a regagné des PV, frappe (s), récupération (s). */
const DIME_R = 3.2;
const DIME_WINDUP = 1.05;
const DIME_DMG = 15;
const DIME_STRIKE = 0.35;
const DIME_RECOVER = 0.9;
/** v1.85 — LE CORTÈGE : rayon du cercle (m), armement (s), dégâts si un autre ennemi ordinaire vit dans le rayon de meute (m),
 *  frappe (s), récupération (s). */
const CORTEGE_R = 3.2;
const CORTEGE_WINDUP = 1.05;
const CORTEGE_DMG = 15;
const CORTEGE_MATE = 8.0;
const CORTEGE_STRIKE = 0.35;
const CORTEGE_RECOVER = 0.9;
/** v1.67 — LE CARROUSEL : rayon blessant de la meule (m), durée d'un tour complet de l'arène (s), durée de l'armement
 *  de la RONDE (s), dégâts de la RONDE, rayon et dégâts de la COUPE et armement de la COUPE (s). */
const CARROUSEL_RING = 1.9;
const CARROUSEL_LAP_T = 2.4;
const CARROUSEL_WINDUP = 1.0;
const CARROUSEL_DMG = 15;
const CARROUSEL_SLAM_R = 3.4;
const CARROUSEL_SLAM_DMG = 13;
const CARROUSEL_SLAM_WINDUP = 0.85;
/** Nom affiché de la seconde sentinelle (barre de vie, carnet). */
export const SENTINELLE_TIREUSE_NAME = 'SENTINELLE TIREUSE';
/** v1.24 — Nom affiché de la troisième sentinelle (celle qui pose un champ de force temporaire). */
export const SENTINELLE_ZONE_NAME = 'SENTINELLE ZONE';
/** Nombre de tirs bloqués par le bouclier du Croisé avant qu'il ne se brise. */
const CROISE_GUARD = 5;

interface EnemyCfg {
  hp: number;
  speed: number;
  radius: number;
  height: number;
  headY: number;
  headR: number;
  name: string;
  color: number;
  corpseColor: number;
  heal: number;
  points: number;
  ranged: number;
}

// Table historique (cible et boss) ; les 15 espèces sont relues dans ENEMY_ROSTER juste après.
const CFG_LEGACY: Record<string, EnemyCfg> = {
  filth: {
    hp: 5,
    speed: 8.2,
    radius: 0.48,
    height: 1.55,
    headY: 1.22,
    headR: 0.3,
    name: 'FILTH',
    color: 0xb45a44,
    corpseColor: 0x7d3226,
    heal: 10,
    points: 100,
    ranged: 0,
  },
  stray: {
    hp: 5,
    speed: 4.4,
    radius: 0.44,
    height: 1.95,
    headY: 1.72,
    headR: 0.28,
    name: 'STRAY',
    color: 0x9aa0aa,
    corpseColor: 0x5c6068,
    heal: 12,
    points: 150,
    ranged: 22,
  },
  schism: {
    hp: 10,
    speed: 5.6,
    radius: 0.52,
    height: 1.9,
    headY: 1.68,
    headR: 0.32,
    name: 'SCHISM',
    color: 0xa46a50,
    corpseColor: 0x6c3c2c,
    heal: 14,
    points: 200,
    ranged: 26,
  },
  streetcleaner: {
    hp: 14,
    speed: 6.4,
    radius: 0.62,
    height: 1.85,
    headY: 1.6,
    headR: 0.34,
    name: 'STREETCLEANER',
    color: 0x748a70,
    corpseColor: 0x46523c,
    heal: 16,
    points: 250,
    ranged: 7,
  },
  malicious: {
    hp: 24,
    speed: 4.2,
    radius: 0.9,
    height: 2.2,
    headY: 1.7,
    headR: 0.55,
    name: 'MALICIOUS FACE',
    color: 0xc8bca8,
    corpseColor: 0x847a6c,
    heal: 20,
    points: 350,
    ranged: 24,
  },
  cerberus: {
    hp: 45,
    speed: 5.2,
    radius: 0.95,
    height: 2.6,
    headY: 2.3,
    headR: 0.45,
    name: 'CERBERUS',
    color: 0x966a58,
    corpseColor: 0x5a382c,
    heal: 26,
    points: 500,
    ranged: 0,
  },
  soldier: {
    hp: 12,
    speed: 5.2,
    radius: 0.5,
    height: 1.9,
    headY: 1.65,
    headR: 0.3,
    name: 'SOLDIER',
    color: 0x8a7658,
    corpseColor: 0x5a4a38,
    heal: 14,
    points: 220,
    ranged: 24,
  },
  drone: {
    hp: 4,
    speed: 9,
    radius: 0.35,
    height: 0.9,
    headY: 0.55,
    headR: 0.25,
    name: 'DRONE',
    color: 0x8a9098,
    corpseColor: 0x4a5058,
    heal: 8,
    points: 120,
    ranged: 0,
  },
  sentry: {
    hp: 18,
    speed: 0,
    radius: 0.55,
    height: 2,
    headY: 1.7,
    headR: 0.3,
    name: 'SENTRY',
    color: 0x6a7a88,
    corpseColor: 0x3a4650,
    heal: 15,
    points: 280,
    ranged: 34,
  },
  croise: {
    hp: 30,
    speed: 3.6,
    radius: 0.7,
    height: 2.3,
    headY: 2.0,
    headR: 0.32,
    name: 'CROISÉ',
    color: 0x8a8f98,
    corpseColor: 0x4a4f58,
    heal: 20,
    points: 400,
    ranged: 0,
  },
  target: {
    hp: 999999,
    speed: 0,
    radius: 0.55,
    height: 1.75,
    headY: 1.25,
    headR: 0.34,
    name: 'CIBLE',
    color: 0xd8d0c0,
    corpseColor: 0x50565e,
    heal: 0,
    points: 0,
    ranged: 0,
  },
  boss: {
    hp: 300,
    speed: 11,
    radius: 0.75,
    height: 2.9,
    headY: 2.35,
    headR: 0.38,
    name: 'GABRIEL-LIKE — L’ANGE DE LA MINE',
    color: 0xd8cdb4,
    corpseColor: 0x8a7f68,
    heal: 0,
    points: 2000,
    ranged: 0,
  },
  // Mini-boss de salle (v1.22, hors bestiaire) : gardienne massive, deux attaques télégraphiées.
  sentinelle: {
    hp: 180,
    speed: 2.4,
    radius: 0.95,
    height: 2.7,
    headY: 2.32,
    headR: 0.34,
    name: 'SENTINELLE',
    color: 0x8a9298,
    corpseColor: 0x4a4f58,
    heal: 30,
    points: 1200,
    ranged: 14,
  },
  // Boss de salle (v1.26, hors bestiaire) : gardien court de 250 à 350 PV, un par chapitre 4 à 7.
  salle: {
    hp: 280,
    speed: 2.6,
    radius: 1.0,
    height: 2.7,
    headY: 2.3,
    headR: 0.36,
    name: 'BOSS DE SALLE',
    color: 0xb0554a,
    corpseColor: 0x4a2020,
    heal: 40,
    points: 1500,
    ranged: 16,
  },
};

// Roster → table CFG : les stats affichées par le guide et celles jouées par l'IA sont les mêmes.
const ROSTER_CFG = ENEMY_ROSTER.reduce(
  (acc, e) => {
    acc[e.type] = {
      hp: e.hp,
      speed: e.speed,
      radius: e.radius,
      height: e.height,
      headY: e.headY,
      headR: e.headR,
      name: e.name,
      color: e.color,
      corpseColor: e.corpseColor,
      heal: e.heal,
      points: e.points,
      ranged: e.ranged,
    };
    return acc;
  },
  {} as Record<RegularEnemyType, EnemyCfg>,
);

const CFG = { ...CFG_LEGACY, ...ROSTER_CFG } as Record<EnemyType, EnemyCfg>;

// Plafond d'instances simultanées par type (InstancedMesh).
const MAX_PER_TYPE = {
  ...(Object.fromEntries(ENEMY_ROSTER.map((e) => [e.type, 10])) as Record<RegularEnemyType, number>),
  filth: 20,
  stray: 10,
  schism: 10,
  streetcleaner: 8,
  malicious: 4,
  cerberus: 4,
  soldier: 8,
  drone: 10,
  sentry: 4,
  croise: 4,
  guepe: 6,
  martyr: 8,
  ballista: 4,
  belier: 3,
  tisseur: 3,
  bombardier: 4,
  lameur: 5,
  mineur: 6,
  bobine: 4,
  fouisseur: 5,
  sosie: 6,
  aimant: 3,
  carillon: 3,
  sentinelle: 2,
  salle: 2,
  target: 6,
  boss: 1,
} as Record<EnemyType, number>;

// ------------------------------------------------------------- visuels type
// Un InstancedMesh pour le corps (Lambert, couleurs par sommet) + un pour les
// parties lumineuses (Basic), par type d'ennemi : 18 draw calls pour tous les
// ennemis du niveau, quelle que soit leur nombre. Les mêmes boîtes voxel
// servent à générer les sprites 128×192.
// v1.39 : teinte de lueur distinctive par famille (multiplicateur RVB appliqué aux parties lumineuses).
const FAMILY_GLOW: Partial<Record<string, [number, number, number]>> = {
  filth: [2.6, 0.9, 0.55],
  stray: [0.7, 1.3, 2.4],
  schism: [1.9, 0.8, 2.3],
  streetcleaner: [2.2, 1.4, 0.6],
  malicious: [2.7, 0.7, 0.4],
  cerberus: [2.4, 1.1, 0.45],
  soldier: [2.2, 0.6, 0.5],
  drone: [0.6, 2.0, 2.3],
  sentry: [2.3, 1.5, 0.5],
  croise: [2.2, 0.9, 2.0],
  ballista: [2.0, 1.6, 0.7],
  belier: [2.5, 0.9, 0.4],
  martyr: [2.8, 1.6, 0.4],
  guepe: [2.2, 2.0, 0.5],
  tisseur: [1.1, 2.1, 1.3],
  bombardier: [2.6, 1.0, 0.4],
  lameur: [0.9, 1.8, 2.3],
  mineur: [2.4, 1.4, 0.5],
  bobine: [0.8, 1.9, 2.5],
  fouisseur: [2.1, 1.2, 0.7],
  sosie: [1.8, 1.0, 2.4],
  aimant: [0.9, 2.2, 2.1],
  carillon: [2.6, 1.8, 0.7],
  fondeur: [2.9, 1.2, 0.4],
  harpon: [0.8, 1.7, 2.4],
  pendu: [1.9, 1.3, 2.1],
  ricocheur: [2.0, 1.9, 0.6],
  pavios: [2.4, 0.8, 0.6],
  soudeur: [0.7, 2.1, 2.2],
  marteleur: [2.5, 1.4, 0.6],
  bondisseur: [1.7, 2.0, 0.6],
  lucarne: [2.3, 1.0, 2.4],
  tenaille: [0.8, 2.0, 1.8],
  guetteur: [0.9, 1.4, 2.4],
  bourron: [2.4, 1.0, 1.8],
  crocheteur: [2.6, 1.3, 0.6],
  riveteur: [0.6, 0.8, 1.0],
  portesceau: [0.3, 0.9, 0.7],
  basculeur: [0.8, 0.4, 0.9],
  clairon: [0.7, 0.7, 0.4],
  prieure: [1.2, 1.0, 0.5],
  volant: [0.5, 0.9, 1.2],
  sceleur: [1.2, 0.7, 0.4],
  coulee: [1.2, 0.5, 0.2],
  repeteur: [0.9, 0.6, 1.3],
  perforateur: [1.3, 1.2, 0.9],
  accumulateur: [1.3, 1.0, 0.4],
  graveur: [1.3, 0.8, 0.4],
  balayeur: [0.5, 1.3, 1.25],
  cloison: [1.3, 0.9, 0.5],
  miroir: [1.3, 1.15, 0.6],
  loupe: [1.4, 0.8, 0.4],
  peseor: [1.7, 1.9, 0.5],
  soupape: [2.3, 0.6, 2.0],
  enrayeur: [0.7, 1.3, 1.9],
  suintement: [0.9, 1.8, 0.6],
  boutoir: [2.6, 1.0, 0.5],
  ronde: [1.5, 1.1, 2.2],
  mortier: [2.7, 1.5, 0.6],
  chantre: [1.8, 1.7, 0.7],
  rodeur: [1.1, 0.9, 2.3],
  phare: [0.5, 2.0, 2.2],
  pivot: [2.3, 0.7, 2.6],
  entrave: [0.5, 2.2, 1.0],
  echo: [0.5, 2.0, 1.9],
  ecueil: [1.2, 1.7, 2.2],
  pisteur: [2.4, 0.9, 1.9],
  eventail: [1.5, 2.2, 0.6],
  aureole: [2.6, 2.0, 0.8],
  devin: [0.8, 2.0, 2.4],
  projecteur: [2.6, 1.4, 0.5],
  vitrail: [1.6, 1.4, 2.6],
  bucher: [2.8, 1.3, 0.4],
  dedouble: [1.3, 2.4, 1.8],
  trappe: [2.6, 1.0, 2.2],
  tourniquet: [1.0, 2.2, 2.8],
  glu: [2.2, 2.4, 0.8],
  verglas: [0.7, 1.9, 2.6],
  voute: [1.9, 1.3, 2.5],
  crible: [2.6, 1.7, 0.8],
  entonnoir: [0.8, 2.4, 2.2],
  bride: [2.6, 0.9, 1.7],
  chapelle: [1.6, 2.2, 2.4],
  etau: [2.4, 1.8, 0.8],
  argus: [0.8, 2.0, 2.4],
  ciseaux: [1.8, 1.2, 2.2],
  girandole: [2.4, 1.4, 0.6],
  niche: [0.8, 2.4, 2.0],
  basilic: [1.5, 2.3, 0.7],
  ressac: [0.7, 1.9, 2.6],
  etreinte: [2.2, 0.9, 2.5],
  siphon: [2.6, 0.9, 1.3],
  tison: [2.9, 1.7, 0.6],
  filet: [2.4, 1.1, 1.8],
  van: [3.0, 1.3, 0.5],
  seve: [2.6, 1.0, 1.2],
  etoupe: [2.8, 1.4, 0.7],
  repiqueur: [0.4, 1.0, 0.6],
  soufflerie: [1.2, 0.6, 0.3],
  clou: [1.3, 0.4, 0.3],
  tisserand: [0.8, 0.6, 1.2],
  rancune: [2.7, 1.0, 1.5],
  dime: [2.6, 2.2, 0.9],
  cortege: [1.0, 1.9, 2.6],
};

// v1.56 : temporaires réutilisés par TypeVisuals.update() (aucune allocation par image).
const VIS_M = new THREE.Matrix4();
const VIS_Q = new THREE.Quaternion();
const VIS_E = new THREE.Euler();
const VIS_S = new THREE.Vector3();
const VIS_P = new THREE.Vector3();
const VIS_SM = new THREE.Matrix4();
const VIS_SQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
// v1.61 — LE RODEUR invisible : matrice zéro réutilisée (corps, lueur et ombre masqués).
const VIS_ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

class TypeVisuals {
  body: THREE.InstancedMesh;
  glow: THREE.InstancedMesh;
  corpses: THREE.InstancedMesh;
  /** v1.39 : ombre de contact (disque sombre) sous chaque ennemi vivant. */
  shadows: THREE.InstancedMesh;
  capacity: number;
  used = new Map<number, Enemy>();
  free: number[] = [];
  private mats: VoxMats;
  private famGlow: [number, number, number] | null;
  private tintCol = new THREE.Color();
  private warnCol = new THREE.Color();
  private corpseCursor = 0;
  /** v1.26 — Nombre de cadavres posés (0 = le lot de cadavres est masqué, aucun appel de dessin). */
  private corpseLive = 0;
  private white = new THREE.Color(0xffffff);
  private flash = new THREE.Color(2.6, 2.6, 2.6);
  private eliteBody = new THREE.Color(0.7, 0.38, 1.85);
  private eliteGlow = new THREE.Color(1.6, 0.8, 2.8);
  private tireuseBody = new THREE.Color(1.65, 0.86, 0.42);
  private tireuseGlow = new THREE.Color(1.9, 1.1, 0.5);
  private zoneBody = new THREE.Color(0.62, 1.45, 1.2);
  private zoneGlow = new THREE.Color(0.78, 1.95, 1.55);
  /** v1.27 — NOCTURNE : corps presque noir et lueur soufflée (elle se fond dans sa propre nuit). */
  private nocturneBody = new THREE.Color(0.05, 0.05, 0.08);
  private nocturneGlow = new THREE.Color(0.1, 0.1, 0.14);
  /** v1.85 — passe de lisibilité : multiplicateur de contraste du corps et de la lueur dans les salles sombres (1 = normal). */
  private readK = 1;
  private bodyTint = new THREE.Color();

  private salleBodyTint: Record<RoomBossVariant, THREE.Color> = {
    briseur: new THREE.Color(1.55, 0.5, 0.42),
    oeil: new THREE.Color(1.3, 0.72, 1.75),
    forge: new THREE.Color(1.65, 1.0, 0.45),
    lien: new THREE.Color(0.5, 0.95, 1.5),
    verrou: new THREE.Color(1.6, 1.05, 0.5),
    veilleur: new THREE.Color(1.15, 0.62, 1.8),
    brasier: new THREE.Color(1.75, 0.8, 0.42),
    faille: new THREE.Color(0.55, 1.35, 1.6),
    pilon: new THREE.Color(1.6, 0.92, 0.5),
    couronne: new THREE.Color(1.85, 1.45, 0.62),
    regulateur: new THREE.Color(1.15, 1.75, 1.62),
    contrepoids: new THREE.Color(1.5, 0.95, 0.75),
    soupirail: new THREE.Color(0.75, 1.35, 1.95),
    fondeur: new THREE.Color(1.7, 1.0, 0.55),
    sonneur: new THREE.Color(1.15, 0.9, 1.75),
    tambour: new THREE.Color(1.6, 1.15, 0.62),
    noyeur: new THREE.Color(0.5, 1.05, 1.6),
    fourcheur: new THREE.Color(1.85, 0.55, 0.62),
    carrousel: new THREE.Color(1.9, 0.75, 1.45),
    equerre: new THREE.Color(1.35, 1.85, 0.7),
    moulin: new THREE.Color(1.85, 1.4, 0.7),
    battant: new THREE.Color(1.9, 0.9, 0.55),
    treuil: new THREE.Color(1.05, 1.3, 1.75),
    lingot: new THREE.Color(2.0, 1.5, 0.7),
    ressort: new THREE.Color(1.25, 1.6, 2.0),
    reliquaire: new THREE.Color(1.9, 1.7, 1.1),
    piston: new THREE.Color(1.95, 1.05, 0.62),
    pene: new THREE.Color(1.2, 1.75, 1.6),
    massicot: new THREE.Color(1.9, 1.3, 0.75),
    gouffre: new THREE.Color(0.85, 1.35, 1.9),
    balancier: new THREE.Color(1.9, 1.35, 0.7),
    vantail: new THREE.Color(1.9, 1.4, 0.8),
    lustre: new THREE.Color(2.0, 1.7, 1.0),
    noyau: new THREE.Color(1.15, 1.9, 2.05),
  };
  private salleGlowTint: Record<RoomBossVariant, THREE.Color> = {
    briseur: new THREE.Color(1.9, 0.6, 0.5),
    oeil: new THREE.Color(1.6, 0.9, 2.2),
    forge: new THREE.Color(2.0, 1.25, 0.55),
    lien: new THREE.Color(0.65, 1.2, 1.9),
    verrou: new THREE.Color(2.0, 1.3, 0.6),
    veilleur: new THREE.Color(1.45, 0.8, 2.3),
    brasier: new THREE.Color(2.2, 1.0, 0.5),
    faille: new THREE.Color(0.7, 1.9, 2.2),
    pilon: new THREE.Color(2.1, 1.3, 0.6),
    couronne: new THREE.Color(2.3, 1.8, 0.7),
    regulateur: new THREE.Color(1.45, 2.2, 2.0),
    contrepoids: new THREE.Color(2.0, 1.3, 0.95),
    soupirail: new THREE.Color(1.0, 1.9, 2.4),
    fondeur: new THREE.Color(2.2, 1.25, 0.6),
    sonneur: new THREE.Color(1.7, 1.05, 2.3),
    tambour: new THREE.Color(2.2, 1.55, 0.75),
    noyeur: new THREE.Color(0.7, 1.5, 2.3),
    fourcheur: new THREE.Color(2.4, 0.75, 0.85),
    carrousel: new THREE.Color(2.4, 0.9, 1.8),
    equerre: new THREE.Color(1.7, 2.4, 0.85),
    moulin: new THREE.Color(2.3, 1.8, 0.8),
    battant: new THREE.Color(2.4, 1.15, 0.68),
    treuil: new THREE.Color(1.35, 1.7, 2.25),
    lingot: new THREE.Color(2.5, 1.9, 0.85),
    ressort: new THREE.Color(1.55, 2.0, 2.5),
    reliquaire: new THREE.Color(2.4, 2.15, 1.35),
    piston: new THREE.Color(2.5, 1.55, 0.85),
    pene: new THREE.Color(1.5, 2.3, 2.1),
    massicot: new THREE.Color(2.4, 1.65, 0.95),
    gouffre: new THREE.Color(1.1, 1.75, 2.4),
    balancier: new THREE.Color(2.5, 1.8, 0.9),
    vantail: new THREE.Color(2.4, 1.85, 1.05),
    lustre: new THREE.Color(2.6, 2.1, 1.2),
    noyau: new THREE.Color(1.5, 2.4, 2.6),
  };
  salleBody(v: RoomBossVariant): THREE.Color {
    return this.salleBodyTint[v] ?? this.white;
  }
  salleGlow(v: RoomBossVariant): THREE.Color {
    return this.salleGlowTint[v] ?? this.white;
  }

  /** v1.85 — passe de lisibilité : règle le contraste des silhouettes (1 = normal, 1,22 dans les salles sombres). */
  setReadability(k: number): void {
    this.readK = k;
  }

  constructor(type: EnemyModelType, partsOverride?: (typeof ENEMY_MODELS)[EnemyModelType]) {
    const cap = MAX_PER_TYPE[type];
    this.capacity = cap;
    // v1.85 — passe de lisibilité : les espèces sans teinte de famille explicite reçoivent la leur depuis la couleur du
    // roster (CFG[type].color), pour que leurs parties lumineuses se détachent des parois sombres.
    const fam = FAMILY_GLOW[type];
    if (fam) this.famGlow = fam;
    else if (type === 'salle' || type === 'sentinelle' || type === 'target') this.famGlow = null;
    else {
      const c = CFG[type]?.color ?? 0xffffff;
      const rr = ((c >> 16) & 255) / 255;
      const gg = ((c >> 8) & 255) / 255;
      const bb = (c & 255) / 255;
      this.famGlow = [0.9 + rr * 1.8, 0.9 + gg * 1.8, 0.9 + bb * 1.8];
    }
    const parts = partsOverride ?? ENEMY_MODELS[type];
    this.mats = makeVoxMats();
    const bodyGeo = voxGeometry(parts, false);
    const glowGeo = voxGeometry(parts, true);
    this.body = new THREE.InstancedMesh(bodyGeo, this.mats.body, cap);
    this.glow = new THREE.InstancedMesh(glowGeo, this.mats.glow, cap);
    const corpseMat = new THREE.MeshLambertMaterial({ vertexColors: true, color: 0x5c5450 });
    this.corpses = new THREE.InstancedMesh(bodyGeo.clone(), corpseMat, 10);
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < cap; i++) {
      this.free.push(i);
      this.body.setColorAt(i, this.white);
      this.glow.setColorAt(i, this.white);
      this.body.setMatrixAt(i, zero);
      this.glow.setMatrixAt(i, zero);
    }
    for (let i = 0; i < 10; i++) this.corpses.setMatrixAt(i, zero);
    // v1.39 : disque d'ombre de contact, une instance par emplacement (masquée au repos).
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.4, depthWrite: false });
    this.shadows = new THREE.InstancedMesh(new THREE.CircleGeometry(0.6, 14), shadowMat, cap);
    for (let i = 0; i < cap; i++) this.shadows.setMatrixAt(i, zero);
    this.shadows.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.shadows.frustumCulled = false;
    this.shadows.renderOrder = 2;
    this.shadows.visible = false;
    this.body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.glow.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.corpses.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.body.frustumCulled = false;
    this.glow.frustumCulled = false;
    this.corpses.frustumCulled = false;
    if (this.body.instanceColor) this.body.instanceColor.setUsage(THREE.DynamicDrawUsage);
    if (this.glow.instanceColor) this.glow.instanceColor.setUsage(THREE.DynamicDrawUsage);
  }

  acquire(enemy: Enemy): number {
    const slot = this.free.pop();
    if (slot === undefined) {
      // Pool plein : on écrase le plus ancien.
      const first = this.used.keys().next().value;
      if (first === undefined) return -1;
      this.used.delete(first);
      this.used.set(first, enemy);
      return first;
    }
    this.used.set(slot, enemy);
    return slot;
  }

  release(slot: number): void {
    if (this.free.includes(slot)) return;
    this.free.push(slot);
    this.used.delete(slot);
    const m = new THREE.Matrix4().makeScale(0, 0, 0);
    this.body.setMatrixAt(slot, m);
    this.glow.setMatrixAt(slot, m);
    this.shadows.setMatrixAt(slot, m);
    this.body.instanceMatrix.needsUpdate = true;
    this.glow.instanceMatrix.needsUpdate = true;
    this.shadows.instanceMatrix.needsUpdate = true;
  }

  addCorpse(pos: THREE.Vector3, yaw: number, groundY: number): void {
    const slot = this.corpseCursor;
    this.corpseCursor = (this.corpseCursor + 1) % 10;
    this.corpseLive = Math.min(10, this.corpseLive + 1);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, yaw, 0));
    m.compose(new THREE.Vector3(pos.x, groundY + 0.24, pos.z), q, new THREE.Vector3(1, 1, 1));
    this.corpses.setMatrixAt(slot, m);
    this.corpses.instanceMatrix.needsUpdate = true;
  }

  update(): void {
    // v1.26 — Un type sans ennemi vivant ni cadavre ne dessine rien : corps et lueur masqués (moins
    // d'appels de dessin par niveau, sans changer le rendu).
    // v1.56 — sortie immédiate avant toute allocation : 70 types passent ici à chaque image, la plupart
    // sans instance ; les temporaires sont réutilisés d'une image à l'autre (moins de déchets pour le GC).
    const show = this.used.size > 0;
    if (this.body.visible !== show) this.body.visible = show;
    if (this.glow.visible !== show) this.glow.visible = show;
    if (this.shadows.visible !== show) this.shadows.visible = show;
    if (this.corpses.visible !== this.corpseLive > 0) this.corpses.visible = this.corpseLive > 0;
    if (!show) return;
    const m = VIS_M;
    const q = VIS_Q;
    const e = VIS_E;
    const scale = VIS_S;
    const p = VIS_P;
    const sm = VIS_SM;
    const sq = VIS_SQ;
    let colorDirty = false;
    for (const [slot, enemy] of this.used) {
      if (!enemy.alive) {
        this.release(slot);
        continue;
      }
      // v1.61 — LE RODEUR : invisible hors de son embuscade (corps, lueur et ombre à l'échelle zéro).
      if (enemy.hidden) {
        this.body.setMatrixAt(slot, VIS_ZERO);
        this.glow.setMatrixAt(slot, VIS_ZERO);
        this.shadows.setMatrixAt(slot, VIS_ZERO);
        continue;
      }
      const t = enemy.anim;
      // Naissance : jaillit en grossissant.
      const grow = enemy.state === 'spawn' ? clamp(0.08 + (enemy.stateTime / 0.45) * 0.92, 0.08, 1) : 1;
      // Allure : dandinement à la course, buste penché en attaque, recul en charge.
      const moving = enemy.state === 'chase' && Math.hypot(enemy.vel.x, enemy.vel.z) > 0.6;
      const stride = moving ? Math.sin(t * (enemy.type === 'drone' ? 9 : 8.2) + enemy.id) : 0;
      let tiltX = 0.03 * Math.sin(t * 3.1 + enemy.id);
      let tiltZ = moving ? stride * 0.1 : 0.025 * Math.sin(t * 1.7 + enemy.id);
      // v1.39 : démarche plus lisible — le pas soulève la masse (rebond) et roule les épaules.
      let lift = moving ? -Math.abs(stride) * 0.055 + 0.03 : 0;
      if (enemy.state === 'windup') {
        // Anticipation : recul du buste, montée et tremblement rapide avant la frappe.
        tiltX = -0.21 + Math.sin(t * 30) * 0.045;
        lift = 0.075 + Math.sin(t * 22) * 0.012;
      } else if (enemy.state === 'attack') {
        // Frappe : buste projeté en avant et masse soulevée.
        tiltX = 0.32;
        lift = 0.12;
      } else if (enemy.state === 'stunned') {
        tiltX = -0.22;
        tiltZ = Math.sin(t * 20) * 0.14;
        lift = -0.06;
      }
      if (enemy.type === 'drone') {
        tiltX += 0.14;
        tiltZ = Math.sin(t * 6 + enemy.id) * 0.12;
      }
      if (enemy.parryWindow && enemy.state !== 'stunned') lift += 0.06 + Math.sin(t * 30) * 0.03;
      p.set(enemy.pos.x, enemy.pos.y + enemy.bobY + lift * grow, enemy.pos.z);
      e.set(tiltX, enemy.yaw, tiltZ, 'YXZ');
      q.setFromEuler(e);
      const salleBulk =
        enemy.type === 'salle'
          ? enemy.variant === 'pilon'
            ? 1.22
            : enemy.variant === 'couronne'
              ? 1.08
            : enemy.variant === 'regulateur'
              ? 1.14
            : enemy.variant === 'contrepoids'
              ? 1.2
            : enemy.variant === 'soupirail'
              ? 1.24
            : enemy.variant === 'fondeur'
              ? 1.26
            : enemy.variant === 'sonneur'
              ? 1.22
            : enemy.variant === 'tambour'
              ? 1.18
            : enemy.variant === 'fourcheur'
              ? 1.16
            : enemy.variant === 'briseur'
            ? 1.32
            : enemy.variant === 'oeil'
              ? 0.95
              : enemy.variant === 'forge'
                ? 1.15
                : enemy.variant === 'verrou'
                  ? 1.12
                  : enemy.variant === 'veilleur'
                    ? 1.0
                    : enemy.variant === 'brasier'
                      ? 1.1
                      : enemy.variant === 'faille'
                        ? 0.001
                        : 1.05
          : 1;
      // v1.27 — GÉMEAU : les moitiés séparées sont plus petites que la bête entière.
      const gemeauBulk = enemy.type === 'gemeau' && enemy.gen === 1 ? 0.72 : 1;
      // v1.44 — BOURRON : les deux petits nés de l'éclatement sont nettement plus petits.
      const bourronBulk = enemy.type === 'bourron' && enemy.gen === 1 ? 0.62 : 1;
      const bulk = (enemy.type === 'cerberus' || enemy.type === 'malicious' ? 1.06 : 1) * (enemy.elite ? 1.14 : 1) * salleBulk * gemeauBulk * bourronBulk;
      // v1.38 : à l'impact, la silhouette s'écrase brièvement (lisibilité de la touche).
      const hitK = enemy.hitFlash > 0 ? Math.min(1, enemy.hitFlash / 0.08) : 0;
      // v1.39 : réaction à la touche plus riche — écrasement marqué, élargissement et léger recul visuel.
      scale.set(grow * bulk * (1 + 0.12 * hitK), grow * bulk * (1 - 0.16 * hitK), grow * bulk * (1 + 0.12 * hitK));
      m.compose(p, q, scale);
      this.body.setMatrixAt(slot, m);
      this.glow.setMatrixAt(slot, m);
      // v1.39 : ombre de contact sous l'ennemi (ancre la silhouette au sol, même sans ombre portée).
      sm.compose(
        p.set(enemy.pos.x, enemy.pos.y + enemy.bobY + 0.045, enemy.pos.z),
        sq,
        scale.set(bulk * (1.12 + 0.22 * hitK), bulk * (1.12 + 0.22 * hitK), 1),
      );
      this.shadows.setMatrixAt(slot, sm);
      const hit = enemy.hitFlash > 0;
      // v1.23 : la Sentinelle tireuse porte une teinte cuivre/orange, la brute reste acier.
      // v1.24 : la Sentinelle zone tire vers le vert-de-gris lumineux.
      const tireuse = enemy.type === 'sentinelle' && enemy.variant === 'tireuse' && !enemy.elite;
      const zone = enemy.type === 'sentinelle' && enemy.variant === 'zone' && !enemy.elite;
      const salle = enemy.type === 'salle' && !enemy.elite;
      const noct = enemy.type === 'nocturne' && !enemy.elite;
      const rk = this.readK;
      const bodyCol = hit
        ? this.flash
        : enemy.elite
          ? this.eliteBody
          : noct
            ? this.nocturneBody
            : tireuse
              ? this.tireuseBody
              : zone
                ? this.zoneBody
                : salle
                  ? this.salleBody(enemy.variant as RoomBossVariant)
                  : rk !== 1
                    ? this.bodyTint.setRGB(rk, rk, rk)
                    : this.white;
      let glowCol = hit
        ? this.flash
        : enemy.elite
          ? this.eliteGlow
          : noct
            ? this.nocturneGlow
            : tireuse
              ? this.tireuseGlow
              : zone
                ? this.zoneGlow
                : salle
                  ? this.salleGlow(enemy.variant as RoomBossVariant)
                  : this.famGlow
                    ? this.tintCol.setRGB(this.famGlow[0] * rk, this.famGlow[1] * rk, this.famGlow[2] * rk)
                    : rk !== 1
                      ? this.tintCol.setRGB(rk, rk, rk)
                      : this.white;
      // v1.39 : la lueur chauffe pendant l'anticipation et flambe à la frappe (attaque plus lisible).
      if (!hit && !enemy.elite && !noct && !tireuse && !zone && !salle && this.famGlow) {
        const warnK =
          enemy.state === 'windup'
            ? 1.15 + 0.45 * Math.sin(t * 30)
            : enemy.state === 'attack'
              ? 1.55
              : 1;
        if (warnK !== 1) glowCol.setRGB(this.famGlow[0] * warnK, this.famGlow[1] * warnK, this.famGlow[2] * warnK);
      } else if (!hit && !enemy.elite && !noct && !tireuse && !zone && (enemy.state === 'windup' || enemy.state === 'attack')) {
        const warnK = enemy.state === 'windup' ? 1.2 + 0.4 * Math.sin(t * 30) : 1.5;
        glowCol = this.warnCol.setRGB(warnK, warnK * 0.82, warnK * 0.62);
      }
      this.body.setColorAt(slot, bodyCol);
      this.glow.setColorAt(slot, glowCol);
      colorDirty = true;
    }
    this.body.instanceMatrix.needsUpdate = true;
    this.glow.instanceMatrix.needsUpdate = true;
    this.shadows.instanceMatrix.needsUpdate = true;
    if (colorDirty) {
      if (this.body.instanceColor) this.body.instanceColor.needsUpdate = true;
      if (this.glow.instanceColor) this.glow.instanceColor.needsUpdate = true;
    }
  }

  dispose(scene: THREE.Scene): void {
    scene.remove(this.body, this.glow, this.corpses, this.shadows);
    this.body.geometry.dispose();
    this.glow.geometry.dispose();
    this.corpses.geometry.dispose();
    this.shadows.geometry.dispose();
    disposeVoxMats(this.mats);
    (this.corpses.material as THREE.Material).dispose();
    (this.shadows.material as THREE.Material).dispose();
    this.body.dispose();
    this.glow.dispose();
    this.corpses.dispose();
    this.shadows.dispose();
  }
}

// ------------------------------------------------------------------- entité
export class Enemy implements EnemyLike {
  readonly id: number;
  readonly type: EnemyType;
  readonly boss: boolean;
  /** Variante d'élite : plus résistante, violette, ×2 points. */
  elite = false;
  /** Boss en phase 2 sous 20 % de PV : cadence accélérée. */
  enraged = false;
  alive = true;
  pos: THREE.Vector3;
  vel = new THREE.Vector3();
  yaw = 0;
  hp: number;
  maxHp: number;
  radius: number;
  height: number;
  stunned = false;
  parryWindow = false;
  velocityY = 0;
  grounded = false;
  slot = -1;
  /** Boss uniquement : archétype, nom affiché et arène de retenue. */
  bossKind: BossKind = 'boss';
  bossName = '';
  arena: BossArena | null = null;
  headY: number;
  headR: number;
  bobY = 0;
  anim = 0;
  hitFlash = 0;
  telegraph = 0;
  state: 'spawn' | 'idle' | 'chase' | 'windup' | 'attack' | 'recover' | 'stunned' | 'dead' | 'entrance' =
    'spawn';
  stateTime = 0;
  attackCd = rand(0.4, 1.6);
  phase = 1;
  phaseTwoDone = false;
  /** Sol de l'arène : le boss flotte à hauteur fixe au-dessus, même au-dessus d'un couvert. */
  arenaGroundY = 0;
  /** Motif spécial de phase 2 (anneaux, ruées enchaînées, téléportations). */
  specialCd = 0;
  specialTimer = 0;
  specialLeft = 0;
  specialSpin = 0;
  specialActive = false;
  dashCombo = 0;
  windupMul = 1;
  hoverSeed = rand(0, Math.PI * 2);
  spawnPoint: THREE.Vector3;
  lastSource: HitInfo['source'] = 'revolver';
  lastHeadshot = false;
  /** Croisé : points de bouclier restants (0 = bouclier brisé). */
  guard = 0;
  guardMax = 0;
  /** Croisé : délai avant qu'un nouveau tir bloqué n'entame la garde (une rafale groupée ne compte qu'une fois). */
  guardCd = 0;
  /** PENDU (v1.26) : hauteur du plafond au-dessus de lui. */
  ceilY = 0;
  /** Cible d'entraînement : orbite (rayon, vitesse) autour de spawnPoint. */
  orbitR = 0;
  orbitSpeed = 0;
  /** Tisseur : voile de soie (absorbe les tirs légers ; brisé par l'explosif, la railcannon, la mêlée). */
  ward = 0;
  wardMax = 0;
  /** Tisseur : attaque en cours (tir ou invocation). */
  windupKind: 'shot' | 'summon' | '' = '';
  summonCd = 1.6;
  /** Identifiant du Tisseur qui a fait naître cet ennemi (0 = apparition naturelle). */
  summonerId = 0;
  /** Martyr : mèche allumée, temps restant avant explosion, explosion déjà déclenchée. */
  fused = false;
  fuse = 0;
  exploded = false;
  /** Baliste : point visé verrouillé. */
  lockX = 0;
  lockZ = 0;
  /** v1.61 — LE RODEUR : invisible (corps, lueur et ombre masqués) tant que hidden est vrai. */
  hidden = false;
  /** v1.61 — LE PHARE : axe au sol du rayon continu verrouillé (vecteur unitaire) et délai avant la prochaine touche. */
  beamDX = 0;
  beamDZ = 1;
  beamTick = 0;
  /** v1.63 — L'ENTRAVE : point d'ancrage de la chaîne (x, z) et temps restant (0 = aucune chaîne). */
  chainX = 0;
  chainZ = 0;
  chainT = 0;
  /** v1.64 — L'ÉCHO : décalage fixe (x, z) qu'il garde avec le joueur en copiant ses pas (0, 0 = à fixer). */
  copyX = 0;
  copyZ = 0;
  /** v1.64 — L'ÉCUEIL : temps restant du cercle solide (0 = aucun), centré sur lockX/lockZ. */
  wardT = 0;
  /** v1.65 — L'ÉVENTAIL : axe verrouillé vers le joueur au début de l'armement (unitaire) et distance de l'éventail (m). */
  fanX = 0;
  fanZ = 1;
  fanD = 8;
  /** v1.53 — LE BALAYEUR : le rideau a déjà touché le joueur pendant ce balayage (un seul coup par rideau). */
  curtainHit = false;
  /** v1.53 — LA CLOISON : axe de la cloison à venir (0 = mur mince en x, 1 = mur mince en z). */
  plateAxis = 0;
  /** v1.55 — LE PESE-OR : axe de la pesée (de la balance vers le joueur, verrouillé au début de l'armement). */
  weighX = 0;
  weighZ = 1;
  /** v1.58 — LE SUINTEMENT : délai avant la prochaine brûlure de la flaque (0,6 s). */
  poolCd = 0;
  /** Guêpe : orbite autour du joueur (phase et sens). */
  orbitPhase = 0;
  orbitDir = 1;
  /** Bélier : distance parcourue pendant la charge, joueur déjà touché. */
  chargeDist = 0;
  chargeHit = false;
  /** TENAILLE (v1.43) : flanc couvert par la pince (+1 = droite, -1 = gauche) ; elle change de côté après chaque frappe. */
  shieldSide = 1;
  /** Nouveaux boss (v1.16) : motif propre (frappe sismique, décret radiant, danse des lames). */
  patternMove: '' | 'titanSlam' | 'duelDash' = '';
  patternCd = 2.8;
  patternActive = false;
  patternPhase = 0;
  patternT = 0;
  patternCount = 0;
  patternDir = 1;
  patternAngle = 0;
  fireAcc = 0;
  slamCount = 0;
  leapFrom = new THREE.Vector3();
  leapTo = new THREE.Vector3();
  /** v1.22 — Sosie : génération de dédoublement (0 = peut se dédoubler, 1 = déjà dédoublé). v1.27 : 1 = moitié de GÉMEAU. */
  gen = 0;
  /** v1.27 — GÉMEAU : moitié liée (même compte de vie, mort simultanée). */
  link: Enemy | null = null;
  /** v1.22 — Sentinelle : prochaine attaque (0 = frappe sismique, 1 = salve en éventail). */
  nextAtk = 0;
  /** v1.23 — Sentinelle : variante (brute de mêlée ou tireuse à distance). v1.26 : variante de boss de salle. */
  variant: SentinelleVariant | RoomBossVariant = 'brute';
  /** v1.23 — Sentinelle tireuse : points d'impact verrouillés de la PLUIE DE BOULETS (x1, z1, x2, z2, x3, z3). */
  volley: number[] = [];
  /** v1.24 — Boss métamorphe : palier de PV courant (0 = 100-75 %, 1 = 75-50 %, 2 = 50-25 %, 3 = <25 %). */
  bossTier = 0;
  /** v1.24 — Boss métamorphe : invulnérabilité courte de transition entre deux paliers (secondes). */
  tierInvuln = 0;
  /** v1.23 — COOP invité : anneaux au sol copiés du snapshot de l'hôte ([x, y, z, rayon, couleur]). */
  tg: number[][] = [];
  /** v1.34 — ŒIL DE LA FAILLE : paupières (1 = ouvertes, 0 = fermées) et aveuglement restant en secondes. */
  failleOpen = 0;
  failleBlind = 0;
  /** v1.60 — LE CHANTRE : points de RENFORT restants (absorbe les dégâts) et temps restant avant qu'il retombe (6,0 s). */
  renfort = 0;
  renfortT = 0;
  /** v1.67 — LE VITRAIL : points d'absorption restants de la bulle, temps restant de la bulle (s) et porteur protégé
   *  (0 = lui-même, sinon id de l'allié porteur). */
  bubbleHp = 0;
  bubbleT = 0;
  bubbleAim = 0;
  /** v1.68 — LE BÛCHER : mur de feu au sol (centre x/z, direction unitaire x/z, temps de flammes restant (s) et délai
   *  avant la prochaine brûlure (s)). */
  wallX = 0;
  wallZ = 0;
  wallDX = 0;
  wallDZ = 1;
  wallT = 0;
  wallCd = 0;
  /** v1.68 — LE DÉDOUBLÉ : dédoublement armé (touché vivant), temps écoulé de son télégraphe (s) et dédoublement fait. */
  splitArmed = false;
  splitT = 0;
  splitDone = false;
  /** v1.72 — LE VERGLAS : gel du dash de l'invité encore à appliquer côté hôte (s, 0 = aucun) ; l'hôte l'envoie dans le
   *  champ gi du snapshot tant qu'il reste positif, et l'invité appelle applyIce dessus. */
  gIceT = 0;
  /** v1.81 — L'ÉTOUPE : enrayement des armes de l'invité encore à appliquer côté hôte (s, 0 = aucun) ; l'hôte l'envoie dans
   *  le champ gj du snapshot tant qu'il reste positif, et l'invité appelle applyJam dessus. */
  gJamT = 0;
  /** v1.82 — LA SECOUSSE et LE MUET : position du coéquipier (x, z) au début de l'armement. */
  gMateLockX = 0;
  gMateLockZ = 0;
  /** v1.82 — LE MUET : compteurs de tirs (joueur de l'hôte et coéquipier) au début de l'armement. */
  gShot0 = 0;
  gMateShot0 = 0;
  /** v1.83 — LA LICE : distance du joueur de l'hôte et du coéquipier à l'ennemi au début de l'armement. */
  gDist0 = 0;
  gMateDist0 = 0;
  /** v1.84 — LE PLANTON : position verrouillée du coéquipier au début de l'armement (son point de départ). */
  gMateFeintX = 0;
  gMateFeintZ = 0;
  /** v1.85 — LA RANCUNE : vrai si elle a reçu au moins un coup pendant son armement en cours. */
  v185Hit = false;
  /** v1.85 — LA DÎME : PV du joueur de l'hôte au début de l'armement (toute hausse arme le cercle). */
  gHeal0 = 0;
  /** v1.74 — LA BRIDE : dernière position connue du coéquipier (x, z) et suivi en cours (mateOn), pour reconnaître son dash
   *  à sa vitesse pendant l'armement (le coéquipier n'expose ni dashing ni vitesse). */
  mateX = 0;
  mateZ = 0;
  mateOn = false;
  /** v1.75 — L'ÉTAU et L'ARGUS : zone copiée de l'hôte à l'invité par le champ gi du snapshot (L'ÉTAU : x1, z1, x2, z2,
   *  rayon ; L'ARGUS : x, z, rayon) ; sert de repli au rendu des anneaux quand tg est absent. */
  giZones: number[] = [];
  /** v1.77 — LE RELIQUAIRE : temps en cours de son attaque (0 = LA RELIQUE, 1 = LA RIPOSTE sur le même point verrouillé). */
  reliqueBeat = 0;
  /** v1.72 — LE MOULIN : l'aile a déjà touché le coéquipier pendant cette rotation (un seul coup par rotation). */
  partnerSweep = false;
  /** v1.69 — LA TRAPPE : ancre de la fenêtre d'immobilité (position du joueur à 0,60 s de l'armement, x/z), pavillon
   *  d'ancre posée (0 = pas encore, 1 = posée) et état « prise » (moins de 1,6 m parcourus depuis l'ancre : cercle vif). */
  pinX = 0;
  pinZ = 0;
  pinT = 0;
  trappeHot = false;
  /** v1.46 — PORTE-SCEAU : porteur du sceau (0 = aucun, > 0 = actif, < 0 = brisé lié au porteur -id). */
  sealOwner = 0;
  /** v1.46 — PORTE-SCEAU : dégâts de tirs légers encore absorbés par le sceau. */
  sealHp = 0;
  /** v1.47 — LE TISSERAND : fils actifs ([ax, az, bx, bz] par fil, deux au plus) et fil en cours de pose. */
  wires: number[] = [];
  wireDraft: number[] = [];
  /** v1.48 — LE SCELLEUR : sceau posé au sol (x, z) et temps restant ; LE VOLANT : angle du rayon, touche déjà portée ; LA COULÉE : traînée ([x, z, t restant] par tache) et délai avant la prochaine tache. */
  sealX = 0;
  sealZ = 0;
  sealT = 0;
  sweepAngle = 0;
  sweepHit = false;
  trail: number[] = [];
  trailCd = 0;
  /** v1.51 — L'ACCUMULATEUR : taille de la salve courante (1 à 5, ne redescend jamais) et orbes déjà tirées dans cette salve. */
  salvo = 0;
  salvoFired = 0;
  /** v1.47 — LA SOUFFLERIE : direction du cône, verrouillée au début de l'armement. */
  coneDirX = 0;
  coneDirZ = 1;
  /** v1.52 — LE SONNEUR : aucun champ propre (les cloches se lisent depuis spawnPoint et les constantes SONNEUR_*). */
  /** v1.49 — LE FONDEUR : les trois plaques froides ([x, z] × 3) du bain de fonte et délai avant la prochaine brûlure (0,6 s). */
  plates: number[] = [];
  burnCd = 0;
  /** v1.47 — LE SOUPIRAIL : positions des trois bouches fixes ([x, z] × 3) et flaques de givre ([x1, z1, r1, x2, z2, r2, ttl] × 3). */
  vents: number[] = [];
  puddles: number[] = [];
  /** v1.46 — CONTREPOIDS : demi-largeur de la nef mesurée autour du gardien (0 = pas encore mesurée). */
  nave = 0;
  /** v1.22 — COOP invité : cible de l'arc de la Bobine copiée du snapshot de l'hôte. */
  arcTarget: THREE.Vector3 | null = null;
  private manager: EnemyManager;

  constructor(id: number, type: EnemyType, pos: THREE.Vector3, manager: EnemyManager, opts?: BossSpawnOpts) {
    this.id = id;
    this.type = type;
    this.boss = type === 'boss';
    this.manager = manager;
    this.pos = pos.clone();
    this.spawnPoint = pos.clone();
    const def = this.boss ? BOSS_DEFS[opts?.bossKind ?? 'boss'] : null;
    this.bossKind = opts?.bossKind ?? 'boss';
    this.variant = opts?.variant ?? 'brute';
    this.bossName =
      opts?.name ??
      (type === 'sentinelle' && this.variant === 'tireuse'
        ? SENTINELLE_TIREUSE_NAME
        : type === 'sentinelle' && this.variant === 'zone'
          ? SENTINELLE_ZONE_NAME
          : def
            ? `${def.name} — ${def.subtitle}`
            : CFG[type].name);
    this.arena = opts?.arena ?? null;
    this.arenaGroundY = opts?.arenaGroundY ?? 0;
    this.hp = opts?.hp ?? def?.hp ?? CFG[type].hp;
    this.maxHp = this.hp;
    this.radius = opts?.radius ?? def?.radius ?? CFG[type].radius;
    this.height = opts?.height ?? def?.height ?? CFG[type].height;
    this.headY = CFG[type].headY;
    this.headR = CFG[type].headR;
    if (opts?.elite && !this.boss) {
      this.elite = true;
      this.hp = Math.round(this.hp * 2.0);
      this.maxHp = this.hp;
      this.radius *= 1.1;
      this.height *= 1.14;
      this.headY *= 1.14;
      this.headR *= 1.1;
    }
    this.yaw = rand(0, Math.PI * 2);
    this.orbitR = opts?.orbitR ?? 0;
    this.orbitSpeed = opts?.orbitSpeed ?? 0;
    if (this.type === 'croise') {
      this.guard = CROISE_GUARD;
      this.guardMax = CROISE_GUARD;
      this.guardCd = 0;
    }
    if (this.type === 'tisseur') {
      this.ward = 26;
      this.wardMax = 26;
      this.summonCd = rand(1.2, 2.2);
    }
    if (this.type === 'guepe') {
      this.orbitPhase = rand(0, Math.PI * 2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'pavios') {
      this.guard = PAVIOS_GUARD;
      this.guardMax = PAVIOS_GUARD;
      this.guardCd = 0;
    }
    if (this.type === 'harpon' || this.type === 'ricocheur' || this.type === 'salle') {
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'salle') {
      this.bossName = opts?.name ?? ROOM_BOSS_NAMES[(this.variant as RoomBossVariant)] ?? CFG.salle.name;
      this.specialCd = 2.5;
      // v1.34 — ŒIL DE LA FAILLE : grand œil fixe au fond de la salle (jamais déplacé par moveGround).
      if (this.variant === 'faille') {
        this.radius = 2.0;
        this.height = 6.4;
        this.headY = 3.6;
        this.headR = 1.6;
        this.attackCd = 1.4;
      }
    }
    if (this.type === 'ouvreur') this.attackCd = rand(1.6, 2.4);
    if (this.type === 'rafale') {
      this.attackCd = rand(1.2, 2.0);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'souriciere' || this.type === 'soufflet') this.attackCd = rand(1.2, 2.0);
    if (this.type === 'bouclier') this.attackCd = rand(0.3, 0.8);
    if (this.type === 'jouteur') this.attackCd = rand(1.0, 1.6);
    if (this.type === 'jeteur') {
      this.attackCd = rand(1.2, 2.0);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'nocturne' || this.type === 'ouvreur' || this.type === 'souriciere' || this.type === 'soufflet') {
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'pendu') this.bobY = 0;
    if (this.type === 'bondisseur') this.attackCd = rand(1.4, 2.2);
    if (this.type === 'lucarne' || this.type === 'tenaille') {
      this.attackCd = rand(1.1, 1.8);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'tenaille') this.shieldSide = 1;
    if (this.type === 'guetteur' || this.type === 'crocheteur') {
      this.attackCd = rand(1.1, 1.8);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'bourron') this.attackCd = rand(0.9, 1.5);
    if (this.type === 'portesceau' || this.type === 'basculeur' || this.type === 'clairon') {
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'riveteur') this.attackCd = rand(0.5, 0.9);
    if (this.type === 'basculeur') this.attackCd = rand(0.6, 1.0);
    if (this.type === 'clairon') this.attackCd = rand(0.8, 1.4);
    if (this.type === 'repiqueur') {
      this.attackCd = rand(0.5, 0.9);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'soufflerie') this.attackCd = rand(0.8, 1.3);
    if (this.type === 'tisserand') {
      this.attackCd = rand(0.8, 1.4);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'prieure') {
      this.attackCd = rand(1.0, 1.6);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'volant') this.attackCd = rand(1.0, 1.5);
    if (this.type === 'sceleur') {
      this.attackCd = rand(0.8, 1.4);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'coulee') this.attackCd = rand(0.8, 1.4);
    if (this.type === 'repeteur') {
      this.attackCd = rand(1.2, 2.0);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'perforateur') {
      this.attackCd = rand(1.2, 2.0);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'accumulateur') {
      this.attackCd = rand(1.2, 2.0);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'graveur') {
      this.attackCd = rand(1.2, 2.0);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'balayeur') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'cloison') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'miroir' || this.type === 'loupe') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'peseor' || this.type === 'soupape') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'enrayeur' || this.type === 'suintement') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'boutoir' || this.type === 'ronde') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'mortier' || this.type === 'chantre') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'rodeur' || this.type === 'phare') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'pivot' || this.type === 'entrave') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'echo' || this.type === 'ecueil') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'pisteur' || this.type === 'eventail') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'aureole' || this.type === 'devin') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'projecteur' || this.type === 'vitrail') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'bucher' || this.type === 'dedouble') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'trappe' || this.type === 'tourniquet' || this.type === 'glu') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
    if (this.type === 'verglas' || this.type === 'voute' || this.type === 'crible' || this.type === 'entonnoir' || this.type === 'bride' || this.type === 'chapelle' || this.type === 'etau' || this.type === 'argus' || this.type === 'ciseaux' || this.type === 'girandole' || this.type === 'niche' || this.type === 'basilic' || this.type === 'ressac' || this.type === 'etreinte' || this.type === 'siphon' || this.type === 'tison' || this.type === 'filet' || this.type === 'van' || this.type === 'seve' || this.type === 'etoupe' || this.type === 'secousse' || this.type === 'muet' || this.type === 'lice' || this.type === 'boulet' || this.type === 'meneur' || this.type === 'planton' || this.type === 'charognard' || this.type === 'feinte' || this.type === 'rancune' || this.type === 'dime' || this.type === 'cortege') {
      this.attackCd = rand(1.4, 2.2);
      this.orbitDir = Math.random() < 0.5 ? 1 : -1;
    }
  }

  get headPos(): THREE.Vector3 {
    return new THREE.Vector3(this.pos.x, this.pos.y + this.headY + this.bobY, this.pos.z);
  }

  get headRadius(): number {
    return this.headR;
  }

  get name(): string {
    if (this.type === 'sentinelle' || this.type === 'salle') return this.bossName;
    return this.boss ? this.bossName : CFG[this.type].name;
  }

  /** v1.22 — Mini-boss de salle (Sentinelle) : barre de vie à son nom, récompense à la mort. */
  get mini(): boolean {
    return this.type === 'sentinelle' || this.type === 'salle';
  }

  get healValue(): number {
    return CFG[this.type].heal * (this.elite ? 1.5 : 1);
  }

  get points(): number {
    return CFG[this.type].points * (this.elite ? 2 : 1);
  }

  takeDamage(amount: number, info: HitInfo): void {
    if (!this.alive) return;
    if (this.boss && this.state === 'entrance') return;
    // v1.24 — Métamorphe : courte invulnérabilité pendant la transition de palier.
    if (this.tierInvuln > 0) return;
    // COOP invité : les dégâts partent à l'hôte, qui seul décide des PV et des morts.
    if (this.manager.netForwardHit(this, amount, info)) {
      this.hitFlash = 0.07;
      this.lastSource = info.source;
      this.lastHeadshot = info.headshot;
      return;
    }
    // v1.47 — REPIQUEUR : tout coup (corps à corps, tir, explosion) le décroche ; il tombe 1 s.
    if (this.type === 'repiqueur' && this.alive && this.state !== 'spawn' && this.state !== 'recover') {
      this.state = 'recover';
      this.stateTime = 0;
    }
    // v1.69 — LE TOURNIQUET : tant qu'il tourne autour du joueur (ou sort de terre), son bouclier face au joueur bloque
    // les tirs légers (revolver, fusil à pompe, clous, pièces, scie, feu) ; un coup lourd (rail, roquette, explosion,
    // mêlée, arc, fouet, renvoi, environnement) passe toujours. Bouclier baissé pendant l'armement, la frappe et la récupération.
    if (this.type === 'tourniquet' && (this.state === 'chase' || this.state === 'spawn')) {
      const heavy =
        info.source === 'rail' || info.source === 'rocket' || info.source === 'explosion' || info.source === 'melee' ||
        info.source === 'environment' || info.source === 'reflect' || info.source === 'arc' || info.source === 'whiplash';
      if (!heavy) {
        this.hitFlash = 0.05;
        this.lastSource = info.source;
        this.lastHeadshot = false;
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 6, 0x58c8ff);
        this.manager.audio.play('coinBounce', { volume: 0.35, pitch: 1.5, pan: this.manager.panFor(this.pos) });
        return;
      }
    }
    // v1.67 — LE VITRAIL : la bulle d'un vitrail vivant (autour de lui ou de l'allié qu'il porte) absorbe les tirs légers
    // jusqu'à 30 dégâts ; un coup lourd (rail, roquette, explosion, mêlée, arc, fouet, renvoi, environnement) la perce.
    amount = this.manager.bubbleAbsorb(this, amount, info);
    if (amount <= 0.01) return;
    // v1.85 — LA RANCUNE : tout coup reçu pendant son armement arme son cercle (elle riposte à la fin des 1,0 s).
    if (this.type === 'rancune' && this.state === 'windup') this.v185Hit = true;
    // ŒIL DE LA FAILLE (v1.34) : paupières fermées = aucun dégât. Seule la LENTILLE DE FAILLE brisée
    // dans la salle l'aveugle 6 s (failleBlind > 0) et l'ouvre alors à tous les tirs.
    if (this.type === 'salle' && this.variant === 'faille' && this.failleBlind <= 0) {
      this.hitFlash = 0.05;
      this.lastSource = info.source;
      this.manager.fx.sparks(info.point, info.dir.clone().negate(), 8, 0x7af0e0);
      this.manager.audio.play('coinBounce', { volume: 0.45, pitch: 0.8, pan: this.manager.panFor(this.pos) });
      return;
    }
    // v1.85 — LE NOYAU : coque fermée hors récupération — tous les coups ricochent ; il ne s'ouvre que pendant sa récupération (1,6 s).
    if (this.type === 'salle' && this.variant === 'noyau' && this.state !== 'recover') {
      this.hitFlash = 0.05;
      this.lastSource = info.source;
      this.lastHeadshot = false;
      this.manager.fx.sparks(info.point, info.dir.clone().negate(), 8, 0x9ae8ff);
      this.manager.audio.play('coinBounce', { volume: 0.45, pitch: 0.7, pan: this.manager.panFor(this.pos) });
      return;
    }
    // v1.46 — CONTREPOIDS : le point faible n'est découvert que pendant la récupération entre deux balancements : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'contrepoids' && this.state === 'recover') amount *= 1.5;
    // v1.47 — SOUPIRAIL : entre deux séries de souffles, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'soupirail' && this.state === 'recover') amount *= 1.5;
    // v1.49 — FONDEUR : après le bain de fonte, il s'ouvre 1,6 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'fondeur' && this.state === 'recover') amount *= 1.5;
    // v1.52 — SONNEUR : après le GLAS, il s'ouvre 1,5 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'sonneur' && this.state === 'recover') amount *= 1.5;
    // v1.57 — TAMBOUR : après la frappe, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'tambour' && this.state === 'recover') amount *= 1.5;
    // v1.60 — NOYEUR : après sa série, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'noyeur' && this.state === 'recover') amount *= 1.5;
    // v1.62 — FOURCHEUR : après la frappe, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'fourcheur' && this.state === 'recover') amount *= 1.5;
    // v1.70 — L'ÉQUERRE : après AXE ou DIAGONALE, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'equerre' && this.state === 'recover') amount *= 1.5;
    // v1.72 — LE MOULIN : après sa rotation, il s'ouvre 1,3 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'moulin' && this.state === 'recover') amount *= 1.5;
    // v1.73 — LE BATTANT : après ses deux temps, il s'ouvre 1,3 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'battant' && this.state === 'recover') amount *= 1.5;
    // v1.74 — LE TREUIL : après LA CORDE ou LA MANILLE, il s'ouvre 1,3 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'treuil' && this.state === 'recover') amount *= 1.5;
    // v1.75 — LE LINGOT : après LA COULÉE, il s'ouvre 1,3 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'lingot' && this.state === 'recover') amount *= 1.5;
    // v1.76 — LE RESSORT : après LA POUTRE, il s'ouvre 1,3 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'ressort' && this.state === 'recover') amount *= 1.5;
    // v1.77 — LE RELIQUAIRE : après LA RIPOSTE, il s'ouvre 1,5 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'reliquaire' && this.state === 'recover') amount *= 1.5;
    // v1.78 — LE PISTON : après LA PRESSE ou LE REFOULEMENT, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'piston' && this.state === 'recover') amount *= 1.5;
    // v1.79 — LE PÊNE : après LE CONTRE-VERROU, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'pene' && this.state === 'recover') amount *= 1.5;
    // v1.80 — LE MASSICOT : après LE COULOIR ou LE POINÇON, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'massicot' && this.state === 'recover') amount *= 1.5;
    // v1.81 — LE GOUFFRE : après LES RIVES ou LE FOND, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'gouffre' && this.state === 'recover') amount *= 1.5;
    // v1.82 — LE BALANCIER : après LE BALAYAGE ou LE CONTRE-POIDS, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'balancier' && this.state === 'recover') amount *= 1.5;
    // v1.83 — LE VANTAIL : après LA FERMETURE, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'vantail' && this.state === 'recover') amount *= 1.5;
    // v1.84 — LE LUSTRE : après LE CERCLE D'OR, il s'ouvre 1,4 s : dégâts ×1,5.
    if (this.type === 'salle' && this.variant === 'lustre' && this.state === 'recover') amount *= 1.5;
    // v1.46 — PORTE-SCEAU : le sceau absorbe les tirs légers (revolver, clous, pièces) tant qu'il a des PV ;
    // les coups lourds (explosion, rail, mêlée, environnement, renvoi, arc, fouet) et les tirs à la tête le traversent.
    if (this.sealHp > 0 && !info.headshot) {
      const heavy =
        info.source === 'explosion' || info.source === 'rail' || info.source === 'melee' ||
        info.source === 'environment' || info.source === 'reflect' || info.source === 'arc' ||
        info.source === 'whiplash';
      if (!heavy) {
        const absorbed = Math.min(this.sealHp, amount);
        this.sealHp -= absorbed;
        amount -= absorbed;
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 6, 0x7ad8ff);
        this.hitFlash = 0.05;
        this.lastSource = info.source;
        this.lastHeadshot = false;
        if (this.sealHp <= 0) {
          this.sealHp = 0;
          this.sealOwner = -Math.abs(this.sealOwner);
          this.manager.audio.play('coinBounce', { volume: 0.55, pitch: 1.3, pan: this.manager.panFor(this.pos) });
        } else {
          this.manager.audio.play('coinBounce', { volume: 0.35, pitch: 1.7, pan: this.manager.panFor(this.pos) });
        }
        if (amount <= 0.01) return;
      }
    }
    // Cible d'entraînement : jamais détruite, elle accuse chaque touche (étincelles + son).
    if (this.type === 'target') {
      this.hitFlash = 0.09;
      this.lastSource = info.source;
      this.lastHeadshot = info.headshot;
      this.manager.fx.sparks(info.point, info.dir.clone().negate(), info.headshot ? 10 : 5, 0xffd24a);
      this.manager.audio.play('coinBounce', { volume: 0.4, pitch: info.headshot ? 1.6 : 1.2 });
      return;
    }
    // PAVIOS (v1.26) : le pavois bloque tous les tirs venant de face et de flanc ; trois coups portés
    // dans le dos le brisent (étourdi 2,4 s) et le laissent sans défense. Les dégâts lourds (explosion,
    // railcannon, corps à corps, environnement, renvoi) passent outre le bouclier.
    if (this.type === 'pavios' && this.guard > 0 && !this.stunned) {
      const heavy =
        info.source === 'explosion' ||
        info.source === 'rail' ||
        info.source === 'melee' ||
        info.source === 'environment' ||
        info.source === 'reflect';
      const facing = Math.sin(this.yaw) * info.dir.x + Math.cos(this.yaw) * info.dir.z;
      if (facing < -0.25) {
        // Coup dans le dos : le pavois encaisse un point de garde, le corps prend les dégâts.
        if (this.guardCd <= 0) {
          this.guardCd = 0.15;
          this.guard -= 1;
          this.manager.audio.play('bone', { volume: 0.5, pitch: 1.75, pan: this.manager.panFor(this.pos) });
          this.manager.fx.sparks(info.point, info.dir.clone().negate(), 8, 0x9ad8ff);
          if (this.guard <= 0) {
            this.guard = 0;
            this.stunned = true;
            this.state = 'stunned';
            this.stateTime = 0;
            this.parryWindow = false;
            this.guardCd = 0;
            this.manager.audio.play('parry', { volume: 0.85, pitch: 0.62, pan: this.manager.panFor(this.pos) });
            this.manager.fx.ring(this.pos.clone().setY(this.pos.y + 1.1), 2.4);
          }
        }
      } else if (!heavy) {
        this.hitFlash = 0.05;
        this.lastSource = info.source;
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 9, 0xffd080);
        this.manager.audio.play('bone', { volume: 0.4, pitch: 2.2, pan: this.manager.panFor(this.pos) });
        return;
      }
    }
    // BOUCLIER (v1.29) : le pavois est tenu sur le flanc droit. Les tirs venant de ce côté (droite,
    // trois quarts avant droit) sont bloqués ; le flanc gauche et le dos sont nus. Les dégâts lourds
    // (explosion, railcannon, corps à corps, environnement, renvoi) passent outre.
    if (this.type === 'bouclier' && !this.stunned) {
      const heavy =
        info.source === 'explosion' ||
        info.source === 'rail' ||
        info.source === 'melee' ||
        info.source === 'environment' ||
        info.source === 'reflect';
      const side = Math.cos(this.yaw) * info.dir.x - Math.sin(this.yaw) * info.dir.z;
      if (!heavy && side > 0.05) {
        this.hitFlash = 0.05;
        this.lastSource = info.source;
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 9, 0x9ab0cc);
        this.manager.audio.play('bone', { volume: 0.4, pitch: 1.9, pan: this.manager.panFor(this.pos) });
        return;
      }
    }
    // REMPART (v1.32) : le pavois frontal tient tant qu'il avance ou charge (état windup). Après le tir, il
    // surchauffe et s'ouvre 1,7 s (état recover) : tous les tirs passent, tête comprise. Les dégâts lourds
    // (explosion, railcannon, corps à corps, environnement, renvoi) passent le pavois à tout moment.
    if (this.type === 'rempart' && !this.stunned && this.state !== 'recover') {
      const heavy =
        info.source === 'explosion' ||
        info.source === 'rail' ||
        info.source === 'melee' ||
        info.source === 'environment' ||
        info.source === 'reflect';
      const facing = Math.sin(this.yaw) * info.dir.x + Math.cos(this.yaw) * info.dir.z;
      if (!heavy && facing < -0.2) {
        this.hitFlash = 0.05;
        this.lastSource = info.source;
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 9, 0x8ad8ff);
        this.manager.audio.play('bone', { volume: 0.4, pitch: 2.0, pan: this.manager.panFor(this.pos) });
        return;
      }
    }
    // TENAILLE (v1.43) : la pince sert de bouclier d'un flanc (shieldSide). Elle s'ouvre pendant le
    // télégraphe et la frappe, puis se referme de l'autre côté : le flanc qui était protégé devient nu.
    // Les dégâts lourds (explosion, railcannon, corps à corps, environnement, renvoi) passent outre.
    if (this.type === 'tenaille' && !this.stunned && this.state !== 'windup' && this.state !== 'attack') {
      const heavy =
        info.source === 'explosion' ||
        info.source === 'rail' ||
        info.source === 'melee' ||
        info.source === 'environment' ||
        info.source === 'reflect';
      const side = Math.cos(this.yaw) * info.dir.x - Math.sin(this.yaw) * info.dir.z;
      if (!heavy && side * this.shieldSide > 0.05) {
        this.hitFlash = 0.05;
        this.lastSource = info.source;
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 9, 0x7ae0c8);
        this.manager.audio.play('bone', { volume: 0.4, pitch: 2.05, pan: this.manager.panFor(this.pos) });
        return;
      }
    }
    // v1.54 — LE MIROIR : glace levée (état attack) → les tirs légers venant de face ne le blessent pas,
    // ils repartent vers le joueur en orbe dorée parable (miroirReflect, une par 0,2 s). Les coups lourds
    // (explosion, railcannon, corps à corps, environnement, renvoi, arc, fouet) et le dos passent toujours.
    if (this.type === 'miroir' && this.state === 'attack' && !this.stunned) {
      const heavy =
        info.source === 'explosion' ||
        info.source === 'rail' ||
        info.source === 'melee' ||
        info.source === 'environment' ||
        info.source === 'reflect' ||
        info.source === 'arc' ||
        info.source === 'whiplash';
      const facing = Math.sin(this.yaw) * info.dir.x + Math.cos(this.yaw) * info.dir.z;
      if (!heavy && facing < -0.2) {
        this.hitFlash = 0.05;
        this.lastSource = info.source;
        this.manager.miroirReflect(this, info.point);
        return;
      }
    }
    let dmg = amount;
    if (info.headshot) dmg *= 2;
    // v1.60 — LE CHANTRE : le RENFORT (24 points, 6,0 s) encaisse les dégâts avant les PV ; ce qui reste
    // passe normalement. Un renfort tombé à zéro s'éteint (anneau doré brisé).
    if (this.renfort > 0) {
      const absorbed = Math.min(this.renfort, dmg);
      this.renfort = Math.max(0, this.renfort - absorbed);
      dmg -= absorbed;
      this.hitFlash = 0.05;
      this.lastSource = info.source;
      this.manager.fx.sparks(info.point, info.dir.clone().negate(), 8, 0xffe070);
      this.manager.audio.play('bone', { volume: 0.4, pitch: 2.0, pan: this.manager.panFor(this.pos) });
      if (this.renfort <= 0.01) {
        this.renfort = 0;
        this.renfortT = 0;
        this.manager.fx.ring(this.pos.clone().setY(this.pos.y + 1.0), 2.2);
        this.manager.audio.play('parry', { volume: 0.45, pitch: 0.6, pan: this.manager.panFor(this.pos) });
      }
      if (dmg <= 0.01) return;
    }
    // Faiblesse de la Malicious Face : uniquement sa face.
    if (this.type === 'malicious' && !info.headshot) {
      if (info.source !== 'explosion' && info.source !== 'rail') dmg *= 0.35;
    }
    // Croisé : le bouclier frontal encaisse les projectiles et les éclairs. Les explosions, la
    // railcannon et le corps à corps passent outre ; au 5e tir bloqué, le bouclier se brise et
    // le Croisé est étourdi 2,4 s : c'est la fenêtre pour le frapper de face ou de flanc.
    if (this.type === 'croise' && this.guard > 0 && !this.stunned) {
      const heavy =
        info.source === 'explosion' ||
        info.source === 'rail' ||
        info.source === 'melee' ||
        info.source === 'environment' ||
        info.source === 'reflect';
      const facing = Math.sin(this.yaw) * info.dir.x + Math.cos(this.yaw) * info.dir.z;
      if (!heavy && facing < -0.3) {
        this.hitFlash = 0.05;
        this.lastSource = info.source;
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 9, 0xffb050);
        // Un seul point de garde par impact groupé (chevrotine, nailgun) : le bouclier tient
        // environ une seconde sous un feu nourri au lieu de céder en une seule rafale.
        if (this.guardCd <= 0) {
          this.guardCd = 0.18;
          this.guard -= 1;
          this.manager.audio.play('bone', { volume: 0.5, pitch: 1.9 });
          if (this.guard <= 0) {
            this.guard = 0;
            this.stunned = true;
            this.state = 'stunned';
            this.stateTime = 0;
            this.parryWindow = false;
            this.guardCd = 0;
            this.manager.audio.play('parry', { volume: 0.85, pitch: 0.65 });
            this.manager.fx.ring(this.pos.clone().setY(this.pos.y + 1.1), 2.2);
          }
        }
        return;
      }
    }
    // Tisseur : le voile de soie absorbe les tirs légers ; l'explosif, la railcannon, le corps à
    // corps, l'environnement et les projectiles renvoyés le brisent net.
    if (this.type === 'tisseur' && this.ward > 0) {
      const heavy =
        info.source === 'explosion' ||
        info.source === 'rail' ||
        info.source === 'melee' ||
        info.source === 'environment' ||
        info.source === 'reflect';
      if (heavy) {
        this.ward = 0;
        this.manager.fx.ring(this.pos.clone().setY(this.pos.y + 1.1), 2.8);
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 16, 0x9ad8ff);
        this.manager.audio.play('parry', { volume: 0.65, pitch: 0.58, pan: this.manager.panFor(this.pos) });
      } else {
        this.ward = Math.max(0, this.ward - dmg);
        dmg *= 0.3;
        this.manager.fx.sparks(info.point, info.dir.clone().negate(), 6, 0x9ad8ff);
        this.manager.audio.play('bone', { volume: 0.35, pitch: 2.1 });
        if (this.ward <= 0) {
          this.manager.fx.ring(this.pos.clone().setY(this.pos.y + 1.1), 2.6);
          this.manager.audio.play('parry', { volume: 0.45, pitch: 0.58 });
        }
      }
    }
    // Martyr : le moindre dégât allume la mèche.
    if (this.type === 'martyr' && !this.fused) this.manager.lightMartyrFuse(this);
    // GÉMEAU (v1.27) : les deux moitiés partagent un seul compte de vie — les dégâts portés à l'une
    // retombent sur l'autre, et si l'une tombe, l'autre tombe avec elle.
    if (this.type === 'gemeau' && this.gen === 1 && this.link && this.link.alive && info.linked !== true) {
      this.link.hp = Math.max(0, this.link.hp - dmg);
      this.link.hitFlash = 0.09;
      this.link.lastSource = info.source;
      this.manager.fx.blood(this.link.headPos, info.dir, 5, 5);
      if (this.link.hp <= 0) this.link.die({ ...info, point: this.link.headPos, dir: info.dir, linked: true });
    }
    this.hp -= dmg;
    this.hitFlash = 0.09;
    this.lastSource = info.source;
    this.lastHeadshot = info.headshot;
    if (info.healOnHit) this.manager.healPlayer(info.healOnHit);
    if (info.headshot) {
      this.manager.audio.play('headPop', { volume: 0.55, pan: 0 });
      this.manager.fx.gib(info.point, info.dir, 2, 4);
    }
    this.manager.fx.blood(info.point, info.dir, info.headshot ? 14 : 7, 6);
    if (this.hp <= 0) {
      this.die(info);
      return;
    }
    // v1.68 — LE DÉDOUBLÉ : touché et encore vivant, il arme son unique dédoublement (0,90 s de télégraphe).
    if (this.type === 'dedouble' && this.gen === 0 && !this.splitDone && !this.splitArmed && this.hp > 0) {
      this.splitArmed = true;
      this.splitT = 0;
      this.state = 'windup';
      this.stateTime = 0;
    }
    // ÉPINE (v1.27) : chaque touche au corps à corps déclenche sa couronne de pointes (si elle survit).
    if (this.type === 'epine' && info.source === 'melee' && this.guardCd <= 0) {
      this.guardCd = 0.35;
      this.manager.epineRetaliate(this);
    }
  }

  applyKnockback(dir: THREE.Vector3, force: number): void {
    if (this.boss || this.type === 'target') return;
    const resist = this.type === 'cerberus' ? 0.3 : this.type === 'croise' ? 0.45 : this.type === 'sentinelle' ? 0.08 : 1;
    this.vel.x += dir.x * force * resist;
    this.vel.z += dir.z * force * resist;
    if (this.type !== 'malicious') this.velocityY = Math.max(this.velocityY, force * 0.25 * resist);
  }

  die(info: HitInfo): void {
    if (!this.alive) return;
    this.alive = false;
    this.state = 'dead';
    const ground = this.manager.world.groundAt(this.pos.x, this.pos.y + 0.5, this.pos.z);
    // v1.41 : mort d'ennemi ordinaire plus dense (gerbe et cendre épaissies, éclat plus franc).
    this.manager.fx.blood(this.headPos, info.dir, this.boss ? 34 : 42, 9.5);
    this.manager.fx.gib(this.pos.clone().setY(this.pos.y + 0.9), info.dir, this.boss ? 18 : 8, 8.5);
    // v1.36 : mort plus lisible — onde de choc, éclat et gerbe d'étincelles ; explosion pour les boss et élites.
    {
      const burst = this.pos.clone().setY(this.pos.y + this.height * 0.55);
      this.manager.fx.ring(burst, this.boss ? 5 : this.elite ? 3.2 : 2.6);
      this.manager.fx.flash(burst, this.boss ? 2.3 : this.elite ? 1.5 : 1.1, this.boss ? 0xff6a3a : 0xffc080);
      this.manager.fx.sparks(burst, new THREE.Vector3(0, 1, 0), this.boss ? 26 : this.elite ? 16 : 12, 0xffb060);
      // v1.39 : nuage de poussière et de cendre à la mort, pour marquer le coup (v1.41 : un peu plus dense).
      this.manager.fx.smoke(burst, this.boss ? 8 : this.elite ? 5 : 4, this.boss ? 1.3 : 0.9, 0x3a322c);
      if (this.boss || this.elite) this.manager.fx.explosion(burst, this.boss ? 5 : 3);
      // v1.40 : mort de boss plus spectaculaire — double onde, éclairs croisés, gerbe élargie et cendre dense.
      if (this.boss) {
        this.manager.fx.ring(burst.clone().setY(this.pos.y + 0.15), 7.5);
        this.manager.fx.ring(burst.clone().add(new THREE.Vector3(0, 1.4, 0)), 4.5);
        this.manager.fx.flash(burst, 3.4, 0xffb070);
        this.manager.fx.flash(burst.clone().add(new THREE.Vector3(0, 1.2, 0)), 2.4, 0xff6a3a);
        this.manager.fx.sparks(burst, new THREE.Vector3(0, 1, 0), 54, 0xffd08a);
        this.manager.fx.sparks(burst, new THREE.Vector3(1, 0.3, 0), 24, 0xff8a4a);
        this.manager.fx.explosion(burst.clone().add(new THREE.Vector3(1.6, 0.8, 0.9)), 4);
        this.manager.fx.explosion(burst.clone().add(new THREE.Vector3(-1.5, 0.5, -1.1)), 3.5);
        this.manager.fx.smoke(burst, 14, 1.6, 0x40362e);
      }
    }
    this.manager.fx.bloodPool(new THREE.Vector3(this.pos.x, ground, this.pos.z), this.boss ? 6 : this.elite ? 4.2 : 2.6);
    this.manager.fx.decal(new THREE.Vector3(this.pos.x, ground + 0.01, this.pos.z), new THREE.Vector3(0, 1, 0), 1.6);
    this.manager.audio.play('enemyDie', { volume: this.boss ? 1.4 : 0.7, pitch: this.boss ? 0.6 : rand(0.85, 1.15) });
    if (this.slot >= 0 && !this.boss) {
      this.manager.visualFor(this).addCorpse(this.pos, this.yaw, ground);
    }
    // Sosie (v1.22) : tué au corps, à l'arme légère ou d'un tir sans tête, il se dédouble en deux
    // sosies mineurs (7 PV) ; l'explosion, la railcannon et la tête l'empêchent de se dédoubler.
    if (this.type === 'sosie' && this.gen === 0 && info.source !== 'explosion' && info.source !== 'rail' && !info.headshot) {
      this.manager.queueSplit(this.pos.x, this.pos.y, this.pos.z, this.yaw);
    }
    // BOURRON (v1.44) : le sac éclate en deux BOURRONS MINEURS ; l'explosion, la railcannon et la tête l'empêchent.
    if (this.type === 'bourron' && this.gen === 0 && info.source !== 'explosion' && info.source !== 'rail' && !info.headshot) {
      this.manager.queueBourronSplit(this.pos.x, this.pos.y, this.pos.z, this.yaw);
    }
    // GÉMEAU (v1.27) : la bête entière se fend en deux moitiés liées ; une moitié qui tombe entraîne l'autre.
    if (this.type === 'gemeau') {
      if (this.gen === 0) {
        this.manager.queueGemeauSplit(this.pos.x, this.pos.y, this.pos.z, this.yaw);
      } else if (this.link && this.link.alive && info.linked !== true) {
        this.link.hp = 0;
        this.link.die({ ...info, point: this.link.headPos, dir: info.dir, linked: true });
      }
    }
    this.manager.onEnemyKilled(this, info);
    // Martyr : s'il meurt avant la fin de la mèche, il explose quand même (et entraîne les autres).
    if (this.type === 'martyr' && !this.exploded) {
      this.exploded = true;
      this.manager.martyrBoom(this);
    }
  }
}

interface Projectile {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  radius: number;
  damage: number;
  parryable: boolean;
  reflected: boolean;
  kind: 'orb' | 'sword' | 'rocket';
  delay: number;
  homing: number;
  scale: number;
  /** RICOCHEUR (v1.26) : rebonds restants sur les murs et le décor. */
  bounces: number;
  /** LE PERFORATEUR (v1.51) : traverse murs, piliers et couverts sans s'arrêter (non parable). */
  pierce: boolean;
  /** LE BOULET (v1.83) : roule au ras du sol (y = sol + 0,35 m à chaque image) ; un saut passe au-dessus. */
  roll?: boolean;
}

export interface EnemyRayHit {
  enemy: Enemy;
  point: THREE.Vector3;
  dist: number;
  headshot: boolean;
}

export interface ParryResult {
  kind: 'melee' | 'projectile';
  enemy: Enemy | null;
}

export interface EnemyHooks {
  onKill: (enemy: Enemy, info: HitInfo) => void;
  onBossPhase: (phase: number) => void;
  onBossDead: () => void;
  /** Le boss passe en « dernier souffle » sous 20 % de PV. */
  onBossEnrage?: () => void;
  /** Le boss déclenche son motif spécial de phase 2. */
  onBossSpecial?: (name: string) => void;
  onPlayerKilled: () => void;
  /** Un ennemi normal est apparu pour la première fois (fiche d'espèce). */
  onSeen?: (type: EnemyModelType) => void;
}

export class EnemyManager {
  readonly list: Enemy[] = [];
  readonly world: World;
  readonly fx: Fx;
  readonly audio: AudioEngine;
  readonly scene: THREE.Scene;
  readonly visuals: Record<EnemyModelType, TypeVisuals>;
  /** v1.78 — LE PISTON : pool de rendu à part, avec son propre modèle voxel (vérin de cuivre). */
  private pistonVis: TypeVisuals;
  /** v1.79 — LE PÊNE : pool de rendu à part, avec son propre modèle voxel (serrure de cuivre). */
  private peneVis: TypeVisuals;
  /** v1.80 — LE MASSICOT : pool de rendu à part, avec son propre modèle voxel (massicot de fonte et de cuivre). */
  private massicotVis: TypeVisuals;
  /** v1.81 — LE GOUFFRE : pool de rendu à part, avec son propre modèle voxel (gouffre de pierre et de nuit). */
  private gouffreVis: TypeVisuals;
  /** v1.82 — LE BALANCIER : pool de rendu à part, avec son propre modèle voxel (balancier de cuivre et d'acier). */
  private balancierVis: TypeVisuals;
  /** v1.83 — LE VANTAIL : pool de rendu à part, avec son propre modèle voxel (porte de cuivre vivante). */
  private vantailVis: TypeVisuals;
  /** v1.84 — LE LUSTRE : pool de rendu à part, avec son propre modèle voxel (chandelier-couronne d'or). */
  private lustreVis: TypeVisuals;
  /** v1.85 — LE NOYAU : son propre pool de rendu (modèle NOYAU_BOSS), comme LUSTRE_BOSS. */
  private noyauVis: TypeVisuals;
  private player: Player;
  private hooks: EnemyHooks;
  private nextId = 1;
  private projectiles: Projectile[] = [];
  private projMesh: THREE.InstancedMesh;
  private projColors: THREE.Color[] = [];
  private bossMesh: THREE.Group | null = null;
  private customRig: BossRig | null = null;
  private bossParts: {
    body: THREE.Group;
    head: THREE.Group;
    armR: THREE.Group;
    armL: THREE.Group;
    swordPivot: THREE.Group;
    wingsL: THREE.Group[];
    wingsR: THREE.Group[];
    halo: THREE.Group;
    haloMat: THREE.MeshBasicMaterial;
    eyeMat: THREE.MeshBasicMaterial;
    bladeMat: THREE.MeshBasicMaterial;
    coreMat: THREE.MeshBasicMaterial;
    handMat: THREE.MeshBasicMaterial;
    aura: THREE.PointLight;
    cape: THREE.Mesh;
  } | null = null;
  private bossDeathT = -1;
  private bossSparkTimer = 0;
  private rainTimer = 0;
  private teleportTimer = 2;
  private growlTimer = 2;
  private laser: { active: boolean; x: number; z: number; timer: number; fired: boolean; mesh: THREE.Mesh } | null =
    null;
  private tmp = new THREE.Vector3();
  private tmp2 = new THREE.Vector3();
  private playerHeight = 1.78;
  /** Nouveau Jeu + actif : PV, dégâts et vitesse renforcés. */
  private ngPlus = false;
  /** Palier du Boss Rush (1 = hors Rush) : dégâts, vitesse et cadence des boss par palier. */
  private rushTier = 1;
  /** Bonus de vitesse du défi du jour (1 = aucun). */
  private rushSpeedBoost = 1;
  /** Mutateurs de difficulté : vitesse des ennemis, cadence des boss et seuil d'enrage. */
  private mutSpeed = 1;
  private mutBossRate = 1;
  private mutEnrageAt = 0.2;
  /** COOP : mode invité (affichage des ennemis de l'hôte), envoi des tirs, multiplicateur de PV à deux. */
  /** v1.47 — LE TISSERAND : ralentissement restant du joueur (moitié de vitesse) après un fil traversé. */
  private wireSlowT = 0;
  /** v1.58 — L'ENRAYEUR : ralentissement restant du joueur (×0,45) après avoir été enrayé (3,0 s). */
  private gripSlowT = 0;
  /** v1.48 — LA COULÉE : délai avant la prochaine brûlure de la traînée (0,6 s). */
  private trailTick = 0;
  /** v1.51 — LE RÉPÉTEUR : mémoire de la position du joueur ([t, x, z] toutes les 0,04 s, 2,4 s au plus) et horloge de cette mémoire. */
  private playerHist: number[] = [];
  private histT = 0;
  private netGuest = false;
  private netSink: ((enemy: Enemy, amount: number, info: HitInfo) => void) | null = null;
  /** v1.34 — ŒIL DE LA FAILLE : l'aveuglement vient de finir, la LENTILLE DE FAILLE doit se reformer. */
  private failleRestorePending = false;
  /** v1.34 — ŒIL DE LA FAILLE : anneaux de télégraphe au sol de l'hôte (bande + balayage). */
  private failleRings: THREE.Mesh[] = [];
  private failleRingGeo: THREE.RingGeometry | null = null;
  private failleRig: {
    group: THREE.Group;
    ringA: THREE.Mesh;
    ringB: THREE.Mesh;
    pupil: THREE.Mesh;
    lidTop: THREE.Mesh;
    lidBot: THREE.Mesh;
    glow: THREE.Mesh;
    pupilMat: THREE.MeshBasicMaterial;
    ringMat: THREE.MeshBasicMaterial;
    lidMat: THREE.MeshBasicMaterial;
    glowMat: THREE.MeshBasicMaterial;
  } | null = null;
  private coopHpMul = 1;
  /** COOP hôte : coéquipier vulnérable (projectiles, laser, contact). */
  private partner: { alive: () => boolean; pos: THREE.Vector3; onDamage: (amount: number, fromPos: THREE.Vector3) => void; shots?: () => number } | null = null;
  private partnerContactCd = 0;
  /** Mines du Mineur (v1.21) : posées au sol, s'arment puis explosent au contact (joueur, coéquipier, ennemis). */
  private mines: { active: boolean; x: number; y: number; z: number; arm: number; ttl: number; mesh: THREE.Mesh }[] = [];
  /** v1.53 — LA CLOISON : cloisons de cuivre dressées (boîte solide du monde + mesh, 6 s, 8 emplacements au plus). */
  private cloisons: {
    active: boolean;
    ownerId: number;
    x: number;
    y: number;
    z: number;
    sx: number;
    sz: number;
    ttl: number;
    box: ReturnType<World['addBox']> | null;
    mesh: THREE.Mesh | null;
  }[] = [];
  private cloisonGeo: THREE.BoxGeometry | null = null;
  private cloisonMat: THREE.MeshLambertMaterial | null = null;
  /** JETEUR (v1.31) : orbes en cloche (vol balistique, puis explosion de zone au point verrouillé). */
  private lobs: {
    active: boolean;
    pos: THREE.Vector3;
    vel: THREE.Vector3;
    t: number;
    flight: number;
    radius: number;
    damage: number;
    tx: number;
    tz: number;
    mesh: THREE.Mesh;
  }[] = [];
  private lobGeo: THREE.SphereGeometry | null = null;
  /** v1.32 — COOP invité : orbes en cloche de l'hôte (position, altitude, cible au sol) pour l'affichage. */
  private remoteLobTargets: { x: number; y: number; z: number; tx: number; tz: number; r: number; active: boolean }[] = [];
  private guestLobRings: THREE.Mesh[] = [];
  private mineGeo: THREE.SphereGeometry | null = null;
  private mineMatOff: THREE.MeshLambertMaterial | null = null;
  private mineMatOn: THREE.MeshBasicMaterial | null = null;
  /** Anneaux de choc en expansion (Sentinelle, Carillon, v1.22) : onde circulaire au sol. */
  private waves: {
    active: boolean;
    x: number;
    y: number;
    z: number;
    r: number;
    maxR: number;
    speed: number;
    damage: number;
    hit: boolean;
    hitMate: boolean;
    mesh: THREE.Mesh;
  }[] = [];
  private waveGeo: THREE.RingGeometry | null = null;
  /** v1.24 — Sentinelle zone : champs de force temporaires (2 actifs au plus, 4 s chacun). */
  private zoneFields: {
    active: boolean;
    ownerId: number;
    x: number;
    z: number;
    r: number;
    t: number;
    dur: number;
    hitP: number;
    hitM: number;
    /** v1.29 — dégâts et couleur propres au champ (Sentinelle zone : 6 / 0x8affd0 ; piège Souricière : 10 / 0xffb040). */
    dmg: number;
    color: number;
    mesh: THREE.Mesh | null;
  }[] = [];
  private zoneGeo: THREE.RingGeometry | null = null;
  /** File d'attente de dédoublement (Sosie, v1.22), traitée après la boucle d'IA. */
  private splitQueue: { x: number; y: number; z: number; yaw: number }[] = [];
  private bourronQueue: { x: number; y: number; z: number; yaw: number }[] = [];
  /** v1.68 — LE DÉDOUBLÉ : copies en attente (traitées après la boucle d'IA). */
  private dedoubleQueue: { x: number; y: number; z: number; yaw: number }[] = [];
  /** v1.27 — GÉMEAU : séparations en deux moitiés liées en attente. */
  private gemeauQueue: { x: number; y: number; z: number; yaw: number }[] = [];
  private remoteTargets = new Map<number, { pos: THREE.Vector3; yaw: number }>();
  private remoteProjTargets: { x: number; y: number; z: number; active: boolean }[] = [];

  constructor(scene: THREE.Scene, world: World, fx: Fx, audio: AudioEngine, player: Player, hooks: EnemyHooks) {
    this.scene = scene;
    this.world = world;
    this.fx = fx;
    this.audio = audio;
    this.player = player;
    this.hooks = hooks;
    const types = Object.keys(ENEMY_MODELS) as EnemyModelType[];
    this.visuals = {} as Record<EnemyModelType, TypeVisuals>;
    for (const type of types) {
      const v = new TypeVisuals(type);
      this.visuals[type] = v;
      scene.add(v.body, v.glow, v.corpses, v.shadows);
    }
    // v1.78 — LE PISTON (gardien) : modèle voxel dédié (vérin de cuivre), pool à part ; les autres gardiens gardent SALLE.
    this.pistonVis = new TypeVisuals('salle', PISTON_BOSS);
    scene.add(this.pistonVis.body, this.pistonVis.glow, this.pistonVis.corpses, this.pistonVis.shadows);
    // v1.79 — LE PÊNE (gardien) : modèle voxel dédié (serrure de cuivre), pool à part ; les autres gardiens gardent SALLE.
    this.peneVis = new TypeVisuals('salle', PENE_BOSS);
    scene.add(this.peneVis.body, this.peneVis.glow, this.peneVis.corpses, this.peneVis.shadows);
    // v1.80 — LE MASSICOT (gardien) : modèle voxel dédié (massicot de fonte et de cuivre), pool à part ; les autres gardiens gardent SALLE.
    this.massicotVis = new TypeVisuals('salle', MASSICOT_BOSS);
    scene.add(this.massicotVis.body, this.massicotVis.glow, this.massicotVis.corpses, this.massicotVis.shadows);
    // v1.81 — LE GOUFFRE (gardien) : modèle voxel dédié (gouffre de pierre et de nuit), pool à part ; les autres gardiens gardent SALLE.
    this.gouffreVis = new TypeVisuals('salle', GOUFFRE_BOSS);
    scene.add(this.gouffreVis.body, this.gouffreVis.glow, this.gouffreVis.corpses, this.gouffreVis.shadows);
    // v1.82 — LE BALANCIER (gardien) : modèle voxel dédié (balancier de cuivre et d'acier), pool à part ; les autres gardiens gardent SALLE.
    this.balancierVis = new TypeVisuals('salle', BALANCIER_BOSS);
    scene.add(this.balancierVis.body, this.balancierVis.glow, this.balancierVis.corpses, this.balancierVis.shadows);
    // v1.83 — LE VANTAIL (gardien) : modèle voxel dédié (porte de cuivre vivante), pool à part ; les autres gardiens gardent SALLE.
    this.vantailVis = new TypeVisuals('salle', VANTAIL_BOSS);
    scene.add(this.vantailVis.body, this.vantailVis.glow, this.vantailVis.corpses, this.vantailVis.shadows);
    // v1.84 — LE LUSTRE (gardien) : modèle voxel dédié (chandelier-couronne d'or), pool à part ; les autres gardiens gardent SALLE.
    this.lustreVis = new TypeVisuals('salle', LUSTRE_BOSS);
    scene.add(this.lustreVis.body, this.lustreVis.glow, this.lustreVis.corpses, this.lustreVis.shadows);
    this.noyauVis = new TypeVisuals('salle', NOYAU_BOSS);
    scene.add(this.noyauVis.body, this.noyauVis.glow, this.noyauVis.corpses, this.noyauVis.shadows);

    // Projectiles ennemis (orbes et lames).
    const geo = new THREE.IcosahedronGeometry(0.28, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
    this.projMesh = new THREE.InstancedMesh(geo, mat, PROJECTILE_POOL);
    this.projMesh.frustumCulled = false;
    this.projMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < PROJECTILE_POOL; i++) {
      this.projectiles.push({
        active: false,
        pos: new THREE.Vector3(0, -999, 0),
        vel: new THREE.Vector3(),
        life: 0,
        radius: 0.25,
        damage: 8,
        pierce: false,
        parryable: true,
        reflected: false,
        kind: 'orb',
        delay: 0,
        homing: 0,
        bounces: 0,
        scale: 1,
      });
      this.projColors.push(new THREE.Color(0xff5a3a));
      this.projMesh.setColorAt(i, this.projColors[i]!);
      this.projMesh.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    }
    scene.add(this.projMesh);
  }

  setPlayer(player: Player): void {
    this.player = player;
  }

  // Active ou coupe le Nouveau Jeu + (les ennemis déjà apparus gardent leurs PV actuels).
  setNgPlus(on: boolean): void {
    this.ngPlus = on;
  }

  // Palier de difficulté du Boss Rush (et bonus de vitesse du défi du jour, ex. ×1,15).
  setRushTier(tier: number, mods?: { speed?: number }): void {
    this.rushTier = Math.max(1, Math.floor(tier));
    this.rushSpeedBoost = mods?.speed && mods.speed > 0 ? mods.speed : 1;
  }

  // Mutateurs de difficulté du run (null = aucun) : ennemis plus rapides, boss plus prompts, enrage plus précoce.
  setMutators(mods: { speed?: number; bossRate?: number; enrageAt?: number } | null): void {
    this.mutSpeed = mods?.speed && mods.speed > 0 ? mods.speed : 1;
    this.mutBossRate = mods?.bossRate && mods.bossRate > 0 ? mods.bossRate : 1;
    this.mutEnrageAt = mods?.enrageAt && mods.enrageAt > 0 && mods.enrageAt < 1 ? mods.enrageAt : 0.2;
  }

  private rushMul(): { dmg: number; speed: number; rate: number } {
    return rushTierMul(this.rushTier);
  }

  private dmgMul(): number {
    return (this.ngPlus ? NG_PLUS.damage : 1) * this.rushMul().dmg;
  }

  private speedMul(): number {
    return (this.ngPlus ? NG_PLUS.speed : 1) * this.rushMul().speed * this.rushSpeedBoost * this.mutSpeed;
  }

  private bossRate(): number {
    return (this.ngPlus ? NG_PLUS.bossRate : 1) * this.rushMul().rate * this.mutBossRate;
  }

  // Nombre de couronnes d'un anneau de motif spécial : 2 en Nouveau Jeu + (ou palier 5+ du Boss Rush).
  private ringCrowns(): number {
    return Math.min(2, 1 + (this.ngPlus ? 1 : 0) + (this.rushTier >= 5 ? 1 : 0));
  }

  // Efface les projectiles ennemis en vol sans toucher aux ennemis (fin d'un boss du Boss Rush).
  clearProjectiles(): void {
    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i]!;
      p.active = false;
      p.pos.set(0, -999, 0);
      this.projMesh.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0));
    }
    for (const tgt of this.remoteProjTargets) tgt.active = false;
    this.projMesh.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------ COOP
  /** COOP hôte : les ennemis et boss ont ×mul PV (1,5 à deux). */
  setCoopHostMode(hpMul: number): void {
    this.netGuest = false;
    this.netSink = null;
    this.coopHpMul = hpMul;
  }

  /** COOP invité : les ennemis affichés viennent des snapshots ; les tirs partent à l'hôte. */
  setCoopGuestMode(sink: (enemy: Enemy, amount: number, info: HitInfo) => void): void {
    this.netGuest = true;
    this.netSink = sink;
    this.coopHpMul = 1;
    this.partner = null;
  }

  /** Retour au solo : coupe tous les crochets COOP. */
  setCoopSoloMode(): void {
    this.netGuest = false;
    this.netSink = null;
    this.coopHpMul = 1;
    this.partner = null;
    this.remoteTargets.clear();
    this.remoteProjTargets.length = 0;
    this.clearGuestRings();
    this.clearZoneFields();
    this.clearLobs();
  }

  /** v1.34 — ŒIL DE LA FAILLE : la LENTILLE DE FAILLE brisée l'aveugle 6 s (paupières closes, dégâts ouverts). */
  blindFailleBoss(): boolean {
    const e = this.list.find((k) => k.alive && k.type === 'salle' && k.variant === 'faille');
    if (!e) return false;
    e.failleBlind = 6.0;
    e.state = 'recover';
    e.stateTime = 0;
    e.hitFlash = 0.08;
    const eye = e.pos.clone().setY(e.pos.y + 3.6);
    this.fx.ring(eye, 4.0);
    this.fx.sparks(eye, new THREE.Vector3(0, -1, 0), 22, 0x45f0d0);
    this.audio.play('parry', { volume: 0.8, pitch: 0.6, pan: this.panFor(e.pos) });
    this.audio.play('bossRoar', { volume: 0.5, pitch: 1.5 });
    return true;
  }

  /** v1.34 — À appeler à chaque image : vrai une fois quand l'aveuglement de l'ŒIL DE LA FAILLE se termine. */
  consumeFailleLensRestore(): boolean {
    const p = this.failleRestorePending;
    this.failleRestorePending = false;
    return p;
  }

  netForwardHit(enemy: Enemy, amount: number, info: HitInfo): boolean {
    if (!this.netGuest) return false;
    this.netSink?.(enemy, amount, info);
    return true;
  }

  setPartner(partner: { alive: () => boolean; pos: THREE.Vector3; onDamage: (amount: number, fromPos: THREE.Vector3) => void; shots?: () => number } | null): void {
    this.partner = partner;
    this.partnerContactCd = 0;
  }

  private partnerContact(enemy: Enemy): void {
    const p = this.partner;
    if (!p || !p.alive() || this.partnerContactCd > 0) return;
    if (!enemy.alive || enemy.boss || enemy.type === 'target') return;
    if (enemy.state === 'spawn' || enemy.state === 'entrance' || enemy.state === 'stunned' || enemy.state === 'dead') return;
    const dx = p.pos.x - enemy.pos.x;
    const dz = p.pos.z - enemy.pos.z;
    if (Math.hypot(dx, dz) > enemy.radius + 0.85) return;
    if (Math.abs(p.pos.y - enemy.pos.y) > 1.8) return;
    this.partnerContactCd = 0.8;
    p.onDamage(8 * this.dmgMul(), enemy.pos.clone());
  }

  private partnerLaserHit(x: number, z: number): void {
    const p = this.partner;
    if (!p || !p.alive()) return;
    if (Math.hypot(p.pos.x - x, p.pos.z - z) < 1.6) {
      p.onDamage(26 * this.dmgMul(), new THREE.Vector3(x, p.pos.y, z));
    }
  }

  /** COOP hôte : ennemis vivants (et boss mort tant que la cinématique tourne) pour l'invité. */
  netSnapshotEnemies(): Record<string, unknown>[] {
    const r2 = (n: number): number => Math.round(n * 100) / 100;
    const out: Record<string, unknown>[] = [];
    // v1.23 — COOP : les ondes de choc actives (Sentinelle, Carillon) sont rattachées à la sentinelle ou
    // au carillon vivant le plus proche, pour que l'invité les dessine au sol comme l'hôte.
    const waveRings = new Map<number, number[][]>();
    if (!this.netGuest) {
      const owners = this.list.filter((e) => e.alive && (e.type === 'sentinelle' || e.type === 'carillon' || e.type === 'clairon'));
      for (const w of this.waves) {
        if (!w.active || owners.length === 0) continue;
        let best = owners[0]!;
        let bestD = Infinity;
        for (const o of owners) {
          const d = (o.pos.x - w.x) * (o.pos.x - w.x) + (o.pos.z - w.z) * (o.pos.z - w.z);
          if (d < bestD) {
            bestD = d;
            best = o;
          }
        }
        const col = (w.mesh.material as THREE.MeshBasicMaterial).color.getHex();
        let arr = waveRings.get(best.id);
        if (!arr) {
          arr = [];
          waveRings.set(best.id, arr);
        }
        if (arr.length < 3) arr.push([r2(w.x), r2(w.y + 0.12), r2(w.z), r2(w.r), col]);
      }
    }
    for (const e of this.list) {
      if (!e.alive && !e.boss) continue;
      const o: Record<string, unknown> = {
        i: e.id,
        t: e.type,
        x: r2(e.pos.x),
        y: r2(e.pos.y),
        z: r2(e.pos.z),
        w: r2(e.yaw),
        h: Math.max(0, Math.round(e.hp)),
        m: Math.round(e.maxHp),
        s: e.state,
        f: (e.stunned ? 1 : 0) | (e.parryWindow ? 2 : 0) | (e.fused ? 4 : 0),
      };
      if (e.elite) o.e = 1;
      // v1.23 — Sentinelle tireuse : la variante est recopiée pour le nom et la teinte côté invité (1 = tireuse, 2 = zone).
      if (e.type === 'sentinelle' && e.variant === 'tireuse') o.v = 1;
      else if (e.type === 'sentinelle' && e.variant === 'zone') o.v = 2;
      // v1.26 — Boss de salle : variante (1 briseur, 2 œil, 3 forge, 4 lien ; v1.27 : 5 verrou, 6 veilleur) et nom pour l'invité.
      if (e.type === 'salle') {
        o.v = roomBossVariantCode(e.variant as RoomBossVariant);
        o.n = e.bossName;
        // v1.34 — ŒIL DE LA FAILLE : paupières et aveuglement pour l'invité (les télégraphes passent par tg).
        if (e.variant === 'faille') {
          o.fo = r2(e.failleOpen);
          o.fb = r2(e.failleBlind);
        }
      }
      // v1.67 — LE VITRAIL : bulle de protection (points d'absorption restants et porteur protégé) pour l'invité.
      if (e.type === 'vitrail' && e.bubbleHp > 0) {
        o.bh = Math.round(e.bubbleHp);
        o.ba = e.bubbleAim;
      }
      // v1.68 — LE RODEUR : état visible/invisible (hidden) transmis à l'invité, qui le voit comme l'hôte.
      if (e.type === 'rodeur') o.hd = e.hidden ? 1 : 0;
      // v1.71 — LA GLU et LE SOUPIRAIL : les flaques (position, rayon, minuterie) sont copiées pour que l'invité
      // ralentisse aussi dans la colle et le givre (zoneFieldSlow local de l'invité).
      if ((e.type === 'glu' || (e.type === 'salle' && e.variant === 'soupirail')) && e.puddles.length > 0) {
        o.pu = e.puddles.map((n) => r2(n));
      }
      // v1.72 — LE VERGLAS : le gel du dash de l'invité (secondes restantes) passe par le champ gi tant qu'il en reste.
      if (e.type === 'verglas' && e.gIceT > 0) o.gi = r2(e.gIceT);
      // v1.81 — L'ÉTOUPE : l'enrayement de l'invité (secondes restantes) passe par le champ gj tant qu'il en reste.
      if (e.type === 'etoupe' && e.gJamT > 0) o.gj = r2(e.gJamT);
      // v1.75 — L'ÉTAU et L'ARGUS : la zone (rayon fixe) passe par le champ gi pendant l'armement et la frappe
      // (L'ÉTAU : x1, z1, x2, z2, rayon ; L'ARGUS : x, z, rayon) ; les télégraphes restent dans tg.
      if (e.type === 'etau' && (e.state === 'windup' || e.state === 'attack')) {
        const pair = this.etauPair(e);
        o.gi = [r2(pair[0]), r2(pair[1]), r2(pair[2]), r2(pair[3]), ETAU_R];
      }
      if (e.type === 'argus' && (e.state === 'windup' || e.state === 'attack')) o.gi = [r2(e.lockX), r2(e.lockZ), ARGUS_R];
      // v1.27 — GÉMEAU : une moitié séparée (gen 1) est signalée pour le rendu réduit côté invité.
      if (e.type === 'gemeau' && e.gen === 1) o.g = 1;
      // v1.44 — BOURRON : les deux petits (gen 1) sont signalés pour le rendu réduit côté invité.
      if (e.type === 'bourron' && e.gen === 1) o.g = 1;
      // v1.23 — COOP : anneaux de télégraphe et ondes au sol en cours (0 à 18 par ennemi).
      const tg = this.groundRings(e);
      const wr = waveRings.get(e.id);
      if (wr) tg.push(...wr);
      if (tg.length > 0) o.tg = tg;
      // COOP invité : la Bobine en train de tenir son arc indique la cible de l'arc (joueur de l'hôte).
      if (e.type === 'bobine' && e.state === 'attack') {
        o.arc = [r2(this.player.pos.x), r2(this.player.pos.y + 1.1), r2(this.player.pos.z)];
      }
      if (e.boss) {
        o.k = e.bossKind;
        o.n = e.bossName;
        o.p = e.phase;
        o.b = r2(e.bobY);
        o.d = e.alive ? 1 : 0;
        if (e.enraged) o.g = 1;
      }
      out.push(o);
    }
    return out;
  }

  /** COOP hôte : projectiles ennemis en vol (x, y, z, échelle, sorte) pour l'invité. */
  netSnapshotProjectiles(): number[] {
    const out: number[] = [];
    for (const p of this.projectiles) {
      if (!p.active) continue;
      out.push(
        Math.round(p.pos.x * 100) / 100,
        Math.round(p.pos.y * 100) / 100,
        Math.round(p.pos.z * 100) / 100,
        p.scale,
        p.kind === 'sword' ? 1 : p.kind === 'rocket' ? 2 : 0,
      );
    }
    return out;
  }

  /** COOP hôte : mines actives du Mineur (x, y, z, état armée 0/1) pour l'invité. */
  netSnapshotMines(): number[] {
    const out: number[] = [];
    for (const mine of this.mines) {
      if (!mine.active) continue;
      out.push(Math.round(mine.x * 100) / 100, Math.round(mine.y * 100) / 100, Math.round(mine.z * 100) / 100, mine.arm > 0 ? 0 : 1);
    }
    return out;
  }

  /** COOP invité : mines du Mineur vues par l'hôte — affichage seul, aucun dégât ni déclenchement local. */
  netApplyMines(flat: number[]): void {
    if (!this.netGuest) return;
    const n = Math.floor(flat.length / 4);
    this.ensureMinePool(n);
    for (let i = 0; i < this.mines.length; i++) {
      const mine = this.mines[i]!;
      if (i >= n) {
        mine.active = false;
        mine.mesh.visible = false;
        continue;
      }
      const x = flat[i * 4]!;
      const y = flat[i * 4 + 1]!;
      const z = flat[i * 4 + 2]!;
      const armed = flat[i * 4 + 3] === 1;
      mine.active = true;
      mine.x = x;
      mine.y = y;
      mine.z = z;
      mine.arm = armed ? 0 : 0.5;
      mine.ttl = 18;
      mine.mesh.position.set(x, y + 0.24, z);
      mine.mesh.material = armed ? this.mineMatOn! : this.mineMatOff!;
      mine.mesh.scale.setScalar(armed ? 1 + Math.sin(performance.now() * 0.011 + x) * 0.08 : 0.85);
      mine.mesh.visible = true;
    }
  }

  // (Les cloisons de LA CLOISON sont juste au-dessus, avec les mines.)

  /** COOP invité : crée un ennemi d'affichage à partir du snapshot de l'hôte. */
  private netCreateEnemy(s: {
    i: number;
    t: EnemyType;
    x: number;
    y: number;
    z: number;
    w: number;
    h: number;
    m: number;
    s: Enemy['state'];
    e?: number;
    k?: BossKind;
    n?: string;
    p?: number;
    g?: number;
    b?: number;
    v?: number;
  }): Enemy {
    const opts: BossSpawnOpts = {};
    if (s.t === 'boss') {
      opts.bossKind = s.k ?? 'boss';
      opts.name = s.n;
      opts.hp = s.m;
    }
    if (s.t === 'salle' && s.v) {
      opts.variant = roomBossVariantFromCode(s.v);
      opts.name = s.n;
    }
    const enemy = new Enemy(s.i, s.t, new THREE.Vector3(s.x, s.y, s.z), this, opts);
    if (s.t === 'gemeau' && s.g === 1) enemy.gen = 1;
    if (s.t === 'bourron' && s.g === 1) {
      enemy.gen = 1;
      enemy.radius = CFG.bourron.radius * 0.62;
      enemy.height = CFG.bourron.height * 0.62;
    }
    enemy.hp = s.h;
    enemy.maxHp = s.m;
    enemy.yaw = s.w;
    enemy.state = s.s;
    enemy.stateTime = 0;
    if (s.e) enemy.elite = true;
    if (s.t === 'boss') {
      this.disposeBoss();
      if (enemy.bossKind === 'boss') {
        this.bossMesh = this.buildBossMesh();
        this.scene.add(this.bossMesh);
      } else {
        this.customRig = buildBossRig(enemy.bossKind);
        this.scene.add(this.customRig.group);
      }
      this.bossDeathT = -1;
      enemy.phase = s.p ?? 1;
      enemy.enraged = Boolean(s.g);
      enemy.bobY = s.b ?? 0;
    } else {
      enemy.slot = this.visualFor(enemy).acquire(enemy);
    }
    this.list.push(enemy);
    this.remoteTargets.set(enemy.id, { pos: new THREE.Vector3(s.x, s.y, s.z), yaw: s.w });
    return enemy;
  }

  /** COOP invité : applique la liste d'ennemis de l'hôte (création, cibles d'interpolation, retraits). */
  netApplyEnemies(list: Record<string, unknown>[]): void {
    if (!this.netGuest) return;
    type Snap = {
      i: number;
      t: EnemyType;
      x: number;
      y: number;
      z: number;
      w: number;
      h: number;
      m: number;
      s: Enemy['state'];
      e?: number;
      k?: BossKind;
      n?: string;
      p?: number;
      g?: number;
      b?: number;
      f?: number;
      gj?: number;
      d?: number;
      arc?: number[];
      v?: number;
      fo?: number;
      fb?: number;
      bh?: number;
      ba?: number;
      hd?: number;
      tg?: number[][];
      pu?: number[];
      gi?: number | number[];
    };
    const seen = new Set<number>();
    for (const raw of list) {
      const s = raw as unknown as Snap;
      seen.add(s.i);
      let e = this.list.find((x) => x.id === s.i);
      if (!e) e = this.netCreateEnemy(s);
      const tgt = this.remoteTargets.get(e.id);
      if (tgt) {
        tgt.pos.set(s.x, s.y, s.z);
        tgt.yaw = s.w;
      }
      e.hp = s.h;
      e.maxHp = s.m;
      if (e.state !== s.s) {
        if (e.state === 'entrance') e.stateTime = 0;
        e.state = s.s;
      }
      const f = s.f ?? 0;
      e.stunned = (f & 1) !== 0;
      e.parryWindow = (f & 2) !== 0;
      e.fused = (f & 4) !== 0;
      // Bobine : l'hôte envoie la cible de l'arc tant qu'il est accroché ; l'invité le dessine.
      if (s.arc && s.arc.length === 3) {
        if (!e.arcTarget) e.arcTarget = new THREE.Vector3();
        e.arcTarget.set(s.arc[0]!, s.arc[1]!, s.arc[2]!);
      } else if (e.arcTarget) {
        e.arcTarget = null;
      }
      // v1.23 — Sentinelle tireuse → nom et teinte cuivre côté invité.
      if (e.type === 'sentinelle' && s.v === 1 && e.variant !== 'tireuse') {
        e.variant = 'tireuse';
        e.bossName = SENTINELLE_TIREUSE_NAME;
      }
      // v1.24 — Sentinelle zone → nom et teinte vert-de-gris côté invité.
      if (e.type === 'sentinelle' && s.v === 2 && e.variant !== 'zone') {
        e.variant = 'zone';
        e.bossName = SENTINELLE_ZONE_NAME;
      }
      // v1.26 — Boss de salle : variante et nom côté invité (v1.27 : 5 verrou, 6 veilleur).
      if (e.type === 'salle' && s.v) {
        const v: RoomBossVariant = roomBossVariantFromCode(s.v);
        if (e.variant !== v) e.variant = v;
        e.bossName = s.n ?? ROOM_BOSS_NAMES[v];
        // v1.34 — ŒIL DE LA FAILLE : paupières et aveuglement copiés de l'hôte ; la fin de l'aveuglement
        // reforme la LENTILLE DE FAILLE locale chez l'invité.
        if (v === 'faille') {
          const prevBlind = e.failleBlind;
          e.failleOpen = s.fo ?? 0;
          e.failleBlind = s.fb ?? 0;
          if (prevBlind > 0 && e.failleBlind === 0) this.failleRestorePending = true;
        }
      }
      if (e.type === 'gemeau') e.gen = s.g === 1 ? 1 : 0;
      // v1.67 — LE VITRAIL : bulle de protection copiée de l'hôte (porteur = id de l'allié porté, 0 = lui-même).
      if (e.type === 'vitrail') {
        e.bubbleHp = s.bh ?? 0;
        e.bubbleAim = s.ba ?? 0;
      }
      // v1.68 — LE RODEUR : invisible chez l'hôte (hd = 1), invisible chez l'invité (corps, lueur et ombre masqués).
      if (e.type === 'rodeur') e.hidden = s.hd === 1;
      // v1.71 — LA GLU et LE SOUPIRAIL : flaques copiées de l'hôte (21 nombres = 3 flaques au plus), pour que
      // zoneFieldSlow ralentisse aussi l'invité dans la colle et le givre.
      if (e.type === 'glu' || (e.type === 'salle' && e.variant === 'soupirail')) {
        if (Array.isArray(s.pu)) e.puddles = s.pu.slice(0, 21).map((n) => Number(n) || 0);
        else if (e.puddles.length > 0) e.puddles = [];
      }
      // v1.72 — LE VERGLAS : le gel du dash décidé par l'hôte pour l'invité (champ gi) s'applique au joueur local.
      if (e.type === 'verglas' && typeof s.gi === 'number' && s.gi > 0) this.player.applyIce(s.gi);
      // v1.81 — L'ÉTOUPE : l'enrayement décidé par l'hôte pour l'invité (champ gj) s'applique aux armes du joueur local.
      if (e.type === 'etoupe' && typeof s.gj === 'number' && s.gj > 0) this.player.applyJam(s.gj);
      // v1.75 — L'ÉTAU et L'ARGUS : zone (gi tableau) copiée de l'hôte pour le rendu invité ; sert de repli aux anneaux tg.
      if (e.type === 'etau' || e.type === 'argus') {
        if (Array.isArray(s.gi)) e.giZones = s.gi.slice(0, 5).map((n) => Number(n) || 0);
        else if (e.giZones.length > 0) e.giZones = [];
      }
      // v1.23 — Anneaux au sol (télégraphes et ondes) copiés de l'hôte pour le rendu invité.
      // v1.71 — plafond porté de 10 à 18 : L'ÉQUERRE émet jusqu'à 18 anneaux (AXE / DIAGONALE).
      if (Array.isArray(s.tg)) {
        e.tg = s.tg.filter((r) => Array.isArray(r) && r.length >= 5).slice(0, 18).map((r) => r.slice(0, 6));
      } else if (e.tg.length > 0) {
        e.tg = [];
      }
      if (e.boss) {
        e.phase = s.p ?? 1;
        e.enraged = Boolean(s.g);
        e.bobY = s.b ?? 0;
        if (s.d === 0 && e.alive) {
          // Mort du boss : animation de disparition locale + explosion.
          e.alive = false;
          e.state = 'dead';
          this.fx.explosion(e.pos.clone().setY(e.pos.y + 1.4), 6);
          this.fx.ring(e.pos.clone().setY(e.pos.y), 12);
          this.audio.play('explosion', { volume: 1.1, pitch: 0.7 });
        }
      }
    }
    for (let i = this.list.length - 1; i >= 0; i--) {
      const e = this.list[i]!;
      if (seen.has(e.id)) continue;
      this.list.splice(i, 1);
      this.remoteTargets.delete(e.id);
      if (e.boss) {
        this.disposeBoss();
      } else if (e.slot >= 0) {
        if (e.alive) {
          const ground = this.world.groundAt(e.pos.x, e.pos.y + 0.5, e.pos.z);
          this.fx.blood(e.headPos, new THREE.Vector3(0, 1, 0), 12, 6);
          this.visualFor(e).addCorpse(e.pos, e.yaw, ground);
        }
        this.visualFor(e).release(e.slot);
        e.slot = -1;
      }
    }
  }

  /** COOP invité : projectiles ennemis de l'hôte (liste plate x, y, z, échelle, sorte). */
  netApplyProjectiles(flat: number[]): void {
    if (!this.netGuest) return;
    const n = Math.min(this.projectiles.length, Math.floor(flat.length / 5));
    for (let i = 0; i < n; i++) {
      const x = flat[i * 5]!;
      const y = flat[i * 5 + 1]!;
      const z = flat[i * 5 + 2]!;
      const sc = flat[i * 5 + 3]!;
      const kd = flat[i * 5 + 4]!;
      const p = this.projectiles[i]!;
      let tgt = this.remoteProjTargets[i];
      if (!tgt) {
        tgt = { x, y, z, active: true };
        this.remoteProjTargets[i] = tgt;
        p.active = false;
      }
      tgt.x = x;
      tgt.y = y;
      tgt.z = z;
      tgt.active = true;
      if (!p.active) {
        p.active = true;
        p.pos.set(x, y, z);
        p.vel.set(0, 0, 0);
        p.kind = kd === 1 ? 'sword' : kd === 2 ? 'rocket' : 'orb';
        p.delay = 0;
        p.reflected = true;
        const col = kd === 1 ? 0x9ad8ff : kd === 2 ? 0xffb060 : 0xff5a3a;
        this.projColors[i] = this.projColors[i] ?? new THREE.Color(0xff5a3a);
        this.projColors[i]!.setHex(col);
        this.projMesh.setColorAt(i, this.projColors[i]!);
        if (this.projMesh.instanceColor) this.projMesh.instanceColor.needsUpdate = true;
      }
      p.scale = sc;
      p.life = 1;
    }
    for (let i = n; i < this.remoteProjTargets.length; i++) this.remoteProjTargets[i]!.active = false;
    for (let i = n; i < this.projectiles.length; i++) this.projectiles[i]!.active = false;
  }

  /** COOP invité : anime les ennemis d'affichage (interpolation, regards, projectiles, boss). */
  updateRemote(dt: number): void {
    const k = 1 - Math.exp(-16 * dt);
    for (const e of this.list) {
      const tgt = this.remoteTargets.get(e.id);
      if (!tgt) continue;
      const dx = tgt.pos.x - e.pos.x;
      const dy = tgt.pos.y - e.pos.y;
      const dz = tgt.pos.z - e.pos.z;
      if (dx * dx + dy * dy + dz * dz > 36) {
        e.pos.copy(tgt.pos);
        e.vel.set(0, 0, 0);
      } else {
        const sx = dx * k;
        const sy = dy * k;
        const sz = dz * k;
        e.pos.x += sx;
        e.pos.y += sy;
        e.pos.z += sz;
        if (e.state === 'chase') e.vel.set(sx / Math.max(dt, 0.001), 0, sz / Math.max(dt, 0.001));
        else e.vel.set(0, 0, 0);
      }
      let dyaw = tgt.yaw - e.yaw;
      while (dyaw > Math.PI) dyaw -= Math.PI * 2;
      while (dyaw < -Math.PI) dyaw += Math.PI * 2;
      e.yaw += dyaw * k;
      e.stateTime += dt;
      e.anim += dt;
      e.hitFlash = Math.max(0, e.hitFlash - dt);
    }
    // Bobine : arc électrique vers la cible indiquée par l'hôte (turquoise + cœur clair).
    for (const e of this.list) {
      if (e.type !== 'bobine' || !e.arcTarget || e.state !== 'attack') continue;
      const from = new THREE.Vector3(e.pos.x, e.pos.y + 1.35, e.pos.z);
      this.fx.tracer(from, e.arcTarget, 0x5af0e0, 0.09, 0.16);
      this.fx.tracer(from, e.arcTarget, 0xd8fff8, 0.045, 0.065);
    }
    // v1.67 — LE VITRAIL : arc 0xc8a0ff entre le vitrail et le porteur de sa bulle quand il protège un allié (invité).
    for (const e of this.list) {
      if (e.type !== 'vitrail' || e.bubbleHp <= 0) continue;
      const c = this.vitrailCentre(e);
      if (e.bubbleAim > 0) {
        const from = new THREE.Vector3(e.pos.x, e.pos.y + 1.3, e.pos.z);
        const to = new THREE.Vector3(c.x, c.y + 1.3, c.z);
        this.fx.tracer(from, to, 0xc8a0ff, 0.05, 0.12);
      }
    }
    this.netUpdateProjectilesRemote(dt);
    this.netUpdateLobsRemote(dt);
    this.updateRemoteRings();
    this.updateBubbles();
    for (const type of Object.keys(this.visuals) as EnemyModelType[]) this.visuals[type].update();
    this.pistonVis.update();
    this.peneVis.update();
    this.massicotVis.update();
    this.gouffreVis.update();
    this.balancierVis.update();
    this.vantailVis.update();
    this.lustreVis.update();
    this.noyauVis.update();
    this.updateBossVisual(dt);
    this.updateFaille(dt);
  }

  // v1.67 — LE VITRAIL : bulle de protection visible autour du porteur (sphère lavande 0xc8a0ff translucide, rayon 2,8 m,
  // centre à 1,15 m au-dessus du sol) tant que bubbleHp > 0 ; pool de 8 sphères, additive, sans écriture de profondeur.
  private bubbleMesh: THREE.InstancedMesh | null = null;
  private readonly bubbleTmp = new THREE.Matrix4();
  private updateBubbles(): void {
    let n = 0;
    for (const e of this.list) {
      if (e.type !== 'vitrail' || e.bubbleHp <= 0 || !e.alive) continue;
      if (!this.bubbleMesh) {
        const geo = new THREE.IcosahedronGeometry(1, 2);
        const mat = new THREE.MeshBasicMaterial({
          color: 0xc8a0ff,
          transparent: true,
          opacity: 0.16,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
        });
        this.bubbleMesh = new THREE.InstancedMesh(geo, mat, 8);
        this.bubbleMesh.frustumCulled = false;
        this.scene.add(this.bubbleMesh);
      }
      if (n >= 8) break;
      const c = this.vitrailCentre(e);
      let gy = this.world.groundAt(c.x, c.y + 1.0, c.z);
      if (gy < -20) gy = c.y;
      this.bubbleTmp.makeScale(VITRAIL_R, VITRAIL_R, VITRAIL_R);
      this.bubbleTmp.setPosition(c.x, gy + 1.15, c.z);
      this.bubbleMesh.setMatrixAt(n, this.bubbleTmp);
      n++;
    }
    if (this.bubbleMesh) {
      this.bubbleMesh.count = n;
      this.bubbleMesh.instanceMatrix.needsUpdate = true;
      this.bubbleMesh.visible = n > 0;
    }
  }

  // v1.23 — COOP invité : dessine au sol les anneaux de télégraphe et ondes de choc envoyés par l'hôte
  // (Sentinelle brute et tireuse, Carillon, Fouisseur, Aimant). Pool borné de 28 anneaux réutilisés ;
  // masqués en QUALITÉ BAS. Purement visuel : les dégâts restent calculés par l'hôte.
  private guestRings: THREE.Mesh[] = [];
  private guestRingGeo: THREE.RingGeometry | null = null;
  /** v1.55 : liserés sombres côté invité (mêmes règles que salleSocles chez l'hôte). */
  private guestSocles: THREE.Mesh[] = [];
  /** v1.78 / v1.79 / v1.80 / v1.81 — Pool de rendu d'un ennemi : celui du PISTON, du PÊNE, du MASSICOT ou du GOUFFRE (modèles voxel dédiés) ou celui de son type. */
  visualFor(e: Enemy): TypeVisuals {
    if (e.type === 'salle' && e.variant === 'piston') return this.pistonVis;
    if (e.type === 'salle' && e.variant === 'pene') return this.peneVis;
    if (e.type === 'salle' && e.variant === 'massicot') return this.massicotVis;
    if (e.type === 'salle' && e.variant === 'gouffre') return this.gouffreVis;
    if (e.type === 'salle' && e.variant === 'balancier') return this.balancierVis;
    if (e.type === 'salle' && e.variant === 'vantail') return this.vantailVis;
    if (e.type === 'salle' && e.variant === 'lustre') return this.lustreVis;
    if (e.type === 'salle' && e.variant === 'noyau') return this.noyauVis;
    return this.visuals[e.type as EnemyModelType];
  }

  private updateRemoteRings(): void {
    if (!this.netGuest) return;
    const low = (this.fx as unknown as { quality?: string }).quality === 'low';
    let n = 0;
    let ns = 0;
    if (!low) {
      for (const e of this.list) {
        if (e.state === 'dead') continue;
        // v1.75 — L'ÉTAU et L'ARGUS : si l'hôte n'a pas envoyé de télégraphe tg, la zone gi sert de repli (mêmes cercles fixes).
        let rings = e.tg;
        if (rings.length === 0 && e.giZones.length > 0) {
          rings =
            e.type === 'etau' && e.giZones.length >= 5
              ? [[e.giZones[0]!, 0.1, e.giZones[1]!, e.giZones[4]!, 0xffc85a, 1], [e.giZones[2]!, 0.1, e.giZones[3]!, e.giZones[4]!, 0xffc85a, 1]]
              : e.type === 'argus' && e.giZones.length >= 3
                ? [[e.giZones[0]!, 0.1, e.giZones[1]!, e.giZones[2]!, 0x58c8e8, 1]]
                : [];
        }
        if (rings.length === 0) continue;
        for (const r of rings) {
          if (n >= 40) break;
          let mesh = this.guestRings[n];
          if (!mesh) {
            if (!this.guestRingGeo) this.guestRingGeo = new THREE.RingGeometry(0.82, 1, 36);
            const mat = new THREE.MeshBasicMaterial({ color: 0xffb050, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false });
            mesh = new THREE.Mesh(this.guestRingGeo, mat);
            mesh.rotation.x = -Math.PI / 2;
            mesh.frustumCulled = false;
            mesh.renderOrder = 2;
            this.scene.add(mesh);
            this.guestRings.push(mesh);
          }
          const gmat = mesh.material as THREE.MeshBasicMaterial;
          gmat.color.setHex(Math.floor(r[4] ?? 0xffb050));
          const gveille = (r[5] ?? 0) > 0;
          gmat.opacity = gveille ? 1 : 0.82;
          mesh.position.set(r[0]!, r[1]!, r[2]!);
          mesh.scale.set(r[3]!, r[3]!, 1);
          mesh.visible = true;
          n++;
          if (gveille) {
            let sm = this.guestSocles[ns];
            if (!sm) {
              const smat = new THREE.MeshBasicMaterial({ color: 0x10140a, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false });
              sm = new THREE.Mesh(this.guestRingGeo!, smat);
              sm.rotation.x = -Math.PI / 2;
              sm.frustumCulled = false;
              sm.renderOrder = 1;
              this.scene.add(sm);
              this.guestSocles.push(sm);
            }
            sm.position.set(r[0]!, r[1]! - 0.01, r[2]!);
            sm.scale.set(r[3]! * 1.07, r[3]! * 1.07, 1);
            sm.visible = true;
            ns++;
          }
        }
      }
    }
    for (let i = n; i < this.guestRings.length; i++) this.guestRings[i]!.visible = false;
    for (let i = ns; i < this.guestSocles.length; i++) this.guestSocles[i]!.visible = false;
  }

  private clearGuestRings(): void {
    for (const m of this.guestRings) m.visible = false;
    for (const m of this.guestSocles) m.visible = false;
    for (const e of this.list) e.tg = [];
  }

  // v1.45 — HÔTE : marques au sol des gardiens de salle (mêmes cercles que ceux envoyés à l'invité en coop :
  // cercle au gardien, cercle de zone, ou trois cercles le long d'une charge / d'un trait). Pool réutilisé,
  // masquées en QUALITÉ BAS. Purement visuel : aucun dégât ni collision. Le REGARD de l'ŒIL DE LA FAILLE
  // garde son dessin propre (updateFaille).
  private salleRings: THREE.Mesh[] = [];
  private salleRingGeo: THREE.RingGeometry | null = null;
  /** v1.55 : liserés sombres sous les télégraphes à 6e champ (LE PESE-OR, LA SOUPAPE), pool né de 40. */
  private salleSocles: THREE.Mesh[] = [];
  private updateSalleWarnings(): void {
    if (this.netGuest) return;
    const low = (this.fx as unknown as { quality?: string }).quality === 'low';
    let n = 0;
    let ns = 0;
    if (!low) {
      for (const e of this.list) {
        // v1.53 — LE BALAYEUR et LA CLOISON (espèces) passent par le même pool borné (40 anneaux au total) : cercles au sol chez l'hôte.
        // v1.54 — LE MIROIR et LA LOUPE passent par le même pool.
        // v1.58 — L'ENRAYEUR et LE SUINTEMENT passent par le même pool ; la flaque du SUINTEMENT reste affichée
        // tant qu'elle vit (e.puddles non vide), même après l'armement.
        const speciesWarn =
          e.type === 'balayeur' || e.type === 'cloison' || e.type === 'miroir' || e.type === 'loupe' || e.type === 'peseor' || e.type === 'soupape' || e.type === 'enrayeur' || e.type === 'suintement' ||           e.type === 'boutoir' || e.type === 'ronde' || e.type === 'mortier' || e.type === 'chantre' || e.type === 'rodeur' || e.type === 'phare' || e.type === 'pivot' || e.type === 'entrave' || e.type === 'echo' || e.type === 'ecueil' || e.type === 'pisteur' || e.type === 'eventail' || e.type === 'aureole' || e.type === 'devin' || e.type === 'projecteur' || e.type === 'vitrail' ||           e.type === 'bucher' || e.type === 'dedouble' || e.type === 'trappe' || e.type === 'tourniquet' || e.type === 'glu' || e.type === 'verglas' || e.type === 'voute' || e.type === 'crible' || e.type === 'entonnoir' || e.type === 'bride' || e.type === 'chapelle' || e.type === 'etau' || e.type === 'argus' || e.type === 'ciseaux' || e.type === 'girandole' || e.type === 'niche' || e.type === 'basilic' || e.type === 'ressac' || e.type === 'etreinte' || e.type === 'siphon' || e.type === 'tison' || e.type === 'filet' || e.type === 'van' || e.type === 'seve' || e.type === 'etoupe' || e.type === 'secousse' || e.type === 'muet' || e.type === 'lice' || e.type === 'boulet' || e.type === 'meneur' || e.type === 'planton' || e.type === 'charognard' || e.type === 'feinte' || e.type === 'rancune' || e.type === 'dime' || e.type === 'cortege';
        // v1.60 — LE CHANTRE : tout ennemi renforcé (renfort > 0) montre son anneau doré, quel que soit son type.
        const warded = e.renfort > 0;
        if (!e.alive || (e.type !== 'salle' && !speciesWarn && !warded) || e.variant === 'faille') continue;
        if (!warded) {
          if (speciesWarn) {
            if (
              e.state !== 'windup' &&
              !(e.type === 'meneur') &&
              !(e.type === 'feinte' && e.state === 'attack') &&
              !(e.type === 'balayeur' && e.state === 'attack') &&
              !(e.type === 'miroir' && e.state === 'attack') &&
              !(e.type === 'suintement' && e.puddles.length > 0) &&
              !(e.type === 'mortier' && e.state === 'attack') &&
              !(e.type === 'rodeur' && (e.state === 'chase' || e.state === 'attack')) &&
              !(e.type === 'phare' && e.state === 'attack') &&
              !(e.type === 'entrave' && e.chainT > 0) &&
              !(e.type === 'ecueil' && e.wardT > 0) &&
              !(e.type === 'projecteur' && e.state === 'attack') &&
              !(e.type === 'vitrail' && e.bubbleHp > 0) &&
              !(e.type === 'bucher' && e.wallT > 0) &&
              !(e.type === 'dedouble' && e.splitArmed) &&
              !(e.type === 'glu' && e.puddles.length > 0) &&
              !(e.type === 'voute' && e.state === 'attack') &&
              !(e.type === 'entonnoir' && e.state === 'attack') &&
              !(e.type === 'tison' && e.state === 'attack') &&
              !(e.type === 'van' && e.state === 'attack')
            )
              continue;
          } else if (e.state !== 'windup' && !(e.variant === 'lien' && e.state === 'attack') && e.variant !== 'soupirail' && e.variant !== 'fondeur' && e.variant !== 'sonneur' && e.variant !== 'tambour' && e.variant !== 'noyeur' && e.variant !== 'fourcheur' && e.variant !== 'carrousel' && e.variant !== 'equerre' && e.variant !== 'moulin' && e.variant !== 'battant' && e.variant !== 'treuil' && e.variant !== 'lingot' && e.variant !== 'ressort' && e.variant !== 'reliquaire' && e.variant !== 'piston' && e.variant !== 'pene' && e.variant !== 'massicot' && e.variant !== 'gouffre' && e.variant !== 'balancier' && e.variant !== 'vantail' && e.variant !== 'lustre' && e.variant !== 'noyau') continue;
        }
        for (const r of this.groundRings(e)) {
          if (n >= 40) break;
          let mesh = this.salleRings[n];
          if (!mesh) {
            if (!this.salleRingGeo) this.salleRingGeo = new THREE.RingGeometry(0.82, 1, 36);
            const mat = new THREE.MeshBasicMaterial({ color: 0xffb050, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false });
            mesh = new THREE.Mesh(this.salleRingGeo, mat);
            mesh.rotation.x = -Math.PI / 2;
            mesh.frustumCulled = false;
            mesh.renderOrder = 2;
            this.scene.add(mesh);
            this.salleRings.push(mesh);
          }
          const mat = mesh.material as THREE.MeshBasicMaterial;
          mat.color.setHex(Math.floor(r[4] ?? 0xffb050));
          // v1.55 — finition : LE PESE-OR et LA SOUPAPE passent à opacité 1 et reçoivent un liseré sombre
          // (0x10140a, 7 % plus large, 1 cm plus bas) pour tenir sur les sols clairs (or d'AURORE D'IVOIRE, cuivre de CŒUR DE CUIVRE).
          // v1.85 — passe de lisibilité : TOUS les télégraphes au sol passent à opacité 1 avec le même liseré sombre,
          // pour tenir aussi sur les sols sombres des ambiances 8 à 11.
          const veille = true;
          mat.opacity = veille ? 1 : 0.82;
          mesh.position.set(r[0]!, r[1]!, r[2]!);
          mesh.scale.set(r[3]!, r[3]!, 1);
          mesh.visible = true;
          n++;
          if (veille) {
            let sm = this.salleSocles[ns];
            if (!sm) {
              const smat = new THREE.MeshBasicMaterial({ color: 0x10140a, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false });
              sm = new THREE.Mesh(this.salleRingGeo!, smat);
              sm.rotation.x = -Math.PI / 2;
              sm.frustumCulled = false;
              sm.renderOrder = 1;
              this.scene.add(sm);
              this.salleSocles.push(sm);
            }
            sm.position.set(r[0]!, r[1]! - 0.01, r[2]!);
            sm.scale.set(r[3]! * 1.07, r[3]! * 1.07, 1);
            sm.visible = true;
            ns++;
          }
        }
      }
    }
    for (let i = n; i < this.salleRings.length; i++) this.salleRings[i]!.visible = false;
    for (let i = ns; i < this.salleSocles.length; i++) this.salleSocles[i]!.visible = false;
  }

  /** v1.85 — passe de lisibilité : règle le contraste des silhouettes de tous les pools d'ennemis ordinaires (1 = normal,
   *  1,22 dans les salles sombres ; les gardiens de salle gardent leurs teintes dédiées). */
  setReadability(k: number): void {
    for (const t of Object.keys(this.visuals) as EnemyModelType[]) this.visuals[t].setReadability(k);
  }

  /** v1.45 : proximité de la caméra à une source lumineuse (0 = loin, 1 = tout près) pour baisser le halo. */
  nearGlowFactor(cam: THREE.Vector3): number {
    let best = 8;
    for (const e of this.list) {
      if (!e.alive || e.type === 'target') continue;
      const d = e.pos.distanceTo(cam);
      if (d < best) best = d;
    }
    for (const p of this.projectiles) {
      if (!p.active) continue;
      const d = p.pos.distanceTo(cam);
      if (d < best) best = d;
    }
    return clamp(1 - (best - 2.2) / 5.0, 0, 1);
  }

  private netUpdateProjectilesRemote(dt: number): void {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    let dirty = false;
    const k = 1 - Math.exp(-16 * dt);
    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i]!;
      if (!p.active) continue;
      const tgt = this.remoteProjTargets[i];
      if (!tgt || !tgt.active) {
        p.active = false;
        this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
        dirty = true;
        continue;
      }
      const dx = tgt.x - p.pos.x;
      const dy = tgt.y - p.pos.y;
      const dz = tgt.z - p.pos.z;
      if (dx * dx + dy * dy + dz * dz > 9) p.pos.set(tgt.x, tgt.y, tgt.z);
      else {
        p.pos.x += dx * k;
        p.pos.y += dy * k;
        p.pos.z += dz * k;
      }
      q.setFromAxisAngle(this.tmp.set(1, 1, 1).normalize(), performance.now() * 0.004);
      scale.setScalar(p.scale);
      m.compose(p.pos, q, scale);
      this.projMesh.setMatrixAt(i, m);
      dirty = true;
    }
    if (dirty) {
      this.projMesh.instanceMatrix.needsUpdate = true;
      this.projMesh.count = this.projectiles.length;
    }
  }

  healPlayer(amount: number): void {
    this.player.heal(amount);
  }

  getBoss(): Enemy | null {
    return this.list.find((e) => e.boss && e.alive) ?? null;
  }

  onEnemyKilled(enemy: Enemy, info: HitInfo): void {
    this.hooks.onKill(enemy, info);
    if (enemy.boss) this.hooks.onBossDead();
  }

  getAliveCount(): number {
    let n = 0;
    for (const e of this.list) if (e.alive && e.type !== 'target') n++;
    return n;
  }

  spawn(type: EnemyType, pos: THREE.Vector3, entrance = false, opts?: BossSpawnOpts): Enemy {
    const enemy = new Enemy(this.nextId++, type, pos, this, opts);
    enemy.state = entrance ? 'entrance' : 'spawn';
    enemy.stateTime = 0;
    if (this.ngPlus) {
      enemy.hp = Math.round(enemy.hp * NG_PLUS.hp);
      enemy.maxHp = enemy.hp;
    }
    // COOP à deux : ennemis et boss à ×1,5 PV.
    if (this.coopHpMul !== 1) {
      enemy.hp = Math.round(enemy.hp * this.coopHpMul);
      enemy.maxHp = enemy.hp;
    }
    if (type === 'boss') {
      // Un seul boss à la fois : on libère l'éventuel rig précédent.
      this.disposeBoss();
      if (enemy.bossKind === 'boss') {
        this.bossMesh = this.buildBossMesh();
        this.scene.add(this.bossMesh);
      } else {
        this.customRig = buildBossRig(enemy.bossKind);
        this.scene.add(this.customRig.group);
      }
      this.bossDeathT = -1;
      enemy.state = 'entrance';
      enemy.stateTime = 0;
      // Gabriel (mesh historique orienté dos à +z) démarre avec un demi-tour.
      enemy.yaw = (enemy.bossKind === 'boss' ? Math.PI : 0) + rand(-0.25, 0.25);
    } else {
      const slot = this.visualFor(enemy).acquire(enemy);
      enemy.slot = slot;
      // La cible d'entraînement n'est pas une espèce du bestiaire : pas de fiche d'espèce.
      if (type !== 'target' && type !== 'sentinelle' && type !== 'salle') this.hooks.onSeen?.(type as EnemyModelType);
    }
    this.list.push(enemy);
    this.fx.ring(pos.clone(), 1.8);
    this.fx.steam(pos.clone(), 6);
    this.audio.play('steam', { volume: 0.35, pan: this.panFor(pos) });
    return enemy;
  }

  // Pendant une cinématique, l'IA est gelée mais le boss continue de s'animer.
  updateCinematicVisual(dt: number): void {
    this.updateBossVisual(dt);
    this.updateProjectiles(dt * 0.15);
    this.updateLaser(dt * 0.15);
  }

  panFor(pos: THREE.Vector3): number {
    const dx = pos.x - this.player.pos.x;
    const dz = pos.z - this.player.pos.z;
    const len = Math.hypot(dx, dz) || 1;
    const rx = Math.cos(this.player.yaw);
    const rz = -Math.sin(this.player.yaw);
    return clamp((dx / len) * rx + (dz / len) * rz, -1, 1);
  }

  // ------------------------------------------------------------- raycast
  raycastEnemy(origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number, exclude?: Set<number>): EnemyRayHit | null {
    let bestDist = maxDist;
    let best: Enemy | null = null;
    let bestHead = false;
    let bestPoint: THREE.Vector3 | null = null;

    for (const enemy of this.list) {
      if (!enemy.alive) continue;
      if (exclude?.has(enemy.id)) continue;
      const r = enemy.radius;
      const rx = origin.x - enemy.pos.x;
      const rz = origin.z - enemy.pos.z;
      const a = dir.x * dir.x + dir.z * dir.z;
      const b = 2 * (rx * dir.x + rz * dir.z);
      const c = rx * rx + rz * rz - r * r;
      let t = -1;
      if (a < 1e-6) {
        if (c < 0) t = 0;
      } else {
        const disc = b * b - 4 * a * c;
        if (disc >= 0) {
          const sq = Math.sqrt(disc);
          const t0 = (-b - sq) / (2 * a);
          const t1 = (-b + sq) / (2 * a);
          t = t0 > 0 ? t0 : t1;
        }
      }
      if (t < 0 || t > bestDist) continue;
      const y = origin.y + dir.y * t;
      const base = enemy.pos.y;
      const top = base + enemy.height + enemy.bobY;
      if (y < base - 0.2 || y > top + 0.1) {
        // Le rayon passe au-dessus/en dessous : on teste quand même la sphère de tête.
        const toHead = this.tmp.copy(enemy.headPos).sub(origin);
        const th = toHead.dot(dir);
        if (th < 0 || th > bestDist) continue;
        const closest = this.tmp2.copy(origin).addScaledVector(dir, th);
        if (closest.distanceTo(enemy.headPos) > enemy.headRadius + 0.12) continue;
        t = th;
      }
      if (t < bestDist) {
        bestDist = t;
        best = enemy;
        bestPoint = origin.clone().addScaledVector(dir, t);
        // Tête : sphère autour de headPos.
        const toHead = this.tmp.copy(enemy.headPos).sub(origin);
        const th = clamp(toHead.dot(dir), 0, maxDist);
        const closest = this.tmp2.copy(origin).addScaledVector(dir, th);
        bestHead = closest.distanceTo(enemy.headPos) <= enemy.headRadius;
        if (enemy.type === 'cerberus' && y > enemy.pos.y + 1.9) bestHead = true;
        if (enemy.type === 'malicious' && y > enemy.pos.y + 1.2) bestHead = true;
        if (enemy.boss && y > enemy.pos.y + 1.9) bestHead = true;
      }
    }
    if (!best || !bestPoint) return null;
    return { enemy: best, point: bestPoint, dist: bestDist, headshot: bestHead };
  }

  damageArea(pos: THREE.Vector3, radius: number, damage: number, info: HitInfo): number {
    let hits = 0;
    for (const enemy of this.list) {
      if (!enemy.alive) continue;
      const d = this.tmp.set(enemy.pos.x, enemy.pos.y + enemy.height * 0.5, enemy.pos.z).distanceTo(pos);
      if (d > radius + enemy.radius) continue;
      const dir = this.tmp2.set(enemy.pos.x - pos.x, 0.4, enemy.pos.z - pos.z).normalize();
      const point = enemy.pos.clone().setY(enemy.pos.y + enemy.height * 0.55);
      enemy.takeDamage(damage, { ...info, point, dir });
      enemy.applyKnockback(dir, 10 * (1 - d / (radius + 1)));
      hits++;
    }
    return hits;
  }

  /** Parry : mêlée (ennemi télégraphié devant) ou projectile renvoyé. */
  parry(forward: THREE.Vector3): ParryResult | null {
    // COOP invité : la parade est résolue par l'hôte ; l'invité ne touche pas aux ennemis d'affichage.
    if (this.netGuest) return null;
    const eye = this.player.eyePosition(new THREE.Vector3());
    let bestEnemy: Enemy | null = null;
    let bestDist = 3.6;
    for (const enemy of this.list) {
      if (!enemy.alive || !enemy.parryWindow) continue;
      const to = this.tmp.set(enemy.pos.x - eye.x, 0, enemy.pos.z - eye.z);
      const dist = to.length();
      if (dist > bestDist) continue;
      to.normalize();
      if (to.dot(forward) < 0.45) continue;
      bestEnemy = enemy;
      bestDist = dist;
    }
    if (bestEnemy) {
      bestEnemy.stunned = true;
      bestEnemy.state = 'stunned';
      bestEnemy.stateTime = 0;
      bestEnemy.parryWindow = false;
      bestEnemy.telegraph = 0;
      // Un étourdissement annule le motif spécial en cours et les ruées enchaînées.
      bestEnemy.dashCombo = 0;
      bestEnemy.windupMul = 1;
      bestEnemy.specialActive = false;
      bestEnemy.specialCd = Math.max(bestEnemy.specialCd, 1.2);
      bestEnemy.patternMove = '';
      bestEnemy.patternActive = false;
      bestEnemy.patternCd = Math.max(bestEnemy.patternCd, 1.4);
      bestEnemy.hp = Math.max(1, bestEnemy.hp);
      bestEnemy.takeDamage(8, {
        point: bestEnemy.headPos,
        dir: forward.clone(),
        headshot: true,
        source: 'melee',
      });
      this.audio.play('parry', { volume: 1 });
      this.player.heal(18);
      this.fx.ring(bestEnemy.pos.clone(), 3.5);
      this.fx.gib(bestEnemy.headPos, forward.clone(), 4, 5);
      if (bestEnemy.type === 'streetcleaner') {
        this.fx.explosion(bestEnemy.pos.clone().setY(bestEnemy.pos.y + 1), 3);
        bestEnemy.hp -= 999;
        if (bestEnemy.alive) bestEnemy.die({ point: bestEnemy.pos.clone(), dir: forward.clone(), headshot: true, source: 'environment' });
      }
      return { kind: 'melee', enemy: bestEnemy };
    }

    // Projectile : renvoyé vers l'ennemi le plus proche.
    for (const proj of this.projectiles) {
      if (!proj.active || !proj.parryable || proj.reflected || proj.delay > 0) continue;
      const d = proj.pos.distanceTo(eye);
      if (d > 4.2) continue;
      const dir = this.tmp.copy(proj.pos).sub(eye).normalize();
      if (dir.dot(forward) < 0.5) continue;
      proj.reflected = true;
      proj.parryable = false;
      proj.damage = 12;
      // Cible : le plus proche ennemi vivant.
      let target: Enemy | null = null;
      let td = 1e9;
      for (const e of this.list) {
        if (!e.alive) continue;
        const dd = e.pos.distanceToSquared(proj.pos);
        if (dd < td) {
          td = dd;
          target = e;
        }
      }
      if (target) {
        proj.vel.copy(target.headPos).sub(proj.pos).normalize().multiplyScalar(52);
      } else {
        proj.vel.multiplyScalar(-1.4);
      }
      proj.life = 3;
      this.audio.play('parry', { volume: 1, pitch: 1.05 });
      this.player.heal(6);
      this.fx.sparks(proj.pos, forward, 10, 0xffffff);
      return { kind: 'projectile', enemy: null };
    }
    return null;
  }

  // --------------------------------------------------------------- update
  update(dt: number): void {
    this.recordPlayer(dt);
    if (this.partnerContactCd > 0) this.partnerContactCd -= dt;
    for (const enemy of this.list) {
      if (!enemy.alive) continue;
      this.updateEnemy(enemy, dt);
      if (this.partner) this.partnerContact(enemy);
    }
    // Nettoyage des morts (on garde le boss pour l'écran de fin).
    for (let i = this.list.length - 1; i >= 0; i--) {
      const e = this.list[i]!;
      if (!e.alive && !e.boss) {
        this.list.splice(i, 1);
        if (e.slot >= 0) this.visualFor(e).release(e.slot);
      }
    }
    this.updateProjectiles(dt);
    this.updateLaser(dt);
    this.updateMines(dt);
    this.updateCloisons(dt);
    this.updateLobs(dt);
    this.updateWaves(dt);
    this.updateZoneFields(dt);
    this.updateWires(dt);
    this.updateTrails(dt);
    this.updateSoupirail(dt);
    this.updateGlu(dt);
    this.updateVerglas(dt);
    this.updateEtoupe(dt);
    this.updateSuintement(dt);
    this.updateBucherWalls(dt);
    this.processSplits();
    this.processGemeauSplits();
    this.processBourronSplits();
    this.processDedoubleSplits();
    for (const type of Object.keys(this.visuals) as EnemyModelType[]) {
      this.visuals[type].update();
    }
    this.pistonVis.update();
    this.peneVis.update();
    this.massicotVis.update();
    this.gouffreVis.update();
    this.balancierVis.update();
    this.vantailVis.update();
    this.lustreVis.update();
    this.noyauVis.update();
    this.updateBubbles();
    this.updateBossVisual(dt);
    this.updateFaille(dt);
    this.updateSeals();
    this.updateSalleWarnings();

    // Ambiance : grognements pannés pour entendre les ennemis dans le dos.
    this.growlTimer -= dt;
    if (this.growlTimer <= 0) {
      this.growlTimer = rand(2.2, 4.2);
      let nearest: Enemy | null = null;
      let nd = 26;
      for (const e of this.list) {
        if (!e.alive || e.boss || e.type === 'target') continue;
        const d = e.pos.distanceTo(this.player.pos);
        if (d < nd) {
          nd = d;
          nearest = e;
        }
      }
      if (nearest) {
        const vol = clamp(1 - nd / 28, 0.05, 0.5);
        this.audio.play('hurt', { volume: vol, pan: this.panFor(nearest.pos), pitch: nearest.type === 'cerberus' ? 0.5 : 0.75 });
      }
    }
    void this.playerHeight;
  }

  private moveGround(enemy: Enemy, dirX: number, dirZ: number, speed: number, dt: number): void {
    const accel = enemy.grounded ? 14 : 4;
    const spd = speed * this.speedMul();
    enemy.vel.x = damp(enemy.vel.x, dirX * spd, accel, dt);
    enemy.vel.z = damp(enemy.vel.z, dirZ * spd, accel, dt);
    enemy.velocityY -= 26 * dt;
    const res = { grounded: false, ceiling: false, wallX: 0, wallZ: 0 };
    this.tmp.set(enemy.vel.x * dt, enemy.velocityY * dt, enemy.vel.z * dt);
    this.world.moveBox(enemy.pos, enemy.radius, enemy.height, this.tmp, res);
    enemy.grounded = res.grounded;
    if (res.grounded && enemy.velocityY < 0) enemy.velocityY = 0;
    if (res.ceiling && enemy.velocityY > 0) enemy.velocityY = 0;
    if (res.wallX !== 0) enemy.vel.x = 0;
    if (res.wallZ !== 0) enemy.vel.z = 0;
    const ground = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.3, enemy.pos.z);
    if (enemy.pos.y < ground - 0.2) enemy.pos.y = ground;
  }

  private facePlayer(enemy: Enemy, dt: number, rate = 8): void {
    const dx = this.player.pos.x - enemy.pos.x;
    const dz = this.player.pos.z - enemy.pos.z;
    const target = Math.atan2(dx, dz);
    let diff = target - enemy.yaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    enemy.yaw += diff * Math.min(1, rate * dt);
  }

  private separation(enemy: Enemy): THREE.Vector3 {
    const push = this.tmp2.set(0, 0, 0);
    for (const other of this.list) {
      if (other === enemy || !other.alive) continue;
      const dx = enemy.pos.x - other.pos.x;
      const dz = enemy.pos.z - other.pos.z;
      const d = Math.hypot(dx, dz);
      const min = enemy.radius + other.radius + 0.15;
      if (d > 0.001 && d < min) {
        push.x += (dx / d) * (min - d);
        push.z += (dz / d) * (min - d);
      }
    }
    return push;
  }

  private playerDist(enemy: Enemy): number {
    return Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
  }

  private canSee(enemy: Enemy): boolean {
    const from = this.tmp.set(enemy.pos.x, enemy.pos.y + enemy.height * 0.7, enemy.pos.z);
    const to = this.tmp2
      .set(this.player.pos.x, this.player.pos.y + 1.2, this.player.pos.z)
      .sub(from);
    const dist = to.length();
    if (dist < 0.001) return true;
    to.normalize();
    const hit = this.world.raycast(from, to, dist - 0.4, undefined, true);
    return hit === null;
  }

  private updateEnemy(enemy: Enemy, dt: number): void {
    enemy.stateTime += dt;
    enemy.anim += dt;
    enemy.hitFlash = Math.max(0, enemy.hitFlash - dt);
    enemy.guardCd = Math.max(0, enemy.guardCd - dt);
    enemy.telegraph = Math.max(0, enemy.telegraph - dt);
    enemy.attackCd -= dt;
    if (enemy.tierInvuln > 0) enemy.tierInvuln = Math.max(0, enemy.tierInvuln - dt);
    if (enemy.renfortT > 0) {
      enemy.renfortT = Math.max(0, enemy.renfortT - dt);
      if (enemy.renfortT === 0) enemy.renfort = 0;
    }
    if (enemy.stunned) {
      if (enemy.stateTime > 2.4) {
        enemy.stunned = false;
        enemy.state = 'chase';
        enemy.stateTime = 0;
        // Le Croisé relève son bouclier après l'étourdissement ; le Bélier reprend son souffle.
        if (enemy.type === 'croise') enemy.guard = enemy.guardMax;
        if (enemy.type === 'belier') {
          enemy.attackCd = 1.4;
          enemy.chargeDist = 0;
        }
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    const dist = this.playerDist(enemy);

    switch (enemy.type) {
      case 'filth':
        this.aiFilth(enemy, dt, dist);
        break;
      case 'stray':
        this.aiStray(enemy, dt, dist);
        break;
      case 'schism':
        this.aiSchism(enemy, dt, dist);
        break;
      case 'streetcleaner':
        this.aiStreetcleaner(enemy, dt, dist);
        break;
      case 'malicious':
        this.aiMalicious(enemy, dt, dist);
        break;
      case 'cerberus':
        this.aiCerberus(enemy, dt, dist);
        break;
      case 'soldier':
        this.aiSoldier(enemy, dt, dist);
        break;
      case 'drone':
        this.aiDrone(enemy, dt, dist);
        break;
      case 'sentry':
        this.aiSentry(enemy, dt, dist);
        break;
      case 'croise':
        this.aiCroise(enemy, dt, dist);
        break;
      case 'guepe':
        this.aiGuepe(enemy, dt, dist);
        break;
      case 'martyr':
        this.aiMartyr(enemy, dt, dist);
        break;
      case 'ballista':
        this.aiBallista(enemy, dt, dist);
        break;
      case 'belier':
        this.aiBelier(enemy, dt, dist);
        break;
      case 'tisseur':
        this.aiTisseur(enemy, dt, dist);
        break;
      case 'bombardier':
        this.aiBombardier(enemy, dt, dist);
        break;
      case 'lameur':
        this.aiLameur(enemy, dt, dist);
        break;
      case 'mineur':
        this.aiMineur(enemy, dt, dist);
        break;
      case 'bobine':
        this.aiBobine(enemy, dt, dist);
        break;
      case 'fouisseur':
        this.aiFouisseur(enemy, dt, dist);
        break;
      case 'sosie':
        this.aiSosie(enemy, dt, dist);
        break;
      case 'aimant':
        this.aiAimant(enemy, dt, dist);
        break;
      case 'carillon':
        this.aiCarillon(enemy, dt, dist);
        break;
      case 'fondeur':
        this.aiFondeur(enemy, dt, dist);
        break;
      case 'harpon':
        this.aiHarpon(enemy, dt, dist);
        break;
      case 'pendu':
        this.aiPendu(enemy, dt, dist);
        break;
      case 'ricocheur':
        this.aiRicocheur(enemy, dt, dist);
        break;
      case 'pavios':
        this.aiPavios(enemy, dt, dist);
        break;
      case 'gemeau':
        this.aiGemeau(enemy, dt, dist);
        break;
      case 'ouvreur':
        this.aiOuvreur(enemy, dt, dist);
        break;
      case 'epine':
        this.aiEpine(enemy, dt, dist);
        break;
      case 'nocturne':
        this.aiNocturne(enemy, dt, dist);
        break;
      case 'rafale':
        this.aiRafale(enemy, dt, dist);
        break;
      case 'souriciere':
        this.aiSouriciere(enemy, dt, dist);
        break;
      case 'bouclier':
        this.aiBouclier(enemy, dt, dist);
        break;
      case 'soufflet':
        this.aiSoufflet(enemy, dt, dist);
        break;
      case 'jouteur':
        this.aiJouteur(enemy, dt, dist);
        break;
      case 'jeteur':
        this.aiJeteur(enemy, dt, dist);
        break;
      case 'rempart':
        this.aiRempart(enemy, dt, dist);
        break;
      case 'ventouse':
        this.aiVentouse(enemy, dt, dist);
        break;
      case 'soudeur':
        this.aiSoudeur(enemy, dt, dist);
        break;
      case 'marteleur':
        this.aiMarteleur(enemy, dt, dist);
        break;
      case 'bondisseur':
        this.aiBondisseur(enemy, dt, dist);
        break;
      case 'lucarne':
        this.aiLucarne(enemy, dt, dist);
        break;
      case 'tenaille':
        this.aiTenaille(enemy, dt, dist);
        break;
      case 'guetteur':
        this.aiGuetteur(enemy, dt, dist);
        break;
      case 'bourron':
        this.aiBourron(enemy, dt, dist);
        break;
      case 'crocheteur':
        this.aiCrocheteur(enemy, dt, dist);
        break;
      case 'riveteur':
        this.aiRiveteur(enemy, dt, dist);
        break;
      case 'portesceau':
        this.aiPortesceau(enemy, dt, dist);
        break;
      case 'basculeur':
        this.aiBasculeur(enemy, dt, dist);
        break;
      case 'clairon':
        this.aiClairon(enemy, dt, dist);
        break;
      case 'repiqueur':
        this.aiRepiqueur(enemy, dt, dist);
        break;
      case 'soufflerie':
        this.aiSoufflerie(enemy, dt, dist);
        break;
      case 'clou':
        this.aiClou(enemy, dt, dist);
        break;
      case 'tisserand':
        this.aiTisserand(enemy, dt, dist);
        break;
      case 'prieure':
        this.aiPrieure(enemy, dt, dist);
        break;
      case 'volant':
        this.aiVolant(enemy, dt, dist);
        break;
      case 'sceleur':
        this.aiSceleur(enemy, dt, dist);
        break;
      case 'coulee':
        this.aiCoulee(enemy, dt, dist);
        break;
      case 'repeteur':
        this.aiRepeteur(enemy, dt, dist);
        break;
      case 'perforateur':
        this.aiPerforateur(enemy, dt, dist);
        break;
      case 'accumulateur':
        this.aiAccumulateur(enemy, dt, dist);
        break;
      case 'graveur':
        this.aiGraveur(enemy, dt, dist);
        break;
      case 'balayeur':
        this.aiBalayeur(enemy, dt, dist);
        break;
      case 'cloison':
        this.aiCloison(enemy, dt, dist);
        break;
      case 'miroir':
        this.aiMiroir(enemy, dt, dist);
        break;
      case 'loupe':
        this.aiLoupe(enemy, dt, dist);
        break;
      case 'peseor':
        this.aiPeseor(enemy, dt, dist);
        break;
      case 'soupape':
        this.aiSoupape(enemy, dt, dist);
        break;
      case 'enrayeur':
        this.aiEnrayeur(enemy, dt, dist);
        break;
      case 'suintement':
        this.aiSuintement(enemy, dt, dist);
        break;
      case 'boutoir':
        this.aiBoutoir(enemy, dt, dist);
        break;
      case 'ronde':
        this.aiRonde(enemy, dt, dist);
        break;
      case 'mortier':
        this.aiMortier(enemy, dt, dist);
        break;
      case 'chantre':
        this.aiChantre(enemy, dt, dist);
        break;
      case 'rodeur':
        this.aiRodeur(enemy, dt, dist);
        break;
      case 'phare':
        this.aiPhare(enemy, dt, dist);
        break;
      case 'pivot':
        this.aiPivot(enemy, dt, dist);
        break;
      case 'entrave':
        this.aiEntrave(enemy, dt, dist);
        break;
      case 'echo':
        this.aiEcho(enemy, dt, dist);
        break;
      case 'ecueil':
        this.aiEcueil(enemy, dt, dist);
        break;
      case 'pisteur':
        this.aiPisteur(enemy, dt, dist);
        break;
      case 'eventail':
        this.aiEventail(enemy, dt, dist);
        break;
      case 'aureole':
        this.aiAureole(enemy, dt, dist);
        break;
      case 'devin':
        this.aiDevin(enemy, dt, dist);
        break;
      case 'projecteur':
        this.aiProjecteur(enemy, dt, dist);
        break;
      case 'vitrail':
        this.aiVitrail(enemy, dt, dist);
        break;
      case 'bucher':
        this.aiBucher(enemy, dt, dist);
        break;
      case 'dedouble':
        this.aiDedouble(enemy, dt, dist);
        break;
      case 'trappe':
        this.aiTrappe(enemy, dt, dist);
        break;
      case 'tourniquet':
        this.aiTourniquet(enemy, dt, dist);
        break;
      case 'glu':
        this.aiGlu(enemy, dt, dist);
        break;
      case 'verglas':
        this.aiVerglas(enemy, dt, dist);
        break;
      case 'voute':
        this.aiVoute(enemy, dt, dist);
        break;
      case 'crible':
        this.aiCrible(enemy, dt, dist);
        break;
      case 'entonnoir':
        this.aiEntonnoir(enemy, dt, dist);
        break;
      case 'bride':
        this.aiBride(enemy, dt, dist);
        break;
      case 'chapelle':
        this.aiChapelle(enemy, dt, dist);
        break;
      case 'etau':
        this.aiEtau(enemy, dt, dist);
        break;
      case 'argus':
        this.aiArgus(enemy, dt, dist);
        break;
      case 'ciseaux':
        this.aiCiseaux(enemy, dt, dist);
        break;
      case 'girandole':
        this.aiGirandole(enemy, dt, dist);
        break;
      case 'niche':
        this.aiNiche(enemy, dt, dist);
        break;
      case 'basilic':
        this.aiBasilic(enemy, dt, dist);
        break;
      case 'ressac':
        this.aiRessac(enemy, dt, dist);
        break;
      case 'etreinte':
        this.aiEtreinte(enemy, dt, dist);
        break;
      case 'siphon':
        this.aiSiphon(enemy, dt, dist);
        break;
      case 'tison':
        this.aiTison(enemy, dt, dist);
        break;
      case 'filet':
        this.aiFilet(enemy, dt, dist);
        break;
      case 'van':
        this.aiVan(enemy, dt, dist);
        break;
      case 'seve':
        this.aiSeve(enemy, dt, dist);
        break;
      case 'etoupe':
        this.aiEtoupe(enemy, dt, dist);
        break;
      case 'secousse':
        this.aiSecousse(enemy, dt, dist);
        break;
      case 'muet':
        this.aiMuet(enemy, dt, dist);
        break;
      case 'lice':
        this.aiLice(enemy, dt, dist);
        break;
      case 'boulet':
        this.aiBoulet(enemy, dt, dist);
        break;
      case 'meneur':
        this.aiMeneur(enemy, dt, dist);
        break;
      case 'planton':
        this.aiPlanton(enemy, dt, dist);
        break;
      case 'charognard':
        this.aiCharognard(enemy, dt, dist);
        break;
      case 'feinte':
        this.aiFeinte(enemy, dt, dist);
        break;
      case 'rancune':
        this.aiRancune(enemy, dt, dist);
        break;
      case 'dime':
        this.aiDime(enemy, dt, dist);
        break;
      case 'cortege':
        this.aiCortege(enemy, dt, dist);
        break;
      case 'salle':
        this.aiSalle(enemy, dt, dist);
        break;
      case 'sentinelle':
        if (enemy.variant === 'tireuse') this.aiSentinelleTireuse(enemy, dt, dist);
        else if (enemy.variant === 'zone') this.aiSentinelleZone(enemy, dt, dist);
        else this.aiSentinelle(enemy, dt, dist);
        break;
      case 'target':
        this.aiTarget(enemy, dt);
        break;
      case 'boss':
        this.aiBoss(enemy, dt, dist);
        break;
    }
  }

  // Croisé : avance lentement derrière son bouclier et frappe à la masse (parryable).
  // Il se tourne lentement : le joueur peut le contourner pour frapper son flanc ou son dos.
  private aiCroise(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.28;
      enemy.telegraph = 0.45;
      this.moveGround(enemy, 0, 0, 0.4, dt);
      if (dist < 3.1 && enemy.stateTime > 0.52) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.damagePlayer(13, enemy);
        // Coup de masse : repousse le joueur.
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        this.player.vel.x += fx * 9;
        this.player.vel.z += fz * 9;
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.35 });
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 1.0), 2.2);
      } else if (enemy.stateTime > 0.85) {
        enemy.state = 'chase';
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.attackCd = 1.1;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    this.facePlayer(enemy, dt, 1.9);
    const sep = this.separation(enemy);
    const nx = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const nz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    const fx = Math.sin(enemy.yaw);
    const fz = Math.cos(enemy.yaw);
    // Il ne marche qu'épaule contre bouclier, vers l'avant : le prendre de flanc le ralentit.
    const adv = dist > 2.3 ? Math.max(0.25, fx * nx + fz * nz) : 0;
    this.moveGround(enemy, fx * adv + sep.x, fz * adv + sep.z, CFG.croise.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 5)) * 0.03;
    if (dist < 2.7 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  // Cible d'entraînement : orbite autour de son point d'apparition, en hauteur.
  private aiTarget(enemy: Enemy, dt: number): void {
    void dt;
    const c = enemy.spawnPoint;
    const rad = enemy.orbitR > 0 ? enemy.orbitR : 4;
    const spd = enemy.orbitSpeed !== 0 ? enemy.orbitSpeed : 0.6;
    const ph = enemy.anim * spd + enemy.hoverSeed;
    enemy.pos.x = c.x + Math.cos(ph) * rad;
    enemy.pos.z = c.z + Math.sin(ph) * rad * 0.85;
    enemy.pos.y = c.y + Math.sin(enemy.anim * 1.8 + enemy.hoverSeed) * 0.5;
    enemy.yaw = -ph;
    enemy.bobY = 0;
    enemy.vel.set(0, 0, 0);
  }

  private aiFilth(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = true;
      enemy.telegraph = 0.4;
      if (dist < 2.8 && enemy.stateTime > 0.34) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.damagePlayer(10, enemy);
        this.audio.play('bone', { volume: 0.7, pan: this.panFor(enemy.pos) });
        this.fx.blood(this.player.pos.clone().setY(this.player.pos.y + 1.2), new THREE.Vector3(0, 0.6, 0).normalize(), 8, 4);
      } else if (enemy.stateTime > 0.7) {
        enemy.state = 'chase';
        enemy.parryWindow = false;
      }
      this.moveGround(enemy, 0, 0, 2, dt);
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.25) {
        enemy.state = 'chase';
        enemy.attackCd = 0.7;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    this.facePlayer(enemy, dt, 12);
    const dir = this.tmp.set(this.player.pos.x - enemy.pos.x, 0, this.player.pos.z - enemy.pos.z);
    const sep = this.separation(enemy);
    if (dist > 0.001) {
      dir.x /= dist;
      dir.z /= dist;
    }
    dir.x += sep.x * 1.4;
    dir.z += sep.z * 1.4;
    this.moveGround(enemy, dir.x, dir.z, CFG.filth.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 11)) * 0.06;
    if (dist < 2.3 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('bone', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.3 });
    }
  }

  private aiStray(enemy: Enemy, dt: number, dist: number): void {
    this.rangeAi(enemy, dt, dist, {
      keepMin: 7,
      keepMax: 15,
      windup: 0.65,
      cd: 1.9,
      projectileSpeed: 17,
      damage: 9,
      predict: 0,
      color: 0xff7a3a,
      kind: 'orb',
    });
  }

  private aiSchism(enemy: Enemy, dt: number, dist: number): void {
    this.rangeAi(enemy, dt, dist, {
      keepMin: 6,
      keepMax: 13,
      windup: 0.45,
      cd: 1.4,
      projectileSpeed: 32,
      damage: 11,
      predict: 0.35,
      color: 0xffe27a,
      kind: 'orb',
    });
  }

  private aiSoldier(enemy: Enemy, dt: number, dist: number): void {
    this.rangeAi(enemy, dt, dist, {
      keepMin: 8,
      keepMax: 18,
      windup: 0.38,
      cd: 1.5,
      projectileSpeed: 40,
      damage: 8,
      predict: 0.25,
      color: 0xffb060,
      kind: 'orb',
      burst: 3,
    });
  }

  private aiSentry(enemy: Enemy, dt: number, dist: number): void {
    this.rangeAi(enemy, dt, dist, {
      keepMin: 10,
      keepMax: 30,
      windup: 1.05,
      cd: 2.8,
      projectileSpeed: 72,
      damage: 16,
      predict: 0.35,
      color: 0x8ad8ff,
      kind: 'orb',
      fireRange: 34,
    });
  }

  private aiDrone(enemy: Enemy, dt: number, dist: number): void {
    const ground = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
    const desiredY = ground + 2.2 + Math.sin(enemy.anim * 5 + enemy.hoverSeed) * 0.18;
    enemy.pos.y = damp(enemy.pos.y, desiredY, 6, dt);
    enemy.bobY = Math.sin(enemy.anim * 8) * 0.04;
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);

    if (enemy.state === 'windup') {
      enemy.telegraph = 0.5;
      enemy.parryWindow = false;
      if (enemy.stateTime > 0.38) {
        this.damageAreaPlayer(enemy.pos, 4, 26);
        this.fx.explosion(enemy.pos.clone(), 4);
        this.audio.play('explosion', { volume: 0.9, pan: this.panFor(enemy.pos) });
        enemy.die({
          point: enemy.pos.clone(),
          dir: new THREE.Vector3(0, 1, 0),
          headshot: false,
          source: 'environment',
        });
      }
      return;
    }

    const inv = 1 / Math.max(dist, 0.001);
    const speed = CFG.drone.speed * this.speedMul();
    const mx = (this.player.pos.x - enemy.pos.x) * inv * speed;
    const mz = (this.player.pos.z - enemy.pos.z) * inv * speed;
    enemy.pos.x += mx * dt;
    enemy.pos.z += mz * dt;
    const wall = this.world.pointSolid(enemy.pos.x, enemy.pos.y, enemy.pos.z, enemy.radius);
    if (wall) {
      enemy.pos.x -= mx * dt * 2;
      enemy.pos.z -= mz * dt * 2;
    }
    if (dist < 2.8 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 1.5 });
    }
  }

  private rangeAi(
    enemy: Enemy,
    dt: number,
    dist: number,
    opts: {
      keepMin: number;
      keepMax: number;
      windup: number;
      cd: number;
      projectileSpeed: number;
      damage: number;
      predict: number;
      color: number;
      kind: Projectile['kind'];
      burst?: number;
      fireRange?: number;
    },
  ): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > opts.windup * 0.55;
      enemy.telegraph = 0.6;
      this.moveGround(enemy, 0, 0, Math.min(0.6, CFG[enemy.type].speed), dt);
      if (enemy.stateTime >= opts.windup) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        const burst = opts.burst ?? 1;
        for (let i = 0; i < burst; i++) {
          const spread = (i - (burst - 1) / 2) * 0.08;
          this.shootAtPlayer(enemy, opts.projectileSpeed, opts.damage, opts.predict, opts.color, opts.kind, true, spread);
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.attackCd = opts.cd;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    let dirX = 0;
    let dirZ = 0;
    if (dist > 0.001 && this.canSee(enemy)) {
      const nx = (this.player.pos.x - enemy.pos.x) / dist;
      const nz = (this.player.pos.z - enemy.pos.z) / dist;
      if (dist > opts.keepMax) {
        dirX = nx;
        dirZ = nz;
      } else if (dist < opts.keepMin) {
        dirX = -nx;
        dirZ = -nz;
      } else {
        dirX = -nz * 0.6;
        dirZ = nx * 0.6;
      }
    }
    const sep = this.separation(enemy);
    this.moveGround(enemy, dirX + sep.x, dirZ + sep.z, CFG[enemy.type].speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3) * 0.03;
    if (dist < (opts.fireRange ?? 24) && enemy.attackCd <= 0 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.4 });
    }
  }

  private aiStreetcleaner(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 8);
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.25;
      enemy.telegraph = 0.5;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.0) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Jet de flamme court, parryable pendant le jet.
      enemy.parryWindow = enemy.stateTime < 0.5;
      enemy.telegraph = 0.4;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (dist < 6.5) {
        this.damagePlayer(16 * dt, enemy);
      }
      this.fx.sparks(
        enemy.pos.clone().setY(enemy.pos.y + 1.1),
        this.tmp.set(this.player.pos.x - enemy.pos.x, 0.1, this.player.pos.z - enemy.pos.z).normalize(),
        2,
        0xff8a30,
      );
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = 1.6;
      }
      return;
    }

    let dirX = 0;
    let dirZ = 0;
    if (dist > 3.6 && dist > 0.001) {
      dirX = (this.player.pos.x - enemy.pos.x) / dist;
      dirZ = (this.player.pos.z - enemy.pos.z) / dist;
    }
    const sep = this.separation(enemy);
    this.moveGround(enemy, dirX + sep.x, dirZ + sep.z, CFG.streetcleaner.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 6)) * 0.03;
    if (dist < 7 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('steam', { volume: 0.7, pan: this.panFor(enemy.pos) });
    }
  }

  private aiMalicious(enemy: Enemy, dt: number, dist: number): void {
    // Créature flottante : elle ne touche pas le sol, faible au visage.
    const desiredY = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z) + 3.4;
    enemy.pos.y = damp(enemy.pos.y, desiredY + Math.sin(enemy.anim * 1.4 + enemy.hoverSeed) * 0.25, 4, dt);
    enemy.bobY = Math.sin(enemy.anim * 2) * 0.08;
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);

    let mx = 0;
    let mz = 0;
    const mSpd = CFG.malicious.speed * this.speedMul();
    if (dist > 9) {
      const inv = 1 / Math.max(dist, 0.001);
      mx = (this.player.pos.x - enemy.pos.x) * inv * mSpd;
      mz = (this.player.pos.z - enemy.pos.z) * inv * mSpd;
    } else if (dist < 5) {
      const inv = 1 / Math.max(dist, 0.001);
      mx = -(this.player.pos.x - enemy.pos.x) * inv * mSpd * 0.7;
      mz = -(this.player.pos.z - enemy.pos.z) * inv * mSpd * 0.7;
    }
    enemy.pos.x += mx * dt;
    enemy.pos.z += mz * dt;
    // Collision simple avec les murs.
    const wall = this.world.pointSolid(enemy.pos.x, enemy.pos.y, enemy.pos.z, enemy.radius);
    if (wall) {
      enemy.pos.x -= mx * dt * 2;
      enemy.pos.z -= mz * dt * 2;
    }

    if (enemy.attackCd <= 0 && dist < 30) {
      const roll = Math.random();
      if (roll < 0.4) {
        this.startLaser(enemy);
        enemy.attackCd = 4.2;
      } else {
        this.shootAtPlayer(enemy, 15, 8, 0.15, 0xff9a4a, 'orb', true);
        enemy.attackCd = 2.2;
      }
    }
  }

  private aiCerberus(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 4);
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.35;
      enemy.telegraph = 0.7;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.85) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        enemy.velocityY = 13;
        const inv = 1 / Math.max(dist, 0.001);
        enemy.vel.x = (this.player.pos.x - enemy.pos.x) * inv * 8;
        enemy.vel.z = (this.player.pos.z - enemy.pos.z) * inv * 8;
        this.audio.play('sword', { volume: 0.6, pan: this.panFor(enemy.pos) });
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Retombée : AoE au sol.
      if (enemy.grounded && enemy.stateTime > 0.15) {
        this.damageAreaPlayer(enemy.pos, 6.5, 22);
        this.fx.ring(enemy.pos.clone(), 6.5);
        this.fx.explosion(enemy.pos.clone().setY(enemy.pos.y + 0.4), 3);
        this.audio.play('slam', { volume: 0.9, pan: this.panFor(enemy.pos) });
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.attackCd = 2.4;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    let dirX = 0;
    let dirZ = 0;
    if (dist > 3.2 && dist > 0.001) {
      dirX = (this.player.pos.x - enemy.pos.x) / dist;
      dirZ = (this.player.pos.z - enemy.pos.z) / dist;
    }
    this.moveGround(enemy, dirX, dirZ, CFG.cerberus.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 4)) * 0.04;
    if (dist < 7.5 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  // ------------------------------------------------------- nouvelles espèces (v1.16)
  // Guêpe : volante rapide qui tourne autour du joueur en hauteur et tire des rafales de deux dards.
  private aiGuepe(enemy: Enemy, dt: number, dist: number): void {
    const ground = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
    const desiredY = ground + 2.9 + Math.sin(enemy.anim * 3.1 + enemy.hoverSeed) * 0.35;
    enemy.pos.y = damp(enemy.pos.y, desiredY, 5, dt);
    enemy.bobY = Math.sin(enemy.anim * 15) * 0.035;
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);

    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.5;
      enemy.parryWindow = false;
      if (enemy.stateTime > 0.42) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        for (const off of [-0.085, 0.085]) {
          this.shootAtPlayer(enemy, 44, 7, 0.12, 0xffe070, 'orb', true, off, 0.8);
        }
        this.audio.play('revolver', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 2.1 });
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.attackCd = rand(1.9, 2.7);
      }
      return;
    }

    // Orbite : rejoint un point tournant autour du joueur ; un mur la fait repartir dans l'autre sens.
    enemy.orbitPhase += enemy.orbitDir * 1.15 * dt;
    const R = 8.5;
    const tx = this.player.pos.x + Math.cos(enemy.orbitPhase) * R;
    const tz = this.player.pos.z + Math.sin(enemy.orbitPhase) * R;
    const spd = CFG.guepe.speed * this.speedMul();
    const k = Math.min(1, 4.5 * dt);
    const stepX = clamp((tx - enemy.pos.x) * k, -spd * dt, spd * dt);
    const stepZ = clamp((tz - enemy.pos.z) * k, -spd * dt, spd * dt);
    enemy.pos.x += stepX;
    enemy.pos.z += stepZ;
    if (this.world.pointSolid(enemy.pos.x, enemy.pos.y, enemy.pos.z, enemy.radius)) {
      enemy.pos.x -= stepX;
      enemy.pos.z -= stepZ;
      enemy.orbitDir *= -1;
      enemy.orbitPhase += enemy.orbitDir * 0.6;
    }
    enemy.vel.set(stepX / Math.max(dt, 0.001), 0, stepZ / Math.max(dt, 0.001));
    if (enemy.attackCd <= 0 && dist < 28) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('buzz', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: rand(0.9, 1.15) });
    }
  }

  // Allume la mèche d'un Martyr (dégât reçu ou joueur à portée) : 1,1 s avant l'explosion.
  lightMartyrFuse(enemy: Enemy): void {
    if (enemy.type !== 'martyr' || enemy.fused || !enemy.alive) return;
    enemy.fused = true;
    enemy.fuse = Math.max(0.55, 1.1 * Math.sqrt(Math.max(0.5, this.bossRate())));
    enemy.telegraph = 0.7;
    this.audio.play('fuseLight', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: rand(0.92, 1.1) });
    this.fx.sparks(enemy.headPos, new THREE.Vector3(0, 1, 0), 8, 0xffa030);
  }

  // Explosion d'un Martyr : dégâts de zone au joueur ET aux autres ennemis (chaîne entre Martyrs).
  martyrBoom(enemy: Enemy): void {
    const pos = enemy.pos.clone().setY(enemy.pos.y + 0.9);
    this.fx.explosion(pos, 4.6);
    this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.2), 6);
    this.fx.flash(pos, 5.5);
    this.audio.play('explosion', { volume: 1, pan: this.panFor(enemy.pos) });
    const d = this.playerDist(enemy);
    this.player.addShake(0.4 * clamp(1 - d / 16, 0, 1));
    this.damageAreaPlayer(enemy.pos, 5.4, 24);
    for (const other of this.list) {
      if (other === enemy || !other.alive) continue;
      const dd = Math.hypot(other.pos.x - enemy.pos.x, other.pos.z - enemy.pos.z);
      if (dd > 5.2 + other.radius) continue;
      const dir = new THREE.Vector3(other.pos.x - enemy.pos.x, 0.4, other.pos.z - enemy.pos.z).normalize();
      other.takeDamage(
        22,
        { point: other.pos.clone().setY(other.pos.y + other.height * 0.5), dir, headshot: false, source: 'explosion' },
      );
      other.applyKnockback(dir, 9);
    }
  }

  // Martyr : avance lentement ; à portée, il allume sa mèche et explose après 1,1 s.
  private aiMartyr(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.fused) {
      enemy.fuse -= dt;
      enemy.telegraph = 0.7;
      enemy.bobY = 0.09 + Math.sin(enemy.anim * 34) * 0.05;
      const sep = this.separation(enemy);
      let dx = 0;
      let dz = 0;
      if (dist > 2.2) {
        dx = (this.player.pos.x - enemy.pos.x) / dist;
        dz = (this.player.pos.z - enemy.pos.z) / dist;
      }
      this.moveGround(enemy, dx + sep.x, dz + sep.z, CFG.martyr.speed * 0.4, dt);
      if (enemy.fuse <= 0) {
        this.martyrBoom(enemy);
        enemy.exploded = true;
        enemy.hp = 0;
        enemy.die({ point: enemy.pos.clone(), dir: new THREE.Vector3(0, 1, 0), headshot: false, source: 'environment' });
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    let dx = 0;
    let dz = 0;
    if (dist > 1.8) {
      dx = (this.player.pos.x - enemy.pos.x) / dist;
      dz = (this.player.pos.z - enemy.pos.z) / dist;
    }
    this.moveGround(enemy, dx + sep.x, dz + sep.z, CFG.martyr.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 6)) * 0.04;
    if (dist < 4.2 && enemy.attackCd <= 0) this.lightMartyrFuse(enemy);
  }

  // Baliste : garde ses distances, verrouille le joueur (ligne rouge) puis tire un trait perforant.
  private aiBallista(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 6);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      // Verrouillage : la visée suit le joueur 0,55 s, puis se fige (la ligne rouge prévient).
      enemy.parryWindow = false;
      enemy.telegraph = 0.6;
      enemy.bobY = 0;
      this.moveGround(enemy, 0, 0, 0, dt);
      const lockDur = 0.92 * Math.sqrt(Math.max(0.55, this.bossRate()));
      if (enemy.stateTime < lockDur * 0.6) {
        enemy.lockX = this.player.pos.x + this.player.vel.x * 0.12;
        enemy.lockZ = this.player.pos.z + this.player.vel.z * 0.12;
      }
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      if (enemy.stateTime < 0.75 || enemy.stateTime <= dt * 1.5) {
        // Ligne de visée : traçante rouge ténue re-tirée régulièrement.
        const from = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.36, enemy.pos.z);
        const to = new THREE.Vector3(enemy.lockX, this.player.pos.y + 1.0, enemy.lockZ);
        const dir = to.clone().sub(from);
        const len = dir.length() || 1;
        dir.divideScalar(len);
        const hit = this.world.raycast(from, dir, len + 30);
        const end = hit ? hit.point : from.clone().addScaledVector(dir, len + 30);
        this.fx.tracer(from, end, 0xff2030, 0.05, 0.03);
      }
      if (enemy.stateTime >= lockDur) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        // Tir hitscan le long du rail verrouillé.
        const from = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.36, enemy.pos.z);
        const aim = new THREE.Vector3(enemy.lockX - from.x, 0, enemy.lockZ - from.z);
        const flatLen = aim.length() || 1;
        aim.divideScalar(flatLen);
        const toward = aim.clone().multiplyScalar(70);
        const hit = this.world.raycast(from, toward.clone().normalize(), 70);
        const end = hit ? hit.point : from.clone().add(toward);
        this.fx.tracer(from, end, 0xff4050, 0.2, 0.05);
        this.fx.tracer(from, end, 0xffd0c0, 0.12, 0.02);
        this.fx.sparks(from, aim, 8, 0xff5060);
        this.audio.play('sniperShot', { volume: 0.95, pan: this.panFor(enemy.pos) });
        // Le trait blesse le joueur s'il coupe sa capsule (rayon 0,72 m) et qu'il n'est pas en dash.
        const px = this.player.pos.x - from.x;
        const pz = this.player.pos.z - from.z;
        const along = px * aim.x + pz * aim.z;
        if (along > 0 && along < 70) {
          const perp = Math.abs(px * aim.z - pz * aim.x);
          const pastWall = hit ? along <= Math.hypot(hit.point.x - from.x, hit.point.z - from.z) + 0.2 : true;
          if (perp < 0.72 && pastWall) this.damagePlayer(22, enemy);
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.65) {
        enemy.state = 'chase';
        enemy.attackCd = rand(2.9, 3.8);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    let dirX = 0;
    let dirZ = 0;
    if (dist > 0.001) {
      const nx = (this.player.pos.x - enemy.pos.x) / dist;
      const nz = (this.player.pos.z - enemy.pos.z) / dist;
      if (dist < 11 || !this.canSee(enemy)) {
        dirX = -nx;
        dirZ = -nz;
      } else if (dist > 24) {
        dirX = nx;
        dirZ = nz;
      } else {
        dirX = -nz * 0.55;
        dirZ = nx * 0.55;
      }
    }
    const sep = this.separation(enemy);
    this.moveGround(enemy, dirX + sep.x, dirZ + sep.z, CFG.ballista.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3) * 0.025;
    if (enemy.attackCd <= 0 && dist < 38 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      this.audio.play('sniperLock', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: rand(0.95, 1.08) });
    }
  }

  // Bélier : rabat la tête, charge en ligne droite et s'étourdit s'il frappe un mur.
  private aiBelier(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      enemy.telegraph = 0.7;
      // Il vise pendant la première moitié du télégraphe, puis la trajectoire est verrouillée.
      if (enemy.stateTime < 0.42) this.facePlayer(enemy, dt, 7);
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.02 + Math.sin(enemy.anim * 22) * 0.02;
      if (enemy.stateTime > 0.78) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.chargeDist = 0;
        enemy.chargeHit = false;
        const spd = 21 * Math.sqrt(Math.max(0.5, this.speedMul()));
        enemy.vel.set(Math.sin(enemy.yaw) * spd, 0, Math.cos(enemy.yaw) * spd);
        this.audio.play('ramCharge', { volume: 0.9, pan: this.panFor(enemy.pos), pitch: 0.8 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      enemy.velocityY -= 26 * dt;
      this.tmp.set(enemy.vel.x * dt, enemy.velocityY * dt, enemy.vel.z * dt);
      const res = { grounded: false, ceiling: false, wallX: 0, wallZ: 0 };
      this.world.moveBox(enemy.pos, enemy.radius, enemy.height, this.tmp, res);
      enemy.grounded = res.grounded;
      if (res.grounded && enemy.velocityY < 0) enemy.velocityY = 0;
      const wallHit = res.wallX !== 0 || res.wallZ !== 0;
      enemy.chargeDist += Math.hypot(enemy.vel.x, enemy.vel.z) * dt;
      enemy.yaw = Math.atan2(enemy.vel.x, enemy.vel.z);
      this.fx.steam(enemy.pos.clone().setY(enemy.pos.y + 0.2), 1);
      // Coup de corne au contact.
      if (!enemy.chargeHit && dist < enemy.radius + 1.2) {
        enemy.chargeHit = true;
        this.damagePlayer(20, enemy);
        const inv = 1 / Math.max(dist, 0.001);
        this.player.vel.x += (this.player.pos.x - enemy.pos.x) * inv * 13;
        this.player.vel.z += (this.player.pos.z - enemy.pos.z) * inv * 13;
        this.player.addShake(0.4);
        this.audio.play('ramHit', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: 1.25 });
      }
      if (wallHit) {
        // Mur : étourdi 2,4 s, la fenêtre pour le punir.
        const back = new THREE.Vector3(-enemy.vel.x, 0.5, -enemy.vel.z).normalize();
        enemy.vel.set(0, 0, 0);
        enemy.stunned = true;
        enemy.state = 'stunned';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.5), back, 18, 0xffc080);
        this.fx.ring(enemy.pos.clone(), 3.4);
        this.fx.decal(new THREE.Vector3(enemy.pos.x + back.x * 0.9, enemy.pos.y + 1.4, enemy.pos.z + back.z * 0.9), back, 1.6);
        this.audio.play('ramHit', { volume: 1.05, pan: this.panFor(enemy.pos), pitch: 0.8 });
        this.player.addShake(0.35);
        this.damageAreaPlayer(enemy.pos, 3.2, 12);
      } else if (enemy.chargeDist > 26 || enemy.stateTime > 1.5) {
        enemy.vel.set(0, 0, 0);
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.7) {
        enemy.state = 'chase';
        enemy.attackCd = rand(1.9, 2.8);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    this.facePlayer(enemy, dt, 3.2);
    const sep = this.separation(enemy);
    let dx = 0;
    let dz = 0;
    if (dist > 3.4 && dist > 0.001) {
      dx = (this.player.pos.x - enemy.pos.x) / dist;
      dz = (this.player.pos.z - enemy.pos.z) / dist;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.belier.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 5)) * 0.05;
    if (dist < 14 && enemy.attackCd <= 0 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('ramCharge', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 0.65 });
    }
  }

  // Tisseur : se tient à distance, invoque des Filths (deux au maximum) et un voile absorbe les tirs légers.
  private aiTisseur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 6);
    enemy.summonCd -= dt;
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.windupKind === 'shot' && enemy.stateTime > 0.3;
      enemy.telegraph = 0.55;
      this.moveGround(enemy, 0, 0, 0.3, dt);
      const dur = enemy.windupKind === 'summon' ? 0.95 : 0.62;
      if (enemy.windupKind === 'summon') {
        enemy.bobY = 0.05 + Math.sin(enemy.anim * 20) * 0.03;
      }
      if (enemy.stateTime >= dur) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        if (enemy.windupKind === 'summon') {
          this.tisseurSummon(enemy);
          enemy.summonCd = enemy.phase === 2 ? 5 : 6.5;
        } else {
          this.shootAtPlayer(enemy, 15, 8, 0.1, 0x9ad8ff, 'orb', true, 0, 1.05);
          enemy.attackCd = rand(2.2, 3);
        }
        enemy.windupKind = '';
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.45) enemy.state = 'chase';
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }

    let dirX = 0;
    let dirZ = 0;
    if (dist > 0.001) {
      const nx = (this.player.pos.x - enemy.pos.x) / dist;
      const nz = (this.player.pos.z - enemy.pos.z) / dist;
      if (dist < 9) {
        dirX = -nx;
        dirZ = -nz;
      } else if (dist > 17) {
        dirX = nx;
        dirZ = nz;
      } else {
        dirX = -nz * 0.5;
        dirZ = nx * 0.5;
      }
    }
    const sep = this.separation(enemy);
    this.moveGround(enemy, dirX + sep.x, dirZ + sep.z, CFG.tisseur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.04;

    const alive = this.summonedAlive(enemy);
    if (enemy.summonCd <= 0 && alive < 2 && dist < 34) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      enemy.windupKind = 'summon';
      this.audio.play('summon', { volume: 0.85, pan: this.panFor(enemy.pos) });
    } else if (enemy.attackCd <= 0 && dist < 28 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      enemy.windupKind = 'shot';
      this.audio.play('charge', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.15 });
    }
  }

  // Bombardier (v1.18) : mortier vivant. Il garde ses distances, recule si le joueur approche,
  // et sème des orbes qui tombent du plafond autour de la position visée (parables, retardées).
  private aiBombardier(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.6;
      enemy.parryWindow = false;
      enemy.bobY = Math.sin(enemy.stateTime * 26) * 0.05;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.55) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.bobY = 0;
        const spin = Math.random() * Math.PI * 2;
        for (let i = 0; i < 3; i++) {
          const a = spin + (i / 3) * Math.PI * 2;
          const r = i === 0 ? 0 : 2.4;
          const tx = this.player.pos.x + Math.cos(a) * r + this.player.vel.x * 0.25;
          const tz = this.player.pos.z + Math.sin(a) * r + this.player.vel.z * 0.25;
          this.spawnProjectile(
            new THREE.Vector3(tx, this.player.pos.y + 16, tz),
            new THREE.Vector3(0, -1, 0),
            13,
            13,
            true,
            'orb',
            0,
            0xffb050,
            1.1,
          );
        }
        this.audio.play('slam', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.5 });
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    let dx = 0;
    let dz = 0;
    if (dist > 0.001) {
      const ux = (this.player.pos.x - enemy.pos.x) / dist;
      const uz = (this.player.pos.z - enemy.pos.z) / dist;
      if (dist < 6) {
        // Trop près : il recule en trottinant.
        dx = -ux;
        dz = -uz;
      } else if (dist > 13) {
        dx = ux;
        dz = uz;
      } else {
        // À portée : il tourne autour du joueur.
        dx = -uz * enemy.orbitDir;
        dz = ux * enemy.orbitDir;
      }
    }
    const spd = CFG.bombardier.speed * this.speedMul() * (dist < 6 ? 1.25 : 1);
    const beforeX = enemy.pos.x;
    const beforeZ = enemy.pos.z;
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, spd, dt);
    if (dist < 6 && Math.hypot(enemy.pos.x - beforeX, enemy.pos.z - beforeZ) < spd * dt * 0.25) enemy.orbitDir *= -1;
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 5)) * 0.035;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  // Lameur (v1.18) : assassin qui se téléporte. Il disparaît, réapparaît à portée de lame,
  // arme sa frappe (parayable), puis se replie en se téléportant à nouveau.
  private aiLameur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      this.facePlayer(enemy, dt, 14);
      enemy.parryWindow = enemy.stateTime > 0.2;
      enemy.telegraph = 0.5;
      this.moveGround(enemy, 0, 0, 1.4, dt);
      if (enemy.stateTime > 0.55) {
        enemy.parryWindow = false;
        enemy.state = 'attack';
        enemy.stateTime = 0;
        if (dist < 3.6) {
          this.damagePlayer(16, enemy);
          this.audio.play('bone', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 1.5 });
          this.fx.blood(
            this.player.pos.clone().setY(this.player.pos.y + 1.2),
            new THREE.Vector3(0, 0.4, 1).normalize(),
            10,
            5,
          );
        }
        this.audio.play('sword', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.5 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.3) {
        // Repli : il se téléporte à distance s'il trouve un point libre.
        const ok = this.blinkEnemy(enemy, 9 + rand(0, 4), rand(0, Math.PI * 2));
        enemy.state = ok ? 'recover' : 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.4);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.25) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    this.facePlayer(enemy, dt, 9);
    const sep = this.separation(enemy);
    if (enemy.attackCd <= 0 && dist > 2.6) {
      // Frappe téléportée : il vise un point à 2,7 m du joueur, légèrement de biais.
      const a = Math.atan2(enemy.pos.x - this.player.pos.x, enemy.pos.z - this.player.pos.z) + rand(-0.9, 0.9);
      if (this.blinkEnemy(enemy, 2.7, a)) {
        enemy.state = 'windup';
        enemy.stateTime = 0;
        enemy.attackCd = 0.4;
        return;
      }
    }
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    const k = dist > 2.4 ? 1 : dist < 1.6 ? -0.6 : 0;
    this.moveGround(enemy, ux * k + sep.x, uz * k + sep.z, CFG.lameur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 9) * 0.03;
  }

  // Téléporte un ennemi sur un cercle autour du joueur (rayon, angle) si le point est libre.
  private blinkEnemy(enemy: Enemy, radius: number, angle: number): boolean {
    const px = this.player.pos.x + Math.sin(angle) * radius;
    const pz = this.player.pos.z + Math.cos(angle) * radius;
    const gy = this.world.groundAt(px, enemy.pos.y + 0.6, pz);
    if (Math.abs(gy - enemy.pos.y) > 2.2) return false;
    if (this.world.pointSolid(px, gy + 0.6, pz, enemy.radius)) return false;
    this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.0), new THREE.Vector3(0, 1, 0), 12, 0xb48aff);
    this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.2), 2.2);
    enemy.pos.set(px, gy, pz);
    enemy.velocityY = 0;
    this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.0), new THREE.Vector3(0, 1, 0), 12, 0xb48aff);
    this.audio.play('charge', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.7 });
    return true;
  }

  // Mineur (v1.21) : poseur de mines. Il approche, s'arrête pour lâcher une mine de cuivre au sol
  // (elle s'arme en 0,85 s puis explose au contact ou au bout de 18 s), puis se replie.
  private aiMineur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.4;
      enemy.parryWindow = false;
      enemy.bobY = Math.sin(enemy.stateTime * 24) * 0.05;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.bobY = 0;
        enemy.attackCd = rand(2.6, 3.6);
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.25) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 7.5) {
      dx = ux;
      dz = uz;
    } else if (dist < 4.2) {
      dx = -ux;
      dz = -uz;
    } else {
      // À portée de pose : il tourne autour du joueur.
      dx = -uz * enemy.orbitDir * 0.7;
      dz = ux * enemy.orbitDir * 0.7;
    }
    this.moveGround(enemy, dx + sep.x * 0.7, dz + sep.z * 0.7, CFG.mineur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 8) * 0.025;
    if (enemy.attackCd <= 0 && dist < 13) {
      // Pose la mine juste devant lui, entre lui et le joueur, si le sol est libre.
      const mx = enemy.pos.x + ux * 0.9;
      const mz = enemy.pos.z + uz * 0.9;
      const my = this.world.groundAt(mx, enemy.pos.y + 0.5, mz);
      if (Math.abs(my - enemy.pos.y) < 1.2 && !this.world.pointSolid(mx, my + 0.3, mz, 0.25)) {
        this.dropMine(mx, my, mz);
        enemy.state = 'windup';
        enemy.stateTime = 0;
        this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 0.6 });
      } else {
        enemy.attackCd = 0.5;
      }
    }
  }

  // BOBINE (v1.21) : télégraphie puis accroche un arc électrique continu sur le joueur. L'arc brûle
  // par à-coups de 5 dégâts toutes les 0,3 s tant que la ligne de vue tient et que la portée (16 m)
  // est respectée ; un pilier ou un dash suffit à s'en sortir.
  private aiBobine(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 6);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      enemy.telegraph = 0.55;
      enemy.bobY = Math.sin(enemy.stateTime * 30) * 0.04;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (this.canSee(enemy)) this.drawArcBeam(enemy, 0.07, 0.35);
      if (enemy.stateTime > 0.65) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        this.audio.play('charge', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.6 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Arc accroché : rompu si le joueur sort de portée ou passe derrière un mur.
      if (dist > 16.5 || !this.canSee(enemy)) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.4);
        this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.8 });
        this.moveGround(enemy, 0, 0, 0, dt);
        return;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 12) * 0.03;
      this.drawArcBeam(enemy, 0.16, 0.9);
      if (enemy.stateTime >= 0.3) {
        enemy.stateTime = 0;
        this.audio.play('beam', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: rand(1.3, 1.6) });
        this.fx.sparks(this.player.pos.clone().setY(this.player.pos.y + 1.1), new THREE.Vector3(0, 1, 0), 6, 0x5af0e0);
        this.damagePlayer(5, enemy);
        const p = this.partner;
        if (p && p.alive() && Math.hypot(p.pos.x - this.player.pos.x, p.pos.z - this.player.pos.z) < 2.6) {
          p.onDamage(5 * this.dmgMul(), enemy.pos.clone());
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.bobine.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 4) * 0.04;
    if (enemy.attackCd <= 0 && dist < 16 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.4 });
    }
  }

  // FOUISSEUR (v1.22) : file sous le sol (bosse de terre), verrouille la position du joueur, jaillit
  // à cet endroit dans un éclat de terre, puis reste exposé le temps de se replonger.
  private aiFouisseur(enemy: Enemy, dt: number, dist: number): void {
    const buried = -enemy.height * 0.82;
    if (enemy.state === 'spawn') {
      enemy.bobY = buried;
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      // Il affleure et trace le cercle d'alerte au point verrouillé.
      enemy.bobY = -enemy.height * 0.42;
      enemy.telegraph = 0.65;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (Math.floor(enemy.stateTime * 12) !== Math.floor((enemy.stateTime - dt) * 12)) {
        this.fx.ring(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.08, enemy.lockZ), 1.2 + (enemy.stateTime / 0.65) * 1.3);
      }
      if (enemy.stateTime > 0.65) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.bobY = 0;
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.5 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Jaillissement : il file au point verrouillé et éclate en arrivant.
      enemy.bobY = Math.sin(Math.min(1, enemy.stateTime / 0.28) * Math.PI) * 1.4;
      const dx = enemy.lockX - enemy.pos.x;
      const dz = enemy.lockZ - enemy.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.001) {
        const k = Math.min(1, (26 * dt) / d);
        enemy.pos.x += dx * k;
        enemy.pos.z += dz * k;
      }
      enemy.vel.set(0, 0, 0);
      if (d <= 0.6 || enemy.stateTime > 0.64) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.bobY = 0;
        const at = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.4, enemy.pos.z);
        this.fx.explosion(at, 2.2);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.12, enemy.pos.z), 2.8);
        this.fx.steam(at, 10);
        this.audio.play('slam', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: 1.0 });
        this.damageAreaPlayer(enemy.pos, 2.6, 15);
        const p = this.partner;
        if (p && p.alive() && Math.hypot(p.pos.x - enemy.pos.x, p.pos.z - enemy.pos.z) < 2.8) {
          p.onDamage(15 * this.dmgMul(), enemy.pos.clone());
        }
        enemy.attackCd = rand(2.6, 3.6);
      }
      return;
    }
    if (enemy.state === 'recover') {
      // Exposé : il rampe lentement en se replongeant.
      enemy.bobY = 0;
      const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
      const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
      this.moveGround(enemy, -ux * 0.5, -uz * 0.5, CFG.fouisseur.speed * 0.45, dt);
      if (enemy.stateTime > 1.0) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // Sous terre : il fonce vers le joueur puis choisit son point de jaillissement.
    enemy.bobY = buried + Math.sin(enemy.anim * 14) * 0.04;
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, ux + sep.x * 0.5, uz + sep.z * 0.5, CFG.fouisseur.speed, dt);
    if (enemy.attackCd <= 0 && dist < 12) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.fx.ring(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.1, enemy.lockZ), 0.8);
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  // SOSIE (v1.22) : avance masqué, frappe d'une lame courte parryable ; sa mort le dédouble en deux
  // sosies mineurs (7 PV), sauf s'il tombe d'une balle à la tête, d'une explosion ou de la railcannon.
  private aiSosie(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 8);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.35) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.14;
      enemy.telegraph = 0.38;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.38) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        if (dist < 3.0) {
          this.damagePlayer(enemy.gen === 0 ? 10 : 7, enemy);
          this.audio.play('bone', { volume: 0.6, pan: this.panFor(enemy.pos) });
          this.fx.blood(this.player.pos.clone().setY(this.player.pos.y + 1.1), new THREE.Vector3(0, 0.5, 0).normalize(), 6, 4);
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.22) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.0, 1.7);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, ux + sep.x * 0.6, uz + sep.z * 0.6, CFG.sosie.speed * (enemy.gen === 0 ? 1 : 1.2), dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 7)) * 0.04;
    if (dist < 2.7 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.25 });
    }
  }

  // AIMANT (v1.22) : télégraphie puis ouvre un champ qui tire le joueur vers lui et le brûle par
  // petites touches ; le champ se rompt hors de vue, à portée ou au contact ; il reste immobile.
  // HARPON (v1.26) : contrôle. Garde 7 à 13 m, télégraphie 0,8 s (trait de visée rouge et anneau qui se
  // referme sur lui), puis ferre le joueur et le tire vers lui à 5,5 m/s pendant 1 s (6 dégâts à
  // l'accroche). Le dash casse la corde ; un mur entre les deux la coupe aussi.
  private aiHarpon(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 6);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (dist < 18 && this.canSee(enemy)) {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.3, enemy.pos.z),
          new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.9, this.player.pos.z),
          0xff6a4a,
          0.1,
          0.06,
        );
      }
      if (enemy.stateTime >= 0.8) {
        const grabbed = dist < 15 && this.canSee(enemy) && !this.player.dashing;
        enemy.state = 'attack';
        enemy.stateTime = 0;
        if (grabbed) {
          this.damagePlayer(6, enemy);
          this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.6 });
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.3, enemy.pos.z), 1.2);
        } else {
          enemy.state = 'recover';
          enemy.attackCd = 2.2;
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const dx = enemy.pos.x - this.player.pos.x;
      const dz = enemy.pos.z - this.player.pos.z;
      const d = Math.hypot(dx, dz);
      const broken = this.player.dashing || d < 1.6 || enemy.stateTime >= 1.0 || !this.canSee(enemy);
      if (broken) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = this.player.dashing ? 2.6 : 2.2;
        this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.4 });
        return;
      }
      const nx = this.player.pos.x + (dx / d) * 5.5 * dt;
      const nz = this.player.pos.z + (dz / d) * 5.5 * dt;
      if (!this.world.pointSolid(nx, this.player.pos.y + 0.9, nz, 0.34)) {
        this.player.pos.x = nx;
        this.player.pos.z = nz;
      }
      if (Math.floor(enemy.stateTime * 14) !== Math.floor((enemy.stateTime - dt) * 14)) {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.3, enemy.pos.z),
          this.player.pos.clone().setY(this.player.pos.y + 1.1),
          0xff8a5a,
          0.16,
          0.08,
        );
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.harpon.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3) * 0.05;
    if (enemy.attackCd <= 0 && dist < 14 && dist > 3 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  // PENDU (v1.26) : rampe au plafond au-dessus du joueur, télégraphie 0,7 s (cercle au sol de 2,2 m à
  // son aplomb), se laisse tomber (14 dégâts dans le cercle), reste au sol 1,2 s puis remonte.
  private aiPendu(enemy: Enemy, dt: number, dist: number): void {
    const ground = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.3, enemy.pos.z);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    // Plafond au-dessus de lui, recalculé à chaque image (la bête suit le joueur de salle en salle).
    const upFrom = Math.max(enemy.pos.y, this.player.pos.y) + 1.5;
    const up = this.world.raycast(new THREE.Vector3(enemy.pos.x, upFrom, enemy.pos.z), new THREE.Vector3(0, 1, 0), 40);
    const ceil = up ? up.point.y : Math.max(enemy.pos.y, this.player.pos.y) + 8;
    enemy.ceilY = ceil;
    const perch = Math.max(ground + 3, ceil - 2.0);
    if (enemy.state === 'windup') {
      enemy.pos.x = damp(enemy.pos.x, enemy.lockX, 14, dt);
      enemy.pos.z = damp(enemy.pos.z, enemy.lockZ, 14, dt);
      enemy.pos.y = perch;
      enemy.vel.set(0, 0, 0);
      if (enemy.stateTime >= 0.7) {
        enemy.pos.x = enemy.lockX;
        enemy.pos.z = enemy.lockZ;
        enemy.state = 'attack';
        enemy.stateTime = 0;
        this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.5 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      enemy.pos.x = enemy.lockX;
      enemy.pos.z = enemy.lockZ;
      enemy.pos.y -= 24 * dt;
      if (enemy.pos.y <= ground) {
        enemy.pos.y = ground;
        enemy.velocityY = 0;
        const d = Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
        if (d < 2.2 && this.player.pos.y < enemy.pos.y + 1.6) this.damagePlayer(14, enemy);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, ground + 0.08, enemy.pos.z), 2.4);
        this.audio.play('slam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.1 });
        this.player.addShake(0.18);
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.2, 3.0);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 1.2) {
        enemy.state = 'idle';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'idle') {
      // Remontée au plafond.
      enemy.pos.y = Math.min(perch, enemy.pos.y + 8 * dt);
      enemy.vel.set(0, 0, 0);
      if (enemy.pos.y >= perch - 0.02) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // 'chase' : collé au plafond, glisse au-dessus du joueur.
    enemy.pos.y = perch;
    enemy.vel.set(0, 0, 0);
    const dx = this.player.pos.x - enemy.pos.x;
    const dz = this.player.pos.z - enemy.pos.z;
    const d2 = Math.hypot(dx, dz);
    if (d2 > 0.01) {
      const step = Math.min(d2, CFG.pendu.speed * dt);
      const nx = enemy.pos.x + (dx / d2) * step;
      const nz = enemy.pos.z + (dz / d2) * step;
      if (!this.world.pointSolid(nx, perch + 0.3, nz, 0.4)) {
        enemy.pos.x = nx;
        enemy.pos.z = nz;
      }
    }
    enemy.yaw = Math.atan2(dx, dz);
    enemy.bobY = 0;
    if (d2 < 1.3 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
    void dist;
  }

  // RICOCHEUR (v1.26) : garde 9 à 15 m, télégraphie 0,55 s, puis tire une orbe rapide (8 dégâts,
  // 15 m/s, parryable) qui rebondit jusqu'à 3 fois sur les murs et le décor.
  private aiRicocheur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.55) {
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY - 0.1, enemy.pos.z);
        const dir = new THREE.Vector3(
          this.player.pos.x - origin.x,
          this.player.pos.y + 1.0 - origin.y,
          this.player.pos.z - origin.z,
        ).normalize();
        this.spawnProjectile(origin.clone(), dir, 8, 15, true, 'orb', 0, 0x5affc0, 1.05, 3);
        this.audio.play('shotgun', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.3 });
        this.fx.ring(origin, 0.9);
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.0, 2.8);
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.35) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.55;
      dz = ux * enemy.orbitDir * 0.55;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.ricocheur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.4) * 0.06;
    if (enemy.attackCd <= 0 && dist < 22 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.1 });
    }
  }

  // RAFALE (v1.29) : garde 9 à 15 m, télégraphie 0,8 s puis lâche trois orbes parables (0,16 s d'écart).
  private aiRafale(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.8;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.8) {
        this.rafaleShot(enemy);
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.0);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      // Deuxième et troisième orbe de la rafale.
      if (enemy.stateTime >= 0.16 && enemy.stateTime - dt < 0.16) this.rafaleShot(enemy);
      if (enemy.stateTime >= 0.32 && enemy.stateTime - dt < 0.32) this.rafaleShot(enemy);
      if (enemy.stateTime > 0.55) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.rafale.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.4) * 0.05;
    if (enemy.attackCd <= 0 && dist < 22 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.35 });
    }
  }

  private rafaleShot(enemy: Enemy): void {
    const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY - 0.1, enemy.pos.z);
    const dir = new THREE.Vector3(
      this.player.pos.x - origin.x,
      this.player.pos.y + 1.0 - origin.y,
      this.player.pos.z - origin.z,
    ).normalize();
    this.spawnProjectile(origin.clone(), dir, 5, 17, true, 'orb', 0, 0xffb050, 1.0, 0);
    this.audio.play('shotgun', { volume: 0.38, pan: this.panFor(enemy.pos), pitch: 1.5 });
    this.fx.ring(origin, 0.7);
  }

  // SOURICIÈRE (v1.29) : garde 5 à 9 m, verrouille le sol sous le joueur (0,9 s), y arme un piège de 2 m.
  private aiSouriciere(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 6);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.9) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        this.plantZoneField(enemy, { r: 2.0, dur: 7, dmg: 10, color: 0xffb040 });
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 9) {
      dx = ux;
      dz = uz;
    } else if (dist < 5) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.55;
      dz = ux * enemy.orbitDir * 0.55;
    }
    this.moveGround(enemy, dx + sep.x * 0.7, dz + sep.z * 0.7, CFG.souriciere.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 4.2)) * 0.05;
    if (enemy.attackCd <= 0 && dist < 12 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      let tx = this.player.pos.x - enemy.pos.x;
      let tz = this.player.pos.z - enemy.pos.z;
      const len = Math.hypot(tx, tz);
      if (len > 8) {
        tx = (tx / len) * 8;
        tz = (tz / len) * 8;
      }
      enemy.lockX = enemy.pos.x + tx;
      enemy.lockZ = enemy.pos.z + tz;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  // BOUCLIER (v1.29) : avance derrière son pavois de flanc droit (bloque les tirs venant de droite),
  // frappe au contact (parryable). Il tourne lentement : le flanc gauche et le dos restent nus.
  private aiBouclier(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.3;
      enemy.telegraph = 0.5;
      this.moveGround(enemy, 0, 0, 0.4, dt);
      if (dist < 2.9 && enemy.stateTime > 0.55) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.damagePlayer(9, enemy);
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        this.player.vel.x += fx * 6;
        this.player.vel.z += fz * 6;
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.05 });
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 1.0), 2.2);
      } else if (enemy.stateTime > 0.9) {
        enemy.state = 'chase';
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.attackCd = 1.2;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    this.facePlayer(enemy, dt, 1.5);
    const sep = this.separation(enemy);
    const nx = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const nz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    const fx = Math.sin(enemy.yaw);
    const fz = Math.cos(enemy.yaw);
    const adv = dist > 2.4 ? Math.max(0.25, fx * nx + fz * nz) : 0;
    this.moveGround(enemy, fx * adv + sep.x, fz * adv + sep.z, CFG.bouclier.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 4)) * 0.03;
    if (dist < 2.8 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  // SOUFFLET (v1.29) : approche à 4,5–7 m, télégraphie 0,8 s, puis souffle 4 dégâts et repousse de 15 m/s
  // dans un cône frontal de 6 m. Le souffle ne porte que devant.
  private aiSoufflet(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 6);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.8;
      this.facePlayer(enemy, dt, 7);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.45 });
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 1.0), 5.4);
        const dx = this.player.pos.x - enemy.pos.x;
        const dz = this.player.pos.z - enemy.pos.z;
        const len = Math.max(dist, 0.001);
        const facing = Math.sin(enemy.yaw) * dx + Math.cos(enemy.yaw) * dz;
        if (dist < 6.2 && facing > -0.6 * len) {
          this.damagePlayer(4, enemy);
          this.player.vel.x += (dx / len) * 15;
          this.player.vel.z += (dz / len) * 15;
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 7) {
      dx = ux;
      dz = uz;
    } else if (dist < 4.5) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.7, dz + sep.z * 0.7, CFG.soufflet.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.07;
    if (enemy.attackCd <= 0 && dist < 8 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.75 });
    }
  }

  // JOUTEUR (v1.31) : chargeur en ligne droite. Il vise 0,7 s (l'axe se verrouille à 0,42 s), puis
  // charge droit sur 24 m à 21 m/s : 16 dégâts au contact. Un mur l'arrête net ; il récupère 0,9 s.
  private aiJouteur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      enemy.telegraph = 0.7;
      if (enemy.stateTime < 0.42) this.facePlayer(enemy, dt, 8);
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.02 + Math.sin(enemy.anim * 24) * 0.025;
      if (enemy.stateTime > 0.7) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.chargeDist = 0;
        enemy.chargeHit = false;
        const spd = 21 * Math.sqrt(Math.max(0.5, this.speedMul()));
        enemy.vel.set(Math.sin(enemy.yaw) * spd, 0, Math.cos(enemy.yaw) * spd);
        this.audio.play('ramCharge', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 1.05 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      enemy.velocityY -= 26 * dt;
      this.tmp.set(enemy.vel.x * dt, enemy.velocityY * dt, enemy.vel.z * dt);
      const res = { grounded: false, ceiling: false, wallX: 0, wallZ: 0 };
      this.world.moveBox(enemy.pos, enemy.radius, enemy.height, this.tmp, res);
      enemy.grounded = res.grounded;
      if (res.grounded && enemy.velocityY < 0) enemy.velocityY = 0;
      const wallHit = res.wallX !== 0 || res.wallZ !== 0;
      enemy.chargeDist += Math.hypot(enemy.vel.x, enemy.vel.z) * dt;
      enemy.yaw = Math.atan2(enemy.vel.x, enemy.vel.z);
      this.fx.steam(enemy.pos.clone().setY(enemy.pos.y + 0.25), 1);
      if (!enemy.chargeHit && dist < enemy.radius + 1.3) {
        enemy.chargeHit = true;
        this.damagePlayer(16, enemy);
        const inv = 1 / Math.max(dist, 0.001);
        this.player.vel.x += (this.player.pos.x - enemy.pos.x) * inv * 13;
        this.player.vel.z += (this.player.pos.z - enemy.pos.z) * inv * 13;
        this.player.addShake(0.35);
        this.audio.play('ramHit', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 1.35 });
      }
      if (wallHit || enemy.chargeDist > 24 || enemy.stateTime > 1.4) {
        enemy.vel.set(0, 0, 0);
        enemy.state = 'recover';
        enemy.stateTime = 0;
        if (wallHit) {
          const back = new THREE.Vector3(-Math.sin(enemy.yaw), 0.4, -Math.cos(enemy.yaw)).normalize();
          this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.4), back, 12, 0xd0b0ff);
          this.fx.ring(enemy.pos.clone(), 2.4);
          this.audio.play('ramHit', { volume: 0.9, pan: this.panFor(enemy.pos), pitch: 0.95 });
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.9) {
        enemy.state = 'chase';
        enemy.attackCd = rand(2.2, 3.0);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    this.facePlayer(enemy, dt, 4.5);
    const sep = this.separation(enemy);
    let dx = 0;
    let dz = 0;
    if (dist > 4.5 && dist > 0.001) {
      dx = (this.player.pos.x - enemy.pos.x) / dist;
      dz = (this.player.pos.z - enemy.pos.z) / dist;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.jouteur.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 5.6)) * 0.05;
    if (dist < 16 && enemy.attackCd <= 0 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('ramCharge', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  // JETEUR (v1.31) : tireur en cloche. Il garde 8 à 14 m, verrouille le sol sous le joueur (0,8 s),
  // puis lance une orbe qui retombe sur le cercle 1,05 s plus tard : 12 dégâts dans 2,2 m.
  private aiJeteur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.8;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.8) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY + 0.35, enemy.pos.z);
        const target = new THREE.Vector3(enemy.lockX, gy + 0.1, enemy.lockZ);
        this.dropLob(origin, target, 1.05, 2.2, 12, 0xffa040);
        enemy.state = 'attack';
        enemy.stateTime = 0;
        this.audio.play('shotgun', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.8 });
        this.fx.ring(origin, 0.9);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.9) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.2);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.jeteur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.06;
    if (enemy.attackCd <= 0 && dist < 20 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      let tx = this.player.pos.x;
      let tz = this.player.pos.z;
      const ddx = tx - enemy.pos.x;
      const ddz = tz - enemy.pos.z;
      const len = Math.hypot(ddx, ddz);
      if (len > 16) {
        tx = enemy.pos.x + (ddx / len) * 16;
        tz = enemy.pos.z + (ddz / len) * 16;
      }
      enemy.lockX = tx;
      enemy.lockZ = tz;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
    }
  }

  // Orbe en cloche du JETEUR : vol balistique (chute 18 m/s²) puis explosion de zone au sol.
  private dropLob(origin: THREE.Vector3, target: THREE.Vector3, flight: number, radius: number, damage: number, color: number): void {
    let lob = this.lobs.find((l) => !l.active);
    if (!lob) {
      if (this.lobs.length >= 8) {
        lob = this.lobs.reduce((a, b) => (a.t / a.flight > b.t / b.flight ? a : b));
      } else {
        this.ensureLobPool(this.lobs.length + 1);
        lob = this.lobs[this.lobs.length - 1];
      }
      if (!lob) return;
    }
    const g = 18;
    lob.active = true;
    lob.pos.copy(origin);
    lob.t = 0;
    lob.flight = flight;
    lob.radius = radius;
    lob.damage = damage;
    lob.tx = target.x;
    lob.tz = target.z;
    lob.vel.set(
      (target.x - origin.x) / flight,
      (target.y - origin.y + 0.5 * g * flight * flight) / flight,
      (target.z - origin.z) / flight,
    );
    (lob.mesh.material as THREE.MeshBasicMaterial).color.setHex(color);
    lob.mesh.visible = true;
    lob.mesh.position.copy(origin);
  }

  // Pool d'orbes en cloche (géométrie partagée, 8 emplacements au plus) : utilisé par le JETEUR et par l'affichage invité.
  private ensureLobPool(count: number): void {
    if (!this.lobGeo) this.lobGeo = new THREE.SphereGeometry(0.34, 10, 8);
    while (this.lobs.length < Math.min(8, count)) {
      const mesh = new THREE.Mesh(
        this.lobGeo,
        new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.95 }),
      );
      mesh.visible = false;
      this.scene.add(mesh);
      this.lobs.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        t: 0,
        flight: 0,
        radius: 0,
        damage: 0,
        tx: 0,
        tz: 0,
        mesh,
      });
    }
  }

  private clearLobs(): void {
    for (const lob of this.lobs) {
      lob.active = false;
      lob.mesh.visible = false;
    }
    for (const tgt of this.remoteLobTargets) tgt.active = false;
    for (const ring of this.guestLobRings) ring.visible = false;
  }

  /** COOP hôte : orbes en cloche du JETEUR en vol (x, y, z, altitude comprise, cible x, cible z, rayon) pour l'invité. */
  netSnapshotLobs(): number[] {
    const out: number[] = [];
    for (const lob of this.lobs) {
      if (!lob.active) continue;
      out.push(
        Math.round(lob.pos.x * 100) / 100,
        Math.round(lob.pos.y * 100) / 100,
        Math.round(lob.pos.z * 100) / 100,
        Math.round(lob.tx * 100) / 100,
        Math.round(lob.tz * 100) / 100,
        lob.radius,
      );
    }
    return out;
  }

  /** COOP invité : orbes en cloche de l'hôte — affichage seul (orbe en vol + cercle d'impact), aucun dégât local. */
  netApplyLobs(flat: number[]): void {
    if (!this.netGuest) return;
    const low = (this.fx as unknown as { quality?: string }).quality === 'low';
    const n = Math.min(8, Math.floor(flat.length / 6));
    if (n > 0) this.ensureLobPool(n);
    for (let i = 0; i < n; i++) {
      const lob = this.lobs[i]!;
      const tgt = (this.remoteLobTargets[i] ??= { x: 0, y: 0, z: 0, tx: 0, tz: 0, r: 0, active: false });
      tgt.x = flat[i * 6]!;
      tgt.y = flat[i * 6 + 1]!;
      tgt.z = flat[i * 6 + 2]!;
      tgt.tx = flat[i * 6 + 3]!;
      tgt.tz = flat[i * 6 + 4]!;
      tgt.r = flat[i * 6 + 5]!;
      if (!tgt.active) {
        tgt.active = true;
        lob.pos.set(tgt.x, tgt.y, tgt.z);
        lob.mesh.position.copy(lob.pos);
      }
      lob.active = true;
      lob.tx = tgt.tx;
      lob.tz = tgt.tz;
      lob.radius = tgt.r;
      (lob.mesh.material as THREE.MeshBasicMaterial).color.setHex(0xffa040);
      lob.mesh.visible = !low;
    }
    for (let i = n; i < this.remoteLobTargets.length; i++) this.remoteLobTargets[i]!.active = false;
    for (let i = n; i < this.lobs.length; i++) {
      this.lobs[i]!.active = false;
      this.lobs[i]!.mesh.visible = false;
    }
  }

  // COOP invité : interpole les orbes en cloche de l'hôte et dessine leur cercle d'impact au sol.
  private netUpdateLobsRemote(dt: number): void {
    if (!this.netGuest) return;
    const low = (this.fx as unknown as { quality?: string }).quality === 'low';
    const k = 1 - Math.exp(-16 * dt);
    const now = performance.now();
    let ri = 0;
    for (let i = 0; i < this.remoteLobTargets.length; i++) {
      const tgt = this.remoteLobTargets[i]!;
      const lob = this.lobs[i];
      if (!tgt.active || !lob) continue;
      if (!lob.active) {
        lob.active = true;
        lob.pos.set(tgt.x, tgt.y, tgt.z);
      }
      const dx = tgt.x - lob.pos.x;
      const dy = tgt.y - lob.pos.y;
      const dz = tgt.z - lob.pos.z;
      if (dx * dx + dy * dy + dz * dz > 9) lob.pos.set(tgt.x, tgt.y, tgt.z);
      else {
        lob.pos.x += dx * k;
        lob.pos.y += dy * k;
        lob.pos.z += dz * k;
      }
      lob.mesh.position.copy(lob.pos);
      lob.mesh.scale.setScalar(1 + Math.sin(now * 0.024 + i) * 0.12);
      lob.mesh.visible = !low;
      if (low) continue;
      let ring = this.guestLobRings[ri];
      if (!ring) {
        if (!this.guestRingGeo) this.guestRingGeo = new THREE.RingGeometry(0.82, 1, 36);
        ring = new THREE.Mesh(
          this.guestRingGeo,
          new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false }),
        );
        ring.rotation.x = -Math.PI / 2;
        ring.frustumCulled = false;
        ring.renderOrder = 2;
        this.scene.add(ring);
        this.guestLobRings.push(ring);
      }
      const gy = this.world.groundAt(tgt.tx, Math.max(tgt.y, 0.5), tgt.tz);
      (ring.material as THREE.MeshBasicMaterial).color.setHex(0xffe08a);
      ring.position.set(tgt.tx, gy + 0.1, tgt.tz);
      ring.scale.set(tgt.r, tgt.r, 1);
      ring.visible = true;
      ri++;
    }
    for (let i = ri; i < this.guestLobRings.length; i++) this.guestLobRings[i]!.visible = false;
  }

  private updateLobs(dt: number): void {
    if (this.netGuest) return;
    const g = 18;
    for (const lob of this.lobs) {
      if (!lob.active) continue;
      lob.t += dt;
      lob.vel.y -= g * dt;
      lob.pos.addScaledVector(lob.vel, dt);
      lob.mesh.position.copy(lob.pos);
      lob.mesh.scale.setScalar(1 + Math.sin(lob.t * 24) * 0.12);
      const gy = this.world.groundAt(lob.pos.x, Math.max(lob.pos.y, 0.5), lob.pos.z);
      if (lob.t >= lob.flight || lob.pos.y <= gy + 0.26) {
        const ix = lob.pos.x;
        const iz = lob.pos.z;
        lob.active = false;
        lob.mesh.visible = false;
        const hit = new THREE.Vector3(ix, gy + 0.4, iz);
        this.fx.explosion(hit, 2.2);
        this.fx.ring(new THREE.Vector3(ix, gy + 0.12, iz), lob.radius * 1.7);
        this.fx.flash(hit, 3.0);
        this.audio.play('explosion', { volume: 0.6, pan: this.panFor(hit), pitch: 1.15 });
        const pd = Math.hypot(this.player.pos.x - ix, this.player.pos.z - iz);
        if (pd < 3.2) this.player.addShake(0.18 * clamp(1 - pd / 6, 0, 1));
        if (this.player.isAlive() && pd <= lob.radius && Math.abs(this.player.pos.y - gy) < 2.4) {
          this.player.takeDamage(lob.damage * this.dmgMul() * (0.65 + 0.35 * (1 - pd / lob.radius)), hit);
        }
        const p = this.partner;
        if (p && p.alive() && Math.hypot(p.pos.x - ix, p.pos.z - iz) <= lob.radius) {
          p.onDamage(lob.damage * this.dmgMul() * 0.8, hit.clone());
        }
      }
    }
  }

  // REMPART (v1.32) : tireur à pavois. Il garde 9 à 15 m, pavois frontal levé, charge 1,4 s (la visée se fige
  // à 0,9 s, rayon bleu et anneau qui se referme), tire une orbe lourde (16 dégâts, 22 m/s, parable), puis
  // surchauffe 1,7 s : le pavois s'ouvre et tous les tirs passent. Recharge 2,8 à 3,6 s.
  private aiRempart(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      enemy.telegraph = 1.4;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime < 0.9) this.facePlayer(enemy, dt, 9);
      enemy.bobY = 0.015 + Math.sin(enemy.anim * 20) * 0.012;
      if (enemy.stateTime > 0.55) {
        const from = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY + 0.1, enemy.pos.z);
        const to = new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z);
        this.fx.tracer(from, to, 0x8ad8ff, 0.035, 0.055);
      }
      if (enemy.stateTime >= 1.4) {
        const origin = new THREE.Vector3(
          enemy.pos.x + Math.sin(enemy.yaw) * 0.72,
          enemy.pos.y + enemy.headY + 0.1,
          enemy.pos.z + Math.cos(enemy.yaw) * 0.72,
        );
        const target = this.player.pos.clone().setY(this.player.pos.y + 1.0);
        target.x += this.player.vel.x * 0.15;
        target.z += this.player.vel.z * 0.15;
        const dir = target.sub(origin).normalize();
        this.spawnProjectile(origin, dir, 16, 22, true, 'orb', 0, 0x8ad8ff, 1.45);
        this.audio.play('shotgun', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.95 });
        this.fx.ring(origin, 1.1);
        this.fx.flash(origin, 2.2);
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    if (enemy.state === 'recover') {
      enemy.telegraph = 0;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 26) * 0.02;
      if (enemy.stateTime > 1.7) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.rempart.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.8) * 0.04;
    if (enemy.attackCd <= 0 && dist < 22 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  // VENTOUSE (v1.32) : bête rampante qui saute et se colle au joueur (télégraphe 0,35 s, cercle au sol), puis
  // allume sa mèche : 1,1 s avant une explosion de 3,4 m (18 dégâts). Un dash la décroche (elle retombe,
  // étourdie 0,9 s) ; l'abattre pendant qu'elle est collée l'empêche d'exploser. L'explosion blesse les ennemis.
  private aiVentouse(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.35;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.02 + Math.sin(enemy.anim * 30) * 0.03;
      if (enemy.stateTime >= 0.35) {
        if (dist <= 4.6 && this.player.isAlive()) {
          enemy.state = 'attack';
          enemy.stateTime = 0;
          enemy.fused = true;
          enemy.fuse = Math.max(0.6, 1.1 * Math.sqrt(Math.max(0.5, this.bossRate())));
          enemy.vel.set(0, 0, 0);
          enemy.telegraph = 0.5;
          this.audio.play('fuseLight', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 1.25 });
          this.fx.sparks(enemy.headPos, new THREE.Vector3(0, 1, 0), 8, 0xffe070);
        } else {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.attackCd = rand(1.5, 2.1);
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Collée au torse du joueur : elle le suit pendant que la mèche brûle.
      enemy.telegraph = 0.4;
      enemy.fuse -= dt;
      enemy.vel.set(0, 0, 0);
      const a = enemy.id * 1.7 + enemy.stateTime * 2.4;
      const px = this.player.pos.x + Math.cos(a) * 0.56;
      const pz = this.player.pos.z + Math.sin(a) * 0.56;
      enemy.pos.set(px, this.player.pos.y + 0.82 + Math.sin(enemy.anim * 30) * 0.03, pz);
      enemy.yaw = Math.atan2(this.player.pos.x - px, this.player.pos.z - pz);
      enemy.bobY = 0;
      if (this.player.dashing || !this.player.isAlive()) {
        // Dash (ou joueur à terre) : elle lâche prise et retombe au sol, étourdie 0,9 s.
        enemy.fused = false;
        enemy.fuse = 0;
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.8, 2.4);
        const ax = px - this.player.pos.x;
        const az = pz - this.player.pos.z;
        const al = Math.hypot(ax, az) || 1;
        enemy.pos.x = this.player.pos.x + (ax / al) * 2.0;
        enemy.pos.z = this.player.pos.z + (az / al) * 2.0;
        enemy.pos.y = this.world.groundAt(enemy.pos.x, this.player.pos.y + 1.2, enemy.pos.z);
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.15), 1.4);
        this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.5 });
        return;
      }
      if (enemy.fuse <= 0) this.ventouseBoom(enemy);
      return;
    }
    if (enemy.state === 'recover') {
      enemy.fused = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 24) * 0.02;
      if (enemy.stateTime > 0.9) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.1);
      }
      return;
    }
    this.facePlayer(enemy, dt, 10);
    const sep = this.separation(enemy);
    let dx = 0;
    let dz = 0;
    if (dist > 1.4) {
      dx = (this.player.pos.x - enemy.pos.x) / dist;
      dz = (this.player.pos.z - enemy.pos.z) / dist;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.ventouse.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 9)) * 0.05;
    if (dist < 3.6 && enemy.attackCd <= 0 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.35 });
    }
  }

  // Explosion de la VENTOUSE collée : 18 dégâts de zone (3,4 m) au joueur, au coéquipier et aux autres ennemis (20).
  private ventouseBoom(enemy: Enemy): void {
    const pos = enemy.pos.clone();
    const ground = this.world.groundAt(pos.x, Math.max(pos.y, 0.5), pos.z);
    const hit = new THREE.Vector3(pos.x, ground + 0.9, pos.z);
    this.fx.explosion(hit, 3.6);
    this.fx.ring(new THREE.Vector3(pos.x, ground + 0.15, pos.z), 4.4);
    this.fx.flash(hit, 4.2);
    this.audio.play('explosion', { volume: 0.9, pan: this.panFor(pos), pitch: 1.05 });
    const pd = Math.hypot(this.player.pos.x - pos.x, this.player.pos.z - pos.z);
    if (pd < 3.6) this.player.addShake(0.3 * clamp(1 - pd / 8, 0, 1));
    this.damageAreaPlayer(new THREE.Vector3(pos.x, ground, pos.z), 3.4, 18);
    const p = this.partner;
    if (p && p.alive() && Math.hypot(p.pos.x - pos.x, p.pos.z - pos.z) <= 3.4) {
      p.onDamage(18 * this.dmgMul() * 0.8, hit.clone());
    }
    for (const other of this.list) {
      if (other === enemy || !other.alive) continue;
      const dd = Math.hypot(other.pos.x - pos.x, other.pos.z - pos.z);
      if (dd > 3.4 + other.radius) continue;
      const dir = new THREE.Vector3(other.pos.x - pos.x, 0.4, other.pos.z - pos.z).normalize();
      other.takeDamage(20, {
        point: other.pos.clone().setY(other.pos.y + other.height * 0.5),
        dir,
        headshot: false,
        source: 'explosion',
      });
      other.applyKnockback(dir, 7);
    }
    enemy.exploded = true;
    enemy.fused = false;
    enemy.hp = 0;
    enemy.die({ point: hit, dir: new THREE.Vector3(0, 1, 0), headshot: false, source: 'environment' });
  }

  // PAVIOS (v1.26) : avance lentement derrière son pavois (bloque les tirs de face et de flanc), frappe
  // au contact (parryable). Trois coups dans le dos brisent le pavois : étourdi 2,4 s, puis vulnérable.
  private aiPavios(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.3;
      enemy.telegraph = 0.5;
      this.moveGround(enemy, 0, 0, 0.4, dt);
      if (dist < 3.1 && enemy.stateTime > 0.55) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.damagePlayer(12, enemy);
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        this.player.vel.x += fx * 8;
        this.player.vel.z += fz * 8;
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.2 });
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 1.0), 2.2);
      } else if (enemy.stateTime > 0.9) {
        enemy.state = 'chase';
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.attackCd = 1.2;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    this.facePlayer(enemy, dt, 1.5);
    const sep = this.separation(enemy);
    const nx = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const nz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    const fx = Math.sin(enemy.yaw);
    const fz = Math.cos(enemy.yaw);
    const adv = dist > 2.4 ? Math.max(0.2, fx * nx + fz * nz) : 0;
    this.moveGround(enemy, fx * adv + sep.x, fz * adv + sep.z, CFG.pavios.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 4)) * 0.03;
    if (dist < 2.8 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  // GÉMEAU (v1.27) : la bête entière avance et frappe d'un coup de couture parryable ; à sa mort elle
  // se fend en deux moitiés liées (voir die / processGemeauSplits), plus petites et plus vives.
  private aiGemeau(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    const half = enemy.gen === 1;
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.35) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.24;
      enemy.telegraph = 0.5;
      this.moveGround(enemy, 0, 0, 0.4, dt);
      if (dist < 2.8 && enemy.stateTime > 0.5) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.damagePlayer(half ? 6 : 9, enemy);
        this.audio.play('bone', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: half ? 1.3 : 1.0 });
        this.fx.blood(this.player.pos.clone().setY(this.player.pos.y + 1.1), new THREE.Vector3(0, 0.5, 0).normalize(), 6, 4);
      } else if (enemy.stateTime > 0.85) {
        enemy.state = 'chase';
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.22) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.0, 1.6);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, ux + sep.x * 0.6, uz + sep.z * 0.6, CFG.gemeau.speed * (half ? 1.15 : 1), dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 8)) * 0.04;
    if (dist < 2.7 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: half ? 1.35 : 1.15 });
    }
  }

  // OUVREUR (v1.27) : garde 10 à 16 m, télégraphie 0,9 s un cercle violet à 4 m de lui, ouvre un portail
  // 0,9 s d'où sort une bestiole (FILTH, STRAY ou GUÊPE), puis se replie. Deux bestioles vivantes au
  // plus à la fois, trois par OUVREUR ; il ne bouge pas pendant le canal.
  private aiOuvreur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 4);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.volley.length === 0) {
        const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
        const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
        let px = enemy.pos.x + ux * 4;
        let pz = enemy.pos.z + uz * 4;
        if (this.world.pointSolid(px, enemy.pos.y + 0.8, pz, 0.5)) {
          px = enemy.pos.x + ux * 2.2;
          pz = enemy.pos.z + uz * 2.2;
        }
        enemy.lockX = px;
        enemy.lockZ = pz;
        enemy.volley.push(px, pz);
        this.audio.play('charge', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.5 });
      }
      const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.2, enemy.lockZ);
      this.fx.tracer(
        new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.2, enemy.pos.z),
        new THREE.Vector3(enemy.lockX, gy + 0.9, enemy.lockZ),
        0xb88aff,
        0.08,
        0.07,
      );
      if (enemy.stateTime >= 0.9) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), 1.8);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.9, enemy.lockZ), new THREE.Vector3(0, 1, 0), 12, 0xb88aff);
        this.audio.play('slam', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.55 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.2, enemy.lockZ);
      if (Math.floor(enemy.stateTime * 10) !== Math.floor((enemy.stateTime - dt) * 10)) {
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), 1.7);
      }
      if (enemy.dashCombo === 0 && enemy.stateTime >= 0.9) {
        enemy.dashCombo = 1;
        const alive = this.summonedAlive(enemy);
        if (alive < 2 && enemy.patternCount < 3) {
          const kinds: EnemyType[] = ['filth', 'stray', 'guepe'];
          const kind = kinds[(enemy.id + enemy.patternCount) % kinds.length]!;
          const child = this.spawn(kind, new THREE.Vector3(enemy.lockX, gy, enemy.lockZ));
          child.summonerId = enemy.id;
          enemy.patternCount += 1;
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.4, enemy.lockZ), 2.2);
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.6, enemy.lockZ), 5);
        }
        enemy.volley.length = 0;
      }
      if (enemy.stateTime > 1.25) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(4.5, 5.5);
      }
      return;
    }
    if (enemy.state === 'recover') {
      const sep = this.separation(enemy);
      const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
      const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
      this.moveGround(enemy, -ux + sep.x * 0.6, -uz + sep.z * 0.6, CFG.ouvreur.speed * 0.8, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 16) {
      dx = ux;
      dz = uz;
    } else if (dist < 10) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.ouvreur.speed, dt);
    enemy.bobY = 0.06 + Math.sin(enemy.anim * 2.4) * 0.05;
    if (
      enemy.attackCd <= 0 &&
      dist < 26 &&
      this.canSee(enemy) &&
      enemy.patternCount < 3 &&
      this.summonedAlive(enemy) < 2
    ) {
      enemy.volley.length = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  // ÉPINE (v1.27) : fonce et mord (télégraphe 0,5 s, 9 dégâts dans 2,9 m, parryable). Sa riposte au corps
  // à corps vit dans takeDamage / epineRetaliate.
  private aiEpine(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 9);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.24;
      enemy.telegraph = 0.5;
      this.moveGround(enemy, 0, 0, 0.4, dt);
      if (dist < 2.9 && enemy.stateTime > 0.5) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.damagePlayer(9, enemy);
        this.audio.play('bone', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.2 });
      } else if (enemy.stateTime > 0.85) {
        enemy.state = 'chase';
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.24) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.0, 1.5);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, ux + sep.x * 0.6, uz + sep.z * 0.6, CFG.epine.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 10)) * 0.05;
    if (dist < 2.8 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.45 });
    }
  }

  // NOCTURNE (v1.27) : chasseuse rapide qui frappe d'un coup de serpe parryable (télégraphe 0,45 s, 9
  // dégâts dans 2,4 m). La nuit qu'elle projette (rayon 8 m) est appliquée par game.ts via darknessAt().
  private aiNocturne(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 9);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.35) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = enemy.stateTime > 0.2;
      enemy.telegraph = 0.45;
      this.moveGround(enemy, 0, 0, 0.5, dt);
      if (dist < 2.4 && enemy.stateTime > 0.45) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        this.damagePlayer(9, enemy);
        this.audio.play('bone', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.55 });
      } else if (enemy.stateTime > 0.75) {
        enemy.state = 'chase';
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.2) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.9, 1.4);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    const px = -uz * enemy.orbitDir;
    const pz = ux * enemy.orbitDir;
    const strafe = dist < 4 ? 0.4 : 0.18;
    this.moveGround(enemy, ux + px * strafe + sep.x * 0.6, uz + pz * strafe + sep.z * 0.6, CFG.nocturne.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 9)) * 0.03;
    if (dist < 2.3 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('charge', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.65 });
    }
  }

  // BOSS DE SALLE (v1.26, étendu v1.27 et v1.30) : sept gardiens courts, un par chapitre 1 à 7, chacun
  // avec son type d'attaque : VERROU et BRISEUR (mêlée), VEILLEUR et ŒIL (tir), FORGE et BRASIER (zone), LIEN (contrôle).
  // SOUDEUR (v1.42, chapitres 4 à 7) : chalumeau en cône court. Il garde 4,5 à 7,5 m, télégraphie
  // 0,85 s (buse qui luit, buste penché), puis projette un jet de soudure dans un cône frontal de 8 m
  // (demi-angle ~50°) : 7 dégâts. Immobile pendant le jet, il recharge 2,5 à 3,3 s.
  private aiSoudeur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.85;
      this.facePlayer(enemy, dt, 4);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.85) {
        const dx = this.player.pos.x - enemy.pos.x;
        const dz = this.player.pos.z - enemy.pos.z;
        const len = Math.max(dist, 0.001);
        const facing = Math.sin(enemy.yaw) * dx + Math.cos(enemy.yaw) * dz;
        const nozzle = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY - 0.1, enemy.pos.z);
        this.fx.ring(nozzle, 1.1);
        if (dist < 8 && facing > 0.6 * len) this.damagePlayer(7, enemy);
        this.audio.play('shotgun', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.35 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.5, 3.3);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 7.5) {
      dx = ux;
      dz = uz;
    } else if (dist < 4.5) {
      dx = -ux * 0.7;
      dz = -uz * 0.7;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.7, dz + sep.z * 0.7, CFG.soudeur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.8) * 0.06;
    if (enemy.attackCd <= 0 && dist < 9.5 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  // MARTELEUR (v1.42, chapitres 5 à 7) : lent, il s'approche jusqu'à 2,8 m, lève sa masse (télégraphe
  // 0,75 s, anneau au sol de 3,6 m), puis frappe en cercle : 13 dégâts et une courte poussée. Il reste
  // planté 0,7 s après la frappe et recharge 2,4 à 3,2 s.
  private aiMarteleur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 4.5);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.75;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.75) {
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.6, enemy.pos.z);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.15, enemy.pos.z), 3.6);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.85 });
        if (dist < 3.6) {
          this.damagePlayer(13, enemy);
          const len = Math.max(dist, 0.001);
          this.player.vel.x += ((this.player.pos.x - enemy.pos.x) / len) * 6;
          this.player.vel.z += ((this.player.pos.z - enemy.pos.z) / len) * 6;
          this.player.addShake(0.28);
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.7) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.2);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 2.8) {
      dx = ux;
      dz = uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.25;
      dz = ux * enemy.orbitDir * 0.25;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.marteleur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.2) * 0.05;
    if (enemy.attackCd <= 0 && dist < 3.8 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.65 });
    }
  }

  // BONDISSEUR (v1.43, chapitres 1 à 3) : garde 8 à 13 m, s'accroupit 0,55 s (anneau à ses pieds), puis
  // saute en cloche jusqu'à 12 m par-dessus le décor bas. Le cercle d'arrivée est verrouillé autour du
  // joueur (3,2 m) : 10 dégâts et poussée de 5 m/s à la retombée. Il reste 0,9 s au sol, vulnérable.
  private aiBondisseur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.55;
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      // Cercle d'arrivée : il grandit jusqu'à la retombée.
      this.fx.ring(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.1, enemy.lockZ), 1.2 + (enemy.stateTime / 0.55) * 2.0);
      if (enemy.stateTime >= 0.55) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.leapFrom.copy(enemy.pos);
        this.audio.play('slam', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.55 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      const flight = 0.62;
      const t = Math.min(1, enemy.stateTime / flight);
      enemy.pos.x = enemy.leapFrom.x + (enemy.leapTo.x - enemy.leapFrom.x) * t;
      enemy.pos.z = enemy.leapFrom.z + (enemy.leapTo.z - enemy.leapFrom.z) * t;
      enemy.pos.y = enemy.leapFrom.y + Math.sin(Math.PI * t) * 3.4;
      enemy.yaw = Math.atan2(enemy.leapTo.x - enemy.leapFrom.x, enemy.leapTo.z - enemy.leapFrom.z);
      enemy.bobY = 0;
      if (t >= 1) {
        // Retombée : jamais dans un mur ni dans un couvert.
        if (this.world.pointSolid(enemy.pos.x, enemy.leapFrom.y + 0.6, enemy.pos.z, enemy.radius)) {
          enemy.pos.x = enemy.leapFrom.x;
          enemy.pos.z = enemy.leapFrom.z;
        }
        enemy.pos.y = this.world.groundAt(enemy.pos.x, enemy.leapFrom.y + 0.6, enemy.pos.z);
        const d2 = Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.15, enemy.pos.z), 3.2);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.0 });
        if (d2 < 3.2) {
          this.damagePlayer(10, enemy);
          const len = Math.max(d2, 0.001);
          this.player.vel.x += ((this.player.pos.x - enemy.pos.x) / len) * 5;
          this.player.vel.z += ((this.player.pos.z - enemy.pos.z) / len) * 5;
        }
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.2);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.9) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.bobY = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.bondisseur.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 5.2)) * 0.07;
    if (enemy.attackCd <= 0 && dist < 14) {
      // Point d'arrivée : le joueur, décalé de sa vitesse, à 12 m au plus ; hors d'un mur.
      let tx = this.player.pos.x + this.player.vel.x * 0.22;
      let tz = this.player.pos.z + this.player.vel.z * 0.22;
      const lx = tx - enemy.pos.x;
      const lz = tz - enemy.pos.z;
      const ll = Math.hypot(lx, lz);
      if (ll > 12) {
        tx = enemy.pos.x + (lx / ll) * 12;
        tz = enemy.pos.z + (lz / ll) * 12;
      }
      if (this.world.pointSolid(tx, enemy.pos.y + 0.6, tz, enemy.radius + 0.1)) {
        tx = this.player.pos.x;
        tz = this.player.pos.z;
      }
      enemy.lockX = tx;
      enemy.lockZ = tz;
      enemy.leapTo.set(tx, enemy.pos.y, tz);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.3 });
    }
  }

  // LUCARNE (v1.43, chapitres 1 à 3) : garde 9 à 14 m, télégraphie 0,8 s, ouvre une lucarne à 2,6 m sur
  // le flanc du joueur (cercle lumineux verrouillé) et tire au travers une orbe rapide (9 dégâts, 20 m/s,
  // parable). Le tir sort de l'ouverture, pas de son corps. Immobile pendant l'ouverture, recharge 2,4 à 3,0 s.
  private aiLucarne(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.8;
      this.moveGround(enemy, 0, 0, 0, dt);
      // La lucarne s'ouvre : le cercle lumineux marque l'ouverture, d'où partira l'orbe.
      const op = new THREE.Vector3(enemy.lockX, enemy.pos.y + 1.3, enemy.lockZ);
      this.fx.ring(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.1, enemy.lockZ), 0.9 + (enemy.stateTime / 0.8) * 0.7);
      if (enemy.stateTime >= 0.8) {
        const dir = new THREE.Vector3(
          this.player.pos.x - op.x,
          this.player.pos.y + 1.0 - op.y,
          this.player.pos.z - op.z,
        ).normalize();
        this.spawnProjectile(op.clone(), dir, 9, 20, true, 'orb', 0, 0xd08aff, 1.05);
        this.fx.ring(op, 1.1);
        this.fx.sparks(op, new THREE.Vector3(0, 1, 0), 6, 0xd08aff);
        this.audio.play('shotgun', { volume: 0.42, pan: this.panFor(enemy.pos), pitch: 1.55 });
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.0);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.lucarne.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.06;
    if (enemy.attackCd <= 0 && dist < 18 && this.canSee(enemy)) {
      // Ouverture sur le flanc du joueur (2,6 m sur le côté), jamais dans un mur.
      let ox = this.player.pos.x - uz * 2.6 * enemy.orbitDir;
      let oz = this.player.pos.z + ux * 2.6 * enemy.orbitDir;
      if (this.world.pointSolid(ox, 1.3, oz, 0.4)) {
        ox = this.player.pos.x + uz * 2.6 * enemy.orbitDir;
        oz = this.player.pos.z - ux * 2.6 * enemy.orbitDir;
      }
      if (this.world.pointSolid(ox, 1.3, oz, 0.4)) {
        ox = this.player.pos.x;
        oz = this.player.pos.z;
      }
      enemy.lockX = ox;
      enemy.lockZ = oz;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.45 });
    }
  }

  // TENAILLE (v1.43, chapitres 1 à 3) : avance avec sa pince sur un flanc (shieldSide) qui bloque les
  // tirs légers. À portée, il ouvre la pince 0,6 s (frappe en arc frontal de 3,4 m, 11 dégâts, parable),
  // puis la referme de l'autre côté pendant 1,2 s : le flanc protégé change, l'autre devient nu.
  private aiTenaille(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 3.2);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.6;
      enemy.parryWindow = enemy.stateTime > 0.25;
      this.moveGround(enemy, 0, 0, 0.3, dt);
      if (dist < 3.4 && enemy.stateTime > 0.62) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        const dx = this.player.pos.x - enemy.pos.x;
        const dz = this.player.pos.z - enemy.pos.z;
        const len = Math.max(dist, 0.001);
        const facing = Math.sin(enemy.yaw) * dx + Math.cos(enemy.yaw) * dz;
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 1.0), 2.8);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
        if (facing > -0.2 * len) {
          this.damagePlayer(11, enemy);
          this.player.vel.x += (dx / len) * 5;
          this.player.vel.z += (dz / len) * 5;
        }
      } else if (enemy.stateTime > 1.0) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        enemy.shieldSide = -enemy.shieldSide;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.35) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.shieldSide = -enemy.shieldSide;
        enemy.attackCd = rand(2.4, 3.0);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.2) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const nx = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const nz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    const fx = Math.sin(enemy.yaw);
    const fz = Math.cos(enemy.yaw);
    const adv = dist > 2.9 ? Math.max(0.25, fx * nx + fz * nz) : 0;
    this.moveGround(enemy, fx * adv + sep.x, fz * adv + sep.z, CFG.tenaille.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 4)) * 0.03;
    if (dist < 3.2 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  // GUETTEUR (v1.44, chapitres 4 à 7) : garde 10 à 15 m, télégraphie 0,7 s (cercle bleu), tire une
  // orbe rapide parable (10 dégâts, 21 m/s), puis recharge 1,6 s derrière le plus proche couvert
  // (aucun tir pendant la recharge) ; sans couvert, il recule en gardant ses distances.
  private aiGuetteur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 6);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.7;
      this.moveGround(enemy, 0, 0, 0, dt);
      this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.1, enemy.pos.z), 0.7 + (enemy.stateTime / 0.7) * 0.6);
      if (enemy.stateTime >= 0.7) {
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY - 0.05, enemy.pos.z);
        const dir = new THREE.Vector3(
          this.player.pos.x - origin.x,
          this.player.pos.y + 1.0 - origin.y,
          this.player.pos.z - origin.z,
        ).normalize();
        this.spawnProjectile(origin.clone(), dir, 10, 21, true, 'orb', 0, 0x8ab4ff, 1.05);
        this.fx.ring(origin, 0.8);
        this.audio.play('shotgun', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.5 });
        // Couvert : point le plus proche qui coupe la ligne de vue du joueur.
        const cover = this.coverPoint(enemy);
        enemy.volley.length = 0;
        if (cover) {
          enemy.lockX = cover.x;
          enemy.lockZ = cover.z;
          enemy.volley.push(1);
        }
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.2);
      }
      return;
    }
    if (enemy.state === 'recover') {
      // Recharge à couvert (1,6 s) : plus aucun tir, il file vers le point de couvert (ou recule).
      if (enemy.volley.length > 0) {
        const dx = enemy.lockX - enemy.pos.x;
        const dz = enemy.lockZ - enemy.pos.z;
        const len = Math.hypot(dx, dz);
        if (len > 0.25) this.moveGround(enemy, dx / len, dz / len, CFG.guetteur.speed, dt);
        else this.moveGround(enemy, 0, 0, 0, dt);
      } else {
        const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
        const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
        this.moveGround(enemy, -ux, -uz, CFG.guetteur.speed, dt);
      }
      enemy.bobY = -0.06 + Math.sin(enemy.anim * 14) * 0.015;
      if (enemy.stateTime > 1.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.volley.length = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 10) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.guetteur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.05;
    if (enemy.attackCd <= 0 && dist < 19 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.4 });
    }
  }

  /** v1.44 — GUETTEUR : point de couvert le plus proche (sol libre, ligne de vue du joueur coupée). */
  private coverPoint(enemy: Enemy): { x: number; z: number } | null {
    const from = new THREE.Vector3();
    const dir = new THREE.Vector3();
    let best: { x: number; z: number } | null = null;
    let bestD = Infinity;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      for (const r of [2.4, 3.6]) {
        const cx = enemy.pos.x + Math.sin(a) * r;
        const cz = enemy.pos.z + Math.cos(a) * r;
        if (this.world.pointSolid(cx, enemy.pos.y + 0.9, cz, enemy.radius + 0.15)) continue;
        if (this.world.pointSolid(cx, enemy.pos.y + 0.2, cz, enemy.radius + 0.15)) continue;
        from.set(cx, enemy.pos.y + 1.2, cz);
        dir.set(this.player.pos.x - cx, this.player.pos.y + 1.2 - (enemy.pos.y + 1.2), this.player.pos.z - cz);
        const d = dir.length();
        if (d < 1.2) continue;
        dir.divideScalar(d);
        const hit = this.world.raycast(from, dir, d - 0.5, undefined, true);
        if (hit !== null) {
          const dd = Math.hypot(cx - enemy.pos.x, cz - enemy.pos.z);
          if (dd < bestD) {
            bestD = dd;
            best = { x: cx, z: cz };
          }
        }
      }
    }
    return best;
  }

  // BOURRON (v1.44, chapitres 4 à 7) : avance jusqu'à 2,8 m, télégraphie 0,6 s (anneau au sol), puis
  // frappe d'un coup de sac (10 dégâts, poussée 4 m/s, parable) et recharge 2,2 à 3,0 s. À sa mort le
  // sac éclate en deux BOURRONS MINEURS (12 PV, 62 % du gabarit, 7 dégâts à 2,4 m, plus vifs).
  private aiBourron(enemy: Enemy, dt: number, dist: number): void {
    const minor = enemy.gen === 1;
    const reach = minor ? 2.4 : 2.8;
    this.facePlayer(enemy, dt, minor ? 6 : 4.5);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > (minor ? 0.3 : 0.45)) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = minor ? 0.45 : 0.6;
      enemy.parryWindow = enemy.stateTime > 0.25;
      this.moveGround(enemy, 0, 0, 0.3, dt);
      if (dist < reach && enemy.stateTime > enemy.telegraph) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        const dx = this.player.pos.x - enemy.pos.x;
        const dz = this.player.pos.z - enemy.pos.z;
        const len = Math.max(dist, 0.001);
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.9), reach);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: minor ? 1.3 : 0.95 });
        this.damagePlayer(minor ? 7 : 10, enemy);
        this.player.vel.x += (dx / len) * (minor ? 3 : 4);
        this.player.vel.z += (dz / len) * (minor ? 3 : 4);
      } else if (enemy.stateTime > enemy.telegraph + 0.35) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.2, 3.0) * (minor ? 0.75 : 1);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, ux + sep.x * 0.6, uz + sep.z * 0.6, CFG.bourron.speed * (minor ? 1.25 : 1), dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * (minor ? 8 : 5.5))) * 0.05;
    if (dist < reach && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: minor ? 1.6 : 1.0 });
    }
  }

  // CROCHETEUR (v1.44, chapitres 4 à 7) : fonce sur le joueur, télégraphie 0,55 s à 3,4 m (cercle
  // orange), puis croche : 9 dégâts et, si le joueur est encore à moins de 3,6 m, il reste CROCHÉ
  // 1,2 s à 1,9 m : toute vitesse qui l'éloigne est annulée (impossible de reculer), le dash rompt
  // le croc. Puis planté 0,6 s, recharge 2,4 à 3,0 s.
  private aiCrocheteur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 9);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.55;
      enemy.parryWindow = enemy.stateTime > 0.24;
      this.moveGround(enemy, 0, 0, 0.35, dt);
      this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.1, enemy.pos.z), 1.2 + (enemy.stateTime / 0.55) * 2.4);
      if (enemy.stateTime >= 0.55) {
        enemy.parryWindow = false;
        if (dist < 3.6) {
          this.damagePlayer(9, enemy);
          enemy.state = 'attack';
          enemy.stateTime = 0;
          this.fx.ring(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), 1.6);
          this.audio.play('parry', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
        } else {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.attackCd = rand(1.4, 1.9);
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Croché 1,2 s : il colle le joueur à 1,9 m et annule sa vitesse d'éloignement.
      const dx = this.player.pos.x - enemy.pos.x;
      const dz = this.player.pos.z - enemy.pos.z;
      const d = Math.hypot(dx, dz) || 0.001;
      const ux = dx / d;
      const uz = dz / d;
      if (d > 1.9) this.moveGround(enemy, ux, uz, CFG.crocheteur.speed, dt);
      else this.moveGround(enemy, 0, 0, 0, dt);
      const away = this.player.vel.x * ux + this.player.vel.z * uz;
      if (away > 0 && !this.player.dashing) {
        this.player.vel.x -= ux * away;
        this.player.vel.z -= uz * away;
      }
      enemy.bobY = 0.02;
      if (this.player.dashing || d > 6.5 || enemy.stateTime >= 1.2) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.0);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const nx = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const nz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    const sp = dist < 3.0 ? CFG.crocheteur.speed * 0.67 : CFG.crocheteur.speed;
    this.moveGround(enemy, (dist > 1.7 ? nx : 0) + sep.x, (dist > 1.7 ? nz : 0) + sep.z, sp, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 7)) * 0.04;
    if (dist < 3.4 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.1 });
    }
  }

  // ============================================================ v1.46 — RIVETEUR, PORTE-SCEAU, BASCULEUR, CLAIRON
  /** RIVETEUR : tourelle immobile, télégraphe 0,6 s, rafale de 3 orbes rapides, point faible au sommet. */
  private aiRiveteur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 8);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.5, 0.9);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.6;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.6) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.3, enemy.pos.z);
        const dir = new THREE.Vector3(
          this.player.pos.x - origin.x,
          this.player.pos.y + 1.0 - origin.y,
          this.player.pos.z - origin.z,
        ).normalize();
        for (let i = 0; i < 3; i++) {
          this.spawnProjectile(origin.clone(), dir.clone(), 7, 19, true, 'orb', i * 0.14, 0x9ad8ff, 1.0);
        }
        this.audio.play('slam', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.5 });
        enemy.attackCd = rand(2.2, 2.9);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // chase : plantée au sol, elle ne bouge jamais ; elle arme dès qu'elle voit le joueur à 22 m.
    this.moveGround(enemy, 0, 0, 0, dt);
    enemy.bobY = 0;
    if (enemy.attackCd <= 0 && dist < 22 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  /** PORTE-SCEAU : ne tire pas ; il garde ses alliés dans l'aura de 6 m (sceaux gérés par updateSeals). */
  private aiPortesceau(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 4);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.7;
      dz = -uz * 0.7;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.portesceau.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
  }

  /** BASCULEUR : se téléporte dans le dos du joueur, télégraphe 0,55 s, coup, puis 1,4 s de récupération vulnérable. */
  private aiBasculeur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.6, 1.0);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      this.facePlayer(enemy, dt, 12);
      enemy.telegraph = 0.55;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.55) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        if (dist < 3.3) this.damagePlayer(9, enemy);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.8, enemy.pos.z), 2.6);
        this.player.addShake(0.2);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.25) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s de récupération : immobile et vulnérable.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.3, 1.9);
      }
      return;
    }
    // chase : il orbite, puis se téléporte dès que son attaque est prête.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(
      enemy,
      -uz * enemy.orbitDir * 0.5 + sep.x * 0.5,
      ux * enemy.orbitDir * 0.5 + sep.z * 0.5,
      CFG.basculeur.speed * 0.5,
      dt,
    );
    enemy.bobY = Math.sin(enemy.anim * 3.2) * 0.06;
    if (enemy.attackCd <= 0) {
      // Derrière le joueur : 2,4 m dans son dos (le joueur regarde vers -z quand yaw = 0).
      const fx2 = Math.sin(this.player.yaw);
      const fz2 = Math.cos(this.player.yaw);
      const tx = this.player.pos.x + fx2 * 2.4;
      const tz = this.player.pos.z + fz2 * 2.4;
      const gy = this.world.groundAt(tx, enemy.pos.y + 2.0, tz);
      if (gy > -20 && !this.world.pointSolid(tx, gy + 1.0, tz, enemy.radius + 0.1)) {
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z), 1.2);
        enemy.pos.set(tx, gy, tz);
        this.fx.ring(new THREE.Vector3(tx, gy + 1.0, tz), 1.4);
        enemy.yaw = Math.atan2(this.player.pos.x - tx, this.player.pos.z - tz);
        enemy.state = 'windup';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.0, 2.6);
        this.audio.play('click', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.5 });
      } else {
        enemy.attackCd = 0.3;
      }
    }
  }

  /** CLAIRON : onde sonore en anneau large et lent (18 m en 2,4 s), télégraphe 0,7 s, esquivable au dash. */
  private aiClairon(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 3);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.8, 1.4);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.7;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.7) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const wg = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
        // Onde large et lente : 18 m en 2,4 s (7,5 m/s), 9 dégâts au front.
        this.spawnWave(enemy.pos.x, wg, enemy.pos.z, 18, 7.5, 9, 0x9ae0ff);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.55 });
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.clairon.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.2) * 0.07;
    if (enemy.attackCd <= 0 && dist < 16) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.45 });
    }
  }

  /** v1.46 — PORTE-SCEAU (hôte) : entretient les sceaux (2 alliés les plus proches dans 6 m, 14 dégâts absorbés). */
  private updateSeals(): void {
    if (this.netGuest) return;
    // Retire les sceaux dont le porteur est mort ou à plus de 6,4 m (> 6 m + marge).
    for (const e of this.list) {
      if (e.sealOwner === 0) continue;
      const owner = this.list.find((o) => o.id === Math.abs(e.sealOwner));
      if (!owner || !owner.alive || owner.type !== 'portesceau' || Math.hypot(owner.pos.x - e.pos.x, owner.pos.z - e.pos.z) > 6.4) {
        e.sealHp = 0;
        e.sealOwner = 0;
      }
    }
    for (const owner of this.list) {
      if (!owner.alive || owner.type !== 'portesceau') continue;
      const best: { e: Enemy; d: number }[] = [];
      for (const e of this.list) {
        if (e === owner || !e.alive || e.boss || e.type === 'salle' || e.type === 'sentinelle' || e.type === 'target' || e.type === 'portesceau') continue;
        const d = Math.hypot(e.pos.x - owner.pos.x, e.pos.z - owner.pos.z);
        if (d <= 6) best.push({ e, d });
      }
      best.sort((a, b) => a.d - b.d);
      let n = 0;
      for (const s of best) {
        if (n >= 2) break;
        // sealOwner > 0 : sceau actif ; sealOwner < 0 : sceau brisé, il ne revient pas tant que le porteur vit.
        if (s.e.sealOwner === 0) {
          s.e.sealOwner = owner.id;
          s.e.sealHp = 14;
        }
        n++;
      }
    }
  }

  // ============================================================ v1.47 — REPIQUEUR, LA SOUFFLERIE, LE CLOU, LE TISSERAND
  /** REPIQUEUR : crabe au sol collé aux surfaces, trait droit et lent (5 dégâts, 16 m/s), télégraphe 0,45 s, recharge 1,6 à 2,2 s. */
  private aiRepiqueur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.5, 0.9);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'recover') {
      // Décroché : 1 s au sol, sans riposter, puis il remonte.
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0;
      if (enemy.stateTime > 1.0) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.0, 1.6);
      }
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.45;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.45) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
        const dir = new THREE.Vector3(
          this.player.pos.x - origin.x,
          this.player.pos.y + 1.0 - origin.y,
          this.player.pos.z - origin.z,
        ).normalize();
        this.spawnProjectile(origin, dir, 5, 16, true, 'orb', 0, 0xa8ffb0, 0.8);
        this.audio.play('revolver', { volume: 0.3, pan: this.panFor(enemy.pos), pitch: 1.5 });
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.25) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // chase : déplacement en crabe (pas de côté), le long du mur ou du pilier dès qu'il en touche un.
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = -uz * enemy.orbitDir;
    let dz = ux * enemy.orbitDir;
    if (dist > 12) {
      dx += ux * 0.7;
      dz += uz * 0.7;
    }
    const probe = 0.9;
    if (this.world.pointSolid(enemy.pos.x + dx * probe, enemy.pos.y + 0.8, enemy.pos.z + dz * probe, enemy.radius)) {
      // Surface devant : il glisse le long (ou rebrousse chemin si le mur ferme le passage).
      if (this.world.pointSolid(enemy.pos.x + ux * probe, enemy.pos.y + 0.8, enemy.pos.z + uz * probe, enemy.radius)) enemy.orbitDir *= -1;
    }
    this.moveGround(enemy, dx + sep.x * 0.5, dz + sep.z * 0.5, CFG.repiqueur.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 6)) * 0.05;
    if (enemy.attackCd <= 0 && dist < 16 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
    }
  }

  /** LA SOUFFLERIE : gonfle 0,9 s sans se retourner, puis cône de vapeur de 9 m sur 11 m (8 dégâts + poussée), recharge 2,4 à 3,0 s. */
  private aiSoufflerie(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.8, 1.3);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      // Direction verrouillée à l'armement : elle ne peut pas se retourner pendant qu'elle gonfle.
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 18) * 0.04;
      if (enemy.stateTime >= 0.9) {
        const ox = enemy.pos.x;
        const oz = enemy.pos.z;
        const cdx = enemy.coneDirX;
        const cdz = enemy.coneDirZ;
        const px = this.player.pos.x - ox;
        const pz = this.player.pos.z - oz;
        const along = px * cdx + pz * cdz;
        const side = Math.abs(px * -cdz + pz * cdx);
        const halfW = (5.5 * Math.max(0, along)) / 9;
        const inCone = along > -0.3 && along <= 9 && side <= halfW + 0.3 && Math.abs(this.player.pos.y - enemy.pos.y) < 2.2;
        for (let i = 1; i <= 4; i++) {
          const d = (9 * i) / 4;
          this.fx.smoke(new THREE.Vector3(ox + cdx * d, enemy.pos.y + 1.2, oz + cdz * d), 4 - i * 0.5, 1.1, 0xf0d8b8);
        }
        this.fx.flash(new THREE.Vector3(ox + cdx * 1.2, enemy.pos.y + 1.3, oz + cdz * 1.2), 2.2, 0xffb050);
        this.audio.play('slam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.7 });
        if (inCone) {
          this.damagePlayer(8, enemy);
          // Poussée : le joueur est repoussé le long du cône (12 m/s de vapeur).
          this.player.vel.x += cdx * 14;
          this.player.vel.z += cdz * 14;
          this.player.addShake(0.25);
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.0);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.35) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // chase : immobile la plupart du temps ; elle avance lentement si le joueur est à plus de 11 m.
    if (dist > 11) {
      const sep = this.separation(enemy);
      const ux = (this.player.pos.x - enemy.pos.x) / dist;
      const uz = (this.player.pos.z - enemy.pos.z) / dist;
      this.facePlayer(enemy, dt, 4);
      this.moveGround(enemy, ux + sep.x * 0.5, uz + sep.z * 0.5, CFG.soufflerie.speed, dt);
    }
    if (enemy.attackCd <= 0 && dist < 12) {
      enemy.coneDirX = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
      enemy.coneDirZ = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 1;
      enemy.yaw = Math.atan2(enemy.coneDirX, enemy.coneDirZ);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.6 });
    }
  }

  /** LE CLOU : court vers le joueur ; à moins de 2 m, se plante, télégraphie 0,8 s (cercle 2,6 m) et explose (18 dégâts) en mourant. */
  private aiClou(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.8;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 40) * 0.03;
      if (enemy.stateTime >= 0.8) this.clouBoom(enemy);
      return;
    }
    this.facePlayer(enemy, dt, 12);
    if (dist < 2.0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('fuseLight', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.4 });
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, ux + sep.x * 0.4, uz + sep.z * 0.4, CFG.clou.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 9)) * 0.06;
  }

  /** LE CLOU : explosion de 2,6 m, 18 dégâts, puis il meurt (sans butin ni compteur de kill). */
  private clouBoom(enemy: Enemy): void {
    if (!enemy.alive) return;
    const pos = enemy.pos.clone().setY(enemy.pos.y + 0.8);
    this.fx.explosion(pos, 3.2);
    this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.15), 2.6);
    this.fx.flash(pos, 3.2, 0xff6a3a);
    this.audio.play('explosion', { volume: 0.9, pan: this.panFor(enemy.pos) });
    this.damageAreaPlayer(enemy.pos, 2.6, 18);
    this.player.addShake(0.3);
    enemy.hp = 0;
    enemy.alive = false;
    enemy.state = 'dead';
  }

  /** LE TISSERAND : se poste à 7-12 m, pose un fil mur à mur en 2,5 s (télégraphe le long du trajet), deux fils au plus. */
  private aiTisserand(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.8, 1.4);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 2.5;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 2.5) {
        if (enemy.wireDraft.length === 4) {
          enemy.wires.push(enemy.wireDraft[0]!, enemy.wireDraft[1]!, enemy.wireDraft[2]!, enemy.wireDraft[3]!);
          while (enemy.wires.length > 8) enemy.wires.splice(0, 4);
        }
        enemy.wireDraft = [];
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
        this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.5, dz + sep.z * 0.5, CFG.tisserand.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.06;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && enemy.wires.length < 8) {
      // Fil : deux points sur les murs, de part et d'autre de la salle, à hauteur d'homme.
      const perpX = -uz;
      const perpZ = ux;
      const o = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.05, enemy.pos.z);
      const hitA = this.world.raycast(o, new THREE.Vector3(perpX, 0, perpZ), 24, undefined, true);
      const hitB = this.world.raycast(o, new THREE.Vector3(-perpX, 0, -perpZ), 24, undefined, true);
      const reachA = Math.min(hitA ? hitA.t : 8, 14) * 0.98;
      const reachB = Math.min(hitB ? hitB.t : 8, 14) * 0.98;
      enemy.wireDraft = [
        enemy.pos.x + perpX * reachA,
        enemy.pos.z + perpZ * reachA,
        enemy.pos.x - perpX * reachB,
        enemy.pos.z - perpZ * reachB,
      ];
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.3 });
    }
  }

  /** v1.47 — LE TISSERAND (hôte) : les fils actifs coupent (7 dégâts) et ralentissent (moitié, 1,5 s) ; ils tombent avec lui. */
  private updateWires(dt: number): void {
    if (this.netGuest) return;
    if (this.wireSlowT > 0) this.wireSlowT = Math.max(0, this.wireSlowT - dt);
    if (this.gripSlowT > 0) this.gripSlowT = Math.max(0, this.gripSlowT - dt);
    if (!this.player.isAlive()) return;
    const px = this.player.pos.x;
    const pz = this.player.pos.z;
    for (const e of this.list) {
      if (!e.alive || e.type !== 'tisserand') continue;
      for (let i = 0; i + 3 < e.wires.length; i += 4) {
        const ax = e.wires[i]!;
        const az = e.wires[i + 1]!;
        const bx = e.wires[i + 2]!;
        const bz = e.wires[i + 3]!;
        const vx = bx - ax;
        const vz = bz - az;
        const len2 = vx * vx + vz * vz;
        const t = len2 > 0.0001 ? Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / len2)) : 0;
        const cx = ax + vx * t;
        const cz = az + vz * t;
        if (Math.hypot(px - cx, pz - cz) < 0.5 && Math.abs(this.player.pos.y - e.pos.y) < 2.2) {
          this.wireSlowT = 1.5;
          this.damagePlayer(7, e);
          this.fx.sparks(new THREE.Vector3(cx, e.pos.y + 1.1, cz), new THREE.Vector3(vx, 0.4, vz).normalize(), 8, 0xff9ae0);
        }
      }
    }
  }

  // ============================================================ v1.48 — LA PRIEURE, LE VOLANT, LE SCELLEUR, LA COULÉE
  /** LA PRIEURE : ne frappe jamais ; toutes les 3,2 à 3,8 s, arme 0,9 s (cercle doré) puis soigne 12 PV jusqu'à deux alliés dans 9 m. */
  private aiPrieure(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.0, 1.6);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 14) * 0.04;
      if (enemy.stateTime >= 0.9) {
        const near = this.list
          .filter((o) => o.alive && o !== enemy && !o.boss && o.type !== 'salle' && o.hp < o.maxHp && Math.hypot(o.pos.x - enemy.pos.x, o.pos.z - enemy.pos.z) <= 9)
          .sort((a, b) => Math.hypot(a.pos.x - enemy.pos.x, a.pos.z - enemy.pos.z) - Math.hypot(b.pos.x - enemy.pos.x, b.pos.z - enemy.pos.z))
          .slice(0, 2);
        for (const o of near) {
          o.hp = Math.min(o.maxHp, o.hp + 12);
          o.hitFlash = 0;
          this.fx.sparks(new THREE.Vector3(o.pos.x, o.pos.y + o.height * 0.6, o.pos.z), new THREE.Vector3(0, 1, 0), 10, 0xffd870);
        }
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.12), 1.8);
        this.fx.flash(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.5, enemy.pos.z), 1.8, 0xffe090);
        this.audio.play('parry', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.6 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.2, 3.8);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // chase : elle garde ses distances (recule sous 8 m, avance au-delà de 13 m, tourne entre les deux).
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.9;
      dz = -uz * 0.9;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.5, dz + sep.z * 0.5, CFG.prieure.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.2) * 0.04;
    if (enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.7 });
    }
  }

  /** LE VOLANT : arme 0,9 s (rayon verrouillé vers le joueur), puis le rayon fait un tour complet en 1,2 s (12 dégâts + poussée, une fois par tour, moyeu sûr sous 1,3 m). */
  private aiVolant(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.0, 1.5);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 12) * 0.03;
      if (enemy.stateTime >= 0.9) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.sweepHit = false;
        this.fx.flash(new THREE.Vector3(enemy.pos.x + Math.cos(enemy.sweepAngle) * 2, enemy.pos.y + 1.0, enemy.pos.z + Math.sin(enemy.sweepAngle) * 2), 2.0, 0x7ae0ff);
        this.audio.play('revolver', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.6 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.sweepAngle += (Math.PI * 2 * dt) / 1.2;
      if (!enemy.sweepHit && this.player.isAlive()) {
        const px = this.player.pos.x - enemy.pos.x;
        const pz = this.player.pos.z - enemy.pos.z;
        const d = Math.hypot(px, pz);
        if (d > 1.3 && d <= 14 && Math.abs(this.player.pos.y - enemy.pos.y) < 2.4) {
          const ang = Math.atan2(pz, px);
          const diff = Math.atan2(Math.sin(ang - enemy.sweepAngle), Math.cos(ang - enemy.sweepAngle));
          if (Math.abs(diff) < 0.09) {
            enemy.sweepHit = true;
            const nx = px / d;
            const nz = pz / d;
            this.damagePlayer(12, enemy);
            this.player.vel.x += nx * 10;
            this.player.vel.z += nz * 10;
            this.player.addShake(0.2);
            this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(nx, 0.4, nz), 10, 0x7ae0ff);
          }
        }
      }
      if (enemy.stateTime >= 1.2) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.0, 3.8);
      }
      return;
    }
    // chase : immobile la plupart du temps ; il roule vers le joueur au-delà de 12 m.
    this.facePlayer(enemy, dt, 4);
    if (dist > 12) {
      const sep = this.separation(enemy);
      const ux = (this.player.pos.x - enemy.pos.x) / dist;
      const uz = (this.player.pos.z - enemy.pos.z) / dist;
      this.moveGround(enemy, ux + sep.x * 0.5, uz + sep.z * 0.5, CFG.volant.speed, dt);
    }
    if (enemy.attackCd <= 0 && dist < 16) {
      enemy.sweepAngle = Math.atan2(this.player.pos.z - enemy.pos.z, this.player.pos.x - enemy.pos.x);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  /** LE SCELLEUR : arme 0,7 s, pose un sceau de 1,0 m sous le joueur ; le joueur doit rester dans le cercle 1,5 s, sinon le sceau éclate (12 dégâts). */
  private aiSceleur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.sealT > 0) {
      enemy.sealT = Math.max(0, enemy.sealT - dt);
      if (this.player.isAlive() && Math.hypot(this.player.pos.x - enemy.sealX, this.player.pos.z - enemy.sealZ) > 1.0) {
        const at = new THREE.Vector3(enemy.sealX, enemy.pos.y + 0.8, enemy.sealZ);
        enemy.sealT = 0;
        this.fx.explosion(at, 2.6);
        this.fx.ring(new THREE.Vector3(enemy.sealX, enemy.pos.y + 0.12, enemy.sealZ), 1.6);
        this.audio.play('explosion', { volume: 0.6, pan: this.panFor(at) });
        this.damagePlayer(12, enemy);
        this.player.addShake(0.2);
      } else if (enemy.sealT <= 0) {
        this.fx.flash(new THREE.Vector3(enemy.sealX, enemy.pos.y + 0.3, enemy.sealZ), 1.2, 0xffe090);
      }
    }
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.8, 1.4);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.7;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 16) * 0.03;
      if (enemy.stateTime >= 0.7) {
        enemy.sealX = this.player.pos.x;
        enemy.sealZ = this.player.pos.z;
        enemy.sealT = 1.5;
        this.fx.ring(new THREE.Vector3(enemy.sealX, enemy.pos.y + 0.12, enemy.sealZ), 1.0);
        this.fx.flash(new THREE.Vector3(enemy.sealX, enemy.pos.y + 0.5, enemy.sealZ), 1.4, 0xffd070);
        this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.7 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.2, 4.0);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.9;
      dz = -uz * 0.9;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.5, dz + sep.z * 0.5, CFG.sceleur.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 7)) * 0.04;
    if (enemy.attackCd <= 0 && dist <= 15 && enemy.sealT <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
    }
  }

  /** LA COULÉE : rampe vers le joueur (2,0 m/s) et laisse une tache de métal fondu tous les 0,45 s (3,2 s au sol) ; sous 2,0 m, s'écrase (0,55 s, 9 dégâts dans 2,2 m). */
  private aiCoulee(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(0.8, 1.4);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.55;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 30) * 0.03;
      if (enemy.stateTime >= 0.55) {
        this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.12), 2.2);
        this.fx.flash(enemy.pos.clone().setY(enemy.pos.y + 0.8), 2.2, 0xff7a30);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
        this.damageAreaPlayer(enemy.pos, 2.2, 9);
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.trailCd = 0.9;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    this.facePlayer(enemy, dt, 8);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    if (dist > 2.0) {
      this.moveGround(enemy, ux + sep.x * 0.4, uz + sep.z * 0.4, CFG.coulee.speed, dt);
    }
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 5)) * 0.04;
    if (enemy.trailCd > 0) enemy.trailCd = Math.max(0, enemy.trailCd - dt);
    if (enemy.trailCd <= 0) {
      enemy.trailCd = 0.45;
      enemy.trail.push(enemy.pos.x, enemy.pos.z, 3.2);
      while (enemy.trail.length > 8 * 3) enemy.trail.splice(0, 3);
    }
    if (dist < 2.0 && enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  /** v1.48 — LA COULÉE (hôte) : les taches de métal fondu vieillissent et brûlent (4 dégâts toutes les 0,6 s tant qu'on reste dessus). */
  private updateTrails(dt: number): void {
    if (this.trailTick > 0) this.trailTick = Math.max(0, this.trailTick - dt);
    for (const e of this.list) {
      if (e.type !== 'coulee' || e.trail.length === 0) continue;
      for (let i = 2; i < e.trail.length; i += 3) e.trail[i] = (e.trail[i] ?? 0) - dt;
      while (e.trail.length >= 3 && (e.trail[2] ?? 0) <= 0) e.trail.splice(0, 3);
    }
    if (this.netGuest || !this.player.isAlive() || this.trailTick > 0) return;
    const px = this.player.pos.x;
    const pz = this.player.pos.z;
    for (const e of this.list) {
      if (!e.alive || e.type !== 'coulee') continue;
      for (let i = 0; i + 2 < e.trail.length; i += 3) {
        if (Math.hypot(px - e.trail[i]!, pz - e.trail[i + 1]!) < 0.85 && Math.abs(this.player.pos.y - e.pos.y) < 2.0) {
          this.trailTick = 0.6;
          this.damagePlayer(4, e);
          this.fx.sparks(new THREE.Vector3(px, this.player.pos.y + 0.2, pz), new THREE.Vector3(0, 1, 0), 6, 0xff7a30);
          return;
        }
      }
    }
  }

  // ============================================================ v1.51 — LE RÉPÉTEUR, LE PERFORATEUR, L'ACCUMULATEUR, LE GRAVEUR
  /** v1.51 — LE RÉPÉTEUR : mémorise la position du joueur (une mesure toutes les 0,04 s, 2,4 s au plus). */
  private recordPlayer(dt: number): void {
    this.histT += dt;
    const h = this.playerHist;
    const lastT = h.length >= 3 ? h[h.length - 3]! : -1;
    if (h.length === 0 || this.histT - lastT >= 0.04) {
      h.push(this.histT, this.player.pos.x, this.player.pos.z);
      while (h.length > 60 * 3) h.splice(0, 3);
    }
  }

  /** v1.51 — LE RÉPÉTEUR : position du joueur il y a `lag` secondes (mesure la plus proche avant cette date). */
  private playerPast(lag: number): { x: number; z: number } {
    const h = this.playerHist;
    const target = this.histT - lag;
    let at = -1;
    for (let i = 0; i + 2 < h.length; i += 3) {
      if (h[i]! <= target) at = i;
      else break;
    }
    if (at < 0) return { x: this.player.pos.x, z: this.player.pos.z };
    return { x: h[at + 1]!, z: h[at + 2]! };
  }

  /** LE RÉPÉTEUR : garde 8 à 14 m, télégraphie 0,8 s (le cercle violet marque la position du joueur il y a 1,2 s), puis une orbe en cloche tombe là : 12 dégâts dans 2,0 m, non parable. */
  private aiRepeteur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.8;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.8) {
        const past = this.playerPast(1.2);
        const gy = this.world.groundAt(past.x, enemy.pos.y + 1.0, past.z);
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY + 0.35, enemy.pos.z);
        const target = new THREE.Vector3(past.x, gy + 0.1, past.z);
        this.dropLob(origin, target, 0.95, 2.0, 12, 0xb46cff);
        enemy.state = 'attack';
        enemy.stateTime = 0;
        this.audio.play('shotgun', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.9 });
        this.fx.ring(origin, 0.9);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.0, 3.8);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.repeteur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.05;
    if (enemy.attackCd <= 0 && dist < 20 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
    }
  }

  /** LE PERFORATEUR : garde 9 à 15 m, télégraphie 0,75 s (cercle ivoire à ses pieds), puis une orbe lente non parable qui traverse murs et couverts sur 22 m (10 dégâts). */
  private aiPerforateur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.75;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.75) {
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY - 0.1, enemy.pos.z);
        const dir = new THREE.Vector3(
          this.player.pos.x - origin.x,
          this.player.pos.y + 1.0 - origin.y,
          this.player.pos.z - origin.z,
        ).normalize();
        // Traverse murs, piliers et couverts (pierce), non parable, 12 m/s pendant 1,85 s (22 m).
        this.spawnProjectile(origin.clone(), dir, 10, 12, false, 'orb', 0, 0xfff0c0, 1.3, 0, true, 1.85);
        this.audio.play('shotgun', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 0.7 });
        this.fx.ring(origin, 0.9);
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.perforateur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.2) * 0.05;
    // Il n'a pas besoin de ligne de vue : son orbe traverse le décor.
    if (enemy.attackCd <= 0 && dist < 16) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.0 });
    }
  }

  /** L'ACCUMULATEUR : garde 9 à 15 m, télégraphie 0,75 s, puis tire une salve d'orbes parables (6 dégâts, 17 m/s, une toutes les 0,14 s) : 1 orbe au premier tir, puis 2, 3, 4 et 5 au plus. */
  private aiAccumulateur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.75;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.75) {
        enemy.salvo = Math.min(5, enemy.salvo + 1);
        enemy.salvoFired = 0;
        this.accumulateurShot(enemy);
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      while (enemy.salvoFired < enemy.salvo && enemy.stateTime >= enemy.salvoFired * 0.14) this.accumulateurShot(enemy);
      if (enemy.stateTime > enemy.salvo * 0.14 + 0.25) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.accumulateur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.2) * 0.05;
    if (enemy.attackCd <= 0 && dist < 20 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.45 - enemy.salvo * 0.08 });
    }
  }

  private accumulateurShot(enemy: Enemy): void {
    enemy.salvoFired += 1;
    const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY - 0.1, enemy.pos.z);
    const dir = new THREE.Vector3(
      this.player.pos.x - origin.x,
      this.player.pos.y + 1.0 - origin.y,
      this.player.pos.z - origin.z,
    ).normalize();
    this.spawnProjectile(origin.clone(), dir, 6, 17, true, 'orb', 0, 0xffc050, 0.95, 0);
    this.audio.play('shotgun', { volume: 0.36, pan: this.panFor(enemy.pos), pitch: 1.35 + enemy.salvo * 0.08 });
    this.fx.ring(origin, 0.7);
  }

  /** LE GRAVEUR : garde 8 à 14 m, télégraphie 0,9 s en gravant une croix de cuivre de 9 m centrée sur le joueur (deux traits de 1,8 m de large), puis les traits éclatent : 12 dégâts, non parable. */
  private aiGraveur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.9) {
        const lx = enemy.lockX;
        const lz = enemy.lockZ;
        const gy = this.world.groundAt(lx, enemy.pos.y + 1.0, lz);
        this.fx.ring(new THREE.Vector3(lx, gy + 0.12, lz), 1.2);
        this.fx.flash(new THREE.Vector3(lx, gy + 0.5, lz), 2.6, 0xffb050);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.8 });
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.0) {
          const px = this.player.pos.x;
          const pz = this.player.pos.z;
          const onX = Math.abs(pz - lz) <= 0.9 && Math.abs(px - lx) <= 4.5;
          const onZ = Math.abs(px - lx) <= 0.9 && Math.abs(pz - lz) <= 4.5;
          if (onX || onZ) {
            this.damagePlayer(12, enemy);
            this.player.addShake(0.22);
            this.fx.sparks(new THREE.Vector3(px, this.player.pos.y + 0.4, pz), new THREE.Vector3(0, 1, 0), 12, 0xffb050);
          }
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.35) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.graveur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.05;
    if (enemy.attackCd <= 0 && dist < 16) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.75 });
    }
  }

  // ============================================================ v1.53 — LE BALAYEUR (chapitre 6), LA CLOISON (chapitre 7)
  /** LE BALAYEUR : garde 8 à 14 m, télégraphie 0,9 s (six cercles turquoise au sol sur la largeur de la salle), puis un rideau de courant part de sa ligne et balaie la salle vers la sortie à 9,5 m/s pendant 3,2 s : 12 dégâts si le rideau traverse le joueur (non parable, un dash passe au travers). */
  private aiBalayeur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.9) {
        enemy.curtainHit = false;
        enemy.state = 'attack';
        enemy.stateTime = 0;
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.25 });
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.12, enemy.lockZ), 1.2);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const z = enemy.lockZ + Math.min(3.2, enemy.stateTime) * 9.5;
      if (!enemy.curtainHit && this.player.isAlive() && !this.player.dashing) {
        if (Math.abs(this.player.pos.z - z) <= 0.6 && Math.abs(this.player.pos.x - enemy.pos.x) <= 14 && Math.abs(this.player.pos.y - enemy.pos.y) < 2.0) {
          enemy.curtainHit = true;
          this.damagePlayer(12, enemy);
          this.player.addShake(0.2);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.6, this.player.pos.z), new THREE.Vector3(0, 1, 0), 10, 0x7af0e0);
        }
      }
      if (enemy.stateTime >= 3.2) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.balayeur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.04;
    if (enemy.attackCd <= 0 && dist < 20 && this.canSee(enemy)) {
      enemy.lockZ = enemy.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.95 });
    }
  }

  /** LA CLOISON : garde 7 à 13 m, télégraphie 0,9 s (cercle cuivre à 2,6 m devant elle, sur la ligne vers le joueur), puis dresse une cloison de cuivre de 2,6 m de large sur 1,9 m de haut qui reste 6 s (tirs et ligne de vue coupés). */
  private aiCloison(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.9) {
        const lx = enemy.lockX;
        const lz = enemy.lockZ;
        const gy = this.world.groundAt(lx, enemy.pos.y + 1.0, lz);
        const clearOfPlayer = Math.abs(this.player.pos.x - lx) > 1.6 || Math.abs(this.player.pos.z - lz) > 1.6;
        const sameLevel = Math.abs(gy - enemy.pos.y) < 1.2 && !this.world.pointSolid(lx, gy + 0.9, lz, 0.4);
        if (clearOfPlayer && sameLevel) this.dropCloison(enemy, lx, lz);
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.2, 3.0);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    const hasPlate = this.cloisons.some((c) => c.active && c.ownerId === enemy.id);
    if (hasPlate) {
      // Derrière sa cloison : elle glisse de côté, sans avancer vers le joueur.
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    } else if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.cloison.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.04;
    if (enemy.attackCd <= 0 && !hasPlate && dist >= 5 && dist < 16 && this.canSee(enemy)) {
      const lx = enemy.pos.x + ux * 2.6;
      const lz = enemy.pos.z + uz * 2.6;
      enemy.lockX = lx;
      enemy.lockZ = lz;
      enemy.plateAxis = Math.abs(ux) >= Math.abs(uz) ? 0 : 1;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  // ============================================================ v1.54 — LE MIROIR (chapitre 2), LA LOUPE (chapitre 3)
  /** LE MIROIR : garde 9 à 14 m, télégraphie 0,9 s (cercle doré à ses pieds et trois cercles dorés le long de la ligne vers le joueur), puis tient sa glace 1,3 s : les tirs légers venant de face repartent en orbe dorée parable (7 dégâts, 18 m/s, une par 0,2 s) ; les coups lourds et le dos passent (takeDamage). Recharge 2,8 à 3,6 s. */
  private aiMiroir(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.9) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        this.audio.play('click', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.3 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 1.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.miroir.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.04;
    if (enemy.attackCd <= 0 && dist < 18 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
    }
  }

  /** LA LOUPE : garde 9 à 14 m, verrouille 0,9 s un foyer de 2,4 m de rayon au sol là où se tient le joueur (cercle orange) ; s'il reste dans le cercle jusqu'au bout, 12 dégâts non parables ; s'il en sort avant, le foyer s'éteint (récupération 0,5 s). Recharge 2,8 à 3,6 s. */
  private aiLoupe(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      const d = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ);
      if (d > 2.4) {
        // Le joueur est sorti du cercle : le foyer s'éteint sans blesser.
        enemy.state = 'recover';
        enemy.stateTime = 0;
        this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 0.7 });
        return;
      }
      if (enemy.stateTime >= 0.9) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), 2.4);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.5, enemy.lockZ), new THREE.Vector3(0, 1, 0), 16, 0xff9a40);
        this.audio.play('slam', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.35 });
        if (this.player.isAlive() && d <= 2.4) {
          this.damagePlayer(12, enemy);
          this.player.addShake(0.2);
        }
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.loupe.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist < 18 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  // ============================================================ v1.55 — LE PESE-OR (chapitre 5), LA SOUPAPE (chapitre 6)
  /** LE PESE-OR : garde 9 à 15 m, télégraphie 0,9 s deux cercles jaune-vert (un sous le joueur verrouillé, rayon 1,4 → 2,0 m ; un derrière lui, tangent sous ses pieds, centré à 5,6 m sur l'axe balance → joueur, rayon 4,4 → 5,6 m), puis pèse les pas : 12 dégâts non parables si le joueur est resté dans le premier ou s'il est dans le second (recul). */
  private aiPeseor(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.9) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const dx = this.player.pos.x - enemy.lockX;
        const dz = this.player.pos.z - enemy.lockZ;
        const bx = enemy.lockX + enemy.weighX * 5.6;
        const bz = enemy.lockZ + enemy.weighZ * 5.6;
        const stay = Math.hypot(dx, dz) <= 2.0;
        const retreat = Math.hypot(this.player.pos.x - bx, this.player.pos.z - bz) <= 5.6;
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), 2.0);
        if (stay || retreat) {
          this.fx.ring(new THREE.Vector3(bx, gy + 0.12, bz), 5.6);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.6, this.player.pos.z), new THREE.Vector3(0, 1, 0), 12, 0xf4ff4a);
          this.audio.play('slam', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.45 });
          if (this.player.isAlive()) {
            this.damagePlayer(12, enemy);
            this.player.addShake(0.2);
          }
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 0.75 });
        }
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.peseor.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist < 18 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.weighX = ux;
      enemy.weighZ = uz;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  /** LA SOUPAPE : garde 9 à 14 m, verrouille 0,9 s un cercle magenta de 3,2 m de rayon au sol sous le joueur (et un petit cercle central de 1,0 m), puis la vapeur jaillit : 12 dégâts non parables à qui se tient au sol dans les 3,2 m ; un saut, un dash ou un appui à 0,6 m ou plus au-dessus du sol passe au-dessus. */
  private aiSoupape(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.9;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.9) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const floorY = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
        const inCircle = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= 3.2;
        const low = this.player.pos.y - floorY < 0.6;
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), 3.2);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.5, enemy.lockZ), new THREE.Vector3(0, 1, 0), 16, 0xff3ad0);
        if (inCircle && low) {
          this.audio.play('slam', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.25 });
          if (this.player.isAlive()) {
            this.damagePlayer(12, enemy);
            this.player.addShake(0.2);
          }
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 0.9 });
        }
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.soupape.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist < 16 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  // ============================================================ v1.58 — L'ENRAYEUR (chapitre 7), LE SUINTEMENT (chapitre 4)
  /** L'ENRAYEUR : garde 8 à 14 m, verrouille 0,95 s un cercle bleu de 3,0 m au sol sous le joueur, puis l'enraye : dans le cercle, 8 dégâts non parables et vitesse ×0,45 pendant 3,0 s ; hors du cercle, rien. */
  private aiEnrayeur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.95;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.95) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const inCircle = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= 3.0;
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), 3.0);
        if (inCircle) {
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.6, this.player.pos.z), new THREE.Vector3(0, 1, 0), 12, 0x6ab8ff);
          this.audio.play('charge', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 0.65 });
          if (this.player.isAlive()) {
            this.damagePlayer(8, enemy);
            this.player.addShake(0.18);
            this.gripSlowT = 3.0;
          }
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 0.85 });
        }
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.enrayeur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist < 15 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.78 });
    }
  }

  /** LE SUINTEMENT : garde 9 à 15 m, verrouille 0,95 s un cercle vert de 2,4 m au sol sous le joueur, puis y laisse une flaque persistante 4,5 s : 8 dégâts non parables toutes les 0,6 s tant qu'on y reste. */
  private aiSuintement(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.95;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.95) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        enemy.puddles.push(enemy.lockX, enemy.lockZ, 2.4, 0, 0, 0, 4.5);
        while (enemy.puddles.length > 21) enemy.puddles.splice(0, 7);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), 2.4);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.4, enemy.lockZ), new THREE.Vector3(0, 1, 0), 14, 0x9aff6a);
        this.audio.play('slam', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.9 });
        enemy.attackCd = rand(3.2, 4.0);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.suintement.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 6 && dist < 16 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  /** v1.58 — LE SUINTEMENT (hôte) : durée des flaques et brûlure toutes les 0,6 s dans la flaque (8 dégâts). */
  private updateSuintement(dt: number): void {
    if (this.netGuest) return;
    for (const e of this.list) {
      if (e.type !== 'suintement' || !e.alive) continue;
      if (e.poolCd > 0) e.poolCd = Math.max(0, e.poolCd - dt);
      for (let i = 6; i < e.puddles.length; i += 7) e.puddles[i] = e.puddles[i]! - dt;
      for (let i = 0; i + 6 < e.puddles.length; ) {
        if (e.puddles[i + 6]! <= 0) e.puddles.splice(i, 7);
        else i += 7;
      }
      if (!this.player.isAlive() || e.poolCd > 0) continue;
      for (let i = 0; i + 6 < e.puddles.length; i += 7) {
        const px = e.puddles[i]!;
        const pz = e.puddles[i + 1]!;
        const pr = e.puddles[i + 2]!;
        if (Math.hypot(this.player.pos.x - px, this.player.pos.z - pz) <= pr) {
          e.poolCd = 0.6;
          this.damagePlayer(8, e);
          this.player.addShake(0.14);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.15, this.player.pos.z), new THREE.Vector3(0, 1, 0), 6, 0x9aff6a);
          break;
        }
      }
    }
  }

  /** v1.68 — LE BÛCHER (hôte) : le mur de feu brûle 3,0 s ; 5 dégâts non parables toutes les 0,5 s tant que le joueur
   *  reste à 0,75 m ou moins du segment (|Δy| < 2,6 m). */
  private updateBucherWalls(dt: number): void {
    if (this.netGuest) return;
    for (const e of this.list) {
      if (e.type !== 'bucher' || !e.alive || e.wallT <= 0) continue;
      if (e.wallCd > 0) e.wallCd = Math.max(0, e.wallCd - dt);
      if (e.wallCd > 0 || !this.player.isAlive()) continue;
      const half = ((BUCHER_COUNT - 1) / 2) * BUCHER_STEP;
      const rx = this.player.pos.x - e.wallX;
      const rz = this.player.pos.z - e.wallZ;
      const along = clamp(rx * e.wallDX + rz * e.wallDZ, -half, half);
      const cx = e.wallX + e.wallDX * along;
      const cz = e.wallZ + e.wallDZ * along;
      if (Math.hypot(this.player.pos.x - cx, this.player.pos.z - cz) <= BUCHER_R && Math.abs(this.player.pos.y - e.pos.y) < 2.6) {
        e.wallCd = BUCHER_TICK;
        this.damagePlayer(BUCHER_DMG, e);
        this.player.addShake(0.12);
        this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.6, this.player.pos.z), new THREE.Vector3(0, 1, 0), 6, 0xff8a3c);
        this.audio.play('bone', { volume: 0.35, pan: this.panFor(e.pos), pitch: 1.5 });
      }
    }
  }

  // ============================================================ v1.59 — LE BOUTOIR (chapitre 3), LA RONDE (chapitre 6)
  /** LE BOUTOIR : garde 8 à 14 m, verrouille 0,95 s un couloir rouge 0xff5a3c de 16 m (six cercles de 1,5 m de rayon), puis charge à 19 m/s sur 16 m : 15 dégâts non parables à 1,9 m ou moins pendant la charge, 1,0 s de récupération. */
  private aiBoutoir(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 7);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.95;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.02 + Math.sin(enemy.anim * 26) * 0.025;
      if (enemy.stateTime >= 0.95) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.chargeDist = 0;
        enemy.chargeHit = false;
        const spd = 19;
        enemy.vel.set(enemy.weighX * spd, 0, enemy.weighZ * spd);
        enemy.yaw = Math.atan2(enemy.weighX, enemy.weighZ);
        this.audio.play('ramCharge', { volume: 0.9, pan: this.panFor(enemy.pos), pitch: 0.72 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      enemy.velocityY -= 26 * dt;
      this.tmp.set(enemy.vel.x * dt, enemy.velocityY * dt, enemy.vel.z * dt);
      const res = { grounded: false, ceiling: false, wallX: 0, wallZ: 0 };
      this.world.moveBox(enemy.pos, enemy.radius, enemy.height, this.tmp, res);
      enemy.grounded = res.grounded;
      if (res.grounded && enemy.velocityY < 0) enemy.velocityY = 0;
      const wallHit = res.wallX !== 0 || res.wallZ !== 0;
      enemy.chargeDist += Math.hypot(enemy.vel.x, enemy.vel.z) * dt;
      enemy.yaw = Math.atan2(enemy.vel.x, enemy.vel.z);
      this.fx.steam(enemy.pos.clone().setY(enemy.pos.y + 0.25), 1);
      if (!enemy.chargeHit && dist < 1.9) {
        enemy.chargeHit = true;
        this.damagePlayer(15, enemy);
        const inv = 1 / Math.max(dist, 0.001);
        this.player.vel.x += (this.player.pos.x - enemy.pos.x) * inv * 12;
        this.player.vel.z += (this.player.pos.z - enemy.pos.z) * inv * 12;
        this.player.addShake(0.36);
        this.audio.play('ramHit', { volume: 0.72, pan: this.panFor(enemy.pos), pitch: 1.2 });
      }
      if (wallHit || enemy.chargeDist > 16 || enemy.stateTime > 1.4) {
        enemy.vel.set(0, 0, 0);
        enemy.state = 'recover';
        enemy.stateTime = 0;
        if (wallHit) {
          const back = new THREE.Vector3(-Math.sin(enemy.yaw), 0.4, -Math.cos(enemy.yaw)).normalize();
          this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.5), back, 14, 0xffa070);
          this.fx.ring(enemy.pos.clone(), 2.6);
          this.audio.play('ramHit', { volume: 0.9, pan: this.panFor(enemy.pos), pitch: 0.9 });
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 1.0) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.0, 3.8);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    this.facePlayer(enemy, dt, 7);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.boutoir.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 4.2)) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist < 16 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      const d = Math.hypot(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z) || 1;
      enemy.weighX = (enemy.lockX - enemy.pos.x) / d;
      enemy.weighZ = (enemy.lockZ - enemy.pos.z) / d;
      enemy.yaw = Math.atan2(enemy.weighX, enemy.weighZ);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.72 });
    }
  }

  /** LA RONDE : garde 9 à 14 m, verrouille un cercle violet 0xc9a0ff (1,4 → 2,4 m, 0,95 s) sur ta position, frappe 8 dégâts non parables s'il se referme sur toi, puis enchaîne deux autres cercles sur ta nouvelle position ; 0,35 s puis recharge 3,0 à 3,8 s. */
  private aiRonde(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 7);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.95;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 5.0) * 0.04;
      if (enemy.stateTime >= 0.95) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), 2.4);
        const inCircle = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= 2.4;
        if (inCircle) {
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.6, this.player.pos.z), new THREE.Vector3(0, 1, 0), 8, 0xc9a0ff);
          this.audio.play('charge', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.8 });
          if (this.player.isAlive()) {
            this.damagePlayer(8, enemy);
            this.player.addShake(0.12);
          }
        } else {
          this.audio.play('click', { volume: 0.3, pan: this.panFor(enemy.pos), pitch: 0.9 });
        }
        enemy.nextAtk += 1;
        if (enemy.nextAtk >= 3) {
          enemy.nextAtk = 0;
          enemy.state = 'attack';
          enemy.stateTime = 0;
          enemy.attackCd = rand(3.0, 3.8);
        } else {
          enemy.lockX = this.player.pos.x;
          enemy.lockZ = this.player.pos.z;
          enemy.stateTime = 0;
          this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.82 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.35) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.0, 3.8);
      }
      return;
    }
    this.facePlayer(enemy, dt, 7);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.ronde.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.8) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist < 15 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.nextAtk = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.86 });
    }
  }

  // ============================================================ v1.60 — LE MORTIER (L'ABÎME), LE CHANTRE (LE PANTHÉON)
  /** LE MORTIER : garde 10 à 18 m, n'a pas besoin de te voir ; à 6 m ou plus et moins de 24 m, il verrouille ta position, télégraphie 1,05 s (cercle ambre 0xffb040 à liseré sombre, rayon 2,8 m), puis tire un obus en cloche (0,75 s) qui retombe sur le cercle : 16 dégâts au centre, dégressifs jusqu'à 10,4 au bord, non parables. Recharge 3,0 à 3,8 s. */
  private aiMortier(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 7);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 1.05;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.02 + Math.sin(enemy.anim * 22) * 0.02;
      if (enemy.stateTime >= 1.05) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY + 0.35, enemy.pos.z);
        const target = new THREE.Vector3(enemy.lockX, gy + 0.1, enemy.lockZ);
        this.dropLob(origin, target, 0.75, MORTIER_R, 16, 0xffb040);
        enemy.state = 'attack';
        enemy.stateTime = 0;
        this.audio.play('shotgun', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.62 });
        this.fx.ring(origin, 1.0);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.9) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.0, 3.8);
      }
      return;
    }
    this.facePlayer(enemy, dt, 7);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 18) {
      dx = ux;
      dz = uz;
    } else if (dist < 10) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.mortier.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.04;
    // Pas de canSee : l'obus passe par-dessus le couvert, seule la distance compte (6 m ou plus, moins de 24 m).
    if (enemy.attackCd <= 0 && dist >= 6 && dist < 24) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.6 });
    }
  }

  /** LE CHANTRE : garde 9 à 15 m, ne frappe pas ; dès qu'un allié à 7,0 m ou moins n'est pas renforcé, télégraphie 1,0 s (cercle doré 0xffe070 à liseré sombre, 2,0 → 7,0 m), puis donne un RENFORT de 24 points pendant 6,0 s à quatre alliés au plus dans les 7,0 m. Recharge 4,0 à 5,0 s. */
  private aiChantre(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 7);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 1.0;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 9) * 0.03;
      if (enemy.stateTime >= 1.0) {
        const given = this.applyChantreRenfort(enemy);
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.nextAtk = given;
        this.audio.play('goldFanfare', { volume: 0.22, pan: this.panFor(enemy.pos), pitch: 1.5 });
        if (given === 0) {
          enemy.state = 'chase';
          enemy.stateTime = 0;
          enemy.attackCd = rand(1.0, 1.5);
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(4.0, 5.0);
      }
      return;
    }
    this.facePlayer(enemy, dt, 7);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 15) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.chantre.speed, dt);
    enemy.bobY = 0.02 + Math.sin(enemy.anim * 2.2) * 0.03;
    if (enemy.attackCd <= 0 && dist < 20 && this.chantreHasTarget(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.15 });
    }
  }

  /** LE CHANTRE : un allié vivant (hors gardien, boss, cible et sentinelle) à 7,0 m ou moins n'a pas encore de renfort. */
  private chantreHasTarget(enemy: Enemy): boolean {
    for (const o of this.list) {
      if (o === enemy || !o.alive) continue;
      if (o.type === 'salle' || o.type === 'boss' || o.type === 'target' || o.type === 'sentinelle') continue;
      if (o.renfort > 0) continue;
      const dx = o.pos.x - enemy.pos.x;
      const dz = o.pos.z - enemy.pos.z;
      if (dx * dx + dz * dz <= CHANTRE_RADIUS * CHANTRE_RADIUS && Math.abs(o.pos.y - enemy.pos.y) < 2.5) return true;
    }
    return false;
  }

  /** LE CHANTRE : lie jusqu'à quatre alliés dans les 7,0 m (RENFORT 24 points, 6,0 s, anneau doré). Retourne le nombre d'alliés liés. */
  private applyChantreRenfort(enemy: Enemy): number {
    let n = 0;
    for (const o of this.list) {
      if (n >= CHANTRE_MAX) break;
      if (o === enemy || !o.alive) continue;
      if (o.type === 'salle' || o.type === 'boss' || o.type === 'target' || o.type === 'sentinelle') continue;
      if (o.renfort > 0) continue;
      const dx = o.pos.x - enemy.pos.x;
      const dz = o.pos.z - enemy.pos.z;
      if (dx * dx + dz * dz > CHANTRE_RADIUS * CHANTRE_RADIUS || Math.abs(o.pos.y - enemy.pos.y) >= 2.5) continue;
      o.renfort = CHANTRE_RENFORT;
      o.renfortT = CHANTRE_RENFORT_T;
      n++;
      const gy = this.world.groundAt(o.pos.x, o.pos.y + 1.0, o.pos.z);
      this.fx.ring(new THREE.Vector3(o.pos.x, gy + 0.12, o.pos.z), 2.0);
      this.fx.sparks(new THREE.Vector3(o.pos.x, o.pos.y + 1.0, o.pos.z), new THREE.Vector3(0, 1, 0), 8, 0xffe070);
    }
    return n;
  }

  // ============================================================ v1.61 — LE RODEUR (LE COFFRE), LE PHARE (LA PORTE DE CUIVRE)
  /** LE RODEUR : invisible en approche (seul l'anneau violet 0x6a5cc8 de 0,55 m à ses pieds le trahit) ; entre 4 et 9 m il se montre, verrouille la position du joueur et télégraphie 1,0 s un cercle violet 0x9a8cff à liseré sombre, rayon 1,6 → 2,8 m ; à la fin des 1,0 s, jusqu'à 14 dégâts non parables au centre (dégressifs, 4 au bord). Frappe 0,45 s, récupération visible 0,7 s, puis il redevient invisible après 0,7 s de traque. Recharge 2,4 à 3,2 s. */
  private aiRodeur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      enemy.hidden = true;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'windup') {
      enemy.hidden = false;
      enemy.telegraph = RODEUR_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 14) * 0.05;
      if (enemy.stateTime >= RODEUR_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const at = new THREE.Vector3(enemy.lockX, gy, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), RODEUR_R);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 1.0, enemy.lockZ), new THREE.Vector3(0, 1, 0), 10, 0x9a8cff);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.4 });
        this.damageAreaPlayer(at, RODEUR_R, RODEUR_DMG);
        const p = this.partner;
        if (p && p.alive()) {
          const pd = Math.hypot(p.pos.x - enemy.lockX, p.pos.z - enemy.lockZ);
          if (pd < RODEUR_R) p.onDamage(RODEUR_DMG * this.dmgMul() * (1 - pd / (RODEUR_R * 1.4)), enemy.pos.clone());
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      enemy.hidden = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // Exposé : visible et vulnérable, il recule un peu avant de se fondre dans le décor.
      enemy.hidden = false;
      this.facePlayer(enemy, dt, 7);
      const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
      const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
      this.moveGround(enemy, -ux * 0.6, -uz * 0.6, CFG.rodeur.speed * 0.6, dt);
      if (enemy.stateTime > 0.7) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.2);
      }
      return;
    }
    // Traque : visible 0,7 s après la récupération, puis invisible (hidden).
    enemy.hidden = enemy.stateTime > 0.7;
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 8) {
      dx = ux;
      dz = uz;
    } else if (dist < 4) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.6;
      dz = ux * enemy.orbitDir * 0.6;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.rodeur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.03;
    if (enemy.attackCd <= 0 && dist < 9) {
      enemy.hidden = false;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.7 });
    }
  }

  /** LE PHARE : garde 8 à 14 m, à vue ; depuis 4 à 16 m il s'arrête et télégraphie 1,0 s cinq cercles cyan 0x38d8e8 à liseré sombre (rayon 0,9 m, centrés de 2,5 à 14,5 m) sur l'axe verrouillé (la visée suit le joueur 0,6 s puis se fige) ; puis un rayon continu cyan 0x38d8e8 de 16 m pendant 2,2 s : 6 dégâts non parables toutes les 0,7 s (trois touches au plus, 18 dégâts) si la capsule du joueur (0,75 m de l'axe) coupe la ligne avant le mur. Récupération 0,8 s, recharge 3,2 à 4,0 s. */
  private aiPhare(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 1.0;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.02 + Math.sin(enemy.anim * 18) * 0.03;
      // La visée suit le joueur pendant 0,6 s ; l'axe se fige ensuite pour les 0,4 dernières secondes.
      if (enemy.stateTime < 0.6) {
        const ddx = this.player.pos.x - enemy.pos.x;
        const ddz = this.player.pos.z - enemy.pos.z;
        const d = Math.hypot(ddx, ddz) || 1;
        enemy.beamDX = ddx / d;
        enemy.beamDZ = ddz / d;
      }
      enemy.yaw = Math.atan2(enemy.beamDX, enemy.beamDZ);
      if (enemy.stateTime >= 1.0) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.beamTick = PHARE_TICK;
        this.audio.play('beam', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 1.1 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 26) * 0.04;
      const from = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY, enemy.pos.z);
      const along = new THREE.Vector3(enemy.beamDX, 0, enemy.beamDZ);
      const ray = this.world.raycast(from, along, PHARE_LEN);
      const wallD = ray ? Math.hypot(ray.point.x - from.x, ray.point.z - from.z) : PHARE_LEN;
      const end = from.clone().addScaledVector(along, wallD);
      // Rayon continu : deux traçantes ré-armées chaque image (cyan 0x38d8e8 et cœur pâle 0xd8ffff).
      this.fx.tracer(from, end, 0x38d8e8, 0.07, 0.26);
      this.fx.tracer(from, end, 0xd8ffff, 0.05, 0.1);
      enemy.beamTick -= dt;
      if (enemy.beamTick <= 0) {
        enemy.beamTick += PHARE_TICK;
        // Touche si la capsule du joueur (rayon 0,72 m) coupe la bande, avant le mur.
        const px = this.player.pos.x - from.x;
        const pz = this.player.pos.z - from.z;
        const pAlong = px * enemy.beamDX + pz * enemy.beamDZ;
        const perp = Math.abs(px * enemy.beamDZ - pz * enemy.beamDX);
        if (pAlong > 0 && pAlong < wallD && perp < PHARE_HALF + 0.02) {
          this.damagePlayer(PHARE_DMG, enemy);
          this.fx.sparks(this.player.pos.clone().setY(this.player.pos.y + 1.1), new THREE.Vector3(0, 1, 0), 6, 0x38d8e8);
        }
        const p = this.partner;
        if (p && p.alive()) {
          const qx = p.pos.x - from.x;
          const qz = p.pos.z - from.z;
          const qAlong = qx * enemy.beamDX + qz * enemy.beamDZ;
          const qPerp = Math.abs(qx * enemy.beamDZ - qz * enemy.beamDX);
          if (qAlong > 0 && qAlong < wallD && qPerp < PHARE_HALF + 0.02) p.onDamage(PHARE_DMG * this.dmgMul(), enemy.pos.clone());
        }
      }
      // Un mur entre lui et le joueur casse le rayon ; la durée écoulée le termine aussi.
      if (enemy.stateTime >= PHARE_BEAM_T || !this.canSee(enemy)) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.2, 4.0);
        this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.8 });
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.phare.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.03;
    if (enemy.attackCd <= 0 && dist >= 4 && dist <= PHARE_LEN && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      const ddx = enemy.lockX - enemy.pos.x;
      const ddz = enemy.lockZ - enemy.pos.z;
      const d = Math.hypot(ddx, ddz) || 1;
      enemy.beamDX = ddx / d;
      enemy.beamDZ = ddz / d;
      enemy.yaw = Math.atan2(enemy.beamDX, enemy.beamDZ);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.25 });
    }
  }

  // ============================================================ v1.63 — LE PIVOT, L'ENTRAVE
  /** LE PIVOT (v1.63) : échangeur de place. Il garde 8 à 13 m à vue ; depuis 5 à 18 m, il s'arrête et
   *  télégraphie 1,0 s un cercle magenta 0xe060ff à liseré sombre de 2,9 m sur la position verrouillée du
   *  joueur (et un anneau magenta de 1,3 m à ses pieds). À la fin des 1,0 s, si le joueur est encore dans
   *  le cercle : 6 dégâts non parables et ÉCHANGE DE PLACE — le joueur prend la position du PIVOT, le PIVOT
   *  prend celle du joueur. Récupération 0,8 s, recharge 2,6 à 3,4 s. */
  private aiPivot(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 7);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = PIVOT_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 20) * 0.04;
      if (enemy.stateTime >= PIVOT_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const inCircle =
          Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= PIVOT_R &&
          Math.abs(this.player.pos.y - gy) < 2.6 &&
          this.player.isAlive();
        if (inCircle) {
          const oldX = this.player.pos.x;
          const oldZ = this.player.pos.z;
          const ex = enemy.pos.x;
          const ez = enemy.pos.z;
          const pgy = this.world.groundAt(ex, enemy.pos.y + 1.0, ez);
          const egy = this.world.groundAt(oldX, this.player.pos.y + 1.0, oldZ);
          this.damagePlayer(PIVOT_DMG, enemy);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), PIVOT_R);
          this.fx.sparks(new THREE.Vector3(oldX, this.player.pos.y + 1.0, oldZ), new THREE.Vector3(0, 1, 0), 12, 0xe060ff);
          this.fx.sparks(new THREE.Vector3(ex, enemy.pos.y + 1.0, ez), new THREE.Vector3(0, 1, 0), 12, 0xe060ff);
          this.fx.flash(new THREE.Vector3(ex, enemy.pos.y + 1.0, ez), 2.2, 0xe060ff);
          // Échange de place : le joueur prend la place du PIVOT, le PIVOT prend celle du joueur.
          this.player.pos.set(ex, pgy, ez);
          this.player.vel.set(0, 0, 0);
          this.player.invulnerable = Math.max(this.player.invulnerable, 0.5);
          this.player.addShake(0.3);
          enemy.pos.set(oldX, egy, oldZ);
          enemy.lockX = oldX;
          enemy.lockZ = oldZ;
          this.audio.play('parry', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.3 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.0 });
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0.2, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 7);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.pivot.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.8) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 18 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.05 });
    }
  }

  /** L'ENTRAVE (v1.63) : enchaîneuse. Elle garde 7 à 12 m à vue ; depuis 5 à 16 m, elle s'arrête et
   *  télégraphie 1,0 s un cercle vert 0x6aff9a à liseré sombre de 2,6 m sur la position verrouillée du
   *  joueur. À la fin des 1,0 s, si le joueur est encore dans le cercle : 5 dégâts non parables et il reste
   *  ENCHAÎNÉ 2,0 s au point verrouillé (rayon 2,6 m : toute vitesse qui l'éloigne est annulée, le dash ne
   *  rompt pas la chaîne) ; la chaîne se rompt à la fin des 2,0 s ou à la mort de L'ENTRAVE.
   *  Récupération 0,8 s, recharge 3,0 à 3,8 s. */
  private aiEntrave(enemy: Enemy, dt: number, dist: number): void {
    // Chaîne active : le joueur est retenu dans un rayon de 2,6 m autour du point d'ancrage.
    if (enemy.chainT > 0) {
      enemy.chainT = Math.max(0, enemy.chainT - dt);
      if (this.player.isAlive()) {
        const cx = this.player.pos.x - enemy.chainX;
        const cz = this.player.pos.z - enemy.chainZ;
        const cd = Math.hypot(cx, cz);
        if (cd > 0.001) {
          const ux = cx / cd;
          const uz = cz / cd;
          // Vitesse radiale sortante annulée (le dash ne rompt pas la chaîne).
          const away = this.player.vel.x * ux + this.player.vel.z * uz;
          if (away > 0) {
            this.player.vel.x -= ux * away;
            this.player.vel.z -= uz * away;
          }
          // Au-delà du rayon (après un dash), une vitesse de rappel ramène le joueur dans le cercle.
          if (cd > ENTRAVE_R && !this.player.dashing) {
            const pull = Math.min(14, (cd - ENTRAVE_R) * 30);
            this.player.vel.x -= ux * pull;
            this.player.vel.z -= uz * pull;
          }
        }
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY * 0.72, enemy.pos.z),
          new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.05, this.player.pos.z),
          0x6aff9a,
          0.06,
          0.09,
        );
      }
    }
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 7);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = ENTRAVE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 18) * 0.03;
      if (enemy.stateTime >= ENTRAVE_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const inCircle =
          Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= ENTRAVE_R &&
          Math.abs(this.player.pos.y - gy) < 2.6 &&
          this.player.isAlive();
        if (inCircle) {
          this.damagePlayer(ENTRAVE_DMG, enemy);
          enemy.chainX = enemy.lockX;
          enemy.chainZ = enemy.lockZ;
          enemy.chainT = ENTRAVE_CHAIN_T;
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), ENTRAVE_R);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.8, this.player.pos.z), new THREE.Vector3(0, 1, 0), 10, 0x6aff9a);
          this.audio.play('parry', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.75 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 0.8 });
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.0, 3.8);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux * 0.7;
      dz = -uz * 0.7;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.entrave.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.04;
    if (enemy.attackCd <= 0 && enemy.chainT <= 0 && dist >= 5 && dist <= 16 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  // ============================================================ v1.64 — L'ÉCHO, L'ÉCUEIL
  /** L'ÉCHO (v1.64) : copieur. Il ne poursuit pas : il garde avec le joueur un décalage fixe de 6 à 8 m
   *  (copyX/copyZ) et refait ses pas à l'identique (sa cible est joueur + décalage, atteinte à 3,4 m/s par
   *  moveGround : murs et blocs l'arrêtent). Depuis 3,5 à 10 m et à vue, il s'arrête et télégraphie 1,0 s un
   *  cercle cyan 0x36c8b8 à liseré sombre de 2,7 m sur la position verrouillée du joueur. À la fin des 1,0 s,
   *  joueur dans le cercle : 5 dégâts non parables ; puis il change de côté (le décalage s'inverse).
   *  Récupération 0,8 s, recharge 2,8 à 3,6 s. */
  private aiEcho(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 7);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = ECHO_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 18) * 0.05;
      if (enemy.stateTime >= ECHO_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const inCircle =
          Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= ECHO_R &&
          Math.abs(this.player.pos.y - gy) < 2.6 &&
          this.player.isAlive();
        if (inCircle) {
          this.damagePlayer(ECHO_DMG, enemy);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), ECHO_R);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 12, 0x36c8b8);
          this.audio.play('parry', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.0 });
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.facePlayer(enemy, dt, 7);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        // L'ÉCHO change de côté après chaque cercle : le décalage s'inverse.
        enemy.copyX = -enemy.copyX;
        enemy.copyZ = -enemy.copyZ;
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 7);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    // Copie des pas : la cible est le joueur plus le décalage fixe ; il refait donc chaque pas du joueur.
    if (enemy.copyX === 0 && enemy.copyZ === 0) {
      let ox = enemy.pos.x - this.player.pos.x;
      let oz = enemy.pos.z - this.player.pos.z;
      let od = Math.hypot(ox, oz);
      if (od < 0.01) {
        ox = 0;
        oz = 1;
        od = 1;
      }
      const want = Math.min(ECHO_OFFSET_MAX, Math.max(ECHO_OFFSET_MIN, od));
      enemy.copyX = (ox / od) * want;
      enemy.copyZ = (oz / od) * want;
    }
    const tx = this.player.pos.x + enemy.copyX;
    const tz = this.player.pos.z + enemy.copyZ;
    const mx = tx - enemy.pos.x;
    const mz = tz - enemy.pos.z;
    const md = Math.hypot(mx, mz);
    const sep = this.separation(enemy);
    const dx = md > 0.35 ? mx / md : 0;
    const dz = md > 0.35 ? mz / md : 0;
    this.facePlayer(enemy, dt, 7);
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.echo.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 3.5 && dist <= 10 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  /** L'ÉCUEIL (v1.64) : dresseur de mur. Il garde 6 à 10 m à vue (2,8 m/s) ; depuis 4 à 14 m et à vue, il
   *  s'arrête et télégraphie 1,0 s un cercle ardoise 0x7a9ab8 à liseré sombre de 3,0 m verrouillé sur la
   *  position du joueur. À la fin des 1,0 s : joueur dans le cercle → 4 dégâts non parables et repoussé au
   *  bord ; puis le cercle devient SOLIDE 3,0 s (wardT) : le joueur qui tente d'y entrer est repoussé au bord
   *  et sa vitesse entrante est annulée. Un seul cercle solide à la fois. Récupération 0,8 s, recharge 2,6 à 3,4 s. */
  private aiEcueil(enemy: Enemy, dt: number, dist: number): void {
    // Cercle solide actif : le joueur ne peut pas y entrer (poussé au bord, vitesse entrante annulée).
    if (enemy.wardT > 0) {
      enemy.wardT = Math.max(0, enemy.wardT - dt);
      if (this.player.isAlive()) {
        const cx = this.player.pos.x - enemy.lockX;
        const cz = this.player.pos.z - enemy.lockZ;
        const cd = Math.hypot(cx, cz);
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        if (cd < ECUEIL_R && Math.abs(this.player.pos.y - gy) < 2.6) {
          const ux = cd > 0.001 ? cx / cd : 1;
          const uz = cd > 0.001 ? cz / cd : 0;
          this.player.pos.x = enemy.lockX + ux * (ECUEIL_R + 0.02);
          this.player.pos.z = enemy.lockZ + uz * (ECUEIL_R + 0.02);
          const inward = -(this.player.vel.x * ux + this.player.vel.z * uz);
          if (inward > 0) {
            this.player.vel.x += ux * inward;
            this.player.vel.z += uz * inward;
          }
        }
      }
    }
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = ECUEIL_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 16) * 0.03;
      if (enemy.stateTime >= ECUEIL_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const cx = this.player.pos.x - enemy.lockX;
        const cz = this.player.pos.z - enemy.lockZ;
        const cd = Math.hypot(cx, cz);
        const inCircle = cd <= ECUEIL_R && Math.abs(this.player.pos.y - gy) < 2.6 && this.player.isAlive();
        if (inCircle) {
          const ux = cd > 0.001 ? cx / cd : 1;
          const uz = cd > 0.001 ? cz / cd : 0;
          this.damagePlayer(ECUEIL_DMG, enemy);
          this.player.pos.x = enemy.lockX + ux * (ECUEIL_R + 0.05);
          this.player.pos.z = enemy.lockZ + uz * (ECUEIL_R + 0.05);
          this.player.addShake(0.2);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 12, 0x7a9ab8);
          this.audio.play('parry', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.0 });
        }
        enemy.wardT = ECUEIL_WARD_T;
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), ECUEIL_R);
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.5) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 10) {
      dx = ux;
      dz = uz;
    } else if (dist < 6) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.ecueil.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.2) * 0.04;
    if (enemy.attackCd <= 0 && enemy.wardT <= 0 && dist >= 4 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  // ============================================================ v1.65 — LE PISTEUR, L'ÉVENTAIL
  /** LE PISTEUR (v1.65) : traqueur. Il garde 8 à 13 m à vue (2,8 m/s). Depuis 6 à 15 m et à vue, il s'arrête et
   *  traque 1,2 s un cercle rose 0xe060a0 à liseré sombre dont le rayon se referme de 3,2 à 2,4 m (PISTEUR_R0 →
   *  PISTEUR_R) : le centre n'est PAS verrouillé, il se déplace vers le joueur à 4,0 m/s (PISTEUR_SPEED) pendant
   *  les 1,2 s. À la fin des 1,2 s, joueur à 2,4 m ou moins du centre : 7 dégâts non parables ; sinon clic sans
   *  dégât. Frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s. */
  private aiPisteur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 7);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = PISTEUR_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 20) * 0.04;
      // Le centre du cercle poursuit le joueur : il n'est pas verrouillé.
      const tx = this.player.pos.x - enemy.lockX;
      const tz = this.player.pos.z - enemy.lockZ;
      const td = Math.hypot(tx, tz);
      if (td > 0.001) {
        const step = Math.min(td, PISTEUR_SPEED * dt);
        enemy.lockX += (tx / td) * step;
        enemy.lockZ += (tz / td) * step;
      }
      if (enemy.stateTime >= PISTEUR_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const inCircle =
          Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= PISTEUR_R &&
          Math.abs(this.player.pos.y - gy) < 2.6 &&
          this.player.isAlive();
        if (inCircle) {
          this.damagePlayer(PISTEUR_DMG, enemy);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), PISTEUR_R);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 12, 0xe060a0);
          this.audio.play('parry', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.0 });
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.facePlayer(enemy, dt, 7);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 7);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.pisteur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 6 && dist <= 15 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  /** Centre (x, z) du cercle i de l'éventail de L'ÉVENTAIL : axe verrouillé (fanX, fanZ) tourné de
   *  (i − 2) × 0,36 rad, à la distance fanD du lanceur. */
  private eventailCentre(enemy: Enemy, i: number): { x: number; z: number } {
    const a = (i - (EVENTAIL_COUNT - 1) / 2) * EVENTAIL_STEP;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const dx = enemy.fanX * ca + enemy.fanZ * sa;
    const dz = -enemy.fanX * sa + enemy.fanZ * ca;
    return { x: enemy.pos.x + dx * enemy.fanD, z: enemy.pos.z + dz * enemy.fanD };
  }

  /** L'ÉVENTAIL (v1.65) : garde 9 à 14 m à vue (2,6 m/s). Depuis 6 à 14 m et à vue, il s'arrête et télégraphie
   *  1,1 s cinq cercles verts 0x9ae04a à liseré sombre, de 2,0 m de rayon (1,5 → 2,0 m), alignés en éventail
   *  sur l'axe verrouillé vers le joueur au début de l'armement (un cercle tous les 0,36 rad, de −0,72 à +0,72 rad),
   *  chacun centré à la distance où se trouve le joueur au début de l'armement (entre 5 et 14 m du lanceur).
   *  À la fin des 1,1 s, chaque cercle éclate : 8 dégâts non parables si le joueur est dans l'un d'eux (un seul coup).
   *  Frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s. */
  private aiEventail(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = EVENTAIL_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 16) * 0.03;
      if (enemy.stateTime >= EVENTAIL_WINDUP) {
        let hitX = 0;
        let hitZ = 0;
        let hitGy = 0;
        let hit = false;
        for (let i = 0; i < EVENTAIL_COUNT && !hit; i++) {
          const c = this.eventailCentre(enemy, i);
          const gy = this.world.groundAt(c.x, enemy.pos.y + 1.0, c.z);
          if (
            Math.hypot(this.player.pos.x - c.x, this.player.pos.z - c.z) <= EVENTAIL_R &&
            Math.abs(this.player.pos.y - gy) < 2.6 &&
            this.player.isAlive()
          ) {
            hit = true;
            hitX = c.x;
            hitZ = c.z;
            hitGy = gy;
          }
        }
        if (hit) {
          this.damagePlayer(EVENTAIL_DMG, enemy);
          this.fx.ring(new THREE.Vector3(hitX, hitGy + 0.12, hitZ), EVENTAIL_R);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 12, 0x9ae04a);
          this.audio.play('parry', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.15 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.0 });
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.eventail.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.2) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 6 && dist <= 14 && this.canSee(enemy)) {
      enemy.fanX = ux;
      enemy.fanZ = uz;
      enemy.fanD = Math.min(14, Math.max(5, dist));
      enemy.yaw = Math.atan2(ux, uz);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  // ============================================================ v1.66 — L’AURÉOLE, LE DEVIN
  /** L’AURÉOLE (v1.66) : couronne creuse. Il garde 7 à 12 m à vue (2,9 m/s), approche au-delà de 12 m, recule
   *  sous 7 m (×0,6) et orbite entre les deux (×0,4). Depuis 5 à 14 m et à vue, il s’arrête et télégraphie 1,0 s
   *  une couronne 0xf8c040 verrouillée sur la position du joueur : rayon intérieur 1,2 → 1,8 m (AUREOLE_R_IN),
   *  rayon extérieur 2,8 → 4,2 m (AUREOLE_R_OUT). À la fin des 1,0 s, joueur à plus de 1,8 m et à 4,2 m ou moins
   *  du centre (|Δy| < 2,6 m) : 6 dégâts non parables (AUREOLE_DMG) ; le disque intérieur et l’extérieur sont
   *  sûrs. Frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s. */
  private aiAureole(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = AUREOLE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= AUREOLE_WINDUP) {
        let gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        if (Math.abs(gy - this.player.pos.y) > 2.6) gy = this.player.pos.y;
        const cd = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ);
        const inRing =
          cd > AUREOLE_R_IN &&
          cd <= AUREOLE_R_OUT &&
          Math.abs(this.player.pos.y - gy) < 2.6 &&
          this.player.isAlive();
        if (inRing) {
          this.damagePlayer(AUREOLE_DMG, enemy);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), AUREOLE_R_OUT);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), AUREOLE_R_IN);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 12, 0xf8c040);
          this.audio.play('parry', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.05 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.0 });
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.aureole.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.2) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.75 });
    }
  }

  /** LE DEVIN (v1.66) : anticipateur. Il garde 8 à 13 m à vue (3,0 m/s), approche au-delà de 13 m, recule
   *  sous 8 m (×0,6) et orbite entre les deux (×0,4). Depuis 6 à 14 m et à vue, il s’arrête et calcule le point
   *  où le joueur sera dans 1,0 s à vitesse constante (position + vitesse × DEVIN_LEAD 1,0 s, décalage plafonné
   *  à DEVIN_LEAD_MAX 9,0 m). Il télégraphie 1,0 s un cercle 0x7ae0ff, rayon 1,4 → 2,2 m (DEVIN_R0 → DEVIN_R),
   *  centré sur ce point prévu. À la fin des 1,0 s, joueur à 2,2 m ou moins du point (|Δy| < 2,6 m) :
   *  7 dégâts non parables (DEVIN_DMG) ; sinon clic sans dégât. Frappe 0,45 s, récupération 0,8 s,
   *  recharge 2,8 à 3,6 s. */
  private aiDevin(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = DEVIN_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 18) * 0.04;
      if (enemy.stateTime >= DEVIN_WINDUP) {
        // Point prévu parfois hors de la salle (décalage plafonné à 9,0 m) : on retombe sur le sol du joueur.
        let gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        if (Math.abs(gy - this.player.pos.y) > 2.6) gy = this.player.pos.y;
        const inCircle =
          Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= DEVIN_R &&
          Math.abs(this.player.pos.y - gy) < 2.6 &&
          this.player.isAlive();
        if (inCircle) {
          this.damagePlayer(DEVIN_DMG, enemy);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), DEVIN_R);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 12, 0x7ae0ff);
          this.audio.play('parry', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.0 });
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.devin.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 6 && dist <= 14 && this.canSee(enemy)) {
      // Le point prévu : position du joueur + vitesse × 1,0 s, décalage plafonné à 9,0 m.
      let lx = this.player.pos.x + this.player.vel.x * DEVIN_LEAD;
      let lz = this.player.pos.z + this.player.vel.z * DEVIN_LEAD;
      const ox = lx - this.player.pos.x;
      const oz = lz - this.player.pos.z;
      const od = Math.hypot(ox, oz);
      if (od > DEVIN_LEAD_MAX) {
        lx = this.player.pos.x + (ox / od) * DEVIN_LEAD_MAX;
        lz = this.player.pos.z + (oz / od) * DEVIN_LEAD_MAX;
      }
      enemy.lockX = lx;
      enemy.lockZ = lz;
      enemy.yaw = Math.atan2(lx - enemy.pos.x, lz - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.95 });
    }
  }

  // ============================================================ v1.67 — LE PROJECTEUR, LE VITRAIL
  /** LE PROJECTEUR (v1.67) : faisceau balayant. Il garde 9 à 14 m à vue (2,6 m/s), approche au-delà de 14 m, recule
   *  sous 9 m (×0,6) et orbite entre les deux (×0,4). L'armement se fait de 5 à 14 m et à vue : il s'arrête et
   *  télégraphie 1,0 s six cercles 0xff8a4a le long d'un trait de 11 m de chaque côté de lui, dans l'axe verrouillé
   *  vers le joueur. Puis le trait s'allume et balaie 100° (PROJ_SWEEP 1,75 rad) en 1,3 s (PROJ_SWEEP_T) autour de lui,
   *  du côté de son orbite : 6 dégâts non parables (PROJ_DMG) au passage si le joueur est à 0,85 m ou moins du trait
   *  (PROJ_HALF) et à moins de 0,85 m du sol, une seule fois par balayage. Les murs arrêtent le trait. Récupération
   *  0,8 s, recharge 2,8 à 3,6 s. */
  private aiProjecteur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = PROJ_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      enemy.yaw = Math.atan2(enemy.volley[0] ?? 0, enemy.volley[1] ?? 1);
      if (enemy.stateTime >= PROJ_WINDUP) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        this.audio.play('beam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.3 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const lx = enemy.volley[0] ?? 0;
      const lz = enemy.volley[1] ?? 1;
      const k = Math.min(1, enemy.stateTime / PROJ_SWEEP_T);
      const a = enemy.orbitDir * PROJ_SWEEP * k;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const bx = lx * ca - lz * sa;
      const bz = lx * sa + lz * ca;
      const ox = enemy.pos.x;
      const oz = enemy.pos.z;
      const oy = enemy.pos.y + 0.55;
      const origin = new THREE.Vector3(ox, oy, oz);
      const endA = new THREE.Vector3(ox + bx * PROJ_LEN, oy, oz + bz * PROJ_LEN);
      const endB = new THREE.Vector3(ox - bx * PROJ_LEN, oy, oz - bz * PROJ_LEN);
      const hitA = this.world.raycast(origin, new THREE.Vector3(bx, 0, bz), PROJ_LEN);
      const hitB = this.world.raycast(origin, new THREE.Vector3(-bx, 0, -bz), PROJ_LEN);
      if (hitA) endA.copy(hitA.point).setY(oy);
      if (hitB) endB.copy(hitB.point).setY(oy);
      this.fx.tracer(endA, endB, 0xff8a4a, 0.07, 0.22);
      this.fx.tracer(endA, endB, 0xffe0b0, 0.05, 0.08);
      if (enemy.dashCombo === 0 && this.player.isAlive()) {
        const rx = this.player.pos.x - ox;
        const rz = this.player.pos.z - oz;
        const along = rx * bx + rz * bz;
        const side = Math.abs(rx * bz - rz * bx);
        const maxA = hitA ? Math.hypot(endA.x - ox, endA.z - oz) : PROJ_LEN;
        const maxB = hitB ? Math.hypot(endB.x - ox, endB.z - oz) : PROJ_LEN;
        if (along >= -maxB && along <= maxA && side <= PROJ_HALF && this.player.pos.y - enemy.pos.y < 0.85) {
          enemy.dashCombo = 1;
          this.damagePlayer(PROJ_DMG, enemy);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 8, 0xffb070);
          this.audio.play('parry', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.2 });
        }
      }
      if (enemy.stateTime >= PROJ_SWEEP_T) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 14) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.projecteur.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.2) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.volley.length = 0;
      enemy.volley.push(ux, uz);
      enemy.yaw = Math.atan2(ux, uz);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  /** v1.67 — Centre de la bulle d'un VITRAIL : le porteur vivant (bubbleAim) ou lui-même. */
  private vitrailCentre(enemy: Enemy): { x: number; z: number; y: number } {
    if (enemy.bubbleAim > 0) {
      const bearer = this.list.find((o) => o.alive && o.id === enemy.bubbleAim);
      if (bearer) return { x: bearer.pos.x, z: bearer.pos.z, y: bearer.pos.y };
      enemy.bubbleAim = 0;
    }
    return { x: enemy.pos.x, z: enemy.pos.z, y: enemy.pos.y };
  }

  /** v1.67 — LE VITRAIL : la bulle du porteur absorbe les tirs légers (jusqu'à VITRAIL_HP 30 dégâts) ; un coup lourd
   *  (rail, roquette, explosion, mêlée, arc, fouet, renvoi, environnement) la perce et passe. Renvoie les dégâts restants. */
  bubbleAbsorb(target: Enemy, amount: number, info: HitInfo): number {
    if (amount <= 0) return 0;
    let owner: Enemy | null = null;
    if (target.type === 'vitrail' && target.bubbleHp > 0) owner = target;
    else if (target.type !== 'salle' && target.type !== 'boss' && target.type !== 'sentinelle' && target.type !== 'target') {
      for (const e of this.list) {
        if (e.alive && e.type === 'vitrail' && e.bubbleHp > 0 && e.bubbleAim === target.id) {
          owner = e;
          break;
        }
      }
    }
    if (!owner) return amount;
    const c = this.vitrailCentre(owner);
    const heavy =
      info.source === 'rail' || info.source === 'rocket' || info.source === 'explosion' || info.source === 'melee' ||
      info.source === 'environment' || info.source === 'reflect' || info.source === 'arc' || info.source === 'whiplash';
    const burst = (): void => {
      owner!.bubbleHp = 0;
      owner!.bubbleT = 0;
      owner!.attackCd = rand(VITRAIL_CD_MIN, VITRAIL_CD_MAX);
      this.fx.ring(new THREE.Vector3(c.x, c.y + 0.12, c.z), VITRAIL_R);
    };
    if (heavy) {
      burst();
      this.fx.sparks(info.point, info.dir.clone().negate(), 10, 0xc8a0ff);
      this.audio.play('coinBounce', { volume: 0.65, pitch: 0.8, pan: this.panFor(owner.pos) });
      return amount;
    }
    const absorbed = Math.min(owner.bubbleHp, amount);
    owner.bubbleHp = Math.max(0, owner.bubbleHp - absorbed);
    amount -= absorbed;
    this.fx.sparks(info.point, info.dir.clone().negate(), 5, 0xc8a0ff);
    if (owner.bubbleHp <= 0.01) {
      burst();
      this.audio.play('coinBounce', { volume: 0.6, pitch: 1.2, pan: this.panFor(owner.pos) });
    } else {
      this.audio.play('coinBounce', { volume: 0.3, pitch: 1.7, pan: this.panFor(owner.pos) });
    }
    return amount > 0.01 ? amount : 0;
  }

  /** LE VITRAIL (v1.67) : protecteur. Il garde 9 à 13 m à vue (2,9 m/s). Toutes les 4,5 à 5,5 s (attackCd), il s'arrête et
   *  télégraphie 0,9 s (VITRAIL_WINDUP) un cercle 0xc8a0ff qui grandit de 1,2 à 2,8 m (VITRAIL_R) autour de lui ou de
   *  l'allié vivant le plus proche dans 8 m (hors gardiens, boss, sentinelles et cible) ; puis une bulle de 2,8 m se
   *  referme sur ce porteur : VITRAIL_HP 30 dégâts légers absorbés, VITRAIL_T 14,0 s. Le VITRAIL ne frappe pas. */
  private aiVitrail(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.bubbleHp > 0) {
      enemy.bubbleT -= dt;
      if (enemy.bubbleT <= 0) {
        const c = this.vitrailCentre(enemy);
        enemy.bubbleHp = 0;
        enemy.bubbleT = 0;
        enemy.bubbleAim = 0;
        enemy.attackCd = rand(VITRAIL_CD_MIN, VITRAIL_CD_MAX);
        this.fx.ring(new THREE.Vector3(c.x, c.y + 0.12, c.z), VITRAIL_R);
        this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.9 });
      }
    }
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = VITRAIL_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 16) * 0.03;
      const c = this.vitrailCentre(enemy);
      enemy.yaw = Math.atan2(c.x - enemy.pos.x, c.z - enemy.pos.z);
      if (enemy.stateTime >= VITRAIL_WINDUP) {
        enemy.bubbleHp = VITRAIL_HP;
        enemy.bubbleT = VITRAIL_T;
        enemy.state = 'attack';
        enemy.stateTime = 0;
        this.fx.ring(new THREE.Vector3(c.x, c.y + 0.12, c.z), VITRAIL_R);
        this.fx.sparks(new THREE.Vector3(c.x, c.y + 1.2, c.z), new THREE.Vector3(0, 1, 0), 10, 0xc8a0ff);
        this.audio.play('coinBounce', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.7 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.3) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.vitrail.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.04;
    if (enemy.attackCd <= 0 && enemy.bubbleHp <= 0) {
      // Porteur : l'allié vivant le plus proche dans 8 m (hors gardiens, boss, sentinelles, cible), sinon lui-même.
      let best: Enemy | null = null;
      let bestD = 8.0;
      for (const o of this.list) {
        if (o === enemy || !o.alive) continue;
        if (o.type === 'salle' || o.type === 'sentinelle' || o.type === 'boss' || o.type === 'target') continue;
        const d = Math.hypot(o.pos.x - enemy.pos.x, o.pos.z - enemy.pos.z);
        if (d < bestD) {
          bestD = d;
          best = o;
        }
      }
      enemy.bubbleAim = best ? best.id : 0;
      const c = this.vitrailCentre(enemy);
      enemy.lockX = c.x;
      enemy.lockZ = c.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.15 });
    }
  }

  // ============================================================ v1.68 — LE BÛCHER, LE DÉDOUBLÉ
  /** LE BÛCHER (v1.68) : garde 8 à 13 m à vue (2,7 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,0 s
   *  (BUCHER_WINDUP) un mur de feu de sept cercles 0xff5a28 (rayon 0,75 m, centres espacés de 0,85 m sur 5,1 m) :
   *  perpendiculaire à l'axe verrouillé vers le joueur, à 4,0 m de lui. À la fin des 1,0 s le mur brûle 3,0 s
   *  (BUCHER_T) : 5 dégâts non parables (BUCHER_DMG) toutes les 0,5 s (BUCHER_TICK) tant que le joueur reste à 0,75 m
   *  ou moins du segment (|Δy| < 2,6 m). Récupération 0,8 s, recharge 3,2 à 4,0 s. */
  private aiBucher(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.wallT > 0) enemy.wallT = Math.max(0, enemy.wallT - dt);
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = BUCHER_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= BUCHER_WINDUP) {
        enemy.wallT = BUCHER_T;
        enemy.wallCd = 0;
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const gy = this.world.groundAt(enemy.wallX, enemy.pos.y + 1.0, enemy.wallZ);
        this.fx.ring(new THREE.Vector3(enemy.wallX, gy + 0.12, enemy.wallZ), 2.8);
        this.fx.sparks(new THREE.Vector3(enemy.wallX, gy + 0.5, enemy.wallZ), new THREE.Vector3(0, 1, 0), 12, 0xff8a3c);
        this.audio.play('slam', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.1 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Le mur brûle : il reste sur place tant que les flammes tiennent (3,0 s).
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.wallT <= 0) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(3.2, 4.0);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.bucher.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.04;
    if (enemy.attackCd <= 0 && enemy.wallT <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      // Mur de feu perpendiculaire à l'axe verrouillé vers le joueur, à 4,0 m de lui.
      enemy.wallX = enemy.pos.x + ux * BUCHER_DIST;
      enemy.wallZ = enemy.pos.z + uz * BUCHER_DIST;
      enemy.wallDX = -uz;
      enemy.wallDZ = ux;
      enemy.yaw = Math.atan2(ux, uz);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  /** LE DÉDOUBLÉ (v1.68) : garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 0,95 s
   *  (DEDOUBLE_WINDUP) un cercle 0x6affc0 de 1,4 → 2,2 m (DEDOUBLE_R) verrouillé sur le joueur : 5 dégâts non parables
   *  (DEDOUBLE_DMG) à 2,2 m ou moins (|Δy| < 2,6 m). Frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s.
   *  DÉDOUBLEMENT : la première fois qu'un coup le laisse vivant (splitArmed), il s'arrête et télégraphie 0,90 s
   *  (DEDOUBLE_SPLIT_WINDUP) un cercle 0x9affd0 autour de lui (1,0 → 2,2 m) puis une copie de 24 PV naît à 1,8 m
   *  sur son flanc (gen 1, ne se dédouble jamais). */
  private aiDedouble(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.splitArmed) {
      enemy.splitT += dt;
      enemy.state = 'windup';
      enemy.telegraph = Math.max(0, DEDOUBLE_SPLIT_WINDUP - enemy.splitT);
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 18) * 0.04;
      if (enemy.splitT >= DEDOUBLE_SPLIT_WINDUP) {
        enemy.splitArmed = false;
        enemy.splitDone = true;
        this.queueDedoubleSplit(enemy.pos.x, enemy.pos.y, enemy.pos.z, enemy.yaw);
        enemy.state = 'recover';
        enemy.stateTime = 0;
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.12, enemy.pos.z), 2.2);
        this.fx.sparks(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.2, enemy.pos.z), new THREE.Vector3(0, 1, 0), 12, 0x9affd0);
        this.audio.play('steam', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.4 });
      }
      return;
    }
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = DEDOUBLE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 16) * 0.03;
      if (enemy.stateTime >= DEDOUBLE_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const pd = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ);
        if (this.player.isAlive() && pd <= DEDOUBLE_R && Math.abs(this.player.pos.y - gy) < 2.6) {
          this.damagePlayer(DEDOUBLE_DMG, enemy);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 8, 0x6affc0);
          this.audio.play('parry', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.25 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.15 });
        }
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), DEDOUBLE_R);
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.dedouble.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.05 });
    }
  }

  // ============================================================ v1.69 — LA TRAPPE, LE TOURNIQUET
  /** LA TRAPPE (v1.69) : garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie 1,0 s
   *  (TRAPPE_WINDUP) un cercle 0xff5ad0 de 1,6 m (TRAPPE_R) centré sur la position courante du joueur. À 0,60 s
   *  (WINDUP − STILL) elle pose l'ancre sur la position du joueur ; à la fin des 1,0 s, si le joueur a parcouru moins
   *  de 1,6 m (TRAPPE_MOVE) depuis l'ancre pendant les 0,40 s (TRAPPE_STILL) écoulées : 6 dégâts non parables
   *  (TRAPPE_DMG, |Δy| < 2,6 m). Le cercle est vif (0xff5ad0) tant que le joueur est « pris » (moins de 1,6 m depuis
   *  l'ancre), éteint (0x9a5a78) dès qu'il a assez bougé. Frappe 0,25 s, récupération 0,8 s, recharge 2,8 à 3,6 s. */
  private aiTrappe(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = TRAPPE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 15) * 0.03;
      // Le cercle suit le joueur : centre = sa position courante.
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      if (enemy.pinT === 0 && enemy.stateTime >= TRAPPE_WINDUP - TRAPPE_STILL) {
        enemy.pinX = this.player.pos.x;
        enemy.pinZ = this.player.pos.z;
        enemy.pinT = 1;
      }
      const moved = enemy.pinT === 0 ? 0 : Math.hypot(this.player.pos.x - enemy.pinX, this.player.pos.z - enemy.pinZ);
      enemy.trappeHot = moved < TRAPPE_MOVE;
      if (enemy.stateTime >= TRAPPE_WINDUP) {
        const gy = this.world.groundAt(this.player.pos.x, enemy.pos.y + 1.0, this.player.pos.z);
        if (this.player.isAlive() && moved < TRAPPE_MOVE && Math.abs(this.player.pos.y - gy) < 2.6) {
          this.damagePlayer(TRAPPE_DMG, enemy);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.4, this.player.pos.z), new THREE.Vector3(0, 1, 0), 8, 0xff5ad0);
          this.audio.play('slam', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.35 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.3 });
        }
        this.fx.ring(new THREE.Vector3(this.player.pos.x, gy + 0.12, this.player.pos.z), TRAPPE_R);
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.25) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.trappe.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.pinT = 0;
      enemy.trappeHot = true;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  /** LE TOURNIQUET (v1.69) : il orbite autour du joueur à 4,2 m/s (rayon 6,5 m : approche au-delà de 7,5 m, recule en
   *  dessous de 5,5 m), bouclier tourné vers lui ; en état chase/spawn son bouclier bloque les tirs légers (voir
   *  takeDamage). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 0,95 s (TOURNIQUET_WINDUP) un cercle 0x58c8ff
   *  de 1,2 → 2,0 m (TOURNIQUET_R) verrouillé sur le joueur : 5 dégâts non parables (TOURNIQUET_DMG) à 2,0 m ou moins
   *  (|Δy| < 2,6 m). Frappe 0,45 s (TOURNIQUET_STRIKE), récupération 0,8 s (bouclier baissé pendant windup + frappe +
   *  récupération), recharge 2,8 à 3,6 s. */
  private aiTourniquet(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = TOURNIQUET_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 16) * 0.03;
      if (enemy.stateTime >= TOURNIQUET_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const pd = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ);
        if (this.player.isAlive() && pd <= TOURNIQUET_R && Math.abs(this.player.pos.y - gy) < 2.6) {
          this.damagePlayer(TOURNIQUET_DMG, enemy);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), new THREE.Vector3(0, 1, 0), 8, 0x58c8ff);
          this.audio.play('parry', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.15 });
        } else {
          this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.2 });
        }
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), TOURNIQUET_R);
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > TOURNIQUET_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    // Orbite : bouclier face au joueur, rayon maintenu autour de TOURNIQUET_ORBIT.
    this.facePlayer(enemy, dt, 10);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > TOURNIQUET_ORBIT + 1.0) {
      dx = ux;
      dz = uz;
    } else if (dist < TOURNIQUET_ORBIT - 1.0) {
      dx = -ux;
      dz = -uz;
    } else {
      const pull = (dist - TOURNIQUET_ORBIT) * 0.6;
      dx = -uz * enemy.orbitDir + ux * pull;
      dz = ux * enemy.orbitDir + uz * pull;
    }
    this.moveGround(enemy, dx + sep.x * 0.4, dz + sep.z * 0.6, CFG.tourniquet.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.25 });
    }
  }

  /** LA GLU (v1.70) : garde 8 à 13 m à vue (3,4 m/s). Depuis 4 à 14 m et à vue, elle s'arrête et télégraphie 0,85 s
   *  (GLU_WINDUP) un cercle 0xe2f05a de 0,8 → 1,9 m (GLU_R) verrouillé sur la position du joueur au début de
   *  l'armement. À la fin, une flaque de colle de 1,9 m se pose au sol 3,5 s (GLU_PUDDLE_T), sans dégât : tant que le
   *  joueur s'y tient, sa vitesse est réduite de moitié (zoneFieldSlow). Les flaques vieillissent dans updateGlu et
   *  disparaissent à la mort de la glu. Frappe 0,4 s (GLU_STRIKE), récupération 0,7 s, recharge 2,4 à 3,2 s. */
  private aiGlu(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = GLU_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= GLU_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        // La glu se pose au point verrouillé : cercle de 1,9 m, 3,5 s, aucun dégât, moitié vitesse dedans.
        enemy.puddles.push(enemy.lockX, enemy.lockZ, GLU_R, enemy.lockX, enemy.lockZ, 0, GLU_PUDDLE_T);
        while (enemy.puddles.length > 21) enemy.puddles.splice(0, 7);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), GLU_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 3);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.2, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xe2f05a);
        this.audio.play('slam', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.5 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > GLU_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.7) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.2);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.glu.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 4 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.95 });
    }
  }

  /** LE VERGLAS (v1.72) : garde 7 à 12 m à vue (3,6 m/s). Depuis 4 à 14 m et à vue, il s'arrête et télégraphie 0,9 s
   *  (VERGLAS_WINDUP) un cercle 0xaef0ff à liseré sombre de 0,9 → 2,4 m (VERGLAS_R) verrouillé sur la position du joueur
   *  au début de l'armement. À la fin, aucun dégât : le joueur encore dans le cercle voit son dash gelé 3,0 s
   *  (VERGLAS_ICE_T, player.applyIce) ; en coop, le coéquipier dans le cercle est gelé aussi (e.gIceT envoyé à l'invité
   *  par le champ gi du snapshot). Frappe 0,35 s (VERGLAS_STRIKE), récupération 0,6 s (VERGLAS_RECOVER), recharge 2,4 à 3,2 s. */
  private aiVerglas(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = VERGLAS_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= VERGLAS_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const dHost = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ);
        if (this.player.isAlive() && dHost <= VERGLAS_R) this.player.applyIce(VERGLAS_ICE_T);
        const p = this.partner;
        if (p && p.alive() && Math.hypot(p.pos.x - enemy.lockX, p.pos.z - enemy.lockZ) <= VERGLAS_R) enemy.gIceT = VERGLAS_ICE_T;
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), VERGLAS_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 3);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.2, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xaef0ff);
        this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.7 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > VERGLAS_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > VERGLAS_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.2);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.verglas.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 4 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.35 });
    }
  }

  /** LA VOÛTE (v1.72) : garde 8 à 13 m à vue (3,4 m/s). Depuis 4 à 14 m et à vue, elle s'arrête et télégraphie 0,9 s
   *  (VOUTE_WINDUP) un cercle 0xe0b0f0 sous elle, de 0,8 à 1,8 m. À la fin, une onde balaie la salle de 1,5 à 14,5 m en
   *  0,8 s (VOUTE_WAVE_T, 16,25 m/s) : 11 dégâts (VOUTE_DMG), une seule touche, seulement si la cible est en l'air
   *  (joueur : !grounded ; coéquipier : pos.y au-dessus du sol de plus de 0,6 m) et que le front passe à moins de
   *  VOUTE_WAVE_HALF (1,2 m) d'elle. Récupération 0,7 s (VOUTE_RECOVER), recharge 2,6 à 3,4 s. */
  private aiVoute(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = VOUTE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 12) * 0.03;
      if (enemy.stateTime >= VOUTE_WINDUP) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.sweepHit = false;
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
        this.fx.steam(new THREE.Vector3(enemy.pos.x, gy + 0.3, enemy.pos.z), 4);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.7 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const prog = Math.min(1, enemy.stateTime / VOUTE_WAVE_T);
      const r = VOUTE_WAVE_R0 + prog * (VOUTE_WAVE_R1 - VOUTE_WAVE_R0);
      if (!enemy.sweepHit && this.player.isAlive() && !this.player.grounded) {
        const d = Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
        const dy = this.player.pos.y - enemy.pos.y;
        if (Math.abs(d - r) <= VOUTE_WAVE_HALF && dy > -0.2 && dy < 3.0) {
          enemy.sweepHit = true;
          this.damagePlayer(VOUTE_DMG, enemy);
          this.player.addShake(0.18);
        }
      }
      if (!enemy.sweepHit) {
        const p = this.partner;
        if (p && p.alive() && p.pos.y - enemy.pos.y > 0.6 && p.pos.y - enemy.pos.y < 3.0) {
          const d = Math.hypot(p.pos.x - enemy.pos.x, p.pos.z - enemy.pos.z);
          if (Math.abs(d - r) <= VOUTE_WAVE_HALF) {
            enemy.sweepHit = true;
            p.onDamage(VOUTE_DMG * this.dmgMul(), enemy.pos.clone());
          }
        }
      }
      if (enemy.stateTime >= VOUTE_WAVE_T) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > VOUTE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.voute.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 4 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.05 });
    }
  }

  /** LE CRIBLE (v1.73) : garde 8 à 13 m à vue (3,3 m/s). Depuis 4 à 14 m et à vue, il s'arrête et télégraphie 1,2 s
   *  (CRIBLE_WINDUP) une grille de 3 × 3 cases centrée sur la position du joueur verrouillée au début de l'armement :
   *  huit cercles 0xffc24a à liseré sombre de 1,2 m (CRIBLE_CELL), centrés à 2,4 m (CRIBLE_STEP) les uns des autres
   *  (de −2,4 à +2,4 m autour du point verrouillé) ; la neuvième case, tirée au hasard à chaque armement (nextAtk, 0..8),
   *  reste creuse. À la fin du télégraphe, 9 dégâts (CRIBLE_DMG) une seule fois si la cible est dans une des huit cases
   *  pleines (|Δy| < 2,6 m) ; la case creuse et tout ce qui est hors de la grille ne craignent rien. En coop, le
   *  coéquipier dans une case pleine est touché aussi (calculé par l'hôte). Frappe 0,3 s (CRIBLE_STRIKE), récupération
   *  0,9 s (CRIBLE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiCrible(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = CRIBLE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= CRIBLE_WINDUP) {
        let hit = false;
        for (let ci = 0; ci < 9; ci++) {
          if (ci === enemy.nextAtk) continue;
          const cx = enemy.lockX + ((ci % 3) - 1) * CRIBLE_STEP;
          const cz = enemy.lockZ + (Math.floor(ci / 3) - 1) * CRIBLE_STEP;
          if (
            !hit &&
            this.player.isAlive() &&
            Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 &&
            Math.hypot(this.player.pos.x - cx, this.player.pos.z - cz) <= CRIBLE_CELL
          ) {
            hit = true;
            this.damagePlayer(CRIBLE_DMG, enemy);
            this.player.addShake(0.2);
          }
          const p = this.partner;
          if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && Math.hypot(p.pos.x - cx, p.pos.z - cz) <= CRIBLE_CELL) {
            p.onDamage(CRIBLE_DMG * this.dmgMul(), enemy.pos.clone());
          }
          const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
          this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), CRIBLE_CELL);
        }
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CRIBLE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CRIBLE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.crible.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 4 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.nextAtk = Math.floor(Math.random() * 9);
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.5 });
    }
  }

  /** L'ENTONNOIR (v1.73) : garde 8 à 13 m à vue (3,2 m/s). Depuis 4 à 14 m et à vue, il s'arrête et télégraphie 1,0 s
   *  (ENTONNOIR_WINDUP) un cercle 0x4ae0c8 sous lui, de 0,8 à 9,0 m (ENTONNOIR_R1). À la fin, le front repart de 9,0 m
   *  et se referme vers lui jusqu'à 2,4 m (ENTONNOIR_WAVE_R1) en 1,8 s (ENTONNOIR_WAVE_T, 3,67 m/s) : 12 dégâts
   *  (ENTONNOIR_DMG), une seule touche, si le front passe sur la cible (|distance − rayon| ≤ 0,6 m, ENTONNOIR_WAVE_HALF ;
   *  |Δy| < 2,6 m). À moins de 1,8 m de lui (2,4 − 0,6), ou à l'intérieur du front, rien n'est touché. En coop, le
   *  coéquipier est touché de même (calculé par l'hôte). Récupération 0,8 s (ENTONNOIR_RECOVER), recharge 2,8 à 3,6 s. */
  private aiEntonnoir(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = ENTONNOIR_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 12) * 0.03;
      if (enemy.stateTime >= ENTONNOIR_WINDUP) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.sweepHit = false;
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
        this.fx.steam(new THREE.Vector3(enemy.pos.x, gy + 0.3, enemy.pos.z), 4);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.2 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const prog = Math.min(1, enemy.stateTime / ENTONNOIR_WAVE_T);
      const r = ENTONNOIR_R1 + prog * (ENTONNOIR_WAVE_R1 - ENTONNOIR_R1);
      if (!enemy.sweepHit && this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
        const d = Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
        if (Math.abs(d - r) <= ENTONNOIR_WAVE_HALF) {
          enemy.sweepHit = true;
          this.damagePlayer(ENTONNOIR_DMG, enemy);
          this.player.addShake(0.22);
        }
      }
      if (!enemy.sweepHit) {
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6) {
          const d = Math.hypot(p.pos.x - enemy.pos.x, p.pos.z - enemy.pos.z);
          if (Math.abs(d - r) <= ENTONNOIR_WAVE_HALF) {
            enemy.sweepHit = true;
            p.onDamage(ENTONNOIR_DMG * this.dmgMul(), enemy.pos.clone());
          }
        }
      }
      if (enemy.stateTime >= ENTONNOIR_WAVE_T) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ENTONNOIR_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.entonnoir.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 4 && dist <= 14 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.95 });
    }
  }

  /** LA BRIDE (v1.74) : garde 8 à 13 m à vue (3,4 m/s). Depuis 4 à 14 m et à vue, elle s'arrête et télégraphie 1,1 s
   *  (BRIDE_WINDUP) un cercle 0xff5a8a à liseré sombre verrouillé sur la position du joueur (lockX/lockZ), qui grandit de
   *  0,8 à 4,6 m (BRIDE_R1). Pendant l'armement, elle note si le joueur (player.dashing) ou le coéquipier (vitesse > 16 m/s
   *  d'une image à l'autre) dash à moins de 16 m d'elle (BRIDE_DASH_RANGE). À la fin : 10 dégâts (BRIDE_DMG) une seule fois
   *  si la cible est dans le cercle (|Δy| < 2,6 m) ou si elle a dashé. En coop, le coéquipier est touché de même (calculé par
   *  l'hôte). Frappe 0,35 s (BRIDE_STRIKE), récupération 0,8 s (BRIDE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiBride(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = BRIDE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (this.player.dashing && dist <= BRIDE_DASH_RANGE) enemy.sweepHit = true;
      const p = this.partner;
      if (p) {
        if (!p.alive()) {
          enemy.mateOn = false;
        } else {
          if (enemy.mateOn) {
            const v = Math.hypot(p.pos.x - enemy.mateX, p.pos.z - enemy.mateZ) / Math.max(dt, 0.001);
            if (v > 16 && Math.hypot(p.pos.x - enemy.pos.x, p.pos.z - enemy.pos.z) <= BRIDE_DASH_RANGE) enemy.partnerSweep = true;
          }
          enemy.mateX = p.pos.x;
          enemy.mateZ = p.pos.z;
          enemy.mateOn = true;
        }
      } else {
        enemy.mateOn = false;
      }
      if (enemy.stateTime >= BRIDE_WINDUP) {
        if (
          this.player.isAlive() &&
          Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 &&
          (enemy.sweepHit || Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= BRIDE_R1)
        ) {
          this.damagePlayer(BRIDE_DMG, enemy);
          this.player.addShake(0.2);
        }
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && (enemy.partnerSweep || Math.hypot(p.pos.x - enemy.lockX, p.pos.z - enemy.lockZ) <= BRIDE_R1)) {
          p.onDamage(BRIDE_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), BRIDE_R1);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.35 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BRIDE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BRIDE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.bride.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 4 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.sweepHit = false;
      enemy.partnerSweep = false;
      enemy.mateOn = false;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.35 });
    }
  }

  /** LA CHAPELLE (v1.74) : garde 8 à 13 m à vue (3,3 m/s). Depuis 4 à 14 m et à vue, elle s'arrête et télégraphie 1,4 s
   *  (CHAPELLE_WINDUP) un grand cercle 0xff5a7a à liseré sombre centré sur elle, de 0,8 à 15,0 m (CHAPELLE_R1), et un petit
   *  cercle refuge 0x7dffb0 à liseré sombre, de 0,8 à 1,7 m (CHAPELLE_SAFE_R), centré à 6,0 m d'elle (CHAPELLE_SAFE_OFF,
   *  lockX/lockZ ; voir chapelleRefuge). À la fin : 12 dégâts (CHAPELLE_DMG) une seule fois si la cible est dans le grand
   *  cercle (|Δy| < 2,6 m) sans être dans le petit. En coop, le coéquipier est touché de même (calculé par l'hôte).
   *  Frappe 0,35 s (CHAPELLE_STRIKE), récupération 0,9 s (CHAPELLE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiChapelle(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = CHAPELLE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= CHAPELLE_WINDUP) {
        const inBig = (x: number, z: number): boolean => Math.hypot(x - enemy.pos.x, z - enemy.pos.z) <= CHAPELLE_R1;
        const inSafe = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= CHAPELLE_SAFE_R;
        if (
          this.player.isAlive() &&
          Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 &&
          inBig(this.player.pos.x, this.player.pos.z) &&
          !inSafe(this.player.pos.x, this.player.pos.z)
        ) {
          this.damagePlayer(CHAPELLE_DMG, enemy);
          this.player.addShake(0.35);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inBig(p.pos.x, p.pos.z) && !inSafe(p.pos.x, p.pos.z)) {
          p.onDamage(CHAPELLE_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.15, enemy.pos.z), 8.0);
        const sy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, sy + 0.15, enemy.lockZ), CHAPELLE_SAFE_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, sy + 0.3, enemy.lockZ), 2);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.72 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CHAPELLE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CHAPELLE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.chapelle.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 4 && dist <= 14 && this.canSee(enemy)) {
      const safe = this.chapelleRefuge(enemy);
      enemy.lockX = safe.x;
      enemy.lockZ = safe.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  /** LA CHAPELLE (v1.74) : centre du petit cercle refuge, à 6,0 m (CHAPELLE_SAFE_OFF) d'elle. Douze directions essayées
   *  dans l'ordre : côté entrée (+z, angle 0°), côté fond (−z, 180°), flanc droit (+x, 90°), flanc gauche (−x, −90°), puis
   *  les obliques (30°, −30°, 150°, −150°, 60°, −60°, 120°, −120°). Une direction est retenue si le centre reste dans la
   *  salle (z ≤ −1,0) et hors de tout solide (marge 1,5 m). À défaut (jamais vu en jeu), le côté fond. */
  private chapelleRefuge(enemy: Enemy): { x: number; z: number } {
    const degs = [0, 180, 90, -90, 30, -30, 150, -150, 60, -60, 120, -120];
    for (const deg of degs) {
      const a = (deg * Math.PI) / 180;
      const cx = enemy.pos.x + Math.sin(a) * CHAPELLE_SAFE_OFF;
      const cz = enemy.pos.z + Math.cos(a) * CHAPELLE_SAFE_OFF;
      if (cz > -1.0) continue;
      if (this.world.pointSolid(cx, enemy.pos.y + 0.8, cz, CHAPELLE_SAFE_R - 0.2)) continue;
      return { x: cx, z: cz };
    }
    return { x: enemy.pos.x, z: enemy.pos.z - CHAPELLE_SAFE_OFF };
  }

  /** L'ÉTAU (v1.75) : garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,0 s
   *  (ETAU_WINDUP) deux cercles 0xffc85a à liseré sombre de rayon FIXE 2,8 m (ETAU_R), centrés de part et d'autre du point
   *  verrouillé (lockX/lockZ) sur la perpendiculaire à l'axe lui → joueur, à 2,2 m (ETAU_OFF) : deux disques qui se
   *  recouvrent au centre et forment une barre transversale de 10,0 m de large. Le rayon ne bouge pas. À la fin : 11 dégâts
   *  (ETAU_DMG) une seule fois si la cible est dans l'un des deux cercles valides (|Δy| < 2,6 m). On l'évite en avançant ou
   *  en reculant le long de l'axe, pas de côté. En coop, le coéquipier est touché de même (calculé par l'hôte). Frappe
   *  0,35 s (ETAU_STRIKE), récupération 0,8 s (ETAU_RECOVER), recharge 2,8 à 3,6 s. */
  private aiEtau(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = ETAU_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= ETAU_WINDUP) {
        const gateZ = enemy.spawnPoint.z - 5.0 + 0.55;
        const pair = this.etauPair(enemy);
        const valid = (cx: number, cz: number): boolean => {
          if (cz < gateZ || cz > -0.4) return false;
          if (this.world.pointSolid(cx, enemy.pos.y + 1.0, cz, 0.2)) return false;
          return true;
        };
        const inEtau = (x: number, z: number): boolean => {
          for (const [cx, cz] of [[pair[0], pair[1]], [pair[2], pair[3]]] as [number, number][]) {
            if (!valid(cx, cz)) continue;
            if (Math.hypot(x - cx, z - cz) <= ETAU_R) return true;
          }
          return false;
        };
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inEtau(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(ETAU_DMG, enemy);
          this.player.addShake(0.25);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inEtau(p.pos.x, p.pos.z)) {
          p.onDamage(ETAU_DMG * this.dmgMul(), enemy.pos.clone());
        }
        for (const [cx, cz] of [[pair[0], pair[1]], [pair[2], pair[3]]] as [number, number][]) {
          if (!valid(cx, cz)) continue;
          const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
          this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), ETAU_R);
        }
        const my = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.steam(new THREE.Vector3(enemy.lockX, my + 0.4, enemy.lockZ), 2);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.3 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ETAU_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ETAU_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.etau.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.25 });
    }
  }

  /** L'ÉTAU (v1.75) : centres des deux cercles fixes de rayon ETAU_R, de part et d'autre du point verrouillé
   *  (lockX/lockZ) sur la perpendiculaire à l'axe lui → point verrouillé, à ETAU_OFF du point verrouillé. */
  private etauPair(enemy: Enemy): [number, number, number, number] {
    let ax = enemy.lockX - enemy.pos.x;
    let az = enemy.lockZ - enemy.pos.z;
    const d = Math.hypot(ax, az);
    if (d < 0.001) {
      ax = 0;
      az = -1;
    } else {
      ax /= d;
      az /= d;
    }
    const px = -az * ETAU_OFF;
    const pz = ax * ETAU_OFF;
    return [enemy.lockX + px, enemy.lockZ + pz, enemy.lockX - px, enemy.lockZ - pz];
  }

  /** L'ARGUS (v1.75) : garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,1 s
   *  (ARGUS_WINDUP) un cercle 0x58c8e8 à liseré sombre de rayon FIXE 4,6 m (ARGUS_R) verrouillé sur la position du joueur
   *  (lockX/lockZ) : le rayon ne bouge pas. À la fin : 10 dégâts (ARGUS_DMG) une seule fois si la cible est dans le cercle
   *  (|Δy| < 2,6 m) ET si la ligne de vue est intacte (canSee) : un solide entre lui et toi annule le coup. En coop, le
   *  coéquipier est touché de même (calculé par l'hôte, ligne de vue de l'hôte). Frappe 0,35 s (ARGUS_STRIKE),
   *  récupération 0,85 s (ARGUS_RECOVER), recharge 2,8 à 3,6 s. */
  private aiArgus(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = ARGUS_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= ARGUS_WINDUP) {
        const seen = this.canSee(enemy);
        const inArgus = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= ARGUS_R;
        if (this.player.isAlive() && seen && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inArgus(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(ARGUS_DMG, enemy);
          this.player.addShake(0.2);
        }
        const p = this.partner;
        if (p && p.alive() && seen && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inArgus(p.pos.x, p.pos.z)) {
          p.onDamage(ARGUS_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), ARGUS_R);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.45 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ARGUS_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ARGUS_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.argus.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.05 });
    }
  }

  /** LES CISEAUX (v1.76) : garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, ils s'arrêtent et télégraphient
   *  1,1 s (CISEAUX_WINDUP) deux cercles violets 0x9a6ae0 à liseré sombre de rayon FIXE 3,0 m (CISEAUX_R) : le premier
   *  centré sur le point verrouillé (lockX/lockZ), le second centré à 1,6 m (CISEAUX_OFF) derrière ce point sur l'axe eux →
   *  point verrouillé. Le rayon ne bouge pas : les deux disques se recouvrent en une lentille. À la fin : 11 dégâts
   *  (CISEAUX_DMG) une seule fois si la cible est dans les DEUX cercles à la fois (|Δy| < 2,6 m) : être dans un seul ne
   *  suffit pas si l'on reste dans la lentille. On en sort en avançant de 1,5 m vers eux ou en s'écartant de 2,6 m sur le
   *  côté. En coop, le coéquipier est touché de même (calculé par l'hôte). Frappe 0,35 s (CISEAUX_STRIKE), récupération
   *  0,85 s (CISEAUX_RECOVER), recharge 2,8 à 3,6 s. */
  private aiCiseaux(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = CISEAUX_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= CISEAUX_WINDUP) {
        const pair = this.ciseauxPair(enemy);
        const inCiseaux = (x: number, z: number): boolean =>
          Math.hypot(x - pair[0], z - pair[1]) <= CISEAUX_R && Math.hypot(x - pair[2], z - pair[3]) <= CISEAUX_R;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inCiseaux(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(CISEAUX_DMG, enemy);
          this.player.addShake(0.25);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inCiseaux(p.pos.x, p.pos.z)) {
          p.onDamage(CISEAUX_DMG * this.dmgMul(), enemy.pos.clone());
        }
        for (const [cx, cz] of [[pair[0], pair[1]], [pair[2], pair[3]]] as [number, number][]) {
          const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
          this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), CISEAUX_R);
        }
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.15 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CISEAUX_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CISEAUX_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.ciseaux.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.3 });
    }
  }

  /** LES CISEAUX (v1.76) : centres des deux cercles fixes de rayon CISEAUX_R — le point verrouillé, puis 1,6 m derrière lui
   *  sur l'axe eux → point verrouillé (CISEAUX_OFF). */
  private ciseauxPair(enemy: Enemy): [number, number, number, number] {
    let ax = enemy.lockX - enemy.pos.x;
    let az = enemy.lockZ - enemy.pos.z;
    const d = Math.hypot(ax, az);
    if (d < 0.001) {
      ax = 0;
      az = -1;
    } else {
      ax /= d;
      az /= d;
    }
    return [enemy.lockX, enemy.lockZ, enemy.lockX + ax * CISEAUX_OFF, enemy.lockZ + az * CISEAUX_OFF];
  }

  /** LA GIRANDOLE (v1.76) : garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie
   *  1,1 s (GIRANDOLE_WINDUP) trois disques orange 0xff9a3c à liseré sombre de rayon FIXE 1,5 m (GIRANDOLE_R), centrés à
   *  3,0 m (GIRANDOLE_OFF) du point verrouillé (lockX/lockZ) à 120° l'un de l'autre ; ils tournent autour du point verrouillé
   *  à 60°/s (GIRANDOLE_SPIN) pendant l'armement puis se figent. À la fin : 12 dégâts (GIRANDOLE_DMG) une seule fois si la
   *  cible est dans l'un des trois disques (|Δy| < 2,6 m). Refuges : le centre (à moins de 1,5 m du point verrouillé),
   *  l'extérieur (plus de 4,5 m) ou un creux entre deux disques (un tous les 60°, à 3,0 m du point verrouillé). En coop, le
   *  coéquipier est touché de même (calculé par l'hôte). Frappe 0,35 s (GIRANDOLE_STRIKE), récupération 0,9 s
   *  (GIRANDOLE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiGirandole(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = GIRANDOLE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= GIRANDOLE_WINDUP) {
        const centres = this.girandoleCentres(enemy, GIRANDOLE_WINDUP);
        const inDisque = (x: number, z: number): boolean => centres.some(([cx, cz]) => Math.hypot(x - cx, z - cz) <= GIRANDOLE_R);
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inDisque(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(GIRANDOLE_DMG, enemy);
          this.player.addShake(0.25);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inDisque(p.pos.x, p.pos.z)) {
          p.onDamage(GIRANDOLE_DMG * this.dmgMul(), enemy.pos.clone());
        }
        for (const [cx, cz] of centres) {
          const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
          this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), GIRANDOLE_R);
        }
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.25 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > GIRANDOLE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > GIRANDOLE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.girandole.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.4 });
    }
  }

  /** LA GIRANDOLE (v1.76) : centres des trois disques de rayon GIRANDOLE_R à l'instant t de l'armement (s) — à
   *  GIRANDOLE_OFF du point verrouillé, à 120° l'un de l'autre, tournant à GIRANDOLE_SPIN rad/s autour de ce point. */
  private girandoleCentres(enemy: Enemy, t: number): [number, number][] {
    let ax = enemy.lockX - enemy.pos.x;
    let az = enemy.lockZ - enemy.pos.z;
    const d = Math.hypot(ax, az);
    if (d > 0.001) {
      ax /= d;
      az /= d;
    } else {
      ax = 1;
      az = 0;
    }
    const base = Math.atan2(az, ax);
    const out: [number, number][] = [];
    for (let k = 0; k < 3; k++) {
      const a = base + t * GIRANDOLE_SPIN + (k * Math.PI * 2) / 3;
      out.push([enemy.lockX + Math.cos(a) * GIRANDOLE_OFF, enemy.lockZ + Math.sin(a) * GIRANDOLE_OFF]);
    }
    return out;
  }

  /** LE RESSORT (v1.76) : 25e gardien de salle, chapitre 1 (LE COFFRE, index 1), 2-08 LA CHAMBRE FORTE (niveau 17). Garde
   *  8 à 13 m (0,55 × CFG.salle.speed). Une seule attaque, télégraphiée : LA POUTRE — une bande acier 0xa0c8ff à liseré
   *  sombre de 2,4 m de large (RESSORT_HALF = 1,2 m de part et d'autre de l'axe) et de 14,0 m de long (RESSORT_LEN),
   *  tendue de lui vers le point verrouillé (lockX/lockZ), pendant 1,1 s (RESSORT_WINDUP) ; six cercles d'acier de 1,4 m
   *  (RESSORT_MARK_R) la marquent au sol. À la fin : 13 dégâts (RESSORT_DMG) si la cible est dans la bande (|Δy| < 2,6 m).
   *  On l'évite d'un pas de côté hors de la bande. En coop, le coéquipier est touché de même (calculé par l'hôte). Frappe
   *  0,35 s (RESSORT_STRIKE), récupération 1,3 s (RESSORT_RECOVER, dégâts ×1,5, anneau doré), recharge 1,6 à 2,2 s. */
  private aiSalleRessort(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = RESSORT_WINDUP;
      if (enemy.stateTime >= RESSORT_WINDUP) {
        const dir = this.ressortAxis(enemy);
        const inBeam = (x: number, z: number): boolean => {
          const vx = x - enemy.pos.x;
          const vz = z - enemy.pos.z;
          const along = vx * dir[0] + vz * dir[1];
          if (along < 0 || along > RESSORT_LEN) return false;
          return Math.abs(vx * dir[1] - vz * dir[0]) <= RESSORT_HALF;
        };
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inBeam(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(RESSORT_DMG, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inBeam(p.pos.x, p.pos.z)) {
          p.onDamage(RESSORT_DMG * this.dmgMul(), enemy.pos.clone());
        }
        for (let k = 0; k < 6; k++) {
          const dd = 1.2 + k * 2.4;
          const cx = enemy.pos.x + dir[0] * dd;
          const cz = enemy.pos.z + dir[1] * dd;
          const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
          this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), RESSORT_MARK_R);
        }
        const my = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.steam(new THREE.Vector3(enemy.lockX, my + 0.4, enemy.lockZ), 2);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.95 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > RESSORT_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,3 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > RESSORT_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.95 });
    }
  }

  /** LE RESSORT (v1.76) : axe unitaire au sol de lui vers le point verrouillé (lockX/lockZ). */
  private ressortAxis(enemy: Enemy): [number, number] {
    let ax = enemy.lockX - enemy.pos.x;
    let az = enemy.lockZ - enemy.pos.z;
    const d = Math.hypot(ax, az);
    if (d < 0.001) return [0, -1];
    ax /= d;
    az /= d;
    return [ax, az];
  }

  /** LA NICHE (v1.77) : garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie 1,1 s
   *  (NICHE_WINDUP) un cercle-refuge turquoise 0x3ae8c0 à liseré sombre de rayon FIXE 2,6 m (NICHE_R), centré à 4,0 m
   *  (NICHE_OFF) du point verrouillé (lockX / lockZ, ta position au début de l'armement) sur la perpendiculaire à l'axe
   *  elle → point verrouillé, du côté gauche (côté droit si le centre tombe dans un solide ou derrière la herse). À la
   *  fin des 1,1 s, 12 dégâts (NICHE_DMG) non parables une seule fois si la cible est HORS du cercle (distance au centre du
   *  refuge > 2,6 m, |Δy| < 2,6 m) : le cercle est le seul abri. En coop, le coéquipier est touché de même (calculé par
   *  l'hôte). Frappe 0,35 s (NICHE_STRIKE), récupération 0,9 s (NICHE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiNiche(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = NICHE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= NICHE_WINDUP) {
        const [rx, rz] = this.nicheRefuge(enemy);
        const inRefuge = (x: number, z: number): boolean => Math.hypot(x - rx, z - rz) <= NICHE_R;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && !inRefuge(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(NICHE_DMG, enemy);
          this.player.addShake(0.25);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && !inRefuge(p.pos.x, p.pos.z)) {
          p.onDamage(NICHE_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(rx, enemy.pos.y + 1.0, rz);
        this.fx.ring(new THREE.Vector3(rx, gy + 0.15, rz), NICHE_R);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.2 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > NICHE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > NICHE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.niche.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.25 });
    }
  }

  /** LA NICHE (v1.77) : centre du cercle-refuge — à NICHE_OFF du point verrouillé (lockX/lockZ) sur la perpendiculaire à
   *  l'axe ennemi → point verrouillé, à gauche ; à droite si ce centre tombe dans un solide ou derrière la herse. */
  private nicheRefuge(enemy: Enemy): [number, number] {
    let ax = enemy.lockX - enemy.pos.x;
    let az = enemy.lockZ - enemy.pos.z;
    const d = Math.hypot(ax, az);
    if (d < 0.001) {
      ax = 0;
      az = -1;
    } else {
      ax /= d;
      az /= d;
    }
    const gateZ = enemy.spawnPoint.z - 5.0 + 0.55;
    const trySide = (sgn: number): [number, number, boolean] => {
      const cx = enemy.lockX + az * NICHE_OFF * sgn;
      const cz = enemy.lockZ - ax * NICHE_OFF * sgn;
      const bad = cz < gateZ || cz > -0.4 || this.world.pointSolid(cx, enemy.pos.y + 1.0, cz, 0.2);
      return [cx, cz, bad];
    };
    const left = trySide(1);
    if (!left[2]) return [left[0], left[1]];
    const right = trySide(-1);
    if (!right[2]) return [right[0], right[1]];
    return [left[0], left[1]];
  }

  /** LE BASILIC (v1.77) : garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,0 s
   *  (BASILIC_WINDUP) un cercle vert 0x8ee04a à liseré sombre de rayon FIXE 3,0 m (BASILIC_R) centré sur le point verrouillé
   *  (lockX / lockZ, ta position au début de l'armement). À la fin des 1,0 s, 11 dégâts (BASILIC_DMG) non parables une seule
   *  fois si la cible est dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET si elle le regarde : le regard du joueur
   *  est dans un cône de 50° autour de la direction qui va de lui au basilic (produit scalaire ≥ BASILIC_GAZE). Sortir du
   *  cercle ou détourner les yeux annule le coup. En coop, le coéquipier est touché s'il est dans le cercle (le regard de
   *  l'invité n'est pas transmis ; calculé par l'hôte). Frappe 0,35 s (BASILIC_STRIKE), récupération 0,85 s
   *  (BASILIC_RECOVER), recharge 2,8 à 3,6 s. */
  private aiBasilic(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = BASILIC_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= BASILIC_WINDUP) {
        const inCircle = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= BASILIC_R;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inCircle(this.player.pos.x, this.player.pos.z) && this.basilicGaze(enemy)) {
          this.damagePlayer(BASILIC_DMG, enemy);
          this.player.addShake(0.25);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inCircle(p.pos.x, p.pos.z)) {
          p.onDamage(BASILIC_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), BASILIC_R);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.3 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BASILIC_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BASILIC_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.basilic.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.45 });
    }
  }

  /** LE BASILIC (v1.77) : vrai si le regard du joueur est dans un cône de 50° autour de la direction qui va de lui au
   *  basilic (produit scalaire du vecteur avant du joueur — (-sin yaw, -cos yaw) — et de la direction vers lui ≥ BASILIC_GAZE). */
  private basilicGaze(enemy: Enemy): boolean {
    const dx = enemy.pos.x - this.player.pos.x;
    const dz = enemy.pos.z - this.player.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.001) return true;
    const fx = -Math.sin(this.player.yaw);
    const fz = -Math.cos(this.player.yaw);
    return (fx * dx + fz * dz) / d >= BASILIC_GAZE;
  }

  /** LE RELIQUAIRE (v1.77) : 26e gardien de salle, chapitre 4 (LE PANTHÉON, index 4), 5-04 LA NEF BLANCHE (niveau 43). Garde
   *  8 à 13 m (0,55 × CFG.salle.speed). UNE ATTAQUE EN DEUX TEMPS AU MÊME POINT : LA RELIQUE — armement 1,0 s
   *  (RELIQUE_WINDUP), un cercle or blanc 0xffe9b0 à liseré sombre de rayon FIXE 3,2 m (RELIQUE_R) centré sur le point
   *  verrouillé (lockX / lockZ) ; 12 dégâts (RELIQUE_DMG) non parables si la cible est dedans (|Δy| < 2,6 m) ; frappe 0,35 s
   *  (RELIQUE_STRIKE). Puis LA RIPOSTE — 0,5 s plus tard (RIPOSTE_WINDUP), le MÊME cercle se rallume au même point :
   *  11 dégâts (RIPOSTE_DMG) si la cible y est encore. Ensuite il s'ouvre 1,5 s (RELIQUE_RECOVER, dégâts ×1,5, anneau doré),
   *  recharge 1,5 à 2,0 s. En coop, le coéquipier est touché de même (calculé par l'hôte). */
  private aiSalleReliquaire(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const second = enemy.reliqueBeat === 1;
      const windup = second ? RIPOSTE_WINDUP : RELIQUE_WINDUP;
      enemy.telegraph = windup;
      if (enemy.stateTime >= windup) {
        const dmg = second ? RIPOSTE_DMG : RELIQUE_DMG;
        const inCircle = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= RELIQUE_R;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inCircle(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(dmg, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inCircle(p.pos.x, p.pos.z)) {
          p.onDamage(dmg * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), RELIQUE_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), second ? 3 : 2);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: second ? 1.25 : 0.8 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > RELIQUE_STRIKE) {
        if (enemy.reliqueBeat === 0) {
          // LA RIPOSTE : le même cercle se rallume au même point verrouillé, 0,5 s.
          enemy.reliqueBeat = 1;
          enemy.state = 'windup';
          enemy.stateTime = 0;
          this.audio.play('click', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 1.35 });
        } else {
          enemy.reliqueBeat = 0;
          enemy.state = 'recover';
          enemy.stateTime = 0;
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,5 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > RELIQUE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.reliqueBeat = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  /** LE RESSAC (v1.78) : garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,0 s
   *  (RESSAC_WINDUP) un demi-cercle bleu 0x5ac8ff à liseré sombre de rayon FIXE 4,0 m (RESSAC_R), centré sur le point
   *  verrouillé (lockX / lockZ) et ouvert du côté opposé à lui : la moitié arrière, du côté des points P tels que
   *  (P − point verrouillé) · (point verrouillé − lui) ≤ 0. À la fin des 1,0 s, 12 dégâts (RESSAC_DMG) non parables une seule
   *  fois si la cible est dans cette moitié arrière (distance ≤ 4,0 m, |Δy| < 2,6 m). En coop, le coéquipier est touché de
   *  même (calculé par l'hôte). Frappe 0,35 s (RESSAC_STRIKE), récupération 0,9 s (RESSAC_RECOVER), recharge 2,8 à 3,6 s. */
  private aiRessac(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = RESSAC_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= RESSAC_WINDUP) {
        const [ux, uz] = this.ressacAxis(enemy);
        const inBack = (x: number, z: number): boolean => {
          const dx = x - enemy.lockX;
          const dz = z - enemy.lockZ;
          return dx * dx + dz * dz <= RESSAC_R * RESSAC_R && dx * ux + dz * uz <= 0;
        };
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inBack(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(RESSAC_DMG, enemy);
          this.player.addShake(0.25);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inBack(p.pos.x, p.pos.z)) {
          p.onDamage(RESSAC_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), RESSAC_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), 2);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.2 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > RESSAC_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > RESSAC_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.ressac.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
    }
  }

  /** LE RESSAC (v1.78) : axe unitaire au sol de lui vers le point verrouillé ; la moitié arrière est du côté opposé. */
  private ressacAxis(enemy: Enemy): [number, number] {
    const ax = enemy.lockX - enemy.pos.x;
    const az = enemy.lockZ - enemy.pos.z;
    const d = Math.hypot(ax, az);
    if (d < 0.001) return [0, -1];
    return [ax / d, az / d];
  }

  /** LE RESSAC (v1.78) : centres des huit disques du télégraphe — le point verrouillé, puis sept disques à RESSAC_MARK_D du
   *  point verrouillé, du côté opposé à lui, à ±28°, ±55° et ±80° de l'axe arrière (0°). */
  private ressacMarks(enemy: Enemy): [number, number][] {
    const [ux, uz] = this.ressacAxis(enemy);
    const px = -uz;
    const pz = ux;
    const out: [number, number][] = [[enemy.lockX, enemy.lockZ]];
    for (const deg of [-80, -55, -28, 0, 28, 55, 80]) {
      const a = (deg * Math.PI) / 180;
      const bx = -ux * Math.cos(a) + px * Math.sin(a);
      const bz = -uz * Math.cos(a) + pz * Math.sin(a);
      out.push([enemy.lockX + bx * RESSAC_MARK_D, enemy.lockZ + bz * RESSAC_MARK_D]);
    }
    return out;
  }

  /** L'ÉTREINTE (v1.78) : garde 8 à 13 m à vue (2,8 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie 1,2 s
   *  (ETREINTE_WINDUP) un cercle violet 0xd86aff à liseré sombre centré sur le point verrouillé (lockX / lockZ, ta position
   *  au début de l'armement), dont le rayon FIXE se referme de 6,0 m (ETREINTE_R0) à 2,0 m (ETREINTE_R1) pendant
   *  l'armement. À la fin des 1,2 s, 12 dégâts (ETREINTE_DMG) non parables une seule fois si la cible est HORS du cercle
   *  final (distance au point verrouillé > 2,0 m, |Δy| < 2,6 m) : rester dans les 2,0 m annule le coup. En coop, le
   *  coéquipier est touché de même (calculé par l'hôte). Frappe 0,35 s (ETREINTE_STRIKE), récupération 0,9 s
   *  (ETREINTE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiEtreinte(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = ETREINTE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= ETREINTE_WINDUP) {
        const inFinal = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= ETREINTE_R1;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && !inFinal(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(ETREINTE_DMG, enemy);
          this.player.addShake(0.25);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && !inFinal(p.pos.x, p.pos.z)) {
          p.onDamage(ETREINTE_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), ETREINTE_R1);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), 2);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.9 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ETREINTE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ETREINTE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.etreinte.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.3) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.4 });
    }
  }

  /** L'ÉTREINTE (v1.78) : rayon du cercle visible à l'instant t de l'armement — de 6,0 m (ETREINTE_R0) à 2,0 m (ETREINTE_R1). */
  private etreinteRadius(enemy: Enemy): number {
    const k = clamp(enemy.stateTime / ETREINTE_WINDUP, 0, 1);
    return ETREINTE_R0 + (ETREINTE_R1 - ETREINTE_R0) * k;
  }

  /** LE SIPHON (v1.79) : garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 0,95 s
   *  (SIPHON_WINDUP) un cercle carmin 0xe84a6a à liseré sombre de rayon FIXE 2,8 m (SIPHON_R) centré sur le point verrouillé
   *  (lockX / lockZ, ta position au début de l'armement), doublé d'un petit anneau à ses propres pieds. À la fin des 0,95 s,
   *  10 dégâts (SIPHON_DMG) non parables si la cible est dans le cercle (distance ≤ 2,8 m, |Δy| < 2,6 m) ET il se soigne de
   *  12 PV (SIPHON_HEAL), sans dépasser ses PV max : chaque frappe placée lui rend de la vie. En coop, le coéquipier est touché
   *  de même (calculé par l'hôte). Frappe 0,35 s (SIPHON_STRIKE), récupération 0,85 s (SIPHON_RECOVER), recharge 2,8 à 3,6 s. */
  private aiSiphon(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = SIPHON_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.03;
      if (enemy.stateTime >= SIPHON_WINDUP) {
        const inCircle = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= SIPHON_R;
        let hit = false;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inCircle(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(SIPHON_DMG, enemy);
          this.player.addShake(0.25);
          hit = true;
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inCircle(p.pos.x, p.pos.z)) {
          p.onDamage(SIPHON_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), SIPHON_R);
        if (hit) {
          // Vol de vie : la frappe placée lui rend SIPHON_HEAL PV, sans dépasser ses PV max (anneau carmin à ses pieds).
          enemy.hp = Math.min(enemy.maxHp, enemy.hp + SIPHON_HEAL);
          const ey = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
          this.fx.ring(new THREE.Vector3(enemy.pos.x, ey + 0.15, enemy.pos.z), 1.3);
        }
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), 2);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : 1.25 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > SIPHON_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > SIPHON_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.siphon.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.3 });
    }
  }

  /** LE TISON (v1.79) : garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 0,95 s
   *  (TISON_WINDUP) un cercle orange 0xffb24a à liseré sombre centré sur lui, dont le rayon s'ouvre de 2,2 m (TISON_R0) à
   *  3,4 m (TISON_R). À la fin des 0,95 s, la couronne s'allume : le cercle de 3,4 m reste létal TISON_CHASE (2,4 s) et il
   *  marche vers le joueur à TISON_SPEED (4,6 m/s) en la portant. La première fois qu'il touche une cible (distance ≤ 3,4 m,
   *  |Δy| < 2,6 m), elle prend 12 dégâts (TISON_DMG) non parables et la couronne s'éteint ; sans contact elle s'éteint au
   *  bout des 2,4 s. Un seul coup par allumage ; en coop, le coéquipier est touché de même (calculé par l'hôte). Récupération
   *  0,9 s (TISON_RECOVER), recharge 2,8 à 3,6 s. */
  private aiTison(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = TISON_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 18) * 0.04;
      if (enemy.stateTime >= TISON_WINDUP) {
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.15, enemy.pos.z), TISON_R);
        this.fx.steam(new THREE.Vector3(enemy.pos.x, gy + 0.35, enemy.pos.z), 3);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.3 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Couronne allumée : il marche vers le joueur à 4,6 m/s ; le premier contact (≤ 3,4 m) fait 12 dégâts et l'éteint.
      const ax = this.player.pos.x - enemy.pos.x;
      const az = this.player.pos.z - enemy.pos.z;
      const ad = Math.hypot(ax, az);
      const ux = ad > 0.001 ? ax / ad : 0;
      const uz = ad > 0.001 ? az / ad : 0;
      const sep = this.separation(enemy);
      this.moveGround(enemy, ux + sep.x * 0.4, uz + sep.z * 0.4, TISON_SPEED, dt);
      enemy.bobY = 0.05 + Math.sin(enemy.anim * 16) * 0.05;
      const inRing = (x: number, z: number, y: number): boolean =>
        Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.pos.x, z - enemy.pos.z) <= TISON_R;
      let hit = false;
      if (this.player.isAlive() && inRing(this.player.pos.x, this.player.pos.z, this.player.pos.y)) {
        this.damagePlayer(TISON_DMG, enemy);
        this.player.addShake(0.25);
        hit = true;
      }
      const p = this.partner;
      if (!hit && p && p.alive() && inRing(p.pos.x, p.pos.z, p.pos.y)) {
        p.onDamage(TISON_DMG * this.dmgMul(), enemy.pos.clone());
        hit = true;
      }
      if (hit || enemy.stateTime > TISON_CHASE) {
        if (hit) {
          const ey = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
          this.fx.ring(new THREE.Vector3(enemy.pos.x, ey + 0.15, enemy.pos.z), TISON_R);
          this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.35, enemy.pos.z), 3);
          this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.95 });
        }
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > TISON_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.tison.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
    }
  }

  /** LA SÈVE (v1.81) : elle ne frappe pas. Garde 7 à 12 m à vue (3,3 m/s), fuit à moins de 7 m. Dès qu'un autre ennemi vivant
   *  dans les 8,0 m (SEVE_RADIUS, |Δy| < 2,5 m, hors gardien/boss/sentinelle/cible) a perdu des PV, elle s'arrête et télégraphie
   *  0,85 s (SEVE_WINDUP) un anneau vert 0x6ae05a qui s'ouvre jusqu'à 8,0 m autour d'elle. À la fin, sa sève pulse : chaque
   *  autre ennemi vivant dans les 8,0 m récupère 10 PV (SEVE_HEAL) sans dépasser ses PV max ; elle-même n'est jamais soignée.
   *  Un anneau et des étincelles vertes marquent chaque allié soigné. Frappe 0,35 s (SEVE_STRIKE), récupération 0,7 s
   *  (SEVE_RECOVER), recharge 4,0 à 5,0 s. En coop, les PV des ennemis sont ceux de l'hôte. */
  private aiSeve(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = SEVE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 12) * 0.04;
      if (enemy.stateTime >= SEVE_WINDUP) {
        let healed = 0;
        for (const o of this.list) {
          if (o === enemy || !o.alive) continue;
          if (o.type === 'salle' || o.type === 'boss' || o.type === 'target' || o.type === 'sentinelle') continue;
          if (o.hp >= o.maxHp) continue;
          const dx = o.pos.x - enemy.pos.x;
          const dz = o.pos.z - enemy.pos.z;
          if (dx * dx + dz * dz > SEVE_RADIUS * SEVE_RADIUS || Math.abs(o.pos.y - enemy.pos.y) >= 2.5) continue;
          o.hp = Math.min(o.maxHp, o.hp + SEVE_HEAL);
          healed++;
          const gy = this.world.groundAt(o.pos.x, o.pos.y + 1.0, o.pos.z);
          this.fx.ring(new THREE.Vector3(o.pos.x, gy + 0.15, o.pos.z), 1.2);
          this.fx.sparks(new THREE.Vector3(o.pos.x, o.pos.y + 0.9, o.pos.z), new THREE.Vector3(0, 1, 0), 6, 0x6ae05a);
        }
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.15, enemy.pos.z), SEVE_RADIUS);
        this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.35, enemy.pos.z), 2);
        if (healed > 0) this.audio.play('goldFanfare', { volume: 0.22, pan: this.panFor(enemy.pos), pitch: 1.5 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > SEVE_STRIKE) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(4.0, 5.0);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > SEVE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(4.0, 5.0);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.seve.speed, dt);
    enemy.bobY = 0.02 + Math.sin(enemy.anim * 2.4) * 0.04;
    if (enemy.attackCd <= 0 && dist < 22 && this.seveHasTarget(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.3 });
    }
  }

  /** LA SÈVE : un autre ennemi vivant (hors gardien, boss, cible et sentinelle) dans les 8,0 m a perdu des PV. */
  private seveHasTarget(enemy: Enemy): boolean {
    for (const o of this.list) {
      if (o === enemy || !o.alive) continue;
      if (o.type === 'salle' || o.type === 'boss' || o.type === 'target' || o.type === 'sentinelle') continue;
      if (o.hp >= o.maxHp) continue;
      const dx = o.pos.x - enemy.pos.x;
      const dz = o.pos.z - enemy.pos.z;
      if (dx * dx + dz * dz <= SEVE_RADIUS * SEVE_RADIUS && Math.abs(o.pos.y - enemy.pos.y) < 2.5) return true;
    }
    return false;
  }

  /** L'ÉTOUPE (v1.81) : garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie 0,95 s
   *  (ETOUPE_WINDUP) un cercle lilas 0xc0a0e0 à liseré sombre de rayon FIXE 2,8 m (ETOUPE_R) posé sur la position du joueur
   *  au début de l'armement (lockX / lockZ). À la fin, si la cible est dans le cercle (distance au centre ≤ 2,8 m,
   *  |Δy| < 2,6 m), elle ne blesse pas : elle enraye les armes à feu et le LANCE-CUIVRE 3,0 s (ETOUPE_JAM, player.applyJam),
   *  le poing, le fouet et les déplacements restent intacts. En coop, le coéquipier pris dans le cercle est enrayé de même
   *  (e.gJamT envoyé à l'invité par le champ gj). Frappe 0,35 s (ETOUPE_STRIKE), récupération 0,85 s (ETOUPE_RECOVER),
   *  recharge 2,8 à 3,6 s. */
  private aiEtoupe(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = ETOUPE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 15) * 0.03;
      if (enemy.stateTime >= ETOUPE_WINDUP) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        const dHost = Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ);
        let jammed = false;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && dHost <= ETOUPE_R) {
          this.player.applyJam(ETOUPE_JAM);
          jammed = true;
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && Math.hypot(p.pos.x - enemy.lockX, p.pos.z - enemy.lockZ) <= ETOUPE_R) {
          enemy.gJamT = ETOUPE_JAM;
          jammed = true;
        }
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), ETOUPE_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 3);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.2, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xc0a0e0);
        this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: jammed ? 0.6 : 1.4 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ETOUPE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > ETOUPE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.etoupe.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.15 });
    }
  }

  /** LA SECOUSSE (v1.82) : garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie 0,9 s
   *  (SECOUSSE_WINDUP) un cercle paille 0xd8c05a à liseré sombre de rayon FIXE 3,0 m (SECOUSSE_R) posé sur la position du
   *  joueur au début de l'armement (lockX / lockZ). À la fin des 0,9 s, 13 dégâts (SECOUSSE_DMG) non parables si la cible est
   *  dans le cercle (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET que ses pieds sont à moins de 0,6 m au-dessus du sol
   *  (SECOUSSE_AIR) : en l'air (saut, double saut), aucun dégât. Frappe 0,35 s (SECOUSSE_STRIKE), récupération 0,85 s
   *  (SECOUSSE_RECOVER), recharge 2,8 à 3,6 s. En coop, le coéquipier est touché de même, sauf s'il est en l'air (calculé
   *  par l'hôte, d'après sa position au sol). */
  private aiSecousse(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = SECOUSSE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.04;
      if (enemy.stateTime >= SECOUSSE_WINDUP) {
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= SECOUSSE_R;
        const airborne = (x: number, y: number, z: number): boolean => {
          const gy = this.world.groundAt(x, y + 1.0, z);
          return y - gy > SECOUSSE_AIR;
        };
        let hit = false;
        if (this.player.isAlive() && inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y) && !airborne(this.player.pos.x, this.player.pos.y, this.player.pos.z)) {
          this.damagePlayer(SECOUSSE_DMG, enemy);
          this.player.addShake(0.25);
          hit = true;
        }
        const p = this.partner;
        if (p && p.alive() && inCircle(p.pos.x, p.pos.z, p.pos.y) && !airborne(p.pos.x, p.pos.y, p.pos.z)) {
          p.onDamage(SECOUSSE_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), SECOUSSE_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 2);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xd8c05a);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : 1.35 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > SECOUSSE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > SECOUSSE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.secousse.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      const p = this.partner;
      if (p) {
        enemy.gMateLockX = p.pos.x;
        enemy.gMateLockZ = p.pos.z;
      }
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.05 });
    }
  }

  /** LE MUET (v1.82) : garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 0,95 s
   *  (MUET_WINDUP) un cercle bleu glacier 0x8ad0e0 à liseré sombre de rayon FIXE 2,9 m (MUET_R) posé sur la position du
   *  joueur au début de l'armement (lockX / lockZ). Pendant l'armement, chaque tir d'arme à feu ou du LANCE-CUIVRE déclenché
   *  PAR LE JOUEUR DANS LE CERCLE est compté (player.shotSeq, incrémenté par weapons.tryFire et le tir chargé du LANCE-CUIVRE ;
   *  le poing, le fouet et le whiplash ne comptent pas) ; le compteur du coéquipier (partner.shots) est lu de même. À la fin
   *  des 0,95 s, 14 dégâts (MUET_DMG) non parables si la cible est encore dans le cercle (≤ 2,9 m, |Δy| < 2,6 m) ET qu'au moins
   *  un tir y a été compté ; sinon aucun dégât. Frappe 0,35 s (MUET_STRIKE), récupération 0,85 s (MUET_RECOVER), recharge
   *  2,8 à 3,6 s. */
  private aiMuet(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = MUET_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 13) * 0.04;
      if (enemy.stateTime >= MUET_WINDUP) {
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= MUET_R;
        let hit = false;
        if (
          this.player.isAlive() &&
          inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y) &&
          this.player.shotSeq > enemy.gShot0
        ) {
          this.damagePlayer(MUET_DMG, enemy);
          this.player.addShake(0.25);
          hit = true;
        }
        const p = this.partner;
        if (
          p && p.alive() && p.shots &&
          inCircle(p.pos.x, p.pos.z, p.pos.y) &&
          p.shots() > enemy.gMateShot0
        ) {
          p.onDamage(MUET_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), MUET_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 3);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.2, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0x8ad0e0);
        this.audio.play('click', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: hit ? 0.6 : 1.4 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > MUET_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > MUET_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.muet.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.gShot0 = this.player.shotSeq;
      const p = this.partner;
      if (p) {
        enemy.gMateLockX = p.pos.x;
        enemy.gMateLockZ = p.pos.z;
        enemy.gMateShot0 = p.shots ? p.shots() : 0;
      }
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
    }
  }

  /** LA LICE (v1.83) : garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie 1,0 s
   *  (LICE_WINDUP) un cercle vert lime 0xd8ff5a à liseré sombre de rayon FIXE 3,0 m (LICE_R) posé sur la position du joueur
   *  au début de l'armement (lockX / lockZ). À ce moment elle note la distance du joueur à elle (gDist0) et celle du
   *  coéquipier (gMateDist0). À la fin des 1,0 s : 13 dégâts (LICE_DMG) non parables si la cible est encore dans le cercle
   *  (distance au centre ≤ 3,0 m, |Δy| < 2,6 m) ET qu'elle s'est rapprochée d'elle d'au moins 0,5 m (LICE_APPROACH :
   *  distance à elle ≤ distance notée − 0,5 m). Rester sur place, reculer ou s'écarter latéralement : aucun dégât. Frappe
   *  0,35 s (LICE_STRIKE), récupération 0,85 s (LICE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiLice(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = LICE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.04;
      if (enemy.stateTime >= LICE_WINDUP) {
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= LICE_R;
        const closer = (x: number, z: number, d0: number): boolean => Math.hypot(x - enemy.pos.x, z - enemy.pos.z) <= d0 - LICE_APPROACH;
        let hit = false;
        if (this.player.isAlive() && inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y) && closer(this.player.pos.x, this.player.pos.z, enemy.gDist0)) {
          this.damagePlayer(LICE_DMG, enemy);
          this.player.addShake(0.25);
          hit = true;
        }
        const p = this.partner;
        if (p && p.alive() && inCircle(p.pos.x, p.pos.z, p.pos.y) && closer(p.pos.x, p.pos.z, enemy.gMateDist0)) {
          p.onDamage(LICE_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), LICE_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 2);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xd8ff5a);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : 1.35 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > LICE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > LICE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.lice.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.gDist0 = Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
      const p = this.partner;
      if (p) {
        enemy.gMateLockX = p.pos.x;
        enemy.gMateLockZ = p.pos.z;
        enemy.gMateDist0 = Math.hypot(p.pos.x - enemy.pos.x, p.pos.z - enemy.pos.z);
      }
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.05 });
    }
  }

  /** LE BOULET (v1.83) : garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 0,75 s
   *  (BOULET_WINDUP) en verrouillant la direction vers le joueur, puis lance un boulet de cuivre 0xf0a03a (projectile 'orb'
   *  à échelle 2,1, rayon de collision 0,59 m) qui roule au ras du sol, à 0,35 m au-dessus du sol (BOULET_ROLL_Y), à 9 m/s
   *  (BOULET_SPEED), dans cette direction verrouillée ; le boulet suit le relief et se brise sur un mur ou un obstacle.
   *  15 dégâts (BOULET_DMG), parables. Un saut de plus de 0,65 m le laisse passer sous le joueur (la collision ne prend que
   *  de −0,3 m à +1,9 m autour des pieds de la cible). Frappe 0,35 s (BOULET_STRIKE), récupération 0,6 s (BOULET_RECOVER),
   *  recharge 2,4 à 3,2 s. */
  private aiBoulet(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = BOULET_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = -0.02 + Math.sin(enemy.anim * 16) * 0.03;
      if (enemy.stateTime >= BOULET_WINDUP) {
        const dx = enemy.lockX - enemy.pos.x;
        const dz = enemy.lockZ - enemy.pos.z;
        const dl = Math.hypot(dx, dz) || 1;
        const dir = new THREE.Vector3(dx / dl, 0, dz / dl);
        const ox = enemy.pos.x + dir.x * 0.9;
        const oz = enemy.pos.z + dir.z * 0.9;
        const gy = this.world.groundAt(ox, enemy.pos.y + 1.0, oz);
        this.spawnProjectile(new THREE.Vector3(ox, gy + BOULET_ROLL_Y, oz), dir, BOULET_DMG, BOULET_SPEED, true, 'orb', 0, 0xf0a03a, 2.1, 0, false, 5, true);
        this.fx.sparks(new THREE.Vector3(ox, gy + BOULET_ROLL_Y, oz), dir, 8, 0xf0a03a);
        this.fx.steam(new THREE.Vector3(ox, gy + 0.4, oz), 2);
        this.audio.play('slam', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.5 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BOULET_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BOULET_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.4, 3.2);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.boulet.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  /** LE MENEUR (v1.83) : ne frappe jamais. Il garde 8 à 12 m de toi (3,3 m/s) et orbite. Tant qu'il vit, chaque autre ennemi
   *  ordinaire vivant dans son aura de 9,0 m (MENEUR_AURA, |Δy| < 3,0 m ; hors gardien de salle, boss, cible, sentinelle et
   *  autres MENEURS) voit sa recharge d'attaque s'écouler 0,6 s de plus par seconde (MENEUR_HASTE), soit 1,6 fois plus vite.
   *  Aucune frappe, aucun dégât. */
  private aiMeneur(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state !== 'chase') {
      enemy.state = 'chase';
      enemy.stateTime = 0;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.meneur.speed, dt);
    enemy.bobY = 0.02 + Math.sin(enemy.anim * 2.8) * 0.04;
    // Aura : la recharge des autres ennemis ordinaires dans 9,0 m s'écoule plus vite (1,6 fois).
    for (const o of this.list) {
      if (o === enemy || !o.alive) continue;
      if (o.type === 'salle' || o.type === 'boss' || o.type === 'target' || o.type === 'sentinelle' || o.type === 'meneur') continue;
      const ox = o.pos.x - enemy.pos.x;
      const oz = o.pos.z - enemy.pos.z;
      if (ox * ox + oz * oz > MENEUR_AURA * MENEUR_AURA || Math.abs(o.pos.y - enemy.pos.y) >= 3.0) continue;
      o.attackCd = Math.max(0, o.attackCd - dt * MENEUR_HASTE);
    }
  }

  /** LE PLANTON (v1.84) : garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,0 s
   *  (PLANTON_WINDUP) un cercle vert d'eau 0x8ce8d0 de rayon FIXE 3,0 m (PLANTON_R) sur ta position verrouillée (lockX / lockZ).
   *  À la fin : 13 dégâts (PLANTON_DMG) non parables si la cible est encore dans le cercle (|Δy| < 2,6 m) ET qu'elle s'est
   *  DÉPLACÉE de plus de 1,2 m (PLANTON_MOVE) depuis sa position verrouillée. Rester immobile : aucun dégât. Le coéquipier a
   *  son propre point de départ (gMateFeintX / gMateFeintZ). Frappe 0,35 s (PLANTON_STRIKE), récupération 0,9 s
   *  (PLANTON_RECOVER), recharge 2,8 à 3,6 s. */
  private aiPlanton(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = PLANTON_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.02 + Math.sin(enemy.anim * 12) * 0.03;
      if (enemy.stateTime >= PLANTON_WINDUP) {
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= PLANTON_R;
        const moved = (x: number, z: number, ox: number, oz: number): boolean => Math.hypot(x - ox, z - oz) > PLANTON_MOVE;
        let hit = false;
        if (this.player.isAlive() && inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y) && moved(this.player.pos.x, this.player.pos.z, enemy.lockX, enemy.lockZ)) {
          this.damagePlayer(PLANTON_DMG, enemy);
          this.player.addShake(0.25);
          hit = true;
        }
        const p = this.partner;
        if (p && p.alive() && inCircle(p.pos.x, p.pos.z, p.pos.y) && moved(p.pos.x, p.pos.z, enemy.gMateFeintX, enemy.gMateFeintZ)) {
          p.onDamage(PLANTON_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), PLANTON_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 2);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0x8ce8d0);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : 1.35 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > PLANTON_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > PLANTON_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.planton.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.5) * 0.04;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      const p = this.partner;
      if (p) {
        enemy.gMateFeintX = p.pos.x;
        enemy.gMateFeintZ = p.pos.z;
      }
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
    }
  }

  /** LE CHAROGNARD (v1.84) : garde 8 à 13 m à vue (3,2 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,05 s
   *  (CHAROGNARD_WINDUP) un cercle rouge braise 0xff8a6a de rayon FIXE 3,2 m (CHAROGNARD_R) sur ta position verrouillée
   *  (lockX / lockZ). À la fin : 15 dégâts (CHAROGNARD_DMG) non parables si la cible est encore dans le cercle
   *  (|Δy| < 2,6 m) ET que le joueur de l'hôte a moins de la moitié de ses PV (health < 0,5 × maxHealth, CHAROGNARD_FRAC).
   *  Au-dessus de la moitié : aucun dégât. Frappe 0,35 s (CHAROGNARD_STRIKE), récupération 0,9 s (CHAROGNARD_RECOVER),
   *  recharge 2,8 à 3,6 s. */
  private aiCharognard(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = CHAROGNARD_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = -0.02 + Math.sin(enemy.anim * 15) * 0.04;
      if (enemy.stateTime >= CHAROGNARD_WINDUP) {
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= CHAROGNARD_R;
        const weak = this.player.health < this.player.maxHealth * CHAROGNARD_FRAC;
        let hit = false;
        if (this.player.isAlive() && weak && inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y)) {
          this.damagePlayer(CHAROGNARD_DMG, enemy);
          this.player.addShake(0.3);
          hit = true;
        }
        const p = this.partner;
        if (p && p.alive() && weak && inCircle(p.pos.x, p.pos.z, p.pos.y)) {
          p.onDamage(CHAROGNARD_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), CHAROGNARD_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 2);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xff8a6a);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : 1.35 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CHAROGNARD_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CHAROGNARD_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.charognard.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.045;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.75 });
    }
  }

  /** LA FEINTE (v1.84) : garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie DEUX TEMPS au
   *  même point verrouillé (lockX / lockZ), un cercle violet 0xd07aff de rayon FIXE 3,2 m (FEINTE_R) : 0,9 s de feinte
   *  (FEINTE_TIME) où rien ne frappe, puis 0,55 s de second temps (FEINTE_BEAT) où le même cercle frappe à la fin 15 dégâts
   *  (FEINTE_DMG) non parables si la cible est dedans (|Δy| < 2,6 m). Récupération 0,8 s (FEINTE_RECOVER), recharge 2,6 à
   *  3,4 s. */
  private aiFeinte(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      // Premier temps : la feinte. Le cercle est dessiné, mais rien ne frappe à la fin.
      enemy.telegraph = FEINTE_TIME;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.02 + Math.sin(enemy.anim * 16) * 0.03;
      if (enemy.stateTime >= FEINTE_TIME) {
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 1);
        this.audio.play('click', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.4 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Second temps : le même cercle, cette fois blessant à la fin des 0,55 s.
      enemy.telegraph = FEINTE_BEAT;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = -0.02 + Math.sin(enemy.anim * 20) * 0.04;
      if (enemy.stateTime >= FEINTE_BEAT) {
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= FEINTE_R;
        let hit = false;
        if (this.player.isAlive() && inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y)) {
          this.damagePlayer(FEINTE_DMG, enemy);
          this.player.addShake(0.3);
          hit = true;
        }
        const p = this.partner;
        if (p && p.alive() && inCircle(p.pos.x, p.pos.z, p.pos.y)) {
          p.onDamage(FEINTE_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), FEINTE_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 2);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xd07aff);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : 1.35 });
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > FEINTE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.6, 3.4);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.feinte.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.06;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.3 });
    }
  }

  /** LA RANCUNE (v1.85) : garde 8 à 13 m à vue (3,1 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie 1,0 s
   *  (RANCUNE_WINDUP) un cercle rose 0xff4a7a à liseré sombre de rayon FIXE 3,0 m (RANCUNE_R) centré sur la position du joueur
   *  au début de l'armement (lockX / lockZ). À la fin des 1,0 s, 13 dégâts (RANCUNE_DMG) non parables si la cible est dans le
   *  cercle (distance ≤ 3,0 m, |Δy| < 2,6 m) ET qu'elle a été blessée pendant l'armement (v185Hit, posé par takeDamage — tous
   *  types de coups confondus, coéquipier compris). Sinon aucun dégât. Frappe 0,35 s (RANCUNE_STRIKE), récupération 0,9 s
   *  (RANCUNE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiRancune(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = RANCUNE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 14) * 0.04;
      if (enemy.stateTime >= RANCUNE_WINDUP) {
        const armed = enemy.v185Hit;
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= RANCUNE_R;
        let hit = false;
        if (armed && this.player.isAlive() && inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y)) {
          this.damagePlayer(RANCUNE_DMG, enemy);
          this.player.addShake(0.3);
          hit = true;
        }
        const p = this.partner;
        if (armed && p && p.alive() && inCircle(p.pos.x, p.pos.z, p.pos.y)) {
          p.onDamage(RANCUNE_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        if (armed) {
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), RANCUNE_R);
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 2);
          this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xff4a7a);
        } else {
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.25, enemy.lockZ), 1);
        }
        this.audio.play('slam', { volume: armed ? 0.5 : 0.25, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : armed ? 1.3 : 0.7 });
        enemy.v185Hit = false;
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > RANCUNE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.rancune.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.06;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.v185Hit = false;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
    }
  }

  /** LA DÎME (v1.85) : garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, elle s'arrête et télégraphie 1,05 s
   *  (DIME_WINDUP) un cercle or pâle 0xffe066 à liseré sombre de rayon FIXE 3,2 m (DIME_R) centré sur la position du joueur
   *  au début de l'armement (lockX / lockZ). À la fin des 1,05 s, 15 dégâts (DIME_DMG) non parables si la cible est dans le
   *  cercle (distance ≤ 3,2 m, |Δy| < 2,6 m) ET que les PV du joueur de l'hôte ont augmenté depuis le début de l'armement
   *  (gHeal0 mémorisé au début, comparé à this.player.health à la fin : soin, sang, élimination, checkpoint). Sinon aucun
   *  dégât. Frappe 0,35 s (DIME_STRIKE), récupération 0,9 s (DIME_RECOVER), recharge 2,8 à 3,6 s. */
  private aiDime(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = DIME_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 13) * 0.04;
      if (enemy.stateTime >= DIME_WINDUP) {
        const armed = this.player.health > enemy.gHeal0;
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= DIME_R;
        let hit = false;
        if (armed && this.player.isAlive() && inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y)) {
          this.damagePlayer(DIME_DMG, enemy);
          this.player.addShake(0.3);
          hit = true;
        }
        const p = this.partner;
        if (armed && p && p.alive() && inCircle(p.pos.x, p.pos.z, p.pos.y)) {
          p.onDamage(DIME_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        if (armed) {
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), DIME_R);
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 2);
          this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0xffe066);
        } else {
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.25, enemy.lockZ), 1);
        }
        this.audio.play('slam', { volume: armed ? 0.5 : 0.25, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : armed ? 1.3 : 0.7 });
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > DIME_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.dime.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.06;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.gHeal0 = this.player.health;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.25 });
    }
  }

  /** LE CORTÈGE (v1.85) : garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,05 s
   *  (CORTEGE_WINDUP) un cercle cyan 0x5ac8ff à liseré sombre de rayon FIXE 3,2 m (CORTEGE_R) centré sur la position du joueur
   *  au début de l'armement (lockX / lockZ). À la fin des 1,05 s, 15 dégâts (CORTEGE_DMG) non parables si la cible est dans le
   *  cercle (distance ≤ 3,2 m, |Δy| < 2,6 m) ET qu'au moins un AUTRE ennemi ordinaire vivant (hors salle, boss, cible et
   *  sentinelle, hors lui-même ; |Δy| < 3,0 m) se trouve à 8,0 m ou moins (CORTEGE_MATE) de lui. Sinon aucun dégât. Frappe
   *  0,35 s (CORTEGE_STRIKE), récupération 0,9 s (CORTEGE_RECOVER), recharge 2,8 à 3,6 s. */
  private aiCortege(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = CORTEGE_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.03 + Math.sin(enemy.anim * 13) * 0.04;
      if (enemy.stateTime >= CORTEGE_WINDUP) {
        const armed = this.list.some(
          (o) =>
            o !== enemy &&
            o.alive &&
            o.type !== 'salle' &&
            o.type !== 'boss' &&
            o.type !== 'target' &&
            o.type !== 'sentinelle' &&
            Math.abs(o.pos.y - enemy.pos.y) < 3.0 &&
            Math.hypot(o.pos.x - enemy.pos.x, o.pos.z - enemy.pos.z) <= CORTEGE_MATE,
        );
        const inCircle = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= CORTEGE_R;
        let hit = false;
        if (armed && this.player.isAlive() && inCircle(this.player.pos.x, this.player.pos.z, this.player.pos.y)) {
          this.damagePlayer(CORTEGE_DMG, enemy);
          this.player.addShake(0.3);
          hit = true;
        }
        const p = this.partner;
        if (armed && p && p.alive() && inCircle(p.pos.x, p.pos.z, p.pos.y)) {
          p.onDamage(CORTEGE_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        if (armed) {
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.12, enemy.lockZ), CORTEGE_R);
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 2);
          this.fx.sparks(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0x5ac8ff);
        } else {
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.25, enemy.lockZ), 1);
        }
        this.audio.play('slam', { volume: armed ? 0.5 : 0.25, pan: this.panFor(enemy.pos), pitch: hit ? 0.85 : armed ? 1.3 : 0.7 });
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > CORTEGE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.cortege.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3.0) * 0.06;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.15 });
    }
  }

  /** LE FILET (v1.80) : garde 8 à 13 m à vue (3,0 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,1 s (FILET_WINDUP)
   *  un cercle indigo 0x8a7aff à liseré sombre de rayon FIXE 2,6 m (FILET_R) posé sur la position du joueur au début de l'armement
   *  (lockX / lockZ) ; pendant tout l'armement, ce centre GLISSE vers la cible à 2,6 m/s (FILET_TRACK), en ligne droite : le cercle
   *  te suit. À la fin des 1,1 s, 11 dégâts (FILET_DMG) non parables si la cible est dans le cercle (distance au centre mobile ≤ 2,6 m,
   *  |Δy| < 2,6 m). Frappe 0,35 s (FILET_STRIKE), récupération 0,85 s (FILET_RECOVER), recharge 2,8 à 3,6 s. En coop, le coéquipier
   *  est touché de même (calculé par l'hôte). */
  private aiFilet(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = FILET_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 15) * 0.04;
      // Cercle traqueur : le centre glisse vers le joueur à FILET_TRACK m/s, sans jamais dépasser sa position.
      const tx = this.player.pos.x - enemy.lockX;
      const tz = this.player.pos.z - enemy.lockZ;
      const td = Math.hypot(tx, tz);
      if (td > 0.001) {
        const k = Math.min(1, (FILET_TRACK * dt) / td);
        enemy.lockX += tx * k;
        enemy.lockZ += tz * k;
      }
      if (enemy.stateTime >= FILET_WINDUP) {
        const inCircle = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= FILET_R;
        let hit = false;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inCircle(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(FILET_DMG, enemy);
          this.player.addShake(0.25);
          hit = true;
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inCircle(p.pos.x, p.pos.z)) {
          p.onDamage(FILET_DMG * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), FILET_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), 2);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: hit ? 0.9 : 1.3 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > FILET_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > FILET_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.filet.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
    }
  }

  /** LE VAN (v1.80) : garde 8 à 13 m à vue (2,9 m/s). Depuis 5 à 14 m et à vue, il s'arrête et télégraphie 1,0 s (VAN_WINDUP) un
   *  petit cercle fuchsia 0xff6ad8 à liseré sombre de 0,9 m (VAN_R0) centré sur lui. À la fin des 1,0 s, il lâche un anneau qui
   *  part de 0,9 m et s'agrandit jusqu'à 5,6 m (VAN_R1) en 0,9 s (VAN_T, environ 5,2 m/s). La cible est blessée AU PASSAGE du
   *  front : 12 dégâts (VAN_DMG) non parables, une seule fois par lâcher, si sa distance à lui est à 0,55 m près du rayon courant
   *  (|distance − rayon| ≤ VAN_HALF, |Δy| < 2,6 m). Ensuite récupération 0,9 s (VAN_RECOVER), recharge 2,8 à 3,6 s. En coop, le
   *  coéquipier est touché de même (calculé par l'hôte). */
  private aiVan(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      this.facePlayer(enemy, dt, 6);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = VAN_WINDUP;
      enemy.parryWindow = false;
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 17) * 0.04;
      if (enemy.stateTime >= VAN_WINDUP) {
        enemy.sweepHit = false;
        enemy.partnerSweep = false;
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.15, enemy.pos.z), VAN_R0);
        this.fx.steam(new THREE.Vector3(enemy.pos.x, gy + 0.35, enemy.pos.z), 2);
        this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.25 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = 0.04 + Math.sin(enemy.anim * 20) * 0.05;
      const k = Math.min(1, enemy.stateTime / VAN_T);
      const waveR = VAN_R0 + k * (VAN_R1 - VAN_R0);
      let touched = false;
      if (!enemy.sweepHit && this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
        const d = Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
        if (Math.abs(d - waveR) <= VAN_HALF) {
          this.damagePlayer(VAN_DMG, enemy);
          this.player.addShake(0.2);
          enemy.sweepHit = true;
          touched = true;
        }
      }
      const p = this.partner;
      if (!enemy.partnerSweep && p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6) {
        const d = Math.hypot(p.pos.x - enemy.pos.x, p.pos.z - enemy.pos.z);
        if (Math.abs(d - waveR) <= VAN_HALF) {
          p.onDamage(VAN_DMG * this.dmgMul(), enemy.pos.clone());
          enemy.partnerSweep = true;
          touched = true;
        }
      }
      if (touched) {
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.15, enemy.pos.z), waveR);
        this.fx.steam(new THREE.Vector3(enemy.pos.x, gy + 0.35, enemy.pos.z), 2);
      }
      if (enemy.stateTime > VAN_T) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.facePlayer(enemy, dt, 6);
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > VAN_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.6);
      }
      return;
    }
    this.facePlayer(enemy, dt, 6);
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.6;
      dz = -uz * 0.6;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.van.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.4) * 0.05;
    if (enemy.attackCd <= 0 && dist >= 5 && dist <= 14 && this.canSee(enemy)) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.yaw = Math.atan2(enemy.lockX - enemy.pos.x, enemy.lockZ - enemy.pos.z);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.05 });
    }
  }

  /** LE PISTON (v1.78) : 27e gardien de salle, chapitre 1 (LE PRÉLUDE, index 0), 1-04 SALLE DES PISTONS (niveau 3). Garde
   *  8 à 13 m (0,55 × CFG.salle.speed). DEUX ATTAQUES ALTERNÉES, télégraphiées, au point verrouillé (lockX / lockZ) :
   *  LA PRESSE — armement 1,0 s (PISTON_PRESS_WINDUP), un cercle cuivre 0xff8a3c à liseré sombre de rayon FIXE 3,0 m
   *  (PISTON_PRESS_R) ; 13 dégâts (PISTON_PRESS_DMG) si la cible est dedans (|Δy| < 2,6 m). Puis LE REFOULEMENT — armement
   *  1,1 s (PISTON_REF_WINDUP), un anneau cuivre 0xff8a3c centré au même point : bord intérieur 1,4 m (PISTON_REF_RIN),
   *  bord extérieur 4,6 m (PISTON_REF_ROUT) ; 14 dégâts (PISTON_REF_DMG) si la cible est dans la couronne (1,4 < d ≤ 4,6 m) :
   *  le centre et l'extérieur sont sûrs. En coop, le coéquipier est touché de même (calculé par l'hôte). Frappe 0,35 s
   *  (PISTON_STRIKE), récupération 1,4 s (PISTON_RECOVER, dégâts ×1,5, anneau doré), recharge 1,5 à 2,0 s. */
  private aiSallePiston(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const ring = enemy.nextAtk === 1;
      const windup = ring ? PISTON_REF_WINDUP : PISTON_PRESS_WINDUP;
      enemy.telegraph = windup;
      if (enemy.stateTime >= windup) {
        const dmg = ring ? PISTON_REF_DMG : PISTON_PRESS_DMG;
        const inZone = (x: number, z: number): boolean => {
          const d = Math.hypot(x - enemy.lockX, z - enemy.lockZ);
          return ring ? d > PISTON_REF_RIN && d <= PISTON_REF_ROUT : d <= PISTON_PRESS_R;
        };
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inZone(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(dmg, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inZone(p.pos.x, p.pos.z)) {
          p.onDamage(dmg * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), ring ? PISTON_REF_ROUT : PISTON_PRESS_R);
        if (ring) this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), PISTON_REF_RIN);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), ring ? 3 : 2);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: ring ? 1.15 : 0.8 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > PISTON_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > PISTON_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie, en alternant LA PRESSE (0) et LE REFOULEMENT (1).
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.nextAtk = 1 - enemy.nextAtk;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  /** LE PÊNE (v1.79) : 28e gardien de salle, chapitre 6 (LA PORTE DE CUIVRE, index 6), 7-05 LA SALLE DES SERRURES (niveau 64).
   *  Garde 8 à 13 m (0,55 × CFG.salle.speed). DEUX TEMPS REVERROUILLÉS : LE VERROU — armement 1,0 s (PENE_WINDUP), un cercle
   *  vert-de-gris 0x4affd0 à liseré sombre de rayon FIXE 3,0 m (PENE_R) centré sur le point verrouillé (lockX / lockZ) ; 14
   *  dégâts (PENE_DMG) non parables si la cible est dedans (|Δy| < 2,6 m) ; frappe 0,35 s (PENE_STRIKE). Puis LE
   *  CONTRE-VERROU — dès que la frappe tombe, il reverrouille un cercle 0x4affd0 de rayon 2,8 m (PENE_R2) sur la position de
   *  la cible À CET INSTANT (nouveau lockX / lockZ), armement 0,9 s (PENE_WINDUP2) ; 15 dégâts (PENE_DMG2) non parables si
   *  la cible est dedans à la fin. Ensuite il s'ouvre 1,4 s (PENE_RECOVER, dégâts ×1,5, anneau doré), recharge 1,5 à 2,0 s.
   *  En coop, le coéquipier est touché de même (calculé par l'hôte). */
  private aiSallePene(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const second = enemy.reliqueBeat === 1;
      const windup = second ? PENE_WINDUP2 : PENE_WINDUP;
      enemy.telegraph = windup;
      if (enemy.stateTime >= windup) {
        const dmg = second ? PENE_DMG2 : PENE_DMG;
        const reach = second ? PENE_R2 : PENE_R;
        const inCircle = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= reach;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inCircle(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(dmg, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inCircle(p.pos.x, p.pos.z)) {
          p.onDamage(dmg * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), reach);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), second ? 3 : 2);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: second ? 1.25 : 0.8 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > PENE_STRIKE) {
        if (enemy.reliqueBeat === 0) {
          // LE CONTRE-VERROU : il reverrouille là où la cible se tient au moment où la première frappe tombe.
          enemy.reliqueBeat = 1;
          enemy.lockX = this.player.pos.x;
          enemy.lockZ = this.player.pos.z;
          enemy.state = 'windup';
          enemy.stateTime = 0;
          this.audio.play('click', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 1.35 });
        } else {
          enemy.reliqueBeat = 0;
          enemy.state = 'recover';
          enemy.stateTime = 0;
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > PENE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie (LE VERROU, puis LE CONTRE-VERROU).
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.reliqueBeat = 0;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  /** v1.80 — LE MASSICOT : marques au sol de LE COULOIR (deux rangées parallèles de quatre cercles de 1,5 m décalées de
   *  2,4 m de part et d'autre de l'axe gardien → point verrouillé). Renvoie [x, z] pour chaque cercle. */
  private massicotMarks(enemy: Enemy): [number, number][] {
    const ax = enemy.lockX - enemy.pos.x;
    const az = enemy.lockZ - enemy.pos.z;
    const ad = Math.hypot(ax, az);
    const out: [number, number][] = [];
    if (ad < 0.01) return out;
    const ux = ax / ad;
    const uz = az / ad;
    for (const side of [-1, 1]) {
      for (const dd of MASSICOT_ROW_D) {
        out.push([enemy.pos.x + ux * dd - uz * side * MASSICOT_ROW_OFF, enemy.pos.z + uz * dd + ux * side * MASSICOT_ROW_OFF]);
      }
    }
    return out;
  }

  /** LE MASSICOT (v1.80) : 29e gardien de salle, chapitre 2 (LA FOURNAISE, index 2), 3-05 LA COULÉE (niveau 24). Garde
   *  8 à 13 m (0,55 × CFG.salle.speed). DEUX ATTAQUES ALTERNÉES, télégraphiées : LE COULOIR — armement 1,0 s
   *  (MASSICOT_ROW_WINDUP), deux rangées parallèles de quatre cercles cuivre 0xffb050 à liseré sombre de rayon FIXE 1,5 m
   *  (MASSICOT_ROW_R), centrés à 2,5, 6,2, 9,9 et 13,6 m (MASSICOT_ROW_D) du gardien le long de l'axe vers le point verrouillé
   *  (lockX / lockZ), chacune décalée de 2,4 m (MASSICOT_ROW_OFF) de part et d'autre de l'axe ; 13 dégâts
   *  (MASSICOT_ROW_DMG) si la cible est dans une des deux rangées (0,9 < distance latérale ≤ 3,9 m, 1,0 ≤ distance sur l'axe
   *  ≤ 14,6 m, |Δy| < 2,6 m) : le couloir central et l'extérieur sont sûrs. Puis LE POINÇON — armement 0,9 s
   *  (MASSICOT_PIN_WINDUP), un cercle cuivre 0xffb050 de rayon FIXE 3,2 m (MASSICOT_PIN_R) centré sur le point verrouillé ;
   *  15 dégâts (MASSICOT_PIN_DMG) si la cible est dedans (|Δy| < 2,6 m). En coop, le coéquipier est touché de même (calculé
   *  par l'hôte). Frappe 0,35 s (MASSICOT_STRIKE), récupération 1,4 s (MASSICOT_RECOVER, dégâts ×1,5, anneau doré),
   *  recharge 1,5 à 2,0 s. */
  private aiSalleMassicot(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const pin = enemy.nextAtk === 1;
      const windup = pin ? MASSICOT_PIN_WINDUP : MASSICOT_ROW_WINDUP;
      enemy.telegraph = windup;
      if (enemy.stateTime >= windup) {
        const dmg = pin ? MASSICOT_PIN_DMG : MASSICOT_ROW_DMG;
        const ax = enemy.lockX - enemy.pos.x;
        const az = enemy.lockZ - enemy.pos.z;
        const ad = Math.hypot(ax, az);
        const ux = ad > 0.001 ? ax / ad : 0;
        const uz = ad > 0.001 ? az / ad : 1;
        const inZone = (x: number, z: number): boolean => {
          if (pin) return Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= MASSICOT_PIN_R;
          const rx = x - enemy.pos.x;
          const rz = z - enemy.pos.z;
          const along = rx * ux + rz * uz;
          const lat = Math.abs(rx * uz - rz * ux);
          return along >= 1.0 && along <= 14.6 && lat > MASSICOT_ROW_OFF - MASSICOT_ROW_R && lat <= MASSICOT_ROW_OFF + MASSICOT_ROW_R;
        };
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inZone(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(dmg, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inZone(p.pos.x, p.pos.z)) {
          p.onDamage(dmg * this.dmgMul(), enemy.pos.clone());
        }
        if (pin) {
          const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), MASSICOT_PIN_R);
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), 3);
        } else {
          for (const [cx, cz] of this.massicotMarks(enemy)) {
            const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
            this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), MASSICOT_ROW_R);
          }
          this.fx.steam(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.35, enemy.lockZ), 2);
        }
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: pin ? 1.2 : 0.85 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > MASSICOT_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > MASSICOT_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie, en alternant LE COULOIR (0) et LE POINÇON (1).
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.nextAtk = 1 - enemy.nextAtk;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.95 });
    }
  }

  /** v1.81 — LE GOUFFRE : marques au sol de LES RIVES — quatre cercles de 1,8 m le long de chaque mur latéral de l'arène
   *  (centres à 1,6 m du mur), de z = +3,6 à −5,4 m autour du gardien. Renvoie [x, z] pour chaque cercle (8 au plus). */
  private gouffreRives(enemy: Enemy): [number, number][] {
    const hw = this.naveHalf(enemy);
    const out: [number, number][] = [];
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        out.push([enemy.pos.x + side * (hw - 1.6), enemy.pos.z + 3.6 - i * 3.0]);
      }
    }
    return out;
  }

  /** LE GOUFFRE (v1.81) : 30e gardien de salle, chapitre 4 L'ABÎME (index 3), 4-06 SANS FOND (niveau 35). Garde 8 à 13 m
   *  (0,55 × CFG.salle.speed). DEUX ATTAQUES ALTERNÉES, télégraphiées : LES RIVES — armement 1,0 s (GOUFFRE_RIVES_WINDUP),
   *  deux bandes bleu nuit 0x6a9aff le long des deux murs latéraux de l'arène, de 3,0 m de large (GOUFFRE_EDGE), marquées
   *  par quatre cercles de 1,8 m par côté (gouffreRives) ; 14 dégâts (GOUFFRE_RIVES_DMG) si la cible est à 3,0 m ou moins
   *  d'un mur latéral (|x − x_gardien| ≥ demi-largeur − 3,0 m, |Δy| < 2,6 m) : le centre de la salle est sûr. Puis LE FOND —
   *  armement 0,9 s (GOUFFRE_FOND_WINDUP), un cercle bleu nuit 0x6a9aff de rayon FIXE 3,2 m (GOUFFRE_FOND_R) centré sur le
   *  point verrouillé (lockX / lockZ) ; 15 dégâts (GOUFFRE_FOND_DMG) si la cible est dedans (|Δy| < 2,6 m). En coop, le
   *  coéquipier est touché de même (calculé par l'hôte). Frappe 0,35 s (GOUFFRE_STRIKE), récupération 1,4 s
   *  (GOUFFRE_RECOVER, dégâts ×1,5, anneau doré), recharge 1,5 à 2,0 s. */
  private aiSalleGouffre(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const fond = enemy.nextAtk === 1;
      const windup = fond ? GOUFFRE_FOND_WINDUP : GOUFFRE_RIVES_WINDUP;
      enemy.telegraph = windup;
      if (enemy.stateTime >= windup) {
        const dmg = fond ? GOUFFRE_FOND_DMG : GOUFFRE_RIVES_DMG;
        const hw = this.naveHalf(enemy);
        const inZone = (x: number, z: number): boolean => {
          if (fond) return Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= GOUFFRE_FOND_R;
          void z;
          return Math.abs(x - enemy.pos.x) >= hw - GOUFFRE_EDGE;
        };
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inZone(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(dmg, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inZone(p.pos.x, p.pos.z)) {
          p.onDamage(dmg * this.dmgMul(), enemy.pos.clone());
        }
        if (fond) {
          const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), GOUFFRE_FOND_R);
          this.fx.steam(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.35, enemy.lockZ), 3);
        } else {
          for (const [cx, cz] of this.gouffreRives(enemy)) {
            const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
            this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), 1.8);
          }
          this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.35, enemy.pos.z), 2);
        }
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: fond ? 1.15 : 0.8 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > GOUFFRE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > GOUFFRE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie, en alternant LES RIVES (0) et LE FOND (1).
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.nextAtk = 1 - enemy.nextAtk;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  /** v1.82 — LE BALANCIER : les sept marques (x, z) de LE BALAYAGE, en éventail sur un arc de 4,6 m (BALANCIER_ARC_R) à ±60°
   *  (BALANCIER_ARC_HALF) autour de la direction gardien → point verrouillé (lockX / lockZ), une marque tous les 20°. */
  private balancierMarks(enemy: Enemy): [number, number][] {
    const dx = enemy.lockX - enemy.pos.x;
    const dz = enemy.lockZ - enemy.pos.z;
    const base = Math.atan2(dx, dz);
    const out: [number, number][] = [];
    for (let i = 0; i < 7; i++) {
      const a = base + (-BALANCIER_ARC_HALF + (i * BALANCIER_ARC_HALF * 2) / 6);
      out.push([enemy.pos.x + Math.sin(a) * BALANCIER_ARC_R, enemy.pos.z + Math.cos(a) * BALANCIER_ARC_R]);
    }
    return out;
  }

  /** LE BALANCIER (v1.82) : 31e gardien de salle, chapitre 6 LA MACHINE-MONDE (index 5), 6-04 LE CONVOYEUR CÉLESTE (niveau 53).
   *  Garde 8 à 13 m (0,55 × CFG.salle.speed). DEUX ATTAQUES ALTERNÉES, télégraphiées : LE BALAYAGE — armement 1,0 s
   *  (BALANCIER_SWEEP_WINDUP), sept cercles couleur or 0xffc05a de 1,7 m (BALANCIER_MARK_R) en éventail sur un arc de 4,6 m
   *  (balancierMarks), 14 dégâts (BALANCIER_SWEEP_DMG) si la cible est à 1,7 m ou moins de l'une des sept marques (|Δy| < 2,6 m) ;
   *  puis LE CONTRE-POIDS — armement 0,9 s (BALANCIER_POIDS_WINDUP), un cercle or 0xffc05a de rayon FIXE 3,2 m
   *  (BALANCIER_POIDS_R) centré sur le point verrouillé (lockX / lockZ), 15 dégâts (BALANCIER_POIDS_DMG) si la cible est dedans
   *  (|Δy| < 2,6 m). En coop, le coéquipier est touché de même (calculé par l'hôte). Frappe 0,35 s (BALANCIER_STRIKE),
   *  récupération 1,4 s (BALANCIER_RECOVER, dégâts ×1,5, anneau doré 1,5 → 2,5 m), recharge 1,5 à 2,0 s. */
  private aiSalleBalancier(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const poids = enemy.nextAtk === 1;
      const windup = poids ? BALANCIER_POIDS_WINDUP : BALANCIER_SWEEP_WINDUP;
      enemy.telegraph = windup;
      if (enemy.stateTime >= windup) {
        const dmg = poids ? BALANCIER_POIDS_DMG : BALANCIER_SWEEP_DMG;
        const marks = poids ? [] : this.balancierMarks(enemy);
        const inZone = (x: number, z: number): boolean => {
          if (poids) return Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= BALANCIER_POIDS_R;
          for (const [cx, cz] of marks) {
            if (Math.hypot(x - cx, z - cz) <= BALANCIER_MARK_R) return true;
          }
          return false;
        };
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inZone(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(dmg, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inZone(p.pos.x, p.pos.z)) {
          p.onDamage(dmg * this.dmgMul(), enemy.pos.clone());
        }
        if (poids) {
          const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), BALANCIER_POIDS_R);
          this.fx.steam(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.35, enemy.lockZ), 3);
        } else {
          for (const [cx, cz] of marks) {
            const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
            this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), BALANCIER_MARK_R);
          }
          this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.35, enemy.pos.z), 2);
        }
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: poids ? 1.15 : 0.8 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BALANCIER_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BALANCIER_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie, en alternant LE BALAYAGE (0) et LE CONTRE-POIDS (1).
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.nextAtk = 1 - enemy.nextAtk;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.9 });
    }
  }

  /** v1.83 — LE VANTAIL : les deux centres (x1, z1, x2, z2) des battants de LA FERMETURE à l'instant stateTime : partis à
   *  VANTAIL_START (5,0 m) de part et d'autre du point verrouillé sur la perpendiculaire à l'axe gardien → point, ils
   *  glissent vers le point et s'arrêtent à VANTAIL_END (1,4 m) à la fin de l'armement. */
  private vantailLeaves(enemy: Enemy, stateTime: number): [number, number, number, number] {
    const dx = enemy.lockX - enemy.pos.x;
    const dz = enemy.lockZ - enemy.pos.z;
    const dl = Math.hypot(dx, dz) || 1;
    const px = -dz / dl;
    const pz = dx / dl;
    const k = clamp(stateTime / VANTAIL_WINDUP, 0, 1);
    const off = VANTAIL_START + (VANTAIL_END - VANTAIL_START) * k;
    return [enemy.lockX + px * off, enemy.lockZ + pz * off, enemy.lockX - px * off, enemy.lockZ - pz * off];
  }

  /** LE VANTAIL (v1.83) : 32e gardien de salle, chapitre 7 LA PORTE DE CUIVRE (index 6), 7-08 LA FORGE DES PORTES (niveau 67).
   *  Garde 8 à 13 m (0,55 × CFG.salle.speed). UNE ATTAQUE, LA FERMETURE : armement 1,1 s (VANTAIL_WINDUP), deux disques
   *  couleur cuivre 0xffa860 de rayon 2,4 m (VANTAIL_R) centrés sur la perpendiculaire à l'axe gardien → point verrouillé
   *  (lockX / lockZ) ; ils partent à 5,0 m (VANTAIL_START) de part et d'autre du point et glissent l'un vers l'autre
   *  (vantailLeaves) pour se refermer à 1,4 m (VANTAIL_END) du point à la fin des 1,1 s ; 15 dégâts (VANTAIL_DMG) si la
   *  cible est à 2,4 m ou moins de l'un des deux centres (|Δy| < 2,6 m). En coop, le coéquipier est touché de même.
   *  Frappe 0,35 s (VANTAIL_STRIKE), récupération 1,4 s (VANTAIL_RECOVER, dégâts ×1,5, anneau doré 1,5 → 2,5 m), recharge
   *  1,5 à 2,0 s. */
  private aiSalleVantail(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = VANTAIL_WINDUP;
      if (enemy.stateTime >= VANTAIL_WINDUP) {
        const [ax, az, bx, bz] = this.vantailLeaves(enemy, VANTAIL_WINDUP);
        const inZone = (x: number, z: number): boolean => Math.hypot(x - ax, z - az) <= VANTAIL_R || Math.hypot(x - bx, z - bz) <= VANTAIL_R;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inZone(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(VANTAIL_DMG, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inZone(p.pos.x, p.pos.z)) {
          p.onDamage(VANTAIL_DMG * this.dmgMul(), enemy.pos.clone());
        }
        for (const [cx, cz] of [[ax, az], [bx, bz]] as [number, number][]) {
          const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
          this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), VANTAIL_R);
          this.fx.steam(new THREE.Vector3(cx, gy + 0.35, cz), 2);
        }
        this.fx.sparks(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.2, enemy.lockZ), new THREE.Vector3(0, 1, 0), 10, 0xffa860);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.9 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > VANTAIL_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > VANTAIL_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; LA FERMETURE dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  /** v1.84 — LE LUSTRE : le centre (x, z) du cercle-refuge de LE CERCLE D'OR à l'instant stateTime : il part du gardien
   *  (enemy.pos) et glisse en ligne droite jusqu'au point verrouillé (lockX / lockZ) en LUSTRE_WINDUP (1,2 s). */
  private lustreSafe(enemy: Enemy, stateTime: number): [number, number] {
    const k = clamp(stateTime / LUSTRE_WINDUP, 0, 1);
    return [enemy.pos.x + (enemy.lockX - enemy.pos.x) * k, enemy.pos.z + (enemy.lockZ - enemy.pos.z) * k];
  }

  /** LE LUSTRE (v1.84) : 33e gardien de salle, chapitre 5 LE PANTHÉON (index 4), 5-06 LA COURONNE (niveau 45). Garde 8 à 13 m
   *  (0,5 × CFG.salle.speed). UNE ATTAQUE, LE CERCLE D'OR : armement 1,2 s (LUSTRE_WINDUP) ; un anneau de danger rouge
   *  0xff5a4a de rayon 11,0 m (LUSTRE_DANGER) est centré sur le point verrouillé (lockX / lockZ) et un cercle-refuge vert
   *  0x8affb0 de rayon 1,7 m (LUSTRE_SAFE) part du gardien et glisse en ligne droite (lustreSafe) jusqu'au point verrouillé.
   *  À la fin : 15 dégâts (LUSTRE_DMG) non parables si la cible est dans le danger (à 11,0 m ou moins du point verrouillé) ET
   *  hors du refuge (à plus de 1,7 m du centre final), |Δy| < 2,6 m. En coop, le coéquipier est touché de même.
   *  Frappe 0,35 s (LUSTRE_STRIKE), récupération 1,4 s (LUSTRE_RECOVER, dégâts ×1,5, anneau doré 1,5 → 2,5 m), recharge
   *  1,6 à 2,1 s. */
  private aiSalleLustre(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = LUSTRE_WINDUP;
      if (enemy.stateTime >= LUSTRE_WINDUP) {
        const inZone = (x: number, z: number, y: number): boolean =>
          Math.abs(y - enemy.pos.y) < 2.6 && Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= LUSTRE_DANGER && Math.hypot(x - enemy.lockX, z - enemy.lockZ) > LUSTRE_SAFE;
        if (this.player.isAlive() && inZone(this.player.pos.x, this.player.pos.z, this.player.pos.y)) {
          this.damagePlayer(LUSTRE_DMG, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && inZone(p.pos.x, p.pos.z, p.pos.y)) {
          p.onDamage(LUSTRE_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gl = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gl + 0.15, enemy.lockZ), LUSTRE_DANGER);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gl + 0.17, enemy.lockZ), LUSTRE_SAFE);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gl + 0.35, enemy.lockZ), 2);
        this.fx.sparks(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.2, enemy.lockZ), new THREE.Vector3(0, 1, 0), 10, 0xffd870);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.95 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > LUSTRE_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > LUSTRE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.1);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; LE CERCLE D'OR dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.5, dt);
    enemy.bobY = 0.25 + Math.sin(enemy.anim * 2.0) * 0.1;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.05 });
    }
  }

  /** Les quatre centres de la croix du COURT-CIRCUIT (v1.85, LE NOYAU) : 3,6 m (NOYAU_CROSS_DIST) du point verrouillé sur
   *  l'axe gardien → point verrouillé (devant et derrière) et sur sa perpendiculaire (gauche et droite). */
  private noyauCross(enemy: Enemy): [number, number][] {
    const dx = enemy.lockX - enemy.pos.x;
    const dz = enemy.lockZ - enemy.pos.z;
    const dl = Math.hypot(dx, dz) || 1;
    const ux = dx / dl;
    const uz = dz / dl;
    return [
      [enemy.lockX + ux * NOYAU_CROSS_DIST, enemy.lockZ + uz * NOYAU_CROSS_DIST],
      [enemy.lockX - ux * NOYAU_CROSS_DIST, enemy.lockZ - uz * NOYAU_CROSS_DIST],
      [enemy.lockX - uz * NOYAU_CROSS_DIST, enemy.lockZ + ux * NOYAU_CROSS_DIST],
      [enemy.lockX + uz * NOYAU_CROSS_DIST, enemy.lockZ - ux * NOYAU_CROSS_DIST],
    ];
  }

  /** LE NOYAU (v1.85, 34e gardien, 6-10 LE CŒUR DE LA MACHINE) : coque fermée — invulnérable hors récupération (voir takeDamage).
   *  Deux attaques alternées (nextAtk = 1 - nextAtk au début de chaque armement, la première est LE COURT-CIRCUIT) :
   *  - LE COURT-CIRCUIT (nextAtk 1) : 1,0 s (NOYAU_CROSS_WINDUP), quatre cercles orange 0xff7a3a de 1,8 m (NOYAU_CROSS_R) en
   *    croix autour du point verrouillé, centres à 3,6 m (NOYAU_CROSS_DIST) ; 14 dégâts (NOYAU_CROSS_DMG).
   *  - LES DEUX PÔLES (nextAtk 0) : 1,1 s (NOYAU_POLES_WINDUP), un cercle cyan 0x7ae0ff de 2,8 m (NOYAU_POLES_R) au point
   *    verrouillé et un autre centré sur le gardien ; 15 dégâts (NOYAU_POLES_DMG).
   *  Frappe 0,35 s (NOYAU_STRIKE), récupération 1,6 s (NOYAU_RECOVER, seule fenêtre où il prend des dégâts, sans multiplicateur ;
   *  anneau doré 1,5 → 2,5 m), recharge 1,5 à 2,0 s, garde 8 à 13 m à 0,5 × CFG.salle.speed. En coop, l'hôte calcule pour tous. */
  private aiSalleNoyau(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      const cross = enemy.nextAtk === 1;
      enemy.telegraph = cross ? NOYAU_CROSS_WINDUP : NOYAU_POLES_WINDUP;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= enemy.telegraph) {
        const marks = cross ? this.noyauCross(enemy) : [];
        const inZone = (x: number, z: number, y: number): boolean => {
          if (Math.abs(y - enemy.pos.y) >= 2.6) return false;
          if (cross) return marks.some(([cx, cz]) => Math.hypot(x - cx, z - cz) <= NOYAU_CROSS_R);
          return Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= NOYAU_POLES_R || Math.hypot(x - enemy.pos.x, z - enemy.pos.z) <= NOYAU_POLES_R;
        };
        const dmg = cross ? NOYAU_CROSS_DMG : NOYAU_POLES_DMG;
        let hit = false;
        if (this.player.isAlive() && inZone(this.player.pos.x, this.player.pos.z, this.player.pos.y)) {
          this.damagePlayer(dmg, enemy);
          this.player.addShake(0.32);
          hit = true;
        }
        const p = this.partner;
        if (p && p.alive() && inZone(p.pos.x, p.pos.z, p.pos.y)) {
          p.onDamage(dmg * this.dmgMul(), enemy.pos.clone());
          hit = true;
        }
        if (cross) {
          for (const [cx, cz] of marks) {
            const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
            this.fx.ring(new THREE.Vector3(cx, gy + 0.14, cz), NOYAU_CROSS_R);
            this.fx.sparks(new THREE.Vector3(cx, gy + 0.15, cz), new THREE.Vector3(0, 1, 0), 6, 0xff7a3a);
          }
          this.audio.play('slam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: hit ? 0.9 : 1.25 });
        } else {
          const gl = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gl + 0.15, enemy.lockZ), NOYAU_POLES_R);
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.15, enemy.pos.z), NOYAU_POLES_R);
          this.fx.sparks(new THREE.Vector3(enemy.lockX, gl + 0.2, enemy.lockZ), new THREE.Vector3(0, 1, 0), 8, 0x7ae0ff);
          this.fx.sparks(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.2, enemy.pos.z), new THREE.Vector3(0, 1, 0), 8, 0x7ae0ff);
          this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: hit ? 0.95 : 1.3 });
        }
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > NOYAU_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,6 s : la coque s'ouvre, c'est la seule fenêtre où il prend des dégâts (sans multiplicateur) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = -0.06 + Math.sin(enemy.anim * 8) * 0.03;
      if (enemy.stateTime > NOYAU_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux, coque fermée ; attaque dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.5, dt);
    enemy.bobY = 0.22 + Math.sin(enemy.anim * 2.2) * 0.1;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.nextAtk = 1 - enemy.nextAtk;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: enemy.nextAtk === 1 ? 1.1 : 0.9 });
    }
  }

  private aiSalle(enemy: Enemy, dt: number, dist: number): void {
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      // v1.34 — l'ŒIL DE LA FAILLE est un décor devenu gardien : ni gravité ni collision de sol (pos.y reste 0).
      if (enemy.variant !== 'faille') this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.variant === 'briseur') this.aiSalleBriseur(enemy, dt, dist);
    else if (enemy.variant === 'oeil') this.aiSalleOeil(enemy, dt, dist);
    else if (enemy.variant === 'forge') this.aiSalleForge(enemy, dt, dist);
    else if (enemy.variant === 'lien') this.aiSalleLien(enemy, dt, dist);
    else if (enemy.variant === 'verrou') this.aiSalleVerrou(enemy, dt, dist);
    else if (enemy.variant === 'veilleur') this.aiSalleVeilleur(enemy, dt, dist);
    else if (enemy.variant === 'faille') this.aiSalleFaille(enemy, dt, dist);
    else if (enemy.variant === 'pilon') this.aiSallePilon(enemy, dt, dist);
    else if (enemy.variant === 'couronne') this.aiSalleCouronne(enemy, dt, dist);
    else if (enemy.variant === 'regulateur') this.aiSalleRegulateur(enemy, dt, dist);
    else if (enemy.variant === 'contrepoids') this.aiSalleContrepoids(enemy, dt, dist);
    else if (enemy.variant === 'soupirail') this.aiSalleSoupirail(enemy, dt, dist);
    else if (enemy.variant === 'fondeur') this.aiSalleFondeur(enemy, dt, dist);
    else if (enemy.variant === 'sonneur') this.aiSalleSonneur(enemy, dt, dist);
    else if (enemy.variant === 'tambour') this.aiSalleTambour(enemy, dt, dist);
    else if (enemy.variant === 'noyeur') this.aiSalleNoyeur(enemy, dt, dist);
    else if (enemy.variant === 'fourcheur') this.aiSalleFourcheur(enemy, dt, dist);
    else if (enemy.variant === 'carrousel') this.aiSalleCarrousel(enemy, dt, dist);
    else if (enemy.variant === 'equerre') this.aiSalleEquerre(enemy, dt, dist);
    else if (enemy.variant === 'moulin') this.aiSalleMoulin(enemy, dt, dist);
    else if (enemy.variant === 'battant') this.aiSalleBattant(enemy, dt, dist);
    else if (enemy.variant === 'treuil') this.aiSalleTreuil(enemy, dt, dist);
            else if (enemy.variant === 'lingot') this.aiSalleLingot(enemy, dt, dist);
    else if (enemy.variant === 'ressort') this.aiSalleRessort(enemy, dt, dist);
    else if (enemy.variant === 'reliquaire') this.aiSalleReliquaire(enemy, dt, dist);
    else if (enemy.variant === 'piston') this.aiSallePiston(enemy, dt, dist);
    else if (enemy.variant === 'pene') this.aiSallePene(enemy, dt, dist);
    else if (enemy.variant === 'massicot') this.aiSalleMassicot(enemy, dt, dist);
    else if (enemy.variant === 'gouffre') this.aiSalleGouffre(enemy, dt, dist);
    else if (enemy.variant === 'balancier') this.aiSalleBalancier(enemy, dt, dist);
    else if (enemy.variant === 'vantail') this.aiSalleVantail(enemy, dt, dist);
    else if (enemy.variant === 'lustre') this.aiSalleLustre(enemy, dt, dist);
    else if (enemy.variant === 'noyau') this.aiSalleNoyau(enemy, dt, dist);
    else this.aiSalleBrasier(enemy, dt, dist);
  }

  // ŒIL DE LA FAILLE (chapitre 4, v1.34, zone) : l'ŒIL DE LA FAILLE du décor de 4-08 devient le gardien.
  // Stationnaire au fond de la salle, invulnérable tant que ses paupières sont fermées (tous les tirs
  // ricochent). REGARD : télégraphe 1,5 s, le regard balaie le sol de gauche à droite dans une bande de
  // 2,6 m verrouillée à la hauteur du joueur (quatre cercles cyan au sol), puis frappe : 14 dégâts dans
  // la bande. Casser la LENTILLE DE FAILLE (objet de la salle, level.ts) l'aveugle 6 s : paupières closes,
  // prunelle éteinte, tous les dégâts passent ; à la fin de l'aveuglement la lentille se reforme.
  private aiSalleFaille(enemy: Enemy, dt: number, dist: number): void {
    void dist;
    const tele = 1.5;
    if (enemy.failleBlind > 0) {
      enemy.failleBlind = Math.max(0, enemy.failleBlind - dt);
      enemy.failleOpen = Math.max(0, enemy.failleOpen - dt * 4);
      enemy.state = 'recover';
      enemy.stateTime = 0;
      if (enemy.failleBlind === 0) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = 1.2;
        this.failleRestorePending = true;
      }
      return;
    }
    if (enemy.state === 'windup') {
      enemy.failleOpen = Math.min(1, enemy.failleOpen + dt * 5);
      if (enemy.stateTime >= tele) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const laneZ = enemy.lockZ;
        const cx = enemy.pos.x;
        const half = 10.5;
        const inLane = (x: number, z: number): boolean => Math.abs(z - laneZ) < 1.35 && Math.abs(x - cx) < half;
        if (this.player.isAlive() && inLane(this.player.pos.x, this.player.pos.z)) this.damagePlayer(14, enemy);
        const p = this.partner;
        if (p && p.alive() && inLane(p.pos.x, p.pos.z)) {
          p.onDamage(14 * this.dmgMul(), new THREE.Vector3(cx, 0.4, laneZ));
        }
        for (let k = -3; k <= 3; k++) this.fx.ring(new THREE.Vector3(cx + k * 3.0, 0.2, laneZ), 2.2);
        this.player.addShake(0.35);
        this.audio.play('railFire', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.1 });
        this.audio.play('slam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.85 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.4) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      enemy.failleOpen = Math.max(0, enemy.failleOpen - dt * 4);
      if (enemy.stateTime > 1.0) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.4, 1.9);
      }
      return;
    }
    // 'chase' : paupières fermées, invulnérable, le regard se prépare.
    enemy.failleOpen = Math.max(0, enemy.failleOpen - dt * 3);
    if (enemy.attackCd <= 0) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      enemy.nextAtk = 0;
      enemy.lockX = enemy.pos.x;
      enemy.lockZ = clamp(this.player.pos.z, enemy.pos.z + 1.8, enemy.pos.z + 13.0);
      this.audio.play('charge', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.55 });
    }
  }

  /** v1.34 — ŒIL DE LA FAILLE : œil du décor (anneaux, prunelle, paupières) et anneaux de télégraphe au sol. */
  private ensureFailleRig(): void {
    if (this.failleRig) return;
    const group = new THREE.Group();
    const obsMat = new THREE.MeshBasicMaterial({ color: 0x5a4a8c });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xb46cff });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x45f0d0 });
    const lidMat = new THREE.MeshBasicMaterial({ color: 0x241c40 });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.26, 6, 20), obsMat);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.1, 6, 18), ringMat);
    ringB.position.z = 0.16;
    const pupil = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.05, 8), pupilMat);
    pupil.rotation.x = Math.PI / 2;
    pupil.position.z = 0.3;
    // Paupières : deux demi-coques d'obsidienne (rayon 1,62, sous l'anneau extérieur de 1,81) qui se referment
    // en boule sombre dans l'anneau : fermées = invulnérable, ouvertes = prunelle et liseré violet visibles.
    const lidTop = new THREE.Mesh(new THREE.SphereGeometry(1.62, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), lidMat);
    const lidBot = new THREE.Mesh(new THREE.SphereGeometry(1.62, 14, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lidMat);
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(2.1, 12, 8),
      new THREE.MeshBasicMaterial({ color: 0x45f0d0, transparent: true, opacity: 0.06, depthWrite: false }),
    );
    group.add(glow, ringA, ringB, pupil, lidTop, lidBot);
    group.visible = false;
    this.scene.add(group);
    this.failleRig = {
      group,
      ringA,
      ringB,
      pupil,
      lidTop,
      lidBot,
      glow,
      pupilMat,
      ringMat,
      lidMat,
      glowMat: glow.material as THREE.MeshBasicMaterial,
    };
  }

  private makeFailleRing(i: number): THREE.Mesh {
    if (!this.failleRingGeo) this.failleRingGeo = new THREE.RingGeometry(0.82, 1, 36);
    const mat = new THREE.MeshBasicMaterial({ color: 0x45f0d0, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
    const mesh = new THREE.Mesh(this.failleRingGeo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.frustumCulled = false;
    mesh.renderOrder = 2;
    this.scene.add(mesh);
    this.failleRings[i] = mesh;
    return mesh;
  }

  private updateFaille(dt: number): void {
    void dt;
    const low = (this.fx as unknown as { quality?: string }).quality === 'low';
    const e = this.list.find((k) => k.alive && k.type === 'salle' && k.variant === 'faille') ?? null;
    if (!e) {
      if (this.failleRig) this.failleRig.group.visible = false;
      for (const m of this.failleRings) m.visible = false;
      return;
    }
    this.ensureFailleRig();
    const rig = this.failleRig!;
    const open = clamp(e.failleOpen, 0, 1);
    const blind = e.failleBlind > 0;
    rig.group.visible = true;
    rig.group.position.set(e.pos.x, e.pos.y + 3.6, e.pos.z);
    rig.group.rotation.z = Math.sin(e.anim * 0.9) * 0.06;
    const t = performance.now() / 1000;
    rig.ringA.rotation.z = t * 0.35;
    rig.ringB.rotation.z = -t * 0.55;
    rig.lidTop.rotation.x = -open * 1.05;
    rig.lidBot.rotation.x = open * 0.92;
    rig.pupilMat.color.setHex(blind ? 0x10161a : e.hitFlash > 0 ? 0xffffff : 0x45f0d0);
    rig.ringMat.color.setHex(blind ? 0x2a2440 : e.state === 'windup' ? 0xffffff : 0xb46cff);
    rig.lidMat.color.setHex(blind ? 0x120f1e : e.hitFlash > 0 ? 0x8a80b0 : 0x241c40);
    rig.glowMat.color.setHex(blind ? 0x101820 : e.state === 'windup' ? 0xffffff : 0x45f0d0);
    rig.glowMat.opacity = blind ? 0.0 : 0.05 + open * 0.05;
    rig.glow.scale.setScalar(blind ? 0.7 : 1);
    rig.pupil.position.x = e.state === 'windup' ? (clamp(e.stateTime / 1.5, 0, 1) - 0.5) * 1.3 : 0;
    let n = 0;
    if (!this.netGuest && !low && e.state === 'windup' && !blind) {
      const sweep = e.pos.x - 9.6 + clamp(e.stateTime / 1.5, 0, 1) * 19.2;
      const lane: [number, number][] = [
        [-7.2, 1.65],
        [-2.4, 1.65],
        [2.4, 1.65],
        [7.2, 1.65],
        [0, 0],
      ];
      for (const [ox, r] of lane) {
        let mesh = this.failleRings[n];
        if (!mesh) mesh = this.makeFailleRing(n);
        const isSweep = r === 0;
        (mesh.material as THREE.MeshBasicMaterial).color.setHex(isSweep ? 0xffffff : 0x45f0d0);
        mesh.position.set(isSweep ? sweep : e.pos.x + ox, isSweep ? 0.12 : 0.09, e.lockZ);
        const rr = isSweep ? 1.3 : r;
        mesh.scale.set(rr, rr, 1);
        mesh.visible = true;
        n++;
      }
    }
    for (let i = n; i < this.failleRings.length; i++) this.failleRings[i]!.visible = false;
  }

  // VERROU (chapitre 2, mêlée simple et lisible) : FRAPPE (télégraphe 0,8 s, 12 dégâts dans 3,4 m) et
  // CHARGE (télégraphe 0,6 s, 9 m à 12 m/s, 12 dégâts au contact).
  private aiSalleVerrou(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.6);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.8 : 0.6;
      if (enemy.nextAtk === 1) {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z),
          new THREE.Vector3(enemy.pos.x + Math.sin(enemy.yaw) * 9, enemy.pos.y + 1.0, enemy.pos.z + Math.cos(enemy.yaw) * 9),
          0xffa040,
          0.1,
          0.12,
        );
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.patternT = 0;
        enemy.dashCombo = 0;
        if (enemy.nextAtk === 0) {
          if (dist < 3.4) this.damagePlayer(12, enemy);
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.2, enemy.pos.z), 3.5);
          this.player.addShake(0.25);
          this.audio.play('slam', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 0.9 });
        } else {
          this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.05 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.nextAtk === 1 && enemy.patternT < 9 && enemy.dashCombo === 0) {
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        const step = 12 * dt;
        enemy.patternT += step;
        const beforeX = enemy.pos.x;
        const beforeZ = enemy.pos.z;
        this.moveGround(enemy, fx, fz, 12, dt);
        if (Math.hypot(enemy.pos.x - beforeX, enemy.pos.z - beforeZ) < step * 0.4) enemy.patternT = 99;
        if (dist < 2.2) {
          enemy.dashCombo = 1;
          this.damagePlayer(12, enemy);
        }
        return;
      }
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = enemy.nextAtk === 0 ? rand(1.4, 1.9) : rand(1.9, 2.5);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const nx = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const nz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, nx + sep.x, nz + sep.z, CFG.salle.speed, dt);
    if (enemy.attackCd <= 0) {
      if (dist < 3.6) {
        enemy.nextAtk = 0;
        enemy.state = 'windup';
        enemy.stateTime = 0;
        this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.65 });
      } else if (dist < 12) {
        enemy.nextAtk = 1;
        enemy.state = 'windup';
        enemy.stateTime = 0;
        this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.55 });
      }
    }
  }

  // VEILLEUR (chapitre 3, tir) : TRIO de trois orbes parables (télégraphe 0,7 s, 7 dégâts chacune) et
  // REGARD perçant (télégraphe 0,85 s, orbe rapide 18 m/s, 12 dégâts, parable).
  private aiSalleVeilleur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 4);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 1) {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.6, enemy.pos.z),
          this.player.pos.clone().setY(this.player.pos.y + 1.0),
          0xd08aff,
          0.1,
          0.07,
        );
      }
      const windup = enemy.nextAtk === 0 ? 0.7 : 0.85;
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.6, enemy.pos.z);
        if (enemy.nextAtk === 0) {
          const base = Math.atan2(this.player.pos.x - origin.x, this.player.pos.z - origin.z);
          for (let i = -1; i <= 1; i++) {
            const a = base + i * 0.2;
            const dir = new THREE.Vector3(Math.sin(a), 0.04 - Math.abs(i) * 0.02, Math.cos(a)).normalize();
            this.spawnProjectile(origin.clone(), dir, 7, 13, true, 'orb', 0, 0xd08aff, 1.1);
          }
          this.audio.play('shotgun', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.9 });
        } else {
          const dir = new THREE.Vector3(
            this.player.pos.x - origin.x,
            this.player.pos.y + 1.0 - origin.y,
            this.player.pos.z - origin.z,
          ).normalize();
          this.spawnProjectile(origin.clone(), dir, 12, 18, true, 'orb', 0, 0xb46cff, 1.25);
          this.audio.play('railFire', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.45 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.5) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.55;
      dz = ux * enemy.orbitDir * 0.55;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.8, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.5) * 0.08;
    if (enemy.attackCd <= 0 && dist < 20 && this.canSee(enemy)) {
      enemy.nextAtk = Math.random() < 0.6 ? 0 : 1;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.75 });
    }
  }

  // BRASIER (chapitre 1, v1.30, zone) : FLAMBÉE en ligne droite (télégraphe 0,8 s, trait de 12 m sur
  // 2,2 m de large, 12 dégâts) et BRAISES : trois cercles verrouillés (télégraphe 0,9 s), orbes de
  // feu parables tombées du plafond (10 dégâts chacune, 16 m/s). La braise monte du sol.
  private aiSalleBrasier(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.6);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.8 : 0.9;
      if (enemy.nextAtk === 0) {
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.8, enemy.pos.z),
          new THREE.Vector3(enemy.pos.x + fx * 12, enemy.pos.y + 0.8, enemy.pos.z + fz * 12),
          0xff7a3a,
          0.24,
          0.11,
        );
      } else if (enemy.volley.length === 0) {
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2 + rand(-0.4, 0.4);
          const r = i === 0 ? 0 : rand(2.4, 3.8);
          enemy.volley.push(this.player.pos.x + Math.sin(a) * r, this.player.pos.z + Math.cos(a) * r);
        }
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        if (enemy.nextAtk === 0) {
          const dx = this.player.pos.x - enemy.pos.x;
          const dz = this.player.pos.z - enemy.pos.z;
          const along = dx * fx + dz * fz;
          const side = Math.abs(dx * fz - dz * fx);
          if (along > -0.6 && along < 12.6 && side < 2.2) this.damagePlayer(12, enemy);
          for (let k = 1; k <= 4; k++) {
            this.fx.ring(new THREE.Vector3(enemy.pos.x + fx * k * 3, enemy.pos.y + 0.2, enemy.pos.z + fz * k * 3), 2.2);
          }
          this.audio.play('slam', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: 0.95 });
          this.player.addShake(0.3);
        } else {
          const gy = this.player.pos.y;
          for (let i = 0; i < 3; i++) {
            const tx = enemy.volley[i * 2] ?? this.player.pos.x;
            const tz = enemy.volley[i * 2 + 1] ?? this.player.pos.z;
            this.spawnProjectile(new THREE.Vector3(tx, gy + 15, tz), new THREE.Vector3(0, -1, 0), 10, 16, true, 'orb', i * 0.14, 0xffb050, 1.0);
          }
          this.audio.play('shotgun', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.65 });
        }
        enemy.volley.length = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = enemy.nextAtk === 0 ? rand(1.3, 1.8) : rand(1.6, 2.2);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const nx = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const nz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, nx + sep.x, nz + sep.z, CFG.salle.speed * 0.9, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 3.4)) * 0.06;
    if (enemy.attackCd <= 0 && dist < 16) {
      if (dist < 4) {
        enemy.nextAtk = 0;
        enemy.state = 'windup';
        enemy.stateTime = 0;
        enemy.volley.length = 0;
        this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.6 });
      } else if (this.canSee(enemy)) {
        enemy.nextAtk = Math.random() < 0.45 ? 0 : 1;
        enemy.state = 'windup';
        enemy.stateTime = 0;
        enemy.volley.length = 0;
        this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.6 });
      }
    }
  }

  // BRISEUR (chapitre 4, mêlée) : FENDRE (télégraphe 0,7 s, 14 dégâts dans 3,2 m) et RUÉE (0,55 s,
  // charge de 11 m à 14 m/s, 16 dégâts au contact).
  private aiSalleBriseur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 3.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.7 : 0.55;
      if (enemy.nextAtk === 1) {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z),
          new THREE.Vector3(enemy.pos.x + Math.sin(enemy.yaw) * 11, enemy.pos.y + 1.0, enemy.pos.z + Math.cos(enemy.yaw) * 11),
          0xff5a3a,
          0.1,
          0.12,
        );
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.patternT = 0;
        enemy.dashCombo = 0;
        if (enemy.nextAtk === 0) {
          if (dist < 3.2) this.damagePlayer(14, enemy);
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.2, enemy.pos.z), 3.4);
          this.player.addShake(0.28);
          this.audio.play('slam', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: 0.85 });
        } else {
          this.audio.play('slam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.1 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.nextAtk === 1 && enemy.patternT < 11 && enemy.dashCombo === 0) {
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        const step = 14 * dt;
        enemy.patternT += step;
        const beforeX = enemy.pos.x;
        const beforeZ = enemy.pos.z;
        this.moveGround(enemy, fx, fz, 14, dt);
        if (Math.hypot(enemy.pos.x - beforeX, enemy.pos.z - beforeZ) < step * 0.4) enemy.patternT = 99;
        if (dist < 2.2) {
          enemy.dashCombo = 1;
          this.damagePlayer(16, enemy);
        }
        if (Math.floor(enemy.stateTime * 12) !== Math.floor((enemy.stateTime - dt) * 12)) {
          this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.3, enemy.pos.z), 2);
        }
        return;
      }
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = enemy.nextAtk === 0 ? rand(1.3, 1.8) : rand(1.8, 2.4);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.65) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const nx = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const nz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    this.moveGround(enemy, nx + sep.x, nz + sep.z, CFG.salle.speed, dt);
    if (enemy.attackCd <= 0) {
      if (dist < 3.4) {
        enemy.nextAtk = 0;
        enemy.state = 'windup';
        enemy.stateTime = 0;
        this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.6 });
      } else if (dist < 14) {
        enemy.nextAtk = 1;
        enemy.state = 'windup';
        enemy.stateTime = 0;
        this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.5 });
      }
    }
  }

  // ŒIL (chapitre 5, tir) : SALVE de 5 orbes parables (télégraphe 0,6 s, 8 dégâts chacune) et VISÉE
  // perçante (télégraphe 0,9 s, orbe rapide 20 m/s, 14 dégâts, parryable).
  private aiSalleOeil(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 4);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 1) {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.6, enemy.pos.z),
          this.player.pos.clone().setY(this.player.pos.y + 1.0),
          0xff4a6a,
          0.1,
          0.07,
        );
      }
      const windup = enemy.nextAtk === 0 ? 0.6 : 0.9;
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.6, enemy.pos.z);
        if (enemy.nextAtk === 0) {
          const base = Math.atan2(this.player.pos.x - origin.x, this.player.pos.z - origin.z);
          for (let i = -2; i <= 2; i++) {
            const a = base + i * 0.15;
            const dir = new THREE.Vector3(Math.sin(a), 0.05 - Math.abs(i) * 0.02, Math.cos(a)).normalize();
            this.spawnProjectile(origin.clone(), dir, 8, 13, true, 'orb', 0, 0xffb050, 1.15);
          }
          this.audio.play('shotgun', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.85 });
        } else {
          const dir = new THREE.Vector3(
            this.player.pos.x - origin.x,
            this.player.pos.y + 1.0 - origin.y,
            this.player.pos.z - origin.z,
          ).normalize();
          this.spawnProjectile(origin.clone(), dir, 14, 20, true, 'orb', 0, 0xff4a6a, 1.3);
          this.audio.play('railFire', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.5 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.5) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.6;
      dz = ux * enemy.orbitDir * 0.6;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.85, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.08;
    if (enemy.attackCd <= 0 && dist < 22 && this.canSee(enemy)) {
      enemy.nextAtk = Math.random() < 0.5 ? 0 : 1;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  // FORGE (chapitre 6, zone) : PLUIE de 4 orbes de feu tombant du plafond sur 4 cercles verrouillés
  // (télégraphe 0,7 s, 10 dégâts chacune, parables) et ANNEAU au sol de 9,5 m (télégraphe 0,8 s,
  // 12 dégâts, sauter ou dash pour le franchir).
  private aiSalleForge(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.5);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.7 : 0.8;
      if (enemy.nextAtk === 0 && enemy.volley.length === 0) {
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2 + rand(-0.3, 0.3);
          const r = i === 0 ? 0 : rand(2.2, 3.6);
          enemy.volley.push(this.player.pos.x + Math.sin(a) * r, this.player.pos.z + Math.cos(a) * r);
        }
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const gy = this.player.pos.y;
        if (enemy.nextAtk === 0) {
          for (let i = 0; i < 4; i++) {
            const tx = enemy.volley[i * 2] ?? this.player.pos.x;
            const tz = enemy.volley[i * 2 + 1] ?? this.player.pos.z;
            this.spawnProjectile(new THREE.Vector3(tx, gy + 15, tz), new THREE.Vector3(0, -1, 0), 10, 16, true, 'orb', i * 0.12, 0xff9a4a, 1.0);
          }
          this.audio.play('shotgun', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.7 });
        } else {
          const wg = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
          this.spawnWave(enemy.pos.x, wg, enemy.pos.z, 9.5, 9, 12, 0xff8a3a);
          this.audio.play('slam', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: 0.75 });
          this.player.addShake(0.3);
        }
        enemy.volley.length = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.1);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 11) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.35;
      dz = ux * enemy.orbitDir * 0.35;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.75, dt);
    enemy.bobY = 0.25 + Math.sin(enemy.anim * 2.2) * 0.1;
    if (enemy.attackCd <= 0 && dist < 18) {
      enemy.nextAtk = dist < 6 ? 1 : Math.random() < 0.6 ? 0 : 1;
      enemy.volley.length = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.6 });
    }
  }

  // PILON (v1.42, chapitre 7, niveau 62, zone) : PLUIE DE CUIVRE — cinq orbes parables tombent
  // autour du joueur (télégraphe 0,75 s, 11 dégâts chacune) ; COUP DE PILON — anneau au sol de 8,5 m
  // (télégraphe 0,85 s, 12 dégâts) quand le joueur est proche. Recharge 1,7 à 2,3 s.
  private aiSallePilon(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.5);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.75 : 0.85;
      if (enemy.nextAtk === 0 && enemy.volley.length === 0) {
        // Croix de cinq points : le joueur au centre, puis quatre points à 2,4 m autour de lui.
        enemy.volley.push(this.player.pos.x, this.player.pos.z);
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2 + 0.4;
          enemy.volley.push(this.player.pos.x + Math.sin(a) * 2.4, this.player.pos.z + Math.cos(a) * 2.4);
        }
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const gy = this.player.pos.y;
        if (enemy.nextAtk === 0) {
          for (let i = 0; i < 5; i++) {
            const tx = enemy.volley[i * 2] ?? this.player.pos.x;
            const tz = enemy.volley[i * 2 + 1] ?? this.player.pos.z;
            this.spawnProjectile(new THREE.Vector3(tx, gy + 15, tz), new THREE.Vector3(0, -1, 0), 10, 11, true, 'orb', i * 0.1, 0xffb050, 1.0);
          }
          this.audio.play('shotgun', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.75 });
        } else {
          const wg = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
          this.spawnWave(enemy.pos.x, wg, enemy.pos.z, 8.5, 9, 12, 0xffb050);
          this.audio.play('slam', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: 0.7 });
          this.player.addShake(0.3);
        }
        enemy.volley.length = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.7, 2.3);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 11) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.35;
      dz = ux * enemy.orbitDir * 0.35;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.7, dt);
    enemy.bobY = 0.25 + Math.sin(enemy.anim * 2.2) * 0.1;
    if (enemy.attackCd <= 0 && dist < 18) {
      enemy.nextAtk = dist < 6.5 ? 1 : Math.random() < 0.65 ? 0 : 1;
      enemy.volley.length = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.55 });
    }
  }

  // COURONNE (chapitre 5, 5-05, v1.43, zone) : RUÉE DORÉE en ligne droite (télégraphe 0,6 s, trait dans
  // l'axe verrouillé, 14 m/s sur 12 m au plus, 14 dégâts au contact, poussée 8 m/s, s'arrête au mur) et
  // PLUIE D'OR : trois cercles verrouillés autour du joueur (0,8 s), orbes parables (10 dégâts chacune).
  private aiSalleCouronne(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.8);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.6 : 0.8;
      if (enemy.nextAtk === 0) {
        if (enemy.volley.length === 0) {
          enemy.volley.push(this.player.pos.x, this.player.pos.z);
        }
        // Trait d'alerte dans l'axe verrouillé.
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z),
          new THREE.Vector3(enemy.pos.x + Math.sin(enemy.yaw) * 12, enemy.pos.y + 1.0, enemy.pos.z + Math.cos(enemy.yaw) * 12),
          0xffd040,
          0.1,
          0.14,
        );
      } else {
        if (enemy.volley.length === 0) {
          enemy.volley.push(this.player.pos.x, this.player.pos.z);
          for (let i = 0; i < 2; i++) {
            const a = (i / 2) * Math.PI * 2 + 0.7;
            enemy.volley.push(this.player.pos.x + Math.sin(a) * 2.6, this.player.pos.z + Math.cos(a) * 2.6);
          }
        }
        for (let i = 0; i < 3; i++) {
          const tx = enemy.volley[i * 2] ?? this.player.pos.x;
          const tz = enemy.volley[i * 2 + 1] ?? this.player.pos.z;
          this.fx.ring(new THREE.Vector3(tx, enemy.pos.y + 0.1, tz), 1.2 + (enemy.stateTime / windup) * 1.0);
        }
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        enemy.patternT = 0;
        if (enemy.nextAtk === 0) {
          this.audio.play('charge', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.3 });
        } else {
          const gy = this.player.pos.y;
          for (let i = 0; i < 3; i++) {
            const tx = enemy.volley[i * 2] ?? this.player.pos.x;
            const tz = enemy.volley[i * 2 + 1] ?? this.player.pos.z;
            this.spawnProjectile(new THREE.Vector3(tx, gy + 15, tz), new THREE.Vector3(0, -1, 0), 10, 11, true, 'orb', i * 0.12, 0xffd870, 1.05);
          }
          enemy.volley.length = 0;
          this.audio.play('shotgun', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.8 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.nextAtk === 0 && enemy.patternT < 12 && enemy.dashCombo === 0) {
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        const step = 14 * dt;
        enemy.patternT += step;
        const beforeX = enemy.pos.x;
        const beforeZ = enemy.pos.z;
        this.moveGround(enemy, fx, fz, 14, dt);
        if (Math.hypot(enemy.pos.x - beforeX, enemy.pos.z - beforeZ) < step * 0.4) enemy.patternT = 99;
        if (dist < 2.2) {
          enemy.dashCombo = 1;
          this.damagePlayer(14, enemy);
          const len = Math.max(dist, 0.001);
          this.player.vel.x += ((this.player.pos.x - enemy.pos.x) / len) * 8;
          this.player.vel.z += ((this.player.pos.z - enemy.pos.z) / len) * 8;
        }
        if (Math.floor(enemy.stateTime * 12) !== Math.floor((enemy.stateTime - dt) * 12)) {
          this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.4, enemy.pos.z), 2);
        }
        return;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.volley.length = 0;
        enemy.attackCd = enemy.nextAtk === 0 ? rand(1.6, 2.2) : rand(1.5, 2.0);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 11) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.35;
      dz = ux * enemy.orbitDir * 0.35;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.75, dt);
    enemy.bobY = 0.22 + Math.sin(enemy.anim * 2.2) * 0.1;
    if (enemy.attackCd <= 0 && dist < 16) {
      enemy.nextAtk = dist < 8 ? (Math.random() < 0.6 ? 0 : 1) : Math.random() < 0.4 ? 0 : 1;
      enemy.volley.length = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.6 });
    }
  }

  // RÉGULATEUR (chapitre 6, 6-03, v1.44, tir et mêlée) : BALAYAGE — éventail de cinq orbes parables
  // (télégraphe 0,7 s, 8 dégâts chacune, 17 m/s) et PRESSE — charge en ligne droite (télégraphe 0,6 s,
  // 13 m/s sur 10 m au plus, 13 dégâts, poussée 6 m/s, s'arrête au mur). Recharge 1,6 à 2,2 s.
  private aiSalleRegulateur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.8);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.7 : 0.6;
      if (enemy.nextAtk === 0) {
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.1, enemy.pos.z), 1.2 + (enemy.stateTime / windup) * 1.2);
      } else {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z),
          new THREE.Vector3(enemy.pos.x + Math.sin(enemy.yaw) * 10, enemy.pos.y + 1.0, enemy.pos.z + Math.cos(enemy.yaw) * 10),
          0x5af0e0,
          0.1,
          0.14,
        );
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        enemy.patternT = 0;
        if (enemy.nextAtk === 0) {
          const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.5, enemy.pos.z);
          const base = Math.atan2(this.player.pos.x - origin.x, this.player.pos.z - origin.z);
          for (let i = -2; i <= 2; i++) {
            const a = base + i * 0.16;
            this.spawnProjectile(
              origin.clone(),
              new THREE.Vector3(Math.sin(a), 0.02, Math.cos(a)).normalize(),
              8,
              17,
              true,
              'orb',
              0,
              0x5af0e0,
              1.05,
            );
          }
          this.audio.play('shotgun', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.0 });
        } else {
          this.audio.play('charge', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.9 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.nextAtk === 1 && enemy.patternT < 10 && enemy.dashCombo === 0) {
        const fx = Math.sin(enemy.yaw);
        const fz = Math.cos(enemy.yaw);
        const step = 13 * dt;
        enemy.patternT += step;
        const beforeX = enemy.pos.x;
        const beforeZ = enemy.pos.z;
        this.moveGround(enemy, fx, fz, 13, dt);
        if (Math.hypot(enemy.pos.x - beforeX, enemy.pos.z - beforeZ) < step * 0.4) enemy.patternT = 99;
        if (dist < 2.2) {
          enemy.dashCombo = 1;
          this.damagePlayer(13, enemy);
          const len = Math.max(dist, 0.001);
          this.player.vel.x += ((this.player.pos.x - enemy.pos.x) / len) * 6;
          this.player.vel.z += ((this.player.pos.z - enemy.pos.z) / len) * 6;
        }
        return;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = enemy.nextAtk === 0 ? rand(1.6, 2.2) : rand(1.9, 2.5);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.8) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 11) {
      dx = ux;
      dz = uz;
    } else if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.35;
      dz = ux * enemy.orbitDir * 0.35;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.75, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.4) * 0.08;
    if (enemy.attackCd <= 0 && dist < 17) {
      enemy.nextAtk = dist < 8 ? (Math.random() < 0.6 ? 1 : 0) : Math.random() < 0.35 ? 1 : 0;
      enemy.volley.length = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.7 });
    }
  }

  // ============================================================ v1.47 — LE SOUPIRAIL (chapitre 2, 2-09, zone)
  // Trois bouches de ventilation fixes crachent à tour de rôle un cône de froid (télégraphe 1,0 s, puis
  // 0,5 s de souffle : 14 dégâts et fort recul, un seul coup par souffle). Le cône laisse une flaque
  // de givre (deux cercles, 6 s) où le joueur glisse (vitesse ×0,5, sans dégâts). Après les trois
  // bouches, il s'ouvre 1,4 s (dégâts ×1,5), puis recharge 1,6 à 2,2 s avant la série suivante.
  private aiSalleSoupirail(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = 1.0;
      if (enemy.stateTime >= 1.0) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        this.audio.play('slam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.5 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const vx = enemy.volley[0] ?? enemy.pos.x;
      const vz = enemy.volley[1] ?? enemy.pos.z;
      const dx = enemy.volley[2] ?? 0;
      const dz = enemy.volley[3] ?? 1;
      const px = this.player.pos.x - vx;
      const pz = this.player.pos.z - vz;
      const along = px * dx + pz * dz;
      const side = Math.abs(px * -dz + pz * dx);
      const halfW = (SOUPIRAIL_HALF * Math.max(0, along)) / SOUPIRAIL_LEN;
      const inCone =
        along > -0.3 && along <= SOUPIRAIL_LEN && side <= halfW + 0.35 && Math.abs(this.player.pos.y - enemy.pos.y) < 2.4;
      // Le froid sort pendant 0,5 s : nuées de givre le long du cône.
      if (Math.floor(enemy.stateTime * 12) !== Math.floor((enemy.stateTime - dt) * 12)) {
        for (let i = 1; i <= 3; i++) {
          const d = (SOUPIRAIL_LEN * i) / 3.4;
          this.fx.smoke(new THREE.Vector3(vx + dx * d, enemy.pos.y + 0.8, vz + dz * d), 1.2, 1.0, 0xcfe8ff);
        }
      }
      // Un seul coup par souffle, même si le joueur reste dans le cône.
      if (!enemy.dashCombo && inCone) {
        enemy.dashCombo = 1;
        this.damagePlayer(14, enemy);
        this.player.vel.x += dx * 18;
        this.player.vel.z += dz * 18;
        this.player.addShake(0.35);
      }
      if (enemy.stateTime >= 0.5) {
        // Flaque de givre là où le cône est passé (6 s).
        this.addSoupirailPuddle(enemy, vx + dx * 6.5, vz + dz * 6.5, 3.3, vx + dx * 10, vz + dz * 10, 4.3);
        enemy.patternCount += 1;
        enemy.volley.length = 0;
        if (enemy.patternCount < 3) {
          this.startSoupirailBreath(enemy);
        } else {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.attackCd = rand(1.6, 2.2);
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage).
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // chase : il flotte au centre de la salle et se balance ; entre deux séries, il recharge 1,6 à 2,2 s.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.patternCount = 0;
      this.startSoupirailBreath(enemy);
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.5 });
    }
  }

  /** v1.47 — SOUPIRAIL : arme le souffle de la bouche numéro patternCount (0, 1, 2), cône verrouillé vers le joueur. */
  private startSoupirailBreath(enemy: Enemy): void {
    if (enemy.vents.length === 0) {
      const bx = enemy.pos.x;
      const bz = enemy.pos.z;
      const offs: [number, number][] = [[-5.5, -1.0], [5.5, -1.0], [0, -5.5]];
      for (const [ox, oz] of offs) {
        let fx = bx + ox;
        let fz = bz + oz;
        if (this.world.pointSolid(fx, enemy.pos.y + 1.0, fz, 0.4)) {
          fx = bx + ox * 0.5;
          fz = bz + oz * 0.5;
        }
        if (this.world.pointSolid(fx, enemy.pos.y + 1.0, fz, 0.4)) {
          fx = bx;
          fz = bz;
        }
        enemy.vents.push(fx, fz);
      }
    }
    const vi = Math.max(0, Math.min(2, enemy.patternCount));
    const vx = enemy.vents[vi * 2] ?? enemy.pos.x;
    const vz = enemy.vents[vi * 2 + 1] ?? enemy.pos.z;
    let dx = this.player.pos.x - vx;
    let dz = this.player.pos.z - vz;
    const len = Math.hypot(dx, dz);
    if (len < 0.6) {
      dx = 0;
      dz = 1;
    } else {
      dx /= len;
      dz /= len;
    }
    enemy.volley = [vx, vz, dx, dz];
    enemy.state = 'windup';
    enemy.stateTime = 0;
  }

  /** v1.47 — SOUPIRAIL : ajoute une flaque de givre (deux cercles, 6 s), trois flaques au plus. */
  private addSoupirailPuddle(enemy: Enemy, x1: number, z1: number, r1: number, x2: number, z2: number, r2: number): void {
    enemy.puddles.push(x1, z1, r1, x2, z2, r2, 6.0);
    while (enemy.puddles.length > 21) enemy.puddles.splice(0, 7);
  }

  /** v1.47 — SOUPIRAIL : fait vieillir les flaques de givre (6 s) ; elles disparaissent à la fin. */
  private updateSoupirail(dt: number): void {
    for (const e of this.list) {
      if (e.type !== 'salle' || e.variant !== 'soupirail' || !e.alive) continue;
      for (let i = 6; i < e.puddles.length; i += 7) e.puddles[i] = e.puddles[i]! - dt;
      for (let i = 0; i + 6 < e.puddles.length; ) {
        if (e.puddles[i + 6]! <= 0) e.puddles.splice(i, 7);
        else i += 7;
      }
    }
  }

  /** v1.70 — LA GLU : fait vieillir les flaques de colle (3,5 s) ; elles disparaissent à la fin ou à la mort de la glu. */
  private updateGlu(dt: number): void {
    if (this.netGuest) return;
    for (const e of this.list) {
      if (e.type !== 'glu' || !e.alive) continue;
      for (let i = 6; i < e.puddles.length; i += 7) e.puddles[i] = e.puddles[i]! - dt;
      for (let i = 0; i + 6 < e.puddles.length; ) {
        if (e.puddles[i + 6]! <= 0) e.puddles.splice(i, 7);
        else i += 7;
      }
    }
  }

  /** v1.72 — LE VERGLAS : fait vieillir le gel du dash de l'invité (gIceT, 3,0 s) ; l'hôte l'envoie dans le champ gi. */
  private updateVerglas(dt: number): void {
    if (this.netGuest) return;
    for (const e of this.list) {
      if (e.type !== 'verglas' || !e.alive || e.gIceT <= 0) continue;
      e.gIceT = Math.max(0, e.gIceT - dt);
    }
  }

  /** v1.81 — L'ÉTOUPE : fait vieillir l'enrayement de l'invité (gJamT, 3,0 s) ; l'hôte l'envoie dans le champ gj. */
  private updateEtoupe(dt: number): void {
    if (this.netGuest) return;
    for (const e of this.list) {
      if (e.type !== 'etoupe' || !e.alive || e.gJamT <= 0) continue;
      e.gJamT = Math.max(0, e.gJamT - dt);
    }
  }

  // ============================================================ v1.49 — LE FONDEUR (chapitre 3, 3-06, zone)
  // Deux JETS DE FONTE d'affilée (télégraphe 0,9 s, bande de 9 m sur 2,6 m, 13 dégâts + recul, un coup
  // par jet), puis BAIN DE FONTE : télégraphe 1,2 s (les trois plaques froides s'allument), le sol brûle
  // 2,0 s (9 dégâts toutes les 0,6 s hors des trois plaques de 1,8 m). Après le bain, il s'ouvre 1,6 s
  // (anneau doré, dégâts ×1,5), puis recharge 1,4 à 2,0 s : la fenêtre de dégâts existe et se voit.
  private aiSalleFondeur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = enemy.nextAtk === 1 ? 1.2 : 0.9;
      if (enemy.stateTime >= enemy.telegraph) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        enemy.burnCd = 0;
        this.audio.play('slam', { volume: enemy.nextAtk === 1 ? 0.7 : 0.6, pan: this.panFor(enemy.pos), pitch: enemy.nextAtk === 1 ? 0.55 : 1.35 });
        if (enemy.nextAtk === 1) this.fx.flash(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.0, enemy.pos.z), 4.0, 0xff8a3a);
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 1) {
        // BAIN DE FONTE : le sol brûle 2,0 s ; les trois plaques froides sont les seuls refuges.
        if (enemy.burnCd > 0) enemy.burnCd = Math.max(0, enemy.burnCd - dt);
        if (this.player.isAlive() && this.player.pos.y < enemy.pos.y + 1.6) {
          let safe = false;
          for (let i = 0; i + 1 < enemy.plates.length; i += 2) {
            if (Math.hypot(this.player.pos.x - enemy.plates[i]!, this.player.pos.z - enemy.plates[i + 1]!) <= FONDEUR_PLATE_R) {
              safe = true;
              break;
            }
          }
          if (!safe && enemy.burnCd <= 0) {
            enemy.burnCd = 0.6;
            this.damagePlayer(9, enemy);
            this.player.addShake(0.18);
            this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.15, this.player.pos.z), new THREE.Vector3(0, 1, 0), 6, 0xff7a30);
          }
        }
        if (Math.floor(enemy.stateTime * 10) !== Math.floor((enemy.stateTime - dt) * 10)) {
          for (let i = 0; i < 3; i++) {
            const a = enemy.anim * 1.7 + i * 2.09;
            this.fx.smoke(new THREE.Vector3(enemy.pos.x + Math.cos(a) * 5.5, enemy.pos.y + 0.4, enemy.pos.z + Math.sin(a) * 5.5), 1.2, 1.1, 0xff9a4a);
          }
        }
        if (enemy.stateTime >= 2.0) {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.attackCd = rand(1.4, 2.0);
          enemy.plates.length = 0;
          this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.12), 2.2);
        }
        return;
      }
      // JET DE FONTE : bande de 9 m sur 2,6 m, 0,5 s, un seul coup par jet.
      const dx = enemy.volley[0] ?? 0;
      const dz = enemy.volley[1] ?? 1;
      const px = this.player.pos.x - enemy.pos.x;
      const pz = this.player.pos.z - enemy.pos.z;
      const along = px * dx + pz * dz;
      const side = Math.abs(px * -dz + pz * dx);
      const inJet = along > -0.3 && along <= FONDEUR_JET_LEN && side <= FONDEUR_JET_HALF + 0.3 && Math.abs(this.player.pos.y - enemy.pos.y) < 2.4;
      if (Math.floor(enemy.stateTime * 12) !== Math.floor((enemy.stateTime - dt) * 12)) {
        for (let i = 1; i <= 3; i++) {
          const d = (FONDEUR_JET_LEN * i) / 3.4;
          this.fx.smoke(new THREE.Vector3(enemy.pos.x + dx * d, enemy.pos.y + 0.8, enemy.pos.z + dz * d), 1.2, 1.0, 0xff9a4a);
        }
      }
      if (!enemy.dashCombo && inJet) {
        enemy.dashCombo = 1;
        this.damagePlayer(13, enemy);
        this.player.vel.x += dx * 12;
        this.player.vel.z += dz * 12;
        this.player.addShake(0.3);
      }
      if (enemy.stateTime >= 0.5) {
        enemy.volley.length = 0;
        enemy.patternCount += 1;
        if (enemy.patternCount < 2) {
          this.startFondeurJet(enemy);
        } else {
          this.startFondeurBurn(enemy);
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,6 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // chase : il flotte au centre de la salle ; recharge 1,4 à 2,0 s entre deux séries.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.15 + Math.sin(enemy.anim * 2.4) * 0.06;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.patternCount = 0;
      enemy.nextAtk = 0;
      this.startFondeurJet(enemy);
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.45 });
    }
  }

  /** v1.49 — FONDEUR : arme un JET DE FONTE dans la direction verrouillée vers le joueur. */
  private startFondeurJet(enemy: Enemy): void {
    let dx = this.player.pos.x - enemy.pos.x;
    let dz = this.player.pos.z - enemy.pos.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.6) {
      dx = 0;
      dz = 1;
    } else {
      dx /= len;
      dz /= len;
    }
    enemy.volley = [dx, dz];
    enemy.yaw = Math.atan2(dx, dz);
    enemy.state = 'windup';
    enemy.stateTime = 0;
    enemy.nextAtk = 0;
  }

  /** v1.49 — FONDEUR : pose les trois plaques froides (autour de lui, hors des murs) et arme le BAIN DE FONTE. */
  private startFondeurBurn(enemy: Enemy): void {
    if (enemy.plates.length === 0) {
      const bx = enemy.pos.x;
      const bz = enemy.pos.z;
      const offs: [number, number][] = [[-5.0, -1.5], [5.0, -1.5], [0, -6.0]];
      for (const [ox, oz] of offs) {
        let fx = bx + ox;
        let fz = bz + oz;
        if (this.world.pointSolid(fx, enemy.pos.y + 1.0, fz, 0.5)) {
          fx = bx + ox * 0.5;
          fz = bz + oz * 0.5;
        }
        if (this.world.pointSolid(fx, enemy.pos.y + 1.0, fz, 0.5)) {
          fx = bx;
          fz = bz + 2.5;
        }
        enemy.plates.push(fx, fz);
      }
    }
    enemy.state = 'windup';
    enemy.stateTime = 0;
    enemy.nextAtk = 1;
  }

  // ============================================================ v1.52 — LE SONNEUR (chapitre 4, 4-04, zone)
  // Deux attaques. VOLÉE DE CLOCHE : télégraphe 0,9 s (cercle violet à ses pieds et trois cercles le long de
  // l'axe verrouillé), puis cinq orbes parables en éventail (8 dégâts chacune, 16 m/s). GLAS : télégraphe
  // 1,1 s (un cercle violet sous chacune des quatre cloches suspendues de l'arène), puis chaque cloche sonne :
  // 14 dégâts et recul à qui se tient à moins de 3,4 m d'une cloche, un seul coup par GLAS. Puis RÉCUPÉRATION
  // 1,5 s (anneau doré, dégâts ×1,5), recharge 1,5 à 2,1 s. Les cloches sont le décor de l'arène : elles
  // blessent ; les stèles de la disposition CLOCHES DE BASALTE couvrent des orbes.
  private aiSalleSonneur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.4);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = enemy.nextAtk === 1 ? 1.1 : 0.9;
      if (enemy.stateTime >= enemy.telegraph) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        if (enemy.nextAtk === 0) {
          const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.7, enemy.pos.z);
          const dx = enemy.volley[0] ?? 0;
          const dz = enemy.volley[1] ?? 1;
          const base = Math.atan2(dx, dz);
          for (let i = -2; i <= 2; i++) {
            const a = base + i * 0.17;
            const dir = new THREE.Vector3(Math.sin(a), 0.03 - Math.abs(i) * 0.012, Math.cos(a)).normalize();
            this.spawnProjectile(origin.clone(), dir, 8, 16, true, 'orb', 0, 0xc9a0ff, 1.05);
          }
          this.audio.play('shotgun', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.9 });
        } else {
          // GLAS : les quatre cloches de l'arène sonnent en même temps.
          for (const [ox, oz] of SONNEUR_BELL_OFFS) {
            const bx = enemy.spawnPoint.x + ox;
            const bz = enemy.spawnPoint.z + oz;
            this.fx.ring(new THREE.Vector3(bx, enemy.pos.y + 0.15, bz), SONNEUR_BELL_R);
            this.fx.smoke(new THREE.Vector3(bx, enemy.pos.y + 0.8, bz), 1.6, 0.9, 0xc9a0ff);
            if (!enemy.dashCombo && this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
              const px = this.player.pos.x - bx;
              const pz = this.player.pos.z - bz;
              if (Math.hypot(px, pz) <= SONNEUR_BELL_R) {
                enemy.dashCombo = 1;
                this.damagePlayer(14, enemy);
                const kl = Math.hypot(px, pz) || 1;
                this.player.vel.x += (px / kl) * 10;
                this.player.vel.z += (pz / kl) * 10;
                this.player.addShake(0.3);
              }
            }
          }
          this.audio.play('slam', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 0.55 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= (enemy.nextAtk === 0 ? 0.4 : 0.55)) {
        enemy.volley.length = 0;
        enemy.patternCount += 1;
        if (enemy.patternCount < 2) {
          this.startSonneurGlas(enemy);
        } else {
          enemy.state = 'recover';
          enemy.stateTime = 0;
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,5 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        // Recharge posée ici : attackCd se décrémente à chaque image (update commun), donc la pause
        // réelle entre la fin de l'anneau doré et la VOLÉE suivante vaut bien 1,5 à 2,1 s.
        enemy.attackCd = rand(1.5, 2.1);
      }
      return;
    }
    // chase : il flotte autour du joueur ; recharge 1,5 à 2,1 s entre deux cycles.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 9) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.15 + Math.sin(enemy.anim * 2.4) * 0.06;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.patternCount = 0;
      this.startSonneurVolley(enemy);
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.5 });
    }
  }

  // ============================================================ v1.57 — LE TAMBOUR (chapitre 3, 3-04 SOUFFLET 03, zone)
  // Deux attaques. BATTUE : télégraphe 1,0 s (cercle sous le gardien 2,4 m et cercle sur la position verrouillée
  // du joueur 3,2 m), puis la frappe : 15 dégâts et recul dans un des cercles, un seul coup. BANDE :
  // télégraphe 0,95 s (cinq cercles le long de l'axe verrouillé), puis la bande de 16 m sur 2,6 m frappe :
  // 12 dégâts et recul, un seul coup. Puis RÉCUPÉRATION 1,4 s (anneau doré, dégâts ×1,5), recharge 1,6 à 2,2 s.
  private aiSalleTambour(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = enemy.nextAtk === 0 ? 1.0 : 0.95;
      if (enemy.stateTime >= enemy.telegraph) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        if (enemy.nextAtk === 0) {
          const tx = enemy.volley[0] ?? enemy.pos.x;
          const tz = enemy.volley[1] ?? enemy.pos.z;
          const gy = this.world.groundAt(tx, enemy.pos.y + 1.0, tz);
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.15, enemy.pos.z), 2.4);
          this.fx.ring(new THREE.Vector3(tx, gy + 0.15, tz), 3.2);
          this.fx.smoke(new THREE.Vector3(tx, gy + 0.6, tz), 1.8, 0.8, 0xffd24a);
          if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
            const dSelf = Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
            const dLock = Math.hypot(this.player.pos.x - tx, this.player.pos.z - tz);
            if (dSelf <= 2.4 || dLock <= 3.2) {
              enemy.dashCombo = 1;
              this.damagePlayer(15, enemy);
              const kl = dLock > 0.001 ? dLock : 1;
              this.player.vel.x += ((this.player.pos.x - tx) / kl) * 9;
              this.player.vel.z += ((this.player.pos.z - tz) / kl) * 9;
              this.player.addShake(0.3);
            }
          }
          this.audio.play('slam', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 0.42 });
        } else {
          const dx = enemy.volley[0] ?? 0;
          const dz = enemy.volley[1] ?? 1;
          for (let i = 1; i <= 4; i++) {
            const d = i * 4;
            const bx = enemy.pos.x + dx * d;
            const bz = enemy.pos.z + dz * d;
            const gy = this.world.groundAt(bx, enemy.pos.y + 1.0, bz);
            this.fx.ring(new THREE.Vector3(bx, gy + 0.15, bz), 1.9);
          }
          if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
            const rx = this.player.pos.x - enemy.pos.x;
            const rz = this.player.pos.z - enemy.pos.z;
            const along = rx * dx + rz * dz;
            const side = Math.abs(rx * dz - rz * dx);
            if (along >= 0 && along <= 16 && side <= 1.3) {
              enemy.dashCombo = 1;
              this.damagePlayer(12, enemy);
              this.player.vel.x += dx * 10;
              this.player.vel.z += dz * 10;
              this.player.addShake(0.3);
            }
          }
          this.audio.play('slam', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 0.62 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.45) {
        enemy.volley.length = 0;
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    // chase : il tourne autour du joueur à moyenne distance.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      this.startTambourAttack(enemy);
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.5 });
    }
  }

  /** v1.57 — TAMBOUR : arme la BATTUE (0) ou la BANDE (1). */
  private startTambourAttack(enemy: Enemy): void {
    enemy.volley.length = 0;
    if (Math.random() < 0.5) {
      enemy.nextAtk = 0;
      // Position verrouillée du joueur (cercle de 3,2 m), bornée à 14 m du gardien.
      let tx = this.player.pos.x;
      let tz = this.player.pos.z;
      const rx = tx - enemy.pos.x;
      const rz = tz - enemy.pos.z;
      const d = Math.hypot(rx, rz);
      if (d > 14) {
        tx = enemy.pos.x + (rx / d) * 14;
        tz = enemy.pos.z + (rz / d) * 14;
      }
      enemy.volley.push(tx, tz);
    } else {
      enemy.nextAtk = 1;
      let dx = this.player.pos.x - enemy.pos.x;
      let dz = this.player.pos.z - enemy.pos.z;
      const len = Math.hypot(dx, dz);
      if (len < 0.6) {
        dx = 0;
        dz = 1;
      } else {
        dx /= len;
        dz /= len;
      }
      enemy.volley.push(dx, dz);
      enemy.yaw = Math.atan2(dx, dz);
    }
    enemy.state = 'windup';
    enemy.stateTime = 0;
  }

  // ============================================================ v1.62 — LE FOURCHEUR (LE PRÉLUDE, 1-06 LES FOURCHES, zone)
  // Deux attaques. FOURCHE : télégraphe 1,0 s (huit cercles rouges 0xff5a6a à liseré sombre, quatre par branche,
  // à 2, 6, 10 et 14 m), puis deux branches en V depuis le gardien (±0,42 rad autour de l'axe verrouillé, 14 m
  // de long sur 2,2 m de large chacune) frappent : 13 dégâts non parables dans une branche, un seul coup.
  // POINTE : télégraphe 0,95 s (un cercle rouge de 2,8 m sur la position verrouillée du joueur), puis 12 dégâts
  // non parables dans le cercle. Puis RÉCUPÉRATION 1,4 s (anneau doré, dégâts ×1,5), recharge 1,6 à 2,2 s.
  private aiSalleFourcheur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = enemy.nextAtk === 0 ? 1.0 : 0.95;
      if (enemy.stateTime >= enemy.telegraph) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        if (enemy.nextAtk === 0) {
          // FOURCHE : les deux branches en V frappent.
          const a1x = enemy.volley[0] ?? 0;
          const a1z = enemy.volley[1] ?? 1;
          const a2x = enemy.volley[2] ?? 0;
          const a2z = enemy.volley[3] ?? 1;
          for (const [bx, bz] of [[a1x, a1z], [a2x, a2z]] as [number, number][]) {
            for (let i = 1; i <= 4; i++) {
              const d = i * 4 - 2;
              const tx = enemy.pos.x + bx * d;
              const tz = enemy.pos.z + bz * d;
              const gy = this.world.groundAt(tx, enemy.pos.y + 1.0, tz);
              // Au-delà du sol de la salle (mur ou vide), pas d'anneau d'impact.
              if (gy < enemy.pos.y - 3) continue;
              this.fx.ring(new THREE.Vector3(tx, gy + 0.15, tz), 1.3);
            }
          }
          if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
            const rx = this.player.pos.x - enemy.pos.x;
            const rz = this.player.pos.z - enemy.pos.z;
            let hit = false;
            for (const [bx, bz] of [[a1x, a1z], [a2x, a2z]] as [number, number][]) {
              const along = rx * bx + rz * bz;
              const side = Math.abs(rx * bz - rz * bx);
              if (along >= 0 && along <= FOURCHEUR_LEN && side <= FOURCHEUR_HALF) hit = true;
            }
            if (hit) {
              enemy.dashCombo = 1;
              this.damagePlayer(13, enemy);
              this.player.addShake(0.3);
            }
          }
          this.audio.play('slam', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 0.55 });
        } else {
          // POINTE : le cercle verrouillé éclate.
          const tx = enemy.volley[0] ?? enemy.pos.x;
          const tz = enemy.volley[1] ?? enemy.pos.z;
          const gy = this.world.groundAt(tx, enemy.pos.y + 1.0, tz);
          this.fx.ring(new THREE.Vector3(tx, gy + 0.15, tz), FOURCHEUR_R);
          this.fx.smoke(new THREE.Vector3(tx, gy + 0.6, tz), 1.8, 0.8, 0xff5a6a);
          if (
            this.player.isAlive() &&
            Math.abs(this.player.pos.y - gy) < 2.4 &&
            Math.hypot(this.player.pos.x - tx, this.player.pos.z - tz) <= FOURCHEUR_R
          ) {
            enemy.dashCombo = 1;
            this.damagePlayer(12, enemy);
            this.player.addShake(0.26);
          }
          this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.72 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.45) {
        enemy.volley.length = 0;
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      this.startFourcheurAttack(enemy);
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.56 });
    }
  }

  /** v1.62 — FOURCHEUR : arme la FOURCHE (0, deux branches à ±0,42 rad) ou la POINTE (1, cercle de 2,8 m sur le joueur). */
  private startFourcheurAttack(enemy: Enemy): void {
    enemy.volley.length = 0;
    if (Math.random() < 0.5) {
      enemy.nextAtk = 1;
      // Position verrouillée du joueur (cercle de 2,8 m), bornée à 14 m du gardien.
      let tx = this.player.pos.x;
      let tz = this.player.pos.z;
      const rx = tx - enemy.pos.x;
      const rz = tz - enemy.pos.z;
      const d = Math.hypot(rx, rz) || 1;
      if (d > 14) {
        tx = enemy.pos.x + (rx / d) * 14;
        tz = enemy.pos.z + (rz / d) * 14;
      }
      enemy.volley.push(tx, tz);
    } else {
      enemy.nextAtk = 0;
      let dx = this.player.pos.x - enemy.pos.x;
      let dz = this.player.pos.z - enemy.pos.z;
      const len = Math.hypot(dx, dz);
      if (len < 0.6) {
        dx = 0;
        dz = 1;
      } else {
        dx /= len;
        dz /= len;
      }
      // Deux branches à ±0,42 rad autour de l'axe verrouillé : (dx1, dz1) et (dx2, dz2).
      const c = Math.cos(FOURCHEUR_ANGLE);
      const s = Math.sin(FOURCHEUR_ANGLE);
      enemy.volley.push(dx * c - dz * s, dx * s + dz * c, dx * c + dz * s, -dx * s + dz * c);
      enemy.yaw = Math.atan2(dx, dz);
    }
    enemy.state = 'windup';
    enemy.stateTime = 0;
  }

  // ============================================================ v1.67 — LE CARROUSEL (LE PANTHÉON, 5-08 LES MARCHES D'OR, zone)
  // Deux attaques et une mécanique de salle propre : la RONDE fait faire à une meule le tour complet du pourtour de
  // l'arène (ellipse mesurée entre les murs et la herse) en 2,4 s ; le télégraphe de 1,0 s pose six cercles rose
  // 0xff8ad0 sur ce pourtour ; la meule (rayon 1,9 m) blesse 15 dégâts au passage, le centre de la salle est sûr.
  // La COUPE (télégraphe 0,85 s, cercle 0xff8ad0 de 3,4 m autour du gardien) frappe 13 dégâts. Récupération 1,4 s,
  // recharge 1,6 à 2,2 s.
  private aiSalleCarrousel(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const tele = enemy.nextAtk === 0 ? CARROUSEL_WINDUP : CARROUSEL_SLAM_WINDUP;
      enemy.telegraph = tele;
      if (enemy.nextAtk === 0 && enemy.volley.length === 0) {
        const c = this.salleEllipse(enemy);
        enemy.volley.push(c.cx, c.cz, c.hx, c.hz);
        enemy.lockX = c.a0;
      }
      if (enemy.stateTime >= tele) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        if (enemy.nextAtk === 1) {
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.15, enemy.pos.z), CARROUSEL_SLAM_R);
          this.fx.smoke(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.6, enemy.pos.z), 2.0, 0.8, 0xff8ad0);
          if (
            this.player.isAlive() &&
            Math.abs(this.player.pos.y - enemy.pos.y) < 2.4 &&
            Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z) <= CARROUSEL_SLAM_R
          ) {
            enemy.dashCombo = 1;
            this.damagePlayer(CARROUSEL_SLAM_DMG, enemy);
            this.player.addShake(0.3);
          }
          this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.68 });
        } else {
          this.audio.play('charge', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.9 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 0 && enemy.volley.length >= 4) {
        const cx = enemy.volley[0]!;
        const cz = enemy.volley[1]!;
        const hx = enemy.volley[2]!;
        const hz = enemy.volley[3]!;
        const prog = Math.min(1, enemy.stateTime / CARROUSEL_LAP_T);
        const a = (enemy.lockX ?? 0) + (enemy.orbitDir >= 0 ? 1 : -1) * prog * Math.PI * 2;
        const px = cx + Math.cos(a) * hx;
        const pz = cz + Math.sin(a) * hz;
        if (Math.floor(enemy.stateTime * 14) !== Math.floor((enemy.stateTime - dt) * 14)) {
          this.fx.ring(new THREE.Vector3(px, enemy.pos.y + 0.1, pz), CARROUSEL_RING - 0.2);
          this.fx.steam(new THREE.Vector3(px, enemy.pos.y + 0.3, pz), 1);
        }
        if (
          enemy.dashCombo === 0 &&
          this.player.isAlive() &&
          Math.abs(this.player.pos.y - enemy.pos.y) < 2.4 &&
          Math.hypot(this.player.pos.x - px, this.player.pos.z - pz) <= CARROUSEL_RING
        ) {
          enemy.dashCombo = 1;
          this.damagePlayer(CARROUSEL_DMG, enemy);
          this.player.addShake(0.3);
        }
        if (enemy.stateTime >= CARROUSEL_LAP_T) {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.volley.length = 0;
        }
        return;
      }
      if (enemy.stateTime >= 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.nextAtk = Math.random() < 0.65 ? 0 : 1;
      enemy.volley.length = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.5 });
    }
  }

  // ============================================================ v1.70 — L'ÉQUERRE (LA MACHINE-MONDE, 6-02 LES GRANDS ROUAGES, zone)
  // Deux attaques qui sont les deux mêmes bandes perpendiculaires de 2,2 m de large (EQUERRE_HALF de demi-largeur), longues
  // de 26 m au plus (EQUERRE_LEN de demi-longueur), centrées sur la position verrouillée du joueur au début de l'armement.
  // AXE : bandes dans l'axe des murs (0° et 90°), télégraphe 1,0 s (EQUERRE_WINDUP_AXE). DIAGONALE : bandes tournées à 45°
  // (45° et 135°, en X), télégraphe 0,9 s (EQUERRE_WINDUP_DIAG). À la fin du télégraphe, 13 dégâts non parables
  // (EQUERRE_DMG) si le joueur est dans une bande (|Δy| < 2,6 m). Il alterne strictement AXE puis DIAGONALE. Frappe 0,45 s,
  // RÉCUPÉRATION 1,4 s (EQUERRE_RECOVER : anneau doré, dégâts ×1,5), recharge 1,4 à 1,9 s.
  private aiSalleEquerre(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = enemy.nextAtk === 0 ? EQUERRE_WINDUP_AXE : EQUERRE_WINDUP_DIAG;
      if (enemy.stateTime >= enemy.telegraph) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        const tx = enemy.lockX;
        const tz = enemy.lockZ;
        const base = enemy.nextAtk === 0 ? 0 : Math.PI / 4;
        const gateZ = enemy.spawnPoint.z - 5.0 + 0.55;
        for (let bi = 0; bi < 2; bi++) {
          const a = base + bi * (Math.PI / 2);
          const ux = Math.cos(a);
          const uz = Math.sin(a);
          for (let k = -4; k <= 4; k++) {
            const d = k * EQUERRE_STEP;
            const px = tx + ux * d;
            const pz = tz + uz * d;
            // Au-delà de la herse ou hors du sol de l'arène, pas d'anneau d'impact.
            if (pz < gateZ || pz > -0.4) continue;
            const gy = this.world.groundAt(px, enemy.pos.y + 1.0, pz);
            if (gy < enemy.pos.y - 3) continue;
            this.fx.ring(new THREE.Vector3(px, gy + 0.15, pz), EQUERRE_HALF);
          }
        }
        this.fx.steam(new THREE.Vector3(tx, enemy.pos.y + 0.5, tz), 2);
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
          const rx = this.player.pos.x - tx;
          const rz = this.player.pos.z - tz;
          let hit = false;
          for (let bi = 0; bi < 2; bi++) {
            const a = base + bi * (Math.PI / 2);
            const ux = Math.cos(a);
            const uz = Math.sin(a);
            const along = rx * ux + rz * uz;
            const side = Math.abs(rx * uz - rz * ux);
            if (Math.abs(along) <= EQUERRE_LEN && side <= EQUERRE_HALF) hit = true;
          }
          if (hit) {
            enemy.dashCombo = 1;
            this.damagePlayer(EQUERRE_DMG, enemy);
            this.player.addShake(0.28);
          }
        }
        this.audio.play('slam', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: enemy.nextAtk === 0 ? 0.58 : 0.78 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime >= 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > EQUERRE_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.4, 1.9);
        enemy.nextAtk = enemy.nextAtk === 0 ? 1 : 0;
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; tire son prochain angle dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: enemy.nextAtk === 0 ? 0.62 : 0.78 });
    }
  }

  // ============================================================ v1.72 — LE MOULIN (LE COFFRE, 2-06 LE PÉAGE, zone)
  // Un seul motif : LES AILES. Deux ailes opposées (180°) de 10 m (MOULIN_LEN), chacune figurée par cinq cercles de
  // 1,0 m (MOULIN_HALF) tous les 2,0 m (MOULIN_STEP, centres à 1, 3, 5, 7 et 9 m), tournent autour du gardien à
  // 1,2 rad/s (MOULIN_OMEGA) pendant 2,4 s (MOULIN_SPIN, 2,88 rad ≈ 165°). Télégraphe 1,0 s (MOULIN_WINDUP) : les
  // deux ailes sont dessinées immobiles, alignées sur la direction du joueur au début de l'armement (angle gardé
  // dans lockX). À la fin du télégraphe, une aile qui touche le joueur (|Δy| < 2,6 m, distance au centre d'un cercle
  // ≤ 1,0 m) infligé 12 dégâts (MOULIN_DMG) une seule fois par rotation ; en coop, le coéquipier est touché de même
  // (partnerSweep). Les cercles au-delà de la herse ou dans un bloc ne comptent ni ne se dessinent. RÉCUPÉRATION
  // 1,3 s (MOULIN_RECOVER : anneau doré, dégâts ×1,5), recharge 1,3 à 1,8 s. Le sens de rotation est fixe pour
  // l'instance (orbitDir).
  // ============================================================ v1.73 — LE BATTANT (LA MACHINE-MONDE, 7-04 LE PONT DE LAMES, zone)
  // Une attaque en DEUX TEMPS au même point verrouillé (lockX, lockZ = position du joueur au début du 1er temps).
  // Temps 1, LA LAME : télégraphe 0,95 s (BATTANT_WINDUP), cinq cercles 0xff8a5a à liseré sombre de 1,3 m (BATTANT_HALF)
  // centrés le long de la direction gardien → point verrouillé, de 2,2 à 12,2 m (BATTANT_D0, BATTANT_STEP) ; à la fin,
  // 11 dégâts (BATTANT_DMG) si la cible est dans un des cinq cercles (|Δy| < 2,6 m). Les cercles au-delà de la herse ou
  // dans un bloc ne comptent ni ne se dessinent pas. Temps 2, LE BATTANT : télégraphe 0,9 s (BATTANT_WINDUP2), un grand
  // cercle 0xff8a5a de 3,2 m (BATTANT_R2) centré sur le même point verrouillé, qui grandit de 1,2 à 3,2 m ; à la fin,
  // 14 dégâts (BATTANT_DMG2) si la cible est dans le cercle. En coop, le coéquipier est touché de même (calculé par
  // l'hôte). Frappe 0,35 s (BATTANT_STRIKE), RÉCUPÉRATION 1,3 s (BATTANT_RECOVER : anneau doré, dégâts ×1,5), recharge
  // 1,4 à 1,9 s. Il garde 8 à 13 m à vue et poursuit à 0,55 × CFG.salle.speed.
  private aiSalleBattant(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 1) {
        // Temps 2 : LE BATTANT, grand cercle sur le point verrouillé.
        enemy.telegraph = BATTANT_WINDUP2;
        if (enemy.stateTime >= BATTANT_WINDUP2) {
          const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), BATTANT_R2);
          this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.3, enemy.lockZ), 4);
          if (
            this.player.isAlive() &&
            Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 &&
            Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= BATTANT_R2
          ) {
            this.damagePlayer(BATTANT_DMG2, enemy);
            this.player.addShake(0.3);
          }
          const p = this.partner;
          if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && Math.hypot(p.pos.x - enemy.lockX, p.pos.z - enemy.lockZ) <= BATTANT_R2) {
            p.onDamage(BATTANT_DMG2 * this.dmgMul(), enemy.pos.clone());
          }
          this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.85 });
          enemy.state = 'attack';
          enemy.stateTime = 0;
        }
        return;
      }
      // Temps 1 : LA LAME, couloir de cinq cercles vers le point verrouillé.
      enemy.telegraph = BATTANT_WINDUP;
      if (enemy.stateTime >= BATTANT_WINDUP) {
        const dx = enemy.lockX - enemy.pos.x;
        const dz = enemy.lockZ - enemy.pos.z;
        const len = Math.hypot(dx, dz);
        const ux = len > 0.001 ? dx / len : 1;
        const uz = len > 0.001 ? dz / len : 0;
        const gateZ = enemy.spawnPoint.z - 5.0 + 0.55;
        let hit = false;
        for (let k = 0; k < BATTANT_COUNT; k++) {
          const d = BATTANT_D0 + k * BATTANT_STEP;
          const px = enemy.pos.x + ux * d;
          const pz = enemy.pos.z + uz * d;
          if (pz < gateZ || pz > -0.4) continue;
          if (this.world.pointSolid(px, enemy.pos.y + 1.0, pz, 0.2)) continue;
          if (!hit && this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
            if (Math.hypot(this.player.pos.x - px, this.player.pos.z - pz) <= BATTANT_HALF) {
              hit = true;
              this.damagePlayer(BATTANT_DMG, enemy);
              this.player.addShake(0.2);
            }
          }
          const p = this.partner;
          if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && Math.hypot(p.pos.x - px, p.pos.z - pz) <= BATTANT_HALF) {
            p.onDamage(BATTANT_DMG * this.dmgMul(), enemy.pos.clone());
          }
        }
        this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.4, enemy.pos.z), 3);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.2 });
        // Enchaîne sur le 2e temps sans récupération.
        enemy.nextAtk = 1;
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BATTANT_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,3 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > BATTANT_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.4, 1.9);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; arme ses deux temps dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.nextAtk = 0;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.1 });
    }
  }

  /** LE TREUIL (v1.74) : 23e gardien de salle, chapitre 1 (LE PRÉLUDE, index 0), 1-03 LE CONVOYEUR (niveau 2). Garde 8 à
   *  13 m (0,55 × CFG.salle.speed). Deux attaques alternées, toutes deux télégraphiées : LA CORDE (nextAtk 1, premier armement) — six cercles
   *  0x8ad8ff à liseré sombre de 1,4 m (TREUIL_CORD_R) centrés à 3,6 m (TREUIL_CORD_D) autour de lui tous les 60°, qui
   *  grandissent de 0,8 à 1,4 m pendant 1,0 s (TREUIL_CORD_WINDUP) ; 12 dégâts (TREUIL_CORD_DMG) si la cible est dans un des
   *  six cercles (|Δy| < 2,6 m) : le centre (≤ 2,2 m) et l'extérieur (> 5,0 m) ne craignent rien. LA MANILLE (nextAtk 0) — un
   *  cercle sous lui (1,8 → 2,6 m, TREUIL_MAN_R0/R1) et un cercle verrouillé sur le joueur (1,6 → 3,0 m, TREUIL_MAN_RP0/RP1)
   *  pendant 0,95 s (TREUIL_MAN_WINDUP) ; 13 dégâts (TREUIL_MAN_DMG) si la cible est dans l'un des deux. En coop, le
   *  coéquipier est touché de même (calculé par l'hôte). Frappe 0,35 s (TREUIL_STRIKE), récupération 1,3 s (TREUIL_RECOVER,
   *  dégâts ×1,5, anneau doré), recharge 1,5 à 2,0 s. */
  private aiSalleTreuil(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 0) {
        // LA MANILLE : cercle sous lui et cercle verrouillé sur le joueur.
        enemy.telegraph = TREUIL_MAN_WINDUP;
        if (enemy.stateTime >= TREUIL_MAN_WINDUP) {
          const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), TREUIL_MAN_RP1);
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.15, enemy.pos.z), TREUIL_MAN_R1);
          this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.4, enemy.pos.z), 3);
          const inMan = (x: number, z: number): boolean =>
            Math.hypot(x - enemy.pos.x, z - enemy.pos.z) <= TREUIL_MAN_R1 || Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= TREUIL_MAN_RP1;
          if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inMan(this.player.pos.x, this.player.pos.z)) {
            this.damagePlayer(TREUIL_MAN_DMG, enemy);
            this.player.addShake(0.3);
          }
          const p = this.partner;
          if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inMan(p.pos.x, p.pos.z)) {
            p.onDamage(TREUIL_MAN_DMG * this.dmgMul(), enemy.pos.clone());
          }
          this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.9 });
          enemy.state = 'attack';
          enemy.stateTime = 0;
        }
        return;
      }
      // LA CORDE : six cercles de 1,4 m centrés à 3,6 m autour de lui, tous les 60°. Mêmes cercles que ceux dessinés :
      // au-delà de la herse (spawnPoint.z − 5,0 + 0,55), hors du sol (pz > −0,4) ou dans un solide (pointSolid) écartés.
      enemy.telegraph = TREUIL_CORD_WINDUP;
      if (enemy.stateTime >= TREUIL_CORD_WINDUP) {
        const gateZ = enemy.spawnPoint.z - 5.0 + 0.55;
        const inCord = (x: number, z: number): boolean => {
          for (let k = 0; k < TREUIL_CORD_N; k++) {
            const a = (k * Math.PI) / 3;
            const cx = enemy.pos.x + Math.cos(a) * TREUIL_CORD_D;
            const cz = enemy.pos.z + Math.sin(a) * TREUIL_CORD_D;
            if (cz < gateZ || cz > -0.4) continue;
            if (this.world.pointSolid(cx, enemy.pos.y + 1.0, cz, 0.2)) continue;
            if (Math.hypot(x - cx, z - cz) <= TREUIL_CORD_R) return true;
          }
          return false;
        };
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inCord(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(TREUIL_CORD_DMG, enemy);
          this.player.addShake(0.25);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inCord(p.pos.x, p.pos.z)) {
          p.onDamage(TREUIL_CORD_DMG * this.dmgMul(), enemy.pos.clone());
        }
        for (let k = 0; k < TREUIL_CORD_N; k++) {
          const a = (k * Math.PI) / 3;
          const cx = enemy.pos.x + Math.cos(a) * TREUIL_CORD_D;
          const cz = enemy.pos.z + Math.sin(a) * TREUIL_CORD_D;
          if (cz < gateZ || cz > -0.4) continue;
          if (this.world.pointSolid(cx, enemy.pos.y + 1.0, cz, 0.2)) continue;
          const gy = this.world.groundAt(cx, enemy.pos.y + 1.0, cz);
          this.fx.ring(new THREE.Vector3(cx, gy + 0.15, cz), TREUIL_CORD_R);
        }
        this.fx.steam(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.4, enemy.pos.z), 3);
        this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.15 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > TREUIL_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,3 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > TREUIL_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.5, 2.0);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.nextAtk = 1 - enemy.nextAtk;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.95 });
    }
  }

  /** LE LINGOT (v1.75) : 24e gardien de salle, chapitre 2 (LA FOURNAISE, index 2), 3-08 SCORIES (niveau 27). Garde 8 à 13 m
   *  (0,55 × CFG.salle.speed). Une seule attaque, télégraphiée : LA COULÉE — un cercle 0xffb050 à liseré sombre de rayon
   *  FIXE 4,2 m (LINGOT_R) verrouillé sur la position du joueur (lockX/lockZ) pendant 1,1 s (LINGOT_WINDUP) ; le rayon ne
   *  bouge pas. À la fin : 12 dégâts (LINGOT_DMG) si la cible est dans le cercle (|Δy| < 2,6 m). En coop, le coéquipier est
   *  touché de même (calculé par l'hôte). Frappe 0,35 s (LINGOT_STRIKE), récupération 1,3 s (LINGOT_RECOVER, dégâts ×1,5,
   *  anneau doré), recharge 1,6 à 2,2 s. */
  private aiSalleLingot(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = LINGOT_WINDUP;
      if (enemy.stateTime >= LINGOT_WINDUP) {
        const inPour = (x: number, z: number): boolean => Math.hypot(x - enemy.lockX, z - enemy.lockZ) <= LINGOT_R;
        if (this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6 && inPour(this.player.pos.x, this.player.pos.z)) {
          this.damagePlayer(LINGOT_DMG, enemy);
          this.player.addShake(0.3);
        }
        const p = this.partner;
        if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && inPour(p.pos.x, p.pos.z)) {
          p.onDamage(LINGOT_DMG * this.dmgMul(), enemy.pos.clone());
        }
        const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
        this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), LINGOT_R);
        this.fx.steam(new THREE.Vector3(enemy.lockX, gy + 0.35, enemy.lockZ), 3);
        this.audio.play('slam', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 0.85 });
        enemy.state = 'attack';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > LINGOT_STRIKE) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,3 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > LINGOT_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; attaque dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.85 });
    }
  }

  private aiSalleMoulin(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.telegraph = MOULIN_WINDUP;
      if (enemy.stateTime >= MOULIN_WINDUP) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.sweepHit = false;
        enemy.partnerSweep = false;
        this.audio.play('slam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.05 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const angle = enemy.lockX + enemy.orbitDir * MOULIN_OMEGA * enemy.stateTime;
      const gateZ = enemy.spawnPoint.z - 5.0 + 0.55;
      for (let bi = 0; bi < 2; bi++) {
        const a = angle + bi * Math.PI;
        const ux = Math.cos(a);
        const uz = Math.sin(a);
        for (let k = 0; k < MOULIN_COUNT; k++) {
          const d = (k + 0.5) * MOULIN_STEP;
          const px = enemy.pos.x + ux * d;
          const pz = enemy.pos.z + uz * d;
          if (pz < gateZ || pz > -0.4) continue;
          if (this.world.pointSolid(px, enemy.pos.y + 1.0, pz, 0.15)) continue;
          if (!enemy.sweepHit && this.player.isAlive() && Math.abs(this.player.pos.y - enemy.pos.y) < 2.6) {
            if (Math.hypot(this.player.pos.x - px, this.player.pos.z - pz) <= MOULIN_HALF) {
              enemy.sweepHit = true;
              this.damagePlayer(MOULIN_DMG, enemy);
              this.player.addShake(0.24);
            }
          }
          if (!enemy.partnerSweep) {
            const p = this.partner;
            if (p && p.alive() && Math.abs(p.pos.y - enemy.pos.y) < 2.6 && Math.hypot(p.pos.x - px, p.pos.z - pz) <= MOULIN_HALF) {
              enemy.partnerSweep = true;
              p.onDamage(MOULIN_DMG * this.dmgMul(), enemy.pos.clone());
            }
          }
        }
      }
      if (enemy.stateTime >= MOULIN_SPIN) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,3 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > MOULIN_RECOVER) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.3, 1.8);
      }
      return;
    }
    // chase : garde 8 à 13 m, orbite entre les deux ; arme ses ailes dès que la recharge est finie.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    if (enemy.attackCd <= 0 && dist < 26) {
      enemy.lockX = Math.atan2(this.player.pos.z - enemy.pos.z, this.player.pos.x - enemy.pos.x);
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.0 });
    }
  }

  /** v1.67 — CARROUSEL : ellipse du pourtour de l'arène (centre, demi-axes) mesurée depuis le point d'apparition du
   *  gardien (murs par pas de 0,5 m ; la herse fermée borne l'avant à spawn.z + 0,8 m), et angle de départ de la meule. */
  private salleEllipse(enemy: Enemy): { cx: number; cz: number; hx: number; hz: number; a0: number } {
    const c = enemy.spawnPoint;
    let back = 0;
    while (back < 24 && !this.world.pointSolid(c.x, c.y + 1.0, c.z - back - 0.5, 0.2)) back += 0.5;
    let left = 0;
    let right = 0;
    while (left < 20 && !this.world.pointSolid(c.x - left - 0.5, c.y + 1.0, c.z, 0.2)) left += 0.5;
    while (right < 20 && !this.world.pointSolid(c.x + right + 0.5, c.y + 1.0, c.z, 0.2)) right += 0.5;
    const front = c.z + 0.8;
    const rear = c.z - Math.max(4, back - 0.6);
    const cx = c.x;
    const cz = (front + rear) / 2;
    const hx = Math.max(2.0, Math.min(left, right) - 1.9);
    const hz = Math.max(2.0, (front - rear) / 2 - 1.6);
    const a0 = Math.atan2((enemy.pos.z - cz) / hz, (enemy.pos.x - cx) / hx);
    return { cx, cz, hx, hz, a0 };
  }

  // ============================================================ v1.60 — LE NOYEUR (L'ABÎME, 4-07 LE SILENCE, zone)
  // PHASE 1 tant qu'il a plus de la moitié de ses PV ; à 50 % de ses PV ou moins, CRUE (télégraphe 1,0 s,
  // cercle bleu 0x8ad8ff à liseré sombre de 1,4 à 9,0 m) le fait passer en PHASE 2 : il gagne NOYADE et sa
  // recharge passe de 1,6 à 2,2 s à 1,3 à 1,8 s. MARÉE : télégraphe 0,95 s (quatre cercles bleus à 2,4 / 4,6 /
  // 6,8 / 9,0 m), puis une onde part de lui (2,4 → 9,0 m en 1,0 s à 6,6 m/s) : 12 dégâts non parables au passage
  // du front, un seul coup, un saut (pieds à 0,85 m ou plus) l'évite. BOURBIER : quatre cercles verrouillés de
  // 1,9 m (sous le joueur puis trois autour), télégraphe 1,0 s, 11 dégâts. NOYADE (phase 2) : cercle de 3,4 m
  // sur ta position, télégraphe 1,05 s, 15 dégâts. Après chaque attaque : RÉCUPÉRATION 1,4 s (anneau doré,
  // dégâts ×1,5), puis recharge.
  private aiSalleNoyeur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const tele = enemy.nextAtk === 0 ? 0.95 : enemy.nextAtk === 2 ? 1.05 : 1.0;
      enemy.telegraph = tele;
      if (enemy.stateTime >= tele) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        if (enemy.nextAtk === 0) {
          // MARÉE : l'onde part de lui.
          enemy.curtainHit = false;
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.12, enemy.pos.z), 2.4);
          this.audio.play('slam', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.3 });
        } else if (enemy.nextAtk === 1) {
          // BOURBIER : les quatre cercles éclatent (un seul coup, 11 dégâts).
          let hit = false;
          for (let i = 0; i + 1 < enemy.volley.length; i += 2) {
            const tx = enemy.volley[i]!;
            const tz = enemy.volley[i + 1]!;
            const gy = this.world.groundAt(tx, enemy.pos.y + 1.0, tz);
            this.fx.ring(new THREE.Vector3(tx, gy + 0.15, tz), 1.9);
            this.fx.smoke(new THREE.Vector3(tx, gy + 0.6, tz), 1.6, 0.7, 0x6ad0ff);
            if (
              !hit &&
              this.player.isAlive() &&
              Math.abs(this.player.pos.y - gy) < 2.4 &&
              Math.hypot(this.player.pos.x - tx, this.player.pos.z - tz) <= 1.9
            ) {
              hit = true;
            }
          }
          if (hit) {
            enemy.dashCombo = 1;
            this.damagePlayer(11, enemy);
            this.player.addShake(0.22);
          }
          this.audio.play('slam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.72 });
        } else if (enemy.nextAtk === 2) {
          // NOYADE (phase 2) : le grand cercle sous le joueur se referme.
          const gy = this.world.groundAt(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ);
          this.fx.ring(new THREE.Vector3(enemy.lockX, gy + 0.15, enemy.lockZ), 3.4);
          this.fx.smoke(new THREE.Vector3(enemy.lockX, gy + 0.6, enemy.lockZ), 2.2, 0.9, 0x5a9aff);
          if (
            this.player.isAlive() &&
            Math.abs(this.player.pos.y - gy) < 2.4 &&
            Math.hypot(this.player.pos.x - enemy.lockX, this.player.pos.z - enemy.lockZ) <= 3.4
          ) {
            enemy.dashCombo = 1;
            this.damagePlayer(15, enemy);
            this.player.addShake(0.34);
          }
          this.audio.play('slam', { volume: 0.7, pan: this.panFor(enemy.pos), pitch: 0.5 });
        } else {
          // CRUE : passage en phase 2.
          enemy.phase = 2;
          enemy.volley.length = 0;
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.15, enemy.pos.z), 9.0);
          this.fx.sparks(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.6, enemy.pos.z), new THREE.Vector3(0, 1, 0), 18, 0x8ad8ff);
          this.audio.play('bossRoar', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 0) {
        // MARÉE : front mobile de 2,4 m à 9,0 m en 1,0 s.
        const r = 2.4 + Math.min(1, enemy.stateTime) * 6.6;
        if (
          !enemy.curtainHit &&
          this.player.isAlive() &&
          this.player.pos.y - enemy.pos.y < 0.85 &&
          Math.abs(Math.hypot(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z) - r) < 0.75
        ) {
          enemy.curtainHit = true;
          this.damagePlayer(12, enemy);
          this.player.addShake(0.26);
          this.fx.sparks(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.6, this.player.pos.z), new THREE.Vector3(0, 1, 0), 10, 0x8ad8ff);
        }
        if (enemy.stateTime >= 1.0) {
          enemy.state = 'recover';
          enemy.stateTime = 0;
        }
      } else if (enemy.stateTime >= 0.45) {
        enemy.volley.length = 0;
        enemy.state = 'recover';
        enemy.stateTime = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s : il s'ouvre, dégâts ×1,5 (voir takeDamage) ; anneau doré au sol.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
        enemy.attackCd = enemy.phase === 2 ? rand(1.3, 1.8) : rand(1.6, 2.2);
      }
      return;
    }
    // chase : il tourne autour du joueur à moyenne distance.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux * 0.8;
      dz = -uz * 0.8;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.55, dt);
    enemy.bobY = 0.2 + Math.sin(enemy.anim * 2.2) * 0.08;
    // CRUE : dès qu'il tombe à 50 % de ses PV ou moins en phase 1.
    if (enemy.phase === 1 && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.nextAtk = 3;
      enemy.volley.length = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.44 });
      return;
    }
    if (enemy.attackCd <= 0 && dist < 26) {
      this.startNoyeurAttack(enemy);
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.58 });
    }
  }

  /** v1.60 — NOYEUR : arme MARÉE (0), BOURBIER (1), ou NOYADE (2, phase 2, une chance sur trois). */
  private startNoyeurAttack(enemy: Enemy): void {
    enemy.volley.length = 0;
    enemy.state = 'windup';
    enemy.stateTime = 0;
    if (enemy.phase === 2 && Math.random() < 1 / 3) {
      enemy.nextAtk = 2;
      enemy.lockX = this.player.pos.x;
      enemy.lockZ = this.player.pos.z;
      return;
    }
    if (Math.random() < 0.5) {
      enemy.nextAtk = 0;
      return;
    }
    enemy.nextAtk = 1;
    // BOURBIER : cercle sous le joueur (borné à 14 m du gardien) + trois cercles autour, à 14 m au plus.
    let tx = this.player.pos.x;
    let tz = this.player.pos.z;
    const rx = tx - enemy.pos.x;
    const rz = tz - enemy.pos.z;
    const d = Math.hypot(rx, rz) || 1;
    if (d > 14) {
      tx = enemy.pos.x + (rx / d) * 14;
      tz = enemy.pos.z + (rz / d) * 14;
    }
    enemy.volley.push(tx, tz);
    for (let i = 0; i < 3; i++) {
      const a = Math.random() * Math.PI * 2;
      const rr = 2.2 + Math.random() * 2.2;
      let ox = tx + Math.cos(a) * rr;
      let oz = tz + Math.sin(a) * rr;
      const gx = ox - enemy.pos.x;
      const gz = oz - enemy.pos.z;
      const gd = Math.hypot(gx, gz) || 1;
      if (gd > 14) {
        ox = enemy.pos.x + (gx / gd) * 14;
        oz = enemy.pos.z + (gz / gd) * 14;
      }
      enemy.volley.push(ox, oz);
    }
  }

  /** v1.52 — SONNEUR : arme la VOLÉE DE CLOCHE dans la direction verrouillée vers le joueur. */
  private startSonneurVolley(enemy: Enemy): void {
    let dx = this.player.pos.x - enemy.pos.x;
    let dz = this.player.pos.z - enemy.pos.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.6) {
      dx = 0;
      dz = 1;
    } else {
      dx /= len;
      dz /= len;
    }
    enemy.volley = [dx, dz];
    enemy.yaw = Math.atan2(dx, dz);
    enemy.state = 'windup';
    enemy.stateTime = 0;
    enemy.nextAtk = 0;
  }

  /** v1.52 — SONNEUR : arme le GLAS (les quatre cloches de l'arène). */
  private startSonneurGlas(enemy: Enemy): void {
    enemy.volley.length = 0;
    enemy.state = 'windup';
    enemy.stateTime = 0;
    enemy.nextAtk = 1;
  }

  // CONTREPOIDS (chapitre 6, 6-09, v1.46, zone) : poids suspendu au plafond qui bascule au-dessus de la nef.
  // BALAYAGE : bande de télégraphe sur toute la largeur de la nef (0,9 s), puis le poids traverse la nef
  // (16 dégâts au passage). CHARGE : quatre points tirés dans la salle (télégraphe 0,7 s), puis les poids
  // tombent du plafond (12 dégâts chacun). Récupération 1,4 s entre deux balancements : point faible
  // découvert (dégâts ×1,5). Recharge 1,6 à 2,2 s.
  private aiSalleContrepoids(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.2);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.9 : 0.7;
      if (enemy.nextAtk === 0) {
        if (enemy.volley.length === 0) {
          const hw = this.naveHalf(enemy);
          // Bande verrouillée à la hauteur du joueur, bornée autour du gardien.
          const lz = Math.max(enemy.pos.z - 12, Math.min(enemy.pos.z + 12, this.player.pos.z));
          enemy.lockZ = lz;
          enemy.volley.push(hw, lz);
        }
        const hw = enemy.volley[0] ?? 6;
        const lz = enemy.volley[1] ?? enemy.pos.z;
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x - hw, enemy.pos.y + 0.4, lz),
          new THREE.Vector3(enemy.pos.x + hw, enemy.pos.y + 0.4, lz),
          0xffb050,
          0.12,
          0.14,
        );
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.1, enemy.pos.z), 1.4 + (enemy.stateTime / windup) * 1.0);
      } else {
        if (enemy.volley.length === 0) {
          const hw = this.naveHalf(enemy);
          for (let i = 0; i < 4; i++) {
            let tx = enemy.pos.x;
            let tz = enemy.pos.z + 3;
            for (let k = 0; k < 8; k++) {
              tx = enemy.pos.x + (Math.random() * 2 - 1) * Math.max(1.5, hw - 1.6);
              tz = enemy.pos.z + 1.0 + Math.random() * 8.5;
              if (!this.world.pointSolid(tx, enemy.pos.y + 1.0, tz, 0.5)) break;
            }
            enemy.volley.push(tx, tz);
          }
        }
        for (let i = 0; i < 4; i++) {
          const tx = enemy.volley[i * 2] ?? enemy.pos.x;
          const tz = enemy.volley[i * 2 + 1] ?? enemy.pos.z;
          this.fx.ring(new THREE.Vector3(tx, enemy.pos.y + 0.1, tz), 1.0 + (enemy.stateTime / windup) * 0.8);
        }
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        enemy.patternT = 0;
        if (enemy.nextAtk === 0) {
          this.audio.play('charge', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 1.1 });
        } else {
          for (let i = 0; i < 4; i++) {
            const tx = enemy.volley[i * 2] ?? enemy.pos.x;
            const tz = enemy.volley[i * 2 + 1] ?? enemy.pos.z;
            const gy = this.world.groundAt(tx, enemy.pos.y + 2.0, tz);
            this.spawnProjectile(new THREE.Vector3(tx, gy + 15, tz), new THREE.Vector3(0, -1, 0), 12, 13, true, 'orb', i * 0.12, 0xffb060, 1.3);
          }
          enemy.volley.length = 0;
          this.audio.play('shotgun', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.7 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.nextAtk === 0) {
        // Le poids traverse la nef de gauche à droite (ou l'inverse) en 1,4 s.
        this.moveGround(enemy, 0, 0, 0, dt);
        const hw = this.naveHalf(enemy);
        const sgn = enemy.orbitDir >= 0 ? 1 : -1;
        const prog = Math.min(1, enemy.stateTime / 1.4);
        const x = enemy.pos.x - sgn * hw + sgn * prog * 2 * hw;
        if (Math.floor(enemy.stateTime * 14) !== Math.floor((enemy.stateTime - dt) * 14)) {
          this.fx.ring(new THREE.Vector3(x, enemy.pos.y + 0.1, enemy.lockZ), 1.7);
          this.fx.steam(new THREE.Vector3(x, enemy.pos.y + 0.3, enemy.lockZ), 1);
        }
        if (enemy.dashCombo === 0 && Math.abs(this.player.pos.x - x) < 1.3 && Math.abs(this.player.pos.z - enemy.lockZ) < 1.9) {
          enemy.dashCombo = 1;
          this.damagePlayer(16, enemy);
          this.player.vel.x += sgn * 7;
          this.player.addShake(0.25);
        }
        if (enemy.stateTime > 1.4) {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.volley.length = 0;
          enemy.attackCd = rand(1.6, 2.2);
        }
        return;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.45) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.2);
      }
      return;
    }
    if (enemy.state === 'recover') {
      // 1,4 s de récupération : le point faible (le crochet sous le poids) est découvert, dégâts ×1,5.
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 1.4) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    // chase : le poids reste suspendu au-dessus de la salle et se balance doucement.
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.3;
      dz = ux * enemy.orbitDir * 0.3;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed * 0.6, dt);
    enemy.bobY = 0.24 + Math.sin(enemy.anim * 2.0) * 0.1;
    if (enemy.attackCd <= 0 && dist < 24) {
      enemy.nextAtk = Math.random() < 0.55 ? 0 : 1;
      enemy.volley.length = 0;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.55 });
    }
  }

  /** v1.46 — CONTREPOIDS : demi-largeur de la nef autour du gardien (mesure les murs par pas de 0,5 m). */
  private naveHalf(enemy: Enemy): number {
    if (enemy.nave > 0) return enemy.nave;
    let right = 0;
    while (right < 20 && !this.world.pointSolid(enemy.pos.x + right + 0.5, enemy.pos.y + 1.0, enemy.pos.z, 0.2)) right += 0.5;
    let left = 0;
    while (left < 20 && !this.world.pointSolid(enemy.pos.x - left - 0.5, enemy.pos.y + 1.0, enemy.pos.z, 0.2)) left += 0.5;
    enemy.nave = Math.max(2, Math.min(right, left));
    return enemy.nave;
  }

  // LIEN (chapitre 7, contrôle) : se téléporte près du joueur toutes les 4 s ; ATTRACTION (télégraphe
  // 0,7 s, cercle d'alerte, tire le joueur vers lui à 5,2 m/s pendant 1 s, 4 dégâts par 0,5 s) et
  // 3 orbes parables (télégraphe 0,5 s, 8 dégâts, 13 m/s).
  private aiSalleLien(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 4);
    if (enemy.state === 'windup') {
      this.moveGround(enemy, 0, 0, 0, dt);
      const windup = enemy.nextAtk === 0 ? 0.7 : 0.5;
      if (enemy.nextAtk === 0 && dist < 16 && this.canSee(enemy)) {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.5, enemy.pos.z),
          this.player.pos.clone().setY(this.player.pos.y + 1.0),
          0x9a7aff,
          0.1,
          0.08,
        );
      }
      if (enemy.stateTime >= windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.dashCombo = 0;
        if (enemy.nextAtk === 0) {
          this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.5 });
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.2, enemy.pos.z), 2.2);
        } else {
          const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.5, enemy.pos.z);
          const base = Math.atan2(this.player.pos.x - origin.x, this.player.pos.z - origin.z);
          for (let i = -1; i <= 1; i++) {
            const a = base + i * 0.18;
            this.spawnProjectile(
              origin.clone(),
              new THREE.Vector3(Math.sin(a), 0.03, Math.cos(a)).normalize(),
              8,
              13,
              true,
              'orb',
              0,
              0x9a7aff,
              1.15,
            );
          }
          this.audio.play('shotgun', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 1.1 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 0) {
        const dx = enemy.pos.x - this.player.pos.x;
        const dz = enemy.pos.z - this.player.pos.z;
        const d = Math.hypot(dx, dz);
        if (enemy.stateTime < 1.0 && d > 1.8 && d < 15 && this.canSee(enemy) && !this.player.dashing) {
          const nx = this.player.pos.x + (dx / d) * 5.2 * dt;
          const nz = this.player.pos.z + (dz / d) * 5.2 * dt;
          if (!this.world.pointSolid(nx, this.player.pos.y + 0.9, nz, 0.34)) {
            this.player.pos.x = nx;
            this.player.pos.z = nz;
          }
          if (Math.floor(enemy.stateTime * 14) !== Math.floor((enemy.stateTime - dt) * 14)) {
            this.fx.tracer(
              new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.5, enemy.pos.z),
              this.player.pos.clone().setY(this.player.pos.y + 1.1),
              0x9a7aff,
              0.16,
              0.09,
            );
          }
          if (Math.floor(enemy.stateTime / 0.5) > enemy.dashCombo) {
            enemy.dashCombo = Math.floor(enemy.stateTime / 0.5);
            this.damagePlayer(4, enemy);
            this.fx.sparks(this.player.pos.clone().setY(this.player.pos.y + 1.1), new THREE.Vector3(0, 1, 0), 5, 0x9a7aff);
          }
        }
        if (enemy.stateTime > 1.0) {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.attackCd = rand(2.0, 2.6);
        }
      } else if (enemy.stateTime > 0.4) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.4, 2.0);
      }
      return;
    }
    if (enemy.state === 'recover') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.5) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }
    enemy.specialCd -= dt;
    if (enemy.specialCd <= 0 && dist > 4) {
      enemy.specialCd = 4;
      const a = rand(0, Math.PI * 2);
      const nx = this.player.pos.x + Math.sin(a) * 7;
      const nz = this.player.pos.z + Math.cos(a) * 7;
      const gy = this.world.groundAt(nx, this.player.pos.y + 2, nz);
      if (gy > -20 && !this.world.pointSolid(nx, gy + 1.0, nz, 0.6)) {
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.2, enemy.pos.z), 1.8);
        enemy.pos.set(nx, gy, nz);
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.2, enemy.pos.z), 2.2);
        this.fx.steam(enemy.pos.clone(), 6);
        this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.4 });
        return;
      }
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 10) {
      dx = ux;
      dz = uz;
    } else if (dist < 6) {
      dx = -ux;
      dz = -uz;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.salle.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.8) * 0.07;
    if (enemy.attackCd <= 0 && dist < 16 && this.canSee(enemy)) {
      enemy.nextAtk = dist > 5 && Math.random() < 0.6 ? 0 : 1;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.65 });
    }
  }

  private aiAimant(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 5);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      enemy.telegraph = 0.8;
      enemy.bobY = Math.sin(enemy.stateTime * 26) * 0.05;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (Math.floor(enemy.stateTime * 10) !== Math.floor((enemy.stateTime - dt) * 10)) {
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.3, enemy.pos.z), 1.4 + (enemy.stateTime / 0.8) * 2.2);
      }
      if (enemy.stateTime > 0.8) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.patternT = 0;
        this.audio.play('charge', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.7 });
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      enemy.bobY = Math.sin(enemy.anim * 10) * 0.04;
      const visible = dist <= 16 && this.canSee(enemy);
      if (!visible || dist < 2.4 || enemy.stateTime > 2.4) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.8);
        enemy.bobY = 0;
        this.audio.play('click', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 0.7 });
        return;
      }
      // Champ magnétique : le joueur est tiré vers l'Aimant à vitesse constante.
      const nx = (enemy.pos.x - this.player.pos.x) / dist;
      const nz = (enemy.pos.z - this.player.pos.z) / dist;
      const pull = 3.4 * dt;
      const px = this.player.pos.x + nx * pull;
      const pz = this.player.pos.z + nz * pull;
      if (!this.world.pointSolid(px, this.player.pos.y + 0.9, pz, 0.34)) {
        this.player.pos.x = px;
        this.player.pos.z = pz;
      }
      if (Math.floor(enemy.stateTime * 12) !== Math.floor((enemy.stateTime - dt) * 12)) {
        this.fx.tracer(
          new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.3, enemy.pos.z),
          this.player.pos.clone().setY(this.player.pos.y + 1.1),
          0xffe070,
          0.18,
          0.09,
        );
      }
      if (enemy.stateTime >= enemy.patternT + 0.5) {
        enemy.patternT += 0.5;
        this.damagePlayer(4, enemy);
        this.fx.sparks(this.player.pos.clone().setY(this.player.pos.y + 1.1), new THREE.Vector3(0, 1, 0), 5, 0xffe070);
        this.audio.play('beam', { volume: 0.3, pan: this.panFor(enemy.pos), pitch: 0.9 });
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 12) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.aimant.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 3) * 0.06;
    if (enemy.attackCd <= 0 && dist < 16 && dist > 3 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 0.6 });
    }
  }

  // CARILLON (v1.22) : télégraphie puis émet un anneau de choc qui grandit au sol (onde circulaire
  // turquoise) ; saute ou dash pour le franchir.
  private aiCarillon(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 5);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      enemy.telegraph = 0.65;
      enemy.bobY = Math.sin(enemy.stateTime * 32) * 0.06;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (Math.floor(enemy.stateTime * 10) !== Math.floor((enemy.stateTime - dt) * 10)) {
        this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.1, enemy.pos.z), 1.0 + (enemy.stateTime / 0.65) * 1.6);
      }
      if (enemy.stateTime > 0.65) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
        this.spawnWave(enemy.pos.x, gy, enemy.pos.z, 12, 9.5, 11, 0x5af0e0);
        this.audio.play('rushTier', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.5 });
        this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.12, enemy.pos.z), 2.4);
      }
      return;
    }
    if (enemy.state === 'attack') {
      if (enemy.stateTime > 0.3) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(2.8, 3.8);
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.7) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 13) {
      dx = ux;
      dz = uz;
    } else if (dist < 8) {
      dx = -ux;
      dz = -uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.4;
      dz = ux * enemy.orbitDir * 0.4;
    }
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, CFG.carillon.speed, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.6) * 0.06;
    if (enemy.attackCd <= 0 && dist < 15 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.audio.play('click', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.1 });
    }
  }

  // SENTINELLE (v1.22, mini-boss de salle) : gardienne lente et massive. Deux attaques télégraphiées
  // alternées : FRAPPE SISMIQUE (deux anneaux de choc successifs autour d'elle, à sauter ou dasher)
  // et SALVE EN ÉVENTAIL (cinq orbes lents parryables). Ne bloque pas le portail, n'est pas un boss.
  private aiSentinelle(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.6);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      const windup = enemy.nextAtk === 0 ? 0.9 : 0.8;
      enemy.telegraph = windup;
      enemy.bobY = Math.sin(enemy.stateTime * 30) * 0.035;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (Math.floor(enemy.stateTime * 10) !== Math.floor((enemy.stateTime - dt) * 10)) {
        if (enemy.nextAtk === 0) {
          this.fx.ring(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 0.1, enemy.pos.z), 1.6 + (enemy.stateTime / 0.9) * 2.2);
        } else {
          const muzzle = new THREE.Vector3(
            enemy.pos.x + Math.sin(enemy.yaw) * 0.9,
            enemy.pos.y + 1.2,
            enemy.pos.z + Math.cos(enemy.yaw) * 0.9,
          );
          this.fx.ring(muzzle, 0.5 + (enemy.stateTime / 0.8) * 0.9);
        }
      }
      if (enemy.stateTime > windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.patternCount = 0;
        enemy.bobY = 0;
        if (enemy.nextAtk === 0) {
          const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
          this.spawnWave(enemy.pos.x, gy, enemy.pos.z, 8.5, 8.5, 14, 0xffb050);
          this.audio.play('slam', { volume: 0.9, pan: this.panFor(enemy.pos), pitch: 0.7 });
          this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.12, enemy.pos.z), 3.2);
          this.player.addShake(0.35);
        } else {
          // Salve en éventail : cinq orbes lents, parryables.
          const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.2, enemy.pos.z);
          const base = Math.atan2(this.player.pos.x - origin.x, this.player.pos.z - origin.z);
          for (let i = -2; i <= 2; i++) {
            const a = base + i * 0.16;
            const dir = new THREE.Vector3(Math.sin(a), 0.06 - Math.abs(i) * 0.02, Math.cos(a)).normalize();
            this.spawnProjectile(origin.clone(), dir, 8, 11, true, 'orb', 0, 0xffc040, 1.15);
          }
          this.audio.play('shotgun', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.8 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 0) {
        // Deuxième anneau, décalé de 0,45 s.
        if (enemy.patternCount === 0 && enemy.stateTime >= 0.45) {
          enemy.patternCount = 1;
          const gy = this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z);
          this.spawnWave(enemy.pos.x, gy, enemy.pos.z, 8.5, 8.5, 14, 0xffb050);
          this.audio.play('slam', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 0.8 });
          this.fx.ring(new THREE.Vector3(enemy.pos.x, gy + 0.12, enemy.pos.z), 3.2);
        }
        if (enemy.stateTime > 1.0) {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.attackCd = rand(1.7, 2.5);
          enemy.nextAtk = 1;
        }
      } else if (enemy.stateTime > 0.3) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.attackCd = rand(1.6, 2.4);
        enemy.nextAtk = 0;
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 1.1) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist > 8) {
      dx = ux;
      dz = uz;
    } else if (dist < 4) {
      dx = -ux * 0.5;
      dz = -uz * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.8, dz + sep.z * 0.8, CFG.sentinelle.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 3.2)) * 0.04;
    if (enemy.attackCd <= 0 && dist < 14 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      enemy.patternCount = 0;
      this.audio.play('charge', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: enemy.nextAtk === 0 ? 0.55 : 1.0 });
    }
  }

  // FONDEUR (v1.24, espèce du chapitre 7 — La Porte de Cuivre) : ouvrier-fondeur qui tient 9 à 13 m et
  // projette deux giclées de cuivre en fusion (télégraphe 0,6 s : deux cercles au sol, 10 dégâts
  // chacune, parables, 1,6 m d'écart). Reculer sous 9 m, avancer au-delà de 13 m, tourner entre les deux.
  private aiFondeur(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 7);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.45) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.telegraph = 0.6;
      enemy.parryWindow = false;
      enemy.bobY = Math.sin(enemy.stateTime * 26) * 0.04;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.6) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        enemy.bobY = 0;
        for (let i = 0; i < 2; i++) {
          const tx = enemy.volley[i * 2] ?? this.player.pos.x;
          const tz = enemy.volley[i * 2 + 1] ?? this.player.pos.z;
          this.spawnProjectile(new THREE.Vector3(tx, this.player.pos.y + 16, tz), new THREE.Vector3(0, -1, 0), 10, 15, true, 'orb', 0, 0xff9a4a, 1.0);
        }
        this.audio.play('slam', { volume: 0.4, pan: this.panFor(enemy.pos), pitch: 1.5 });
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.55) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    let dx = 0;
    let dz = 0;
    if (dist > 0.001) {
      const ux = (this.player.pos.x - enemy.pos.x) / dist;
      const uz = (this.player.pos.z - enemy.pos.z) / dist;
      if (dist < 9) {
        dx = -ux;
        dz = -uz;
      } else if (dist > 13) {
        dx = ux;
        dz = uz;
      } else {
        dx = -uz * enemy.orbitDir * 0.7;
        dz = ux * enemy.orbitDir * 0.7;
      }
    }
    const spd = CFG.fondeur.speed * this.speedMul() * (dist < 9 ? 1.2 : 1);
    const bx = enemy.pos.x;
    const bz = enemy.pos.z;
    this.moveGround(enemy, dx + sep.x * 0.6, dz + sep.z * 0.6, spd, dt);
    if (dist < 9 && Math.hypot(enemy.pos.x - bx, enemy.pos.z - bz) < spd * dt * 0.25) enemy.orbitDir *= -1;
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 5)) * 0.035;
    if (enemy.attackCd <= 0 && dist < 22) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      const px = this.player.pos.x + this.player.vel.x * 0.25;
      const pz = this.player.pos.z + this.player.vel.z * 0.25;
      const a = Math.random() * Math.PI * 2;
      enemy.volley = [px, pz, px + Math.cos(a) * 1.6, pz + Math.sin(a) * 1.6];
      this.audio.play('charge', { volume: 0.35, pan: this.panFor(enemy.pos), pitch: 1.4 });
    }
  }

  // SENTINELLE TIREUSE (v1.23, mini-boss de salle, variante à distance) : garde ses distances (recule sous
  // 9 m, avance au-delà de 14 m, tourne entre les deux) et alterne deux attaques télégraphiées :
  // VISÉE PERFORANTE (télégraphe 0,9 s au point verrouillé + trait, puis un projectile rapide parable,
  // 12 dégâts) et PLUIE DE BOULETS (télégraphe 0,8 s, trois cercles au sol autour du joueur, puis trois
  // orbes parables qui tombent du plafond à 0,22 s d'écart, 8 dégâts chacune). Mêmes PV et mêmes
  // règles que la brute ; les dégâts au coéquipier passent par les projectiles et les ondes existants.
  private aiSentinelleTireuse(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.4);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      const windup = enemy.nextAtk === 0 ? 0.9 : 0.8;
      enemy.telegraph = windup;
      enemy.bobY = Math.sin(enemy.stateTime * 30) * 0.035;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (Math.floor(enemy.stateTime * 10) !== Math.floor((enemy.stateTime - dt) * 10)) {
        if (enemy.nextAtk === 0) {
          // Visée perforante : trait et anneau qui se resserrent sur le point verrouillé.
          const muzzle = new THREE.Vector3(
            enemy.pos.x + Math.sin(enemy.yaw) * 0.9,
            enemy.pos.y + 1.3,
            enemy.pos.z + Math.cos(enemy.yaw) * 0.9,
          );
          this.fx.ring(new THREE.Vector3(enemy.lockX, enemy.pos.y + 0.1, enemy.lockZ), 1.6 - (enemy.stateTime / 0.9) * 0.7);
          this.fx.tracer(muzzle, new THREE.Vector3(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ), 0xff8a4a, 0.14, 0.05);
          this.audio.play('click', { volume: 0.3, pan: this.panFor(enemy.pos), pitch: 1.3 });
        } else {
          for (let i = 0; i < 3; i++) {
            this.fx.ring(new THREE.Vector3(enemy.volley[i * 2] ?? enemy.pos.x, enemy.pos.y + 0.1, enemy.volley[i * 2 + 1] ?? enemy.pos.z), 1.4 + (enemy.stateTime / 0.8) * 0.5);
          }
          this.audio.play('click', { volume: 0.3, pan: this.panFor(enemy.pos), pitch: 1.0 });
        }
      }
      if (enemy.stateTime > windup) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.patternCount = 0;
        enemy.patternT = 0;
        enemy.bobY = 0;
        if (enemy.nextAtk === 0) {
          const muzzle = new THREE.Vector3(
            enemy.pos.x + Math.sin(enemy.yaw) * 0.9,
            enemy.pos.y + 1.3,
            enemy.pos.z + Math.cos(enemy.yaw) * 0.9,
          );
          const dir = new THREE.Vector3(enemy.lockX, enemy.pos.y + 1.0, enemy.lockZ).sub(muzzle).normalize();
          this.spawnProjectile(muzzle, dir, 12, 38, true, 'orb', 0, 0xff8a4a, 0.9);
          this.audio.play('railFire', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.35 });
        } else {
          this.audio.play('charge', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
        }
      }
      return;
    }
    if (enemy.state === 'attack') {
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.nextAtk === 0) {
        if (enemy.stateTime > 0.28) {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.attackCd = rand(1.6, 2.3);
          enemy.nextAtk = 1;
        }
      } else {
        // Pluie de boulets : trois orbes parables tombent du plafond sur les points verrouillés.
        while (enemy.patternCount < 3 && enemy.stateTime >= enemy.patternCount * 0.22) {
          const i = enemy.patternCount;
          const tx = enemy.volley[i * 2] ?? enemy.pos.x;
          const tz = enemy.volley[i * 2 + 1] ?? enemy.pos.z;
          this.spawnProjectile(new THREE.Vector3(tx, enemy.pos.y + 16, tz), new THREE.Vector3(0, -1, 0), 8, 13, true, 'orb', 0, 0xffb050, 1.0);
          enemy.patternCount++;
        }
        if (enemy.stateTime > 0.95) {
          enemy.state = 'recover';
          enemy.stateTime = 0;
          enemy.attackCd = rand(1.7, 2.4);
          enemy.nextAtk = 0;
        }
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 1.15) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist < 9) {
      dx = -ux;
      dz = -uz;
    } else if (dist > 14) {
      dx = ux;
      dz = uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.45;
      dz = ux * enemy.orbitDir * 0.45;
    }
    this.moveGround(enemy, dx + sep.x * 0.8, dz + sep.z * 0.8, CFG.sentinelle.speed * (dist < 9 ? 1.15 : 1), dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 3.2)) * 0.04;
    if (enemy.attackCd <= 0 && dist < 18 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      enemy.patternCount = 0;
      if (enemy.nextAtk === 0) {
        enemy.lockX = this.player.pos.x;
        enemy.lockZ = this.player.pos.z;
      } else {
        const px = this.player.pos.x + this.player.vel.x * 0.2;
        const pz = this.player.pos.z + this.player.vel.z * 0.2;
        const a0 = Math.random() * Math.PI * 2;
        enemy.volley = [];
        for (let i = 0; i < 3; i++) {
          const a = a0 + (i / 3) * Math.PI * 2;
          enemy.volley.push(px + Math.cos(a) * 1.8, pz + Math.sin(a) * 1.8);
        }
      }
      this.audio.play('charge', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: enemy.nextAtk === 0 ? 1.3 : 0.9 });
    }
  }

  // SENTINELLE ZONE (v1.24, troisième sentinelle) : garde 7 à 12 m, télégraphie un cercle de 2,6 m au
  // point verrouillé (0,9 s) puis y pose un CHAMP DE FORCE temporaire (4 s) : il ralentit (×0,65) et
  // brûle (6 dégâts toutes les 0,6 s) quiconque s'y tient. Deux champs actifs au plus ; aucun
  // collider n'est créé : le champ ne bloque ni les déplacements, ni le portail, ni la porte de boss.
  private aiSentinelleZone(enemy: Enemy, dt: number, dist: number): void {
    this.facePlayer(enemy, dt, 2.4);
    if (enemy.state === 'spawn') {
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    if (enemy.state === 'windup') {
      enemy.parryWindow = false;
      enemy.telegraph = 0.6;
      this.moveGround(enemy, 0, 0, 0, dt);
      if (enemy.stateTime > 0.9) {
        enemy.state = 'recover';
        enemy.stateTime = 0;
        this.plantZoneField(enemy);
        enemy.attackCd = rand(1.8, 2.6);
      }
      return;
    }
    if (enemy.state === 'recover') {
      if (enemy.stateTime > 0.6) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      this.moveGround(enemy, 0, 0, 0, dt);
      return;
    }
    const sep = this.separation(enemy);
    const ux = dist > 0.001 ? (this.player.pos.x - enemy.pos.x) / dist : 0;
    const uz = dist > 0.001 ? (this.player.pos.z - enemy.pos.z) / dist : 0;
    let dx = 0;
    let dz = 0;
    if (dist < 7) {
      dx = -ux;
      dz = -uz;
    } else if (dist > 12) {
      dx = ux;
      dz = uz;
    } else {
      dx = -uz * enemy.orbitDir * 0.5;
      dz = ux * enemy.orbitDir * 0.5;
    }
    this.moveGround(enemy, dx + sep.x * 0.8, dz + sep.z * 0.8, CFG.sentinelle.speed, dt);
    enemy.bobY = Math.abs(Math.sin(enemy.anim * 3.2)) * 0.04;
    if (enemy.attackCd <= 0 && dist < 16 && this.canSee(enemy)) {
      enemy.state = 'windup';
      enemy.stateTime = 0;
      // Point verrouillé : la position du joueur, ramenée à 8 m au plus de la sentinelle.
      let tx = this.player.pos.x - enemy.pos.x;
      let tz = this.player.pos.z - enemy.pos.z;
      const len = Math.hypot(tx, tz);
      if (len > 8) {
        tx = (tx / len) * 8;
        tz = (tz / len) * 8;
      }
      enemy.lockX = enemy.pos.x + tx;
      enemy.lockZ = enemy.pos.z + tz;
      this.audio.play('charge', { volume: 0.55, pan: this.panFor(enemy.pos), pitch: 0.8 });
    }
  }

  // v1.24 — Pose le champ de force de la Sentinelle zone au point verrouillé (2 actifs au plus).
  // v1.29 — options (rayon, durée, dégâts, couleur) pour le piège au sol de la SOURICIÈRE.
  private plantZoneField(enemy: Enemy, opts?: { r?: number; dur?: number; dmg?: number; color?: number }): void {
    let f = this.zoneFields.find((z) => !z.active);
    if (!f) {
      if (this.zoneFields.length >= 3) {
        f = this.zoneFields.reduce((a, b) => (a.t / a.dur > b.t / b.dur ? a : b));
      } else {
        if (!this.zoneGeo) this.zoneGeo = new THREE.RingGeometry(0.86, 1, 48);
        const mat = new THREE.MeshBasicMaterial({ color: 0x8affd0, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false });
        const mesh = new THREE.Mesh(this.zoneGeo, mat);
        mesh.rotation.x = -Math.PI / 2;
        mesh.visible = false;
        mesh.frustumCulled = false;
        this.scene.add(mesh);
        f = { active: false, ownerId: 0, x: 0, z: 0, r: 2.6, t: 0, dur: 4, hitP: 0, hitM: 0, dmg: 6, color: 0x8affd0, mesh };
        this.zoneFields.push(f);
      }
    }
    const actives = this.zoneFields.filter((z) => z.active && z !== f);
    if (actives.length >= 2) {
      const old = actives.reduce((a, b) => (a.t > b.t ? a : b));
      old.active = false;
      if (old.mesh) old.mesh.visible = false;
    }
    f.active = true;
    f.ownerId = enemy.id;
    f.x = enemy.lockX;
    f.z = enemy.lockZ;
    f.r = opts?.r ?? 2.6;
    f.t = 0;
    f.dur = opts?.dur ?? 4;
    f.hitP = 0;
    f.hitM = 0;
    f.dmg = opts?.dmg ?? 6;
    f.color = opts?.color ?? 0x8affd0;
    if (f.mesh) {
      f.mesh.position.set(f.x, 0.12, f.z);
      f.mesh.scale.set(f.r, f.r, 1);
      (f.mesh.material as THREE.MeshBasicMaterial).color.setHex(f.color);
      f.mesh.visible = true;
    }
    this.fx.ring(new THREE.Vector3(f.x, 0.4, f.z), f.r);
    this.audio.play('slam', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 1.3 });
  }

  // v1.24 — Champs de force de la Sentinelle zone : durée, pulsation, dégâts au joueur et au coéquipier.
  private updateZoneFields(dt: number): void {
    if (this.netGuest) return;
    for (const f of this.zoneFields) {
      if (!f.active) continue;
      f.t += dt;
      if (f.mesh) {
        const pulse = 1 + Math.sin(f.t * 9) * 0.03;
        f.mesh.scale.set(f.r * pulse, f.r * pulse, 1);
        const m = f.mesh.material as THREE.MeshBasicMaterial;
        m.opacity = 0.85 * Math.max(0.25, 1 - f.t / f.dur);
        m.color.setHex(f.t > f.dur - 0.7 ? 0xffe6a8 : f.color);
      }
      if (f.t >= f.dur) {
        f.active = false;
        if (f.mesh) f.mesh.visible = false;
        continue;
      }
      f.hitP = Math.max(0, f.hitP - dt);
      f.hitM = Math.max(0, f.hitM - dt);
      if (f.hitP <= 0 && this.player.isAlive() && Math.hypot(this.player.pos.x - f.x, this.player.pos.z - f.z) <= f.r) {
        f.hitP = 0.6;
        this.player.takeDamage(f.dmg * this.dmgMul(), new THREE.Vector3(f.x, 0.3, f.z));
      }
      const p = this.partner;
      if (p && p.alive() && f.hitM <= 0 && Math.hypot(p.pos.x - f.x, p.pos.z - f.z) <= f.r) {
        f.hitM = 0.6;
        p.onDamage(f.dmg * this.dmgMul(), new THREE.Vector3(f.x, 0.3, f.z));
      }
    }
  }

  /** v1.24 — Sentinelle zone : multiplicateur de vitesse du joueur (0,65 dans un champ actif, sinon 1). */
  public zoneFieldSlow(x: number, z: number): number {
    let mul = 1;
    for (const f of this.zoneFields) {
      if (!f.active) continue;
      if (Math.hypot(x - f.x, z - f.z) <= f.r) mul = Math.min(mul, 0.65);
    }
    // v1.47 — LE TISSERAND : un fil traversé ralentit le joueur de moitié pendant 1,5 s.
    if (this.wireSlowT > 0) mul = Math.min(mul, 0.5);
    // v1.58 — L'ENRAYEUR : un joueur enrayé avance à ×0,45 pendant 3,0 s.
    if (this.gripSlowT > 0) mul = Math.min(mul, 0.45);
    // v1.47 — LE SOUPIRAIL : une flaque de givre ralentit le joueur de moitié (sans dégâts).
    for (const e of this.list) {
      if (!e.alive || e.type !== 'salle' || e.variant !== 'soupirail') continue;
      for (let i = 0; i + 6 < e.puddles.length; i += 7) {
        if (
          Math.hypot(x - e.puddles[i]!, z - e.puddles[i + 1]!) <= e.puddles[i + 2]! ||
          Math.hypot(x - e.puddles[i + 3]!, z - e.puddles[i + 4]!) <= e.puddles[i + 5]!
        ) {
          mul = Math.min(mul, 0.5);
        }
      }
    }
    // v1.70 — LA GLU : une flaque de colle ralentit le joueur de moitié (sans dégâts).
    for (const e of this.list) {
      if (!e.alive || e.type !== 'glu') continue;
      for (let i = 0; i + 6 < e.puddles.length; i += 7) {
        if (Math.hypot(x - e.puddles[i]!, z - e.puddles[i + 1]!) <= e.puddles[i + 2]!) mul = Math.min(mul, 0.5);
      }
    }
    return mul;
  }

  // v1.23 — COOP : anneaux au sol à dessiner chez l'invité pour un ennemi ([x, y, z, rayon, couleur]).
  // Cercles de télégraphe en cours (Fouisseur, Aimant, Carillon, Sentinelle brute et tireuse).
  // v1.60 : ajoute l'anneau doré du RENFORT du CHANTRE sous tout ennemi renforcé (signe visuel lisible en jeu et en coop).
  private groundRings(e: Enemy): number[][] {
    const out = this.groundRingsBase(e);
    if (e.renfort > 0 && e.alive) {
      const r2 = (n: number): number => Math.round(n * 100) / 100;
      out.unshift([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(e.radius + 0.45), 0xffe070, 1]);
      if (out.length > 10) out.length = 10;
    }
    return out;
  }

  private groundRingsBase(e: Enemy): number[][] {
    const out: number[][] = [];
    const r2 = (n: number): number => Math.round(n * 100) / 100;
    // v1.24 — Boss : pluie de cuivre du Métamorphe (cercles ciblés) et cercle d'invocation de l'Invocateur.
    if (e.boss) {
      if (e.bossKind === 'metamorphe' && e.patternActive) {
        for (let i = 0; i < e.patternCount; i++) {
          out.push([r2(e.volley[i * 2] ?? 0), r2(this.bossGround(e) + 0.1), r2(e.volley[i * 2 + 1] ?? 0), 2.2, 0xff9a4a]);
        }
      } else if (e.bossKind === 'invocateur' && e.patternActive) {
        out.push([r2(e.pos.x), r2(this.bossGround(e) + 0.1), r2(e.pos.z), 4.0, 0xffb050]);
      }
      return out.slice(0, 4);
    }
    // v1.24 — Sentinelle zone : cercle de télégraphe pendant la visée, puis anneaux des champs actifs.
    if (e.type === 'sentinelle' && e.variant === 'zone') {
      if (e.state === 'windup') out.push([r2(e.lockX), r2(e.pos.y + 0.1), r2(e.lockZ), 2.6, 0x8affd0]);
      for (const f of this.zoneFields) {
        if (f.active && f.ownerId === e.id) out.push([r2(f.x), 0.1, r2(f.z), f.r, f.t > f.dur - 0.7 ? 0xffe6a8 : 0x8affd0]);
      }
      return out.slice(0, 4);
    }
    if (e.type === 'souriciere') {
      if (e.state === 'windup') {
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), 2.0, 0xffb040]);
      }
      for (const f of this.zoneFields) {
        if (f.active && f.ownerId === e.id) out.push([r2(f.x), 0.1, r2(f.z), f.r, f.t > f.dur - 0.7 ? 0xffe6a8 : f.color]);
      }
      return out.slice(0, 4);
    }
    if (e.type === 'salle' && e.variant === 'lien' && e.state === 'attack' && e.nextAtk === 0) {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 14, 0x9a7aff]);
      return out;
    }
    // v1.34 — ŒIL DE LA FAILLE : la bande du REGARD en télégraphe (quatre cercles cyan le long de la bande).
    if (e.type === 'salle' && e.variant === 'faille') {
      if (e.failleBlind <= 0 && e.state === 'windup') {
        for (let k = 0; k < 4; k++) {
          out.push([r2(e.pos.x + (k - 1.5) * 4.8), r2(e.pos.y + 0.1), r2(e.lockZ), 1.65, 0x45f0d0]);
        }
      }
      return out.slice(0, 4);
    }
    // v1.32 — REMPART (anneau de charge qui se referme, puis anneau de surchauffe ouvert) et VENTOUSE (cercle de saut).
    if (e.type === 'rempart') {
      if (e.state === 'windup') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(2.2 - Math.min(1, e.stateTime / 1.4) * 1.4), 0x7ad8ff]);
      } else if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.2 + Math.min(1, e.stateTime / 1.7) * 0.8), 0xffe08a]);
      }
      return out;
    }
    if (e.type === 'ventouse') {
      if (e.state === 'windup') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.2 + Math.min(1, e.stateTime / 0.35) * 2.2), 0xffe070]);
      }
      return out;
    }
    // v1.44 — GUETTEUR (cercle bleu de tir), BOURRON (anneau de coup de sac) et CROCHETEUR (cercle du croc).
    if (e.type === 'guetteur' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.7 + Math.min(1, e.stateTime / 0.7) * 0.6), 0x8ab4ff]);
      return out;
    }
    if (e.type === 'bourron' && e.state === 'windup') {
      const reach = e.gen === 1 ? 2.4 : 2.8;
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.8 + Math.min(1, e.stateTime / 0.6) * (reach - 0.8)), 0xe07aa8]);
      return out;
    }
    if (e.type === 'crocheteur' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.2 + Math.min(1, e.stateTime / 0.55) * 2.4), 0xffa050]);
      return out;
    }
    // v1.46 — RIVETEUR (cercle bleu clair de rafale), BASCULEUR (cercle violet de coup) et CLAIRON (cercle bleu pâle d'onde).
    if (e.type === 'riveteur' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.9 + Math.min(1, e.stateTime / 0.6) * 0.8), 0x9ad8ff]);
      return out;
    }
    if (e.type === 'basculeur' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.9 + Math.min(1, e.stateTime / 0.55) * 1.8), 0xff8ae0]);
      return out;
    }
    if (e.type === 'clairon' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.0 + Math.min(1, e.stateTime / 0.7) * 1.2), 0x9ae0ff]);
      return out;
    }
    // v1.47 — REPIQUEUR (cercle vert pâle du trait), LA SOUFFLERIE (cône : trois cercles le long de l'axe),
    // LE CLOU (cercle rouge de 2,6 m) et LE TISSERAND (six cercles le long du fil en pose, puis des fils actifs).
    if (e.type === 'repiqueur' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.7 + Math.min(1, e.stateTime / 0.45) * 0.6), 0xa8ffb0]);
      return out;
    }
    if (e.type === 'soufflerie' && e.state === 'windup') {
      for (let i = 1; i <= 3; i++) {
        const d = (9 * i) / 3;
        out.push([r2(e.pos.x + e.coneDirX * d), r2(e.pos.y + 0.1), r2(e.pos.z + e.coneDirZ * d), r2((5.5 * i) / 3), 0xffb050]);
      }
      return out;
    }
    if (e.type === 'clou' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.6 + Math.min(1, e.stateTime / 0.8) * 2.0), 0xff4a3a]);
      return out;
    }
    if (e.type === 'tisserand') {
      const lines: number[][] = [];
      if (e.state === 'windup' && e.wireDraft.length === 4) lines.push(e.wireDraft);
      for (let i = 0; i + 3 < e.wires.length; i += 4) lines.push(e.wires.slice(i, i + 4));
      if (lines.length > 0) {
        const per = lines.length === 1 ? 6 : 3;
        for (const w of lines) {
          for (let i = 1; i <= per; i++) {
            const t = i / (per + 1);
            out.push([r2(w[0]! + (w[2]! - w[0]!) * t), r2(e.pos.y + 0.1), r2(w[1]! + (w[3]! - w[1]!) * t), 0.55, e.state === 'windup' ? 0xff9ae0 : 0xe8d8ff]);
          }
        }
        return out;
      }
    }
    // v1.48 — LA PRIEURE (cercle doré de son soin), LE VOLANT (rayon turquoise armé puis en rotation, moyeu sûr),
    // LE SCELLEUR (sceau doré sous le joueur) et LA COULÉE (taches de métal fondu).
    if (e.type === 'prieure' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.9 + Math.min(1, e.stateTime / 0.9) * 0.9), 0xffe090]);
      return out;
    }
    if (e.type === 'volant' && (e.state === 'windup' || e.state === 'attack')) {
      for (let i = 1; i <= 4; i++) {
        const d = (14 * i) / 4;
        out.push([r2(e.pos.x + Math.cos(e.sweepAngle) * d), r2(e.pos.y + 0.1), r2(e.pos.z + Math.sin(e.sweepAngle) * d), 0.6, 0x7ae0ff]);
      }
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 1.3, 0x7ae0ff]);
      return out;
    }
    if (e.type === 'sceleur' && e.sealT > 0) {
      out.push([r2(e.sealX), r2(e.pos.y + 0.1), r2(e.sealZ), 1.0, 0xffd070]);
      return out;
    }
    if (e.type === 'coulee' && e.trail.length > 0) {
      for (let i = 0; i + 2 < e.trail.length; i += 3) out.push([r2(e.trail[i]!), r2(e.pos.y + 0.1), r2(e.trail[i + 1]!), 0.85, 0xff7a30]);
      return out;
    }
    // v1.51 — LE RÉPÉTEUR (cercle violet sur le passé du joueur, 1,2 s plus tôt), LE PERFORATEUR (cercle ivoire
    // à ses pieds), L'ACCUMULATEUR (cercle ambre qui grandit avec la salve) et LE GRAVEUR (croix de cuivre, neuf cercles).
    if (e.type === 'repeteur' && e.state === 'windup') {
      const past = this.playerPast(1.2);
      out.push([r2(past.x), r2(e.pos.y + 0.1), r2(past.z), 2.0, 0xb46cff]);
      return out;
    }
    if (e.type === 'perforateur' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.9 + Math.min(1, e.stateTime / 0.75) * 0.7), 0xfff0c0]);
      return out;
    }
    if (e.type === 'accumulateur' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.8 + Math.min(5, e.salvo + 1) * 0.26), 0xffc050]);
      return out;
    }
    if (e.type === 'graveur' && e.state === 'windup') {
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ) + 0.1;
      for (let k = -2; k <= 2; k++) out.push([r2(e.lockX + k * 1.8), r2(gy), r2(e.lockZ), 0.9, 0xffb050]);
      for (const k of [-2, -1, 1, 2]) out.push([r2(e.lockX), r2(gy), r2(e.lockZ + k * 1.8), 0.9, 0xffb050]);
      return out;
    }
    // v1.53 — LE BALAYEUR (rideau de courant : six cercles turquoise sur la largeur de la salle, à sa ligne de départ
    // puis au front mobile) et LA CLOISON (cercle cuivre de la cloison à venir, à 2,6 m devant elle).
    if (e.type === 'balayeur' && (e.state === 'windup' || e.state === 'attack')) {
      const fz = e.state === 'windup' ? e.lockZ : e.lockZ + Math.min(3.2, e.stateTime) * 9.5;
      for (const dx of [-8, -4.8, -1.6, 1.6, 4.8, 8]) out.push([r2(e.pos.x + dx), r2(e.pos.y + 0.1), r2(fz), 1.3, 0x7af0e0]);
      return out;
    }
    if (e.type === 'cloison' && e.state === 'windup') {
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), 1.4, 0xffb050]);
      return out;
    }
    // v1.54 — LE MIROIR (cercle doré à ses pieds et trois cercles dorés le long de la ligne vers le joueur pendant
    // l'armement ; cercle doré à ses pieds pendant que la glace est levée) et LA LOUPE (cercle orange 0xff9a40 de
    // 2,4 m de rayon au point verrouillé pendant l'armement).
    if (e.type === 'miroir') {
      if (e.state === 'attack') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 1.2, 0xffd870]);
        return out;
      }
      if (e.state === 'windup') {
        const ux = this.player.pos.x - e.pos.x;
        const uz = this.player.pos.z - e.pos.z;
        const len = Math.hypot(ux, uz) || 1;
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.9 + Math.min(1, e.stateTime / 0.9) * 0.6), 0xffd870]);
        for (const d of [2.5, 5.0, 7.5]) {
          out.push([r2(e.pos.x + (ux / len) * d), r2(e.pos.y + 0.1), r2(e.pos.z + (uz / len) * d), 0.7, 0xffd870]);
        }
        return out.slice(0, 4);
      }
      return out;
    }
    if (e.type === 'loupe' && e.state === 'windup') {
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), 2.4, 0xff9a40]);
      return out;
    }
    // v1.55 — LE PESE-OR (deux cercles jaune-vert 0xf4ff4a pendant l'armement : un sous le joueur verrouillé,
    // rayon 1,4 → 2,0 m ; un derrière lui, tangent sous ses pieds, centré à 5,6 m sur l'axe balance → joueur,
    // rayon 4,4 → 5,6 m) et LA SOUPAPE (deux cercles magenta 0xff3ad0 concentriques au point verrouillé :
    // extérieur 2,2 → 3,2 m, buse 0,7 → 1,0 m).
    if (e.type === 'peseor' && e.state === 'windup') {
      const k = Math.min(1, e.stateTime / 0.9);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      const bx = e.lockX + e.weighX * 5.6;
      const bz = e.lockZ + e.weighZ * 5.6;
      const gy2 = this.world.groundAt(bx, e.pos.y + 1.0, bz);
      // 6e champ = 1 : liseré sombre sous le cercle (updateSalleWarnings / updateRemoteRings).
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.4 + k * 0.6), 0xf4ff4a, 1]);
      out.push([r2(bx), r2(gy2 + 0.1), r2(bz), r2(4.4 + k * 1.2), 0xf4ff4a, 1]);
      return out.slice(0, 2);
    }
    if (e.type === 'soupape' && e.state === 'windup') {
      const k = Math.min(1, e.stateTime / 0.9);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(2.2 + k * 1.0), 0xff3ad0, 1]);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(0.7 + k * 0.3), 0xff3ad0, 1]);
      return out.slice(0, 2);
    }
    // v1.58 — L'ENRAYEUR (cercle bleu 0x6ab8ff à liseré sombre, 2,0 → 3,0 m au point verrouillé pendant les 0,95 s)
    // et LE SUINTEMENT (cercle vert 0x9aff6a à liseré sombre, 1,4 → 2,4 m pendant les 0,95 s, puis la flaque
    // persistante de 2,4 m reste dessinée 4,5 s).
    if (e.type === 'enrayeur' && e.state === 'windup') {
      const k = Math.min(1, e.stateTime / 0.95);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(2.0 + k * 1.0), 0x6ab8ff, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'suintement') {
      if (e.state === 'windup') {
        const k = Math.min(1, e.stateTime / 0.95);
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.4 + k * 1.0), 0x9aff6a, 1]);
      }
      for (let i = 0; i + 6 < e.puddles.length && out.length < 6; i += 7) {
        const px = e.puddles[i]!;
        const pz = e.puddles[i + 1]!;
        const gy = this.world.groundAt(px, e.pos.y + 1.0, pz);
        out.push([r2(px), r2(gy + 0.12), r2(pz), r2(e.puddles[i + 2]!), e.puddles[i + 6]! < 0.8 ? 0xd8ffb0 : 0x9aff6a, 1]);
      }
      return out.slice(0, 6);
    }
    // v1.61 — LE RODEUR (cercle violet 0x9a8cff à liseré sombre, 1,6 → 2,8 m sur le point verrouillé pendant
    // l'embuscade de 1,0 s, puis rose pâle 0xffc8f0 à la frappe ; en approche invisible, un petit anneau
    // violet 0x6a5cc8 de 0,55 m à ses pieds signale sa présence) et LE PHARE (cinq cercles cyan 0x38d8e8
    // à liseré sombre le long de l'axe verrouillé, de 2,5 à 14,5 m, rayon 0,9 m pendant l'armement de 1,0 s,
    // puis 0xd8ffff pendant le rayon continu).
    if (e.type === 'rodeur') {
      if (e.state === 'windup' || e.state === 'attack') {
        const k = e.state === 'windup' ? Math.min(1, e.stateTime / RODEUR_WINDUP) : 1;
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.6 + k * 1.2), e.state === 'windup' ? 0x9a8cff : 0xffc8f0, 1]);
        return out.slice(0, 1);
      }
      if (e.state === 'chase' && e.hidden) {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 0.55, 0x6a5cc8, 1]);
        return out.slice(0, 1);
      }
      return out;
    }
    if (e.type === 'phare' && (e.state === 'windup' || e.state === 'attack')) {
      const k = e.state === 'windup' ? Math.min(1, e.stateTime / 1.0) : 1;
      for (let i = 0; i < 5; i++) {
        const d = 2.5 + i * 3;
        const px = e.pos.x + e.beamDX * d;
        const pz = e.pos.z + e.beamDZ * d;
        const gy = this.world.groundAt(px, e.pos.y + 1.0, pz);
        out.push([r2(px), r2(gy + 0.1), r2(pz), r2(0.9 * (e.state === 'windup' ? 0.6 + 0.4 * k : 1)), e.state === 'windup' ? 0x38d8e8 : 0xd8ffff, 1]);
      }
      return out.slice(0, 5);
    }
    // v1.63 — LE PIVOT (cercle magenta 0xe060ff à liseré sombre, 1,7 → 2,9 m sur le point verrouillé pendant
    // l'armement de 1,0 s, et anneau magenta 0xe060ff de 1,3 m à ses pieds : la place qu'il échangera) et
    // L'ENTRAVE (cercle vert 0x6aff9a à liseré sombre, 1,6 → 2,6 m sur le point verrouillé pendant les 1,0 s,
    // puis cercle vert 0x6aff9a de 2,6 m au point d'ancrage tant que la chaîne tient, 2,0 s).
    if (e.type === 'pivot') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / PIVOT_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.7 + k * 1.2), 0xe060ff, 1]);
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 1.3, 0xe060ff, 1]);
      return out.slice(0, 2);
    }
    if (e.type === 'entrave') {
      if (e.state === 'windup') {
        const k = Math.min(1, e.stateTime / ENTRAVE_WINDUP);
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.6 + k * 1.0), 0x6aff9a, 1]);
        return out.slice(0, 1);
      }
      if (e.chainT > 0) {
        const gy = this.world.groundAt(e.chainX, e.pos.y + 1.0, e.chainZ);
        out.push([r2(e.chainX), r2(gy + 0.1), r2(e.chainZ), ENTRAVE_R, 0x6aff9a, 1]);
        return out.slice(0, 1);
      }
      return out;
    }
    // v1.64 — L'ÉCHO (cercle cyan 0x36c8b8 à liseré sombre, 1,6 → 2,7 m sur le point verrouillé pendant
    // l'armement de 1,0 s) et L'ÉCUEIL (cercle ardoise 0x7a9ab8 à liseré sombre, 1,8 → 3,0 m sur le point
    // verrouillé pendant les 1,0 s, puis cercle solide 0x7a9ab8 de 3,0 m au même point tant que wardT > 0).
    if (e.type === 'echo') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / ECHO_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.6 + k * 1.1), 0x36c8b8, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'ecueil') {
      if (e.state === 'windup') {
        const k = Math.min(1, e.stateTime / ECUEIL_WINDUP);
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.8 + k * 1.2), 0x7a9ab8, 1]);
        return out.slice(0, 1);
      }
      if (e.wardT > 0) {
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), ECUEIL_R, 0x7a9ab8, 1]);
        return out.slice(0, 1);
      }
      return out;
    }
    // v1.65 — LE PISTEUR (cercle rose 0xe060a0 à liseré sombre, 3,2 → 2,4 m, dont le centre poursuit le joueur
    // à 4,0 m/s pendant les 1,2 s) et L'ÉVENTAIL (cinq cercles verts 0x9ae04a à liseré sombre, 1,5 → 2,0 m,
    // en éventail sur l'axe verrouillé, un tous les 0,36 rad).
    if (e.type === 'pisteur') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / PISTEUR_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(PISTEUR_R0 - k * (PISTEUR_R0 - PISTEUR_R)), 0xe060a0, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'eventail') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / EVENTAIL_WINDUP);
      const rad = EVENTAIL_R0 + k * (EVENTAIL_R - EVENTAIL_R0);
      for (let i = 0; i < EVENTAIL_COUNT; i++) {
        const c = this.eventailCentre(e, i);
        const gy = this.world.groundAt(c.x, e.pos.y + 1.0, c.z);
        out.push([r2(c.x), r2(gy + 0.1), r2(c.z), r2(rad), 0x9ae04a, 1]);
      }
      return out.slice(0, EVENTAIL_COUNT);
    }
    // v1.66 — L’AURÉOLE (couronne dorée 0xf8c040 à liseré sombre verrouillée sur le joueur pendant les 1,0 s : anneau
    // intérieur 1,2 → 1,8 m et anneau extérieur 2,8 → 4,2 m) et LE DEVIN (cercle cyan pâle 0x7ae0ff à liseré
    // sombre, 1,4 → 2,2 m, au point prévu où le joueur sera dans 1,0 s).
    if (e.type === 'aureole') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / AUREOLE_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.2 + k * 0.6), 0xf8c040, 1]);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(2.8 + k * 1.4), 0xf8c040, 1]);
      return out.slice(0, 2);
    }
    if (e.type === 'devin') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / DEVIN_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(DEVIN_R0 + k * (DEVIN_R - DEVIN_R0)), 0x7ae0ff, 1]);
      return out.slice(0, 1);
    }
    // v1.67 — LE PROJECTEUR (six cercles orange 0xff8a4a à liseré sombre le long du trait verrouillé pendant les 1,0 s,
    // puis trois cercles 0xffb070 le long du faisceau en balayage) et LE VITRAIL (cercle lavande 0xc8a0ff à liseré sombre
    // qui grandit de 1,2 à 2,8 m à l'armement, puis bulle de 2,8 m autour du porteur tant qu'elle tient).
    if (e.type === 'projecteur') {
      const lx = e.volley[0] ?? 0;
      const lz = e.volley[1] ?? 1;
      if (e.state === 'windup') {
        for (const d of [-10, -6.5, -3, 3, 6.5, 10]) {
          const tx = e.pos.x + lx * d;
          const tz = e.pos.z + lz * d;
          const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
          if (gy < e.pos.y - 3) continue;
          out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.1, 0xff8a4a, 1]);
        }
        return out.slice(0, 6);
      }
      if (e.state === 'attack') {
        const k = Math.min(1, e.stateTime / PROJ_SWEEP_T);
        const a = e.orbitDir * PROJ_SWEEP * k;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const bx = lx * ca - lz * sa;
        const bz = lx * sa + lz * ca;
        for (const d of [-8, 0, 8]) {
          const tx = e.pos.x + bx * d;
          const tz = e.pos.z + bz * d;
          const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
          if (gy < e.pos.y - 3) continue;
          out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.1, 0xffb070, 1]);
        }
        return out.slice(0, 3);
      }
      return out;
    }
    if (e.type === 'vitrail') {
      const c = this.vitrailCentre(e);
      if (e.state === 'windup') {
        const k = Math.min(1, e.stateTime / VITRAIL_WINDUP);
        const gy = this.world.groundAt(c.x, e.pos.y + 1.0, c.z);
        out.push([r2(c.x), r2(gy + 0.1), r2(c.z), r2(1.2 + k * (VITRAIL_R - 1.2)), 0xc8a0ff, 1]);
        return out.slice(0, 1);
      }
      if (e.bubbleHp > 0) {
        const gy = this.world.groundAt(c.x, e.pos.y + 1.0, c.z);
        out.push([r2(c.x), r2(gy + 0.1), r2(c.z), VITRAIL_R, 0xc8a0ff, 1]);
        return out.slice(0, 1);
      }
      return out;
    }
    // v1.68 — LE BÛCHER (mur de feu : sept cercles 0xff5a28 à liseré sombre, 0,55 → 0,75 m, perpendiculaires à l'axe
    // verrouillé à 4,0 m de lui pendant les 1,0 s, puis 0xff8a3c pendant les 3,0 s de flammes) et LE DÉDOUBLÉ (cercle
    // 0x6affc0 à liseré sombre, 1,4 → 2,2 m au point verrouillé pendant les 0,95 s ; cercle 0x9affd0, 1,0 → 2,2 m
    // autour de lui pendant les 0,90 s du dédoublement).
    if (e.type === 'bucher') {
      const burning = e.wallT > 0;
      if (!burning && e.state !== 'windup') return out;
      const k = burning ? 1 : Math.min(1, e.stateTime / BUCHER_WINDUP);
      const half = ((BUCHER_COUNT - 1) / 2) * BUCHER_STEP;
      for (let i = 0; i < BUCHER_COUNT; i++) {
        const d = -half + i * BUCHER_STEP;
        const tx = e.wallX + e.wallDX * d;
        const tz = e.wallZ + e.wallDZ * d;
        const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
        if (gy < e.pos.y - 3) continue;
        out.push([r2(tx), r2(gy + 0.1), r2(tz), r2(burning ? BUCHER_R : 0.55 + k * (BUCHER_R - 0.55)), burning ? 0xff8a3c : 0xff5a28, 1]);
      }
      return out.slice(0, BUCHER_COUNT);
    }
    if (e.type === 'dedouble') {
      if (e.splitArmed) {
        const k = Math.min(1, e.splitT / DEDOUBLE_SPLIT_WINDUP);
        const gy = this.world.groundAt(e.pos.x, e.pos.y + 1.0, e.pos.z);
        out.push([r2(e.pos.x), r2(gy + 0.1), r2(e.pos.z), r2(1.0 + k * 1.2), 0x9affd0, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / DEDOUBLE_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(DEDOUBLE_R0 + k * (DEDOUBLE_R - DEDOUBLE_R0)), 0x6affc0, 1]);
      return out.slice(0, 1);
    }
    // v1.69 — LA TRAPPE (cercle 0xff5ad0 vif tant que le joueur est « pris », 0x9a5a78 éteint dès qu'il a parcouru
    // 1,6 m depuis l'ancre, rayon 1,6 m, centré sur la position courante du joueur pendant les 1,0 s d'armement) et
    // LE TOURNIQUET (cercle 0x58c8ff à liseré sombre, 1,2 → 2,0 m au point verrouillé pendant les 0,95 s).
    if (e.type === 'trappe') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), TRAPPE_R, e.trappeHot ? 0xff5ad0 : 0x9a5a78, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'tourniquet') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / TOURNIQUET_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(TOURNIQUET_R0 + k * (TOURNIQUET_R - TOURNIQUET_R0)), 0x58c8ff, 1]);
      return out.slice(0, 1);
    }
    // v1.70 — LA GLU (cercle 0xe2f05a à liseré sombre, 0,8 → 1,9 m au point verrouillé pendant les 0,85 s, puis la
    // flaque de colle de 1,9 m reste dessinée 3,5 s ; jaune pâle 0xfff8a0 dans sa dernière seconde).
    if (e.type === 'glu') {
      if (e.state === 'windup') {
        const k = Math.min(1, e.stateTime / GLU_WINDUP);
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(GLU_R0 + k * (GLU_R - GLU_R0)), 0xe2f05a, 1]);
      }
      for (let i = 0; i + 6 < e.puddles.length && out.length < 6; i += 7) {
        const px = e.puddles[i]!;
        const pz = e.puddles[i + 1]!;
        const gy = this.world.groundAt(px, e.pos.y + 1.0, pz);
        out.push([r2(px), r2(gy + 0.12), r2(pz), r2(e.puddles[i + 2]!), e.puddles[i + 6]! < 0.8 ? 0xfff8a0 : 0xe2f05a, 1]);
      }
      return out.slice(0, 6);
    }
    // v1.72 — LE VERGLAS (cercle 0xaef0ff à liseré sombre, 0,9 → 2,4 m au point verrouillé pendant 0,9 s) et LA VOÛTE
    // (cercle 0xe0b0f0 à liseré sombre sous elle, 0,8 → 1,8 m pendant 0,9 s ; puis l'onde de 1,5 à 14,5 m pendant 0,8 s).
    if (e.type === 'verglas') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / VERGLAS_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(VERGLAS_R0 + k * (VERGLAS_R - VERGLAS_R0)), 0xaef0ff, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'voute') {
      const gy = this.world.groundAt(e.pos.x, e.pos.y + 1.0, e.pos.z);
      if (e.state === 'windup') {
        const k = Math.min(1, e.stateTime / VOUTE_WINDUP);
        out.push([r2(e.pos.x), r2(gy + 0.1), r2(e.pos.z), r2(VOUTE_R0 + k * (VOUTE_R1 - VOUTE_R0)), 0xe0b0f0, 1]);
        return out.slice(0, 1);
      }
      if (e.state === 'attack') {
        const prog = Math.min(1, e.stateTime / VOUTE_WAVE_T);
        out.push([r2(e.pos.x), r2(gy + 0.1), r2(e.pos.z), r2(VOUTE_WAVE_R0 + prog * (VOUTE_WAVE_R1 - VOUTE_WAVE_R0)), 0xe0b0f0, 1]);
        return out.slice(0, 1);
      }
      return out;
    }
    // v1.74 — LA BRIDE (cercle rose 0xff5a8a à liseré sombre verrouillé sur le point lockX/lockZ, 0,8 → 4,6 m pendant 1,1 s)
    // et LA CHAPELLE (grand cercle 0xff5a7a à liseré sombre centré sur elle, 0,8 → 15,0 m, et petit cercle refuge 0x7dffb0 à
    // liseré sombre centré à 6,0 m d'elle, 0,8 → 1,7 m, pendant 1,4 s). Trois cercles au plus.
    if (e.type === 'bride') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / BRIDE_WINDUP);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(BRIDE_R0 + k * (BRIDE_R1 - BRIDE_R0)), 0xff5a8a, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'chapelle') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / CHAPELLE_WINDUP);
      const gy = this.world.groundAt(e.pos.x, e.pos.y + 1.0, e.pos.z);
      out.push([r2(e.pos.x), r2(gy + 0.1), r2(e.pos.z), r2(CHAPELLE_R0 + k * (CHAPELLE_R1 - CHAPELLE_R0)), 0xff5a7a, 1]);
      const sy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(sy + 0.1), r2(e.lockZ), r2(CHAPELLE_SAFE_R0 + k * (CHAPELLE_SAFE_R - CHAPELLE_SAFE_R0)), 0x7dffb0, 1]);
      return out.slice(0, 2);
    }
    // v1.76 — LES CISEAUX (deux cercles violets 0x9a6ae0 à liseré sombre de rayon FIXE 3,0 m : le point verrouillé et 1,6 m
    // derrière lui sur l'axe eux → point verrouillé, pendant 1,1 s) et LA GIRANDOLE (trois disques orange 0xff9a3c à liseré
    // sombre de 1,5 m centrés à 3,0 m du point verrouillé à 120°, tournant à 60°/s pendant 1,1 s).
    if (e.type === 'ciseaux') {
      if (e.state !== 'windup') return out;
      const pair = this.ciseauxPair(e);
      for (const [cx, cz] of [[pair[0], pair[1]], [pair[2], pair[3]]] as [number, number][]) {
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), CISEAUX_R, 0x9a6ae0, 1]);
      }
      return out.slice(0, 2);
    }
    if (e.type === 'girandole') {
      if (e.state !== 'windup') return out;
      for (const [cx, cz] of this.girandoleCentres(e, e.stateTime)) {
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), GIRANDOLE_R, 0xff9a3c, 1]);
      }
      return out.slice(0, 3);
    }
    // v1.77 — LA NICHE (un cercle-refuge turquoise 0x3ae8c0 à liseré sombre de rayon FIXE 2,6 m, centré à 4,0 m du point
    // verrouillé sur la perpendiculaire à l'axe elle → point verrouillé, à gauche ou à droite si le gauche est solide, pendant
    // 1,1 s) et LE BASILIC (un cercle vert 0x8ee04a à liseré sombre de rayon FIXE 3,0 m centré sur le point verrouillé pendant 1,0 s).
    if (e.type === 'niche') {
      if (e.state !== 'windup') return out;
      const [rx, rz] = this.nicheRefuge(e);
      const gy = this.world.groundAt(rx, e.pos.y + 1.0, rz);
      out.push([r2(rx), r2(gy + 0.1), r2(rz), NICHE_R, 0x3ae8c0, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'basilic') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), BASILIC_R, 0x8ee04a, 1]);
      return out.slice(0, 1);
    }
    // v1.75 — L'ÉTAU (deux cercles 0xffc85a à liseré sombre de rayon FIXE 2,8 m, centrés à 2,2 m du point verrouillé sur la
    // perpendiculaire à l'axe lui → point verrouillé, pendant 1,0 s ; cercles au-delà de la herse ou dans un solide écartés)
    // et L'ARGUS (un cercle 0x58c8e8 à liseré sombre de rayon FIXE 4,6 m centré sur le point verrouillé, pendant 1,1 s).
    if (e.type === 'etau') {
      if (e.state !== 'windup') return out;
      const gateZ = e.spawnPoint.z - 5.0 + 0.55;
      const pair = this.etauPair(e);
      for (const [cx, cz] of [[pair[0], pair[1]], [pair[2], pair[3]]] as [number, number][]) {
        if (cz < gateZ || cz > -0.4) continue;
        if (this.world.pointSolid(cx, e.pos.y + 1.0, cz, 0.2)) continue;
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), ETAU_R, 0xffc85a, 1]);
      }
      return out.slice(0, 2);
    }
    if (e.type === 'argus') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), ARGUS_R, 0x58c8e8, 1]);
      return out.slice(0, 1);
    }
    // v1.73 — LE CRIBLE (huit cercles 0xffc24a à liseré sombre de 0,8 à 1,2 m : la grille de 3 × 3 cases autour du point
    // verrouillé, moins la case creuse nextAtk, jamais dessinée ; 8 cercles au plus) et L'ENTONNOIR (cercle 0x4ae0c8 à
    // liseré sombre sous lui, 0,8 → 9,0 m pendant l'armement, puis le front qui se referme de 9,0 à 2,4 m pendant 1,8 s).
    if (e.type === 'crible') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / CRIBLE_WINDUP);
      for (let ci = 0; ci < 9 && out.length < 8; ci++) {
        if (ci === e.nextAtk) continue;
        const cx = e.lockX + ((ci % 3) - 1) * CRIBLE_STEP;
        const cz = e.lockZ + (Math.floor(ci / 3) - 1) * CRIBLE_STEP;
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), r2(CRIBLE_R0 + k * (CRIBLE_CELL - CRIBLE_R0)), 0xffc24a, 1]);
      }
      return out.slice(0, 8);
    }
    if (e.type === 'entonnoir') {
      const gy = this.world.groundAt(e.pos.x, e.pos.y + 1.0, e.pos.z);
      if (e.state === 'windup') {
        const k = Math.min(1, e.stateTime / ENTONNOIR_WINDUP);
        out.push([r2(e.pos.x), r2(gy + 0.1), r2(e.pos.z), r2(ENTONNOIR_R0 + k * (ENTONNOIR_R1 - ENTONNOIR_R0)), 0x4ae0c8, 1]);
        return out.slice(0, 1);
      }
      if (e.state === 'attack') {
        const prog = Math.min(1, e.stateTime / ENTONNOIR_WAVE_T);
        out.push([r2(e.pos.x), r2(gy + 0.1), r2(e.pos.z), r2(ENTONNOIR_R1 + prog * (ENTONNOIR_WAVE_R1 - ENTONNOIR_R1)), 0x4ae0c8, 1]);
        return out.slice(0, 1);
      }
      return out;
    }
    // v1.60 — LE MORTIER (cercle ambre 0xffb040 à liseré sombre, 1,6 → 2,8 m sur le point verrouillé pendant
    // l'armement, puis jaune pâle 0xffe08a pendant le vol de l'obus) et LE CHANTRE (cercle doré 0xffe070 à liseré
    // sombre, 2,0 → 7,0 m autour de lui pendant le chant).
    if (e.type === 'mortier' && (e.state === 'windup' || e.state === 'attack')) {
      const k = e.state === 'windup' ? Math.min(1, e.stateTime / 1.05) : 1;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.6 + k * 1.2), e.state === 'windup' ? 0xffb040 : 0xffe08a, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'chantre' && e.state === 'windup') {
      const k = Math.min(1, e.stateTime / 1.0);
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(2.0 + k * 5.0), 0xffe070, 1]);
      return out.slice(0, 1);
    }
    // v1.59 — LE BOUTOIR (couloir rouge 0xff5a3c à liseré sombre, six cercles de 1,5 m de rayon, centrés de 2,4
    // à 15,4 m devant lui sur l'axe verrouillé) et LA RONDE (cercle violet 0xc9a0ff à liseré sombre, 1,4 → 2,4 m,
    // 0,95 s par battement, re-verrouillé à chaque battement).
    if (e.type === 'boutoir' && e.state === 'windup') {
      const k = Math.min(1, e.stateTime / 0.95);
      for (let i = 1; i <= 6; i++) {
        const d = 2.4 + (i - 1) * 2.6;
        const px = e.pos.x + e.weighX * d;
        const pz = e.pos.z + e.weighZ * d;
        const gy = this.world.groundAt(px, e.pos.y + 1.0, pz);
        out.push([r2(px), r2(gy + 0.1), r2(pz), r2(1.0 + k * 0.5), 0xff5a3c, 1]);
      }
      return out.slice(0, 6);
    }
    if (e.type === 'ronde' && e.state === 'windup') {
      const k = Math.min(1, e.stateTime / 0.95);
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.4 + k * 1.0), 0xc9a0ff, 1]);
      return out.slice(0, 1);
    }
    // v1.46 — CONTREPOIDS : pendant le balayage, le cercle du poids qui traverse la nef (même chemin pour l'invité).
    if (e.type === 'salle' && e.variant === 'contrepoids' && e.state === 'attack' && e.nextAtk === 0) {
      const hw = this.naveHalf(e);
      const sgn = e.orbitDir >= 0 ? 1 : -1;
      const x = e.pos.x - sgn * hw + sgn * Math.min(1, e.stateTime / 1.4) * 2 * hw;
      out.push([r2(x), r2(e.pos.y + 0.1), r2(e.lockZ), 1.8, 0xffe08a]);
      return out;
    }
    // v1.47 — SOUPIRAIL : cône de froid depuis la bouche active (4 cercles : télégraphe puis souffle)
    // et flaques de givre (2 cercles par flaque, 6 s) ; jamais plus de 6 anneaux pour l'invité.
    if (e.type === 'salle' && e.variant === 'soupirail') {
      if ((e.state === 'windup' || e.state === 'attack') && e.volley.length >= 4) {
        const vx = e.volley[0]!;
        const vz = e.volley[1]!;
        const dx = e.volley[2]!;
        const dz = e.volley[3]!;
        const k = e.state === 'attack' ? 1 : Math.min(1, 0.35 + e.stateTime);
        for (let i = 1; i <= 4; i++) {
          const d = (SOUPIRAIL_LEN * i) / 4;
          out.push([
            r2(vx + dx * d),
            r2(e.pos.y + 0.1),
            r2(vz + dz * d),
            r2(((SOUPIRAIL_HALF * i) / 4) * k),
            e.state === 'attack' ? 0xe8f8ff : 0xa8e8ff,
          ]);
        }
      }
      for (let i = 0; i + 6 < e.puddles.length && out.length < 6; i += 7) {
        out.push([r2(e.puddles[i]!), r2(e.pos.y + 0.1), r2(e.puddles[i + 1]!), r2(e.puddles[i + 2]!), 0xbfe8ff]);
        if (out.length < 6) {
          out.push([r2(e.puddles[i + 3]!), r2(e.pos.y + 0.1), r2(e.puddles[i + 4]!), r2(e.puddles[i + 5]!), 0xbfe8ff]);
        }
      }
      return out.slice(0, 6);
    }
    // v1.52 — SONNEUR : VOLÉE DE CLOCHE (cercle violet à ses pieds + trois cercles le long de l'axe verrouillé),
    // GLAS (un cercle sous chacune des quatre cloches de l'arène, qui grandit pendant 1,1 s puis reste plein
    // 0,55 s) et RÉCUPÉRATION (anneau doré de 1,5 m à 2,5 m pendant 1,5 s).
    if (e.type === 'salle' && e.variant === 'sonneur') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / 1.5) * 1.0), 0xffe08a]);
        return out;
      }
      if (e.state === 'windup' || e.state === 'attack') {
        if (e.nextAtk === 1) {
          const k = e.state === 'attack' ? 1 : Math.min(1, 0.3 + (e.stateTime / 1.1) * 0.7);
          for (const [ox, oz] of SONNEUR_BELL_OFFS) {
            out.push([
              r2(e.spawnPoint.x + ox),
              r2(e.pos.y + 0.1),
              r2(e.spawnPoint.z + oz),
              r2(SONNEUR_BELL_R * k),
              e.state === 'attack' ? 0xffb050 : 0xc9a0ff,
            ]);
          }
          return out;
        }
        if (e.volley.length >= 2) {
          out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.0 + Math.min(1, e.stateTime / 0.9) * 1.0), 0xc9a0ff]);
          const dx = e.volley[0]!;
          const dz = e.volley[1]!;
          const k = e.state === 'attack' ? 1 : Math.min(1, 0.35 + e.stateTime * 0.75);
          for (let i = 1; i <= 3; i++) {
            const d = 4 * i;
            out.push([r2(e.pos.x + dx * d), r2(e.pos.y + 0.1), r2(e.pos.z + dz * d), r2(0.9 * k), 0xc9a0ff]);
          }
          return out.slice(0, 6);
        }
      }
      return out;
    }
    // v1.57 — TAMBOUR : BATTUE (cercle sous le gardien 2,4 m + cercle sur la position verrouillée 3,2 m),
    // BANDE (cinq cercles le long de l'axe verrouillé : 16 m sur 2,6 m), ambre 0xffd24a à liseré sombre
    // (6e champ = 1, lisible dans la salle sombre de 3-04) ; RÉCUPÉRATION : anneau doré 1,5 → 2,5 m.
    if (e.type === 'salle' && e.variant === 'tambour') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / 1.4) * 1.0), 0xffe08a]);
        return out;
      }
      if (e.state === 'windup') {
        if (e.nextAtk === 0) {
          out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 2.4, 0xffd24a, 1]);
          const tx = e.volley[0] ?? e.pos.x;
          const tz = e.volley[1] ?? e.pos.z;
          const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
          out.push([r2(tx), r2(gy + 0.1), r2(tz), 3.2, 0xffd24a, 1]);
          return out.slice(0, 2);
        }
        if (e.volley.length >= 2) {
          const dx = e.volley[0]!;
          const dz = e.volley[1]!;
          for (let i = 0; i < 5; i++) {
            const d = 2 + i * 3;
            const tx = e.pos.x + dx * d;
            const tz = e.pos.z + dz * d;
            const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
            out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.6, 0xffd24a, 1]);
          }
          return out.slice(0, 5);
        }
      }
      return out;
    }
    // v1.60 — LE NOYEUR : CRUE (cercle bleu 0x8ad8ff à liseré sombre qui grandit de 1,4 à 9,0 m en 1,0 s),
    // MARÉE (quatre cercles bleus à 2,4 / 4,6 / 6,8 / 9,0 m puis front mobile 0xa8e8ff pendant attack),
    // BOURBIER (quatre cercles 0x6ad0ff de 1,9 m), NOYADE (cercle 0x5a9aff de 3,4 m) et RÉCUPÉRATION
    // (anneau doré 1,5 → 2,5 m).
    if (e.type === 'salle' && e.variant === 'noyeur') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / 1.4) * 1.0), 0xffe08a]);
        return out;
      }
      if (e.state === 'windup') {
        if (e.nextAtk === 0) {
          for (const rr of [2.4, 4.6, 6.8, 9.0]) out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), rr, 0x8ad8ff, 1]);
          return out.slice(0, 4);
        }
        if (e.nextAtk === 1) {
          for (let i = 0; i + 1 < e.volley.length; i += 2) {
            const tx = e.volley[i]!;
            const tz = e.volley[i + 1]!;
            const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
            out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.9, 0x6ad0ff, 1]);
          }
          return out.slice(0, 4);
        }
        if (e.nextAtk === 2) {
          const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
          out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), 3.4, 0x5a9aff, 1]);
          return out;
        }
        // CRUE : 1,4 → 9,0 m en 1,0 s.
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.4 + Math.min(1, e.stateTime / 1.0) * 7.6), 0x8ad8ff, 1]);
        return out;
      }
      if (e.state === 'attack' && e.nextAtk === 0) {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(2.4 + Math.min(1, e.stateTime) * 6.6), 0xa8e8ff, 1]);
        return out;
      }
      return out;
    }
    // v1.62 — LE FOURCHEUR : FOURCHE (huit cercles rouges 0xff5a6a à liseré sombre, quatre par branche, à 2, 6,
    // 10 et 14 m du gardien), POINTE (cercle 0xff5a6a de 2,8 m sur la position verrouillée) et RÉCUPÉRATION
    // (anneau doré 1,5 → 2,5 m).
    if (e.type === 'salle' && e.variant === 'fourcheur') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / 1.4) * 1.0), 0xffe08a]);
        return out;
      }
      if (e.state === 'windup') {
        if (e.nextAtk === 0 && e.volley.length >= 4) {
          for (const [bx, bz] of [[e.volley[0]!, e.volley[1]!], [e.volley[2]!, e.volley[3]!]] as [number, number][]) {
            for (let i = 1; i <= 4; i++) {
              const d = i * 4 - 2;
              const tx = e.pos.x + bx * d;
              const tz = e.pos.z + bz * d;
              const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
              // v1.62 : un cercle hors du sol de la salle (mur ou vide) n'est pas dessiné.
              if (gy < e.pos.y - 3) continue;
              out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.3, 0xff5a6a, 1]);
            }
          }
          return out.slice(0, 8);
        }
        if (e.nextAtk === 1 && e.volley.length >= 2) {
          const tx = e.volley[0]!;
          const tz = e.volley[1]!;
          const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
          out.push([r2(tx), r2(gy + 0.1), r2(tz), FOURCHEUR_R, 0xff5a6a, 1]);
          return out;
        }
      }
      return out;
    }
    // v1.67 — LE CARROUSEL : RONDE (six cercles rose 0xff8ad0 à liseré sombre répartis sur l'ellipse du pourtour pendant
    // l'armement de 1,0 s, puis un cercle 0xffb0e0 au passage de la meule), COUPE (cercle 0xff8ad0 de 3,4 m qui grandit
    // sous lui pendant 0,85 s) et RÉCUPÉRATION (anneau doré 1,5 → 2,5 m).
    if (e.type === 'salle' && e.variant === 'carrousel') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / 1.4) * 1.0), 0xffe08a]);
        return out;
      }
      if (e.state === 'windup') {
        if (e.nextAtk === 0 && e.volley.length >= 4) {
          const cx = e.volley[0]!;
          const cz = e.volley[1]!;
          const hx = e.volley[2]!;
          const hz = e.volley[3]!;
          for (let i = 0; i < 6; i++) {
            const a = i * (Math.PI / 3);
            out.push([r2(cx + Math.cos(a) * hx), r2(e.pos.y + 0.1), r2(cz + Math.sin(a) * hz), CARROUSEL_RING, 0xff8ad0, 1]);
          }
          return out.slice(0, 6);
        }
        if (e.nextAtk === 1) {
          out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.6 + Math.min(1, e.stateTime / CARROUSEL_SLAM_WINDUP) * 1.8), 0xff8ad0, 1]);
          return out;
        }
        return out;
      }
      if (e.state === 'attack' && e.nextAtk === 0 && e.volley.length >= 4) {
        const cx = e.volley[0]!;
        const cz = e.volley[1]!;
        const hx = e.volley[2]!;
        const hz = e.volley[3]!;
        const prog = Math.min(1, e.stateTime / CARROUSEL_LAP_T);
        const a = (e.lockX ?? 0) + (e.orbitDir >= 0 ? 1 : -1) * prog * Math.PI * 2;
        out.push([r2(cx + Math.cos(a) * hx), r2(e.pos.y + 0.1), r2(cz + Math.sin(a) * hz), CARROUSEL_RING, 0xffb0e0, 1]);
        return out;
      }
      return out;
    }
    // v1.70 — L'ÉQUERRE : AXE (deux bandes perpendiculaires dans l'axe des murs) et DIAGONALE (les mêmes à 45°), cercles
    // vert lime 0x9cff5a à liseré sombre de 1,1 m (EQUERRE_HALF) tous les 2,6 m (EQUERRE_STEP) le long des deux bandes,
    // centrées sur le point verrouillé, pendant l'armement (1,0 s ou 0,9 s) ; RÉCUPÉRATION : anneau doré 1,5 → 2,5 m.
    if (e.type === 'salle' && e.variant === 'equerre') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / EQUERRE_RECOVER) * 1.0), 0xffe08a]);
        return out;
      }
      if (e.state !== 'windup') return out;
      const base = e.nextAtk === 0 ? 0 : Math.PI / 4;
      const gateZ = e.spawnPoint.z - 5.0 + 0.55;
      for (let bi = 0; bi < 2; bi++) {
        const a = base + bi * (Math.PI / 2);
        const ux = Math.cos(a);
        const uz = Math.sin(a);
        for (let k = -4; k <= 4 && out.length < 18; k++) {
          const d = k * EQUERRE_STEP;
          const px = e.lockX + ux * d;
          const pz = e.lockZ + uz * d;
          if (pz < gateZ || pz > -0.4) continue;
          if (this.world.pointSolid(px, e.pos.y + 1.0, pz, 0.15)) continue;
          out.push([r2(px), r2(e.pos.y + 0.1), r2(pz), EQUERRE_HALF, 0x9cff5a, 1]);
        }
      }
      return out.slice(0, 18);
    }
    // v1.72 — LE MOULIN : LES AILES, deux ailes opposées de cinq cercles 0xffd05a à liseré sombre (1,0 m, pas 2,0 m,
    // jusqu'à 10 m), alignées sur la direction verrouillée pendant l'armement (1,0 s) puis tournant à 1,2 rad/s pendant
    // 2,4 s ; RÉCUPÉRATION : anneau doré 1,5 → 2,5 m. Cercles au-delà de la herse ou dans un bloc écartés ; 10 au plus.
    if (e.type === 'salle' && e.variant === 'moulin') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / MOULIN_RECOVER) * 1.0), 0xffe08a, 1]);
        return out;
      }
      if (e.state !== 'windup' && e.state !== 'attack') return out;
      const angle = e.state === 'windup' ? e.lockX : e.lockX + e.orbitDir * MOULIN_OMEGA * e.stateTime;
      const gateZ = e.spawnPoint.z - 5.0 + 0.55;
      for (let bi = 0; bi < 2; bi++) {
        const a = angle + bi * Math.PI;
        const ux = Math.cos(a);
        const uz = Math.sin(a);
        for (let k = 0; k < MOULIN_COUNT && out.length < 18; k++) {
          const d = (k + 0.5) * MOULIN_STEP;
          const px = e.pos.x + ux * d;
          const pz = e.pos.z + uz * d;
          if (pz < gateZ || pz > -0.4) continue;
          if (this.world.pointSolid(px, e.pos.y + 1.0, pz, 0.15)) continue;
          out.push([r2(px), r2(e.pos.y + 0.1), r2(pz), MOULIN_HALF, 0xffd05a, 1]);
        }
      }
      return out.slice(0, 18);
    }
    // v1.74 — LE TREUIL : LA CORDE (six cercles 0x8ad8ff à liseré sombre de 1,4 m centrés à 3,6 m autour de lui tous les 60°,
    // croissant de 0,8 à 1,4 m pendant 1,0 s ; cercles au-delà de la herse ou dans un solide écartés) ; LA MANILLE (cercle sous
    // lui 1,8 → 2,6 m et cercle sur le point verrouillé 1,6 → 3,0 m, 0x8ad8ff, pendant 0,95 s) ; RÉCUPÉRATION : anneau doré
    // 0xffe08a 1,5 → 2,5 m. Six cercles au plus.
    if (e.type === 'salle' && e.variant === 'treuil') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / TREUIL_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      if (e.nextAtk === 0) {
        const k = Math.min(1, e.stateTime / TREUIL_MAN_WINDUP);
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(TREUIL_MAN_R0 + k * (TREUIL_MAN_R1 - TREUIL_MAN_R0)), 0x8ad8ff, 1]);
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(TREUIL_MAN_RP0 + k * (TREUIL_MAN_RP1 - TREUIL_MAN_RP0)), 0x8ad8ff, 1]);
        return out.slice(0, 2);
      }
      const k = Math.min(1, e.stateTime / TREUIL_CORD_WINDUP);
      const gateZ = e.spawnPoint.z - 5.0 + 0.55;
      for (let ci = 0; ci < TREUIL_CORD_N && out.length < 18; ci++) {
        const a = (ci * Math.PI) / 3;
        const px = e.pos.x + Math.cos(a) * TREUIL_CORD_D;
        const pz = e.pos.z + Math.sin(a) * TREUIL_CORD_D;
        if (pz < gateZ || pz > -0.4) continue;
        if (this.world.pointSolid(px, e.pos.y + 1.0, pz, 0.2)) continue;
        const gy = this.world.groundAt(px, e.pos.y + 1.0, pz);
        out.push([r2(px), r2(gy + 0.1), r2(pz), r2(0.8 + k * (TREUIL_CORD_R - 0.8)), 0x8ad8ff, 1]);
      }
      return out.slice(0, 6);
    }
    // v1.77 — LE RELIQUAIRE : LA RELIQUE puis LA RIPOSTE (un cercle or blanc 0xffe9b0 à liseré sombre de rayon FIXE 3,2 m
    // centré sur le point verrouillé, aux deux temps de l'armement) ; RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m.
    if (e.type === 'salle' && e.variant === 'reliquaire') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / RELIQUE_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), RELIQUE_R, 0xffe9b0, 1]);
      return out.slice(0, 1);
    }
    // v1.78 — LE PISTON : LA PRESSE (un cercle cuivre 0xff8a3c à liseré sombre de rayon FIXE 3,0 m centré sur le point
    // verrouillé, pendant 1,0 s) et LE REFOULEMENT (deux cercles cuivre 0xff8a3c à liseré sombre centrés sur le point
    // verrouillé, 4,6 m et 1,4 m : la couronne entre les deux frappe, pendant 1,1 s) ; RÉCUPÉRATION : anneau doré 0xffe08a
    // 1,5 → 2,5 m. Deux cercles au plus.
    if (e.type === 'salle' && e.variant === 'piston') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / PISTON_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      if (e.nextAtk === 1) {
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), PISTON_REF_ROUT, 0xff8a3c, 1]);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), PISTON_REF_RIN, 0xff8a3c, 1]);
        return out.slice(0, 2);
      }
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), PISTON_PRESS_R, 0xff8a3c, 1]);
      return out.slice(0, 1);
    }
    // v1.78 — LE RESSAC (huit disques bleus 0x5ac8ff à liseré sombre de 1,9 m : un au point verrouillé, sept à 2,1 m du
    // point verrouillé du côté opposé à lui, à ±28°, ±55° et ±80° de l'axe arrière, pendant 1,0 s) et L'ÉTREINTE (un cercle
    // violet 0xd86aff à liseré sombre centré sur le point verrouillé, dont le rayon se referme de 6,0 à 2,0 m pendant 1,2 s).
    if (e.type === 'ressac') {
      if (e.state !== 'windup') return out;
      for (const [cx, cz] of this.ressacMarks(e)) {
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), RESSAC_MARK_R, 0x5ac8ff, 1]);
      }
      return out.slice(0, 8);
    }
    if (e.type === 'etreinte') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(this.etreinteRadius(e)), 0xd86aff, 1]);
      return out.slice(0, 1);
    }
    // v1.79 — LE SIPHON (un cercle carmin 0xe84a6a à liseré sombre de 2,8 m centré sur le point verrouillé, et un anneau de
    // 1,1 m à ses propres pieds, pendant 0,95 s) et LE TISON (un cercle orange 0xffb24a à liseré sombre à ses pieds, qui
    // s'ouvre de 2,2 à 3,4 m pendant 0,95 s, puis reste allumé à 3,4 m pendant les 2,4 s de poursuite).
    if (e.type === 'siphon') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), SIPHON_R, 0xe84a6a, 1]);
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 1.1, 0xe84a6a, 1]);
      return out.slice(0, 2);
    }
    if (e.type === 'tison') {
      if (e.state === 'windup') {
        const k = Math.min(1, e.stateTime / TISON_WINDUP);
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(TISON_R0 + k * (TISON_R - TISON_R0)), 0xffb24a, 1]);
        return out.slice(0, 1);
      }
      if (e.state === 'attack') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), TISON_R, 0xffb24a, 1]);
        return out.slice(0, 1);
      }
      return out;
    }
    // v1.79 — LE PÊNE : LE VERROU (cercle vert-de-gris 0x4affd0 à liseré sombre de 3,0 m centré sur le point verrouillé,
    // pendant 1,0 s) puis LE CONTRE-VERROU (cercle 0x4affd0 de 2,8 m au nouveau point verrouillé, pendant 0,9 s) ;
    // RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m. Un cercle au plus.
    if (e.type === 'salle' && e.variant === 'pene') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / PENE_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      const second = e.reliqueBeat === 1;
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), second ? PENE_R2 : PENE_R, 0x4affd0, 1]);
      return out.slice(0, 1);
    }
    // v1.80 — LE FILET : un cercle indigo 0x8a7aff à liseré sombre de 2,6 m centré sur le point verrouillé MOBILE (il glisse vers
    // le joueur à 2,6 m/s pendant 1,1 s) ; LE VAN : un cercle fuchsia 0xff6ad8 de 0,9 m centré sur lui pendant l'armement, puis
    // l'anneau qui s'agrandit de 0,9 à 5,6 m en 0,9 s pendant la frappe ; LE MASSICOT : LE COULOIR (huit cercles cuivre
    // 0xffb050 de 1,5 m en deux rangées parallèles décalées de 2,4 m de l'axe, pendant 1,0 s) puis LE POINÇON (un cercle
    // 0xffb050 de 3,2 m au point verrouillé, pendant 0,9 s) ; RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m.
    if (e.type === 'filet') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), FILET_R, 0x8a7aff, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'van') {
      if (e.state === 'windup') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), VAN_R0, 0xff6ad8, 1]);
        return out.slice(0, 1);
      }
      if (e.state === 'attack') {
        const k = Math.min(1, e.stateTime / VAN_T);
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(VAN_R0 + k * (VAN_R1 - VAN_R0)), 0xff6ad8, 1]);
        return out.slice(0, 1);
      }
      return out;
    }
    if (e.type === 'salle' && e.variant === 'massicot') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / MASSICOT_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      if (e.nextAtk === 1) {
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), MASSICOT_PIN_R, 0xffb050, 1]);
        return out.slice(0, 1);
      }
      for (const [cx, cz] of this.massicotMarks(e)) {
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), MASSICOT_ROW_R, 0xffb050, 1]);
      }
      return out.slice(0, 8);
    }
    // v1.81 — LA SÈVE : un anneau vert 0x6ae05a qui s'ouvre de 1,0 m à 8,0 m autour d'elle pendant 0,85 s ; L'ÉTOUPE : un
    // cercle lilas 0xc0a0e0 de 2,8 m au point verrouillé pendant 0,95 s ; LE GOUFFRE : LES RIVES (huit cercles bleu nuit
    // 0x6a9aff de 1,8 m le long des deux murs latéraux, pendant 1,0 s) puis LE FOND (un cercle 0x6a9aff de 3,2 m au point
    // verrouillé, pendant 0,9 s) ; RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m.
    if (e.type === 'seve') {
      if (e.state !== 'windup') return out;
      const k = Math.min(1, e.stateTime / SEVE_WINDUP);
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.0 + k * (SEVE_RADIUS - 1.0)), 0x6ae05a, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'etoupe') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), ETOUPE_R, 0xc0a0e0, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'salle' && e.variant === 'gouffre') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / GOUFFRE_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      if (e.nextAtk === 1) {
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), GOUFFRE_FOND_R, 0x6a9aff, 1]);
        return out.slice(0, 1);
      }
      for (const [cx, cz] of this.gouffreRives(e)) {
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), 1.8, 0x6a9aff, 1]);
      }
      return out.slice(0, 8);
    }
    // v1.82 — LA SECOUSSE : un cercle paille 0xd8c05a de 3,0 m au point verrouillé pendant 0,9 s ; LE MUET : un cercle bleu
    // glacier 0x8ad0e0 de 2,9 m au point verrouillé pendant 0,95 s ; LE BALANCIER : LE BALAYAGE (sept cercles or 0xffc05a de
    // 1,7 m en éventail, pendant 1,0 s) puis LE CONTRE-POIDS (un cercle 0xffc05a de 3,2 m au point verrouillé, pendant 0,9 s) ;
    // RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m.
    if (e.type === 'secousse') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), SECOUSSE_R, 0xd8c05a, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'muet') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), MUET_R, 0x8ad0e0, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'salle' && e.variant === 'balancier') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / BALANCIER_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      if (e.nextAtk === 1) {
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), BALANCIER_POIDS_R, 0xffc05a, 1]);
        return out.slice(0, 1);
      }
      for (const [cx, cz] of this.balancierMarks(e)) {
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), BALANCIER_MARK_R, 0xffc05a, 1]);
      }
      return out.slice(0, 7);
    }
    // v1.84 — LE PLANTON : un cercle vert d'eau 0x8ce8d0 de 3,0 m au point verrouillé pendant 1,0 s ; LE CHAROGNARD : un
    // cercle rouge braise 0xff8a6a de 3,2 m au point verrouillé pendant 1,05 s ; LA FEINTE : un cercle violet 0xd07aff de
    // 3,2 m au point verrouillé pendant la feinte ET le second temps ; LE LUSTRE : anneau de danger rouge 0xff5a4a de 11,0 m
    // centré sur le point verrouillé et cercle-refuge vert 0x8affb0 de 1,7 m qui glisse du gardien au point pendant 1,2 s ;
    // RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m.
    if (e.type === 'planton') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), PLANTON_R, 0x8ce8d0, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'charognard') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), CHAROGNARD_R, 0xff8a6a, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'feinte') {
      if (e.state !== 'windup' && e.state !== 'attack') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), FEINTE_R, 0xd07aff, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'salle' && e.variant === 'lustre') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / LUSTRE_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      const [sx, sz] = this.lustreSafe(e, e.stateTime);
      const gl = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      const gs = this.world.groundAt(sx, e.pos.y + 1.0, sz);
      out.push([r2(e.lockX), r2(gl + 0.1), r2(e.lockZ), LUSTRE_DANGER, 0xff5a4a, 1]);
      out.push([r2(sx), r2(gs + 0.1), r2(sz), LUSTRE_SAFE, 0x8affb0, 1]);
      return out.slice(0, 2);
    }
    // v1.85 — LA RANCUNE : un cercle rose 0xff4a7a de 3,0 m au point verrouillé pendant 1,0 s ; LA DÎME : un cercle or pâle
    // 0xffe066 de 3,2 m au point verrouillé pendant 1,05 s ; LE CORTÈGE : un cercle cyan 0x5ac8ff de 3,2 m au point verrouillé
    // pendant 1,05 s ; LE NOYAU : LE COURT-CIRCUIT (quatre cercles orange 0xff7a3a de 1,8 m en croix autour du point verrouillé,
    // centres à 3,6 m sur l'axe gardien → point et sa perpendiculaire) ; LES DEUX PÔLES (deux cercles cyan 0x7ae0ff de 2,8 m,
    // l'un au point verrouillé, l'autre centré sur le gardien) ; RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m.
    if (e.type === 'rancune') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), RANCUNE_R, 0xff4a7a, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'dime') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), DIME_R, 0xffe066, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'cortege') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), CORTEGE_R, 0x5ac8ff, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'salle' && e.variant === 'noyau') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / NOYAU_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      if (e.nextAtk === 1) {
        for (const [cx, cz] of this.noyauCross(e)) {
          const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
          out.push([r2(cx), r2(gy + 0.1), r2(cz), NOYAU_CROSS_R, 0xff7a3a, 1]);
        }
        return out.slice(0, 4);
      }
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), NOYAU_POLES_R, 0x7ae0ff, 1]);
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), NOYAU_POLES_R, 0x7ae0ff, 1]);
      return out.slice(0, 2);
    }
    // v1.83 — LA LICE : un cercle vert lime 0xd8ff5a de 3,0 m au point verrouillé pendant 1,0 s ; LE MENEUR : l'aura
    // bleu-roi 0x6a8aff de 9,0 m et un petit anneau sur chaque ennemi accéléré (six au plus) ; LE VANTAIL : LA FERMETURE
    // (deux battants cuivre 0xffa860 de 2,4 m qui glissent de 5,0 m à 1,4 m du point verrouillé pendant 1,1 s) ;
    // RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m.
    if (e.type === 'lice') {
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), LICE_R, 0xd8ff5a, 1]);
      return out.slice(0, 1);
    }
    if (e.type === 'meneur') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), MENEUR_AURA, 0x6a8aff, 1]);
      for (const o of this.list) {
        if (out.length >= 7) break;
        if (o === e || !o.alive) continue;
        if (o.type === 'salle' || o.type === 'boss' || o.type === 'target' || o.type === 'sentinelle' || o.type === 'meneur') continue;
        const ax = o.pos.x - e.pos.x;
        const az = o.pos.z - e.pos.z;
        if (ax * ax + az * az > MENEUR_AURA * MENEUR_AURA || Math.abs(o.pos.y - e.pos.y) >= 3.0) continue;
        out.push([r2(o.pos.x), r2(o.pos.y + 0.1), r2(o.pos.z), 1.1, 0x6a8aff, 1]);
      }
      return out.slice(0, 7);
    }
    if (e.type === 'salle' && e.variant === 'vantail') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / VANTAIL_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      const [ax, az, bx, bz] = this.vantailLeaves(e, e.stateTime);
      const ga = this.world.groundAt(ax, e.pos.y + 1.0, az);
      const gb = this.world.groundAt(bx, e.pos.y + 1.0, bz);
      out.push([r2(ax), r2(ga + 0.1), r2(az), VANTAIL_R, 0xffa860, 1]);
      out.push([r2(bx), r2(gb + 0.1), r2(bz), VANTAIL_R, 0xffa860, 1]);
      return out.slice(0, 2);
    }
    // v1.76 — LE RESSORT : LA POUTRE (six cercles acier 0xa0c8ff à liseré sombre de 1,4 m le long de l'axe lui → point
    // verrouillé, centrés de 1,2 à 13,2 m, pendant 1,1 s) ; RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m. Six cercles au plus.
    if (e.type === 'salle' && e.variant === 'ressort') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / RESSORT_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      const dir = this.ressortAxis(e);
      for (let k = 0; k < 6; k++) {
        const dd = 1.2 + k * 2.4;
        const cx = e.pos.x + dir[0] * dd;
        const cz = e.pos.z + dir[1] * dd;
        const gy = this.world.groundAt(cx, e.pos.y + 1.0, cz);
        out.push([r2(cx), r2(gy + 0.1), r2(cz), RESSORT_MARK_R, 0xa0c8ff, 1]);
      }
      return out.slice(0, 6);
    }
    // v1.75 — LE LINGOT : LA COULÉE (un cercle 0xffb050 à liseré sombre de rayon FIXE 4,2 m centré sur le point verrouillé,
    // pendant 1,1 s) ; RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m. Un cercle au plus.
    if (e.type === 'salle' && e.variant === 'lingot') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / LINGOT_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), LINGOT_R, 0xffb050, 1]);
      return out.slice(0, 1);
    }
    // v1.73 — LE BATTANT : temps 1 LA LAME (cinq cercles 0xff8a5a à liseré sombre de 1,3 m, centres de 2,2 à 12,2 m le
    // long de la direction gardien → point verrouillé, croissant de 0,8 à 1,3 m pendant 0,95 s ; cercles au-delà de la
    // herse ou dans un bloc écartés) ; temps 2 LE BATTANT (un cercle 0xff8a5a centré sur le point verrouillé, croissant
    // de 1,2 à 3,2 m pendant 0,9 s) ; RÉCUPÉRATION : anneau doré 0xffe08a 1,5 → 2,5 m. Cinq cercles au plus.
    if (e.type === 'salle' && e.variant === 'battant') {
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / BATTANT_RECOVER) * 1.0), 0xffe08a, 1]);
        return out.slice(0, 1);
      }
      if (e.state !== 'windup') return out;
      if (e.nextAtk === 1) {
        const k = Math.min(1, e.stateTime / BATTANT_WINDUP2);
        out.push([r2(e.lockX), r2(e.pos.y + 0.1), r2(e.lockZ), r2(1.2 + k * (BATTANT_R2 - 1.2)), 0xff8a5a, 1]);
        return out.slice(0, 1);
      }
      const k = Math.min(1, e.stateTime / BATTANT_WINDUP);
      const dx = e.lockX - e.pos.x;
      const dz = e.lockZ - e.pos.z;
      const len = Math.hypot(dx, dz);
      const ux = len > 0.001 ? dx / len : 1;
      const uz = len > 0.001 ? dz / len : 0;
      const gateZ = e.spawnPoint.z - 5.0 + 0.55;
      for (let ci = 0; ci < BATTANT_COUNT && out.length < 18; ci++) {
        const d = BATTANT_D0 + ci * BATTANT_STEP;
        const px = e.pos.x + ux * d;
        const pz = e.pos.z + uz * d;
        if (pz < gateZ || pz > -0.4) continue;
        if (this.world.pointSolid(px, e.pos.y + 1.0, pz, 0.2)) continue;
        out.push([r2(px), r2(e.pos.y + 0.1), r2(pz), r2(0.8 + k * (BATTANT_HALF - 0.8)), 0xff8a5a, 1]);
      }
      return out.slice(0, 5);
    }
    // v1.49 — FONDEUR : BAIN DE FONTE (les trois plaques froides en bleu clair + les cercles orange de la fournaise),
    // RÉCUPÉRATION (anneau doré de la fenêtre de dégâts) et JET DE FONTE (quatre cercles le long de la bande de 9 m).
    if (e.type === 'salle' && e.variant === 'fondeur') {
      if (e.state === 'windup' && e.nextAtk === 1) {
        for (let i = 0; i + 1 < e.plates.length && out.length < 3; i += 2) {
          out.push([r2(e.plates[i]!), r2(e.pos.y + 0.1), r2(e.plates[i + 1]!), FONDEUR_PLATE_R, 0x9ae0ff]);
        }
        const grow = Math.min(1, e.stateTime / 1.2);
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(5 + grow * 3), 0xff8a3a]);
        out.push([r2(e.pos.x - 5), r2(e.pos.y + 0.1), r2(e.pos.z - 2), r2(4.5 + grow * 2), 0xff8a3a]);
        out.push([r2(e.pos.x + 5), r2(e.pos.y + 0.1), r2(e.pos.z - 2), r2(4.5 + grow * 2), 0xff8a3a]);
        return out.slice(0, 6);
      }
      if (e.state === 'attack' && e.nextAtk === 1) {
        for (let i = 0; i + 1 < e.plates.length && out.length < 3; i += 2) {
          out.push([r2(e.plates[i]!), r2(e.pos.y + 0.1), r2(e.plates[i + 1]!), FONDEUR_PLATE_R, 0x9ae0ff]);
        }
        const k = Math.max(0, 1 - e.stateTime / 2.0);
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 9, 0xffb050]);
        if (k > 0) out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + k * 1.5), 0xffe08a]);
        return out.slice(0, 6);
      }
      if (e.state === 'recover') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.5 + Math.min(1, e.stateTime / 1.6) * 1.0), 0xffe08a]);
        return out;
      }
      if ((e.state === 'windup' || e.state === 'attack') && e.volley.length >= 2) {
        const dx = e.volley[0]!;
        const dz = e.volley[1]!;
        const k = e.state === 'attack' ? 1 : Math.min(1, 0.35 + e.stateTime * 0.75);
        for (let i = 1; i <= 4; i++) {
          const d = (FONDEUR_JET_LEN * i) / 4;
          out.push([
            r2(e.pos.x + dx * d),
            r2(e.pos.y + 0.1),
            r2(e.pos.z + dz * d),
            r2(FONDEUR_JET_HALF * k),
            e.state === 'attack' ? 0xffe0a0 : 0xff9a3a,
          ]);
        }
        return out.slice(0, 6);
      }
      return out;
    }
    if (e.state !== 'windup') return out;
    // v1.26 — Télégraphes des nouvelles espèces (HARPON, PENDU, RICOCHEUR) et des boss de salle.
    if (e.type === 'harpon' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.8 - Math.min(1, e.stateTime / 0.8) * 1.0), 0xff6a4a]);
      return out;
    }
    if (e.type === 'ricocheur' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.9 + Math.min(1, e.stateTime / 0.55) * 0.9), 0x5affc0]);
      return out;
    }
    if (e.type === 'pendu') {
      if (e.state === 'windup') {
        const gy = this.world.groundAt(e.lockX, Math.max(e.pos.y, this.player.pos.y) + 2, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), 2.2, 0xffe070]);
      }
      return out;
    }
    // v1.31 — JOUTEUR (axe de charge) et JETEUR (cercle d'impact de l'orbe en cloche).
    if (e.type === 'jouteur' && e.state === 'windup') {
      const fx = Math.sin(e.yaw);
      const fz = Math.cos(e.yaw);
      out.push([r2(e.pos.x + fx * 7), r2(e.pos.y + 0.1), r2(e.pos.z + fz * 7), 2.2, 0xff5a4a]);
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.2 + Math.min(1, e.stateTime / 0.7) * 0.8), 0xff8a6a]);
      return out;
    }
    if (e.type === 'jeteur' && (e.state === 'windup' || e.state === 'attack')) {
      const gy = this.world.groundAt(e.lockX, e.pos.y + 1.0, e.lockZ);
      out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), 2.2, e.state === 'windup' ? 0xff9a4a : 0xffe08a]);
      return out;
    }
    // v1.27 — Télégraphes des nouvelles espèces : GÉMEAU, ÉPINE, NOCTURNE et le portail de l'OUVREUR.
    if (e.type === 'gemeau' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.3 + Math.min(1, e.stateTime / 0.5) * 1.2), 0xff8ae0]);
      return out;
    }
    if (e.type === 'epine' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.4 + Math.min(1, e.stateTime / 0.5) * 1.5), 0xffe070]);
      return out;
    }
    if (e.type === 'nocturne' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.2 + Math.min(1, e.stateTime / 0.45) * 1.3), 0xc8d8ff]);
      return out;
    }
    // v1.29 — RAFALE, SOURICIÈRE, SOUFFLET (BOUCLIER n'a pas de télégraphe au sol : son pavois se voit).
    if (e.type === 'rafale' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(0.9 + Math.min(1, e.stateTime / 0.8) * 0.9), 0xffb050]);
      return out;
    }
    if (e.type === 'soufflet' && e.state === 'windup') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.4 + Math.min(1, e.stateTime / 0.8) * 4.0), 0x9ad8ff]);
      return out;
    }
    if (e.type === 'ouvreur') {
      if ((e.state === 'windup' || e.state === 'attack') && e.volley.length >= 2) {
        const gy = this.world.groundAt(e.lockX, e.pos.y + 1.2, e.lockZ);
        out.push([r2(e.lockX), r2(gy + 0.1), r2(e.lockZ), r2(1.2 + Math.min(1, e.stateTime / 0.9) * 0.6), 0xb88aff]);
      }
      return out;
    }
    if (e.type === 'salle') {
      // v1.45 — chaque attaque des gardiens porte une marque au sol lisible (cercle au gardien,
      // cercle de zone, ou trois cercles le long de la trajectoire d'une charge / d'un trait).
      const fx = Math.sin(e.yaw);
      const fz = Math.cos(e.yaw);
      const lane = (from: number, step: number, n: number, r: number, color: number): void => {
        for (let i = 0; i < n; i++) {
          const d = from + i * step;
          out.push([r2(e.pos.x + fx * d), r2(e.pos.y + 0.1), r2(e.pos.z + fz * d), r, color]);
        }
      };
      if (e.variant === 'verrou' && e.state === 'windup') {
        out.push([
          r2(e.pos.x),
          r2(e.pos.y + 0.1),
          r2(e.pos.z),
          r2(e.nextAtk === 0 ? 1.8 + Math.min(1, e.stateTime / 0.8) * 1.6 : 1.4),
          e.nextAtk === 0 ? 0xffb050 : 0xff8a3a,
        ]);
        if (e.nextAtk === 1) lane(3.5, 2.75, 3, 1.5, 0xff8a3a);
      } else if (e.variant === 'veilleur' && e.state === 'windup') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.2 + Math.min(1, e.stateTime / 0.85) * 1.2), 0xb46cff]);
      } else if (e.variant === 'briseur' && e.state === 'windup') {
        out.push([
          r2(e.pos.x),
          r2(e.pos.y + 0.1),
          r2(e.pos.z),
          r2(e.nextAtk === 0 ? 1.6 + Math.min(1, e.stateTime / 0.7) * 1.8 : 1.4),
          e.nextAtk === 0 ? 0xff6a4a : 0xffb050,
        ]);
        if (e.nextAtk === 1) lane(4, 3.5, 3, 1.6, 0xffb050);
      } else if (e.variant === 'oeil' && e.state === 'windup') {
        out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.2 + Math.min(1, e.stateTime / 0.9) * 1.0), 0xff4a6a]);
      } else if (e.variant === 'forge' && e.state === 'windup') {
        if (e.nextAtk === 0) {
          for (let i = 0; i < 4; i++) {
            const tx = e.volley[i * 2] ?? e.pos.x;
            const tz = e.volley[i * 2 + 1] ?? e.pos.z;
            const gy = this.world.groundAt(tx, this.player.pos.y + 2, tz);
            out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.8, 0xff9a4a]);
          }
        } else {
          out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 9.5, 0xff8a3a]);
        }
      } else if (e.variant === 'lien' && e.state === 'windup') {
        out.push([
          r2(e.pos.x),
          r2(e.pos.y + 0.1),
          r2(e.pos.z),
          r2(e.nextAtk === 0 ? 5 + Math.min(1, e.stateTime / 0.7) * 9 : 1.5),
          0x9a7aff,
        ]);
      } else if (e.variant === 'regulateur' && e.state === 'windup') {
        out.push([
          r2(e.pos.x),
          r2(e.pos.y + 0.1),
          r2(e.pos.z),
          r2(e.nextAtk === 0 ? 1.2 + Math.min(1, e.stateTime / 0.7) * 1.2 : 1.6),
          e.nextAtk === 0 ? 0x5af0e0 : 0x8affd0,
        ]);
        if (e.nextAtk === 1) lane(4, 3, 3, 1.6, 0x8affd0);
      } else if (e.variant === 'brasier' && e.state === 'windup') {
        if (e.nextAtk === 0) {
          out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.8 + Math.min(1, e.stateTime / 0.8) * 1.4), 0xff8a3a]);
          lane(4, 4, 3, 2.0, 0xff8a3a);
        } else {
          for (let i = 0; i < 3; i++) {
            const tx = e.volley[i * 2] ?? e.pos.x;
            const tz = e.volley[i * 2 + 1] ?? e.pos.z;
            const gy = this.world.groundAt(tx, this.player.pos.y + 2, tz);
            out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.9, 0xffb050]);
          }
        }
      } else if (e.variant === 'pilon' && e.state === 'windup') {
        // v1.45 — PILON : cinq cercles de la pluie de cuivre, ou anneau du coup de pilon (8,5 m).
        if (e.nextAtk === 0) {
          for (let i = 0; i < 5; i++) {
            const tx = e.volley[i * 2] ?? e.pos.x;
            const tz = e.volley[i * 2 + 1] ?? e.pos.z;
            const gy = this.world.groundAt(tx, this.player.pos.y + 2, tz);
            out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.8, 0xffb050]);
          }
        } else {
          out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 8.5, 0xffb050]);
        }
      } else if (e.variant === 'couronne' && e.state === 'windup') {
        // v1.45 — COURONNE : cercle du gardien et trois cercles dans l'axe de la ruée dorée, ou
        // trois cercles de la pluie d'or.
        if (e.nextAtk === 0) {
          out.push([
            r2(e.pos.x),
            r2(e.pos.y + 0.1),
            r2(e.pos.z),
            r2(1.6 + Math.min(1, e.stateTime / 0.6) * 1.0),
            0xffd040,
          ]);
          lane(4, 4, 3, 1.8, 0xffd040);
        } else {
          for (let i = 0; i < 3; i++) {
            const tx = e.volley[i * 2] ?? e.pos.x;
            const tz = e.volley[i * 2 + 1] ?? e.pos.z;
            const gy = this.world.groundAt(tx, this.player.pos.y + 2, tz);
            out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.8, 0xffd870]);
          }
        }
      } else if (e.variant === 'tambour') {
        // v1.57 — TAMBOUR : pendant l'armement, mêmes cercles que groundRings (2 pour BATTUE, 5 pour BANDE).
        if (e.state === 'windup') {
          if (e.nextAtk === 0) {
            out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), 2.4, 0xffd24a, 1]);
            const tx = e.volley[0] ?? e.pos.x;
            const tz = e.volley[1] ?? e.pos.z;
            const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
            out.push([r2(tx), r2(gy + 0.1), r2(tz), 3.2, 0xffd24a, 1]);
          } else if (e.volley.length >= 2) {
            const dx = e.volley[0]!;
            const dz = e.volley[1]!;
            for (let i = 0; i < 5; i++) {
              const d = 2 + i * 3;
              const tx = e.pos.x + dx * d;
              const tz = e.pos.z + dz * d;
              const gy = this.world.groundAt(tx, e.pos.y + 1.0, tz);
              out.push([r2(tx), r2(gy + 0.1), r2(tz), 1.6, 0xffd24a, 1]);
            }
          }
        }
      } else if (e.variant === 'contrepoids') {
        // v1.46 — CONTREPOIDS : bande de télégraphe sur toute la largeur de la nef (5 cercles) puis
        // les quatre cercles des charges ; pendant le balayage, le cercle du poids qui traverse.
        if (e.state === 'windup') {
          if (e.nextAtk === 0) {
            const hw = e.volley[0] ?? 6;
            const lz = e.volley[1] ?? e.lockZ;
            for (let i = 0; i < 5; i++) {
              const tx = e.pos.x - hw + (i / 4) * 2 * hw;
              out.push([r2(tx), r2(e.pos.y + 0.1), r2(lz), r2(1.6 + Math.min(1, e.stateTime / 0.9) * 0.25), 0xffb050]);
            }
          } else {
            for (let i = 0; i < 4; i++) {
              const tx = e.volley[i * 2] ?? e.pos.x;
              const tz = e.volley[i * 2 + 1] ?? e.pos.z;
              const gy = this.world.groundAt(tx, this.player.pos.y + 2, tz);
              out.push([r2(tx), r2(gy + 0.1), r2(tz), 2.0, 0xff8a4a]);
            }
          }
        }
      }
      return out.slice(0, 6);
    }
    if (e.state !== 'windup') return out;
    if (e.type === 'fouisseur') {
      out.push([r2(e.lockX), r2(e.pos.y + 0.1), r2(e.lockZ), 2.6, 0xffb050]);
    } else if (e.type === 'aimant') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.6 + Math.min(1, e.stateTime / 0.8) * 1.6), 0xffe070]);
    } else if (e.type === 'carillon') {
      out.push([r2(e.pos.x), r2(e.pos.y + 0.1), r2(e.pos.z), r2(1.0 + Math.min(1, e.stateTime / 0.65) * 1.6), 0x5af0e0]);
    } else if (e.type === 'fondeur') {
      // v1.24 — Deux cercles de cuivre en fusion (les deux points verrouillés de la giclée).
      out.push([r2(e.volley[0] ?? e.lockX), r2(e.pos.y + 0.1), r2(e.volley[1] ?? e.lockZ), 1.7, 0xff9a4a]);
      out.push([r2(e.volley[2] ?? e.lockX), r2(e.pos.y + 0.1), r2(e.volley[3] ?? e.lockZ), 1.7, 0xff9a4a]);
    } else if (e.type === 'sentinelle' && e.variant === 'brute') {
      const windup = e.nextAtk === 0 ? 0.9 : 0.8;
      out.push([
        r2(e.pos.x),
        r2(e.pos.y + 0.1),
        r2(e.pos.z),
        r2(1.4 + Math.min(1, e.stateTime / windup) * 1.8),
        e.nextAtk === 0 ? 0xffb050 : 0xffe6a8,
      ]);
    } else if (e.type === 'sentinelle' && e.variant === 'tireuse') {
      if (e.nextAtk === 0) {
        out.push([r2(e.lockX), r2(e.pos.y + 0.1), r2(e.lockZ), 1.4, 0xff8a4a]);
      } else {
        for (let i = 0; i < 3; i++) {
          out.push([r2(e.volley[i * 2] ?? 0), r2(e.pos.y + 0.1), r2(e.volley[i * 2 + 1] ?? 0), 1.9, 0xffb050]);
        }
      }
    }
    return out;
  }

  // Trait d'arc électrique entre la Bobine et le joueur (turquoise + cœur clair).
  private drawArcBeam(enemy: Enemy, width: number, life: number): void {
    const from = new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.35, enemy.pos.z);
    const to = new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.1, this.player.pos.z);
    this.fx.tracer(from, to, 0x5af0e0, life, width);
    this.fx.tracer(from, to, 0xd8fff8, life * 0.5, width * 0.5);
  }

  // Anneau de choc au sol (Sentinelle, Carillon, v1.22) : grandit depuis (x, z) et blesse le joueur ou
  // le coéquipier quand le front de l'onde les traverse au sol ; un saut ou un dash passe au-dessus.
  private spawnWave(x: number, y: number, z: number, maxR: number, speed: number, damage: number, color: number): void {
    if (!this.waveGeo) this.waveGeo = new THREE.RingGeometry(0.82, 1, 40);
    let wave = this.waves.find((w) => !w.active);
    if (!wave) {
      if (this.waves.length >= 8) return;
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
      const mesh = new THREE.Mesh(this.waveGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      mesh.frustumCulled = false;
      this.scene.add(mesh);
      wave = { active: false, x: 0, y: 0, z: 0, r: 0, maxR: 0, speed: 0, damage: 0, hit: false, hitMate: false, mesh };
      this.waves.push(wave);
    }
    wave.active = true;
    wave.x = x;
    wave.y = y;
    wave.z = z;
    wave.r = 0.4;
    wave.maxR = maxR;
    wave.speed = speed;
    wave.damage = damage;
    wave.hit = false;
    wave.hitMate = false;
    (wave.mesh.material as THREE.MeshBasicMaterial).color.setHex(color);
    (wave.mesh.material as THREE.MeshBasicMaterial).opacity = 0.85;
    wave.mesh.position.set(x, y + 0.12, z);
    wave.mesh.scale.set(0.4, 0.4, 1);
    wave.mesh.visible = true;
  }

  private updateWaves(dt: number): void {
    if (this.netGuest) return;
    for (const w of this.waves) {
      if (!w.active) continue;
      w.r += w.speed * dt;
      (w.mesh.material as THREE.MeshBasicMaterial).opacity = 0.9 * Math.max(0.15, 1 - (w.r / w.maxR) * 0.85);
      w.mesh.scale.set(w.r, w.r, 1);
      if (w.r >= w.maxR) {
        w.active = false;
        w.mesh.visible = false;
        continue;
      }
      const pd = Math.hypot(this.player.pos.x - w.x, this.player.pos.z - w.z);
      if (!w.hit && this.player.pos.y - w.y < 0.85 && Math.abs(pd - w.r) < 0.75) {
        w.hit = true;
        if (this.player.isAlive()) this.player.takeDamage(w.damage * this.dmgMul(), new THREE.Vector3(w.x, w.y + 0.2, w.z));
      }
      const p = this.partner;
      if (!w.hitMate && p && p.alive()) {
        const md = Math.hypot(p.pos.x - w.x, p.pos.z - w.z);
        if (p.pos.y - w.y < 0.95 && Math.abs(md - w.r) < 0.95) {
          w.hitMate = true;
          p.onDamage(w.damage * this.dmgMul(), new THREE.Vector3(w.x, w.y + 0.2, w.z));
        }
      }
    }
  }

  private clearWaves(): void {
    for (const w of this.waves) {
      w.active = false;
      w.mesh.visible = false;
    }
  }

  // v1.24 — Sentinelle zone : efface les champs de force temporaires.
  private clearZoneFields(): void {
    for (const f of this.zoneFields) {
      f.active = false;
      if (f.mesh) f.mesh.visible = false;
    }
  }

  /** Sosie : met un dédoublement en attente (traité après la boucle d'IA). */
  queueSplit(x: number, y: number, z: number, yaw: number): void {
    this.splitQueue.push({ x, y, z, yaw });
  }

  /** v1.27 — GÉMEAU : met une séparation en deux moitiés liées en attente (traitée après la boucle d'IA). */
  queueGemeauSplit(x: number, y: number, z: number, yaw: number): void {
    this.gemeauQueue.push({ x, y, z, yaw });
  }

  /** v1.68 — LE DÉDOUBLÉ : met une copie en attente (traitée après la boucle d'IA). */
  queueDedoubleSplit(x: number, y: number, z: number, yaw: number): void {
    this.dedoubleQueue.push({ x, y, z, yaw });
  }

  // v1.68 — LE DÉDOUBLÉ : une copie (24 PV, gen 1, ne se dédouble jamais) naît à 1,8 m sur le flanc de l'original.
  private processDedoubleSplits(): void {
    if (this.netGuest || this.dedoubleQueue.length === 0) return;
    const q = this.dedoubleQueue.splice(0, this.dedoubleQueue.length);
    for (const s of q) {
      let sx = s.x + Math.cos(s.yaw) * DEDOUBLE_COPY_OFFSET;
      let sz = s.z - Math.sin(s.yaw) * DEDOUBLE_COPY_OFFSET;
      if (this.world.pointSolid(sx, s.y + 0.7, sz, CFG.dedouble.radius + 0.1)) {
        sx = s.x - Math.cos(s.yaw) * DEDOUBLE_COPY_OFFSET;
        sz = s.z + Math.sin(s.yaw) * DEDOUBLE_COPY_OFFSET;
      }
      if (this.world.pointSolid(sx, s.y + 0.7, sz, CFG.dedouble.radius + 0.1)) {
        sx = s.x;
        sz = s.z;
      }
      const gy = this.world.groundAt(sx, s.y + 0.6, sz);
      const child = this.spawn('dedouble', new THREE.Vector3(sx, gy, sz), false);
      child.gen = 1;
      child.splitDone = true;
      child.hp = DEDOUBLE_COPY_HP;
      child.maxHp = DEDOUBLE_COPY_HP;
      child.attackCd = rand(0.8, 1.4);
      this.fx.ring(new THREE.Vector3(sx, gy + 0.3, sz), 1.4);
      this.fx.steam(new THREE.Vector3(sx, gy + 0.6, sz), 4);
    }
  }

  /** v1.44 — BOURRON : met un éclatement en deux BOURRONS MINEURS en attente (traité après la boucle d'IA). */
  queueBourronSplit(x: number, y: number, z: number, yaw: number): void {
    this.bourronQueue.push({ x, y, z, yaw });
  }

  // BOURRON : deux petits (12 PV chacun, 62 % du gabarit) de part et d'autre du point de mort.
  private processBourronSplits(): void {
    if (this.netGuest || this.bourronQueue.length === 0) return;
    const q = this.bourronQueue.splice(0, this.bourronQueue.length);
    for (const s of q) {
      for (const side of [-1, 1]) {
        let sx = s.x + Math.cos(s.yaw) * side * 0.95;
        let sz = s.z - Math.sin(s.yaw) * side * 0.95;
        if (this.world.pointSolid(sx, s.y + 0.7, sz, CFG.bourron.radius * 0.62 + 0.1)) {
          sx = s.x;
          sz = s.z;
        }
        const gy = this.world.groundAt(sx, s.y + 0.6, sz);
        const child = this.spawn('bourron', new THREE.Vector3(sx, gy, sz), false);
        child.gen = 1;
        child.hp = 12;
        child.maxHp = 12;
        child.radius = CFG.bourron.radius * 0.62;
        child.height = CFG.bourron.height * 0.62;
        child.attackCd = rand(0.5, 1.0);
        this.fx.ring(new THREE.Vector3(sx, gy + 0.3, sz), 1.2);
        this.fx.steam(new THREE.Vector3(sx, gy + 0.6, sz), 4);
      }
    }
  }

  // GÉMEAU : deux moitiés (12 PV chacune) de part et d'autre du point de mort, liées par `link` : tout
  // dégât porté à l'une retombe sur l'autre et la mort de l'une entraîne celle de l'autre.
  private processGemeauSplits(): void {
    if (this.netGuest || this.gemeauQueue.length === 0) return;
    const q = this.gemeauQueue.splice(0, this.gemeauQueue.length);
    for (const s of q) {
      const halves: Enemy[] = [];
      for (const side of [-1, 1]) {
        const sx = s.x + Math.cos(s.yaw) * side * 0.9;
        const sz = s.z - Math.sin(s.yaw) * side * 0.9;
        const gy = this.world.groundAt(sx, s.y + 0.6, sz);
        const half = this.spawn('gemeau', new THREE.Vector3(sx, gy, sz), false);
        half.gen = 1;
        half.hp = 12;
        half.maxHp = 12;
        half.radius = CFG.gemeau.radius * 0.8;
        half.height = CFG.gemeau.height * 0.8;
        half.attackCd = rand(0.5, 1.0);
        halves.push(half);
        this.fx.ring(new THREE.Vector3(sx, gy + 0.3, sz), 1.2);
        this.fx.steam(new THREE.Vector3(sx, gy + 0.6, sz), 4);
      }
      if (halves[0] && halves[1]) {
        halves[0].link = halves[1];
        halves[1].link = halves[0];
      }
    }
  }

  /** v1.27 — ÉPINE : couronne de pointes de 3,2 m qui riposte à chaque touche au corps à corps (8 dégâts à moins de 3,4 m). */
  epineRetaliate(enemy: Enemy): void {
    if (this.netGuest) return;
    this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.15), 3.2);
    this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 0.9), new THREE.Vector3(0, 1, 0), 14, 0xffe070);
    this.fx.steam(enemy.pos.clone().setY(enemy.pos.y + 0.7), 6);
    this.audio.play('parry', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.5 });
    const d = this.playerDist(enemy);
    if (d < 3.4) {
      const dx = this.player.pos.x - enemy.pos.x;
      const dz = this.player.pos.z - enemy.pos.z;
      const len = Math.hypot(dx, dz) || 1;
      this.damagePlayer(8, enemy);
      this.player.vel.x += (dx / len) * 6;
      this.player.vel.z += (dz / len) * 6;
    }
    const p = this.partner;
    if (p && p.alive() && p.pos.distanceTo(enemy.pos) < 3.4) p.onDamage(8 * this.dmgMul(), enemy.pos.clone());
  }

  /** v1.54 — LE MIROIR : la glace levée renvoie un tir léger venant de face en orbe dorée parable (7 dégâts, 18 m/s, une par 0,2 s). */
  miroirReflect(enemy: Enemy, point: THREE.Vector3): void {
    if (this.netGuest) return;
    this.fx.sparks(point, new THREE.Vector3(0, 1, 0), 8, 0xffe9a0);
    if (enemy.guardCd > 0) return;
    enemy.guardCd = 0.2;
    const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY, enemy.pos.z);
    const target = this.player.pos.clone().setY(this.player.pos.y + 1);
    const dir = target.sub(origin).normalize();
    this.spawnProjectile(origin, dir, 7, 18, true, 'orb', 0, 0xffe9a0, 1.05);
    this.audio.play('coinBounce', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.35 });
    this.audio.play('revolver', { volume: 0.25, pan: this.panFor(enemy.pos), pitch: 1.75 });
  }

  /** v1.27 — NOCTURNE : obscurité (0..1) autour d'un point. 1 à moins de 3 m, 0 au-delà de 8 m d'une NOCTURNE vivante. */
  darknessAt(pos: THREE.Vector3): number {
    let k = 0;
    for (const e of this.list) {
      if (!e.alive || e.type !== 'nocturne') continue;
      const d = Math.hypot(e.pos.x - pos.x, e.pos.z - pos.z);
      if (d >= 8) continue;
      k = Math.max(k, clamp(1 - (d - 3) / 5, 0, 1));
    }
    return k;
  }

  // Dédoublement du Sosie : deux sosies mineurs (7 PV) de part et d'autre du point de mort.
  private processSplits(): void {
    if (this.netGuest || this.splitQueue.length === 0) return;
    const q = this.splitQueue.splice(0, this.splitQueue.length);
    for (const s of q) {
      for (const side of [-1, 1]) {
        const sx = s.x + Math.cos(s.yaw) * side * 1.1;
        const sz = s.z - Math.sin(s.yaw) * side * 1.1;
        const gy = this.world.groundAt(sx, s.y + 0.6, sz);
        const child = this.spawn('sosie', new THREE.Vector3(sx, gy, sz), false);
        child.gen = 1;
        child.hp = 7;
        child.maxHp = 7;
        child.attackCd = rand(0.5, 1.0);
        this.fx.ring(new THREE.Vector3(sx, gy + 0.3, sz), 1.2);
        this.fx.steam(new THREE.Vector3(sx, gy + 0.6, sz), 4);
      }
    }
  }

  // Pool de mines du Mineur (géométrie et matériaux partagés) : crée les emplacements manquants (max 12).
  private ensureMinePool(count: number): void {
    if (!this.mineGeo) {
      this.mineGeo = new THREE.SphereGeometry(0.24, 8, 6);
      this.mineMatOff = new THREE.MeshLambertMaterial({ color: 0x6a4a30 });
      this.mineMatOn = new THREE.MeshBasicMaterial({ color: 0xffb050 });
    }
    while (this.mines.length < Math.min(12, count)) {
      const mesh = new THREE.Mesh(this.mineGeo, this.mineMatOff!);
      mesh.visible = false;
      this.scene.add(mesh);
      this.mines.push({ active: false, x: 0, y: 0, z: 0, arm: 0, ttl: 0, mesh });
    }
  }

  // Mine du Mineur : petite sphère de cuivre posée au sol (pool de 12, matériau partagé).
  private dropMine(x: number, y: number, z: number): void {
    this.ensureMinePool(this.mines.length + 1);
    let mine = this.mines.find((m) => !m.active);
    if (!mine) {
      if (this.mines.length === 0) return;
      mine = this.mines.find((m) => !m.active);
      if (!mine) return;
    }
    mine.active = true;
    mine.x = x;
    mine.y = y;
    mine.z = z;
    mine.arm = 0.85;
    mine.ttl = 18;
    mine.mesh.material = this.mineMatOff!;
    mine.mesh.position.set(x, y + 0.24, z);
    mine.mesh.scale.setScalar(0.7);
    mine.mesh.visible = true;
  }

  private clearMines(): void {
    for (const mine of this.mines) {
      mine.active = false;
      mine.mesh.visible = false;
    }
  }

  // v1.53 — LA CLOISON : pool de cloisons de cuivre (géométrie et matériau partagés, 8 au plus).
  private ensureCloisonPool(count: number): void {
    if (!this.cloisonGeo) {
      this.cloisonGeo = new THREE.BoxGeometry(1, 1, 1);
      this.cloisonMat = new THREE.MeshLambertMaterial({ color: 0xb8742e });
    }
    while (this.cloisons.length < Math.min(8, count)) {
      const mesh = new THREE.Mesh(this.cloisonGeo, this.cloisonMat!);
      mesh.visible = false;
      this.scene.add(mesh);
      this.cloisons.push({ active: false, ownerId: 0, x: 0, y: 0, z: 0, sx: 2.6, sz: 0.3, ttl: 0, box: null, mesh });
    }
  }

  // Dresse une cloison de cuivre solide (boîte du monde, tag « cloison ») : elle arrête les tirs et coupe la ligne de vue 6 s.
  private dropCloison(enemy: Enemy, lx: number, lz: number): void {
    this.ensureCloisonPool(this.cloisons.length + 1);
    let c = this.cloisons.find((x) => !x.active) ?? null;
    if (!c && this.cloisons.length > 0) c = this.cloisons.reduce((a, b) => (a.ttl < b.ttl ? a : b));
    if (!c) return;
    if (c.active) this.releaseCloison(c);
    const gy = this.world.groundAt(lx, enemy.pos.y + 1.0, lz);
    const sx = enemy.plateAxis === 0 ? 0.3 : 2.6;
    const sz = enemy.plateAxis === 0 ? 2.6 : 0.3;
    c.active = true;
    c.ownerId = enemy.id;
    c.x = lx;
    c.y = gy;
    c.z = lz;
    c.sx = sx;
    c.sz = sz;
    c.ttl = 6;
    c.box = this.world.addBox(new THREE.Vector3(lx - sx / 2, gy, lz - sz / 2), new THREE.Vector3(lx + sx / 2, gy + 1.9, lz + sz / 2), 'cloison');
    if (c.mesh) {
      c.mesh.position.set(lx, gy + 0.95, lz);
      c.mesh.scale.set(sx, 1.9, sz);
      c.mesh.visible = true;
    }
    this.audio.play('slam', { volume: 0.45, pan: this.panFor(enemy.pos), pitch: 0.7 });
    this.fx.ring(new THREE.Vector3(lx, gy + 0.12, lz), 1.3);
  }

  private releaseCloison(c: { active: boolean; box: ReturnType<World['addBox']> | null; mesh: THREE.Mesh | null }): void {
    if (c.box) {
      this.world.remove(c.box);
      c.box = null;
    }
    c.active = false;
    if (c.mesh) c.mesh.visible = false;
  }

  private clearCloisons(): void {
    for (const c of this.cloisons) {
      if (c.box) {
        this.world.remove(c.box);
        c.box = null;
      }
      c.active = false;
      if (c.mesh) c.mesh.visible = false;
    }
  }

  // Cloisons actives (hôte) : 6 s de pose, retirées si leur propriétaire meurt.
  private updateCloisons(dt: number): void {
    if (this.netGuest) return;
    for (const c of this.cloisons) {
      if (!c.active) continue;
      c.ttl -= dt;
      const owner = this.list.find((e) => e.id === c.ownerId);
      if (c.ttl <= 0 || !owner || !owner.alive) this.releaseCloison(c);
    }
  }

  /** COOP hôte : cloisons actives de LA CLOISON (x, y, z, largeur x, largeur z) pour l'invité. */
  netSnapshotCloisons(): number[] {
    const out: number[] = [];
    for (const c of this.cloisons) {
      if (!c.active) continue;
      out.push(Math.round(c.x * 100) / 100, Math.round(c.y * 100) / 100, Math.round(c.z * 100) / 100, c.sx, c.sz);
    }
    return out;
  }

  /** COOP invité : cloisons de l'hôte — affichage seul, la boîte solide n'existe que chez l'hôte. */
  netApplyCloisons(flat: number[]): void {
    if (!this.netGuest) return;
    const n = Math.floor(flat.length / 5);
    this.ensureCloisonPool(n);
    for (let i = 0; i < this.cloisons.length; i++) {
      const c = this.cloisons[i]!;
      if (i >= n) {
        c.active = false;
        if (c.mesh) c.mesh.visible = false;
        continue;
      }
      const x = flat[i * 5]!;
      const y = flat[i * 5 + 1]!;
      const z = flat[i * 5 + 2]!;
      const sx = flat[i * 5 + 3]!;
      const sz = flat[i * 5 + 4]!;
      c.active = true;
      c.ownerId = 0;
      c.x = x;
      c.y = y;
      c.z = z;
      c.sx = sx;
      c.sz = sz;
      c.ttl = 6;
      if (c.mesh) {
        c.mesh.position.set(x, y + 0.95, z);
        c.mesh.scale.set(sx, 1.9, sz);
        c.mesh.visible = true;
      }
    }
  }

  // Mines actives : armement (0,85 s), pulsation, déclenchement au contact du joueur ou du coéquipier.
  private updateMines(dt: number): void {
    if (this.netGuest) return;
    for (const mine of this.mines) {
      if (!mine.active) continue;
      if (mine.arm > 0) {
        mine.arm -= dt;
        mine.mesh.scale.setScalar(0.7 + (1 - Math.max(0, mine.arm) / 0.85) * 0.3);
        if (mine.arm <= 0) {
          mine.mesh.material = this.mineMatOn!;
          this.fx.ring(new THREE.Vector3(mine.x, mine.y + 0.15, mine.z), 1.2);
        }
        continue;
      }
      mine.ttl -= dt;
      mine.mesh.scale.setScalar(1 + Math.sin(this.growlTimer * 9 + mine.x) * 0.08);
      const pd = Math.hypot(this.player.pos.x - mine.x, this.player.pos.z - mine.z);
      const nearPlayer = pd < 1.55 && Math.abs(this.player.pos.y - mine.y) < 2.2;
      const p = this.partner;
      const nearMate =
        p !== null && p.alive() && Math.hypot(p.pos.x - mine.x, p.pos.z - mine.z) < 1.7 && Math.abs(p.pos.y - mine.y) < 2.2;
      if (nearPlayer || nearMate || mine.ttl <= 0) this.mineBoom(mine);
    }
  }

  // Explosion d'une mine : dégâts de zone au joueur, au coéquipier et aux ennemis proches (alliés compris).
  private mineBoom(mine: { active: boolean; x: number; y: number; z: number; arm: number; ttl: number; mesh: THREE.Mesh }): void {
    mine.active = false;
    mine.mesh.visible = false;
    const pos = new THREE.Vector3(mine.x, mine.y + 0.5, mine.z);
    this.fx.explosion(pos, 2.6);
    this.fx.ring(new THREE.Vector3(mine.x, mine.y + 0.15, mine.z), 3.2);
    this.fx.flash(pos, 3.4);
    this.audio.play('explosion', { volume: 0.75, pan: this.panFor(pos) });
    const pd = Math.hypot(this.player.pos.x - mine.x, this.player.pos.z - mine.z);
    if (pd < 2.4) this.player.addShake(0.3 * clamp(1 - pd / 8, 0, 1));
    this.damageAreaPlayer(pos, 2.6, 18);
    const p = this.partner;
    if (p && p.alive()) {
      const md = Math.hypot(p.pos.x - mine.x, p.pos.z - mine.z);
      if (md <= 2.8) p.onDamage(18 * this.dmgMul() * clamp(1 - md / 3.6, 0.25, 1), pos.clone());
    }
    for (const other of this.list) {
      if (!other.alive || other.boss) continue;
      const dd = Math.hypot(other.pos.x - mine.x, other.pos.z - mine.z);
      if (dd > 2.9 + other.radius) continue;
      const dir = new THREE.Vector3(other.pos.x - mine.x, 0.4, other.pos.z - mine.z).normalize();
      other.takeDamage(26, { point: other.pos.clone().setY(other.pos.y + other.height * 0.5), dir, headshot: false, source: 'explosion' });
      other.applyKnockback(dir, 7);
    }
  }

  private summonedAlive(enemy: Enemy): number {
    let n = 0;
    for (const e of this.list) if (e.alive && e.summonerId === enemy.id) n++;
    return n;
  }

  // Invoque jusqu'à deux Filths autour du Tisseur (plafond global de Filths respecté).
  private tisseurSummon(enemy: Enemy): void {
    const want = enemy.phase === 2 ? 2 : 1;
    let alive = this.summonedAlive(enemy);
    let filthCount = 0;
    for (const e of this.list) if (e.alive && e.type === 'filth') filthCount++;
    const baseA = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
    for (let i = 0; i < want && alive < 2 && filthCount < MAX_PER_TYPE.filth - 1; i++) {
      const a = baseA + (i === 0 ? 0.9 : -0.9) + rand(-0.25, 0.25);
      const sx = enemy.pos.x + Math.sin(a) * 2.2;
      const sz = enemy.pos.z + Math.cos(a) * 2.2;
      const sy = this.world.groundAt(sx, enemy.pos.y + 0.6, sz);
      if (this.world.pointSolid(sx, sy + 0.5, sz, 0.5)) continue;
      const child = this.spawn('filth', new THREE.Vector3(sx, sy, sz));
      child.summonerId = enemy.id;
      this.fx.ring(new THREE.Vector3(sx, sy, sz), 1.4);
      alive++;
      filthCount++;
    }
    this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.2), 3.2);
  }

  // ------------------------------------------------------------------ boss
  // IA commune aux dix boss, paramétrée par BOSS_DEFS[bossKind] : phase 2 à
  // mi-vie, ruée télégraphiée (parryable), volée de projectiles, téléportation
  // orbitale, pluie de projectiles en phase 2 et motif spécial propre à chaque
  // archétype (BOSS_SPECIALS : anneaux, ruées enchaînées, téléportations).
  private aiBoss(enemy: Enemy, dt: number, dist: number): void {
    const def = BOSS_DEFS[enemy.bossKind];
    // Gabriel (mesh historique) est modélisé dos à +z : son yaw est décalé de PI.
    const flip = enemy.bossKind === 'boss' ? Math.PI : 0;
    if (enemy.state === 'entrance') {
      const t = enemy.stateTime;
      const ground = enemy.arenaGroundY;
      // Gabriel descend au-dessus de l'arène puis glisse vers son point de pose.
      const homeZ = enemy.bossKind === 'boss' ? enemy.spawnPoint.z + 16 : enemy.spawnPoint.z;
      enemy.pos.y = damp(enemy.pos.y, ground, 3, dt);
      enemy.pos.z = damp(enemy.pos.z, homeZ, 2, dt);
      enemy.pos.x = damp(enemy.pos.x, enemy.spawnPoint.x, 2, dt);
      enemy.yaw = flip;
      if (t > 3.2) {
        enemy.state = 'chase';
        enemy.stateTime = 0;
      }
      return;
    }

    // Métamorphe (v1.24) : change de phase à chaque palier de PV (100-75, 75-50, 50-25, <25 %) —
    // transition courte invulnérable (0,7 s), anneau au sol, puis comportement plus dur (vitesse et
    // pluie de cuivre plus dense à chaque palier, voir metamorphePattern).
    if (enemy.bossKind === 'metamorphe') {
      const ratio = enemy.hp / enemy.maxHp;
      const tier = ratio > 0.75 ? 0 : ratio > 0.5 ? 1 : ratio > 0.25 ? 2 : 3;
      if (tier > enemy.bossTier) {
        enemy.bossTier = tier;
        enemy.tierInvuln = 0.7;
        enemy.patternActive = false;
        enemy.patternCd = 1.4;
        enemy.specialActive = false;
        enemy.dashCombo = 0;
        enemy.windupMul = 1;
        enemy.patternMove = '';
        this.fx.ring(enemy.pos.clone(), 6.5);
        this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.5), new THREE.Vector3(0, 1, 0), 26, def.auraRage);
        this.audio.play('bossRoar', { volume: 1.05, pitch: 0.9 + tier * 0.12 });
        this.player.addShake(0.5);
        this.hooks.onBossSpecial?.(BOSS_PATTERNS[enemy.bossKind].label);
        // Le palier 2 coïncide avec le passage en phase 2 : laisser le bloc ci-dessous gérer la pause.
        const phase2Now = tier === 2 && !enemy.phaseTwoDone && enemy.hp <= enemy.maxHp * 0.5;
        if (!phase2Now && enemy.state !== 'windup') {
          enemy.state = 'windup';
          enemy.stateTime = 0;
          enemy.attackCd = Math.max(enemy.attackCd, 1.0);
        }
      }
    }

    if (!enemy.phaseTwoDone && enemy.hp <= enemy.maxHp * 0.5) {
      enemy.phaseTwoDone = true;
      enemy.phase = 2;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      this.hooks.onBossPhase(2);
      this.audio.play('bossRoar', { volume: 1.2 });
      this.player.addShake(0.6);
      this.rainTimer = 1.2;
      enemy.specialCd = 3.4;
      enemy.specialActive = false;
      enemy.dashCombo = 0;
      enemy.windupMul = 1;
      // Le motif propre du nouvel archétype (v1.16) repart après la pause de transition.
      enemy.patternMove = '';
      enemy.patternActive = false;
      enemy.patternCd = 1.6;
    } else if (enemy.phase === 2 && !enemy.enraged && enemy.hp <= enemy.maxHp * this.mutEnrageAt) {
      // Dernier souffle : sous 20 % de PV en phase 2 (55 % avec le mutateur « boss enragés »), le boss s'enrage (cadence × 1/0,68, pluie × 1/0,7).
      enemy.enraged = true;
      enemy.state = 'windup';
      enemy.stateTime = 0;
      enemy.windupMul = 1;
      enemy.dashCombo = 0;
      enemy.specialCd = Math.min(enemy.specialCd, 1.6);
      enemy.patternCd = Math.min(enemy.patternCd, 1.5);
      this.fx.ring(enemy.pos.clone(), 6);
      // v1.40 : transition d'enrage plus lisible — éclair, seconde onde et bouffée de cendre.
      this.fx.flash(enemy.pos.clone().setY(enemy.pos.y + 1.6), 2.2, def.auraRage);
      this.fx.ring(enemy.pos.clone().setY(enemy.pos.y + 0.2), 8.5);
      this.fx.smoke(enemy.pos.clone().setY(enemy.pos.y + 1.2), 5, 1.2, 0x40362e);
      this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.5), new THREE.Vector3(0, 1, 0), 22, def.auraRage);
      this.audio.play('bossRoar', { volume: 1.1, pitch: 1.15 });
      this.player.addShake(0.5);
      this.hooks.onBossEnrage?.();
    }

    if (enemy.state === 'windup') {
      // Titan (v1.16) : frappe sismique — il se ramasse, vise le joueur puis saute sur sa position.
      if (enemy.patternMove === 'titanSlam') {
        enemy.parryWindow = false;
        enemy.telegraph = 0.8;
        const wd = (enemy.enraged ? 0.66 : enemy.phase === 2 ? 0.78 : 0.92) * this.bossRate();
        if (enemy.stateTime < wd * 0.6) {
          enemy.leapTo.set(this.player.pos.x, 0, this.player.pos.z);
          this.clampPointToArena(enemy, enemy.leapTo);
        }
        enemy.pos.y = damp(enemy.pos.y, this.bossGround(enemy) + def.hover + 0.5, 6, dt);
        enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
        if (enemy.stateTime > wd) {
          enemy.state = 'attack';
          enemy.stateTime = 0;
          enemy.parryWindow = false;
          enemy.leapFrom.copy(enemy.pos);
          this.audio.play('charge', { volume: 0.75, pan: this.panFor(enemy.pos), pitch: 0.55 });
        }
        return;
      }
      const windupDur = def.windup * enemy.windupMul * this.bossRate();
      enemy.parryWindow = enemy.patternMove !== 'duelDash' && enemy.stateTime < Math.min(def.parryWindow, windupDur * 0.7);
      enemy.telegraph = 0.7;
      if (enemy.stateTime > windupDur) {
        enemy.state = 'attack';
        enemy.stateTime = 0;
        enemy.parryWindow = false;
        // Dash tranchant vers le joueur (plus vif pour la danse des lames du Duelliste).
        const inv = 1 / Math.max(dist, 0.001);
        const dash =
          def.dashSpeed * this.speedMul() * (enemy.patternMove === 'duelDash' ? (enemy.phase === 2 ? 1.3 : 1.16) : 1);
        enemy.vel.x = (this.player.pos.x - enemy.pos.x) * inv * dash;
        enemy.vel.z = (this.player.pos.z - enemy.pos.z) * inv * dash;
        this.audio.play('sword', { volume: 1, pan: this.panFor(enemy.pos) });
      }
      return;
    }
    if (enemy.state === 'attack') {
      // Titan : saut en cloche jusqu'à la position visée, puis impact sismique.
      if (enemy.patternMove === 'titanSlam') {
        const air = (enemy.enraged ? 0.58 : enemy.phase === 2 ? 0.68 : 0.82) * Math.sqrt(Math.max(0.5, this.bossRate()));
        const k = clamp(enemy.stateTime / air, 0, 1);
        const gx = enemy.leapFrom.x + (enemy.leapTo.x - enemy.leapFrom.x) * k;
        const gz = enemy.leapFrom.z + (enemy.leapTo.z - enemy.leapFrom.z) * k;
        const arc = Math.sin(k * Math.PI) * (enemy.phase === 2 ? 6.2 : 5.4);
        enemy.pos.set(gx, enemy.arenaGroundY + def.hover + arc, gz);
        enemy.vel.set(0, 0, 0);
        if (k >= 1) {
          this.titanImpact(enemy, def);
          enemy.slamCount--;
          if (enemy.slamCount > 0) {
            enemy.state = 'windup';
            enemy.stateTime = 0;
            enemy.windupMul = 0.75;
          } else {
            enemy.patternMove = '';
            enemy.windupMul = 1;
            enemy.state = 'chase';
            enemy.stateTime = 0;
            enemy.attackCd = (enemy.phase === 2 ? 1.15 : 1.5) * (enemy.enraged ? 0.68 : 1) * this.bossRate();
          }
        }
        return;
      }
      if (dist < def.attackDist) this.damagePlayer(def.attackDamage, enemy);
      enemy.pos.x += enemy.vel.x * dt;
      enemy.pos.z += enemy.vel.z * dt;
      enemy.vel.x *= 0.9;
      enemy.vel.z *= 0.9;
      this.clampBossPos(enemy);
      if (enemy.stateTime > def.attackDur) {
        if (enemy.dashCombo > 0) {
          // Ruée enchaînée (motif de phase 2 ou danse des lames) : le boss se réoriente et repart aussitôt.
          enemy.dashCombo--;
          enemy.windupMul = enemy.patternMove === 'duelDash' ? 0.58 : 0.62;
          enemy.state = 'windup';
          enemy.stateTime = 0;
        } else {
          if (enemy.patternMove === 'duelDash') {
            // Fin de la danse des lames : éventail de lames parables.
            const n = enemy.phase === 2 ? 7 : 5;
            for (let i = 0; i < n; i++) {
              const off = (i - (n - 1) / 2) * 0.17;
              this.shootAtPlayer(enemy, 26, 10, 0, def.volleyColor, 'sword', true, off, 0.95);
            }
            this.audio.play('sword', { volume: 0.9, pan: this.panFor(enemy.pos) });
            enemy.patternMove = '';
          }
          enemy.windupMul = 1;
          enemy.state = 'chase';
          enemy.stateTime = 0;
          enemy.attackCd =
            (enemy.phase === 2 ? def.attackCd2 : def.attackCd1) *
            (enemy.enraged ? 0.68 : 1) *
            (enemy.bossKind === 'metamorphe' ? 1 - 0.07 * enemy.bossTier : 1) *
            this.bossRate();
        }
      }
      return;
    }

    // Hover et déplacement.
    const ground = this.bossGround(enemy);
    enemy.pos.y = damp(enemy.pos.y, ground + def.hover + Math.sin(enemy.anim * 1.8) * 0.2, 5, dt);
    enemy.bobY = Math.sin(enemy.anim * 2.2) * 0.06;
    const inv = 1 / Math.max(dist, 0.001);
    const orbit = dist > def.orbitRange ? 1 : -0.4;
    const speed = def.speed * this.speedMul() * (enemy.bossKind === 'metamorphe' ? 1 + 0.12 * enemy.bossTier : 1);
    enemy.pos.x += (this.player.pos.x - enemy.pos.x) * inv * speed * orbit * dt;
    enemy.pos.z += (this.player.pos.z - enemy.pos.z) * inv * speed * orbit * dt;
    // Orbite lente.
    enemy.pos.x += Math.cos(enemy.anim * 0.6) * 1.6 * dt;
    enemy.pos.z += Math.sin(enemy.anim * 0.6) * 1.6 * dt;
    this.clampBossPos(enemy);
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z) + flip;

    if (enemy.patternCd > 0) enemy.patternCd -= dt;
    // Motifs propres aux nouveaux archétypes (v1.16), disponibles dès la phase 1.
    // Oracle : décret radiant (télégraphe puis rayon balayé d'éclats parables).
    // oraclePattern gère lui-même son état (déclenchement puis progression télégraphe → balayage → fin).
    if (enemy.bossKind === 'oracle' && !enemy.specialActive && this.oraclePattern(enemy, def, dt)) {
      return;
    }
    // Inquisiteur (v1.18) : sentence de feu (croix d'orbes en pluie retardée, doublée en phase 2).
    if (enemy.bossKind === 'inquisiteur' && !enemy.specialActive && this.inquisiteurPattern(enemy, def, dt)) {
      return;
    }
    // Horloger (v1.19) : aiguilles du temps (lames parables balayées en tour complet).
    if (enemy.bossKind === 'horloge' && !enemy.specialActive && this.horlogePattern(enemy, def, dt)) {
      return;
    }
    // Cœur de la Machine-Monde (v1.19) : surcharge (pulsations d'orbes en anneau et en pluie ciblée).
    if (enemy.bossKind === 'machine' && !enemy.specialActive && this.machinePattern(enemy, def, dt)) {
      return;
    }
    // Métamorphe (v1.24) : pluie de cuivre télégraphiée dont la densité suit le palier de PV.
    if (enemy.bossKind === 'metamorphe' && !enemy.specialActive && this.metamorphePattern(enemy, def, dt)) {
      return;
    }
    // Invocateur (v1.24) : ouvre des portes de cuivre et appelle des renforts.
    if (enemy.bossKind === 'invocateur' && !enemy.specialActive && this.invocateurPattern(enemy, def, dt)) {
      return;
    }
    if (!enemy.specialActive && enemy.patternCd <= 0) {
      if (enemy.bossKind === 'titan') {
        // Frappe sismique : une en phase 1, deux en phase 2, trois en dernier souffle.
        enemy.patternMove = 'titanSlam';
        enemy.slamCount = enemy.phase === 2 ? (enemy.enraged ? 3 : 2) : 1;
        enemy.windupMul = 1;
        enemy.state = 'windup';
        enemy.stateTime = 0;
        enemy.patternCd = (enemy.phase === 2 ? 4.6 : 5.6) * this.bossRate();
        this.hooks.onBossSpecial?.(BOSS_PATTERNS.titan.label);
        this.audio.play('ramCharge', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.45 });
        return;
      }
      if (enemy.bossKind === 'duelliste') {
        // Danse des lames : trois ruées enchaînées (phase 1), cinq en phase 2.
        enemy.patternMove = 'duelDash';
        enemy.dashCombo = enemy.phase === 2 ? (enemy.enraged ? 5 : 4) : 2;
        enemy.windupMul = 0.82;
        enemy.state = 'windup';
        enemy.stateTime = 0;
        enemy.patternCd = (enemy.phase === 2 ? 3.6 : 4.8) * this.bossRate();
        this.hooks.onBossSpecial?.(BOSS_PATTERNS.duelliste.label);
        this.audio.play('charge', { volume: 0.65, pan: this.panFor(enemy.pos), pitch: 1.25 });
        return;
      }
    }

    // Motif spécial de phase 2, propre à chaque archétype : anneaux de projectiles,
    // téléportations intercalées et ruées enchaînées, annoncé par un toast et un son.
    if (enemy.phase === 2) {
      const sp = BOSS_SPECIALS[enemy.bossKind];
      if (enemy.specialActive) {
        if (enemy.state === 'chase') {
          enemy.specialTimer -= dt;
          if (enemy.specialTimer <= 0) {
            enemy.specialLeft--;
            this.fireBossRing(enemy, sp, enemy.specialSpin);
            enemy.specialSpin += sp.spin;
            if (enemy.specialLeft <= 0) {
              enemy.specialActive = false;
              enemy.specialCd = (enemy.enraged ? sp.enragedCooldown : sp.cooldown) * this.bossRate();
              if (sp.dash > 0) {
                enemy.dashCombo = sp.dash - 1;
                enemy.windupMul = 0.62;
                enemy.state = 'windup';
                enemy.stateTime = 0;
                enemy.attackCd = 0.7;
              } else {
                enemy.attackCd = Math.max(enemy.attackCd, 0.8);
              }
            } else {
              enemy.specialTimer = sp.waveDelay;
              if (sp.hops > 0) this.teleportBoss(enemy, def);
            }
          }
        }
      } else {
        enemy.specialCd -= dt;
        if (enemy.specialCd <= 0 && !enemy.patternActive) {
          enemy.specialActive = true;
          enemy.specialLeft = sp.waves;
          enemy.specialSpin = rand(0, Math.PI * 2);
          enemy.specialTimer = 0.5;
          enemy.attackCd = Math.max(enemy.attackCd, 1.4);
          enemy.telegraph = 0.7;
          this.fx.ring(enemy.pos.clone(), 4);
          this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.2), new THREE.Vector3(0, 1, 0), 16, sp.color);
          this.audio.play('bossSpecial', { volume: 0.95, pan: this.panFor(enemy.pos) });
          this.hooks.onBossSpecial?.(sp.name);
        }
      }
    }

    if (enemy.attackCd <= 0 && !enemy.specialActive && !enemy.patternActive && enemy.state === 'chase') {
      const roll = Math.random();
      if (roll < def.volleyChance) {
        // Volée de projectiles parables, en éventail.
        const n = def.volleyCount;
        for (let i = 0; i < n; i++) {
          const off = (i - (n - 1) / 2) * def.volleySpread;
          this.shootAtPlayer(
            enemy,
            def.volleySpeed,
            def.volleyDamage,
            0,
            def.volleyColor,
            def.volleyKind,
            true,
            off,
            def.volleyScale,
          );
        }
        this.audio.play('sword', { volume: 0.8 });
        enemy.attackCd = (enemy.phase === 2 ? def.volleyCd2 : def.volleyCd1) * (enemy.enraged ? 0.68 : 1) * this.bossRate();
      } else if (roll < def.volleyChance + (1 - def.volleyChance) * def.meleeChance && dist < 9) {
        enemy.state = 'windup';
        enemy.stateTime = 0;
      } else {
        // Téléportation orbitale autour du joueur.
        this.teleportTimer -= dt;
        this.teleportBoss(enemy, def);
        enemy.attackCd = (enemy.phase === 2 ? def.teleportCd2 : def.teleportCd1) * (enemy.enraged ? 0.68 : 1) * this.bossRate();
      }
    }

    if (enemy.phase === 2) {
      this.rainTimer -= dt;
      if (this.rainTimer <= 0) {
        this.rainTimer = rand(def.rainInterval[0], def.rainInterval[1]) * (enemy.enraged ? 0.7 : 1) * this.bossRate();
        // Pluie de projectiles : plusieurs tombes autour du joueur.
        for (let i = 0; i < def.rainCount; i++) {
          const angle = Math.random() * Math.PI * 2;
          const radius = rand(1, def.rainRadius);
          this.spawnProjectile(
            new THREE.Vector3(
              this.player.pos.x + Math.cos(angle) * radius,
              this.player.pos.y + 16,
              this.player.pos.z + Math.sin(angle) * radius,
            ),
            new THREE.Vector3(0, -1, 0),
            def.rainDamage,
            def.rainSpeed,
            true,
            def.rainKind,
            0.9,
            def.volleyColor,
            def.rainKind === 'orb' ? 1.15 : 1,
          );
        }
        this.audio.play('sword', { volume: 0.8, pitch: 0.7 });
      }
    }
  }

  // Sentence de feu de l'Inquisiteur (v1.18) : une croix d'orbes enflammés tombe du plafond
  // autour de la position du joueur. En phase 2 : croix doublée avec orbe central, et le boss
  // se téléporte entre chaque croix ; le motif d'anneaux (VERDICT DE FEU) vient en renfort.
  private inquisiteurPattern(enemy: Enemy, def: BossDef, dt: number): boolean {
    if (!enemy.patternActive) {
      if (enemy.patternCd > 0 || enemy.state !== 'chase') return false;
      enemy.patternActive = true;
      enemy.patternPhase = 0;
      enemy.patternT = 0;
      enemy.patternCount = enemy.phase === 2 ? (enemy.enraged ? 3 : 2) : 1;
      enemy.attackCd = Math.max(enemy.attackCd, 1.6);
      enemy.telegraph = 0.7;
      enemy.parryWindow = false;
      this.fx.ring(enemy.pos.clone(), 4.6);
      this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.5), new THREE.Vector3(0, 1, 0), 20, def.volleyColor);
      this.audio.play('bossSpecial', { volume: 0.95, pan: this.panFor(enemy.pos) });
      this.hooks.onBossSpecial?.(BOSS_PATTERNS.inquisiteur.label);
      return true;
    }
    enemy.parryWindow = false;
    enemy.telegraph = 0.6;
    const ground = this.bossGround(enemy);
    enemy.pos.y = damp(enemy.pos.y, ground + def.hover + Math.sin(enemy.anim * 2.1) * 0.16, 5, dt);
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
    enemy.patternT += dt;
    const cast = 1.05 * this.bossRate();
    if (enemy.patternT >= cast && enemy.patternCount > 0) {
      enemy.patternT = 0;
      enemy.patternCount--;
      const px = this.player.pos.x;
      const pz = this.player.pos.z;
      const d = 2.4;
      const pts: [number, number][] = [
        [d, 0],
        [-d, 0],
        [0, d],
        [0, -d],
      ];
      if (enemy.phase === 2) pts.push([0, 0]);
      for (const [ox, oz] of pts) {
        this.spawnProjectile(
          new THREE.Vector3(px + ox, this.player.pos.y + 16, pz + oz),
          new THREE.Vector3(0, -1, 0),
          17,
          11,
          true,
          'orb',
          0,
          def.volleyColor,
          1.2,
        );
      }
      this.fx.ring(new THREE.Vector3(px, this.player.pos.y + 0.2, pz), 4.2);
      this.audio.play('sword', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 0.6 });
      if (enemy.patternCount <= 0) {
        enemy.patternActive = false;
        enemy.patternCd = (enemy.phase === 2 ? 4.2 : 5.6) * this.bossRate();
        enemy.attackCd = Math.max(enemy.attackCd, 0.7);
        if (enemy.phase === 2) this.teleportBoss(enemy, def);
      } else if (enemy.phase === 2) {
        this.teleportBoss(enemy, def);
        enemy.patternT = cast * 0.4;
      }
    }
    return true;
  }

  // Aiguilles du Temps de l'Horloger (v1.19) : deux aiguilles opposées (quatre en phase 2) balaient
  // l'arène en tournant et lâchent des lames parables le long de leur course. Télégraphe d'abord,
  // puis balayage complet ; en phase 2, plusieurs balayages enchaînés avec téléportation entre eux.
  // Pluie de cuivre du Métamorphe (v1.24) : télégraphe (cercles au sol verrouillés autour du joueur)
  // puis chute d'orbes parables ; le nombre de cercles (1 à 4), les dégâts et la salve rotative
  // (paliers 2 et 3, deux salves au dernier palier) suivent le palier de PV.
  private metamorphePattern(enemy: Enemy, def: BossDef, dt: number): boolean {
    if (!enemy.patternActive) {
      if (enemy.patternCd > 0 || enemy.state !== 'chase') return false;
      const tier = enemy.bossTier;
      enemy.patternActive = true;
      enemy.patternPhase = 0;
      enemy.patternT = 0;
      enemy.patternCount = tier + 1;
      enemy.patternAngle = rand(0, Math.PI * 2);
      enemy.volley = [];
      for (let i = 0; i < enemy.patternCount; i++) {
        const a = rand(0, Math.PI * 2);
        const r = i === 0 ? 0 : rand(1.6, 2.6);
        enemy.volley.push(
          this.player.pos.x + Math.cos(a) * r + this.player.vel.x * 0.2,
          this.player.pos.z + Math.sin(a) * r + this.player.vel.z * 0.2,
        );
      }
      enemy.attackCd = Math.max(enemy.attackCd, 1.7);
      enemy.telegraph = 0.75;
      enemy.parryWindow = false;
      this.fx.ring(enemy.pos.clone(), 4.6);
      this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.5), new THREE.Vector3(0, 1, 0), 20, def.volleyColor);
      this.audio.play('bossSpecial', { volume: 0.95, pan: this.panFor(enemy.pos) });
      this.hooks.onBossSpecial?.(BOSS_PATTERNS[enemy.bossKind].label);
      return true;
    }
    enemy.parryWindow = false;
    enemy.telegraph = 0.6;
    const ground = this.bossGround(enemy);
    enemy.pos.y = damp(enemy.pos.y, ground + def.hover + Math.sin(enemy.anim * 2.3) * 0.16, 5, dt);
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
    enemy.patternT += dt;
    const charge = 0.85 * this.bossRate();
    if (enemy.patternT >= charge) {
      const tier = enemy.bossTier;
      for (let i = 0; i < enemy.patternCount; i++) {
        const tx = enemy.volley[i * 2] ?? enemy.pos.x;
        const tz = enemy.volley[i * 2 + 1] ?? enemy.pos.z;
        this.spawnProjectile(
          new THREE.Vector3(tx, this.player.pos.y + 16, tz),
          new THREE.Vector3(0, -1, 0),
          12 + tier * 2,
          13,
          true,
          'orb',
          0,
          0xff9a4a,
          1.15,
        );
      }
      if (tier >= 1) {
        const n = 8 + tier * 2;
        const rings = tier >= 3 ? 2 : 1;
        const origin = new THREE.Vector3(enemy.pos.x, Math.min(enemy.pos.y + 1.0, this.player.pos.y + 1.1), enemy.pos.z);
        for (let k = 0; k < rings; k++) {
          for (let i = 0; i < n; i++) {
            const a = enemy.patternAngle + (k * Math.PI) / n + (i / n) * Math.PI * 2;
            this.spawnProjectile(origin, new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), 10, 13, true, 'orb', 0, def.volleyColor, 1.0);
          }
        }
      }
      this.fx.ring(enemy.pos.clone().setY(ground + 0.2), 5);
      this.audio.play('slam', { volume: 0.5, pan: this.panFor(enemy.pos), pitch: 1.2 });
      enemy.patternActive = false;
      enemy.patternCd = (tier >= 3 ? 2.6 : tier >= 2 ? 3.2 : 3.9) * this.bossRate();
      enemy.attackCd = Math.max(enemy.attackCd, 0.8 * this.bossRate());
    }
    return true;
  }

  // Invocateur (v1.24) : télégraphie (0,8 s, anneau au sol) puis ouvre trois portes de cuivre autour de
  // lui et appelle des renforts (deux FONDEURS et un DRONE, ou deux FONDEURS et un LAMEUR en phase 2),
  // 6 renforts vivants au plus (×0,6 PV). Les renforts portent summonerId = id du boss.
  private invocateurPattern(enemy: Enemy, def: BossDef, dt: number): boolean {
    const aliveAdds = (): number => this.list.filter((e) => e.alive && !e.boss && e.summonerId === enemy.id).length;
    if (!enemy.patternActive) {
      if (enemy.patternCd > 0 || enemy.state !== 'chase') return false;
      if (aliveAdds() >= 6) {
        enemy.patternCd = 1.2;
        return false;
      }
      enemy.patternActive = true;
      enemy.patternPhase = 0;
      enemy.patternT = 0;
      enemy.patternAngle = rand(0, Math.PI * 2);
      enemy.attackCd = Math.max(enemy.attackCd, 1.5);
      enemy.telegraph = 0.8;
      enemy.parryWindow = false;
      this.audio.play('charge', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 0.6 });
      this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.4), new THREE.Vector3(0, 1, 0), 18, def.volleyColor);
      this.hooks.onBossSpecial?.(BOSS_PATTERNS[enemy.bossKind].label);
      return true;
    }
    enemy.parryWindow = false;
    enemy.telegraph = 0.6;
    const ground = this.bossGround(enemy);
    enemy.pos.y = damp(enemy.pos.y, ground + def.hover + Math.sin(enemy.anim * 2.1) * 0.15, 5, dt);
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
    enemy.patternT += dt;
    const tele = 0.8 * this.bossRate();
    if (enemy.patternT >= tele) {
      const kinds: EnemyType[] = enemy.phase === 2 ? ['fondeur', 'fondeur', 'lameur'] : ['fondeur', 'fondeur', 'drone'];
      let adds = aliveAdds();
      for (let i = 0; i < 3 && adds < 6; i++) {
        const a = enemy.patternAngle + (i / 3) * Math.PI * 2;
        const sx = enemy.pos.x + Math.cos(a) * 3.4;
        const sz = enemy.pos.z + Math.sin(a) * 3.4;
        const gy = this.world.groundAt(sx, enemy.pos.y + 0.6, sz);
        const child = this.spawn(kinds[i]!, new THREE.Vector3(sx, Math.max(0, gy), sz), false);
        child.summonerId = enemy.id;
        child.hp = Math.max(1, Math.round(child.hp * 0.6));
        child.maxHp = child.hp;
        adds++;
      }
      this.fx.ring(enemy.pos.clone().setY(ground + 0.2), 4);
      this.audio.play('steam', { volume: 0.6, pan: this.panFor(enemy.pos), pitch: 0.7 });
      enemy.patternActive = false;
      enemy.patternCd = (enemy.phase === 2 ? 5.4 : 6.4) * this.bossRate();
      enemy.attackCd = Math.max(enemy.attackCd, 0.9 * this.bossRate());
    }
    return true;
  }

  private horlogePattern(enemy: Enemy, def: BossDef, dt: number): boolean {
    if (!enemy.patternActive) {
      if (enemy.patternCd > 0 || enemy.state !== 'chase') return false;
      enemy.patternActive = true;
      enemy.patternPhase = 0;
      enemy.patternT = 0;
      enemy.patternCount = enemy.phase === 2 ? (enemy.enraged ? 3 : 2) : 1;
      enemy.patternDir = Math.random() < 0.5 ? -1 : 1;
      enemy.patternAngle = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
      enemy.attackCd = Math.max(enemy.attackCd, 1.7);
      enemy.telegraph = 0.75;
      enemy.parryWindow = false;
      this.fx.ring(enemy.pos.clone(), 4.4);
      this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.4), new THREE.Vector3(0, 1, 0), 18, def.volleyColor);
      this.audio.play('sniperLock', { volume: 0.9, pan: this.panFor(enemy.pos), pitch: 0.7 });
      this.hooks.onBossSpecial?.(BOSS_PATTERNS.horloge.label);
      return true;
    }
    enemy.parryWindow = false;
    enemy.telegraph = 0.6;
    const ground = this.bossGround(enemy);
    enemy.pos.y = damp(enemy.pos.y, ground + def.hover + Math.sin(enemy.anim * 2.2) * 0.15, 5, dt);
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
    enemy.patternT += dt;
    const tele = 0.8 * this.bossRate();
    const origin = new THREE.Vector3(enemy.pos.x, Math.min(enemy.pos.y + 0.9, this.player.pos.y + 1.15), enemy.pos.z);
    if (enemy.patternPhase === 0) {
      // Télégraphe : l'aiguille s'aligne sur le joueur avant de partir.
      const target = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
      let diff = target - enemy.patternAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      enemy.patternAngle += diff * Math.min(1, 2.2 * dt);
      enemy.fireAcc = 0;
      if (enemy.patternT >= tele) {
        enemy.patternPhase = 1;
        enemy.patternT = 0;
        this.audio.play('beam', { volume: 0.9, pan: this.panFor(enemy.pos), pitch: 1.2 });
      }
      return true;
    }
    // Balayage : un tour complet en ~2,2 s (plus rapide en phase 2 ou en dernier souffle).
    const rate = Math.sqrt(Math.max(0.45, this.bossRate()));
    const sweepDur = (enemy.enraged ? 1.5 : enemy.phase === 2 ? 1.8 : 2.2) / rate;
    enemy.patternAngle += (Math.PI * 2 / sweepDur) * enemy.patternDir * dt;
    enemy.fireAcc += dt;
    const step = 0.11;
    let guard = 0;
    while (enemy.fireAcc >= step && guard++ < 4) {
      enemy.fireAcc -= step;
      const angles = enemy.phase === 2
        ? [enemy.patternAngle, enemy.patternAngle + Math.PI, enemy.patternAngle + Math.PI / 2, enemy.patternAngle - Math.PI / 2]
        : [enemy.patternAngle, enemy.patternAngle + Math.PI];
      for (const a of angles) {
        const dir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
        this.spawnProjectile(origin, dir, 12, 19 * rate, true, 'sword', 0, def.volleyColor, 0.9);
      }
    }
    if (enemy.patternT >= sweepDur) {
      enemy.patternCount--;
      if (enemy.patternCount > 0) {
        enemy.patternPhase = 0;
        enemy.patternT = 0;
        enemy.patternDir *= -1;
        enemy.patternAngle = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
        if (enemy.phase === 2) this.teleportBoss(enemy, def);
        this.audio.play('sniperLock', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 0.8 });
      } else {
        enemy.patternActive = false;
        enemy.patternCd = (enemy.phase === 2 ? 4.0 : 5.2) * this.bossRate();
        enemy.attackCd = Math.max(enemy.attackCd, 0.9 * this.bossRate());
      }
    }
    return true;
  }

  // Surcharge du Cœur de la Machine-Monde (v1.19) : le cœur se charge, puis relâche des décharges
  // en pulsations (2 en phase 1, 3 ou 4 en phase 2) : anneau d'orbes autour du boss et pluie
  // ciblée autour du joueur. En phase 2, il se téléporte entre chaque pulsation.
  private machinePattern(enemy: Enemy, def: BossDef, dt: number): boolean {
    if (!enemy.patternActive) {
      if (enemy.patternCd > 0 || enemy.state !== 'chase') return false;
      enemy.patternActive = true;
      enemy.patternPhase = 0;
      enemy.patternT = 0;
      enemy.patternCount = enemy.phase === 2 ? (enemy.enraged ? 4 : 3) : 2;
      enemy.patternAngle = rand(0, Math.PI * 2);
      enemy.attackCd = Math.max(enemy.attackCd, 1.8);
      enemy.telegraph = 0.8;
      enemy.parryWindow = false;
      this.fx.ring(enemy.pos.clone(), 5);
      this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.6), new THREE.Vector3(0, 1, 0), 22, def.volleyColor);
      this.audio.play('bossSpecial', { volume: 0.95, pan: this.panFor(enemy.pos) });
      this.hooks.onBossSpecial?.(BOSS_PATTERNS.machine.label);
      return true;
    }
    enemy.parryWindow = false;
    enemy.telegraph = 0.6;
    const ground = this.bossGround(enemy);
    enemy.pos.y = damp(enemy.pos.y, ground + def.hover + Math.sin(enemy.anim * 2.4) * 0.18, 5, dt);
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
    enemy.patternT += dt;
    const charge = 0.95 * this.bossRate();
    const gap = (enemy.phase === 2 ? 0.62 : 0.8) * this.bossRate();
    if (enemy.patternT >= charge && enemy.patternCount > 0) {
      enemy.patternT = 0;
      enemy.patternCount--;
      const n = enemy.phase === 2 ? 14 : 12;
      const origin = new THREE.Vector3(enemy.pos.x, Math.min(enemy.pos.y + 1.0, this.player.pos.y + 1.1), enemy.pos.z);
      for (let i = 0; i < n; i++) {
        const a = enemy.patternAngle + (i / n) * Math.PI * 2;
        this.spawnProjectile(origin, new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), 11, 13, true, 'orb', 0, def.volleyColor, 1.1);
      }
      enemy.patternAngle += Math.PI / n;
      const drops = enemy.phase === 2 ? 5 : 4;
      for (let i = 0; i < drops; i++) {
        const a = (i / drops) * Math.PI * 2 + rand(0, 0.6);
        this.spawnProjectile(
          new THREE.Vector3(this.player.pos.x + Math.cos(a) * 2.6, this.player.pos.y + 16, this.player.pos.z + Math.sin(a) * 2.6),
          new THREE.Vector3(0, -1, 0),
          17,
          11,
          true,
          'orb',
          0,
          def.volleyColor,
          1.2,
        );
      }
      this.fx.ring(new THREE.Vector3(enemy.pos.x, ground + 0.2, enemy.pos.z), 5.4);
      this.audio.play('sword', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 0.5 });
      if (enemy.patternCount <= 0) {
        enemy.patternActive = false;
        enemy.patternCd = (enemy.phase === 2 ? 4.6 : 6.0) * this.bossRate();
        enemy.attackCd = Math.max(enemy.attackCd, 0.8 * this.bossRate());
        if (enemy.phase === 2) this.teleportBoss(enemy, def);
      } else {
        enemy.patternT = charge - gap;
        if (enemy.phase === 2) this.teleportBoss(enemy, def);
      }
    }
    return true;
  }

  // ---------------------------------------------------- motifs des nouveaux boss (v1.16)
  // Décret radiant de l'Oracle : télégraphe (le rayon s'oriente vers le joueur), puis balayage
  // d'éclats parables émis le long d'un rayon rotatif. En phase 2, deux rayons opposés balaient
  // à chaque décret et le boss se téléporte entre deux décrets.
  private oraclePattern(enemy: Enemy, def: BossDef, dt: number): boolean {
    if (!enemy.patternActive) {
      if (enemy.patternCd > 0 || enemy.state !== 'chase') return false;
      enemy.patternActive = true;
      enemy.patternPhase = 0;
      enemy.patternT = 0;
      enemy.patternCount = enemy.phase === 2 ? (enemy.enraged ? 3 : 2) : 1;
      enemy.patternDir = Math.random() < 0.5 ? -1 : 1;
      enemy.patternAngle = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
      enemy.attackCd = Math.max(enemy.attackCd, 1.8);
      enemy.telegraph = 0.7;
      enemy.parryWindow = false;
      this.fx.ring(enemy.pos.clone(), 4.2);
      this.fx.sparks(enemy.pos.clone().setY(enemy.pos.y + 1.4), new THREE.Vector3(0, 1, 0), 18, def.volleyColor);
      this.audio.play('sniperLock', { volume: 0.9, pan: this.panFor(enemy.pos), pitch: 0.55 });
      this.hooks.onBossSpecial?.(BOSS_PATTERNS.oracle.label);
      return true;
    }
    enemy.parryWindow = false;
    enemy.telegraph = 0.6;
    const ground = this.bossGround(enemy);
    enemy.pos.y = damp(enemy.pos.y, ground + def.hover + 0.5 + Math.sin(enemy.anim * 2.2) * 0.15, 5, dt);
    enemy.yaw = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
    enemy.patternT += dt;
    const tele = 0.82 * this.bossRate();
    const origin = new THREE.Vector3(enemy.pos.x, Math.min(enemy.pos.y + 0.9, this.player.pos.y + 1.15), enemy.pos.z);
    if (enemy.patternPhase === 0) {
      // Télégraphe : le rayon suit lentement le joueur (on peut déjà esquiver sur le côté).
      const target = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
      let diff = target - enemy.patternAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      enemy.patternAngle += diff * Math.min(1, 2.4 * dt);
      enemy.fireAcc = 0;
      if (enemy.patternT >= tele) {
        enemy.patternPhase = 1;
        enemy.patternT = 0;
        this.audio.play('beam', { volume: 0.95, pan: this.panFor(enemy.pos) });
      }
      return true;
    }
    // Balayage : 150° en ~2,2 s (plus rapide en phase 2 ou en dernier souffle).
    const rate = Math.sqrt(Math.max(0.45, this.bossRate()));
    const sweepDur = (enemy.enraged ? 1.55 : enemy.phase === 2 ? 1.9 : 2.2) / rate;
    const sweepArc = 2.6;
    enemy.patternAngle += (sweepArc / sweepDur) * enemy.patternDir * dt;
    enemy.fireAcc += dt;
    const step = 0.1;
    let guard = 0;
    while (enemy.fireAcc >= step && guard++ < 4) {
      enemy.fireAcc -= step;
      const angles = [enemy.patternAngle];
      if (enemy.phase === 2) angles.push(enemy.patternAngle + Math.PI);
      for (const a of angles) {
        const dir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
        this.spawnProjectile(origin, dir, 12, 19 * rate, true, 'sword', 0, def.volleyColor, 0.9);
      }
    }
    if (enemy.patternT >= sweepDur) {
      enemy.patternCount--;
      if (enemy.patternCount > 0) {
        enemy.patternPhase = 0;
        enemy.patternT = 0;
        enemy.patternDir *= -1;
        enemy.patternAngle = Math.atan2(this.player.pos.x - enemy.pos.x, this.player.pos.z - enemy.pos.z);
        if (enemy.phase === 2) this.teleportBoss(enemy, def);
        this.audio.play('sniperLock', { volume: 0.8, pan: this.panFor(enemy.pos), pitch: 0.6 });
      } else {
        enemy.patternActive = false;
        enemy.patternCd = (enemy.phase === 2 ? 4.2 : 5.4) * this.bossRate();
        enemy.attackCd = Math.max(enemy.attackCd, 0.9 * this.bossRate());
      }
    }
    return true;
  }

  // Impact sismique du Titan : dégâts de zone, anneau d'orbes lent au sol et pluie de blocs.
  private titanImpact(enemy: Enemy, def: BossDef): void {
    const ground = enemy.arenaGroundY;
    const pos = new THREE.Vector3(enemy.pos.x, ground, enemy.pos.z);
    const ringR = enemy.enraged ? 9 : 7.5;
    this.fx.explosion(pos.clone().setY(ground + 0.6), 6);
    this.fx.ring(pos.clone().setY(ground + 0.2), ringR);
    this.fx.ring(pos.clone().setY(ground + 0.35), ringR * 0.55);
    this.fx.ring(pos.clone().setY(ground + 0.5), ringR * 0.3);
    this.fx.flash(pos.clone().setY(ground + 1.2), 7);
    this.audio.play('bossSlam', { volume: 1.2, pan: this.panFor(enemy.pos) });
    this.player.addShake(0.75 * clamp(1 - this.playerDist(enemy) / 24, 0.12, 1));
    this.damageAreaPlayer(pos, enemy.enraged ? 6.4 : 5.6, 26);
    // Onde de choc : anneau d'orbes lent au ras du sol.
    const n = enemy.enraged ? 18 : 14;
    const origin = new THREE.Vector3(enemy.pos.x, Math.min(ground + 1.0, this.player.pos.y + 1.0), enemy.pos.z);
    const off = rand(0, Math.PI * 2);
    for (let i = 0; i < n; i++) {
      const a = off + (i / n) * Math.PI * 2;
      const dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      this.spawnProjectile(origin, dir, 14, enemy.phase === 2 ? 11 : 9.5, true, 'orb', 0, def.volleyColor, 1.1);
    }
    // Pluie de blocs autour du joueur.
    const rocks = enemy.phase === 2 ? 4 : 2;
    for (let i = 0; i < rocks; i++) {
      const a = rand(0, Math.PI * 2);
      const r = rand(1.5, 6);
      this.spawnProjectile(
        new THREE.Vector3(this.player.pos.x + Math.cos(a) * r, this.player.pos.y + 15, this.player.pos.z + Math.sin(a) * r),
        new THREE.Vector3(0, -1, 0),
        20,
        11,
        true,
        'orb',
        0.35,
        def.volleyColor,
        1.3,
      );
    }
  }

  // Retient un point (position d'impact visée) dans l'arène du boss.
  private clampPointToArena(enemy: Enemy, v: THREE.Vector3): void {
    const a = enemy.arena;
    if (!a) return;
    if (a.kind === 'circle') {
      const dx = v.x - a.cx;
      const dz = v.z - a.cz;
      const r = Math.hypot(dx, dz);
      const lim = Math.max(0.5, a.r - 1);
      if (r > lim) {
        v.x = a.cx + (dx / r) * lim;
        v.z = a.cz + (dz / r) * lim;
      }
      return;
    }
    const pad = enemy.radius + 0.4;
    v.x = clamp(v.x, a.minX + pad, a.maxX - pad);
    v.z = clamp(v.z, a.minZ + pad, a.maxZ - pad);
  }

  // Sol sous le boss : plafonné à 1,6 m au-dessus du sol de l'arène pour qu'un couvert bas
  // ne l'envoie jamais au plafond.
  private bossGround(enemy: Enemy): number {
    return Math.min(this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.5, enemy.pos.z), enemy.arenaGroundY + 1.6);
  }

  // Téléportation orbitale autour du joueur (attaque de base et motif spécial).
  private teleportBoss(enemy: Enemy, def: BossDef): void {
    const angle = Math.random() * Math.PI * 2;
    const r = def.teleportR;
    this.fx.ring(enemy.pos.clone(), 2);
    this.fx.steam(enemy.pos.clone(), 8);
    enemy.pos.set(this.player.pos.x + Math.cos(angle) * r, enemy.pos.y, this.player.pos.z + Math.sin(angle) * r);
    this.clampBossPos(enemy);
    enemy.pos.y = this.bossGround(enemy) + def.hover;
    this.fx.ring(enemy.pos.clone(), 2);
    this.audio.play('whiplash', { volume: 0.6 });
  }

  // Anneau de projectiles parables autour du boss (motif spécial de phase 2).
  // En Nouveau Jeu + (et au palier 5+ du Boss Rush), l'anneau devient une double couronne :
  // deux cercles entrelacés, la couronne interne plus petite et un peu plus lente.
  private fireBossRing(enemy: Enemy, sp: BossSpecial, offset: number): void {
    if (sp.ring <= 0) return;
    // L'anneau part du corps du boss mais vise la poitrine du joueur : un boss qui flotte haut
    // (chœur, wyrm, Gabriel) ne voit pas ses projectiles passer au-dessus d'un joueur au sol.
    const origin = new THREE.Vector3(enemy.pos.x, Math.min(enemy.pos.y + 1.0, this.player.pos.y + 1.15), enemy.pos.z);
    const dir = new THREE.Vector3();
    const crowns = this.ringCrowns();
    for (let c = 0; c < crowns; c++) {
      const n = sp.ring;
      const off = offset + (c > 0 ? Math.PI / n : 0);
      const scale = c === 0 ? sp.scale : sp.scale * 0.82;
      const speed = c === 0 ? sp.speed : sp.speed * 0.88;
      for (let i = 0; i < n; i++) {
        const a = off + (i / n) * Math.PI * 2;
        dir.set(Math.cos(a), 0, Math.sin(a));
        this.spawnProjectile(origin, dir, sp.damage, speed, true, sp.kind, 0, sp.color, scale);
      }
    }
    this.audio.play('sword', { volume: 0.7, pitch: crowns > 1 ? 0.6 : 0.7, pan: this.panFor(enemy.pos) });
  }

  // Le boss n'a pas de collision : on le retient dans l'arène de son niveau
  // (cercle pour Gabriel, rectangle pour les autres) pour qu'il ne recule ni
  // ne se téléporte dans le vide autour.
  private clampBossPos(enemy: Enemy): void {
    const a = enemy.arena;
    if (!a) return;
    if (a.kind === 'circle') {
      const dx = enemy.pos.x - a.cx;
      const dz = enemy.pos.z - a.cz;
      const r = Math.hypot(dx, dz);
      if (r > a.r) {
        enemy.pos.x = a.cx + (dx / r) * a.r;
        enemy.pos.z = a.cz + (dz / r) * a.r;
      }
      return;
    }
    const pad = enemy.radius + 0.3;
    enemy.pos.x = clamp(enemy.pos.x, a.minX + pad, a.maxX - pad);
    enemy.pos.z = clamp(enemy.pos.z, a.minZ + pad, a.maxZ - pad);
  }

  // ---------------------------------------------------------------- helpers
  private damagePlayer(amount: number, enemy: Enemy): void {
    if (!this.player.isAlive()) return;
    this.player.takeDamage(amount * this.dmgMul(), enemy.pos);
  }

  private damageAreaPlayer(pos: THREE.Vector3, radius: number, damage: number): void {
    const d = Math.hypot(this.player.pos.x - pos.x, this.player.pos.z - pos.z);
    if (d <= radius) {
      this.player.takeDamage(damage * this.dmgMul() * (1 - d / (radius * 1.4)), pos);
    }
  }

  private shootAtPlayer(
    enemy: Enemy,
    speed: number,
    damage: number,
    predict: number,
    color: number,
    kind: Projectile['kind'],
    parryable: boolean,
    yOffset = 0,
    scaleMul = 1,
  ): void {
    const origin = new THREE.Vector3(enemy.pos.x, enemy.pos.y + enemy.headY, enemy.pos.z);
    const target = this.player.pos.clone().setY(this.player.pos.y + 1);
    if (predict > 0) {
      target.x += this.player.vel.x * predict;
      target.z += this.player.vel.z * predict;
    }
    const dir = target.sub(origin).normalize();
    if (yOffset !== 0) {
      dir.x += yOffset;
      dir.normalize();
    }
    this.spawnProjectile(origin, dir, damage, speed, parryable, kind, 0, color, scaleMul);
    this.audio.play('revolver', { volume: 0.3, pan: this.panFor(enemy.pos), pitch: 1.6 });
  }

  private spawnProjectile(
    pos: THREE.Vector3,
    dir: THREE.Vector3,
    damage: number,
    speed: number,
    parryable: boolean,
    kind: Projectile['kind'],
    delay = 0,
    color = 0xff6a3a,
    scaleMul = 1,
    bounces = 0,
    pierce = false,
    life = 6,
    roll = false,
  ): void {
    let slot = this.projectiles.findIndex((p) => !p.active);
    if (slot < 0) slot = 0;
    const p = this.projectiles[slot];
    if (!p) return;
    p.active = true;
    p.pos.copy(pos);
    p.vel.copy(dir).multiplyScalar(speed);
    p.life = life;
    p.pierce = pierce;
    p.roll = roll;
    p.damage = damage;
    p.radius = (kind === 'sword' ? 0.4 : 0.28) * Math.max(0.8, scaleMul);
    p.parryable = parryable;
    p.reflected = false;
    p.kind = kind;
    p.delay = delay;
    p.homing = 0;
    p.bounces = bounces;
    p.scale = (kind === 'sword' ? 1.8 : 1) * scaleMul;
    this.projColors[slot]!.setHex(color);
    this.projMesh.setColorAt(slot, this.projColors[slot]!);
    if (this.projMesh.instanceColor) this.projMesh.instanceColor.needsUpdate = true;
  }

  private startLaser(enemy: Enemy): void {
    if (!this.laser) {
      const geo = new THREE.BoxGeometry(0.4, 30, 0.4);
      const mat = new THREE.MeshBasicMaterial({ color: 0xff1020, transparent: true, opacity: 0.4 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.laser = { active: false, x: 0, z: 0, timer: 0, fired: false, mesh };
    }
    this.laser.active = true;
    this.laser.x = this.player.pos.x;
    this.laser.z = this.player.pos.z;
    this.laser.timer = 1.4;
    this.laser.fired = false;
    this.laser.mesh.position.set(this.laser.x, enemy.pos.y - 4, this.laser.z);
    this.laser.mesh.visible = true;
    (this.laser.mesh.material as THREE.MeshBasicMaterial).opacity = 0.3;
  }

  private updateLaser(dt: number): void {
    if (!this.laser || !this.laser.active) return;
    this.laser.timer -= dt;
    const mat = this.laser.mesh.material as THREE.MeshBasicMaterial;
    if (!this.laser.fired) {
      mat.opacity = 0.25 + Math.sin(performance.now() * 0.03) * 0.15;
      this.laser.mesh.scale.x = 0.6 + Math.sin(performance.now() * 0.02) * 0.2;
      if (this.laser.timer <= 0) {
        this.laser.fired = true;
        this.laser.timer = 0.28;
        mat.opacity = 1;
        this.laser.mesh.scale.x = 1;
        this.laser.mesh.scale.z = 1;
        const d = Math.hypot(this.player.pos.x - this.laser.x, this.player.pos.z - this.laser.z);
        if (d < 1.6) this.player.takeDamage(26 * this.dmgMul(), new THREE.Vector3(this.laser.x, this.player.pos.y, this.laser.z));
        this.partnerLaserHit(this.laser.x, this.laser.z);
        this.audio.play('railFire', { volume: 0.9, pitch: 1.2 });
        this.player.addShake(0.4);
        this.fx.sparks(new THREE.Vector3(this.laser.x, this.player.pos.y, this.laser.z), new THREE.Vector3(0, 1, 0), 16, 0xff3040);
      }
    } else if (this.laser.timer <= 0) {
      this.laser.active = false;
      this.laser.mesh.visible = false;
    }
  }

  private updateProjectiles(dt: number): void {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    let dirty = false;
    for (let i = 0; i < this.projectiles.length; i++) {
      const p = this.projectiles[i]!;
      if (!p.active) continue;
      if (p.delay > 0) {
        p.delay -= dt;
        p.pos.y -= dt * 2;
      } else {
        p.life -= dt;
        p.pos.addScaledVector(p.vel, dt);
        // LE BOULET (v1.83) : roule au ras du sol, il épouse le relief à 0,35 m au-dessus du sol.
        if (p.roll) p.pos.y = this.world.groundAt(p.pos.x, p.pos.y + 1.0, p.pos.z) + BOULET_ROLL_Y;
        // Collision monde.
        const dir = this.tmp.copy(p.vel).normalize();
        let hit = this.world.raycast(p.pos, dir, p.vel.length() * dt + 0.3);
        // RICOCHEUR (v1.26) : l'orbe repart sur la normale du mur tant qu'il lui reste des rebonds.
        if (hit && p.bounces > 0) {
          p.bounces -= 1;
          p.pos.addScaledVector(hit.normal, 0.15);
          p.vel.reflect(hit.normal);
          this.fx.sparks(hit.point, hit.normal, 6, 0x5affc0);
          this.audio.play('click', { volume: 0.28, pitch: 1.8, pan: this.panFor(p.pos) });
          hit = null;
        }
        // LE PERFORATEUR (v1.51) : l'orbe traverse murs, piliers et couverts.
        if (hit && p.pierce) hit = null;
        if (hit) {
          this.fx.sparks(hit.point, hit.normal, 5, 0xffc080);
          p.active = false;
          this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
          continue;
        }
        // Collision joueur.
        if (!p.reflected) {
          const px = this.player.pos.x;
          const pz = this.player.pos.z;
          const py = this.player.pos.y + 0.9;
          if (
            Math.hypot(p.pos.x - px, p.pos.z - pz) < 0.75 + p.radius &&
            p.pos.y > this.player.pos.y - 0.3 &&
            p.pos.y < this.player.pos.y + 1.9
          ) {
            this.player.takeDamage(p.damage * this.dmgMul(), p.pos);
            this.fx.blood(p.pos.clone(), dir.clone().negate(), 8, 4);
            p.active = false;
            this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
            continue;
          }
          // COOP hôte : le coéquipier peut aussi être touché par les projectiles ennemis.
          if (this.partner && this.partner.alive()) {
            const mpos = this.partner.pos;
            if (
              Math.hypot(p.pos.x - mpos.x, p.pos.z - mpos.z) < 0.75 + p.radius &&
              p.pos.y > mpos.y - 0.3 &&
              p.pos.y < mpos.y + 1.9
            ) {
              this.fx.blood(p.pos.clone(), dir.clone().negate(), 8, 4);
              p.active = false;
              this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
              this.partner.onDamage(p.damage * this.dmgMul(), p.pos.clone());
              continue;
            }
          }
        } else {
          // Projectile renvoyé : il blesse les ennemis.
          const hitEnemy = this.raycastEnemy(p.pos, dir, p.vel.length() * dt + 0.6);
          if (hitEnemy) {
            this.fx.explosion(hitEnemy.point, 1.4);
            this.damageArea(hitEnemy.point, 3, p.damage, {
              point: hitEnemy.point,
              dir: dir.clone(),
              headshot: false,
              source: 'reflect',
            });
            p.active = false;
            this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
            continue;
          }
        }
        if (p.pos.y < -200) p.active = false;
      }
      if (p.life <= 0 || p.pos.distanceToSquared(this.player.pos) > 120 * 120) p.active = false;
      if (!p.active) {
        this.projMesh.setMatrixAt(i, m.makeScale(0, 0, 0));
        continue;
      }
      q.setFromAxisAngle(this.tmp.set(1, 1, 1).normalize(), performance.now() * 0.004);
      scale.setScalar(p.scale * (p.delay > 0 ? 0.4 : 1));
      m.compose(p.pos, q, scale);
      this.projMesh.setMatrixAt(i, m);
      dirty = true;
    }
    if (dirty) {
      this.projMesh.instanceMatrix.needsUpdate = true;
      this.projMesh.count = this.projectiles.length;
    }
    void m;
  }

  // Boss final : ange de la mine. Armure ivoire et or, cape cramoisie, six ailes
  // articulées, auréole à deux anneaux et éclats, épée à runes, orbe à la main gauche.
  private buildBossMesh(): THREE.Group {
    const group = new THREE.Group();
    const armor = new THREE.MeshLambertMaterial({ color: 0xd9ccab, emissive: 0x1a1610, flatShading: true });
    const armorHi = new THREE.MeshLambertMaterial({ color: 0xf2e9d2, emissive: 0x1c1812, flatShading: true });
    const dark = new THREE.MeshLambertMaterial({ color: 0x2c261d, emissive: 0x0e0c08, flatShading: true });
    const cloth = new THREE.MeshLambertMaterial({ color: 0x561c22, emissive: 0x1d0608, flatShading: true });
    const gold = new THREE.MeshLambertMaterial({ color: 0xd8a83a, emissive: 0x4a3208, flatShading: true });
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xffe9a0 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffe9a0 });
    const bladeMat = new THREE.MeshBasicMaterial({ color: 0xffe9a0 });
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffd05a });
    const handMat = new THREE.MeshBasicMaterial({ color: 0xff8a3a });

    const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      return m;
    };

    const body = new THREE.Group();
    group.add(body);

    // Cape déchirée et tabard.
    const cape = box(1.4, 1.85, 0.1, cloth, 0, 1.5, -0.44);
    cape.rotation.x = 0.12;
    body.add(cape);
    for (let i = 0; i < 3; i++) {
      const strip = box(0.34, 0.5 + i * 0.12, 0.08, cloth, (i - 1) * 0.42, 0.35, -0.56);
      strip.rotation.x = 0.2;
      strip.rotation.z = (i - 1) * 0.08;
      body.add(strip);
    }
    body.add(box(0.42, 1.05, 0.08, cloth, 0, 0.82, 0.36));
    body.add(box(0.46, 0.1, 0.1, gold, 0, 0.32, 0.36));

    // Jambes, bassin, ceinture, abdomen et plastron.
    for (const side of [-1, 1]) {
      body.add(box(0.3, 0.7, 0.34, dark, side * 0.3, 0.55, 0));
      body.add(box(0.36, 0.26, 0.46, armor, side * 0.3, 0.2, 0.06));
      body.add(box(0.38, 0.08, 0.48, gold, side * 0.3, 0.42, 0.06));
    }
    body.add(box(0.95, 0.42, 0.64, armor, 0, 1.22, 0));
    body.add(box(1.05, 0.15, 0.7, gold, 0, 1.4, 0));
    body.add(box(0.22, 0.2, 0.12, coreMat, 0, 1.4, 0.36));
    body.add(box(0.82, 0.34, 0.6, dark, 0, 1.58, 0));
    body.add(box(1.16, 1.02, 0.74, armor, 0, 2.02, 0));
    body.add(box(0.86, 0.62, 0.12, armorHi, 0, 2.12, 0.37));
    body.add(box(0.98, 0.1, 0.78, gold, 0, 2.48, 0));
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), coreMat);
    core.position.set(0, 2.08, 0.47);
    core.scale.set(0.9, 1.5, 0.55);
    body.add(core);
    for (const sx of [-1, 1]) {
      body.add(box(0.08, 0.08, 0.06, gold, sx * 0.24, 2.26, 0.44));
      body.add(box(0.08, 0.08, 0.06, gold, sx * 0.24, 1.9, 0.44));
    }

    // Épaulettes à pointes.
    for (const side of [-1, 1]) {
      const pauldron = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 0), armor);
      pauldron.position.set(side * 0.84, 2.48, 0);
      pauldron.scale.set(1.2, 0.82, 1.1);
      body.add(pauldron);
      body.add(box(0.66, 0.09, 0.72, gold, side * 0.86, 2.68, 0));
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.5, 4), gold);
      spike.position.set(side * 1.04, 2.9, -0.06);
      spike.rotation.z = -side * 0.55;
      body.add(spike);
      const small = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.34, 4), gold);
      small.position.set(side * 0.68, 2.84, -0.06);
      small.rotation.z = -side * 0.25;
      body.add(small);
    }

    // Tête casquée : visière, yeux luisants, grille, couronne à pointes, cornes.
    const head = new THREE.Group();
    head.position.set(0, 2.74, 0.03);
    head.add(box(0.34, 0.2, 0.32, dark, 0, 0.02, 0));
    head.add(box(0.56, 0.52, 0.52, armor, 0, 0.36, 0));
    head.add(box(0.44, 0.36, 0.1, armorHi, 0, 0.35, 0.28));
    head.add(box(0.38, 0.1, 0.06, dark, 0, 0.43, 0.33));
    head.add(box(0.1, 0.055, 0.06, eyeMat, -0.11, 0.43, 0.35));
    head.add(box(0.1, 0.055, 0.06, eyeMat, 0.11, 0.43, 0.35));
    for (const gx of [-0.09, 0, 0.09]) head.add(box(0.035, 0.14, 0.05, dark, gx, 0.22, 0.335));
    head.add(box(0.6, 0.08, 0.56, gold, 0, 0.6, 0));
    for (const [cx, ch, cy] of [
      [-0.2, 0.26, 0.76],
      [-0.07, 0.36, 0.82],
      [0.07, 0.4, 0.84],
      [0.2, 0.28, 0.77],
    ] as [number, number, number][]) {
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.055, ch, 4), gold);
      prong.position.set(cx, cy, 0.1);
      head.add(prong);
    }
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), coreMat);
    gem.position.set(0, 0.63, 0.3);
    head.add(gem);
    for (const side of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.62, 5), dark);
      horn.position.set(side * 0.4, 0.66, 0);
      horn.rotation.z = -side * 0.85;
      horn.rotation.x = -0.2;
      head.add(horn);
      const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), gold);
      tip.position.set(side * 0.62, 0.88, -0.06);
      head.add(tip);
    }
    body.add(head);

    // Bras gauche : paume ouverte et orbe d'énergie.
    const armL = new THREE.Group();
    armL.position.set(-0.86, 2.42, 0);
    armL.add(box(0.28, 0.64, 0.3, dark, -0.06, -0.36, 0));
    const elbowL = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 0), gold);
    elbowL.position.set(-0.08, -0.7, 0);
    armL.add(elbowL);
    const foreL = box(0.26, 0.62, 0.28, armor, -0.11, -1.02, 0.1);
    foreL.rotation.x = -0.45;
    armL.add(foreL);
    armL.add(box(0.3, 0.26, 0.3, dark, -0.14, -1.26, 0.32));
    for (const fx of [-0.09, 0, 0.09]) armL.add(box(0.055, 0.24, 0.08, armorHi, -0.14 + fx, -1.44, 0.42));
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), handMat);
    orb.position.set(-0.14, -1.32, 0.52);
    armL.add(orb);
    body.add(armL);

    // Bras droit et grande épée à runes.
    const armR = new THREE.Group();
    armR.position.set(0.86, 2.42, 0);
    armR.add(box(0.28, 0.64, 0.3, dark, 0.06, -0.36, 0));
    const elbowR = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 0), gold);
    elbowR.position.set(0.08, -0.7, 0);
    armR.add(elbowR);
    armR.add(box(0.26, 0.64, 0.28, armor, 0.12, -1.02, 0.05));
    armR.add(box(0.32, 0.26, 0.32, dark, 0.14, -1.36, 0.08));
    armR.add(box(0.34, 0.07, 0.34, gold, 0.14, -1.24, 0.08));
    const swordPivot = new THREE.Group();
    swordPivot.position.set(0.14, -1.38, 0.1);
    swordPivot.add(box(0.08, 0.34, 0.1, dark, 0, 0.04, 0));
    swordPivot.add(box(0.62, 0.1, 0.18, gold, 0, -0.14, 0));
    for (const sx of [-1, 1]) {
      const quillon = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 4), gold);
      quillon.position.set(sx * 0.36, -0.14, 0);
      quillon.rotation.z = sx * Math.PI * 0.5;
      swordPivot.add(quillon);
    }
    const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), gold);
    pommel.position.set(0, 0.26, 0);
    swordPivot.add(pommel);
    swordPivot.add(box(0.12, 2.1, 0.22, bladeMat, 0, -1.26, 0));
    swordPivot.add(box(0.035, 2.0, 0.24, new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), 0.02, -1.22, 0));
    const bladeTip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 4), bladeMat);
    bladeTip.position.set(0, -2.52, 0);
    bladeTip.rotation.x = Math.PI;
    bladeTip.rotation.y = Math.PI / 4;
    swordPivot.add(bladeTip);
    armR.add(swordPivot);
    body.add(armR);

    // Ailes : trois plumes dorées par côté, articulées à l'épaule.
    const makeFeather = (len: number, w: number, thick: number): THREE.Group => {
      const fg = new THREE.Group();
      fg.add(box(w, len, thick, armorHi, 0, len / 2 + 0.1, 0));
      fg.add(box(w * 0.4, len * 0.92, thick + 0.02, armor, 0, len / 2 + 0.08, 0.005));
      fg.add(box(w * 0.7, 0.2, thick + 0.04, gold, 0, len + 0.14, 0));
      const tipCone = new THREE.Mesh(new THREE.ConeGeometry(w * 0.36, 0.34, 4), gold);
      tipCone.position.set(0, len + 0.36, 0);
      fg.add(tipCone);
      return fg;
    };
    const wingsL: THREE.Group[] = [];
    const wingsR: THREE.Group[] = [];
    const featherSpecs: [number, number, number][] = [
      [1.9, 0.34, 0.06],
      [1.6, 0.3, 0.055],
      [1.25, 0.26, 0.05],
    ];
    for (let i = 0; i < 3; i++) {
      const spec = featherSpecs[i]!;
      const wl = new THREE.Group();
      wl.position.set(-0.34, 2.42, -0.38);
      wl.add(makeFeather(spec[0], spec[1], spec[2]));
      body.add(wl);
      wingsL.push(wl);
      const wr = new THREE.Group();
      wr.position.set(0.34, 2.42, -0.38);
      wr.add(makeFeather(spec[0], spec[1], spec[2]));
      body.add(wr);
      wingsR.push(wr);
    }

    // Auréole : deux anneaux et six éclats, tourne autour de son axe.
    const halo = new THREE.Group();
    halo.position.set(0, 3.72, -0.24);
    halo.rotation.x = Math.PI / 2 - 0.24;
    halo.add(new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.035, 6, 30), haloMat));
    halo.add(new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.022, 6, 24), haloMat));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), haloMat);
      shard.position.set(Math.cos(a) * 0.86, Math.sin(a) * 0.86, (i % 2 === 0 ? 1 : -1) * 0.08);
      shard.scale.set(1, 1.8, 0.6);
      halo.add(shard);
    }
    body.add(halo);

    // Lumière portée : le boss reste lisible dans la pénombre de l'arène.
    const aura = new THREE.PointLight(0xffd28a, 32, 18, 1.4);
    aura.position.set(0, 2.3, 0.4);
    body.add(aura);

    this.bossParts = {
      body,
      head,
      armR,
      armL,
      swordPivot,
      wingsL,
      wingsR,
      halo,
      haloMat,
      eyeMat,
      bladeMat,
      coreMat,
      handMat,
      aura,
      cape,
    };
    group.scale.setScalar(1.3);
    group.position.set(0, 0, -112);
    return group;
  }

  // Boss voxel (archétypes 1 à 6) : le rig articulé est animé par bosses.ts ;
  // ici on gère la pose racine (position, orientation, échelle) et la mort.
  private updateCustomBossVisual(rig: BossRig, dt: number): void {
    const mesh = rig.group;
    const boss = this.list.find((e) => e.boss) ?? null;
    if (!boss) {
      mesh.visible = false;
      return;
    }
    const t = performance.now() / 1000;
    const phase2 = boss.phase === 2 || boss.hp <= boss.maxHp * 0.5;

    if (!boss.alive) {
      if (this.bossDeathT < 0) this.bossDeathT = 0;
      this.bossDeathT += dt;
      const k = clamp(this.bossDeathT / 1.9, 0, 1);
      mesh.visible = k < 1;
      mesh.position.set(boss.pos.x, boss.pos.y + boss.bobY - k * k * 1.7, boss.pos.z);
      mesh.rotation.set(0, boss.yaw + k * k * 8, k * 1.1);
      mesh.scale.setScalar(rig.scale * (1 - k * 0.55));
      animateBossRig(rig, {
        t,
        dt,
        phase2: true,
        entrance: false,
        windup: false,
        attack: false,
        stateTime: 0,
        hit: false,
        parry: false,
        dead: true,
        deathT: this.bossDeathT,
      });
      return;
    }

    this.bossDeathT = -1;
    mesh.visible = true;
    mesh.position.set(boss.pos.x, boss.pos.y + boss.bobY, boss.pos.z);
    mesh.rotation.set(0, boss.yaw, 0);
    mesh.scale.setScalar(rig.scale);
    animateBossRig(rig, {
      t,
      dt,
      phase2,
      entrance: boss.state === 'entrance',
      windup: boss.state === 'windup',
      attack: boss.state === 'attack',
      stateTime: boss.stateTime,
      hit: boss.hitFlash > 0,
      parry: boss.parryWindow,
      dead: false,
      deathT: 0,
    });

    // Braises / éclats en phase 2.
    this.bossSparkTimer -= dt;
    if (phase2 && boss.state !== 'entrance' && this.bossSparkTimer <= 0) {
      this.bossSparkTimer = 0.16;
      const def = BOSS_DEFS[rig.kind];
      this.fx.sparks(
        new THREE.Vector3(
          boss.pos.x + rand(-1.2, 1.2),
          boss.pos.y + def.sparkY + rand(0, 1.2),
          boss.pos.z + rand(-1.2, 1.2),
        ),
        new THREE.Vector3(0, 1, 0),
        2,
        def.sparkColor,
      );
    }
  }

  // Animations procédurales de Gabriel : entrée, vol, charge d'épée, tranche,
  // phase 2 enragée et dislocation à la mort.
  private updateBossVisual(dt: number): void {
    if (this.customRig) {
      this.updateCustomBossVisual(this.customRig, dt);
      return;
    }
    const mesh = this.bossMesh;
    const parts = this.bossParts;
    if (!mesh || !parts) return;
    const boss = this.list.find((e) => e.boss) ?? null;
    if (!boss) {
      mesh.visible = false;
      return;
    }
    const t = performance.now() / 1000;

    if (!boss.alive) {
      // Mort : le corps se tord, s'enfonce et rétrécit jusqu'à disparaître.
      if (this.bossDeathT < 0) this.bossDeathT = 0;
      this.bossDeathT += dt;
      const k = clamp(this.bossDeathT / 1.9, 0, 1);
      mesh.visible = k < 1;
      mesh.position.set(boss.pos.x, boss.pos.y + boss.bobY - k * k * 1.7, boss.pos.z);
      mesh.rotation.y = boss.yaw + Math.PI + k * k * 8;
      mesh.rotation.z = k * 1.1;
      mesh.scale.setScalar(1.3 * (1 - k * 0.55));
      parts.haloMat.color.setHex(k < 0.5 ? 0xffffff : 0xff3a22);
      parts.eyeMat.color.setHex(0xffffff);
      parts.bladeMat.color.setHex(0xffffff);
      parts.aura.intensity = 70 * (1 - k) + Math.sin(k * 60) * 25 * (1 - k);
      for (let i = 0; i < 3; i++) {
        const l = parts.wingsL[i];
        const r = parts.wingsR[i];
        if (l) l.rotation.z = 0.9 + i * 0.45 + k * 1.6 + Math.sin(t * 22 + i) * 0.1;
        if (r) r.rotation.z = -(0.9 + i * 0.45 + k * 1.6 + Math.sin(t * 22 + i) * 0.1);
      }
      return;
    }

    this.bossDeathT = -1;
    mesh.visible = true;
    mesh.position.set(boss.pos.x, boss.pos.y + boss.bobY, boss.pos.z);
    mesh.rotation.y = boss.yaw + Math.PI;
    mesh.rotation.z = 0;
    mesh.scale.setScalar(1.3);

    const phase2 = boss.phase === 2 || boss.hp <= boss.maxHp * 0.5;
    const entrance = boss.state === 'entrance';
    const windup = boss.state === 'windup';
    const attack = boss.state === 'attack';
    const st = boss.stateTime;
    const hit = boss.hitFlash > 0;
    const attackK = attack ? clamp(st / 0.22, 0, 1) : 0;

    // Corps : flottement, inclinaison, secousse quand touché.
    parts.body.position.y = Math.sin(t * 2.2) * 0.05;
    parts.body.position.x = hit ? Math.sin(t * 80) * 0.06 : 0;
    parts.body.rotation.x =
      (entrance ? Math.sin(clamp(st / 3.2, 0, 1) * Math.PI) * 0.2 : 0) +
      (windup ? -0.22 : attack ? 0.4 : 0.04 + Math.sin(t * 1.7) * 0.02);
    parts.body.rotation.z = Math.sin(t * 1.3) * 0.03 + (attack ? -0.12 * attackK : 0);
    parts.body.rotation.y = attack ? Math.sin(attackK * Math.PI) * 0.5 : windup ? -0.25 : 0;

    // Tête : regarde autour, se penche sur la charge.
    parts.head.rotation.x = windup ? 0.24 : attack ? -0.18 : Math.sin(t * 1.9) * 0.04;
    parts.head.rotation.y = entrance ? Math.sin(t * 2.4) * 0.25 : Math.sin(t * 0.9) * 0.12;

    // Ailes : battement ample, déployées à l'entrée et en phase 2, repliées en attaque.
    const flapSpeed = phase2 ? 7.6 : entrance ? 5.4 : 3.2;
    const spread = entrance ? 1.22 : phase2 ? 1.12 : windup ? 1.34 : attack ? 0.7 : 1;
    for (let i = 0; i < 3; i++) {
      const base = [0.98, 0.46, 0.02][i] ?? 0.46;
      const wave = Math.sin(t * flapSpeed + i * 0.55) * (phase2 ? 0.2 : 0.13);
      const angle = (base + wave) * spread - (attack ? attackK * 0.3 : 0);
      const l = parts.wingsL[i];
      const r = parts.wingsR[i];
      if (l) l.rotation.z = angle;
      if (r) r.rotation.z = -angle;
    }

    // Bras et épée : levée à l'entrée et en charge, grand fauchage en attaque.
    const armTarget = entrance ? -2.55 : windup ? -2.35 : attack ? 0.95 : 0.12 + Math.sin(t * 1.6) * 0.05;
    parts.armR.rotation.x = damp(parts.armR.rotation.x, armTarget, entrance ? 9 : 18, dt);
    parts.armR.rotation.z = 0.26 + Math.sin(t * 1.4) * 0.04;
    const swordTarget = entrance ? -0.35 : windup ? -0.55 + Math.sin(t * 26) * 0.03 : attack ? 0.25 : 0.1;
    parts.swordPivot.rotation.x = damp(parts.swordPivot.rotation.x, swordTarget, 16, dt);
    parts.swordPivot.rotation.z = damp(parts.swordPivot.rotation.z, windup ? 0.3 : attack ? -0.2 : -0.08, 14, dt);
    parts.armL.rotation.x = damp(parts.armL.rotation.x, entrance ? -1.05 : windup ? -0.75 : phase2 ? -0.5 : -0.25, 10, dt);
    parts.armL.rotation.z = -0.34 - Math.sin(t * 1.8) * 0.06;

    // Cape : flotte et claque pendant la ruée.
    parts.cape.rotation.x = 0.12 + Math.sin(t * 2.6) * 0.07 + attackK * 0.45;
    parts.cape.rotation.z = Math.sin(t * 1.9) * 0.05;

    // Auréole et lumières : or calmement tourné, rouge incandescent en phase 2.
    parts.halo.rotation.z += dt * (phase2 ? 4.2 : entrance ? 6 : 1.6);
    const haloHex = boss.parryWindow || hit ? 0xffffff : phase2 ? 0xff3a22 : 0xffe9a0;
    parts.haloMat.color.setHex(haloHex);
    parts.eyeMat.color.setHex(haloHex);
    parts.bladeMat.color.setHex(haloHex);
    parts.coreMat.color.setHex(phase2 ? 0xff5a2a : 0xffd05a);
    parts.handMat.color.setHex(phase2 ? 0xff3018 : 0xff8a3a);
    parts.aura.color.setHex(phase2 ? 0xff4a24 : 0xffd28a);
    parts.aura.intensity = (entrance ? 48 : 32) + Math.sin(t * (phase2 ? 9 : 5)) * 7 + (hit ? 20 : 0);

    // Braises en phase 2.
    this.bossSparkTimer -= dt;
    if (phase2 && !entrance && this.bossSparkTimer <= 0) {
      this.bossSparkTimer = 0.16;
      this.fx.sparks(
        new THREE.Vector3(boss.pos.x + rand(-1.3, 1.3), boss.pos.y + 1.4 + rand(0, 1.6), boss.pos.z + rand(-1.3, 1.3)),
        new THREE.Vector3(0, 1, 0),
        2,
        0xff5a2a,
      );
    }
  }

  // Libère le boss courant (Gabriel ou rig voxel) et sa lumière d'appoint.
  private disposeBoss(): void {
    if (this.bossMesh) {
      this.scene.remove(this.bossMesh);
      this.bossMesh.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) mat.forEach((mm) => mm.dispose());
          else mat.dispose();
        }
      });
      this.bossMesh = null;
      this.bossParts = null;
    }
    if (this.customRig) {
      this.scene.remove(this.customRig.group);
      disposeBossRig(this.customRig);
      this.customRig = null;
    }
    this.bossDeathT = -1;
  }

  clear(): void {
    for (const enemy of this.list) {
      if (enemy.slot >= 0 && !enemy.boss) this.visualFor(enemy).release(enemy.slot);
    }
    this.list.length = 0;
    this.remoteTargets.clear();
    this.partnerContactCd = 0;
    this.clearProjectiles();
    this.clearMines();
    this.clearCloisons();
    this.playerHist.length = 0;
    this.histT = 0;
    // v1.58 — un niveau neuf efface le frein de L'ENRAYEUR comme le reste des effets d'ennemis.
    this.gripSlowT = 0;
    this.clearWaves();
    this.clearZoneFields();
    this.splitQueue.length = 0;
    this.bourronQueue.length = 0;
    this.gemeauQueue.length = 0;
    this.disposeBoss();
    if (this.laser) {
      this.scene.remove(this.laser.mesh);
      this.laser.mesh.geometry.dispose();
      (this.laser.mesh.material as THREE.Material).dispose();
      this.laser = null;
    }
  }

  dispose(): void {
    this.clear();
    for (const m of this.guestRings) {
      this.scene.remove(m);
      (m.material as THREE.Material).dispose();
    }
    this.guestRings.length = 0;
    for (const m of this.guestSocles) {
      this.scene.remove(m);
      (m.material as THREE.Material).dispose();
    }
    this.guestSocles.length = 0;
    this.guestRingGeo?.dispose();
    this.guestRingGeo = null;
    for (const f of this.zoneFields) {
      if (f.mesh) {
        this.scene.remove(f.mesh);
        (f.mesh.material as THREE.Material).dispose();
      }
    }
    this.zoneFields.length = 0;
    this.zoneGeo?.dispose();
    this.zoneGeo = null;
    for (const c of this.cloisons) {
      if (c.mesh) {
        this.scene.remove(c.mesh);
        (c.mesh.material as THREE.Material).dispose();
      }
    }
    this.cloisons.length = 0;
    this.cloisonGeo?.dispose();
    this.cloisonGeo = null;
    for (const type of Object.keys(this.visuals) as EnemyModelType[]) {
      this.visuals[type].dispose(this.scene);
    }
    this.pistonVis.dispose(this.scene);
    this.peneVis.dispose(this.scene);
    this.massicotVis.dispose(this.scene);
    this.gouffreVis.dispose(this.scene);
    this.balancierVis.dispose(this.scene);
    this.vantailVis.dispose(this.scene);
    this.lustreVis.dispose(this.scene);
    this.noyauVis.dispose(this.scene);
    this.scene.remove(this.projMesh);
    this.projMesh.geometry.dispose();
    (this.projMesh.material as THREE.Material).dispose();
    this.projMesh.dispose();
  }
}

export { CFG as ENEMY_CFG };
export const BOSS_ARENA_CENTER = new THREE.Vector3(0, 0, -112);
export const isBossAlive = (manager: EnemyManager): boolean => manager.getBoss() !== null;
export const randomEnemyType = (chapter = 4): EnemyType => {
  const pool: EnemyType[] = ['filth', 'stray', 'schism', 'streetcleaner', 'soldier', 'drone', 'sentry', 'cerberus'];
  if (chapter >= 1) pool.push('guepe', 'martyr', 'ballista', 'belier');
  if (chapter >= 2) pool.push('tisseur');
  if (chapter >= 6) pool.push('fondeur');
  return pool[randInt(0, pool.length - 1)]!;
};

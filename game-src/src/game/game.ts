// Orchestrateur du jeu : rendu, boucle, vagues, boss, checkpoints, écran de fin.
// Une seule page, un seul canvas, une seule passe de post-traitement.

import * as THREE from 'three';
import { AudioEngine } from './engine/audio';
import { Input } from './engine/input';
import { PostFX, type QualityLevel } from './engine/post';
import { CHAPTER_AMBIENCE, SkyDome, AmbienceParticles, GroundMist, makeEnvironment, ambienceIndexForLevel, type ChapterAmbience } from './engine/ambience';
import { setWeaponAmbience } from './engine/weaponModels';
import { World } from './engine/physics';
import { makeTextureSet, type TextureSet } from './engine/textures';
import { Fx } from './fx/fx';
import { MirrorGhost } from './fx/mirrorGhost';
import { Player } from './player/player';
import { Weapons, ARM_FAMILY, weaponFamilyName } from './weapons/weapons';
import { EnemyManager, ENEMY_CFG, NG_PLUS, rushIndexMul, rushSoft, rushTierMul, type Enemy, type EnemyType } from './enemies/enemies';
import { BOSS_DEFS, bossForLevel, type BossDef } from './enemies/bosses';
import { ATTACK_TYPE_LABELS, ROOM_BOSSES, roomBossFollowUp, roomBossForLevel, type RoomBossDef } from './bossData';
import { CoopPeer, CoopSignalError, coopTestOptions, generateCoopCode, coopPeerId, normalizeCoopCode, type CoopCloseReason } from './net/coopNet';
import { CoopAvatar } from './net/avatar';
import type { EnemyModelType } from './engine/enemyModels';
import { ENEMY_TAGS } from './engine/enemyModels';
import { ENEMY_ROSTER } from './enemyRoster';
import {
  Level,
  START_POS,
  BOSS_CENTER,
  ARENA_CENTER,
  LEVELS,
  CHAPTERS,
  LEVEL_COUNT,
  BASE_LEVEL_COUNT,
  PANTHEON_CHAPTER,
  MACHINE_CHAPTER,
  COPPER_CHAPTER,
  LEVELS_PER_CHAPTER,
  levelHasSecret,
  bossArenaForLevel,
  generatedSpawns,
  proceduralParams,
  roomLayoutLabel,
  ROOM_LAYOUT_NAMES,
  type SecretKind,
} from './level/level';
import { Hud, RANKS, type EndData, type HudState } from './hud/hud';
import { RUSH_GRADE_NOTE, rushGrade } from './ranking';
import {
  GOLDEN_SKULL_POINTS,
  LEVEL_BOSS_POINTS,
  LEVEL_COMPLETE_POINTS,
  PUZZLE_SOLVED_POINTS,
  SECRET_BOSS_POINTS,
  SECRET_REGISTRE_POINTS,
  riftBossBonus,
  riftSectorBonus,
  roundScoreGain,
  rushBossBonus,
  survivalWaveBonus,
} from './scoreRules';
import { normalLevelGrade, preludeGrade } from './levelGrade';
import { computeMuseumSummary, type MuseumSummary } from './museumProgress';
import { StyleSystem } from './style/style';
import { STYLE_GAIN, STYLE_RULE_DATA } from './style/styleData';
import {
  GhostRecorder,
  MirrorTracker,
  MIRROR_ACT,
  decodeGhost,
  encodeGhost,
  ghostDoorCrossTime,
  ghostFrameAt,
  type GhostData,
  type MirrorCategory,
} from './mirror';
import {
  MIRROR_CATEGORIES,
  MIRROR_DUEL,
  MIRROR_MESSAGES,
  mirrorDeltaInfo,
  type MirrorDoorDef,
} from './mirrorData';
import {
  CHRONO_CATEGORIES,
  CHRONO_KEY,
  CHRONO_LABELS,
  CHRONO_LIMIT,
  chronoEntryGhost,
  countChronoRecords,
  emptyChronos,
  recordChronoRun,
  stripChronoGhosts,
  type ChronoCategory,
  type ChronoEntry,
  type ChronoStore,
} from './chrono';
import {
  BOSS_SPRITE_TYPES,
  NORMAL_SPRITE_TYPES,
  getEnemySpriteDataURL,
  makeEnemySpriteCanvas,
} from './engine/enemySprites';
import {
  loadSettings,
  loadProgress,
  loadCopperUnlocked,
  saveCopperUnlocked,
  loadNgPlus,
  saveNgPlus,
  loadNgProgress,
  saveNgProgress,
  loadMutProgress,
  saveMutProgress,
  loadRift,
  saveRift,
  emptyRift,
  recordRiftRun,
  riftBestFor,
  riftRanked,
  loadArena,
  saveArena,
  emptyArena,
  recordArenaRun,
  arenaBestFor,
  arenaRankedBy,
  loadSanctuary,
  saveSanctuary,
  loadGhosts,
  saveGhosts,
  emptyGhosts,
  loadMirrorPrefs,
  saveMirrorPrefs,
  loadChronos,
  saveChronos,
  type GhostStore,
  loadRushBest,
  emptyRushBest,
  loadDaily,
  saveDaily,
  emptyDaily,
  loadSurvival,
  saveSurvival,
  emptySurvival,
  pushSurvivalRun,
  survivalRunRank,
  loadSecret,
  saveSecret,
  emptySecret,
  RUSH_MEDALS,
  DAILY_MEDALS,
  pushRushRun,
  rushRunRank,
  pushTierRun,
  tierRunRank,
  tierBoardKeys,
  saveProgress,
  saveRushBest,
  movementKeyLabel,
  SHORTCUT_CODES,
  recordProgress,
  saveSettings,
  type ProgressMap,
  type RiftRecord,
  type RiftSave,
  type ArenaRecord,
  type ArenaSave,
  type RushBest,
  type RushRun,
  type SurvivalBest,
  type SurvivalRun,
  type SecretState,
  type DailyState,
  type Settings,
  resetProgress,
  resetSettings,
} from './settings';
import {
  RIFT_SECTORS,
  RIFT_TIERS,
  generateRift,
  parseRiftCode,
  randomRiftSeed,
  riftGrade,
  riftGradeNote,
  riftTier,
  riftTierHint,
  riftTierLabel,
  type RiftPlan,
} from './rift';
import {
  ARENA_BOSSES,
  ARENA_EXAMPLE_CODE,
  ARENA_MAX_BOSSES,
  ARENA_WILDCARD,
  arenaGrade,
  arenaGradeNote,
  arenaRng,
  parseArenaCode,
  randomArenaSeed,
  resolveArena,
  sanitizeArenaMutators,
  sanitizeArenaSlots,
  type ArenaDraft,
  type ArenaPlan,
} from './arena';
import {
  UPGRADES,
  UPGRADE_CAP,
  addSanctuaryShards,
  buyUpgrade,
  emptySanctuary,
  resetUpgrades,
  sanctuaryBonusLines,
  sanctuaryEffects,
  shardGain,
  spentTotal,
  upgradeCost,
  upgradeDef,
  upgradeLevel,
  upgradeValueText,
  type SanctuarySave,
  type ShardRun,
  type UpgradeId,
} from './sanctuary';
import {
  HUNT_OBJECTIVES,
  emptyHunt,
  huntObjective,
  huntTitle,
  loadHunt,
  recordHunt,
  saveHunt,
  type HuntCompletion,
  type HuntCounters,
  type HuntSave,
} from './hunt';
import {
  DAILY_BOSS_COUNT,
  NEUTRAL_MOD,
  dailyBestFor,
  dailyPlanFor,
  dailyStreakFor,
  localDateKey,
  previousDateKey,
  type DailyMod,
  type DailyPlan,
} from './daily';
import { clamp, damp, fmtTime, lerp, smoothstep } from './engine/mathx';
import type { HitInfo } from './types';
import {
  emptyMuseum,
  loadMuseum,
  markBossDefeated,
  markBossSeen,
  markRoomBoss,
  museumBossAttack,
  museumRoomBosses,
  saveMuseum,
  type MuseumState,
} from './museum';
import {
  MUTATORS,
  MUTATOR_EFFECTS,
  TRIALS,
  emptyTrials,
  loadMutators,
  loadTrials,
  mutatorMultiplier,
  mutatorShortList,
  recordTrial,
  rollForcedFamily,
  saveMutators,
  saveTrials,
  trialDef,
  trialTargetTime,
  trialsDoneCount,
  type MutatorId,
  type TrialId,
  type TrialsState,
} from './challenges';

interface GameOptions {
  onExit: () => void;
  onLore: () => void;
  onRestart: () => void;
  /** v1.33 — ouvert depuis « JOUER EN COOP » du menu principal : l'écran d'entrée COOP s'ouvre au démarrage. */
  coop?: boolean;
}

type GameState = 'ready' | 'playing' | 'paused' | 'end';

/** Mode de manche COOP : campagne, Survie, Boss Rush, Faille, Défi du jour ou Arène personnalisée (6 modes). */
type CoopRunMode = 'campaign' | 'survival' | 'rush' | 'rift' | 'daily' | 'arena';

/** Bilan d'une manche COOP terminée (overlay de fin, hôte et invité). */
interface CoopFailInfo {
  md: CoopRunMode;
  score: number;
  waves: number;
  tier: number;
  bosses: number;
  kills: number;
  time: number;
  /** Code court (Faille) ou code d'arène ; pour le Défi du jour, son numéro. */
  code?: string;
  tierLabel?: string;
  modName?: string;
  total?: number;
  cleared?: boolean;
}

/** Niveaux avec une SENTINELLE (mini-boss de salle) : la brute de mêlée (v1.22), la tireuse (v1.23) et la sentinelle ZONE (v1.24), chapitres 3 à 7.
 *  Codes : brute 3-03, 3-07, 4-04, 4-08, 5-04, 5-08, 6-04, 6-08 ; tireuse 3-06, 4-06, 5-06, 6-05 ;
 *  zone (champ de force temporaire) 6-03, 6-09 et 7-02, 7-05, 7-08, 7-10. */
const SENTINEL_LEVELS: Record<number, 'brute' | 'tireuse' | 'zone'> = {
  22: 'brute',
  26: 'brute',
  33: 'brute',
  37: 'brute',
  43: 'brute',
  47: 'brute',
  53: 'brute',
  57: 'brute',
  25: 'tireuse',
  35: 'tireuse',
  45: 'tireuse',
  54: 'tireuse',
  52: 'zone',
  58: 'zone',
  61: 'zone',
  64: 'zone',
  67: 'zone',
  69: 'zone',
};
/** Présences en dur (v1.23) : les quatre espèces v1.22 dans au moins un niveau de leur famille de chapitres,
 *  en plus des pools. dx = décalage depuis le centre de la salle, fz = fraction de la longueur (0 = entrée). */
const HARDCODED_EXTRAS: Record<number, { type: EnemyType; dx: number; fz: number; elite?: boolean }[]> = {
  15: [
    { type: 'fouisseur', dx: -3, fz: 0.3 },
    { type: 'fouisseur', dx: 3.5, fz: 0.48 },
    // v1.29 : BOUCLIER en 2-06.
    { type: 'bouclier', dx: 0, fz: 0.62 },
  ],
  26: [
    { type: 'sosie', dx: -3, fz: 0.34 },
    { type: 'sosie', dx: 3.5, fz: 0.5 },
    // v1.29 : SOUFFLET en 3-07.
    { type: 'soufflet', dx: 0, fz: 0.66 },
  ],
  36: [{ type: 'sosie', dx: 2.5, fz: 0.4 }],
  // v1.26 : les quatre nouvelles espèces, en dur dans leurs chapitres (chapitres 5 à 7).
  41: [{ type: 'ricocheur', dx: 3.2, fz: 0.36 }],
  43: [
    { type: 'harpon', dx: -3, fz: 0.4 },
    // v1.31 : JETEUR en 5-04.
    { type: 'jeteur', dx: 3, fz: 0.62 },
  ],
  45: [
    { type: 'aimant', dx: 0, fz: 0.42 },
    { type: 'pendu', dx: 3.4, fz: 0.58 },
  ],
  54: [
    { type: 'pavios', dx: 0, fz: 0.44 },
    { type: 'epine', dx: -2.8, fz: 0.2 },
    // v1.31 : JOUTEUR en 6-05.
    { type: 'jouteur', dx: 2.8, fz: 0.32 },
  ],
  55: [{ type: 'harpon', dx: -3.2, fz: 0.36 }],
  57: [
    { type: 'carillon', dx: 0, fz: 0.42 },
    { type: 'pendu', dx: 3.2, fz: 0.56 },
    { type: 'ouvreur', dx: -3.2, fz: 0.3 },
    // v1.32 : VENTOUSE en 6-08.
    { type: 'ventouse', dx: 2.8, fz: 0.66 },
  ],
  62: [
    { type: 'ricocheur', dx: -3, fz: 0.38 },
    { type: 'nocturne', dx: 2.8, fz: 0.5 },
    // v1.31 : JETEUR en 7-03.
    { type: 'jeteur', dx: 0, fz: 0.64 },
  ],
  66: [
    { type: 'pavios', dx: 0, fz: 0.46 },
    { type: 'epine', dx: 3, fz: 0.28 },
  ],
  68: [
    { type: 'pendu', dx: 3, fz: 0.5 },
    { type: 'gemeau', dx: -2.8, fz: 0.36 },
    { type: 'nocturne', dx: 2.8, fz: 0.62 },
  ],
  // v1.27 : les quatre nouvelles espèces, en dur dans les chapitres 6 et 7 (complète les présences v1.26).
  51: [
    { type: 'gemeau', dx: -3, fz: 0.34 },
    { type: 'gemeau', dx: 3.2, fz: 0.52 },
    // v1.32 : VENTOUSE en 6-02.
    { type: 'ventouse', dx: 0, fz: 0.68 },
  ],
  52: [{ type: 'ouvreur', dx: 0, fz: 0.44 }],
  56: [{ type: 'nocturne', dx: 3, fz: 0.42 }],
  63: [
    { type: 'epine', dx: 2.8, fz: 0.42 },
    // v1.31 : JOUTEUR en 7-04.
    { type: 'jouteur', dx: -2.6, fz: 0.3 },
  ],
  65: [{ type: 'ouvreur', dx: 3, fz: 0.44 }],
  // v1.29 : les quatre nouvelles espèces (RAFALE, SOURICIÈRE, BOUCLIER, SOUFFLET), en dur dans les
  // chapitres 1 à 4 (4 niveaux chacune, hors salles des boss de salle 16, 28 et 34).
  // Chapitre 1 — LE PRÉLUDE : BOUCLIER 1-05, RAFALE 1-06, SOUFFLET 1-07, SOURICIÈRE 1-08.
  4: [{ type: 'bouclier', dx: 2.8, fz: 0.42 }],
  5: [{ type: 'rafale', dx: -3, fz: 0.4 }],
  6: [{ type: 'soufflet', dx: 3, fz: 0.44 }],
  7: [{ type: 'souriciere', dx: -2.8, fz: 0.46 }],
  // Chapitre 2 — LE COFFRE : SOUFFLET 2-02, SOURICIÈRE 2-03, RAFALE 2-05, BOUCLIER 2-06 (ci-dessus).
  11: [{ type: 'soufflet', dx: -3, fz: 0.42 }],
  12: [{ type: 'souriciere', dx: 3, fz: 0.44 }],
  14: [{ type: 'rafale', dx: 2.8, fz: 0.4 }],
  // Chapitre 3 — LA FOURNAISE : BOUCLIER 3-02, RAFALE 3-04, SOUFFLET 3-07 (ci-dessus), SOURICIÈRE 3-08.
  21: [{ type: 'bouclier', dx: -2.8, fz: 0.42 }],
  23: [{ type: 'rafale', dx: 3, fz: 0.44 }],
  27: [{ type: 'souriciere', dx: 2.8, fz: 0.46 }],
  // Chapitre 4 — LES ENTRAILLES : SOUFFLET 4-01, SOURICIÈRE 4-02, RAFALE 4-03, BOUCLIER 4-09.
  30: [{ type: 'soufflet', dx: 3, fz: 0.42 }],
  38: [{ type: 'bouclier', dx: -2.8, fz: 0.44 }],
  // v1.31 : JETEUR et JOUTEUR, en dur dans les chapitres 4 à 7 (quatre niveaux chacun).
  // JETEUR 4-02, 5-04 (ci-dessus), 6-04, 7-03 (ci-dessus) ; JOUTEUR 4-03, 5-05, 6-05 (ci-dessus), 7-04 (ci-dessus).
  31: [
    { type: 'souriciere', dx: -2.8, fz: 0.44 },
    { type: 'jeteur', dx: 2.6, fz: 0.6 },
  ],
  32: [
    { type: 'rafale', dx: 2.8, fz: 0.42 },
    { type: 'jouteur', dx: -2.6, fz: 0.34 },
  ],
  44: [{ type: 'jouteur', dx: 0, fz: 0.38 }],
  53: [{ type: 'jeteur', dx: -2.8, fz: 0.42 }],
  // v1.32 : VENTOUSE et REMPART, en dur dans les chapitres 5 à 7 (quatre niveaux chacune, hors salles des boss de salle).
  // VENTOUSE 5-03, 6-02 (ci-dessus), 6-08 (avec carillon, pendu, ouvreur) et 7-02.
  42: [{ type: 'ventouse', dx: -2.8, fz: 0.4 }],
  61: [{ type: 'ventouse', dx: 3, fz: 0.42 }],
  // REMPART 5-08, 6-09, 7-05 et 7-08.
  47: [{ type: 'rempart', dx: 3, fz: 0.44 }],
  58: [{ type: 'rempart', dx: -3, fz: 0.46 }],
  64: [{ type: 'rempart', dx: 0, fz: 0.5 }],
  67: [{ type: 'rempart', dx: 2.8, fz: 0.4 }],
};
/** Niveaux à deux boss : niveau → index du niveau dont le boss partage la salle (PV ×0,6 chacun, arène élargie). */
const TWIN_BOSS: Record<number, number> = { 24: 21, 46: 41 };

// Multiplicateur lisible pour l'indice du Nouveau Jeu + (1,6 → « 1,6 » ; 1,136 → « 1,14 »).
const mulTxt = (v: number): string => (Math.round(v * 100) / 100).toFixed(2).replace(/\.?0+$/, '').replace('.', ',');

interface WaveSpawn {
  type: EnemyType;
  x: number;
  y: number;
  z: number;
  elite?: boolean;
}

const WAVE_1: WaveSpawn[] = [
  { type: 'filth', x: -13, y: 0, z: -72 },
  { type: 'filth', x: 13, y: 0, z: -72 },
  { type: 'filth', x: -13, y: 0, z: -86 },
  { type: 'filth', x: 13, y: 0, z: -86 },
  { type: 'schism', x: 0, y: 0, z: -90 },
  { type: 'schism', x: -9, y: 0, z: -80 },
  { type: 'schism', x: 9, y: 0, z: -80 },
];

const WAVE_2: WaveSpawn[] = [
  { type: 'streetcleaner', x: -12, y: 0, z: -74 },
  { type: 'streetcleaner', x: 12, y: 0, z: -86 },
  { type: 'cerberus', x: 0, y: 0, z: -88 },
  { type: 'filth', x: -8, y: 0, z: -84 },
  { type: 'guepe', x: 8, y: 4, z: -80 },
];

const WAVE_3: WaveSpawn[] = [
  { type: 'filth', x: -14, y: 0, z: -70 },
  { type: 'martyr', x: 14, y: 0, z: -70 },
  { type: 'schism', x: -9, y: 0, z: -89 },
  { type: 'schism', x: 9, y: 0, z: -89 },
  { type: 'streetcleaner', x: 0, y: 0, z: -70 },
  { type: 'cerberus', x: 0, y: 0, z: -90 },
  { type: 'malicious', x: 0, y: 3, z: -82 },
];

const WAVES = [WAVE_1, WAVE_2, WAVE_3];
// Frénésie de sang : durée du bonus (secondes), lue dans le module de style partagé.
const FRENZY_DURATION = STYLE_RULE_DATA.frenzyDuration;

// Ennemis des zones historiques (niveau 0 = Prélude, 10 = Le Coffre, 20 = La Fournaise,
// 30 = L'Abîme). Les 36 autres niveaux utilisent generatedSpawns() (déterministe par niveau).
const HANDCRAFTED_SPAWNS: Record<number, WaveSpawn[]> = {
  0: [],
  10: [
    { type: 'soldier', x: 74, y: 0, z: -6, elite: true },
    { type: 'drone', x: 86, y: 2, z: -10 },
    { type: 'sentry', x: 80, y: 0, z: -20 },
    { type: 'guepe', x: 72, y: 4, z: -16 },
    { type: 'ballista', x: 88, y: 0, z: -16 },
  ],
  20: [
    { type: 'drone', x: 154, y: 2, z: -8 },
    { type: 'martyr', x: 166, y: 0, z: -10 },
    { type: 'sentry', x: 160, y: 0, z: -22 },
    { type: 'cerberus', x: 160, y: 0, z: -16, elite: true },
    { type: 'belier', x: 150, y: 0, z: -20 },
    { type: 'tisseur', x: 168, y: 0, z: -20 },
    { type: 'bombardier', x: 168, y: 0, z: -12 },
  ],
  30: [
    { type: 'soldier', x: 2870, y: 0, z: -11 },
    { type: 'sentry', x: 2890, y: 0, z: -11 },
    { type: 'drone', x: 2880, y: 3, z: -14 },
    { type: 'cerberus', x: 2880, y: 0, z: -17.5, elite: true },
    { type: 'tisseur', x: 2871, y: 0, z: -19.5 },
    { type: 'belier', x: 2889, y: 0, z: -19.5 },
    { type: 'malicious', x: 2874, y: 3, z: -14.5 },
    { type: 'lameur', x: 2892, y: 0, z: -14 },
  ],
};

function spawnsForLevel(level: number): WaveSpawn[] {
  const handcrafted = HANDCRAFTED_SPAWNS[level];
  if (handcrafted) return handcrafted;
  const base: WaveSpawn[] = generatedSpawns(level).map((s) => ({
    type: s.type,
    x: s.x,
    y: s.y,
    z: s.z,
    ...(s.elite ? { elite: true } : {}),
  }));
  const extras = HARDCODED_EXTRAS[level];
  if (extras) {
    const p = proceduralParams(level);
    for (const e of extras) base.push({ type: e.type, x: p.x + e.dx, y: 0, z: -p.len * e.fz, ...(e.elite ? { elite: true } : {}) });
  }
  return base;
}

// Cinématiques de boss : caméra sur rails, carton-titre, letterbox.
type CineKind = 'bossIntro' | 'bossPhase2' | 'bossDeath';

interface CineKey {
  t: number;
  pos: THREE.Vector3;
  look: 'boss' | THREE.Vector3;
  fov: number;
  roll?: number;
  arc?: number;
}

interface CineEvent {
  at: number;
  fire: () => void;
  fired?: boolean;
}

interface Cinematic {
  kind: CineKind;
  t: number;
  duration: number;
  keys: CineKey[];
  events: CineEvent[];
  onDone: () => void;
}

// ------------------------------------------------------------ Survie à vagues
/** Niveau dont la nef dorée sert d'arène au boss secret (Panthéon, chapitre 5). */
const SECRET_LEVEL = PANTHEON_CHAPTER * LEVELS_PER_CHAPTER;
/** Nombre de vagues par palier en Survie. */
const SURV_PALIER_WAVES = 3;
/** Pause entre deux vagues de la Survie (secondes). */
const SURV_BREAK = 2.6;

/** Palier de la Survie : un palier toutes les 3 vagues (vagues 1-3 : palier 1, 4-6 : palier 2, …). */
function survivalTier(wave: number): number {
  return 1 + Math.floor((Math.max(1, wave) - 1) / SURV_PALIER_WAVES);
}

/** Nombre d'hostiles d'une vague : +1 environ par vague, plafonné à 14. */
function survivalWaveCount(wave: number): number {
  return Math.min(14, 3 + Math.floor(Math.max(1, wave) * 1.15));
}

/** PV des ennemis de la vague : +16 % par vague (linéaire sur 12 vagues, puis adouci). */
function survivalHpMul(wave: number): number {
  const t = Math.max(0, wave - 1);
  return 1 + 0.16 * Math.min(t, 12) + 0.06 * rushSoft(Math.max(0, t - 12));
}

/** Réservoir d'ennemis de la vague : les espèces dures n'arrivent qu'aux vagues suivantes. */
function survivalPool(wave: number): EnemyType[] {
  const pool: EnemyType[] = ['filth', 'filth', 'stray', 'schism'];
  // Nouveaux types (v1.16) : Guêpe dès la vague 2, Martyr à la 4, Baliste/Bélier à la 6, Tisseur à la 8.
  if (wave >= 2) pool.push('guepe');
  if (wave >= 3) pool.push('streetcleaner', 'soldier', 'soldier', 'drone', 'guepe');
  if (wave >= 4) pool.push('martyr', 'guepe');
  if (wave >= 5) pool.push('drone', 'soldier', 'sentry', 'schism');
  if (wave >= 6) pool.push('cerberus', 'malicious', 'streetcleaner', 'ballista', 'belier');
  if (wave >= 5) pool.push('bombardier');
  if (wave >= 7) pool.push('lameur');
  if (wave >= 8) pool.push('croise', 'cerberus', 'malicious', 'sentry', 'tisseur', 'ballista', 'martyr');
  // Nouveaux types (v1.21) : Mineur dès la vague 5, Bobine à la vague 9.
  if (wave >= 5) pool.push('mineur');
  if (wave >= 9) pool.push('bobine');
  // Nouveaux types (v1.22) : Fouisseur dès la vague 4, Sosie à la 6, Aimant à la 7, Carillon à la 10.
  if (wave >= 4) pool.push('fouisseur');
  if (wave >= 6) pool.push('sosie');
  if (wave >= 7) pool.push('aimant');
  if (wave >= 10) pool.push('carillon');
  if (wave >= 10) pool.push('croise', 'croise', 'malicious', 'drone', 'belier', 'tisseur', 'bobine');
  // Nouvelle espèce (v1.24) : Fondeur à la vague 11.
  if (wave >= 11) pool.push('fondeur');
  // Nouvelles espèces (v1.26) : RICOCHEUR, HARPON, PENDU et PAVIOS rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('ricocheur', 'harpon', 'pendu', 'pavios');
  // Nouvelles espèces (v1.27) : GÉMEAU, OUVREUR, ÉPINE et NOCTURNE rejoignent la Survie à la vague 14.
  if (wave >= 14) pool.push('gemeau', 'ouvreur', 'epine', 'nocturne');
  // Nouvelles espèces (v1.29) : RAFALE, SOURICIÈRE, BOUCLIER et SOUFFLET rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('rafale', 'souriciere', 'bouclier', 'soufflet');
  // Nouvelles espèces (v1.31) : JOUTEUR et JETEUR rejoignent la Survie dès la vague 10.
  if (wave >= 10) pool.push('jouteur', 'jeteur');
  // Nouvelles espèces (v1.32) : REMPART et VENTOUSE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('rempart', 'ventouse');
  // Nouvelles espèces (v1.42) : SOUDEUR rejoint la Survie à la vague 12, MARTELEUR à la vague 14.
  if (wave >= 12) pool.push('soudeur');
  if (wave >= 14) pool.push('marteleur');
  // Nouvelles espèces (v1.43) : BONDISSEUR rejoint la Survie à la vague 10, LUCARNE et TENAILLE à la vague 12.
  if (wave >= 10) pool.push('bondisseur');
  if (wave >= 12) pool.push('lucarne', 'tenaille');
  // Nouvelles espèces (v1.44) : GUETTEUR et BOURRON rejoignent la Survie à la vague 12, CROCHETEUR à la vague 14.
  if (wave >= 12) pool.push('guetteur', 'bourron');
  if (wave >= 14) pool.push('crocheteur');
  // Nouvelles espèces (v1.46) : RIVETEUR, PORTE-SCEAU, BASCULEUR et CLAIRON rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('riveteur', 'portesceau', 'basculeur', 'clairon');
  // Nouvelles espèces (v1.47) : REPIQUEUR et LE CLOU rejoignent la Survie à la vague 12, LA SOUFFLERIE et LE TISSERAND à la vague 14.
  if (wave >= 12) pool.push('repiqueur', 'clou');
  if (wave >= 14) pool.push('soufflerie', 'tisserand');
  // Nouvelles espèces (v1.48) : LA COULÉE rejoint la Survie à la vague 12, LA PRIEURE et LE VOLANT à la vague 14, LE SCELLEUR à la vague 16.
  if (wave >= 12) pool.push('coulee');
  if (wave >= 14) pool.push('prieure', 'volant');
  if (wave >= 16) pool.push('sceleur');
  // Nouvelles espèces (v1.51) : LE RÉPÉTEUR rejoint la Survie à la vague 12, LE PERFORATEUR et L'ACCUMULATEUR à la vague 14, LE GRAVEUR à la vague 16.
  if (wave >= 12) pool.push('repeteur');
  if (wave >= 14) pool.push('perforateur', 'accumulateur');
  if (wave >= 16) pool.push('graveur');
  // Nouvelles espèces (v1.53) : LE BALAYEUR rejoint la Survie à la vague 14, LA CLOISON à la vague 16.
  if (wave >= 14) pool.push('balayeur');
  if (wave >= 16) pool.push('cloison');
  // Nouvelles espèces (v1.54) : LE MIROIR et LA LOUPE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('miroir', 'loupe');
  // Nouvelles espèces (v1.55) : LE PESE-OR et LA SOUPAPE rejoignent la Survie à la vague 16.
  if (wave >= 16) pool.push('peseor', 'soupape');
  // Nouvelles espèces (v1.58) : L'ENRAYEUR et LE SUINTEMENT rejoignent la Survie à la vague 18.
  if (wave >= 18) pool.push('enrayeur', 'suintement');
  // Nouvelles espèces (v1.59) : LE BOUTOIR et LA RONDE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('boutoir', 'ronde');
  // Nouvelles espèces (v1.60) : LE MORTIER et LE CHANTRE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('mortier', 'chantre');
  // Nouvelles espèces (v1.61) : LE RODEUR et LE PHARE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('rodeur', 'phare');
  // Nouvelles espèces (v1.63) : LE PIVOT et L'ENTRAVE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('pivot', 'entrave');
  // Nouvelles espèces (v1.64) : L'ÉCHO et L'ÉCUEIL rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('echo', 'ecueil');
  // Nouvelles espèces (v1.65) : LE PISTEUR et L'ÉVENTAIL rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('pisteur', 'eventail');
  // Nouvelles espèces (v1.66) : L'AURÉOLE et LE DEVIN rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('aureole', 'devin');
  // Nouvelles espèces (v1.67) : LE PROJECTEUR et LE VITRAIL rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('projecteur', 'vitrail');
  // Nouvelles espèces (v1.68) : LE BÛCHER et LE DÉDOUBLÉ rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('bucher', 'dedouble');
  // Nouvelles espèces (v1.69) : LA TRAPPE et LE TOURNIQUET rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('trappe', 'tourniquet');
  // Nouvelle espèce (v1.70) : LA GLU rejoint la Survie à la vague 12.
  if (wave >= 12) pool.push('glu');
  // Nouvelles espèces (v1.72) : LE VERGLAS et LA VOÛTE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('verglas', 'voute');
  // Nouvelles espèces (v1.73) : LE CRIBLE et L’ENTONNOIR rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('crible', 'entonnoir');
  // Nouvelles espèces (v1.74) : LA BRIDE et LA CHAPELLE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('bride', 'chapelle');
  // Nouvelles espèces (v1.75) : L’ÉTAU et L’ARGUS rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('etau', 'argus');
  // Nouvelles espèces (v1.76) : LES CISEAUX et LA GIRANDOLE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('ciseaux', 'girandole');
  // Nouvelles espèces (v1.77) : LA NICHE et LE BASILIC rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('niche', 'basilic');
  // Nouvelles espèces (v1.78) : LE RESSAC et L'ÉTREINTE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('ressac', 'etreinte');
  // Nouvelles espèces (v1.79) : LE SIPHON et LE TISON rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('siphon', 'tison');
  // Nouvelles espèces (v1.80) : LE FILET et LE VAN rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('filet', 'van');
  // Nouvelles espèces (v1.81) : LA SÈVE et L’ÉTOUPE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('seve', 'etoupe');
  // Nouvelles espèces (v1.82) : LA SECOUSSE et LE MUET rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('secousse', 'muet');
  // Nouvelles espèces (v1.83) : LA LICE, LE BOULET et LE MENEUR rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('lice', 'boulet', 'meneur');
  // Nouvelles espèces (v1.84) : LE PLANTON, LE CHAROGNARD et LA FEINTE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('planton', 'charognard', 'feinte');
  // Nouvelles espèces (v1.85) : LA RANCUNE, LA DÎME et LE CORTÈGE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('rancune', 'dime', 'cortege');
  // Nouvelles espèces (v1.86) : LA POIGNE, LE PALET et LA NOURRICE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('poigne', 'palet', 'nourrice');
  // Nouvelles espèces (v1.87) : LE FARAUD, LA BIELLE et LE COULIS rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('faraud', 'bielle', 'coulis');
  // Nouvelles espèces (v1.88) : LE RÉPONS, LE DÉCLIC et L'AVANCE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('repons', 'declic', 'avance');
  // Nouvelles espèces (v1.89) : L'ÉTEINT, LE REVENANT et LE CALQUE rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('eteint', 'revenant', 'calque');
  // Nouvelles espèces (v1.90) : LE BÂILLANT, LA VRILLE et LE RENVOI rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('baillant', 'vrille', 'renvoi');
  // Nouvelles espèces (v1.91) : LE RÂLE, L'UNIQUE et LE LAMINOIR rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('rale', 'unique', 'laminoir');
  // Nouvelles espèces (v1.92) : LA GUEUSE, LE CARREAU et LE BLINDEUR rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('gueuse', 'carreau', 'blinde');
  // Nouvelles espèces (v1.93) : LA NASSE, L'AMORCE et LE CONTRETEMPS rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('nasse', 'amorce', 'contretemps');
  // Nouvelles espèces (v1.94) : LA VIGIE, LA CENDRE et LE GUET-APENS rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('vigie', 'cendre', 'guetapens');
  // Nouvelles espèces (v1.95) : LE COFFRE, LE GLAS et LE PANTHÉON rejoignent la Survie à la vague 12.
  if (wave >= 12) pool.push('coffre', 'glas', 'pantheon');
  // Nouvelles espèces (v1.96) : LA PERSIENNE, LA MONTÉE et LE SIFFLET rejoignent la Survie à la vague 13.
  if (wave >= 13) pool.push('persienne', 'montee', 'sifflet');
  return pool;
}

/** Limites d'espèces difficiles par vague (évite une vague de six Croisés). */
function survivalCap(type: EnemyType, wave: number): number {
  if (type === 'croise') return wave >= 10 ? 3 : wave >= 8 ? 2 : 0;
  if (type === 'malicious') return wave >= 9 ? 3 : wave >= 6 ? 2 : 0;
  if (type === 'cerberus') return wave >= 9 ? 3 : wave >= 6 ? 2 : 0;
  if (type === 'sentry') return wave >= 5 ? 2 + Math.floor(wave / 6) : 0;
  if (type === 'guepe') return wave >= 8 ? 3 : 2;
  if (type === 'martyr') return wave >= 9 ? 3 : 2;
  if (type === 'ballista') return wave >= 9 ? 2 : wave >= 6 ? 1 : 0;
  if (type === 'belier') return wave >= 10 ? 2 : wave >= 6 ? 1 : 0;
  if (type === 'tisseur') return wave >= 10 ? 2 : wave >= 8 ? 1 : 0;
  if (type === 'bombardier') return wave >= 9 ? 2 : wave >= 5 ? 1 : 0;
  if (type === 'lameur') return wave >= 10 ? 2 : wave >= 7 ? 1 : 0;
  if (type === 'mineur') return wave >= 9 ? 2 : 1;
  if (type === 'bobine') return wave >= 10 ? 2 : 1;
  if (type === 'ricocheur') return wave >= 14 ? 3 : 2;
  if (type === 'harpon') return wave >= 14 ? 2 : 1;
  if (type === 'pendu') return wave >= 14 ? 3 : 2;
  if (type === 'pavios') return wave >= 14 ? 2 : 1;
  if (type === 'fouisseur') return wave >= 8 ? 3 : 2;
  if (type === 'sosie') return wave >= 10 ? 3 : 2;
  if (type === 'aimant') return wave >= 10 ? 2 : 1;
  if (type === 'carillon') return wave >= 10 ? 2 : 0;
  if (type === 'fondeur') return wave >= 14 ? 3 : 2;
  if (type === 'gemeau') return wave >= 16 ? 3 : 2;
  if (type === 'ouvreur') return wave >= 16 ? 2 : 1;
  if (type === 'epine') return wave >= 16 ? 3 : 2;
  if (type === 'nocturne') return wave >= 16 ? 3 : 2;
  if (type === 'rafale') return wave >= 14 ? 3 : 2;
  if (type === 'souriciere') return wave >= 14 ? 2 : 1;
  if (type === 'bouclier') return wave >= 14 ? 2 : 1;
  if (type === 'soufflet') return wave >= 14 ? 2 : 1;
  if (type === 'jouteur') return wave >= 14 ? 3 : 2;
  if (type === 'jeteur') return wave >= 14 ? 2 : 1;
  if (type === 'rempart') return wave >= 16 ? 2 : 1;
  if (type === 'ventouse') return wave >= 16 ? 3 : 2;
  if (type === 'soudeur') return wave >= 14 ? 3 : 2;
  if (type === 'marteleur') return wave >= 16 ? 2 : 1;
  if (type === 'bondisseur') return wave >= 14 ? 3 : 2;
  if (type === 'lucarne') return wave >= 16 ? 3 : 2;
  if (type === 'tenaille') return wave >= 14 ? 2 : 1;
  if (type === 'guetteur') return wave >= 16 ? 3 : 2;
  if (type === 'bourron') return wave >= 14 ? 3 : 2;
  if (type === 'crocheteur') return wave >= 14 ? 3 : 2;
  if (type === 'riveteur') return wave >= 14 ? 3 : 2;
  if (type === 'portesceau') return wave >= 14 ? 2 : 1;
  if (type === 'basculeur') return wave >= 14 ? 3 : 2;
  if (type === 'clairon') return wave >= 14 ? 2 : 1;
  if (type === 'repiqueur') return wave >= 16 ? 3 : 2;
  if (type === 'clou') return wave >= 14 ? 3 : 2;
  if (type === 'soufflerie') return wave >= 16 ? 2 : 1;
  if (type === 'tisserand') return wave >= 16 ? 2 : 1;
  if (type === 'coulee') return wave >= 14 ? 3 : 2;
  if (type === 'prieure') return wave >= 16 ? 2 : 1;
  if (type === 'volant') return wave >= 16 ? 2 : 1;
  if (type === 'sceleur') return wave >= 18 ? 2 : 1;
  if (type === 'repeteur') return wave >= 14 ? 3 : 2;
  if (type === 'perforateur') return wave >= 16 ? 2 : 1;
  if (type === 'accumulateur') return wave >= 16 ? 2 : 1;
  if (type === 'graveur') return wave >= 18 ? 2 : 1;
  if (type === 'balayeur') return wave >= 16 ? 2 : 1;
  if (type === 'cloison') return wave >= 18 ? 2 : 1;
  if (type === 'miroir') return wave >= 14 ? 3 : 2;
  if (type === 'loupe') return wave >= 14 ? 3 : 2;
  if (type === 'peseor') return wave >= 18 ? 2 : 1;
  if (type === 'soupape') return wave >= 18 ? 2 : 1;
  if (type === 'enrayeur') return wave >= 20 ? 2 : 1;
  if (type === 'suintement') return wave >= 20 ? 2 : 1;
  if (type === 'boutoir') return wave >= 16 ? 2 : 1;
  if (type === 'ronde') return wave >= 16 ? 2 : 1;
  if (type === 'mortier') return wave >= 16 ? 2 : 1;
  if (type === 'chantre') return wave >= 16 ? 2 : 1;
  if (type === 'rodeur') return wave >= 16 ? 2 : 1;
  if (type === 'phare') return wave >= 16 ? 2 : 1;
  if (type === 'pivot') return wave >= 16 ? 2 : 1;
  if (type === 'entrave') return wave >= 16 ? 2 : 1;
  if (type === 'echo') return wave >= 16 ? 2 : 1;
  if (type === 'ecueil') return wave >= 16 ? 2 : 1;
  if (type === 'pisteur') return wave >= 16 ? 2 : 1;
  if (type === 'eventail') return wave >= 16 ? 2 : 1;
  if (type === 'aureole') return wave >= 16 ? 2 : 1;
  if (type === 'devin') return wave >= 16 ? 2 : 1;
  if (type === 'projecteur') return wave >= 16 ? 2 : 1;
  if (type === 'vitrail') return wave >= 16 ? 2 : 1;
  if (type === 'bucher') return wave >= 16 ? 2 : 1;
  if (type === 'dedouble') return wave >= 16 ? 2 : 1;
  if (type === 'trappe') return wave >= 16 ? 2 : 1;
  if (type === 'tourniquet') return wave >= 16 ? 2 : 1;
  if (type === 'glu') return wave >= 16 ? 2 : 1;
  if (type === 'verglas' || type === 'voute') return wave >= 16 ? 2 : 1;
  if (type === 'crible' || type === 'entonnoir') return wave >= 16 ? 2 : 1;
  if (type === 'bride' || type === 'chapelle') return wave >= 16 ? 2 : 1;
  if (type === 'etau' || type === 'argus') return wave >= 16 ? 2 : 1;
  if (type === 'ciseaux' || type === 'girandole') return wave >= 16 ? 2 : 1;
  if (type === 'niche' || type === 'basilic') return wave >= 16 ? 2 : 1;
  if (type === 'ressac' || type === 'etreinte') return wave >= 16 ? 2 : 1;
  if (type === 'siphon' || type === 'tison') return wave >= 16 ? 2 : 1;
  if (type === 'filet' || type === 'van') return wave >= 16 ? 2 : 1;
  if (type === 'seve' || type === 'etoupe') return wave >= 16 ? 2 : 1;
  if (type === 'secousse' || type === 'muet') return wave >= 16 ? 2 : 1;
  if (type === 'lice' || type === 'boulet' || type === 'meneur') return wave >= 16 ? 2 : 1;
  if (type === 'planton' || type === 'charognard' || type === 'feinte') return wave >= 16 ? 2 : 1;
  if (type === 'rancune' || type === 'dime' || type === 'cortege') return wave >= 16 ? 2 : 1;
  if (type === 'poigne' || type === 'palet' || type === 'nourrice') return wave >= 16 ? 2 : 1;
  if (type === 'faraud' || type === 'bielle' || type === 'coulis') return wave >= 16 ? 2 : 1;
  if (type === 'repons' || type === 'declic' || type === 'avance') return wave >= 16 ? 2 : 1;
  if (type === 'eteint' || type === 'revenant' || type === 'calque') return wave >= 16 ? 2 : 1;
  if (type === 'baillant' || type === 'vrille' || type === 'renvoi') return wave >= 16 ? 2 : 1;
  if (type === 'rale' || type === 'unique' || type === 'laminoir') return wave >= 16 ? 2 : 1;
  if (type === 'gueuse' || type === 'carreau' || type === 'blinde') return wave >= 16 ? 2 : 1;
  if (type === 'nasse' || type === 'amorce' || type === 'contretemps') return wave >= 16 ? 2 : 1;
  return 99;
}

/** Compose une vague : types tirés dans le réservoir, élites (×2 points, ×2 PV) à partir de la vague 4. */
function rollSurvivalWave(wave: number): { type: EnemyType; elite: boolean }[] {
  const count = survivalWaveCount(wave);
  const pool = survivalPool(wave);
  const out: { type: EnemyType; elite: boolean }[] = [];
  const used: Partial<Record<EnemyType, number>> = {};
  for (let i = 0; i < count; i++) {
    let pick: EnemyType = pool[Math.floor(Math.random() * pool.length)] ?? 'filth';
    if ((used[pick] ?? 0) >= survivalCap(pick, wave)) {
      for (let tries = 0; tries < 8; tries++) {
        const cand = pool[Math.floor(Math.random() * pool.length)] ?? 'filth';
        if ((used[cand] ?? 0) < survivalCap(cand, wave)) {
          pick = cand;
          break;
        }
      }
    }
    if ((used[pick] ?? 0) >= survivalCap(pick, wave)) pick = 'filth';
    used[pick] = (used[pick] ?? 0) + 1;
    out.push({ type: pick, elite: false });
  }
  // Élites : 1 dès la vague 4, 2 dès la 7, 3 dès la 10 (jamais sur le premier hostile de la vague).
  const elites = wave >= 4 ? Math.min(3, Math.floor((wave - 1) / 3)) : 0;
  for (let e = 0; e < elites && out.length > 1; e++) {
    const idx = out.length - 1 - e;
    if (idx >= 1) out[idx]!.elite = true;
  }
  return out;
}

export class Game {
  private container: HTMLElement;
  private opts: GameOptions;
  private settings: Settings;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private world = new World();
  private textures: TextureSet;
  private fx: Fx;
  private audio: AudioEngine;
  private input: Input;
  private hud: Hud;
  private post: PostFX;
  private ambient!: THREE.AmbientLight;
  private hemi!: THREE.HemisphereLight;
  private dirLight!: THREE.DirectionalLight;
  // v1.35 — carte d'ombre cuite une fois : seule la lumière directionnelle projette des ombres et seuls
  // des décors immobiles les reçoivent (aucun ennemi ni arme ne porte d'ombre). La carte n'est donc
  // recalculée qu'au changement de niveau, de qualité, ou quand le joueur s'éloigne de plus de 4,5 m
  // du point de bake (la lumière y est alors replacée d'un bloc, même direction, même frustum).
  private shadowBakeX = Number.NaN;
  private shadowBakeZ = Number.NaN;
  private shadowDirty = true;
  // v1.86 — passe visuelle : carte d'ombre plus fine (3072² au lieu de 2048²) dans les ambiances 8 à 11, en qualité haute.
  private shadowSharp = false;
  private lamp!: THREE.PointLight;
  private skyDome!: SkyDome;
  private air!: AmbienceParticles;
  private mist!: GroundMist;
  private rim!: THREE.DirectionalLight;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private ambience: ChapterAmbience = CHAPTER_AMBIENCE[0]!;
  private ambienceChapter = -1;
  private player: Player;
  private enemies: EnemyManager;
  private weapons: Weapons;
  private level: Level;
  private style = new StyleSystem();

  private canvas: HTMLCanvasElement;
  private readyLayer: HTMLElement;
  private state: GameState = 'ready';
  private raf = 0;
  private lastTime = 0;
  private elapsed = 0;
  private fpsFrames = 0;
  private fpsTimer = 0;
  private fps = 60;
  private fpsMs = 16.7;
  private hitstop = 0;
  private disposed = false;

  /** Profilage v1.26 (actif seulement pendant profile()) : chronomètres des sous-systèmes de la boucle de jeu. */
  private perfOn = false;
  private perfT = 0;
  private perfAcc: Record<string, number> = {};
  private pfMark(name: string): void {
    if (!this.perfOn) return;
    const n = performance.now();
    this.perfAcc[name] = (this.perfAcc[name] ?? 0) + (n - this.perfT);
    this.perfT = n;
  }

  private checkpointPos = START_POS.clone();
  private checkpointYaw = 0;
  private checkpointIndex = 0;
  private currentLevel = 0;
  private levelCompleteTimer = -1;
  // v1.44 — séquence de victoire de fin de campagne : ne s'affiche jamais deux fois, jamais bloquante
  // (un minuteur toujours armé mène à l'écran de fin, annulé proprement au retour au menu).
  private victoryShown = false;
  private victoryTimer = 0;
  private victoryData: EndData | null = null;
  /** v1.40 : fondu au noir à l'entrée d'un niveau (1 = noir, descend vers 0). */
  private levelFade = 0;
  /** v1.42 : mise en scène d'entrée de chapitre — durée restante, durée totale, coupée au premier coup de feu. */
  private chapterIntro = 0;
  private chapterIntroDur = 2.6;
  private deathTimer = 0;
  private deaths = 0;
  private kills = 0;
  private totalEnemies = 0;
  private secrets = 0;
  private secretThisRun = false;
  private frenzyTimer = 0;
  private nextFrenzyAt = 0;
  private points = 0;
  private bossDefeated = false;
  private endTimer = -1;
  private arena = { active: false, wave: 0, clearTimer: 0, spawned: false };
  private bossStarted = false;
  private bossDef: BossDef = BOSS_DEFS.boss;
  private bossArenaCenter = BOSS_CENTER.clone();
  private bossGroundY = -40;
  private seenSpecies = new Set<EnemyModelType>();
  private bloodStyleTimer = 0;
  private objective = 'TROUVE LA SORTIE. DESCENDS.';
  private lastKillAt = -99;
  private multiKillCount = 0;
  private endShown = false;
  private shakeVec = new THREE.Vector3();
  private eyeVec = new THREE.Vector3();
  private deathRoll = 0;
  private fovCurrent = 90;
  private statsTimer = 0;
  private travelTime = 0;
  private wheelOpen = false;
  private readyChapter = 0;
  /** LANCE-CUIVRE ramassé dans la salle cachée du 7-01 (déblocage permanent sauvegardé). */
  private copperSaved = loadCopperUnlocked();
  private progress: ProgressMap = loadProgress();
  /** Records des runs avec mutateurs (hors NG+) : notes, meilleurs temps et crânes séparés des records normaux. */
  private mutProgress: ProgressMap = loadMutProgress();
  private ngPlus = loadNgPlus();
  /** Préférence système « moins de mouvements » : suivie en direct (elle s'ajoute au réglage du joueur). */
  private readonly prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  private readonly onMotionPrefChange = (): void => this.applyMotionPref();
  /** Records du Nouveau Jeu + (séparés des records normaux). */
  private ngProgress: ProgressMap = loadNgProgress();
  /** Meilleur score du Boss Rush. */
  private rushBest: RushBest = loadRushBest();
  /** État du Boss Rush (ou du défi du jour) en cours. */
  private rush = { active: false, index: 0, tier: 1, bosses: 0, between: -1, ending: false, startBest: 0, daily: false, newMedals: [] as string[], bossLevel: 0 };
  /** Collection persistante du musée : boss rencontrés et vaincus, ennemis tués, morts. */
  private museum: MuseumState = loadMuseum();
  /** v1.26 — Boss de salle du niveau en cours (ROOM_BOSSES) : herse, gardien et récompense. */
  private roomBoss: { def: RoomBossDef; index: number; state: 'idle' | 'fighting' | 'done' } | null = null;
  /** Salle d'entraînement en cours (cibles mobiles, arme libre, aucun score). */
  private training = false;
  private museumLayer!: HTMLElement;
  private museumChapter = 0;
  private museumView: 'museum' | 'completion' = 'museum';
  /** Modificateur du run en cours (défi du jour) : neutre hors défi. */
  private rushMods: DailyMod = NEUTRAL_MOD;
  /** Défi du jour : sauvegarde (meilleur score du jour, série) et plan tiré pour la date. */
  private daily: DailyState = loadDaily();
  private dailyPlan: DailyPlan = dailyPlanFor(localDateKey());
  private dailyDate = this.dailyPlan.key;
  private pendingComplete: {
    level: number;
    time: number;
    deaths: number;
    kills: number;
    total: number;
    secret: boolean;
    trial: TrialId | null;
    hits: number;
  } | null = null;
  /** Mutateurs de difficulté choisis dans le menu (mémorisés d'une session à l'autre). */
  private mutators: MutatorId[] = loadMutators();
  /** Mutateurs réellement appliqués au run en cours (vide en défi du jour, en épreuve et en entraînement). */
  private runMutators: MutatorId[] = [];
  /** Multiplicateur de score des mutateurs du run en cours (1 = aucun). */
  private mutMult = 1;
  /** Épreuve en cours (défi à part) : null hors épreuve. */
  private trial: TrialId | null = null;
  /** Coups encaissés pendant l'épreuve en cours (épreuve « sans être touché »). */
  private trialHits = 0;
  /** Épreuve armée dans le menu : le prochain niveau cliqué la lance. */
  private trialPick: TrialId | null = null;
  /** Réussites et records des 3 épreuves (sauvegarde séparée de la progression des niveaux). */
  private trials: TrialsState = loadTrials();
  /** Carnet de chasse : compteurs, objectifs validés et titre équipé (sauvegarde locale séparée). */
  private hunt: HuntSave = loadHunt();
  /** Dégâts encaissés pendant le run en cours (objectif « niveau sans dégât »). */
  private runDamageTaken = 0;
  /** Parades réussies pendant le combat de boss en cours (objectif « boss sans parade »). */
  private bossParries = 0;
  /** Survie à vagues : records et classements locaux (runs normaux et runs mutateurs séparés). */
  private survival: SurvivalBest = loadSurvival();
  /** État de la Survie en cours (vague en cours, vagues terminées, palier, pause entre vagues). */
  private surv = { active: false, wave: 0, cleared: 0, tier: 1, between: -1, ending: false };
  /** FAILLE : meilleur score par graine et par palier, dernier code et dernier palier joués (sauvegarde séparée). */
  private riftSave: RiftSave = loadRift();
  /** Palier de FAILLE armé dans le menu (1 à 3), mémorisé avec la sauvegarde FAILLE (distinct du dernier palier joué). */
  private riftTier: number = this.riftSave.armedTier === 2 || this.riftSave.armedTier === 3 ? this.riftSave.armedTier : 1;
  /** État du run de FAILLE en cours (3 secteurs générés par la graine, puis le boss tiré). */
  private rift = {
    active: false,
    ending: false,
    shown: false,
    code: '',
    seed: 0,
    tier: 1,
    sector: 0,
    phase: 'sectors' as 'sectors' | 'between' | 'boss' | 'ending',
    between: -1,
    endTimer: -1,
    bossLevel: 0,
    bossName: '',
    sectorsCleared: 0,
    boss: false,
    plan: null as RiftPlan | null,
  };
  /** Arène personnalisée : meilleur score par code, dernier code joué et brouillon (boss, ordre, mutateurs). */
  private arenaSave: ArenaSave = loadArena();
  /** Sanctuaire : éclats gagnés en jouant et améliorations permanentes (sauvegarde locale séparée). */
  private sanctuary: SanctuarySave = loadSanctuary();
  /** MIROIR : fantômes du meilleur temps par niveau et par catégorie de records (normal, NG+, mutateurs). */
  private ghosts: GhostStore = loadGhosts();
  /** Préférences MIROIR : fantôme masqué (bouton HUD ou touche H) et duel contre le fantôme (pause). */
  private mirrorPrefs = loadMirrorPrefs();
  private mirrorHidden = this.mirrorPrefs.hidden;
  private mirrorDuel = this.mirrorPrefs.duel;
  /** Enregistreur du parcours en cours (niveaux normaux uniquement, hors épreuve). */
  private mirrorRecorder: GhostRecorder | null = null;
  /** Fantôme rejoué pendant le niveau en cours. */
  private mirrorTracker: MirrorTracker | null = null;
  private mirrorGhostData: GhostData | null = null;
  private mirrorGhostView: MirrorGhost | null = null;
  private mirrorCategory: MirrorCategory = 'normal';
  private mirrorLevel = 0;
  /** Dernier parcours terminé, en attente de comparaison au meilleur temps pour mettre à jour le fantôme. */
  private mirrorDraft: { category: MirrorCategory; level: number; code: string } | null = null;
  private mirrorDelta = 0;
  /** Le joueur est à plus de 10 m du parcours du fantôme (salle latérale, respawn lointain). */
  private mirrorOffPath = false;
  private mirrorShotPulse = 0;
  private mirrorFireTimer = 0;
  /** Portes du niveau en cours (liste ordonnée) et instants de passage du fantôme à chacune. */
  private mirrorDoors: MirrorDoorDef[] = [];
  private mirrorDoorGhostTimes: (number | null)[] = [];
  private mirrorDoorIndex = 0;
  private mirrorPrevZ = 0;
  /** Écart affiché au dernier franchissement de porte (libellé, secondes d'avance/retard) et minuterie. */
  private mirrorDoorGap: { label: string; delta: number } | null = null;
  private mirrorDoorTimer = 0;
  /** Écarts cumulés aux portes du niveau en cours, pour la note de fin. */
  private mirrorDoorSplits: { label: string; delta: number }[] = [];
  /** CHRONOS : les 3 meilleurs temps par niveau et par catégorie, avec le fantôme de chaque record. */
  private chronos: ChronoStore = loadChronos();
  /** Onglet, chapitre et état de l'écran CHRONOS (calque au-dessus du menu des niveaux). */
  private chronoCat: ChronoCategory = 'normal';
  private chronoChapter = 0;
  private chronoOpen = false;
  /** Rejeu depuis les chronos : mode forcé EN MÉMOIRE uniquement (aucune sauvegarde d'un autre mode n'est écrite). */
  private chronoMode: { ngPlus: boolean; mutators: MutatorId[] } | null = null;
  private modeBeforeChrono: { ngPlus: boolean; mutators: MutatorId[] } | null = null;
  /** Fantôme exact du record choisi dans l'écran CHRONOS (rang #1, #2 ou #3), relu par setupMirror(). */
  private chronoReplayGhost: string | null = null;
  private chronoLayer!: HTMLElement;
  /** État du run d'arène personnalisée en cours (1 à 5 boss dans l'ordre, une vie, sans NG+). */
  private arenaRun = {
    active: false,
    ending: false,
    shown: false,
    code: '',
    seed: 0,
    plan: null as ArenaPlan | null,
    index: 0,
    defeated: 0,
    between: -1,
    endTimer: -1,
  };
  /** Boss secret : victoires et meilleur temps (débloqué par un musée complet à 100 %). */
  private secret: SecretState = loadSecret();
  /** Combat du boss secret en cours (nef du Panthéon, hors progression et hors musée). */
  private secretFight = false;
  /** Famille d'arme tirée au sort pour le mutateur « arme imposée » (run en cours). */
  private forcedFamily = 0;
  private cineLayer: HTMLElement;
  private cinematic: Cinematic | null = null;
  private cineTmp = new THREE.Vector3();
  private cineLookA = new THREE.Vector3();
  private cineLookB = new THREE.Vector3();
  private hitNotify: HitInfo['source'] = 'revolver';
  private readonly onResize = (): void => this.resize();
  private readonly onPointerLock = (locked: boolean): void => {
    if (!locked && this.state === 'playing') this.pause();
  };
  private readonly onWindowBlur = (): void => {
    if (this.state === 'playing') this.pause();
  };
  private readonly onKey = (e: KeyboardEvent): void => this.handleGlobalKey(e);
  private observer: ResizeObserver | null = null;

  // ------------------------------------------------------------------ COOP v1.17
  private coop = {
    role: 'none' as 'none' | 'host' | 'guest',
    status: 'idle' as 'idle' | 'creating' | 'waiting' | 'joining' | 'connecting' | 'connected' | 'failed' | 'lost',
    active: false,
    level: -1,
    name: 'PION',
    mateName: '',
    error: '',
    /** Code de la partie : UMK-XXXX (hôte : code affiché ; invité : code normalisé en cours de connexion). */
    code: '',
    /** Contenu brut du champ REJOINDRE (conservé entre deux essais). */
    joinInput: '',
    /** Origine du dernier échec (pour le bouton RÉESSAYER). */
    failedFrom: '' as '' | 'create' | 'join',
    /** Écran de l'entrée COOP quand aucune partie n'est ouverte. */
    entryView: 'home' as 'home' | 'join',
    ping: 0,
    paused: false,
    ended: false,
    guestHp: 100,
    guestMax: 100,
    guestDowned: false,
    hostDowned: false,
    hostHp: 100,
    hostMax: 100,
    reviveT: 0,
    mode: 'campaign' as CoopRunMode,
    fail: null as CoopFailInfo | null,
    /** Infos du mode en cours (graine/code, palier, secteur, boss) recopiées de l'hôte vers l'invité. */
    modeInfo: null as Record<string, unknown> | null,
    /** Invité : famille d'arme déjà verrouillée par l'arène coop (v1.22). */
    forcedLock: false,
    riftCode: '',
    riftTier: 1,
    arenaCode: '',
  };
  private coopModeInfoKey = '';
  private coopPeer: CoopPeer | null = null;
  private coopGen = 0;
  private coopMate: CoopAvatar | null = null;
  private coopMatePos = new THREE.Vector3();
  /** v1.82 — LE MUET : dernier compteur de tirs reçu de l'invité (champ f du message de position, ~14 Hz). */
  private coopMateShotSeq = 0;
  private coopMateYaw = 0;
  private coopMatePitch = 0;
  private coopMateRecvAt = 0;
  private coopSnapTimer = 0;
  private coopInputTimer = 0;
  private coopPingTimer = 0;
  private coopHudTimer = 0;
  private coopEvents: Record<string, unknown>[] = [];
  private coopGuestLastState = { solved: false, bossDead: false, completed: false, arenaClosed: false, bossGateClosed: false, roomDoorClosed: false };
  private coopGuestBossSeen = false;
  private coopLastSnapAt = 0;
  private coopOverlay: HTMLElement | null = null;
  private coopHudEl: HTMLElement | null = null;
  /** v1.33 — écran d'entrée COOP (créer / rejoindre / salon), par-dessus le menu principal. */
  private coopEntryEl: HTMLElement | null = null;
  private coopEntryOpen = false;
  private coopReadyChapter = 0;
  private coopOverlayKind = '';
  private coopSoloTainted = false;
  private readonly coopFar = new THREE.Vector3(0, -9999, 0);

  constructor(container: HTMLElement, opts: GameOptions) {
    this.container = container;
    this.opts = opts;
    this.settings = loadSettings();

    if (!window.WebGL2RenderingContext) {
      throw new Error('WebGL2 est requis. Active l’accélération matérielle de ton navigateur.');
    }

    this.canvas = document.createElement('canvas');
    this.canvas.className = 'world';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    container.appendChild(this.canvas);
    // v1.27 — preserveDrawingBuffer : le tampon de dessin reste lisible après l'image, pour une capture
    // fidèle du canvas WebGL (captureFrame / window.__bfCapture) sans écran noir.
    const gl = this.canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    if (!gl) {
      this.canvas.remove();
      throw new Error('WebGL2 n’est pas disponible sur ce navigateur ou cette carte graphique.');
    }
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      context: gl,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.autoClear = true;
    // Ombres portées : uniquement en qualité « haut » (activées par applyQuality).
    this.renderer.shadowMap.enabled = false;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // v1.35 : la carte d'ombre ne se redessine pas à chaque image (voir updatePost).
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.setSize(container.clientWidth || 960, container.clientHeight || 540, false);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07070a);
    this.scene.fog = new THREE.FogExp2(0x0a0807, 0.014);

    this.camera = new THREE.PerspectiveCamera(this.settings.fov, 16 / 9, 0.05, 500);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);
    this.fovCurrent = this.settings.fov;

    // Éclairage et dôme céleste : réglés par chapitre (engine/ambience.ts), avec un tone mapping
    // filmique dans le post-traitement. Intensités calibrées pour la sortie HDR linéaire.
    const amb0 = CHAPTER_AMBIENCE[0]!;
    this.ambient = new THREE.AmbientLight(amb0.ambient, amb0.ambientInt);
    this.scene.add(this.ambient);
    this.hemi = new THREE.HemisphereLight(amb0.hemiSky, amb0.hemiGround, amb0.hemiInt);
    this.scene.add(this.hemi);
    this.dirLight = new THREE.DirectionalLight(amb0.dirColor, amb0.dirInt);
    this.dirLight.position.set(amb0.dirPos[0] * 26, amb0.dirPos[1] * 26, amb0.dirPos[2] * 26);
    this.dirLight.shadow.mapSize.set(2048, 2048);
    this.dirLight.shadow.camera.near = 1;
    this.dirLight.shadow.camera.far = 90;
    this.dirLight.shadow.camera.left = -17;
    this.dirLight.shadow.camera.right = 17;
    this.dirLight.shadow.camera.top = 17;
    this.dirLight.shadow.camera.bottom = -17;
    this.dirLight.shadow.bias = -0.0006;
    this.dirLight.shadow.normalBias = 0.04;
    this.scene.add(this.dirLight);
    this.scene.add(this.dirLight.target);
    // v1.37 : contre-jour coloré du chapitre, sans ombre (lumière d'appoint qui sculpte les volumes).
    this.rim = new THREE.DirectionalLight(amb0.rimColor, amb0.rimInt);
    this.rim.position.set(amb0.rimPos[0] * 26, amb0.rimPos[1] * 26, amb0.rimPos[2] * 26);
    this.scene.add(this.rim);
    this.scene.add(this.rim.target);
    // Lampe de casque : rend le sol et les murs proches lisibles sans éclairer toute la mine.
    this.lamp = new THREE.PointLight(amb0.lampColor, amb0.lampInt, 28, 1.5);
    this.lamp.position.set(0, 0.1, 0);
    this.camera.add(this.lamp);
    this.skyDome = new SkyDome();
    this.scene.add(this.skyDome.mesh);
    this.textures = makeTextureSet();
    // v1.36 : poussières / braises / cendres propres au chapitre (un seul appel de dessin).
    this.air = new AmbienceParticles(this.textures.glow);
    this.scene.add(this.air.points);
    // v1.37 : brume basse qui dérive au sol (un seul appel de dessin).
    this.mist = new GroundMist(this.textures.glow);
    this.scene.add(this.mist.points);
    this.fx = new Fx(this.scene, this.world, this.textures);
    this.mirrorGhostView = new MirrorGhost(this.scene);
    this.audio = new AudioEngine();
    this.audio.setVolumes(this.settings.volume, this.settings.musicVolume);
    this.input = new Input(this.settings);
    this.input.attach(this.canvas);
    this.input.onLockChange = this.onPointerLock;

    this.hud = new Hud(container, this.camera, this.settings);
    this.hud.endReplay = (): void => {
      if (this.state !== 'end') return;
      // Fin d'un run de FAILLE, de Boss Rush, du défi du jour, de la Survie ou du boss secret : on relance un run neuf ;
      // sinon on rejoue le niveau (ou l'épreuve en cours).
      if (this.arenaRun.active) this.beginArena(this.arenaRun.code);
      else if (this.rift.active) this.beginRift(this.rift.code, this.rift.tier);
      else if (this.surv.active) this.beginSurvival();
      else if (this.secretFight) this.beginSecretBoss();
      else if (this.rush.active) {
        if (this.rush.daily) this.beginDaily();
        else this.beginRush();
      } else this.begin(this.currentLevel, this.trial);
    };
    this.hud.endNext = (): void => {
      if (this.state === 'end' && this.currentLevel + 1 < LEVEL_COUNT) this.begin(this.currentLevel + 1);
    };
    this.hud.endMenu = (): void => {
      if (this.state === 'end') this.returnToReady();
    };
    this.hud.endLore = (): void => this.opts.onLore();
    this.hud.armCycle = (): void => {
      if (this.state !== 'playing') return;
      this.weapons.cycleArm();
    };
    this.hud.armPick = (index: number): void => {
      this.weapons.selectArm(index, this.state === 'playing' || this.state === 'paused');
    };

    // Calque de cinématiques : letterbox, carton-titre avec portrait du boss, textes.
    this.cineLayer = document.createElement('div');
    this.cineLayer.className = 'cine-layer';
    this.cineLayer.innerHTML = `
      <div class="cine-vignette"></div>
      <div class="cine-bar top"></div>
      <div class="cine-bar bottom"></div>
      <div class="cine-card" data-cine-card>
        <div class="cine-portrait" data-cine-portrait></div>
        <div class="cine-titles">
          <p class="cine-kicker">BOSS — NIVEAU 1-01</p>
          <h2 class="cine-title">GABRIEL-LIKE</h2>
          <p class="cine-sub">L’ANGE DE LA MINE</p>
        </div>
      </div>
      <div class="cine-phase" data-cine-phase><span data-cine-phase-text></span></div>
      <div class="cine-line" data-cine-line></div>
      <div class="cine-quote" data-cine-quote></div>
    `;
    container.appendChild(this.cineLayer);

    this.post = new PostFX(this.renderer, this.settings.quality);

    this.player = new Player(this.world, this.input, this.settings, this.fx, this.audio, {
      onDeath: (message) => this.onPlayerDeath(message),
      onDamage: (amount, from) => this.onPlayerDamage(amount, from),
      onHeal: (amount) => this.onPlayerHeal(amount),
      onSlam: (pos) => this.onSlam(pos),
      onRespawnRequest: () => undefined,
    });
    this.player.reset(START_POS.clone(), 0);
    this.player.setSettings(this.settings);
    this.applyMotionPref();
    if (this.prefersReducedMotion.addEventListener) {
      this.prefersReducedMotion.addEventListener('change', this.onMotionPrefChange);
    }

    this.enemies = new EnemyManager(this.scene, this.world, this.fx, this.audio, this.player, {
      onKill: (enemy, info) => this.onEnemyKilled(enemy, info),
      onBossPhase: (phase) => this.onBossPhase(phase),
      onBossDead: () => this.onBossDead(),
      onBossEnrage: () => this.onBossEnrage(),
      onBossSpecial: (name) => this.onBossSpecial(name),
      onPlayerKilled: () => undefined,
      onSeen: (type) => this.onSpeciesSeen(type),
      lastWeapon: () => this.weapons?.lastFiredFamily ?? -1,
    });
    this.enemies.setNgPlus(this.ngActive());
    this.player.setEnemies(this.enemies);

    this.weapons = new Weapons(
      this.camera,
      this.scene,
      this.player,
      this.enemies,
      this.world,
      this.fx,
      this.audio,
      this.hud,
      this.input,
    );
    this.weapons.onExplosion = (pos, radius, damage): void => {
      this.level.damageArea(pos, radius, damage);
    };
    this.weapons.onWorldHit = (box, point, damage): void => {
      this.level.damageBox(box, damage, point);
    };
    // Carnet de chasse : parade réussie (et compteur « sans parade » du combat de boss en cours).
    this.weapons.onParry = (): void => {
      if (this.state !== 'playing' || this.training) return;
      const boss = this.enemies.getBoss();
      if (this.bossStarted && boss?.alive) this.bossParries++;
      this.trackHunt({ parries: 1 });
    };
    // COOP invité : un clic sur canvas redemande le verrouillage du pointeur (le départ vient du réseau, pas d'un clic).
    this.canvas.addEventListener('click', () => {
      if (this.state === 'playing' && this.coop.active && this.coop.role === 'guest' && !this.coop.paused && !this.coop.ended && !this.coop.guestDowned) {
        if (!document.pointerLockElement) this.input.requestLock();
      }
    });
    // Les popups de style de weapons.ts comptent désormais dans la jauge (mêmes points que le popup).
    this.weapons.onStyleGain = (points): void => {
      this.style.add(points);
    };
    this.hud.mirrorToggle = (): void => this.toggleMirrorGhost();
    // Bonus permanents du sanctuaire : appliqués dès le chargement, à chaque achat et après réinitialisation.
    this.applySanctuaryBonuses();

    this.level = new Level(this.scene, this.world, this.textures, this.fx, {
      // En Boss Rush, en défi du jour, en Survie, contre le boss secret et en salle d'entraînement,
      // le décor ne doit armer aucun déclencheur de niveau, de secret, d'énigme ou de boss.
      onQuote: () => { if (!this.classicHooksOff()) this.onQuote(); },
      onRoom1: () => { if (!this.classicHooksOff()) this.onRoom1(); },
      onRoom2: () => { if (!this.classicHooksOff()) this.onRoom2(); },
      onArena: () => { if (!this.classicHooksOff()) this.startArena(); },
      onBoss: (level) => { if (!this.classicHooksOff()) this.startBoss(level); },
      onCheckpoint: (index, pos, yaw) => { if (!this.levelHooksOff()) this.onCheckpoint(index, pos, yaw); },
      onSecret: () => { if (!this.levelHooksOff()) this.onSecret(); },
      onCollectible: (level) => { if (!this.levelHooksOff()) this.onCollectible(level); },
      onSecretHint: (level, kind) => { if (!this.levelHooksOff()) this.onSecretHint(level, kind); },
      onSecretSeal: (level, hits, total, kind) => { if (!this.levelHooksOff()) this.onSecretSeal(level, hits, total, kind); },
      onSecretUnlocked: (level, kind) => { if (!this.levelHooksOff()) this.onSecretUnlocked(level, kind); },
      onBarrel: (pos) => { if (!this.levelHooksOff()) this.onBarrel(pos); },
      onFailleLens: (pos) => { if (!this.levelHooksOff()) this.onFailleLensBroken(pos); },
      onPuzzleProgress: (level, active, total, reset) => { if (!this.levelHooksOff()) this.onPuzzleProgress(level, active, total, reset); },
      onPuzzleSolved: (level) => { if (!this.levelHooksOff()) this.onPuzzleSolved(level); },
      onLevelComplete: (level) => { if (!this.levelHooksOff()) this.onLevelComplete(level); },
      onWeaponPickup: (weapon) => { if (!this.levelHooksOff()) this.onWeaponPickup(weapon); },
    });
    // Première application de la qualité graphique et de l'ambiance du chapitre 0.
    this.ambienceChapter = -1;
    this.applyQuality(this.settings.quality);
    this.applyAmbience(0);

    this.hud.setPauseCallbacks({
      onResume: () => this.resume(),
      onQuit: () => this.opts.onExit(),
      onRestart: () => this.opts.onRestart(),
      onRestartRun: () => this.restartRun(),
      onSettings: (s) => this.applySettings(s),
      onToggleStats: () => this.toggleStats(),
      onFullscreen: () => this.toggleFullscreen(),
      onResetSave: () => {
        // Un reset demandé pendant un run de Boss Rush (ou un défi du jour) abandonne le run et
        // revient au menu : sinon le joueur resterait dans l'arène avec un boss orphelin qui
        // écrirait un record.
        const wasMode = this.rush.active || this.surv.active || this.secretFight || this.rift.active || this.arenaRun.active;
        // Un rejeu de chronos en cours retombe : ses préférences et son mode forcé ne survivent pas au reset.
        this.clearChronoMode();
        // Efface aussi les sauvegardes locales (records, NG+, mutateurs, Rush, défi, épreuves, survie, boss secret, FAILLE, carnet, chronos).
        resetProgress();
        this.progress = {};
        this.ngProgress = {};
        this.mutProgress = {};
        this.riftSave = emptyRift();
        this.riftTier = 1;
        this.arenaSave = emptyArena();
        this.sanctuary = emptySanctuary();
        this.applySanctuaryBonuses();
        this.ghosts = emptyGhosts();
        this.chronos = emptyChronos();
        this.chronoOpen = false;
        this.chronoLayer.classList.add('hidden');
        this.clearMirror();
        this.hunt = emptyHunt();
        this.trials = emptyTrials();
        this.ngPlus = false;
        saveNgPlus(false);
        this.rushBest = emptyRushBest();
        this.survival = emptySurvival();
        saveSurvival(this.survival);
        this.secret = emptySecret();
        saveSecret(this.secret);
        this.daily = emptyDaily();
        this.museum = emptyMuseum();
        saveMuseum(this.museum);
        this.rush.newMedals = [];
        this.enemies.setNgPlus(false);
        if (wasMode) {
          // returnToReady remet l'état Rush / défi / Survie / boss secret à zéro et annonce la sortie du run.
          this.returnToReady();
          return;
        }
        this.rush.active = false;
        this.rush.between = -1;
        this.rush.ending = false;
        this.surv.active = false;
        this.surv.between = -1;
        this.surv.ending = false;
        this.secretFight = false;
        this.rift.active = false;
        this.rift.ending = false;
        this.rift.shown = false;
        this.rift.between = -1;
        this.rift.endTimer = -1;
        this.rift.plan = null;
        this.arenaRun.active = false;
        this.arenaRun.ending = false;
        this.arenaRun.shown = false;
        this.arenaRun.between = -1;
        this.arenaRun.endTimer = -1;
        this.arenaRun.plan = null;
        this.enemies.setRushTier(1);
        this.updateCareer();
        this.renderReady();
      },
    });

    this.readyLayer = document.createElement('div');
    this.readyLayer.className = 'menu-layer';
    container.appendChild(this.readyLayer);
    // Musée : calque séparé au-dessus du menu des niveaux (collection, compteurs, complétion).
    this.museumLayer = document.createElement('div');
    this.museumLayer.className = 'menu-layer museum-layer hidden';
    container.appendChild(this.museumLayer);
    // Chronos : calque des records personnels par niveau (top 3 par catégorie et rejeu des fantômes).
    this.chronoLayer = document.createElement('div');
    this.chronoLayer.className = 'menu-layer chrono-layer hidden';
    container.appendChild(this.chronoLayer);
    this.coopInitDom(container);
    this.hud.trainingExit = (): void => this.returnToReady();
    this.hud.duelToggle = (): void => this.toggleMirrorDuel();
    this.syncChronosFromProgress();
    this.renderReady();

    this.input.onKeyDown = (code, e) => {
      if (code === SHORTCUT_CODES.fps) {
        this.applySettings({ ...this.settings, showFps: !this.settings.showFps });
        e.preventDefault();
      }
      // Mode MIROIR : H masque ou affiche le fantôme pendant le niveau.
      if (code === 'KeyH' && this.state === 'playing' && this.mirrorGhostData) {
        this.toggleMirrorGhost();
        e.preventDefault();
      }
    };

    window.addEventListener('resize', this.onResize);
    window.addEventListener('blur', this.onWindowBlur);
    window.addEventListener('keydown', this.onKey);
    if (typeof ResizeObserver !== 'undefined') {
      this.observer = new ResizeObserver(() => this.resize());
      this.observer.observe(container);
    }

    this.resize();
    this.updateCamera(0);
    this.updateCareer();
    // Point d'entrée de débogage (F3) : inspection d'état sans exposer d'API réseau.
    (window as unknown as { __bfGame?: Game }).__bfGame = this;
    // v1.27 — Capture réelle du canvas WebGL (image complète relue juste après le rendu).
    (window as unknown as { __bfCapture?: () => string }).__bfCapture = () => this.captureFrame();
  }

  // Classement local par palier : les 3 meilleurs runs de chaque palier atteint (du plus haut au plus bas).
  // `mut = true` lit le classement des runs avec mutateurs, séparé des runs normaux.
  private rushTierBoardHtml(mut = false): string {
    const board = mut ? this.rushBest.mutTierBest : this.rushBest.tierBest;
    const keys = tierBoardKeys(board);
    if (keys.length === 0) return '';
    const title = mut ? 'CLASSEMENT MUTATEURS PAR PALIER — MEILLEURS RUNS' : 'CLASSEMENT PAR PALIER — MEILLEURS RUNS';
    return `<div class="rush-tier-board${mut ? ' mut-board' : ''}">
          <span class="rush-board-title">${title}</span>
          ${keys
            .map((k) =>
              (board[k] ?? [])
                .map(
                  (r, i) =>
                    `<div class="rush-board-row${i === 0 ? ' rt-first' : ''}"><span class="rb-rank">${i === 0 ? `PALIER ${k}` : `#${i + 1}`}</span><span class="rb-score">${r.score} PTS</span><span class="rb-detail">${r.bosses} BOSS · ${fmtTime(r.time)}${r.ng ? ' · NG+' : ''}${r.mut && r.mut > 1 ? ` · MUT ×${mulTxt(r.mut)}` : ''}</span></div>`,
                )
                .join(''),
            )
            .join('')}
        </div>`;
  }

  // Menu de sélection : 7 chapitres (le 5e, post-game, se débloque après 40 niveaux ; le 6e après les 10 niveaux
  // du Panthéon ; le 7e, final, après les 10 niveaux de la Machine-Monde), 10 niveaux par chapitre, choix du bras de départ.
  private renderReady(): void {
    // Chapitre 5 verrouillé tant que les 40 niveaux de base ne sont pas terminés ; chapitre 6
    // verrouillé tant que le Panthéon (chapitre 5) n'est pas terminé.
    const baseCleared = this.baseCleared();
    const ch5Done = LEVELS.filter((l) => l.chapter === PANTHEON_CHAPTER && this.progress[String(l.index)]).length;
    const pantheonCleared = ch5Done >= LEVELS_PER_CHAPTER;
    const ch6Done = LEVELS.filter((l) => l.chapter === MACHINE_CHAPTER && this.progress[String(l.index)]).length;
    const machineCleared = ch6Done >= LEVELS_PER_CHAPTER;
    const ch7Done = LEVELS.filter((l) => l.chapter === COPPER_CHAPTER && this.progress[String(l.index)]).length;
    let requested = this.readyChapter;
    if (requested === PANTHEON_CHAPTER && !baseCleared) requested = 0;
    if (requested === MACHINE_CHAPTER && !pantheonCleared) requested = baseCleared ? PANTHEON_CHAPTER : 0;
    if (requested === COPPER_CHAPTER && !machineCleared) requested = pantheonCleared ? MACHINE_CHAPTER : baseCleared ? PANTHEON_CHAPTER : 0;
    const ch = CHAPTERS[requested] ?? CHAPTERS[0]!;
    const levels = LEVELS.filter((l) => l.chapter === ch.id);
    const baseDone = LEVELS.filter((l) => l.chapter < PANTHEON_CHAPTER && this.progress[String(l.index)]).length;
    const moveKeys = movementKeyLabel(this.settings.bindings, this.settings.layout);
    // En Nouveau Jeu +, le menu affiche les records NG+ (les records normaux restent dans les infobulles).
    const ngOn = this.ngActive();
    const progress = ngOn ? this.ngProgress : this.progress;
    const clearedTotal = LEVELS.filter((l) => this.progress[String(l.index)]).length;
    const chapterDone = (id: number): number => LEVELS.filter((l) => l.chapter === id && progress[String(l.index)]).length;
    const secretsFound = this.secretsFound();
    const secretTotal = this.secretLevelCount();
    const allSecrets = this.goldenHunter();
    const ngUnlocked = baseCleared;
    const ngDone = this.ngClearedCount();
    const ngMaster = ngDone >= LEVEL_COUNT;
    const ngTitle = this.ngTitleFor(ngDone);
    const ngHint = `${ngTitle ? `TITRE : ${ngTitle} · ` : ''}RECORDS NG+ ${ngDone}/${LEVEL_COUNT} · ENNEMIS ×${mulTxt(NG_PLUS.hp)} PV · DÉGÂTS ×${mulTxt(NG_PLUS.damage)} · BOSS ×${mulTxt(1 / NG_PLUS.bossRate)} CADENCE · SCORE ×${mulTxt(NG_PLUS.score)} · ANNEAUX DOUBLE COURONNE`;
    const rushBestTxt = this.rushBest.score > 0 ? `${this.rushBest.score} PTS · ${this.rushBest.bosses} BOSS · PALIER ${this.rushBest.tier}` : 'AUCUN RUN';
    const rushMutTxt = this.rushBest.mutScore > 0 ? `${this.rushBest.mutScore} PTS · ${this.rushBest.mutBosses} BOSS · PALIER ${this.rushBest.mutTier}` : 'AUCUN RUN';
    const survBestTxt =
      this.survival.score > 0 ? `${this.survival.score} PTS · ${this.survival.wave} VAGUE${this.survival.wave > 1 ? 'S' : ''} · PALIER ${this.survival.tier}` : 'AUCUN RUN';
    const survMutTxt =
      this.survival.mutScore > 0 ? `${this.survival.mutScore} PTS · ${this.survival.mutWave} VAGUE${this.survival.mutWave > 1 ? 'S' : ''} · PALIER ${this.survival.mutTier}` : 'AUCUN RUN';
    this.refreshDaily();
    const dailyBest = dailyBestFor(this.daily);
    const dailyStreak = dailyStreakFor(this.daily);
    const dailyDone = dailyBest.score > 0;
    // Médailles : Boss Rush et défi du jour sont suivis séparément, avec un total commun affiché.
    const rushMedals = RUSH_MEDALS.filter((m) => this.rushBest.medals.includes(m.id)).length;
    const rushMutMedals = RUSH_MEDALS.filter((m) => this.rushBest.mutMedals.includes(m.id)).length;
    const dailyMedals = DAILY_MEDALS.filter((m) => this.daily.medals.includes(m.id)).length;
    const medalMax = RUSH_MEDALS.length + DAILY_MEDALS.length;
    const huntDone = this.hunt.done.length;
    const huntTitleTxt = huntTitle(this.hunt);
    const armedTier = riftTier(this.riftTier);
    // FAILLE : meilleurs scores par graine et par palier (top 3 par palier).
    const riftBoardsHtml = RIFT_TIERS.map((t) => {
      const rows = riftRanked(this.riftSave, t.tier).slice(0, 3);
      if (rows.length === 0) return '';
      return `<div class="rush-board rift-board rift-board-t${t.tier}">
          <span class="rush-board-title">FAILLE — ${t.label} · MEILLEURS SCORES PAR GRAINE · TOP ${rows.length}</span>
          ${rows
            .map(
              (r, i) =>
                `<div class="rush-board-row"><span class="rb-rank">#${i + 1}</span><span class="rb-score">${r.score} PTS</span><span class="rb-detail">FAILLE #${r.code} · GRAINE ${r.seed} · ${t.label} · ${r.sectors}/3 SECTEURS${r.boss ? ' · BOSS VAINCU' : ''} · ${fmtTime(r.time)}${r.cleared ? ' · SCELLÉE' : ''}${r.runs > 1 ? ` · ${r.runs} RUNS` : ''}</span></div>`,
            )
            .join('')}
        </div>`;
    }).join('');
    const lastRift = this.riftSave.lastCode;
    const lastRiftTier = riftTier(this.riftSave.lastTier);
    // Arène personnalisée : brouillon (graine, boss dans l'ordre, mutateurs), code court et meilleur score par code.
    const arenaDraft = this.arenaSave.draft;
    const arenaSlots = sanitizeArenaSlots(arenaDraft.slots);
    const arenaMuts = sanitizeArenaMutators(arenaDraft.mutators);
    const arenaPreview = arenaSlots.length > 0 ? resolveArena(arenaDraft.seed, arenaSlots, arenaMuts) : null;
    const arenaPreviewCode = arenaPreview?.code ?? '';
    const arenaDraftBest = arenaPreviewCode ? arenaBestFor(this.arenaSave, arenaPreviewCode) : undefined;
    const arenaMul = mutatorMultiplier(arenaMuts, true);
    const arenaMutNames = mutatorShortList(arenaMuts);
    const arenaLast = this.arenaSave.lastCode;
    // TOP 5 séparé : une liste sans mutateurs, une liste avec mutateurs.
    const arenaRowsPure = arenaRankedBy(this.arenaSave, false).slice(0, 5);
    const arenaRowsMut = arenaRankedBy(this.arenaSave, true).slice(0, 5);
    const arenaBossOptions = CHAPTERS.map((chp) => {
      const opts = ARENA_BOSSES.filter((b) => b.chapter === chp.id && !arenaSlots.includes(b.level));
      if (opts.length === 0) return '';
      return `<optgroup label="CHAPITRE ${chp.id + 1} — ${chp.name}">${opts
        .map((b) => `<option value="${b.level}">${b.code} — ${b.name}</option>`)
        .join('')}</optgroup>`;
    }).join('');
    const arenaSlotsHtml =
      arenaSlots.length === 0
        ? '<span class="arena-empty">AUCUN BOSS — AJOUTE-EN UN OU PRENDS UN BOSS ALÉATOIRE.</span>'
        : arenaSlots
            .map((v, i) => {
              const wild = v === ARENA_WILDCARD;
              const lv = wild ? null : LEVELS[v];
              const resolvedName = arenaPreview ? bossForLevel(arenaPreview.bosses[i] ?? 0).name : '';
              const label = wild ? `🎲 ALÉATOIRE → ${resolvedName}` : `${lv?.code ?? ''} ${bossForLevel(v).name}`;
              return `<div class="arena-slot" data-arena-slot="${i}"><span class="arena-slot-idx">${i + 1}</span><span class="arena-slot-name">${label}</span><span class="arena-slot-btns"><button type="button" class="arena-slot-btn" data-arena-up="${i}" ${i === 0 ? 'disabled' : ''} title="Monter" aria-label="Monter le boss ${i + 1}">↑</button><button type="button" class="arena-slot-btn" data-arena-down="${i}" ${i === arenaSlots.length - 1 ? 'disabled' : ''} title="Descendre" aria-label="Descendre le boss ${i + 1}">↓</button><button type="button" class="arena-slot-btn arena-slot-remove" data-arena-remove="${i}" title="Retirer" aria-label="Retirer le boss ${i + 1}">✕</button></span></div>`;
            })
            .join('');
    const arenaPickHtml = `<div class="arm-pick arena-pick">
          <span class="arm-pick-label">ARÈNE PERSONNALISÉE — 1 À 5 BOSS</span>
          <div class="arena-builder">
            <div class="arena-slots" role="list" aria-label="Boss de l’arène dans l’ordre">${arenaSlotsHtml}</div>
            <div class="arena-controls">
              ${
                arenaSlots.length < ARENA_MAX_BOSSES
                  ? `<select class="arena-add-select" data-arena-add aria-label="Ajouter un boss à l’arène"><option value="">＋ AJOUTER UN BOSS…</option><option value="random">🎲 BOSS ALÉATOIRE</option>${arenaBossOptions}</select>`
                  : '<span class="arena-full">5 BOSS MAXIMUM</span>'
              }
              <button type="button" class="arm-chip arena-reroll" data-arena-reroll title="Tirer une nouvelle graine : les boss aléatoires changent, les boss fixes restent.">🎲 NOUVELLE GRAINE</button>
              <div class="arena-muts" role="group" aria-label="Mutateurs de l’arène">
                ${MUTATORS.map((m) => {
                  const on = arenaMuts.includes(m.id);
                  return `<button type="button" class="arm-chip arena-mut-chip${on ? ' active' : ''}" data-arena-mutator="${m.id}" title="${m.desc}" aria-pressed="${on ? 'true' : 'false'}">${m.name} ×${mulTxt(m.rushMult)}</button>`;
                }).join('')}
              </div>
            </div>
          </div>
          <div class="arena-codebar"><span>CODE :</span><b class="arena-code-preview">${arenaPreviewCode ? `#${arenaPreviewCode}` : '—'}</b><span class="arena-best">${arenaPreviewCode ? (arenaDraftBest ? `MEILLEUR SCORE SUR CE CODE : ${arenaDraftBest.score} PTS` : 'CE CODE N’A PAS ENCORE DE SCORE') : 'AUCUN BOSS'}</span></div>
          <button type="button" class="arm-chip arena-chip" data-arena-launch ${arenaSlots.length === 0 ? 'disabled' : ''}>▶ LANCER L’ARÈNE — ${arenaSlots.length} BOSS${arenaMul > 1 ? ` · MUT ×${mulTxt(arenaMul)}` : ''}</button>
          <input class="rift-code-input arena-code-input" data-arena-code type="text" maxlength="24" placeholder="CODE D’ARÈNE" aria-label="Code court d’une arène à rejoindre" autocomplete="off" spellcheck="false">
          <button type="button" class="arm-chip arena-join" data-arena-join>▶ REJOINDRE PAR CODE</button>
          ${arenaLast ? `<button type="button" class="arm-chip arena-last" data-arena-last>REJOUER #${arenaLast}</button>` : ''}
          <span class="arm-pick-hint">1 À 5 BOSS PARMI LES ${LEVEL_COUNT} · ORDRE LIBRE (↑ ↓) · MUTATEURS APPLIQUÉS (SCORE ×${mulTxt(arenaMul)}${arenaMutNames ? ` · ${arenaMutNames}` : ''}) · UNE VIE · SANS NG+ · PV +10 % PAR BOSS SUIVANT · MÊME CODE = MÊME ARÈNE (MÊME TIRAGE DES BOSS ALÉATOIRES) · MEILLEUR SCORE PAR CODE · CODE À PARTAGER EN FIN DE RUN</span>
        </div>`;
    const arenaBoard = (rows: ArenaRecord[], mutated: boolean): string => {
      const title = mutated
        ? 'ARÈNE PERSONNALISÉE — AVEC MUTATEURS · TOP'
        : 'ARÈNE PERSONNALISÉE — SANS MUTATEURS · TOP';
      const empty = mutated
        ? 'AUCUNE ARÈNE AVEC MUTATEURS POUR L’INSTANT.'
        : 'AUCUNE ARÈNE SANS MUTATEURS POUR L’INSTANT.';
      return `<div class="rush-board arena-board" data-arena-board="${mutated ? 'mut' : 'pure'}">
          <span class="rush-board-title">${title} ${rows.length > 0 ? rows.length : 5}</span>
          ${
            rows.length > 0
              ? rows
                  .map(
                    (r, i) =>
                      `<div class="rush-board-row"><span class="rb-rank">#${i + 1}</span><span class="rb-score">${r.score} PTS</span><span class="rb-detail">ARÈNE #${r.code} · ${r.bosses}/${r.total} BOSS${r.cleared ? ' · SCELLÉE' : ''} · ${r.mut > 1 ? `MUT ×${mulTxt(r.mut)} · ` : ''}${fmtTime(r.time)}${r.runs > 1 ? ` · ${r.runs} RUNS` : ''}</span></div>`,
                  )
                  .join('')
              : `<span class="arena-board-empty">${empty}</span>`
          }
        </div>`;
    };
    const arenaBoardsHtml = `<div class="arena-boards">${arenaBoard(arenaRowsPure, false)}${arenaBoard(arenaRowsMut, true)}</div>`;
    // Sanctuaire : éclats gagnés en jouant, 10 améliorations permanentes (plafond 5), réinitialisation qui rend les éclats dépensés.
    const sancSpent = spentTotal(this.sanctuary.levels);
    const sancEff = sanctuaryEffects(this.sanctuary.levels);
    const sancLines = sanctuaryBonusLines(sancEff);
    const sancCardsHtml = UPGRADES.map((u) => {
      const lv = upgradeLevel(this.sanctuary.levels, u.id);
      const cost = upgradeCost(u.id, lv);
      const maxed = cost === null;
      const canBuy = !maxed && this.sanctuary.shards >= cost;
      const pips = Array.from({ length: UPGRADE_CAP }, (_, i) => `<span class="sanc-pip${i < lv ? ' on' : ''}"></span>`).join('');
      return `<div class="sanc-up${maxed ? ' maxed' : ''}${lv > 0 ? ' owned' : ''}" data-sanc-up="${u.id}">
          <div class="sanc-up-head"><span class="sanc-name">${u.name}</span><span class="sanc-lvl">NIV. ${lv}/${UPGRADE_CAP}</span></div>
          <p class="sanc-desc">${u.desc}</p>
          <div class="sanc-meter" aria-hidden="true">${pips}</div>
          <span class="sanc-cur">${upgradeValueText(u.id, lv)}</span>
          <button type="button" class="sanc-buy${canBuy ? '' : ' off'}" data-sanc-buy="${u.id}" ${maxed ? 'disabled' : ''}>${maxed ? 'NIVEAU MAX' : `+ NIV. ${lv + 1} · ${cost} ÉCLATS`}</button>
        </div>`;
    }).join('');
    const sanctuaryHtml = `<div class="arm-pick sanctuary-pick">
          <span class="arm-pick-label">SANCTUAIRE — AMÉLIORATIONS PERMANENTES</span>
          <div class="sanc-head">
            <span class="sanc-shards">ÉCLATS : <b>${this.sanctuary.shards}</b></span>
            <span class="sanc-total">TOTAL GAGNÉ : ${this.sanctuary.earned} · DÉPENSÉ : ${sancSpent}</span>
            <button type="button" class="arm-chip sanc-reset" data-sanc-reset ${sancSpent <= 0 ? 'disabled' : ''}>↺ RÉINITIALISER — RENDRE ${sancSpent} ÉCLAT${sancSpent > 1 ? 'S' : ''}</button>
          </div>
          <div class="sanc-active">${sancLines.length > 0 ? `<b>BONUS ACTIFS :</b> ${sancLines.join(' · ')}` : 'AUCUN BONUS ACTIF — ACHÈTE UNE AMÉLIORATION AVEC TES ÉCLATS.'}</div>
          <div class="sanc-grid">${sancCardsHtml}</div>
          <span class="arm-pick-hint">ÉCLATS GAGNÉS EN FIN DE RUN SELON LE MODE ET LE RANG (C · B · A · S · P), JAMAIS PAYANTS · ACHAT, PLAFOND NIV. ${UPGRADE_CAP} PAR AMÉLIORATION · RÉINITIALISER REND TOUS LES ÉCLATS DÉPENSÉS · BONUS ACTIFS AFFICHÉS EN PAUSE · SAUVEGARDE LOCALE SÉPARÉE</span>
        </div>`;
    const mstat = this.museumCounts();
    const secretUnlocked = mstat.complete;
    const forcedArmed = this.mutators.includes('forced');
    const dailyHint = `DÉFI N°${this.dailyPlan.number} · ${this.dailyPlan.mod.name} · ${DAILY_BOSS_COUNT} BOSS · MEILLEUR DU JOUR : ${dailyDone ? `${dailyBest.score} PTS` : 'AUCUN'} · SÉRIE : ${dailyStreak} JOUR${dailyStreak > 1 ? 'S' : ''} · MÉDAILLES DÉFI ${dailyMedals}/${DAILY_MEDALS.length} · MUTATEURS SANS EFFET`;
    // Mutateurs : multiplicateur de score combiné (niveau et Rush), sélection mémorisée.
    const mutMul = mutatorMultiplier(this.mutators, false);
    const mutMulRush = mutatorMultiplier(this.mutators, true);
    const mutMulSurv = mutatorMultiplier(this.mutators, false, true);
    const mutNames = mutatorShortList(this.mutators);
    // Épreuves : 3 défis à part, réussite et écran de fin dédiés.
    const trialsDone = trialsDoneCount(this.trials);
    const trialLevel = levels[0]?.index ?? 0;
    const trialPickInfo = this.trialPick ? trialDef(this.trialPick) : null;
    this.readyLayer.innerHTML = `
      <div class="menu ready-menu${allSecrets ? ' gold' : ''}${ngOn ? ' ngplus' : ''}">
        <p class="end-kicker">SECTION 01 — ${LEVEL_COUNT} NIVEAUX · ${CHAPTERS.length} CHAPITRES · ${LEVEL_COUNT} BOSS · ${ENEMY_ROSTER.length} ESPÈCES · ${Object.keys(ROOM_LAYOUT_NAMES).length} DISPOSITIONS · ${clearedTotal}/${LEVEL_COUNT} TERMINÉS${ngUnlocked ? ` · NG+ ${ngDone}/${LEVEL_COUNT}` : ''} · ${secretsFound}/${secretTotal} SECRETS</p>
        <h2>BLOOD IS FUEL</h2>
        ${allSecrets ? `<div class="gold-badge"><span>★</span> CHASSEUR D’OR — ${secretsFound}/${secretTotal} CRÂNES D’OR TROUVÉS <span>★</span></div>` : ''}
        ${ngOn ? `<div class="ng-badge${ngMaster ? ' master' : ''}">◆ NOUVEAU JEU + — ${ngTitle || 'TITRE À CONQUÉRIR'} · RECORDS NG+ ${ngDone}/${LEVEL_COUNT} · SCORE ×${mulTxt(NG_PLUS.score)} · ANNEAUX DOUBLE COURONNE</div>` : ''}
        ${ngUnlocked && ngTitle && !ngOn ? `<div class="ng-badge"><span>◆</span> TITRE NOUVEAU JEU + : ${ngTitle}</div>` : ''}
        <div class="hunt-badge${huntTitleTxt ? ' titled' : ''}"><span>✦</span> CARNET DE CHASSE ${huntDone}/${HUNT_OBJECTIVES.length}${huntTitleTxt ? ` · TITRE ÉQUIPÉ : ${huntTitleTxt}` : ' · OBJECTIFS ET TITRES À VOIR DANS LE MUSÉE'}</div>
        ${baseCleared && ch5Done < LEVELS_PER_CHAPTER ? `<div class="ch5-badge"><span>◆</span> CHAPITRE 5 DÉBLOQUÉ — LE PANTHÉON · ${ch5Done}/${LEVELS_PER_CHAPTER} NIVEAUX POST-GAME</div>` : ''}
        ${pantheonCleared && ch6Done < LEVELS_PER_CHAPTER ? `<div class="ch5-badge ch6-badge"><span>◆</span> CHAPITRE 6 DÉBLOQUÉ — LA MACHINE-MONDE · ${ch6Done}/${LEVELS_PER_CHAPTER} NIVEAUX FINAUX</div>` : ''}
        ${machineCleared && ch7Done < LEVELS_PER_CHAPTER ? `<div class="ch5-badge ch6-badge ch7-badge"><span>◆</span> CHAPITRE 7 DÉBLOQUÉ — LA PORTE DE CUIVRE · ${ch7Done}/${LEVELS_PER_CHAPTER} NIVEAUX FINAUX</div>` : ''}
        <p class="menu-sub">CHOISIS UN NIVEAU — ÉNIGME, BOSS GARDIEN, PUIS PORTAIL</p>
        ${this.coopReadyHtml()}
        <p class="mirror-hint">◆ MIROIR — CHAQUE NIVEAU GARDE LE FANTÔME DE TON MEILLEUR TEMPS (POSITIONS ET ACTIONS) PAR CATÉGORIE (NORMAL, NG+, MUTATEURS) : IL SE REJOUE EN TRANSLUCIDE AVEC TON AVANCE OU TON RETARD EN SECONDES, SE MET À JOUR QUAND TU BATS TON TEMPS · BOUTON DANS LE HUD OU TOUCHE H POUR LE MASQUER · DUEL DANS LA PAUSE : LE FANTÔME DEVIENT UN RIVAL VISIBLE AVEC BARRE ±3 S ET ÉCARTS AUX PORTES · CHRONOS : TOP 3 DES TEMPS PAR NIVEAU ET REJEU DU FANTÔME D’UN RECORD.</p>
        <div class="menu-tabs ready-chapters">
          ${CHAPTERS.map((c) => {
            if (c.id === PANTHEON_CHAPTER && !baseCleared) {
              return `<button class="menu-tab ch5 locked" disabled aria-disabled="true" title="Termine les 40 niveaux pour débloquer Le Panthéon.">CHAPITRE ${c.id + 1} — ${c.name} <span class="tab-count">🔒</span></button>`;
            }
            if (c.id === MACHINE_CHAPTER && !pantheonCleared) {
              return `<button class="menu-tab ch5 ch6 locked" disabled aria-disabled="true" title="Termine les 10 niveaux du Panthéon pour débloquer La Machine-Monde.">CHAPITRE ${c.id + 1} — ${c.name} <span class="tab-count">🔒</span></button>`;
            }
            if (c.id === COPPER_CHAPTER && !machineCleared) {
              return `<button class="menu-tab ch5 ch6 ch7 locked" disabled aria-disabled="true" title="Termine les 10 niveaux de la Machine-Monde pour débloquer La Porte de Cuivre.">CHAPITRE ${c.id + 1} — ${c.name} <span class="tab-count">🔒</span></button>`;
            }
            return `<button class="menu-tab${c.id === PANTHEON_CHAPTER ? ' ch5' : ''}${c.id === MACHINE_CHAPTER ? ' ch5 ch6' : ''}${c.id === COPPER_CHAPTER ? ' ch5 ch6 ch7' : ''}${c.id === ch.id ? ' active' : ''}" data-ready-chapter="${c.id}">CHAPITRE ${c.id + 1} — ${c.name} <span class="tab-count">${chapterDone(c.id)}/${LEVELS_PER_CHAPTER}</span></button>`;
          }).join('')}
        </div>
        ${!baseCleared ? `<p class="ch5-lock">CHAPITRE 5 — LE PANTHÉON : débloqué après les 40 niveaux (${baseDone}/${BASE_LEVEL_COUNT} terminés).</p>` : ''}
        ${baseCleared && !pantheonCleared ? `<p class="ch5-lock ch6-lock">CHAPITRE 6 — LA MACHINE-MONDE : débloqué après les 10 niveaux du Panthéon (${ch5Done}/${LEVELS_PER_CHAPTER} terminés).</p>` : ''}
        ${pantheonCleared && !machineCleared ? `<p class="ch5-lock ch6-lock ch7-lock">CHAPITRE 7 — LA PORTE DE CUIVRE : débloqué après les 10 niveaux de la Machine-Monde (${ch6Done}/${LEVELS_PER_CHAPTER} terminés).</p>` : ''}
        <div class="level-grid">
          ${levels
            .map((l) => {
              const rec = progress[String(l.index)];
              const normalRec = this.progress[String(l.index)];
              const ngRec = this.ngProgress[String(l.index)];
              const mutRec = this.mutProgress[String(l.index)];
              const recTxt = (r: typeof rec, name: string): string =>
                r
                  ? `${name} : ${r.grade} · ${fmtTime(r.time)} · ${r.clears} partie${r.clears > 1 ? 's' : ''}${r.secret ? ' · crâne d’or trouvé' : ''}`
                  : `${name} : jamais terminé`;
              const layoutName = roomLayoutLabel(l.index);
              const ghostTxt = this.ghostSummary(l.index);
              const ghostAvail = ghostTxt.startsWith('fantôme');
              const titleAttr = ` title="${recTxt(normalRec, 'Normal')} · ${recTxt(mutRec, 'Mutateurs')} · ${recTxt(ngRec, 'NG+')}${layoutName ? ` · Salle : ${layoutName}` : ''} · ${ghostTxt}"`;
              return `<button class="btn level-btn${l.boss ? ' level-boss' : ''}${rec ? ' cleared' : ''}${ngOn && rec ? ' ng-rec' : ''}" data-act="start" data-level="${l.index}"${titleAttr}><span class="lv-code">${l.code}</span><span class="lv-name">${l.name}</span>${ngOn ? '<span class="lv-ng">NG+</span>' : ''}${rec?.secret ? '<span class="lv-star" title="Crâne d’or trouvé">★</span>' : ''}${ghostAvail ? '<span class="lv-ghost" title="Fantôme MIROIR disponible">◈</span>' : ''}${mutRec ? `<span class="lv-mut" title="${recTxt(mutRec, 'Mutateurs')}">M ${mutRec.grade}</span>` : ''}${rec ? `<span class="lv-rec lv-rec-${rec.grade}">${rec.grade}</span>` : ''}${l.boss ? '<span class="lv-tag">BOSS</span>' : ''}</button>`;
            })
            .join('')}
        </div>
        ${
          ngUnlocked
            ? `<div class="arm-pick ng-pick">
          <span class="arm-pick-label">NOUVEAU JEU +</span>
          <button class="arm-chip ng-chip${ngOn ? ' active' : ''}" data-ready-ng>${ngOn ? '★ ACTIVÉ' : 'DÉSACTIVÉ'}</button>
          <span class="arm-pick-hint">${ngHint}</span>
        </div>
        <div class="arm-pick rush-pick">
          <span class="arm-pick-label">APRÈS LA FIN</span>
          <button class="arm-chip rush-chip" data-ready-rush>◆ BOSS RUSH — LANCER</button>
          <span class="arm-pick-hint">RECORD : ${rushBestTxt} · RECORD MUTATEURS (SÉPARÉ) : ${rushMutTxt} · MÉDAILLES RUSH ${rushMedals}/${RUSH_MEDALS.length} · MÉDAILLES RUSH MUTATEURS ${rushMutMedals}/${RUSH_MEDALS.length} (SÉPARÉES) · ${forcedArmed ? 'ARME IMPOSÉE : TIRÉE AU SORT AU DÉPART' : 'CHANGE D’ARME LIBRE (1-6 · 0 · MOLETTE · V)'}${ngOn ? ' · NG+ APPLIQUÉ' : ''}${mutMulRush > 1 ? ` · MUTATEURS ×${mulTxt(mutMulRush)} · CLASSEMENT MUTATEURS SÉPARÉ` : ''}</span>
        </div>
        ${
          this.rushBest.runs.length > 0
            ? `<div class="rush-board">
          <span class="rush-board-title">CLASSEMENT LOCAL — TOP ${this.rushBest.runs.length}</span>
          ${this.rushBest.runs
            .map(
              (r, i) =>
                `<div class="rush-board-row"><span class="rb-rank">#${i + 1}</span><span class="rb-score">${r.score} PTS</span><span class="rb-detail">${r.bosses} BOSS · PALIER ${r.tier} · ${fmtTime(r.time)}${r.ng ? ' · NG+' : ''}${r.mut && r.mut > 1 ? ` · MUT ×${mulTxt(r.mut)}` : ''}</span></div>`,
            )
            .join('')}
        </div>`
            : ''
        }
        ${this.rushTierBoardHtml()}
        ${
          this.rushBest.mutRuns.length > 0
            ? `<div class="rush-board mut-board">
          <span class="rush-board-title">CLASSEMENT MUTATEURS — TOP ${this.rushBest.mutRuns.length} (SÉPARÉ DES RUNS NORMAUX)</span>
          ${this.rushBest.mutRuns
            .map(
              (r, i) =>
                `<div class="rush-board-row"><span class="rb-rank">#${i + 1}</span><span class="rb-score">${r.score} PTS</span><span class="rb-detail">${r.bosses} BOSS · PALIER ${r.tier} · ${fmtTime(r.time)}${r.ng ? ' · NG+' : ''}${r.mut && r.mut > 1 ? ` · MUT ×${mulTxt(r.mut)}` : ''}</span></div>`,
            )
            .join('')}
        </div>${this.rushTierBoardHtml(true)}`
            : ''
        }`
            : ''
        }
        <div class="medal-groups" aria-label="Médailles gagnées">
          <div class="medal-group">
            <span class="medal-group-label">MÉDAILLES BOSS RUSH · ${rushMedals}/${RUSH_MEDALS.length}</span>
            <div class="rush-medals">
              ${RUSH_MEDALS.map((m) => {
                const on = this.rushBest.medals.includes(m.id);
                return `<span class="rush-medal ${m.id} ${on ? 'earned' : 'locked'}" title="${on ? 'Médaille du Boss Rush gagnée' : `Atteins le palier ${m.tier} dans le Boss Rush`}">${m.name}${on ? '' : ` · PALIER ${m.tier}`}</span>`;
              }).join('')}
            </div>
          </div>
          <div class="medal-group mut-medal-group">
            <span class="medal-group-label">MÉDAILLES BOSS RUSH — MUTATEURS · ${rushMutMedals}/${RUSH_MEDALS.length} (SÉPARÉES)</span>
            <div class="rush-medals">
              ${RUSH_MEDALS.map((m) => {
                const on = this.rushBest.mutMedals.includes(m.id);
                return `<span class="rush-medal ${m.id} ${on ? 'earned' : 'locked'}" title="${on ? 'Médaille du Boss Rush gagnée avec mutateurs' : `Atteins le palier ${m.tier} dans le Boss Rush avec mutateurs`}">${m.name}${on ? '' : ` · PALIER ${m.tier}`}</span>`;
              }).join('')}
            </div>
          </div>
          <div class="medal-group">
            <span class="medal-group-label">MÉDAILLES DÉFI DU JOUR · ${dailyMedals}/${DAILY_MEDALS.length}</span>
            <div class="rush-medals">
              ${DAILY_MEDALS.map((m) => {
                const on = this.daily.medals.includes(m.id);
                return `<span class="rush-medal ${m.id} ${on ? 'earned' : 'locked'}" title="${on ? 'Médaille du défi du jour gagnée' : `Atteins le palier ${m.tier} dans le défi du jour`}">${m.name}${on ? '' : ` · PALIER ${m.tier}`}</span>`;
              }).join('')}
            </div>
          </div>
          <p class="medal-total">MÉDAILLES — TOTAL COMMUN : <b>${rushMedals + dailyMedals}/${medalMax}</b> (BOSS RUSH ${rushMedals}/${RUSH_MEDALS.length} + DÉFI DU JOUR ${dailyMedals}/${DAILY_MEDALS.length}) · MUTATEURS ${rushMutMedals}/${RUSH_MEDALS.length} (SÉPARÉES, HORS TOTAL COMMUN)</p>
        </div>
        <div class="arm-pick daily-pick">
          <span class="arm-pick-label">DÉFI DU JOUR</span>
          <button class="arm-chip daily-chip" data-ready-daily>◆ ${dailyDone ? 'REFAIRE LE DÉFI' : 'DÉFI DU JOUR — JOUER'}</button>
          <span class="arm-pick-hint">${dailyHint}</span>
        </div>
        <div class="arm-pick survival-pick">
          <span class="arm-pick-label">SURVIE À VAGUES</span>
          <button class="arm-chip survival-chip" data-ready-survival>◆ SURVIE — LANCER</button>
          <span class="arm-pick-hint">VAGUES SANS FIN DANS L’ARÈNE DU PRÉLUDE · PALIER TOUTES LES 3 VAGUES · MEILLEUR SCORE : ${survBestTxt} · RECORD MUTATEURS (SÉPARÉ) : ${survMutTxt}${mutMulSurv > 1 ? ` · MUTATEURS ×${mulTxt(mutMulSurv)} · CLASSEMENT MUTATEURS SÉPARÉ` : ''}${forcedArmed ? ' · ARME IMPOSÉE TIRÉE AU SORT' : ''}${ngOn ? ' · NG+ APPLIQUÉ' : ''} · BOSS ENRAGÉS ET UNE SEULE VIE SANS EFFET EN SURVIE</span>
        </div>
        ${
          this.survival.runs.length > 0
            ? `<div class="rush-board">
          <span class="rush-board-title">CLASSEMENT SURVIE — TOP ${this.survival.runs.length}</span>
          ${this.survival.runs
            .map(
              (r, i) =>
                `<div class="rush-board-row"><span class="rb-rank">#${i + 1}</span><span class="rb-score">${r.score} PTS</span><span class="rb-detail">${r.wave} VAGUE${r.wave > 1 ? 'S' : ''} · PALIER ${r.tier} · ${r.kills} KILLS · ${fmtTime(r.time)}${r.ng ? ' · NG+' : ''}</span></div>`,
            )
            .join('')}
        </div>`
            : ''
        }
        ${
          this.survival.mutRuns.length > 0
            ? `<div class="rush-board mut-board">
          <span class="rush-board-title">CLASSEMENT SURVIE MUTATEURS — TOP ${this.survival.mutRuns.length} (SÉPARÉ DES RUNS NORMAUX)</span>
          ${this.survival.mutRuns
            .map(
              (r, i) =>
                `<div class="rush-board-row"><span class="rb-rank">#${i + 1}</span><span class="rb-score">${r.score} PTS</span><span class="rb-detail">${r.wave} VAGUE${r.wave > 1 ? 'S' : ''} · PALIER ${r.tier} · ${r.kills} KILLS · ${fmtTime(r.time)}${r.ng ? ' · NG+' : ''}${r.mut && r.mut > 1 ? ` · MUT ×${mulTxt(r.mut)}` : ''}</span></div>`,
            )
            .join('')}
        </div>`
            : ''
        }
        <div class="arm-pick rift-pick">
          <span class="arm-pick-label">FAILLE — MODE À GRAINE</span>
          <div class="rift-tiers" role="group" aria-label="Palier de difficulté de la FAILLE">
            ${RIFT_TIERS.map(
              (t) =>
                `<button class="arm-chip rift-tier-chip${t.tier === armedTier.tier ? ' active' : ''}" data-rift-tier="${t.tier}" title="${riftTierHint(t.tier)}" aria-pressed="${t.tier === armedTier.tier ? 'true' : 'false'}">${t.label}</button>`,
            ).join('')}
          </div>
          <button class="arm-chip rift-chip" data-ready-rift>◆ NOUVELLE FAILLE — ${armedTier.label}</button>
          <input class="rift-code-input" data-rift-code type="text" maxlength="8" placeholder="CODE COURT" aria-label="Code court d’une faille à rejoindre" autocomplete="off" spellcheck="false">
          <button class="arm-chip rift-join" data-rift-join>▶ REJOINDRE — ${armedTier.label}</button>
          ${lastRift ? `<button class="arm-chip rift-last" data-ready-rift-last>REJOUER #${lastRift} · ${lastRiftTier.label}</button>` : ''}
          <span class="arm-pick-hint">${armedTier.label} SÉLECTIONNÉ : ${riftTierHint(armedTier.tier)} · SEUILS DE SCORE : B ≥ ${armedTier.thresholds.b} · A ≥ ${armedTier.thresholds.a} · S ≥ ${armedTier.thresholds.s} · P ≥ ${armedTier.thresholds.p} PTS · 3 SECTEURS GÉNÉRÉS PAR GRAINE · ENNEMIS DE TOUS LES CHAPITRES · BOSS TIRÉ PAR LA GRAINE · UNE VIE · SANS MUTATEURS NI NG+ · CODE COURT À PARTAGER EN FIN DE RUN · MEILLEUR SCORE PAR GRAINE ET PAR PALIER · PALIER CHOISI AVANT LE RUN${lastRift ? ` · DERNIÈRE FAILLE : #${lastRift} · ${lastRiftTier.label}` : ''}</span>
        </div>
        ${riftBoardsHtml}
        ${arenaPickHtml}
        ${arenaBoardsHtml}
        ${sanctuaryHtml}
        <div class="arm-pick secret-pick">
          <span class="arm-pick-label">BOSS SECRET</span>
          ${
            secretUnlocked
              ? `<button class="arm-chip secret-chip" data-ready-secret>◆ ${this.secret.won ? 'REAFFRONTER' : 'AFFRONTER'} L’ÉCHO DU TRÔNE</button>`
              : '<button class="arm-chip secret-chip locked" disabled aria-disabled="true">🔒 BOSS SECRET — VERROUILLÉ</button>'
          }
          <span class="arm-pick-hint">${
            secretUnlocked
              ? `DÉBLOQUÉ — MUSÉE 100 % · ARÈNE : NEF DU PANTHÉON · ${this.secret.won ? `VAINCU · MEILLEUR TEMPS ${fmtTime(this.secret.bestTime)} · ${this.secret.wins} VICTOIRE${this.secret.wins > 1 ? 'S' : ''}` : 'AUCUNE VICTOIRE'} · MUTATEURS ET NG+ SANS EFFET`
              : `DÉBLOQUÉ SEULEMENT QUAND LE MUSÉE EST COMPLET À 100 % (ACTUEL : ${mstat.pct} %) · BOSS INCONNU`
          }</span>
        </div>
        <div class="arm-pick museum-pick">
          <span class="arm-pick-label">MUSÉE, CARNET DE CHASSE &amp; ENTRAÎNEMENT</span>
          <button class="arm-chip museum-chip" data-ready-museum>◆ MUSÉE — ${mstat.pct} % COMPLET</button>
          <button class="arm-chip chrono-chip" data-ready-chrono>◈ CHRONOS — TOP 3 DES TEMPS</button>
          <button class="arm-chip hunt-chip" data-ready-hunt>✦ CARNET DE CHASSE — ${huntDone}/${HUNT_OBJECTIVES.length}</button>
          <button class="arm-chip training-chip" data-ready-training>◎ SALLE D’ENTRAÎNEMENT</button>
          <span class="arm-pick-hint">CARNET DE CHASSE ${huntDone}/${HUNT_OBJECTIVES.length} OBJECTIFS${huntTitleTxt ? ` · TITRE ÉQUIPÉ : ${huntTitleTxt}` : ' · TITRES À CHOISIR DANS LE MUSÉE'} · BOSS VAINCUS ${mstat.defeated}/${LEVEL_COUNT} · CRÂNES ${secretsFound}/${secretTotal} · MÉDAILLES ${mstat.medals}/${mstat.medalMax} · CIBLES MOBILES SANS SCORE · MUTATEURS IGNORÉS</span>
        </div>
        <div class="arm-pick ready-arms">
          <span class="arm-pick-label">BRAS DE DÉPART</span>
          ${['FEEDBACKER', 'KNUCKLEBLASTER', 'WHIPLASH']
            .map(
              (n, i) =>
                `<button class="arm-chip${i === this.weapons.arm ? ' active' : ''}" data-ready-arm="${i}">${i + 1} · ${n}</button>`,
            )
            .join('')}
          <span class="arm-pick-hint">EN JEU : 7 / 8 / 9 OU BOUTON « CHANGER »</span>
        </div>
        <div class="arm-pick mut-pick">
          <span class="arm-pick-label">MUTATEURS DE DIFFICULTÉ</span>
          ${MUTATORS.map((m) => {
            const on = this.mutators.includes(m.id);
            return `<button class="arm-chip mut-chip${on ? ' active' : ''}" data-ready-mutator="${m.id}" title="${m.desc}">${m.name} ×${mulTxt(m.mult)}</button>`;
          }).join('')}
          ${this.mutators.length > 0 ? '<button class="arm-chip mut-clear" data-ready-mutator-clear>EFFACER</button>' : ''}
          <span class="arm-pick-hint" data-mut-total>MULTIPLICATEUR DE SCORE : <b>×${mulTxt(mutMul)}</b>${mutMulRush !== mutMul ? ` · RUSH ×${mulTxt(mutMulRush)}` : ''}${mutMulSurv !== mutMul ? ` · SURVIE ×${mulTxt(mutMulSurv)}` : ''} · ${mutNames || 'AUCUN MUTATEUR'} · COMBINABLES · MÉMORISÉS${forcedArmed ? ' · ARME IMPOSÉE : TIRAGE AU SORT (6 FAMILLES) AU DÉPART, ANNONCÉ À L’ÉCRAN' : ''}${this.mutators.includes('onelife') ? ' · UNE SEULE VIE SANS EFFET EN RUSH ET EN SURVIE' : ''}${this.mutators.includes('enraged') ? ' · BOSS ENRAGÉS SANS EFFET EN SURVIE' : ''}</span>
        </div>
        <div class="arm-pick trial-pick">
          <span class="arm-pick-label">ÉPREUVE — 3 DÉFIS À PART</span>
          ${TRIALS.map((t) => {
            const done = this.trials.done[t.id];
            return `<button class="arm-chip trial-chip${this.trialPick === t.id ? ' active' : ''}${done ? ' done' : ''}" data-ready-trial="${t.id}" title="${t.desc}">${t.icon} ${t.name}${done ? ' ✓' : ''}</button>`;
          }).join('')}
          <button class="arm-chip trial-go${trialPickInfo ? '' : ' off'}" data-ready-trial-go${trialPickInfo ? '' : ' disabled'}>▶ LANCER${trialPickInfo ? ` ${trialPickInfo.short} SUR ${LEVELS[trialLevel]?.code ?? '1-01'}` : ''}</button>
          <span class="arm-pick-hint">${
            trialPickInfo
              ? `${trialPickInfo.desc}${trialPickInfo.id === 'speed' ? ` Temps cible ${fmtTime(trialTargetTime(trialLevel))}.` : ''} Clique un niveau pour lancer l’épreuve, ou ▶ pour ${LEVELS[trialLevel]?.code ?? '1-01'}.`
              : 'Choisis une épreuve puis un niveau (ou ▶) : sans être touché, contre la montre, corps à corps uniquement. Chaque épreuve a sa réussite et son écran de fin, sans toucher aux records de niveau.'
          } MUTATEURS IGNORÉS PENDANT L’ÉPREUVE (SCORE ×1). RÉUSSITES ${trialsDone}/${TRIALS.length}.</span>
        </div>
        <div class="bestiaire">
          <div class="best-row">
            <span class="best-label">ENNEMIS</span>
            <div class="best-grid">
              ${NORMAL_SPRITE_TYPES.map(
                (t) =>
                  `<figure class="best-card"><img src="${getEnemySpriteDataURL(t)}" alt="${ENEMY_CFG[t].name}" width="64" height="96"><figcaption>${ENEMY_CFG[t].name}</figcaption></figure>`,
              ).join('')}
            </div>
          </div>
          <div class="best-row">
            <span class="best-label">BOSS</span>
            <div class="best-grid boss">
              ${BOSS_SPRITE_TYPES.filter((k) => k !== 'secret' || secretUnlocked).map((k) => {
                const d = BOSS_DEFS[k];
                return `<figure class="best-card boss"><img src="${getEnemySpriteDataURL(k)}" alt="${d.name}" width="64" height="96"><figcaption>${d.name}</figcaption></figure>`;
              }).join('')}
            </div>
          </div>
        </div>
        <p class="menu-note" style="max-width:640px;line-height:1.9">
          Chaque niveau a son énigme : tire sur les interrupteurs pour ouvrir la porte scellée — un boss garde le portail. Tue-le pour allumer le portail, puis entre dedans.<br>
          Le sang est le carburant : touche les ennemis pour survivre. Pas de pack de vie.<br>
          Chaque zone procédurale cache un <b style="color:#ffd24a">crâne d’or</b> (★) : +1000 points et un record. Il est sur une plateforme, sur une nacelle en hauteur, dans une cage scellée par trois <b style="color:#ffd24a">sceaux dorés</b> à abattre, ou dans une <b style="color:#ffd24a">caisse dorée</b> à briser. Les ${secretTotal} crânes réunis donnent le titre <b style="color:#ffd24a">CHASSEUR D’OR</b>. Les ennemis <b style="color:#d9a8ff">élites</b> violets valent ×2 points. La <b style="color:#ff6a5a">frénésie de sang</b> double style et points pendant 12 s.<br>
          Les salles procédurales varient : <b style="color:#d8d2c8">piliers</b>, <b style="color:#d8d2c8">couloir central</b> ou <b style="color:#d8d2c8">galeries surélevées</b>. En phase 2, chaque boss lance son <b style="color:#ff9a70">motif spécial</b>.<br>
          Les 40 niveaux terminés débloquent le <b style="color:#ffb060">BOSS RUSH</b> (enchaînement sans fin de boss : paliers de difficulté, score enregistré, <b style="color:#ffb060">médailles</b> aux paliers 2 à 10, <b style="color:#ffb060">classement local</b> : top 5 global et top 3 par palier), le <b style="color:#ff9a70">NOUVEAU JEU +</b> (ennemis et boss renforcés, anneaux en <b style="color:#ff9a70">double couronne</b>, score ×1,25, titres de l’Abîme + et records NG+ séparés) et le <b style="color:#ffe08a">CHAPITRE 5 — LE PANTHÉON</b> : dix niveaux post-game dans une cathédrale d’ivoire et d’or, leurs dix boss (jusqu’à Gabriel, l’Ange au sommet), dix crânes d’or et son propre écran de fin. Le <b style="color:#5af0e0">CHAPITRE 6 — LA MACHINE-MONDE</b> s’ouvre ensuite après les 10 niveaux du Panthéon : dix niveaux de plus, dix boss (dont L’Horloger et le Cœur de la Machine-Monde), cinq crânes d’or seulement (dont le nouvel <b style="color:#ffd24a">engrenage doré</b>) et son ambiance CŒUR DE CUIVRE. Le <b style="color:#ffb060">CHAPITRE 7 — LA PORTE DE CUIVRE</b>, dernier chapitre, s’ouvre après les 10 niveaux de la Machine-Monde : dix niveaux de cuivre et de passages, dix boss de 400 à 700 PV (dont deux nouveaux archétypes, le métamorphe et l’invocateur), cinq crânes d’or dont la <b style="color:#ffd24a">herse de cuivre</b>, la troisième sentinelle de zone et des dangers de courant.<br>
          Le <b style="color:#ffb060">DÉFI DU JOUR</b> est ouvert à tous : cinq boss imposés et un modificateur qui changent chaque jour, avec meilleur score du jour, série de jours consécutifs et ses propres <b style="color:#ffb060">médailles</b> (bronze, argent, or : un boss vaincu = un palier). Les médailles du <b style="color:#ffb060">Boss Rush</b> et celles du <b style="color:#ffb060">défi du jour</b> sont suivies séparément ; le menu affiche leur <b style="color:#ffb060">total commun</b>. L’arme et le bras se changent à tout moment (1-6, 0, molette, V pour la roue, B et 7-9 pour les bras, X), <b style="color:#ffb060">Boss Rush et défi du jour compris</b>.<br>
          Les <b style="color:#ffd870">mutateurs de difficulté</b> (pas de soin, ennemis rapides, boss enragés, arme imposée, une seule vie) se combinent avant un niveau, le Boss Rush ou la Survie : leur <b style="color:#ffd870">multiplicateur de score</b> s’affiche et se mémorise. « Arme imposée » tire au sort une famille d’arme au départ (revolver, shotgun, nailgun, railcannon, lance-roquettes, LANCE-CUIVRE ou ARC), annoncée à l’écran, puis la verrouille. Les runs avec mutateurs ont leur <b style="color:#ffd870">propre classement</b>, séparé des runs normaux (Boss Rush et Survie), et leurs <b style="color:#ffd870">notes S, meilleurs temps de niveau et médailles du Boss Rush</b> sont aussi enregistrés à part, sans compter dans la complétion du musée. Les <b style="color:#7ae8ff">épreuves</b> (sans être touché, contre la montre, corps à corps uniquement) sont trois défis à part, avec réussite et écran de fin dédiés. Chaque niveau enregistre son <b style="color:#ffd870">meilleur temps</b>, affiché à la fin du niveau et dans le musée.<br>
          La <b style="color:#b8ff6a">SURVIE À VAGUES</b> est un mode sans fin dans l’arène du Prélude : des vagues d’ennemis de plus en plus nombreuses et résistantes, un palier toutes les 3 vagues, des élites, un bonus par vague nettoyée, un score et un meilleur score enregistrés, un classement local et un écran de fin à la mort. Le <b style="color:#d8a8ff">BOSS SECRET — L’ÉCHO DU TRÔNE</b> se débloque seulement quand le musée est complet à 100 % : il s’affronte dans la nef dorée du Panthéon (mutateurs et NG+ sans effet) et a son propre écran de fin, ses victoires et son meilleur temps.<br>
          Nouveau : le <b style="color:#7ae8ff">CANON À ARCS</b> (touche <b style="color:#7ae8ff">0</b>, ou molette) — <b style="color:#7ae8ff">TESLA</b> enchaîne les éclairs sur les ennemis proches, <b style="color:#c8a0ff">ORAGE</b> frappe de loin et se ramifie. Le <b style="color:#ffb060">CROISÉ</b> avance derrière un bouclier frontal : les tirs de face sont bloqués (5 tirs le brisent), frappe-le de flanc, au corps à corps, à la railcannon ou à l’explosif. Le <b style="color:#7ae8ff">MUSÉE</b> réunit boss rencontrés et vaincus, crânes par chapitre, médailles, records et temps, avec un écran de complétion. La <b style="color:#7ae8ff">SALLE D’ENTRAÎNEMENT</b> propose des cibles mobiles et toutes les armes sans score ni risque.<br>
          La <b style="color:#5ef0c8">FAILLE</b> génère trois secteurs et un boss à partir d’une graine : ennemis de tous les chapitres, boss tiré par la graine, une seule vie, sans mutateurs ni NG+. Trois paliers (<b style="color:#5ef0c8">PALIER I, II, III</b>) se choisissent avant le run : hostiles plus nombreux et plus résistants, boss renforcé, bonus et seuils de score distincts, relevés aux paliers II et III. La graine et un code court à partager (ex. K7M2QX) s’affichent en fin de run, avec le meilleur score par graine et par palier.<br>
          L’<b style="color:#ff8ac0">ARÈNE PERSONNALISÉE</b> laisse composer un enchaînement de 1 à 5 boss parmi les ${LEVEL_COUNT}, dans l’ordre choisi (↑ ↓), avec des emplacements de boss aléatoires et des mutateurs : une seule vie, sans NG+, +10 % de PV par boss suivant. Un code court (ex. ${ARENA_EXAMPLE_CODE}) encode la graine, la séquence et les mutateurs ; il rejoue exactement la même arène, même tirage des boss aléatoires compris, et chaque code garde son <b style="color:#ff8ac0">meilleur score</b> avec un classement local.<br>
          Le <b style="color:#ffe08a">CARNET DE CHASSE</b> suit 30 objectifs en jouant (éliminations par arme, niveaux sans dégât, parades, boss sans parade, secteurs de FAILLE, Boss Rush, Survie, défi du jour, épreuves…) : chaque objectif validé annonce sa récompense et débloque un <b style="color:#ffe08a">titre</b> à équiper, visible dans le menu et le musée.<br>
          Le <b style="color:#ffe08a">SANCTUAIRE</b> transforme les <b style="color:#ffe08a">éclats</b> gagnés en fin de run (selon le mode et le rang, jamais payants) en améliorations permanentes : vie maximale, recharge de parade, vitesse, gain d’éclats et une amélioration de dégâts par famille d’arme à feu, avec un plafond de niveau et une réinitialisation qui rend les éclats dépensés. Les <b style="color:#ff8ac0">arènes personnalisées</b> ont deux TOP 5 séparés : sans mutateurs et avec mutateurs.<br>
          <b style="color:#d8d2c8">${moveKeys}</b> bouger · <b style="color:#d8d2c8">SOURIS</b> viser · <b style="color:#d8d2c8">CLIC G.</b> tirer / frapper · <b style="color:#d8d2c8">ESPACE</b> sauter ×2 · <b style="color:#d8d2c8">MAJ</b> dash · <b style="color:#d8d2c8">CTRL</b> glisser · <b style="color:#d8d2c8">F</b> poing/parry · <b style="color:#d8d2c8">E</b> whiplash<br>
          <b style="color:#d8d2c8">1-5</b> armes · <b style="color:#d8d2c8">6</b> lance-cuivre (débloqué dans la salle cachée du 7-01 ; offert en Arène, Survie, FAILLE, Rush, défi et coop) · <b style="color:#d8d2c8">0</b> arc (canon à éclairs) · <b style="color:#d8d2c8">MOLETTE</b> changer d’arme · <b style="color:#d8d2c8">RAPPUIE SUR 1-5 / 6 / 0 / B</b> mode suivant · <b style="color:#d8d2c8">B</b> bras (poing) · <b style="color:#d8d2c8">7-9</b> bras direct · <b style="color:#d8d2c8">X</b> bras suivant · <b style="color:#d8d2c8">R</b> mode suivant<br>
          Le pointeur est verrouillé pendant le jeu. ÉCHAP met en pause.
        </p>
      </div>
    `;
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-chapter]').forEach((el) => {
      el.addEventListener('click', () => {
        this.readyChapter = Number(el.dataset.readyChapter ?? 0);
        this.renderReady();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-act="start"]').forEach((el) => {
      el.addEventListener('click', () => this.begin(Number(el.dataset.level ?? 0), this.trialPick));
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-mutator]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.readyMutator as MutatorId;
        if (!MUTATORS.some((m) => m.id === id)) return;
        this.clearChronoMode();
        this.mutators = this.mutators.includes(id) ? this.mutators.filter((x) => x !== id) : [...this.mutators, id];
        saveMutators(this.mutators);
        this.audio.play('click', { volume: 0.8, pitch: 1.2 });
        this.renderReady();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-mutator-clear]').forEach((el) => {
      el.addEventListener('click', () => {
        this.clearChronoMode();
        this.mutators = [];
        saveMutators(this.mutators);
        this.audio.play('click', { volume: 0.8, pitch: 0.8 });
        this.renderReady();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-trial]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.readyTrial as TrialId;
        if (!TRIALS.some((t) => t.id === id)) return;
        this.trialPick = this.trialPick === id ? null : id;
        this.audio.play('click', { volume: 0.8, pitch: 1.25 });
        this.renderReady();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-trial-go]').forEach((el) => {
      el.addEventListener('click', () => {
        if (!this.trialPick) return;
        this.audio.play('click', { volume: 0.8, pitch: 1.1 });
        this.begin(trialLevel, this.trialPick);
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-arm]').forEach((el) => {
      el.addEventListener('click', () => {
        this.weapons.setArm(Number(el.dataset.readyArm ?? 0));
        this.renderReady();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-ng]').forEach((el) => {
      el.addEventListener('click', () => {
        if (!this.baseCleared()) return;
        this.clearChronoMode();
        this.ngPlus = !this.ngPlus;
        saveNgPlus(this.ngPlus);
        this.enemies.setNgPlus(this.ngActive());
        this.audio.play('goldSeal', { volume: 0.8, pitch: this.ngPlus ? 0.9 : 0.6 });
        this.hud.toast(this.ngPlus ? 'NOUVEAU JEU + ACTIVÉ — SCORE ×1,25 · ANNEAUX DOUBLE COURONNE' : 'NOUVEAU JEU + DÉSACTIVÉ', 2.5);
        this.renderReady();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-rush]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.1 });
        this.beginRush();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-daily]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.2 });
        this.beginDaily();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-survival]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.15 });
        this.beginSurvival();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-rift]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.1 });
        this.beginRift();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-rift-last]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.1 });
        this.beginRift(this.riftSave.lastCode, this.riftSave.lastTier);
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-rift-tier]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = riftTier(Number(el.dataset.riftTier ?? 1));
        this.riftTier = t.tier;
        if (this.riftSave.armedTier !== t.tier) {
          this.riftSave = { ...this.riftSave, armedTier: t.tier };
          saveRift(this.riftSave);
        }
        this.audio.play('click', { volume: 0.8, pitch: 1 + t.tier * 0.08 });
        this.renderReady();
      });
    });
    const joinRift = (): void => {
      const input = this.readyLayer.querySelector<HTMLInputElement>('[data-rift-code]');
      const raw = input?.value ?? '';
      if (!raw.trim()) {
        this.hud.toast('ENTRE UN CODE COURT DE FAILLE — EXEMPLE : K7M2QX', 2.6);
        input?.focus();
        return;
      }
      this.audio.play('click', { volume: 0.8, pitch: 1.15 });
      this.beginRift(raw);
    };
    this.readyLayer.querySelectorAll<HTMLElement>('[data-rift-join]').forEach((el) => {
      el.addEventListener('click', joinRift);
    });
    this.readyLayer.querySelectorAll<HTMLInputElement>('[data-rift-code]').forEach((el) => {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          joinRift();
        }
      });
    });
    // Arène personnalisée : édition du brouillon (ajout, retrait, ordre, graine, mutateurs), lancement et codes.
    const saveArenaDraft = (next: ArenaDraft): void => {
      // Le rendu reconstruit le menu : on retient la commande d'arène qui avait le focus pour la lui rendre.
      const activeEl = document.activeElement instanceof HTMLElement && this.readyLayer.contains(document.activeElement) ? document.activeElement : null;
      const ds = activeEl?.dataset;
      const bySel = (sel: string): HTMLElement | null => this.readyLayer.querySelector<HTMLElement>(sel);
      let refocus: (() => HTMLElement | null) | null = null;
      if (ds?.arenaMutator) {
        const id = ds.arenaMutator;
        refocus = () => bySel(`[data-arena-mutator="${id}"]`);
      } else if (ds?.arenaRemove !== undefined) {
        const i = Number(ds.arenaRemove);
        refocus = () => bySel(`[data-arena-remove="${i}"]`) ?? bySel(`[data-arena-remove="${i - 1}"]`) ?? bySel('[data-arena-add]') ?? bySel('[data-arena-launch]');
      } else if (ds?.arenaUp !== undefined) {
        const j = Math.max(0, Number(ds.arenaUp) - 1);
        refocus = () => bySel(`[data-arena-up="${j}"]:not(:disabled)`) ?? bySel(`[data-arena-down="${j}"]:not(:disabled)`) ?? bySel('[data-arena-reroll]');
      } else if (ds?.arenaDown !== undefined) {
        const j = Number(ds.arenaDown) + 1;
        refocus = () => bySel(`[data-arena-down="${j}"]:not(:disabled)`) ?? bySel(`[data-arena-up="${j}"]:not(:disabled)`) ?? bySel('[data-arena-reroll]');
      } else if (ds?.arenaAdd !== undefined) {
        refocus = () => bySel('[data-arena-add]') ?? bySel('[data-arena-reroll]');
      } else if (ds?.arenaReroll !== undefined) {
        refocus = () => bySel('[data-arena-reroll]');
      }
      this.arenaSave = {
        ...this.arenaSave,
        draft: { seed: next.seed, slots: sanitizeArenaSlots(next.slots), mutators: sanitizeArenaMutators(next.mutators) },
      };
      saveArena(this.arenaSave);
      this.renderReady();
      refocus?.()?.focus();
    };
    const arenaDraftNow = (): ArenaDraft => ({
      seed: this.arenaSave.draft.seed,
      slots: sanitizeArenaSlots(this.arenaSave.draft.slots),
      mutators: sanitizeArenaMutators(this.arenaSave.draft.mutators),
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-arena-remove]').forEach((el) => {
      el.addEventListener('click', () => {
        const i = Number(el.dataset.arenaRemove ?? -1);
        const d = arenaDraftNow();
        if (i < 0 || i >= d.slots.length) return;
        d.slots.splice(i, 1);
        this.audio.play('click', { volume: 0.8, pitch: 0.85 });
        saveArenaDraft(d);
      });
    });
    const moveArenaSlot = (el: HTMLElement, dir: -1 | 1): void => {
      const i = Number(el.dataset.arenaUp ?? el.dataset.arenaDown ?? -1);
      const d = arenaDraftNow();
      const j = i + dir;
      if (i < 0 || i >= d.slots.length || j < 0 || j >= d.slots.length) return;
      const tmp = d.slots[i]!;
      d.slots[i] = d.slots[j]!;
      d.slots[j] = tmp;
      this.audio.play('click', { volume: 0.8, pitch: dir < 0 ? 1.25 : 1.05 });
      saveArenaDraft(d);
    };
    this.readyLayer.querySelectorAll<HTMLElement>('[data-arena-up]').forEach((el) => {
      el.addEventListener('click', () => moveArenaSlot(el, -1));
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-arena-down]').forEach((el) => {
      el.addEventListener('click', () => moveArenaSlot(el, 1));
    });
    this.readyLayer.querySelectorAll<HTMLSelectElement>('[data-arena-add]').forEach((el) => {
      el.addEventListener('change', () => {
        const val = el.value;
        if (!val) return;
        const d = arenaDraftNow();
        if (d.slots.length >= ARENA_MAX_BOSSES) return;
        if (val === 'random') {
          d.slots.push(ARENA_WILDCARD);
        } else {
          const lv = Number(val);
          if (!Number.isInteger(lv) || lv < 0 || lv >= LEVEL_COUNT || d.slots.includes(lv)) return;
          d.slots.push(lv);
        }
        this.audio.play('click', { volume: 0.8, pitch: 1.2 });
        saveArenaDraft(d);
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-arena-reroll]').forEach((el) => {
      el.addEventListener('click', () => {
        const d = arenaDraftNow();
        d.seed = randomArenaSeed();
        this.audio.play('click', { volume: 0.8, pitch: 1.1 });
        saveArenaDraft(d);
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-arena-mutator]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.arenaMutator as MutatorId;
        if (!MUTATORS.some((m) => m.id === id)) return;
        const d = arenaDraftNow();
        d.mutators = d.mutators.includes(id) ? d.mutators.filter((x) => x !== id) : [...d.mutators, id];
        this.audio.play('click', { volume: 0.8, pitch: 1.2 });
        saveArenaDraft(d);
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-arena-launch]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.1 });
        this.beginArena();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-arena-last]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.1 });
        this.beginArena(this.arenaSave.lastCode);
      });
    });
    const joinArena = (): void => {
      const input = this.readyLayer.querySelector<HTMLInputElement>('[data-arena-code]');
      const raw = input?.value ?? '';
      if (!raw.trim()) {
        this.hud.toast(`ENTRE UN CODE D’ARÈNE — EXEMPLE : ${ARENA_EXAMPLE_CODE}`, 2.8);
        input?.focus();
        return;
      }
      this.audio.play('click', { volume: 0.8, pitch: 1.15 });
      this.beginArena(raw);
    };
    this.readyLayer.querySelectorAll<HTMLElement>('[data-arena-join]').forEach((el) => {
      el.addEventListener('click', joinArena);
    });
    this.readyLayer.querySelectorAll<HTMLInputElement>('[data-arena-code]').forEach((el) => {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          joinArena();
        }
      });
    });
    // Sanctuaire : achat d'une amélioration (refus si éclats insuffisants ou plafond atteint) et réinitialisation.
    this.readyLayer.querySelectorAll<HTMLElement>('[data-sanc-buy]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.sancBuy as UpgradeId;
        const def = upgradeDef(id);
        if (!def) return;
        const res = buyUpgrade(this.sanctuary, id);
        if (!res.ok) {
          if (res.reason === 'max') {
            this.audio.play('click', { volume: 0.8, pitch: 0.7 });
            this.hud.toast(`${def.name} — NIVEAU MAXIMUM ATTEINT`, 2.4);
          } else if (res.reason === 'shards') {
            this.audio.play('click', { volume: 0.8, pitch: 0.7 });
            this.hud.toast(`ÉCLATS INSUFFISANTS — IL MANQUE ${res.missing} ÉCLAT${res.missing > 1 ? 'S' : ''} POUR ${def.name}`, 2.8);
          }
          return;
        }
        this.sanctuary = res.save;
        saveSanctuary(this.sanctuary);
        this.applySanctuaryBonuses();
        this.audio.play('goldSeal', { volume: 0.9 });
        this.hud.toast(`${def.name} — NIV. ${res.level}/${UPGRADE_CAP} · −${res.cost} ÉCLATS`, 2.6);
        this.renderReady();
        const focusBtn = this.readyLayer.querySelector<HTMLButtonElement>(`[data-sanc-buy="${id}"]`);
        if (focusBtn && !focusBtn.disabled) focusBtn.focus();
        else this.readyLayer.querySelector<HTMLElement>('[data-sanc-reset]:not(:disabled)')?.focus();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-sanc-reset]').forEach((el) => {
      el.addEventListener('click', () => {
        const res = resetUpgrades(this.sanctuary);
        if (res.refunded <= 0) return;
        this.sanctuary = res.save;
        saveSanctuary(this.sanctuary);
        this.applySanctuaryBonuses();
        this.audio.play('goldSeal', { volume: 0.9, pitch: 0.8 });
        this.hud.toast(`SANCTUAIRE RÉINITIALISÉ — ${res.refunded} ÉCLAT${res.refunded > 1 ? 'S' : ''} RENDU${res.refunded > 1 ? 'S' : ''}`, 2.8);
        this.renderReady();
        this.readyLayer.querySelector<HTMLElement>('[data-sanc-buy="vitality"]')?.focus();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-secret]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 0.9 });
        this.beginSecretBoss();
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-museum]').forEach((el) => {
      el.addEventListener('click', () => {
        this.museumChapter = Math.max(0, Math.min(CHAPTERS.length - 1, this.readyChapter));
        this.openMuseum('museum');
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-chrono]').forEach((el) => {
      el.addEventListener('click', () => this.openChronos());
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-hunt]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.05 });
        this.museumChapter = Math.max(0, Math.min(CHAPTERS.length - 1, this.readyChapter));
        this.openMuseum('museum');
        window.setTimeout(() => {
          this.museumLayer.querySelector<HTMLElement>('.mus-hunt')?.scrollIntoView({ block: 'start' });
        }, 40);
      });
    });
    this.readyLayer.querySelectorAll<HTMLElement>('[data-ready-training]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.8, pitch: 1.1 });
        this.beginTraining();
      });
    });
    this.coopWireReady();
  }

  // ----------------------------------------------------------------- MUSÉE
  // Ensemble des boss vaincus (musée + records de niveau normaux et NG+, pour les sauvegardes antérieures).
  private museumSeenDefeated(): { seen: Set<number>; defeated: Set<number> } {
    const seen = new Set<number>(this.museum.seen);
    const defeated = new Set<number>(this.museum.defeated);
    for (const l of LEVELS) {
      if (this.progress[String(l.index)] || this.ngProgress[String(l.index)] || this.mutProgress[String(l.index)]) {
        defeated.add(l.index);
        seen.add(l.index);
      }
    }
    return { seen, defeated };
  }

  // Compteurs du musée : boss, crânes, médailles (Rush + défi), notes, temps, carrière et complétion.
  private museumCounts(): MuseumSummary {
    // Mêmes compteurs que l'écran de complétion du musée, partagés avec la carte du guide.
    return computeMuseumSummary({
      progress: this.progress,
      ngProgress: this.ngProgress,
      mutProgress: this.mutProgress,
      museum: this.museum,
      rushBest: this.rushBest,
      daily: this.daily,
    });
  }

  // Enregistre la rencontre ou la victoire d'un boss (niveau, Rush ou défi du jour) et sauvegarde.
  private museumRecord(kind: 'seen' | 'defeated', level: number): void {
    if (this.training) return;
    // COOP : aucun enregistrement de musée (ni hôte, ni invité, ni run coop continué en solo).
    if (this.coop.active || this.coop.role !== 'none' || this.coopSoloTainted) return;
    const next = kind === 'defeated' ? markBossDefeated(this.museum, level) : markBossSeen(this.museum, level);
    if (next !== this.museum) {
      this.museum = next;
      saveMuseum(this.museum);
    }
  }

  private openMuseum(view: 'museum' | 'completion' = 'museum'): void {
    this.museumView = view;
    this.audio.play('click', { volume: 0.8, pitch: 1.1 });
    this.renderMuseum();
  }

  private closeMuseum(): void {
    this.museumLayer.classList.add('hidden');
    this.museumLayer.innerHTML = '';
    this.audio.play('click', { volume: 0.7, pitch: 0.9 });
    // Le menu reste derrière le musée : on le redessine pour refléter le titre équipé et le carnet de chasse.
    if (this.state === 'ready') this.renderReady();
  }

  // Musée : compteurs, médailles séparées Rush / défi avec total commun, boss et crânes par chapitre,
  // records et temps, et écran de complétion (100 % = 70 boss, 57 crânes, 70 niveaux, 8 médailles).
  private renderMuseum(): void {
    const stats = this.museumCounts();
    const { seen, defeated } = this.museumSeenDefeated();
    const huntDone = this.hunt.done.length;
    const huntDoneSet = new Set(this.hunt.done);
    const huntTitleTxt = huntTitle(this.hunt);
    const ch = Math.max(0, Math.min(CHAPTERS.length - 1, this.museumChapter));
    const chInfo = CHAPTERS[ch]!;
    const levels = LEVELS.filter((l) => l.chapter === ch);
    const hasSkull = (index: number): boolean =>
      Boolean(this.progress[String(index)]?.secret || this.ngProgress[String(index)]?.secret || this.mutProgress[String(index)]?.secret);
    const secretDots = levels
      .map((l) => {
        if (!this.hasSecret(l.index)) return `<span class="mus-skull none" title="${l.code} — pas de crâne dans ce niveau">·</span>`;
        const found = hasSkull(l.index);
        return `<span class="mus-skull${found ? ' found' : ''}" title="${l.code} — ${found ? 'crâne d’or trouvé' : 'crâne d’or manquant'}">${found ? '★' : '☆'}</span>`;
      })
      .join('');
    const recCell = (r: { grade: string; time: number } | undefined): string =>
      r ? `<b class="mus-grade mus-grade-${r.grade}">${r.grade}</b> ${fmtTime(r.time)}` : '<span class="mus-none">—</span>';
    const chronoCell = (r: { grade: string; time: number; bestTime?: number } | undefined): string => {
      if (!r) return '<span class="mus-none">—</span>';
      const t = r.bestTime && r.bestTime > 0 ? Math.min(r.time, r.bestTime) : r.time;
      return `<b class="mus-chrono">${fmtTime(t)}</b>`;
    };
    const recRows = levels
      .map((l) => {
        const n = this.progress[String(l.index)];
        const ng = this.ngProgress[String(l.index)];
        const mut = this.mutProgress[String(l.index)];
        return `<tr><td><span class="mus-code">${l.code}</span> ${l.name}</td><td>${chronoCell(n)}</td><td>${recCell(n)}</td><td>${recCell(mut)}</td><td>${recCell(ng)}</td><td>${n ? n.clears : 0}</td></tr>`;
      })
      .join('');
    // Épreuves : 3 défis à part, affichés hors critères de complétion du musée.
    const trialsDone = trialsDoneCount(this.trials);
    const speedBests = Object.values(this.trials.best.speed);
    const speedBestTxt = speedBests.length > 0 ? fmtTime(Math.min(...speedBests)) : '—';
    const trialsHtml = `
      <div class="mus-trials">
        <span class="rush-board-title">ÉPREUVES — 3 DÉFIS À PART · RÉUSSITES ${trialsDone}/${TRIALS.length}</span>
        <div class="mus-trial-grid">
          ${TRIALS.map((t) => {
            const done = this.trials.done[t.id];
            const wins = this.trials.wins[t.id];
            const extra = t.id === 'speed' ? ` · MEILLEUR ${speedBestTxt}` : '';
            return `<div class="mus-trial${done ? ' done' : ''}"><span class="mus-trial-mark">${done ? '✓' : '✗'}</span><b>${t.icon} ${t.name}</b><em>${done ? `RÉUSSIE · ${wins} VICTOIRE${wins > 1 ? 'S' : ''}${extra}` : `PAS ENCORE RÉUSSIE · ${t.desc}`}</em></div>`;
          }).join('')}
        </div>
      </div>`;
    const bossCards = levels
      .map((l) => {
        const def = bossForLevel(l.index);
        const atk = museumBossAttack(l.index);
        const isSeen = seen.has(l.index);
        const isDef = defeated.has(l.index);
        const state = isDef ? 'defeated' : isSeen ? 'seen' : 'unknown';
        const title = isSeen
          ? `${def.name} — ${def.subtitle} · Type d’attaque : ${atk.attackLabel} (${atk.attackTypeLabels.join(', ')}) — ${atk.attackSummary}`
          : 'Boss pas encore rencontré';
        return `<figure class="mus-boss ${state}" title="${title.replace(/"/g, '&quot;')}">
          <img src="${getEnemySpriteDataURL(def.sprite)}" alt="${isSeen ? def.name : 'Boss inconnu'}" width="64" height="96" loading="lazy">
          <figcaption><span class="mus-boss-code">${l.code}</span><b>${isSeen ? def.name : '???'}</b>${isSeen ? `<span class="mus-boss-type">${atk.attackLabel.toUpperCase()}</span>` : ''}<em>${isDef ? 'VAINCU' : isSeen ? 'RENCONTRÉ' : 'INCONNU'}</em></figcaption>
        </figure>`;
      })
      .join('');
    const roomBossCards = museumRoomBosses(this.museum);
    const chSeen = levels.filter((l) => seen.has(l.index)).length;
    const chDefeated = levels.filter((l) => defeated.has(l.index)).length;
    const chSecrets = levels.filter((l) => this.hasSecret(l.index)).length;
    const chSkulls = levels.filter((l) => this.hasSecret(l.index) && hasSkull(l.index)).length;
    const chCleared = levels.filter((l) => Boolean(this.progress[String(l.index)])).length;
    const checks = [
      { ok: stats.defeated >= LEVEL_COUNT, label: 'BOSS VAINCUS', value: `${stats.defeated} / ${LEVEL_COUNT}`, hint: `Vaincs les ${LEVEL_COUNT} boss (niveaux, Boss Rush ou défi du jour).` },
      { ok: stats.skulls >= stats.skullTotal, label: 'CRÂNES D’OR', value: `${stats.skulls} / ${stats.skullTotal}`, hint: 'Ramasse les crânes cachés dans les niveaux.' },
      { ok: stats.cleared >= LEVEL_COUNT, label: 'NIVEAUX TERMINÉS', value: `${stats.cleared} / ${LEVEL_COUNT}`, hint: `Termine les ${LEVEL_COUNT} niveaux, tous chapitres compris.` },
      { ok: stats.rushMedals >= RUSH_MEDALS.length, label: 'MÉDAILLES BOSS RUSH', value: `${stats.rushMedals} / ${RUSH_MEDALS.length}`, hint: 'Atteins les paliers 2, 4, 6, 8 et 10 du Boss Rush.' },
      { ok: stats.dailyMedals >= DAILY_MEDALS.length, label: 'MÉDAILLES DÉFI DU JOUR', value: `${stats.dailyMedals} / ${DAILY_MEDALS.length}`, hint: 'Vaincs 1, 3 puis 5 boss sur 5 dans le défi du jour (un palier par boss : paliers 2, 4 et 6).' },
    ];
    const missing = checks.filter((c) => !c.ok).length;
    const completionHtml = `
      <div class="mus-completion${stats.complete ? ' complete' : ''}">
        <p class="end-kicker">${stats.complete ? 'MUSÉE DE L’ENFER — COLLECTION COMPLÈTE' : `MUSÉE DE L’ENFER — COMPLÉTION ${stats.pct} %`}</p>
        <h2>${stats.complete ? '★ L’ENFER N’A PLUS DE SECRETS POUR TOI ★' : 'ÉCRAN DE COMPLÉTION'}</h2>
        <p class="menu-sub">${stats.complete ? 'MUSÉE COMPLET — 100 %' : `IL RESTE ${missing} OBJECTIF${missing > 1 ? 'S' : ''} À ACCOMPLIR`}</p>
        <div class="mus-checks">
          ${checks
            .map(
              (c) =>
                `<div class="mus-check${c.ok ? ' ok' : ''}"><span class="mus-check-mark">${c.ok ? '✓' : '✗'}</span><span class="mus-check-label">${c.label}</span><b>${c.value}</b><em>${c.ok ? 'TERMINÉ' : c.hint}</em></div>`,
            )
            .join('')}
        </div>
        ${
          stats.complete
            ? `<div class="mus-final-line"><span>★</span> ${LEVEL_COUNT} BOSS VAINCUS · ${stats.skullTotal} CRÂNES D’OR · ${stats.medals}/${stats.medalMax} MÉDAILLES · ${LEVEL_COUNT} NIVEAUX TERMINÉS <span>★</span></div>
        <p class="menu-note">Collection parfaite : chaque boss, chaque crâne, chaque médaille du Boss Rush et du défi du jour, chaque niveau. Carrière : ${stats.kills} ennemis tués, ${stats.deaths} morts, ${stats.top} notes S ou P.</p>
        <div class="mus-secret${this.secret.won ? ' won' : ''}">
          <span class="rush-board-title">BOSS SECRET — L’ÉCHO DU TRÔNE · ${this.secret.won ? 'VAINCU' : 'DÉBLOQUÉ'}</span>
          <p>${this.secret.won ? `Musée complet à 100 % : l’Écho du Trône est tombé dans la nef du Panthéon. Meilleur temps ${fmtTime(this.secret.bestTime)} · ${this.secret.wins} victoire${this.secret.wins > 1 ? 's' : ''}.` : 'Musée complet à 100 % : le dernier secret de l’enfer s’éveille dans la nef dorée du Panthéon. Mutateurs et NG+ sans effet.'}</p>
          <button class="btn${this.secret.won ? '' : ' btn-primary'}" data-museum-secret>◆ ${this.secret.won ? 'REAFFRONTER L’ÉCHO DU TRÔNE' : 'AFFRONTER LE BOSS SECRET'}</button>
        </div>`
            : `<p class="menu-note">Le musée se complète en explorant : chaque boss rencontré ou vaincu, chaque crâne d’or et chaque médaille comptent. Le total commun des médailles additionne le Boss Rush et le défi du jour. Un boss secret se débloque quand le musée atteint 100 %.</p>`
        }
        <div class="menu-actions">
          <button class="btn btn-primary" data-museum-view="museum">◀ RETOUR AU MUSÉE</button>
          <button class="btn btn-ghost" data-museum-close>RETOUR AU MENU</button>
        </div>
      </div>`;
    // Carnet de chasse : 30 objectifs suivis en jouant, titres débloqués à équiper (sauvegarde locale séparée).
    const huntHtml = `
      <div class="mus-hunt">
        <span class="rush-board-title">CARNET DE CHASSE — ${huntDone}/${HUNT_OBJECTIVES.length} OBJECTIFS VALIDÉS · TITRE ÉQUIPÉ : ${huntTitleTxt || 'AUCUN'}</span>
        <p class="menu-note hunt-note">Les objectifs se suivent et se valident tout seuls en jouant (hors salle d’entraînement). Chaque objectif validé annonce sa récompense et débloque un titre à équiper ; le titre équipé s’affiche dans le menu. Sauvegarde locale séparée.</p>
        <div class="hunt-grid">
          ${HUNT_OBJECTIVES.map((o) => {
            const val = Math.min(this.hunt.counters[o.counter], o.target);
            const done = huntDoneSet.has(o.id);
            const equipped = done && this.hunt.title === o.id;
            return `<div class="hunt-item${done ? ' done' : ''}${equipped ? ' equipped' : ''}">
              <div class="hunt-item-head"><b>${o.name}</b><span class="hunt-prog">${val}/${o.target}</span></div>
              <em>${o.desc}</em>
              ${done
                ? `<button class="hunt-title-btn${equipped ? ' active' : ''}" data-hunt-title="${o.id}" aria-pressed="${equipped ? 'true' : 'false'}">${equipped ? '★ TITRE ÉQUIPÉ' : `ÉQUIPER LE TITRE « ${o.title} »`}</button>`
                : `<span class="hunt-reward">RÉCOMPENSE : TITRE « ${o.title} »</span>`}
            </div>`;
          }).join('')}
        </div>
        ${this.hunt.title ? '<button class="arm-chip hunt-untitle" data-hunt-untitle>RETIRER LE TITRE ÉQUIPÉ</button>' : ''}
      </div>`;
    const museumHtml = `
      <p class="end-kicker">MUSÉE — COLLECTION DU CHASSEUR</p>
      <h2>MUSÉE DE L’ENFER</h2>
      <p class="menu-sub">${stats.pct} % COMPLET · BOSS ${stats.defeated}/${LEVEL_COUNT} VAINCUS · CRÂNES ${stats.skulls}/${stats.skullTotal} · MÉDAILLES ${stats.medals}/${stats.medalMax} · NIVEAUX ${stats.cleared}/${LEVEL_COUNT}</p>
      <div class="mus-stats">
        <div class="mus-stat"><span>BOSS RENCONTRÉS</span><b>${stats.seen}/${LEVEL_COUNT}</b></div>
        <div class="mus-stat"><span>BOSS VAINCUS</span><b>${stats.defeated}/${LEVEL_COUNT}</b></div>
        <div class="mus-stat"><span>CRÂNES D’OR</span><b>${stats.skulls}/${stats.skullTotal}</b></div>
        <div class="mus-stat"><span>NIVEAUX TERMINÉS</span><b>${stats.cleared}/${LEVEL_COUNT}</b></div>
        <div class="mus-stat"><span>NIVEAUX NG+</span><b>${stats.ngCleared}/${LEVEL_COUNT}</b></div>
        <div class="mus-stat"><span>NOTES S OU P</span><b>${stats.top}</b></div>
        <div class="mus-stat"><span>RANGS P PARFAITS</span><b>${stats.perfect}</b></div>
        <div class="mus-stat"><span>MEILLEUR TEMPS</span><b>${stats.bestTime > 0 ? fmtTime(stats.bestTime) : '—'}</b></div>
        <div class="mus-stat"><span>ENNEMIS TUÉS</span><b>${stats.kills}</b></div>
        <div class="mus-stat"><span>MORTS</span><b>${stats.deaths}</b></div>
        <div class="mus-stat"><span>ÉPREUVES RÉUSSIES</span><b>${trialsDone}/${TRIALS.length}</b></div>
        <div class="mus-stat"><span>CARNET DE CHASSE</span><b>${huntDone}/${HUNT_OBJECTIVES.length}</b></div>
        <div class="mus-stat"><span>SURVIE — MEILLEUR SCORE</span><b>${this.survival.score > 0 ? `${this.survival.score}` : '—'}</b></div>
        <div class="mus-stat"><span>SURVIE — VAGUE MAX</span><b>${this.survival.wave > 0 ? `${this.survival.wave}` : '—'}</b></div>
        <div class="mus-stat"><span>BOSS SECRET</span><b>${this.secret.won ? 'VAINCU' : stats.complete ? 'DÉBLOQUÉ' : 'VERROUILLÉ'}</b></div>
      </div>
      ${huntHtml}
      <div class="mus-medals">
        <div class="medal-group">
          <span class="medal-group-label">MÉDAILLES BOSS RUSH · ${stats.rushMedals}/${RUSH_MEDALS.length}</span>
          <div class="rush-medals">
            ${RUSH_MEDALS.map((m) => {
              const on = this.rushBest.medals.includes(m.id);
              return `<span class="rush-medal ${m.id} ${on ? 'earned' : 'locked'}">${m.name}${on ? '' : ` · PALIER ${m.tier}`}</span>`;
            }).join('')}
          </div>
        </div>
        <div class="medal-group">
          <span class="medal-group-label">MÉDAILLES DÉFI DU JOUR · ${stats.dailyMedals}/${DAILY_MEDALS.length}</span>
          <div class="rush-medals">
            ${DAILY_MEDALS.map((m) => {
              const on = this.daily.medals.includes(m.id);
              return `<span class="rush-medal ${m.id} ${on ? 'earned' : 'locked'}">${m.name}${on ? '' : ` · PALIER ${m.tier}`}</span>`;
            }).join('')}
          </div>
        </div>
        ${(() => {
          const mutMedals = RUSH_MEDALS.filter((m) => this.rushBest.mutMedals.includes(m.id)).length;
          return mutMedals > 0
            ? `<div class="medal-group mut-medal-group">
          <span class="medal-group-label">MÉDAILLES BOSS RUSH — MUTATEURS · ${mutMedals}/${RUSH_MEDALS.length} (SÉPARÉES)</span>
          <div class="rush-medals">
            ${RUSH_MEDALS.map((m) => {
              const on = this.rushBest.mutMedals.includes(m.id);
              return `<span class="rush-medal ${m.id} ${on ? 'earned' : 'locked'}">${m.name}${on ? '' : ` · PALIER ${m.tier}`}</span>`;
            }).join('')}
          </div>
        </div>`
            : '';
        })()}
        <p class="medal-total">TOTAL COMMUN DES MÉDAILLES : <b>${stats.medals}/${stats.medalMax}</b> (BOSS RUSH ${stats.rushMedals}/${RUSH_MEDALS.length} + DÉFI DU JOUR ${stats.dailyMedals}/${DAILY_MEDALS.length}) · MÉDAILLES MUTATEURS SÉPARÉES, HORS COMPLÉTION</p>
      </div>
      <div class="menu-tabs mus-chapters">
        ${CHAPTERS.map(
          (c) =>
            `<button class="menu-tab${c.id === ch ? ' active' : ''}${c.id === PANTHEON_CHAPTER ? ' ch5' : ''}" data-museum-chapter="${c.id}">CHAPITRE ${c.id + 1} — ${c.name} <span class="tab-count">${levels.filter((l) => l.chapter === c.id && this.progress[String(l.index)]).length}/${LEVELS_PER_CHAPTER}</span></button>`,
        ).join('')}
      </div>
      <div class="mus-chapter-head">
        <span class="mus-chapter-title">CHAPITRE ${ch + 1} — ${chInfo.name} · BOSS ${chSeen} RENCONTRÉ${chSeen > 1 ? 'S' : ''} · ${chDefeated}/${levels.length} VAINCU${chDefeated > 1 ? 'S' : ''} · NIVEAUX ${chCleared}/${levels.length}</span>
        <span class="mus-skulls">CRÂNES : ${secretDots} <b>${chSkulls}/${chSecrets}</b></span>
      </div>
      <div class="mus-bosses">${bossCards}</div>
      <span class="rush-board-title mus-room-title">BOSS DE SALLE (v1.26–v1.96) — ${roomBossCards.filter((c) => c.defeated).length}/${ROOM_BOSSES.length} VAINCUS · ${ROOM_BOSSES.length} GARDIENS, CHAPITRES 1 À 7 — ${ROOM_BOSSES.map((b) => LEVELS[b.level]?.code ?? '').filter(Boolean).sort().join(', ')}</span>
      <p class="menu-note mus-room-note">Chaque boss de salle garde une salle intermédiaire : la herse tombe, le gardien (${ROOM_BOSSES.map((b) => `${b.name} ${LEVELS[b.level]?.code ?? ''} · ${b.hp} PV · ${ATTACK_TYPE_LABELS[b.attackType]}`).join(' — ')}) tombe à son tour, la herse se relève et la récompense est donnée.</p>
      <div class="mus-bosses mus-room-bosses">${roomBossCards.map((c) => `<figure class="mus-boss mus-room ${c.defeated ? 'defeated' : c.seen ? 'seen' : 'unknown'}" title="${c.seen ? `${c.def.name} — ${c.def.subtitle} · Type d’attaque : ${c.attackLabel} (${c.attackTypeLabels.join(', ')}) — ${c.def.attackSummary} · Récompense : ${c.def.rewardText}` : 'Boss de salle pas encore rencontré'}">
        <img src="${getEnemySpriteDataURL('salle')}" alt="${c.seen ? c.def.name : 'Boss de salle inconnu'}" width="64" height="96" loading="lazy">
        <figcaption><span class="mus-boss-code">${LEVELS[c.def.level]?.code ?? ''} · BOSS DE SALLE</span><b>${c.seen ? c.def.name : '???'}</b>${c.seen ? `<span class="mus-boss-type">${c.attackLabel.toUpperCase()}</span>` : ''}<em>${c.defeated ? 'VAINCU' : c.seen ? 'RENCONTRÉ' : 'INCONNU'}</em></figcaption>
      </figure>`).join('')}</div>
      <div class="mus-records">
        <span class="rush-board-title">RECORDS ET TEMPS — CHAPITRE ${ch + 1}</span>
        <table class="stats-table mus-table">
          <tr><td>NIVEAU</td><td>MEILLEUR TEMPS</td><td>RECORD</td><td>MUTATEURS</td><td>NOUVEAU JEU +</td><td>PARTIES</td></tr>
          ${recRows}
        </table>
        <p class="menu-note mus-mut-note">Records normaux, records mutateurs et records Nouveau Jeu + sont séparés : la colonne MUTATEURS (note, temps et crâne en run avec mutateurs) n’entre pas dans la complétion du musée.</p>
      </div>
      ${trialsHtml}
      <div class="menu-actions">
        <button class="btn${stats.complete ? ' btn-primary' : ''}" data-museum-view="completion">${stats.complete ? '★ ÉCRAN DE COMPLÉTION — 100 %' : '◆ ÉCRAN DE COMPLÉTION'}</button>
        <button class="btn btn-ghost" data-museum-close>RETOUR AU MENU</button>
      </div>`;
    this.museumLayer.classList.remove('hidden');
    this.museumLayer.innerHTML = `
      <div class="menu museum-menu${stats.complete ? ' museum-complete' : ''}">
        ${this.museumView === 'completion' ? completionHtml : museumHtml}
      </div>`;
    this.museumLayer.querySelectorAll<HTMLElement>('[data-museum-chapter]').forEach((el) => {
      el.addEventListener('click', () => {
        this.museumChapter = Number(el.dataset.museumChapter ?? 0);
        this.museumView = 'museum';
        this.renderMuseum();
      });
    });
    this.museumLayer.querySelectorAll<HTMLElement>('[data-museum-view]').forEach((el) => {
      el.addEventListener('click', () => {
        this.museumView = el.dataset.museumView === 'completion' ? 'completion' : 'museum';
        this.audio.play('click', { volume: 0.8, pitch: 1.15 });
        this.renderMuseum();
      });
    });
    this.museumLayer.querySelectorAll<HTMLElement>('[data-museum-close]').forEach((el) => {
      el.addEventListener('click', () => this.closeMuseum());
    });
    this.museumLayer.querySelectorAll<HTMLElement>('[data-museum-secret]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.play('click', { volume: 0.85, pitch: 0.85 });
        this.beginSecretBoss();
      });
    });
    this.museumLayer.querySelectorAll<HTMLElement>('[data-hunt-title]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.huntTitle ?? '';
        if (!this.hunt.done.includes(id)) return;
        this.hunt = { ...this.hunt, title: id, titlePicked: true };
        saveHunt(this.hunt);
        const o = huntObjective(id);
        this.audio.play('goldSeal', { volume: 0.85, pitch: 1.1 });
        this.hud.toast(`TITRE ÉQUIPÉ : ${o?.title ?? ''}`, 2.4);
        this.renderMuseum();
      });
    });
    this.museumLayer.querySelectorAll<HTMLElement>('[data-hunt-untitle]').forEach((el) => {
      el.addEventListener('click', () => {
        this.hunt = { ...this.hunt, title: '', titlePicked: true };
        saveHunt(this.hunt);
        this.audio.play('click', { volume: 0.8, pitch: 0.8 });
        this.hud.toast('TITRE RETIRÉ', 2);
        this.renderMuseum();
      });
    });
  }

  // ------------------------------------------------------------ ENTRAÎNEMENT
  // Salle d'entraînement : l'arène du Prélude sans ennemi ni score. Trois cibles mobiles
  // orbitent devant le joueur ; toutes les armes et tous les bras sont libres (railcannon
  // toujours prête, pas de surchauffe) et le joueur ne peut pas mourir.
  private beginTraining(): void {
    if (this.state !== 'ready' && this.state !== 'end') return;
    if (this.coopLocked()) return;
    const arenaInfo = bossArenaForLevel(0);
    this.currentLevel = 0;
    this.readyChapter = 0;
    this.hud.setLevelLabel('SALLE D’ENTRAÎNEMENT — ARÈNE DU PRÉLUDE');
    this.audio.init();
    this.audio.setVolumes(this.settings.volume, this.settings.musicVolume);
    this.audio.startMusic();
    this.audio.setIntensity(0.25);
    this.level.setActiveLevel(0);
    const start = new THREE.Vector3(arenaInfo.center.x, arenaInfo.groundY, arenaInfo.center.z + 5.5);
    this.player.reset(start, 0);
    this.checkpointPos.copy(start);
    this.checkpointYaw = 0;
    this.checkpointIndex = 0;
    this.elapsed = 0;
    this.nextFrenzyAt = 1e9;
    this.objective = 'SALLE D’ENTRAÎNEMENT — VISE LES CIBLES MOBILES, CHANGE D’ARME À VOLONTÉ.';
    this.resetRunCommon();
    // resetRunCommon coupe le mode entraînement : on le rallume après la remise à zéro commune.
    this.rush.active = false;
    this.training = true;
    this.weapons.freeMode = true;
    this.weapons.copperUnlocked = true;
    this.hud.setTraining(true);
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1);
    const cy = arenaInfo.groundY + 0.7;
    const cz = arenaInfo.center.z - 1.5;
    const targets: { x: number; y: number; z: number; r: number; s: number }[] = [
      { x: arenaInfo.center.x, y: cy, z: cz, r: 3.6, s: 0.85 },
      { x: arenaInfo.center.x, y: cy + 0.5, z: cz - 1, r: 6.6, s: -0.6 },
      { x: arenaInfo.center.x, y: cy + 1.0, z: cz - 2, r: 9.2, s: 0.45 },
    ];
    for (const t of targets) {
      this.enemies.spawn('target', new THREE.Vector3(t.x, t.y, t.z), false, { orbitR: t.r, orbitSpeed: t.s });
    }
    // Tutoriel complet : la salle sert à apprendre les commandes sans risque.
    this.hud.showTutorial(16);
    this.hud.toast('ENTRAÎNEMENT — AUCUN SCORE, AUCUNE MORT · ÉCHAP POUR SORTIR', 3);
  }

  // ------------------------------------------------------------ CINÉMATIQUES
  private startCinematic(cine: Cinematic): void {
    this.cinematic = cine;
    // Aucun carton, réplique ou citation de la cinématique précédente ne doit rester.
    this.cineLayer.querySelectorAll('.show').forEach((el) => el.classList.remove('show'));
    this.cineLayer.classList.add('show');
    this.hud.setCinematic(true);
    this.weapons.setCinematic(true);
    this.player.invulnerable = Math.max(this.player.invulnerable, 0.5);
  }

  private endCinematic(runDone: boolean): void {
    const cine = this.cinematic;
    if (!cine) return;
    this.cinematic = null;
    this.cineLayer.classList.remove('show', 'paused');
    this.cineLayer.querySelectorAll('.show').forEach((el) => el.classList.remove('show'));
    this.hud.setCinematic(false);
    this.weapons.setCinematic(false);
    if (runDone) cine.onDone();
    this.updateCamera(0);
  }

  private cancelCinematic(): void {
    if (this.cinematic) this.endCinematic(false);
  }

  private updateCinematic(dt: number): void {
    const cine = this.cinematic;
    if (!cine) return;
    cine.t += dt;
    // Le joueur reste intouchable tant que la caméra n'est pas rendue.
    this.player.invulnerable = Math.max(this.player.invulnerable, 0.5);
    for (const ev of cine.events) {
      if (!ev.fired && cine.t >= ev.at) {
        ev.fired = true;
        ev.fire();
      }
    }
    if (cine.t >= cine.duration) this.endCinematic(true);
  }

  // Position de caméra sur l'axe boss → centre de l'arène : reste à l'intérieur
  // du cercle de piliers et ne traverse ni les murs ni les colonnes.
  private cineRig(center: THREE.Vector3, towardCenter: number, side: number, up: number): THREE.Vector3 {
    const dx = this.bossArenaCenter.x - center.x;
    const dz = this.bossArenaCenter.z - center.z;
    const len = Math.hypot(dx, dz);
    const nx = len > 0.001 ? dx / len : 0;
    const nz = len > 0.001 ? dz / len : -1;
    return new THREE.Vector3(
      center.x + nx * towardCenter - nz * side,
      this.bossGroundY + up,
      center.z + nz * towardCenter + nx * side,
    );
  }

  private cineLookTarget(key: CineKey, out: THREE.Vector3): THREE.Vector3 {
    if (key.look === 'boss') {
      const boss = this.enemies.getBoss();
      const p = boss ? boss.pos : this.bossArenaCenter;
      return out.set(p.x, p.y + this.bossDef.height * 0.68, p.z);
    }
    return out.copy(key.look);
  }

  private applyCinematicCamera(): void {
    const cine = this.cinematic;
    if (!cine) return;
    const u = clamp(cine.t / cine.duration, 0, 1);
    const keys = cine.keys;
    let a = keys[0]!;
    let b = keys[keys.length - 1]!;
    for (let i = 0; i < keys.length - 1; i++) {
      const k0 = keys[i]!;
      const k1 = keys[i + 1]!;
      if (u >= k0.t && u <= k1.t) {
        a = k0;
        b = k1;
        break;
      }
    }
    const span = Math.max(1e-4, b.t - a.t);
    const k = smoothstep(0, 1, clamp((u - a.t) / span, 0, 1));
    const pos = this.cineTmp.copy(a.pos).lerp(b.pos, k);
    pos.y += Math.sin(k * Math.PI) * ((a.arc ?? 0) + (b.arc ?? 0)) * 0.5;
    this.cineLookTarget(a, this.cineLookA);
    this.cineLookTarget(b, this.cineLookB);
    const look = this.cineLookA.lerp(this.cineLookB, k);
    const fov = lerp(a.fov, b.fov, k);
    this.camera.position.copy(pos);
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(look);
    const roll =
      lerp(a.roll ?? 0, b.roll ?? 0, k) +
      Math.sin(cine.t * 2.4) * (cine.kind === 'bossDeath' ? 0.006 : 0.012);
    this.camera.rotation.z += roll;
    this.fovCurrent = fov;
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
  }

  start(): void {
    if (this.raf) return;
    this.lastTime = performance.now();
    const loop = (now: number): void => {
      if (this.disposed) return;
      this.raf = requestAnimationFrame(loop);
      const raw = (now - this.lastTime) / 1000;
      this.lastTime = now;
      const dt = Math.min(0.05, Math.max(0.0001, raw));
      this.fpsFrames++;
      this.fpsTimer += raw;
      if (this.fpsTimer >= 0.5) {
        this.fps = Math.round(this.fpsFrames / this.fpsTimer);
        this.fpsMs = (this.fpsTimer / this.fpsFrames) * 1000;
        this.fpsFrames = 0;
        this.fpsTimer = 0;
      }
      if (this.state === 'playing' && !this.coop.paused) this.update(dt);
      else {
        // Même en pause/ready, les effets et la caméra restent vivants.
        this.fx.update(dt * 0.25);
        this.audio.update();
        this.updateCamera(0);
        this.updateHud(dt);
        this.coopMenuTick(dt);
      }
      this.render();
      this.input.endFrame();
    };
    this.raf = requestAnimationFrame(loop);
      // v1.33 — ouvert depuis « JOUER EN COOP » du menu principal : l'écran d'entrée s'affiche tout de suite.
    if (this.opts.coop && this.state === 'ready' && !this.coopEntryOpen) this.openCoopEntry('home');
  }

  // Modes dans l'arène (Survie, boss secret) ou salle d'entraînement : les déclencheurs du décor
  // (énigmes, secrets, checkpoints, portail, barils) ne doivent pas s'armer.
  private levelHooksOff(): boolean {
    return this.training || this.surv.active || this.secretFight || this.rift.active || this.arenaRun.active;
  }

  // Boss Rush, défi du jour, Survie, boss secret et entraînement : aucun déclencheur de niveau ne s'arme.
  private classicHooksOff(): boolean {
    return this.rush.active || this.rift.active || this.levelHooksOff();
  }

  // Nom de la famille d'arme tirée au sort pour « arme imposée » (null si le mutateur n'est pas actif).
  private forcedName(): string | null {
    return this.runMutators.includes('forced') ? weaponFamilyName(this.forcedFamily) : null;
  }

  // Noms courts des mutateurs du run, avec la famille réellement tirée pour « arme imposée ».
  private mutNamesShort(): string {
    return mutatorShortList(this.runMutators, ' + ', this.forcedName() ?? undefined);
  }

  // Annonce à l'écran de l'arme imposée tirée au sort (toast dédié + son) :
  // toujours après le dernier toast du démarrage du mode, sinon le toast suivant l'écraserait.
  private announceForcedWeapon(forced: string | null): void {
    if (!forced) return;
    this.hud.toast(`ARME IMPOSÉE — ${forced} VERROUILLÉ · BRAS LIBRE (F)`, 3);
    this.audio.play('goldSeal', { volume: 0.7, pitch: 0.8 });
  }

  // Remise à zéro commune à un niveau et à un run de Boss Rush : compte, style, boss, HUD, audio.
  private resetRunCommon(): void {
    this.cancelCinematic();
    this.cancelVictorySequence();
    this.readyLayer.style.display = 'none';
    this.chronoLayer.classList.add('hidden');
    this.chronoOpen = false;
    this.state = 'playing';
    this.input.requestLock();
    this.enemies.clear();
    this.weapons.reset();
    this.travelTime = 0;
    this.statsTimer = 0;
    this.deaths = 0;
    this.kills = 0;
    this.totalEnemies = 0;
    this.secrets = 0;
    this.secretThisRun = false;
    this.frenzyTimer = 0;
    this.points = 0;
    this.style.reset();
    this.bossDefeated = false;
    this.bossStarted = false;
    this.bossDef = BOSS_DEFS.boss;
    this.bossArenaCenter.copy(BOSS_CENTER);
    this.bossGroundY = -40;
    this.arena = { active: false, wave: 0, clearTimer: 0, spawned: false };
    this.endTimer = -1;
    this.endShown = false;
    this.levelCompleteTimer = -1;
    this.pendingComplete = null;
    this.lastKillAt = -99;
    this.multiKillCount = 0;
    this.bloodStyleTimer = 0;
    this.deathTimer = 0;
    this.deathRoll = 0;
    this.hitstop = 0;
    this.wheelOpen = false;
    this.hud.showWheel(false, this.weapons.family);
    this.hud.hideEnd();
    this.hud.hideDeath();
    this.hud.setPaused(false);
    // Rush / défi du jour : un run neuf repart sans modificateur ni médaille en attente.
    this.rush.daily = false;
    this.rush.between = -1;
    this.rush.ending = false;
    this.rush.newMedals = [];
    this.rushMods = NEUTRAL_MOD;
    // Hors entraînement par défaut : beginTraining rallume le mode après cet appel.
    this.training = false;
    this.weapons.freeMode = false;
    this.hud.setTraining(false);
    // Mutateurs, épreuve et verrou d'arme : chaque run repart neutre, les appelants appliquent ensuite leur mode.
    this.enemies.setMutators(null);
    this.player.healBlocked = false;
    this.runMutators = [];
    this.mutMult = 1;
    this.trial = null;
    this.trialHits = 0;
    this.runDamageTaken = 0;
    this.bossParries = 0;
    this.weapons.lockFamily(null);
    // Survie, boss secret, FAILLE et tirage d'arme : chaque run repart neutre, les appelants arment leur mode.
    this.surv.active = false;
    this.surv.between = -1;
    this.surv.ending = false;
    this.secretFight = false;
    this.rift.active = false;
    this.rift.ending = false;
    this.rift.shown = false;
    this.rift.between = -1;
    this.rift.endTimer = -1;
    this.rift.plan = null;
    this.arenaRun.active = false;
    this.arenaRun.ending = false;
    this.arenaRun.shown = false;
    this.arenaRun.code = '';
    this.arenaRun.seed = 0;
    this.arenaRun.plan = null;
    this.arenaRun.index = 0;
    this.arenaRun.defeated = 0;
    this.arenaRun.between = -1;
    this.arenaRun.endTimer = -1;
    this.forcedFamily = 0;
    // MIROIR : chaque nouveau run repart sans enregistreur ni fantôme ; begin() arme le niveau normal.
    this.clearMirror();
  }

  private begin(level = 0, trial: TrialId | null = null): void {
    if (this.state !== 'ready' && this.state !== 'end') return;
    // COOP : l'hôte lance la campagne classique à deux ; l'invité attend que l'hôte choisisse.
    const coopRun = this.coop.role === 'host' && this.coop.status === 'connected' && this.coopPeer?.isOpen === true;
    if (!coopRun && this.coopLocked()) return;
    if (coopRun) trial = null;
    const info = LEVELS[level] ?? LEVELS[0]!;
    // Un niveau normal coupe toujours le Boss Rush et l'entraînement.
    this.training = false;
    this.rush.active = false;
    this.rush.between = -1;
    this.rush.ending = false;
    this.currentLevel = level;
    this.readyChapter = info.chapter;
    // v1.40 : le niveau s'ouvre sur un court fondu au noir.
    this.levelFade = 1;
    // v1.42 : à la première salle d'un chapitre (hors coop, épreuve, Rush et entraînement), la caméra
    // recule puis avance, la lumière monte et le titre du chapitre s'affiche quelques secondes.
    // La mise en scène ne bloque jamais les commandes : le premier coup de feu la coupe à 0,3 s.
    const chapterStart = level === 0 || (LEVELS[level]?.chapter ?? 0) !== (LEVELS[level - 1]?.chapter ?? 0);
    const introOk = chapterStart && !coopRun && !trial && !this.rush.active && !this.training;
    this.chapterIntro = 0;
    if (introOk) {
      const chInfo = CHAPTERS[info.chapter] ?? CHAPTERS[0]!;
      this.chapterIntroDur = 2.6;
      this.chapterIntro = this.chapterIntroDur;
      this.hud.showChapterIntro(`CHAPITRE ${info.chapter + 1}`, chInfo.name, chInfo.subtitle, this.chapterIntroDur);
    } else {
      this.hud.hideChapterIntro();
    }
    this.trialPick = null;
    this.hud.setLevelLabel(`${info.code} — ${info.name} — ${info.subtitle}`);
    this.audio.init();
    this.audio.setVolumes(this.settings.volume, this.settings.musicVolume);
    this.audio.startMusic();
    this.audio.setIntensity(0);
    this.level.setActiveLevel(level);
    this.shadowDirty = true;
    this.player.reset(info.start.clone(), info.yaw);
    this.checkpointPos.copy(info.start);
    this.checkpointYaw = info.yaw;
    this.checkpointIndex = 0;
    this.elapsed = 0;
    this.nextFrenzyAt = 18 + Math.random() * 10;
    this.objective = info.objective;
    this.resetRunCommon();
    this.coopSoloTainted = false;
    // LANCE-CUIVRE : en campagne, seulement s'il a été ramassé en 7-01 ; toujours offert en coop.
    this.weapons.copperUnlocked = coopRun || this.copperSaved;
    this.level.setCopperOwned(this.weapons.copperUnlocked);
    if (coopRun) {
      // COOP : ni épreuve, ni chrono, ni NG+, ni mutateurs, ni miroir.
      this.coop.mode = 'campaign';
      this.trial = null;
      this.clearChronoMode();
      this.enemies.setNgPlus(false);
      this.enemies.setRushTier(1);
      this.enemies.setMutators(null);
      this.runMutators = [];
      this.mutMult = 1;
      this.forcedFamily = 0;
      this.weapons.lockFamily(null);
      this.clearMirror();
      this.coopHostStart('campaign', level);
    } else {
      this.enemies.setCoopSoloMode();
      // Épreuve : défi à part, hors Nouveau Jeu + et hors mutateurs (arme imposée selon l'épreuve).
      this.trial = trial;
      // Rejeu de chronos : le mode de la catégorie du record (NG+, mutateurs) est appliqué en mémoire uniquement.
      this.applyChronoMode();
      this.enemies.setNgPlus(this.ngActive() && !trial);
      this.enemies.setRushTier(1);
      this.applyRunModifiers(trial ? 'trial' : 'level');
      // MIROIR : enregistre le parcours du niveau normal et rejoue le fantôme du meilleur temps s'il existe.
      this.setupMirror(level, trial);
    }
    const levelSpawns = spawnsForLevel(level);
    this.spawnList(levelSpawns);
    // MINI-BOSS (v1.22/v1.23/v1.24) : une SENTINELLE (brute de mêlée, tireuse ou zone) garde certaines salles des chapitres 3 à 7 (hors épreuve).
    const sentinelVariant = trial ? undefined : SENTINEL_LEVELS[level];
    if (sentinelVariant) {
      const pick = levelSpawns.length > 0 ? levelSpawns[Math.floor(levelSpawns.length / 2)] : null;
      const startPos = LEVELS[level]?.start;
      const sx = pick ? pick.x + 2.2 : (startPos?.x ?? 0) + 2;
      const sy = pick ? pick.y : (startPos?.y ?? 0);
      const sz = pick ? pick.z - 1.5 : (startPos?.z ?? 0) - 8;
      this.enemies.spawn('sentinelle', new THREE.Vector3(sx, sy, sz), false, { variant: sentinelVariant });
      this.onEnemySpawned();
    }
    // BOSS DE SALLE (v1.26, trente et un gardiens en v1.82 dans ROOM_BOSSES) : un gardien court par salle, hors épreuve, Rush et défi.
    // La herse reste ouverte tant que le joueur n'entre pas dans la salle intermédiaire (updateRoomBoss).
    {
      const def = trial || this.rush.active ? null : roomBossForLevel(level);
      this.roomBoss = def ? { def, index: ROOM_BOSSES.findIndex((b) => b.id === def.id), state: 'idle' } : null;
    }
    // Seul le tout premier niveau affiche le tutoriel plein écran (pas en coop).
    if (level === 0 && !coopRun) this.hud.showTutorial(11);
    const forced = trial ? null : this.forcedName();
    const modeTag = trial
      ? ` · ÉPREUVE : ${trialDef(trial).name}`
      : this.mutMult > 1
        ? ` · MUTATEURS ×${mulTxt(this.mutMult)}${forced ? ` · ARME IMPOSÉE : ${forced}` : ''}`
        : this.ngActive()
          ? ' · NOUVEAU JEU +'
          : '';
    this.hud.toast(`NIVEAU ${info.code} — ${info.name}${modeTag}${coopRun ? ' · COOP À DEUX (HORS CLASSEMENT)' : this.mirrorGhostData ? (this.mirrorDuel ? ' · DUEL' : ' · MIROIR') : ''}`, 3);
    // « Arme imposée » : le tirage au sort est annoncé à l'écran dès le départ (en plus du carton du niveau).
    this.announceForcedWeapon(forced);
    // Carton d'introduction du niveau (le niveau 0 a déjà sa citation), avec la disposition de la salle.
    if (level === 0 && forced) {
      this.hud.dialogue(`ARME IMPOSÉE — ${forced}`, 'TIRAGE AU SORT — ARME VERROUILLÉE POUR CE NIVEAU · BRAS LIBRE (F)', 2.4);
    } else if (level !== 0) {
      if (trial) {
        const td = trialDef(trial);
        const target = trial === 'speed' ? ` · TEMPS CIBLE ${fmtTime(trialTargetTime(level))}` : '';
        this.hud.dialogue(`ÉPREUVE — ${td.name}`, `${td.desc}${target} · ${info.code} — ${info.name}`, 2.4);
      } else if (coopRun) {
        // Dialogue COOP déjà affiché par coopHostStart.
      } else {
        const layoutName = roomLayoutLabel(level);
        this.hud.dialogue(
          `${info.code} — ${info.name}`,
          `${info.subtitle}${layoutName ? ` · ${layoutName}` : ''}${this.mutMult > 1 ? ` · MUTATEURS ×${mulTxt(this.mutMult)}` : ''}${forced ? ` · ARME IMPOSÉE : ${forced}` : ''}`,
          1.8,
        );
      }
    }
  }

  // ----------------------------------------------------------------- MIROIR
  // Prépare le niveau normal : enregistreur du parcours (toujours) et relecture du fantôme
  // du meilleur temps s'il existe dans la même catégorie de records (normal, NG+, mutateurs).
  private setupMirror(level: number, trial: TrialId | null): void {
    this.clearMirror();
    if (trial) return; // les épreuves sont hors MIROIR (aucun fantôme enregistré ni rejoué)
    const category: MirrorCategory = this.ngActive() ? 'ngplus' : this.mutMult > 1 ? 'mut' : 'normal';
    this.mirrorCategory = category;
    this.mirrorLevel = level;
    this.mirrorRecorder = new GhostRecorder();
    const p = this.player;
    this.mirrorRecorder.record(0, p.pos.x, p.pos.y, p.pos.z, p.yaw, p.pitch, 0, this.weapons.family);
    // Portes du niveau (sas, arène, boss ou porte scellée) : instants de passage du fantôme pour les écarts.
    this.mirrorDoors = this.level.doorsFor(level);
    this.mirrorDoorGhostTimes = this.mirrorDoors.map(() => null);
    this.mirrorDoorIndex = 0;
    this.mirrorPrevZ = p.pos.z;
    // Rejeu CHRONOS : le fantôme du record choisi (rang #1 dans GHOST_KEY, rangs #2/#3 embarqués) est prioritaire.
    const code = this.chronoReplayGhost ?? this.ghosts[category][String(level)];
    const ghost = code ? decodeGhost(code) : null;
    if (ghost) {
      this.mirrorGhostData = ghost;
      this.mirrorTracker = new MirrorTracker(ghost);
      this.mirrorDoorGhostTimes = this.mirrorDoors.map((d) => ghostDoorCrossTime(ghost, d, MIRROR_DUEL.doorMargin));
      this.mirrorDelta = 0;
      this.mirrorOffPath = false;
      this.mirrorGhostView?.reset();
      this.mirrorGhostView?.setRival(this.mirrorDuel);
      this.mirrorGhostView?.update(ghostFrameAt(ghost, 0), 0);
      this.mirrorGhostView?.setVisible(!this.mirrorHidden);
    }
  }

  // Arrête tout ce qui touche au MIROIR (enregistreur, fantôme rejoué, brouillon en attente, portes).
  private clearMirror(): void {
    this.mirrorRecorder = null;
    this.mirrorDraft = null;
    this.mirrorFireTimer = 0;
    this.mirrorShotPulse = this.weapons.shotPulse;
    this.mirrorDoors = [];
    this.mirrorDoorGhostTimes = [];
    this.mirrorDoorIndex = 0;
    this.mirrorDoorGap = null;
    this.mirrorDoorTimer = 0;
    this.mirrorDoorSplits = [];
    this.stopMirrorPlayback();
  }

  private stopMirrorPlayback(): void {
    this.mirrorTracker = null;
    this.mirrorGhostData = null;
    this.mirrorDelta = 0;
    this.mirrorOffPath = false;
    this.mirrorDoorGap = null;
    this.mirrorDoorTimer = 0;
    this.mirrorGhostView?.reset();
    this.mirrorGhostView?.setRival(false);
    this.mirrorGhostView?.setVisible(false);
  }

  // Fin du parcours : fige l'enregistrement en brouillon ; il ne remplace le fantôme que si le temps est battu.
  private stopMirrorRecording(time: number): void {
    const rec = this.mirrorRecorder;
    if (!rec) return;
    this.mirrorRecorder = null;
    const p = this.player;
    const data = rec.finish(time, p.pos.x, p.pos.y, p.pos.z, p.yaw, p.pitch, this.mirrorActFlags(), this.weapons.family);
    if (!data) return;
    this.mirrorDraft = {
      category: this.mirrorCategory,
      level: this.mirrorLevel,
      code: encodeGhost(data),
    };
  }

  // Enregistre le brouillon comme nouveau fantôme si le temps vient d'être battu (timeRecord).
  // En NG+ avec mutateurs, un record mutateurs séparé (mutRecord) met aussi à jour le fantôme « Mutateurs ».
  // Renvoie la note de fin et les catégories dont le fantôme (GHOST_KEY) a été remplacé.
  private commitMirrorGhost(timeRecord: boolean, mutRecord = false): { note: string | null; replaced: MirrorCategory[] } {
    const draft = this.mirrorDraft;
    this.mirrorDraft = null;
    if (!draft) return { note: null, replaced: [] };
    const cats: MirrorCategory[] = [];
    if (timeRecord) cats.push(draft.category);
    if (draft.category === 'ngplus' && mutRecord) cats.push('mut');
    if (cats.length === 0) return { note: null, replaced: [] };
    const key = String(draft.level);
    let had = false;
    let next: GhostStore = { ...this.ghosts };
    for (const cat of cats) {
      had = had || Boolean(this.ghosts[cat][key]);
      next = { ...next, [cat]: { ...next[cat], [key]: draft.code } };
    }
    this.ghosts = next;
    if (!saveGhosts(this.ghosts)) return { note: MIRROR_MESSAGES.ghostNotSaved, replaced: cats };
    return { note: had ? MIRROR_MESSAGES.ghostUpdated : MIRROR_MESSAGES.ghostSaved, replaced: cats };
  }

  // Actions et états du joueur échantillonnés dans le fantôme.
  private mirrorActFlags(): number {
    const p = this.player;
    let act = 0;
    if (p.dashing) act |= MIRROR_ACT.DASH;
    if (p.sliding) act |= MIRROR_ACT.SLIDE;
    if (p.slamming) act |= MIRROR_ACT.SLAM;
    if (!p.grounded) act |= MIRROR_ACT.AIR;
    if (p.dead) act |= MIRROR_ACT.DEAD;
    if (this.mirrorFireTimer > 0) act |= MIRROR_ACT.FIRE;
    return act;
  }

  // Appelé à chaque frame de jeu : échantillonne le parcours et rejoue/compare le fantôme.
  private updateMirror(dt: number): void {
    if (this.weapons.shotPulse !== this.mirrorShotPulse) {
      this.mirrorShotPulse = this.weapons.shotPulse;
      this.mirrorFireTimer = 0.12;
    }
    this.mirrorFireTimer = Math.max(0, this.mirrorFireTimer - dt);
    // Bandeau d'écart aux portes : s'efface après quelques secondes.
    if (this.mirrorDoorTimer > 0) {
      this.mirrorDoorTimer = Math.max(0, this.mirrorDoorTimer - dt);
      if (this.mirrorDoorTimer === 0) this.mirrorDoorGap = null;
    }
    const p = this.player;
    if (this.mirrorRecorder) {
      this.mirrorRecorder.record(this.elapsed, p.pos.x, p.pos.y, p.pos.z, p.yaw, p.pitch, this.mirrorActFlags(), this.weapons.family);
    }
    if (this.mirrorGhostData && this.mirrorTracker) {
      this.mirrorGhostView?.update(ghostFrameAt(this.mirrorGhostData, this.elapsed), dt);
      this.mirrorGhostView?.setVisible(!this.mirrorHidden && (this.state === 'playing' || this.state === 'paused'));
      const progress = this.mirrorTracker.track(this.elapsed, p.pos.x, p.pos.z);
      this.mirrorDelta = progress.delta;
      this.mirrorOffPath = progress.offPath;
    }
    // Écarts aux portes : même sans fantôme (ou avec un fantôme incomplet), on avance dans la liste.
    this.checkMirrorDoors(p.pos.x, p.pos.z);
    this.mirrorPrevZ = p.pos.z;
  }

  // Franchissement de porte (z descendant, dans l'embrasure) : compare l'instant du joueur à celui
  // où le fantôme est passé par la même porte (instant interpolé ghostDoorCrossTime).
  private checkMirrorDoors(x: number, z: number): void {
    const doors = this.mirrorDoors;
    while (this.mirrorDoorIndex < doors.length) {
      const door = doors[this.mirrorDoorIndex]!;
      if (z > door.z) break;
      const prevZ = this.mirrorPrevZ;
      const crossed = prevZ > door.z && Math.abs(x - door.x) <= door.halfWidth + MIRROR_DUEL.doorMargin;
      if (crossed && this.mirrorGhostData) {
        const ghostT = this.mirrorDoorGhostTimes[this.mirrorDoorIndex];
        if (ghostT !== null && ghostT !== undefined) {
          const delta = ghostT - this.elapsed;
          this.mirrorDoorGap = { label: door.label, delta };
          this.mirrorDoorTimer = MIRROR_DUEL.doorDuration;
          if (this.mirrorDoorSplits.length < 8) this.mirrorDoorSplits.push({ label: door.label, delta });
        }
      }
      this.mirrorDoorIndex++;
    }
  }

  // Note de fin : « ÉCARTS AUX PORTES : PORTE DU SAS AVANCE +0,8 S · PORTE SCELLÉE RETARD −0,4 S ».
  private mirrorDoorSplitNote(): string {
    if (this.mirrorDoorSplits.length === 0) return '';
    const parts = this.mirrorDoorSplits.map((s) => `${s.label} ${mirrorDeltaInfo(s.delta).text}`);
    return `${MIRROR_MESSAGES.doorNotePrefix} : ${parts.join(' · ')}`;
  }

  // Bouton du HUD ou touche H : masque / affiche le fantôme (préférence mémorisée).
  private toggleMirrorGhost(): void {
    if (!this.mirrorGhostData) return;
    this.mirrorHidden = !this.mirrorHidden;
    this.saveMirrorPrefs();
    this.mirrorGhostView?.setVisible(!this.mirrorHidden);
    this.hud.toast(this.mirrorHidden ? MIRROR_MESSAGES.hidden : MIRROR_MESSAGES.shown, 1.4);
    this.hud.update(this.buildHudState(), 0);
  }

  // DUEL : la pause transforme le fantôme en rival visible (même catégorie de records que le fantôme rejoué).
  // Les préférences tiennent dans MIRROR_KEY ({ hidden, duel }) : aucune autre sauvegarde n'est touchée.
  private toggleMirrorDuel(): void {
    if (!this.mirrorGhostData) return;
    this.mirrorDuel = !this.mirrorDuel;
    if (this.mirrorDuel && this.mirrorHidden) this.mirrorHidden = false; // le rival du duel est visible : on le réaffiche
    this.saveMirrorPrefs();
    this.mirrorGhostView?.setRival(this.mirrorDuel);
    this.mirrorGhostView?.setVisible(!this.mirrorHidden && (this.state === 'playing' || this.state === 'paused'));
    this.hud.toast(this.mirrorDuel ? MIRROR_DUEL.toastOn : MIRROR_DUEL.toastOff, 2);
    this.hud.update(this.buildHudState(), 0);
  }

  private saveMirrorPrefs(): void {
    saveMirrorPrefs({ hidden: this.mirrorHidden, duel: this.mirrorDuel });
  }

  // Résumé des fantômes d'un niveau pour l'infobulle du menu.
  private ghostSummary(level: number): string {
    const parts: string[] = [];
    for (const cat of ['normal', 'ngplus', 'mut'] as const) {
      const code = this.ghosts[cat][String(level)];
      const g = code ? decodeGhost(code) : null;
      if (g) parts.push(`${CHRONO_LABELS[cat] === 'MUTATEURS' ? 'Mutateurs' : CHRONO_LABELS[cat] === 'NG+' ? 'NG+' : 'Normal'} ${fmtTime(g.duration)}`);
    }
    return parts.length > 0 ? `fantôme MIROIR (${parts.join(', ')})` : 'aucun fantôme MIROIR';
  }

  // ----------------------------------------------------------------- CHRONOS
  // Reprend les meilleurs temps des sauvegardes existantes (progressions normale, NG+ et mutateurs)
  // comme premier record du chronos quand la catégorie n'a encore aucun temps : aucune donnée perdue.
  private syncChronosFromProgress(): void {
    let store = this.chronos;
    const sources: [ChronoCategory, ProgressMap][] = [
      ['normal', this.progress],
      ['ngplus', this.ngProgress],
      ['mut', this.mutProgress],
    ];
    for (const [cat, map] of sources) {
      for (const [key, rec] of Object.entries(map)) {
        if (!/^\d+$/.test(key)) continue;
        const existing = store[cat][key];
        if (existing && existing.length > 0) continue;
        const time = rec.bestTime && rec.bestTime > 0 ? Math.min(rec.time, rec.bestTime) : rec.time;
        if (!(time > 0)) continue;
        const grade = /^[PSABCD]$/.test(rec.grade) ? rec.grade : 'D';
        const entry: ChronoEntry = { time, grade, date: 0 };
        store = { ...store, [cat]: { ...store[cat], [key]: [entry] } };
      }
    }
    if (store !== this.chronos) {
      this.chronos = store;
      this.persistChronos();
    }
  }

  private persistChronos(): void {
    if (saveChronos(this.chronos)) return;
    // Stockage plein : on garde le tableau des temps et on retire les fantômes #2 / #3 pour qu'il soit sauvé.
    saveChronos(stripChronoGhosts(this.chronos));
  }

  // Enregistre un run terminé dans le top 3 de sa catégorie (mêmes catégories que le fantôme : normal, NG+, mutateurs).
  private recordChrono(
    category: ChronoCategory,
    level: number,
    time: number,
    grade: string,
    runGhost: string | null,
    newBestGhost: boolean,
    prevGhost: string | null,
    extra: { mutators?: MutatorId[]; ng?: boolean } = {},
  ): void {
    const res = recordChronoRun(this.chronos, category, level, {
      time,
      grade,
      date: Date.now(),
      ghost: runGhost,
      newBestGhost,
      prevGhost,
      mutators: extra.mutators,
      ng: extra.ng,
    });
    if (!res.changed) return;
    this.chronos = res.store;
    this.persistChronos();
  }

  // Enregistre un run terminé dans le chronos de sa ou ses catégories (mêmes règles que les records :
  // normal, NG+, mutateurs ; un run NG+ avec mutateurs s'enregistre dans NG+ et dans MUTATEURS).
  private recordChronosForRun(
    level: number,
    time: number,
    grade: string,
    opts: { ngOn: boolean; withMutators: boolean; replaced: MirrorCategory[]; runGhost: string | null; prevGhosts: Record<MirrorCategory, string | null> },
  ): void {
    const { ngOn, withMutators, replaced, runGhost, prevGhosts } = opts;
    if (!ngOn && !withMutators) {
      this.recordChrono('normal', level, time, grade, runGhost, replaced.includes('normal'), prevGhosts.normal);
      return;
    }
    if (ngOn) {
      this.recordChrono(
        'ngplus',
        level,
        time,
        grade,
        runGhost,
        replaced.includes('ngplus'),
        prevGhosts.ngplus,
        withMutators ? { mutators: this.runMutators.slice(), ng: true } : {},
      );
    }
    if (withMutators) {
      this.recordChrono('mut', level, time, grade, runGhost, replaced.includes('mut'), prevGhosts.mut, {
        mutators: this.runMutators.slice(),
        ng: ngOn ? true : undefined,
      });
    }
  }

  // Rejeu de chronos : le mode forcé (NG+, mutateurs) vit EN MÉMOIRE uniquement ; il est rendu au menu.
  private applyChronoMode(): void {
    if (!this.chronoMode) return;
    if (!this.modeBeforeChrono) this.modeBeforeChrono = { ngPlus: this.ngPlus, mutators: this.mutators.slice() };
    this.ngPlus = this.chronoMode.ngPlus;
    this.mutators = this.chronoMode.mutators.slice();
  }

  private clearChronoMode(): void {
    if (this.modeBeforeChrono) {
      this.ngPlus = this.modeBeforeChrono.ngPlus;
      this.mutators = this.modeBeforeChrono.mutators.slice();
    }
    this.chronoMode = null;
    this.modeBeforeChrono = null;
    this.chronoReplayGhost = null;
  }

  private openChronos(): void {
    if (this.state !== 'ready') return;
    this.audio.play('click', { volume: 0.8, pitch: 1.1 });
    this.chronoOpen = true;
    this.chronoChapter = Math.max(0, Math.min(CHAPTERS.length - 1, this.readyChapter));
    this.renderChronos();
  }

  private closeChronos(): void {
    this.chronoOpen = false;
    this.chronoLayer.classList.add('hidden');
    this.chronoLayer.innerHTML = '';
    this.audio.play('click', { volume: 0.7, pitch: 0.9 });
    if (this.state === 'ready') this.renderReady();
  }

  // Écran CHRONOS : les 3 meilleurs temps de chaque niveau par catégorie (normal, NG+, mutateurs),
  // avec le rang obtenu et un bouton pour rejouer le fantôme de chaque record.
  private renderChronos(): void {
    if (!this.chronoOpen || this.state !== 'ready') return;
    const cat = this.chronoCat;
    const chapter = Math.max(0, Math.min(CHAPTERS.length - 1, this.chronoChapter));
    const catLabel = CHRONO_LABELS[cat];
    const levels = LEVELS.filter((l) => l.chapter === chapter);
    const totals: Record<ChronoCategory, number> = { normal: 0, ngplus: 0, mut: 0 };
    for (const c of CHRONO_CATEGORIES) totals[c] = countChronoRecords(this.chronos, c);
    const rows = levels
      .map((l) => {
        const entries = this.chronos[cat][String(l.index)] ?? [];
        const best = this.ghosts[cat][String(l.index)];
        const ghostBadge = best && decodeGhost(best) ? '<span class="chrono-badge" title="Fantôme MIROIR disponible pour le rang #1 de cette catégorie">◈ FANTÔME</span>' : '';
        const lines = Array.from({ length: CHRONO_LIMIT }, (_, i) => {
          const rank = i + 1;
          const e = entries[i];
          if (!e) {
            return `<div class="chrono-row is-empty" data-chrono-rank="${rank}"><span class="chrono-rank">#${rank}</span><span class="chrono-time">—</span><span class="chrono-grade">—</span><span class="chrono-meta">AUCUN TEMPS</span></div>`;
          }
          const code = chronoEntryGhost(e, rank, best);
          const playable = Boolean(code && decodeGhost(code));
          const mutTxt = e.mutators && e.mutators.length > 0
            ? `MUTATEURS : ${e.mutators.map((id) => MUTATORS.find((m) => m.id === id)?.name ?? id.toUpperCase()).join(' + ')}`
            : '';
          const metaParts = [mutTxt, e.ng ? 'NOUVEAU JEU +' : '', e.date > 0 ? '' : 'ANCIEN RECORD'].filter(Boolean);
          const replay = playable
            ? `<button type="button" class="btn chrono-replay" data-chrono-replay="${rank}" title="Rejouer le niveau ${l.code} en ${catLabel} contre le fantôme de ce record (duel activé, catégorie respectée)">▶ ${MIRROR_MESSAGES.chronoReplay}</button>`
            : `<span class="chrono-noghost" title="Le fantôme de ce record n'est pas disponible.">${MIRROR_MESSAGES.chronoNoGhost}</span>`;
          return `<div class="chrono-row${playable ? ' has-ghost' : ''}" data-chrono-rank="${rank}" data-chrono-time="${e.time.toFixed(2)}" data-chrono-grade="${e.grade}" data-chrono-ghost="${playable ? 'ok' : 'none'}">
            <span class="chrono-rank">#${rank}</span>
            <b class="chrono-time">${fmtTime(e.time)}</b>
            <span class="chrono-grade grade-${e.grade}" title="Rang obtenu à ce record">${e.grade}</span>
            <span class="chrono-meta">${metaParts.join(' · ')}</span>
            ${replay}
          </div>`;
        }).join('');
        return `<div class="chrono-level${entries.length > 0 ? ' has-records' : ''}" data-chrono-level="${l.index}" data-chrono-count="${entries.length}">
          <div class="chrono-level-head"><span class="chrono-code">${l.code}</span><b class="chrono-name">${l.name}</b><span class="chrono-sub">${l.subtitle}</span>${ghostBadge}</div>
          <div class="chrono-rows">${lines}</div>
        </div>`;
      })
      .join('');
    const catTabs = MIRROR_CATEGORIES.map(
      (c) => `<button type="button" class="menu-tab chrono-tab${c.id === cat ? ' active' : ''}" data-chrono-tab="${c.id}">${c.label} <span class="tab-count">${totals[c.id]}</span></button>`,
    ).join('');
    const chTabs = CHAPTERS.map(
      (c) => `<button type="button" class="menu-tab chrono-tab${c.id === chapter ? ' active' : ''}${c.id === PANTHEON_CHAPTER ? ' ch5' : ''}" data-chrono-chapter="${c.id}">CHAPITRE ${c.id + 1} — ${c.name}</button>`,
    ).join('');
    this.chronoLayer.innerHTML = `
      <div class="menu chrono-menu">
        <p class="end-kicker">SECTION 02 — RECORDS PERSONNELS PAR NIVEAU · TOP ${CHRONO_LIMIT} PAR CATÉGORIE · REJOUER LE FANTÔME D’UN RECORD</p>
        <h2>CHRONOS</h2>
        <p class="chrono-lead">Les <b>${CHRONO_LIMIT} meilleurs temps</b> de chaque niveau, catégorie par catégorie : <b>NORMAL</b>, <b>NG+</b> et <b>MUTATEURS</b> (les mêmes catégories que le fantôme MIROIR et le DUEL). Chaque ligne donne le temps, le rang obtenu et le fantôme du record ; <b>▶ ${MIRROR_MESSAGES.chronoReplay}</b> relance le niveau dans cette catégorie, en DUEL, sans écrire dans les sauvegardes des autres modes.</p>
        <div class="menu-tabs chrono-cats" data-chrono-tabs>${catTabs}</div>
        <div class="menu-tabs chrono-chapters">${chTabs}</div>
        <div class="chrono-list" data-chrono-list data-chrono-category="${cat}">${rows}</div>
        <p class="chrono-foot">Stockage : <code>${CHRONO_KEY}</code> (temps, notes, dates et fantômes #2/#3 ; le fantôme #1 reste dans <code>bloodisfuel.ghost.v1</code>) · ${totals.normal} TEMPS NORMAL · ${totals.ngplus} TEMPS NG+ · ${totals.mut} TEMPS MUTATEURS · EFFACÉS PAR RÉINITIALISER LA SAUVEGARDE.</p>
        <div class="menu-actions">
          <button type="button" class="btn btn-ghost" data-chrono-close>RETOUR AU MENU</button>
        </div>
      </div>`;
    this.chronoLayer.classList.remove('hidden');
    this.chronoLayer.querySelectorAll<HTMLElement>('[data-chrono-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.chronoTab as ChronoCategory;
        if (!CHRONO_CATEGORIES.includes(id)) return;
        this.chronoCat = id;
        this.audio.play('click', { volume: 0.8, pitch: 1.2 });
        this.renderChronos();
      });
    });
    this.chronoLayer.querySelectorAll<HTMLElement>('[data-chrono-chapter]').forEach((el) => {
      el.addEventListener('click', () => {
        this.chronoChapter = Number(el.dataset.chronoChapter ?? 0);
        this.audio.play('click', { volume: 0.8, pitch: 1.2 });
        this.renderChronos();
      });
    });
    this.chronoLayer.querySelectorAll<HTMLElement>('[data-chrono-close]').forEach((el) => {
      el.addEventListener('click', () => this.closeChronos());
    });
    this.chronoLayer.querySelectorAll<HTMLElement>('[data-chrono-replay]').forEach((el) => {
      el.addEventListener('click', () => {
        const card = el.closest<HTMLElement>('[data-chrono-level]');
        if (!card) return;
        this.replayChrono(this.chronoCat, Number(card.dataset.chronoLevel ?? 0), Number(el.dataset.chronoReplay ?? 0));
      });
    });
  }

  // Rejeu d'un fantôme de record depuis l'écran CHRONOS : la catégorie du record fixe le mode du run
  // (normal, NG+ ou mutateurs) EN MÉMOIRE seulement ; le duel est activé (préférence MIROIR uniquement).
  private replayChrono(category: ChronoCategory, level: number, rank: number): void {
    if (this.state !== 'ready') return;
    const entry = this.chronos[category][String(level)]?.[rank - 1];
    const info = LEVELS[level];
    if (!entry || !info) return;
    const code = chronoEntryGhost(entry, rank, this.ghosts[category][String(level)]);
    const ghost = code ? decodeGhost(code) : null;
    if (!ghost) {
      this.hud.toast(MIRROR_MESSAGES.chronoNoGhost, 2.4);
      return;
    }
    const known = Array.isArray(entry.mutators) ? entry.mutators.filter((id): id is MutatorId => MUTATORS.some((m) => m.id === id)) : [];
    // Un record MUTATEURS accompli en NG+ + mutateurs garde le NG+ (entry.ng) : mêmes conditions que le record.
    const ngPlus = category === 'ngplus' || (category === 'mut' && entry.ng === true);
    let mutators: MutatorId[] = [];
    if (category === 'mut' || known.length > 0) {
      mutators = known.length > 0 ? known : category === 'mut' ? (this.mutators.length > 0 ? this.mutators.slice() : ['fast']) : [];
    }
    this.chronoMode = { ngPlus, mutators };
    this.modeBeforeChrono = null;
    // Le fantôme rejoué est exactement celui du record choisi (rang #1, #2 ou #3), pas seulement le #1.
    this.chronoReplayGhost = code ?? null;
    // Le duel fait partie du rejeu : rival visible, fantôme de la même catégorie que le record.
    this.mirrorDuel = true;
    this.mirrorHidden = false;
    this.saveMirrorPrefs();
    this.chronoOpen = false;
    this.chronoLayer.classList.add('hidden');
    this.chronoLayer.innerHTML = '';
    const mutTxt = mutators.length > 0 ? ` · MUTATEURS (${mutatorShortList(mutators)})` : '';
    const catTxt = category === 'ngplus' ? 'NG+ (NOUVEAU JEU +)' : category === 'mut' ? `MUTATEURS${ngPlus ? ' · NOUVEAU JEU +' : ''}` : 'NORMAL';
    this.audio.play('click', { volume: 0.85, pitch: 1.15 });
    this.begin(level, null);
    // Toast du rejeu affiché APRÈS begin() : il reste visible (sinon le toast du niveau l'écrase dans la même frame).
    this.hud.toast(`◆ CHRONOS — REJOUER LE FANTÔME #${rank} · ${info.code} ${fmtTime(entry.time)} · ${catTxt}${mutTxt} · DUEL ACTIVÉ`, 3.2);
  }

  // Applique les mutateurs (ou les règles de l'épreuve) au run : ennemis, soins, verrou d'arme, multiplicateur de score.
  private applyRunModifiers(
    kind: 'level' | 'rush' | 'daily' | 'trial' | 'survival' | 'secret' | 'rift' | 'arena',
    override?: { ids?: MutatorId[]; forcedRng?: () => number },
  ): void {
    const ids: MutatorId[] =
      kind === 'arena'
        ? (override?.ids ?? [])
        : kind === 'daily' || kind === 'trial' || kind === 'secret' || kind === 'rift'
          ? []
          : this.mutators;
    this.runMutators = ids.slice();
    const fast = ids.includes('fast');
    const enraged = ids.includes('enraged');
    this.enemies.setMutators(
      fast || enraged
        ? {
            speed: fast ? MUTATOR_EFFECTS.fastSpeed : 1,
            bossRate: enraged ? MUTATOR_EFFECTS.enragedBossRate : 1,
            enrageAt: enraged ? MUTATOR_EFFECTS.enragedAt : 0.2,
          }
        : null,
    );
    this.player.healBlocked = ids.includes('noheal');
    // « Arme imposée » : une famille d'arme est tirée au sort au début du run (6 familles), puis verrouillée.
    // L'épreuve « corps à corps » verrouille le bras à la place.
    let lock: number | null = null;
    this.forcedFamily = 0;
    if (kind === 'trial' && this.trial === 'melee') {
      lock = ARM_FAMILY;
    } else if (ids.includes('forced')) {
      this.forcedFamily = rollForcedFamily(override?.forcedRng);
      lock = this.forcedFamily;
    }
    this.weapons.lockFamily(lock);
    this.mutMult = mutatorMultiplier(ids, kind === 'rush' || kind === 'arena', kind === 'survival');
  }

  private handleGlobalKey(e: KeyboardEvent): void {
    if (e.code === 'Escape' && this.state === 'paused') {
      e.preventDefault();
      this.resume();
      return;
    }
    if (e.code === 'Tab') {
      // Champ de saisie du menu (code de FAILLE) : Tab garde son rôle de navigation clavier.
      const ae = document.activeElement;
      if (ae instanceof HTMLInputElement || ae instanceof HTMLTextAreaElement || ae instanceof HTMLSelectElement) return;
      e.preventDefault();
      if (this.state === 'playing') this.toggleStats();
      else if (this.state === 'paused') this.resume();
      return;
    }
    if (e.code === SHORTCUT_CODES.pause && this.state === 'playing') {
      this.pause();
    }
  }

  private toggleStats(): void {
    if (this.state === 'playing') {
      this.pause();
      this.hud.openPauseTab('stats');
    } else if (this.state === 'paused') {
      this.resume();
    }
  }

  pause(): void {
    if (this.state !== 'playing') return;
    // COOP : pas de pause solo (le monde de l'hôte ne s'arrête pas) ; les overlays coop gèrent la pause.
    if (this.coop.active) {
      this.hud.toast('PAUSE INDISPONIBLE EN COOP', 1.6);
      return;
    }
    this.state = 'paused';
    if (this.cinematic) this.cineLayer.classList.add('paused');
    // Boss Rush, défi du jour, Survie, boss secret et FAILLE : « RECOMMENCER LE RUN » relance le run en cours
    // (le bouton « RECOMMENCER LE NIVEAU » n'a pas de sens dans ces modes).
    const runMode = this.rush.active || this.surv.active || this.secretFight || this.rift.active || this.arenaRun.active;
    this.hud.setPauseRestart(!runMode, runMode);
    this.hud.setPaused(true);
    this.audio.setPaused(true);
    this.input.releaseLock();
  }

  // Pause d'un run (Boss Rush, défi du jour, Survie, boss secret, FAILLE) : « RECOMMENCER LE RUN » relance
  // le run en cours depuis le début (même graine pour la FAILLE), sans quitter vers le site.
  private restartRun(): void {
    if (this.state !== 'paused') return;
    const lateLevel = Boolean(this.rush.active || this.surv.active || this.secretFight || this.rift.active || this.arenaRun.active);
    if (!lateLevel) {
      this.opts.onRestart();
      return;
    }
    if (this.secretFight && !this.museumCounts().complete) {
      this.returnToReady();
      return;
    }
    const wasArena = this.arenaRun.active;
    const arenaCodeNow = this.arenaRun.code;
    const wasRift = this.rift.active;
    const riftCode = this.rift.code;
    const riftTierNow = this.rift.tier;
    const wasSurv = this.surv.active;
    const wasSecret = this.secretFight;
    const wasDaily = this.rush.active && this.rush.daily;
    const wasRush = this.rush.active && !this.rush.daily;
    // Retour à l'état « prêt » : les begin… relancent proprement le même mode.
    this.state = 'ready';
    this.cineLayer.classList.remove('paused');
    this.hud.setPaused(false);
    this.audio.setPaused(false);
    this.hud.hideEnd();
    this.rush.active = false;
    this.rush.between = -1;
    this.rush.ending = false;
    this.surv.active = false;
    this.surv.between = -1;
    this.surv.ending = false;
    this.secretFight = false;
    this.rift.active = false;
    this.arenaRun.active = false;
    this.arenaRun.ending = false;
    this.arenaRun.shown = false;
    this.arenaRun.between = -1;
    this.arenaRun.endTimer = -1;
    this.arenaRun.plan = null;
    this.training = false;
    if (wasArena) this.beginArena(arenaCodeNow);
    else if (wasRift) this.beginRift(riftCode, riftTierNow);
    else if (wasSurv) this.beginSurvival();
    else if (wasSecret) this.beginSecretBoss();
    else if (wasDaily) this.beginDaily();
    else if (wasRush) this.beginRush();
  }

  private pauseKeepTab(tab: 'main' | 'settings' | 'controls' | 'stats'): void {
    this.pause();
    this.hud.openPauseTab(tab);
  }

  resume(): void {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.cineLayer.classList.remove('paused');
    this.hud.setPaused(false);
    this.audio.setPaused(false);
    this.input.requestLock();
  }

  private toggleFullscreen(): void {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    } else {
      void document.documentElement.requestFullscreen().catch(() => undefined);
    }
  }

  private applySettings(next: Settings): void {
    this.settings = next;
    saveSettings(next);
    this.audio.setVolumes(next.volume, next.musicVolume);
    this.input.setSettings(next);
    this.player.setSettings(next);
    this.hud.setSettings(next);
    this.applyQuality(next.quality);
    this.camera.fov = next.fov;
    this.camera.updateProjectionMatrix();
    this.fovCurrent = next.fov;
    this.applyMotionPref();
  }

  // Qualité graphique : post-traitement, particules, matériaux du niveau, ombres et reflets.
  private applyQuality(q: QualityLevel): void {
    this.post.setQuality(q);
    this.fx.setQuality(q, this.post.getRenderQuality());
    this.level.setQuality(q);
    const hi = q === 'high';
    if (this.renderer.shadowMap.enabled !== hi) {
      this.renderer.shadowMap.enabled = hi;
      this.renderer.shadowMap.needsUpdate = true;
      // three.js recalcule seul les programmes concernés (l'état des lumières change avec les ombres).
    }
    // v1.35 : passage en HAUTE (ou retour) → la carte d'ombre est recuite une fois.
    this.shadowDirty = true;
    this.dirLight.castShadow = hi;
    this.dirLight.intensity = this.ambience.dirInt * (hi ? 1.55 : 1);
    this.rim.intensity = this.ambience.rimInt * (hi ? 1.3 : 1);
    this.scene.environmentIntensity = hi ? 1.0 : 0.72;
    // v1.46 : particules d'air (braises, poussière, moucherons) coupées en qualité BAS (aucun coût).
    this.air.points.visible = q !== 'low';
  }

  // Ambiance du chapitre courant : lumières, brouillard, dôme, reflets PBR et étalonnage.
  // v1.47 (lot 3) : l'argument est un index d'ambiance (chapitre 0..6, ou 7 et 8 pour les deux
  // ambiances neuves des chapitres 1 à 4) ; voir ambienceIndexForLevel.
  private applyAmbience(idx: number): void {
    idx = Math.max(0, Math.min(CHAPTER_AMBIENCE.length - 1, idx));
    if (idx === this.ambienceChapter) return;
    this.ambienceChapter = idx;
    const amb = CHAPTER_AMBIENCE[idx]!;
    this.ambience = amb;
    this.ambient.color.set(amb.ambient);
    this.ambient.intensity = amb.ambientInt;
    this.hemi.color.set(amb.hemiSky);
    this.hemi.groundColor.set(amb.hemiGround);
    this.hemi.intensity = amb.hemiInt;
    this.dirLight.color.set(amb.dirColor);
    this.dirLight.intensity = amb.dirInt * (this.settings.quality === 'high' ? 1.55 : 1);
    this.rim.color.set(amb.rimColor);
    this.rim.intensity = amb.rimInt * (this.settings.quality === 'high' ? 1.3 : 1);
    this.lamp.color.set(amb.lampColor);
    this.lamp.intensity = amb.lampInt;
    const fog = this.scene.fog as THREE.FogExp2;
    fog.color.set(amb.fog);
    fog.density = amb.fogDensity;
    this.scene.background = new THREE.Color(amb.bg);
    this.skyDome.setAmbience(amb);
    this.air.setAmbience(amb);
    this.mist.setAmbience(amb);
    this.post.setMood(amb.mood);
    // v1.39 : les reflets de l'arme suivent la lumière du chapitre (clé + contre-jour).
    setWeaponAmbience(amb.dirColor, clamp(0.6 + amb.dirInt * 0.05, 0.65, 1.15), amb.rimColor);
    // Environnement PBR (reflets des métaux) régénéré pour la palette du chapitre.
    const nextEnv = makeEnvironment(this.renderer, amb);
    const oldEnv = this.envRT;
    this.envRT = nextEnv;
    this.scene.environment = nextEnv.texture;
    this.scene.environmentIntensity = this.settings.quality === 'high' ? 1.0 : 0.72;
    if (oldEnv) oldEnv.dispose();
  }

  // Mouvements réduits : réglage du joueur ou préférence système (les deux se cumulent).
  private applyMotionPref(): void {
    const reduce = this.settings.reducedMotion || this.prefersReducedMotion.matches;
    this.player.motionReduced = reduce;
    this.container.classList.toggle('reduced-motion', reduce);
  }

  private resize(): void {
    const w = this.container.clientWidth || 960;
    const h = this.container.clientHeight || 540;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.post.resize(w, h);
    this.weapons.setViewport(w, h);
    this.hud.resize();
  }

  // -------------------------------------------------------------- événements
  private onQuote(): void {
    this.hud.quote(['MANKIND IS DEAD.', 'BLOOD IS FUEL.', 'HELL IS FULL.'], 4.5);
  }

  private onRoom1(): void {
    this.objective = 'TUER POUR SURVIVRE. LE SANG EST TON CARBURANT.';
    this.spawnList([
      { type: 'filth', x: -5, y: 0, z: -6 },
      { type: 'filth', x: 5, y: 0, z: -8 },
      { type: 'filth', x: -3, y: 0, z: -15 },
      { type: 'filth', x: 4, y: 0, z: -17 },
      { type: 'stray', x: -9, y: 0, z: -20 },
      { type: 'stray', x: 9, y: 0, z: -13 },
    ]);
    this.hud.toast('SALLE 1 — APPRENDS LA SOIF', 2.5);
  }

  private onRoom2(): void {
    this.objective = 'VISE EN L’AIR — LA FACE EST SA FAIBLESSE.';
    this.spawnList([{ type: 'malicious', x: 0, y: 3, z: -48 }]);
    this.hud.toast('SALLE VERTICALE — SAUT MURAL', 2.5);
  }

  private onCheckpoint(index: number, pos: THREE.Vector3, yaw: number): void {
    if (this.rush.active) return;
    this.checkpointPos.copy(pos);
    this.checkpointYaw = yaw;
    this.checkpointIndex = index;
    this.player.heal(20);
    this.hud.toast(`CHECKPOINT ${index + 1} ACTIF`, 2);
    this.audio.play('pickup', { volume: 0.8 });
  }

  private onSecret(): void {
    if (this.rush.active) return;
    this.secrets++;
    this.secretThisRun = true;
    this.awardPoints(SECRET_REGISTRE_POINTS);
    this.style.add(STYLE_GAIN.secret);
    this.hud.toast('SECRET TROUVÉ — REGISTRE DE LA MINE', 3);
    this.hud.quote(['REGISTRE 09 : « ELLE BOIT, ET ELLE CHANTE. »', '', 'OBJET DE LORE RÉCUPÉRÉ'], 4);
    this.audio.play('pickup', { volume: 1 });
  }

  // Tous les crânes d'or du jeu sont réunis (récompense « CHASSEUR D'OR » : toast, menu, écran de fin).
  private goldenHunter(extra = 0): boolean {
    return this.secretsFound() + extra >= this.secretLevelCount();
  }

  // LANCE-CUIVRE ramassé sur le socle de la salle cachée du 7-01 (v1.25) : déblocage permanent.
  private onWeaponPickup(weapon: 'copper'): void {
    if (this.rush.active || this.training) return;
    if (weapon !== 'copper') return;
    if (this.copperSaved) {
      this.weapons.unlockCopper(true);
      this.hud.toast('LANCE-CUIVRE — DÉJÀ EN TA POSSESSION', 2);
      return;
    }
    this.copperSaved = true;
    saveCopperUnlocked(true);
    this.weapons.unlockCopper(true);
    this.hud.toast('LANCE-CUIVRE DÉBLOQUÉ — TOUCHE 6', 3.2);
    this.hud.dialogue('LANCE-CUIVRE', 'TROIS MODES : FER CHAUD · COULÉE (CHARGÉ, PERCE) · MARÉE DE FONTE (ZONE) · RAPPUIE SUR 6', 3);
    this.audio.play('pickup', { volume: 1, pitch: 0.9 });
    this.audio.play('goldSeal', { volume: 0.7, pitch: 1.1 });
    this.fx.ring(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.2, this.player.pos.z), 3.2);
    this.fx.sparks(this.player.pos.clone().setY(this.player.pos.y + 1.4), new THREE.Vector3(0, 1, 0), 22, 0xffb050);
    this.awardPoints(500);
  }

  // Crâne d'or ramassé sur la plateforme secrète d'une zone procédurale.
  private onCollectible(level: number): void {
    if (this.rush.active) return;
    if (level !== this.currentLevel) return;
    this.secrets++;
    this.secretThisRun = true;
    this.awardPoints(GOLDEN_SKULL_POINTS);
    this.style.add(STYLE_GAIN.goldenSkull);
    this.hud.toast('CRÂNE D’OR — SECRET TROUVÉ (+1000)', 3);
    this.audio.play('pickup', { volume: 1, pitch: 1.2 });
    this.audio.play('goldSeal', { volume: 0.7, pitch: 1.25 });
    this.fx.ring(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.2, this.player.pos.z), 3.2);
    // 37e crâne : la chasse est complète (confirmation aussi à l’écran de fin et au menu).
    const total = this.secretLevelCount();
    const alreadySecret = Boolean(
      this.progress[String(level)]?.secret || this.ngProgress[String(level)]?.secret || this.mutProgress[String(level)]?.secret,
    );
    if (!alreadySecret && this.goldenHunter(1)) {
      this.hud.toast(`CHASSEUR D’OR — ${total}/${total} CRÂNES D’OR TROUVÉS !`, 4);
      this.audio.play('goldFanfare', { volume: 1 });
      this.style.add(STYLE_GAIN.goldenHunter);
    }
  }

  // Indice affiché une fois quand le joueur approche d'un crâne verrouillé.
  private onSecretHint(level: number, kind: SecretKind): void {
    if (this.rush.active) return;
    if (level !== this.currentLevel) return;
    const text =
      kind === 'cage'
        ? 'CRÂNE SCELLÉ — ABATS LES TROIS SCEAUX DORÉS'
        : kind === 'caisse'
          ? 'CRÂNE ENFERMÉ — BRISE LA CAISSE DORÉE'
          : '';
    if (!text) return;
    this.hud.toast(text, 3);
    this.audio.play('click', { volume: 0.8, pitch: 0.7 });
  }

  private onSecretSeal(level: number, hits: number, total: number, kind: 'seal' | 'crate'): void {
    if (this.rush.active) return;
    if (level !== this.currentLevel) return;
    this.hud.toast(`${kind === 'crate' ? 'CAISSE DORÉE' : 'SCEAU DORÉ'} ${hits}/${total}`, 1.8);
    this.audio.play('goldSeal', { volume: 0.9 });
    this.style.add(STYLE_GAIN.goldenSeal);
  }

  private onSecretUnlocked(level: number, kind: SecretKind): void {
    if (this.rush.active) return;
    if (level !== this.currentLevel) return;
    this.hud.toast(kind === 'cage' ? 'CAGE DORÉE OUVERTE — LE CRÂNE EST À TOI' : 'CAISSE DORÉE BRISÉE — LE CRÂNE EST À TOI', 2.6);
    this.audio.play('goldFanfare', { volume: 0.5, pitch: 1.15 });
    this.style.add(STYLE_GAIN.goldenUnlock);
  }

  // Dernier souffle d'un boss : sa cadence s'accélère.
  private onBossEnrage(): void {
    this.hud.toast('DERNIER SOUFFLE — LE BOSS S’ENRAGE', 2.4);
    this.style.add(STYLE_GAIN.bossEnrage);
  }

  // Motif spécial de phase 2 du boss (propre à son archétype) : toast, pulsation de la barre et bonus de style.
  private onBossSpecial(name: string): void {
    this.hud.toast(`${this.bossDef.name} — ${name}`, 2.4);
    this.hud.pulseBossBar();
    this.style.add(STYLE_GAIN.bossSpecial);
  }

  // Les 40 niveaux de base (chapitres 1 à 4) sont terminés : NG+, Boss Rush et chapitre 5 sont débloqués.
  private baseCleared(): boolean {
    return LEVELS.every((l) => l.chapter >= PANTHEON_CHAPTER || Boolean(this.progress[String(l.index)]));
  }

  // Nouveau Jeu + réellement actif (débloqué et coché) : ennemis et boss renforcés.
  private ngActive(): boolean {
    return this.ngPlus && this.baseCleared();
  }

  // Records NG+ : niveaux terminés en Nouveau Jeu + et titre associé (palier tous les 10 niveaux).
  private ngClearedCount(): number {
    return LEVELS.filter((l) => Boolean(this.ngProgress[String(l.index)])).length;
  }

  private ngTitleFor(done: number): string {
    if (done >= LEVEL_COUNT) return 'EMPEREUR DE L’ABÎME +';
    if (done >= 60) return 'SEIGNEUR DE LA PORTE +';
    if (done >= BASE_LEVEL_COUNT) return 'MAÎTRE DE L’ABÎME +';
    if (done >= 30) return 'SEIGNEUR DE L’ENFER +';
    if (done >= 20) return 'FLÉAU DU NOUVEAU JEU +';
    if (done >= 10) return 'BRISEUR DE L’ABÎME +';
    if (done >= 1) return 'PIONNIER DE L’ABÎME +';
    return '';
  }

  // Score : ×1,25 en Nouveau Jeu + (les points de style restent inchangés).
  private scoreMul(): number {
    // Défi du jour : multiplicateur propre au modificateur (ex. ×2) ; hors épreuve : ×1,25 en Nouveau Jeu + × mutateurs.
    if (this.rush.active && this.rush.daily) return this.rushMods.score;
    // Arène personnalisée : hors NG+, multiplicateur des mutateurs de l'arène uniquement.
    if (this.arenaRun.active) return this.mutMult;
    // FAILLE, épreuve et boss secret : hors NG+ et hors mutateurs (score ×1).
    if (this.rift.active || this.trial || this.secretFight) return 1;
    return (this.ngActive() ? NG_PLUS.score : 1) * this.mutMult;
  }

  // Recharge le plan du défi si la date a changé (minuit passé).
  private refreshDaily(): void {
    const key = localDateKey();
    if (key === this.dailyDate) return;
    this.dailyDate = key;
    this.dailyPlan = dailyPlanFor(key);
  }



  private awardPoints(base: number): void {
    this.points += roundScoreGain(base, this.scoreMul());
  }

  // Niveaux avec un secret : le registre du Prélude, la nef du Panthéon et les 45 zones procédurales (crâne d'or).
  private hasSecret(level: number): boolean {
    return levelHasSecret(level);
  }

  private secretsTotalFor(level: number): number {
    return this.hasSecret(level) ? 1 : 0;
  }

  private secretLevelCount(): number {
    return LEVELS.filter((l) => this.hasSecret(l.index)).length;
  }

  // Crânes trouvés : union des records normaux, mutateurs et Nouveau Jeu +.
  private secretsFound(): number {
    return LEVELS.filter((l) =>
      Boolean(this.progress[String(l.index)]?.secret || this.ngProgress[String(l.index)]?.secret || this.mutProgress[String(l.index)]?.secret),
    ).length;
  }

  private updateCareer(): void {
    let done = 0;
    let top = 0;
    let best = 0;
    let secrets = 0;
    for (const l of LEVELS) {
      const rec = this.progress[String(l.index)];
      if (!rec) continue;
      done++;
      if (rec.grade === 'S' || rec.grade === 'P') top++;
      if (rec.grade === 'P') best++;
      if (rec.secret) secrets++;
    }
    this.hud.setCareer({ done, total: LEVEL_COUNT, top, best, secrets, secretTotal: this.secretLevelCount() });
  }

  private onPuzzleProgress(level: number, active: number, total: number, reset: boolean): void {
    if (this.rush.active) return;
    if (level !== this.currentLevel) return;
    if (reset) {
      this.hud.toast('SÉQUENCE ROMPUE — RECOMMENCE', 2);
      this.audio.play('click', { volume: 0.6, pitch: 0.6 });
      return;
    }
    this.hud.toast(`INTERRUPTEUR ${active}/${total}`, 1.5);
    this.audio.play('click', { volume: 0.7, pitch: 1.2 });
  }

  private onPuzzleSolved(level: number): void {
    if (this.rush.active) return;
    if (level !== this.currentLevel) return;
    // Le portail reste scellé : un boss garde la sortie.
    this.objective = 'UN BOSS GARDE LE PORTAIL — TUE-LE.';
    this.hud.toast('ÉNIGME RÉSOLUE — UN BOSS S’ÉVEILLE', 3);
    this.style.add(STYLE_GAIN.puzzle);
    this.awardPoints(PUZZLE_SOLVED_POINTS);
    this.audio.play('pickup', { volume: 1 });
  }

  // Carnet de chasse : ajoute les compteurs, valide les objectifs atteints, sauvegarde et annonce la récompense.
  private trackHunt(inc: Partial<HuntCounters>): HuntCompletion[] {
    if (this.training) return [];
    // COOP : le carnet de chasse n'enregistre rien.
    if (this.coop.active || this.coop.role !== 'none' || this.coopSoloTainted) return [];
    const { save, completed } = recordHunt(this.hunt, inc);
    if (save === this.hunt) return completed;
    this.hunt = save;
    saveHunt(save);
    if (completed.length === 0) return completed;
    const parts = completed.map(
      ({ objective, autoEquipped }) => `OBJECTIF « ${objective.name} » — TITRE « ${objective.title} » ${autoEquipped ? 'DÉBLOQUÉ ET ÉQUIPÉ' : 'DÉBLOQUÉ'}`,
    );
    this.hud.toastPriorityAnnounce(`✦ CARNET DE CHASSE — ${parts.join(' · ')}`, 3.6);
    this.audio.play('goldFanfare', { volume: 0.85, pitch: 1.05 });
    this.fx.ring(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.2, this.player.pos.z), 4.5);
    return completed;
  }

  // Note ajoutée aux écrans de fin pour les objectifs validés pendant le run.
  private huntDoneNote(completed: HuntCompletion[]): string {
    if (completed.length === 0) return '';
    const parts = completed.map(
      ({ objective, autoEquipped }) => `OBJECTIF « ${objective.name} » VALIDÉ — TITRE « ${objective.title} » ${autoEquipped ? 'DÉBLOQUÉ ET ÉQUIPÉ' : 'DÉBLOQUÉ'}`,
    );
    return ` · CARNET DE CHASSE : ${parts.join(' · ')}.`;
  }

  private onLevelComplete(level: number): void {
    if (this.rush.active) return;
    if (level !== this.currentLevel) return;
    // COOP : fin de niveau coopérative sur les deux écrans, sans aucun enregistrement.
    if (this.coop.active && this.coop.role === 'host') {
      this.coopHostComplete(level);
      return;
    }
    if (this.coop.active || this.coop.role !== 'none') return;
    if (this.coopSoloTainted) {
      this.objective = 'NIVEAU TERMINÉ';
      this.audio.stopMusic();
      this.audio.play('goldFanfare', { volume: 0.85 });
      this.player.invulnerable = 999;
      this.coopShowOverlay('tainted-complete');
      return;
    }
    // MIROIR : le parcours est figé à l'instant exact de la validation du niveau.
    this.stopMirrorRecording(this.elapsed);
    this.objective = 'NIVEAU TERMINÉ';
    this.hud.toast(`NIVEAU ${LEVELS[level]?.code ?? level + 1} TERMINÉ`, 2.5);
    this.style.add(STYLE_GAIN.levelComplete);
    this.awardPoints(LEVEL_COMPLETE_POINTS);
    this.pendingComplete = {
      level,
      time: this.elapsed,
      deaths: this.deaths,
      kills: this.kills,
      total: Math.max(this.totalEnemies, this.kills),
      secret: this.secretThisRun,
      trial: this.trial,
      hits: this.trialHits,
    };
    // Pendant le compte à rebours, le joueur est intouchable : le niveau est validé.
    this.player.invulnerable = Math.max(this.player.invulnerable, 2.5);
    this.levelCompleteTimer = 1.6;
  }


  // Note d'un niveau : temps, éliminations et morts.
  private gradeLevel(level: number, time: number, deaths: number, kills: number, total: number): { grade: string; breakdown: string[] } {
    const result = normalLevelGrade(level, { time, kills, total, deaths });
    return { grade: result.grade, breakdown: result.breakdown };
  }

  // Écran de fin de niveau : note, record sauvegardé, niveau suivant ou menu.
  private showLevelComplete(): void {
    const pending = this.pendingComplete;
    if (!pending) return;
    // COOP : aucun écran de fin solo, aucun enregistrement.
    if (this.coop.active || this.coop.role !== 'none' || this.coopSoloTainted) {
      this.pendingComplete = null;
      this.levelCompleteTimer = -1;
      return;
    }
        this.pendingComplete = null;
    this.levelCompleteTimer = -1;
    const level = pending.level;
    // Épreuve : écran de fin dédié (réussite ou échec), aucun record de niveau n'est touché.
    if (pending.trial) {
      this.showTrialComplete(pending);
      return;
    }
    const info = LEVELS[level] ?? LEVELS[0]!;
    const { grade, breakdown } = this.gradeLevel(level, pending.time, pending.deaths, pending.kills, pending.total);
    const secretsBefore = this.secretsFound();
    const baseBefore = this.baseCleared();
    const pantheonBefore = LEVELS.every((l) => l.chapter !== PANTHEON_CHAPTER || Boolean(this.progress[String(l.index)]));
    const machineBefore = LEVELS.every((l) => l.chapter !== MACHINE_CHAPTER || Boolean(this.progress[String(l.index)]));
    const ngOn = this.ngActive();
    const shards = this.awardRunShards({ kind: ngOn ? 'ngplus' : 'level', grade });
    // Runs avec mutateurs : notes, meilleurs temps et crânes dans leur propre carte, séparée des records normaux
    // (la complétion du musée garde les records normaux). Un run NG+ avec mutateurs s'enregistre aussi dans la carte mutateurs.
    const withMutators = this.mutMult > 1;
    const mutated = !ngOn && withMutators;
    const ngDoneBefore = this.ngClearedCount();
    // Les records du Nouveau Jeu + et des mutateurs vont dans leur propre carte, séparés des records normaux.
    const recordMap = ngOn ? this.ngProgress : withMutators ? this.mutProgress : this.progress;
    const recordSaver = ngOn ? saveNgProgress : withMutators ? saveMutProgress : saveProgress;
    const res = recordProgress(recordMap, level, grade, pending.time, pending.secret, recordSaver);
    if (ngOn) this.ngProgress = res.map;
    else if (withMutators) this.mutProgress = res.map;
    else this.progress = res.map;
    let mutAlso: { record: boolean } | null = null;
    let mutTimeRecord = false;
    if (ngOn && withMutators) {
      const mres = recordProgress(this.mutProgress, level, grade, pending.time, pending.secret, saveMutProgress);
      this.mutProgress = mres.map;
      mutAlso = { record: mres.record };
      mutTimeRecord = mres.timeRecord;
    }
    // MIROIR + CHRONOS : le fantôme et le top 3 ne changent que si le meilleur temps (ou la catégorie) vient d'être battu.
    const chronoDraftCode = this.mirrorDraft?.code ?? null;
    const prevGhosts: Record<MirrorCategory, string | null> = {
      normal: this.ghosts.normal[String(level)] ?? null,
      ngplus: this.ghosts.ngplus[String(level)] ?? null,
      mut: this.ghosts.mut[String(level)] ?? null,
    };
    const ghostRes = this.commitMirrorGhost(res.timeRecord, mutTimeRecord);
    const ghostNote = ghostRes.note;
    const gateNote = this.mirrorDoorSplitNote();
    this.stopMirrorPlayback();
    this.recordChronosForRun(level, pending.time, grade, {
      ngOn,
      withMutators,
      replaced: ghostRes.replaced,
      runGhost: chronoDraftCode,
      prevGhosts,
    });
    // Les 40 niveaux de base terminés (hors NG+) ouvrent le chapitre 5 — Le Panthéon.
    const ch5JustUnlocked = !baseBefore && this.baseCleared();
    if (ch5JustUnlocked) {
      this.hud.toast('CHAPITRE 5 DÉBLOQUÉ — LE PANTHÉON', 4);
      this.audio.play('goldFanfare', { volume: 1, pitch: 1.1 });
    }
    // Le Panthéon terminé (hors NG+) ouvre le chapitre 6 — La Machine-Monde.
    const pantheonClearedNow = LEVELS.every((l) => l.chapter !== PANTHEON_CHAPTER || Boolean(this.progress[String(l.index)]));
    const ch6JustUnlocked = pantheonClearedNow && !pantheonBefore;
    if (ch6JustUnlocked) {
      this.hud.toast('CHAPITRE 6 DÉBLOQUÉ — LA MACHINE-MONDE', 4);
      this.audio.play('goldFanfare', { volume: 1, pitch: 1.2 });
    }
    // La Machine-Monde terminée (hors NG+) ouvre le chapitre 7 — La Porte de Cuivre.
    const machineClearedNow = LEVELS.every((l) => l.chapter !== MACHINE_CHAPTER || Boolean(this.progress[String(l.index)]));
    const ch7JustUnlocked = machineClearedNow && !machineBefore;
    if (ch7JustUnlocked) {
      this.hud.toast('CHAPITRE 7 DÉBLOQUÉ — LA PORTE DE CUIVRE', 4);
      this.audio.play('goldFanfare', { volume: 1, pitch: 1.3 });
    }
    // 40e niveau NG+ : « MAÎTRE DE L'ABÎME + » ; 60e : « SEIGNEUR DE LA PORTE + » ; 70e : « EMPEREUR DE L'ABÎME + ».
    const ngDoneAfter = this.ngClearedCount();
    if (ngOn && ngDoneBefore < LEVEL_COUNT && ngDoneAfter >= LEVEL_COUNT) {
      this.hud.toast('EMPEREUR DE L’ABÎME + — NOUVEAU JEU + TERMINÉ', 4);
      this.audio.play('goldFanfare', { volume: 1, pitch: 0.85 });
    } else if (ngOn && ngDoneBefore < 60 && ngDoneAfter >= 60) {
      this.hud.toast('SEIGNEUR DE LA PORTE + — 60 NIVEAUX NG+ TERMINÉS', 4);
      this.audio.play('goldFanfare', { volume: 1, pitch: 0.88 });
    } else if (ngOn && ngDoneBefore < BASE_LEVEL_COUNT && ngDoneAfter >= BASE_LEVEL_COUNT) {
      this.hud.toast('MAÎTRE DE L’ABÎME + — 40 NIVEAUX NG+ TERMINÉS', 4);
      this.audio.play('goldFanfare', { volume: 1, pitch: 0.9 });
    }
    this.frenzyTimer = 0;
    this.updateCareer();
    // Carnet de chasse : niveau terminé, sans dégât, en NG+ et/ou avec mutateurs.
    const huntDone = this.trackHunt({
      levelClears: 1,
      ...(this.deaths === 0 && this.runDamageTaken <= 0.01 ? { flawlessLevels: 1 } : {}),
      ...(ngOn ? { ngClears: 1 } : {}),
      ...(withMutators ? { mutatorClears: 1 } : {}),
      ...(info.chapter === MACHINE_CHAPTER ? { machineClears: 1 } : {}),
      ...(info.chapter === MACHINE_CHAPTER && ngOn ? { machineNgClears: 1 } : {}),
      ...(info.chapter === COPPER_CHAPTER ? { copperClears: 1 } : {}),
      ...(info.chapter === COPPER_CHAPTER && ngOn ? { copperNgClears: 1 } : {}),
    });
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    this.audio.play('pickup', { volume: 1 });
    const nextExists = level + 1 < LEVEL_COUNT;
    const isFinal = !nextExists;
    const best = (ngOn ? this.ngProgress : mutated ? this.mutProgress : this.progress)[String(level)];
    const ngDone = this.ngClearedCount();
    const cleared = LEVELS.filter((l) => this.progress[String(l.index)]).length;
    const allDone = cleared >= LEVEL_COUNT;
    const topGrades = LEVELS.filter((l) => {
      const g = this.progress[String(l.index)]?.grade;
      return g === 'S' || g === 'P';
    }).length;
    const remaining = Math.max(0, LEVEL_COUNT - cleared);
    const secretsFound = this.secretsFound();
    const secretTotal = this.secretLevelCount();
    const allSecrets = this.goldenHunter();
    const gold = allSecrets && secretsBefore < secretTotal;
    const ngTitle = this.ngTitleFor(ngDone);
    const ngNote = ngOn
      ? ngDone >= LEVEL_COUNT
        ? `NOUVEAU JEU + TERMINÉ (${LEVEL_COUNT}/${LEVEL_COUNT} — EMPEREUR DE L’ABÎME +)`
        : `NOUVEAU JEU + — ${ngDone}/${LEVEL_COUNT} NIVEAUX TERMINÉS${ngTitle ? ` · TITRE : ${ngTitle}` : ''}`
      : 'NOUVEAU JEU + DÉBLOQUÉ DANS LE MENU';
    let note = isFinal
      ? allDone
        ? allSecrets
          ? `TOUS LES NIVEAUX SONT TERMINÉS · ${topGrades} NOTE${topGrades > 1 ? 'S' : ''} S OU P · CHASSEUR D’OR — ${secretsFound}/${secretTotal} CRÂNES D’OR RÉUNIS · ${ngNote} · RECOMMENCE POUR LE TABLEAU PARFAIT.`
          : `TOUS LES NIVEAUX SONT TERMINÉS · ${topGrades} NOTE${topGrades > 1 ? 'S' : ''} S OU P · ${secretsFound}/${secretTotal} SECRETS · ${ngNote} · RECOMMENCE POUR LE TABLEAU PARFAIT.`
        : `IL RESTE ${remaining} NIVEAU${remaining > 1 ? 'X' : ''} À SCELLER — CHOISIS-LES DANS LE MENU DES NIVEAUX.`
      : res.record
        ? ngOn
          ? 'NOUVEAU RECORD NOUVEAU JEU + ENREGISTRÉ — SÉPARÉ DES RECORDS NORMAUX · SCORE ×1,25.'
          : mutated
            ? 'NOUVEAU RECORD MUTATEURS ENREGISTRÉ — SÉPARÉ DES RECORDS NORMAUX (NOTE, TEMPS ET CRÂNE).'
            : 'NOUVEAU RECORD ENREGISTRÉ — TON MEILLEUR TEMPS ET TA MEILLEURE NOTE SONT SAUVEGARDÉS.'
        : res.newSecret
          ? `CRÂNE D’OR ENREGISTRÉ · MEILLEUR ${ngOn ? 'EN NOUVEAU JEU +' : mutated ? 'MUTATEURS' : 'SUR CE NIVEAU'} : ${best?.grade ?? grade} EN ${fmtTime(best?.time ?? pending.time)}.`
          : `MEILLEUR ${ngOn ? 'EN NOUVEAU JEU +' : mutated ? 'MUTATEURS' : 'SUR CE NIVEAU'} : ${best?.grade ?? grade} EN ${fmtTime(best?.time ?? pending.time)}.`;
    if (ngOn && withMutators) {
      note += mutAlso?.record
        ? ' AUSSI ENREGISTRÉ DANS LA CARTE MUTATEURS — NOUVEAU RECORD MUTATEURS (SÉPARÉ).'
        : ' AUSSI ENREGISTRÉ DANS LA CARTE MUTATEURS (SÉPARÉE).';
    }
    if (ghostNote) note += ` · ${ghostNote} (${fmtTime(pending.time)}).`;
    if (gateNote) note += ` · ${gateNote}.`;
    note += this.huntDoneNote(huntDone);
    const data: EndData = {
      kicker: isFinal
        ? info.chapter === COPPER_CHAPTER
          ? `LA PORTE DE CUIVRE FRANCHIE — ${cleared}/${LEVEL_COUNT} NIVEAUX TERMINÉS`
          : `LA MACHINE-MONDE SCELLÉE — ${cleared}/${LEVEL_COUNT} NIVEAUX TERMINÉS`
        : `${info.code} — ${info.name} TERMINÉ${res.record ? (mutated ? ' · NOUVEAU RECORD MUTATEURS' : ' · NOUVEAU RECORD') : res.newSecret ? ' · CRÂNE D’OR ENREGISTRÉ' : ''}`,
      title: isFinal
        ? allDone
          ? 'TOUT L’ENFER EST À TOI.'
          : info.chapter === COPPER_CHAPTER
            ? 'LA PORTE DE CUIVRE EST OUVERTE.'
            : 'LA MACHINE-MONDE SE TAIT.'
        : 'LE NIVEAU EST À TOI.',
      final: isFinal,
      unlock: ch7JustUnlocked
        ? 'CHAPITRE 7 DÉBLOQUÉ — LA PORTE DE CUIVRE : 10 NIVEAUX FINAUX'
        : ch6JustUnlocked
        ? 'CHAPITRE 6 DÉBLOQUÉ — LA MACHINE-MONDE : 10 NIVEAUX FINAUX'
        : ch5JustUnlocked
          ? 'CHAPITRE 5 DÉBLOQUÉ — LE PANTHÉON : 10 NIVEAUX POST-GAME'
          : undefined,
      gold: gold || (isFinal && allSecrets),
      ngPlus: ngOn,
      time: pending.time,
      kills: pending.kills,
      killsTotal: pending.total,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: pending.secret ? 1 : 0,
      secretsTotal: this.secretsTotalFor(level),
      deaths: pending.deaths,
      points: this.points,
      grade,
      perfect: false,
      breakdown,
      chrono: {
        label: ngOn ? 'MEILLEUR TEMPS — NOUVEAU JEU +' : mutated ? 'MEILLEUR TEMPS — MUTATEURS (SÉPARÉ)' : 'MEILLEUR TEMPS SUR CE NIVEAU',
        best: res.bestTime,
        record: res.timeRecord,
      },
      mut: this.mutMult > 1 ? { mult: this.mutMult, names: mutatorShortList(this.runMutators) } : undefined,
      shards,
      next: nextExists,
      replay: true,
      menu: true,
      lore: false,
      note,
    };
    // v1.44 — FIN DE PARTIE : quand le dernier niveau tombe et que les 70 niveaux sont terminés
    // (campagne normale), une séquence de victoire précède l'écran de fin avec le bilan complet
    // (temps total, morts, crânes d'or, espèces vues) et le retour au menu. Jamais deux fois,
    // jamais bloquante : le minuteur mène toujours à l'écran de fin.
    const victory = isFinal && allDone && !ngOn && !withMutators;
    if (victory) {
      const totalTime = LEVELS.reduce((sum, l) => sum + (this.progress[String(l.index)]?.time ?? 0), 0);
      data.kicker = `VICTOIRE — LES ${LEVEL_COUNT} NIVEAUX SONT TERMINÉS`;
      data.title = 'L’ENFER EST SCELLÉ.';
      data.calcNote = 'BILAN DE LA CAMPAGNE — TEMPS, MORTS, CRÂNES ET ESPÈCES VUES';
      data.stats = [
        { label: 'TEMPS TOTAL', value: fmtTime(totalTime) },
        { label: 'MORTS', value: `${this.museum.deaths}` },
        { label: 'CRÂNES D’OR', value: `${secretsFound} / ${secretTotal}` },
        { label: 'ESPÈCES VUES', value: `${this.seenSpecies.size} / ${ENEMY_ROSTER.length}` },
      ];
      data.next = false;
      data.replayLabel = 'REJOUER LA DERNIÈRE SALLE';
      this.startVictorySequence(data);
    } else {
      this.hud.showEnd(data);
    }
    // Le rejeu CHRONOS s'arrête avec le niveau : le mode forcé ne fuit ni vers « NIVEAU SUIVANT » ni vers « REJOUER ».
    this.clearChronoMode();
  }

  /** v1.44 — séquence de victoire : carton « VICTOIRE » sur la scène figée, ondes dorées, fanfare,
   *  puis l'écran de fin (bilan) après 2,6 s. Guardée par victoryShown : jamais deux fois. */
  private startVictorySequence(data: EndData): void {
    if (this.victoryShown) {
      this.hud.showEnd(data);
      return;
    }
    this.victoryShown = true;
    this.victoryData = data;
    const phaseEl = this.cineLayer.querySelector<HTMLElement>('[data-cine-phase]');
    const txt = phaseEl?.querySelector<HTMLElement>('[data-cine-phase-text]');
    if (txt) txt.textContent = 'VICTOIRE — L’ENFER EST SCELLÉ';
    this.cineLayer.classList.add('show');
    phaseEl?.classList.add('show');
    const pos = this.player.pos.clone();
    this.fx.ring(pos.clone().setY(pos.y + 0.2), 12);
    this.fx.ring(pos.clone().setY(pos.y + 0.2), 20);
    this.fx.flash(pos.clone().setY(pos.y + 1.4), 2.2, 0xffd870);
    this.player.addShake(0.5);
    this.audio.play('goldFanfare', { volume: 1.05, pitch: 0.95 });
    window.clearTimeout(this.victoryTimer);
    this.victoryTimer = window.setTimeout(() => this.finishVictorySequence(), 2600);
  }

  private finishVictorySequence(): void {
    const data = this.victoryData;
    this.victoryTimer = 0;
    this.victoryData = null;
    this.cineLayer.classList.remove('show');
    this.cineLayer.querySelectorAll('.show').forEach((el) => el.classList.remove('show'));
    if (data && this.state === 'end') this.hud.showEnd(data);
  }

  private cancelVictorySequence(): void {
    if (this.victoryTimer) {
      window.clearTimeout(this.victoryTimer);
      this.victoryTimer = 0;
    }
    this.victoryData = null;
    if (this.cineLayer) {
      this.cineLayer.classList.remove('show');
      this.cineLayer.querySelectorAll('.show').forEach((el) => el.classList.remove('show'));
    }
  }

  // Écran de fin d'une épreuve (défi à part) : réussite ou échec, temps, temps cible, coups encaissés,
  // réussites cumulées et record de l'épreuve. Aucun record de niveau, aucune note, aucun musée de complétion.
  private showTrialComplete(pending: {
    level: number;
    time: number;
    deaths: number;
    kills: number;
    total: number;
    secret: boolean;
    trial: TrialId | null;
    hits: number;
  }): void {
    const trialId = pending.trial;
    if (!trialId) return;
    const def = trialDef(trialId);
    const level = pending.level;
    const info = LEVELS[level] ?? LEVELS[0]!;
    const target = trialTargetTime(level);
    const success = trialId === 'untouched' ? pending.hits === 0 : trialId === 'speed' ? pending.time <= target : true;
    const res = recordTrial(this.trials, trialId, level, pending.time, success);
    this.trials = res.state;
    saveTrials(this.trials);
    if (success) this.trackHunt({ trialsWon: 1 });
    const shards = this.awardRunShards({ kind: 'trial', grade: success ? '✓' : '✗' });
    this.frenzyTimer = 0;
    this.updateCareer();
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    this.audio.play(success ? 'goldFanfare' : 'pickup', { volume: 1 });
    const doneCount = trialsDoneCount(this.trials);
    const stats: { label: string; value: string }[] = [
      { label: 'TEMPS', value: fmtTime(pending.time) },
    ];
    if (trialId === 'speed') stats.push({ label: 'TEMPS CIBLE', value: fmtTime(target) });
    stats.push(
      { label: 'TOUCHES ENCAISSÉES', value: `${pending.hits}` },
      { label: 'KILLS', value: `${pending.kills} / ${pending.total}` },
      { label: 'ÉPREUVE', value: success ? 'RÉUSSIE' : 'ÉCHOUÉE' },
      { label: 'RÉUSSITES', value: `${doneCount}/${TRIALS.length}` },
    );
    if (res.best > 0) stats.push({ label: 'MEILLEUR TEMPS ÉPREUVE', value: fmtTime(res.best) });
    const detailOk =
      trialId === 'speed'
        ? `SOUS LES ${fmtTime(target)}`
        : trialId === 'untouched'
          ? 'ZÉRO COUP ENCAISSÉ'
          : 'CORPS À CORPS UNIQUEMENT';
    const note = success
      ? res.firstWin
        ? `ÉPREUVE RÉUSSIE — PREMIÈRE VICTOIRE ENREGISTRÉE (${detailOk}) · ${doneCount}/${TRIALS.length} ÉPREUVES RÉUSSIES.`
        : `ÉPREUVE RÉUSSIE — ${detailOk}${res.newBest ? ' · NOUVEAU RECORD DE L’ÉPREUVE' : ` · MEILLEUR ${fmtTime(res.best)}`} · ${doneCount}/${TRIALS.length} ÉPREUVES RÉUSSIES.`
      : trialId === 'untouched'
        ? `ÉPREUVE ÉCHOUÉE — ${pending.hits} COUP${pending.hits > 1 ? 'S' : ''} ENCAISSÉ${pending.hits > 1 ? 'S' : ''} · TERMINE LE NIVEAU SANS TE FAIRE TOUCHER.`
        : `ÉPREUVE ÉCHOUÉE — ${fmtTime(pending.time)} AU LIEU DE ${fmtTime(target)} · IL FALLAIT FINIR AVANT LE TEMPS CIBLE.`;
    const data: EndData = {
      kicker: `ÉPREUVE — ${def.name} · ${info.code} — ${info.name} · ${success ? 'RÉUSSIE' : 'ÉCHOUÉE'}`,
      title: success ? 'ÉPREUVE RÉUSSIE.' : 'ÉPREUVE ÉCHOUÉE.',
      trial: true,
      time: pending.time,
      kills: pending.kills,
      killsTotal: pending.total,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: 0,
      secretsTotal: 0,
      deaths: pending.deaths,
      points: this.points,
      grade: success ? '✓' : '✗',
      perfect: false,
      breakdown: [],
      calcNote: `ÉPREUVE À PART — AUCUNE NOTE, AUCUN RECORD DE NIVEAU · RÉUSSITES ${doneCount}/${TRIALS.length}`,
      stats,
      shards,
      note,
      next: false,
      replay: true,
      replayLabel: 'REJOUER L’ÉPREUVE',
      menu: true,
      lore: false,
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
  }

  // Mutateur « une seule vie » : la mort clôt le niveau sur un écran de fin dédié (aucun respawn).
  private showOneLifeEnd(): void {
    if (this.endShown) return;
    this.endShown = true;
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    this.hud.hideDeath();
    const info = LEVELS[this.currentLevel] ?? LEVELS[0]!;
    this.updateCareer();
    this.audio.play('pickup', { volume: 0.8, pitch: 0.7 });
    const total = Math.max(this.totalEnemies, this.kills);
    const shards = this.awardRunShards({ kind: 'level', grade: '✗' });
    const data: EndData = {
      kicker: `UNE SEULE VIE — ${info.code} — ${info.name} · CHUTE`,
      title: 'LA MORT CLÔT LE NIVEAU.',
      rush: true,
      time: this.elapsed,
      kills: this.kills,
      killsTotal: total,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: 0,
      secretsTotal: 0,
      deaths: this.deaths,
      points: Math.round(this.points),
      grade: '✗',
      perfect: false,
      breakdown: [],
      calcNote: 'MUTATEUR « UNE SEULE VIE » — AUCUNE SECONDE CHANCE.',
      stats: [
        { label: 'TEMPS', value: fmtTime(this.elapsed) },
        { label: 'KILLS', value: `${this.kills} / ${total}` },
        { label: 'POINTS', value: `${Math.round(this.points)}` },
        { label: 'MULTIPLICATEUR', value: `×${mulTxt(this.mutMult)}` },
      ],
      shards,
      note: 'Une seule vie : la moindre chute met fin au niveau. Relance le niveau pour retenter le coup.',
      next: false,
      replay: true,
      replayLabel: 'RECOMMENCER',
      menu: true,
      lore: false,
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
  }

  private onBarrel(pos: THREE.Vector3): void {
    if (this.rush.active) return;
    this.fx.explosion(pos, 6);
    this.audio.play('explosion', { volume: 1 });
    this.enemies.damageArea(pos, 7, 20, {
      point: pos.clone(),
      dir: new THREE.Vector3(0, 1, 0),
      headshot: false,
      source: 'environment',
    });
    const d = Math.hypot(this.player.pos.x - pos.x, this.player.pos.z - pos.z);
    if (d < 7) this.player.takeDamage(18 * (1 - d / 8), pos);
    this.player.addShake(0.5);
  }

  private onSlam(pos: THREE.Vector3): void {
    this.enemies.damageArea(pos, 7, 6, {
      point: pos.clone(),
      dir: new THREE.Vector3(0, 1, 0),
      headshot: false,
      source: 'melee',
    });
    this.level.damageArea(pos, 7, 30);
  }

  private onPlayerDamage(amount: number, _from: THREE.Vector3 | null): void {
    this.style.damagePenalty();
    // Carnet de chasse : dégâts encaissés pendant le run (objectif « niveau sans dégât »).
    if (!this.training) this.runDamageTaken += Math.max(0, amount);
    void amount;
    // Épreuve « sans être touché » : le moindre coup encaissé compromet la réussite.
    if (this.trial) {
      this.trialHits++;
      if (this.trial === 'untouched') {
        this.hud.toast(
          this.trialHits === 1 ? 'ÉPREUVE COMPROMISE — COUP ENCAISSÉ' : `ÉPREUVE COMPROMISE — ${this.trialHits} COUPS ENCAISSÉS`,
          2.2,
        );
        this.audio.play('click', { volume: 0.6, pitch: 0.5 });
      }
    }
  }

  private onPlayerHeal(amount: number): void {
    if (amount >= 4) this.style.add(STYLE_GAIN.heal);
  }

  private onPlayerDeath(message: string): void {
    // COOP hôte : l'hôte tombe au sol ; le coéquipier peut le relever (3 s à côté).
    if (this.coop.active && this.coop.role === 'host') {
      this.frenzyTimer = 0;
      this.coop.hostDowned = true;
      this.coop.hostHp = 0;
      if (this.pendingComplete) {
        this.pendingComplete = null;
        this.levelCompleteTimer = -1;
        this.level.cancelComplete(this.currentLevel);
      }
      this.deathTimer = 0;
      this.deathRoll = 0;
      this.coop.reviveT = 0;
      this.hud.showDeath('AU SOL — VOTRE COÉQUIPIER DOIT VOUS RELEVER (3 S À CÔTÉ DE VOUS)', 'RÉANIMATION : LE COÉQUIPIER RESTE 3 S À CÔTÉ DE VOUS');
      this.style.points *= STYLE_RULE_DATA.deathPenalty;
      this.audio.setIntensity(0);
      this.audio.stopMusic();
      this.coopQueueEvent({ e: 'down', who: 'host' });
      this.coopSendSnapshot(true);
      if (this.coop.guestDowned) this.coopFailRun();
      return;
    }
    if (this.coop.role === 'guest') return;
    this.deaths++;
    if (!this.training && !this.coopSoloTainted && !this.coop.active) {
      this.museum = { ...this.museum, deaths: this.museum.deaths + 1 };
      saveMuseum(this.museum);
    }
    this.frenzyTimer = 0;
    // Mort pendant le compte à rebours de fin : on annule la validation, le portail reste à reprendre.
    if (this.pendingComplete) {
      this.pendingComplete = null;
      this.levelCompleteTimer = -1;
      this.level.cancelComplete(this.currentLevel);
    }
    this.deathTimer = 0;
    this.deathRoll = 0;
    this.hud.showDeath(message);
    this.style.points *= STYLE_RULE_DATA.deathPenalty;
    this.audio.setIntensity(0);
    this.audio.stopMusic();
  }

  private onEnemyKilled(enemy: Enemy, info: HitInfo): void {
    // Salle d'entraînement : aucun score, aucun compteur de carrière.
    if (this.training) return;
    // Mini-boss SENTINELLE (v1.22) et boss de salle (v1.26) : récompense dédiée à leur mort.
    if (enemy.type === 'salle') this.onRoomBossKilled(enemy);
    else if (enemy.mini || enemy.type === 'sentinelle') this.onSentinelleKilled();
    // COOP (hôte, ou run coop continué en solo) : aucun enregistrement (musée, carnet, éclats, déblocages).
    if (this.coop.active || this.coop.role !== 'none' || this.coopSoloTainted) {
      this.kills++;
      this.lastKillAt = this.elapsed;
      this.awardPoints(enemy.points);
      this.style.add(STYLE_GAIN.kill);
      this.hud.stylePopup('KILL', STYLE_GAIN.kill);
      if (info.headshot) {
        this.style.add(STYLE_GAIN.headshot);
        this.hud.stylePopup('HEADSHOT', STYLE_GAIN.headshot);
      }
      return;
    }
    this.museum = { ...this.museum, kills: this.museum.kills + 1 };
    saveMuseum(this.museum);
    const frenzy = this.frenzyTimer > 0;
    this.kills++;
    this.awardPoints(enemy.points * (frenzy ? 2 : 1));
    const now = this.elapsed;
    this.multiKillCount = now - this.lastKillAt < 0.6 ? this.multiKillCount + 1 : 1;
    this.lastKillAt = now;

    let styleGain: number = STYLE_GAIN.kill;
    this.hud.stylePopup('KILL', STYLE_GAIN.kill);
    if (info.headshot) {
      styleGain += STYLE_GAIN.headshot;
      this.hud.stylePopup('HEADSHOT', STYLE_GAIN.headshot);
    }
    if (!this.player.grounded) {
      styleGain += STYLE_GAIN.airshot;
      this.hud.stylePopup('AIRSHOT', STYLE_GAIN.airshot);
    }
    if (this.player.sliding) {
      styleGain += STYLE_GAIN.slideshot;
      this.hud.stylePopup('SLIDESHOT', STYLE_GAIN.slideshot);
    }
    if (performance.now() / 1000 - this.player.lastDashAt < 0.9) {
      styleGain += STYLE_GAIN.dashshot;
      this.hud.stylePopup('DASHSHOT', STYLE_GAIN.dashshot);
    }
    if (info.source === 'reflect') {
      styleGain += STYLE_GAIN.reflect;
      this.hud.stylePopup('REFLECT', STYLE_GAIN.reflect);
    }
    if (info.source === 'environment') {
      styleGain += STYLE_GAIN.environment;
      this.hud.stylePopup('ENVIRONMENTAL', STYLE_GAIN.environment);
    }
    if (this.multiKillCount >= 2) {
      styleGain += STYLE_GAIN.multikill;
      this.hud.stylePopup(`MULTIKILL ×${this.multiKillCount}`, STYLE_GAIN.multikill);
    }
    if (enemy.elite) {
      styleGain += STYLE_GAIN.elite;
      this.hud.stylePopup('ÉLITE', STYLE_GAIN.elite);
    }
    if (frenzy) {
      this.hud.stylePopup('FRÉNÉSIE', styleGain);
      styleGain *= STYLE_RULE_DATA.frenzyMultiplier;
    }
    this.style.add(styleGain);
    if (this.style.points > STYLE_RULE_DATA.highRankRelay) this.style.add(0);

    // Le sang guérit : plus on est proche, plus on boit (davantage en frénésie).
    const dist = enemy.pos.distanceTo(this.player.pos);
    const healScale = clamp(1 - dist / 22, 0.15, 1);
    const heal = enemy.healValue * healScale * (frenzy ? 1.5 : 1);
    this.player.heal(heal, false);
    if (heal > 3) {
      this.style.add(STYLE_GAIN.bloodFuel);
      this.hud.stylePopup('BLOOD FUEL', STYLE_GAIN.bloodFuel);
    }
    this.fx.bloodPool(
      new THREE.Vector3(enemy.pos.x, this.world.groundAt(enemy.pos.x, enemy.pos.y + 0.6, enemy.pos.z), enemy.pos.z),
      1.8,
    );
    this.player.addShake(0.05);
    if (this.player.health <= 8) {
      this.style.add(STYLE_GAIN.clutch);
      this.hud.stylePopup('CLUTCH', STYLE_GAIN.clutch);
    }
    // Carnet de chasse : éliminations par arme, élites et tirs à la tête.
    const huntInc: Partial<HuntCounters> = { kills: 1 };
    if (info.source === 'revolver') huntInc.revolverKills = 1;
    else if (info.source === 'shotgun') huntInc.shotgunKills = 1;
    else if (info.source === 'nail') huntInc.nailKills = 1;
    else if (info.source === 'rail') huntInc.railKills = 1;
    else if (info.source === 'arc') huntInc.arcKills = 1;
    else if (info.source === 'melee') huntInc.meleeKills = 1;
    else if (info.source === 'reflect') huntInc.reflectKills = 1;
    else if (info.source === 'explosion') huntInc.explosionKills = 1;
    if (enemy.elite) huntInc.eliteKills = 1;
    if (info.headshot) huntInc.headshotKills = 1;
    // Carnet v1.22 : espèces des quatre familles de chapitres et sentinelles.
    if (enemy.type === 'fouisseur') huntInc.fouisseurKills = 1;
    else if (enemy.type === 'sosie') huntInc.sosieKills = 1;
    else if (enemy.type === 'aimant') huntInc.aimantKills = 1;
    else if (enemy.type === 'carillon') huntInc.carillonKills = 1;
    if (enemy.mini || enemy.type === 'sentinelle') huntInc.sentinelleKills = 1;
    this.trackHunt(huntInc);
  }

  // Dangers de salle (v1.22) : toutes les 0,4 s, blesse le joueur (et le coéquipier côté hôte) dans une zone active.
  // Les zones viennent de level.hazardZones() : elles sont vides en qualité BAS (dangers éteints) et hors niveau actif.
  private hazardTick = 0;
  private updateHazards(dt: number): void {
    if (this.state !== 'playing' || this.training) {
      this.hazardTick = 0;
      return;
    }
    if (this.coop.role === 'guest') return;
    this.hazardTick -= dt;
    if (this.hazardTick > 0) return;
    this.hazardTick = 0.4;
    if (this.rush.active || this.surv.active || this.rift.active || this.arenaRun.active || this.secretFight) return;
    const zones = this.level.hazardZones();
    if (zones.length === 0) return;
    const inZone = (px: number, pz: number): { x: number; z: number; r: number } | null => {
      for (const z of zones) {
        const dx = px - z.x;
        const dz = pz - z.z;
        const rr = z.r + 0.3;
        if (dx * dx + dz * dz <= rr * rr) return z;
      }
      return null;
    };
    if (!this.player.dead) {
      const z = inZone(this.player.pos.x, this.player.pos.z);
      if (z) this.player.takeDamage(7, new THREE.Vector3(z.x, this.player.pos.y, z.z));
    }
    if (this.coop.active && this.coop.role === 'host' && !this.coop.ended && !this.coop.guestDowned) {
      const z = inZone(this.coopMatePos.x, this.coopMatePos.z);
      if (z) this.coopHostPartnerDamage(7, new THREE.Vector3(z.x, this.coopMatePos.y, z.z));
    }
  }

  // BOSS DE SALLE (v1.26) : le joueur entre dans la salle intermédiaire (devant la herse) → la herse tombe,
  // le gardien du niveau (ROOM_BOSSES) surgit ; à sa mort la herse se relève et la récompense est donnée.
  private updateRoomBoss(dt: number): void {
    void dt;
    const rb = this.roomBoss;
    if (!rb || rb.state !== 'idle') return;
    if (this.currentLevel !== rb.def.level || !this.player.isAlive()) return;
    if (this.training || this.trial || this.rush.active) return;
    const p = proceduralParams(rb.def.level);
    const zDoor = -p.len * 0.34;
    if (this.player.pos.x < p.x - p.w - 3 || this.player.pos.x > p.x + p.w + 3) return;
    if (this.player.pos.z > zDoor + 2.0) return;
    rb.state = 'fighting';
    this.level.setRoomDoorClosed(true);
    let bx = p.x;
    let bz = zDoor + 5.0;
    if (rb.def.id === 'faille') {
      // v1.34 — 4-08 : l'ŒIL DE LA FAILLE du décor devient le gardien ; le décor s'efface et le boss
      // 'faille' (enemies.ts) prend sa place au fond de l'arène, devant la herse.
      const eye = this.level.failleEyePos();
      this.level.setFailleEyeTaken(true);
      bx = eye?.x ?? p.x;
      bz = eye?.z ?? zDoor + 0.9;
      this.enemies.spawn('salle', new THREE.Vector3(bx, 0, bz), false, {
        variant: rb.def.id,
        name: rb.def.name,
        hp: rb.def.hp,
      });
    } else {
      this.enemies.spawn('salle', new THREE.Vector3(p.x, 0, bz), true, {
        variant: rb.def.id,
        name: rb.def.name,
        hp: rb.def.hp,
      });
    }
    this.roomBossRecord('seen', rb.index);
    this.hud.toast(`${rb.def.name} — BOSS DE SALLE · LA HERSE TOMBE`, 3);
    this.hud.dialogue(`${rb.def.name} — ${rb.def.subtitle}`, `${rb.def.hp} PV · TYPE ${ATTACK_TYPE_LABELS[rb.def.attackType].toUpperCase()} · ${rb.def.rewardText}`, 2.6);
    this.audio.play('bossRoar', { volume: 0.8 });
    this.player.addShake(0.3);
    this.fx.ring(new THREE.Vector3(bx, 0.4, bz), 4.5);
    this.fx.steam(new THREE.Vector3(bx, 0.5, bz), 10);
  }

  // v1.34 — ŒIL DE LA FAILLE (4-08) : la LENTILLE DE FAILLE brisée aveugle le gardien 6 s et l'ouvre aux
  // dégâts. En coop, l'invité envoie la rupture à l'hôte, seul maître des PV du gardien.
  private onFailleLensBroken(pos: THREE.Vector3): void {
    void pos;
    if (this.coopAnyRun() && this.coop.role === 'guest') {
      this.coopPeer?.send(JSON.stringify({ t: 'lens' }));
      this.audio.play('slam', { volume: 0.6, pitch: 1.35 });
      return;
    }
    this.blindFailleBoss();
  }

  private blindFailleBoss(): void {
    if (this.coopAnyRun() && this.coop.role === 'guest') return;
    if (!this.enemies.blindFailleBoss()) return;
    this.audio.play('slam', { volume: 0.6, pitch: 1.35 });
    this.player.addShake(0.2);
    this.hud.toast('LENTILLE DE FAILLE BRISÉE — L’ŒIL EST AVEUGLÉ 6 S : TIREZ !', 3);
  }

  private roomBossRecord(kind: 'seen' | 'defeated', index: number): void {
    if (this.coopAnyRun() || this.rush.active) return;
    const next = markRoomBoss(this.museum, index, kind);
    if (next !== this.museum) {
      this.museum = next;
      saveMuseum(this.museum);
    }
  }

  private onRoomBossKilled(enemy: Enemy): void {
    const rb = this.roomBoss;
    const def = rb?.def ?? null;
    if (rb) {
      rb.state = 'done';
      this.roomBossRecord('defeated', rb.index);
    }
    const coop = this.coopAnyRun();
    if (!rb || !def) {
      this.level.setRoomDoorClosed(false);
      return;
    }
    // v1.96 — relais : en 7-01, LE HUBLOT prend le relais du CIBOIRE dans la même salle, herse toujours fermée.
    const nextDef = !this.training && !this.rush.active && this.currentLevel === def.level ? roomBossFollowUp(def.level, def.id) : null;
    if (nextDef) {
      if (def.reward === 'munitions') {
        this.weapons.refillAmmo();
        this.hud.toast(`${def.name} VAINCU — MUNITIONS RECHARGÉES`, 3);
      } else if (def.reward === 'crane' && !coop && !this.secretThisRun && levelHasSecret(this.currentLevel)) {
        this.onCollectible(this.currentLevel);
        this.hud.toast(`${def.name} VAINCU — CRÂNE D’OR`, 3);
      } else {
        this.player.heal(40, false);
        if (coop && this.coop.role === 'host') this.coop.guestHp = Math.min(this.coop.guestMax, this.coop.guestHp + 40);
        this.hud.toast(`${def.name} VAINCU — SOIN +40 PV`, 3);
      }
      this.style.add(STYLE_GAIN.elite);
      this.awardPoints(Math.max(500, enemy.points));
      this.audio.play('goldFanfare', { volume: 0.8, pitch: 1.05 });
      rb.def = nextDef;
      rb.index = ROOM_BOSSES.findIndex((b) => b.id === nextDef.id);
      rb.state = 'fighting';
      const p = proceduralParams(def.level);
      const bz = -p.len * 0.34 + 5.0;
      this.enemies.spawn('salle', new THREE.Vector3(p.x, 0, bz), true, { variant: nextDef.id, name: nextDef.name, hp: nextDef.hp });
      this.roomBossRecord('seen', rb.index);
      this.hud.toast(`${nextDef.name} — BOSS DE SALLE · LA HERSE RESTE FERMÉE`, 3);
      this.hud.dialogue(`${nextDef.name} — ${nextDef.subtitle}`, `${nextDef.hp} PV · TYPE ${ATTACK_TYPE_LABELS[nextDef.attackType].toUpperCase()} · ${nextDef.rewardText}`, 2.6);
      this.audio.play('bossRoar', { volume: 0.8 });
      this.player.addShake(0.3);
      this.fx.ring(new THREE.Vector3(p.x, 0.4, bz), 4.5);
      this.fx.steam(new THREE.Vector3(p.x, 0.5, bz), 10);
      return;
    }
    this.level.setRoomDoorClosed(false);
    if (def.reward === 'munitions') {
      this.weapons.refillAmmo();
      this.hud.toast(`${def.name} VAINCU — MUNITIONS RECHARGÉES · LA HERSE S’OUVRE`, 3);
    } else if (def.reward === 'crane' && !coop && !this.rush.active && !this.secretThisRun && levelHasSecret(this.currentLevel)) {
      this.onCollectible(this.currentLevel);
      this.hud.toast(`${def.name} VAINCU — CRÂNE D’OR · LA HERSE S’OUVRE`, 3);
    } else {
      this.player.heal(40, false);
      // v1.71 — COOP : le soin du gardien de salle (+40 PV) s'applique aussi à l'invité (PV tenus par l'hôte).
      if (coop && this.coop.role === 'host') this.coop.guestHp = Math.min(this.coop.guestMax, this.coop.guestHp + 40);
      this.hud.toast(`${def.name} VAINCU — SOIN +40 PV · LA HERSE S’OUVRE`, 3);
    }
    this.style.add(STYLE_GAIN.elite);
    this.awardPoints(Math.max(500, enemy.points));
    this.audio.play('goldFanfare', { volume: 0.8, pitch: 1.05 });
    void def;
  }

  // Mini-boss SENTINELLE (v1.22) : éclats de sanctuaire, chance de crâne d'or (si le niveau en cache un) ou de munitions/sang.
  private onSentinelleKilled(): void {
    const coop = this.coopAnyRun();
    if (!coop) {
      this.sanctuary = addSanctuaryShards(this.sanctuary, 4);
      saveSanctuary(this.sanctuary);
      this.hud.toast(`SENTINELLE ABATTUE — +4 ÉCLATS DE SANCTUAIRE (TOTAL ${this.sanctuary.shards})`, 3);
    } else {
      this.hud.toast('SENTINELLE ABATTUE — HORS CLASSEMENT', 2.4);
    }
    if (!coop && !this.rush.active && !this.secretThisRun && levelHasSecret(this.currentLevel) && Math.random() < 0.35) {
      this.onCollectible(this.currentLevel);
    } else {
      this.player.heal(40, false);
      this.hud.toast('SENTINELLE PILLÉE — SOIN ET SANG (+40 PV)', 2.2);
    }
    this.style.add(STYLE_GAIN.elite);
    this.audio.play('goldFanfare', { volume: 0.7, pitch: 1.1 });
  }

  // Phase 2 : mini-cinématique, le boss s'éveille, l'arène tremble.
  private onBossPhase(phase: number): void {
    if (phase !== 2) return;
    const def = this.bossDef;
    const boss = this.enemies.getBoss();
    const center = boss ? boss.pos.clone() : this.bossArenaCenter.clone();
    const gy = this.bossGroundY + 0.2;
    const eye = this.player.eyePosition(new THREE.Vector3());
    const startLook = eye.clone().addScaledVector(this.player.forward(new THREE.Vector3()), 6);
    const phaseEl = this.cineLayer.querySelector<HTMLElement>('[data-cine-phase]');
    const line = this.cineLayer.querySelector<HTMLElement>('[data-cine-line]');
    const events: CineEvent[] = [
      {
        at: 0.12,
        fire: () => {
          if (phaseEl) {
            const txt = phaseEl.querySelector('[data-cine-phase-text]');
            if (txt) txt.textContent = def.phase2Title;
            phaseEl.classList.add('show');
          }
          this.audio.play('bossRoar', { volume: 1.3, pitch: 0.8 });
          this.fx.ring(new THREE.Vector3(center.x, gy, center.z), 22);
          this.fx.ring(new THREE.Vector3(center.x, gy, center.z), 13);
          this.fx.sparks(center.clone().setY(center.y + 2), new THREE.Vector3(0, 1, 0), 26, def.auraRage);
          this.player.addShake(0.9);
        },
      },
      {
        at: 0.75,
        fire: () => {
          if (line) {
            line.textContent = def.phase2Line;
            line.classList.add('show');
          }
        },
      },
      {
        at: 2.1,
        fire: () => {
          phaseEl?.classList.remove('show');
          line?.classList.remove('show');
        },
      },
    ];
    // Les salles des niveaux 1..29 sont plus petites que l'arène de Gabriel :
    // on recule la caméra vers le centre de l'arène pour garder le boss entier.
    const wide = this.currentLevel === 0;
    const keys: CineKey[] = [
      { t: 0, pos: eye.clone(), look: startLook, fov: this.fovCurrent },
      {
        t: 0.16,
        pos: this.cineRig(center, wide ? 6.2 : 10.2, -4.0, 2.3),
        look: 'boss',
        fov: wide ? 66 : 70,
        roll: -0.08,
        arc: 1.2,
      },
      { t: 0.6, pos: this.cineRig(center, wide ? 5.8 : 9.6, 0.3, 2.7), look: 'boss', fov: wide ? 58 : 62, roll: 0.04 },
      {
        t: 0.86,
        pos: this.cineRig(center, wide ? 4.6 : 8.0, 3.4, 1.8),
        look: 'boss',
        fov: wide ? 72 : 76,
        roll: 0.1,
        arc: 1.2,
      },
      { t: 1, pos: this.cineRig(center, wide ? 3.4 : 6.2, 2.2, 1.1), look: 'boss', fov: wide ? 86 : 88, roll: 0 },
    ];
    this.startCinematic({
      kind: 'bossPhase2',
      t: 0,
      duration: 2.4,
      keys,
      events,
      onDone: () => {
        this.hud.dialogue(def.phase2Title, '', 2.5);
        this.hud.toast('LE BOSS S’ÉNERVE', 2);
      },
    });
  }

  // Mort du boss : longue cinématique, dislocation, citation finale puis
  // ouverture du portail (ou écran de fin pour le niveau 0).
  private onBossDead(): void {
    // Deux boss dans la salle (v1.22) : le combat continue tant qu'un boss reste debout ; le portail ne s'ouvre qu'après le second.
    if (this.enemies.list.some((e) => e.boss && e.alive)) {
      this.hud.toast('UN BOSS RESTE DEBOUT — LE SECOND TOMBE AUSSI', 2.6);
      this.audio.play('bossRoar', { volume: 0.9, pitch: 1.05 });
      this.player.addShake(0.4);
      return;
    }
    // En Boss Rush : pas de cinématique, bonus de score, soin et boss suivant.
    if (this.rush.active) {
      this.onRushBossDead();
      return;
    }
    // En arène personnalisée : boss suivant ou fin du run après le dernier boss.
    if (this.arenaRun.active) {
      this.onArenaBossDead();
      return;
    }
    // En FAILLE : le boss de la graine vaincu scelle la faille et clôt le run.
    if (this.rift.active) {
      this.onRiftBossDead();
      return;
    }
    const def = this.bossDef;
    const level = this.currentLevel;
    const gy = this.bossGroundY;
    // COOP hôte : boss vaincu — cinématique locale, portail, aucun enregistrement.
    if (this.coop.active && this.coop.role === 'host') {
      this.bossDefeated = true;
      this.endTimer = -1;
      this.style.add(STYLE_GAIN.bossLevel);
      this.awardPoints(LEVEL_BOSS_POINTS);
      this.audio.stopMusic();
      this.audio.play('bossRoar', { volume: 1, pitch: 0.55 });
      const deadBoss = this.enemies.list.find((e) => e.boss);
      const center = deadBoss
        ? new THREE.Vector3(deadBoss.pos.x, deadBoss.pos.y, deadBoss.pos.z)
        : new THREE.Vector3(this.bossArenaCenter.x, gy, this.bossArenaCenter.z);
      const wide = level === 0;
      const eye = this.player.eyePosition(new THREE.Vector3());
      const startLook = eye.clone().addScaledVector(this.player.forward(new THREE.Vector3()), 6);
      this.startCinematic({
        kind: 'bossDeath',
        t: 0,
        duration: 3.2,
        keys: [
          { t: 0, pos: eye.clone(), look: startLook, fov: this.fovCurrent },
          {
            t: 0.25,
            pos: this.cineRig(center, wide ? 9.0 : 10.8, -4.2, 2.4),
            look: new THREE.Vector3(center.x, gy + 2.2, center.z),
            fov: wide ? 70 : 72,
            roll: 0.06,
            arc: 1.4,
          },
          {
            t: 1,
            pos: this.cineRig(center, wide ? 6.6 : 8.0, 2.2, 0.9),
            look: new THREE.Vector3(center.x, gy + 0.4, center.z),
            fov: wide ? 44 : 52,
            roll: 0,
          },
        ],
        events: [
          {
            at: 0.2,
            fire: () => {
              this.fx.explosion(center.clone().setY(center.y + 1.6), 6);
              this.fx.ring(new THREE.Vector3(center.x, gy + 0.2, center.z), 14);
              this.audio.play('explosion', { volume: 1.1, pitch: 0.7 });
              this.player.addShake(0.9);
            },
          },
          {
            at: 1.1,
            fire: () => {
              this.fx.explosion(center.clone().add(new THREE.Vector3(0.8, 2.0, 0.4)), 4);
              this.fx.gib(center.clone().setY(center.y + 1.8), new THREE.Vector3(0, 1, 0), 16, 8);
              this.audio.play('slam', { volume: 0.9, pitch: 0.6 });
            },
          },
        ],
        onDone: () => {
          if (level === 0) {
            this.endTimer = 0.5;
            return;
          }
          this.level.openExit(level);
          this.objective = 'PORTAIL OUVERT — SORS.';
          const code = LEVELS[level]?.code ?? String(level + 1);
          this.hud.toast(`PORTAIL OUVERT — SORS DU NIVEAU ${code}`, 3);
          this.audio.startMusic();
          this.audio.setIntensity(0.3);
        },
      });
      return;
    }
    if (this.coop.role === 'guest') return;
    // COOP continuée en solo : hors classement, aucun enregistrement.
    if (this.coopSoloTainted) {
      this.bossDefeated = true;
      this.endTimer = -1;
      this.audio.stopMusic();
      this.audio.play('bossRoar', { volume: 1, pitch: 0.55 });
      const deadB = this.enemies.list.find((e) => e.boss);
      const ctr = deadB ? new THREE.Vector3(deadB.pos.x, deadB.pos.y, deadB.pos.z) : new THREE.Vector3(this.bossArenaCenter.x, gy, this.bossArenaCenter.z);
      this.fx.explosion(ctr.clone().setY(ctr.y + 1.4), 6);
      if (level === 0) {
        this.endTimer = 0.6;
      } else {
        this.level.openExit(level);
        this.objective = 'PORTAIL OUVERT — SORS.';
        this.hud.toast('PORTAIL OUVERT — SORS (HORS CLASSEMENT)', 3);
        this.audio.startMusic();
      }
      return;
    }
    // Boss secret : combat hors progression et hors musée (le niveau 40 n'est pas marqué vaincu par cette victoire).
    const secret = this.secretFight;
    this.bossDefeated = true;
    // Musée : le boss du niveau est vaincu (et donc rencontré).
    if (!secret) this.museumRecord('defeated', level);
    // Carnet de chasse : boss vaincu, sans parade si aucune parade pendant le combat.
    this.trackHunt({
      bossKills: 1,
      ...(this.bossParries === 0 ? { bossesNoParry: 1 } : {}),
      ...(secret ? { secretWins: 1 } : {}),
      ...(this.bossDef.kind === 'horloge' ? { horlogeKills: 1 } : {}),
      ...(this.bossDef.kind === 'machine' ? { machineKills: 1 } : {}),
      ...(this.bossDef.kind === 'metamorphe' ? { metamorpheKills: 1 } : {}),
      ...(this.bossDef.kind === 'invocateur' ? { invocateurKills: 1 } : {}),
    });
    this.endTimer = -1;
    this.style.add(STYLE_GAIN.bossLevel);
    this.awardPoints(secret ? SECRET_BOSS_POINTS : LEVEL_BOSS_POINTS);
    this.audio.stopMusic();
    this.audio.play('bossRoar', { volume: 1, pitch: 0.55 });

    const eye = this.player.eyePosition(new THREE.Vector3());
    const startLook = eye.clone().addScaledVector(this.player.forward(new THREE.Vector3()), 6);
    const deadBoss = this.enemies.list.find((e) => e.boss);
    const center = deadBoss
      ? new THREE.Vector3(deadBoss.pos.x, deadBoss.pos.y, deadBoss.pos.z)
      : new THREE.Vector3(this.bossArenaCenter.x, gy, this.bossArenaCenter.z);
    const phaseEl = this.cineLayer.querySelector<HTMLElement>('[data-cine-phase]');
    const quoteEl = this.cineLayer.querySelector<HTMLElement>('[data-cine-quote]');
    const q = def.deathQuote;
    const events: CineEvent[] = [
      {
        at: 0.15,
        fire: () => {
          this.fx.explosion(center.clone().setY(center.y + 1.6), 6);
          this.fx.ring(new THREE.Vector3(center.x, gy + 0.2, center.z), 14);
          this.audio.play('explosion', { volume: 1.1, pitch: 0.7 });
          this.player.addShake(0.9);
          if (phaseEl) {
            const txt = phaseEl.querySelector('[data-cine-phase-text]');
            if (txt) txt.textContent = def.deathTitle;
            phaseEl.classList.add('show');
          }
        },
      },
      {
        at: 0.55,
        fire: () => {
          this.fx.explosion(center.clone().add(new THREE.Vector3(0.9, 2.2, 0.5)), 4);
          this.fx.gib(center.clone().setY(center.y + 1.8), new THREE.Vector3(0, 1, 0), 18, 9);
          this.fx.ring(new THREE.Vector3(center.x, gy + 0.2, center.z), 21);
          this.audio.play('slam', { volume: 0.9, pitch: 0.6 });
          this.player.addShake(0.7);
        },
      },
      {
        at: 0.95,
        fire: () => {
          this.fx.explosion(center.clone().add(new THREE.Vector3(-0.8, 1.6, -0.4)), 5);
          this.fx.bloodPool(new THREE.Vector3(center.x, gy + 0.1, center.z), 9);
          this.player.addShake(0.6);
        },
      },
      { at: 1.25, fire: () => phaseEl?.classList.remove('show') },
      {
        at: 1.45,
        fire: () => {
          if (quoteEl) {
            quoteEl.innerHTML = `<p>${q[0] ?? ''}</p><p>${q[1] ?? ''}</p><p class="dim">${q[2] ?? ''}</p>`;
            quoteEl.classList.add('show');
          }
          this.audio.play('pickup', { volume: 0.8, pitch: 0.6 });
        },
      },
      { at: 3.9, fire: () => quoteEl?.classList.remove('show') },
    ];
    const wide = level === 0;
    const keys: CineKey[] = [
      { t: 0, pos: eye.clone(), look: startLook, fov: this.fovCurrent },
      {
        t: 0.2,
        pos: this.cineRig(center, wide ? 9.0 : 10.8, -4.2, 2.4),
        look: new THREE.Vector3(center.x, gy + 2.2, center.z),
        fov: wide ? 70 : 72,
        roll: 0.06,
        arc: 1.4,
      },
      {
        t: 0.62,
        pos: this.cineRig(center, wide ? 9.8 : 11.4, -2.0, 1.8),
        look: new THREE.Vector3(center.x, gy + 1.2, center.z),
        fov: wide ? 58 : 62,
        roll: -0.03,
      },
      {
        t: 0.85,
        pos: this.cineRig(center, wide ? 7.8 : 9.2, 3.0, 1.5),
        look: new THREE.Vector3(center.x, gy - 1.0, center.z),
        fov: wide ? 50 : 56,
        roll: 0.08,
        arc: 1,
      },
      {
        t: 1,
        pos: this.cineRig(center, wide ? 6.6 : 8.0, 2.2, 0.9),
        look: new THREE.Vector3(center.x, gy + 0.4, center.z),
        fov: wide ? 44 : 52,
        roll: 0,
      },
    ];
    this.startCinematic({
      kind: 'bossDeath',
      t: 0,
      duration: 4.4,
      keys,
      events,
      onDone: () => {
        // Boss secret : écran de fin dédié (pas de portail, pas de niveau enregistré).
        if (secret) {
          this.showSecretEnd();
          return;
        }
        if (level === 0) {
          this.endTimer = 0.5;
          return;
        }
        // Niveau normal : le portail s'allume dans la chambre scellée.
        this.level.openExit(level);
        this.objective = 'PORTAIL OUVERT — SORS.';
        const code = LEVELS[level]?.code ?? String(level + 1);
        this.hud.toast(`PORTAIL OUVERT — SORS DU NIVEAU ${code}`, 3);
        this.hud.dialogue('LE PORTAL S’ALLUME DERRIÈRE LA PORTE.', '', 2.5);
        this.audio.startMusic();
        this.audio.setIntensity(0.3);
      },
    });
  }

  // ------------------------------------------------------------- BOSS RUSH
  // Mode après la fin : un enchaînement sans fin de boss dans l'arène du Prélude.
  // Chaque boss vaincu rapporte des points (enregistrés comme record) et soigne 40 PV ;
  // tous les 3 boss, le palier monte : boss plus résistants, plus rapides, plus dangereux.
  // Préparation commune d'un run dans l'arène du Prélude (Boss Rush et Défi du jour) :
  // décor, joueur, audio, compteurs et état Rush remis à neuf. Les appelants appliquent ensuite
  // le mode (NG+, modificateur), la sauvegarde de départ, le dialogue et le premier boss.
  private startArenaRun(label: string, objective: string): void {
    const arenaInfo = bossArenaForLevel(0);
    this.currentLevel = 0;
    this.readyChapter = 0;
    this.hud.setLevelLabel(label);
    this.audio.init();
    this.audio.setVolumes(this.settings.volume, this.settings.musicVolume);
    this.audio.startMusic();
    this.audio.setIntensity(0.6);
    this.level.setActiveLevel(0);
    const start = new THREE.Vector3(arenaInfo.center.x, arenaInfo.groundY, arenaInfo.center.z + 5.5);
    this.player.reset(start, 0);
    this.checkpointPos.copy(start);
    this.checkpointYaw = 0;
    this.checkpointIndex = 0;
    this.elapsed = 0;
    this.nextFrenzyAt = 22 + Math.random() * 10;
    this.objective = objective;
    this.resetRunCommon();
    // Arène, Survie, FAILLE, Boss Rush et défi du jour : toutes les armes sont offertes, LANCE-CUIVRE compris.
    this.weapons.copperUnlocked = true;
    this.level.setCopperOwned(true);
    this.rush.active = true;
    this.rush.index = 0;
    this.rush.tier = 1;
    this.rush.bosses = 0;
    this.rush.between = -1;
    this.rush.ending = false;
  }

  private beginRush(): void {
    if (this.state !== 'ready' && this.state !== 'end') return;
    if (this.coopLocked()) return;
    if (!this.baseCleared()) return;
    if (this.coopAnyRun()) return;
    this.startArenaRun('BOSS RUSH — ARÈNE DU PRÉLUDE', 'BOSS RUSH — SURVIS ET ENCHAÎNE LES BOSS.');
    this.rush.daily = false;
    this.enemies.setNgPlus(this.ngActive());
    this.enemies.setRushTier(1);
    // Mutateurs choisis dans le menu : appliqués au Rush (multiplicateur de score et effets réels).
    this.applyRunModifiers('rush');
    // Record avant le run (classement normal ou classement mutateurs séparé) : sert à annoncer un
    // « NOUVEAU RECORD » à la fin, même si le score est déjà sauvegardé à chaque boss vaincu.
    this.rush.startBest = this.mutMult > 1 ? this.rushBest.mutScore : this.rushBest.score;
    const forced = this.forcedName();
    const rushTip = forced
      ? `ARME IMPOSÉE : ${forced} VERROUILLÉ · BRAS LIBRE (F)`
      : 'CHANGE D’ARME À TOUT MOMENT (1-6 · 0 · MOLETTE · V)';
    const mutHint =
      this.mutMult > 1 ? ` · MUTATEURS ×${mulTxt(this.mutMult)} (${this.mutNamesShort()}) · CLASSEMENT MUTATEURS SÉPARÉ` : '';
    this.hud.dialogue('BOSS RUSH', `PALIER TOUTES LES 3 VICTOIRES · ${rushTip}${mutHint}`, 2.8);
    this.spawnRushBoss();
    // Annonce après le toast du premier boss : sinon elle serait écrasée dans la même image.
    this.announceForcedWeapon(forced);
  }

  // Défi du jour : 5 boss imposés et un modificateur, ouvert à tous sans finir le jeu.
  private beginDaily(): void {
    if (this.state !== 'ready' && this.state !== 'end') return;
    if (this.coopLocked()) return;
    this.refreshDaily();
    this.startArenaRun(
      `DÉFI DU JOUR N°${this.dailyPlan.number} — ARÈNE DU PRÉLUDE`,
      `DÉFI DU JOUR — SURVIS ET ENCHAÎNE LES ${DAILY_BOSS_COUNT} BOSS.`,
    );
    // Le modificateur du jour s'applique après resetRunCommon (qui remet les valeurs neutres).
    this.rushMods = this.dailyPlan.mod;
    this.rush.daily = true;
    this.rush.startBest = 0;
    // Défi du jour : toujours hors NG+ et hors mutateurs (le multiplicateur de score vient du modificateur).
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1, this.rushMods.speed !== 1 ? { speed: this.rushMods.speed } : undefined);
    this.applyRunModifiers('daily');
    this.hud.dialogue(`DÉFI DU JOUR N°${this.dailyPlan.number}`, `${this.dailyPlan.mod.name} · ${DAILY_BOSS_COUNT} BOSS · CHANGE D’ARME À TOUT MOMENT (1-6 · 0 · MOLETTE · V)`, 2.6);
    this.spawnRushBoss();
  }

  // Boss du rang `idx` : parcourt les 70 boss du jeu (pas de 7, premier avec 70) ou, en défi du jour,
  // les 5 boss tirés pour la date. PV = PV du boss × courbe de palier × courbe d'index × modificateur
  // (courbes partagées avec EnemyManager : linéaires jusqu'au palier 12, puis adoucies).
  private spawnRushBoss(): void {
    const idx = this.rush.index;
    const daily = this.rush.daily;
    if (daily && idx >= DAILY_BOSS_COUNT) return;
    // Palier affiché et pris en compte pour les médailles : un palier toutes les 3 victoires en Boss Rush ;
    // en défi du jour, un palier par boss (1..5), puis palier 6 (médaille d'or) quand les 5 boss sont vaincus.
    const tier = daily ? 1 + idx : 1 + Math.floor(idx / 3);
    // Difficulté des boss : toujours un palier toutes les 3 victoires, défi du jour compris
    // (les médailles du défi ne changent pas sa difficulté, ouverte à tous).
    const diffTier = 1 + Math.floor(idx / 3);
    const prevTier = this.rush.tier;
    this.rush.tier = tier;
    this.enemies.setRushTier(diffTier, this.rushMods.speed !== 1 ? { speed: this.rushMods.speed } : undefined);
    // v1.24 : pas de 9, premier avec 70 (7 ne parcourait que 10 boss sur 70) → le cycle couvre les 70 boss, chapitre 7 compris.
    const levelIdx = daily ? (this.dailyPlan.bosses[idx] ?? idx) : (idx * 9) % LEVEL_COUNT;
    this.rush.bossLevel = levelIdx;
    this.museumRecord('seen', levelIdx);
    const def = bossForLevel(levelIdx);
    const arenaInfo = bossArenaForLevel(0);
    this.bossDef = def;
    this.bossStarted = true;
    this.bossParries = 0;
    this.bossDefeated = false;
    this.bossArenaCenter.copy(arenaInfo.center);
    this.bossGroundY = arenaInfo.groundY;
    this.enemies.clear();
    const hp = Math.round(def.hp * rushTierMul(diffTier).hp * rushIndexMul(idx) * this.rushMods.hp);
    const title = `${def.name} — ${def.subtitle}`;
    const enemy = this.enemies.spawn('boss', arenaInfo.spawn.clone(), true, {
      bossKind: def.kind,
      name: title,
      hp,
      radius: def.radius,
      height: def.height,
      arena: arenaInfo.arena,
      arenaGroundY: arenaInfo.groundY,
    });
    enemy.spawnPoint.copy(arenaInfo.spawn);
    this.onEnemySpawned();
    this.player.addShake(0.45);
    const count = daily ? `/${DAILY_BOSS_COUNT}` : '';
    this.objective = `${daily ? 'DÉFI DU JOUR' : 'BOSS'} ${idx + 1}${count} · PALIER ${tier} — ${title} — TUE-LE`;
    this.hud.toast(`${def.name} — BOSS ${idx + 1}${count} · PALIER ${tier}`, 2.6);
    this.hud.pulseBossBar();
    this.audio.play('bossRoar', { volume: 1, pitch: 0.8 + Math.min(diffTier, 12) * 0.02 });
    if (tier > prevTier) {
      // Nouveau palier : médaille éventuelle (Boss Rush comme défi du jour), annonce sonore et visuelle dédiée.
      const medals = this.grantRushMedals(false, tier);
      // Défi du jour : pas d'effet de palier de difficulté (inchangé), seulement la médaille éventuelle.
      if (!daily || medals.length > 0) {
        this.audio.play('rushTier', { volume: 0.95 });
        if (medals.length > 0) this.audio.play('medal', { volume: 0.95 });
        const medalTxt = medals.length > 0 ? `MÉDAILLE ${medals.join(', ')} · ` : '';
        const detail = daily
          ? `BOSS ${Math.min(tier, DAILY_BOSS_COUNT)}/${DAILY_BOSS_COUNT}`
          : tier >= 5
            ? 'ANNEAUX DOUBLE COURONNE · LES BOSS S’ACCÉLÈRENT'
            : 'LES BOSS S’ACCÉLÈRENT';
        this.hud.toast(`PALIER ${tier} — ${medalTxt}${detail}`, 3);
        this.fx.ring(new THREE.Vector3(arenaInfo.center.x, arenaInfo.groundY + 0.3, arenaInfo.center.z), 12);
        this.player.addShake(0.6);
      }
    }
  }

  // Boss vaincu : bonus de score, soin (sauf modificateur « soif de sang »), sauvegarde du record
  // et des médailles, puis boss suivant après 2 s — ou fin du défi du jour après le 5e boss.
  private onRushBossDead(): void {
    if (this.rush.ending) return;
    const tier = this.rush.tier;
    const daily = this.rush.daily;
    this.rush.bosses++;
    // Carnet de chasse : boss de Rush / défi du jour vaincu, défi du jour terminé (5 boss sur 5).
    this.trackHunt({
      bossKills: 1,
      rushBosses: 1,
      ...(this.bossParries === 0 ? { bossesNoParry: 1 } : {}),
      ...(daily && this.rush.bosses >= DAILY_BOSS_COUNT ? { dailyClears: 1 } : {}),
      ...(this.bossDef.kind === 'horloge' ? { horlogeKills: 1 } : {}),
      ...(this.bossDef.kind === 'machine' ? { machineKills: 1 } : {}),
      ...(this.bossDef.kind === 'metamorphe' ? { metamorpheKills: 1 } : {}),
      ...(this.bossDef.kind === 'invocateur' ? { invocateurKills: 1 } : {}),
    });
    this.museumRecord('defeated', this.rush.bossLevel);
    this.bossDefeated = true;
    this.style.add(STYLE_GAIN.bossRush);
    const bonus = rushBossBonus(tier);
    this.awardPoints(bonus);
    // Mutateur « pas de soin » : le soin du boss vaincu est coupé (et annoncé « SANS SOIN »).
    const heal = this.player.healBlocked ? 0 : Math.round(40 * this.rushMods.heal);
    if (heal > 0) this.player.heal(heal);
    this.enemies.clearProjectiles();
    const boss = this.enemies.list.find((e) => e.boss);
    const at = boss ? boss.pos.clone() : this.bossArenaCenter.clone().setY(this.bossGroundY + 1);
    this.fx.explosion(at, 5);
    this.fx.ring(at.clone().setY(this.bossGroundY + 0.2), 7);
    this.audio.play('goldFanfare', { volume: 0.9, pitch: 0.85 + Math.min(tier, 12) * 0.02 });
    this.player.addShake(0.55);
    this.hud.toast(
      `BOSS ${this.rush.bosses}${daily ? `/${DAILY_BOSS_COUNT}` : ''} VAINCU — +${Math.round(bonus * this.scoreMul())} PTS${heal > 0 ? ` · +${heal} PV` : ' · SANS SOIN'}`,
      2.6,
    );
    if (!daily) this.saveRushScore();
    if (daily && this.rush.bosses >= DAILY_BOSS_COUNT) {
      this.rush.between = 1.4;
      this.objective = 'DÉFI TERMINÉ — CALCUL DU SCORE…';
    } else {
      this.rush.between = 2.0;
      this.objective = 'BOSS VAINCU — LE SUIVANT ARRIVE…';
    }
  }

  // Enregistre le record du run en cours et les médailles (appelé à chaque boss vaincu : un plantage ne perd rien).
  // Les runs avec mutateurs alimentent leur propre record (mutScore, mutBosses, mutTier) : les records normaux restent justes.
  private saveRushScore(): void {
    if (this.rush.daily) return;
    // COOP : rien ne s'enregistre (records, classements, médailles).
    if (this.coopAnyRun()) return;
    const score = Math.round(this.points);
    if (score <= 0 && this.rush.bosses <= 0) return;
    const mutated = this.mutMult > 1;
    const best = this.rushBest;
    const cur = mutated
      ? { score: best.mutScore, bosses: best.mutBosses, tier: best.mutTier }
      : { score: best.score, bosses: best.bosses, tier: best.tier };
    const better =
      score > cur.score ||
      (score === cur.score && this.rush.bosses > cur.bosses) ||
      (score === cur.score && this.rush.bosses === cur.bosses && this.rush.tier > cur.tier);
    if (better) {
      this.rushBest = mutated
        ? { ...best, mutScore: score, mutBosses: this.rush.bosses, mutTier: this.rush.tier, mutTime: this.elapsed }
        : { ...best, score, bosses: this.rush.bosses, tier: this.rush.tier, time: this.elapsed };
    }
    // Médailles : décernées dès qu'un palier cap est atteint, même si le score n'est pas un record.
    this.grantRushMedals(true);
    if (better) saveRushBest(this.rushBest);
  }

  // Médailles : Boss Rush et défi du jour sont suivis séparément (RushBest.medals / DailyState.medals),
  // décernées dès qu'un palier cap est atteint (une seule fois chacune).
  // `announce` affiche le toast et le son quand l'appelant ne le fait pas lui-même ; `tier` = palier de médaille.
  private grantRushMedals(announce: boolean, tier = this.rush.tier): string[] {
    // COOP : aucune médaille ni sauvegarde de record.
    if (this.coopAnyRun()) return [];
    const daily = this.rush.daily;
    const defs = daily ? DAILY_MEDALS : RUSH_MEDALS;
    // Runs avec mutateurs : leurs propres médailles (mutMedals), séparées des médailles normales.
    const mutated = !daily && this.mutMult > 1;
    const owned = daily ? this.daily.medals : mutated ? this.rushBest.mutMedals : this.rushBest.medals;
    const gained: string[] = [];
    for (const m of defs) {
      if (tier >= m.tier && !owned.includes(m.id)) {
        owned.push(m.id);
        this.rush.newMedals.push(m.id);
        gained.push(m.name);
        if (announce) {
          this.audio.play('medal', { volume: 0.95 });
          this.hud.toast(`MÉDAILLE ${m.name} — PALIER ${m.tier} ATTEINT`, 3);
          this.fx.ring(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.0, this.player.pos.z), 4.5);
        }
      }
    }
    if (gained.length > 0) {
      if (daily) saveDaily(this.daily);
      else saveRushBest(this.rushBest);
    }
    return gained;
  }

  // Chaque image en Rush : rappel du joueur dans l'arène et compte à rebours avant le boss suivant.
  private updateRush(dt: number): void {
    const arenaInfo = bossArenaForLevel(0);
    const c = arenaInfo.center;
    const dx = this.player.pos.x - c.x;
    const dz = this.player.pos.z - c.z;
    const r = arenaInfo.arena.kind === 'circle' ? arenaInfo.arena.r - 1.2 : 18.3;
    const d = Math.hypot(dx, dz);
    if (d > r && d > 0.0001) {
      const k = r / d;
      this.player.pos.x = c.x + dx * k;
      this.player.pos.z = c.z + dz * k;
    }
    if (this.rush.between > 0) {
      this.rush.between -= dt;
      if (this.rush.between <= 0) {
        this.rush.between = -1;
        // Défi du jour : après le 5e boss, le run se termine par l'écran du défi.
        if (this.rush.daily && this.rush.bosses >= DAILY_BOSS_COUNT) {
          this.showRushEnd();
          return;
        }
        this.rush.index++;
        this.spawnRushBoss();
      }
    }
  }

  // Mort du joueur en Rush (ou fin du défi du jour) : écran de fin dédié (score, boss, palier,
  // record, rang local, médailles ; ou meilleur du jour et série pour le défi).
  private showRushEnd(): void {
    if (this.coopAnyRun()) {
      this.rush.ending = true;
      this.rush.between = -1;
      if (this.coop.role !== 'guest') this.coopHostWin();
      return;
    }
    if (this.rush.ending) return;
    this.rush.ending = true;
    this.rush.between = -1;
    this.enemies.clearProjectiles();
    this.hud.hideDeath();
    const daily = this.rush.daily;
    const score = Math.round(this.points);
    const gradeLetter = rushGrade(score);
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    if (daily) {
      this.showDailyEnd(score, gradeLetter);
      return;
    }
    const shards = this.awardRunShards({ kind: 'rush', grade: gradeLetter, bosses: this.rush.bosses });
    this.saveRushScore();
    // Runs avec mutateurs : classement, rangs et records séparés des runs normaux.
    const mutated = this.mutMult > 1;
    const improved = score > this.rush.startBest && score > 0;
    const run: RushRun = {
      score,
      bosses: this.rush.bosses,
      tier: this.rush.tier,
      time: this.elapsed,
      ng: this.ngActive(),
      date: Date.now(),
      mut: mutated ? this.mutMult : undefined,
    };
    const board = mutated ? this.rushBest.mutRuns : this.rushBest.runs;
    const tierBoard = mutated ? this.rushBest.mutTierBest : this.rushBest.tierBest;
    const rank = rushRunRank(board, run);
    const tierRank = tierRunRank(tierBoard, run);
    const fresh = this.rush.newMedals.slice();
    this.rush.newMedals = [];
    if (this.rush.bosses > 0) {
      if (mutated) {
        this.rushBest.mutRuns = pushRushRun(this.rushBest.mutRuns, run);
        this.rushBest.mutTierBest = pushTierRun(this.rushBest.mutTierBest, run);
      } else {
        this.rushBest.runs = pushRushRun(this.rushBest.runs, run);
        this.rushBest.tierBest = pushTierRun(this.rushBest.tierBest, run);
      }
      saveRushBest(this.rushBest);
    }
    const bestScore = mutated ? this.rushBest.mutScore : this.rushBest.score;
    const bestBosses = mutated ? this.rushBest.mutBosses : this.rushBest.bosses;
    const bestTier = mutated ? this.rushBest.mutTier : this.rushBest.tier;
    this.audio.play(improved ? 'goldFanfare' : 'pickup', { volume: 1 });
    const ngTag = `${this.ngActive() ? ' · NOUVEAU JEU + (SCORE ×1,25, ANNEAUX DOUBLE COURONNE)' : ''}${mutated ? ` · MUTATEURS ×${mulTxt(this.mutMult)} (${this.mutNamesShort()}) · CLASSEMENT MUTATEURS SÉPARÉ` : ''}`;
    const medalNote =
      fresh.length > 0
        ? ` · MÉDAILLE${fresh.length > 1 ? 'S' : ''} ${fresh.map((id) => RUSH_MEDALS.find((m) => m.id === id)?.name ?? id).join(', ')} DÉBLOQUÉE${fresh.length > 1 ? 'S' : ''}`
        : '';
    const rankNote = this.rush.bosses > 0 ? ` · RANG LOCAL #${rank} (${mutated ? 'MUTATEURS' : 'GÉNÉRAL'}) · #${tierRank} (PALIER ${this.rush.tier})` : '';
    const note = improved
      ? `NOUVEAU RECORD${mutated ? ' MUTATEURS' : ''} ENREGISTRÉ : ${score} POINTS · ${this.rush.bosses} BOSS · PALIER ${this.rush.tier}${rankNote}${medalNote}${ngTag}.`
      : bestScore > 0
        ? `RECORD${mutated ? ' MUTATEURS' : ''} À BATTRE : ${bestScore} POINTS · ${bestBosses} BOSS · PALIER ${bestTier}${rankNote}${medalNote}${ngTag}.`
        : `AUCUN RECORD ENREGISTRÉ — VAINCS AU MOINS UN BOSS POUR OUVRIR LE TABLEAU DES RECORDS${medalNote}${ngTag}.`;
    const earnedMedals = mutated ? this.rushBest.mutMedals : this.rushBest.medals;
    const data: EndData = {
      kicker: `BOSS RUSH TERMINÉ — ${this.rush.bosses} BOSS VAINCU${this.rush.bosses > 1 ? 'S' : ''}`,
      title: improved ? 'NOUVEAU RECORD DU BOSS RUSH.' : 'LE BOSS RUSH T’ATTEND.',
      rush: true,
      ngPlus: this.ngActive(),
      time: this.elapsed,
      kills: this.rush.bosses,
      killsTotal: this.rush.bosses,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: 0,
      secretsTotal: 0,
      deaths: this.deaths,
      points: score,
      grade: gradeLetter,
      perfect: false,
      // Pas de lignes de moyenne : le rang du Rush est un barème de score, et les cartes stats suffisent.
      breakdown: [],
      calcNote: RUSH_GRADE_NOTE,
      medals: RUSH_MEDALS.map((m) => ({ cls: m.id, name: m.name, tier: m.tier, earned: earnedMedals.includes(m.id), fresh: fresh.includes(m.id) })),
      stats: [
        { label: 'SCORE', value: `${score}` },
        { label: 'BOSS VAINCUS', value: `${this.rush.bosses}` },
        { label: 'PALIER ATTEINT', value: `${this.rush.tier}` },
        { label: 'TEMPS', value: fmtTime(this.elapsed) },
        { label: 'MULTIPLICATEUR', value: `×${mulTxt(this.mutMult)}` },
        { label: mutated ? 'RECORD MUTATEURS' : 'RECORD', value: `${bestScore}` },
        { label: 'RANG LOCAL', value: this.rush.bosses > 0 ? `#${rank} ${mutated ? 'MUTATEURS' : 'GÉNÉRAL'} · #${tierRank} PALIER` : '—' },
      ],
      shards,
      note,
      next: false,
      replay: true,
      replayLabel: 'REJOUER LE BOSS RUSH',
      menu: true,
      lore: false,
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
  }

  // Fin du défi du jour : enregistre le meilleur score du jour et la série, puis affiche l'écran.
  private showDailyEnd(score: number, gradeLetter: string): void {
    // Date du plan : si minuit passe pendant le run, le score reste crédité au défi commencé.
    const key = this.dailyPlan.key;
    const today = dailyBestFor(this.daily, key);
    const improved = score > today.score && score > 0;
    const completed = this.rush.bosses >= DAILY_BOSS_COUNT;
    const shards = this.awardRunShards({ kind: 'daily', grade: gradeLetter, bosses: this.rush.bosses });
    // Défi du jour terminé (5/5) : palier 6 atteint, donc médaille d'or (et les paliers précédents au passage).
    if (completed) {
      this.rush.tier = Math.max(this.rush.tier, DAILY_BOSS_COUNT + 1);
      this.grantRushMedals(false);
    }
    const fresh = this.rush.newMedals.slice();
    this.rush.newMedals = [];
    if (this.rush.bosses > 0) {
      // Série : premier jour compté, lendemain d'un jour compté (+1), ou déjà compté aujourd'hui (inchangée).
      if (this.daily.lastDate !== key) {
        this.daily.streak = this.daily.lastDate === previousDateKey(key) ? this.daily.streak + 1 : 1;
        this.daily.lastDate = key;
      }
      if (improved) {
        this.daily.todayDate = key;
        this.daily.todayScore = score;
        this.daily.todayBosses = this.rush.bosses;
        this.daily.todayTime = this.elapsed;
      }
      saveDaily(this.daily);
    }
    const streak = dailyStreakFor(this.daily, key);
    const streakTxt = `${streak} JOUR${streak > 1 ? 'S' : ''}`;
    this.audio.play(improved || completed ? 'goldFanfare' : 'pickup', { volume: 1 });
    if (fresh.length > 0) this.audio.play('medal', { volume: 0.95 });
    const streakLine = `SÉRIE ${streakTxt}${fresh.length > 0 ? ` · MÉDAILLE${fresh.length > 1 ? 'S' : ''} ${fresh.map((id) => DAILY_MEDALS.find((m) => m.id === id)?.name ?? id).join(', ')} DÉBLOQUÉE${fresh.length > 1 ? 'S' : ''}` : ''}`;
    const note = improved
      ? `NOUVEAU RECORD DU JOUR : ${score} POINTS · ${this.rush.bosses}/${DAILY_BOSS_COUNT} BOSS · ${streakLine} · UN AUTRE DÉFI T’ATTEND DEMAIN.`
      : this.daily.todayScore > 0
        ? `MEILLEUR DU JOUR : ${this.daily.todayScore} POINTS · ${this.daily.todayBosses}/${DAILY_BOSS_COUNT} BOSS · ${streakLine} · REJOUE POUR AMÉLIORER TON SCORE DU JOUR.`
        : `AUCUN SCORE ENREGISTRÉ AUJOURD’HUI — VAINCS AU MOINS UN BOSS POUR OUVRIR TON MEILLEUR DU JOUR.`;
    const data: EndData = {
      kicker: `DÉFI DU JOUR N°${this.dailyPlan.number} — ${this.rush.bosses}/${DAILY_BOSS_COUNT} BOSS VAINCU${this.rush.bosses > 1 ? 'S' : ''}${this.rush.bosses > 0 ? ` · PALIER ${this.rush.tier}` : ''}`,
      title: completed ? 'DÉFI DU JOUR TERMINÉ.' : improved ? 'NOUVEAU RECORD DU JOUR.' : 'DÉFI DU JOUR.',
      daily: true,
      time: this.elapsed,
      kills: this.rush.bosses,
      killsTotal: DAILY_BOSS_COUNT,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: 0,
      secretsTotal: 0,
      deaths: this.deaths,
      points: score,
      grade: gradeLetter,
      perfect: false,
      breakdown: [],
      calcNote: RUSH_GRADE_NOTE,
      medals: DAILY_MEDALS.map((m) => ({ cls: m.id, name: m.name, tier: m.tier, earned: this.daily.medals.includes(m.id), fresh: fresh.includes(m.id) })),
      stats: [
        { label: 'SCORE', value: `${score}` },
        { label: 'BOSS VAINCUS', value: `${this.rush.bosses} / ${DAILY_BOSS_COUNT}` },
        { label: 'PALIER ATTEINT', value: `${this.rush.tier}` },
        { label: 'TEMPS', value: fmtTime(this.elapsed) },
        { label: 'MEILLEUR DU JOUR', value: this.daily.todayScore > 0 ? `${this.daily.todayScore}` : 'AUCUN' },
        { label: 'SÉRIE', value: streakTxt },
        { label: 'MODIFICATEUR', value: this.dailyPlan.mod.name.split(' — ')[0] ?? this.dailyPlan.mod.name },
      ],
      shards,
      note,
      next: false,
      replay: true,
      replayLabel: 'REJOUER LE DÉFI DU JOUR',
      menu: true,
      lore: false,
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
  }

  // ------------------------------------------------------------- SURVIE À VAGUES
  // Mode sans fin dans l'arène du Prélude : des vagues d'ennemis de plus en plus nombreuses et
  // résistantes, un palier toutes les 3 vagues (dégâts, vitesse et cadence via la courbe du Rush),
  // un bonus de score par vague nettoyée, un record séparé pour les runs avec mutateurs et un
  // écran de fin à la mort (une seule vie).
  private beginSurvival(): void {
    if (this.state !== 'ready' && this.state !== 'end') return;
    if (this.coopLocked()) return;
    if (this.coopAnyRun()) return;
    this.startArenaRun('SURVIE — ARÈNE DU PRÉLUDE', 'SURVIE — SURVIS AUX VAGUES.');
    // La Survie réutilise la préparation de l'arène du Rush, mais sans boss ni état Rush.
    this.rush.active = false;
    this.rush.daily = false;
    this.enemies.setNgPlus(this.ngActive());
    this.enemies.setRushTier(1);
    // Mutateurs : appliqués à la Survie (boss enragés et une seule vie sans effet : aucun boss, déjà une vie).
    this.applyRunModifiers('survival');
    this.surv.active = true;
    this.surv.wave = 0;
    this.surv.cleared = 0;
    this.surv.tier = 1;
    this.surv.between = -1;
    this.surv.ending = false;
    const forced = this.forcedName();
    const mutHint = this.mutMult > 1 ? ` · MUTATEURS ×${mulTxt(this.mutMult)} (${this.mutNamesShort()}) · CLASSEMENT MUTATEURS SÉPARÉ` : '';
    const armTip = forced ? `ARME IMPOSÉE : ${forced} VERROUILLÉ · BRAS LIBRE (F)` : 'CHANGE D’ARME (1-6 · 0 · MOLETTE · V)';
    this.hud.dialogue('SURVIE À VAGUES', `VAGUES SANS FIN · PALIER TOUTES LES 3 VAGUES · ${armTip}${mutHint}`, 2.8);
    this.spawnSurvivalWave(1);
    // Annonce après le toast de la première vague : sinon elle serait écrasée dans la même image.
    this.announceForcedWeapon(forced);
  }

  // Lance une vague : hostiles répartis en cercle autour du centre de l'arène, PV renforcés par la vague.
  private spawnSurvivalWave(wave: number): void {
    const arenaInfo = bossArenaForLevel(0);
    const c = arenaInfo.center;
    const gy = arenaInfo.groundY;
    const prevTier = this.surv.tier;
    const tier = survivalTier(wave);
    this.surv.wave = wave;
    this.surv.tier = tier;
    this.surv.between = -1;
    this.enemies.setRushTier(tier);
    const list = rollSurvivalWave(wave);
    const hpMul = survivalHpMul(wave);
    const spin = wave * 0.83;
    for (let i = 0; i < list.length; i++) {
      const item = list[i]!;
      const ang = spin + (i / list.length) * Math.PI * 2;
      const r = 10.5 + (i % 3) * 1.8;
      const x = c.x + Math.cos(ang) * r;
      const z = c.z + Math.sin(ang) * r;
      const baseHp = ENEMY_CFG[item.type].hp;
      this.enemies.spawn(item.type, new THREE.Vector3(x, gy, z), false, {
        hp: Math.max(1, Math.round(baseHp * hpMul)),
        elite: item.elite,
      });
      this.onEnemySpawned();
    }
    this.objective = `SURVIE — VAGUE ${wave} · PALIER ${tier} — ÉLIMINE LES ${list.length} HOSTILES`;
    this.hud.toast(`VAGUE ${wave} — ${list.length} HOSTILES · PALIER ${tier}`, 2.2);
    this.audio.play('bossRoar', { volume: 0.42, pitch: 1.2 + Math.min(0.55, wave * 0.02) });
    if (tier > prevTier && wave > 1) {
      this.audio.play('rushTier', { volume: 0.95 });
      this.hud.toast(`PALIER ${tier} — LES ENNEMIS SE RENFORCENT`, 3);
      this.fx.ring(new THREE.Vector3(c.x, gy + 0.3, c.z), 12);
      this.player.addShake(0.6);
    }
  }

  // Enregistre le record de Survie en cours (classement normal ou classement mutateurs séparé).
  private saveSurvivalScore(): void {
    // COOP : rien ne s'enregistre (records, classements, éclats).
    if (this.coopAnyRun()) return;
    const score = Math.round(this.points);
    const cleared = this.surv.cleared;
    if (cleared <= 0) return;
    const mutated = this.mutMult > 1;
    // Palier atteint : le plus haut palier de la vague en cours (même si elle n'est pas encore nettoyée).
    const tier = Math.max(survivalTier(cleared), this.surv.tier);
    const cur = this.survival;
    if (mutated) {
      const better = score > cur.mutScore || (score === cur.mutScore && (cleared > cur.mutWave || (cleared === cur.mutWave && tier > cur.mutTier)));
      if (better) {
        this.survival = { ...cur, mutScore: score, mutWave: cleared, mutTier: tier, mutTime: this.elapsed };
        saveSurvival(this.survival);
      }
    } else {
      const better = score > cur.score || (score === cur.score && (cleared > cur.wave || (cleared === cur.wave && tier > cur.tier)));
      if (better) {
        this.survival = { ...cur, score, wave: cleared, tier, time: this.elapsed };
        saveSurvival(this.survival);
      }
    }
  }

  // Chaque image en Survie : joueur retenu dans le cercle de l'arène, pause entre vagues, vague suivante.
  private updateSurvival(dt: number): void {
    if (!this.surv.active) return;
    const arenaInfo = bossArenaForLevel(0);
    const c = arenaInfo.center;
    const dx = this.player.pos.x - c.x;
    const dz = this.player.pos.z - c.z;
    const r = arenaInfo.arena.kind === 'circle' ? arenaInfo.arena.r - 1.2 : 18.3;
    const d = Math.hypot(dx, dz);
    if (d > r && d > 0.0001) {
      const k = r / d;
      this.player.pos.x = c.x + dx * k;
      this.player.pos.z = c.z + dz * k;
    }
    if (this.surv.between > 0) {
      this.surv.between -= dt;
      if (this.surv.between <= 0) {
        this.surv.between = -1;
        this.spawnSurvivalWave(this.surv.wave + 1);
      }
      return;
    }
    if (this.surv.ending || this.enemies.getAliveCount() > 0) return;
    // Vague nettoyée : bonus de score, record sauvegardé, pause courte puis vague suivante.
    const wave = this.surv.wave;
    this.surv.cleared = Math.max(this.surv.cleared, wave);
    this.trackHunt({ survivalWaves: 1 });
    const bonus = survivalWaveBonus(wave);
    this.awardPoints(bonus);
    this.style.add(STYLE_GAIN.survivalWave);
    this.saveSurvivalScore();
    this.audio.play('goldFanfare', { volume: 0.55, pitch: 0.9 + Math.min(0.5, wave * 0.02) });
    this.hud.toast(
      `VAGUE ${wave} TERMINÉE — +${Math.round(bonus * this.scoreMul())} PTS · VAGUE ${wave + 1} DANS ${SURV_BREAK.toFixed(1).replace('.', ',')} S`,
      2.6,
    );
    this.fx.ring(new THREE.Vector3(this.player.pos.x, this.player.pos.y + 0.2, this.player.pos.z), 5);
    this.surv.between = SURV_BREAK;
    this.objective = `VAGUE ${wave} TERMINÉE — PRÉPARE-TOI…`;
  }

  // Mort en Survie : écran de fin dédié (score, vagues, palier, record séparé, rang local).
  private showSurvivalEnd(): void {
    if (this.coopAnyRun()) {
      this.surv.ending = true;
      this.surv.between = -1;
      if (this.coop.role !== 'guest') this.coopHostWin();
      return;
    }
    if (this.surv.ending) return;
    this.surv.ending = true;
    this.surv.between = -1;
    this.enemies.clearProjectiles();
    this.hud.hideDeath();
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    const mutated = this.mutMult > 1;
    const score = Math.round(this.points);
    const cleared = Math.max(0, this.surv.cleared);
    const tier = Math.max(cleared > 0 ? survivalTier(cleared) : 1, this.surv.tier);
    this.surv.cleared = cleared;
    // Records avant la mort : un score égal avec plus de vagues (ou un palier plus haut) est aussi un nouveau record.
    const prevScore = mutated ? this.survival.mutScore : this.survival.score;
    const prevWave = mutated ? this.survival.mutWave : this.survival.wave;
    const prevTier = mutated ? this.survival.mutTier : this.survival.tier;
    this.saveSurvivalScore();
    // Le record est daté de la fin réelle du run (mort) et non du dernier nettoyage de vague.
    if (mutated && cleared > 0 && score === this.survival.mutScore && cleared === this.survival.mutWave) {
      this.survival = { ...this.survival, mutTier: Math.max(this.survival.mutTier, tier), mutTime: this.elapsed };
      saveSurvival(this.survival);
    } else if (!mutated && cleared > 0 && score === this.survival.score && cleared === this.survival.wave) {
      this.survival = { ...this.survival, tier: Math.max(this.survival.tier, tier), time: this.elapsed };
      saveSurvival(this.survival);
    }
    const improved =
      score > 0 &&
      cleared > 0 &&
      (score > prevScore || (score === prevScore && (cleared > prevWave || (cleared === prevWave && tier > prevTier))));
    const run: SurvivalRun = {
      score,
      wave: cleared,
      tier,
      kills: this.kills,
      time: this.elapsed,
      ng: this.ngActive(),
      date: Date.now(),
      mut: mutated ? this.mutMult : undefined,
    };
    const board = mutated ? this.survival.mutRuns : this.survival.runs;
    const rank = survivalRunRank(board, run);
    if (cleared > 0) {
      if (mutated) this.survival.mutRuns = pushSurvivalRun(this.survival.mutRuns, run);
      else this.survival.runs = pushSurvivalRun(this.survival.runs, run);
      saveSurvival(this.survival);
    }
    const bestScore = mutated ? this.survival.mutScore : this.survival.score;
    const bestWave = mutated ? this.survival.mutWave : this.survival.wave;
    const gradeLetter = rushGrade(score);
    this.audio.play(improved ? 'goldFanfare' : 'pickup', { volume: 1 });
    const ngTag = `${this.ngActive() ? ' · NOUVEAU JEU + (SCORE ×1,25)' : ''}${mutated ? ` · MUTATEURS ×${mulTxt(this.mutMult)} (${this.mutNamesShort()}) · CLASSEMENT MUTATEURS SÉPARÉ` : ''}`;
    const rankNote = cleared > 0 ? ` · RANG LOCAL #${rank} (${mutated ? 'MUTATEURS' : 'GÉNÉRAL'})` : '';
    const note = improved
      ? `NOUVEAU RECORD${mutated ? ' MUTATEURS' : ''} DE SURVIE : ${score} POINTS · ${cleared} VAGUE${cleared > 1 ? 'S' : ''} TERMINÉE${cleared > 1 ? 'S' : ''} · PALIER ${tier}${rankNote}${ngTag}.`
      : bestScore > 0
        ? `RECORD${mutated ? ' MUTATEURS' : ''} À BATTRE : ${bestScore} POINTS · ${bestWave} VAGUE${bestWave > 1 ? 'S' : ''} · PALIER ${mutated ? this.survival.mutTier : this.survival.tier}${rankNote}${ngTag}.`
        : `AUCUN RECORD ENREGISTRÉ — TERMINE AU MOINS UNE VAGUE POUR OUVRIR LE CLASSEMENT${ngTag}.`;
    const shards = this.awardRunShards({ kind: 'survival', grade: gradeLetter, waves: cleared });
    const data: EndData = {
      kicker: `SURVIE TERMINÉE — ${cleared} VAGUE${cleared > 1 ? 'S' : ''} TERMINÉE${cleared > 1 ? 'S' : ''}`,
      title: improved ? 'NOUVEAU RECORD DE SURVIE.' : 'LA HORDE T’A SUBMERGÉ.',
      rush: true,
      survival: true,
      ngPlus: this.ngActive(),
      time: this.elapsed,
      kills: this.kills,
      killsTotal: this.kills,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: 0,
      secretsTotal: 0,
      deaths: this.deaths,
      points: score,
      grade: gradeLetter,
      perfect: false,
      breakdown: [],
      calcNote: RUSH_GRADE_NOTE,
      stats: [
        { label: 'SCORE', value: `${score}` },
        { label: 'VAGUES TERMINÉES', value: `${cleared}` },
        { label: 'PALIER ATTEINT', value: `${tier}` },
        { label: 'TEMPS', value: fmtTime(this.elapsed) },
        { label: 'KILLS', value: `${this.kills}` },
        { label: 'MULTIPLICATEUR', value: `×${mulTxt(this.mutMult)}` },
        { label: mutated ? 'RECORD MUTATEURS' : 'RECORD', value: `${bestScore}` },
        { label: 'RANG LOCAL', value: cleared > 0 ? `#${rank} ${mutated ? 'MUTATEURS' : 'GÉNÉRAL'}` : '—' },
      ],
      shards,
      note,
      next: false,
      replay: true,
      replayLabel: 'REJOUER LA SURVIE',
      menu: true,
      lore: false,
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
  }

  // ------------------------------------------------------------------ FAILLE
  // Mode à graine : 3 secteurs (tous les chapitres) puis un boss tiré par la graine, une seule vie,
  // sans mutateurs ni NG+. Même code court = même faille ; meilleur score enregistré par graine.
  private beginRift(rawCode?: string, tier?: number): void {
    if (this.state !== 'ready' && this.state !== 'end') return;
    if (this.coopLocked()) return;
    let seed: number;
    if (rawCode !== undefined) {
      const parsed = parseRiftCode(rawCode);
      if (!parsed) {
        this.hud.toast('CODE DE FAILLE INVALIDE — 6 CARACTÈRES, EXEMPLE : K7M2QX', 2.8);
        return;
      }
      seed = parsed.seed;
    } else {
      seed = randomRiftSeed();
    }
    // Palier choisi avant le run (1 à 3) : même graine, mêmes secteurs et même boss, difficulté et seuils distincts.
    const tierDef = riftTier(tier ?? this.riftTier);
    const plan = generateRift(seed, tierDef.tier);
    const tierLabel = tierDef.label;
    this.riftTier = tierDef.tier;
    if (this.riftSave.armedTier !== tierDef.tier) {
      this.riftSave = { ...this.riftSave, armedTier: tierDef.tier };
      saveRift(this.riftSave);
    }
    this.museumLayer.classList.add('hidden');
    this.startArenaRun(
      `◆ FAILLE #${plan.code} — ${tierLabel} · SECTEUR 1/${RIFT_SECTORS}`,
      `FAILLE #${plan.code} — ${tierLabel} · SECTEUR 1/${RIFT_SECTORS} : ÉLIMINE LA VAGUE.`,
    );
    // La FAILLE réutilise la préparation de l'arène sans état Rush : sans mutateurs ni NG+.
    this.rush.active = false;
    this.rush.daily = false;
    this.rift = {
      active: true,
      ending: false,
      shown: false,
      code: plan.code,
      seed: plan.seed,
      tier: tierDef.tier,
      sector: 0,
      phase: 'sectors',
      between: -1,
      endTimer: -1,
      bossLevel: plan.bossLevel,
      bossName: plan.bossName,
      sectorsCleared: 0,
      boss: false,
      plan,
    };
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1);
    this.applyRunModifiers('rift');
    this.objective = `FAILLE #${plan.code} — ${tierLabel} · SECTEUR 1/${RIFT_SECTORS} (« ${plan.sectors[0]?.name ?? 'SECTEUR'} ») : ÉLIMINE LA VAGUE.`;
    this.hud.dialogue(
      `FAILLE #${plan.code} — ${tierLabel}`,
      `GRAINE ${plan.seed} · ${riftTierHint(tierDef.tier)} · ${RIFT_SECTORS} SECTEURS · ENNEMIS DE TOUS LES CHAPITRES · BOSS TIRÉ PAR LA GRAINE · UNE VIE · SANS MUTATEURS`,
      3.0,
    );
    this.spawnRiftSector();
  }

  // Ouvre un secteur de la faille : hostiles générés par la graine, répartis en cercle dans l'arène du Prélude.
  private spawnRiftSector(): void {
    const plan = this.rift.plan;
    if (!plan) return;
    const sec = this.rift.sector;
    const data = plan.sectors[sec];
    if (!data) return;
    const arenaInfo = bossArenaForLevel(0);
    const c = arenaInfo.center;
    const gy = arenaInfo.groundY;
    const tierLabel = riftTierLabel(this.rift.tier);
    this.hud.setLevelLabel(`◆ FAILLE #${plan.code} — ${tierLabel} · SECTEUR ${sec + 1}/${RIFT_SECTORS}`);
    this.rift.phase = 'sectors';
    this.rift.between = -1;
    for (const item of data.enemies) {
      const x = c.x + Math.cos(item.ang) * item.rad;
      const z = c.z + Math.sin(item.ang) * item.rad;
      const baseHp = ENEMY_CFG[item.type].hp;
      this.enemies.spawn(item.type, new THREE.Vector3(x, gy, z), false, {
        hp: Math.max(1, Math.round(baseHp * item.hpMul)),
        elite: item.elite,
      });
      this.onEnemySpawned();
    }
    this.objective = `FAILLE #${plan.code} — ${tierLabel} · SECTEUR ${sec + 1}/${RIFT_SECTORS} (« ${data.name} ») : ÉLIMINE LES ${data.enemies.length} HOSTILES.`;
    this.hud.toast(`SECTEUR ${sec + 1}/${RIFT_SECTORS} — ${data.name} · ${data.enemies.length} HOSTILES`, 2.4);
    this.audio.play('bossRoar', { volume: 0.38, pitch: 1.3 + sec * 0.1 });
  }

  // Secteur nettoyé : bonus de points, puis secteur suivant (2,2 s) ou arrivée du boss de la graine (1,8 s).
  private clearRiftSector(): void {
    if (!this.rift.active || this.rift.ending || this.rift.phase !== 'sectors') return;
    const sec = this.rift.sector;
    this.rift.sectorsCleared = sec + 1;
    // Carnet de chasse : secteur de FAILLE bouclé (palier III compris).
    this.trackHunt({ riftSectors: 1, ...(this.rift.tier === 3 ? { riftTier3Sectors: 1 } : {}) });
    const bonus = riftSectorBonus(sec, riftTier(this.rift.tier).bonusMul);
    this.awardPoints(bonus);
    const arenaInfo = bossArenaForLevel(0);
    this.fx.ring(new THREE.Vector3(arenaInfo.center.x, arenaInfo.groundY + 0.3, arenaInfo.center.z), 12);
    this.rift.phase = 'between';
    if (sec + 1 < RIFT_SECTORS) {
      this.rift.between = 2.2;
      this.objective = `FAILLE #${this.rift.code} — SECTEUR ${sec + 1}/${RIFT_SECTORS} NETTOYÉ — LE SUIVANT S’OUVRE…`;
      this.hud.toast(`SECTEUR ${sec + 1}/${RIFT_SECTORS} NETTOYÉ — +${Math.round(bonus)} PTS`, 2.6);
      this.audio.play('pickup', { volume: 0.9, pitch: 0.9 });
    } else {
      this.rift.between = 1.8;
      this.objective = `FAILLE #${this.rift.code} — LE BOSS DE LA GRAINE S’ÉVEILLE…`;
      this.hud.toast(`SECTEUR 3/3 NETTOYÉ — +${Math.round(bonus)} PTS · LE BOSS DE LA GRAINE ARRIVE`, 2.8);
      this.audio.play('rushTier', { volume: 0.95 });
    }
  }

  // Boss de la graine : un des ${LEVEL_COUNT} boss, tiré par la graine, dans l'arène du Prélude.
  private spawnRiftBoss(): void {
    const plan = this.rift.plan;
    if (!plan) return;
    const def = bossForLevel(plan.bossLevel);
    const arenaInfo = bossArenaForLevel(0);
    this.rift.phase = 'boss';
    this.rift.bossName = def.name;
    this.bossDef = def;
    this.bossStarted = true;
    this.bossParries = 0;
    this.bossDefeated = false;
    this.bossArenaCenter.copy(arenaInfo.center);
    this.bossGroundY = arenaInfo.groundY;
    this.enemies.setRushTier(1);
    this.enemies.clear();
    this.museumRecord('seen', plan.bossLevel);
    const hp = Math.max(1, Math.round(def.hp * plan.bossHpMul));
    const title = `${def.name} — ${def.subtitle}`;
    const enemy = this.enemies.spawn('boss', arenaInfo.spawn.clone(), true, {
      bossKind: plan.bossKind,
      name: title,
      hp,
      radius: def.radius,
      height: def.height,
      arena: arenaInfo.arena,
      arenaGroundY: arenaInfo.groundY,
    });
    enemy.spawnPoint.copy(arenaInfo.spawn);
    this.onEnemySpawned();
    this.player.addShake(0.45);
    this.hud.setLevelLabel(`◆ FAILLE #${plan.code} — ${riftTierLabel(this.rift.tier)} · BOSS : ${def.name}`);
    this.objective = `FAILLE #${plan.code} — BOSS DE LA GRAINE : ${title} — TUE-LE`;
    this.hud.toast(`BOSS DE LA FAILLE — ${def.name}`, 2.8);
    this.hud.pulseBossBar();
    this.audio.play('bossRoar', { volume: 1, pitch: 0.85 });
  }

  // Boss de la graine vaincu : la faille est scellée, le run se clôt sur l'écran de fin dédié.
  private onRiftBossDead(): void {
    if (!this.rift.active || this.rift.ending) return;
    this.rift.boss = true;
    this.rift.ending = true;
    this.rift.phase = 'ending';
    this.rift.between = -1;
    this.bossDefeated = true;
    this.museumRecord('defeated', this.rift.bossLevel);
    this.style.add(STYLE_GAIN.bossRift);
    const bonus = riftBossBonus(riftTier(this.rift.tier).bonusMul);
    this.awardPoints(bonus);
    this.enemies.clearProjectiles();
    const boss = this.enemies.list.find((e) => e.boss);
    const at = boss ? boss.pos.clone() : this.bossArenaCenter.clone().setY(this.bossGroundY + 1);
    this.fx.explosion(at, 6);
    this.fx.ring(at.clone().setY(this.bossGroundY + 0.2), 12);
    this.audio.play('goldFanfare', { volume: 0.95, pitch: 0.85 });
    this.player.addShake(0.7);
    this.hud.toast(`BOSS DE LA FAILLE VAINCU — +${Math.round(bonus)} PTS · FAILLE SCELLÉE`, 3);
    this.objective = 'FAILLE SCELLÉE — CALCUL DU SCORE…';
    this.rift.endTimer = 1.6;
  }

  // Chaque image en FAILLE : joueur retenu dans l'arène, compte à rebours entre secteurs, détection du secteur nettoyé.
  private updateRift(dt: number): void {
    if (!this.rift.active) return;
    const arenaInfo = bossArenaForLevel(0);
    const c = arenaInfo.center;
    const dx = this.player.pos.x - c.x;
    const dz = this.player.pos.z - c.z;
    const r = arenaInfo.arena.kind === 'circle' ? arenaInfo.arena.r - 1.2 : 18.3;
    const d = Math.hypot(dx, dz);
    if (d > r && d > 0.0001) {
      const k = r / d;
      this.player.pos.x = c.x + dx * k;
      this.player.pos.z = c.z + dz * k;
    }
    if (this.rift.endTimer > 0) {
      this.rift.endTimer -= dt;
      if (this.rift.endTimer <= 0) {
        this.rift.endTimer = -1;
        this.showRiftEnd();
      }
      return;
    }
    if (this.rift.phase === 'between' && this.rift.between > 0) {
      this.rift.between -= dt;
      if (this.rift.between <= 0) {
        this.rift.between = -1;
        if (this.rift.sector + 1 < RIFT_SECTORS) {
          this.rift.sector++;
          this.spawnRiftSector();
        } else {
          this.spawnRiftBoss();
        }
      }
      return;
    }
    if (this.rift.phase === 'sectors' && !this.rift.ending && this.enemies.getAliveCount() === 0) {
      this.clearRiftSector();
    }
  }

  // Fin d'un run de FAILLE (mort ou boss vaincu) : score, graine et code court à partager, meilleur score de la graine.
  private showRiftEnd(): void {
    if (this.coopAnyRun()) {
      this.rift.ending = true;
      this.rift.endTimer = -1;
      if (this.coop.role !== 'guest') this.coopHostWin();
      return;
    }
    if (!this.rift.active || this.rift.shown) return;
    this.rift.shown = true;
    this.rift.ending = true;
    this.rift.phase = 'ending';
    this.rift.between = -1;
    this.rift.endTimer = -1;
    this.enemies.clearProjectiles();
    this.hud.hideDeath();
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    const code = this.rift.code;
    const seed = this.rift.seed;
    const tierDef = riftTier(this.rift.tier);
    const tierLabel = tierDef.label;
    const score = Math.round(this.points);
    const cleared = this.rift.boss;
    const sectors = this.rift.sectorsCleared;
    // Carnet de chasse : uniquement si le boss de la faille est vaincu (faille scellée, sans parade si aucune parade).
    const huntDone = this.trackHunt(
      cleared
        ? {
            bossKills: 1,
            riftSealed: 1,
            ...(this.bossParries === 0 ? { bossesNoParry: 1 } : {}),
          }
        : {},
    );
    const rec: RiftRecord = {
      code,
      seed,
      tier: tierDef.tier,
      score,
      sectors,
      boss: cleared,
      cleared,
      time: this.elapsed,
      kills: this.kills,
      date: Date.now(),
      runs: 1,
    };
    const res = recordRiftRun(this.riftSave, rec);
    this.riftSave = res.save;
    saveRift(this.riftSave);
    const improved = res.improved;
    const best = res.best;
    this.audio.play(improved ? 'goldFanfare' : 'pickup', { volume: 1 });
    const gradeLetter = riftGrade(score, tierDef.tier);
    const shards = this.awardRunShards({ kind: 'rift', grade: gradeLetter, tier: tierDef.tier, sectors });
    const tierCount = res.tierCount;
    const data: EndData = {
      kicker: `FAILLE #${code} · ${tierLabel} · GRAINE ${seed} — ${cleared ? 'FAILLE SCELLÉE' : 'RUN TERMINÉ'}`,
      title: cleared ? 'FAILLE SCELLÉE.' : 'LA FAILLE SE REFERME.',
      rift: true,
      share: { code, seed, tierLabel },
      time: this.elapsed,
      kills: this.kills,
      killsTotal: this.kills,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: 0,
      secretsTotal: 0,
      deaths: this.deaths,
      points: score,
      grade: gradeLetter,
      perfect: false,
      breakdown: [],
      calcNote: riftGradeNote(tierDef.tier),
      stats: [
        { label: 'PALIER', value: tierLabel },
        { label: 'SCORE', value: `${score}` },
        { label: 'SECTEURS', value: `${sectors}/${RIFT_SECTORS}` },
        { label: 'BOSS DE LA GRAINE', value: cleared ? `VAINCU — ${this.rift.bossName}` : 'NON VAINCU' },
        { label: 'TEMPS', value: fmtTime(this.elapsed) },
        { label: 'KILLS', value: `${this.kills}` },
        { label: 'GRAINE', value: `#${code} · ${seed}` },
        { label: `MEILLEUR SCORE GRAINE · ${tierLabel}`, value: `${best.score}` },
        { label: `RANG LOCAL · ${tierLabel}`, value: `#${res.rank} (${tierCount} GRAINE${tierCount > 1 ? 'S' : ''})` },
      ],
      shards,
      note: improved
        ? `NOUVEAU RECORD SUR CETTE GRAINE (${tierLabel}) : ${score} POINTS · CODE COURT À PARTAGER : #${code} (GRAINE ${seed} · ${tierLabel}) — REJOUE LA MÊME FAILLE DEPUIS LE MENU.${this.huntDoneNote(huntDone)}`
        : `MEILLEUR SCORE SUR CETTE GRAINE (${tierLabel}) : ${best.score} POINTS · CODE COURT À PARTAGER : #${code} (GRAINE ${seed} · ${tierLabel}) — REJOUE LA MÊME FAILLE DEPUIS LE MENU.${this.huntDoneNote(huntDone)}`,
      next: false,
      replay: true,
      replayLabel: 'REJOUER CETTE FAILLE',
      menu: true,
      lore: false,
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
  }

  // ------------------------------------------------------------- SANCTUAIRE
  // Applique les bonus permanents du sanctuaire au joueur, aux armes et au résumé affiché dans la pause.
  /** Vitesse de base du sanctuaire (avant champ de force de la sentinelle de zone). */
  private sanctuarySpeedMul = 1;

  /** v1.24 — Sentinelle zone : ralentit le joueur (×0,65) tant qu'il est dans un champ de force actif. */
  private applyZoneFieldSpeed(): void {
    const slow = this.enemies.zoneFieldSlow(this.player.pos.x, this.player.pos.z);
    (this.player as unknown as { moveSpeedMul: number }).moveSpeedMul = this.sanctuarySpeedMul * slow;
  }

  private applySanctuaryBonuses(): void {
    const eff = sanctuaryEffects(this.sanctuary.levels);
    this.sanctuarySpeedMul = eff.speedMul;
    this.player.setSanctuaryBonuses(eff.maxHealthBonus, eff.speedMul);
    this.weapons.setSanctuaryBonuses(eff.weaponDamage, eff.parryCdMul);
    const lines = sanctuaryBonusLines(eff);
    this.hud.setSanctuarySummary(lines.length > 0 ? lines.join(' · ') : 'AUCUN BONUS ACTIF');
  }

  // Éclats gagnés en fin de run selon le mode et le rang ; le bonus « gain d'éclats » du sanctuaire s'applique.
  private awardRunShards(run: ShardRun): { gained: number; total: number } {
    const eff = sanctuaryEffects(this.sanctuary.levels);
    const gained = shardGain(run, eff.shardMul);
    if (gained > 0) {
      this.sanctuary = addSanctuaryShards(this.sanctuary, gained);
      saveSanctuary(this.sanctuary);
    }
    return { gained, total: this.sanctuary.shards };
  }

  // ------------------------------------------------------ ARÈNE PERSONNALISÉE
  // 1 à 5 boss parmi les 70, dans l'ordre choisi, avec mutateurs. Code court partageable :
  // même code = même arène (et même tirage des emplacements aléatoires). Une seule vie, sans NG+.
  private beginArena(rawCode?: string): void {
    if (this.state !== 'ready' && this.state !== 'end') return;
    if (this.coopLocked()) return;
    let draft: ArenaDraft;
    if (rawCode !== undefined) {
      const parsed = parseArenaCode(rawCode);
      if (!parsed) {
        this.hud.toast(`CODE D’ARÈNE INVALIDE — 14 CARACTÈRES ATTENDUS · EXEMPLE : ${ARENA_EXAMPLE_CODE}`, 3);
        return;
      }
      draft = { seed: parsed.seed, slots: parsed.slots, mutators: parsed.mutators };
    } else {
      const src = this.arenaSave.draft;
      const slots = sanitizeArenaSlots(src.slots);
      if (slots.length === 0) {
        this.hud.toast('AJOUTE AU MOINS UN BOSS À TON ARÈNE', 2.6);
        return;
      }
      draft = {
        seed: Math.abs(Math.floor(src.seed)) % 2 ** 30,
        slots,
        mutators: sanitizeArenaMutators(src.mutators),
      };
    }
    const plan = resolveArena(draft.seed, draft.slots, draft.mutators);
    // Seul le lancement depuis le générateur met à jour le brouillon : rejoindre un code ne l'écrase pas.
    if (rawCode === undefined) {
      this.arenaSave = { ...this.arenaSave, draft };
      saveArena(this.arenaSave);
    }
    const mutTxt =
      plan.mutators.length > 0
        ? `MUTATEURS ×${mulTxt(mutatorMultiplier(plan.mutators, true))} (${mutatorShortList(plan.mutators)})`
        : 'SANS MUTATEURS';
    this.startArenaRun(`◆ ARÈNE #${plan.code} — BOSS 1/${plan.total}`, `ARÈNE #${plan.code} — BOSS 1/${plan.total} : TUE-LE.`);
    this.rush.active = false;
    this.rush.daily = false;
    this.arenaRun = {
      active: true,
      ending: false,
      shown: false,
      code: plan.code,
      seed: plan.seed,
      plan,
      index: 0,
      defeated: 0,
      between: -1,
      endTimer: -1,
    };
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1);
    this.applyRunModifiers('arena', { ids: plan.mutators, forcedRng: arenaRng(plan.seed) });
    this.hud.dialogue(
      `ARÈNE PERSONNALISÉE #${plan.code}`,
      `${plan.total} BOSS DANS L’ORDRE · ${mutTxt} · UNE VIE · SANS NG+`,
      3.0,
    );
    this.spawnArenaBoss();
    this.announceForcedWeapon(this.forcedName());
  }

  // Boss de l'arène à l'index courant : l'un des 70 boss, dans l'ordre choisi (+10 % de PV par boss suivant).
  private spawnArenaBoss(): void {
    const run = this.arenaRun;
    const plan = run.plan;
    if (!run.active || !plan || run.ending) return;
    const idx = run.index;
    const levelIdx = plan.bosses[idx];
    if (levelIdx === undefined) return;
    const def = bossForLevel(levelIdx);
    const arenaInfo = bossArenaForLevel(0);
    this.rush.bossLevel = levelIdx;
    this.museumRecord('seen', levelIdx);
    this.bossDef = def;
    this.bossStarted = true;
    this.bossParries = 0;
    this.bossDefeated = false;
    this.bossArenaCenter.copy(arenaInfo.center);
    this.bossGroundY = arenaInfo.groundY;
    this.enemies.setRushTier(1);
    this.enemies.clear();
    const hp = Math.max(1, Math.round(def.hp * (1 + idx * 0.1)));
    const title = `${def.name} — ${def.subtitle}`;
    const enemy = this.enemies.spawn('boss', arenaInfo.spawn.clone(), true, {
      bossKind: def.kind,
      name: title,
      hp,
      radius: def.radius,
      height: def.height,
      arena: arenaInfo.arena,
      arenaGroundY: arenaInfo.groundY,
    });
    enemy.spawnPoint.copy(arenaInfo.spawn);
    this.onEnemySpawned();
    this.player.addShake(0.45);
    this.hud.setLevelLabel(`◆ ARÈNE #${run.code} — BOSS ${idx + 1}/${plan.total} · ${def.name}`);
    this.objective = `ARÈNE #${run.code} — BOSS ${idx + 1}/${plan.total} : ${title} — TUE-LE.`;
    this.hud.toast(`BOSS ${idx + 1}/${plan.total} — ${def.name}`, 2.6);
    this.hud.pulseBossBar();
    this.audio.play('bossRoar', { volume: 1, pitch: 0.82 + Math.min(plan.total, 5) * 0.02 });
  }

  // Boss de l'arène vaincu : bonus, soin (sauf « pas de soin »), puis boss suivant — ou fin après le dernier.
  private onArenaBossDead(): void {
    const run = this.arenaRun;
    const plan = run.plan;
    if (!plan || run.ending) return;
    run.defeated++;
    this.trackHunt({
      bossKills: 1,
      ...(this.bossParries === 0 ? { bossesNoParry: 1 } : {}),
      ...(this.bossDef.kind === 'horloge' ? { horlogeKills: 1 } : {}),
      ...(this.bossDef.kind === 'machine' ? { machineKills: 1 } : {}),
      ...(this.bossDef.kind === 'metamorphe' ? { metamorpheKills: 1 } : {}),
      ...(this.bossDef.kind === 'invocateur' ? { invocateurKills: 1 } : {}),
    });
    this.museumRecord('defeated', plan.bosses[run.index] ?? 0);
    this.bossDefeated = true;
    this.style.add(STYLE_GAIN.bossArena);
    const bonus = 2500 + 1500 * run.index;
    this.awardPoints(bonus);
    const heal = this.player.healBlocked ? 0 : 35;
    if (heal > 0) this.player.heal(heal);
    this.enemies.clearProjectiles();
    const boss = this.enemies.list.find((e) => e.boss);
    const at = boss ? boss.pos.clone() : this.bossArenaCenter.clone().setY(this.bossGroundY + 1);
    this.fx.explosion(at, 5);
    this.fx.ring(at.clone().setY(this.bossGroundY + 0.2), 7);
    this.audio.play('goldFanfare', { volume: 0.9, pitch: 0.85 + Math.min(run.index, 4) * 0.04 });
    this.player.addShake(0.55);
    this.hud.toast(
      `BOSS ${run.defeated}/${plan.total} VAINCU — +${Math.round(bonus * this.scoreMul())} PTS${heal > 0 ? ` · +${heal} PV` : ' · SANS SOIN'}`,
      2.6,
    );
    if (run.defeated >= plan.total) {
      run.ending = true;
      run.between = -1;
      this.objective = 'ARÈNE SCELLÉE — CALCUL DU SCORE…';
      run.endTimer = 1.4;
    } else {
      run.between = 1.9;
      this.objective = 'BOSS VAINCU — LE SUIVANT ARRIVE…';
    }
  }

  // Chaque image en arène personnalisée : joueur retenu dans l'arène, compte à rebours entre boss et fin différée.
  private updateArenaRun(dt: number): void {
    const run = this.arenaRun;
    const plan = run.plan;
    if (!run.active || !plan) return;
    const arenaInfo = bossArenaForLevel(0);
    const c = arenaInfo.center;
    const dx = this.player.pos.x - c.x;
    const dz = this.player.pos.z - c.z;
    const r = arenaInfo.arena.kind === 'circle' ? arenaInfo.arena.r - 1.2 : 18.3;
    const d = Math.hypot(dx, dz);
    if (d > r && d > 0.0001) {
      const k = r / d;
      this.player.pos.x = c.x + dx * k;
      this.player.pos.z = c.z + dz * k;
    }
    if (run.endTimer > 0) {
      run.endTimer -= dt;
      if (run.endTimer <= 0) {
        run.endTimer = -1;
        this.showArenaEnd();
      }
      return;
    }
    if (run.between > 0) {
      run.between -= dt;
      if (run.between <= 0) {
        run.between = -1;
        run.index++;
        this.spawnArenaBoss();
      }
    }
  }

  // Fin d'un run d'arène (mort ou dernier boss vaincu) : score, code court à partager, meilleur score par code.
  private showArenaEnd(): void {
    if (this.coopAnyRun()) {
      this.arenaRun.ending = true;
      this.arenaRun.endTimer = -1;
      if (this.coop.role !== 'guest') this.coopHostWin();
      return;
    }
    const run = this.arenaRun;
    const plan = run.plan;
    if (!plan || run.shown) return;
    run.shown = true;
    run.ending = true;
    run.between = -1;
    run.endTimer = -1;
    this.enemies.clearProjectiles();
    this.hud.hideDeath();
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    const code = run.code;
    const score = Math.round(this.points);
    const total = plan.total;
    const cleared = run.defeated >= total;
    const prevBest = arenaBestFor(this.arenaSave, code);
    const rec: ArenaRecord = {
      code,
      seed: run.seed,
      score,
      bosses: run.defeated,
      total,
      cleared,
      time: this.elapsed,
      kills: this.kills,
      date: Date.now(),
      runs: 1,
      mut: this.mutMult,
    };
    const res = recordArenaRun(this.arenaSave, rec);
    this.arenaSave = res.save;
    saveArena(this.arenaSave);
    const improved = res.improved;
    const newScoreRecord = improved && score > (prevBest?.score ?? -1);
    const best = res.best;
    this.audio.play(improved ? 'goldFanfare' : 'pickup', { volume: 1 });
    const gradeLetter = arenaGrade(score);
    const shards = this.awardRunShards({ kind: 'arena', grade: gradeLetter, bosses: run.defeated });
    const mutLine =
      plan.mutators.length > 0
        ? `MUTATEURS ×${mulTxt(mutatorMultiplier(plan.mutators, true))} (${mutatorShortList(plan.mutators, ' + ', this.forcedName() ?? undefined)})`
        : 'SANS MUTATEURS';
    const bossList = plan.bosses.map((l) => bossForLevel(l).name).join(' → ');
    const data: EndData = {
      kicker: `ARÈNE #${code} — ${run.defeated}/${total} BOSS VAINCU${run.defeated > 1 ? 'S' : ''} — ${cleared ? 'ARÈNE SCELLÉE' : 'RUN TERMINÉ'}`,
      title: cleared ? 'ARÈNE SCELLÉE.' : 'L’ARÈNE SE REFERME.',
      arena: true,
      share: { code, kind: 'arena', detail: `${total} BOSS · ${mutLine} — REJOUE LA MÊME ARÈNE DEPUIS LE MENU` },
      time: this.elapsed,
      kills: this.kills,
      killsTotal: this.kills,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: 0,
      secretsTotal: 0,
      deaths: this.deaths,
      points: score,
      grade: gradeLetter,
      perfect: false,
      breakdown: [],
      calcNote: arenaGradeNote(),
      stats: [
        { label: 'SCORE', value: `${score}` },
        { label: 'BOSS VAINCUS', value: `${run.defeated}/${total}` },
        { label: 'MUTATEURS', value: plan.mutators.length > 0 ? `×${mulTxt(this.mutMult)}` : 'AUCUN' },
        { label: 'TEMPS', value: fmtTime(this.elapsed) },
        { label: 'KILLS', value: `${this.kills}` },
        { label: 'MEILLEUR SCORE · CODE', value: `${best.score}` },
        {
          label: this.mutMult > 1 ? 'RANG LOCAL · ARÈNES AVEC MUTATEURS' : 'RANG LOCAL · ARÈNES SANS MUTATEURS',
          value: `#${res.rank} (${res.count} CODE${res.count > 1 ? 'S' : ''})`,
        },
        { label: 'ORDRE DES BOSS', value: bossList },
      ],
      shards,
      note: newScoreRecord
        ? `NOUVEAU RECORD SUR CE CODE : ${score} POINTS · CODE D’ARÈNE À PARTAGER : #${code} — REJOUE LA MÊME ARÈNE DEPUIS LE MENU.`
        : improved
          ? `RECORD AMÉLIORÉ SUR CE CODE : ${best.score} POINTS · CODE D’ARÈNE À PARTAGER : #${code} — REJOUE LA MÊME ARÈNE DEPUIS LE MENU.`
          : `MEILLEUR SCORE SUR CE CODE : ${best.score} POINTS · CODE D’ARÈNE À PARTAGER : #${code} — REJOUE LA MÊME ARÈNE DEPUIS LE MENU.`,
      next: false,
      replay: true,
      replayLabel: 'REJOUER CETTE ARÈNE',
      menu: true,
      lore: false,
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
  }

  // ------------------------------------------------------------- BOSS SECRET
  // Débloqué seulement par un musée complet à 100 % : l'Écho du Trône s'affronte dans la nef dorée
  // du Panthéon (niveau 40 réutilisé comme arène), hors progression, hors musée, sans mutateurs ni NG+.
  private beginSecretBoss(): void {
    if (this.state !== 'ready' && this.state !== 'end') return;
    if (this.coopLocked()) return;
    if (!this.museumCounts().complete) return;
    this.closeMuseum();
    const level = SECRET_LEVEL;
    const def = BOSS_DEFS.secret;
    const arenaInfo = bossArenaForLevel(level);
    this.training = false;
    this.rush.active = false;
    this.rush.between = -1;
    this.rush.ending = false;
    this.currentLevel = level;
    this.readyChapter = PANTHEON_CHAPTER;
    this.hud.setLevelLabel('BOSS SECRET — NEF DU PANTHÉON');
    this.audio.init();
    this.audio.setVolumes(this.settings.volume, this.settings.musicVolume);
    this.audio.stopMusic();
    this.audio.setIntensity(0);
    this.level.setActiveLevel(level);
    const start = new THREE.Vector3(arenaInfo.center.x, arenaInfo.groundY, arenaInfo.center.z + 5.5);
    this.player.reset(start, 0);
    this.checkpointPos.copy(start);
    this.checkpointYaw = 0;
    this.checkpointIndex = 0;
    this.elapsed = 0;
    this.nextFrenzyAt = 20 + Math.random() * 10;
    this.objective = `BOSS SECRET — ${def.name} — TUE-LE`;
    this.resetRunCommon();
    this.weapons.copperUnlocked = true;
    this.secretFight = true;
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1);
    this.applyRunModifiers('secret');
    this.bossDef = def;
    this.bossArenaCenter.copy(arenaInfo.center);
    this.bossGroundY = arenaInfo.groundY;
    this.bossStarted = true;
    this.bossParries = 0;
    this.bossDefeated = false;
    const title = `${def.name} — ${def.subtitle}`;
    const spawnPos = arenaInfo.spawn.clone();
    spawnPos.y += 4.5;
    const enemy = this.enemies.spawn('boss', spawnPos, true, {
      bossKind: 'secret',
      name: title,
      hp: def.hp,
      radius: def.radius,
      height: def.height,
      arena: arenaInfo.arena,
      arenaGroundY: arenaInfo.groundY,
    });
    enemy.spawnPoint.copy(arenaInfo.spawn);
    this.onEnemySpawned();
    this.player.addShake(0.5);
    this.audio.play('bossRoar', { volume: 1.1, pitch: 0.72 });
    // Cinématique d'intro : carton-titre « BOSS SECRET », portrait, réplique, puis phase 1.
    const eye = this.player.eyePosition(new THREE.Vector3());
    const startLook = eye.clone().addScaledVector(this.player.forward(new THREE.Vector3()), 6);
    const card = this.cineLayer.querySelector<HTMLElement>('[data-cine-card]');
    const kicker = card?.querySelector('.cine-kicker');
    const nameEl = card?.querySelector('.cine-title');
    const subEl = card?.querySelector('.cine-sub');
    const portrait = card?.querySelector<HTMLElement>('[data-cine-portrait]');
    if (kicker) kicker.textContent = 'BOSS SECRET — MUSÉE 100 %';
    if (nameEl) nameEl.textContent = def.name;
    if (subEl) subEl.textContent = def.subtitle;
    if (portrait) {
      portrait.innerHTML = '';
      portrait.appendChild(makeEnemySpriteCanvas(def.sprite));
    }
    const line = this.cineLayer.querySelector<HTMLElement>('[data-cine-line]');
    const gy = arenaInfo.groundY;
    const events: CineEvent[] = [
      {
        at: 0.5,
        fire: () => {
          card?.classList.add('show');
          this.audio.play('sword', { volume: 0.8, pitch: 0.6 });
        },
      },
      {
        at: 1.5,
        fire: () => {
          if (line) {
            line.textContent = def.introLine;
            line.classList.add('show');
          }
          this.audio.play('bossRoar', { volume: 0.9, pitch: 1.05 });
        },
      },
      { at: 3.05, fire: () => line?.classList.remove('show') },
      {
        at: 3.25,
        fire: () => {
          card?.classList.remove('show');
          const p = this.enemies.getBoss()?.pos ?? arenaInfo.spawn;
          const ground = new THREE.Vector3(p.x, gy + 0.2, p.z);
          this.fx.ring(ground, 13);
          this.fx.ring(ground, 7);
          this.fx.explosion(new THREE.Vector3(p.x, p.y + 1.2, p.z), 5);
          this.player.addShake(0.85);
          this.audio.play('slam', { volume: 0.95, pitch: 0.7 });
        },
      },
      {
        at: 4.1,
        fire: () => {
          this.audio.startMusic();
          this.audio.setIntensity(0.75);
        },
      },
    ];
    const c = arenaInfo.center;
    const back = Math.max(5.5, Math.abs(c.z) - 2.6);
    const sway = 2.4;
    const keys: CineKey[] = [
      { t: 0, pos: eye.clone(), look: startLook, fov: this.fovCurrent },
      { t: 0.14, pos: new THREE.Vector3(c.x - sway, gy + 2.9, c.z + back * 0.98), look: 'boss', fov: 70, arc: 1.2 },
      { t: 0.45, pos: new THREE.Vector3(c.x - sway * 0.85, gy + 2.2, c.z + back * 0.86), look: 'boss', fov: 58, roll: 0.04 },
      { t: 0.72, pos: new THREE.Vector3(c.x + sway * 0.5, gy + 3.3, c.z + back * 0.92), look: 'boss', fov: 52, roll: -0.06, arc: 0.7 },
      { t: 0.86, pos: new THREE.Vector3(c.x + sway * 0.2, gy + 2.7, c.z + back * 0.82), look: 'boss', fov: 48, roll: 0.05 },
      { t: 1, pos: new THREE.Vector3(c.x, gy + 2.1, c.z + back * 0.75), look: 'boss', fov: 58, roll: 0 },
    ];
    this.startCinematic({
      kind: 'bossIntro',
      t: 0,
      duration: 4.5,
      keys,
      events,
      onDone: () => {
        this.hud.dialogue('BOSS SECRET — MUSÉE 100 %', `${def.name} · MUTATEURS ET NG+ SANS EFFET`, 2.6);
        this.hud.toast(`${def.name} — PHASE 1`, 2.5);
      },
    });
  }

  // Victoire contre le boss secret : écran de fin dédié, victoires et meilleur temps enregistrés.
  private showSecretEnd(): void {
    if (this.endShown) return;
    this.endShown = true;
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    const def = BOSS_DEFS.secret;
    const time = this.elapsed;
    const prevBest = this.secret.bestTime;
    const improved = this.secret.wins === 0 || prevBest <= 0 || time < prevBest;
    this.secret = { won: true, wins: this.secret.wins + 1, bestTime: improved ? time : prevBest };
    saveSecret(this.secret);
    const shards = this.awardRunShards({ kind: 'secret', grade: '★' });
    this.frenzyTimer = 0;
    this.updateCareer();
    this.audio.play('goldFanfare', { volume: 1 });
    const data: EndData = {
      kicker: `BOSS SECRET VAINCU — ${def.name} · NEF DU PANTHÉON`,
      title: 'L’ÉCHO SE TAIT.',
      secret: true,
      time,
      kills: 1,
      killsTotal: 1,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: 0,
      secretsTotal: 0,
      deaths: this.deaths,
      points: Math.round(this.points),
      grade: '★',
      perfect: false,
      breakdown: [],
      calcNote: 'BOSS SECRET — RÉSERVÉ AUX MUSÉES COMPLETS À 100 % · MUTATEURS ET NG+ SANS EFFET',
      unlock: 'L’ÉCHO DU TRÔNE VAINCU — LE MUSÉE N’A PLUS DE SECRETS',
      stats: [
        { label: 'TEMPS', value: fmtTime(time) },
        { label: 'MEILLEUR TEMPS', value: fmtTime(this.secret.bestTime) },
        { label: 'VICTOIRES', value: `${this.secret.wins}` },
        { label: 'MORTS', value: `${this.deaths}` },
        { label: 'POINTS', value: `${Math.round(this.points)}` },
      ],
      shards,
      note: improved
        ? `VICTOIRE EN ${fmtTime(time)} — NOUVEAU MEILLEUR TEMPS SUR LE BOSS SECRET · ${this.secret.wins} VICTOIRE${this.secret.wins > 1 ? 'S' : ''}.`
        : `VICTOIRE EN ${fmtTime(time)} — MEILLEUR TEMPS : ${fmtTime(this.secret.bestTime)} · ${this.secret.wins} VICTOIRE${this.secret.wins > 1 ? 'S' : ''}.`,
      next: false,
      replay: true,
      replayLabel: 'REAFFRONTER LE BOSS SECRET',
      menu: true,
      lore: false,
    };
    this.hud.showEnd(data);
    this.hud.setPaused(false);
  }

  // Fiche d'espèce : une fois par type d'ennemi normal rencontré.
  private onSpeciesSeen(type: EnemyModelType): void {
    if (this.seenSpecies.has(type)) return;
    this.seenSpecies.add(type);
    this.hud.speciesCard(getEnemySpriteDataURL(type), ENEMY_CFG[type].name, ENEMY_TAGS[type]);
  }

  private onEnemySpawned(): void {
    this.totalEnemies++;
  }

  private spawnList(list: WaveSpawn[]): void {
    for (const s of list) {
      this.enemies.spawn(s.type, new THREE.Vector3(s.x, s.y, s.z), false, s.elite ? { elite: true } : undefined);
      this.onEnemySpawned();
    }
  }

  // ------------------------------------------------------------------ vagues
  private startArena(): void {
    if (this.arena.active) return;
    this.arena.active = true;
    this.arena.wave = 0;
    this.arena.clearTimer = 0;
    this.arena.spawned = false;
    this.level.setArenaClosed(true);
    this.audio.setIntensity(0.35);
    this.objective = 'ARÈNE — 3 VAGUES';
    this.hud.toast('ARÈNE VERROUILLÉE — 3 VAGUES', 2.5);
    this.spawnWave(0);
  }

  private spawnWave(index: number): void {
    const wave = WAVES[index];
    if (!wave) return;
    this.arena.wave = index + 1;
    this.arena.spawned = true;
    this.arena.clearTimer = 0;
    this.spawnList(wave);
    this.objective = `VAGUE ${index + 1}/3 — ${wave.length} HOSTILES`;
    this.hud.toast(`VAGUE ${index + 1} / 3`, 2);
    this.audio.play('bossRoar', { volume: 0.35, pitch: 1.4 });
  }

  private updateArena(dt: number): void {
    if (!this.arena.active) return;
    if (this.enemies.getAliveCount() > 0) {
      this.arena.clearTimer = 0;
      return;
    }
    this.arena.clearTimer += dt;
    if (!this.arena.spawned) return;
    if (this.arena.clearTimer > 1.2) {
      if (this.arena.wave < WAVES.length) {
        this.spawnWave(this.arena.wave);
      } else {
        this.arena.active = false;
        this.level.setArenaClosed(false);
        this.objective = 'DESCENDS VERS LE FOND.';
        this.hud.toast('ARÈNE NETTOYÉE — DESCENDS', 2.5);
        this.style.add(STYLE_GAIN.arenaCleared);
      }
    }
  }

  // -------------------------------------------------------------------- boss
  // Entrée du boss du niveau : cutscene sur rails (caméra, descente, carton-titre
  // avec portrait du boss), puis combat dans l'arène du niveau.
  private startBoss(level: number): void {
    if (this.bossStarted || this.training) return;
    this.bossStarted = true;
    this.bossParries = 0;
    this.museumRecord('seen', level);
    const def = bossForLevel(level);
    const info = LEVELS[level] ?? LEVELS[0]!;
    const arenaInfo = bossArenaForLevel(level);
    this.bossDef = def;
    this.bossArenaCenter.copy(arenaInfo.center);
    this.bossGroundY = arenaInfo.groundY;
    const title = `${def.name} — ${def.subtitle}`;
    const gy = arenaInfo.groundY;
    if (level === 0) this.level.setBossGateClosed(true);
    this.objective = `${title} — TUE-LE`;
    this.audio.stopMusic();
    this.audio.play('bossRoar', { volume: 1.1, pitch: level === 0 ? 0.7 : 0.85 });
    const spawnPos = arenaInfo.spawn.clone();
    // Les boss des salles descendent du plafond pendant l'intro.
    if (level !== 0) spawnPos.y += 4.5;
    // Deux boss dans la salle (v1.22) : les deux partagent l'arène élargie avec 60 % de leurs PV chacun.
    const twinLevel = TWIN_BOSS[level];
    const twin = twinLevel !== undefined;
    const arenaForBoss =
      !twin
        ? arenaInfo.arena
        : arenaInfo.arena.kind === 'circle'
          ? { ...arenaInfo.arena, r: arenaInfo.arena.r + 2.5 }
          : {
              ...arenaInfo.arena,
              minX: arenaInfo.arena.minX - 1.5,
              maxX: arenaInfo.arena.maxX + 1.5,
              minZ: arenaInfo.arena.minZ - 1.5,
              maxZ: arenaInfo.arena.maxZ + 1.5,
            };
    const enemy = this.enemies.spawn('boss', spawnPos, true, {
      bossKind: def.kind,
      name: title,
      hp: twin ? Math.max(1, Math.round(def.hp * 0.6)) : def.hp,
      radius: def.radius,
      height: def.height,
      arena: arenaForBoss,
      arenaGroundY: arenaInfo.groundY,
    });
    enemy.spawnPoint.copy(arenaInfo.spawn);
    this.onEnemySpawned();
    if (twinLevel !== undefined) {
      const def2 = bossForLevel(twinLevel);
      const spawn2 = spawnPos.clone();
      spawn2.x -= 4.5;
      spawn2.z += 1.5;
      const enemy2 = this.enemies.spawn('boss', spawn2, true, {
        bossKind: def2.kind,
        name: `${def2.name} — ${def2.subtitle}`,
        hp: Math.max(1, Math.round(def2.hp * 0.6)),
        radius: def2.radius,
        height: def2.height,
        arena: arenaForBoss,
        arenaGroundY: arenaInfo.groundY,
      });
      enemy2.spawnPoint.copy(arenaInfo.spawn);
      enemy2.spawnPoint.x -= 4.5;
      this.onEnemySpawned();
      this.hud.toast(`DEUX BOSS DANS LA SALLE — ${def.name} ET ${def2.name} · PV RÉDUITS`, 3);
    }
    this.player.addShake(0.5);

    const eye = this.player.eyePosition(new THREE.Vector3());
    const startLook = eye.clone().addScaledVector(this.player.forward(new THREE.Vector3()), 6);
    const card = this.cineLayer.querySelector<HTMLElement>('[data-cine-card]');
    const kicker = card?.querySelector('.cine-kicker');
    const nameEl = card?.querySelector('.cine-title');
    const subEl = card?.querySelector('.cine-sub');
    const portrait = card?.querySelector<HTMLElement>('[data-cine-portrait]');
    if (kicker) kicker.textContent = `BOSS — NIVEAU ${info.code}`;
    if (nameEl) nameEl.textContent = def.name;
    if (subEl) subEl.textContent = def.subtitle;
    if (portrait) {
      portrait.innerHTML = '';
      portrait.appendChild(makeEnemySpriteCanvas(def.sprite));
    }
    const line = this.cineLayer.querySelector<HTMLElement>('[data-cine-line]');
    const events: CineEvent[] = [
      {
        at: 0.5,
        fire: () => {
          card?.classList.add('show');
          this.audio.play('sword', { volume: 0.8, pitch: 0.6 });
        },
      },
      {
        at: 1.5,
        fire: () => {
          if (line) {
            line.textContent = def.introLine;
            line.classList.add('show');
          }
          this.audio.play('bossRoar', { volume: 0.9, pitch: 1.05 });
        },
      },
      { at: 3.05, fire: () => line?.classList.remove('show') },
      {
        at: 3.25,
        fire: () => {
          card?.classList.remove('show');
          const p = this.enemies.getBoss()?.pos ?? arenaInfo.spawn;
          const ground = new THREE.Vector3(p.x, gy + 0.2, p.z);
          this.fx.ring(ground, 13);
          this.fx.ring(ground, 7);
          this.fx.explosion(new THREE.Vector3(p.x, p.y + 1.2, p.z), 5);
          this.player.addShake(0.85);
          this.audio.play('slam', { volume: 0.95, pitch: 0.7 });
        },
      },
      {
        at: 4.1,
        fire: () => {
          this.audio.startMusic();
          this.audio.setIntensity(0.75);
        },
      },
    ];
    let keys: CineKey[];
    if (level === 0) {
      // Trajectoire historique de l'arène circulaire de Gabriel.
      keys = [
        { t: 0, pos: eye.clone(), look: startLook, fov: this.fovCurrent },
        { t: 0.14, pos: new THREE.Vector3(-7.6, gy + 2.6, -106.0), look: 'boss', fov: 78, arc: 1.4 },
        { t: 0.45, pos: new THREE.Vector3(-8.6, gy + 2.0, -108.4), look: 'boss', fov: 66, roll: 0.04 },
        { t: 0.72, pos: new THREE.Vector3(-6.6, gy + 3.1, -103.4), look: 'boss', fov: 60, roll: -0.07, arc: 0.8 },
        { t: 0.86, pos: new THREE.Vector3(-4.0, gy + 2.7, -105.4), look: 'boss', fov: 54, roll: 0.05 },
        { t: 1, pos: new THREE.Vector3(-2.9, gy + 2.0, -106.2), look: 'boss', fov: 60, roll: 0 },
      ];
    } else {
      // Trajectoire adaptée à la salle du niveau : la caméra recule vers
      // l'entrée (en restant à distance des murs et au centre, loin des caisses).
      const c = arenaInfo.center;
      const back = Math.max(5.5, Math.abs(c.z) - 2.6);
      const sway = 2.4;
      keys = [
        { t: 0, pos: eye.clone(), look: startLook, fov: this.fovCurrent },
        { t: 0.14, pos: new THREE.Vector3(c.x - sway, gy + 2.9, c.z + back * 0.98), look: 'boss', fov: 70, arc: 1.2 },
        { t: 0.45, pos: new THREE.Vector3(c.x - sway * 0.85, gy + 2.2, c.z + back * 0.86), look: 'boss', fov: 58, roll: 0.04 },
        { t: 0.72, pos: new THREE.Vector3(c.x + sway * 0.5, gy + 3.3, c.z + back * 0.92), look: 'boss', fov: 52, roll: -0.06, arc: 0.7 },
        { t: 0.86, pos: new THREE.Vector3(c.x + sway * 0.2, gy + 2.7, c.z + back * 0.82), look: 'boss', fov: 48, roll: 0.05 },
        { t: 1, pos: new THREE.Vector3(c.x, gy + 2.1, c.z + back * 0.75), look: 'boss', fov: 58, roll: 0 },
      ];
    }
    this.startCinematic({
      kind: 'bossIntro',
      t: 0,
      duration: 4.5,
      keys,
      events,
      onDone: () => {
        this.hud.toast(`${def.name} — PHASE 1`, 2.5);
      },
    });
  }

  // ----------------------------------------------------------------- boucle
  private update(dt: number): void {
    // Roue d'armes : V maintenu affiche la roue ; la molette change d'arme
    // directement (modèle, son et toast), sans masquer l'écran de visée.
    const wheelHeld = this.input.isDown('wheel');
    if (wheelHeld) {
      if (!this.wheelOpen) {
        this.wheelOpen = true;
        this.hud.showWheel(true, this.weapons.family, this.weapons.currentLabel());
      }
      if (this.input.wheel !== 0) {
        this.weapons.cycleFamily(this.input.wheel > 0 ? 1 : -1);
        this.hud.showWheel(true, this.weapons.family, this.weapons.currentLabel());
      }
      dt *= 0.85;
    } else if (this.wheelOpen) {
      this.wheelOpen = false;
      this.hud.showWheel(false, this.weapons.family);
    }
    this.elapsed += dt;
    this.travelTime += dt;
    this.statsTimer += dt;

    // COOP invité : le monde est simulé par l'hôte ; ici on bouge, on tire et on affiche.
    if (this.coop.active && this.coop.role === 'guest') {
      this.coopGuestTick(dt);
      return;
    }

    // Cinématique en cours : le joueur et l'IA sont gelés, la caméra et les effets vivent.
    if (this.cinematic) {
      this.updateCinematic(dt);
      if (this.cinematic) {
        const kind = this.cinematic.kind;
        if (kind === 'bossIntro') this.enemies.update(dt);
        else this.enemies.updateCinematicVisual(dt);
        this.level.update(dt, this.player.pos);
        this.fx.update(dt);
        this.style.update(dt);
        this.updateMirror(dt);
        this.audio.update();
        this.updateCamera(dt);
        this.updateHud(dt);
        this.updatePost(dt);
        // COOP hôte : les snapshots et la réanimation continuent pendant la cinématique.
        if (this.coop.active && this.coop.role === 'host') this.coopHostTick(dt);
        return;
      }
    }

    if (this.hitstop > 0) {
      // Gel bref du monde sur un parry / headshot : le rendu continue.
      this.hitstop -= dt;
      this.fx.update(dt * 0.2);
      this.updateMirror(dt);
      this.updateCamera(dt);
      this.updateHud(dt);
      return;
    }

    if (this.player.dead) {
      // COOP hôte au sol : le monde ralentit mais continue, le coéquipier peut relever l'hôte.
      if (this.coop.active && this.coop.role === 'host') {
        this.deathTimer += dt;
        this.deathRoll += dt * 8;
        this.applyZoneFieldSpeed();
        this.player.update(dt, this.elapsed);
        this.fx.update(dt);
        this.enemies.update(dt * 0.45);
        this.level.update(dt, this.coopFar);
        this.style.update(dt);
        this.audio.update();
        this.updateCamera(dt);
        this.hud.update(this.buildHudState(), dt);
        this.updatePost(dt);
        this.coopHostTick(dt);
        return;
      }
      this.deathTimer += dt;
      this.deathRoll += dt * 8;
      this.applyZoneFieldSpeed();
      this.player.update(dt, this.elapsed);
      this.fx.update(dt);
      this.updateEnemiesFrozen(dt);
      this.updateMirror(dt);
      this.hud.update(this.buildHudState(), dt);
      this.updateCamera(dt);
      this.updatePost(dt);
      if (this.deathTimer > 0.95) this.respawn();
      this.audio.update();
      return;
    }

    this.applyZoneFieldSpeed();
    if (this.perfOn) this.perfT = performance.now();
    this.player.update(dt, this.elapsed);
    // Salle d'entraînement : le joueur ne peut pas mourir (aucun ennemi hostile).
    if (this.training) this.player.invulnerable = Math.max(this.player.invulnerable, 0.5);
    if (this.rush.active) this.updateRush(dt);
    if (this.surv.active) this.updateSurvival(dt);
    if (this.rift.active) this.updateRift(dt);
    if (this.arenaRun.active) this.updateArenaRun(dt);
    this.pfMark('joueur+modes');
    this.weapons.update(dt);
    this.hitstop = Math.max(this.hitstop, this.weapons.hitstop);
    this.weapons.hitstop = 0;
    this.updateMirror(dt);
    this.pfMark('armes');
    this.updateRoomBoss(dt);
    // v1.34 — 4-08 : quand l'aveuglement de l'ŒIL DE LA FAILLE se termine, la LENTILLE DE FAILLE se reforme.
    if (this.enemies.consumeFailleLensRestore()) {
      this.level.resetFailleLens();
      this.hud.toast('LA LENTILLE DE FAILLE SE REFORME', 1.8);
    }
    this.enemies.update(dt);
    this.pfMark('ennemis');
    this.level.update(dt, this.player.pos);
    this.pfMark('niveau');
    this.fx.update(dt);
    this.updateArena(dt);
    this.updateHazards(dt);
    this.pfMark('fx+arene+dangers');
    // Frénésie de sang : événement périodique qui double le style et les points.
    if (this.frenzyTimer > 0) {
      this.frenzyTimer = Math.max(0, this.frenzyTimer - dt);
      if (this.frenzyTimer === 0) this.hud.toast('LA FRÉNÉSIE RETOMBE', 1.8);
    } else if (!this.training && this.elapsed >= this.nextFrenzyAt && this.enemies.getAliveCount() > 0) {
      this.frenzyTimer = FRENZY_DURATION;
      this.nextFrenzyAt = this.elapsed + 52 + Math.random() * 16;
      this.hud.toast('FRÉNÉSIE DE SANG — STYLE ×2 · SOIN ×1,5 · POINTS ×2', 3);
      this.audio.play('bossRoar', { volume: 0.38, pitch: 1.6 });
      this.player.addShake(0.25);
    }
    this.style.update(dt);
    this.pfMark('style');

    // Sang au sol : soin lent et style.
    const inBlood = this.level.inBlood(this.player.pos);
    if (inBlood) {
      const heal = this.level.bloodHeal(this.player.pos);
      if (heal > 0) this.player.heal(heal * dt, false);
      this.bloodStyleTimer -= dt;
      if (this.bloodStyleTimer <= 0) {
        this.bloodStyleTimer = STYLE_RULE_DATA.bloodPoolInterval;
        this.style.add(STYLE_GAIN.bloodPool);
        this.style.add(0);
      }
    }

    // Musique : intensité pilotée par le rang.
    this.audio.setIntensity(this.style.intensity());
    this.audio.update();
    this.pfMark('audio');

    this.updateCamera(dt);
    this.pfMark('camera');
    this.updateHud(dt);
    this.pfMark('hud');
    this.updatePost(dt);
    this.pfMark('post maj');
    // COOP hôte : réanimation, événements et snapshots vers l'invité.
    if (this.coop.active && this.coop.role === 'host') this.coopHostTick(dt);

    if (this.endTimer > 0) {
      this.endTimer -= dt;
      if (this.endTimer <= 0) {
        if (this.coop.active && this.coop.role === 'host') this.coopHostComplete(this.currentLevel);
        else if (this.coopSoloTainted) this.coopShowOverlay('tainted-complete');
        else if (this.coop.role === 'none') this.showEnd();
      }
    }
    if (this.levelCompleteTimer > 0) {
      this.levelCompleteTimer -= dt;
      if (this.levelCompleteTimer <= 0) this.showLevelComplete();
    }
    if (this.statsTimer > 0.4) {
      this.statsTimer = 0;
      this.hud.updateStats({
        time: this.elapsed,
        kills: this.kills,
        secrets: this.secrets,
        deaths: this.deaths,
        points: this.points,
        rank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      });
    }
  }

  private updateEnemiesFrozen(dt: number): void {
    // Pendant la mort, les ennemis continuent de vivre au ralenti.
    this.enemies.update(dt * 0.35);
  }

  private respawn(): void {
    this.deathTimer = 0;
    // En arène personnalisée, en FAILLE, en Survie et en Boss Rush, une seule vie : la mort clôt le run sur l'écran de fin dédié.
    if (this.arenaRun.active) {
      this.showArenaEnd();
      return;
    }
    if (this.rift.active) {
      this.showRiftEnd();
      return;
    }
    if (this.surv.active) {
      if (this.coopSoloTainted) {
        this.surv.ending = true;
        this.surv.between = -1;
        this.coopShowOverlay('tainted-fail');
        return;
      }
      this.showSurvivalEnd();
      return;
    }
    if (this.rush.active) {
      if (this.coopSoloTainted) {
        this.rush.ending = true;
        this.rush.between = -1;
        this.coopShowOverlay('tainted-fail');
        return;
      }
      this.showRushEnd();
      return;
    }
    // Mutateur « une seule vie » (hors épreuve et hors boss secret, qui ignore les mutateurs) : la mort clôt le niveau.
    if (this.runMutators.includes('onelife')) {
      this.showOneLifeEnd();
      return;
    }
    // Pas de verrou : on réapparaît du bon côté des portes fermées.
    const pos = this.checkpointPos.clone();
    let yaw = this.checkpointYaw;
    if (this.secretFight) {
      // Boss secret : on revient au centre de la nef, face au boss (le combat continue).
    } else if (this.currentLevel === 0 && this.bossStarted && this.enemies.getBoss()) {
      pos.set(0, -40, -106);
      yaw = 0;
    } else if (this.currentLevel !== 0 && this.bossStarted && this.enemies.getBoss()) {
      // Combat de boss en cours : on revient par l'entrée du niveau, hors de l'arène.
      const info = LEVELS[this.currentLevel];
      if (info) {
        pos.copy(info.start);
        yaw = info.yaw;
      }
    } else if (this.currentLevel === 0 && this.arena.active) {
      pos.set(0, 0, -70);
      yaw = 0;
    }
    this.player.respawn(pos, yaw);
    this.player.invulnerable = 1.2;
    this.hud.hideDeath();
    this.audio.startMusic();
    this.hud.toast('RESPAWN', 1.5);
    void this.checkpointIndex;
  }

  private returnToReady(): void {
    // COOP : retour au menu = fin de la session (l'autre joueur est prévenu) et remise en mode solo.
    const wasCoop = this.coop.role !== 'none' || this.coop.active;
    if (wasCoop) this.coopLeave();
    this.enemies.setCoopSoloMode();
    this.enemies.setPartner(null);
    this.player.remote = false;
    this.coopSoloTainted = false;
    const finished = this.currentLevel;
    const wasRush = this.rush.active;
    const wasDaily = this.rush.daily;
    const wasTraining = this.training;
    const wasTrial = this.trial;
    const wasSurvival = this.surv.active;
    const wasSecret = this.secretFight;
    const wasArena = this.arenaRun.active;
    const arenaCodeDone = this.arenaRun.code;
    const wasRift = this.rift.active;
    const riftCode = this.rift.code;
    const riftTierDone = this.rift.tier;
    // Rejeu de chronos terminé : le mode d'origine (NG+, mutateurs choisis) revient, sans écriture supplémentaire.
    this.clearChronoMode();
    this.clearMirror();
    this.training = false;
    this.weapons.freeMode = false;
    this.hud.setTraining(false);
    this.rush.active = false;
    this.rush.daily = false;
    this.rush.between = -1;
    this.rush.ending = false;
    this.surv.active = false;
    this.surv.between = -1;
    this.surv.ending = false;
    this.secretFight = false;
    this.rift.active = false;
    this.rift.ending = false;
    this.rift.shown = false;
    this.rift.between = -1;
    this.rift.endTimer = -1;
    this.rift.plan = null;
    this.arenaRun.active = false;
    this.arenaRun.ending = false;
    this.arenaRun.shown = false;
    this.arenaRun.between = -1;
    this.arenaRun.endTimer = -1;
    this.arenaRun.plan = null;
    this.enemies.setRushTier(1);
    // Retour au menu : mutateurs et épreuve en cours retombent (la sélection des mutateurs reste mémorisée).
    this.enemies.setMutators(null);
    this.player.healBlocked = false;
    this.runMutators = [];
    this.mutMult = 1;
    this.forcedFamily = 0;
    this.trial = null;
    this.trialHits = 0;
    this.trialPick = null;
    this.weapons.lockFamily(null);
    this.levelCompleteTimer = -1;
    this.pendingComplete = null;
    this.frenzyTimer = 0;
    this.secretThisRun = false;
    this.cancelCinematic();
    this.cancelVictorySequence();
    // De retour au menu, une nouvelle campagne peut rejouer sa séquence de victoire une fois.
    this.victoryShown = false;
    // Le tutoriel de la salle d'entraînement ne doit pas déborder sur le niveau suivant.
    this.hud.hideTutorial();
    this.readyChapter = Math.floor(finished / LEVELS_PER_CHAPTER);
    this.currentLevel = 0;
    this.state = 'ready';
    this.input.releaseLock();
    this.audio.stopMusic();
    this.audio.setPaused(false);
    this.hud.setPaused(false);
    this.museumLayer.classList.add('hidden');
    this.chronoLayer.classList.add('hidden');
    this.chronoOpen = false;
    this.hud.hideEnd();
    this.hud.hideDeath();
    this.enemies.clear();
    this.weapons.reset();
    this.level.setActiveLevel(0);
    this.player.reset(LEVELS[0]!.start.clone(), LEVELS[0]!.yaw);
    this.checkpointPos.copy(LEVELS[0]!.start);
    this.checkpointYaw = LEVELS[0]!.yaw;
    this.checkpointIndex = 0;
    this.objective = LEVELS[0]!.objective;
    this.readyLayer.style.display = 'flex';
    this.updateCareer();
    // Le HUD n'est plus rafraîchi hors jeu : on retire tout de suite le bandeau du Boss Rush.
    this.hud.update(this.buildHudState(), 0);
    this.renderReady();
    const info = LEVELS[finished];
    this.hud.toast(
      wasCoop
        ? 'COOP TERMINÉE — SESSION FERMÉE · CHOISIS UN NIVEAU OU UN MODE'
        : wasTraining
        ? 'ENTRAÎNEMENT TERMINÉ — CHOISIS UN MODE'
        : wasTrial
        ? `ÉPREUVE TERMINÉE — RÉUSSITES ${trialsDoneCount(this.trials)}/${TRIALS.length} · CHOISIS UN DÉFI`
        : wasSecret
        ? `BOSS SECRET TERMINÉ — ${this.secret.won ? 'ÉCHO DU TRÔNE VAINCU' : 'REVIENS QUAND TU SERAS PRÊT'}`
        : wasArena
        ? `ARÈNE #${arenaCodeDone} TERMINÉE — MEILLEUR SCORE SUR CE CODE : ${arenaBestFor(this.arenaSave, arenaCodeDone)?.score ?? 0} PTS · CHOISIS UN MODE`
        : wasRift
        ? `FAILLE #${riftCode} TERMINÉE — MEILLEUR SCORE (${riftTierLabel(riftTierDone)}) : ${riftBestFor(this.riftSave, riftCode, riftTierDone)?.score ?? 0} PTS · CHOISIS UN MODE`
        : wasSurvival
        ? this.survival.score > 0
          ? `SURVIE TERMINÉE — RECORD : ${this.survival.score} PTS · ${this.survival.wave} VAGUE${this.survival.wave > 1 ? 'S' : ''} · PALIER ${this.survival.tier}`
          : 'SURVIE TERMINÉE — AUCUN RECORD'
        : wasRush
        ? wasDaily
          ? 'DÉFI DU JOUR TERMINÉ — RETROUVE TON SCORE DANS LE MENU'
          : this.rushBest.score > 0
            ? `BOSS RUSH TERMINÉ — RECORD : ${this.rushBest.score} PTS · ${this.rushBest.bosses} BOSS · PALIER ${this.rushBest.tier}`
            : 'BOSS RUSH TERMINÉ — AUCUN RECORD'
        : info
          ? `NIVEAU ${info.code} TERMINÉ — CHOISIS UN NIVEAU`
          : 'NIVEAU TERMINÉ — CHOISIS UN NIVEAU',
      3,
    );
  }

  // ================================================================== COOP v1.17
  /** Vrai pendant une manche COOP (hôte ou invité) ou un run COOP continué en solo : rien ne s'enregistre. */
  private coopAnyRun(): boolean {
    return this.coop.active || this.coop.role !== 'none' || this.coopSoloTainted;
  }

  private coopEsc(s: string): string {
    return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch] ?? ch);
  }

  private coopLoadName(): string {
    try {
      const raw = localStorage.getItem('bloodisfuel.coop.v1');
      if (raw) {
        const o = JSON.parse(raw) as { name?: string };
        if (o.name) return String(o.name).slice(0, 14);
      }
    } catch {
      // ignore
    }
    return '';
  }

  private coopSaveName(name: string): void {
    try {
      localStorage.setItem('bloodisfuel.coop.v1', JSON.stringify({ name }));
    } catch {
      // ignore
    }
  }

  private coopInitDom(container: HTMLElement): void {
    const hud = document.createElement('div');
    hud.className = 'coop-hud hidden';
    container.appendChild(hud);
    this.coopHudEl = hud;
    const entry = document.createElement('div');
    entry.className = 'coop-entry hidden';
    container.appendChild(entry);
    this.coopEntryEl = entry;
    entry.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLElement>('[data-ce], [data-ce-mode], [data-ce-chapter], [data-ce-level], [data-ce-tier]');
      if (btn) this.coopEntryAction(btn);
    });
    entry.addEventListener('input', (e) => {
      const t = e.target as HTMLInputElement | null;
      if (!t) return;
      if (t.matches('[data-ce-code]')) {
        const up = t.value.toUpperCase();
        if (up !== t.value) t.value = up;
        this.coop.joinInput = up;
      } else if (t.matches('[data-ce-rift-code]')) {
        const v = t.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
        if (v !== t.value) t.value = v;
        this.coop.riftCode = v;
        this.coopSendMode();
      } else if (t.matches('[data-ce-arena-code]')) {
        const v = t.value.toUpperCase().trim().slice(0, 24);
        if (v !== t.value) t.value = v;
        this.coop.arenaCode = v;
        this.coopSendMode();
      }
    });
    entry.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const t = e.target as HTMLElement | null;
      if (t && t.matches('[data-ce-code]')) {
        e.preventDefault();
        this.coopJoin();
      }
    });
    const ov = document.createElement('div');
    ov.className = 'coop-overlay hidden';
    container.appendChild(ov);
    this.coopOverlay = ov;
    ov.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLElement>('[data-coop-ov]');
      if (!btn) return;
      const act = btn.dataset.coopOv;
      this.audio.play('click', { volume: 0.8, pitch: 1.05 });
      if (act === 'replay') this.coopQuickRestart();
      else if (act === 'solo') this.coopContinueSolo();
      else if (act === 'lobby') this.coopBackToLobby();
      else if (act === 'quit') {
        const inRun = this.coop.active || this.state === 'playing' || this.state === 'paused';
        this.coopLeave();
        if (inRun) this.returnToReady();
        else this.renderReady();
      }
    });
    const name = this.coopLoadName();
    if (name) this.coop.name = name;
  }

  private coopClearAvatar(): void {
    if (this.coopMate) {
      this.coopMate.dispose(this.scene);
      this.coopMate = null;
    }
  }

  /** Une session COOP (en attente, connectée ou perdue) bloque les modes solo. */
  private coopLocked(): boolean {
    if (this.coop.role === 'none') return false;
    if (this.coop.status === 'connected' || this.coop.status === 'lost') {
      this.hud.toast(
        this.coop.role === 'guest'
          ? 'COOP — EN ATTENTE DE L’HÔTE : IL CHOISIT LE NIVEAU'
          : 'COOP CONNECTÉE — CHOISIS UN NIVEAU DE LA CAMPAGNE POUR LANCER LA COOP',
        2,
      );
    } else {
      this.hud.toast('SESSION COOP EN COURS — TERMINEZ-LA OU QUITTEZ-LA D’ABORD', 2);
    }
    return true;
  }

  private coopNewPeer(): CoopPeer {
    const gen = ++this.coopGen;
    const opts = coopTestOptions();
    const peer = new CoopPeer(
      {
        onOpen: () => {
          if (gen === this.coopGen) this.coopOnOpen();
        },
        onMessage: (msg) => {
          if (gen === this.coopGen) this.coopOnMessage(msg);
        },
        onClose: (reason) => {
          if (gen === this.coopGen) this.coopOnClose(reason);
        },
      },
      { lagMs: opts.lagMs, failSim: opts.failSim, local: opts.local },
    );
    this.coopPeer = peer;
    return peer;
  }

  /** Ferme la session et remet l'état COOP à zéro (sans changer l'état de jeu : l'appelant décide). */
  private coopLeave(): void {
    const peer = this.coopPeer;
    this.coopPeer = null;
    this.coopGen++;
    if (peer) {
      try {
        peer.send(JSON.stringify({ t: 'bye' }));
      } catch {
        // ignore
      }
      try {
        peer.close();
      } catch {
        // ignore
      }
    }
    this.coop.role = 'none';
    this.coop.status = 'idle';
    this.coop.error = '';
    this.coop.code = '';
    this.coop.joinInput = '';
    this.coop.failedFrom = '';
    this.coop.entryView = 'home';
    this.coop.ping = 0;
    this.coop.active = false;
    this.coop.paused = false;
    this.coop.ended = false;
    this.coop.level = -1;
    this.coop.guestDowned = false;
    this.coop.hostDowned = false;
    this.coop.reviveT = 0;
    this.coop.fail = null;
    this.coopEvents.length = 0;
    this.enemies.setPartner(null);
    this.coopClearAvatar();
    this.coopHideOverlay();
    this.hideCoopEntry();
    this.coopHudEl?.classList.add('hidden');
    this.player.remote = false;
    this.hud.setPaused(false);
    this.audio.setPaused(false);
  }

  private coopQuitToMenu(): void {
    this.audio.play('click', { volume: 0.8, pitch: 0.9 });
    this.coopLeave();
    this.enemies.setCoopSoloMode();
    if (this.state === 'ready') this.renderReady();
  }

  /** v1.33 — bouton unique dans le menu principal : toute l'entrée COOP vit dans l'écran dédié. */
  private coopReadyHtml(): string {
    return `
      <div class="arm-pick coop-pick coop-pick-entry">
        <span class="arm-pick-label">COOP À DEUX — JOUER AVEC UN AMI, CHACUN SUR SON ÉCRAN</span>
        <button type="button" class="arm-chip coop-chip coop-open-btn" data-coop-open>◆ JOUER EN COOP</button>
        <span class="arm-pick-hint">UN CODE COURT À SE DONNER (EX. UMK-4F7K) · L’HÔTE CHOISIT LE MODE APRÈS LA CONNEXION · 6 MODES : CAMPAGNE, SURVIE, BOSS RUSH, FAILLE, DÉFI DU JOUR, ARÈNE · ENNEMIS ET BOSS ×1,5 PV · RIEN NE S’ENREGISTRE.</span>
      </div>
    `;
  }

  private coopWireReady(): void {
    this.readyLayer.querySelectorAll<HTMLElement>('[data-coop-open]').forEach((el) =>
      el.addEventListener('click', () => {
        this.audio.init();
        this.audio.play('click', { volume: 0.8, pitch: 1.05 });
        this.openCoopEntry('home');
      }),
    );
  }

  // ------------------------------------------------------------------ COOP v1.33 — écran d'entrée
  /** Ouvre l'écran d'entrée COOP (par-dessus le menu principal). */
  private openCoopEntry(view: 'home' | 'join' = 'home'): void {
    if (!this.coopEntryEl) return;
    this.coop.entryView = view;
    this.coopEntryOpen = true;
    this.coopEntryEl.classList.remove('hidden');
    this.readyLayer.style.display = 'none';
    this.renderCoopEntry();
  }

  /** Ferme l'écran d'entrée COOP (sans toucher à la session). */
  private hideCoopEntry(): void {
    this.coopEntryOpen = false;
    this.coopEntryEl?.classList.add('hidden');
  }

  /** Quitte la session et revient au menu principal. */
  private coopBackToMenu(): void {
    this.coopLeave();
    this.hideCoopEntry();
    if (this.state === 'ready') {
      this.readyLayer.style.display = 'flex';
      this.renderReady();
    }
  }

  private coopModeLabel(md: CoopRunMode): string {
    return md === 'survival'
      ? 'SURVIE À VAGUES'
      : md === 'rush'
        ? 'BOSS RUSH'
        : md === 'rift'
          ? 'FAILLE'
          : md === 'daily'
            ? 'DÉFI DU JOUR'
            : md === 'arena'
              ? 'ARÈNE PERSONNALISÉE'
              : 'CAMPAGNE';
  }

  /** Phrase d'échec claire, avec une action à faire (jamais de message technique). */
  private coopErrMsg(err: unknown): string {
    const kind = err instanceof CoopSignalError ? err.kind : 'network';
    if (kind === 'peer-unavailable') return 'AUCUNE PARTIE TROUVÉE AVEC CE CODE — VÉRIFIE LE CODE AUPRÈS DE TON COÉQUIPIER, PUIS RÉESSAIE.';
    if (kind === 'timeout') return 'LA CONNEXION A PRIS TROP DE TEMPS — VÉRIFIE LE CODE AUPRÈS DE TON COÉQUIPIER, PUIS RÉESSAIE. SI ÇA BLOQUE ENCORE, ESSAIE UN AUTRE RÉSEAU (OU COUPE LE VPN).';
    if (kind === 'failed') return 'LA CONNEXION ENTRE VOS DEUX NAVIGATEURS A ÉCHOUÉ — VÉRIFIE QUE TON COÉQUIPIER EST TOUJOURS SUR LE SALON, PUIS RÉESSAIE. SI ÇA BLOQUE ENCORE, ESSAIE UN AUTRE RÉSEAU (OU COUPE LE VPN).';
    if (kind === 'unsupported') return 'CE NAVIGATEUR NE PERMET PAS LA COOP — ESSAIE CHROME, FIREFOX OU EDGE À JOUR.';
    if (kind === 'id-taken') return 'IMPOSSIBLE DE CRÉER LA PARTIE — RÉESSAIE.';
    return 'IMPOSSIBLE DE CONTACTER LE SERVICE DE CONNEXION — VÉRIFIE TA CONNEXION INTERNET, PUIS RÉESSAIE.';
  }

  /** Hôte : envoie à l'invité le mode choisi (et ses options) pour qu'il l'affiche. */
  private coopSendMode(): void {
    if (this.coop.role !== 'host' || !this.coopPeer?.isOpen) return;
    this.coopPeer.send(
      JSON.stringify({ t: 'mode', md: this.coop.mode, rc: this.coop.riftCode, rt: this.coop.riftTier, ac: this.coop.arenaCode }),
    );
  }

  /** Écran d'entrée COOP : créer / rejoindre, salle d'attente, connexion, salon connecté. */
  private renderCoopEntry(): void {
    const el = this.coopEntryEl;
    if (!el || !this.coopEntryOpen) return;
    const c = this.coop;
    const esc = (x: string): string => this.coopEsc(x);
    const code = c.code;
    let html = '';
    if (c.role === 'none') {
      if (c.entryView === 'join') {
        const err =
          c.status === 'failed' && c.failedFrom === 'join' && c.error ? `<p class="ce-err" role="alert">${esc(c.error)}</p>` : '';
        html = `
          <p class="ce-kicker">REJOINDRE UNE PARTIE</p>
          <h2>ENTRE LE CODE</h2>
          <input class="ce-input" data-ce-code type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="UMK-4F7K" aria-label="Code de partie" value="${esc(c.joinInput)}">
          ${err}
          <button type="button" class="ce-big ce-primary" data-ce="join">▶ REJOINDRE</button>
          <p class="ce-help">LE CODE EST AFFICHÉ CHEZ TON COÉQUIPIER. MAJUSCULES, MINUSCULES, ESPACES OU TIRETS : PEU IMPORTE. LA TOUCHE ENTRÉE VALIDE.</p>
          <button type="button" class="ce-link" data-ce="home">← RETOUR</button>`;
      } else if (c.status === 'failed' && c.error) {
        html = `
          <p class="ce-kicker">CONNEXION IMPOSSIBLE</p>
          <h2>ÇA N’A PAS MARCHÉ</h2>
          <p class="ce-err" role="alert">${esc(c.error)}</p>
          <div class="ce-big-btns">
            <button type="button" class="ce-big ce-primary" data-ce="retry">↻ RÉESSAYER</button>
            <button type="button" class="ce-big" data-ce="home">← RETOUR</button>
          </div>`;
      } else {
        html = `
          <p class="ce-kicker">COOP À DEUX — CHACUN SUR SON ÉCRAN</p>
          <h2>JOUER EN COOP</h2>
          <p class="ce-sub">L’UN CRÉE UNE PARTIE ET DONNE SON CODE. L’AUTRE TAPE CE CODE. C’EST TOUT.</p>
          <div class="ce-big-btns">
            <button type="button" class="ce-big ce-primary" data-ce="create">◆ CRÉER UNE PARTIE<small>TU ES L’HÔTE · TU CHOISIS LE MODE APRÈS</small></button>
            <button type="button" class="ce-big" data-ce="join-open">▶ REJOINDRE UNE PARTIE<small>TON COÉQUIPIER A DÉJÀ UN CODE</small></button>
          </div>
          <button type="button" class="ce-link" data-ce="menu">← RETOUR AU MENU</button>`;
      }
    } else if (c.status === 'creating') {
      html = `
        <p class="ce-kicker">CRÉATION DE LA PARTIE…</p>
        <h2>UN INSTANT</h2>
        <div class="ce-status waiting" role="status"><span class="ce-spinner" aria-hidden="true"></span> CRÉATION DE LA PARTIE…</div>`;
    } else if (c.role === 'host' && c.status === 'waiting') {
      html = `
        <p class="ce-kicker">PARTIE CRÉÉE — EN ATTENTE</p>
        <h2>TON CODE DE PARTIE</h2>
        <div class="ce-code-big" data-ce-code-big aria-label="Code de partie ${esc(code)}">${esc(code)}</div>
        <button type="button" class="ce-big ce-primary ce-copy" data-ce="copy">⧉ COPIER LE CODE</button>
        <p class="ce-help">1. ENVOIE CE CODE À TON COÉQUIPIER (SMS, DISCORD, DE VIVE VOIX…).<br>2. IL OUVRE LE JEU, CLIQUE SUR « REJOINDRE UNE PARTIE » ET TAPE CE CODE.</p>
        <div class="ce-status waiting" role="status"><span class="ce-spinner" aria-hidden="true"></span> EN ATTENTE DU COÉQUIPIER…</div>
        <button type="button" class="ce-link" data-ce="cancel">ANNULER</button>`;
    } else if (c.role === 'guest' && c.status === 'connecting') {
      html = `
        <p class="ce-kicker">CONNEXION…</p>
        <h2>PARTIE ${esc(code)}</h2>
        <div class="ce-status waiting" role="status"><span class="ce-spinner" aria-hidden="true"></span> CONNEXION À LA PARTIE ${esc(code)}…</div>
        <p class="ce-help">ÇA PREND QUELQUES SECONDES. SI ÇA BLOQUE, VÉRIFIE LE CODE AUPRÈS DE TON COÉQUIPIER.</p>
        <button type="button" class="ce-link" data-ce="cancel">ANNULER</button>`;
    } else if (c.status === 'lost') {
      html = `
        <p class="ce-kicker">SESSION TERMINÉE</p>
        <h2>COÉQUIPIER DÉCONNECTÉ</h2>
        <p class="ce-err" role="alert">${c.role === 'host' ? 'TON COÉQUIPIER A QUITTÉ LA PARTIE.' : 'L’HÔTE A QUITTÉ LA PARTIE.'}</p>
        <div class="ce-big-btns"><button type="button" class="ce-big ce-primary" data-ce="menu">← RETOUR AU MENU</button></div>`;
    } else if (c.role === 'host') {
      const other = esc(c.mateName || 'COÉQUIPIER');
      const modes: [CoopRunMode, string][] = [
        ['campaign', 'CAMPAGNE'],
        ['survival', 'SURVIE'],
        ['rush', 'BOSS RUSH'],
        ['rift', 'FAILLE'],
        ['daily', 'DÉFI DU JOUR'],
        ['arena', 'ARÈNE'],
      ];
      const modeBtns = modes
        .map(
          ([id, label]) =>
            `<button type="button" class="ce-mode${c.mode === id ? ' active' : ''}" data-ce-mode="${id}" aria-pressed="${c.mode === id ? 'true' : 'false'}">${label}</button>`,
        )
        .join('');
      let opts = '';
      if (c.mode === 'campaign') {
        const chId = Math.max(0, Math.min(CHAPTERS.length - 1, this.coopReadyChapter));
        const ch = CHAPTERS[chId] ?? CHAPTERS[0]!;
        const tabs = CHAPTERS.map(
          (x) =>
            `<button type="button" class="ce-tab${x.id === chId ? ' active' : ''}" data-ce-chapter="${x.id}" aria-pressed="${x.id === chId ? 'true' : 'false'}">CH. ${x.id + 1}</button>`,
        ).join('');
        const lvBtns = LEVELS.filter((l) => l.chapter === chId)
          .map((l) => `<button type="button" class="ce-level" data-ce-level="${l.index}"><b>${esc(l.code)}</b><span>${esc(l.name)}</span></button>`)
          .join('');
        opts = `<p class="ce-label">CHOISIS LE NIVEAU DE DÉPART — CHAPITRE ${ch.id + 1} · ${esc(ch.name)}</p><div class="ce-tabs">${tabs}</div><div class="ce-levels">${lvBtns}</div>
          <p class="ce-help">L’INVITÉ REÇOIT LE DÉPART ET LA MÊME SALLE. UN CLIC SUR L’ÉCRAN DONNE LA VISÉE À L’INVITÉ.</p>`;
      } else if (c.mode === 'rift') {
        opts = `<p class="ce-label">FAILLE — CODE COURT (VIDE = NOUVELLE GRAINE) ET PALIER</p>
          <input class="ce-input ce-input-s" data-ce-rift-code type="text" maxlength="6" placeholder="EX. K7M2QX" aria-label="Code court de la Faille" autocomplete="off" spellcheck="false" value="${esc(c.riftCode)}">
          <div class="ce-tabs">${[1, 2, 3]
            .map((t) => `<button type="button" class="ce-tab${c.riftTier === t ? ' active' : ''}" data-ce-tier="${t}" aria-pressed="${c.riftTier === t ? 'true' : 'false'}">${esc(riftTier(t).label)}</button>`)
            .join('')}</div>
          <button type="button" class="ce-big ce-primary" data-ce="launch">▶ LANCER LA FAILLE — COOP</button>
          <p class="ce-help">L’HÔTE IMPOSE LA GRAINE ET LE PALIER : L’INVITÉ JOUE EXACTEMENT LA MÊME FAILLE.</p>`;
      } else if (c.mode === 'arena') {
        opts = `<p class="ce-label">ARÈNE — CODE D’ARÈNE (VIDE = TON ARÈNE EN COURS)</p>
          <input class="ce-input" data-ce-arena-code type="text" maxlength="24" placeholder="EX. ${esc(ARENA_EXAMPLE_CODE)}" aria-label="Code d’arène" autocomplete="off" spellcheck="false" value="${esc(c.arenaCode)}">
          <button type="button" class="ce-big ce-primary" data-ce="launch">▶ LANCER L’ARÈNE — COOP</button>
          <p class="ce-help">L’HÔTE IMPOSE LE CODE D’ARÈNE : MÊMES BOSS DANS LE MÊME ORDRE ET MÊMES MODIFICATEURS POUR LES DEUX.</p>`;
      } else {
        const launchLabel = c.mode === 'survival' ? 'LANCER LA SURVIE — COOP' : 'LANCER LE BOSS RUSH — COOP';
        opts = `<button type="button" class="ce-big ce-primary" data-ce="launch">▶ ${launchLabel}</button>
          <p class="ce-help">${c.mode === 'survival' ? 'VAGUES SANS FIN DANS L’ARÈNE DU PRÉLUDE, À DEUX.' : 'LES BOSS S’ENCHAÎNENT SANS FIN DANS L’ARÈNE DU PRÉLUDE, À DEUX.'}</p>`;
      }
      html = `
        <p class="ce-kicker">SALON COOP — CONNECTÉ AVEC ${other}</p>
        <h2>CHOISIS LE MODE</h2>
        <p class="ce-status online" role="status" data-ce-online>CONNECTÉ · ${other} · PING ${c.ping} ms</p>
        <div class="ce-modes">${modeBtns}</div>
        ${opts}
        <p class="ce-help">ENNEMIS ET BOSS ×1,5 PV · RÉANIMATION 3 S À CÔTÉ · RIEN NE S’ENREGISTRE (HORS CLASSEMENT).</p>
        <button type="button" class="ce-link" data-ce="menu">QUITTER LA COOP</button>`;
    } else if (c.role === 'guest') {
      const host = esc(c.mateName || 'HÔTE');
      html = `
        <p class="ce-kicker">SALON COOP — CONNECTÉ AVEC ${host}</p>
        <h2>MODE CHOISI : ${esc(this.coopModeLabel(c.mode))}</h2>
        <p class="ce-status online" role="status" data-ce-online>CONNECTÉ · HÔTE : ${host}</p>
        <p class="ce-help">EN ATTENTE — L’HÔTE CHOISIT LE NIVEAU ET LANCE LA PARTIE. ELLE DÉMARRERA TOUTE SEULE SUR TON ÉCRAN.</p>
        <button type="button" class="ce-link" data-ce="menu">QUITTER LA COOP</button>`;
    }
    el.innerHTML = `<div class="ce-box">${html}</div>`;
    if (c.role === 'none' && c.entryView === 'join') {
      const inp = el.querySelector<HTMLInputElement>('[data-ce-code]');
      if (inp) {
        inp.focus({ preventScroll: true });
        try {
          inp.setSelectionRange(inp.value.length, inp.value.length);
        } catch {
          // ignore
        }
      }
    }
  }

  /** Actions de l'écran d'entrée COOP (boutons et choix). */
  private coopEntryAction(btn: HTMLElement): void {
    const d = btn.dataset;
    if (d.ceMode) {
      this.audio.init();
      this.audio.play('click', { volume: 0.8, pitch: 1.05 });
      this.coop.mode = this.coopParseMode(d.ceMode);
      this.coopSendMode();
      this.renderCoopEntry();
      return;
    }
    if (d.ceChapter !== undefined) {
      this.audio.play('click', { volume: 0.8, pitch: 1.05 });
      this.coopReadyChapter = Math.max(0, Math.min(CHAPTERS.length - 1, Number(d.ceChapter) || 0));
      this.renderCoopEntry();
      return;
    }
    if (d.ceLevel !== undefined) {
      this.audio.play('click', { volume: 0.8, pitch: 1.05 });
      this.coopHostLaunch('campaign', Math.max(0, Number(d.ceLevel) || 0));
      return;
    }
    if (d.ceTier !== undefined) {
      this.audio.play('click', { volume: 0.8, pitch: 1.05 });
      this.coop.riftTier = Math.max(1, Math.min(3, Math.round(Number(d.ceTier) || 1)));
      this.coopSendMode();
      this.renderCoopEntry();
      return;
    }
    const act = d.ce;
    if (!act) return;
    this.audio.init();
    this.audio.play('click', { volume: 0.8, pitch: 1.05 });
    if (act === 'create') this.coopCreate();
    else if (act === 'join-open') {
      this.coop.status = 'idle';
      this.coop.error = '';
      this.openCoopEntry('join');
    } else if (act === 'join') this.coopJoin();
    else if (act === 'retry') {
      const from = this.coop.failedFrom;
      this.coop.status = 'idle';
      this.coop.error = '';
      if (from === 'join') this.openCoopEntry('join');
      else if (from === 'create') this.coopCreate();
      else this.openCoopEntry('home');
    } else if (act === 'home') {
      this.coop.status = 'idle';
      this.coop.error = '';
      this.coop.failedFrom = '';
      this.openCoopEntry('home');
    } else if (act === 'menu') this.coopBackToMenu();
    else if (act === 'cancel') {
      this.coopLeave();
      this.coop.entryView = 'home';
      this.renderCoopEntry();
    } else if (act === 'copy') this.coopCopyCode(btn);
    else if (act === 'launch') this.coopHostLaunch(this.coop.mode);
  }

  /** Copie le code de la partie dans le presse-papiers, avec retour visuel sur le bouton. */
  private coopCopyCode(btn: HTMLElement): void {
    const text = this.coop.code;
    if (!text) return;
    const done = (): void => {
      btn.textContent = '✓ CODE COPIÉ';
      window.setTimeout(() => {
        if (btn.isConnected) btn.textContent = '⧉ COPIER LE CODE';
      }, 2200);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => this.coopSelectCode());
    } else {
      this.coopSelectCode();
    }
  }

  /** Repli sans presse-papiers : sélectionne le grand code pour un copier manuel. */
  private coopSelectCode(): void {
    const big = this.coopEntryEl?.querySelector<HTMLElement>('[data-ce-code-big]');
    if (!big) return;
    const range = document.createRange();
    range.selectNodeContents(big);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  }

  private coopMenuTick(dt: number): void {
    if (this.state !== 'ready') return;
    const c = this.coop;
    if (c.role === 'none' || (c.status !== 'connected' && c.status !== 'lost')) return;
    this.coopPingTimer -= dt;
    if (this.coopPingTimer <= 0 && this.coopPeer?.isOpen) {
      this.coopPingTimer = 1.5;
      if (c.role === 'host') this.coopPeer.sendPing();
    }
    this.coopHudTimer -= dt;
    if (this.coopHudTimer > 0) return;
    this.coopHudTimer = 0.7;
    const chips = [this.readyLayer.querySelector<HTMLElement>('.coop-pick .coop-status.online'), this.coopEntryEl?.querySelector<HTMLElement>('[data-ce-online]') ?? null];
    for (const chip of chips) {
      if (!chip) continue;
      const other = c.mateName || (c.role === 'host' ? 'COÉQUIPIER' : 'HÔTE');
      chip.textContent = c.role === 'host' ? `CONNECTÉ · ${other} · PING ${c.ping} ms` : `CONNECTÉ · HÔTE : ${other} · PING ${c.ping} ms`;
    }
  }

  /** Hôte : crée une partie et réserve un code court sur le courtier public. */
  private coopCreate(): void {
    if (this.coop.role !== 'none') return;
    this.audio.init();
    this.audio.play('click', { volume: 0.8, pitch: 1.05 });
    this.coop.role = 'host';
    this.coop.status = 'creating';
    this.coop.error = '';
    this.coop.failedFrom = '';
    this.coop.code = '';
    this.coop.entryView = 'home';
    this.renderCoopEntry();
    const peer = this.coopNewPeer();
    let tries = 0;
    const attempt = (): void => {
      if (this.coopPeer !== peer) return;
      const code = generateCoopCode();
      peer
        .createHost(coopPeerId(code))
        .then(() => {
          if (this.coopPeer !== peer) return;
          this.coop.code = `UMK-${code}`;
          this.coop.status = 'waiting';
          if (this.state === 'ready' && this.coopEntryOpen) this.renderCoopEntry();
        })
        .catch((err: unknown) => {
          if (this.coopPeer !== peer) return;
          if (err instanceof CoopSignalError && err.kind === 'id-taken' && tries < 3) {
            tries++;
            attempt();
            return;
          }
          this.coopFail(this.coopErrMsg(err), 'create');
        });
    };
    attempt();
  }

  /** Invité : lit le code (majuscules, espaces, tirets, collage complet acceptés) et rejoint la partie. */
  private coopJoin(): void {
    if (this.coop.role !== 'none') return;
    const inp = this.coopEntryEl?.querySelector<HTMLInputElement>('[data-ce-code]');
    const raw = inp ? inp.value : this.coop.joinInput;
    this.coop.joinInput = raw;
    const norm = normalizeCoopCode(raw);
    if (!norm) {
      this.coop.status = 'failed';
      this.coop.failedFrom = 'join';
      this.coop.entryView = 'join';
      this.coop.error = raw.trim()
        ? 'CODE INCOMPLET — IL FAUT 4 CARACTÈRES APRÈS UMK- (EXEMPLE : UMK-4F7K). VÉRIFIE LE CODE AUPRÈS DE TON COÉQUIPIER.'
        : 'ENTRE LE CODE DE PARTIE DE TON COÉQUIPIER (EXEMPLE : UMK-4F7K).';
      this.renderCoopEntry();
      return;
    }
    this.audio.init();
    this.audio.play('click', { volume: 0.8, pitch: 1.05 });
    this.coop.role = 'guest';
    this.coop.status = 'connecting';
    this.coop.error = '';
    this.coop.failedFrom = '';
    this.coop.code = norm.display;
    this.coop.joinInput = norm.display;
    this.coop.entryView = 'home';
    this.renderCoopEntry();
    const peer = this.coopNewPeer();
    peer.join(norm.id).catch((err: unknown) => {
      if (this.coopPeer !== peer) return;
      this.coopPeer = null;
      this.coopGen++;
      this.coop.role = 'none';
      this.coop.status = 'failed';
      this.coop.error = this.coopErrMsg(err);
      this.coop.failedFrom = 'join';
      this.coop.entryView = 'join';
      this.coop.joinInput = norm.display;
      if (this.state === 'ready' && this.coopEntryOpen) this.renderCoopEntry();
    });
  }

  private coopFail(message: string, from: '' | 'create' | 'join' = ''): void {
    // Une manche coop est en cours (ou terminée à l'écran) : un échec de transport est une déconnexion, jamais un retour au menu.
    if (this.coop.active) {
      this.coopOtherLeft('lost');
      return;
    }
    const peer = this.coopPeer;
    this.coopPeer = null;
    this.coopGen++;
    if (peer) {
      try {
        peer.close();
      } catch {
        // ignore
      }
    }
    this.coop.role = 'none';
    this.coop.status = 'failed';
    this.coop.error = message;
    this.coop.code = '';
    this.coop.failedFrom = from;
    if (this.coopEntryOpen) this.renderCoopEntry();
    else if (this.state === 'ready') this.renderReady();
  }

  private coopOnOpen(): void {
    if (this.coop.role === 'none') return;
    this.coop.status = 'connected';
    this.coop.error = '';
    this.coop.ping = 0;
    this.coopPingTimer = 0;
    this.coopHudTimer = 0;
    this.audio.play('pickup', { volume: 0.8, pitch: 1.3 });
    if (this.coop.role === 'guest') {
      const joinMsg = JSON.stringify({ t: 'join', name: this.coop.name });
      this.coopPeer?.send(joinMsg);
      // Renvoi tardif : garantit que l'hôte reçoit le nom même si le premier message part trop tôt.
      window.setTimeout(() => {
        if (this.coop.role === 'guest' && this.coop.status === 'connected' && this.coopPeer?.isOpen) this.coopPeer.send(joinMsg);
      }, 250);
    } else if (this.coop.role === 'host') {
      this.coopPeer?.send(JSON.stringify({ t: 'hi', name: this.coop.name, md: this.coop.mode, rc: this.coop.riftCode, rt: this.coop.riftTier, ac: this.coop.arenaCode }));
      this.coopSendMode();
    }
    if (this.coopEntryOpen) this.renderCoopEntry();
    else if (this.state === 'ready') this.renderReady();
  }

  private coopOnMessage(raw: string): void {
    if (raw.length > 400000) return;
    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return;
    }
    const t = msg.t;
    if (t === 'pg') {
      if (this.coop.role === 'guest') this.coopPeer?.send(JSON.stringify({ t: 'pong', ts: msg.ts }));
      return;
    }
    if (t === 'pong') {
      if (this.coop.role === 'host') {
        const ts = Number(msg.ts);
        if (Number.isFinite(ts)) {
          this.coop.ping = Math.max(0, Math.round(performance.now() - ts));
          this.coopPeer?.send(JSON.stringify({ t: 'pgv', ms: this.coop.ping }));
        }
      }
      return;
    }
    if (t === 'pgv') {
      if (this.coop.role === 'guest') this.coop.ping = Math.max(0, Math.round(Number(msg.ms) || 0));
      return;
    }
    if (t === 'bye') {
      this.coopOtherLeft('left');
      return;
    }
    if (this.coop.role === 'host') {
      if (t === 'join') {
        const n = String(msg.name ?? '').trim().slice(0, 14).toUpperCase();
        this.coop.mateName = n || 'COÉQUIPIER';
        this.coopPeer?.send(JSON.stringify({ t: 'hi', name: this.coop.name, md: this.coop.mode, rc: this.coop.riftCode, rt: this.coop.riftTier, ac: this.coop.arenaCode }));
        if (this.coopMate) this.coopMate.reset(this.coopMatePos, this.coopMateYaw, this.coop.mateName);
        if (this.coopEntryOpen) this.renderCoopEntry();
        else if (this.state === 'ready') this.renderReady();
        return;
      }
      if (t === 'in') {
        const x = Number(msg.x);
        const y = Number(msg.y);
        const z = Number(msg.z);
        if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
          this.coopMatePos.set(x, y, z);
          if (Number.isFinite(Number(msg.f))) this.coopMateShotSeq = Math.max(0, Math.round(Number(msg.f)));
          this.coopMateYaw = Number(msg.w) || 0;
          this.coopMatePitch = Number(msg.p) || 0;
          this.coopMateRecvAt = performance.now();
          this.coopMate?.setPose(x, y, z, this.coopMateYaw, this.coopMatePitch);
        }
        return;
      }
      if (t === 'hit') {
        this.coopHandleRemoteHit(msg);
        return;
      }
      // v1.34 — 4-08 : l'invité a cassé la LENTILLE DE FAILLE, l'hôte aveugle son ŒIL DE LA FAILLE.
      if (t === 'lens') {
        this.blindFailleBoss();
        return;
      }
      return;
    }
    if (this.coop.role === 'guest') {
      if (t === 'hi' || t === 'mode') {
        if (t === 'hi') {
          const n = String(msg.name ?? '').trim().slice(0, 14).toUpperCase();
          if (n) this.coop.mateName = n;
        }
        this.coop.mode = this.coopParseMode(msg.md);
        this.coop.riftCode = String(msg.rc ?? this.coop.riftCode).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
        this.coop.riftTier = Math.max(1, Math.min(3, Math.round(Number(msg.rt) || this.coop.riftTier || 1)));
        this.coop.arenaCode = String(msg.ac ?? this.coop.arenaCode).toUpperCase().trim().slice(0, 24);
        if (this.coopEntryOpen) this.renderCoopEntry();
        return;
      }
      if (t === 'start') {
        const md = this.coopParseMode(msg.md);
        this.coop.riftCode = String(msg.rc ?? '');
        this.coop.riftTier = Math.max(1, Math.min(3, Math.round(Number(msg.rt) || 1)));
        this.coop.arenaCode = String(msg.ac ?? '');
        this.coopGuestStart(md, Number(msg.lv) || 0, String(msg.name ?? 'HÔTE'), String(msg.mn ?? ''));
        return;
      }
      if (t === 's') {
        this.coopGuestSnapshot(msg);
        return;
      }
      if (t === 'lobby') {
        this.coopBackToLobby(false);
        return;
      }
    }
  }

  private coopOnClose(reason: CoopCloseReason): void {
    if (reason === 'left' || reason === 'closed') return;
    if (reason === 'timeout' || reason === 'failed') {
      this.coopFail(this.coopErrMsg(new CoopSignalError(reason === 'timeout' ? 'timeout' : 'failed')), this.coop.role === 'guest' ? 'join' : 'create');
      return;
    }
    // 'lost' : la liaison établie est tombée.
    this.coopOtherLeft('lost');
  }

  /** L'autre joueur est parti (fermeture d'onglet, « bye », réseau coupé) : message clair et choix. */
  private coopOtherLeft(reason: 'left' | 'lost'): void {
    void reason;
    this.coopGen++;
    const p = this.coopPeer;
    this.coopPeer = null;
    if (p) {
      try {
        p.close();
      } catch {
        // ignore
      }
    }
    this.coop.ping = 0;
    if (!this.coop.active) {
      const wasRole = this.coop.role;
      this.coop.role = 'none';
      this.coop.status = 'failed';
      this.coop.code = '';
      this.coop.failedFrom = '';
      this.coop.entryView = 'home';
      this.coop.error = wasRole === 'host' ? 'TON COÉQUIPIER A QUITTÉ LA PARTIE.' : 'L’HÔTE A QUITTÉ LA PARTIE.';
      if (this.coopEntryOpen) this.renderCoopEntry();
      else if (this.state === 'ready') this.renderReady();
      return;
    }
    this.coop.status = 'lost';
    this.coop.paused = true;
    this.coop.reviveT = 0;
    this.coop.mateName = this.coop.mateName || (this.coop.role === 'host' ? 'VOTRE COÉQUIPIER' : 'L’HÔTE');
    if (this.coop.role === 'host') {
      this.coop.guestDowned = false;
      this.coopShowOverlay('mate-gone');
    } else {
      this.coop.hostDowned = false;
      this.coop.guestDowned = false;
      this.player.dead = false;
      this.hud.hideDeath();
      this.audio.stopMusic();
      this.coopShowOverlay('host-gone');
    }
  }

  /** COOP hôte : un tir de l'invité arrive — l'hôte applique les dégâts (seule autorité). */
  private coopHandleRemoteHit(msg: Record<string, unknown>): void {
    if (!this.coop.active || this.coop.role !== 'host' || this.coop.ended || this.coop.guestDowned) return;
    const id = Number(msg.id);
    const e = this.enemies.list.find((x) => x.id === id);
    if (!e || !e.alive) return;
    const amount = Math.max(0, Math.min(600, Number(msg.d) || 0));
    if (amount <= 0) return;
    const point = e.pos.clone().setY(e.pos.y + e.height * 0.6);
    const dir = new THREE.Vector3(Number(msg.dx) || 0, 0.2, Number(msg.dz) || 0);
    if (dir.lengthSq() < 0.01) dir.set(0, 0.2, 0.01);
    dir.normalize();
    const src = String(msg.src ?? 'revolver') as HitInfo['source'];
    e.takeDamage(amount, { point, dir, headshot: Boolean(msg.h), source: src });
    if (msg.kb) e.applyKnockback(dir, Math.min(18, Number(msg.kb) || 0));
  }

  /** COOP hôte : le coéquipier encaisse des dégâts (projectile, laser, contact). */
  private coopHostPartnerDamage(amount: number, fromPos: THREE.Vector3): void {
    if (!this.coop.active || this.coop.role !== 'host' || this.coop.ended || this.coop.guestDowned) return;
    if (performance.now() - this.coopMateRecvAt > 6000) return;
    const dmg = Math.max(1, Math.round(amount));
    this.coop.guestHp = Math.max(0, this.coop.guestHp - dmg);
    this.audio.play('hurt', { volume: 0.5, pitch: 1.1 });
    const dir = fromPos.clone().sub(this.coopMatePos);
    dir.y = 0.2;
    if (dir.lengthSq() < 0.01) dir.set(0, 0.2, 1);
    dir.normalize();
    this.fx.blood(this.coopMatePos.clone().setY(this.coopMatePos.y + 1), dir, 6, 4);
    if (this.coop.guestHp <= 0) {
      this.coop.guestDowned = true;
      this.coop.reviveT = 0;
      this.coopQueueEvent({ e: 'down', who: 'guest' });
      this.hud.toast('VOTRE COÉQUIPIER EST AU SOL — RESTEZ À CÔTÉ DE LUI 3 S POUR LE RELEVER', 3.5);
      this.audio.play('enemyDie', { volume: 0.9, pitch: 0.6 });
      if (this.player.dead) this.coopFailRun();
    }
  }

  /** COOP hôte : prépare le niveau à deux (avant spawnList, pour que les ennemis aient ×1,5 PV). */
  private coopHostStart(mode: CoopRunMode, level: number): void {
    this.hideCoopEntry();
    this.coop.active = true;
    this.coop.mode = mode;
    this.coop.ended = false;
    this.coop.paused = false;
    this.coop.level = level;
    this.coop.fail = null;
    this.coop.modeInfo = this.coopModeInfo();
    this.coopModeInfoKey = '';
    this.coop.hostDowned = false;
    this.coop.guestDowned = false;
    this.coop.guestMax = 100;
    this.coop.guestHp = 100;
    this.coop.hostMax = Math.round(this.player.maxHealth);
    this.coop.hostHp = Math.round(this.player.health);
    this.coop.reviveT = 0;
    this.coopSnapTimer = 0;
    this.coopPingTimer = 0;
    this.coopEvents.length = 0;
    // Ennemis et boss à ×1,5 PV à deux.
    this.enemies.setCoopHostMode(1.5);
    // Avatar du coéquipier + vulnérabilité aux attaques ennemies.
    this.coopClearAvatar();
    let start: THREE.Vector3;
    if (mode === 'campaign') {
      start = LEVELS[level]?.start ?? START_POS;
      this.coopMateYaw = this.player.yaw;
    } else {
      // Arène du Prélude (Survie / Boss Rush) : même point de départ que le joueur.
      const arenaInfo = bossArenaForLevel(0);
      start = new THREE.Vector3(arenaInfo.center.x, arenaInfo.groundY, arenaInfo.center.z + 5.5);
      this.coopMateYaw = 0;
    }
    this.coopMatePos.set(start.x + 1.3, start.y, start.z + 0.8);
    this.coopMateShotSeq = 0;
    this.coopMatePitch = 0;
    this.coopMateRecvAt = performance.now();
    this.coopMate = new CoopAvatar(0xffb060);
    this.coopMate.reset(this.coopMatePos, this.coopMateYaw, this.coop.mateName || 'COÉQUIPIER');
    this.scene.add(this.coopMate.group);
    this.enemies.setPartner({
      alive: () => this.coop.active && !this.coop.ended && !this.coop.guestDowned && performance.now() - this.coopMateRecvAt < 6000,
      pos: this.coopMatePos,
      onDamage: (amount, fromPos) => this.coopHostPartnerDamage(amount, fromPos),
      shots: () => this.coopMateShotSeq,
    });
    this.coopPeer?.send(
      JSON.stringify({
        t: 'start',
        md: mode,
        lv: level,
        name: this.coop.name,
        mn: this.coop.mateName,
        rc: mode === 'rift' ? this.rift.code : '',
        rt: this.rift.tier,
        ac: mode === 'arena' ? this.arenaRun.code : '',
      }),
    );
    const info = LEVELS[level];
    if (mode === 'campaign' && info) {
      this.hud.dialogue(
        `COOP — ${info.code} — ${info.name}`,
        `À DEUX AVEC ${this.coop.mateName || 'VOTRE COÉQUIPIER'} · ENNEMIS ET BOSS ×1,5 PV · AUCUN ENREGISTREMENT`,
        2.2,
      );
    }
    this.coopShowHudDom();
  }

  private coopQueueEvent(ev: Record<string, unknown>): void {
    this.coopEvents.push(ev);
    if (this.coopEvents.length > 40) this.coopEvents.shift();
  }

  private coopSendSnapshot(force = false): void {
    const peer = this.coopPeer;
    if (!peer || !peer.isOpen || this.coop.role !== 'host' || !this.coop.active) return;
    if (!force && this.coop.ended) return;
    const r2 = (n: number): number => Math.round(n * 100) / 100;
    const snap = {
      t: 's',
      hp: this.coop.guestHp,
      gd: this.coop.guestDowned ? 1 : 0,
      hx: r2(this.player.pos.x),
      hy: r2(this.player.pos.y),
      hz: r2(this.player.pos.z),
      hw: Math.round(this.player.yaw * 1000) / 1000,
      hpitch: Math.round(this.player.pitch * 1000) / 1000,
      hh: Math.round(this.player.health),
      hm: Math.round(this.player.maxHealth),
      hd: this.player.dead ? 1 : 0,
      rv: r2(this.coop.reviveT),
      pg: this.coop.ping,
      mn: this.coop.name,
      kl: this.kills,
      pt: Math.round(this.points),
      sm: this.surv.active ? 1 : 0,
      sw: this.surv.wave,
      sc: this.surv.cleared,
      st: this.surv.tier,
      sb: Math.round(this.surv.between * 100) / 100,
      rm: this.rush.active ? 1 : 0,
      ri: this.rush.index,
      rb: this.rush.bosses,
      rt: this.rush.tier,
      rbet: Math.round(this.rush.between * 100) / 100,
      md: this.coop.mode,
      mi: this.coopModeInfo(),
      ls: this.level.netState(),
      en: this.enemies.netSnapshotEnemies(),
      pr: this.enemies.netSnapshotProjectiles(),
      ms: this.enemies.netSnapshotMines(),
      cl: this.enemies.netSnapshotCloisons(),
      lb: this.enemies.netSnapshotLobs(),
      ev: this.coopEvents.splice(0, this.coopEvents.length),
    };
    peer.send(JSON.stringify(snap));
  }

  /** COOP hôte : réanimation (3 s à côté), événements, snapshots à ~12 Hz. */
  private coopHostTick(dt: number): void {
    if (!this.coop.active || this.coop.role !== 'host') return;
    const peer = this.coopPeer;
    // Silence prolongé (onglet en arrière-plan, réseau coupé) : 30 s avant de déclarer la perte.
    if (peer && peer.isOpen && performance.now() - peer.lastRecvAt > 30000) {
      this.coopOtherLeft('lost');
      return;
    }
    this.coop.hostHp = Math.max(0, Math.round(this.player.health));
    this.coop.hostMax = Math.max(1, Math.round(this.player.maxHealth));
    this.coopPingTimer -= dt;
    if (this.coopPingTimer <= 0 && peer?.isOpen) {
      this.coopPingTimer = 1.5;
      peer.sendPing();
    }
    if (this.coopMate) this.coopMate.update(dt);
    if (this.coop.ended) {
      this.coopUpdateHudDom(dt);
      return;
    }
    const now = performance.now();
    const mateFresh = now - this.coopMateRecvAt < 5000;
    // Réanimation : rester 3 s à côté du joueur au sol.
    if (this.coop.guestDowned && !this.player.dead) {
      if (mateFresh && this.coopMate && this.player.pos.distanceTo(this.coopMatePos) < 2.4) {
        this.coop.reviveT += dt;
        if (this.coop.reviveT >= 3) {
          this.coop.reviveT = 0;
          this.coop.guestDowned = false;
          this.coop.guestHp = Math.round(this.coop.guestMax * 0.6);
          this.coopQueueEvent({ e: 'revived' });
          this.hud.toast('COÉQUIPIER RELEVÉ', 2.2);
          this.audio.play('pickup', { volume: 0.9, pitch: 1.2 });
        }
      } else if (this.coop.reviveT > 0) {
        this.coop.reviveT = Math.max(0, this.coop.reviveT - dt * 2);
      }
    } else if (this.coop.hostDowned && !this.coop.guestDowned) {
      if (mateFresh && this.coopMate && this.player.pos.distanceTo(this.coopMatePos) < 2.4) {
        this.coop.reviveT += dt;
        if (this.coop.reviveT >= 3) this.coopReviveHost();
      } else if (this.coop.reviveT > 0) {
        this.coop.reviveT = Math.max(0, this.coop.reviveT - dt * 2);
      }
    } else if (this.coop.hostDowned && this.coop.guestDowned) {
      this.coopFailRun();
      return;
    }
    this.coopSnapTimer -= dt;
    if (this.coopSnapTimer <= 0 && peer?.isOpen) {
      this.coopSnapTimer = 1 / 12;
      this.coopSendSnapshot();
    }
    this.coopUpdateHudDom(dt);
  }

  private coopReviveHost(): void {
    this.coop.reviveT = 0;
    this.coop.hostDowned = false;
    this.player.dead = false;
    this.player.revive(0.6);
    this.deathTimer = 0;
    this.deathRoll = 0;
    this.hud.hideDeath();
    this.audio.startMusic();
    this.hud.toast('RELEVÉ PAR VOTRE COÉQUIPIER', 2.2);
    this.coopQueueEvent({ e: 'hostup' });
  }

  /** Les deux joueurs au sol : niveau échoué (écran de fin coop sur les deux écrans). */
  private coopFailRun(): void {
    if (this.coop.ended) return;
    this.coop.ended = true;
    this.coop.paused = true;
    this.coop.reviveT = 0;
    this.audio.stopMusic();
    this.audio.play('enemyDie', { volume: 1, pitch: 0.5 });
    const fail = this.coopFailInfo();
    this.coop.fail = fail;
    if (this.coop.role === 'host') {
      this.coopQueueEvent({ e: 'fail', md: fail.md, sc: fail.score, wv: fail.waves, tr: fail.tier, bs: fail.bosses, tm: fail.time, ki: fail.kills, mi: this.coopModeInfo() });
      this.coopSendSnapshot(true);
    }
    this.coopShowOverlay('fail');
  }

  /** COOP hôte : run d'arène (Faille, Défi du jour, Arène) ou Survie/Boss Rush réussi — écran de fin coop, aucun enregistrement. */
  private coopHostWin(): void {
    if (this.coop.ended) return;
    this.coop.ended = true;
    this.coop.paused = true;
    this.coop.reviveT = 0;
    this.objective = 'RUN TERMINÉ';
    this.style.add(STYLE_GAIN.levelComplete);
    this.audio.stopMusic();
    this.audio.play('goldFanfare', { volume: 0.95 });
    this.player.invulnerable = 999;
    this.cancelCinematic();
    this.coop.hostDowned = false;
    const fail = this.coopFailInfo();
    fail.cleared = true;
    this.coop.fail = fail;
    if (this.coop.role === 'host') {
      this.coopQueueEvent({ e: 'win', md: fail.md, sc: fail.score, wv: fail.waves, tr: fail.tier, bs: fail.bosses, tm: fail.time, ki: fail.kills, mi: this.coopModeInfo() });
      this.coopSendSnapshot(true);
    }
    this.coopShowOverlay('win');
  }

  /** Infos du mode COOP courant, recopiées de l'hôte vers l'invité (graine/code, palier, secteur, boss). */
  private coopModeInfo(): Record<string, unknown> {
    const md = this.coop.mode;
    const ff = this.forcedFamily;
    if (md === 'rift') {
      return {
        md,
        code: this.rift.code,
        tier: this.rift.tier,
        sector: this.rift.sector,
        cleared: this.rift.sectorsCleared,
        total: RIFT_SECTORS,
        boss: this.rift.phase === 'boss' || this.rift.phase === 'ending' ? 1 : 0,
      };
    }
    if (md === 'daily') {
      return { md, key: this.dailyPlan.key, n: this.dailyPlan.number, mod: this.dailyPlan.mod.name, total: DAILY_BOSS_COUNT, defeated: Math.max(0, this.rush.bosses), ff };
    }
    if (md === 'arena') {
      return {
        md,
        code: this.arenaRun.code,
        total: this.arenaRun.plan?.total ?? 0,
        idx: this.arenaRun.index,
        defeated: this.arenaRun.defeated,
        ff,
      };
    }
    if (md === 'survival') return { md, wave: this.surv.wave, cleared: this.surv.cleared, tier: this.surv.tier, ff };
    if (md === 'rush') return { md, tier: this.rush.tier, defeated: this.rush.bosses, ff };
    return { md, ff };
  }

  private coopParseMode(v: unknown): CoopRunMode {
    return v === 'survival' || v === 'rush' || v === 'rift' || v === 'daily' || v === 'arena' ? v : 'campaign';
  }

  private coopReadField(sel: string, fallback: string): string {
    const root = this.coopEntryOpen && this.coopEntryEl ? this.coopEntryEl : this.readyLayer;
    const el = root.querySelector<HTMLInputElement>(sel);
    return el ? el.value : fallback;
  }

  /** Bilan de la manche COOP en cours (score, vagues, palier, boss, code/graine) pour les overlays de fin. */
  private coopFailInfo(): CoopFailInfo {
    const md = this.coop.mode;
    const mi: Record<string, unknown> = this.coop.role === 'guest' ? (this.coop.modeInfo ?? {}) : this.coopModeInfo();
    const num = (k: string, d: number): number => {
      const v = Number(mi[k]);
      return Number.isFinite(v) ? v : d;
    };
    const info: CoopFailInfo = {
      md,
      score: Math.round(this.points),
      waves: Math.max(0, this.surv.cleared),
      tier: md === 'survival' ? Math.max(1, this.surv.tier) : md === 'rush' ? Math.max(1, this.rush.tier) : 1,
      bosses: Math.max(0, this.rush.bosses),
      kills: this.kills,
      time: this.elapsed,
    };
    if (md === 'rift') {
      info.tier = Math.max(1, num('tier', 1));
      info.tierLabel = riftTierLabel(info.tier);
      info.code = String(mi.code ?? '');
      info.total = num('total', RIFT_SECTORS);
      info.waves = num('cleared', 0);
      info.bosses = num('boss', 0);
    } else if (md === 'daily') {
      info.code = String(num('n', 0));
      info.modName = String(mi.mod ?? '');
      info.total = num('total', DAILY_BOSS_COUNT);
      info.bosses = num('defeated', 0);
      info.tier = 1;
      info.waves = 0;
    } else if (md === 'arena') {
      info.code = String(mi.code ?? '');
      info.total = num('total', 0);
      info.bosses = num('defeated', 0);
      info.tier = 1;
      info.waves = 0;
    }
    return info;
  }

  /** COOP hôte : niveau terminé (portail ou boss du Prélude) — écran de fin coop, aucun enregistrement. */
  private coopHostComplete(level: number): void {
    if (this.coop.ended) return;
    this.coop.ended = true;
    this.coop.paused = true;
    this.coop.reviveT = 0;
    this.coop.level = level;
    this.objective = 'NIVEAU TERMINÉ';
    this.style.add(STYLE_GAIN.levelComplete);
    this.audio.stopMusic();
    this.audio.play('goldFanfare', { volume: 0.9 });
    this.player.invulnerable = 999;
    this.cancelCinematic();
    this.coop.hostDowned = false;
    this.coopQueueEvent({ e: 'complete', t: Math.round(this.elapsed * 10) / 10, k: this.kills });
    this.coopSendSnapshot(true);
    this.coopShowOverlay('complete', { time: this.elapsed, kills: this.kills });
  }

  /** COOP invité : démarre le niveau choisi par l'hôte (le monde sera affiché depuis ses snapshots). */
  private coopGuestStart(mode: CoopRunMode, level: number, hostName: string, myName: string): void {
    if (this.coop.role !== 'guest' || !this.coopPeer) return;
    const info = LEVELS[mode === 'campaign' ? level : 0] ?? LEVELS[0]!;
    this.cancelCinematic();
    this.clearChronoMode();
    this.clearMirror();
    this.hideCoopEntry();
    this.coop.active = true;
    this.coop.mode = mode;
    this.coop.ended = false;
    this.coop.paused = false;
    this.coop.level = level;
    this.coop.fail = null;
    this.coop.modeInfo = null;
    this.coopModeInfoKey = '';
    this.surv.active = false;
    this.surv.between = -1;
    this.surv.ending = false;
    this.rush.active = false;
    this.rush.daily = false;
    this.rush.between = -1;
    this.rush.ending = false;
    this.coop.guestMax = 100;
    this.coop.guestHp = 100;
    this.coop.hostHp = 100;
    this.coop.hostMax = 100;
    this.coop.guestDowned = false;
    this.coop.hostDowned = false;
    this.coop.reviveT = 0;
    this.coop.mateName = hostName || 'HÔTE';
    this.training = false;
    this.weapons.freeMode = false;
    this.hud.setTraining(false);
    this.rush.active = false;
    this.rush.daily = false;
    this.rush.between = -1;
    this.rush.ending = false;
    this.surv.active = false;
    this.surv.between = -1;
    this.surv.ending = false;
    this.secretFight = false;
    this.rift.active = false;
    this.rift.ending = false;
    this.rift.between = -1;
    this.rift.endTimer = -1;
    this.rift.plan = null;
    this.arenaRun.active = false;
    this.arenaRun.ending = false;
    this.arenaRun.between = -1;
    this.arenaRun.endTimer = -1;
    this.arenaRun.plan = null;
    this.trial = null;
    this.runMutators = [];
    this.mutMult = 1;
    this.forcedFamily = 0;
    this.trialPick = null;
    this.coop.forcedLock = false;
    this.levelCompleteTimer = -1;
    this.pendingComplete = null;
    this.endTimer = -1;
    this.frenzyTimer = 0;
    this.coopEvents.length = 0;
    this.elapsed = 0;
    this.travelTime = 0;
    this.statsTimer = 0;
    this.deaths = 0;
    this.kills = 0;
    this.totalEnemies = 0;
    this.secrets = 0;
    this.points = 0;
    this.bossDefeated = false;
    this.bossStarted = false;
    this.style.reset();
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1);
    this.enemies.setMutators(null);
    this.weapons.lockFamily(null);
    this.audio.init();
    this.audio.setVolumes(this.settings.volume, this.settings.musicVolume);
    this.audio.setPaused(false);
    this.audio.startMusic();
    this.audio.setIntensity(0);
    this.hud.setPaused(false);
    this.hud.hideEnd();
    this.hud.hideDeath();
    this.hud.hideTutorial();
    this.museumLayer.classList.add('hidden');
    this.chronoLayer.classList.add('hidden');
    this.chronoOpen = false;
    this.readyLayer.style.display = 'none';
    this.state = 'playing';
    this.currentLevel = level;
    this.readyChapter = info.chapter;
    this.hud.setLevelLabel(`${info.code} — ${info.name} — ${info.subtitle}`);
    this.level.setActiveLevel(info.index);
    this.enemies.clear();
    const startPos =
      mode === 'campaign'
        ? info.start.clone()
        : (() => {
            const arenaInfo = bossArenaForLevel(0);
            return new THREE.Vector3(arenaInfo.center.x, arenaInfo.groundY, arenaInfo.center.z + 5.5);
          })();
    const startYaw = mode === 'campaign' ? info.yaw : 0;
    this.player.reset(startPos, startYaw);
    this.player.remote = true;
    this.player.maxHealth = 100;
    this.player.health = 100;
    this.checkpointPos.copy(startPos);
    this.checkpointYaw = startYaw;
    this.checkpointIndex = 0;
    this.objective =
      mode === 'campaign'
        ? `COOP — ${info.objective}`
        : mode === 'survival'
          ? 'SURVIE — SURVIS AUX VAGUES.'
          : mode === 'rush'
            ? 'BOSS RUSH — SURVIS ET ENCHAÎNE LES BOSS.'
            : mode === 'rift'
              ? 'FAILLE — ÉLIMINE LES SECTEURS PUIS LE BOSS DE LA GRAINE.'
              : mode === 'daily'
                ? 'DÉFI DU JOUR — SURVIS ET ENCHAÎNE LES 5 BOSS.'
                : 'ARÈNE PERSONNALISÉE — TUE LES BOSS DANS L’ORDRE.';
    this.weapons.reset();
    // Coop : le LANCE-CUIVRE est offert d'office, comme dans les modes d'arène.
    this.weapons.copperUnlocked = true;
    this.level.setCopperOwned(true);
    this.enemies.setCoopGuestMode((enemy, amount, infoHit) => {
      if (!this.coop.active || this.coop.role !== 'guest' || this.coop.paused || this.coop.ended || this.coop.guestDowned) return;
      this.coopPeer?.send(
        JSON.stringify({
          t: 'hit',
          id: enemy.id,
          d: Math.round(amount * 10) / 10,
          h: infoHit.headshot ? 1 : 0,
          src: infoHit.source,
          dx: Math.round(infoHit.dir.x * 100) / 100,
          dz: Math.round(infoHit.dir.z * 100) / 100,
        }),
      );
    });
    this.coopClearAvatar();
    this.coopMatePos.copy(startPos);
    this.coopMate = new CoopAvatar(0x5ef0c8);
    this.coopMate.reset(this.coopMatePos, startYaw, this.coop.mateName);
    this.scene.add(this.coopMate.group);
    this.coopSnapTimer = 0;
    this.coopInputTimer = 0;
    this.coopHudTimer = 0;
    this.coopGuestLastState = { solved: false, bossDead: false, completed: false, arenaClosed: false, bossGateClosed: false, roomDoorClosed: false };
    this.coopGuestBossSeen = false;
    this.coopLastSnapAt = performance.now();
    this.deathTimer = 0;
    this.deathRoll = 0;
    void myName;
    this.coopHideOverlay();
    this.coopShowHudDom();
    if (mode === 'campaign') {
      this.hud.toast(`COOP — ${info.code} — ${info.name} · AVEC ${this.coop.mateName} · HORS CLASSEMENT`, 3);
      this.hud.dialogue(`COOP — ${info.code} — ${info.name}`, `À DEUX AVEC ${this.coop.mateName} · ENNEMIS ET BOSS ×1,5 PV · AUCUN ENREGISTREMENT · CLIQUEZ SUR L’ÉCRAN POUR VISER`, 2.4);
    } else {
      const title =
        mode === 'survival'
          ? 'COOP — SURVIE À VAGUES'
          : mode === 'rush'
            ? 'COOP — BOSS RUSH'
            : mode === 'rift'
              ? `COOP — FAILLE #${this.rift.code}`
              : mode === 'daily'
                ? 'COOP — DÉFI DU JOUR'
                : `COOP — ARÈNE #${this.arenaRun.code}`;
      this.hud.setLevelLabel(`${title} — ARÈNE DU PRÉLUDE`);
      this.hud.toast(`${title} · AVEC ${this.coop.mateName} · HORS CLASSEMENT`, 3);
      this.hud.dialogue(title, `À DEUX AVEC ${this.coop.mateName} · ENNEMIS ET BOSS ×1,5 PV · AUCUN ENREGISTREMENT · CLIQUEZ SUR L’ÉCRAN POUR VISER`, 2.4);
    }
  }

  /** COOP invité : boucle locale (déplacement + tirs), affichage des snapshots de l'hôte. */
  private coopGuestTick(dt: number): void {
    // Silence radio prolongé de l'hôte : session perdue (au-delà de 30 s).
    if (this.coopPeer && this.coopPeer.isOpen && performance.now() - this.coopLastSnapAt > 10000) {
      this.coopOtherLeft('lost');
    }
    if (this.coop.paused || this.coop.ended) {
      this.fx.update(dt * 0.2);
      this.enemies.updateRemote(dt * 0.2);
      this.hud.update(this.buildHudState(), dt);
      this.updateCamera(dt);
      this.updatePost(dt);
      this.coopUpdateHudDom(dt);
      return;
    }
    const downed = this.coop.guestDowned;
    if (!downed) {
      this.applyZoneFieldSpeed();
      this.player.update(dt, this.elapsed);
      this.weapons.update(dt);
      this.weapons.hitstop = 0;
    } else {
      // Au sol : plus de contrôle ni de tirs, la caméra tombe.
      this.player.dead = true;
      this.deathTimer += dt;
      this.deathRoll += dt * 8;
      this.applyZoneFieldSpeed();
      this.player.update(dt, this.elapsed);
    }
    this.enemies.updateRemote(dt);
    this.level.update(dt, this.coopFar);
    this.fx.update(dt);
    this.style.update(dt);
    this.audio.setIntensity(downed ? 0 : this.style.intensity());
    this.audio.update();
    if (this.coopMate) this.coopMate.update(dt);
    this.updateCamera(dt);
    this.updateHud(dt);
    this.updatePost(dt);
    // Position envoyée à l'hôte (~14 Hz).
    this.coopInputTimer -= dt;
    if (this.coopInputTimer <= 0 && this.coopPeer?.isOpen) {
      this.coopInputTimer = 1 / 14;
      const p = this.player;
      this.coopPeer.send(
        JSON.stringify({
          t: 'in',
          x: Math.round(p.pos.x * 100) / 100,
          y: Math.round(p.pos.y * 100) / 100,
          z: Math.round(p.pos.z * 100) / 100,
          w: Math.round(p.yaw * 1000) / 1000,
          p: Math.round(p.pitch * 1000) / 1000,
          f: p.shotSeq,
        }),
      );
    }
    this.coopUpdateHudDom(dt);
  }

  /** COOP invité : snapshot de l'hôte (PV, avatar hôte, ennemis, projectiles, état du niveau, événements). */
  private coopGuestSnapshot(msg: Record<string, unknown>): void {
    if (!this.coop.active || this.coop.role !== 'guest') return;
    this.coopLastSnapAt = performance.now();
    if (this.coop.ended) return;
    const c = this.coop;
    if (msg.mi && typeof msg.mi === 'object') {
      const mi = msg.mi as Record<string, unknown>;
      const key = JSON.stringify(mi);
      if (key !== this.coopModeInfoKey) {
        this.coopModeInfoKey = key;
        c.modeInfo = mi;
        // v1.22 : arme imposée de l'arène coop — l'invité verrouille la même famille d'arme que l'hôte.
        const ff = Math.max(0, Math.round(Number(mi.ff) || 0));
        if (ff !== this.forcedFamily || (ff > 0 && this.weapons.lockFamily !== undefined && !this.coop.forcedLock)) {
          this.forcedFamily = ff;
          this.weapons.lockFamily(ff > 0 ? ff : null);
          this.coop.forcedLock = ff > 0;
          if (ff > 0) this.announceForcedWeapon(this.forcedName());
        }
        this.coopGuestApplyModeInfo();
      }
    }
    c.mateName = String(msg.mn ?? c.mateName) || c.mateName;
    c.hostHp = Math.max(0, Math.round(Number(msg.hh) || 0));
    c.hostMax = Math.max(1, Math.round(Number(msg.hm) || 100));
    c.hostDowned = msg.hd === 1;
    c.guestHp = Math.max(0, Math.round(Number(msg.hp) || 0));
    c.reviveT = Number(msg.rv) || 0;
    c.ping = Math.max(0, Math.round(Number(msg.pg) || 0));
    this.kills = Math.max(0, Math.round(Number(msg.kl) || 0));
    this.points = Math.max(0, Number(msg.pt) || 0);
    // Miroir local de l'état de la vague / du boss (HUD et overlays côté invité).
    if (msg.sm === 1) {
      this.surv.active = true;
      this.surv.wave = Math.max(1, Math.round(Number(msg.sw) || 1));
      this.surv.cleared = Math.max(0, Math.round(Number(msg.sc) || 0));
      this.surv.tier = Math.max(1, Math.round(Number(msg.st) || 1));
      this.surv.between = Number(msg.sb) || -1;
      this.surv.ending = false;
      this.rush.active = false;
    } else if (msg.rm === 1) {
      this.rush.active = true;
      this.rush.daily = false;
      this.rush.index = Math.max(0, Math.round(Number(msg.ri) || 0));
      this.rush.bosses = Math.max(0, Math.round(Number(msg.rb) || 0));
      this.rush.tier = Math.max(1, Math.round(Number(msg.rt) || 1));
      this.rush.between = Number(msg.rbet) || -1;
      this.rush.ending = false;
      this.surv.active = false;
    } else if (c.mode !== 'campaign') {
      this.surv.active = false;
      this.rush.active = false;
    }
    const nowDowned = msg.gd === 1;
    const wasDowned = c.guestDowned;
    c.guestDowned = nowDowned;
    if (nowDowned && !wasDowned) {
      this.player.health = 0;
      this.player.dead = true;
      this.deathTimer = 0;
      this.deathRoll = 0;
      this.hud.showDeath('AU SOL — VOTRE COÉQUIPIER DOIT VOUS RELEVER (3 S À CÔTÉ DE VOUS)', 'RÉANIMATION : VOTRE COÉQUIPIER RESTE 3 S À CÔTÉ DE VOUS');
      this.audio.setIntensity(0);
      this.audio.stopMusic();
      this.audio.play('enemyDie', { volume: 0.9, pitch: 0.6 });
      this.input.releaseLock();
    } else if (!nowDowned && wasDowned) {
      this.player.dead = false;
      this.player.deadTime = 0;
      this.player.health = Math.max(1, Math.min(this.player.maxHealth, c.guestHp || Math.round(this.player.maxHealth * 0.6)));
      this.player.revive(0.6);
      this.player.health = Math.max(1, Math.min(this.player.maxHealth, c.guestHp || this.player.health));
      this.deathTimer = 0;
      this.deathRoll = 0;
      this.hud.hideDeath();
      this.audio.startMusic();
      this.hud.toast('RELEVÉ PAR VOTRE COÉQUIPIER', 2.2);
      this.audio.play('pickup', { volume: 0.9, pitch: 1.2 });
    } else if (!nowDowned) {
      this.player.health = Math.max(1, Math.min(this.player.maxHealth, c.guestHp));
    }
    const hx = Number(msg.hx);
    const hy = Number(msg.hy);
    const hz = Number(msg.hz);
    if (Number.isFinite(hx) && Number.isFinite(hy) && Number.isFinite(hz) && this.coopMate) {
      this.coopMate.setPose(hx, hy, hz, Number(msg.hw) || 0, Number(msg.hpitch) || 0);
    }
    if (Array.isArray(msg.en)) this.enemies.netApplyEnemies(msg.en as Record<string, unknown>[]);
    // v1.34 — 4-08 : l'hôte a recouvré la vue (aveuglement fini), la LENTILLE DE FAILLE locale se reforme.
    if (this.enemies.consumeFailleLensRestore()) this.level.resetFailleLens();
    if (Array.isArray(msg.pr)) this.enemies.netApplyProjectiles(msg.pr as number[]);
    // v1.22 : l'invité voit les mines du Mineur posées par l'hôte (purement visuel : dégâts calculés par l'hôte).
    if (Array.isArray(msg.ms)) this.enemies.netApplyMines(msg.ms as number[]);
    // v1.53 : l'invité voit les cloisons de cuivre de LA CLOISON dressées par l'hôte (affichage seul).
    if (Array.isArray(msg.cl)) this.enemies.netApplyCloisons(msg.cl as number[]);
    // v1.32 : l'invité voit aussi voler les orbes en cloche du JETEUR et leur cercle d'impact (affichage seul).
    if (Array.isArray(msg.lb)) this.enemies.netApplyLobs(msg.lb as number[]);
    const boss = this.enemies.getBoss();
    if (boss && boss.state !== 'entrance' && !this.coopGuestBossSeen) {
      this.coopGuestBossSeen = true;
      this.hud.toast(`BOSS — ${boss.name}`, 2.6);
      this.audio.play('bossRoar', { volume: 1.1, pitch: 0.8 });
      if (!c.hostDowned) this.audio.startMusic();
    } else if (!boss) {
      this.coopGuestBossSeen = false;
    }
    const ls = msg.ls as { solved?: boolean; bossDead?: boolean; completed?: boolean; arenaClosed?: boolean; bossGateClosed?: boolean; roomDoorClosed?: boolean } | undefined;
    if (ls) {
      const prev = this.coopGuestLastState;
      if (ls.solved && !prev.solved) {
        this.objective = 'UN BOSS GARDE LE PORTAIL — TUE-LE.';
        this.hud.toast('ÉNIGME RÉSOLUE — UN BOSS S’ÉVEILLE', 3);
        this.audio.play('pickup', { volume: 1 });
      }
      if (ls.bossDead && !prev.bossDead) {
        this.objective = 'PORTAIL OUVERT — SORS.';
        const code = LEVELS[c.level]?.code ?? '';
        this.hud.toast(`PORTAIL OUVERT — SORS DU NIVEAU ${code}`, 3);
        this.hud.dialogue('LE PORTAL S’ALLUME DERRIÈRE LA PORTE.', '', 2.5);
        if (!c.hostDowned) this.audio.startMusic();
      }
      if (ls.arenaClosed && !prev.arenaClosed) this.hud.toast('ARÈNE FERMÉE — TOUS LES HOSTILES', 2.4);
      this.coopGuestLastState = {
        solved: Boolean(ls.solved),
        bossDead: Boolean(ls.bossDead),
        completed: Boolean(ls.completed),
        arenaClosed: Boolean(ls.arenaClosed),
        bossGateClosed: Boolean(ls.bossGateClosed),
        roomDoorClosed: Boolean(ls.roomDoorClosed),
      };
      this.level.applyNetState(this.coopGuestLastState);
    }
    const ev = msg.ev as
      | { e?: string; t?: number; k?: number; who?: string; md?: string; sc?: number; wv?: number; tr?: number; bs?: number; tm?: number; ki?: number; mi?: Record<string, unknown> }[]
      | undefined;
    if (Array.isArray(ev)) {
      for (const e of ev) {
        if (e.e === 'complete') this.coopGuestComplete(Number(e.t) || this.elapsed, Number(e.k) || 0);
        else if (e.e === 'fail' || e.e === 'win') {
          const md = this.coopParseMode(e.md);
          this.coop.mode = md;
          if (e.mi && typeof e.mi === 'object') this.coop.modeInfo = e.mi;
          this.coop.fail = {
            md,
            score: Math.max(0, Math.round(Number(e.sc) || 0)),
            waves: Math.max(0, Math.round(Number(e.wv) || 0)),
            tier: Math.max(1, Math.round(Number(e.tr) || 1)),
            bosses: Math.max(0, Math.round(Number(e.bs) || 0)),
            kills: Math.max(0, Math.round(Number(e.ki) || this.kills)),
            time: Number(e.tm) || this.elapsed,
            cleared: e.e === 'win',
          };
          const gi = this.coopFailInfo();
          this.coop.fail = { ...gi, ...this.coop.fail, cleared: e.e === 'win' };
          if (e.e === 'win') this.coopGuestWin();
          else this.coopGuestFail();
        }
        else if (e.e === 'hostup') this.hud.toast('VOTRE COÉQUIPIER EST RELEVÉ', 2);
        else if (e.e === 'down' && e.who === 'guest') this.hud.toast('VOUS ÊTES AU SOL — VOTRE COÉQUIPIER DOIT VOUS RELEVER', 3);
        else if (e.e === 'down' && e.who === 'host') this.hud.toast('VOTRE COÉQUIPIER EST AU SOL — RESTEZ À CÔTÉ DE LUI 3 S', 3);
      }
    }
  }

  private coopGuestComplete(t: number, k: number): void {
    if (this.coop.ended) return;
    this.coop.ended = true;
    this.coop.paused = true;
    this.coop.reviveT = 0;
    this.objective = 'NIVEAU TERMINÉ';
    this.player.invulnerable = 999;
    this.hud.hideDeath();
    this.audio.stopMusic();
    this.audio.play('goldFanfare', { volume: 0.9 });
    this.coopShowOverlay('complete', { time: t, kills: k });
  }

  private coopGuestFail(): void {
    if (this.coop.ended) return;
    this.coop.ended = true;
    this.coop.paused = true;
    this.coop.reviveT = 0;
    this.hud.hideDeath();
    this.audio.stopMusic();
    this.audio.play('enemyDie', { volume: 1, pitch: 0.5 });
    this.coopShowOverlay('fail');
  }

  private coopGuestWin(): void {
    if (this.coop.ended) return;
    this.coop.ended = true;
    this.coop.paused = true;
    this.coop.reviveT = 0;
    this.objective = 'RUN TERMINÉ';
    this.player.invulnerable = 999;
    this.hud.hideDeath();
    this.audio.stopMusic();
    this.audio.play('goldFanfare', { volume: 0.95 });
    this.coopShowOverlay('win');
  }

  /** COOP invité : le mode annoncé par l'hôte change (secteur, boss, modificateur) — labels et objectif locaux. */
  private coopGuestApplyModeInfo(): void {
    const c = this.coop;
    const mi = c.modeInfo;
    if (!mi) return;
    if (c.mode === 'rift') {
      const code = String(mi.code ?? '');
      const tier = Math.max(1, Math.round(Number(mi.tier) || 1));
      const total = Number(mi.total) || RIFT_SECTORS;
      const sec = Math.min(total, (Math.round(Number(mi.sector) || 0) || 0) + 1);
      this.rift.code = code;
      this.rift.tier = tier;
      if (Number(mi.boss)) {
        this.hud.setLevelLabel(`◆ FAILLE #${code} — ${riftTierLabel(tier)} · BOSS`);
        this.objective = `FAILLE #${code} — BOSS DE LA GRAINE : TUE-LE.`;
      } else {
        this.hud.setLevelLabel(`◆ FAILLE #${code} — ${riftTierLabel(tier)} · SECTEUR ${sec}/${total}`);
        this.objective = `FAILLE #${code} — SECTEUR ${sec}/${total} : ÉLIMINE LA VAGUE.`;
      }
    } else if (c.mode === 'daily') {
      const n = String(mi.n ?? '');
      this.hud.setLevelLabel(`DÉFI DU JOUR N°${n} — COOP`);
      this.objective = `DÉFI DU JOUR N°${n} — ${String(mi.mod ?? '')} · BOSS ${Number(mi.defeated) || 0}/${Number(mi.total) || DAILY_BOSS_COUNT}.`;
    } else if (c.mode === 'arena') {
      const code = String(mi.code ?? '');
      this.arenaRun.code = code;
      const total = Number(mi.total) || 0;
      const idx = Math.round(Number(mi.idx) || 0) + 1;
      this.hud.setLevelLabel(`◆ ARÈNE #${code} — BOSS ${Math.min(idx, total || idx)}/${total || idx}`);
      this.objective = `ARÈNE #${code} — BOSS ${Math.min(idx, total || idx)}/${total || idx} : TUE-LE.`;
    }
  }

  /** Overlay COOP en jeu : fin de niveau, échec, coéquipier/hôte déconnecté. */
  private coopShowOverlay(
    kind: 'complete' | 'fail' | 'win' | 'mate-gone' | 'host-gone' | 'tainted-complete' | 'tainted-fail',
    extra?: { time?: number; kills?: number },
  ): void {
    const ov = this.coopOverlay;
    if (!ov) return;
    this.coopOverlayKind = kind;
    const c = this.coop;
    const esc = (s: string): string => this.coopEsc(s);
    const other = esc(c.mateName || (c.role === 'host' ? 'VOTRE COÉQUIPIER' : 'L’HÔTE'));
    const info = LEVELS[c.level] ?? LEVELS[0]!;
    const f = this.coopFailInfo();
    const twoLine =
      f.md === 'survival'
        ? `SURVIE — ${f.waves} VAGUE${f.waves > 1 ? 'S' : ''} TERMINÉE${f.waves > 1 ? 'S' : ''} · PALIER ${f.tier} · SCORE ${f.score}`
        : f.md === 'rush'
          ? `BOSS RUSH — ${f.bosses} BOSS VAINCU${f.bosses > 1 ? 'S' : ''} · PALIER ${f.tier} · SCORE ${f.score}`
          : f.md === 'rift'
            ? `FAILLE #${f.code ?? ''} — ${f.tierLabel ?? riftTierLabel(f.tier)} · SECTEURS ${f.waves ?? 0}/${f.total ?? RIFT_SECTORS} · SCORE ${f.score}`
            : f.md === 'daily'
              ? `DÉFI DU JOUR N°${f.code ?? ''} — ${f.modName ?? ''} · BOSS ${f.bosses ?? 0}/${f.total ?? DAILY_BOSS_COUNT} · SCORE ${f.score}`
              : f.md === 'arena'
                ? `ARÈNE #${f.code ?? ''} — BOSS ${f.bosses ?? 0}/${f.total ?? 0} · SCORE ${f.score}`
                : '';
    const kickerTwo =
      f.md === 'survival'
        ? 'COOP — SURVIE À VAGUES'
        : f.md === 'rush'
          ? 'COOP — BOSS RUSH'
          : f.md === 'rift'
            ? 'COOP — FAILLE'
            : f.md === 'daily'
              ? 'COOP — DÉFI DU JOUR'
              : f.md === 'arena'
                ? 'COOP — ARÈNE PERSONNALISÉE'
                : 'COOP — CAMPAGNE CLASSIQUE';
    let html = '';
    const hostBtns = (replayLabel: string): string =>
      `<div class="coop-ov-btns">${c.role === 'host' ? `<button class="menu-btn primary" data-coop-ov="replay">${replayLabel}</button><button class="menu-btn" data-coop-ov="lobby">↩ SALON COOP — CHANGER DE MODE</button>` : ''}<button class="menu-btn" data-coop-ov="quit">QUITTER LA COOP</button></div>`;
    if (kind === 'complete') {
      const t = extra?.time ?? this.elapsed;
      const k = extra?.kills ?? this.kills;
      html = `
        <p class="end-kicker">COOP — CAMPAGNE CLASSIQUE · HORS CLASSEMENT</p>
        <h2>NIVEAU TERMINÉ</h2>
        <p class="coop-ov-sub">${esc(info.code)} — ${esc(info.name)}</p>
        <p class="coop-ov-line">TEMPS ${esc(fmtTime(t))} · ${k} ÉLIMINATION${k > 1 ? 'S' : ''} · À DEUX AVEC ${other}</p>
        <p class="coop-ov-note">AUCUN ENREGISTREMENT EN COOP : NI SCORE, NI TEMPS, NI MUSÉE, NI DÉBLOCAGE DE NIVEAU, NI CARNET DE CHASSE, NI ÉCLATS. VOS SAUVEGARDES SOLO RESTENT INTACTES.</p>
        ${hostBtns('▶ REJOUER CE NIVEAU — COOP')}`;
    } else if (kind === 'fail' || kind === 'win') {
      const fm = this.coop.fail ?? f;
      const won = kind === 'win' || Boolean(fm.cleared);
      if (fm.md !== 'campaign') {
        const modeTitle =
          fm.md === 'survival'
            ? 'SURVIE À VAGUES — ARÈNE DU PRÉLUDE'
            : fm.md === 'rush'
              ? 'BOSS RUSH — ARÈNE DU PRÉLUDE'
              : fm.md === 'rift'
                ? `FAILLE #${fm.code ?? ''} — ${fm.tierLabel ?? riftTierLabel(fm.tier)}`
                : fm.md === 'daily'
                  ? `DÉFI DU JOUR N°${fm.code ?? ''} — ${fm.modName ?? ''}`
                  : `ARÈNE PERSONNALISÉE #${fm.code ?? ''} — ${fm.total ?? 0} BOSS`;
        const detail =
          fm.md === 'survival'
            ? `${fm.waves} VAGUE${fm.waves > 1 ? 'S' : ''} TERMINÉE${fm.waves > 1 ? 'S' : ''} · PALIER ${fm.tier}`
            : fm.md === 'rush'
              ? `${fm.bosses} BOSS VAINCU${fm.bosses > 1 ? 'S' : ''} · PALIER ${fm.tier}`
              : fm.md === 'rift'
                ? `SECTEURS ${fm.waves ?? 0}/${fm.total ?? RIFT_SECTORS} · BOSS DE LA GRAINE ${fm.bosses ? 'VAINCU' : 'NON VAINCU'}`
                : `BOSS VAINCUS ${fm.bosses ?? 0}/${fm.total ?? 0}`;
        const replayLabel =
          fm.md === 'survival'
            ? '↻ RELANCER LA SURVIE — COOP'
            : fm.md === 'rush'
              ? '↻ RELANCER LE BOSS RUSH — COOP'
              : fm.md === 'rift'
                ? '↻ RELANCER LA FAILLE — COOP'
                : fm.md === 'daily'
                  ? '↻ RELANCER LE DÉFI DU JOUR — COOP'
                  : '↻ RELANCER L’ARÈNE — COOP';
        html = `
        <p class="end-kicker">${kickerTwo} · HORS CLASSEMENT</p>
        <h2>${won ? 'RUN TERMINÉ' : 'ÉQUIPE À TERRE'}</h2>
        <p class="coop-ov-sub">${esc(modeTitle)}</p>
        <p class="coop-ov-line">${esc(detail)} · SCORE ${fm.score} · ${fm.kills} ÉLIMINATION${fm.kills > 1 ? 'S' : ''} · À DEUX AVEC ${other}</p>
        <p class="coop-ov-note">${won ? 'RUN TERMINÉ À DEUX — AUCUN ENREGISTREMENT EN COOP' : 'LES DEUX JOUEURS SONT AU SOL — LE RUN S’ARRÊTE ICI. AUCUN ENREGISTREMENT EN COOP'} : LE CLASSEMENT, LES RECORDS, LE MUSÉE, LES CHRONOS, LES MÉDAILLES, LES ÉCLATS ET LE MEILLEUR CODE D’ARÈNE DE CE MODE RESTENT CEUX DU SOLO.</p>
        ${hostBtns(replayLabel)}`;
      } else {
        html = `
        <p class="end-kicker">COOP — CAMPAGNE CLASSIQUE · HORS CLASSEMENT</p>
        <h2>ÉQUIPE À TERRE</h2>
        <p class="coop-ov-sub">${esc(info.code)} — ${esc(info.name)}</p>
        <p class="coop-ov-line">LES DEUX JOUEURS SONT AU SOL — NIVEAU ÉCHOUÉ.</p>
        <p class="coop-ov-note">PERSONNE NE S’EST RELEVÉ À TEMPS : RESTEZ 3 S À CÔTÉ D’UN COÉQUIPIER AU SOL POUR LE RELEVER.</p>
        ${hostBtns('↻ RECOMMENCER LE NIVEAU — COOP')}`;
      }
    } else if (kind === 'mate-gone') {
      html = `
        <p class="end-kicker">COOP — CONNEXION PERDUE</p>
        <h2>PARTENAIRE DÉCONNECTÉ</h2>
        ${twoLine ? `<p class="coop-ov-sub">${esc(twoLine)}</p>` : ''}
        <p class="coop-ov-line">${other} A QUITTÉ LA SESSION (ONGLET FERMÉ, RÉSEAU COUPÉ OU DÉCONNEXION). LE RUN COOP S’ARRÊTE ICI.</p>
        <p class="coop-ov-note">SANS RELAIS NI BASCULE D’HÔTE, LA COOP S’ARRÊTE ICI. EN SOLO, CE RUN RESTE HORS CLASSEMENT : AUCUN ENREGISTREMENT.</p>
        <div class="coop-ov-btns"><button class="menu-btn primary" data-coop-ov="solo">CONTINUER EN SOLO (HORS CLASSEMENT)</button><button class="menu-btn" data-coop-ov="quit">QUITTER LA COOP</button></div>`;
    } else if (kind === 'host-gone') {
      html = `
        <p class="end-kicker">${kickerTwo} · HÔTE PARTI · HORS CLASSEMENT</p>
        <h2>HÔTE PARTI</h2>
        ${twoLine ? `<p class="coop-ov-sub">${esc(twoLine)}</p>` : ''}
        <p class="coop-ov-line">${other} A FERMÉ LA SESSION OU SON ONGLET EN COURS DE PARTIE. SCORE COURANT : ${f.score} POINT${f.score > 1 ? 'S' : ''} · ${f.kills} ÉLIMINATION${f.kills > 1 ? 'S' : ''} · TEMPS ${esc(fmtTime(f.time))}</p>
        <p class="coop-ov-note">BASCULE D’HÔTE CHOISIE : AUCUNE (SANS RELAIS TURN NI ÉTAT PARTAGÉ, L’INVITÉ NE PEUT PAS REPRENDRE LA SESSION). LA PARTIE SE TERMINE PROPREMENT SUR « HÔTE PARTI » — RELANCE UNE SESSION DEPUIS LE MENU COOP POUR REJOUER.</p>
        <div class="coop-ov-btns"><button class="menu-btn primary" data-coop-ov="quit">RETOUR AU MENU — RELANCER UNE SESSION</button></div>`;
    } else if (kind === 'tainted-fail') {
      html = `
        <p class="end-kicker">${kickerTwo} CONTINUÉE EN SOLO · HORS CLASSEMENT</p>
        <h2>ÉQUIPE À TERRE</h2>
        <p class="coop-ov-sub">${twoLine}</p>
        <p class="coop-ov-line">${f.kills} ÉLIMINATION${f.kills > 1 ? 'S' : ''} · TEMPS ${esc(fmtTime(f.time))}</p>
        <p class="coop-ov-note">CE RUN A ÉTÉ COMMENCÉ EN COOP : AUCUN ENREGISTREMENT (NI SCORE, NI RECORD, NI CLASSEMENT, NI MÉDAILLE, NI ÉCLAIR).</p>
        <div class="coop-ov-btns"><button class="menu-btn primary" data-coop-ov="quit">RETOUR AU MENU</button></div>`;
      this.coop.paused = true;
    } else {
      html = `
        <p class="end-kicker">COOP CONTINUÉE EN SOLO · HORS CLASSEMENT</p>
        <h2>NIVEAU TERMINÉ</h2>
        <p class="coop-ov-sub">${esc(info.code)} — ${esc(info.name)}</p>
        <p class="coop-ov-line">TEMPS ${esc(fmtTime(this.elapsed))} · ${this.kills} ÉLIMINATION${this.kills > 1 ? 'S' : ''}</p>
        <p class="coop-ov-note">CE NIVEAU A ÉTÉ COMMENCÉ EN COOP : AUCUN ENREGISTREMENT (NI SCORE, NI TEMPS, NI MUSÉE, NI DÉBLOCAGE, NI CARNET, NI ÉCLAIRS).</p>
        <div class="coop-ov-btns"><button class="menu-btn primary" data-coop-ov="quit">RETOUR AU MENU</button></div>`;
      this.coop.paused = true;
    }
    ov.innerHTML = `<div class="menu coop-ov">${html}</div>`;
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'COOP');
    ov.classList.remove('hidden');
    this.input.releaseLock();
    const firstBtn = ov.querySelector<HTMLElement>('button');
    if (firstBtn) firstBtn.focus({ preventScroll: true });
  }

  private coopHideOverlay(): void {
    this.coopOverlayKind = '';
    if (this.coopOverlay) {
      this.coopOverlay.classList.add('hidden');
      this.coopOverlay.innerHTML = '';
    }
  }

  private coopShowHudDom(): void {
    if (!this.coopHudEl) return;
    this.coopHudEl.classList.remove('hidden');
    this.coopHudTimer = 0;
    this.coopUpdateHudDom(0.2, true);
  }

  /** Bandeau COOP en jeu : noms, PV des deux joueurs, à terre, réanimation, ping. */
  private coopUpdateHudDom(dt: number, force = false): void {
    const el = this.coopHudEl;
    if (!el || el.classList.contains('hidden')) return;
    this.coopHudTimer -= dt;
    if (!force && this.coopHudTimer > 0) return;
    this.coopHudTimer = 0.12;
    const c = this.coop;
    const isHost = c.role === 'host';
    if (c.role === 'none') return;
    const esc = (s: string): string => this.coopEsc(s);
    const me = c.name || 'PION';
    const other = c.mateName || (isHost ? 'COÉQUIPIER' : 'HÔTE');
    const hostName = isHost ? me : other;
    const guestName = isHost ? other : me;
    const hostMax = Math.max(1, c.hostMax);
    const guestMax = Math.max(1, c.guestMax);
    const pct = (v: number, m: number): number => Math.max(0, Math.min(100, Math.round((v / m) * 100)));
    let statusLine = '';
    const rv = Math.min(3, Math.max(0, c.reviveT));
    if (c.status === 'lost') statusLine = isHost ? 'PARTENAIRE DÉCONNECTÉ' : 'HÔTE DÉCONNECTÉ';
    else if (c.ended && this.coopOverlayKind === 'fail') statusLine = c.mode === 'campaign' ? 'ÉQUIPE À TERRE — NIVEAU ÉCHOUÉ' : 'ÉQUIPE À TERRE — RUN TERMINÉ';
    else if (c.ended) statusLine = c.mode === 'campaign' ? 'NIVEAU TERMINÉ — HORS CLASSEMENT' : 'RUN TERMINÉ — HORS CLASSEMENT';
    else if (rv > 0.05) statusLine = `RÉANIMATION ${rv.toFixed(1).replace('.', ',')} / 3 S — RESTEZ À CÔTÉ`;
    else if (c.guestDowned) statusLine = isHost ? 'RELEVEZ VOTRE COÉQUIPIER — 3 S À CÔTÉ DE LUI' : 'AU SOL — VOTRE COÉQUIPIER DOIT VOUS RELEVER';
    else if (c.hostDowned) statusLine = isHost ? 'AU SOL — VOTRE COÉQUIPIER DOIT VOUS RELEVER' : 'RELEVEZ L’HÔTE — 3 S À CÔTÉ DE LUI';
    else if (isHost ? performance.now() - this.coopMateRecvAt > 5000 : performance.now() - this.coopLastSnapAt > 4000) {
      statusLine = isHost ? 'COÉQUIPIER INACTIF — EN ATTENTE DE SON SIGNAL…' : 'HÔTE INACTIF — EN ATTENTE DE SON SIGNAL…';
    }
    const modeLine = this.coopModeBanner();
    el.innerHTML = `
      <div class="coop-hud-top">
        <span class="coop-hud-tag">COOP</span>
        <span class="coop-hud-ping">${isHost ? 'HÔTE' : 'INVITÉ'} · PING ${c.ping} ms · HORS CLASSEMENT</span>
      </div>
      ${modeLine ? `<div class="coop-hud-status">${esc(modeLine)}</div>` : ''}
      <div class="coop-hud-row${c.hostDowned ? ' down' : ''}">
        <span class="coop-hud-role host">HÔTE</span><b class="coop-hud-name">${esc(hostName)}</b>
        <span class="coop-hud-bar"><i style="width:${pct(c.hostHp, hostMax)}%"></i></span>
        <span class="coop-hud-hp">${Math.round(c.hostHp)} PV${c.hostDowned ? ' · À TERRE' : ''}</span>
      </div>
      <div class="coop-hud-row${c.guestDowned ? ' down' : ''}">
        <span class="coop-hud-role guest">INVITÉ</span><b class="coop-hud-name">${esc(guestName)}</b>
        <span class="coop-hud-bar"><i style="width:${pct(c.guestHp, guestMax)}%"></i></span>
        <span class="coop-hud-hp">${Math.round(c.guestHp)} PV${c.guestDowned ? ' · À TERRE' : ''}</span>
      </div>
      ${statusLine ? `<div class="coop-hud-status">${statusLine}</div>` : ''}
    `;
  }

  /** Ligne de mode du bandeau COOP : mode + graine/code + progression (hôte et invité). */
  private coopModeBanner(): string {
    const c = this.coop;
    if (!c.active) return '';
    const mi: Record<string, unknown> | null = c.role === 'guest' ? c.modeInfo : this.coopModeInfo();
    if (!mi) return '';
    const md = c.mode;
    if (md === 'rift') {
      return `FAILLE #${String(mi.code ?? '')} · ${riftTierLabel(Math.max(1, Math.round(Number(mi.tier) || 1)))} · SECTEUR ${(Math.round(Number(mi.sector) || 0) || 0) + 1}/${Number(mi.total) || RIFT_SECTORS}${Number(mi.boss) ? ' · BOSS DE LA GRAINE' : ''}`;
    }
    if (md === 'daily') {
      return `DÉFI DU JOUR N°${String(mi.n ?? '')} · ${String(mi.mod ?? '')} · BOSS ${Math.max(0, Math.round(Number(mi.defeated) || 0))}/${Number(mi.total) || DAILY_BOSS_COUNT}`;
    }
    if (md === 'arena') {
      return `ARÈNE #${String(mi.code ?? '')} · BOSS ${Math.max(0, Math.round(Number(mi.defeated) || 0))}/${Number(mi.total) || 0}`;
    }
    if (md === 'survival') return `SURVIE À VAGUES · VAGUE ${Math.max(0, Math.round(Number(mi.wave) || 0))} · PALIER ${Math.max(1, Math.round(Number(mi.tier) || 1))}`;
    if (md === 'rush') return `BOSS RUSH · ${Math.max(0, Math.round(Number(mi.defeated) || 0))} BOSS VAINCUS · PALIER ${Math.max(1, Math.round(Number(mi.tier) || 1))}`;
    return '';
  }

  /** Hôte : le coéquipier est parti — continuer le niveau en solo, hors classement (aucun enregistrement). */
  private coopContinueSolo(): void {
    if (this.coop.role !== 'host' || !this.coop.active) return;
    this.coopHideOverlay();
    this.coopLeave();
    this.enemies.setCoopSoloMode();
    this.enemies.setPartner(null);
    this.coopSoloTainted = true;
    // L'hôte était au sol : on le relève pour la suite en solo, sans texte de mort coop.
    if (this.player.dead) {
      this.player.revive(1);
      this.deathTimer = 0;
      this.deathRoll = 0;
    }
    this.coop.hostDowned = false;
    this.hud.hideDeath();
    this.hud.setPaused(false);
    this.audio.setPaused(false);
    if (this.state === 'playing') {
      this.input.requestLock();
      this.hud.toast('COOP TERMINÉE — CONTINUE EN SOLO (HORS CLASSEMENT, AUCUN ENREGISTREMENT)', 3);
    }
  }

  /** Hôte : relance la même manche en coop (campagne, Survie ou Boss Rush) depuis l'écran de fin. */
  private coopQuickRestart(): void {
    if (this.coop.role !== 'host' || !this.coopPeer?.isOpen) return;
    this.coopHideOverlay();
    this.coop.ended = false;
    this.coop.paused = false;
    this.hud.hideEnd();
    this.hud.hideDeath();
    this.hud.setPaused(false);
    this.audio.setPaused(false);
    this.cancelCinematic();
    this.input.releaseLock();
    this.state = 'ready';
    if (this.coop.mode === 'campaign') this.begin(this.coop.level);
    else if (this.coop.mode === 'survival' || this.coop.mode === 'rush') this.coopHostStartArena(this.coop.mode);
    else if (this.coop.mode === 'rift') this.coopHostStartRift(this.coop.riftCode, this.coop.riftTier);
    else if (this.coop.mode === 'daily') this.coopHostStartDaily();
    else this.coopHostStartArenaMode(this.coop.arenaCode);
  }

  /** Retour au menu COOP sans quitter la session (changer de mode ou de niveau entre deux manches). */
  private coopBackToLobby(notify = true): void {
    if (this.coop.role === 'none') return;
    this.coopHideOverlay();
    this.hud.hideEnd();
    this.hud.hideDeath();
    this.hud.setPaused(false);
    this.audio.setPaused(false);
    this.audio.stopMusic();
    this.cancelCinematic();
    this.input.releaseLock();
    this.coop.active = false;
    this.coop.ended = false;
    this.coop.paused = false;
    this.coop.reviveT = 0;
    this.coop.guestDowned = false;
    this.coop.hostDowned = false;
    this.coop.fail = null;
    this.coopEvents.length = 0;
    this.enemies.setPartner(null);
    this.enemies.clear();
    this.enemies.clearProjectiles();
    this.player.dead = false;
    this.player.remote = false;
    this.surv.active = false;
    this.surv.between = -1;
    this.surv.ending = false;
    this.rush.active = false;
    this.rush.between = -1;
    this.rush.ending = false;
    this.rush.daily = false;
    this.rushMods = NEUTRAL_MOD;
    this.rift.active = false;
    this.rift.ending = false;
    this.rift.between = -1;
    this.rift.endTimer = -1;
    this.rift.plan = null;
    this.arenaRun.active = false;
    this.arenaRun.ending = false;
    this.arenaRun.between = -1;
    this.arenaRun.endTimer = -1;
    this.arenaRun.plan = null;
    this.enemies.setMutators(null);
    this.runMutators = [];
    this.mutMult = 1;
    this.forcedFamily = 0;
    this.weapons.lockFamily(null);
    this.coop.modeInfo = null;
    this.coopModeInfoKey = '';
    this.levelCompleteTimer = -1;
    this.pendingComplete = null;
    this.endTimer = -1;
    this.coopSoloTainted = false;
    this.coopClearAvatar();
    this.coopHudEl?.classList.add('hidden');
    this.state = 'ready';
    if (notify && this.coop.role === 'host') this.coopPeer?.send(JSON.stringify({ t: 'lobby' }));
    if (this.state === 'ready') {
      this.openCoopEntry('home');
    }
  }

  /** COOP hôte : lance le mode choisi dans le panneau COOP (campagne via un niveau, ou arène). */
  private coopHostLaunch(mode: CoopRunMode, level = 0): void {
    if (this.coop.role !== 'host' || this.coop.status !== 'connected' || !this.coopPeer?.isOpen) return;
    if (this.state !== 'ready' && this.state !== 'end') return;
    if (mode === 'campaign') {
      this.begin(level);
      return;
    }
    if (this.coop.role !== 'host' || this.coop.status !== 'connected' || !this.coopPeer?.isOpen) return;
    this.audio.play('click', { volume: 0.8, pitch: 1.1 });
    if (mode === 'rift') this.coopHostStartRift(this.coopReadField('[data-ce-rift-code]', this.coop.riftCode), this.coop.riftTier);
    else if (mode === 'daily') this.coopHostStartDaily();
    else if (mode === 'arena') this.coopHostStartArenaMode(this.coopReadField('[data-ce-arena-code]', this.coop.arenaCode));
    else this.coopHostStartArena(mode);
  }

  /** Prépare l'écran pour une manche COOP hôte (overlay fermé, HUD et musique remis à zéro). */
  private coopPrepareRun(): boolean {
    if (this.coop.role !== 'host' || this.coop.status !== 'connected' || !this.coopPeer?.isOpen) return false;
    this.hideCoopEntry();
    this.coopHideOverlay();
    this.coop.ended = false;
    this.coop.paused = false;
    this.hud.hideEnd();
    this.hud.hideDeath();
    this.hud.setPaused(false);
    this.audio.setPaused(false);
    this.cancelCinematic();
    this.input.releaseLock();
    this.state = 'ready';
    return true;
  }

  /** COOP hôte : démarre une manche en arène du Prélude (Survie à vagues ou Boss Rush) à deux, sans record. */
  private coopHostStartArena(mode: 'survival' | 'rush'): void {
    if (!this.coopPrepareRun()) return;
    if (mode === 'survival') {
      this.startArenaRun('COOP — SURVIE À VAGUES', 'SURVIE — SURVIS AUX VAGUES.');
      this.rush.active = false;
      this.rush.daily = false;
      this.enemies.setNgPlus(false);
      this.enemies.setRushTier(1);
      this.surv.active = true;
      this.surv.wave = 0;
      this.surv.cleared = 0;
      this.surv.tier = 1;
      this.surv.between = -1;
      this.surv.ending = false;
    } else {
      this.startArenaRun('COOP — BOSS RUSH', 'BOSS RUSH — SURVIS ET ENCHAÎNE LES BOSS.');
      this.rush.daily = false;
      this.enemies.setNgPlus(false);
      this.enemies.setRushTier(1);
    }
    // COOP : ni NG+, ni mutateurs, ni épreuve, ni chrono, ni miroir — aucun enregistrement.
    this.enemies.setMutators(null);
    this.runMutators = [];
    this.mutMult = 1;
    this.forcedFamily = 0;
    this.weapons.lockFamily(null);
    this.clearChronoMode();
    this.clearMirror();
    this.coopSoloTainted = false;
    this.coopHostStart(mode, 0);
    if (mode === 'survival') {
      this.hud.dialogue(
        'COOP — SURVIE À VAGUES',
        `À DEUX AVEC ${this.coop.mateName || 'VOTRE COÉQUIPIER'} · VAGUES SANS FIN · ENNEMIS ×1,5 PV · AUCUN ENREGISTREMENT`,
        2.4,
      );
      this.spawnSurvivalWave(1);
    } else {
      this.hud.dialogue(
        'COOP — BOSS RUSH',
        `À DEUX AVEC ${this.coop.mateName || 'VOTRE COÉQUIPIER'} · BOSS ×1,5 PV · AUCUN ENREGISTREMENT`,
        2.4,
      );
      this.spawnRushBoss();
    }
  }

  /** COOP hôte : FAILLE à deux — l'hôte impose la graine (code court ou nouvelle graine) et le palier. */
  private coopHostStartRift(rawCode: string, tier: number): void {
    if (!this.coopPrepareRun()) return;
    const code = rawCode.trim().toUpperCase();
    let seed: number;
    if (code) {
      const parsed = parseRiftCode(code);
      if (!parsed) {
        this.state = 'ready';
        this.renderReady();
        this.hud.toast('CODE DE FAILLE INVALIDE — 6 CARACTÈRES, EXEMPLE : K7M2QX', 2.8);
        return;
      }
      seed = parsed.seed;
    } else {
      seed = randomRiftSeed();
    }
    const tierDef = riftTier(tier);
    const plan = generateRift(seed, tierDef.tier);
    this.riftTier = tierDef.tier;
    this.startArenaRun(
      `◆ FAILLE #${plan.code} — ${tierDef.label} · SECTEUR 1/${RIFT_SECTORS}`,
      `FAILLE #${plan.code} — ${tierDef.label} · SECTEUR 1/${RIFT_SECTORS} : ÉLIMINE LA VAGUE.`,
    );
    this.rush.active = false;
    this.rush.daily = false;
    this.rift = {
      active: true,
      ending: false,
      shown: false,
      code: plan.code,
      seed: plan.seed,
      tier: tierDef.tier,
      sector: 0,
      phase: 'sectors',
      between: -1,
      endTimer: -1,
      bossLevel: plan.bossLevel,
      bossName: plan.bossName,
      sectorsCleared: 0,
      boss: false,
      plan,
    };
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1);
    // COOP : ni NG+, ni mutateurs, ni épreuve, ni chrono, ni miroir — aucun enregistrement.
    this.enemies.setMutators(null);
    this.runMutators = [];
    this.mutMult = 1;
    this.forcedFamily = 0;
    this.weapons.lockFamily(null);
    this.clearChronoMode();
    this.clearMirror();
    this.coopSoloTainted = false;
    this.coop.riftCode = code;
    this.coop.riftTier = tierDef.tier;
    this.coopHostStart('rift', 0);
    this.hud.dialogue(
      `COOP — FAILLE #${plan.code} — ${tierDef.label}`,
      `GRAINE ${plan.seed} IMPOSÉE PAR L’HÔTE · ${RIFT_SECTORS} SECTEURS + BOSS DE LA GRAINE · À DEUX AVEC ${this.coop.mateName || 'VOTRE COÉQUIPIER'} · ENNEMIS ×1,5 PV · AUCUN ENREGISTREMENT`,
      2.8,
    );
    this.spawnRiftSector();
  }

  /** COOP hôte : DÉFI DU JOUR à deux — mêmes 5 boss et même modificateur du jour imposés par l'hôte. */
  private coopHostStartDaily(): void {
    if (!this.coopPrepareRun()) return;
    this.refreshDaily();
    const plan = this.dailyPlan;
    this.startArenaRun(
      `DÉFI DU JOUR N°${plan.number} — ARÈNE DU PRÉLUDE`,
      `DÉFI DU JOUR — SURVIS ET ENCHAÎNE LES ${DAILY_BOSS_COUNT} BOSS.`,
    );
    // Le modificateur du jour s'applique après resetRunCommon (qui remet les valeurs neutres).
    this.rushMods = plan.mod;
    this.rush.daily = true;
    this.rush.startBest = 0;
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1, plan.mod.speed !== 1 ? { speed: plan.mod.speed } : undefined);
    this.enemies.setMutators(null);
    this.runMutators = [];
    this.mutMult = 1;
    this.forcedFamily = 0;
    this.weapons.lockFamily(null);
    this.clearChronoMode();
    this.clearMirror();
    this.coopSoloTainted = false;
    this.coopHostStart('daily', 0);
    this.hud.dialogue(
      `COOP — DÉFI DU JOUR N°${plan.number}`,
      `${plan.mod.name} IMPOSÉ PAR L’HÔTE · ${DAILY_BOSS_COUNT} BOSS · À DEUX AVEC ${this.coop.mateName || 'VOTRE COÉQUIPIER'} · ENNEMIS ET BOSS ×1,5 PV · AUCUN ENREGISTREMENT`,
      2.8,
    );
    this.spawnRushBoss();
  }

  /** COOP hôte : ARÈNE PERSONNALISÉE à deux — même code d'arène, mêmes boss et mêmes modificateurs. */
  private coopHostStartArenaMode(rawCode: string): void {
    if (!this.coopPrepareRun()) return;
    const code = rawCode.trim().toUpperCase();
    let draft: ArenaDraft;
    if (code) {
      const parsed = parseArenaCode(code);
      if (!parsed) {
        this.state = 'ready';
        this.renderReady();
        this.hud.toast(`CODE D’ARÈNE INVALIDE — 14 CARACTÈRES ATTENDUS · EXEMPLE : ${ARENA_EXAMPLE_CODE}`, 3);
        return;
      }
      draft = { seed: parsed.seed, slots: parsed.slots, mutators: parsed.mutators };
    } else {
      const src = this.arenaSave.draft;
      const slots = sanitizeArenaSlots(src.slots);
      if (slots.length === 0) {
        this.state = 'ready';
        this.renderReady();
        this.hud.toast('ARÈNE VIDE — ENTRE UN CODE D’ARÈNE OU PRÉPARE UNE ARÈNE DANS LE GÉNÉRATEUR', 3);
        return;
      }
      draft = {
        seed: Math.abs(Math.floor(src.seed)) % 2 ** 30,
        slots,
        mutators: sanitizeArenaMutators(src.mutators),
      };
    }
    const plan = resolveArena(draft.seed, draft.slots, draft.mutators);
    const mutTxt =
      plan.mutators.length > 0
        ? `MUTATEURS ×${mulTxt(mutatorMultiplier(plan.mutators, true))} (${mutatorShortList(plan.mutators)})`
        : 'SANS MUTATEURS';
    this.startArenaRun(`◆ ARÈNE #${plan.code} — BOSS 1/${plan.total}`, `ARÈNE #${plan.code} — BOSS 1/${plan.total} : TUE-LE.`);
    this.rush.active = false;
    this.rush.daily = false;
    this.arenaRun = {
      active: true,
      ending: false,
      shown: false,
      code: plan.code,
      seed: plan.seed,
      plan,
      index: 0,
      defeated: 0,
      between: -1,
      endTimer: -1,
    };
    this.enemies.setNgPlus(false);
    this.enemies.setRushTier(1);
    // Mutateurs de l'arène appliqués à la simulation hôte (mêmes règles pour les deux joueurs), sans aucun record.
    this.applyRunModifiers('arena', { ids: plan.mutators, forcedRng: arenaRng(plan.seed) });
    this.clearChronoMode();
    this.clearMirror();
    this.coopSoloTainted = false;
    this.coop.arenaCode = code;
    this.coopHostStart('arena', 0);
    this.hud.dialogue(
      `COOP — ARÈNE PERSONNALISÉE #${plan.code}`,
      `${plan.total} BOSS DANS L’ORDRE · ${mutTxt} · À DEUX AVEC ${this.coop.mateName || 'VOTRE COÉQUIPIER'} · ENNEMIS ET BOSS ×1,5 PV · AUCUN ENREGISTREMENT`,
      2.8,
    );
    this.spawnArenaBoss();
  }

  private updateCamera(dt: number): void {
    if (this.cinematic) {
      this.applyCinematicCamera();
      return;
    }
    const head = this.player.eyePosition(this.eyeVec);
    const shake = this.player.shakeOffset(this.shakeVec);
    const dead = this.player.dead;
    const drop = dead ? clamp(this.deathTimer * 3.5, 0, 1) : 0;
    const eyeY = dead ? this.player.pos.y + 0.35 : head.y;
    this.camera.position.set(
      head.x + shake.x * 0.35,
      eyeY + shake.y * 0.35 + this.player.recoilPitch * 0.1,
      head.z,
    );
    if (dt > 0) {
      this.camera.position.x = damp(this.camera.position.x, head.x + shake.x * 0.35, 30, dt);
      this.camera.position.y = damp(this.camera.position.y, eyeY + shake.y * 0.35, 30, dt);
    }
    // v1.42 : travelling d'entrée de chapitre — la caméra démarre 2,6 m en arrière et 0,55 m plus haut,
    // puis avance en douceur jusqu'à la vue à la première personne. Ne touche ni aux commandes ni au joueur.
    if (this.chapterIntro > 0 && !dead) {
      const k = clamp(this.chapterIntro / this.chapterIntroDur, 0, 1);
      const e = k * k * (3 - 2 * k);
      const fwdX = -Math.sin(this.player.yaw);
      const fwdZ = -Math.cos(this.player.yaw);
      this.camera.position.x -= fwdX * e * 2.6;
      this.camera.position.z -= fwdZ * e * 2.6;
      this.camera.position.y += e * 0.55;
    }
    const rotZ = this.player.getTilt() + (dead ? this.deathRoll : 0);
    this.camera.rotation.set(
      this.player.pitch + this.player.recoilPitch * 0.55 + shake.y * 0.06,
      this.player.yaw + this.player.recoilYaw * 0.4 + shake.x * 0.04,
      rotZ,
    );
    const targetFov =
      this.settings.fov + clamp(this.player.speed * 0.22, 0, 4) + (this.player.dashing ? 6 : 0) - (dead ? 12 : 0);
    this.fovCurrent = damp(this.fovCurrent, targetFov, 8, dt || 0.0160);
    if (Math.abs(this.camera.fov - this.fovCurrent) > 0.01) {
      this.camera.fov = this.fovCurrent;
      this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld();
    void drop;
  }

  private updatePost(dt: number): void {
    // Chapitre courant (0..5) : ambiance, dôme et étalonnage suivent le niveau joué.
    this.applyAmbience(ambienceIndexForLevel(Math.floor(Math.max(0, this.currentLevel))));
    const now = performance.now() / 1000;
    this.skyDome.update(now);
    this.skyDome.mesh.position.copy(this.camera.position);
    if (this.air.points.visible) this.air.update(dt, this.camera.position);
    this.mist.update(dt, this.camera.position);
    // La lumière directionnelle suit le joueur pour garder une carte d'ombre nette. v1.35 : la carte
    // d'ombre (2048², PCF doux) est cuite une seule fois puis réutilisée tant que le joueur reste à
    // moins de 4,5 m du point de bake (le frustum d'ombre fait ±17 m autour de la lumière) ; elle est
    // recuite au changement de niveau ou de qualité. Direction et frustum inchangés : même ombre.
    const dp = this.ambience.dirPos;
    const cpx = this.camera.position.x;
    const cpy = this.camera.position.y;
    const cpz = this.camera.position.z;
    const rp = this.ambience.rimPos;
    this.rim.position.set(cpx + rp[0] * 26, cpy + rp[1] * 26, cpz + rp[2] * 26);
    this.rim.target.position.copy(this.camera.position);
    this.rim.target.updateMatrixWorld();
    // v1.86 — passe visuelle : ombres plus nettes dans les ambiances 8 à 11 (carte 3072² au lieu de 2048² ; qualité haute
    // seulement, les ombres n'étant actives qu'en qualité haute). Aucun autre réglage changé.
    this.setShadowSharp(this.level !== null && ambienceIndexForLevel(Math.floor(Math.max(0, this.currentLevel))) >= 8);
    let rebake = this.shadowDirty;
    if (!rebake) {
      const dx = cpx - this.shadowBakeX;
      const dz = cpz - this.shadowBakeZ;
      if (!(dx * dx + dz * dz < 20.25)) rebake = true;
    }
    if (rebake || !this.dirLight.castShadow) {
      this.dirLight.position.set(cpx + dp[0] * 26, cpy + dp[1] * 26, cpz + dp[2] * 26);
      this.dirLight.target.position.copy(this.camera.position);
      this.dirLight.target.updateMatrixWorld();
      if (rebake) {
        this.shadowBakeX = cpx;
        this.shadowBakeZ = cpz;
        this.shadowDirty = false;
        if (this.dirLight.castShadow) this.renderer.shadowMap.needsUpdate = true;
      }
    }
    const damage = this.player.getDamageFlash();
    this.post.setDamage(damage);
    const low = this.player.getLowHealthRatio();
    const blood = this.level.inBlood(this.player.pos) ? 1 : 0;
    this.post.setLowHealth(Math.max(low, blood * 0.22));
    this.post.setHeat(blood * 0.9 + (low > 0 ? 0.25 : 0));
    this.post.setFlash(this.hud.getFlash());
    this.post.setAberration(0.0009 + damage * 0.002);
    // v1.42 : décompte de la mise en scène d'entrée de chapitre ; le premier coup de feu la coupe à 0,3 s.
    if (this.chapterIntro > 0) {
      const step = dt > 0 ? dt : 0.016;
      const fired = this.input.firePressed || this.input.fireDown || this.input.altPressed;
      this.chapterIntro = Math.max(0, this.chapterIntro - step);
      if (fired && this.chapterIntro > 0.3) {
        this.chapterIntro = 0.3;
        this.hud.hideChapterIntro();
      }
    }
    // v1.40 : fondu d'entrée de niveau (0,6 s environ), coupé pendant les écrans de fin.
    // v1.42 : pendant la mise en scène de chapitre, la lumière monte plus lentement (fondu ~1,7 s).
    if (this.levelFade > 0) this.levelFade = Math.max(0, this.levelFade - (dt > 0 ? dt : 0.016) * (this.chapterIntro > 0 ? 0.6 : 1.7));
    this.post.setFade(this.levelFade * this.levelFade);
    void dt;
  }

  private updateHud(dt: number): void {
    this.hud.update(this.buildHudState(), dt);
    const fpsText = `FPS ${this.fps}  ${this.fpsMs.toFixed(1)} MS  DRAW ${this.renderer.info.render.calls}`;
    this.hud.setFps(fpsText, this.settings.showFps);
    if (this.hud.isPaused() && this.state !== 'paused') this.hud.setPaused(false);
  }

  // Bandeau du HUD pendant une épreuve : état de la contrainte en cours.
  private trialHudLine(): string | undefined {
    if (!this.trial || this.training) return undefined;
    if (this.trial === 'untouched') {
      const hits = this.trialHits;
      return `◆ ÉPREUVE — SANS ÊTRE TOUCHÉ · ${hits === 0 ? 'INTACT' : `${hits} COUP${hits > 1 ? 'S' : ''} ENCAISSÉ${hits > 1 ? 'S' : ''}`} · SCORE ×1`;
    }
    if (this.trial === 'speed') {
      const target = trialTargetTime(this.currentLevel);
      return `◆ ÉPREUVE — CONTRE LA MONTRE · CIBLE ${fmtTime(target)} · ${this.elapsed <= target ? 'DANS LES TEMPS' : 'HORS DÉLAI'}`;
    }
    return '◆ ÉPREUVE — CORPS À CORPS · BRAS UNIQUEMENT · SCORE ×1';
  }

  private buildHudState(): HudState {
    const boss = this.enemies.getBoss();
    // Mini-boss de salle (SENTINELLE, v1.22) : même barre de vie nommée que le boss quand aucun boss n'est actif.
    // v1.34 — un boss de salle vivant passe avant la Sentinelle dans la barre de vie nommée (L’ŒIL DE LA FAILLE).
    const miniBoss =
      boss ??
      this.enemies.list.find((e) => e.alive && e.type === 'salle') ??
      this.enemies.list.find((e) => e.alive && (e.mini || e.type === 'sentinelle')) ??
      null;
    // Le défi du jour se joue toujours hors Nouveau Jeu + : pas de bandeau NG+ pendant le défi.
    const ngShown =
      this.ngActive() && !this.training && !this.trial && !this.secretFight && !this.rift.active && !(this.rush.active && this.rush.daily);
    // Épreuve en cours : bandeau dédié (coups encaissés, temps cible ou arme imposée).
    const trialLine = this.trialHudLine();
    const mutShown = this.mutMult > 1 && this.runMutators.length > 0 && !this.training;
    return {
      health: this.player.health,
      maxHealth: this.player.maxHealth,
      dashes: this.player.dashes,
      dashCharge: this.player.dashRecharge / 2,
      rankName: this.style.rankName,
      rankIndex: this.style.rankIndex,
      stylePoints: this.style.points,
      styleRatio: this.style.ratio,
      time: this.elapsed,
      kills: this.kills,
      secrets: this.secrets,
      secretsTotal: this.rush.active || this.surv.active || this.secretFight || this.rift.active || this.training ? 0 : this.secretsTotalFor(this.currentLevel),
      frenzy: this.frenzyTimer,
      frenzyMax: FRENZY_DURATION,
      ngPlus: ngShown,
      ngLabel: ngShown ? `◆ NOUVEAU JEU + · SCORE ×${mulTxt(NG_PLUS.score)}` : undefined,
      rush: this.training
        ? '◆ SALLE D’ENTRAÎNEMENT — CIBLE MOBILE · ARME LIBRE · AUCUN SCORE'
        : trialLine
        ? trialLine
        : this.surv.active
        ? this.surv.between > 0
          ? `◆ SURVIE — VAGUE ${this.surv.wave} TERMINÉE · VAGUE ${this.surv.wave + 1} DANS ${Math.max(0, this.surv.between).toFixed(1).replace('.', ',')} S · SCORE ${Math.round(this.points)}${this.mutMult > 1 ? ` · MUT ×${mulTxt(this.mutMult)}` : ''}`
          : `◆ SURVIE — VAGUE ${this.surv.wave} · PALIER ${this.surv.tier} · ${this.enemies.getAliveCount()} HOSTILES · SCORE ${Math.round(this.points)}${this.mutMult > 1 ? ` · MUT ×${mulTxt(this.mutMult)}` : ''}`
        : this.rift.active
        ? this.rift.phase === 'boss' || this.rift.phase === 'ending'
          ? `◆ FAILLE #${this.rift.code} — ${riftTierLabel(this.rift.tier)} · BOSS : ${this.rift.bossName} · SCORE ${Math.round(this.points)} · SANS MUTATEURS`
          : `◆ FAILLE #${this.rift.code} — ${riftTierLabel(this.rift.tier)} · SECTEUR ${Math.min(RIFT_SECTORS, this.rift.sector + 1)}/${RIFT_SECTORS} · SCORE ${Math.round(this.points)} · SANS MUTATEURS`
        : this.secretFight
        ? `◆ BOSS SECRET — ${this.bossDef.name} · MUTATEURS SANS EFFET`
        : this.arenaRun.active
        ? `◆ ARÈNE #${this.arenaRun.code} — BOSS ${Math.min(this.arenaRun.plan?.total ?? 1, this.arenaRun.index + 1)}/${this.arenaRun.plan?.total ?? 1}${this.bossDef.name ? ` · ${this.bossDef.name}` : ''} · SCORE ${Math.round(this.points)}${this.mutMult > 1 ? ` · MUT ×${mulTxt(this.mutMult)}` : ''}`
        : this.rush.active
        ? this.rush.daily
          ? `◆ DÉFI DU JOUR — BOSS ${this.rush.index + 1}/${DAILY_BOSS_COUNT} · PALIER ${this.rush.tier} · SCORE ${Math.round(this.points)}`
          : `◆ BOSS RUSH — BOSS ${this.rush.index + 1} · PALIER ${this.rush.tier} · SCORE ${Math.round(this.points)}${this.mutMult > 1 ? ` · MUT ×${mulTxt(this.mutMult)}` : ''}`
        : undefined,
      mutLabel: mutShown
        ? `◆ MUTATEURS (${this.runMutators.length}) · SCORE ×${mulTxt(this.mutMult)}${this.forcedName() ? ` · ${this.forcedName()}` : ''}`
        : undefined,
      mirror: this.mirrorGhostData
        ? { delta: this.mirrorDelta, hidden: this.mirrorHidden, offPath: this.mirrorOffPath, duel: this.mirrorDuel, category: this.mirrorCategory }
        : undefined,
      doorGap: this.mirrorDoorGap && this.mirrorDoorTimer > 0 ? { label: this.mirrorDoorGap.label, delta: this.mirrorDoorGap.delta, duel: this.mirrorDuel } : undefined,
      deaths: this.deaths,
      weapon: this.weapons.hudInfo(),
      armName: this.weapons.armName(),
      armIndex: this.weapons.arm,
      objective: this.objective,
      bossActive: miniBoss !== null && miniBoss.state !== 'entrance',
      bossHp: miniBoss ? miniBoss.hp : 0,
      bossMax: miniBoss ? miniBoss.maxHp : 1,
      bossPhase: miniBoss ? (miniBoss.enraged ? 3 : miniBoss.phase) : 1,
      bossName: miniBoss ? miniBoss.name : '',
    };
  }

  private render(): void {
    if (this.state !== 'playing') {
      this.post.setDamage(this.player.getDamageFlash());
      this.post.setFlash(this.hud.getFlash());
      this.post.setLowHealth(this.player.getLowHealthRatio());
      if (!this.level) this.post.setHeat(0);
    }
    // v1.27 — NOCTURNE : la lumière s'éteint autour d'elle (jusqu'à −78 % à moins de 3 m, nulle à 8 m).
    // Les intensités de base sont relues dans l'ambiance du chapitre et la qualité courante.
    const dark = this.level && this.state === 'playing' ? this.enemies.darknessAt(this.player.pos) : 0;
    const lk = 1 - 0.78 * dark;
    const amb = this.ambience;
    this.ambient.intensity = amb.ambientInt * lk;
    this.hemi.intensity = amb.hemiInt * lk;
    this.dirLight.intensity = amb.dirInt * (this.settings.quality === 'high' ? 1.55 : 1) * lk;
    this.lamp.intensity = amb.lampInt * lk;
    // v1.45 : halo additif réduit quand la caméra est près d'une source lumineuse (ennemi, projectile).
    this.post.setHaloNear(this.level && this.state === 'playing' ? this.enemies.nearGlowFactor(this.camera.position) : 0);
    // v1.85 — passe de lisibilité : dans les salles sombres (ambiances 8 à 11), les silhouettes des ennemis ordinaires
    // sont éclaircies (corps et lueur ×1,22) ; partout ailleurs le facteur reste 1 (aucun changement).
    // v1.89 — passe visuelle : ce facteur passe à ×1,28 dans les ambiances 8 à 11 (silhouettes un peu plus détachées du fond),
    // toujours 1 ailleurs ; aucun chiffre de gameplay, aucun appel de dessin en plus.
    this.enemies.setReadability(
      this.level && this.state === 'playing' && ambienceIndexForLevel(Math.floor(Math.max(0, this.currentLevel))) >= 8 ? 1.28 : 1,
    );
    this.post.render(this.scene, this.camera, performance.now() / 1000);
  }

  /** v1.86 — passe visuelle : règle la finesse de la carte d'ombre (3072² dans les ambiances 8 à 11, 2048² ailleurs) ;
   *  la carte est libérée puis recuite une fois au prochain rendu. N'agit que si les ombres sont actives (qualité haute). */
  private setShadowSharp(sharp: boolean): void {
    if (this.shadowSharp === sharp) return;
    this.shadowSharp = sharp;
    const size = sharp ? 3072 : 2048;
    const sh = this.dirLight.shadow;
    if (sh.mapSize.x === size) return;
    sh.mapSize.set(size, size);
    sh.map?.dispose();
    sh.map = null;
    this.shadowDirty = true;
  }

  /**
   * v1.27 — Capture fidèle du canvas WebGL : force une image complète (rendu + gl.finish), puis relit le
   * tampon de dessin conservé (preserveDrawingBuffer) et renvoie un PNG en data URL. C'est ce que fait
   * window.__bfCapture() ; les captures d'écran de page montrent aussi la scène 3D grâce à ce tampon.
   */
  captureFrame(): string {
    this.render();
    const gl = this.renderer.getContext();
    gl.finish();
    return this.canvas.toDataURL('image/png');
  }

  /**
   * Profilage v1.26 : exécute `warm` images ignorées puis `frames` images mesurées, chacune terminée par
   * gl.finish() pour que le temps inclue le travail GPU (et le rastériseur logiciel). Renvoie médiane et p95
   * (ms) de : update, chaque sous-système de la boucle, passe scène, bloom, composition, FXAA, rendu, total ;
   * plus les compteurs de la dernière image (appels de dessin, triangles, lampes visibles, ombres, programmes).
   */
  profile(frames = 24, warm = 6): {
    frames: number;
    median: Record<string, number>;
    p95: Record<string, number>;
    calls: number;
    tris: number;
    callsScene: number;
    trisScene: number;
    lights: number;
    shadow: boolean;
    quality: string;
    programs: number;
    gl: string;
  } {
    const gl = this.renderer.getContext();
    const info = this.renderer.info;
    const oldAuto = info.autoReset;
    info.autoReset = false;
    const dt = 1 / 60;
    const samples: Record<string, number[]> = {};
    for (const n of ['update', 'scène', 'bloom', 'composition', 'fxaa', 'rendu', 'total']) samples[n] = [];
    let calls = 0;
    let tris = 0;
    let callsScene = 0;
    let trisScene = 0;
    const run = (measure: boolean): void => {
      info.reset();
      this.perfAcc = {};
      this.perfOn = true;
      const t0 = performance.now();
      this.update(dt);
      const t1 = performance.now();
      this.perfOn = false;
      this.post.profiling = true;
      this.render();
      gl.finish();
      this.post.profiling = false;
      const t2 = performance.now();
      if (!measure) return;
      samples.update!.push(t1 - t0);
      samples['scène']!.push(this.post.prof.scene);
      samples.bloom!.push(this.post.prof.bloom);
      samples.composition!.push(this.post.prof.composite);
      samples.fxaa!.push(this.post.prof.fxaa);
      samples.rendu!.push(this.post.prof.scene + this.post.prof.bloom + this.post.prof.composite + this.post.prof.fxaa);
      samples.total!.push(t2 - t0);
      for (const k of Object.keys(this.perfAcc)) (samples[k] ??= []).push(this.perfAcc[k]!);
      calls = info.render.calls;
      tris = info.render.triangles;
      callsScene = this.post.prof.callsScene;
      trisScene = this.post.prof.trisScene;
    };
    for (let i = 0; i < warm; i++) run(false);
    for (let i = 0; i < frames; i++) run(true);
    info.autoReset = oldAuto;
    const median: Record<string, number> = {};
    const p95: Record<string, number> = {};
    for (const k of Object.keys(samples)) {
      const a = samples[k]!.slice().sort((x, y) => x - y);
      if (a.length === 0) continue;
      const med = a[Math.floor(a.length / 2)]!;
      const p = a[Math.min(a.length - 1, Math.ceil(a.length * 0.95) - 1)]!;
      median[k] = Math.round(med * 100) / 100;
      p95[k] = Math.round(p * 100) / 100;
    }
    let lights = 0;
    this.scene.traverse((o) => {
      if ((o as THREE.PointLight).isPointLight && o.visible) lights++;
    });
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const glName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    const out = {
      frames,
      median,
      p95,
      calls,
      tris,
      callsScene,
      trisScene,
      lights,
      shadow: this.dirLight.castShadow,
      quality: this.post.getQuality(),
      programs: info.programs?.length ?? 0,
      gl: glName,
    };
    (window as unknown as { __bfPerf?: unknown }).__bfPerf = out;
    return out;
  }

  // ------------------------------------------------------------------- fin
  private showEnd(): void {
    // Épreuve jouée sur le Prélude (fin par le boss) : écran de fin d'épreuve dédié.
    if (this.trial) {
      if (this.endShown) return;
      this.endShown = true;
      this.showTrialComplete({
        level: 0,
        time: this.elapsed,
        deaths: this.deaths,
        kills: this.kills,
        total: Math.max(this.totalEnemies, this.kills),
        secret: this.secretThisRun,
        trial: this.trial,
        hits: this.trialHits,
      });
      return;
    }
    if (this.endShown) return;
    this.endShown = true;
    // MIROIR : le Prélude (niveau 0) se termine par la mort du boss ; le parcours est figé au temps affiché.
    this.stopMirrorRecording(this.elapsed);
    this.state = 'end';
    this.input.releaseLock();
    this.audio.stopMusic();
    const totalKills = Math.max(this.totalEnemies, this.kills);
    const preludeResult = preludeGrade({
      time: this.elapsed,
      kills: this.kills,
      total: totalKills,
      styleMaxRankIndex: this.style.maxRankIndex,
      deaths: this.deaths,
    });
    const perfect = preludeResult.perfect;
    const finalGrade = preludeResult.grade;
    const secretsBefore = this.secretsFound();
    const ngOnEnd = this.ngActive();
    const shards = this.awardRunShards({ kind: ngOnEnd ? 'ngplus' : 'level', grade: finalGrade });
    // En Nouveau Jeu +, le Prélude enregistre son record dans la carte NG+ (record normal intact) ;
    // avec mutateurs, dans la carte des records mutateurs (séparée) — y compris en NG+, en plus du record NG+.
    const withMutEnd = this.mutMult > 1;
    const mutatedEnd = !ngOnEnd && withMutEnd;
    const endMap = ngOnEnd ? this.ngProgress : withMutEnd ? this.mutProgress : this.progress;
    const endSaver = ngOnEnd ? saveNgProgress : withMutEnd ? saveMutProgress : saveProgress;
    const endRes = recordProgress(endMap, 0, finalGrade, this.elapsed, this.secretThisRun, endSaver);
    if (ngOnEnd) this.ngProgress = endRes.map;
    else if (withMutEnd) this.mutProgress = endRes.map;
    else this.progress = endRes.map;
    let mutAlsoEnd = false;
    let mutTimeEnd = false;
    if (ngOnEnd && withMutEnd) {
      const mres = recordProgress(this.mutProgress, 0, finalGrade, this.elapsed, this.secretThisRun, saveMutProgress);
      this.mutProgress = mres.map;
      mutAlsoEnd = mres.record;
      mutTimeEnd = mres.timeRecord;
    }
    // MIROIR + CHRONOS : le fantôme du Prélude et le top 3 ne changent que si le meilleur temps vient d'être battu.
    const chronoDraftCode = this.mirrorDraft?.code ?? null;
    const prevGhosts: Record<MirrorCategory, string | null> = {
      normal: this.ghosts.normal['0'] ?? null,
      ngplus: this.ghosts.ngplus['0'] ?? null,
      mut: this.ghosts.mut['0'] ?? null,
    };
    const ghostRes = this.commitMirrorGhost(endRes.timeRecord, mutTimeEnd);
    const ghostNote = ghostRes.note;
    const gateNote = this.mirrorDoorSplitNote();
    this.stopMirrorPlayback();
    this.recordChronosForRun(0, this.elapsed, finalGrade, {
      ngOn: ngOnEnd,
      withMutators: withMutEnd,
      replaced: ghostRes.replaced,
      runGhost: chronoDraftCode,
      prevGhosts,
    });
    this.frenzyTimer = 0;
    this.updateCareer();
    // Carnet de chasse : niveau terminé, sans dégât, en NG+ et/ou avec mutateurs.
    const huntDone = this.trackHunt({
      levelClears: 1,
      ...(this.deaths === 0 && this.runDamageTaken <= 0.01 ? { flawlessLevels: 1 } : {}),
      ...(ngOnEnd ? { ngClears: 1 } : {}),
      ...(withMutEnd ? { mutatorClears: 1 } : {}),
    });
    const secretTotal = this.secretLevelCount();
    const gold0 = this.goldenHunter() && secretsBefore < secretTotal;
    let endNote = mutatedEnd
      ? 'Run avec mutateurs : note, meilleur temps et crâne enregistrés dans la carte MUTATEURS, séparée des records normaux.'
      : '';
    if (ngOnEnd && withMutEnd) {
      endNote = `${endNote ? `${endNote} ` : ''}Run Nouveau Jeu + avec mutateurs : aussi enregistré dans la carte MUTATEURS (séparée)${mutAlsoEnd ? ' — nouveau record mutateurs' : ''}.`;
    }
    if (ghostNote) endNote += `${endNote ? ' ' : ''}${ghostNote} (${fmtTime(this.elapsed)}).`;
    if (gateNote) endNote += `${endNote ? ' ' : ''}${gateNote}.`;
    endNote += this.huntDoneNote(huntDone);
    const data: EndData = {
      kicker: mutatedEnd
        ? 'PRÉLUDE TERMINÉ — RECORD MUTATEURS SÉPARÉ'
        : ngOnEnd && withMutEnd
          ? 'PRÉLUDE TERMINÉ — NOUVEAU JEU + · RECORD MUTATEURS AUSSI ENREGISTRÉ'
          : undefined,
      title: perfect ? 'PARFAIT. L’ENFER TE REMERCIE.' : 'LA MINE EST À TOI.',
      gold: gold0,
      ngPlus: this.ngActive(),
      next: false,
      replay: true,
      menu: true,
      lore: true,
      time: this.elapsed,
      kills: this.kills,
      killsTotal: totalKills,
      maxRank: RANKS[this.style.maxRankIndex] ?? RANKS[0],
      secrets: this.secrets,
      secretsTotal: 1,
      deaths: this.deaths,
      points: this.points,
      grade: finalGrade,
      perfect,
      breakdown: preludeResult.breakdown,
      chrono: {
        label: ngOnEnd ? 'MEILLEUR TEMPS — NOUVEAU JEU +' : mutatedEnd ? 'MEILLEUR TEMPS — MUTATEURS (SÉPARÉ)' : 'MEILLEUR TEMPS SUR CE NIVEAU',
        best: endRes.bestTime,
        record: endRes.timeRecord,
      },
      mut: this.mutMult > 1 ? { mult: this.mutMult, names: this.mutNamesShort() } : undefined,
      shards,
      note: endNote || undefined,
    };
    this.hud.showEnd(data);
    // Le rejeu CHRONOS s'arrête avec le niveau : le mode forcé ne fuit pas vers « REJOUER ».
    this.clearChronoMode();
    this.hud.setPaused(false);
    this.audio.play('pickup', { volume: 1 });
    void this.bossDefeated;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('blur', this.onWindowBlur);
    window.removeEventListener('keydown', this.onKey);
    if (this.prefersReducedMotion.removeEventListener) {
      this.prefersReducedMotion.removeEventListener('change', this.onMotionPrefChange);
    }
    this.observer?.disconnect();
    this.observer = null;
    this.input.dispose();
    this.hud.dispose();
    this.weapons.dispose();
    this.enemies.dispose();
    this.level.dispose();
    this.fx.dispose();
    this.mirrorGhostView?.dispose();
    this.mirrorGhostView = null;
    this.skyDome.dispose();
    this.air.dispose();
    this.mist.dispose();
    this.scene.environment = null;
    this.envRT?.dispose();
    this.envRT = null;
    this.dirLight.shadow.map?.dispose();
    this.post.dispose();
    this.audio.dispose();
    this.world.clear();
    for (const tex of Object.values(this.textures)) tex.dispose();
    this.renderer.dispose();
    this.cinematic = null;
    this.coopLeave();
    this.coopOverlay?.remove();
    this.coopHudEl?.remove();
    this.cineLayer.remove();
    this.readyLayer.remove();
    this.museumLayer.remove();
    this.chronoLayer.remove();
    this.canvas.remove();
    this.scene.clear();
    if ((window as unknown as { __bfGame?: Game }).__bfGame === this) {
      delete (window as unknown as { __bfGame?: Game }).__bfGame;
    }
  }
}

export { ARENA_CENTER };

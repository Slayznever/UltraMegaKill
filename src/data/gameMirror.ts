// Données du MIROIR, du DUEL et des CHRONOS lues directement dans le jeu :
// mirrorData.ts (libellés, couleurs, en-tête et taille d'échantillon partagés), mirror.ts,
// chrono.ts, settings.ts, hud.ts et fx/mirrorGhost.ts. Rien n'est recopié : le guide
// importe les mêmes constantes et exécute les vraies fonctions (encodage, chronos, portes).

import {
  GHOST_CODE_PREFIX,
  GhostRecorder,
  MIRROR_ACT,
  MIRROR_FORMAT_VERSION,
  MIRROR_INTERVAL,
  MIRROR_MAX_SECONDS,
  MIRROR_RATE,
  decodeGhost,
  encodeGhost,
  ghostDoorCrossTime,
  type GhostData,
  type GhostSample,
} from '../../game-src/src/game/mirror';
import {
  MIRROR_CATEGORIES as MIRROR_CATEGORY_DEFS,
  MIRROR_CATEGORY_LABELS,
  MIRROR_DOOR_LABELS,
  MIRROR_DUEL,
  MIRROR_DUEL_SCALE_SECONDS,
  MIRROR_EVEN_SECONDS,
  MIRROR_FAMILY_COLORS,
  MIRROR_FORMAT,
  MIRROR_GHOST_COLORS,
  MIRROR_HUD,
  MIRROR_MESSAGES,
  MIRROR_OFF_PATH_METERS,
  MIRROR_RIVAL_COLORS,
  MIRROR_STATE_COLORS,
  MIRROR_STATE_LABELS,
  mirrorDeltaInfo,
  mirrorDoorText,
  mirrorDuelBarLabel,
  mirrorDuelOptionLabel,
  mirrorHudText,
  type MirrorCategory,
  type MirrorDoorDef,
  type MirrorStateId,
} from '../../game-src/src/game/mirrorData';
import {
  CHRONO_CATEGORIES,
  CHRONO_GRADES,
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
} from '../../game-src/src/game/chrono';
import { GHOST_KEY, MIRROR_KEY } from '../../game-src/src/game/settings';
import { FAMILY_NAMES } from '../../game-src/src/game/weapons/catalog';
import { GAME_VERSION } from '../../game-src/src/game/version';

export {
  CHRONO_CATEGORIES,
  CHRONO_GRADES,
  CHRONO_KEY,
  CHRONO_LABELS,
  GHOST_CODE_PREFIX,
  GHOST_KEY,
  MIRROR_CATEGORY_LABELS,
  MIRROR_DOOR_LABELS,
  MIRROR_DUEL,
  MIRROR_DUEL_SCALE_SECONDS,
  MIRROR_EVEN_SECONDS,
  MIRROR_FAMILY_COLORS,
  MIRROR_FORMAT,
  MIRROR_GHOST_COLORS,
  MIRROR_HUD,
  MIRROR_KEY,
  MIRROR_MESSAGES,
  MIRROR_OFF_PATH_METERS,
  MIRROR_RIVAL_COLORS,
  MIRROR_STATE_COLORS,
  MIRROR_STATE_LABELS,
  chronoEntryGhost,
  emptyChronos,
  mirrorDeltaInfo,
  mirrorDoorText,
  mirrorDuelBarLabel,
  mirrorDuelOptionLabel,
  mirrorHudText,
  recordChronoRun,
  stripChronoGhosts,
};
export type { ChronoCategory, ChronoEntry, ChronoStore, MirrorCategory, MirrorDoorDef, MirrorStateId };

/** Version du jeu qui introduit le mode MIROIR (mise à jour à chaque vague). */
export const MIRROR_VERSION = GAME_VERSION;

export const MIRROR_FAMILY_NAMES: string[] = [...FAMILY_NAMES];
export const MIRROR_GHOST_COLOR = MIRROR_GHOST_COLORS.body;
export const MIRROR_RIVAL_COLOR = MIRROR_RIVAL_COLORS.body;

function sampleAt(t: number): GhostSample {
  const i = Math.round(t * MIRROR_RATE);
  return {
    t,
    x: Math.round(Math.sin(i * 0.003) * 420000) / 100,
    y: Math.round(Math.cos(i * 0.005) * 800) / 100,
    z: Math.round(Math.sin(i * 0.007) * 6000) / 100,
    yaw: 0,
    pitch: 0,
    act: 0,
    fam: 0,
  };
}

/** Octets bruts d'un code base64 (longueur × 3/4 moins le remplissage). */
function codeBytes(code: string): number {
  return (code.length / 4) * 3 - (code.endsWith('==') ? 2 : code.endsWith('=') ? 1 : 0);
}

const maxSamples = MIRROR_MAX_SECONDS * MIRROR_RATE + 1;
/** Fantôme complet de 300 s, réellement encodé par encodeGhost(). */
const maxCode = encodeGhost({
  samples: Array.from({ length: maxSamples }, (_, i) => sampleAt(i / MIRROR_RATE)),
  duration: MIRROR_MAX_SECONDS,
});
const maxCodeChars = maxCode.length;
const maxBytes = codeBytes(maxCode);
/** En-tête et taille d'un échantillon mesurés sur deux encodages réels (maximal et 2 échantillons). */
const smallBytes = codeBytes(encodeGhost({ samples: [sampleAt(0), sampleAt(0.05)], duration: 0.05 }));
const measuredSampleBytes = (maxBytes - smallBytes) / (maxSamples - 2);
const measuredHeaderBytes = smallBytes - 2 * measuredSampleBytes;

/**
 * Chiffres du MIROIR. L'en-tête, la taille d'échantillon et les bornes sont LUS dans
 * mirrorData.ts (MIRROR_FORMAT) puis comparés aux encodages réels du module jeu.
 */
export const MIRROR_STATS = {
  rate: MIRROR_RATE,
  intervalMs: Math.round(MIRROR_INTERVAL * 1000),
  maxSeconds: MIRROR_MAX_SECONDS,
  formatVersion: MIRROR_FORMAT_VERSION,
  codePrefix: GHOST_CODE_PREFIX,
  maxSamples,
  maxBytes,
  maxCodeChars,
  headerBytes: MIRROR_FORMAT.headerBytes,
  sampleBytes: MIRROR_FORMAT.sampleBytes,
  measuredHeaderBytes,
  measuredSampleBytes,
  formatOk:
    MIRROR_FORMAT.magic === 'BFG2' &&
    MIRROR_FORMAT.version === MIRROR_FORMAT_VERSION &&
    MIRROR_FORMAT.rate === MIRROR_RATE &&
    MIRROR_FORMAT.codePrefix === GHOST_CODE_PREFIX,
  headerOk: measuredHeaderBytes === MIRROR_FORMAT.headerBytes && smallBytes === MIRROR_FORMAT.headerBytes + 2 * MIRROR_FORMAT.sampleBytes,
  sampleOk: measuredSampleBytes === MIRROR_FORMAT.sampleBytes,
  maxSamplesOk: maxSamples === MIRROR_FORMAT.maxSamples && MIRROR_FORMAT.maxSamples === MIRROR_MAX_SECONDS * MIRROR_RATE + 1,
  maxBytesOk: maxBytes === MIRROR_FORMAT.maxBytes,
  prefixOk: maxCode.startsWith(GHOST_CODE_PREFIX),
};

/** Vérifie la cadence avec le vrai GhostRecorder : 1 s d'appels à 60 i/s. */
function probeCadence(): { calls: number; samples: number } {
  const recorder = new GhostRecorder();
  const fps = 60;
  for (let i = 0; i <= fps; i++) {
    const t = i / fps;
    recorder.record(t, t * 5, 0, 0, 0, 0, 0, 0);
  }
  return { calls: fps + 1, samples: recorder.count };
}

export const MIRROR_CADENCE = probeCadence();

/** Aller-retour réel encodeGhost() → decodeGhost() sur un petit fantôme. */
function probeRoundTrip(): boolean {
  const recorder = new GhostRecorder();
  recorder.record(0, 1.25, 0, -2.5, 0.5, -0.25, 0, 0);
  recorder.record(0.05, 1.5, 0, -2.4, 0.52, -0.24, MIRROR_ACT.DASH, 1);
  const data = recorder.finish(0.1, 1.75, 0, -2.3, 0.55, -0.2, MIRROR_ACT.FIRE, 1);
  if (!data) return false;
  const decoded = decodeGhost(encodeGhost(data));
  if (!decoded || decoded.samples.length !== data.samples.length) return false;
  return decoded.samples.every((sample, index) => {
    const source = data.samples[index]!;
    return (
      Math.abs(sample.t - source.t) < 0.002 &&
      Math.abs(sample.x - source.x) < 0.011 &&
      Math.abs(sample.z - source.z) < 0.011 &&
      sample.act === source.act &&
      sample.fam === source.fam
    );
  });
}

export const MIRROR_ROUND_TRIP = probeRoundTrip();

const ACTION_LABELS: Record<keyof typeof MIRROR_ACT, string> = {
  DASH: 'DASH',
  SLIDE: 'GLISSADE',
  SLAM: 'GROUND SLAM',
  FIRE: 'TIR',
  AIR: 'EN L’AIR',
  DEAD: 'MORT',
};

/** Bits d'action enregistrés dans chaque échantillon (MIRROR_ACT). */
export const MIRROR_ACTIONS = (Object.keys(MIRROR_ACT) as (keyof typeof MIRROR_ACT)[]).map((id) => ({
  id,
  bit: MIRROR_ACT[id],
  label: ACTION_LABELS[id],
  detail:
    id === 'DASH'
      ? 'Dash en cours.'
      : id === 'SLIDE'
        ? 'Glissade en cours (le fantôme se tasse).'
        : id === 'SLAM'
          ? 'Ground slam en cours.'
          : id === 'FIRE'
            ? 'Tir ou coup dans les 0,12 s (éclair au canon).'
            : id === 'AIR'
              ? 'Joueur en l’air.'
              : 'Joueur mort (le fantôme s’incline).',
}));

/** Champs d'un échantillon du fantôme (GhostSample). */
export const MIRROR_RECORD_FIELDS = [
  {
    name: 'TEMPS',
    code: 't',
    detail: `Delta en millisecondes depuis l’échantillon précédent (entier 16 bits), un toutes les ${MIRROR_FORMAT.intervalMs} ms.`,
  },
  {
    name: 'POSITION',
    code: 'x · y · z',
    detail: 'Centimètres sur entiers 32 bits signés : les salles sont décalées de plusieurs kilomètres dans le monde.',
  },
  {
    name: 'VISÉE',
    code: 'yaw · pitch',
    detail: 'Lacet et tangage, normalisés puis stockés ×10 000 sur 16 bits signés.',
  },
  {
    name: 'ACTIONS',
    code: 'act',
    detail: `Un octet de bits : ${MIRROR_ACTIONS.map((action) => action.label).join(', ')}.`,
  },
  {
    name: 'ARME',
    code: 'fam',
    detail: `Famille d’arme tenue (0 à 7 ; 7 = bras, 6 = LANCE-CUIVRE depuis la v1.25) : colore l’arme du fantôme. ${MIRROR_FAMILY_NAMES.filter((name) => name !== 'BRAS').join(', ')}, puis BRAS.`,
  },
] as const;

const CATEGORY_RULES: Record<MirrorCategory, string> = {
  normal: 'Run normal : Nouveau Jeu + inactif et aucun mutateur (mutMult = 1).',
  ngplus: 'Nouveau Jeu + actif. Un run NG+ avec mutateurs qui bat son temps mutateurs met aussi à jour le fantôme MUTATEURS.',
  mut: 'Run avec mutateurs hors Nouveau Jeu + (mutMult > 1), par exemple un niveau ou le Prélude avec un mutateur.',
};

/** Catégories de fantômes, les mêmes cartes séparées que les records (game.ts, setupMirror). */
export const MIRROR_CATEGORIES = MIRROR_CATEGORY_DEFS.map((category) => ({
  id: category.id,
  label: category.label,
  store: category.id,
  rule: CATEGORY_RULES[category.id],
}));

/** Clés de stockage local, lues dans settings.ts : deux clés existantes, une seule nouvelle (CHRONO_KEY). */
export const MIRROR_STORAGE = [
  {
    key: GHOST_KEY,
    role: 'FANTÔMES (existant)',
    detail:
      'JSON { normal, ngplus, mut } : chaque carte associe un numéro de niveau à un code base64 du format BFG2 — le fantôme du MEILLEUR temps de la catégorie. Retiré par resetProgress().',
  },
  {
    key: MIRROR_KEY,
    role: 'MIROIR + DUEL (existant)',
    detail:
      'JSON { hidden, duel } : fantôme masqué ou visible (H) et duel contre le fantôme (pause), mémorisés séparément des records. Les sauvegardes v1.14 { hidden } restent valides (duel = false). Conservé par resetProgress().',
  },
  {
    key: CHRONO_KEY,
    role: 'CHRONOS (nouvelle, v1.15)',
    detail:
      'JSON { normal, ngplus, mut } : pour chaque niveau, les 3 meilleurs temps (time, grade, date) et le fantôme des rangs #2 et #3 ; le rang #1 utilise celui de GHOST_KEY. Retiré par resetProgress().',
  },
] as const;

/** Messages et libellés du HUD, lus dans mirrorData.ts, game.ts et hud.ts. */
export const MIRROR_LABELS = {
  ghostSaved: MIRROR_MESSAGES.ghostSaved,
  ghostUpdated: MIRROR_MESSAGES.ghostUpdated,
  ghostNotSaved: MIRROR_MESSAGES.ghostNotSaved,
  hidden: MIRROR_MESSAGES.hidden,
  shown: MIRROR_MESSAGES.shown,
  hudHidden: MIRROR_HUD.hidden,
  hudOffPath: MIRROR_STATE_LABELS.off,
  rivalHidden: MIRROR_HUD.rivalHidden,
  chronoNoGhost: MIRROR_MESSAGES.chronoNoGhost,
  chronoReplay: MIRROR_MESSAGES.chronoReplay,
  doorNotePrefix: MIRROR_MESSAGES.doorNotePrefix,
} as const;

/** Les quatre états du bandeau (libellé, classe, couleur) lus dans mirrorData.ts. */
export const MIRROR_STATES = (['ahead', 'behind', 'even', 'off'] as MirrorStateId[]).map((id) => ({
  id,
  label: MIRROR_STATE_LABELS[id],
  color: MIRROR_STATE_COLORS[id],
  sample: mirrorHudText(id === 'ahead' ? 1.2 : id === 'behind' ? -1.2 : id === 'even' ? 0 : 0, { offPath: id === 'off' }).text,
}));

/** Portes du niveau où l'écart au fantôme est affiché (level.ts, levelDoors). */
export const MIRROR_DOOR_TYPES = [
  { id: 'sas', label: MIRROR_DOOR_LABELS.sas, where: 'Tous les niveaux : embrasure du sas de départ (z = 0 ; Prélude z = 2).' },
  { id: 'arene', label: MIRROR_DOOR_LABELS.arene, where: 'Prélude (niveau 0) : porte de l’arène à boss (z = −66).' },
  { id: 'boss', label: MIRROR_DOOR_LABELS.boss, where: 'Prélude (niveau 0) : porte du boss (z = −100).' },
  { id: 'scellee', label: MIRROR_DOOR_LABELS.scellee, where: 'Tous les niveaux sauf le Prélude : porte scellée de la salle des sceaux (z = −26 au Coffre, −30 aux zones historiques, −longueur de la salle pour les niveaux procéduraux).' },
] as const;

/** Durée du fantôme de démo et fenêtre rejouée en boucle (secondes). */
export const MIRROR_DEMO_DURATION = 10;
export const MIRROR_DEMO_LOOP = 6.6;
/** Bornes du couloir affiché dans la démo (mètres). */
export const MIRROR_DEMO_TRACK = { maxX: 52 };

export type MirrorDemoPaceId = 'behind' | 'even' | 'ahead';

export const MIRROR_DEMO_PACES = [
  {
    id: 'behind',
    label: 'RETARD',
    pace: 0.82,
    note: 'Tu cours 18 % moins vite que le fantôme : il prend de l’avance et le HUD affiche RETARD.',
  },
  {
    id: 'even',
    label: 'ÉGAL',
    pace: 1,
    note: 'Tu cours à la même vitesse que le fantôme : le HUD reste sur ÉGAL.',
  },
  {
    id: 'ahead',
    label: 'AVANCE',
    pace: 1.22,
    note: 'Tu cours 22 % plus vite que le fantôme : tu le dépasses et le HUD affiche AVANCE.',
  },
] as const;

/** Pose du parcours de démo à l'instant t (course, glissade, dash, saut avec tir, trois armes). */
function demoPose(t: number): {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  act: number;
  fam: number;
} {
  const x = 3 + t * 4.7 + Math.sin(t * 1.3) * 0.5;
  const z = 2.7 * Math.sin(t * 0.72) + 0.5 * Math.sin(t * 1.9 + 0.4);
  let y = 0;
  let act = 0;
  const jumpStart = 4.2;
  const jumpEnd = 5.0;
  if (t >= jumpStart && t <= jumpEnd) {
    const u = (t - jumpStart) / (jumpEnd - jumpStart);
    y = 1.7 * Math.sin(Math.PI * u);
    act |= MIRROR_ACT.AIR;
  }
  if (t >= 1.5 && t <= 2.15) act |= MIRROR_ACT.SLIDE;
  if (t >= 2.9 && t <= 3.05) act |= MIRROR_ACT.DASH;
  if (t >= 4.55 && t <= 4.7) act |= MIRROR_ACT.FIRE;
  const fam = t < 3.1 ? 0 : t < 5.6 ? 1 : 2;
  return {
    x,
    y,
    z,
    yaw: Math.sin(t * 0.9) * 0.5,
    pitch: Math.sin(t * 0.7) * 0.22,
    act,
    fam,
  };
}

/** Fantôme de démo : enregistré par le vrai GhostRecorder à 60 i/s (donc 20 éch./s), puis encodé et relu. */
function buildDemoGhost(): GhostData {
  const recorder = new GhostRecorder();
  const fps = 60;
  const lastFrame = Math.round(MIRROR_DEMO_DURATION * fps);
  for (let i = 0; i <= lastFrame; i++) {
    const t = i / fps;
    const pose = demoPose(t);
    recorder.record(t, pose.x, pose.y, pose.z, pose.yaw, pose.pitch, pose.act, pose.fam);
  }
  const end = demoPose(MIRROR_DEMO_DURATION);
  const data = recorder.finish(
    MIRROR_DEMO_DURATION,
    end.x,
    end.y,
    end.z,
    end.yaw,
    end.pitch,
    end.act,
    end.fam,
  );
  if (!data) throw new Error('Fantôme de démo vide');
  const decoded = decodeGhost(encodeGhost(data));
  if (!decoded) throw new Error('Fantôme de démo illisible');
  return decoded;
}

export const MIRROR_DEMO_GHOST: GhostData = buildDemoGhost();

/** Porte de démo placée sur le vrai parcours du fantôme (plan z), instant de passage calculé par ghostDoorCrossTime(). */
function demoDoorAt(z: number, label: string): MirrorDoorDef & { time: number; x: number } {
  const samples = MIRROR_DEMO_GHOST.samples;
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1]!;
    const b = samples[i]!;
    if (a.z > z && b.z <= z) {
      const k = (a.z - z) / (a.z - b.z);
      const x = Math.round((a.x + (b.x - a.x) * k) * 10) / 10;
      const door: MirrorDoorDef = { id: 'sas', label, x, z, halfWidth: 3 };
      const time = ghostDoorCrossTime(MIRROR_DEMO_GHOST, door, MIRROR_DUEL.doorMargin);
      return { ...door, time: time ?? a.t + (b.t - a.t) * k };
    }
  }
  const first = samples[0]!;
  return { id: 'sas', label, x: first.x, z, halfWidth: 3, time: 0 };
}

/** Deux portes de démo franchies par le fantôme (z = 0 puis z = −2) : la démo affiche l'écart à leur passage. */
export const MIRROR_DEMO_DOORS = [demoDoorAt(0, 'PORTE DE DÉMO 1'), demoDoorAt(-2, 'PORTE DE DÉMO 2')];

// ------------------------------------------------------------------ CHRONOS (démo réelle)
// Le guide exécute les vraies fonctions de chrono.ts sur une petite série de runs :
// 5 runs NORMAL sur 1-02 (dont un hors top 3), 2 runs NG+ et 1 run MUTATEURS.

export interface ChronoDemoRow {
  rank: number;
  time: number;
  grade: string;
  /** `best` : fantôme lu dans GHOST_KEY (rang #1) ; `record` : code embarqué dans l'entrée (#2/#3). */
  ghost: 'best' | 'record' | null;
  mutators?: string[];
  ng?: boolean;
}

export interface ChronoDemoLevel {
  level: number;
  code: string;
  rows: ChronoDemoRow[];
  count: number;
}

function buildChronoDemo() {
  const demoGhost = encodeGhost(MIRROR_DEMO_GHOST);
  const date = Date.UTC(2026, 11, 22);
  let store: ChronoStore = emptyChronos();
  const feed = (category: ChronoCategory, level: number, time: number, grade: string, newBestGhost: boolean, extra: { mutators?: string[]; ng?: boolean } = {}): number => {
    const res = recordChronoRun(store, category, level, {
      time,
      grade,
      date,
      ghost: demoGhost,
      newBestGhost,
      prevGhost: newBestGhost ? demoGhost : null,
      mutators: extra.mutators,
      ng: extra.ng,
    });
    store = res.store;
    return res.rank;
  };
  // 1-01 (niveau 0) : un record normal et un record NG+.
  feed('normal', 0, 46.8, 'A', true);
  feed('normal', 0, 43.5, 'S', true);
  feed('ngplus', 0, 41.9, 'S', true, { ng: true });
  // 1-02 (niveau 1) : NORMAL — 5 runs, un hors top 3.
  feed('normal', 1, 55.2, 'B', true);
  feed('normal', 1, 49.7, 'S', true);
  feed('normal', 1, 58.4, 'A', false);
  const refusedRank = feed('normal', 1, 61.0, 'B', false);
  feed('normal', 1, 51.3, 'S', false);
  // 1-02 : NG+ et MUTATEURS.
  feed('ngplus', 1, 47.2, 'S', true, { ng: true });
  feed('ngplus', 1, 44.8, 'P', true, { ng: true });
  feed('mut', 1, 53.6, 'A', true, { mutators: ['fast'] });

  const levels = [
    { level: 0, code: '1-01' },
    { level: 1, code: '1-02' },
  ];
  const rowsFor = (category: ChronoCategory): ChronoDemoLevel[] =>
    levels.map(({ level, code }) => {
      const entries: ChronoEntry[] = store[category][String(level)] ?? [];
      const rows: ChronoDemoRow[] = entries.map((entry, index) => {
        const rank = index + 1;
        const code2 = chronoEntryGhost(entry, rank, demoGhost);
        return {
          rank,
          time: entry.time,
          grade: entry.grade,
          ghost: code2 ? (entry.ghost ? 'record' : 'best') : null,
          mutators: entry.mutators,
          ng: entry.ng,
        };
      });
      return { level, code, rows, count: entries.length };
    });

  const normal12 = store.normal['1'] ?? [];
  const bestGhostId = demoGhost.slice(0, 12);
  const stripped = stripChronoGhosts(store);
  const renamed = store.normal['1']![0]!.time === 49.7 && !store.normal['1']![0]!.ghost && store.normal['1']![1]!.time === 51.3 && store.normal['1']![2]!.time === 55.2;
  return {
    demoGhost,
    bestGhostId,
    maxEntries: CHRONO_LIMIT,
    refusedRun: { time: 61.0, grade: 'B', rank: refusedRank },
    store,
    rows: {
      normal: rowsFor('normal'),
      ngplus: rowsFor('ngplus'),
      mut: rowsFor('mut'),
    },
    totals: {
      normal: countChronoRecords(store, 'normal'),
      ngplus: countChronoRecords(store, 'ngplus'),
      mut: countChronoRecords(store, 'mut'),
    },
    /** L'ancien #1 (55,2 s, note B) est descendu #3 avec le fantôme de l'ancien record (celui de GHOST_KEY). */
    demotedOk: renamed && store.normal['1']![2]!.grade === 'B' && store.normal['1']![2]!.ghost === demoGhost,
    /** Le #1 (49,7 s) n'embarque pas de fantôme : il vit dans GHOST_KEY. */
    bestHasNoEmbeddedGhost: normal12.length === 3 && !normal12[0]!.ghost && normal12[1]!.ghost === demoGhost,
    /** Un run NG+ avec mutateurs s'enregistre dans les deux catégories avec la mention. */
    mutatorsTagged: (store.mut['1'] ?? []).every((e) => e.mutators?.includes('fast')),
    /** Repli stockage plein : stripChronoGhosts() retire les fantômes #2/#3 sans perdre aucun temps. */
    strippedOk:
      Object.values(stripped.normal).every((list) => list.every((e) => !e.ghost)) &&
      countChronoRecords(stripped, 'normal') === countChronoRecords(store, 'normal') &&
      countChronoRecords(stripped, 'ngplus') === countChronoRecords(store, 'ngplus') &&
      countChronoRecords(stripped, 'mut') === countChronoRecords(store, 'mut'),
    strippedGhosts: (store.normal['1'] ?? []).filter((e) => e.ghost).length,
  };
}

export const CHRONO_DEMO = buildChronoDemo();

/** Source des informations affichées par la section. */
export const MIRROR_SOURCES = [
  'game-src/src/game/mirrorData.ts',
  'game-src/src/game/mirror.ts',
  'game-src/src/game/chrono.ts',
  'game-src/src/game/settings.ts',
  'game-src/src/game/level/level.ts',
  'game-src/src/game/hud/hud.ts',
  'game-src/src/game/game.ts',
  'game-src/src/game/fx/mirrorGhost.ts',
];

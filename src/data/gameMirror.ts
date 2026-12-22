// Données du mode MIROIR lues dans game-src/src/game/mirror.ts, settings.ts et game.ts :
// cadence et format de l'enregistrement, catégories, stockage local et fantôme de démo.
// Le fantôme de démo est construit, encodé et relu par les vraies fonctions du module jeu.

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
  type GhostData,
  type GhostSample,
} from '../../game-src/src/game/mirror';
import { GHOST_KEY, MIRROR_KEY } from '../../game-src/src/game/settings';
import { FAMILY_NAMES } from '../../game-src/src/game/weapons/catalog';
import { GAME_VERSION } from '../../game-src/src/game/version';

export { GHOST_CODE_PREFIX, GHOST_KEY, MIRROR_KEY };

/** Version du jeu qui introduit le mode MIROIR. */
export const MIRROR_VERSION = GAME_VERSION;

/** Couleurs des familles d'armes du fantôme, reprises de game-src/src/game/fx/mirrorGhost.ts (FAMILY_COLORS). */
export const MIRROR_FAMILY_COLORS = [
  '#ff6a5a',
  '#ffb050',
  '#ffe070',
  '#7ad8ff',
  '#ff8a3a',
  '#b08cff',
  '#ffc8b0',
];
export const MIRROR_FAMILY_NAMES: string[] = [...FAMILY_NAMES];
export const MIRROR_GHOST_COLOR = '#8fe4ff';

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
/** En-tête et taille d'un échantillon déduits de deux encodages réels (maximal et 2 échantillons). */
const smallBytes = codeBytes(encodeGhost({ samples: [sampleAt(0), sampleAt(0.05)], duration: 0.05 }));
const sampleBytes = (maxBytes - smallBytes) / (maxSamples - 2);
const headerBytes = smallBytes - 2 * sampleBytes;

export const MIRROR_STATS = {
  rate: MIRROR_RATE,
  intervalMs: Math.round(MIRROR_INTERVAL * 1000),
  maxSeconds: MIRROR_MAX_SECONDS,
  formatVersion: MIRROR_FORMAT_VERSION,
  codePrefix: GHOST_CODE_PREFIX,
  maxSamples,
  maxBytes,
  maxCodeChars,
  sampleBytes,
  headerBytes,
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
    detail: `Delta en millisecondes depuis l’échantillon précédent (entier 16 bits), un toutes les ${Math.round(MIRROR_INTERVAL * 1000)} ms.`,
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
    detail: `Famille d’arme tenue (0 à 5, 6 = bras) : colore l’arme du fantôme. ${MIRROR_FAMILY_NAMES.filter((name) => name !== 'BRAS').join(', ')}.`,
  },
] as const;

/** Catégories de fantômes, les mêmes cartes séparées que les records (game.ts, setupMirror). */
export const MIRROR_CATEGORIES = [
  {
    id: 'normal',
    label: 'NORMAL',
    store: 'normal',
    rule: 'Run normal : Nouveau Jeu + inactif et aucun mutateur (mutMult = 1).',
  },
  {
    id: 'ngplus',
    label: 'NG+',
    store: 'ngplus',
    rule: 'Nouveau Jeu + actif. Un run NG+ avec mutateurs qui bat son temps mutateurs met aussi à jour le fantôme MUTATEURS.',
  },
  {
    id: 'mut',
    label: 'MUTATEURS',
    store: 'mut',
    rule: 'Run avec mutateurs hors Nouveau Jeu + (mutMult > 1), par exemple un niveau ou le Prélude avec un mutateur.',
  },
] as const;

/** Clés de stockage local, lues dans settings.ts. */
export const MIRROR_STORAGE = [
  {
    key: GHOST_KEY,
    role: 'FANTÔMES',
    detail:
      'JSON { normal, ngplus, mut } : chaque carte associe un numéro de niveau à un code base64 du format BFG2. Retiré par resetProgress().',
  },
  {
    key: MIRROR_KEY,
    role: 'AFFICHAGE',
    detail:
      'JSON { hidden } : fantôme masqué ou visible, mémorisé séparément des records. Conservé par resetProgress().',
  },
] as const;

/** Messages et libellés du HUD, lus dans game.ts et hud.ts. */
export const MIRROR_LABELS = {
  ghostSaved: 'FANTÔME MIROIR ENREGISTRÉ',
  ghostUpdated: 'FANTÔME MIROIR MIS À JOUR',
  ghostNotSaved: 'FANTÔME MIROIR NON SAUVEGARDÉ (STOCKAGE PLEIN)',
  hidden: 'FANTÔME MIROIR MASQUÉ',
  shown: 'FANTÔME MIROIR AFFICHÉ',
  hudHidden: 'FANTÔME MASQUÉ',
  hudOffPath: 'HORS TRAJECTOIRE',
} as const;

export const MIRROR_OFF_PATH_METERS = 10;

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

/** Source des informations affichées par la section. */
export const MIRROR_SOURCES = [
  'game-src/src/game/mirror.ts',
  'game-src/src/game/settings.ts',
  'game-src/src/game/game.ts',
  'game-src/src/game/fx/mirrorGhost.ts',
  'game-src/src/game/hud/hud.ts',
];

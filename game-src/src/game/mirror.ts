// MIROIR : enregistrement compact et relecture du fantôme du meilleur temps.
// Module pur (aucune dépendance Three.js ni DOM) : échantillonnage régulier,
// encodage base64 compact pour localStorage, interpolation, avance/retard.
// L'en-tête, la taille d'échantillon, les libellés et les couleurs viennent de mirrorData.ts.

import {
  MIRROR_FORMAT,
  MIRROR_OFF_PATH_METERS,
  mirrorDeltaInfo,
  type MirrorCategory,
  type MirrorDeltaInfo,
} from './mirrorData';

export { mirrorDeltaInfo, MIRROR_FORMAT, MIRROR_OFF_PATH_METERS };
export type { MirrorCategory, MirrorDeltaInfo };

export const MIRROR_RATE = MIRROR_FORMAT.rate; // échantillons par seconde
export const MIRROR_INTERVAL = 1 / MIRROR_RATE;
/** Durée maximale enregistrée pour un fantôme (secondes) : borne la sauvegarde locale. */
export const MIRROR_MAX_SECONDS = MIRROR_FORMAT.maxSeconds;
/** Version du format binaire encodé. */
export const MIRROR_FORMAT_VERSION = MIRROR_FORMAT.version;

/** Actions et états échantillonnés avec la position (bits de `act`). */
export const MIRROR_ACT = {
  DASH: 1,
  SLIDE: 2,
  SLAM: 4,
  FIRE: 8,
  AIR: 16,
  DEAD: 32,
} as const;

export interface GhostSample {
  /** Instant depuis le départ du niveau (secondes). */
  t: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  /** Bits MIRROR_ACT. */
  act: number;
  /** Famille d'arme tenue (0..5, 6 = bras). */
  fam: number;
}

export interface GhostData {
  samples: GhostSample[];
  duration: number;
}

export interface GhostFrame {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  act: number;
  fam: number;
}

export function clampMirror(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/** Ramène un angle dans ]−π, π]. */
export function normalizeAngle(angle: number): number {
  const tau = Math.PI * 2;
  let a = angle % tau;
  if (a > Math.PI) a -= tau;
  if (a <= -Math.PI) a += tau;
  return a;
}

/** Enregistreur : garde un échantillon toutes les 1/20 s (positions, visée, actions, arme). */
export class GhostRecorder {
  private samples: GhostSample[] = [];
  private lastRecorded = -Infinity;

  get count(): number {
    return this.samples.length;
  }

  get lastTime(): number {
    return this.samples.length > 0 ? this.samples[this.samples.length - 1]!.t : 0;
  }

  record(t: number, x: number, y: number, z: number, yaw: number, pitch: number, act: number, fam: number): void {
    if (!Number.isFinite(t) || t < 0 || t > MIRROR_MAX_SECONDS) return;
    if (this.samples.length > 0 && t - this.lastRecorded < MIRROR_INTERVAL - 1e-4) return;
    this.samples.push({ t, x, y, z, yaw: normalizeAngle(yaw), pitch: clampMirror(pitch, -1.55, 1.55), act: act & 0xff, fam: fam & 0xff });
    this.lastRecorded = t;
  }

  /** Ajoute l'échantillon final (même hors cadence) et renvoie le fantôme prêt à encoder. */
  finish(t: number, x: number, y: number, z: number, yaw: number, pitch: number, act: number, fam: number): GhostData | null {
    if (this.samples.length === 0) return null;
    const capped = Math.min(t, MIRROR_MAX_SECONDS);
    if (Number.isFinite(t) && capped > this.lastRecorded + 0.004) {
      this.samples.push({
        t: capped,
        x,
        y,
        z,
        yaw: normalizeAngle(yaw),
        pitch: clampMirror(pitch, -1.55, 1.55),
        act: act & 0xff,
        fam: fam & 0xff,
      });
    }
    // Un fantôme d'un seul point ne se rejoue pas.
    if (this.samples.length < 2) return null;
    return { samples: this.samples, duration: this.samples[this.samples.length - 1]!.t };
  }
}

/** Préfixe base64 de l'en-tête « BFG2 » (version 2 incluse) : filtre rapide des codes au format courant. */
export const GHOST_CODE_PREFIX = MIRROR_FORMAT.codePrefix;

const MAGIC = Array.from(MIRROR_FORMAT.magic, (c) => c.charCodeAt(0)); // "BFG2"
const HEADER = MIRROR_FORMAT.headerBytes;
const SAMPLE_BYTES = MIRROR_FORMAT.sampleBytes;
const MAX_SAMPLES = MIRROR_FORMAT.maxSamples;

// Positions en centimètres sur int32 : les salles sont décalées de plusieurs kilomètres
// dans le monde (x jusqu'à ~4 500 m), un int16 tronquerait le fantôme dès 327,67 m.
function quantPos(v: number): number {
  return Math.max(-2_000_000_000, Math.min(2_000_000_000, Math.round(v * 100)));
}

function quantAngle(v: number): number {
  return Math.max(-32768, Math.min(32767, Math.round(normalizeAngle(v) * 10000)));
}

function bytesToBase64(bytes: Uint8Array): string {
  let bin = '';
  const chunk = 4096;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function base64ToBytes(code: string): Uint8Array {
  const bin = atob(code.trim());
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** Encode le fantôme en base64 compact : 20 octets par échantillon, positions au cm sur int32, angles ×10000. */
export function encodeGhost(ghost: GhostData): string {
  const n = Math.min(ghost.samples.length, MAX_SAMPLES);
  const bytes = new Uint8Array(HEADER + n * SAMPLE_BYTES);
  bytes.set(MAGIC, 0);
  bytes[4] = MIRROR_FORMAT_VERSION;
  bytes[5] = MIRROR_RATE;
  const view = new DataView(bytes.buffer);
  let off = HEADER;
  let prevMs = 0;
  for (let i = 0; i < n; i++) {
    const s = ghost.samples[i]!;
    const ms = Math.max(prevMs, Math.round(s.t * 1000));
    const dt = Math.min(65535, Math.max(0, ms - prevMs));
    prevMs = ms;
    view.setUint16(off, dt, true);
    off += 2;
    view.setInt32(off, quantPos(s.x), true);
    off += 4;
    view.setInt32(off, quantPos(s.y), true);
    off += 4;
    view.setInt32(off, quantPos(s.z), true);
    off += 4;
    view.setInt16(off, quantAngle(s.yaw), true);
    off += 2;
    view.setInt16(off, quantAngle(s.pitch), true);
    off += 2;
    bytes[off++] = s.act & 0xff;
    bytes[off++] = s.fam & 0xff;
  }
  return bytesToBase64(bytes);
}

/** Décode un fantôme encodé ; renvoie null si la donnée est absente, tronquée ou corrompue. */
export function decodeGhost(code: string): GhostData | null {
  if (typeof code !== 'string' || code.length < 16) return null;
  try {
    const bytes = base64ToBytes(code);
    if (bytes.length < HEADER + SAMPLE_BYTES * 2) return null;
    for (let i = 0; i < MAGIC.length; i++) {
      if (bytes[i] !== MAGIC[i]) return null;
    }
    if (bytes[4] !== MIRROR_FORMAT_VERSION) return null;
    const n = Math.floor((bytes.length - HEADER) / SAMPLE_BYTES);
    if (n < 2) return null;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const samples: GhostSample[] = [];
    let off = HEADER;
    let ms = 0;
    for (let i = 0; i < n; i++) {
      const dt = view.getUint16(off, true);
      off += 2;
      ms += dt;
      const x = view.getInt32(off, true) / 100;
      off += 4;
      const y = view.getInt32(off, true) / 100;
      off += 4;
      const z = view.getInt32(off, true) / 100;
      off += 4;
      const yaw = view.getInt16(off, true) / 10000;
      off += 2;
      const pitch = view.getInt16(off, true) / 10000;
      off += 2;
      const act = bytes[off++] ?? 0;
      const fam = bytes[off++] ?? 0;
      samples.push({ t: ms / 1000, x, y, z, yaw, pitch, act, fam });
    }
    return { samples, duration: samples[samples.length - 1]!.t };
  } catch {
    return null;
  }
}

/** Position, visée et action du fantôme à l'instant t (interpolation linéaire entre échantillons). */
export function ghostFrameAt(ghost: GhostData, t: number): GhostFrame {
  const samples = ghost.samples;
  const n = samples.length;
  if (n === 0) return { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, act: 0, fam: 6 };
  const first = samples[0]!;
  const last = samples[n - 1]!;
  const frame = (s: GhostSample): GhostFrame => ({
    x: s.x,
    y: s.y,
    z: s.z,
    yaw: s.yaw,
    pitch: s.pitch,
    act: s.act,
    fam: s.fam,
  });
  if (t <= first.t) return frame(first);
  if (t >= last.t) return frame(last);
  let lo = 0;
  let hi = n - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (samples[mid]!.t <= t) lo = mid;
    else hi = mid;
  }
  const a = samples[lo]!;
  const b = samples[Math.min(n - 1, lo + 1)]!;
  const span = b.t - a.t;
  const k = span > 1e-6 ? clampMirror((t - a.t) / span, 0, 1) : 1;
  const dyaw = normalizeAngle(b.yaw - a.yaw);
  const near = k < 0.5 ? a : b;
  return {
    x: a.x + (b.x - a.x) * k,
    y: a.y + (b.y - a.y) * k,
    z: a.z + (b.z - a.z) * k,
    yaw: normalizeAngle(a.yaw + dyaw * k),
    pitch: a.pitch + (b.pitch - a.pitch) * k,
    act: near.act,
    fam: near.fam,
  };
}

export interface MirrorProgress {
  /** Secondes d'avance (> 0) ou de retard (< 0) sur le fantôme au même point du parcours. */
  delta: number;
  /** Le joueur est loin de la trajectoire du fantôme. */
  offPath: boolean;
  /** Index d'échantillon le plus proche (progression le long du parcours). */
  index: number;
  /** Distance horizontale (m) au point du fantôme le plus proche. */
  distance: number;
}

/**
 * Suit l'avance/retard : on cherche le point du parcours du fantôme le plus proche du joueur
 * (fenêtre autour de la progression précédente, balayage complet si le joueur est loin, ex. respawn),
 * puis on compare l'instant où le fantôme y passe à l'instant présent.
 */
export class MirrorTracker {
  private idx = 0;
  private readonly samples: GhostSample[];

  constructor(ghost: GhostData) {
    this.samples = ghost.samples;
  }

  reset(): void {
    this.idx = 0;
  }

  track(t: number, x: number, z: number): MirrorProgress {
    const s = this.samples;
    const n = s.length;
    if (n === 0) return { delta: 0, offPath: false, index: 0, distance: 0 };
    let best = -1;
    let bestD = Infinity;
    const lo = Math.max(0, this.idx - 14);
    const hi = Math.min(n - 1, this.idx + 140);
    for (let i = lo; i <= hi; i++) {
      const p = s[i]!;
      const dx = x - p.x;
      const dz = z - p.z;
      const d = dx * dx + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    if (bestD > 64) {
      for (let i = 0; i < n; i++) {
        const p = s[i]!;
        const dx = x - p.x;
        const dz = z - p.z;
        const d = dx * dx + dz * dz;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
    }
    if (best < 0) best = 0;
    this.idx = best;
    const dist = Math.sqrt(bestD);
    return {
      delta: s[best]!.t - t,
      offPath: dist > MIRROR_OFF_PATH_METERS,
      index: best,
      distance: dist,
    };
  }
}

/**
 * Instant (secondes) où le fantôme franchit une porte du niveau vers l'avant (z descendant),
 * interpolé entre deux échantillons à l'endroit où sa trajectoire croise le plan z = door.z.
 * Renvoie null si le fantôme ne passe jamais dans l'embrasure (trajectoire incomplète ou hors porte).
 */
export function ghostDoorCrossTime(
  ghost: GhostData,
  door: { x: number; z: number; halfWidth: number },
  margin = 2.5,
): number | null {
  const s = ghost.samples;
  const n = s.length;
  if (n === 0) return null;
  const reach = door.halfWidth + margin;
  if (s[0]!.z <= door.z) return Math.abs(s[0]!.x - door.x) <= reach ? s[0]!.t : null;
  for (let i = 1; i < n; i++) {
    const a = s[i - 1]!;
    const b = s[i]!;
    if (a.z > door.z && b.z <= door.z) {
      const span = a.z - b.z;
      const k = span > 1e-6 ? (a.z - door.z) / span : 0;
      const x = a.x + (b.x - a.x) * k;
      if (Math.abs(x - door.x) <= reach) return a.t + (b.t - a.t) * k;
    }
  }
  return null;
}

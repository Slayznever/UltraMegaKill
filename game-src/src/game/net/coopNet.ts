// COOP v1.33 — signalisation automatique (courtier public PeerJS) + WebRTC direct (STUN publics).
// L'hôte crée une partie : un code court (UMK-XXXX) devient son identifiant sur le courtier.
// L'invité tape ce code : son navigateur retrouve l'hôte sur le courtier, sans aucun copier-coller
// de texte technique. Le jeu, lui, passe toujours par un canal WebRTC direct (DataChannel).
// v1.33.1 : aucun relais TURN (aucun serveur public gratuit sans compte ne répond aujourd'hui :
// Open Relay arrêté, TURN public de PeerJS sans DNS). Certains réseaux (entreprise, NAT symétrique)
// bloquent la liaison directe et demandent un relais ; en attendant, le délai avant l'échec
// passe de 18 s à 30 s pour laisser à la négociation directe le temps d'aboutir.

import Peer from 'peerjs';
import type { DataConnection } from 'peerjs';

export type CoopRole = 'host' | 'guest';
export type CoopCloseReason = 'lost' | 'left' | 'failed' | 'timeout' | 'closed';

/** Type d'échec de connexion (traduit en phrase claire par l'interface, jamais montré tel quel). */
export type CoopSignalErrorKind =
  | 'id-taken'
  | 'peer-unavailable'
  | 'network'
  | 'timeout'
  | 'failed'
  | 'unsupported'
  | 'closed';

export class CoopSignalError extends Error {
  kind: CoopSignalErrorKind;
  constructor(kind: CoopSignalErrorKind, message = kind) {
    super(message);
    this.name = 'CoopSignalError';
    this.kind = kind;
  }
}

export interface CoopPeerEvents {
  onOpen: () => void;
  onMessage: (msg: string) => void;
  onClose: (reason: CoopCloseReason) => void;
}

// ICE : trois STUN publics seulement, aucun relais TURN (aucun serveur public gratuit sans compte
// ne répond aujourd'hui ; on n'écrit pas dans le code un serveur qui ne répond pas).
// Conséquence : certains réseaux (entreprise, NAT symétrique) bloquent la liaison directe entre
// les deux navigateurs ; il faut alors un relais TURN, qui reste à choisir.
const ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun.cloudflare.com:3478' },
];

// Délais : la signalisation passe par le courtier public (quelques centaines de ms en général),
// puis la négociation ICE cherche la route directe. 30 s (au lieu de 18 s en v1.33.0) laisse
// à la collecte des candidats et aux vérifications de connectivité le temps d'aboutir.
// En test d'échec simulé (?test=1&coopfail=1) : 6 s, pour vérifier la phrase d'échec sans attendre.
const JOIN_TIMEOUT_MS = 30000;
const JOIN_FAIL_MS = 6000;

/** Alphabet des codes : ni I, ni L, ni O, ni 0, ni 1 (confusions à la lecture ou à la frappe). */
const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 4;

/** Tire un code de partie court, 4 caractères (affiché UMK-XXXX). */
export function generateCoopCode(): string {
  const bytes = new Uint8Array(CODE_LENGTH);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < CODE_LENGTH; i++) bytes[i] = Math.floor(Math.random() * 256);
  let out = '';
  for (let i = 0; i < CODE_LENGTH; i++) out += CODE_ALPHABET[bytes[i]! % CODE_ALPHABET.length]!;
  return out;
}

/** Identifiant PeerJS de l'hôte pour un code (minuscules : un seul identifiant par code). */
export function coopPeerId(code: string): string {
  return `umk-${code.toLowerCase()}`;
}

/**
 * Lit un code tapé ou collé par un joueur. Accepte les minuscules, les espaces, les tirets,
 * le préfixe UMK (ou UMK-) et un collage complet. Renvoie null si le code est incomplet ou faux.
 */
export function normalizeCoopCode(raw: string): { code: string; display: string; id: string } | null {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  let body = clean;
  if (body.startsWith('UMK')) body = body.slice(3);
  if (body.length !== CODE_LENGTH) return null;
  for (const ch of body) {
    if (!CODE_ALPHABET.includes(ch)) return null;
  }
  return { code: body, display: `UMK-${body}`, id: coopPeerId(body) };
}

function mapPeerError(err: unknown): CoopSignalErrorKind {
  const type = String((err as { type?: unknown } | null)?.type ?? '');
  if (type === 'unavailable-id') return 'id-taken';
  if (type === 'peer-unavailable') return 'peer-unavailable';
  if (type === 'browser-incompatible' || type === 'invalid-id' || type === 'invalid-key' || type === 'ssl-unavailable') {
    return 'unsupported';
  }
  if (type === 'webrtc' || type === 'negotiation') return 'failed';
  return 'network';
}

function dataToText(data: unknown): string | null {
  if (typeof data === 'string') return data;
  if (data instanceof ArrayBuffer) return new TextDecoder().decode(new Uint8Array(data));
  if (ArrayBuffer.isView(data)) return new TextDecoder().decode(new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
  return null;
}

/**
 * Une session pair-à-pair.
 * - Hôte : `createHost(id)` réserve le code sur le courtier ; le premier invité qui s'y connecte
 *   déclenche `onOpen`.
 * - Invité : `join(id)` retrouve l'hôte par son code et résout quand le canal de données est ouvert.
 */
export class CoopPeer {
  private peer: Peer | null = null;
  private conn: DataConnection | null = null;
  private ev: CoopPeerEvents;
  private opened = false;
  private closed = false;
  private connectTimer = 0;
  private lagMs: number;
  private failSim: boolean;
  /** Test uniquement (?test=1&local=1) : liaison locale entre deux onglets, sans WebRTC. */
  private testLocal: boolean;
  private localLink: { bc: BroadcastChannel; role: 'host' | 'guest'; gid: string } | null = null;
  ping = 0;
  lastRecvAt = 0;
  lastPingSentAt = 0;

  constructor(ev: CoopPeerEvents, opts?: { lagMs?: number; failSim?: boolean; local?: boolean }) {
    this.ev = ev;
    this.lagMs = Math.max(0, Math.min(2000, opts?.lagMs ?? 0));
    this.failSim = opts?.failSim ?? false;
    this.testLocal = opts?.local ?? false;
  }

  get isOpen(): boolean {
    return this.opened && !this.closed;
  }

  private peerOptions(): { debug: number; config: RTCConfiguration } {
    // En test d'échec de route (?test=1&coopfail=1) : aucun serveur ICE et relais exigé,
    // donc la connexion échoue comme demandé (sert à vérifier la phrase d'échec).
    const config: RTCConfiguration = this.failSim
      ? { iceServers: [], iceTransportPolicy: 'relay' }
      : { iceServers: ICE_SERVERS };
    return { debug: 0, config };
  }

  private destroyPeer(): void {
    clearTimeout(this.connectTimer);
    try {
      this.conn?.close();
    } catch {
      // ignore
    }
    try {
      this.peer?.destroy();
    } catch {
      // ignore
    }
    this.conn = null;
    this.peer = null;
  }

  /** Ouvre un PeerJS (courtier public). Résout quand le courtier a attribué / réservé l'identifiant. */
  private openPeer(id?: string): Promise<Peer> {
    return new Promise<Peer>((resolve, reject) => {
      let settled = false;
      const peer = id ? new Peer(id, this.peerOptions()) : new Peer(this.peerOptions());
      this.peer = peer;
      const fail = (kind: CoopSignalErrorKind): void => {
        if (settled) return;
        settled = true;
        reject(new CoopSignalError(kind));
      };
      peer.on('open', () => {
        if (settled) return;
        settled = true;
        resolve(peer);
      });
      peer.on('error', (err) => {
        if (!settled) {
          fail(mapPeerError(err));
          return;
        }
        if (this.closed) return;
        const kind = mapPeerError(err);
        if (kind === 'network') {
          try {
            peer.reconnect();
          } catch {
            // ignore
          }
          return;
        }
        if (kind === 'unsupported') {
          this.closed = true;
          this.ev.onClose('failed');
        }
      });
      peer.on('disconnected', () => {
        if (this.closed || settled === false) return;
        // Coupure du courtier de signalisation : on s'y reconnecte pour rester joignable.
        // (Un canal de données déjà ouvert continue de fonctionner sans lui.)
        try {
          peer.reconnect();
        } catch {
          // ignore
        }
      });
    });
  }

  private armConnectTimer(ms: number): void {
    clearTimeout(this.connectTimer);
    this.connectTimer = window.setTimeout(() => {
      if (!this.opened && !this.closed) this.dropConnection('timeout');
    }, ms);
  }

  private adopt(conn: DataConnection, onFirstOpen?: () => void): void {
    if (this.closed) {
      try {
        conn.close();
      } catch {
        // ignore
      }
      return;
    }
    if (this.conn && this.conn !== conn) {
      // Un seul coéquipier par partie : les connexions en trop sont refusées.
      if (this.opened) {
        try {
          conn.close();
        } catch {
          // ignore
        }
        return;
      }
      try {
        this.conn.close();
      } catch {
        // ignore
      }
    }
    this.conn = conn;
    conn.on('open', () => {
      if (this.closed || this.opened) return;
      this.opened = true;
      clearTimeout(this.connectTimer);
      this.lastRecvAt = performance.now();
      onFirstOpen?.();
      this.ev.onOpen();
    });
    conn.on('data', (data) => {
      if (this.closed || !this.opened) return;
      this.lastRecvAt = performance.now();
      const text = dataToText(data);
      if (text !== null) this.ev.onMessage(text);
    });
    conn.on('close', () => {
      if (this.closed || this.conn !== conn) return;
      this.conn = null;
      if (this.opened) {
        this.closed = true;
        clearTimeout(this.connectTimer);
        this.ev.onClose('lost');
      } else if (this.failPending('failed')) {
        return;
      }
      // Sinon : connexion entrante abandonnée avant ouverture, l'hôte reste en attente d'un autre invité.
    });
    conn.on('error', () => {
      if (this.closed) return;
      if (this.opened) {
        this.closed = true;
        clearTimeout(this.connectTimer);
        this.ev.onClose('lost');
      } else if (!this.failPending('failed')) {
        this.conn = null;
      }
    });
  }

  private rejectPending: ((err: CoopSignalError) => void) | null = null;

  /** Rejette la promesse de connexion en cours (invité) ; renvoie true si une attente a été rejetée. */
  private failPending(kind: CoopSignalErrorKind): boolean {
    const r = this.rejectPending;
    if (!r) return false;
    this.rejectPending = null;
    this.closed = true;
    clearTimeout(this.connectTimer);
    this.destroyPeer();
    r(new CoopSignalError(kind));
    return true;
  }

  /** Échec avant l'ouverture du canal, sans attente en cours (hôte) : on prévient l'interface. */
  private dropConnection(kind: 'timeout' | 'failed'): void {
    if (this.closed) return;
    if (this.failPending(kind)) return;
    this.closed = true;
    clearTimeout(this.connectTimer);
    this.destroyPeer();
    this.ev.onClose(kind);
  }

  // ---------------------------------------------------------------- liaison locale de test
  private localCreate(peerId: string): void {
    this.destroyPeer();
    this.closed = false;
    this.opened = false;
    const bc = new BroadcastChannel(`umk-test-${peerId}`);
    this.localLink = { bc, role: 'host', gid: '' };
    bc.onmessage = (ev) => {
      const m = ev.data as { t?: string; from?: string; to?: string; data?: string } | null;
      if (this.closed || !m || !m.from || m.from === 'host' || m.t === 'busy') return;
      if (m.t === 'hello') {
        if (this.opened) {
          bc.postMessage({ t: 'busy', from: 'host', to: m.from });
          return;
        }
        this.localLink!.gid = m.from;
        this.opened = true;
        this.lastRecvAt = performance.now();
        bc.postMessage({ t: 'welcome', from: 'host', to: m.from });
        this.ev.onOpen();
      } else if (m.t === 'data' && this.opened && m.from === this.localLink?.gid) {
        this.lastRecvAt = performance.now();
        if (typeof m.data === 'string') this.ev.onMessage(m.data);
      } else if (m.t === 'bye' && m.from === this.localLink?.gid) {
        this.localClose(false);
        this.ev.onClose('lost');
      }
    };
  }

  private localJoin(peerId: string): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      if (typeof BroadcastChannel === 'undefined') {
        reject(new CoopSignalError('unsupported'));
        return;
      }
      this.destroyPeer();
      this.closed = false;
      this.opened = false;
      const bc = new BroadcastChannel(`umk-test-${peerId}`);
      const gid = 'g' + Math.random().toString(36).slice(2, 10);
      this.localLink = { bc, role: 'guest', gid };
      let settled = false;
      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        this.localClose(false);
        reject(new CoopSignalError(this.failSim ? 'failed' : 'timeout'));
      }, this.failSim ? JOIN_FAIL_MS : 6000);
      bc.onmessage = (ev) => {
        const m = ev.data as { t?: string; from?: string; to?: string; data?: string } | null;
        if (!m || m.from !== 'host') return;
        if (m.to && m.to !== gid) return;
        if (m.t === 'welcome') {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          this.opened = true;
          this.lastRecvAt = performance.now();
          resolve();
          this.ev.onOpen();
        } else if (m.t === 'busy') {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          this.localClose(false);
          reject(new CoopSignalError('failed'));
        } else if (m.t === 'data' && this.opened) {
          this.lastRecvAt = performance.now();
          if (typeof m.data === 'string') this.ev.onMessage(m.data);
        } else if (m.t === 'bye') {
          this.localClose(false);
          this.ev.onClose('lost');
        }
      };
      bc.postMessage({ t: 'hello', from: gid, to: 'host' });
    });
  }

  private localClose(notify: boolean): void {
    const link = this.localLink;
    this.localLink = null;
    this.closed = true;
    clearTimeout(this.connectTimer);
    if (!link) return;
    try {
      if (notify) link.bc.postMessage({ t: 'bye', from: link.role === 'host' ? 'host' : link.gid, to: link.role === 'host' ? link.gid : 'host' });
    } catch {
      // ignore
    }
    try {
      link.bc.close();
    } catch {
      // ignore
    }
  }

  /** Hôte : réserve le code sur le courtier. Résout dès que le code est prêt à être donné. */
  async createHost(peerId: string): Promise<void> {
    if (this.testLocal) {
      this.localCreate(peerId);
      return;
    }
    if (typeof RTCPeerConnection === 'undefined' || typeof WebSocket === 'undefined') {
      throw new CoopSignalError('unsupported');
    }
    this.destroyPeer();
    this.closed = false;
    this.opened = false;
    try {
      const peer = await this.openPeer(peerId);
      if (this.closed) return;
      peer.on('connection', (conn) => this.adopt(conn));
    } catch (err) {
      this.destroyPeer();
      throw err instanceof CoopSignalError ? err : new CoopSignalError(mapPeerError(err));
    }
  }

  /** Invité : retrouve l'hôte par son code et résout quand le canal de données est ouvert. */
  async join(peerId: string): Promise<void> {
    if (this.testLocal) return this.localJoin(peerId);
    if (typeof RTCPeerConnection === 'undefined' || typeof WebSocket === 'undefined') {
      throw new CoopSignalError('unsupported');
    }
    this.destroyPeer();
    this.closed = false;
    this.opened = false;
    const timeoutMs = this.failSim ? JOIN_FAIL_MS : JOIN_TIMEOUT_MS;
    return new Promise<void>((resolve, reject) => {
      let settled = false;
      const finish = (): void => {
        if (settled) return;
        settled = true;
        this.rejectPending = null;
        clearTimeout(this.connectTimer);
      };
      this.rejectPending = (err) => {
        if (settled) return;
        finish();
        this.destroyPeer();
        reject(err);
      };
      try {
        this.openPeer()
          .then((peer) => {
            if (this.closed) return;
            this.armConnectTimer(timeoutMs);
            const conn = peer.connect(peerId, { reliable: true, metadata: { v: 133 } });
            if (!conn) {
              this.rejectPending?.(new CoopSignalError('failed'));
              return;
            }
            this.adopt(conn, () => {
              finish();
              resolve();
            });
          })
          .catch((err) => {
            this.rejectPending?.(err instanceof CoopSignalError ? err : new CoopSignalError(mapPeerError(err)));
          });
      } catch (err) {
        this.rejectPending?.(err instanceof CoopSignalError ? err : new CoopSignalError(mapPeerError(err)));
      }
    });
  }

  send(data: string): void {
    if (this.localLink) {
      if (this.closed || !this.opened) return;
      const link = this.localLink;
      const to = link.role === 'host' ? link.gid : 'host';
      const from = link.role === 'host' ? 'host' : link.gid;
      window.setTimeout(() => {
        if (!this.closed && this.localLink === link) link.bc.postMessage({ t: 'data', from, to, data });
      }, this.lagMs > 0 ? this.lagMs / 2 : 0);
      return;
    }
    if (this.closed || !this.conn || this.conn.open !== true) return;
    const conn = this.conn;
    if (this.lagMs > 0) {
      window.setTimeout(() => {
        if (!this.closed && conn.open === true) conn.send(data);
      }, this.lagMs / 2);
      return;
    }
    try {
      conn.send(data);
    } catch {
      // ignore : le canal vient peut-être de se fermer
    }
  }

  /** Envoie une requête de ping (l'hôte l'appelle périodiquement ; l'invité répond). */
  sendPing(): void {
    this.lastPingSentAt = performance.now();
    this.send(JSON.stringify({ t: 'pg', ts: Math.round(this.lastPingSentAt) }));
  }

  private closeInternal(): void {
    this.closed = true;
    clearTimeout(this.connectTimer);
    this.rejectPending = null;
    this.destroyPeer();
  }

  /** Fermeture volontaire (l'appelant prévient l'autre joueur avant, si possible). */
  close(): void {
    if (this.closed) return;
    if (this.localLink) {
      this.opened = false;
      this.localClose(true);
      this.ev.onClose('left');
      return;
    }
    this.closeInternal();
    this.ev.onClose('left');
  }
}

/**
 * Lit les options de test dans l'URL, uniquement avec le paramètre explicite `?test=1` :
 * `?test=1&lag=150` (latence ajoutée en ms), `?test=1&coopfail=1` (route coupée).
 * Sans `?test=1`, ces paramètres sont ignorés (aucun effet en usage normal).
 */
export function coopTestOptions(): { lagMs: number; failSim: boolean; local: boolean } {
  let lagMs = 0;
  let failSim = false;
  let local = false;
  try {
    const p = new URLSearchParams(window.location.search);
    if (p.get('test') === '1') {
      const lag = Number(p.get('lag'));
      if (Number.isFinite(lag) && lag > 0) lagMs = lag;
      failSim = p.get('coopfail') === '1';
      // Liaison locale entre deux onglets du même navigateur : tests seulement, jamais en usage normal.
      local = p.get('local') === '1';
    }
  } catch {
    // ignore
  }
  return { lagMs, failSim, local };
}

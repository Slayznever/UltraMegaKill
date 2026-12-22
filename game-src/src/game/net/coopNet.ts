// COOP v1.17 — transport pair-à-pair direct (WebRTC DataChannel + STUN public).
// Aucun serveur à nous : les deux navigateurs échangent leurs descriptions de session
// par des codes compacts (copier / coller). Pas de relais TURN : si la route directe
// échoue, la session s'arrête avec un message clair.

export type CoopRole = 'host' | 'guest';
export type CoopCloseReason = 'lost' | 'left' | 'failed' | 'timeout' | 'closed';

export interface CoopPeerEvents {
  onOpen: () => void;
  onMessage: (msg: string) => void;
  onClose: (reason: CoopCloseReason) => void;
}

const ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun.cloudflare.com:3478' },
];

const CONNECT_TIMEOUT_MS = 22000;
const CONNECT_TIMEOUT_FAIL_MS = 6000;
// Délai laissé à la collecte des candidats ICE (non-trickle : tout part dans le code).
const GATHER_TIMEOUT_MS = 4500;
const GATHER_TIMEOUT_FAIL_MS = 1500;

function b64urlEncode(bytes: Uint8Array): string {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlDecode(text: string): Uint8Array {
  const norm = text.replace(/-/g, '+').replace(/_/g, '/');
  const pad = norm.length % 4 === 0 ? '' : '='.repeat(4 - (norm.length % 4));
  const bin = atob(norm + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function deflateRaw(data: Uint8Array): Promise<Uint8Array | null> {
  const CS = (globalThis as { CompressionStream?: typeof CompressionStream }).CompressionStream;
  if (!CS) return null;
  try {
    const stream = new Blob([data as BlobPart]).stream().pipeThrough(new CS('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  } catch {
    return null;
  }
}

async function inflateRaw(data: Uint8Array): Promise<Uint8Array | null> {
  const DS = (globalThis as { DecompressionStream?: typeof DecompressionStream }).DecompressionStream;
  if (!DS) return null;
  try {
    const stream = new Blob([data as BlobPart]).stream().pipeThrough(new DS('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  } catch {
    return null;
  }
}

/** Encode une description de session en code court `UMK1O…` (offre) ou `UMK1A…` (réponse). */
export async function packCoopCode(kind: 'O' | 'A', desc: RTCSessionDescriptionInit): Promise<string> {
  const raw = new TextEncoder().encode(JSON.stringify({ t: desc.type, s: desc.sdp }));
  const comp = await deflateRaw(raw);
  if (comp && comp.length < raw.length) return `UMK1${kind}Z${b64urlEncode(comp)}`;
  return `UMK1${kind}R${b64urlEncode(raw)}`;
}

/** Décode un code collé par l'autre joueur. Renvoie null si le code est illisible. */
export async function unpackCoopCode(code: string): Promise<RTCSessionDescriptionInit | null> {
  const clean = code.replace(/\s+/g, '');
  const m = /^UMK1([OA])([ZR])([A-Za-z0-9_-]+)$/.exec(clean);
  if (!m) return null;
  try {
    const bytes = b64urlDecode(m[3]!);
    const raw = m[2] === 'Z' ? await inflateRaw(bytes) : bytes;
    if (!raw) return null;
    const obj = JSON.parse(new TextDecoder().decode(raw)) as { t?: string; s?: string };
    const want = m[1] === 'O' ? 'offer' : 'answer';
    if (!obj.s || obj.t !== want) return null;
    return { type: obj.t as RTCSdpType, sdp: obj.s };
  } catch {
    return null;
  }
}

/**
 * Une session pair-à-pair. L'hôte crée l'offre (`createOffer`), accepte la réponse
 * (`acceptAnswer`) ; l'invité rejoint avec l'offre (`join`) et renvoie son code de réponse.
 */
export class CoopPeer {
  private pc: RTCPeerConnection | null = null;
  private dc: RTCDataChannel | null = null;
  private ev: CoopPeerEvents;
  private opened = false;
  private closed = false;
  private connectTimer = 0;
  private lagMs: number;
  private failSim: boolean;
  ping = 0;
  lastRecvAt = 0;
  lastPingSentAt = 0;

  constructor(ev: CoopPeerEvents, opts?: { lagMs?: number; failSim?: boolean }) {
    this.ev = ev;
    this.lagMs = Math.max(0, Math.min(2000, opts?.lagMs ?? 0));
    this.failSim = opts?.failSim ?? false;
  }

  get isOpen(): boolean {
    return this.opened && !this.closed;
  }

  private makePc(): RTCPeerConnection {
    const cfg: RTCConfiguration = { iceServers: this.failSim ? [] : ICE_SERVERS };
    if (this.failSim) {
      // Simulation d'échec de route directe (test) : on exige un relais… qu'on n'a pas.
      cfg.iceTransportPolicy = 'relay';
    }
    const pc = new RTCPeerConnection(cfg);
    pc.onconnectionstatechange = () => {
      const st = pc.connectionState;
      if (st === 'failed') this.fail('failed');
      else if (st === 'closed') this.closeInternal();
    };
    return pc;
  }

  private async gather(): Promise<void> {
    const pc = this.pc;
    if (!pc || pc.iceGatheringState === 'complete') return;
    await new Promise<void>((resolve) => {
      let done = false;
      const finish = (): void => {
        if (done) return;
        done = true;
        pc.removeEventListener('icegatheringstatechange', onState);
        clearTimeout(timer);
        resolve();
      };
      const onState = (): void => {
        if (pc.iceGatheringState === 'complete') finish();
      };
      pc.addEventListener('icegatheringstatechange', onState);
      const timer = window.setTimeout(finish, this.failSim ? GATHER_TIMEOUT_FAIL_MS : GATHER_TIMEOUT_MS);
    });
  }

  private armConnectTimer(): void {
    clearTimeout(this.connectTimer);
    this.connectTimer = window.setTimeout(
      () => {
        if (!this.opened) this.fail('timeout');
      },
      this.failSim ? CONNECT_TIMEOUT_FAIL_MS : CONNECT_TIMEOUT_MS,
    );
  }

  private bindDc(dc: RTCDataChannel): void {
    this.dc = dc;
    dc.binaryType = 'arraybuffer';
    dc.onopen = () => {
      if (this.closed) return;
      this.opened = true;
      clearTimeout(this.connectTimer);
      this.lastRecvAt = performance.now();
      this.ev.onOpen();
    };
    dc.onmessage = (e) => {
      this.lastRecvAt = performance.now();
      const data = typeof e.data === 'string' ? e.data : '';
      if (!data) return;
      this.deliver(data);
    };
    dc.onclose = () => {
      if (this.closed) return;
      if (this.opened) this.fail('lost');
      else this.fail('timeout');
    };
    dc.onerror = () => {
      // L'erreur est suivie d'un onclose ou d'un changement d'état : rien à faire ici.
    };
  }

  private deliver(data: string): void {
    if (this.closed) return;
    if (this.lagMs > 0) {
      window.setTimeout(() => {
        if (!this.closed) this.ev.onMessage(data);
      }, this.lagMs / 2);
      return;
    }
    this.ev.onMessage(data);
  }

  async createOffer(): Promise<string> {
    this.pc = this.makePc();
    const dc = this.pc.createDataChannel('umk-coop', { ordered: true });
    this.bindDc(dc);
    const offer = await this.pc.createOffer();
    await this.pc.setLocalDescription(offer);
    await this.gather();
    const desc = this.pc.localDescription;
    if (!desc) throw new Error('offre indisponible');
    return packCoopCode('O', desc);
  }

  async acceptAnswer(code: string): Promise<void> {
    if (!this.pc) throw new Error('aucune offre');
    const desc = await unpackCoopCode(code);
    if (!desc) throw new Error('code invalide');
    await this.pc.setRemoteDescription(desc);
    this.armConnectTimer();
  }

  async join(offerCode: string): Promise<string> {
    const desc = await unpackCoopCode(offerCode);
    if (!desc) throw new Error('code invalide');
    this.pc = this.makePc();
    this.pc.ondatachannel = (e) => this.bindDc(e.channel);
    await this.pc.setRemoteDescription(desc);
    const answer = await this.pc.createAnswer();
    await this.pc.setLocalDescription(answer);
    await this.gather();
    this.armConnectTimer();
    const local = this.pc.localDescription;
    if (!local) throw new Error('réponse indisponible');
    return packCoopCode('A', local);
  }

  send(data: string): void {
    if (this.closed || !this.dc || this.dc.readyState !== 'open') return;
    const dc = this.dc;
    if (this.lagMs > 0) {
      window.setTimeout(() => {
        if (!this.closed && dc.readyState === 'open') dc.send(data);
      }, this.lagMs / 2);
      return;
    }
    dc.send(data);
  }

  /** Envoie une requête de ping (l'hôte l'appelle périodiquement ; l'invité répond). */
  sendPing(): void {
    this.lastPingSentAt = performance.now();
    this.send(JSON.stringify({ t: 'pg', ts: Math.round(this.lastPingSentAt) }));
  }

  private fail(reason: CoopCloseReason): void {
    if (this.closed) return;
    this.closeInternal();
    this.ev.onClose(reason);
  }

  private closeInternal(): void {
    this.closed = true;
    clearTimeout(this.connectTimer);
    try {
      this.dc?.close();
    } catch {
      // ignore
    }
    try {
      this.pc?.close();
    } catch {
      // ignore
    }
    this.dc = null;
    this.pc = null;
  }

  /** Fermeture volontaire (l'appelant prévient l'autre joueur avant, si possible). */
  close(): void {
    if (this.closed) return;
    this.closeInternal();
    this.ev.onClose('left');
  }
}

/**
 * Lit les options de test dans l'URL, uniquement avec le paramètre explicite `?test=1` :
 * `?test=1&lag=150` (latence ajoutée en ms), `?test=1&coopfail=1` (route coupée).
 * Sans `?test=1`, ces paramètres sont ignorés (aucun effet en usage normal).
 */
export function coopTestOptions(): { lagMs: number; failSim: boolean } {
  let lagMs = 0;
  let failSim = false;
  try {
    const p = new URLSearchParams(window.location.search);
    if (p.get('test') === '1') {
      const lag = Number(p.get('lag'));
      if (Number.isFinite(lag) && lag > 0) lagMs = lag;
      failSim = p.get('coopfail') === '1';
    }
  } catch {
    // ignore
  }
  return { lagMs, failSim };
}

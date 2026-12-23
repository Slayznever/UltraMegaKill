// Audio 100 % synthétisé (Web Audio API) : armes, impacts, parry, pas, et une
// musique industrielle à 4 couches qui s'ajoutent avec le rang de style.

import { clamp } from './mathx';

export type SfxName =
  | 'revolver'
  | 'shotgun'
  | 'nail'
  | 'railCharge'
  | 'railFire'
  | 'explosion'
  | 'parry'
  | 'headPop'
  | 'bone'
  | 'coin'
  | 'coinBounce'
  | 'footstep'
  | 'steam'
  | 'enemyDie'
  | 'hurt'
  | 'dash'
  | 'jump'
  | 'land'
  | 'slam'
  | 'whiplash'
  | 'pickup'
  | 'click'
  | 'charge'
  | 'sword'
  | 'bossRoar'
  | 'coinPickup'
  | 'goldSeal'
  | 'goldFanfare'
  | 'bossSpecial'
  | 'rushTier'
  | 'medal'
  | 'sniperLock'
  | 'sniperShot'
  | 'ramCharge'
  | 'ramHit'
  | 'fuseLight'
  | 'buzz'
  | 'summon'
  | 'bossSlam'
  | 'beam'
  | 'copperFire'
  | 'copperDouble'
  | 'copperCharge'
  | 'copperRelease'
  | 'copperLob'
  | 'copperSplat';

export interface SfxOptions {
  volume?: number;
  pan?: number;
  pitch?: number;
}

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private noise: AudioBuffer | null = null;
  private masterVolume = 0.8;
  private musicVolume = 0.5;
  private playing = false;
  private paused = false;
  private intensity = 0;
  private step = 0;
  private nextStepTime = 0;
  private bpm = 152;
  private lastListenerTime = 0;

  init(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    try {
      this.ctx = new AudioContext();
    } catch {
      this.ctx = null;
      return;
    }
    const ctx = this.ctx;
    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 12;
    this.compressor.ratio.value = 4;
    this.compressor.attack.value = 0.003;
    this.compressor.release.value = 0.2;

    this.master = ctx.createGain();
    this.master.gain.value = this.masterVolume;
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 0.9;
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.musicVolume * 0.55;

    this.sfxBus.connect(this.master);
    this.musicBus.connect(this.master);
    this.master.connect(this.compressor);
    this.compressor.connect(ctx.destination);

    // Buffer de bruit blanc réutilisé partout (aucune allocation par son).
    const len = Math.floor(ctx.sampleRate * 2);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noise = buffer;
    this.lastListenerTime = ctx.currentTime;
  }

  setVolumes(master: number, music: number): void {
    this.masterVolume = clamp(master, 0, 1);
    this.musicVolume = clamp(music, 0, 1);
    if (this.ctx && this.master && this.musicBus) {
      const t = this.ctx.currentTime;
      this.master.gain.setTargetAtTime(this.masterVolume, t, 0.05);
      this.musicBus.gain.setTargetAtTime(this.musicVolume * 0.55 * (this.paused ? 0.25 : 1), t, 0.08);
    }
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
    if (this.ctx && this.musicBus) {
      this.musicBus.gain.setTargetAtTime(this.musicVolume * 0.55 * (paused ? 0.2 : 1), this.ctx.currentTime, 0.08);
    }
  }

  private env(duration: number, gain: number, attack = 0.004): GainNode | null {
    if (!this.ctx || !this.sfxBus) return null;
    const g = this.ctx.createGain();
    const t = this.ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    g.connect(this.sfxBus);
    return g;
  }

  private panned(dest: AudioNode, pan: number): AudioNode {
    if (!this.ctx) return dest;
    if (Math.abs(pan) < 0.02) return dest;
    const p = this.ctx.createStereoPanner();
    p.pan.value = clamp(pan, -1, 1);
    p.connect(dest);
    return p;
  }

  private tone(
    freq: number,
    endFreq: number,
    dur: number,
    type: OscillatorType,
    gain: number,
    pan = 0,
    attack = 0.004,
  ): void {
    if (!this.ctx) return;
    const out = this.env(dur, gain, attack);
    if (!out) return;
    const dest = this.panned(out, pan);
    const osc = this.ctx.createOscillator();
    osc.type = type;
    const t = this.ctx.currentTime;
    osc.frequency.setValueAtTime(Math.max(20, freq), t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    osc.connect(dest);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private noiseBurst(dur: number, freq: number, gain: number, type: BiquadFilterType, q = 1, pan = 0, endFreq = freq): void {
    if (!this.ctx || !this.noise) return;
    const out = this.env(dur, gain);
    if (!out) return;
    const dest = this.panned(out, pan);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    const t = this.ctx.currentTime;
    filter.frequency.setValueAtTime(Math.max(40, freq), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t + dur);
    src.connect(filter);
    filter.connect(dest);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  play(name: SfxName, opts: SfxOptions = {}): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const vol = opts.volume ?? 1;
    const pan = opts.pan ?? 0;
    const pitch = opts.pitch ?? 1;
    const t = this.ctx.currentTime;

    switch (name) {
      case 'revolver':
        this.noiseBurst(0.1, 2600 * pitch, 0.5 * vol, 'bandpass', 1.4, pan, 700);
        this.tone(190 * pitch, 55, 0.12, 'triangle', 0.45 * vol, pan);
        break;
      case 'shotgun':
        this.noiseBurst(0.26, 1400 * pitch, 0.65 * vol, 'lowpass', 0.9, pan, 200);
        this.tone(120 * pitch, 38, 0.3, 'sine', 0.7 * vol, pan);
        this.tone(320 * pitch, 90, 0.09, 'square', 0.12 * vol, pan);
        break;
      case 'nail':
        this.noiseBurst(0.045, 4200, 0.22 * vol, 'highpass', 1, pan);
        this.tone(900 * pitch, 520, 0.05, 'square', 0.1 * vol, pan);
        break;
      case 'railCharge': {
        if (!this.ctx) return;
        const out = this.env(0.85, 0.22 * vol, 0.05);
        if (!out) return;
        const dest = this.panned(out, pan);
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, t);
        osc.frequency.exponentialRampToValueAtTime(1500 * pitch, t + 0.8);
        const f = this.ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.Q.value = 3;
        f.frequency.setValueAtTime(600, t);
        f.frequency.exponentialRampToValueAtTime(3200, t + 0.8);
        osc.connect(f);
        f.connect(dest);
        osc.start(t);
        osc.stop(t + 0.9);
        break;
      }
      case 'railFire':
        this.noiseBurst(0.55, 5200, 0.75 * vol, 'lowpass', 0.7, pan, 120);
        this.tone(90, 26, 0.7, 'sine', 0.85 * vol, pan);
        this.tone(1800, 220, 0.18, 'sawtooth', 0.25 * vol, pan);
        break;
      case 'explosion':
        this.noiseBurst(0.7, 1100, 0.8 * vol, 'lowpass', 0.8, pan, 60);
        this.tone(90, 24, 0.65, 'sine', 0.8 * vol, pan);
        break;
      case 'parry':
        // Le son le plus important : deux dings cristallins + claquement net.
        this.tone(2100 * pitch, 2350 * pitch, 0.34, 'sine', 0.42 * vol, pan, 0.002);
        this.tone(3160 * pitch, 3300 * pitch, 0.26, 'sine', 0.24 * vol, pan, 0.002);
        this.tone(1050 * pitch, 980 * pitch, 0.18, 'triangle', 0.22 * vol, pan);
        this.noiseBurst(0.06, 7000, 0.35 * vol, 'highpass', 1, pan);
        break;
      case 'headPop':
        this.noiseBurst(0.13, 700, 0.5 * vol, 'bandpass', 1.1, pan, 220);
        this.tone(150, 42, 0.16, 'sine', 0.4 * vol, pan);
        break;
      case 'bone':
        this.noiseBurst(0.07, 1500, 0.3 * vol, 'bandpass', 2, pan);
        break;
      case 'coin':
        this.tone(2900, 3200, 0.12, 'sine', 0.2 * vol, pan, 0.002);
        this.tone(4400, 4700, 0.09, 'sine', 0.12 * vol, pan, 0.002);
        break;
      case 'coinPickup':
        this.tone(2400, 2800, 0.08, 'sine', 0.18 * vol, pan, 0.002);
        break;
      case 'coinBounce':
        this.tone(1800 + Math.random() * 600, 1500, 0.09, 'triangle', 0.14 * vol, pan, 0.002);
        break;
      case 'footstep':
        this.noiseBurst(0.07, 500, 0.18 * vol, 'lowpass', 1, pan, 160);
        this.tone(120, 60, 0.07, 'sine', 0.12 * vol, pan);
        break;
      case 'steam':
        this.noiseBurst(0.7, 2400, 0.1 * vol, 'highpass', 0.8, pan, 3000);
        break;
      case 'enemyDie':
        this.noiseBurst(0.32, 900, 0.42 * vol, 'bandpass', 0.9, pan, 180);
        this.tone(220, 55, 0.35, 'sawtooth', 0.2 * vol, pan);
        break;
      case 'hurt':
        this.tone(150, 60, 0.22, 'sine', 0.5 * vol, pan);
        this.noiseBurst(0.15, 900, 0.3 * vol, 'lowpass', 1, pan, 200);
        break;
      case 'dash':
        this.noiseBurst(0.26, 500, 0.42 * vol, 'bandpass', 1.2, pan, 2600);
        this.tone(240, 620, 0.2, 'sawtooth', 0.1 * vol, pan);
        break;
      case 'jump':
        this.noiseBurst(0.12, 800, 0.16 * vol, 'bandpass', 1, pan, 1400);
        break;
      case 'land':
        this.tone(90, 45, 0.16, 'sine', 0.35 * vol, pan);
        this.noiseBurst(0.12, 500, 0.2 * vol, 'lowpass', 1, pan, 150);
        break;
      case 'slam':
        this.tone(70, 28, 0.5, 'sine', 0.9 * vol, pan);
        this.noiseBurst(0.4, 900, 0.5 * vol, 'lowpass', 1, pan, 100);
        this.noiseBurst(0.2, 2600, 0.2 * vol, 'bandpass', 3, pan, 700);
        break;
      case 'whiplash':
        this.tone(600, 2000, 0.18, 'sawtooth', 0.14 * vol, pan);
        this.noiseBurst(0.2, 1600, 0.18 * vol, 'bandpass', 2, pan, 400);
        break;
      case 'pickup':
        this.tone(880, 1320, 0.12, 'square', 0.14 * vol, pan);
        this.tone(1320, 1760, 0.16, 'square', 0.1 * vol, pan);
        break;
      case 'click':
        this.tone(700, 500, 0.04, 'square', 0.08 * vol, 0);
        break;
      case 'charge':
        this.tone(180, 520, 0.3, 'sawtooth', 0.12 * vol, pan);
        break;
      case 'sword':
        this.noiseBurst(0.2, 3200, 0.25 * vol, 'bandpass', 3, pan, 1800);
        this.tone(1400, 900, 0.22, 'sine', 0.1 * vol, pan);
        break;
      case 'bossRoar':
        this.tone(90, 34, 1.4, 'sawtooth', 0.5 * vol, 0);
        this.tone(140, 48, 1.2, 'square', 0.25 * vol, 0.1);
        this.noiseBurst(1.1, 700, 0.35 * vol, 'lowpass', 0.8, 0, 90);
        break;
      case 'goldSeal':
        this.tone(1568 * pitch, 2093 * pitch, 0.1, 'triangle', 0.16 * vol, pan);
        this.tone(2093 * pitch, 2637 * pitch, 0.18, 'triangle', 0.12 * vol, pan);
        break;
      case 'bossSpecial':
        // Motif spécial de phase 2 : montée criarde, souffle grave, puis chute.
        this.tone(220 * pitch, 880 * pitch, 0.32, 'sawtooth', 0.18 * vol, pan);
        this.tone(110 * pitch, 52 * pitch, 0.7, 'square', 0.28 * vol, pan);
        this.noiseBurst(0.5, 2400, 0.28 * vol, 'bandpass', 2, pan, 600);
        break;
      case 'goldFanfare':
        this.tone(392 * pitch, 523.25 * pitch, 0.14, 'triangle', 0.18 * vol, pan);
        this.tone(523.25 * pitch, 659.25 * pitch, 0.18, 'triangle', 0.2 * vol, pan);
        this.tone(659.25 * pitch, 783.99 * pitch, 0.22, 'triangle', 0.2 * vol, pan);
        this.tone(783.99 * pitch, 1046.5 * pitch, 0.3, 'triangle', 0.22 * vol, pan);
        this.tone(1046.5 * pitch, 1568 * pitch, 0.55, 'sine', 0.24 * vol, pan);
        break;
      case 'rushTier':
        // Palier de Boss Rush : montée de cuivre, puis accord grave qui monte.
        this.tone(196 * pitch, 392 * pitch, 0.2, 'sawtooth', 0.16 * vol, pan);
        this.tone(293.66 * pitch, 587.33 * pitch, 0.22, 'triangle', 0.18 * vol, pan);
        this.tone(392 * pitch, 783.99 * pitch, 0.5, 'triangle', 0.2 * vol, pan);
        this.noiseBurst(0.35, 1800, 0.2 * vol, 'bandpass', 2, pan, 500);
        break;
      case 'medal':
        // Médaille du Boss Rush : trois notes montantes, courtes et cristallines.
        this.tone(523.25 * pitch, 659.25 * pitch, 0.1, 'triangle', 0.16 * vol, pan);
        this.tone(659.25 * pitch, 783.99 * pitch, 0.12, 'triangle', 0.18 * vol, pan);
        this.tone(783.99 * pitch, 1318.5 * pitch, 0.42, 'sine', 0.2 * vol, pan);
        break;
      // ----------------------------------------------- nouvelles espèces (v1.16)
      case 'sniperLock':
        // Baliste : verrouillage qui monte (deux pings aigus puis tenue).
        this.tone(1250 * pitch, 2400 * pitch, 0.45, 'sine', 0.16 * vol, pan, 0.01);
        this.tone(2500 * pitch, 2500 * pitch, 0.12, 'square', 0.05 * vol, pan, 0.002);
        break;
      case 'sniperShot':
        // Baliste : claquement sec + décharge électrique.
        this.noiseBurst(0.16, 6200 * pitch, 0.6 * vol, 'highpass', 1.2, pan, 1800);
        this.tone(2400 * pitch, 180, 0.26, 'sawtooth', 0.22 * vol, pan);
        this.tone(140, 40, 0.3, 'sine', 0.45 * vol, pan);
        break;
      case 'ramCharge':
        // Bélier : raclement grave qui enfle.
        this.tone(64 * pitch, 150 * pitch, 0.6, 'sawtooth', 0.26 * vol, pan, 0.03);
        this.noiseBurst(0.55, 380, 0.32 * vol, 'bandpass', 1.4, pan, 900);
        break;
      case 'ramHit':
        // Bélier : impact lourd de masse sur la pierre.
        this.tone(58 * pitch, 24 * pitch, 0.5, 'sine', 0.95 * vol, pan);
        this.noiseBurst(0.36, 640, 0.55 * vol, 'lowpass', 0.9, pan, 90);
        this.tone(320 * pitch, 90 * pitch, 0.2, 'square', 0.12 * vol, pan);
        break;
      case 'fuseLight':
        // Martyr : la mèche prend (grésillement montant).
        this.noiseBurst(0.42, 3200, 0.28 * vol, 'highpass', 2, pan, 5200);
        this.tone(520 * pitch, 1500 * pitch, 0.36, 'triangle', 0.1 * vol, pan);
        break;
      case 'buzz':
        // Guêpe : bourdonnement d'ailes métalliques.
        this.tone(210 * pitch, 260 * pitch, 0.16, 'sawtooth', 0.08 * vol, pan, 0.02);
        this.tone(420 * pitch, 500 * pitch, 0.14, 'square', 0.035 * vol, pan, 0.02);
        this.noiseBurst(0.12, 3600, 0.06 * vol, 'bandpass', 3, pan, 4200);
        break;
      case 'summon':
        // Tisseur : accord étrange et soie qui se tend.
        this.tone(392 * pitch, 415 * pitch, 0.6, 'triangle', 0.14 * vol, pan, 0.04);
        this.tone(587 * pitch, 622 * pitch, 0.6, 'sine', 0.12 * vol, pan, 0.04);
        this.tone(196 * pitch, 98 * pitch, 0.7, 'sawtooth', 0.1 * vol, pan, 0.05);
        this.noiseBurst(0.5, 2600, 0.1 * vol, 'bandpass', 4, pan, 900);
        break;
      case 'bossSlam':
        // Titan : impact sismique, plus long et plus bas que le slam ordinaire.
        this.tone(48 * pitch, 18 * pitch, 0.9, 'sine', 1.1 * vol, 0);
        this.noiseBurst(0.75, 520, 0.7 * vol, 'lowpass', 0.8, 0, 60);
        this.noiseBurst(0.3, 2200, 0.22 * vol, 'bandpass', 2, 0, 400);
        break;
      case 'beam':
        // Oracle : rayon balayé (scie qui tourne et descend).
        this.tone(1500 * pitch, 420 * pitch, 0.32, 'sawtooth', 0.16 * vol, pan, 0.01);
        this.noiseBurst(0.28, 4200, 0.2 * vol, 'bandpass', 3, pan, 1200);
        break;
      // -------------------------------------------- LANCE-CUIVRE (v1.25)
      case 'copperFire':
        // Fer chaud : claquement métallique sec, plus grave et plus cuivré qu'un revolver.
        this.noiseBurst(0.09, 1900 * pitch, 0.55 * vol, 'bandpass', 1.8, pan, 520);
        this.tone(260 * pitch, 92, 0.1, 'square', 0.32 * vol, pan);
        this.tone(1680 * pitch, 1240 * pitch, 0.16, 'triangle', 0.16 * vol, pan, 0.002);
        break;
      case 'copperDouble':
        // Double fer : deux départs décalés, plus larges et plus lourds.
        this.noiseBurst(0.13, 1700 * pitch, 0.7 * vol, 'bandpass', 1.5, pan, 420);
        this.tone(220 * pitch, 70, 0.16, 'square', 0.4 * vol, pan);
        this.tone(1500 * pitch, 1100 * pitch, 0.2, 'triangle', 0.18 * vol, pan, 0.002);
        this.tone(1320 * pitch, 980 * pitch, 0.2, 'triangle', 0.12 * vol, pan, 0.03);
        break;
      case 'copperCharge': {
        // Coulée : le canon chauffe, la note monte lentement puis tient.
        if (!this.ctx) return;
        const out = this.env(0.95, 0.2 * vol, 0.08);
        if (!out) return;
        const dest = this.panned(out, pan);
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(110 * pitch, t);
        osc.frequency.exponentialRampToValueAtTime(460 * pitch, t + 0.85);
        const f = this.ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.Q.value = 4;
        f.frequency.setValueAtTime(380, t);
        f.frequency.exponentialRampToValueAtTime(1800, t + 0.85);
        osc.connect(f);
        f.connect(dest);
        osc.start(t);
        osc.stop(t + 0.95);
        this.noiseBurst(0.85, 2800, 0.14 * vol, 'highpass', 1.5, pan, 5200);
        break;
      }
      case 'copperRelease':
        // Coulée : détonation lourde, souffle long, sifflement de métal surchauffé.
        this.noiseBurst(0.5, 1500, 0.85 * vol, 'lowpass', 0.8, pan, 110);
        this.tone(86 * pitch, 30, 0.55, 'sine', 0.95 * vol, pan);
        this.tone(420 * pitch, 110, 0.3, 'sawtooth', 0.22 * vol, pan);
        this.tone(2600 * pitch, 1700 * pitch, 0.4, 'triangle', 0.1 * vol, pan, 0.01);
        break;
      case 'copperLob':
        // Marée de fonte : toux sourde et creuse qui envoie le glob.
        this.tone(150 * pitch, 58, 0.22, 'sine', 0.5 * vol, pan);
        this.noiseBurst(0.2, 520, 0.42 * vol, 'lowpass', 1.3, pan, 180);
        this.tone(340 * pitch, 190, 0.12, 'triangle', 0.1 * vol, pan);
        break;
      case 'copperSplat':
        // Marée de fonte : éclaboussure de métal fondu et grésillement de la flaque.
        this.noiseBurst(0.42, 1100, 0.7 * vol, 'lowpass', 0.9, pan, 160);
        this.tone(120 * pitch, 44, 0.3, 'sine', 0.6 * vol, pan);
        this.noiseBurst(0.9, 3600, 0.22 * vol, 'highpass', 1.2, pan, 6200);
        break;
        break;
    }
    void this.lastListenerTime;
    void t;
  }

  startMusic(): void {
    if (!this.ctx) return;
    this.playing = true;
    this.paused = false;
    this.step = 0;
    this.nextStepTime = this.ctx.currentTime + 0.08;
    if (this.musicBus) this.musicBus.gain.setTargetAtTime(this.musicVolume * 0.55, this.ctx.currentTime, 0.2);
  }

  stopMusic(): void {
    this.playing = false;
  }

  setIntensity(value: number): void {
    this.intensity = clamp(value, 0, 1);
  }

  // Planificateur musical : appelé chaque frame, programme les pas à venir.
  update(): void {
    if (!this.playing || this.paused || !this.ctx) return;
    const ctx = this.ctx;
    const spb = 60 / this.bpm / 4;
    if (this.nextStepTime < ctx.currentTime) this.nextStepTime = ctx.currentTime + 0.02;
    while (this.nextStepTime < ctx.currentTime + 0.12) {
      this.scheduleStep(this.step, this.nextStepTime);
      this.step = (this.step + 1) % 16;
      this.nextStepTime += spb;
    }
  }

  private scheduleStep(step: number, time: number): void {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const layers = 1 + Math.round(this.intensity * 3); // 1 → 4 couches

    // Couche 1 : batterie industrielle.
    if (step % 4 === 0) this.kick(time);
    if (step === 4 || step === 12) this.snare(time);
    if (step % 2 === 1) this.hat(time, 0.035);
    if (layers >= 2 && step === 14) this.hat(time, 0.05);

    // Couche 2 : basse.
    if (layers >= 2) {
      const bassPattern = [0, 0, 0, 0, 3, 0, 0, 5, 0, 0, 0, 0, 3, 0, 7, 0];
      const semi = bassPattern[step];
      if (semi !== undefined) this.bass(time, 41.2 * Math.pow(2, semi / 12));
    }

    // Couche 3 : guitare saturée.
    if (layers >= 3 && (step === 0 || step === 6 || step === 10)) {
      this.guitar(time, step === 6 ? 82.4 : 61.7);
    }

    // Couche 4 : arpège métallique + percussion supplémentaire.
    if (layers >= 4) {
      const arp = [0, 7, 12, 3, 0, 10, 7, 12];
      this.lead(time, 164.8 * Math.pow(2, (arp[step % 8] ?? 0) / 12));
      if (step === 8) this.crash(time);
    }
  }

  private musicGain(dur: number, gain: number, attack = 0.005): GainNode | null {
    if (!this.ctx || !this.musicBus) return null;
    const g = this.ctx.createGain();
    const t = this.ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(this.musicBus);
    return g;
  }

  private kick(time: number): void {
    if (!this.ctx) return;
    const g = this.musicGain(0.24, 0.5);
    if (!g) return;
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(150, time);
    o.frequency.exponentialRampToValueAtTime(42, time + 0.2);
    o.connect(g);
    o.start(time);
    o.stop(time + 0.24);
  }

  private snare(time: number): void {
    if (!this.ctx || !this.noise || !this.musicBus) return;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.22, time + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1900;
    f.Q.value = 0.9;
    src.connect(f);
    f.connect(g);
    g.connect(this.musicBus);
    src.start(time);
    src.stop(time + 0.18);
  }

  private hat(time: number, gain: number): void {
    if (!this.ctx || !this.noise || !this.musicBus) return;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 8000;
    src.connect(f);
    f.connect(g);
    g.connect(this.musicBus);
    src.start(time);
    src.stop(time + 0.06);
  }

  private bass(time: number, freq: number): void {
    if (!this.ctx || !this.musicBus) return;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.22, time + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.2);
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = freq;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(900, time);
    f.frequency.exponentialRampToValueAtTime(180, time + 0.2);
    o.connect(f);
    f.connect(g);
    g.connect(this.musicBus);
    o.start(time);
    o.stop(time + 0.22);
  }

  private guitar(time: number, freq: number): void {
    if (!this.ctx || !this.musicBus) return;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.09, time + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.55);
    const shaper = this.ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i / 255) * 2 - 1;
      curve[i] = Math.tanh(x * 4);
    }
    shaper.curve = curve;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1800;
    shaper.connect(f);
    f.connect(g);
    g.connect(this.musicBus);
    for (const mult of [1, 1.5, 2]) {
      const o = this.ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = freq * mult;
      o.connect(shaper);
      o.start(time);
      o.stop(time + 0.6);
    }
  }

  private lead(time: number, freq: number): void {
    if (!this.ctx || !this.musicBus) return;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.035, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
    const o = this.ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = freq * 2;
    o.connect(g);
    g.connect(this.musicBus);
    o.start(time);
    o.stop(time + 0.14);
  }

  private crash(time: number): void {
    if (!this.ctx || !this.noise || !this.musicBus) return;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.1, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.7);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 5000;
    src.connect(f);
    f.connect(g);
    g.connect(this.musicBus);
    src.start(time);
    src.stop(time + 0.72);
  }

  dispose(): void {
    this.playing = false;
    const ctx = this.ctx;
    this.ctx = null;
    this.master = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.compressor = null;
    this.noise = null;
    if (ctx) {
      void ctx.close().catch(() => undefined);
    }
  }
}

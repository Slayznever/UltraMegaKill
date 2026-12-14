/* Procedural ambience + interface sound. No audio files, all WebAudio. */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export class HellAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.drone = null;
    this.enabled = false;
    this.started = false;
    this.volume = 0.5;
  }

  create() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
    return true;
  }

  buildDrone() {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.5;
    bus.connect(this.master);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 180;
    filter.Q.value = 1.2;
    filter.connect(bus);

    const freqs = [36.7, 55.0, 73.4, 110.0];
    const gains = [0.22, 0.13, 0.06, 0.03];
    const oscs = [];

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = gains[i];
      osc.connect(g);
      g.connect(filter);
      osc.start();
      oscs.push(osc);
    });

    // slow filter movement
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.045;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 70;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    oscs.push(lfo);

    // air / dust noise
    const len = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.015 * white) / 1.015;
      data[i] = last * 2.6;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const nf = ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = 420;
    nf.Q.value = 0.5;
    const ng = ctx.createGain();
    ng.gain.value = 0.045;
    noise.connect(nf);
    nf.connect(ng);
    ng.connect(bus);
    noise.start();

    this.drone = { bus, oscs, noise };
  }

  async start() {
    if (typeof window === 'undefined') return false;
    if (!this.ctx && !this.create()) return false;
    try {
      await this.ctx.resume();
    } catch (e) {
      return false;
    }
    if (!this.started) {
      this.buildDrone();
      this.started = true;
    }
    this.enabled = true;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.42 * this.volume, this.ctx.currentTime + 1.6);
    return true;
  }

  stop() {
    this.enabled = false;
    if (!this.ctx) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.7);
  }

  async toggle() {
    if (this.enabled) {
      this.stop();
      return false;
    }
    await this.start();
    return true;
  }

  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.ctx && this.enabled) {
      this.master.gain.linearRampToValueAtTime(0.42 * this.volume, this.ctx.currentTime + 0.3);
    }
  }

  /** Short interface sound. */
  blip(kind = 'tick') {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const g = ctx.createGain();
    g.connect(this.master);

    const mk = (freq, dur, type = 'square', vol = 0.05, slide = 0) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(freq, now);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), now + dur);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, now);
      env.gain.linearRampToValueAtTime(vol, now + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.connect(env);
      env.connect(g);
      o.start(now);
      o.stop(now + dur + 0.02);
    };

    switch (kind) {
      case 'tick':
        mk(880, 0.035, 'square', 0.028);
        break;
      case 'key':
        mk(1200 + Math.random() * 260, 0.018, 'square', 0.012);
        break;
      case 'hover':
        mk(160, 0.09, 'sine', 0.035);
        break;
      case 'confirm':
        mk(220, 0.16, 'triangle', 0.05);
        setTimeout(() => this.blip('tick'), 90);
        break;
      case 'error':
        mk(90, 0.3, 'sawtooth', 0.06, -40);
        break;
      case 'unlock':
        [330, 440, 660, 880].forEach((f, i) =>
          setTimeout(() => {
            if (!this.enabled) return;
            this.blip('tick');
          }, i * 80)
        );
        break;
      case 'glitch':
        mk(55, 0.24, 'sawtooth', 0.05, 400);
        break;
      default:
        mk(440, 0.04, 'square', 0.02);
    }
  }
}

export const sound = new HellAudio();

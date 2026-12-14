/* Procedural combat audio. Created only after a user gesture. */

export class GameAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.noiseBuffer = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(this.ctx.destination);

    const len = this.ctx.sampleRate * 1.2;
    this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    // low ambience
    const drone = this.ctx.createOscillator();
    drone.type = 'sawtooth';
    drone.frequency.value = 42;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 120;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.1;
    drone.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    drone.start();

    const wind = this.ctx.createBufferSource();
    wind.buffer = this.noiseBuffer;
    wind.loop = true;
    const wf = this.ctx.createBiquadFilter();
    wf.type = 'bandpass';
    wf.frequency.value = 300;
    wf.Q.value = 0.6;
    const wg = this.ctx.createGain();
    wg.gain.value = 0.035;
    wind.connect(wf);
    wf.connect(wg);
    wg.connect(this.master);
    wind.start();
  }

  setMuted(v) {
    this.muted = v;
    if (this.master) this.master.gain.value = v ? 0 : 0.55;
  }

  noise(dur, freq, q, vol) {
    if (!this.ctx || this.muted) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = q;
    const g = this.ctx.createGain();
    const now = this.ctx.currentTime;
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  tone(freq, dur, type, vol, slideTo = 0) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  shoot(kind) {
    if (kind === 'revolver') {
      this.noise(0.18, 900, 0.7, 0.5);
      this.tone(150, 0.12, 'square', 0.16, 50);
    } else if (kind === 'shotgun') {
      this.noise(0.34, 500, 0.5, 0.75);
      this.tone(90, 0.24, 'sawtooth', 0.22, 35);
    } else {
      this.noise(0.06, 2200, 2.2, 0.22);
      this.tone(700, 0.05, 'square', 0.06, 380);
    }
  }

  dryFire() {
    this.tone(180, 0.04, 'square', 0.07);
    this.noise(0.04, 1400, 3, 0.09);
  }

  reload() {
    if (!this.ctx) return;
    setTimeout(() => this.tone(420, 0.05, 'square', 0.06), 80);
    setTimeout(() => this.tone(300, 0.06, 'square', 0.07), 300);
  }

  hit() {
    this.noise(0.08, 1200, 1.2, 0.25);
    this.tone(260, 0.06, 'triangle', 0.09);
  }

  kill() {
    this.noise(0.3, 260, 0.7, 0.4);
    this.tone(120, 0.35, 'sawtooth', 0.12, 40);
  }

  hurt() {
    this.noise(0.22, 220, 0.8, 0.5);
    this.tone(70, 0.3, 'sine', 0.2, 40);
  }

  pickup() {
    this.tone(660, 0.08, 'sine', 0.10);
    setTimeout(() => this.tone(990, 0.1, 'sine', 0.08), 60);
  }

  melee() {
    this.noise(0.12, 340, 0.8, 0.35);
    this.tone(110, 0.12, 'square', 0.12, 50);
  }

  wave() {
    [110, 146, 196, 262].forEach((f, i) =>
      setTimeout(() => this.tone(f, 0.5, 'triangle', 0.10), i * 160)
    );
  }

  death() {
    this.tone(220, 1.4, 'sawtooth', 0.2, 30);
    this.noise(1.0, 180, 0.5, 0.25);
  }

  dispose() {
    if (!this.ctx) return;
    try {
      this.ctx.close();
    } catch (e) {
      /* already closed */
    }
    this.ctx = null;
    this.master = null;
  }
}

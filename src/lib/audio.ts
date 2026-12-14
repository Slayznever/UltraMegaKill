class AudioEngine {
  private ctx: AudioContext | null = null;
  enabled = true;

  setEnabled(value: boolean) {
    this.enabled = value;
  }

  private ensure(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private tone(freq: number, duration: number, type: OscillatorType, gain = 0.035, slide = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slide !== 0) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), now + duration);
    }
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(gain, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.tone(620, 0.05, 'square', 0.014);
  }

  hit() {
    this.tone(180, 0.09, 'square', 0.03, -80);
  }

  parry() {
    this.tone(740, 0.16, 'triangle', 0.04);
    window.setTimeout(() => this.tone(1110, 0.12, 'sine', 0.03), 55);
  }

  coin() {
    this.tone(1400, 0.09, 'sine', 0.03);
    window.setTimeout(() => this.tone(1900, 0.16, 'sine', 0.024), 70);
  }

  kill() {
    this.tone(120, 0.22, 'sawtooth', 0.035, -60);
  }

  slam() {
    this.tone(70, 0.28, 'sawtooth', 0.05, -20);
  }

  boom() {
    this.tone(48, 0.4, 'sawtooth', 0.06, -12);
  }

  ultra() {
    [220, 330, 440, 660, 880].forEach((f, i) => {
      window.setTimeout(() => this.tone(f, 0.3, 'triangle', 0.03), i * 90);
    });
  }

  layer(index: number) {
    const base = 190 - index * 12;
    this.tone(base, 0.5, 'sine', 0.035, -40);
    window.setTimeout(() => this.tone(base * 1.5, 0.7, 'triangle', 0.02), 110);
  }

  play(kind: string) {
    switch (kind) {
      case 'hit':
        this.hit();
        break;
      case 'parry':
        this.parry();
        break;
      case 'coin':
        this.coin();
        break;
      case 'kill':
        this.kill();
        break;
      case 'slam':
        this.slam();
        break;
      case 'boom':
        this.boom();
        break;
      case 'ultra':
        this.ultra();
        break;
      default:
        this.click();
    }
  }
}

export const audio = new AudioEngine();

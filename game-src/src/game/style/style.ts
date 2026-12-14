// Système de style : points, décroissance, rangs et note finale.
// Le rang ne touche jamais aux dégâts : il pilote le HUD, le son et la musique.

import { clamp } from '../engine/mathx';

export const STYLE_NAMES = [
  'DESTRUCTIVE',
  'CHAOTIC',
  'BRUTAL',
  'ANARCHIC',
  'SUPREME',
  'SSADISTIC',
  'SSSHITSTORM',
  'ULTRAKILL',
] as const;

export const STYLE_THRESHOLDS = [200, 300, 400, 500, 700, 850, 1000, 1500];

export class StyleSystem {
  points = 0;
  maxRankIndex = 0;
  maxPoints = 0;
  private idle = 0;
  private comboTimer = 0;
  private comboCount = 0;

  add(points: number, silent = false): void {
    this.points = Math.min(2200, this.points + points);
    this.maxPoints = Math.max(this.maxPoints, this.points);
    this.idle = 0;
    this.comboTimer = 4;
    this.comboCount++;
    this.maxRankIndex = Math.max(this.maxRankIndex, this.rankIndex);
    void silent;
  }

  get rankIndex(): number {
    let idx = 0;
    for (let i = 0; i < STYLE_THRESHOLDS.length; i++) {
      if (this.points >= STYLE_THRESHOLDS[i]!) idx = i;
    }
    return idx;
  }

  get rankName(): string {
    return STYLE_NAMES[this.rankIndex] ?? STYLE_NAMES[0];
  }

  // Fraction vers le rang suivant (0 → 1).
  get ratio(): number {
    const idx = this.rankIndex;
    const current = idx === 0 ? 0 : STYLE_THRESHOLDS[idx - 1]!;
    const next = STYLE_THRESHOLDS[idx] ?? STYLE_THRESHOLDS[STYLE_THRESHOLDS.length - 1]!;
    if (this.points >= 1500) return 1;
    return clamp((this.points - current) / Math.max(1, next - current), 0, 1);
  }

  get combo(): number {
    return this.comboCount;
  }

  intensity(): number {
    // 4 couches musicales réparties sur les rangs.
    return clamp(this.rankIndex / (STYLE_NAMES.length - 1), 0, 1);
  }

  update(dt: number): void {
    this.comboTimer -= dt;
    if (this.comboTimer <= 0) this.comboCount = 0;
    if (this.points <= 0) {
      this.points = 0;
      return;
    }
    this.idle += dt;
    if (this.idle > 2.4) {
      // La décroissance augmente avec le rang : camper ne paie pas.
      const rate = 26 + this.rankIndex * 34;
      this.points = Math.max(0, this.points - rate * dt);
    }
  }

  damagePenalty(): void {
    this.points *= 0.72;
    this.comboTimer = 0;
    this.comboCount = 0;
  }

  reset(): void {
    this.points = 0;
    this.maxRankIndex = 0;
    this.maxPoints = 0;
    this.idle = 0;
    this.comboTimer = 0;
    this.comboCount = 0;
  }
}

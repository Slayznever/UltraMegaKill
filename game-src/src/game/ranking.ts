// Rangs et notes : barème de score du Boss Rush / de la Survie / du Défi du jour,
// moyenne des notes de niveau et configuration Nouveau Jeu +.
// Module pur (aucun import du jeu) partagé par game.ts, enemies.ts et le guide.

export const NG_PLUS = { hp: 1.6, damage: 1.3, speed: 1.12, bossRate: 0.88, score: 1.25 };

export function gradeIndex(letter: string): number {
  return { P: 5, S: 4, A: 3, B: 2, C: 1, D: 0 }[letter] ?? 0;
}

export function avgLetter(avg: number): string {
  if (avg >= 3.6) return 'S';
  if (avg >= 2.6) return 'A';
  if (avg >= 1.6) return 'B';
  if (avg >= 0.8) return 'C';
  return 'D';
}

// Rangs du Boss Rush : barème par paliers de score (pas une moyenne de notes).
// Barème resserré : B dès 3 boss vaincus, A dès 6, S dès 11, P dès 19 (run sans NG+, hors bonus).
export const RUSH_GRADES: [string, number][] = [
  ['P', 150000],
  ['S', 65000],
  ['A', 30000],
  ['B', 12000],
];
export const RUSH_GRADE_NOTE = 'RANG DU RUN — C &lt; 12 000 · B ≥ 12 000 · A ≥ 30 000 · S ≥ 65 000 · P ≥ 150 000 PTS';

export function rushGrade(score: number): string {
  for (const [letter, min] of RUSH_GRADES) if (score >= min) return letter;
  return 'C';
}

export interface NextRushRank {
  rank: string;
  /** Score minimum du rang suivant. */
  min: number;
  /** Points restants pour l'atteindre depuis `score`. */
  points: number;
}

/** Rang suivant et points restants, ou null si le rang P (maximal) est déjà atteint. */
export function nextRushRank(score: number): NextRushRank | null {
  for (let i = RUSH_GRADES.length - 1; i >= 0; i--) {
    const [rank, min] = RUSH_GRADES[i]!;
    if (min > score) return { rank, min, points: min - score };
  }
  return null;
}

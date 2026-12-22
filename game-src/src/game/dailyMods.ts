// Modificateurs du défi du jour : définitions pures, importées par daily.ts (jeu)
// et par le guide (calculateur de rang) sans dépendance au reste du jeu.

export interface DailyMod {
  id: string;
  name: string;
  /** Multiplicateur des PV des boss (1 = normal). */
  hp: number;
  /** Multiplicateur de vitesse des boss (1 = normal). */
  speed: number;
  /** Multiplicateur de score (1 = normal). */
  score: number;
  /** Soin rendu par boss vaincu (1 = +40 PV, 0 = aucun). */
  heal: number;
}

/** Modificateur neutre (hors défi du jour) : aucun effet. */
export const NEUTRAL_MOD: DailyMod = { id: 'none', name: '', hp: 1, speed: 1, score: 1, heal: 1 };

export const DAILY_MODS: DailyMod[] = [
  { id: 'hp', name: 'COLOSSES — PV DES BOSS ×1,5', hp: 1.5, speed: 1, score: 1, heal: 1 },
  { id: 'speed', name: 'TURBO — VITESSE DES BOSS ×1,15', hp: 1, speed: 1.15, score: 1, heal: 1 },
  { id: 'score', name: 'RUÉE D’OR — SCORE ×2', hp: 1, speed: 1, score: 2, heal: 1 },
  { id: 'noheal', name: 'SOIF DE SANG — AUCUN SOIN DE BOSS', hp: 1, speed: 1, score: 1, heal: 0 },
];

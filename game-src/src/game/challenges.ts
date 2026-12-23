// Mutateurs de difficulté combinables et épreuves : définitions, multiplicateurs, sauvegarde.
// Module autonome (aucun import du jeu) pour être relu sans risque par settings.ts.

export type MutatorId = 'noheal' | 'fast' | 'enraged' | 'forced' | 'onelife';

export interface MutatorDef {
  id: MutatorId;
  name: string;
  /** Nom court pour les bandeaux du HUD. */
  short: string;
  desc: string;
  /** Multiplicateur de score en niveau normal. */
  mult: number;
  /** Multiplicateur de score en Boss Rush (une seule vie n'y ajoute rien : le Rush est déjà à une vie). */
  rushMult: number;
  /** Multiplicateur de score en Survie (déjà à une vie, et aucun boss à enrager). */
  survivalMult: number;
}

export const MUTATORS: MutatorDef[] = [
  {
    id: 'noheal',
    name: 'PAS DE SOIN',
    short: 'SANS SOIN',
    desc: 'Aucun soin : ni sang, ni élimination, ni checkpoint, ni boss vaincu.',
    mult: 1.25,
    rushMult: 1.25,
    survivalMult: 1.25,
  },
  {
    id: 'fast',
    name: 'ENNEMIS RAPIDES',
    short: 'RAPIDES',
    desc: 'Ennemis et boss se déplacent 25 % plus vite.',
    mult: 1.25,
    rushMult: 1.25,
    survivalMult: 1.25,
  },
  {
    id: 'enraged',
    name: 'BOSS ENRAGÉS',
    short: 'ENRAGÉS',
    desc: 'Les boss s’enragent dès le début de la phase 2 et frappent plus vite.',
    mult: 1.3,
    rushMult: 1.3,
    survivalMult: 1,
  },
  {
    id: 'forced',
    name: 'ARME IMPOSÉE',
    short: 'ARME AU SORT',
    desc: 'Une famille d’arme tirée au sort au départ (6 familles) est verrouillée pour la partie ; seul le bras (F) reste libre.',
    mult: 1.3,
    rushMult: 1.3,
    survivalMult: 1.3,
  },
  {
    id: 'onelife',
    name: 'UNE SEULE VIE',
    short: '1 VIE',
    desc: 'La mort met fin au niveau, sans respawn (sans effet en Boss Rush ni en Survie, déjà à une vie).',
    mult: 1.5,
    rushMult: 1,
    survivalMult: 1,
  },
];

const MUTATORS_KEY = 'bloodisfuel.mutators.v1';

// Effets réels des mutateurs en jeu (source unique partagée avec l'orchestrateur).
export const MUTATOR_EFFECTS = {
  /** « Ennemis rapides » : vitesse de déplacement des ennemis et des boss. */
  fastSpeed: 1.25,
  /** « Boss enragés » : cadence des attaques de boss (plus petit = plus rapide). */
  enragedBossRate: 0.86,
  /** « Boss enragés » : fraction de PV en phase 2 où le boss s'enrage (0,2 par défaut). */
  enragedAt: 0.55,
  /** « Arme imposée » : nombre de familles d'armes dans le tirage (0 = revolver … 5 = ARC, 6 = LANCE-CUIVRE). */
  forcedFamilyCount: 7,
} as const;

// Tirage au sort de la famille d'arme imposée (0..6) : effectué au début de chaque partie.
export function rollForcedFamily(rng: () => number = Math.random): number {
  return Math.min(MUTATOR_EFFECTS.forcedFamilyCount - 1, Math.max(0, Math.floor(rng() * MUTATOR_EFFECTS.forcedFamilyCount)));
}

export function mutatorDef(id: MutatorId): MutatorDef {
  return MUTATORS.find((m) => m.id === id) ?? MUTATORS[0]!;
}

// Noms courts des mutateurs actifs, pour les bandeaux du HUD et les notes de fin.
// `forcedName` remplace « ARME AU SORT » par le nom de la famille tirée au sort.
export function mutatorShortList(ids: MutatorId[], sep = ' + ', forcedName?: string): string {
  return ids.map((id) => (id === 'forced' && forcedName ? forcedName : mutatorDef(id).short)).join(sep);
}

function isMutatorId(v: unknown): v is MutatorId {
  return typeof v === 'string' && MUTATORS.some((m) => m.id === v);
}

// Lecture défensive : accepte une liste d'ids ou un objet { active: [...] }, ignore l'inconnu.
export function loadMutators(): MutatorId[] {
  try {
    const raw = localStorage.getItem(MUTATORS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    const list = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray((parsed as { active?: unknown }).active)
        ? ((parsed as { active: unknown[] }).active)
        : [];
    const out: MutatorId[] = [];
    for (const v of list) {
      if (isMutatorId(v) && !out.includes(v)) out.push(v);
    }
    return out;
  } catch {
    return [];
  }
}

export function saveMutators(ids: MutatorId[]): void {
  try {
    localStorage.setItem(MUTATORS_KEY, JSON.stringify({ active: ids }));
  } catch {
    // Stockage bloqué : la sélection reste en mémoire.
  }
}

// Multiplicateur de score combiné (produit des mutateurs actifs, arrondi à 2 décimales).
// `rush` et `survival` choisissent la colonne de multiplicateurs du mode (voir MutatorDef).
export function mutatorMultiplier(ids: MutatorId[], rush = false, survival = false): number {
  let mul = 1;
  for (const id of ids) {
    const def = MUTATORS.find((m) => m.id === id);
    if (def) mul *= survival ? def.survivalMult : rush ? def.rushMult : def.mult;
  }
  return Math.round(mul * 100) / 100;
}

// ---------------------------------------------------------------- Épreuves
export type TrialId = 'untouched' | 'speed' | 'melee';

export interface TrialDef {
  id: TrialId;
  name: string;
  short: string;
  icon: string;
  desc: string;
}

export const TRIALS: TrialDef[] = [
  {
    id: 'untouched',
    name: 'SANS ÊTRE TOUCHÉ',
    short: 'INTACT',
    icon: '◎',
    desc: 'Termine le niveau sans encaisser un seul coup.',
  },
  {
    id: 'speed',
    name: 'CONTRE LA MONTRE',
    short: 'CHRONO',
    icon: '◷',
    desc: 'Termine le niveau avant le temps cible.',
  },
  {
    id: 'melee',
    name: 'CORPS À CORPS',
    short: 'MÊLÉE',
    icon: '✊',
    desc: 'Termine le niveau avec le bras seulement, aucune arme à feu.',
  },
];

export const TRIALS_KEY = 'bloodisfuel.trials.v1';

export function trialDef(id: TrialId): TrialDef {
  return TRIALS.find((t) => t.id === id) ?? TRIALS[0]!;
}

// Temps cible de l'épreuve « contre la montre » : le seuil du record S du niveau (110 s + 10 s par niveau).
export function trialTargetTime(level: number): number {
  const slot = ((level % 10) + 10) % 10;
  return 110 + slot * 10;
}

export interface TrialsState {
  done: Record<TrialId, boolean>;
  wins: Record<TrialId, number>;
  /** Meilleur temps de réussite par épreuve et par niveau (clé = index du niveau). */
  best: Record<TrialId, Record<string, number>>;
}

export function emptyTrials(): TrialsState {
  return {
    done: { untouched: false, speed: false, melee: false },
    wins: { untouched: 0, speed: 0, melee: 0 },
    best: { untouched: {}, speed: {}, melee: {} },
  };
}

export function loadTrials(): TrialsState {
  const empty = emptyTrials();
  try {
    const raw = localStorage.getItem(TRIALS_KEY);
    if (!raw) return empty;
    const p = JSON.parse(raw) as Partial<TrialsState>;
    const out = emptyTrials();
    const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.floor(v)) : 0);
    if (p.wins && typeof p.wins === 'object') {
      for (const t of TRIALS) {
        const w = num((p.wins as Record<string, unknown>)[t.id]);
        out.wins[t.id] = w;
        out.done[t.id] = w > 0 || Boolean(p.done && typeof p.done === 'object' && (p.done as Record<string, unknown>)[t.id] === true);
      }
    } else if (p.done && typeof p.done === 'object') {
      for (const t of TRIALS) out.done[t.id] = (p.done as Record<string, unknown>)[t.id] === true;
    }
    if (p.best && typeof p.best === 'object') {
      for (const t of TRIALS) {
        const map = (p.best as Record<string, unknown>)[t.id];
        if (!map || typeof map !== 'object') continue;
        for (const [k, v] of Object.entries(map as Record<string, unknown>)) {
          if (!/^\d+$/.test(k)) continue;
          if (typeof v === 'number' && Number.isFinite(v) && v > 0) out.best[t.id][k] = v;
        }
      }
    }
    return out;
  } catch {
    return empty;
  }
}

export function saveTrials(state: TrialsState): void {
  try {
    localStorage.setItem(TRIALS_KEY, JSON.stringify(state));
  } catch {
    // Stockage bloqué : les réussites restent en mémoire.
  }
}

export function trialsDoneCount(state: TrialsState): number {
  return TRIALS.filter((t) => state.done[t.id]).length;
}

// Enregistre une épreuve terminée (réussie ou non) : réussite, compteur de victoires et meilleur temps.
export function recordTrial(
  state: TrialsState,
  trial: TrialId,
  level: number,
  time: number,
  success: boolean,
): { state: TrialsState; firstWin: boolean; newBest: boolean; best: number } {
  const key = String(level);
  const prevBest = state.best[trial][key] ?? 0;
  const wins = { ...state.wins };
  const done = { ...state.done };
  const bestMap = { ...state.best[trial] };
  const firstWin = success && !done[trial];
  let newBest = false;
  if (success) {
    wins[trial] = wins[trial] + 1;
    done[trial] = true;
    if (prevBest === 0 || time < prevBest) {
      bestMap[key] = time;
      newBest = true;
    }
  }
  const next: TrialsState = {
    done,
    wins,
    best: { ...state.best, [trial]: bestMap },
  };
  return { state: next, firstWin, newBest, best: bestMap[key] ?? prevBest };
}


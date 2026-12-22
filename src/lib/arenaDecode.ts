// Décodage pur d'un code court d'arène personnalisée, partagé par la page de référence.
import {
  ARENA_BOSSES,
  ARENA_WILDCARD,
  parseArenaCode,
  resolveArena,
} from '../../game-src/src/game/arena';
import { MUTATORS, mutatorMultiplier, type MutatorDef } from '../../game-src/src/game/challenges';

export interface DecodedArena {
  code: string;
  seed: number;
  count: number;
  bosses: { order: number; level: number; code: string; name: string; wildcard: boolean }[];
  mutators: MutatorDef[];
  mult: number;
}

/** Code court → arène résolue (boss dans l'ordre, emplacements aléatoires tirés, mutateurs). */
export function decodeArena(raw: string): DecodedArena | null {
  const parsed = parseArenaCode(raw);
  if (!parsed) return null;
  const plan = resolveArena(parsed.seed, parsed.slots, parsed.mutators);
  return {
    code: plan.code,
    seed: plan.seed,
    count: plan.total,
    bosses: plan.bosses.map((level, index) => {
      const boss = ARENA_BOSSES[level];
      return {
        order: index + 1,
        level,
        code: boss?.code ?? '—',
        name: boss?.name ?? '—',
        wildcard: plan.slots[index] === ARENA_WILDCARD,
      };
    }),
    mutators: MUTATORS.filter((mutator) => plan.mutators.includes(mutator.id)),
    mult: mutatorMultiplier(plan.mutators, true),
  };
}

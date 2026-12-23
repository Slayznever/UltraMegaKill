// Boss de salle (v1.26) : lus dans game-src/src/game/bossData.ts (ROOM_BOSSES), joués par
// enemies.ts (type 'salle', aiSalle) et affichés par game.ts (updateRoomBoss / onRoomBossKilled).
import { ROOM_BOSSES, ATTACK_TYPE_LABELS, roomBossForLevel, type RoomBossDef } from '../../game-src/src/game/bossData';

export { ROOM_BOSSES, ATTACK_TYPE_LABELS, roomBossForLevel };
export type { RoomBossDef };

export const ROOM_BOSS_SOURCE = 'game-src/src/game/bossData.ts (ROOM_BOSSES) + game-src/src/game/enemies/enemies.ts (aiSalle)';

/** Code lisible d'un niveau (« 4-05 », « 7-06 ») depuis son index 0..69. */
export function roomBossLevelCode(level: number): string {
  return `${Math.floor(level / 10) + 1}-${String((level % 10) + 1).padStart(2, '0')}`;
}

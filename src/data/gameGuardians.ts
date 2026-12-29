// Les 29 gardiens de salle : uniquement ce que game-src contient déjà.
// Les 30 gardiens de salle : uniquement ce que game-src contient déjà.
// bossData.ts (ROOM_BOSSES) : nom, surnom, chapitre, niveau, PV, type d’attaque, attaques, récompense.
// levels.ts (LEVEL_META, CHAPTERS) : code et nom du niveau, nom du chapitre.
import { CHAPTERS, LEVEL_META } from '../../game-src/src/game/levels';
import { ATTACK_TYPE_LABELS, ROOM_BOSSES, type RoomBossAttack, type RoomBossDef } from '../../game-src/src/game/bossData';

export { ATTACK_TYPE_LABELS };
export type { RoomBossAttack, RoomBossDef };

export interface GuardianRow {
  /** Identifiant bossData.ts, utilisé dans le lien profond #gardien-<id>. */
  id: string;
  /** Rang dans ROOM_BOSSES (1 à 30). */
  order: number;
  name: string;
  subtitle: string;
  /** Numéro de chapitre affiché (1 à 7) et son nom (levels.ts, CHAPTERS). */
  chapter: number;
  chapterName: string;
  /** Code du niveau (« 7-04 »), son nom et son sous-titre (levels.ts, LEVEL_META). */
  levelCode: string;
  levelName: string;
  levelSubtitle: string;
  /** Niveau en clair : « 7-04 LE PONT DE LAMES ». */
  levelLabel: string;
  hp: number;
  attackType: string;
  attackTypeLabel: string;
  attackTypeLabels: string[];
  attackSummary: string;
  attacks: RoomBossAttack[];
  rewardText: string;
}

export const GUARDIAN_SOURCE =
  'game-src/src/game/bossData.ts (ROOM_BOSSES) et game-src/src/game/levels.ts (LEVEL_META, CHAPTERS)';

const levelCode = (level: number): string => `${Math.floor(level / 10) + 1}-${String((level % 10) + 1).padStart(2, '0')}`;

export const GUARDIANS: GuardianRow[] = ROOM_BOSSES.map((def, index) => {
  const meta = LEVEL_META[def.level];
  const code = levelCode(def.level);
  const levelName = meta?.name ?? '';
  return {
    id: def.id,
    order: index + 1,
    name: def.name,
    subtitle: def.subtitle,
    chapter: def.chapter + 1,
    chapterName: CHAPTERS[def.chapter]?.name ?? `CHAPITRE ${def.chapter + 1}`,
    levelCode: code,
    levelName,
    levelSubtitle: meta?.subtitle ?? '',
    levelLabel: `${code} ${levelName}`.trim(),
    hp: def.hp,
    attackType: def.attackType,
    attackTypeLabel: ATTACK_TYPE_LABELS[def.attackType],
    attackTypeLabels: def.attackTypes.map((type) => ATTACK_TYPE_LABELS[type]),
    attackSummary: def.attackSummary,
    attacks: def.attacks,
    rewardText: def.rewardText,
  };
});

export const GUARDIAN_COUNT = GUARDIANS.length;

export const GUARDIANS_BY_ID = new Map(GUARDIANS.map((row) => [row.id, row]));

/** Texte normalisé pour la recherche locale et l’index du site. */
export const guardianHaystack = (row: GuardianRow): string =>
  [
    row.name,
    row.subtitle,
    `chapitre ${row.chapter}`,
    row.chapterName,
    row.levelCode,
    row.levelName,
    row.levelSubtitle,
    `${row.hp} pv`,
    row.attackTypeLabel,
    row.attackTypeLabels.join(' '),
    row.rewardText,
    ...row.attacks.flatMap((attack) => [attack.name, attack.text]),
  ].join(' ');

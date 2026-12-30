/**
 * Build the « LES ATTAQUES » table of the guide from the real game source.
 *
 * Reads, in game-src:
 *  - src/game/bossData.ts: ROOM_BOSSES (the 41 room guardians), each entry's `attacks`
 *    (name, windup, damage, text) and its dominant `attackType`; ATTACK_TYPE_LABELS;
 *    also checks that the 70 level bosses (bossForLevel(0..69)) have no `attacks` table.
 *  - src/game/levels.ts: LEVEL_META (level code, name) and CHAPTERS (chapter name).
 *
 * No value is copied by hand and no attack is invented: only name, windup, damage and text
 * that exist in ROOM_BOSSES are written. Output: src/data/gameAttacks.ts (committed).
 *
 * Usage: node scripts/generate-attacks.mjs
 */
import { build } from 'esbuild';
import { writeFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const OUT = join(ROOT, 'src', 'data', 'gameAttacks.ts');
const tmp = join(tmpdir(), `umk-attacks-${process.pid}.mjs`);

const entry = `
import { ROOM_BOSSES, ATTACK_TYPE_LABELS, bossForLevel } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'bossData.ts'))};
import { LEVEL_META, CHAPTERS } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'levels.ts'))};
const levelBosses = LEVEL_META.map((meta) => {
  const def = bossForLevel(meta.index);
  return { index: meta.index, name: def.name, kind: def.kind, hasAttacksTable: Array.isArray(def.attacks) };
});
export const out = { roomBosses: ROOM_BOSSES, labels: ATTACK_TYPE_LABELS, levelMeta: LEVEL_META, chapters: CHAPTERS, levelBosses };
`;

await build({
  stdin: { contents: entry, resolveDir: ROOT, loader: 'ts' },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: tmp,
  logLevel: 'warning',
});
const { out } = await import(pathToFileURL(tmp).href);
unlinkSync(tmp);

const slugify = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const levelCode = (level) => `${Math.floor(level / 10) + 1}-${String((level % 10) + 1).padStart(2, '0')}`;
const fr = (value) => String(value).replace('.', ',');

const rows = [];
for (const def of out.roomBosses) {
  const meta = out.levelMeta[def.level];
  const code = levelCode(def.level);
  const chapter = def.chapter + 1;
  const chapterName = out.chapters[def.chapter]?.name ?? `CHAPITRE ${chapter}`;
  const levelName = meta?.name ?? '';
  for (const attack of def.attacks) {
    rows.push({
      slug: `${def.id}-${slugify(attack.name)}`,
      anchor: `attaque-${def.id}-${slugify(attack.name)}`,
      name: attack.name,
      windup: attack.windup,
      damage: attack.damage,
      text: attack.text,
      type: def.attackType,
      typeLabel: out.labels[def.attackType],
      ownerKind: 'gardien',
      ownerId: def.id,
      ownerName: def.name,
      ownerOrder: out.roomBosses.indexOf(def) + 1,
      chapter,
      chapterName,
      levelIndex: def.level,
      levelCode: code,
      levelName,
    });
  }
}

const seen = new Set();
for (const row of rows) {
  if (seen.has(row.slug)) throw new Error(`Ancre d’attaque en double : ${row.slug}`);
  seen.add(row.slug);
}

const levelBosses = out.levelBosses;
const levelBossAttacks = levelBosses.filter((boss) => boss.hasAttacksTable).length;
const maxWindup = Math.max(...rows.map((row) => row.windup));
const maxDamage = Math.max(...rows.map((row) => row.damage));
const longest = rows.filter((row) => row.windup === maxWindup);
const hardest = rows.filter((row) => row.damage === maxDamage);

const perGuardian = out.roomBosses.map((def, index) => ({
  id: def.id,
  order: index + 1,
  name: def.name,
  levelCode: levelCode(def.level),
  count: def.attacks.length,
  attacks: def.attacks.map((attack) => attack.name),
}));

const chapterCounts = {};
for (const row of rows) chapterCounts[row.chapter] = (chapterCounts[row.chapter] ?? 0) + 1;
const typeCounts = {};
for (const row of rows) typeCounts[row.type] = (typeCounts[row.type] ?? 0) + 1;

const stats = {
  total: rows.length,
  guardians: out.roomBosses.length,
  guardiansWithAttacks: perGuardian.filter((row) => row.count > 0).length,
  guardiansWithOne: perGuardian.filter((row) => row.count === 1).length,
  guardiansWithTwo: perGuardian.filter((row) => row.count === 2).length,
  guardiansWithThree: perGuardian.filter((row) => row.count === 3).length,
  levelBosses: levelBosses.length,
  levelBossesWithAttacksTable: levelBossAttacks,
  levelBossAttacks: 0,
  chapters: Object.keys(chapterCounts).length,
  chapterCounts,
  typeCounts,
  maxWindup,
  maxDamage,
};
const extremes = {
  maxWindup,
  longest: longest.map((row) => ({ slug: row.slug, name: row.name, ownerName: row.ownerName, ownerId: row.ownerId, levelCode: row.levelCode, levelName: row.levelName, windup: row.windup, damage: row.damage })),
  maxDamage,
  hardest: hardest.map((row) => ({ slug: row.slug, name: row.name, ownerName: row.ownerName, ownerId: row.ownerId, levelCode: row.levelCode, levelName: row.levelName, windup: row.windup, damage: row.damage })),
};

const body = `// Table « LES ATTAQUES » lue dans game-src par scripts/generate-attacks.mjs.
// Source : game-src/src/game/bossData.ts (ROOM_BOSSES, tableau attacks de chaque gardien ;
// ATTACK_TYPE_LABELS) et game-src/src/game/levels.ts (LEVEL_META, CHAPTERS).
// Les 70 boss de niveau n’ont pas de tableau attacks nommé de la même façon dans bossData.ts :
// aucune de leurs attaques n’est recopiée ici. Ne rien modifier à la main : relancer le script.
// Usage : node scripts/generate-attacks.mjs

export interface GameAttackRow {
  /** Identifiant unique de l’attaque, utilisé dans l’ancre #attaque-<slug>. */
  slug: string;
  /** Ancre complète (#attaque-<slug>). */
  anchor: string;
  /** Nom de l’attaque tel qu’écrit dans ROOM_BOSSES (FENDRE, RUÉE, LE JET DE BRAISES…). */
  name: string;
  /** Télégraphe en secondes (champ windup de ROOM_BOSSES.attacks). */
  windup: number;
  /** Dégâts (champ damage de ROOM_BOSSES.attacks). */
  damage: number;
  /** Texte de l’attaque (champ text de ROOM_BOSSES.attacks). */
  text: string;
  /** Type d’attaque dominant du gardien (champ attackType de ROOM_BOSSES). */
  type: string;
  /** Libellé affichable du type (ATTACK_TYPE_LABELS de bossData.ts). */
  typeLabel: string;
  ownerKind: 'gardien';
  /** Identifiant du gardien (ROOM_BOSSES.id), utilisé dans #gardien-<id>. */
  ownerId: string;
  ownerName: string;
  /** Rang du gardien dans ROOM_BOSSES (1 à ${out.roomBosses.length}). */
  ownerOrder: number;
  /** Numéro de chapitre affiché (1 à 7). */
  chapter: number;
  chapterName: string;
  levelIndex: number;
  /** Code du niveau (« 7-01 »). */
  levelCode: string;
  levelName: string;
}

export const GAME_ATTACKS_SOURCE =
  'game-src/src/game/bossData.ts (ROOM_BOSSES, tableau attacks des ${out.roomBosses.length} gardiens de salle ; ATTACK_TYPE_LABELS) et game-src/src/game/levels.ts (LEVEL_META, CHAPTERS)';

export const GAME_ATTACKS: GameAttackRow[] = ${JSON.stringify(rows, null, 2)};

export const GAME_ATTACKS_GUARDIANS = ${JSON.stringify(perGuardian, null, 2)};

export const GAME_ATTACKS_STATS = ${JSON.stringify(stats, null, 2)};

export const GAME_ATTACKS_EXTREMES = ${JSON.stringify(extremes, null, 2)};
`;

writeFileSync(OUT, body, 'utf8');
console.log(`Wrote ${OUT}: ${rows.length} attacks from ${out.roomBosses.length} guardians; level bosses with attacks table: ${levelBossAttacks}/${levelBosses.length}`);
console.log(`max windup ${maxWindup} s (${longest.map((r) => `${r.name} ${r.ownerName} ${r.levelCode}`).join(', ')})`);
console.log(`max damage ${maxDamage} (${hardest.map((r) => `${r.name} ${r.ownerName} ${r.levelCode}`).join(', ')})`);
console.log(`per guardian: ${perGuardian.map((g) => `${g.name} ${g.count}`).join(' · ')}`);

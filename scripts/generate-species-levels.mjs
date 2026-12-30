/**
 * Build the "where to find each species" table of the guide from the real game source.
 *
 * Reads, in game-src:
 *  - src/game/level/level.ts: generatedSpawns(level), the V14x/V15x/V16x/V17x forced maps
 *    (V146_FORCED ... V172_FORCED_GLU_VOUTE) and LEVEL_META from levels.ts. level.ts imports three.js,
 *    so it is bundled with esbuild and three replaced by a tiny stub (same trick as
 *    scripts/generate-layouts.mjs).
 *  - src/game/game.ts: HANDCRAFTED_SPAWNS (historical zones), HARDCODED_EXTRAS (hard presences)
 *    and survivalPool(wave) (Survie wave thresholds). Those top-level constants/functions are
 *    plain TypeScript literals: they are extracted from the source text and evaluated as-is,
 *    without importing game.ts (which pulls the whole renderer).
 *  - src/game/enemyRoster.ts: the 157 species (name, hp) through the guide's own gameRoster data.
 *
 * Output: src/data/gameSpeciesLevels.ts (committed).
 *
 * Usage: node scripts/generate-species-levels.mjs
 */
import { build, transformSync } from 'esbuild';
import { writeFileSync, readFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const LEVEL_TS = join(ROOT, 'game-src', 'src', 'game', 'level', 'level.ts');
const GAME_TS = join(ROOT, 'game-src', 'src', 'game', 'game.ts');
const OUT = join(ROOT, 'src', 'data', 'gameSpeciesLevels.ts');

const THREE_NAMES = [
  'AdditiveBlending', 'BoxGeometry', 'BufferAttribute', 'BufferGeometry', 'CanvasTexture', 'CircleGeometry',
  'ConeGeometry', 'CylinderGeometry', 'DoubleSide', 'DynamicDrawUsage', 'Euler', 'Float32BufferAttribute', 'Group',
  'IcosahedronGeometry', 'InstancedBufferAttribute', 'InstancedMesh', 'InterleavedBuffer', 'InterleavedBufferAttribute',
  'LinearFilter', 'Material', 'Matrix4', 'Mesh', 'MeshBasicMaterial', 'MeshLambertMaterial', 'MeshStandardMaterial',
  'NormalBlending', 'Object3D', 'OctahedronGeometry', 'PlaneGeometry', 'PointLight', 'QuadraticBezierCurve3',
  'Quaternion', 'RingGeometry', 'SRGBColorSpace', 'Scene', 'Sprite', 'SpriteMaterial', 'TorusGeometry',
  'TriangleFanDrawMode', 'TriangleStripDrawMode', 'TrianglesDrawMode', 'TubeGeometry', 'Vector3',
];
const stub = THREE_NAMES.map(
  (name) =>
    name === 'Vector3'
      ? 'export class Vector3 { constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; } set(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; return this; } }'
      : `export class ${name} { constructor() {} }`,
).join('\n');

const levelSrcText = readFileSync(LEVEL_TS, 'utf8');
// Names of the top-level forced maps, read from the source; the plugin exports them so esbuild
// evaluates the real maps (after every patch and transform the module applies).
const FORCED_NAMES = [...levelSrcText.matchAll(/const (V\d+_FORCED(?:_[A-Z0-9]+)?)\b/g)].map((m) => m[1]);
const EXPORTED = ['generatedSpawns', 'CHAPTER_POOLS', ...new Set(FORCED_NAMES)];

const tmp = join(tmpdir(), `umk-species-${process.pid}.mjs`);
const entry = `
import { ${EXPORTED.join(', ')} } from ${JSON.stringify(LEVEL_TS)};
import { LEVEL_META } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'levels.ts'))};
import { ENEMY_ROSTER_BY_TYPE } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'enemyRoster.ts'))};
export const spawns = LEVEL_META.map((meta) => {
  const ch = Math.floor(meta.index / 10);
  const n = meta.index % 10;
  const stage = Math.max(0, Math.min(4, Math.floor((n - 1) / 2)));
  const pool = n === 0 ? [] : (CHAPTER_POOLS[ch]?.[stage] ?? []);
  return {
    index: meta.index,
    code: meta.code,
    chapter: meta.chapter,
    name: meta.name,
    pool: [...new Set(pool)],
    list: generatedSpawns(meta.index).map((s) => s.type),
    newcomer: Object.fromEntries(pool.map((t) => [t, ENEMY_ROSTER_BY_TYPE[t]?.newcomer === true])),
  };
});
export const forcedMaps = { ${[...new Set(FORCED_NAMES)].map((n) => `${n}: ${n}`).join(', ')} };
`;
await build({
  stdin: { contents: entry, resolveDir: ROOT, loader: 'ts' },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: tmp,
  logLevel: 'warning',
  plugins: [
    {
      name: 'three-stub',
      setup(b) {
        b.onResolve({ filter: /level[\\/]level\.ts$/ }, () => ({ path: 'level-src', namespace: 'level-src' }));
        b.onLoad({ filter: /^level-src$/, namespace: 'level-src' }, () => ({
          contents: `${levelSrcText}\nexport { CHAPTER_POOLS, ${[...new Set(FORCED_NAMES)].join(', ')} };\n`,
          loader: 'ts',
          resolveDir: join(ROOT, 'game-src', 'src', 'game', 'level'),
        }));
        b.onResolve({ filter: /^three$/ }, () => ({ path: 'three-stub', namespace: 'stub' }));
        b.onResolve({ filter: /^three\/examples\/jsm\/utils\/BufferGeometryUtils\.js$/ }, () => ({ path: 'three-utils-stub', namespace: 'stub' }));
        b.onLoad({ filter: /^three-stub$/, namespace: 'stub' }, () => ({ contents: stub, loader: 'js' }));
        b.onLoad({ filter: /^three-utils-stub$/, namespace: 'stub' }, () => ({ contents: 'export function mergeGeometries(list) { return list && list[0]; }', loader: 'js' }));
      },
    },
  ],
});
const { spawns: generated, forcedMaps } = await import(pathToFileURL(tmp).href);
unlinkSync(tmp);

// ---------- game.ts : plain literals and one pure function, extracted from the source ----------
const gameSrc = readFileSync(GAME_TS, 'utf8');

/** Extract `const NAME[: type] = <literal>;` by brace matching. */
function extractObject(src, name) {
  const m = new RegExp(`const ${name}\\b[^=]*=\\s*\\{`).exec(src);
  if (!m) throw new Error(`${name} introuvable dans game.ts`);
  let i = m.index + m[0].length - 1;
  let depth = 0;
  let inStr = null;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (inStr) {
      if (c === '\\') j++;
      else if (c === inStr) inStr = null;
      continue;
    }
    if (c === "'" || c === '"' || c === '`') { inStr = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return new Function(`return (${src.slice(i, j + 1)})`)(); }
  }
  throw new Error(`${name} non fermé`);
}

/** Extract `function survivalPool(wave: number): EnemyType[] { ... }` and strip its types. */
function extractSurvivalPool(src) {
  const start = src.indexOf('function survivalPool(wave: number): EnemyType[] {');
  if (start < 0) throw new Error('survivalPool introuvable dans game.ts');
  const end = src.indexOf('\n}\n', start);
  if (end < 0) throw new Error('survivalPool non fermé');
  const fnSrc = src.slice(start, end + 2);
  const js = transformSync(fnSrc, { loader: 'ts' }).code;
  return new Function(`${js}; return survivalPool;`)();
}

const HANDCRAFTED_SPAWNS = extractObject(gameSrc, 'HANDCRAFTED_SPAWNS');
const HARDCODED_EXTRAS = extractObject(gameSrc, 'HARDCODED_EXTRAS');
const survivalPool = extractSurvivalPool(gameSrc);

// ---------- level.ts : forced maps (V146_FORCED ... V172_FORCED_GLU_VOUTE) and pools, via the bundle ----------
if (Object.keys(forcedMaps).length < 20) throw new Error(`Cartes forcées incomplètes : ${Object.keys(forcedMaps).join(', ')}`);

// ---------- species list from the guide's roster data (read from enemyRoster.ts) ----------
// gameRoster.ts is TypeScript and imports a .ts file: bundle it the same way instead.
const tmpRoster = join(tmpdir(), `umk-roster-${process.pid}.mjs`);
await build({
  stdin: { contents: `export { ENEMY_ROSTER } from ${JSON.stringify(join(ROOT, 'src', 'data', 'gameRoster.ts'))};`, resolveDir: ROOT, loader: 'ts' },
  bundle: true, format: 'esm', platform: 'node', outfile: tmpRoster, logLevel: 'warning',
});
const { ENEMY_ROSTER } = await import(pathToFileURL(tmpRoster).href);
unlinkSync(tmpRoster);

// ---------- spawnsForLevel, exact copy of game.ts logic (types only matter) ----------
function spawnsForLevel(level) {
  const handcrafted = HANDCRAFTED_SPAWNS[level];
  if (handcrafted) return handcrafted.map((s) => ({ type: s.type, source: 'handcrafted' }));
  const base = generated.find((g) => g.index === level).list.map((type) => ({ type, source: 'generated' }));
  const extras = HARDCODED_EXTRAS[level];
  if (extras) for (const e of extras) base.push({ type: e.type, source: 'extra' });
  return base;
}

// Forced map levels by type.
const forcedByType = {};
for (const [name, map] of Object.entries(forcedMaps)) {
  for (const [levelStr, type] of Object.entries(map)) {
    const level = Number(levelStr);
    (forcedByType[type] ??= new Map());
    if (!forcedByType[type].has(level)) forcedByType[type].set(level, []);
    forcedByType[type].get(level).push(name);
  }
}
const hardByType = {}; // HARDCODED_EXTRAS + HANDCRAFTED_SPAWNS (fixed lists)
for (const [levelStr, list] of Object.entries(HARDCODED_EXTRAS)) {
  const level = Number(levelStr);
  if (HANDCRAFTED_SPAWNS[level]) continue; // never used by spawnsForLevel (handcrafted wins)
  for (const e of list) {
    (hardByType[e.type] ??= new Map());
    if (!hardByType[e.type].has(level)) hardByType[e.type].set(level, []);
    const src = hardByType[e.type].get(level);
    if (!src.includes('HARDCODED_EXTRAS')) src.push('HARDCODED_EXTRAS');
  }
}
for (const [levelStr, list] of Object.entries(HANDCRAFTED_SPAWNS)) {
  const level = Number(levelStr);
  for (const e of list) {
    (hardByType[e.type] ??= new Map());
    if (!hardByType[e.type].has(level)) hardByType[e.type].set(level, []);
    const src = hardByType[e.type].get(level);
    if (!src.includes('HANDCRAFTED_SPAWNS')) src.push('HANDCRAFTED_SPAWNS');
  }
}

// Actual spawn levels by type (spawnsForLevel, deterministic).
const spawnByType = {}; // type -> Map<level, { count, sources:Set }>
for (const meta of generated) {
  const list = spawnsForLevel(meta.index);
  for (const s of list) {
    (spawnByType[s.type] ??= new Map());
    const m = spawnByType[s.type];
    if (!m.has(meta.index)) m.set(meta.index, { count: 0, sources: new Set() });
    m.get(meta.index).count += 1;
    m.get(meta.index).sources.add(s.source);
  }
}

// Pool levels by type: levels whose chapter/stage pool (CHAPTER_POOLS, after the v1.46–v1.70 patches)
// contains the species (n != 0 only; historical zones have their own HANDCRAFTED_SPAWNS list).
const poolByType = {};
for (const meta of generated) {
  for (const type of meta.pool) {
    (poolByType[type] ??= new Set()).add(meta.index);
  }
}

// Survival thresholds from survivalPool.
const survivalWaveByType = {};
for (let wave = 1; wave <= 60; wave++) {
  for (const type of survivalPool(wave)) {
    if (!(type in survivalWaveByType)) survivalWaveByType[type] = wave;
  }
}

const codeOf = (level) => generated.find((g) => g.index === level).code;
const sortLevels = (levels) => [...new Set(levels)].sort((a, b) => a - b);
const levelCodes = (levels) => sortLevels(levels).map(codeOf);

const rows = ENEMY_ROSTER.map((entry) => {
  const forcedLevels = levelCodes([...(forcedByType[entry.type]?.keys() ?? [])]);
  const hardMap = hardByType[entry.type] ?? new Map();
  const hardLevels = levelCodes([...hardMap.keys()]);
  const hardSources = [...new Set([...hardMap.values()].flat())].sort();
  const poolLevels = levelCodes([...(poolByType[entry.type] ?? [])]);
  const spawnMap = spawnByType[entry.type] ?? new Map();
  const spawnLevels = levelCodes([...spawnMap.keys()]);
  const survivalWave = survivalWaveByType[entry.type] ?? 0;
  return {
    type: entry.type,
    name: entry.name,
    hp: entry.hp,
    forcedLevels,
    hardLevels,
    hardSources,
    poolLevels,
    spawnLevels,
    spawnCount: [...spawnMap.values()].reduce((sum, v) => sum + v.count, 0),
    survivalWave,
  };
});

const missing = rows.filter((r) => r.forcedLevels.length === 0 && r.hardLevels.length === 0 && r.poolLevels.length === 0 && r.spawnLevels.length === 0 && r.survivalWave === 0);
const inForcedNotSpawn = rows.filter((r) => r.forcedLevels.some((c) => !r.spawnLevels.includes(c)));
const poolNoSpawn = rows.filter((r) => r.poolLevels.length > 0 && r.spawnLevels.length === 0);
const survivalMismatch = rows.filter((r) => {
  const roster = ENEMY_ROSTER.find((e) => e.type === r.type);
  return (roster?.survivalWave ?? 0) !== r.survivalWave;
});

const body = `// Table « Où trouver chaque espèce » lue dans game-src par scripts/generate-species-levels.mjs.
// Sources : game-src/src/game/level/level.ts (generatedSpawns, cartes V14x_FORCED à V172_FORCED_GLU_VOUTE),
// game-src/src/game/game.ts (HANDCRAFTED_SPAWNS, HARDCODED_EXTRAS, survivalPool),
// game-src/src/game/levels.ts (LEVEL_META) et game-src/src/game/enemyRoster.ts (les ${rows.length} espèces, PV).
// Ne rien modifier à la main ici : relancer le script.

export interface SpeciesLevelRow {
  type: string;
  name: string;
  hp: number;
  /** Niveaux où une carte V14x_FORCED (level.ts) impose l'espèce (emplacement forcé). */
  forcedLevels: string[];
  /** Niveaux où l'espèce est posée en dur hors carte forcée (HARDCODED_EXTRAS, HANDCRAFTED_SPAWNS de game.ts). */
  hardLevels: string[];
  /** Origine des présences en dur : HARDCODED_EXTRAS et/ou HANDCRAFTED_SPAWNS. */
  hardSources: string[];
  /** Niveaux dont le pool de chapitre et de palier (CHAPTER_POOLS, niveau n != 0) contient l'espèce. */
  poolLevels: string[];
  /** Niveaux dont la liste d'apparition réelle (spawnsForLevel, level.ts + game.ts) contient l'espèce au moins une fois. */
  spawnLevels: string[];
  /** Nombre d'apparitions de l'espèce dans les listes d'apparition des 70 niveaux. */
  spawnCount: number;
  /** Première vague de la Survie où survivalPool inclut l'espèce (0 = jamais). */
  survivalWave: number;
}

export const SPECIES_LEVELS_SOURCE = 'game-src/src/game/level/level.ts, game-src/src/game/game.ts (HANDCRAFTED_SPAWNS, HARDCODED_EXTRAS, survivalPool), game-src/src/game/enemyRoster.ts';

export const SPECIES_LEVELS: SpeciesLevelRow[] = ${JSON.stringify(rows, null, 2)};

export const SPECIES_LEVELS_STATS = {
  total: ${rows.length},
  withForced: ${rows.filter((r) => r.forcedLevels.length > 0).length},
  withHard: ${rows.filter((r) => r.hardLevels.length > 0).length},
  withPool: ${rows.filter((r) => r.poolLevels.length > 0).length},
  withSpawn: ${rows.filter((r) => r.spawnLevels.length > 0).length},
  withSurvival: ${rows.filter((r) => r.survivalWave > 0).length},
  noKnownPlacement: ${missing.length},
};

export const SPECIES_LEVELS_MISSING: string[] = ${JSON.stringify(missing.map((r) => r.type), null, 2)};
`;
writeFileSync(OUT, body, 'utf8');
console.log(`Wrote ${OUT}: ${rows.length} species`);
console.log(`forced: ${rows.filter((r) => r.forcedLevels.length > 0).length}, hard: ${rows.filter((r) => r.hardLevels.length > 0).length}, spawn: ${rows.filter((r) => r.spawnLevels.length > 0).length}, survival: ${rows.filter((r) => r.survivalWave > 0).length}`);
console.log('Aucun placement connu :', missing.map((r) => `${r.type} (${r.name})`).join(', ') || 'aucune');
console.log('Forcé hors spawns :', inForcedNotSpawn.map((r) => r.type).join(', ') || 'aucune');
console.log('Pool sans spawn réel :', poolNoSpawn.map((r) => `${r.type} (${r.poolLevels.join(',')})`).join(', ') || 'aucune');
console.log('Sans pool (hors dur/forcé) :', rows.filter((r) => r.poolLevels.length === 0 && r.forcedLevels.length === 0 && r.hardLevels.length === 0).map((r) => r.type).join(', ') || 'aucune');
console.log('Survie différente du roster :', survivalMismatch.map((r) => `${r.type}: pool=${r.survivalWave} roster=${ENEMY_ROSTER.find((e) => e.type === r.type)?.survivalWave}`).join(', ') || 'aucune');
for (const r of rows) console.log(`${r.name} | ${r.hp} PV | forcé ${r.forcedLevels.join(',') || '-'} | dur ${r.hardLevels.join(',') || '-'} | pool ${r.poolLevels.join(',') || '-'} | spawns ${r.spawnLevels.join(',') || '-'} | survie ${r.survivalWave || '-'}`);

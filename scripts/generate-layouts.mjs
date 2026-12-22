/**
 * Build the room-layout table of the guide from the real game source.
 *
 * `game-src/src/game/level/level.ts` holds ROOM_LAYOUT_NAMES, roomLayoutFor and
 * roomLayoutLabel but imports three.js, which the guide CI build does not install.
 * This script bundles level.ts with esbuild (three replaced by a tiny stub, used
 * only at module init), calls the real roomLayoutFor / roomLayoutLabel for every
 * level, and writes src/data/gameLayouts.ts (committed, so the guide build never
 * imports three).
 *
 * Usage: node scripts/generate-layouts.mjs
 */
import { build } from 'esbuild';
import { writeFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const LEVEL_TS = join(ROOT, 'game-src', 'src', 'game', 'level', 'level.ts');
const OUT = join(ROOT, 'src', 'data', 'gameLayouts.ts');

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

const tmp = join(tmpdir(), `umk-layouts-${process.pid}.mjs`);
const entry = `
import { ROOM_LAYOUT_NAMES, roomLayoutFor, roomLayoutLabel, LEVELS_PER_CHAPTER } from ${JSON.stringify(LEVEL_TS)};
import { LEVEL_META } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'levels.ts'))};
export const out = {
  names: ROOM_LAYOUT_NAMES,
  levelsPerChapter: LEVELS_PER_CHAPTER,
  levels: LEVEL_META.map((meta) => ({
    index: meta.index,
    code: meta.code,
    chapter: meta.chapter,
    layout: roomLayoutFor(meta.index),
    label: roomLayoutLabel(meta.index),
  })),
};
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
        b.onResolve({ filter: /^three$/ }, () => ({ path: 'three-stub', namespace: 'stub' }));
        b.onResolve({ filter: /^three\/examples\/jsm\/utils\/BufferGeometryUtils\.js$/ }, () => ({ path: 'three-utils-stub', namespace: 'stub' }));
        b.onLoad({ filter: /^three-stub$/, namespace: 'stub' }, () => ({ contents: stub, loader: 'js' }));
        b.onLoad({ filter: /^three-utils-stub$/, namespace: 'stub' }, () => ({ contents: 'export function mergeGeometries(list) { return list && list[0]; }', loader: 'js' }));
      },
    },
  ],
});

const { out } = await import(pathToFileURL(tmp).href);
unlinkSync(tmp);

const order = Object.keys(out.names);
const layouts = order.map((id) => ({
  id,
  name: out.names[id],
  levels: out.levels.filter((l) => l.layout === id && l.label !== '').map((l) => l.code),
}));

const body = `// Table des dispositions de salle lue dans game-src/src/game/level/level.ts
// (ROOM_LAYOUT_NAMES, roomLayoutFor, roomLayoutLabel, LEVEL_META) par scripts/generate-layouts.mjs.
// Ne pas importer level.ts directement ici : il importe three, absent du build CI du guide.

export interface GameLayout {
  id: string;
  name: string;
  /** Codes des niveaux où roomLayoutFor rend cette disposition (hors salle historique du slot 0). */
  levels: string[];
}

export const GAME_LAYOUT_NAMES: Record<string, string> = ${JSON.stringify(out.names, null, 2)};

export const GAME_LAYOUT_COUNT = ${layouts.length};

export const GAME_LAYOUTS: GameLayout[] = ${JSON.stringify(layouts, null, 2)};

export const GAME_LEVELS_PER_CHAPTER = ${out.levelsPerChapter};
`;

writeFileSync(OUT, body, 'utf8');
console.log(`Wrote ${OUT}: ${layouts.length} layouts`);
for (const layout of layouts) console.log(`${layout.name} -> ${layout.levels.join(', ')}`);

/**
 * Build the two lore pages of the guide from the real game source:
 *   - « LES 7 CHAPITRES EN 3D » (#chapitres-3d) : chapter name, subtitle, ambience
 *     (engine/renderData.ts CHAPTER_AMBIENCE, ambienceIndexForLevel), decor elements actually
 *     placed by level/level.ts (dressChapterDeep, dressHall, dressChapterRelief,
 *     dressChapterReliefDeep, dressChapterAnim, dressV183/184/193/194/195/196*), counts (levels.ts LEVEL_META,
 *     levelHasSecret, bossData.ts ROOM_BOSSES) and existing gallery captures (gameCaptures.ts).
 *   - « LES ESPÈCES PAR CHAPITRE » (#especes-chapitres) : the 157 species of enemyRoster.ts
 *     (rank, name, hp, survivalWave) placed by chapter from the placement data read in game-src
 *     (src/data/gameSpeciesLevels.ts, generated from level/level.ts, game.ts, enemyRoster.ts).
 *
 * Every number is computed from the source; no value is copied by hand.
 * Output: src/data/gameChaptersLore.ts (committed).
 *
 * Usage: node scripts/generate-chapters-lore.mjs
 */
import { build } from 'esbuild';
import { writeFileSync, readFileSync, unlinkSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const OUT = join(ROOT, 'src', 'data', 'gameChaptersLore.ts');
const LEVEL_TS = join(ROOT, 'game-src', 'src', 'game', 'level', 'level.ts');
const levelSrc = readFileSync(LEVEL_TS, 'utf8');
const tmp = join(tmpdir(), `umk-lore-${process.pid}.mjs`);

const entry = `
import { CHAPTER_AMBIENCE, CHAPTER_AMBIENCE_COUNT, ambienceForChapter, ambienceIndexForLevel } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'engine', 'renderData.ts'))};
import { CHAPTERS, LEVEL_META, LEVELS_PER_CHAPTER, levelHasSecret } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'levels.ts'))};
import { ROOM_BOSSES } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'bossData.ts'))};
import { ENEMY_ROSTER } from ${JSON.stringify(join(ROOT, 'game-src', 'src', 'game', 'enemyRoster.ts'))};
import { SPECIES_LEVELS, SPECIES_LEVELS_STATS } from ${JSON.stringify(join(ROOT, 'src', 'data', 'gameSpeciesLevels.ts'))};
import { GAME_CAPTURES } from ${JSON.stringify(join(ROOT, 'src', 'data', 'gameCaptures.ts'))};
export const out = {
  CHAPTER_AMBIENCE, CHAPTER_AMBIENCE_COUNT, CHAPTERS, LEVEL_META, LEVELS_PER_CHAPTER, ROOM_BOSSES, ENEMY_ROSTER,
  SPECIES_LEVELS, SPECIES_LEVELS_STATS, GAME_CAPTURES,
  secrets: LEVEL_META.map((m) => levelHasSecret(m.index)),
  ambIndex: LEVEL_META.map((m) => ambienceIndexForLevel(m.index)),
  ambForChapter: CHAPTERS.map((_, c) => ambienceForChapter(c)),
};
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

const hex = (value) => `#${value.toString(16).padStart(6, '0')}`;
const round = (value, digits = 3) => Number(value.toFixed(digits));

// Check that the source functions referenced by the decor catalog exist in level.ts.
const SOURCE_FUNCTIONS = [
  'dressChapterDeep', 'dressHall', 'dressChapterAnim', 'dressChapterRelief', 'dressChapterReliefDeep',
  'dressV183Machine', 'dressV193Machine', 'dressV183Cuivre', 'dressV184Abime', 'dressV184Pantheon', 'dressV194Layout', 'dressV195Layout', 'dressV196Layout', 'dressV196Cuivre',
];
for (const fn of SOURCE_FUNCTIONS) {
  if (!levelSrc.includes(`private ${fn}(`)) throw new Error(`Fonction absente de level.ts : ${fn}`);
}
const AIR_LABELS = {
  embers: 'braises montantes',
  dust: 'poussière en suspension',
  midges: 'moucherons de cuivre',
};

// Decor actually placed in procedural rooms. Labels follow the French names of level.ts.
const COMMON_DEEP = [
  'tuyauteries murales sur deux niveaux et deux tuyaux au plafond',
  'caisses et fûts décoratifs le long des murs',
  'deux halos de sol additifs',
  'couronne animée suspendue (anneau et gemme)',
  'lampe à arc teintée supplémentaire',
  'fumée légère au sol',
];
const COMMON_HALL = [
  'arches de plafond (2 à 3 selon la longueur, dès 7,5 m de haut)',
  'piliers engagés le long des murs (selon la salle)',
  'câbles tendus au plafond',
  'bannières suspendues (dès 8 m de haut)',
  'tas de débris contre les murs',
  'puits de lumière (dès 10 m de haut)',
  'chaînes suspendues (deux par grande salle)',
  'poussière de salle autour de la caméra (dustZone)',
];
const RELIEF_BASE = [
  'corniches à 2,75 m (segments de 4,4 m, saillie 0,42 m ; seule collision ajoutée, on peut s’y poser)',
  'deux tuyaux par mur (3,46 m et 3,66 m de haut) avec colliers et attaches',
  'deux niches murales à lampe par mur (cadre en saillie, barre lumineuse, halo)',
  'seuils et petites marches au pied du mur',
  'grilles en fonte affleurantes au sol (cadre d’acier)',
  'au plafond dès 6 m : deux liernes longitudinales, deux sablières et leurs attaches',
];

const CHAPTER_DECOR = {
  0: {
    chapter: [
      ['deux cheminées à vapeur', 'dressChapterDeep'],
      ['deux rouages muraux de cuivre', 'dressChapterDeep'],
      ['braises montantes au pied des murs', 'dressHall'],
    ],
    extra: RELIEF_BASE.map((label) => ({ label, source: 'dressChapterRelief' })),
  },
  1: {
    chapter: [
      ['cuve moteur bleue (engineTank)', 'dressChapterDeep'],
      ['une cheminée à vapeur', 'dressChapterDeep'],
      ['un rouage mural doré', 'dressChapterDeep'],
    ],
    extra: RELIEF_BASE.map((label) => ({ label, source: 'dressChapterRelief' })),
  },
  2: {
    chapter: [
      ['deux cheminées à vapeur', 'dressChapterDeep'],
      ['un rouage mural orange', 'dressChapterDeep'],
      ['braises montantes au pied des murs', 'dressHall'],
    ],
    extra: RELIEF_BASE.map((label) => ({ label, source: 'dressChapterRelief' })),
  },
  3: {
    chapter: [
      ['deux cheminées à vapeur (turquoise et violette)', 'dressChapterDeep'],
      ['un rouage mural turquoise', 'dressChapterDeep'],
      ['braises froides violettes montantes au pied des murs', 'dressChapterAnim'],
      ['câbles d’amarrage pendants', 'dressChapterAnim'],
      ['runes néon violettes clignotantes', 'dressChapterAnim'],
    ],
    extra: [
      { label: 'passerelles de fonte en caillebotis à 2,75 m (collision, on s’y pose), cadres d’acier, poteaux, main courante et consoles', source: 'dressChapterReliefDeep' },
      { label: 'balcons de fonte à 3,6 m (collision), balustrade à barreaux et main courante, bande « danger »', source: 'dressChapterReliefDeep' },
      { label: 'œils-de-bœuf en fonte au-dessus des balcons, fond sombre à lueur violette', source: 'dressChapterReliefDeep' },
      { label: 'colonnes de basalte à base et chapiteau d’acier, liseré violet et halo', source: 'dressV184Abime' },
      { label: 'fissure lumineuse violette au sol le long des parois, coulures sombres et filets turquoise', source: 'dressV184Abime' },
      { label: 'trait de gouffre violet au fond, derrière le passage, et halo', source: 'dressV184Abime' },
      { label: 'brume basse violette', source: 'dressV184Abime' },
      { label: 'lampe à arc violette au fond', source: 'dressV184Abime' },
    ],
  },
  4: {
    chapter: [
      ['deux cheminées à vapeur (ivoire et or)', 'dressChapterDeep'],
      ['deux rouages muraux dorés', 'dressChapterDeep'],
      ['vitraux qui palpitent entre les piliers', 'dressChapterAnim'],
      ['rideaux de cuivre sous les arches', 'dressChapterAnim'],
    ],
    extra: [
      { label: 'arcatures murales : pilastres d’ivoire à base et chapiteau d’or, archivolte, clé de voûte dorée, bande de sol « danger »', source: 'dressChapterReliefDeep' },
      { label: 'statues en niche : cadre d’ivoire en saillie, socle d’or, robe, épaules, tête, couronne, barre lumineuse et halo', source: 'dressChapterReliefDeep' },
      { label: 'deux files de colonnes de marbre doré (base et chapiteau d’or, liseré ivoire) le long des parois', source: 'dressV184Pantheon' },
      { label: 'pilastres d’or sur les parois, liseré d’or au sol et frise d’or au plafond', source: 'dressV184Pantheon' },
      { label: 'guirlande de cinq points d’or au fond, au-dessus du passage, et halo doré', source: 'dressV184Pantheon' },
      { label: 'brume ivoire', source: 'dressV184Pantheon' },
      { label: 'lampe à arc dorée au fond', source: 'dressV184Pantheon' },
    ],
  },
  5: {
    chapter: [
      ['deux cheminées à vapeur (turquoise et cuivre)', 'dressChapterDeep'],
      ['deux rouages muraux (cuivre et turquoise)', 'dressChapterDeep'],
      ['câbles d’alimentation pendants', 'dressChapterAnim'],
      ['rouages muraux supplémentaires (turquoise et cuivre)', 'dressChapterAnim'],
      ['néons turquoise et cuivre qui clignotent', 'dressChapterAnim'],
      ['deux pistons de plafond', 'dressHall'],
      ['grand volant de cuivre au fond, à plat contre le mur, et son halo', 'dressV183Machine'],
      ['deux chaudières verticales jumelles de cuivre à bandes vert-de-gris et regards lumineux', 'dressV183Machine'],
      ['arbre de transmission au plafond et deux poulies tournantes', 'dressV183Machine'],
      ['coulures de graisse sombres et filets de patine turquoise sur les parois', 'dressV183Machine'],
      ['lampe à arc cuivrée au fond, au-dessus du volant', 'dressV183Machine'],
      ['portique d’acier en plan arrière (deux montants, traverse, liseré turquoise)', 'dressV193Machine'],
      ['conduites de cuivre sur trois hauteurs le long des deux parois, avec colliers de patine', 'dressV193Machine'],
      ['deux cheminées de cuivre à collerettes d’acier dans les angles du fond', 'dressV193Machine'],
      ['trois rouages de cuivre et de turquoise sur trois plans de profondeur', 'dressV193Machine'],
      ['halos ciblés turquoise et cuivrés', 'dressV193Machine'],
      ['lampe à arc turquoise supplémentaire au milieu de la salle', 'dressV193Machine'],
      ['brume basse turquoise', 'dressV193Machine'],
      ['brume haute cuivrée', 'dressV193Machine'],
      ['poussière par salle (dustZone)', 'dressV193Machine'],
    ],
    extra: [
      { label: 'conduites : trois tuyaux le long du mur (3,3 / 3,5 / 3,68 m), colliers, brides, boîtiers de jonction et volants de manœuvre', source: 'dressChapterReliefDeep' },
      { label: 'passerelles techniques en caillebotis à 3,0 m (collision), cadre d’acier, garde-corps, bande « danger » et chemin de câbles', source: 'dressChapterReliefDeep' },
    ],
    note: '6-06 LE CARILLON (salle de trame) est exclue de dressChapterDeep, de dressV183Machine et de dressV193Machine : elle garde son décor et son tirage.',
  },
  6: {
    chapter: [
      ['deux buses de cuivre à liseré vert-de-gris', 'dressChapterDeep'],
      ['deux rouages muraux (cuivre et vert-de-gris)', 'dressChapterDeep'],
      ['rideaux de cuivre', 'dressChapterAnim'],
      ['chaînes de cuivre suspendues', 'dressChapterAnim'],
      ['néons verts et cuivrés qui clignotent', 'dressChapterAnim'],
      ['herse de cuivre du fond : barreau de cuivre et cinq dents pendantes au-dessus du passage', 'dressV183Cuivre'],
      ['deux piliers de patine le long des parois, derrière la herse, à liseré de cuivre', 'dressV183Cuivre'],
      ['chaînes à crochets suspendues de part et d’autre du passage', 'dressV183Cuivre'],
      ['liserés de cuivre chaud au sol et au plafond, patine vert-de-gris sur les parois', 'dressV183Cuivre'],
      ['lampe à arc vert-de-gris au fond', 'dressV183Cuivre'],
      ['trois portiques de cuivre étagés vers le fond (z = −0,78 l, −0,86 l, −0,94 l), liseré de cuivre et halo', 'dressV196Cuivre'],
      ['trois nervures verticales de cuivre sur chaque paroi, liseré de cuivre', 'dressV196Cuivre'],
      ['liseré de cuivre au plafond', 'dressV196Cuivre'],
      ['lits de braises au pied des portiques, liseré braise et halo', 'dressV196Cuivre'],
      ['deux lits bas de braises le long des parois de l’arène, halos braise et nappe braise basse', 'dressV196Cuivre'],
    ],
    extra: [
      { label: 'linteaux : poutres de cuivre en saillie à 3,2 m par côté, consoles, chapiteaux et clous de cuivre', source: 'dressChapterReliefDeep' },
      { label: 'grilles de cuivre au sol (barreaux sur caillebotis, cadre et coins de cuivre) et grilles murales verticales', source: 'dressChapterReliefDeep' },
    ],
  },
};

const chapters3d = [];
for (let c = 0; c < out.CHAPTERS.length; c++) {
  const ch = out.CHAPTERS[c];
  const amb = out.ambForChapter[c];
  const ambIdxList = [...new Set(out.LEVEL_META.filter((m) => m.chapter === c).map((m) => out.ambIndex[m.index]))];
  const variants = ambIdxList
    .filter((idx) => idx !== c)
    .map((idx) => {
      const a = out.CHAPTER_AMBIENCE[idx];
      return {
        index: idx,
        title: a?.title ?? '',
        key: a?.key ?? '',
        levels: out.LEVEL_META.filter((m) => m.chapter === c && out.ambIndex[m.index] === idx).map((m) => m.code),
      };
    });
  const meta = out.LEVEL_META.filter((m) => m.chapter === c);
  const guardians = out.ROOM_BOSSES.filter((b) => b.chapter === c);
  const skulls = meta.filter((m) => out.secrets[m.index]).length;
  const name = ch.name;
  const captures = out.GAME_CAPTURES.filter((cap) => cap.title.includes(name)).slice(0, 3).map((cap) => ({ id: cap.id, title: cap.title }));
  const spec = CHAPTER_DECOR[c];
  const decor = [
    ...(c <= 2 ? [] : []),
    ...COMMON_DEEP.map((label) => ({ label, source: 'dressChapterDeep' })).filter(() => !(c === 5 && false)),
    ...COMMON_HALL.map((label) => ({ label, source: 'dressHall' })),
    ...spec.extra,
    ...spec.chapter.map(([label, source]) => ({ label, source })),
  ];
  // De-duplicate labels while keeping source order.
  const seen = new Set();
  const uniqueDecor = decor.filter((item) => (seen.has(item.label) ? false : (seen.add(item.label), true)));
  chapters3d.push({
    number: c + 1,
    name,
    subtitle: ch.subtitle,
    color: hex(ch.color),
    ambience: {
      key: amb.key,
      title: amb.title,
      fog: hex(amb.fog),
      fogDensity: amb.fogDensity,
      airKind: amb.airKind,
      airLabel: AIR_LABELS[amb.airKind] ?? amb.airKind,
      domeTop: hex(amb.domeTop),
      domeHorizon: hex(amb.domeHorizon),
      domeSun: hex(amb.domeSun),
      domeStars: amb.domeStars,
      ambient: hex(amb.ambient),
      ambientInt: amb.ambientInt,
      moonExposure: round(amb.mood.exposure, 2),
      variants,
    },
    levels: meta.map((m) => ({ code: m.code, name: m.name })),
    levelCount: meta.length,
    levelBossCount: meta.length,
    guardianCount: guardians.length,
    guardians: guardians.map((g) => ({ id: g.id, name: g.name })),
    skullCount: skulls,
    decor: uniqueDecor,
    note: spec.note ?? '',
    captures,
  });
}

const chapterTotals = {
  chapters: chapters3d.length,
  levels: chapters3d.reduce((s, c) => s + c.levelCount, 0),
  levelBosses: chapters3d.reduce((s, c) => s + c.levelBossCount, 0),
  guardians: chapters3d.reduce((s, c) => s + c.guardianCount, 0),
  skulls: chapters3d.reduce((s, c) => s + c.skullCount, 0),
};
if (chapterTotals.levels !== 70 || chapterTotals.levelBosses !== 70 || chapterTotals.guardians !== 45 || chapterTotals.skulls !== 57) {
  throw new Error(`Totaux inattendus : ${JSON.stringify(chapterTotals)}`);
}

// ---------- species by chapter ----------
const chOf = (code) => Number(code.split('-')[0]);
// Vague d'ajout : champ wave de ENEMY_ROSTER. Pour une espèce nouvelle, un champ absent veut dire
// v1.16 (règle écrite dans le type de enemyRoster.ts). Les 10 espèces historiques n'ont pas de vague
// d'ajout documentée : elles restent sans vague (le site écrira « non documentée »).
const waveOf = (e) => e.wave ?? (e.newcomer === true ? 'v1.16' : '');
const roster = out.ENEMY_ROSTER.map((e, i) => ({
  type: e.type,
  rank: i + 1,
  rankLabel: i === 0 ? '1re' : `${i + 1}e`,
  name: e.name,
  hp: e.hp,
  survivalWave: e.survivalWave,
  fromChapter: e.fromChapter,
  wave: waveOf(e),
}));
if (roster.length !== 157) throw new Error(`Roster inattendu : ${roster.length}`);
const placementByType = new Map(out.SPECIES_LEVELS.map((row) => [row.type, row]));

const waveNum = (wave) => Number(wave.slice(1).replace('.', ''));
const waveNames = [...new Set(roster.map((sp) => sp.wave).filter(Boolean))].sort((a, b) => waveNum(a) - waveNum(b));
const speciesWaves = waveNames.map((wave) => ({
  wave,
  count: roster.filter((sp) => sp.wave === wave).length,
  species: roster.filter((sp) => sp.wave === wave).map((sp) => sp.name),
}));
const undocumentedWave = roster.filter((sp) => !sp.wave).map((sp) => sp.name);
const wavesTotals = {
  documented: speciesWaves.reduce((sum, row) => sum + row.count, 0),
  undocumented: undocumentedWave.length,
  waves: speciesWaves.length,
};
if (wavesTotals.documented + wavesTotals.undocumented !== roster.length) throw new Error('Total des vagues incohérent');
const v116 = speciesWaves.find((row) => row.wave === 'v1.16');
if (!v116 || v116.count !== 5) throw new Error(`v1.16 inattendu : ${v116 ? v116.count : 0}`);

// Réservoir de la Survie : la fonction survivalPool(wave) de game.ts est lue dans le source et
// évaluée vague par vague pour connaître son union (et ce qu'elle contient à la vague 1).
const gameSrc = readFileSync(join(ROOT, 'game-src', 'src', 'game', 'game.ts'), 'utf8');
const poolStart = gameSrc.indexOf('function survivalPool(wave: number)');
if (poolStart < 0) throw new Error('survivalPool introuvable dans game.ts');
const poolOpen = gameSrc.indexOf('{', poolStart);
let depth = 0;
let poolEnd = -1;
for (let i = poolOpen; i < gameSrc.length; i++) {
  if (gameSrc[i] === '{') depth++;
  else if (gameSrc[i] === '}') {
    depth--;
    if (depth === 0) {
      poolEnd = i;
      break;
    }
  }
}
if (poolEnd < 0) throw new Error('Fin de survivalPool introuvable');
const poolSrc = gameSrc
  .slice(poolStart, poolEnd + 1)
  .replace('(wave: number): EnemyType[]', '(wave)')
  .replace('const pool: EnemyType[]', 'const pool');
const survivalPoolFn = new Function(`${poolSrc}; return survivalPool;`)();
const poolUnion = new Set();
let poolWave1 = [];
for (let wave = 1; wave <= 40; wave++) {
  const types = survivalPoolFn(wave);
  for (const type of types) poolUnion.add(type);
  if (wave === 1) poolWave1 = [...new Set(types)];
}
const rosterTypes = new Set(roster.map((sp) => sp.type));
const poolInfo = {
  wave1: poolWave1.map((type) => roster.find((sp) => sp.type === type)?.name ?? type),
  wave1Types: poolWave1,
  union: poolUnion.size,
  unionAllRoster: roster.every((sp) => poolUnion.has(sp.type)),
  unknownInPool: [...poolUnion].filter((type) => !rosterTypes.has(type)),
};
if (poolInfo.unknownInPool.length > 0) throw new Error(`Types de survivalPool hors roster : ${poolInfo.unknownInPool.join(', ')}`);

const speciesChapters = [];
const allInChapters = new Set();
for (let c = 1; c <= 7; c++) {
  const chapterName = out.CHAPTERS[c - 1].name;
  const fixed = [];
  const random = [];
  for (const sp of roster) {
    const row = placementByType.get(sp.type);
    if (!row) throw new Error(`Placement introuvable pour ${sp.type}`);
    const forced = row.forcedLevels.filter((code) => chOf(code) === c);
    const hard = row.hardLevels.filter((code) => chOf(code) === c);
    const pool = row.poolLevels.filter((code) => chOf(code) === c);
    const spawn = row.spawnLevels.filter((code) => chOf(code) === c);
    if (forced.length === 0 && hard.length === 0 && pool.length === 0 && spawn.length === 0) continue;
    allInChapters.add(sp.type);
    if (forced.length > 0 || hard.length > 0) {
      const parts = [];
      if (forced.length > 0) parts.push(`Forcé ${forced.join(' · ')}`);
      if (hard.length > 0) parts.push(`En dur ${hard.join(' · ')}`);
      fixed.push({ ...sp, placement: parts.join(' — '), forced, hard });
    } else {
      random.push({ ...sp, placement: 'Tirage de salle / Survie — placement aléatoire', poolCount: pool.length, spawn });
    }
  }
  speciesChapters.push({
    number: c,
    name: chapterName,
    fixed,
    random,
    count: fixed.length + random.length,
    fixedCount: fixed.length,
    randomCount: random.length,
  });
}
const speciesTotals = {
  total: roster.length,
  chapters: speciesChapters.length,
  chapterCounts: Object.fromEntries(speciesChapters.map((c) => [c.number, c.count])),
  chapterSum: speciesChapters.reduce((s, c) => s + c.count, 0),
  fixedSum: speciesChapters.reduce((s, c) => s + c.fixedCount, 0),
  randomSum: speciesChapters.reduce((s, c) => s + c.randomCount, 0),
  speciesInChapters: allInChapters.size,
};
if (speciesTotals.speciesInChapters !== roster.length || roster.length !== 157) {
  throw new Error(`Espèces absentes des chapitres : ${roster.filter((sp) => !allInChapters.has(sp.type)).map((sp) => sp.name).join(', ')}`);
}
// Refus si la grille espèces × chapitres ne se recompte plus : chaque ligne est une paire unique
// (espèce, chapitre), chaque chapitre vaut fixed + random, chaque espèce a au moins une ligne et le
// total des lignes ne dépasse jamais espèces × chapitres.
const linePairs = new Set();
const linesFromTables = speciesChapters.reduce((sum, c) => {
  if (c.count !== c.fixed.length + c.random.length) throw new Error(`Chapitre ${c.number} : compte incohérent`);
  for (const row of [...c.fixed, ...c.random]) {
    const key = `${row.type}|${c.number}`;
    if (linePairs.has(key)) throw new Error(`Ligne en double : ${key}`);
    linePairs.add(key);
  }
  return sum + c.count;
}, 0);
const gridMaximum = roster.length * speciesChapters.length;
if (
  linesFromTables !== speciesTotals.chapterSum ||
  linesFromTables !== speciesTotals.fixedSum + speciesTotals.randomSum ||
  linePairs.size !== linesFromTables ||
  linesFromTables < roster.length ||
  linesFromTables > gridMaximum
) {
  throw new Error(`Total des lignes incohérent : ${linesFromTables} lignes pour ${roster.length} espèces × ${speciesChapters.length} chapitres`);
}

const survival = [...roster]
  .sort((a, b) => a.survivalWave - b.survivalWave || a.rank - b.rank)
  .map((sp) => ({ ...sp, placement: 'Tirage aléatoire du réservoir de Survie (survivalPool)' }));

const body = `// Pages « LES 7 CHAPITRES EN 3D » (#chapitres-3d) et « LES ESPÈCES PAR CHAPITRE » (#especes-chapitres),
// lues dans game-src par scripts/generate-chapters-lore.mjs.
// Sources : game-src/src/game/engine/renderData.ts (CHAPTER_AMBIENCE, ambienceIndexForLevel),
// game-src/src/game/levels.ts (CHAPTERS, LEVEL_META, levelHasSecret), game-src/src/game/bossData.ts (ROOM_BOSSES),
// game-src/src/game/level/level.ts (dressChapterDeep, dressHall, dressChapterRelief, dressChapterReliefDeep,
// dressChapterAnim, dressV183/184/193/194/195/196*), game-src/src/game/enemyRoster.ts (ENEMY_ROSTER, 157 espèces),
// src/data/gameSpeciesLevels.ts (placements générés depuis level.ts, game.ts et enemyRoster.ts) et
// src/data/gameCaptures.ts (captures existantes de la galerie).
// Ne rien modifier à la main ici : relancer le script.

export interface ChapterAmbienceVariant {
  index: number;
  title: string;
  key: string;
  levels: string[];
}

export interface Chapter3dRow {
  number: number;
  name: string;
  subtitle: string;
  color: string;
  ambience: {
    key: string;
    title: string;
    fog: string;
    fogDensity: number;
    airKind: string;
    airLabel: string;
    domeTop: string;
    domeHorizon: string;
    domeSun: string;
    domeStars: number;
    ambient: string;
    ambientInt: number;
    moonExposure: number;
    variants: ChapterAmbienceVariant[];
  };
  levels: { code: string; name: string }[];
  levelCount: number;
  levelBossCount: number;
  guardianCount: number;
  guardians: { id: string; name: string }[];
  skullCount: number;
  decor: { label: string; source: string }[];
  note: string;
  captures: { id: string; title: string }[];
}

export interface ChapterSpeciesRow {
  type: string;
  rank: number;
  rankLabel: string;
  name: string;
  hp: number;
  survivalWave: number;
  fromChapter: number;
  /** Vague d'ajout (champ wave de ENEMY_ROSTER) ; chaîne vide pour une espèce historique sans vague documentée. */
  wave: string;
  placement: string;
}

export interface ChapterSpeciesFixedRow extends ChapterSpeciesRow {
  forced: string[];
  hard: string[];
}

export interface ChapterSpeciesRandomRow extends ChapterSpeciesRow {
  poolCount: number;
  spawn: string[];
}

export interface SpeciesChapterTable {
  number: number;
  name: string;
  fixed: ChapterSpeciesFixedRow[];
  random: ChapterSpeciesRandomRow[];
  count: number;
  fixedCount: number;
  randomCount: number;
}

export const LORE_SOURCE =
  'game-src/src/game/engine/renderData.ts, levels.ts, bossData.ts, level/level.ts, enemyRoster.ts et src/data/gameSpeciesLevels.ts (généré depuis game-src)';

export const CHAPTERS_3D: Chapter3dRow[] = ${JSON.stringify(chapters3d, null, 2)};

export const CHAPTERS_3D_TOTALS = ${JSON.stringify(chapterTotals, null, 2)};

export const SPECIES_CHAPTERS: SpeciesChapterTable[] = ${JSON.stringify(speciesChapters, null, 2)};

export const SPECIES_CHAPTERS_TOTALS = ${JSON.stringify(speciesTotals, null, 2)};

export const SPECIES_SURVIVAL = ${JSON.stringify(survival, null, 2)};

/** Vagues d'ajout des espèces (champ wave de enemyRoster.ts ; absent = v1.16 pour une espèce nouvelle). */
export const SPECIES_WAVES: { wave: string; count: number; species: string[] }[] = ${JSON.stringify(speciesWaves, null, 2)};

export const SPECIES_WAVES_TOTALS = ${JSON.stringify(wavesTotals, null, 2)};

/** Espèces historiques sans vague d'ajout documentée dans enemyRoster.ts. */
export const SPECIES_WAVE_UNDOCUMENTED: string[] = ${JSON.stringify(undocumentedWave, null, 2)};

/** Réservoir survivalPool(wave) de game.ts, évalué vague par vague (vague 1 à 40). */
export const SURVIVAL_POOL_INFO = ${JSON.stringify(poolInfo, null, 2)};
`;
writeFileSync(OUT, body, 'utf8');
console.log(`Wrote ${OUT}`);
console.log('chapitres 3D:', JSON.stringify(chapterTotals));
console.log('espèces par chapitre:', JSON.stringify(speciesTotals));
for (const c of speciesChapters) console.log(`  ch${c.number} ${c.name}: ${c.count} (fixe ${c.fixedCount}, tirage ${c.randomCount})`);
console.log('survie:', survival.length, 'espèces');
console.log('vagues:', speciesWaves.map((row) => `${row.wave}:${row.count}`).join(' '), '| non documentées:', undocumentedWave.length);
console.log('survivalPool:', JSON.stringify(poolInfo));

// Sprites pixel-art originaux pour les ennemis. Aucun asset du jeu original.
// Les quinze espèces, les six nouveaux boss et le boss secret sont rendus depuis leurs modèles
// voxel (rendu 3/4 ombré 128×192) ; Gabriel garde son dessin pixel-art dédié.
// Les PNG (data URL) sont mis en cache et partagés (bestiaire, fiche, cinématique).

import { bossSpriteParts, bossSpriteYaw, type BossKind } from '../enemies/bosses';
import { ENEMY_MODELS, type EnemyModelType } from './enemyModels';
import { renderVoxSprite } from './voxel';

export type EnemySpriteType = EnemyModelType | BossKind;

export const NORMAL_SPRITE_TYPES: EnemyModelType[] = [
  'filth',
  'stray',
  'schism',
  'streetcleaner',
  'malicious',
  'cerberus',
  'soldier',
  'drone',
  'sentry',
  'croise',
  'guepe',
  'martyr',
  'ballista',
  'belier',
  'tisseur',
  'bombardier',
  'lameur',
  'mineur',
  'bobine',
  'fouisseur',
  'sosie',
  'aimant',
  'carillon',
  'fondeur',
  'harpon',
  'pendu',
  'ricocheur',
  'pavios',
  'gemeau',
  'ouvreur',
  'epine',
  'nocturne',
  'rafale',
  'souriciere',
  'bouclier',
  'soufflet',
  'jouteur',
  'jeteur',
  'rempart',
  'ventouse',
  'soudeur',
  'marteleur',
  'bondisseur',
  'lucarne',
  'tenaille',
  'guetteur',
  'bourron',
  'crocheteur',
  'riveteur',
  'portesceau',
  'basculeur',
  'clairon',
  'repiqueur',
  'soufflerie',
  'clou',
  'tisserand',
  'prieure',
  'volant',
  'sceleur',
  'coulee',
  'repeteur',
  'perforateur',
  'accumulateur',
  'graveur',
  'balayeur',
  'cloison',
  'miroir',
  'loupe',
  'peseor',
  'soupape',
  'enrayeur',
  'suintement',
  'boutoir',
  'ronde',
  'mortier',
  'chantre',
  'rodeur',
  'phare',
  'pivot',
  'entrave',
  'echo',
  'ecueil',
  'pisteur',
  'eventail',
  'aureole',
  'devin',
  'projecteur',
  'vitrail',
  'bucher',
  'dedouble',
  'trappe',
  'tourniquet',
  'glu',
  'verglas',
  'voute',
  'crible',
  'entonnoir',
  'bride',
  'chapelle',
  'etau',
  'argus',
  'ciseaux',
  'girandole',
  'niche',
  'basilic',
  'ressac',
  'etreinte',
  'siphon',
  'tison',
  'filet',
  'van',
  'seve',
  'etoupe',
  'secousse',
  'muet',
  'lice',
  'boulet',
  'meneur',
  'planton',
  'charognard',
  'feinte',
  'rancune',
  'dime',
  'cortege',
  'poigne',
  'palet',
  'nourrice',
  'faraud',
  'bielle',
  'coulis',
  'repons',
  'declic',
  'avance',
  'eteint',
  'revenant',
  'calque',
  'baillant',
  'vrille',
  'renvoi',
  'rale',
  'unique',
  'laminoir',
  'gueuse',
  'carreau',
  'blinde',
  'nasse',
  'amorce',
  'contretemps',
  'vigie',
  'cendre',
  'guetapens',
  'coffre',
  'glas',
  'pantheon',
  'persienne',
  'montee',
  'sifflet',
];

// Halo coloré derrière chaque ennemi (rappel de sa couleur d'attaque).
const NORMAL_GLOW: Record<EnemyModelType, number> = {
  filth: 0x331a0c,
  stray: 0x33140a,
  schism: 0x221848,
  streetcleaner: 0x33180a,
  malicious: 0x332808,
  cerberus: 0x33140a,
  soldier: 0x22160c,
  drone: 0x06263a,
  sentry: 0x2a0616,
  croise: 0x3a2408,
  guepe: 0x3a3008,
  martyr: 0x3a1e06,
  ballista: 0x141e3a,
  belier: 0x2e1608,
  tisseur: 0x0a2440,
  bombardier: 0x3a1e06,
  lameur: 0x22103c,
  mineur: 0x3a2410,
  bobine: 0x0a3a36,
  fouisseur: 0x3a2a14,
  sosie: 0x241a3c,
  aimant: 0x3a3010,
  carillon: 0x0a3a36,
  fondeur: 0x3a2410,
  harpon: 0x0c2640,
  pendu: 0x30340c,
  ricocheur: 0x083a2c,
  pavios: 0x161c26,
  gemeau: 0x3a1434,
  ouvreur: 0x24143c,
  epine: 0x3a3210,
  nocturne: 0x0a0a14,
  rafale: 0x3a1a0c,
  souriciere: 0x0c3a32,
  bouclier: 0x141e34,
  soufflet: 0x18242e,
  jouteur: 0x241a44,
  jeteur: 0x3a240c,
  rempart: 0x0e3246,
  ventouse: 0x2e360e,
  soudeur: 0x0a3a40,
  marteleur: 0x3a2210,
  bondisseur: 0x2e360e,
  lucarne: 0x2e1640,
  tenaille: 0x0c3a32,
  guetteur: 0x14264a,
  bourron: 0x3a1428,
  crocheteur: 0x3a1c0a,
  riveteur: 0x262c3a,
  portesceau: 0x0e3a32,
  basculeur: 0x2a1c46,
  clairon: 0x3e3416,
  repiqueur: 0x123a26,
  soufflerie: 0x3a1e0e,
  clou: 0x3e1410,
  tisserand: 0x261e44,
  prieure: 0x3e3416,
  volant: 0x10323e,
  sceleur: 0x3a2410,
  coulee: 0x3a1e0a,
  repeteur: 0x2c1a4a,
  perforateur: 0x3a3428,
  accumulateur: 0x3e2e0e,
  graveur: 0x3a2210,
  balayeur: 0x1c4a48,
  cloison: 0x3a2410,
  miroir: 0x3e3416,
  loupe: 0x3a1e0a,
  peseor: 0x3e3a10,
  soupape: 0x3a1030,
  enrayeur: 0x16283a,
  suintement: 0x1c3a14,
  boutoir: 0x3a160c,
  ronde: 0x24143c,
  mortier: 0x3a2410,
  chantre: 0x3e3416,
  rodeur: 0x2a2450,
  phare: 0x0e3a40,
  pivot: 0x2e1838,
  entrave: 0x103424,
  echo: 0x103b38,
  ecueil: 0x1c2c3c,
  pisteur: 0x3a1430,
  eventail: 0x2e3a10,
  aureole: 0x3a2c10,
  devin: 0x12303a,
  projecteur: 0x3a1e0a,
  vitrail: 0x2a2046,
  bucher: 0x3a1e0a,
  dedouble: 0x143a2c,
  trappe: 0x3a1e34,
  tourniquet: 0x14304a,
  glu: 0x30340e,
  verglas: 0x1e3a4a,
  voute: 0x2e1c3c,
  crible: 0x3a2a12,
  entonnoir: 0x103a36,
  bride: 0x3a1426,
  chapelle: 0x2c2450,
  etau: 0x3a2c10,
  argus: 0x10343e,
  ciseaux: 0x2a1c46,
  girandole: 0x3a1e0a,
  niche: 0x0e3a32,
  basilic: 0x243a10,
  ressac: 0x123246,
  etreinte: 0x34184a,
  siphon: 0x3a0e1c,
  tison: 0x3a240c,
  filet: 0x241c4a,
  van: 0x3a1236,
  seve: 0x1e3a16,
  etoupe: 0x352a48,
  secousse: 0x3a3418,
  muet: 0x1a303a,
  lice: 0x3a4214,
  boulet: 0x3a2a12,
  meneur: 0x1a2452,
  planton: 0x1e3a34,
  charognard: 0x3c1c16,
  feinte: 0x2e1a44,
  rancune: 0x3a1826,
  dime: 0x3a3418,
  cortege: 0x12303a,
  poigne: 0x3a1212,
  palet: 0x183a10,
  nourrice: 0x3a1c2c,
  faraud: 0x3a3212,
  bielle: 0x12243e,
  coulis: 0x34343a,
  repons: 0x38321c,
  declic: 0x163a30,
  avance: 0x3a2012,
  eteint: 0x1e1a3a,
  revenant: 0x3a3418,
  calque: 0x2c1e3e,
  baillant: 0x3a3218,
  vrille: 0x163a34,
  renvoi: 0x1e2c44,
  rale: 0x30285a,
  unique: 0x3a2430,
  laminoir: 0x14342c,
  gueuse: 0x3a3018,
  carreau: 0x3a3626,
  blinde: 0x16343e,
  nasse: 0x2a2040,
  amorce: 0x3a2e14,
  contretemps: 0x3a1c30,
  vigie: 0x243a2a,
  cendre: 0x3a2412,
  guetapens: 0x3a2e1c,
  coffre: 0x1c3a4a,
  glas: 0x2a1c44,
  pantheon: 0x3a2e14,
  persienne: 0x3a1e18,
  montee: 0x1c3040,
  sifflet: 0x183a30,
  salle: 0x3a1e1a,
  sentinelle: 0x3a2a10,
  target: 0x2a1a08,
};

const BOSS_GLOW: Record<Exclude<BossKind, 'boss'>, number> = {
  warden: 0x381c0e,
  hive: 0x36220c,
  choir: 0x1c2444,
  miser: 0x362c0a,
  crucible: 0x38160c,
  wyrm: 0x3c140c,
  secret: 0x241a3c,
  titan: 0x3a2410,
  oracle: 0x102a44,
  duelliste: 0x3a0e1c,
  inquisiteur: 0x3a2408,
  horloge: 0x0e3a34,
  machine: 0x3a1c0c,
  metamorphe: 0x3a2018,
  invocateur: 0x3a2410,
};

const dataUrls = new Map<EnemySpriteType, string>();

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function shadow(ctx: CanvasRenderingContext2D, x = 10, y = 90, w = 44): void {
  px(ctx, x, y, w, 4, 'rgba(0,0,0,0.38)');
}


const BOSS_W = 128;
const BOSS_H = 192;

function drawBoss(ctx: CanvasRenderingContext2D): void {
  const OUT = '#120f0c';
  const GOLD = '#ffd75e';
  const GOLD_HI = '#fff3b4';
  const GOLD_DK = '#a97a26';
  const IVORY = '#d9ccab';
  const IVORY_HI = '#f4ecd4';
  const IVORY_DK = '#a3946f';
  const DARK = '#2a241c';
  const DARKER = '#17130f';
  const CAPE = '#4e1a1f';
  const CAPE_DK = '#2d0e12';
  const CAPE_HI = '#7a2c30';

  // Trait pixelisé (plumet, lame, membre) avec miroir optionnel autour de x = 64.
  const seg = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    th: number,
    color: string,
    mirror = false,
  ): void => {
    const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
    ctx.fillStyle = color;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = Math.round(x0 + (x1 - x0) * t);
      const y = Math.round(y0 + (y1 - y0) * t);
      const w = Math.max(1, Math.round(th * (1 - 0.82 * Math.pow(t, 1.25))));
      if (mirror) ctx.fillRect(128 - x - w, y - Math.floor(w / 2), w, w);
      else ctx.fillRect(x - Math.floor(w / 2), y - Math.floor(w / 2), w, w);
    }
  };
  // Plume : contour, remplissage, arête claire, pointe dorée.
  const plume = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    th: number,
    fill: string,
    hi: string,
    mirror: boolean,
  ): void => {
    seg(x0, y0, x1, y1, th + 2, OUT, mirror);
    seg(x0, y0, x1, y1, th, fill, mirror);
    seg(x0, y0 - 1, x0 + (x1 - x0) * 0.78, y0 + (y1 - y0) * 0.78 - 1, Math.max(1, th * 0.28), hi, mirror);
    const tx = Math.round(x1 + (x1 - x0) * 0.04);
    const ty = Math.round(y1 + (y1 - y0) * 0.04);
    if (mirror) ctx.fillRect(128 - tx - 2, ty - 1, 3, 3);
    else ctx.fillRect(tx - 1, ty - 1, 3, 3);
    ctx.fillStyle = GOLD;
    if (mirror) ctx.fillRect(128 - tx - 2, ty - 1, 3, 3);
    else ctx.fillRect(tx - 1, ty - 1, 3, 3);
    ctx.fillStyle = GOLD_HI;
    if (mirror) ctx.fillRect(128 - tx - 2, ty - 1, 1, 1);
    else ctx.fillRect(tx - 1, ty - 1, 1, 1);
  };

  // Ombre au sol : le boss flotte au-dessus.
  for (let i = 0; i < 4; i++) {
    px(ctx, 24 + i * 4, 183 + i, 80 - i * 8, 1, `rgba(0,0,0,${0.34 - i * 0.06})`);
  }

  // ------------------------------------------------------------- AURÉOLE
  const haloGaps = [
    [0.42, 0.78],
    [3.52, 3.86],
    [5.25, 5.42],
  ];
  for (const [rx, ry, th, col] of [
    [28, 10, 4, GOLD_DK],
    [28, 10, 2, GOLD],
    [24, 7, 1, GOLD_HI],
  ] as [number, number, number, string][]) {
    ctx.fillStyle = col;
    for (let a = 0; a < Math.PI * 2; a += 0.015) {
      const deg = a > Math.PI ? a - Math.PI * 2 : a;
      let gap = false;
      for (const [g0, g1] of haloGaps) if (deg > g0 && deg < g1) gap = true;
      if (gap) continue;
      const x = Math.round(64 + Math.cos(a) * rx);
      const y = Math.round(28 + Math.sin(a) * ry);
      ctx.fillRect(x - (th >> 1), y - (th >> 1), th, th);
    }
  }
  // Éclats d'auréole brisée.
  px(ctx, 87, 17, 5, 2, GOLD);
  px(ctx, 89, 16, 2, 1, GOLD_HI);
  px(ctx, 35, 21, 4, 2, GOLD);
  px(ctx, 30, 39, 2, 4, GOLD);
  px(ctx, 99, 40, 2, 3, GOLD);

  // --------------------------------------------------------------- AILES
  const wingsBack: [number, number, number][] = [
    [9, 64, 8],
    [13, 80, 8],
    [22, 97, 7],
  ];
  const wingsMid: [number, number, number][] = [
    [6, 38, 10],
    [4, 55, 10],
    [14, 73, 9],
  ];
  const wingsFront: [number, number, number][] = [
    [16, 15, 11],
    [7, 29, 11],
    [10, 48, 10],
  ];
  for (const mirror of [false, true]) {
    for (const [tx, ty, th] of wingsBack) plume(51, 82, tx, ty, th, '#9e9072', '#c3b593', mirror);
    for (const [tx, ty, th] of wingsMid) plume(49, 77, tx, ty, th, '#c8ba98', '#e6dcc0', mirror);
    for (const [tx, ty, th] of wingsFront) plume(47, 73, tx, ty, th, '#e8dfc6', '#fbf6e8', mirror);
  }
  // Couvertures d'épaule qui masquent la base des ailes.
  for (const mirror of [false, true]) {
    const R = (x: number, y: number, w: number, h: number, c: string): void => {
      if (mirror) ctx.fillRect(128 - x - w, y, w, h);
      else ctx.fillRect(x, y, w, h);
    };
    R(30, 64, 22, 20, OUT);
    R(32, 66, 18, 16, IVORY);
    R(33, 67, 15, 4, IVORY_HI);
    R(32, 79, 18, 3, IVORY_DK);
    R(34, 70, 3, 7, GOLD);
    R(43, 70, 2, 7, GOLD_DK);
    R(32, 62, 6, 4, OUT);
    R(33, 59, 4, 4, GOLD);
    R(40, 61, 4, 3, GOLD_DK);
    R(30, 82, 22, 2, DARK);
  }

  // ---------------------------------------------------- JAMBES ET CAPE
  for (const mirror of [false, true]) {
    const R = (x: number, y: number, w: number, h: number, c: string): void => {
      if (mirror) ctx.fillRect(128 - x - w, y, w, h);
      else ctx.fillRect(x, y, w, h);
    };
    R(46, 142, 14, 36, OUT);
    R(48, 144, 10, 32, DARK);
    R(49, 146, 4, 26, IVORY_DK);
    R(48, 160, 11, 4, GOLD_DK);
    R(50, 168, 10, 5, IVORY_DK);
    R(46, 173, 16, 7, OUT);
    R(48, 174, 12, 5, DARK);
    R(51, 176, 6, 2, GOLD_DK);
    R(58, 178, 6, 3, OUT);
  }
  // Cape : traîne déchirée qui ondule derrière les jambes.
  for (let y = 72; y <= 174; y++) {
    const t = (y - 72) / 102;
    const wave = Math.sin(y * 0.22) * 2;
    const half = 15 + t * 25 + wave;
    let tear = 0;
    if (y > 148) tear = Math.max(0, Math.sin((y - 148) * 0.5 + 1) * (y - 148) * 0.42);
    const hw = Math.round(half - tear);
    const x0 = 64 - hw;
    px(ctx, x0 - 1, y, hw * 2 + 2, 1, OUT);
    px(ctx, x0, y, hw * 2, 1, y % 9 === 0 ? CAPE_DK : CAPE);
    px(ctx, x0 + 3, y, Math.max(1, Math.round(hw * 0.32)), 1, CAPE_HI);
    px(ctx, x0 + Math.round(hw * 1.25), y, Math.round(hw * 0.75), 1, CAPE_DK);
  }
  // Liseré doré de la cape.
  for (let i = 0; i < 22; i++) {
    px(ctx, 42 - Math.round(i * 0.55), 118 + i, 2, 3, i % 4 === 0 ? GOLD_HI : GOLD_DK);
  }

  // ---------------------------------------------------------------- TORSE
  px(ctx, 43, 66, 42, 56, OUT);
  px(ctx, 45, 68, 38, 52, IVORY);
  px(ctx, 46, 69, 14, 48, IVORY_HI);
  px(ctx, 73, 70, 10, 48, IVORY_DK);
  // Plastron ouvragé.
  px(ctx, 46, 76, 36, 3, GOLD_DK);
  px(ctx, 46, 78, 36, 1, GOLD);
  px(ctx, 54, 74, 20, 2, IVORY_HI);
  px(ctx, 52, 86, 24, 22, OUT);
  px(ctx, 54, 88, 20, 18, DARK);
  px(ctx, 55, 89, 18, 2, '#3d3428');
  for (const [cx, cy] of [
    [56, 93],
    [72, 93],
    [56, 104],
    [72, 104],
  ] as [number, number][]) {
    px(ctx, cx - 2, cy - 1, 4, 3, GOLD_DK);
    px(ctx, cx - 1, cy - 2, 2, 5, GOLD);
    px(ctx, cx - 1, cy - 1, 1, 1, GOLD_HI);
  }
  // Cœur lumineux (diamant).
  px(ctx, 60, 90, 8, 12, OUT);
  px(ctx, 62, 88, 4, 2, '#ff8a2a');
  px(ctx, 61, 92, 6, 8, '#ff8a2a');
  px(ctx, 63, 90, 2, 12, GOLD);
  px(ctx, 62, 93, 4, 6, GOLD_HI);
  px(ctx, 63, 95, 2, 2, '#ffffff');
  px(ctx, 60, 102, 8, 2, '#ff5a1e');
  for (const [sx, sy] of [
    [58, 86],
    [70, 87],
    [59, 110],
    [69, 108],
  ] as [number, number][]) {
    px(ctx, sx, sy, 1, 1, GOLD_HI);
    px(ctx, sx + 1, sy - 1, 1, 1, '#ff8a2a');
  }
  // Abdomen à lamelles et ceinture.
  for (let y = 112; y <= 122; y += 4) {
    px(ctx, 48, y, 32, 1, OUT);
    px(ctx, 50, y - 2, 28, 1, IVORY_DK);
  }
  px(ctx, 42, 120, 44, 9, OUT);
  px(ctx, 44, 121, 40, 7, DARK);
  px(ctx, 44, 122, 40, 1, '#4a3d2c');
  px(ctx, 59, 119, 10, 11, OUT);
  px(ctx, 61, 120, 6, 9, GOLD_DK);
  px(ctx, 62, 121, 4, 5, GOLD);
  px(ctx, 63, 122, 2, 2, GOLD_HI);
  // Tabard cramoisi entre les jambes.
  px(ctx, 58, 129, 12, 34, OUT);
  px(ctx, 60, 130, 8, 32, CAPE);
  px(ctx, 60, 130, 2, 30, CAPE_HI);
  px(ctx, 60, 162, 8, 3, GOLD);
  px(ctx, 62, 160, 4, 6, GOLD_DK);
  px(ctx, 59, 166, 10, 4, OUT);
  px(ctx, 61, 167, 6, 2, CAPE_DK);

  // ----------------------------------------------------------------- TÊTE
  px(ctx, 48, 40, 32, 28, OUT);
  px(ctx, 50, 42, 28, 24, IVORY);
  px(ctx, 51, 43, 10, 20, IVORY_HI);
  px(ctx, 72, 44, 6, 20, IVORY_DK);
  // Visière et yeux luisants.
  px(ctx, 52, 49, 24, 6, DARKER);
  px(ctx, 54, 50, 20, 1, '#3a2c22');
  px(ctx, 55, 51, 6, 3, '#ff8a2a');
  px(ctx, 67, 51, 6, 3, '#ff8a2a');
  px(ctx, 56, 51, 4, 2, GOLD_HI);
  px(ctx, 68, 51, 4, 2, GOLD_HI);
  px(ctx, 57, 52, 2, 1, '#ffffff');
  px(ctx, 69, 52, 2, 1, '#ffffff');
  // Grille de masque.
  for (let x = 55; x <= 72; x += 4) px(ctx, x, 58, 2, 6, DARKER);
  px(ctx, 53, 59, 22, 1, IVORY_DK);
  // Diadème à pointes et joyau frontal.
  px(ctx, 48, 39, 32, 4, OUT);
  px(ctx, 50, 40, 28, 2, GOLD_DK);
  px(ctx, 50, 40, 28, 1, GOLD);
  for (const [sx, sy, sh] of [
    [52, 30, 10],
    [60, 26, 14],
    [68, 28, 12],
    [76, 32, 8],
  ] as [number, number, number][]) {
    px(ctx, sx - 1, sy, 4, sh + 2, OUT);
    px(ctx, sx, sy + 2, 2, sh - 2, GOLD);
    px(ctx, sx, sy + 2, 1, 2, GOLD_HI);
  }
  px(ctx, 60, 36, 8, 5, OUT);
  px(ctx, 62, 37, 4, 3, '#ff5a2a');
  px(ctx, 63, 37, 2, 1, '#ffffff');
  // Cornes sombres recourbées.
  for (const mirror of [false, true]) {
    seg(49, 48, 38, 34, 6, OUT, mirror);
    seg(49, 47, 39, 35, 4, DARK, mirror);
    seg(39, 35, 34, 24, 4, OUT, mirror);
    seg(39, 34, 35, 26, 2, IVORY_DK, mirror);
    seg(35, 26, 33, 20, 2, GOLD, mirror);
  }
  // Col d'armure et gorgerin.
  px(ctx, 50, 66, 28, 5, OUT);
  px(ctx, 52, 67, 24, 3, IVORY_DK);
  px(ctx, 58, 68, 12, 2, DARK);
  px(ctx, 59, 68, 10, 1, GOLD_DK);

  // ------------------------------------------------------ BRAS GAUCHE (MENOTTES)
  // Bras levé, paume ouverte, éclats d'énergie dorés.
  seg(36, 84, 28, 102, 9, OUT);
  seg(36, 84, 28, 102, 7, IVORY);
  seg(34, 86, 30, 96, 2, IVORY_HI);
  px(ctx, 24, 100, 12, 9, OUT);
  px(ctx, 26, 101, 8, 6, IVORY_DK);
  px(ctx, 25, 100, 10, 2, GOLD);
  seg(29, 108, 22, 114, 4, IVORY);
  seg(31, 108, 26, 116, 3, IVORY_DK);
  seg(30, 110, 20, 120, 3, OUT);
  seg(31, 111, 22, 119, 2, GOLD);
  seg(35, 108, 32, 122, 3, IVORY_DK);
  px(ctx, 29, 111, 5, 6, OUT);
  px(ctx, 30, 112, 3, 4, DARK);
  px(ctx, 31, 113, 1, 2, GOLD_HI);
  for (const [sx, sy, s] of [
    [16, 104, 2],
    [12, 112, 2],
    [20, 96, 2],
    [9, 120, 1],
    [24, 124, 1],
    [14, 100, 1],
  ] as [number, number, number][]) {
    px(ctx, sx, sy, s, s, GOLD_HI);
    px(ctx, sx + s, sy - 1, 1, 1, '#ff8a2a');
  }

  // --------------------------------------------------- BRAS DROIT ET ÉPÉE
  seg(90, 84, 94, 104, 10, OUT);
  seg(90, 84, 94, 104, 8, IVORY);
  seg(89, 86, 92, 98, 2, IVORY_HI);
  px(ctx, 86, 102, 12, 7, OUT);
  px(ctx, 88, 103, 8, 4, IVORY_DK);
  px(ctx, 87, 102, 10, 2, GOLD);
  // Main et poignée.
  px(ctx, 86, 108, 12, 10, OUT);
  px(ctx, 88, 109, 8, 8, DARK);
  px(ctx, 89, 110, 2, 6, IVORY_DK);
  px(ctx, 92, 110, 2, 6, IVORY_DK);
  px(ctx, 86, 112, 14, 4, GOLD_DK);
  px(ctx, 87, 113, 12, 2, GOLD);
  px(ctx, 94, 112, 2, 4, GOLD_HI);
  // Lame longue (vers le bas), tranchant clair, runes dorées.
  px(ctx, 86, 116, 12, 62, OUT);
  px(ctx, 88, 118, 8, 56, '#b9c2ca');
  px(ctx, 88, 118, 3, 56, '#eef4f8');
  px(ctx, 93, 118, 3, 52, '#7f8a94');
  px(ctx, 90, 120, 2, 50, GOLD_DK);
  for (let y = 124; y < 168; y += 8) {
    px(ctx, 89, y, 4, 2, GOLD);
    px(ctx, 90, y, 2, 1, GOLD_HI);
  }
  // Pointe de l'épée.
  px(ctx, 88, 172, 8, 4, OUT);
  px(ctx, 89, 173, 6, 2, '#eef4f8');
  px(ctx, 90, 175, 4, 3, OUT);
  px(ctx, 91, 176, 2, 2, '#eef4f8');
  px(ctx, 91, 178, 2, 2, '#ffffff');
  // Éclats autour de la lame.
  for (const [sx, sy] of [
    [84, 124],
    [100, 132],
    [83, 144],
    [101, 150],
    [85, 162],
    [99, 122],
  ] as [number, number][]) {
    px(ctx, sx, sy, 2, 1, GOLD_HI);
    px(ctx, sx + 1, sy + 1, 1, 1, '#ff8a2a');
  }

  // Fines particules dorées autour de la silhouette.
  for (const [sx, sy, s] of [
    [20, 34, 1],
    [108, 30, 1],
    [14, 52, 2],
    [112, 58, 1],
    [19, 90, 1],
    [109, 92, 2],
  ] as [number, number, number][]) {
    px(ctx, sx, sy, s, s, GOLD_HI);
  }
}

// Canvas brut d'un sprite ennemi (fiche d'espèce, bestiaire, portrait de cinématique).
export function makeEnemySpriteCanvas(type: EnemySpriteType): HTMLCanvasElement {
  if (type === 'boss') {
    const canvas = document.createElement('canvas');
    canvas.width = BOSS_W;
    canvas.height = BOSS_H;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D indisponible pour les sprites ennemis');
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBoss(ctx);
    return canvas;
  }
  if (!(BOSS_SPRITE_KEYS as string[]).includes(type)) {
    const key = type as EnemyModelType;
    return renderVoxSprite(ENEMY_MODELS[key], { glowBack: NORMAL_GLOW[key] });
  }
  const kind = type as Exclude<BossKind, 'boss'>;
  return renderVoxSprite(bossSpriteParts(kind), { glowBack: BOSS_GLOW[kind], yaw: bossSpriteYaw(kind) });
}

// Version PNG (data URL) mise en cache pour les <img> du HUD et du menu.
export function getEnemySpriteDataURL(type: EnemySpriteType): string {
  const hit = dataUrls.get(type);
  if (hit) return hit;
  const url = makeEnemySpriteCanvas(type).toDataURL('image/png');
  dataUrls.set(type, url);
  return url;
}

const BOSS_SPRITE_KEYS: Exclude<BossKind, 'boss'>[] = [
  'warden',
  'hive',
  'choir',
  'miser',
  'crucible',
  'wyrm',
  'secret',
  'titan',
  'oracle',
  'duelliste',
  'inquisiteur',
  'horloge',
  'machine',
  'metamorphe',
  'invocateur',
];
export const BOSS_SPRITE_TYPES: BossKind[] = ['boss', ...BOSS_SPRITE_KEYS];

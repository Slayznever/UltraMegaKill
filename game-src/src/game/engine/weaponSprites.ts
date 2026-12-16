// Sprites 2D originales pour les armes et les bras à la première personne.
// Dessin au canvas, sans asset externe : pixel art détaillé, éclairage peint et
// couleur de variante. Chaque famille et chaque bras a sa propre silhouette.

import * as THREE from 'three';

const GRID = 4;
const GRID_W = 80;
const GRID_H = 60;
const WIDTH = GRID_W * GRID;
const HEIGHT = GRID_H * GRID;

const OUTLINE = '#07090c';

function cssColor(color: number): string {
  return `#${(color & 0xffffff).toString(16).padStart(6, '0')}`;
}

let activeCtx: CanvasRenderingContext2D | null = null;

function px(x: number, y: number, w: number, h: number, color: string): void {
  if (!activeCtx) return;
  activeCtx.fillStyle = color;
  activeCtx.fillRect(Math.round(x) * GRID, Math.round(y) * GRID, Math.round(w) * GRID, Math.round(h) * GRID);
}

// Panneau métallique : contour noir, base, arête claire en haut/gauche, ombre en bas/droite.
function panel(
  x: number,
  y: number,
  w: number,
  h: number,
  base: string,
  light: string,
  dark: string,
  outline = OUTLINE,
): void {
  px(x - 1, y - 1, w + 2, h + 2, outline);
  px(x, y, w, h, base);
  px(x, y, w, 1, light);
  px(x, y, 1, h - 1, light);
  px(x, y + h - 1, w, 1, dark);
  px(x + w - 1, y + 1, 1, h - 1, dark);
}

function rivet(x: number, y: number, light = '#b8c2ca', dark = '#23292f'): void {
  px(x, y, 2, 2, dark);
  px(x, y, 1, 1, light);
}

function bore(x: number, y: number, w: number, h: number, inner = '#040506'): void {
  px(x - 1, y - 1, w + 2, h + 2, '#11151a');
  px(x, y, w, h, inner);
  px(x, y, w, 1, '#000000');
}

// Gant et avant-bras du joueur, dessinés derrière l'arme.
function drawArm(accent: string, variant: number): void {
  // Manche / avant-bras blindé qui sort du coin inférieur droit.
  panel(63, 45, 17, 15, '#2c333b', '#57626d', '#151a1f');
  panel(68, 41, 12, 9, '#353e47', '#6b7681', '#191e24');
  px(65, 48, 13, 2, '#4a545e');
  px(65, 51, 11, 1, '#1d2329');
  px(74, 53, 5, 4, accent);
  px(75, 54, 3, 1, '#fff3e0');
  px(64, 56, 15, 2, '#101418');
  // Plaque de coude et câble.
  panel(70, 38, 9, 6, '#4a545e', '#87939e', '#22282e');
  px(72, 40, 5, 1, accent);
  // Gant sombre qui tient la poignée.
  panel(54, 36, 10, 11, '#3a2c24', '#6b5141', '#1c1410');
  px(56, 38, 6, 1, '#8a6b54');
  px(55, 42, 8, 1, '#241a15');
  px(59, 33, 6, 5, '#4c3a2f');
  px(60, 34, 4, 1, '#7c604d');
  // Détail de variante sur le poignet.
  if (variant % 2 === 0) {
    px(66, 43, 1, 5, accent);
    px(67, 44, 2, 1, accent);
  } else {
    px(68, 47, 4, 1, accent);
    px(69, 46, 2, 1, '#f6e6d2');
  }
}

function drawRevolver(accent: string, silver: string, variant: number): void {
  const long = variant === 1 ? 5 : 0;
  // Canon principal, âme et reflets.
  panel(4, 19, 32 + long, 8, '#5d6771', '#aab5be', '#2c333a');
  px(5, 21, 29 + long, 1, '#d5dee5');
  px(6, 24, 27 + long, 2, '#3a424a');
  px(4, 19, 2, 8, accent);
  px(5, 20, 1, 2, '#f2fbff');
  bore(2, 21, 3, 4);
  // Frein de bouche / fente de gaz.
  px(10, 18, 2, 2, accent);
  px(14, 20, 2, 1, OUTLINE);
  px(18, 20, 2, 1, OUTLINE);
  px(22, 20, 2, 1, OUTLINE);
  // Guidon.
  panel(8, 15, 3, 4, '#79848e', '#d0d9e0', '#333b42');
  px(9, 16, 1, 2, accent);
  // Barillet à six chambres.
  panel(31, 14, 17, 18, '#56616b', '#9aa6b0', '#252c33');
  px(33, 16, 13, 14, '#3b444d');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.25;
    const cx = 39 + Math.round(Math.cos(a) * 4.2);
    const cy = 23 + Math.round(Math.sin(a) * 4.6);
    px(cx - 1, cy - 1, 3, 3, '#14191e');
    px(cx - 1, cy - 1, 2, 1, '#7d8993');
  }
  px(38, 22, 3, 3, accent);
  px(39, 23, 1, 1, '#fff2dc');
  px(32, 15, 15, 1, '#d0d9e0');
  // Pontet, chien et boîtier.
  panel(45, 15, 9, 19, '#4a545d', '#8c98a2', '#20262c');
  px(47, 18, 5, 2, '#2a3138');
  px(48, 20, 3, 6, accent);
  px(49, 21, 1, 4, '#fff3df');
  px(51, 11, 4, 6, '#6f7a84');
  px(52, 12, 2, 3, accent);
  px(53, 28, 8, 8, OUTLINE);
  px(54, 29, 6, 6, '#23282e');
  px(55, 30, 4, 4, '#3d454d');
  // Poignée en bois et main.
  px(50, 33, 9, 4, OUTLINE);
  px(51, 34, 7, 3, '#4d3223');
  px(52, 37, 8, 7, OUTLINE);
  px(53, 38, 6, 5, '#6a462f');
  px(54, 39, 3, 3, '#94684a');
  px(54, 44, 8, 8, OUTLINE);
  px(55, 45, 6, 6, '#533827');
  px(55, 29, 4, 2, '#aab5be');
  px(56, 31, 2, 3, accent);
  // Poignée sous le canon (variante lourde).
  if (variant === 3) {
    panel(14, 27, 24, 5, '#4d565f', '#97a2ac', '#242a30');
    px(18, 29, 16, 1, accent);
    rivet(15, 28);
    rivet(35, 28);
  } else {
    px(15, 27, 17, 2, '#394149');
    px(16, 28, 14, 1, '#6f7a84');
  }
  // Lunette / rail selon la variante.
  if (variant === 1) {
    panel(24, 10, 15, 5, '#3a424a', '#707c86', '#191e23');
    bore(33, 11, 4, 3, accent);
    px(35, 12, 1, 1, '#fff2d6');
  } else if (variant === 2) {
    panel(5, 17, 7, 3, '#7f8b95', '#d2dbe2', '#343c43');
    px(3, 18, 2, 2, accent);
  }
  // Marque de fabrique.
  px(46, 26, 4, 1, '#c8d2da');
  px(46, 27, 2, 1, silver);
  void silver;
}

function drawShotgun(accent: string, silver: string, variant: number): void {
  const long = variant === 2 ? 4 : 0;
  // Double canon superposé.
  panel(3, 16, 43 + long, 6, '#58636d', '#a8b3bc', '#2a3138');
  panel(3, 23, 43 + long, 7, '#4b555e', '#8d99a3', '#232a30');
  px(7, 18, 34 + long, 1, '#dbe4ea');
  px(7, 25, 33 + long, 1, '#b3bec7');
  px(3, 17, 2, 5, accent);
  px(3, 24, 2, 5, accent);
  bore(1, 18, 3, 3);
  bore(1, 25, 3, 4);
  // Bande de refroidissement et guidon.
  panel(12, 13, 31 + long, 4, '#3e4750', '#7c8791', '#1a2025');
  for (let x = 15; x < 39 + long; x += 5) px(x, 14, 2, 2, accent);
  panel(7, 11, 3, 3, '#7d8892', '#d6dfe5', '#30383f');
  px(8, 11, 1, 1, accent);
  // Boîtier arrière.
  panel(43, 13, 17, 22, '#4d5760', '#929ea8', '#20272d');
  panel(47, 17, 10, 8, '#2e363d', '#5f6a74', '#13171b');
  px(49, 19, 6, 2, accent);
  px(50, 21, 4, 1, '#e8d9b8');
  px(45, 28, 13, 2, '#343c44');
  for (let x = 56; x < 63; x += 3) {
    px(x, 15, 1, 15, '#252c32');
  }
  rivet(45, 16);
  rivet(57, 16);
  // Pompe / fût avant.
  panel(21, 30, 19 + (variant === 3 ? 4 : 0), 7, '#3e4750', '#808c96', '#1b2126');
  px(23, 32, 15 + (variant === 3 ? 4 : 0), 1, accent);
  px(23, 34, 15 + (variant === 3 ? 4 : 0), 1, '#68737d');
  for (let x = 26; x < 37; x += 4) px(x, 32, 1, 4, '#20262c');
  // Poignée, pontet et gant.
  px(49, 33, 8, 4, OUTLINE);
  px(50, 34, 6, 2, '#6a4a33');
  px(50, 37, 8, 7, OUTLINE);
  px(51, 38, 6, 5, '#6e4a32');
  px(52, 39, 3, 3, '#9c7050');
  px(52, 44, 8, 7, OUTLINE);
  px(53, 45, 6, 5, '#553928');
  // Porte-cartouches latéral et fût scié selon la variante.
  if (variant === 0) {
    for (let i = 0; i < 3; i++) {
      px(64, 36 + i * 4, 6, 3, OUTLINE);
      px(65, 37 + i * 4, 4, 1, '#b02a24');
      px(65, 38 + i * 4, 4, 1, '#e0a040');
    }
    px(46, 29, 3, 2, '#a8b3bc');
  } else if (variant === 3) {
    panel(46, 9, 10, 5, '#39424a', '#77838d', '#1a1f24');
    px(52, 10, 3, 3, accent);
    px(53, 11, 1, 1, '#fff3dd');
  } else {
    panel(52, 14, 5, 13, '#3a434b', '#7d8893', '#1c2227');
    px(54, 17, 1, 7, accent);
  }
  void silver;
}

function drawNailgun(accent: string, silver: string, variant: number): void {
  const barrels = variant === 0 ? 4 : 3;
  // Faisceau de canons.
  for (let i = 0; i < barrels; i++) {
    const y = 15 + i * 4;
    panel(3, y, 24, 3, '#434d56', '#8c98a2', '#1c2227');
    px(4, y + 1, 19, 1, i === 1 ? accent : '#c2ccd4');
    px(21, y + 1, 3, 1, accent);
    bore(1, y + 1, 2, 1);
  }
  // Corps principal.
  panel(25, 13, 29, 23, '#4a545e', '#909ca6', '#1f262c');
  panel(29, 16, 21, 8, '#2d353c', '#5f6a74', '#12161a');
  px(31, 18, 17, 1, accent);
  px(34, 20, 11, 1, '#9aa6b0');
  for (let x = 28; x < 53; x += 4) px(x, 31, 2, 2, '#252c32');
  rivet(27, 15);
  rivet(51, 15);
  rivet(51, 31);
  // Tambour de munitions.
  panel(31, 35, 15, 12, '#59646e', '#a5b0ba', '#262d34');
  px(34, 38, 9, 6, '#20262c');
  px(37, 40, 3, 3, accent);
  px(38, 41, 1, 1, '#fff4e2');
  for (const [rx, ry] of [[33, 37], [44, 37], [33, 44], [44, 44]] as [number, number][]) {
    px(rx, ry, 2, 2, '#151a1e');
    px(rx, ry, 1, 1, '#93a0aa');
  }
  // Boîtier, poignée et gant.
  panel(51, 27, 9, 17, '#3c454d', '#7b8791', '#1a2025');
  px(53, 30, 4, 2, accent);
  px(53, 34, 5, 1, '#a9b4bd');
  px(53, 33, 7, 10, OUTLINE);
  px(54, 34, 5, 8, '#61432e');
  px(55, 35, 3, 5, '#916647');
  px(55, 44, 8, 8, OUTLINE);
  px(56, 45, 6, 6, '#523726');
  // Détails de variante : bobine, réservoir, barillet.
  if (variant === 1) {
    panel(12, 12, 7, 15, '#4b555f', '#8f9ba5', '#20272d');
    px(14, 15, 3, 9, accent);
    px(15, 17, 1, 5, '#eaf8ff');
  } else if (variant === 2) {
    panel(43, 8, 13, 6, '#3b444c', '#7e8a94', '#1b2126');
    px(50, 9, 4, 4, accent);
    px(51, 10, 2, 2, '#f0fbff');
    px(44, 20, 6, 5, '#1c2228');
    px(45, 21, 4, 3, accent);
  } else if (variant === 3) {
    panel(8, 13, 8, 18, '#59646e', '#aab5be', '#252c33');
    px(10, 16, 4, 2, accent);
    px(10, 21, 4, 2, accent);
    px(10, 26, 4, 2, accent);
  } else {
    panel(46, 16, 5, 8, '#2d353c', '#6f7a84', '#111519');
    px(48, 18, 1, 4, accent);
  }
  void silver;
}

function drawRailcannon(accent: string, silver: string, variant: number): void {
  // Long rail principal.
  panel(2, 18, 49, 11, '#48525c', '#8f9ba5', '#1d242a');
  px(5, 20, 43, 2, '#b8c4cd');
  px(5, 26, 43, 2, '#2c343b');
  px(2, 21, 3, 6, accent);
  bore(0, 21, 3, 6, '#0a0f14');
  // Rails supérieur et inférieur.
  panel(7, 14, 38, 4, '#5b6670', '#a8b3bc', '#252c33');
  px(9, 15, 32, 1, accent);
  panel(9, 29, 34, 4, '#3c454d', '#7e8993', '#1a2025');
  px(11, 30, 28, 1, accent);
  // Bobines d'accélération.
  for (let i = 0; i < 5; i++) {
    const x = 12 + i * 7;
    panel(x, 12, 4, 22, '#333c44', '#7b8791', '#14191d');
    px(x + 1, 14, 2, 18, accent);
    px(x + 1, 16, 1, 5, '#f2fbff');
    px(x + 1, 24, 1, 4, '#f2fbff');
  }
  // Cellule d'énergie latérale.
  panel(23, 32, 17, 7, '#323b43', '#77828d', '#151a1e');
  px(25, 34, 13, 3, accent);
  px(27, 35, 7, 1, '#fff1d8');
  px(34, 35, 3, 1, '#ffffff');
  // Crosse, poignée, câbles et gant.
  panel(50, 13, 14, 24, '#414a53', '#858f99', '#1b2126');
  panel(53, 17, 8, 8, '#252d33', '#56616b', '#101418');
  px(55, 20, 4, 2, accent);
  for (let y = 29; y < 36; y += 2) px(51, y, 12, 1, '#252c32');
  rivet(52, 15);
  rivet(60, 15);
  px(55, 37, 7, 4, OUTLINE);
  px(56, 38, 5, 2, '#5b4130');
  px(56, 41, 8, 8, OUTLINE);
  px(57, 42, 6, 6, '#6b4831');
  px(58, 43, 3, 3, '#9b6d4d');
  // Détails de variante.
  if (variant === 2) {
    panel(24, 7, 18, 5, '#3a434b', '#7d8993', '#181e23');
    px(37, 8, 4, 3, accent);
    px(39, 9, 1, 1, '#fff0d0');
  } else if (variant === 1) {
    panel(8, 11, 10, 3, '#3b444c', '#808c96', '#181e23');
    px(15, 11, 2, 2, accent);
    px(10, 34, 10, 5, '#2e363e');
    px(12, 36, 6, 1, accent);
  } else {
    panel(9, 34, 9, 4, '#343d45', '#74808a', '#161b20');
    px(11, 35, 5, 2, accent);
  }
  void silver;
}

function drawRocket(accent: string, silver: string, variant: number): void {
  // Tube principal large.
  panel(3, 14, 46, 21, '#46505a', '#8e9aa4', '#1b2127');
  px(6, 17, 39, 2, '#c2ccd4');
  px(6, 22, 39, 2, '#6f7a84');
  px(6, 30, 39, 2, '#2c343b');
  // Bandes de renfort et marquages.
  for (let x = 14; x < 45; x += 11) {
    panel(x, 13, 3, 23, '#343d45', '#7d8993', '#14191e');
    px(x + 1, 16, 1, 17, accent);
  }
  px(8, 26, 5, 3, accent);
  px(24, 26, 8, 2, '#e8d9b8');
  px(25, 27, 6, 1, accent);
  // Bouche et ogive visible.
  panel(1, 12, 6, 25, '#3d4750', '#7b8791', '#151b20');
  px(1, 14, 2, 21, accent);
  bore(0, 17, 3, 15, '#080b0e');
  px(3, 22, 4, 5, '#b23a20');
  px(4, 23, 3, 1, '#ffd08a');
  // Boîtier arrière et évent.
  panel(48, 11, 14, 25, '#3e4851', '#808c96', '#171d22');
  panel(51, 15, 8, 9, '#242c32', '#535e68', '#0f1317');
  px(53, 19, 4, 2, accent);
  for (let y = 27; y < 34; y += 2) px(50, y, 10, 1, '#1c2329');
  rivet(59, 13);
  // Lunette / viseur.
  panel(15, 7, 28, 6, '#37414a', '#76828c', '#161c21');
  px(38, 9, 5, 3, accent);
  px(40, 10, 1, 1, '#fff2dc');
  px(20, 9, 13, 1, '#8d99a3');
  px(21, 11, 2, 2, accent);
  // Poignée, détente et gant.
  panel(46, 35, 10, 5, '#2f383f', '#6a7580', '#12171b');
  px(52, 38, 8, 4, OUTLINE);
  px(53, 39, 6, 2, '#5d402e');
  px(53, 41, 8, 8, OUTLINE);
  px(54, 42, 6, 6, '#6d4a33');
  px(55, 43, 3, 3, '#9c6f4f');
  // Détails de variante.
  if (variant === 1) {
    panel(45, 7, 9, 4, '#3a434b', '#7d8993', '#171d22');
    px(50, 8, 3, 2, accent);
  } else if (variant === 2) {
    panel(11, 34, 15, 5, '#3a434b', '#7f8b95', '#171d22');
    px(14, 36, 9, 1, accent);
    px(16, 37, 5, 1, '#f2c078');
  } else {
    panel(20, 34, 13, 5, '#343d45', '#737f89', '#161b20');
    px(22, 36, 9, 1, accent);
    px(26, 35, 1, 3, '#b9c4cd');
  }
  void silver;
}

// Bras mécaniques : poing fermé au centre-gauche, avant-bras vers le coin inférieur droit.
export function makeArmSprite(arm: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible pour les sprites de bras');
  activeCtx = ctx;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  const id = ((arm % 3) + 3) % 3;
  if (id === 0) {
    // FEEDBACKER : bras fin et précis, rouge/blanc, piston de frappe.
    const red = '#e33a32';
    const steel = '#69747f';
    const bright = '#c7d2db';
    // Avant-bras blindé.
    panel(51, 38, 28, 22, '#3a444d', '#8a96a0', '#171d22');
    panel(57, 33, 22, 12, '#46515b', '#a4b0ba', '#1f262c');
    px(60, 37, 14, 2, red);
    px(62, 39, 10, 1, '#f4d7c8');
    px(65, 44, 11, 2, steel);
    px(67, 47, 8, 1, '#252d33');
    px(70, 50, 8, 3, red);
    px(72, 51, 4, 1, '#ffe9dc');
    rivet(55, 42);
    rivet(74, 42);
    // Cylindre de frappe.
    panel(47, 29, 9, 17, '#333c44', '#7f8b95', '#13181c');
    px(49, 32, 5, 11, red);
    px(50, 34, 3, 2, '#fff0e4');
    px(50, 39, 3, 2, '#fff0e4');
    // Poing fermé.
    panel(24, 24, 24, 22, '#515c66', '#a9b4bd', '#1e252b');
    panel(26, 21, 20, 8, '#66727d', '#c5d0d8', '#283138');
    // Quatre phalanges.
    for (let i = 0; i < 4; i++) {
      const x = 26 + i * 5;
      panel(x, 28, 4, 16, '#5d6872', '#b4bfc8', '#252d33');
      px(x, 30, 4, 2, red);
      px(x + 1, 39, 2, 3, '#2b333a');
    }
    // Pouce replié.
    panel(43, 30, 8, 12, '#4a555f', '#93a0aa', '#1c2328');
    px(45, 32, 5, 2, red);
    px(46, 37, 3, 3, '#8b97a1');
    // Phalanges lumineuses et rivets.
    px(30, 24, 12, 1, '#e4edf3');
    px(32, 48, 3, 2, red);
    px(39, 48, 3, 2, red);
    rivet(25, 26);
    rivet(46, 26);
  } else if (id === 1) {
    // KNUCKLEBLASTER : énorme gantelet orange, knuckles renforcés, pistons.
    const orange = '#ff9a26';
    const yellow = '#ffd05a';
    const steel = '#6e7a85';
    // Avant-bras massif.
    panel(48, 34, 31, 26, '#3d464f', '#929ea8', '#181e23');
    panel(54, 28, 24, 14, '#4b5660', '#aab6c0', '#20282e');
    px(58, 32, 16, 2, orange);
    px(60, 35, 12, 1, yellow);
    for (let x = 54; x < 76; x += 5) {
      px(x, 39, 3, 2, '#252d33');
      px(x, 43, 3, 2, '#252d33');
    }
    px(68, 46, 9, 4, orange);
    px(70, 47, 5, 1, '#fff0c8');
    rivet(51, 38);
    rivet(75, 38);
    // Pistons hydrauliques.
    panel(43, 26, 10, 20, '#2e363e', '#77838d', '#11161a');
    px(45, 29, 6, 13, orange);
    px(46, 31, 2, 10, '#fff2cc');
    px(51, 31, 2, 11, steel);
    // Gantelet surdimensionné.
    panel(14, 21, 33, 29, '#56616b', '#b6c1ca', '#20272d');
    panel(17, 17, 29, 10, '#6d7984', '#d2dce3', '#2a333a');
    // Quatre gros knuckles avec pointes.
    for (let i = 0; i < 4; i++) {
      const x = 17 + i * 7;
      panel(x, 26, 6, 20, '#606c76', '#c1ccd4', '#242c32');
      px(x, 28, 6, 3, orange);
      px(x + 1, 33, 4, 2, '#313a41');
      px(x + 1, 22, 3, 4, yellow);
      px(x + 1, 20, 2, 2, '#fff6da');
      px(x + 2, 43, 2, 2, '#1b2126');
    }
    // Pouce monstrueux.
    panel(40, 27, 12, 17, '#4e5963', '#a0acb6', '#1d242a');
    px(43, 30, 7, 2, orange);
    px(44, 33, 5, 3, yellow);
    px(45, 38, 4, 3, '#394249');
    // Plaques et rivets.
    px(22, 22, 15, 1, '#f0f5f8');
    px(20, 47, 22, 2, '#222a30');
    rivet(15, 24);
    rivet(45, 24);
    px(58, 49, 5, 4, '#242c32');
    px(59, 50, 3, 2, orange);
  } else {
    // WHIPLASH : bras gracile avec treuil, câble et crochet cyan/violet.
    const cyan = '#4fd8ff';
    const violet = '#9a6cff';
    // Avant-bras effilé et treuil.
    panel(58, 39, 22, 20, '#37424b', '#85929c', '#161c21');
    panel(64, 34, 16, 10, '#414d57', '#9aa7b1', '#1c2329');
    px(66, 37, 11, 2, cyan);
    px(68, 39, 7, 1, '#dff8ff');
    // Tambour du treuil, posé sur l’avant-bras.
    panel(55, 29, 16, 14, '#2f3840', '#78848e', '#12171b');
    panel(59, 32, 8, 8, '#1f272d', '#505c66', '#0b0f12');
    px(61, 34, 4, 4, cyan);
    px(62, 35, 2, 2, '#ffffff');
    px(58, 30, 10, 1, violet);
    // Câbles enroulés le long du bras.
    px(58, 45, 16, 1, violet);
    px(60, 47, 14, 1, cyan);
    px(63, 49, 12, 1, '#2a3238');
    px(65, 51, 10, 1, violet);
    px(67, 55, 8, 2, cyan);
    px(69, 56, 4, 1, '#f0fdff');
    // Poignet et bracelet lumineux.
    panel(48, 31, 10, 15, '#343e46', '#7f8c96', '#13181c');
    px(50, 34, 6, 2, violet);
    px(51, 38, 4, 2, cyan);
    px(51, 42, 4, 1, '#8f9ba5');
    // Poing fin.
    panel(32, 24, 19, 19, '#4d5963', '#a8b4be', '#1d242a');
    panel(34, 20, 15, 6, '#64707b', '#c4d0d8', '#273037');
    for (let i = 0; i < 3; i++) {
      const x = 34 + i * 5;
      panel(x, 28, 4, 13, '#59656f', '#b2bec7', '#222a30');
      px(x, 30, 4, 2, cyan);
      px(x + 1, 37, 2, 2, '#2a3339');
    }
    panel(46, 30, 7, 11, '#48535d', '#94a1ab', '#1b2228');
    px(48, 32, 4, 2, violet);
    // Lance-grappin fixé sur les knuckles : deux crocs reliés au poing.
    panel(26, 19, 11, 7, '#3c4750', '#85929c', '#181f24');
    px(29, 21, 6, 2, cyan);
    px(31, 22, 3, 1, '#ffffff');
    // Croc supérieur.
    px(23, 18, 4, 3, violet);
    px(20, 15, 4, 4, cyan);
    px(17, 12, 4, 4, violet);
    px(15, 9, 3, 4, '#a9efff');
    px(15, 8, 2, 2, '#f0fdff');
    // Croc inférieur, plus court.
    px(25, 15, 3, 5, cyan);
    px(22, 11, 4, 5, violet);
    px(21, 8, 3, 4, '#a9efff');
    px(22, 7, 2, 2, '#f0fdff');
    // Rivets et reflets.
    px(33, 21, 13, 1, '#e4edf3');
    rivet(33, 25);
    rivet(47, 25);
    rivet(27, 20);
  }

  activeCtx = null;
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function makeWeaponSprite(family: number, accent: number, variant = 0): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible pour les sprites d’armes');
  activeCtx = ctx;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  const accentCss = cssColor(accent);
  const v = ((variant % 4) + 4) % 4;
  drawArm(accentCss, v);
  switch (family) {
    case 1:
      drawShotgun(accentCss, '#aeb9c2', v);
      break;
    case 2:
      drawNailgun(accentCss, '#aeb9c2', v);
      break;
    case 3:
      drawRailcannon(accentCss, '#aeb9c2', v);
      break;
    case 4:
      drawRocket(accentCss, '#aeb9c2', v);
      break;
    default:
      drawRevolver(accentCss, '#aeb9c2', v);
      break;
  }

  activeCtx = null;
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

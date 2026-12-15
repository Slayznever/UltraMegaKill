// Sprites 2D originales pour les armes à la première personne.
// Dessin au canvas, sans asset externe : silhouette pixel-art + couleur de variante.

import * as THREE from 'three';

const GRID = 3;
const WIDTH = 64 * GRID;
const HEIGHT = 48 * GRID;

function cssColor(color: number): string {
  return `#${(color & 0xffffff).toString(16).padStart(6, '0')}`;
}

let activeCtx: CanvasRenderingContext2D | null = null;

function px(x: number, y: number, w: number, h: number, color: string): void {
  if (!activeCtx) return;
  activeCtx.fillStyle = color;
  activeCtx.fillRect(x * GRID, y * GRID, w * GRID, h * GRID);
}

function drawArm(ctx: CanvasRenderingContext2D, accent: string): void {
  // Bras mécanique de V1, dessiné derrière l’arme.
  px(45, 43, 15, 4, '#0b0d10');
  px(46, 41, 13, 4, '#343a40');
  px(47, 38, 11, 5, '#4b535b');
  px(48, 35, 9, 5, '#5d666e');
  px(49, 33, 7, 4, '#7d878f');
  px(50, 32, 5, 2, '#b8c0c6');
  px(52, 39, 4, 5, '#20252a');
  px(53, 34, 4, 3, accent);
  px(55, 42, 3, 2, '#8d979f');
}

function drawRevolver(ctx: CanvasRenderingContext2D, accent: string): void {
  // Canon long, guidon et hausse.
  px(4, 17, 34, 8, '#0b0d10');
  px(5, 18, 32, 6, '#68727b');
  px(6, 19, 30, 2, '#aeb8c0');
  px(7, 23, 28, 1, '#3d444b');
  px(5, 18, 2, 6, accent);
  px(12, 14, 3, 3, '#0b0d10');
  px(13, 15, 1, 2, accent);
  px(11, 25, 22, 2, '#2b3035');
  px(13, 26, 18, 1, '#68727b');

  // Barillet à six chambres (évite la lecture « visage »).
  px(27, 12, 19, 17, '#0b0d10');
  px(28, 13, 17, 15, '#4a525a');
  px(30, 15, 13, 12, '#69737c');
  px(31, 16, 11, 1, '#aeb8c0');
  px(32, 17, 9, 9, '#3d444b');
  px(33, 18, 2, 2, '#0b0d10');
  px(36, 17, 2, 2, '#0b0d10');
  px(39, 18, 2, 2, '#0b0d10');
  px(39, 22, 2, 2, '#0b0d10');
  px(36, 23, 2, 2, '#0b0d10');
  px(33, 22, 2, 2, '#0b0d10');
  px(36, 20, 2, 2, accent);
  px(44, 13, 2, 5, '#8d979f');
  px(46, 11, 3, 5, '#0b0d10');
  px(47, 12, 1, 3, accent);

  // Poignée inclinée, pontet, gâchette et main.
  px(38, 27, 8, 5, '#0b0d10');
  px(39, 28, 6, 4, '#3b2b22');
  px(40, 32, 7, 5, '#0b0d10');
  px(41, 33, 5, 4, '#3b2b22');
  px(42, 37, 7, 5, '#0b0d10');
  px(43, 38, 5, 4, '#5b4130');
  px(44, 28, 6, 2, '#0b0d10');
  px(49, 30, 2, 4, '#0b0d10');
  px(46, 34, 4, 2, '#0b0d10');
  px(46, 31, 1, 3, '#8d979f');
  px(47, 29, 2, 2, '#b8c0c6');
  px(49, 38, 5, 4, '#0b0d10');
  px(50, 39, 4, 3, '#2b3035');
}

function drawShotgun(ctx: CanvasRenderingContext2D, accent: string): void {
  // Double canon.
  px(3, 15, 39, 9, '#0b0d10');
  px(4, 16, 37, 3, '#68727b');
  px(4, 20, 37, 3, '#4a525a');
  px(5, 17, 35, 1, '#b8c0c6');
  px(3, 17, 2, 6, accent);

  // Boîtier, pompe et poignée.
  px(35, 13, 17, 17, '#0b0d10');
  px(36, 14, 15, 15, '#4a525a');
  px(38, 16, 11, 11, '#69737c');
  px(39, 18, 8, 2, '#aeb8c0');
  px(19, 24, 15, 6, '#0b0d10');
  px(20, 25, 13, 4, accent);
  px(21, 26, 11, 1, '#f0d8a0');
  px(40, 28, 7, 11, '#0b0d10');
  px(41, 29, 5, 9, '#3b2b22');
  px(42, 30, 3, 7, '#5b4130');
  px(44, 34, 6, 4, '#0b0d10');
  px(45, 35, 4, 2, '#8d979f');
  px(47, 36, 4, 4, '#2b3035');
}

function drawNailgun(ctx: CanvasRenderingContext2D, accent: string): void {
  // Trois canons.
  for (let i = 0; i < 3; i++) {
    const y = 16 + i * 4;
    px(3, y, 20, 3, '#0b0d10');
    px(4, y + 1, 18, 1, accent);
  }

  // Corps et tambour.
  px(18, 13, 27, 17, '#0b0d10');
  px(19, 14, 25, 15, '#4a525a');
  px(21, 16, 21, 11, '#69737c');
  px(22, 17, 18, 2, '#aeb8c0');
  px(34, 27, 11, 9, '#0b0d10');
  px(35, 28, 9, 7, '#8d979f');
  px(37, 30, 5, 3, '#20252a');
  px(38, 28, 7, 11, '#0b0d10');
  px(39, 29, 5, 9, '#3b2b22');
  px(40, 30, 3, 7, '#5b4130');
  px(43, 34, 6, 4, '#0b0d10');
  px(44, 35, 4, 2, '#8d979f');
  px(46, 36, 4, 4, '#2b3035');
  px(16, 15, 2, 2, accent);
}

function drawRailcannon(ctx: CanvasRenderingContext2D, accent: string): void {
  // Long tube et bouche.
  px(1, 17, 45, 9, '#0b0d10');
  px(2, 18, 43, 7, '#4a525a');
  px(3, 19, 41, 2, '#8d979f');
  px(1, 19, 2, 5, accent);

  // Bobines d’accélération.
  for (let i = 0; i < 4; i++) {
    const x = 11 + i * 8;
    px(x, 15, 4, 13, '#0b0d10');
    px(x + 1, 16, 2, 11, accent);
    px(x + 1, 17, 1, 2, '#f0f8ff');
  }

  // Crosse et poignée.
  px(41, 13, 15, 17, '#0b0d10');
  px(42, 14, 13, 15, '#4a525a');
  px(44, 16, 9, 11, '#69737c');
  px(45, 18, 7, 2, '#aeb8c0');
  px(43, 28, 7, 11, '#0b0d10');
  px(44, 29, 5, 9, '#3b2b22');
  px(45, 30, 3, 7, '#5b4130');
  px(47, 34, 6, 4, '#0b0d10');
  px(48, 35, 4, 2, '#8d979f');
  px(50, 36, 4, 4, '#2b3035');
}

function drawRocket(ctx: CanvasRenderingContext2D, accent: string): void {
  // Tube large et bouche.
  px(3, 13, 39, 15, '#0b0d10');
  px(4, 14, 37, 13, '#4a525a');
  px(5, 16, 35, 9, '#69737c');
  px(6, 17, 33, 2, '#aeb8c0');
  px(1, 15, 6, 11, '#0b0d10');
  px(2, 16, 4, 9, accent);
  px(2, 18, 2, 5, '#f0d8a0');

  // Boîtier et poignée.
  px(37, 11, 15, 19, '#0b0d10');
  px(38, 12, 13, 17, '#4a525a');
  px(40, 14, 9, 13, '#69737c');
  px(41, 16, 7, 2, '#aeb8c0');
  px(39, 28, 7, 11, '#0b0d10');
  px(40, 29, 5, 9, '#3b2b22');
  px(41, 30, 3, 7, '#5b4130');
  px(43, 34, 6, 4, '#0b0d10');
  px(44, 35, 4, 2, '#8d979f');
  px(46, 36, 4, 4, '#2b3035');
  px(9, 14, 2, 2, accent);
  px(15, 27, 11, 2, accent);
}

export function makeWeaponSprite(family: number, accent: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible pour les sprites d’armes');
  activeCtx = ctx;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  const accentCss = cssColor(accent);
  drawArm(ctx, accentCss);
  switch (family) {
    case 1:
      drawShotgun(ctx, accentCss);
      break;
    case 2:
      drawNailgun(ctx, accentCss);
      break;
    case 3:
      drawRailcannon(ctx, accentCss);
      break;
    case 4:
      drawRocket(ctx, accentCss);
      break;
    default:
      drawRevolver(ctx, accentCss);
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

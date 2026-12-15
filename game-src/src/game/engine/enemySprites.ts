// Sprites pixel-art originaux pour les ennemis. Aucun asset du jeu original.
// Chaque texture est dessinée au canvas puis mise en cache et partagée.

import * as THREE from 'three';

export type EnemySpriteType =
  | 'filth'
  | 'stray'
  | 'schism'
  | 'streetcleaner'
  | 'malicious'
  | 'cerberus'
  | 'soldier'
  | 'drone'
  | 'sentry'
  | 'boss';

const W = 64;
const H = 96;
const cache = new Map<EnemySpriteType, THREE.CanvasTexture>();

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function shadow(ctx: CanvasRenderingContext2D, x = 10, y = 90, w = 44): void {
  px(ctx, x, y, w, 4, 'rgba(0,0,0,0.38)');
}

function eye(ctx: CanvasRenderingContext2D, x: number, y: number, color: string): void {
  px(ctx, x, y, 4, 3, color);
  px(ctx, x + 1, y, 1, 1, '#fff4dc');
}

function drawFilth(ctx: CanvasRenderingContext2D): void {
  shadow(ctx);
  px(ctx, 18, 62, 10, 28, '#2a1511');
  px(ctx, 36, 62, 10, 28, '#2a1511');
  px(ctx, 20, 64, 6, 24, '#5a2a20');
  px(ctx, 38, 64, 6, 24, '#5a2a20');
  px(ctx, 14, 34, 36, 34, '#2a1511');
  px(ctx, 17, 37, 30, 28, '#7a3426');
  px(ctx, 22, 42, 20, 18, '#9a4a34');
  px(ctx, 6, 40, 10, 26, '#2a1511');
  px(ctx, 48, 40, 10, 26, '#2a1511');
  px(ctx, 8, 42, 6, 22, '#6a2e22');
  px(ctx, 50, 42, 6, 22, '#6a2e22');
  px(ctx, 4, 64, 8, 4, '#c8b8a0');
  px(ctx, 52, 64, 8, 4, '#c8b8a0');
  px(ctx, 22, 16, 20, 20, '#2a1511');
  px(ctx, 24, 18, 16, 16, '#8a3a2a');
  px(ctx, 26, 28, 12, 4, '#1a0c0a');
  px(ctx, 27, 28, 2, 3, '#d8c8a8');
  px(ctx, 32, 28, 2, 3, '#d8c8a8');
  px(ctx, 37, 28, 2, 3, '#d8c8a8');
  eye(ctx, 27, 22, '#ff4a2a');
  eye(ctx, 35, 22, '#ff4a2a');
  px(ctx, 18, 34, 4, 10, '#b45a44');
  px(ctx, 42, 34, 4, 10, '#b45a44');
}

function drawStray(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 16, 90, 32);
  px(ctx, 22, 64, 8, 26, '#1a1c20');
  px(ctx, 34, 64, 8, 26, '#1a1c20');
  px(ctx, 24, 66, 4, 22, '#5c6068');
  px(ctx, 36, 66, 4, 22, '#5c6068');
  px(ctx, 18, 34, 28, 34, '#1a1c20');
  px(ctx, 21, 37, 22, 28, '#7a8088');
  px(ctx, 24, 40, 16, 22, '#9aa0aa');
  px(ctx, 12, 38, 8, 30, '#1a1c20');
  px(ctx, 44, 38, 8, 30, '#1a1c20');
  px(ctx, 14, 40, 4, 26, '#6c727a');
  px(ctx, 46, 40, 4, 26, '#6c727a');
  px(ctx, 24, 14, 16, 20, '#1a1c20');
  px(ctx, 26, 16, 12, 16, '#8a9098');
  px(ctx, 28, 20, 8, 4, '#2a2c30');
  eye(ctx, 28, 22, '#ff8a3a');
  eye(ctx, 34, 22, '#ff8a3a');
  px(ctx, 44, 48, 16, 4, '#3a3e44');
  px(ctx, 58, 46, 4, 8, '#8a9098');
  px(ctx, 42, 46, 4, 8, '#2a2c30');
  px(ctx, 18, 34, 28, 3, '#b8b8a8');
}

function drawSchism(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 12, 90, 40);
  px(ctx, 20, 64, 8, 26, '#20140f');
  px(ctx, 36, 64, 8, 26, '#20140f');
  px(ctx, 22, 66, 4, 22, '#6c3c2c');
  px(ctx, 38, 66, 4, 22, '#6c3c2c');
  px(ctx, 16, 36, 32, 32, '#20140f');
  px(ctx, 19, 39, 26, 26, '#8a5a44');
  px(ctx, 8, 40, 8, 28, '#20140f');
  px(ctx, 48, 40, 8, 28, '#20140f');
  px(ctx, 10, 42, 4, 24, '#6c4434');
  px(ctx, 50, 42, 4, 24, '#6c4434');
  px(ctx, 18, 14, 12, 20, '#20140f');
  px(ctx, 34, 14, 12, 20, '#20140f');
  px(ctx, 20, 16, 8, 16, '#a46a50');
  px(ctx, 36, 16, 8, 16, '#a46a50');
  px(ctx, 22, 22, 4, 3, '#ffe27a');
  px(ctx, 38, 22, 4, 3, '#ffe27a');
  px(ctx, 26, 28, 12, 4, '#2a1812');
  px(ctx, 4, 64, 8, 8, '#ffe27a');
  px(ctx, 52, 64, 8, 8, '#ffe27a');
  px(ctx, 6, 66, 4, 4, '#fff4c0');
  px(ctx, 54, 66, 4, 4, '#fff4c0');
  px(ctx, 18, 36, 28, 3, '#c8a080');
}

function drawStreetcleaner(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 12, 90, 40);
  px(ctx, 18, 64, 12, 26, '#1a2018');
  px(ctx, 34, 64, 12, 26, '#1a2018');
  px(ctx, 20, 66, 8, 22, '#46523c');
  px(ctx, 36, 66, 8, 22, '#46523c');
  px(ctx, 14, 32, 36, 36, '#1a2018');
  px(ctx, 17, 35, 30, 30, '#748a70');
  px(ctx, 20, 40, 24, 20, '#8aa080');
  px(ctx, 44, 26, 10, 24, '#2a3028');
  px(ctx, 46, 28, 6, 20, '#5a6a50');
  px(ctx, 22, 14, 20, 20, '#1a2018');
  px(ctx, 24, 16, 16, 16, '#6a7a60');
  px(ctx, 26, 24, 12, 8, '#2a3028');
  px(ctx, 28, 26, 8, 4, '#9aa890');
  eye(ctx, 28, 20, '#ffb040');
  eye(ctx, 34, 20, '#ffb040');
  px(ctx, 8, 44, 8, 6, '#3a4038');
  px(ctx, 4, 42, 6, 10, '#8a9a80');
  px(ctx, 2, 40, 4, 4, '#ff8a30');
  px(ctx, 12, 40, 8, 24, '#2a3028');
  px(ctx, 14, 42, 4, 20, '#5a6a50');
  px(ctx, 18, 32, 28, 3, '#b8c0a8');
}

function drawMalicious(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 8, 90, 48);
  px(ctx, 10, 30, 44, 40, '#2a2622');
  px(ctx, 13, 33, 38, 34, '#8a8070');
  px(ctx, 18, 14, 28, 24, '#2a2622');
  px(ctx, 20, 16, 24, 20, '#c8bca8');
  px(ctx, 22, 22, 8, 6, '#2a1812');
  px(ctx, 34, 22, 8, 6, '#2a1812');
  px(ctx, 23, 23, 6, 4, '#ff7a30');
  px(ctx, 35, 23, 6, 4, '#ff7a30');
  px(ctx, 24, 34, 16, 6, '#2a1812');
  px(ctx, 26, 35, 2, 4, '#d8c8a8');
  px(ctx, 31, 35, 2, 4, '#d8c8a8');
  px(ctx, 36, 35, 2, 4, '#d8c8a8');
  px(ctx, 2, 40, 8, 24, '#2a2622');
  px(ctx, 54, 40, 8, 24, '#2a2622');
  px(ctx, 4, 42, 4, 20, '#8a8070');
  px(ctx, 56, 42, 4, 20, '#8a8070');
  px(ctx, 18, 30, 4, 12, '#5a5048');
  px(ctx, 42, 34, 4, 14, '#5a5048');
  px(ctx, 24, 44, 16, 3, '#5a5048');
  px(ctx, 14, 60, 6, 6, '#6a6058');
  px(ctx, 44, 58, 6, 6, '#6a6058');
}

function drawCerberus(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 6, 90, 52);
  px(ctx, 14, 64, 12, 26, '#1a0e0a');
  px(ctx, 38, 64, 12, 26, '#1a0e0a');
  px(ctx, 16, 66, 8, 22, '#5a382c');
  px(ctx, 40, 66, 8, 22, '#5a382c');
  px(ctx, 10, 36, 44, 32, '#1a0e0a');
  px(ctx, 13, 39, 38, 26, '#966a58');
  px(ctx, 18, 44, 28, 16, '#b08068');
  px(ctx, 2, 40, 10, 28, '#1a0e0a');
  px(ctx, 52, 40, 10, 28, '#1a0e0a');
  px(ctx, 4, 42, 6, 24, '#7a5040');
  px(ctx, 54, 42, 6, 24, '#7a5040');
  px(ctx, 10, 14, 18, 22, '#1a0e0a');
  px(ctx, 36, 14, 18, 22, '#1a0e0a');
  px(ctx, 12, 16, 14, 18, '#a87860');
  px(ctx, 38, 16, 14, 18, '#a87860');
  px(ctx, 14, 22, 4, 3, '#ffb040');
  px(ctx, 20, 22, 4, 3, '#ffb040');
  px(ctx, 40, 22, 4, 3, '#ffb040');
  px(ctx, 46, 22, 4, 3, '#ffb040');
  px(ctx, 16, 30, 6, 3, '#2a1812');
  px(ctx, 42, 30, 6, 3, '#2a1812');
  px(ctx, 8, 10, 4, 8, '#d8c8a8');
  px(ctx, 24, 10, 4, 8, '#d8c8a8');
  px(ctx, 36, 10, 4, 8, '#d8c8a8');
  px(ctx, 52, 10, 4, 8, '#d8c8a8');
  px(ctx, 10, 36, 44, 3, '#c8a080');
}

function drawSoldier(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 14, 90, 36);
  px(ctx, 20, 64, 8, 26, '#1a1814');
  px(ctx, 36, 64, 8, 26, '#1a1814');
  px(ctx, 22, 66, 4, 22, '#5a4a38');
  px(ctx, 38, 66, 4, 22, '#5a4a38');
  px(ctx, 16, 34, 32, 32, '#1a1814');
  px(ctx, 19, 37, 26, 26, '#6a5a44');
  px(ctx, 22, 42, 20, 16, '#8a7658');
  px(ctx, 20, 14, 24, 12, '#2a2820');
  px(ctx, 22, 16, 20, 8, '#7a6a50');
  px(ctx, 22, 24, 20, 12, '#2a2820');
  px(ctx, 24, 26, 16, 8, '#9a8a70');
  eye(ctx, 26, 28, '#ff4a2a');
  eye(ctx, 34, 28, '#ff4a2a');
  px(ctx, 12, 40, 8, 24, '#1a1814');
  px(ctx, 14, 42, 4, 20, '#5a4a38');
  px(ctx, 36, 44, 22, 4, '#2a2820');
  px(ctx, 38, 42, 8, 8, '#5a4a38');
  px(ctx, 58, 42, 4, 8, '#8a8a80');
  px(ctx, 44, 48, 8, 4, '#5a4a38');
  px(ctx, 18, 34, 28, 3, '#b8a888');
}

function drawDrone(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 22, 90, 20);
  px(ctx, 22, 34, 20, 20, '#1a1c20');
  px(ctx, 24, 36, 16, 16, '#8a9098');
  px(ctx, 26, 38, 12, 10, '#b0b8c0');
  px(ctx, 28, 40, 8, 6, '#1a1c20');
  px(ctx, 30, 41, 4, 4, '#ff3a2a');
  px(ctx, 10, 26, 44, 4, '#2a2c30');
  px(ctx, 8, 22, 8, 4, '#5a6068');
  px(ctx, 48, 22, 8, 4, '#5a6068');
  px(ctx, 31, 18, 2, 10, '#5a6068');
  px(ctx, 29, 16, 6, 3, '#ff3a2a');
  px(ctx, 16, 44, 6, 12, '#2a2c30');
  px(ctx, 42, 44, 6, 12, '#2a2c30');
  px(ctx, 18, 46, 2, 8, '#8a9098');
  px(ctx, 44, 46, 2, 8, '#8a9098');
  px(ctx, 28, 56, 8, 10, '#ff8a30');
  px(ctx, 30, 58, 4, 8, '#ffd060');
  px(ctx, 24, 34, 16, 2, '#c8d0d8');
}

function drawSentry(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 12, 90, 40);
  px(ctx, 16, 64, 4, 26, '#1a1c20');
  px(ctx, 44, 64, 4, 26, '#1a1c20');
  px(ctx, 30, 64, 4, 26, '#1a1c20');
  px(ctx, 14, 88, 8, 3, '#5a6068');
  px(ctx, 42, 88, 8, 3, '#5a6068');
  px(ctx, 28, 88, 8, 3, '#5a6068');
  px(ctx, 18, 34, 28, 28, '#1a1c20');
  px(ctx, 21, 37, 22, 22, '#6a7a88');
  px(ctx, 24, 40, 16, 16, '#8a9aa8');
  px(ctx, 22, 18, 20, 16, '#1a1c20');
  px(ctx, 24, 20, 16, 12, '#7a8a98');
  px(ctx, 28, 24, 8, 6, '#1a1c20');
  px(ctx, 30, 25, 4, 4, '#8ad8ff');
  px(ctx, 40, 30, 22, 4, '#2a2c30');
  px(ctx, 60, 28, 4, 8, '#b0b8c0');
  px(ctx, 34, 42, 8, 8, '#5a6068');
  px(ctx, 18, 34, 28, 3, '#b8c8d0');
  px(ctx, 22, 14, 2, 6, '#8ad8ff');
}

function drawBoss(ctx: CanvasRenderingContext2D): void {
  shadow(ctx, 8, 90, 48);
  px(ctx, 22, 62, 8, 28, '#2a2418');
  px(ctx, 34, 62, 8, 28, '#2a2418');
  px(ctx, 18, 34, 28, 32, '#2a2418');
  px(ctx, 21, 37, 22, 26, '#cabf9f');
  px(ctx, 24, 40, 16, 20, '#e0d4b4');
  px(ctx, 24, 16, 16, 18, '#2a2418');
  px(ctx, 26, 18, 12, 14, '#d8cdb4');
  px(ctx, 28, 22, 8, 3, '#2a2418');
  px(ctx, 30, 23, 4, 2, '#ffe9a0');
  px(ctx, 8, 38, 10, 28, '#2a2418');
  px(ctx, 46, 38, 10, 28, '#2a2418');
  px(ctx, 10, 40, 6, 24, '#cabf9f');
  px(ctx, 48, 40, 6, 24, '#cabf9f');
  px(ctx, 18, 10, 28, 3, '#ffe9a0');
  px(ctx, 22, 6, 20, 3, '#ffe9a0');
  px(ctx, 48, 34, 4, 30, '#ffe9a0');
  px(ctx, 50, 32, 4, 4, '#fff4c0');
  px(ctx, 8, 30, 8, 4, '#8a7f68');
  px(ctx, 48, 30, 8, 4, '#8a7f68');
}

export function makeEnemySpriteTexture(type: EnemySpriteType): THREE.CanvasTexture {
  const existing = cache.get(type);
  if (existing) return existing;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible pour les sprites ennemis');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, W, H);
  switch (type) {
    case 'filth':
      drawFilth(ctx);
      break;
    case 'stray':
      drawStray(ctx);
      break;
    case 'schism':
      drawSchism(ctx);
      break;
    case 'streetcleaner':
      drawStreetcleaner(ctx);
      break;
    case 'malicious':
      drawMalicious(ctx);
      break;
    case 'cerberus':
      drawCerberus(ctx);
      break;
    case 'soldier':
      drawSoldier(ctx);
      break;
    case 'drone':
      drawDrone(ctx);
      break;
    case 'sentry':
      drawSentry(ctx);
      break;
    case 'boss':
      drawBoss(ctx);
      break;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(type, tex);
  return tex;
}

export function clearEnemySpriteTextures(): void {
  for (const tex of cache.values()) tex.dispose();
  cache.clear();
}

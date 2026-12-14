// Textures 128×128 générées au canvas : rouille, béton sale, acier, grille, sang.
// Filtrage "nearest" partout : look PSX assumé.

import * as THREE from 'three';
import { mulberry32 } from './mathx';

export type TexKind = 'rust' | 'concrete' | 'steel' | 'grate' | 'blood' | 'skin' | 'bone' | 'glow' | 'splat';

const SIZE = 128;

function makeCanvas(): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible');
  ctx.imageSmoothingEnabled = false;
  return { canvas, ctx };
}

function speckle(ctx: CanvasRenderingContext2D, rnd: () => number, count: number, colors: string[], maxSize = 3): void {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rnd() * colors.length)]!;
    const s = 1 + Math.floor(rnd() * maxSize);
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), s, s);
  }
}

function stains(ctx: CanvasRenderingContext2D, rnd: () => number, count: number): void {
  for (let i = 0; i < count; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const r = 3 + rnd() * 14;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rnd() > 0.5;
    g.addColorStop(0, dark ? 'rgba(20,10,6,0.3)' : 'rgba(90,40,20,0.22)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

function drawRust(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#6d4430';
  ctx.fillRect(0, 0, SIZE, SIZE);
  // Plaques de métal avec liserés
  for (let y = 0; y < SIZE; y += 32) {
    for (let x = 0; x < SIZE; x += 32) {
      ctx.fillStyle = rnd() > 0.4 ? '#7d5036' : '#5e3a28';
      ctx.fillRect(x + 1, y + 1, 30, 30);
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(x, y + 30, 32, 2);
      ctx.fillRect(x + 30, y, 2, 32);
    }
  }
  for (let i = 0; i < 220; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const r = 1 + rnd() * 6;
    ctx.fillStyle = `rgba(${90 + Math.floor(rnd() * 60)},${35 + Math.floor(rnd() * 35)},${18 + Math.floor(rnd() * 20)},0.55)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Coulures verticales
  for (let i = 0; i < 14; i++) {
    const x = Math.floor(rnd() * SIZE);
    const h = 10 + rnd() * 70;
    ctx.fillStyle = `rgba(30,18,12,${0.15 + rnd() * 0.3})`;
    ctx.fillRect(x, Math.floor(rnd() * SIZE), 1 + Math.floor(rnd() * 2), h);
  }
  speckle(ctx, rnd, 500, ['#2b1a11', '#7d5030', '#1b120c'], 2);
  stains(ctx, rnd, 10);
}

function drawConcrete(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#5c5952';
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let i = 0; i < 260; i++) {
    const v = Math.floor(70 + rnd() * 26);
    ctx.fillStyle = `rgba(${v + 6},${v + 3},${v - 2},0.55)`;
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), 1 + Math.floor(rnd() * 3), 1 + Math.floor(rnd() * 3));
  }
  // Fissures anguleuses
  ctx.strokeStyle = 'rgba(15,14,12,0.6)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 8; i++) {
    let x = rnd() * SIZE;
    let y = rnd() * SIZE;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += (rnd() - 0.5) * 26;
      y += (rnd() - 0.5) * 26;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  stains(ctx, rnd, 5);
  speckle(ctx, rnd, 90, ['#3a3833', '#6f6c64', '#46423b'], 2);
}

function drawSteel(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#4a525a';
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let y = 0; y < SIZE; y += 4) ctx.fillRect(0, y, SIZE, 1);
  // Rivets
  for (let y = 8; y < SIZE; y += 24) {
    for (let x = 8; x < SIZE; x += 24) {
      ctx.fillStyle = '#575f66';
      ctx.fillRect(x, y, 3, 3);
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(x + 1, y + 3, 3, 1);
    }
  }
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = `rgba(${80 + Math.floor(rnd() * 50)},${48 + Math.floor(rnd() * 30)},${30 + Math.floor(rnd() * 20)},0.35)`;
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), 2 + Math.floor(rnd() * 10), 1 + Math.floor(rnd() * 4));
  }
  speckle(ctx, rnd, 400, ['#2a2f33', '#4d555c', '#63707a'], 2);
  stains(ctx, rnd, 6);
}

function drawGrate(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.strokeStyle = '#4b4a45';
  ctx.lineWidth = 5;
  for (let x = 0; x < SIZE; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x + 4, 0);
    ctx.lineTo(x + 4, SIZE);
    ctx.stroke();
  }
  ctx.lineWidth = 4;
  for (let y = 0; y < SIZE; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y + 3);
    ctx.lineTo(SIZE, y + 3);
    ctx.stroke();
  }
  speckle(ctx, rnd, 120, ['#6b5a48', '#2e2c28', '#7a4326'], 2);
}

function drawBlood(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.fillStyle = 'rgba(150,8,14,0.95)';
  ctx.beginPath();
  ctx.ellipse(SIZE / 2, SIZE / 2, SIZE * 0.44, SIZE * 0.36, rnd() * 3, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 30; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 20 + rnd() * 42;
    const r = 1 + rnd() * 6;
    ctx.fillStyle = `rgba(${90 + Math.floor(rnd() * 60)},2,6,${0.5 + rnd() * 0.45})`;
    ctx.beginPath();
    ctx.arc(SIZE / 2 + Math.cos(a) * d, SIZE / 2 + Math.sin(a) * d, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Éclaboussures projetées
  for (let i = 0; i < 14; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 30 + rnd() * 30;
    ctx.fillStyle = 'rgba(120,4,8,0.8)';
    ctx.fillRect(SIZE / 2 + Math.cos(a) * d, SIZE / 2 + Math.sin(a) * d, 4 + rnd() * 10, 1 + rnd() * 2);
  }
}

function drawSkin(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#9c6c58';
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let i = 0; i < 300; i++) {
    const v = Math.floor(120 + rnd() * 60);
    ctx.fillStyle = `rgba(${v},${Math.floor(v * 0.68)},${Math.floor(v * 0.55)},0.5)`;
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), 2 + Math.floor(rnd() * 5), 1 + Math.floor(rnd() * 4));
  }
  // Plaies
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = 'rgba(70,4,6,0.9)';
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    ctx.beginPath();
    ctx.ellipse(x, y, 4 + rnd() * 9, 2 + rnd() * 4, rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBone(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#cfc4ac';
  ctx.fillRect(0, 0, SIZE, SIZE);
  speckle(ctx, rnd, 200, ['#a89b83', '#e3dcc9', '#8b7f69'], 2);
}

function drawGlow(ctx: CanvasRenderingContext2D): void {
  const g = ctx.createRadialGradient(SIZE / 2, SIZE / 2, 0, SIZE / 2, SIZE / 2, SIZE / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function drawSplat(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.clearRect(0, 0, SIZE, SIZE);
  const g = ctx.createRadialGradient(SIZE / 2, SIZE / 2, 4, SIZE / 2, SIZE / 2, SIZE / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.7)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 18 + rnd() * 40;
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(SIZE / 2 + Math.cos(a) * d, SIZE / 2 + Math.sin(a) * d, 2 + rnd() * 5, 2 + rnd() * 5);
  }
}

export function makeTexture(kind: TexKind, seed = 7): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas();
  const rnd = mulberry32(seed + kind.length * 97);
  switch (kind) {
    case 'rust':
      drawRust(ctx, rnd);
      break;
    case 'concrete':
      drawConcrete(ctx, rnd);
      break;
    case 'steel':
      drawSteel(ctx, rnd);
      break;
    case 'grate':
      drawGrate(ctx, rnd);
      break;
    case 'blood':
      drawBlood(ctx, rnd);
      break;
    case 'skin':
      drawSkin(ctx, rnd);
      break;
    case 'bone':
      drawBone(ctx, rnd);
      break;
    case 'glow':
      drawGlow(ctx);
      break;
    case 'splat':
      drawSplat(ctx, rnd);
      break;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 1;
  return tex;
}

export interface TextureSet {
  rust: THREE.CanvasTexture;
  concrete: THREE.CanvasTexture;
  steel: THREE.CanvasTexture;
  grate: THREE.CanvasTexture;
  blood: THREE.CanvasTexture;
  skin: THREE.CanvasTexture;
  bone: THREE.CanvasTexture;
  glow: THREE.CanvasTexture;
  splat: THREE.CanvasTexture;
}

export function makeTextureSet(): TextureSet {
  return {
    rust: makeTexture('rust', 3),
    concrete: makeTexture('concrete', 11),
    steel: makeTexture('steel', 23),
    grate: makeTexture('grate', 5),
    blood: makeTexture('blood', 42),
    skin: makeTexture('skin', 8),
    bone: makeTexture('bone', 19),
    glow: makeTexture('glow', 1),
    splat: makeTexture('splat', 31),
  };
}

// Clone d'une texture avec un motif de répétition adapté à la taille du mur.
export function tiled(base: THREE.Texture, repeatX: number, repeatY: number): THREE.Texture {
  const tex = base.clone();
  tex.needsUpdate = true;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(Math.max(0.25, repeatX), Math.max(0.25, repeatY));
  return tex;
}

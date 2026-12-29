// Textures 256×256 générées au canvas : rouille, béton, acier, grille, sang,
// métal du coffre, lave de la fournaise et bandes de danger.
// Filtrage "nearest" partout : netteté pixel-art, mais beaucoup plus de détail peint.

import * as THREE from 'three';
import { mulberry32 } from './mathx';

export type TexKind =
  | 'rust'
  | 'concrete'
  | 'steel'
  | 'grate'
  | 'blood'
  | 'skin'
  | 'bone'
  | 'glow'
  | 'splat'
  | 'hazard'
  | 'ember'
  | 'tile'
  | 'abyss'
  | 'scorch'
  | 'marble'
  | 'brass';

const SIZE = 256;

// v1.37 : force du relief (carte de normales dérivée de la luminance de la texture) par surface.
const NORMAL_STRENGTH: Partial<Record<TexKind, number>> = {
  rust: 1.5,
  concrete: 1.6,
  steel: 1.55,
  grate: 1.0,
  blood: 0.6,
  hazard: 1.2,
  ember: 1.8,
  tile: 1.55,
  abyss: 1.8,
  marble: 1.45,
  brass: 1.6,
};

// Carte de normales (Sobel sur la luminance, bords bouclés) : joints, rivets, chanfreins et fissures
// prennent un vrai relief à la lumière, sans géométrie supplémentaire.
function makeNormalMap(src: HTMLCanvasElement, strength: number): THREE.CanvasTexture {
  const w = src.width;
  const h = src.height;
  const sctx = src.getContext('2d');
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const octx = out.getContext('2d');
  if (!sctx || !octx) throw new Error('Canvas 2D indisponible');
  const data = sctx.getImageData(0, 0, w, h).data;
  let height = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    height[i] = (data[i * 4]! * 0.299 + data[i * 4 + 1]! * 0.587 + data[i * 4 + 2]! * 0.114) / 255;
  }
  // Lissage 3×3 (deux passes) : garde les joints, dalles et rivets, efface le grain fin qui ferait du bruit.
  for (let pass = 0; pass < 2; pass++) {
    const next = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const yy = (y + dy + h) % h;
          for (let dx = -1; dx <= 1; dx++) sum += height[yy * w + ((x + dx + w) % w)]!;
        }
        next[y * w + x] = sum / 9;
      }
    }
    height = next;
  }
  const at = (x: number, y: number): number => height[((y + h) % h) * w + ((x + w) % w)]!;
  const img = octx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1) - (at(x - 1, y - 1) + 2 * at(x - 1, y) + at(x - 1, y + 1));
      const dy = at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1) - (at(x - 1, y - 1) + 2 * at(x, y - 1) + at(x + 1, y - 1));
      let nx = -dx * strength;
      let ny = dy * strength;
      let nz = 1;
      const inv = 1 / Math.hypot(nx, ny, nz);
      nx *= inv;
      ny *= inv;
      nz *= inv;
      const o = (y * w + x) * 4;
      img.data[o] = Math.round((nx * 0.5 + 0.5) * 255);
      img.data[o + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      img.data[o + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      img.data[o + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(out);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.name = 'normal';
  return tex;
}

function makeCanvas(): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible');
  ctx.imageSmoothingEnabled = false;
  return { canvas, ctx };
}

function speckle(ctx: CanvasRenderingContext2D, rnd: () => number, count: number, colors: string[], maxSize = 4): void {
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
    const r = 8 + rnd() * 34;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rnd() > 0.4;
    g.addColorStop(0, dark ? 'rgba(8,7,6,0.34)' : 'rgba(130,62,28,0.22)');
    g.addColorStop(0.65, dark ? 'rgba(8,7,6,0.14)' : 'rgba(110,52,24,0.09)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

function rivet(ctx: CanvasRenderingContext2D, x: number, y: number, light: string, dark: string): void {
  ctx.fillStyle = dark;
  ctx.fillRect(x, y, 5, 5);
  ctx.fillStyle = light;
  ctx.fillRect(x + 1, y + 1, 3, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.fillRect(x + 1, y + 1, 1, 1);
}

function crack(ctx: CanvasRenderingContext2D, rnd: () => number, x: number, y: number, steps: number, color: string): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1 + Math.floor(rnd() * 2);
  ctx.beginPath();
  ctx.moveTo(x, y);
  let px = x;
  let py = y;
  let angle = rnd() * Math.PI * 2;
  for (let i = 0; i < steps; i++) {
    angle += (rnd() - 0.5) * 1.1;
    px += Math.cos(angle) * (8 + rnd() * 14);
    py += Math.sin(angle) * (6 + rnd() * 12);
    ctx.lineTo(px, py);
    if (rnd() > 0.72) {
      const bx = px + (rnd() - 0.5) * 22;
      const by = py + (rnd() - 0.5) * 22;
      ctx.moveTo(px, py);
      ctx.lineTo(bx, by);
      ctx.moveTo(px, py);
    }
  }
  ctx.stroke();
}

function drawRust(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#4e2d1f';
  ctx.fillRect(0, 0, SIZE, SIZE);
  // Plaques de métal 64×64 avec biseaux clairs et ombres portées.
  const tones = ['#6f432c', '#7c4c31', '#653b27', '#74482f', '#5c3524'];
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      ctx.fillStyle = tones[Math.floor(rnd() * tones.length)]!;
      ctx.fillRect(x + 2, y + 2, 60, 60);
      // Biseau supérieur / gauche.
      ctx.fillStyle = 'rgba(255,196,142,0.16)';
      ctx.fillRect(x + 2, y + 2, 60, 2);
      ctx.fillRect(x + 2, y + 2, 2, 60);
      // Ombre inférieure / droite.
      ctx.fillStyle = 'rgba(16,8,5,0.45)';
      ctx.fillRect(x + 2, y + 60, 60, 2);
      ctx.fillRect(x + 60, y + 2, 2, 60);
      // Rainure centrale verticale.
      ctx.fillStyle = 'rgba(20,10,6,0.3)';
      ctx.fillRect(x + 32, y + 6, 1, 52);
      ctx.fillStyle = 'rgba(255,190,135,0.07)';
      ctx.fillRect(x + 33, y + 6, 1, 52);
      // Joints sombres, sans contraste excessif.
      ctx.fillStyle = '#341d14';
      ctx.fillRect(x, y, 64, 1);
      ctx.fillRect(x, y, 1, 64);
      // Rivets aux coins.
      rivet(ctx, x + 7, y + 7, '#b27a58', '#3a1e13');
      rivet(ctx, x + 52, y + 7, '#b27a58', '#3a1e13');
      rivet(ctx, x + 7, y + 52, '#a86e4e', '#3a1e13');
      rivet(ctx, x + 52, y + 52, '#a86e4e', '#3a1e13');
    }
  }
  // Écailles de rouille et taches.
  for (let i = 0; i < 190; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const r = 2 + rnd() * 9;
    const pal = ['#9a4f24', '#b5622a', '#7b3a1d', '#c4722e', '#5a2a17'];
    ctx.fillStyle = pal[Math.floor(rnd() * pal.length)]!;
    ctx.globalAlpha = 0.16 + rnd() * 0.24;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.5 + rnd() * 0.7), rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Traînées verticales de rouille.
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(rnd() * SIZE);
    const y = Math.floor(rnd() * SIZE);
    const h = 24 + rnd() * 110;
    const w = 1 + Math.floor(rnd() * 4);
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(160,72,26,${0.25 + rnd() * 0.3})`);
    g.addColorStop(0.5, `rgba(104,44,16,${0.18 + rnd() * 0.2})`);
    g.addColorStop(1, 'rgba(60,24,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }
  // Éclats et rayures claires.
  for (let i = 0; i < 46; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    ctx.fillStyle = `rgba(226,164,110,${0.16 + rnd() * 0.24})`;
    ctx.fillRect(x, y, 4 + rnd() * 20, 1);
  }
  speckle(ctx, rnd, 320, ['#3a2116', '#7d482a', '#2a160e', '#9a5c34'], 2);
  stains(ctx, rnd, 12);
  // v1.41 : usure plus fine — rangée de rivets le long des joints, éclats de peinture et griffures.
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      for (let k = 14; k < 60; k += 15) {
        rivet(ctx, x + k, y + 3, '#9a6a4c', '#331a11');
        rivet(ctx, x + 3, y + k, '#9a6a4c', '#331a11');
      }
    }
  }
  for (let i = 0; i < 90; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    ctx.fillStyle = `rgba(126,134,142,${0.16 + rnd() * 0.22})`;
    const w = 2 + rnd() * 6;
    ctx.beginPath();
    ctx.ellipse(x, y, w, w * (0.4 + rnd() * 0.5), rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(24,12,8,0.5)';
    ctx.fillRect(x + w * 0.6, y + w * 0.4, w * 0.7, 1);
  }
  for (let i = 0; i < 70; i++) {
    ctx.strokeStyle = `rgba(236,190,148,${0.1 + rnd() * 0.16})`;
    ctx.lineWidth = 1;
    const sx = rnd() * SIZE;
    const sy = rnd() * SIZE;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + (rnd() - 0.5) * 30, sy + (rnd() - 0.5) * 8);
    ctx.stroke();
  }
  stains(ctx, rnd, 6);
}

function drawConcrete(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#45433f';
  ctx.fillRect(0, 0, SIZE, SIZE);
  // Grandes dalles 128×128.
  for (let y = 0; y < SIZE; y += 128) {
    for (let x = 0; x < SIZE; x += 128) {
      const v = 64 + Math.floor(rnd() * 12);
      ctx.fillStyle = `rgb(${v + 4},${v + 2},${v - 3})`;
      ctx.fillRect(x + 4, y + 4, 120, 120);
      ctx.fillStyle = 'rgba(255,250,238,0.055)';
      ctx.fillRect(x + 4, y + 4, 120, 2);
      ctx.fillRect(x + 4, y + 4, 2, 120);
      ctx.fillStyle = 'rgba(8,8,7,0.28)';
      ctx.fillRect(x + 4, y + 121, 120, 2);
      ctx.fillRect(x + 121, y + 4, 2, 120);
      ctx.fillStyle = '#2b2925';
      ctx.fillRect(x, y, 128, 2);
      ctx.fillRect(x, y, 2, 128);
    }
  }
  // Nuages d'humidité et de poussière.
  stains(ctx, rnd, 16);
  // Agrégats et éclats (discrets pour éviter le bruit visuel).
  for (let i = 0; i < 600; i++) {
    const v = Math.floor(92 + rnd() * 56);
    ctx.fillStyle = `rgba(${v + 4},${v},${v - 8},${0.14 + rnd() * 0.2})`;
    const s = 2 + Math.floor(rnd() * 5);
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), s, s);
  }
  for (let i = 0; i < 110; i++) {
    ctx.fillStyle = `rgba(22,21,19,${0.12 + rnd() * 0.24})`;
    const s = 2 + Math.floor(rnd() * 5);
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), s, s);
  }
  // Fissures ramifiées, fines.
  for (let i = 0; i < 5; i++) {
    crack(ctx, rnd, rnd() * SIZE, rnd() * SIZE, 3 + Math.floor(rnd() * 3), 'rgba(16,15,13,0.46)');
  }
  // Traces de rouille / eau.
  for (let i = 0; i < 16; i++) {
    const x = Math.floor(rnd() * SIZE);
    const y = Math.floor(rnd() * SIZE);
    const h = 30 + rnd() * 100;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(88,48,24,${0.28 + rnd() * 0.25})`);
    g.addColorStop(1, 'rgba(40,20,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 2 + Math.floor(rnd() * 5), h);
  }
  // Éclats de béton clairs.
  for (let i = 0; i < 50; i++) {
    ctx.fillStyle = `rgba(188,182,166,${0.12 + rnd() * 0.2})`;
    ctx.fillRect(rnd() * SIZE, rnd() * SIZE, 3 + rnd() * 14, 1 + rnd() * 3);
  }
  // v1.41 : trous de banche, piqûres et coulures fines sur les grandes dalles.
  for (let y = 0; y < SIZE; y += 128) {
    for (let x = 0; x < SIZE; x += 128) {
      for (const [tx, ty] of [[34, 34], [94, 34], [34, 94], [94, 94]] as [number, number][]) {
        ctx.fillStyle = 'rgba(18,17,15,0.55)';
        ctx.beginPath();
        ctx.arc(x + tx, y + ty, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(168,160,144,0.22)';
        ctx.fillRect(x + tx - 2, y + ty - 1, 4, 1);
      }
    }
  }
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = `rgba(20,19,17,${0.14 + rnd() * 0.22})`;
    const s = 1 + Math.floor(rnd() * 3);
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), s, s);
  }
  for (let i = 0; i < 9; i++) {
    crack(ctx, rnd, rnd() * SIZE, rnd() * SIZE, 2 + Math.floor(rnd() * 2), 'rgba(12,11,10,0.34)');
  }
  for (let i = 0; i < 12; i++) {
    const x = Math.floor(rnd() * SIZE);
    const y = Math.floor(rnd() * SIZE);
    const h = 18 + rnd() * 60;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(14,13,12,${0.26 + rnd() * 0.2})`);
    g.addColorStop(1, 'rgba(14,13,12,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 1 + Math.floor(rnd() * 3), h);
  }
}

function drawSteel(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#343d45';
  ctx.fillRect(0, 0, SIZE, SIZE);
  // Panneaux 128×128.
  for (let y = 0; y < SIZE; y += 128) {
    for (let x = 0; x < SIZE; x += 128) {
      ctx.fillStyle = rnd() > 0.5 ? '#3b454e' : '#364049';
      ctx.fillRect(x + 3, y + 3, 122, 122);
      ctx.fillStyle = 'rgba(190,215,232,0.1)';
      ctx.fillRect(x + 3, y + 3, 122, 3);
      ctx.fillRect(x + 3, y + 3, 3, 122);
      ctx.fillStyle = 'rgba(4,7,10,0.3)';
      ctx.fillRect(x + 3, y + 121, 122, 3);
      ctx.fillRect(x + 121, y + 3, 3, 122);
      ctx.fillStyle = '#232c33';
      ctx.fillRect(x, y, 128, 2);
      ctx.fillRect(x, y, 2, 128);
      // Brossage horizontal.
      for (let i = 0; i < 55; i++) {
        ctx.fillStyle = rnd() > 0.45 ? 'rgba(178,204,222,0.06)' : 'rgba(8,12,16,0.12)';
        const ly = y + 8 + Math.floor(rnd() * 112);
        ctx.fillRect(x + 6 + Math.floor(rnd() * 30), ly, 24 + rnd() * 84, 1);
      }
      // Rivets.
      for (const [rx, ry] of [[11, 11], [110, 11], [11, 110], [110, 110]] as [number, number][]) {
        rivet(ctx, x + rx, y + ry, '#a9bccb', '#12181d');
      }
      // Fines rayures diagonales.
      for (let i = 0; i < 4; i++) {
        const sx = x + 20 + rnd() * 80;
        const sy = y + 20 + rnd() * 80;
        ctx.strokeStyle = `rgba(206,224,238,${0.12 + rnd() * 0.18})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 10 + rnd() * 20, sy + 4 + rnd() * 12);
        ctx.stroke();
      }
    }
  }
  // Coulures de graisse et de rouille.
  for (let i = 0; i < 22; i++) {
    const x = Math.floor(rnd() * SIZE);
    const y = Math.floor(rnd() * SIZE);
    const h = 20 + rnd() * 80;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(16,10,7,${0.35 + rnd() * 0.25})`);
    g.addColorStop(0.6, `rgba(112,58,28,${0.14 + rnd() * 0.16})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 1 + Math.floor(rnd() * 4), h);
  }
  stains(ctx, rnd, 12);
  speckle(ctx, rnd, 180, ['#232b32', '#505d68', '#6f808d'], 2);
  // v1.41 : cordons de soudure, cercles de polissage et micro-impact sur les panneaux d'acier.
  for (let y = 0; y < SIZE; y += 128) {
    for (let x = 0; x < SIZE; x += 128) {
      ctx.fillStyle = 'rgba(164,190,208,0.16)';
      ctx.fillRect(x + 64, y + 8, 1, 112);
      ctx.fillStyle = 'rgba(6,10,14,0.4)';
      ctx.fillRect(x + 65, y + 8, 1, 112);
      for (let k = 12; k < 116; k += 9) rivet(ctx, x + 40, y + k, '#8ea4b6', '#0e1419');
      ctx.strokeStyle = 'rgba(196,220,238,0.1)';
      ctx.lineWidth = 1;
      for (let a = 0; a < 5; a++) {
        ctx.beginPath();
        ctx.arc(x + 88 + rnd() * 14, y + 84 + rnd() * 14, 8 + rnd() * 16, rnd() * 3, rnd() * 3 + 1.6);
        ctx.stroke();
      }
      for (let k = 0; k < 3; k++) {
        const ix = x + 18 + rnd() * 90;
        const iy = y + 18 + rnd() * 90;
        ctx.fillStyle = 'rgba(6,9,12,0.6)';
        ctx.beginPath();
        ctx.arc(ix, iy, 1.6 + rnd() * 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(214,232,246,0.28)';
        ctx.fillRect(ix - 2, iy - 2.5, 3, 1);
      }
    }
  }
  for (let i = 0; i < 40; i++) {
    ctx.strokeStyle = `rgba(222,236,248,${0.08 + rnd() * 0.12})`;
    ctx.lineWidth = 1;
    const sx = rnd() * SIZE;
    const sy = rnd() * SIZE;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 8 + rnd() * 22, sy + (rnd() - 0.5) * 8);
    ctx.stroke();
  }
  // v1.83 : usure de l'acier de la Machine-Monde — coulures de graisse depuis les bords de panneau, plaques d'acier
  // à nu griffées, patine verdâtre dans les angles, arêtes frottées vives.
  for (let y = 0; y < SIZE; y += 128) {
    for (let x = 0; x < SIZE; x += 128) {
      for (let k = 0; k < 5; k++) {
        const dx = x + 10 + rnd() * 108;
        const dl = 16 + rnd() * 46;
        const gg = ctx.createLinearGradient(0, y + 4, 0, y + 4 + dl);
        gg.addColorStop(0, `rgba(14,10,6,${0.42 + rnd() * 0.24})`);
        gg.addColorStop(0.7, 'rgba(70,40,18,0.16)');
        gg.addColorStop(1, 'rgba(20,14,8,0)');
        ctx.fillStyle = gg;
        ctx.fillRect(dx, y + 4, 1 + Math.floor(rnd() * 3), dl);
      }
      // Plaque d'acier à nu : zone claire griffée au milieu d'un panneau.
      if (rnd() > 0.4) {
        const bx = x + 16 + rnd() * 60;
        const by = y + 40 + rnd() * 50;
        ctx.fillStyle = 'rgba(150,176,196,0.22)';
        ctx.fillRect(bx, by, 14 + rnd() * 18, 6 + rnd() * 8);
        ctx.fillStyle = 'rgba(228,240,250,0.3)';
        ctx.fillRect(bx, by, 12, 1);
        for (let k = 0; k < 4; k++) {
          ctx.fillStyle = 'rgba(14,18,22,0.4)';
          ctx.fillRect(bx + 2 + rnd() * 14, by + 1 + rnd() * 4, 6 + rnd() * 10, 1);
        }
      }
      // Patine verdâtre dans un angle de panneau.
      if (rnd() > 0.5) {
        const gx = x + (rnd() > 0.5 ? 5 : 108);
        const gy = y + (rnd() > 0.5 ? 5 : 108);
        const pg = ctx.createRadialGradient(gx + 8, gy + 8, 0, gx + 8, gy + 8, 18);
        pg.addColorStop(0, 'rgba(74,150,128,0.3)');
        pg.addColorStop(1, 'rgba(74,150,128,0)');
        ctx.fillStyle = pg;
        ctx.fillRect(gx - 12, gy - 12, 38, 38);
      }
      // Arête frottée : trait clair sur la bordure basse et la bordure droite.
      ctx.fillStyle = 'rgba(206,226,240,0.24)';
      ctx.fillRect(x + 12 + rnd() * 40, y + 118, 18 + rnd() * 30, 1);
      ctx.fillRect(x + 118, y + 20 + rnd() * 40, 1, 14 + rnd() * 22);
    }
  }
}

function drawGrate(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.clearRect(0, 0, SIZE, SIZE);
  // Barres verticales avec reflet et ombre.
  for (let x = 4; x < SIZE; x += 32) {
    ctx.fillStyle = '#11161a';
    ctx.fillRect(x, 0, 14, SIZE);
    ctx.fillStyle = '#4d5a65';
    ctx.fillRect(x + 1, 0, 11, SIZE);
    ctx.fillStyle = '#8596a3';
    ctx.fillRect(x + 2, 0, 2, SIZE);
    ctx.fillStyle = '#2a333a';
    ctx.fillRect(x + 10, 0, 2, SIZE);
    // Rouille sur les barres.
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = `rgba(150,74,32,${0.2 + rnd() * 0.3})`;
      ctx.fillRect(x + 2 + Math.floor(rnd() * 8), Math.floor(rnd() * SIZE), 2 + Math.floor(rnd() * 3), 6 + Math.floor(rnd() * 22));
    }
  }
  // Barres horizontales.
  for (let y = 10; y < SIZE; y += 64) {
    ctx.fillStyle = '#0e1215';
    ctx.fillRect(0, y, SIZE, 12);
    ctx.fillStyle = '#3d4952';
    ctx.fillRect(0, y + 1, SIZE, 9);
    ctx.fillStyle = '#788996';
    ctx.fillRect(0, y + 2, SIZE, 2);
    ctx.fillStyle = '#222a30';
    ctx.fillRect(0, y + 8, SIZE, 2);
    // Rivets aux croisements.
    for (let x = 4; x < SIZE; x += 32) {
      rivet(ctx, x + 4, y + 3, '#b3c3d0', '#131a1f');
    }
  }
  speckle(ctx, rnd, 160, ['#7a4b2c', '#202830', '#96a8b4'], 3);
}

function drawBlood(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.clearRect(0, 0, SIZE, SIZE);
  // Flaque principale avec bord sombre et reflets.
  const g = ctx.createRadialGradient(SIZE / 2 - 18, SIZE / 2 - 22, 8, SIZE / 2, SIZE / 2, SIZE * 0.46);
  g.addColorStop(0, 'rgba(214,22,28,0.96)');
  g.addColorStop(0.45, 'rgba(154,8,16,0.94)');
  g.addColorStop(0.82, 'rgba(78,3,9,0.9)');
  g.addColorStop(1, 'rgba(38,1,5,0.72)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(SIZE / 2, SIZE / 2, SIZE * 0.44, SIZE * 0.36, 0.25, 0, Math.PI * 2);
  ctx.fill();
  // Reflets luisants.
  ctx.strokeStyle = 'rgba(255,120,112,0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(SIZE / 2 - 16, SIZE / 2 - 14, 44, 26, 0.2, Math.PI * 1.05, Math.PI * 1.65);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,184,170,0.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(SIZE / 2 - 10, SIZE / 2 - 8, 28, Math.PI * 1.1, Math.PI * 1.5);
  ctx.stroke();
  // Caillots sombres.
  for (let i = 0; i < 18; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 18 + rnd() * 66;
    ctx.fillStyle = `rgba(58,2,6,${0.4 + rnd() * 0.35})`;
    ctx.beginPath();
    ctx.ellipse(SIZE / 2 + Math.cos(a) * d, SIZE / 2 + Math.sin(a) * d * 0.85, 4 + rnd() * 12, 3 + rnd() * 8, rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Éclaboussures projetées.
  for (let i = 0; i < 64; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 72 + rnd() * 48;
    const x = SIZE / 2 + Math.cos(a) * d;
    const y = SIZE / 2 + Math.sin(a) * d * 0.86;
    ctx.fillStyle = `rgba(${120 + Math.floor(rnd() * 60)},4,10,${0.5 + rnd() * 0.4})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 1.5 + rnd() * 6, 1 + rnd() * 3.5, a, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSkin(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#8f6050';
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let i = 0; i < 700; i++) {
    const v = Math.floor(110 + rnd() * 70);
    ctx.fillStyle = `rgba(${v},${Math.floor(v * 0.66)},${Math.floor(v * 0.52)},0.45)`;
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), 2 + Math.floor(rnd() * 8), 1 + Math.floor(rnd() * 6));
  }
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = 'rgba(64,4,6,0.9)';
    ctx.beginPath();
    ctx.ellipse(rnd() * SIZE, rnd() * SIZE, 6 + rnd() * 18, 3 + rnd() * 8, rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  stains(ctx, rnd, 8);
}

function drawBone(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#c8bca2';
  ctx.fillRect(0, 0, SIZE, SIZE);
  stains(ctx, rnd, 8);
  speckle(ctx, rnd, 600, ['#9d9078', '#e0d8c4', '#857a66'], 3);
  for (let i = 0; i < 18; i++) {
    crack(ctx, rnd, rnd() * SIZE, rnd() * SIZE, 2, 'rgba(60,48,36,0.45)');
  }
}

function drawGlow(ctx: CanvasRenderingContext2D): void {
  const g = ctx.createRadialGradient(SIZE / 2, SIZE / 2, 0, SIZE / 2, SIZE / 2, SIZE / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.62)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.2)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function drawSplat(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.clearRect(0, 0, SIZE, SIZE);
  const g = ctx.createRadialGradient(SIZE / 2, SIZE / 2, 6, SIZE / 2, SIZE / 2, SIZE / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.7)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2;
    const d = 36 + rnd() * 84;
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(SIZE / 2 + Math.cos(a) * d, SIZE / 2 + Math.sin(a) * d, 3 + rnd() * 10, 3 + rnd() * 10);
  }
}

// Bandes jaunes et noires usées, motif sans raccord.
function drawHazard(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#131416';
  ctx.fillRect(0, 0, SIZE, SIZE);
  const period = 64;
  for (let x = -SIZE; x < SIZE * 2; x += period) {
    // Bande diagonale jaune avec bord sombre et reflet.
    ctx.fillStyle = '#8a5d12';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 34, 0);
    ctx.lineTo(x + 34 + SIZE, SIZE);
    ctx.lineTo(x + SIZE, SIZE);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d6a21e';
    ctx.beginPath();
    ctx.moveTo(x + 2, 0);
    ctx.lineTo(x + 31, 0);
    ctx.lineTo(x + 31 + SIZE, SIZE);
    ctx.lineTo(x + 2 + SIZE, SIZE);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,224,130,0.3)';
    ctx.beginPath();
    ctx.moveTo(x + 6, 0);
    ctx.lineTo(x + 12, 0);
    ctx.lineTo(x + 12 + SIZE, SIZE);
    ctx.lineTo(x + 6 + SIZE, SIZE);
    ctx.closePath();
    ctx.fill();
  }
  // Usure : rayures, cambouis, éclats.
  for (let i = 0; i < 130; i++) {
    ctx.fillStyle = `rgba(14,15,17,${0.16 + rnd() * 0.38})`;
    ctx.fillRect(Math.floor(rnd() * SIZE), Math.floor(rnd() * SIZE), 2 + Math.floor(rnd() * 18), 1 + Math.floor(rnd() * 3));
  }
  for (let i = 0; i < 50; i++) {
    ctx.fillStyle = `rgba(112,54,24,${0.25 + rnd() * 0.3})`;
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + rnd() * 10, 1 + rnd() * 5, rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  speckle(ctx, rnd, 280, ['#1b1c1f', '#e0b739', '#6e4c15'], 2);
}

// Roche volcanique noire parcourue de fissures de lave.
function drawEmber(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#1c1211';
  ctx.fillRect(0, 0, SIZE, SIZE);
  // Dalles de basalte 64×64.
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      ctx.fillStyle = rnd() > 0.5 ? '#241513' : '#1e1211';
      ctx.fillRect(x + 2, y + 2, 60, 60);
      ctx.fillStyle = 'rgba(255,130,80,0.08)';
      ctx.fillRect(x + 2, y + 2, 60, 2);
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(x + 2, y + 60, 60, 2);
      ctx.fillStyle = '#090606';
      ctx.fillRect(x, y, 64, 2);
      ctx.fillRect(x, y, 2, 64);
    }
  }
  stains(ctx, rnd, 14);
  // Lueur de lave diffuse.
  for (let i = 0; i < 8; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const r = 28 + rnd() * 46;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,96,24,0.42)');
    g.addColorStop(0.5, 'rgba(190,40,10,0.18)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Fissures de lave : liseré sombre, lueur orange, cœur jaune.
  for (let i = 0; i < 12; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const steps = 4 + Math.floor(rnd() * 4);
    const pts: [number, number][] = [[x, y]];
    let cx = x;
    let cy = y;
    let angle = rnd() * Math.PI * 2;
    for (let s = 0; s < steps; s++) {
      angle += (rnd() - 0.5) * 1.2;
      cx += Math.cos(angle) * (16 + rnd() * 26);
      cy += Math.sin(angle) * (16 + rnd() * 26);
      pts.push([cx, cy]);
    }
    const stroke = (color: string, width: number): void => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0]![0], pts[0]![1]);
      for (let p = 1; p < pts.length; p++) ctx.lineTo(pts[p]![0], pts[p]![1]);
      ctx.stroke();
    };
    stroke('rgba(40,10,6,0.9)', 8);
    stroke('rgba(196,44,10,0.95)', 5);
    stroke('rgba(255,124,30,0.95)', 3);
    stroke('rgba(255,226,120,0.85)', 1);
  }
  speckle(ctx, rnd, 650, ['#0e0808', '#37201b', '#5d2a18', '#ff8a30'], 3);
}

// Tôles bleu-gris du Coffre, panneaux biseautés et liserés froids.
function drawTile(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#1c2630';
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      const alt = ((x + y) / 64) % 2 === 0;
      ctx.fillStyle = alt ? '#2f3e4c' : '#293744';
      ctx.fillRect(x + 3, y + 3, 58, 58);
      // Cadre biseauté.
      ctx.fillStyle = 'rgba(150,198,234,0.18)';
      ctx.fillRect(x + 3, y + 3, 58, 2);
      ctx.fillRect(x + 3, y + 3, 2, 58);
      ctx.fillStyle = 'rgba(4,8,12,0.55)';
      ctx.fillRect(x + 3, y + 59, 58, 2);
      ctx.fillRect(x + 59, y + 3, 2, 58);
      // Panneau intérieur.
      ctx.fillStyle = alt ? '#26333f' : '#22303b';
      ctx.fillRect(x + 11, y + 11, 42, 42);
      ctx.fillStyle = 'rgba(6,10,14,0.55)';
      ctx.fillRect(x + 11, y + 11, 42, 2);
      ctx.fillRect(x + 11, y + 11, 2, 42);
      ctx.fillStyle = 'rgba(136,184,220,0.12)';
      ctx.fillRect(x + 11, y + 51, 42, 2);
      ctx.fillRect(x + 51, y + 11, 2, 42);
      // Rivets.
      rivet(ctx, x + 16, y + 16, '#9fc4de', '#0e151c');
      rivet(ctx, x + 44, y + 16, '#9fc4de', '#0e151c');
      rivet(ctx, x + 16, y + 44, '#86abc5', '#0e151c');
      rivet(ctx, x + 44, y + 44, '#86abc5', '#0e151c');
      // Fines lignes de circuit.
      ctx.fillStyle = 'rgba(110,190,230,0.16)';
      ctx.fillRect(x + 22, y + 32, 20, 1);
      ctx.fillRect(x + 32, y + 24, 1, 16);
      ctx.fillStyle = 'rgba(110,200,240,0.3)';
      ctx.fillRect(x + 30, y + 30, 4, 4);
    }
  }
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = `rgba(4,9,14,${0.15 + rnd() * 0.3})`;
    ctx.fillRect(rnd() * SIZE, rnd() * SIZE, 4 + rnd() * 22, 1 + rnd() * 3);
  }
  for (let i = 0; i < 18; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const h = 20 + rnd() * 70;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(170,92,42,${0.18 + rnd() * 0.16})`);
    g.addColorStop(1, 'rgba(60,30,14,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 1 + Math.floor(rnd() * 3), h);
  }
  stains(ctx, rnd, 10);
  speckle(ctx, rnd, 320, ['#151f28', '#4d6478', '#6f8ca3'], 2);
  // v1.42 : ouïes de ventilation, joints soudés, visserie de cadre et éclats de peinture sur les tôles du Coffre.
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      // Ouïes fraisées dans le panneau intérieur.
      for (let k = 0; k < 3; k++) {
        const ly = y + 18 + k * 4;
        ctx.fillStyle = 'rgba(5,9,13,0.72)';
        ctx.fillRect(x + 22, ly, 20, 2);
        ctx.fillStyle = 'rgba(150,196,230,0.2)';
        ctx.fillRect(x + 22, ly + 2, 20, 1);
      }
      // Segment de joint soudé au milieu du cadre, avec bavure claire.
      ctx.fillStyle = 'rgba(8,13,18,0.5)';
      ctx.fillRect(x + 4, y + 32, 6, 1);
      ctx.fillStyle = 'rgba(176,208,232,0.24)';
      ctx.fillRect(x + 4, y + 31, 6, 1);
      ctx.fillRect(x + 54, y + 32, 6, 1);
      // Vis de fixation à tête plate sur les angles du cadre.
      for (const [vx, vy] of [[9, 9], [55, 9], [9, 55], [55, 55]] as [number, number][]) {
        ctx.fillStyle = 'rgba(10,16,22,0.8)';
        ctx.fillRect(x + vx - 1, y + vy - 1, 3, 3);
        ctx.fillStyle = 'rgba(170,204,230,0.55)';
        ctx.fillRect(x + vx, y + vy - 1, 1, 3);
      }
      // Éclats de peinture bleue en coin de panneau (usure).
      if (rnd() > 0.5) {
        const cx0 = x + (rnd() > 0.5 ? 4 : 56);
        const cy0 = y + (rnd() > 0.5 ? 4 : 56);
        ctx.fillStyle = 'rgba(12,20,28,0.7)';
        ctx.fillRect(cx0, cy0, 4 + Math.floor(rnd() * 4), 2 + Math.floor(rnd() * 3));
        ctx.fillStyle = 'rgba(120,180,220,0.3)';
        ctx.fillRect(cx0, cy0, 2, 1);
      }
    }
  }
  // Traces de frottement claires le long des bords de panneaux.
  for (let i = 0; i < 26; i++) {
    ctx.strokeStyle = `rgba(196,224,246,${0.08 + rnd() * 0.14})`;
    ctx.lineWidth = 1;
    const sx = rnd() * SIZE;
    const sy = Math.floor(rnd() * 4) * 64 + 3;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 6 + rnd() * 16, sy + (rnd() - 0.5) * 3);
    ctx.stroke();
  }
  for (let i = 0; i < 5; i++) crack(ctx, rnd, rnd() * SIZE, rnd() * SIZE, 3, 'rgba(6,10,14,0.55)');
}

// Obsidienne de l'Abîme : dalles noir-violet, veines lumineuses et éclats cyan.
function drawAbyss(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#0b0814';
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      const alt = ((x + y) / 64) % 2 === 0;
      ctx.fillStyle = alt ? '#1c1530' : '#161027';
      ctx.fillRect(x + 2, y + 2, 60, 60);
      // Biseau violet et ombre profonde.
      ctx.fillStyle = 'rgba(190,150,255,0.22)';
      ctx.fillRect(x + 2, y + 2, 60, 2);
      ctx.fillRect(x + 2, y + 2, 2, 60);
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(x + 2, y + 60, 60, 2);
      ctx.fillRect(x + 60, y + 2, 2, 60);
      // Panneau intérieur creusé.
      ctx.fillStyle = alt ? '#120d20' : '#0f0b1b';
      ctx.fillRect(x + 10, y + 10, 44, 44);
      ctx.fillStyle = 'rgba(150,90,255,0.3)';
      ctx.fillRect(x + 17, y + 32, 30, 1);
      ctx.fillRect(x + 31, y + 19, 1, 26);
      ctx.fillStyle = 'rgba(90,240,220,0.6)';
      ctx.fillRect(x + 29, y + 30, 5, 5);
      // Rivets runiques.
      rivet(ctx, x + 7, y + 7, '#b79cff', '#090612');
      rivet(ctx, x + 52, y + 7, '#b79cff', '#090612');
      rivet(ctx, x + 7, y + 52, '#9d84ea', '#090612');
      rivet(ctx, x + 52, y + 52, '#9d84ea', '#090612');
    }
  }
  // Fissures lumineuses.
  for (let i = 0; i < 10; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const steps = 3 + Math.floor(rnd() * 3);
    let angle = rnd() * Math.PI * 2;
    const stroke = (color: string, width: number): void => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      let px = x;
      let py = y;
      let a = angle;
      for (let s = 0; s < steps; s++) {
        a += (rnd() - 0.5) * 1.3;
        px += Math.cos(a) * (14 + rnd() * 22);
        py += Math.sin(a) * (14 + rnd() * 22);
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    };
    stroke('rgba(150,90,255,0.5)', 1.6);
    stroke('rgba(90,240,220,0.45)', 0.7);
  }
  // Traînées de lumière froide.
  for (let i = 0; i < 16; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const h = 20 + rnd() * 80;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(140,80,255,${0.12 + rnd() * 0.14})`);
    g.addColorStop(1, 'rgba(60,30,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 1 + Math.floor(rnd() * 2), h);
  }
  stains(ctx, rnd, 8);
  speckle(ctx, rnd, 380, ['#0a0714', '#2a1f44', '#6b55a8', '#5cf0dc'], 2);
  // v1.42 : gravures runiques, facettes de cristal et écailles de dalle sur l'obsidienne de l'Abîme.
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      // Cercle runique gravé au centre du panneau (deux anneaux + glyphe).
      const cx0 = x + 32;
      const cy0 = y + 32;
      ctx.strokeStyle = 'rgba(170,120,255,0.32)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx0, cy0, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(6,4,14,0.8)';
      ctx.beginPath();
      ctx.arc(cx0 + 1, cy0 + 1, 13, 0, Math.PI * 2);
      ctx.stroke();
      // Glyphe angulaire propre à chaque dalle.
      const g0 = Math.floor(rnd() * 4);
      ctx.strokeStyle = 'rgba(150,100,255,0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (g0 === 0) {
        ctx.moveTo(cx0 - 6, cy0 - 6);
        ctx.lineTo(cx0 + 6, cy0 - 6);
        ctx.lineTo(cx0, cy0 + 7);
        ctx.closePath();
      } else if (g0 === 1) {
        ctx.moveTo(cx0, cy0 - 8);
        ctx.lineTo(cx0, cy0 + 8);
        ctx.moveTo(cx0 - 6, cy0);
        ctx.lineTo(cx0 + 6, cy0);
      } else if (g0 === 2) {
        ctx.moveTo(cx0 - 7, cy0 + 6);
        ctx.lineTo(cx0, cy0 - 7);
        ctx.lineTo(cx0 + 7, cy0 + 6);
      } else {
        ctx.moveTo(cx0 - 6, cy0 - 6);
        ctx.lineTo(cx0 + 6, cy0 + 6);
        ctx.moveTo(cx0 + 6, cy0 - 6);
        ctx.lineTo(cx0 - 6, cy0 + 6);
      }
      ctx.stroke();
      // Pointe cyan au sommet du glyphe.
      ctx.fillStyle = 'rgba(110,250,232,0.7)';
      ctx.fillRect(cx0 - 1, cy0 - 2, 2, 2);
      // Facettes de clivage : arêtes claires et ombres dures en biais.
      for (let k = 0; k < 3; k++) {
        const fx = x + 8 + rnd() * 44;
        const fy = y + 8 + rnd() * 44;
        const fl = 6 + rnd() * 12;
        ctx.strokeStyle = `rgba(196,164,255,${0.1 + rnd() * 0.16})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx + fl, fy + fl * (rnd() - 0.5) * 0.8);
        ctx.stroke();
        ctx.fillStyle = 'rgba(4,2,10,0.45)';
        ctx.fillRect(fx + 1, fy + 2, 1 + Math.floor(rnd() * 2), fl * 0.5);
      }
      // Éclat d'angle (usure) : coin cassé sombre, arête violette claire.
      if (rnd() > 0.55) {
        const ex = x + (rnd() > 0.5 ? 2 : 54);
        const ey = y + (rnd() > 0.5 ? 2 : 54);
        ctx.fillStyle = 'rgba(4,2,9,0.85)';
        ctx.fillRect(ex, ey, 6, 5);
        ctx.fillStyle = 'rgba(190,150,255,0.35)';
        ctx.fillRect(ex, ey, 6, 1);
      }
    }
  }
  // Veines secondaires : ramifications fines entre les fissures.
  for (let i = 0; i < 14; i++) {
    const vx = rnd() * SIZE;
    const vy = rnd() * SIZE;
    ctx.strokeStyle = `rgba(130,90,230,${0.16 + rnd() * 0.2})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    ctx.lineTo(vx + (rnd() - 0.5) * 26, vy + (rnd() - 0.5) * 26);
    ctx.lineTo(vx + (rnd() - 0.5) * 40, vy + (rnd() - 0.5) * 40);
    ctx.stroke();
  }
  speckle(ctx, rnd, 90, ['#c9b0ff', '#5cf0dc'], 1);
  // v1.84 : usure de l'abîme — coulures sombres sous les joints et reflets violets sur les arêtes frottées.
  for (let i = 0; i < 10; i++) {
    const sx = Math.floor(rnd() * 4) * 64 + 6;
    const sy = Math.floor(rnd() * 4) * 64 + 4;
    const sh = 18 + rnd() * 30;
    const g = ctx.createLinearGradient(sx, sy, sx, sy + sh);
    g.addColorStop(0, 'rgba(4,2,10,0.55)');
    g.addColorStop(1, 'rgba(4,2,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(sx, sy, 3, sh);
  }
  for (let i = 0; i < 16; i++) {
    const ex = Math.floor(rnd() * 4) * 64 + (rnd() > 0.5 ? 2 : 60);
    const ey = Math.floor(rnd() * 4) * 64 + 2;
    ctx.fillStyle = 'rgba(190,150,255,0.4)';
    ctx.fillRect(ex, ey, 2, 10 + rnd() * 18);
  }
}

// Brûlure d'explosion : cœur noir charbonneux, bords irréguliers et braises éteintes (alpha).
function drawScorch(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.clearRect(0, 0, SIZE, SIZE);
  const c = SIZE / 2;
  // Halo de suie diffuse.
  const halo = ctx.createRadialGradient(c, c, 10, c, c, SIZE * 0.48);
  halo.addColorStop(0, 'rgba(10,8,6,0.92)');
  halo.addColorStop(0.45, 'rgba(16,12,9,0.72)');
  halo.addColorStop(0.78, 'rgba(24,18,13,0.32)');
  halo.addColorStop(1, 'rgba(24,18,13,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const r = SIZE * (0.33 + 0.12 * Math.sin(a * 3 + 0.7) + 0.07 * Math.sin(a * 7 + 1.9) + (rnd() - 0.5) * 0.06);
    const x = c + Math.cos(a) * r;
    const y = c + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  // Cœur carbonisé.
  const core = ctx.createRadialGradient(c, c, 2, c, c, SIZE * 0.2);
  core.addColorStop(0, 'rgba(0,0,0,0.96)');
  core.addColorStop(0.7, 'rgba(6,5,4,0.8)');
  core.addColorStop(1, 'rgba(10,8,6,0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, SIZE, SIZE);
  // Éclats de suie projetés.
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI * 2;
    const d = SIZE * (0.18 + rnd() * 0.28);
    const s = 2 + rnd() * 9;
    ctx.fillStyle = `rgba(12,9,7,${0.3 + rnd() * 0.5})`;
    ctx.beginPath();
    ctx.ellipse(c + Math.cos(a) * d, c + Math.sin(a) * d, s, s * (0.4 + rnd() * 0.5), a, 0, Math.PI * 2);
    ctx.fill();
  }
  // Braises éteintes (orange très sombre).
  for (let i = 0; i < 16; i++) {
    const a = rnd() * Math.PI * 2;
    const d = rnd() * SIZE * 0.16;
    ctx.fillStyle = `rgba(150,58,16,${0.25 + rnd() * 0.3})`;
    ctx.fillRect(c + Math.cos(a) * d, c + Math.sin(a) * d, 2 + rnd() * 4, 2 + rnd() * 3);
  }
}

// Marbre du Panthéon : dalles ivoire à veines grises et dorées, joints discrets.
function drawMarble(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#b9b09c';
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let y = 0; y < SIZE; y += 128) {
    for (let x = 0; x < SIZE; x += 128) {
      const v = 196 + Math.floor(rnd() * 20);
      ctx.fillStyle = `rgb(${v},${v - 8},${v - 26})`;
      ctx.fillRect(x + 3, y + 3, 122, 122);
      ctx.fillStyle = 'rgba(255,250,236,0.35)';
      ctx.fillRect(x + 3, y + 3, 122, 2);
      ctx.fillRect(x + 3, y + 3, 2, 122);
      ctx.fillStyle = 'rgba(70,62,50,0.34)';
      ctx.fillRect(x + 3, y + 122, 122, 2);
      ctx.fillRect(x + 122, y + 3, 2, 122);
      ctx.fillStyle = '#8f8673';
      ctx.fillRect(x, y, 128, 2);
      ctx.fillRect(x, y, 2, 128);
      // Veines de marbre sinueuses (grises puis dorées).
      for (let k = 0; k < 3; k++) {
        const sy = y + 20 + rnd() * 90;
        const sx = x + 8 + rnd() * 30;
        ctx.strokeStyle = k === 1 ? 'rgba(176,138,62,0.45)' : 'rgba(92,84,70,0.4)';
        ctx.lineWidth = k === 1 ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        let px = sx;
        let py = sy;
        for (let s = 0; s < 5; s++) {
          px += 12 + rnd() * 16;
          py += (rnd() - 0.5) * 22;
          ctx.quadraticCurveTo(px - 8, py + (rnd() - 0.5) * 10, px, py);
        }
        ctx.stroke();
      }
      // Filet d'or en médaillon.
      ctx.strokeStyle = 'rgba(190,150,66,0.42)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 26, y + 26, 76, 76);
      ctx.fillStyle = 'rgba(190,150,66,0.34)';
      ctx.fillRect(x + 60, y + 60, 8, 8);
    }
  }
  stains(ctx, rnd, 8);
  speckle(ctx, rnd, 220, ['#d8d0bc', '#948b76', '#a8965e'], 2);
  // v1.42 : rosaces dorées en incrustation, éclats de coin, fissures capillaires et lustre de marbre du Panthéon.
  for (let y = 0; y < SIZE; y += 128) {
    for (let x = 0; x < SIZE; x += 128) {
      const cx0 = x + 64;
      const cy0 = y + 64;
      // Rosace à huit pétales incrustée dans le médaillon.
      ctx.strokeStyle = 'rgba(168,130,54,0.55)';
      ctx.lineWidth = 1;
      for (let p = 0; p < 8; p++) {
        const a = (p / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(cx0 + Math.cos(a) * 9, cy0 + Math.sin(a) * 9, 7, 3, a, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(206,166,78,0.7)';
      ctx.beginPath();
      ctx.arc(cx0, cy0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(70,52,20,0.6)';
      ctx.beginPath();
      ctx.arc(cx0 + 1, cy0 + 1, 2, 0, Math.PI * 2);
      ctx.fill();
      // Ornements d'angle : petits fleurons dorés aux quatre coins de la dalle.
      for (const [ox, oy] of [[10, 10], [118, 10], [10, 118], [118, 118]] as [number, number][]) {
        ctx.strokeStyle = 'rgba(182,142,60,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, 5, 0, Math.PI * 1.5);
        ctx.stroke();
        ctx.fillStyle = 'rgba(176,136,58,0.5)';
        ctx.fillRect(x + ox - 1, y + oy - 1, 2, 2);
      }
      // Éclat de coin (usure) : marbre cassé, ombre + arête ivoire.
      if (rnd() > 0.4) {
        const ex = x + (rnd() > 0.5 ? 3 : 108);
        const ey = y + (rnd() > 0.5 ? 3 : 108);
        ctx.fillStyle = 'rgba(84,76,62,0.55)';
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex + 14, ey);
        ctx.lineTo(ex, ey + 11);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,250,236,0.5)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ex + 14, ey);
        ctx.lineTo(ex, ey + 11);
        ctx.stroke();
      }
      // Lustre : arcs de polissage discrets dans un coin de la dalle.
      for (let k = 0; k < 4; k++) {
        ctx.strokeStyle = `rgba(255,252,242,${0.06 + rnd() * 0.07})`;
        ctx.lineWidth = 1;
        const px0 = x + 20 + rnd() * 78;
        const py0 = y + 20 + rnd() * 78;
        ctx.beginPath();
        ctx.arc(px0, py0, 10 + rnd() * 22, rnd() * 2, rnd() * 2 + 1.1);
        ctx.stroke();
      }
      // Veinure dorée secondaire, plus fine.
      ctx.strokeStyle = 'rgba(206,172,96,0.34)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      let vx = x + 16 + rnd() * 30;
      let vy = y + 30 + rnd() * 60;
      ctx.moveTo(vx, vy);
      for (let s = 0; s < 4; s++) {
        vx += 14 + rnd() * 18;
        vy += (rnd() - 0.5) * 26;
        ctx.lineTo(vx, vy);
      }
      ctx.stroke();
    }
  }
  for (let i = 0; i < 7; i++) crack(ctx, rnd, rnd() * SIZE, rnd() * SIZE, 4, 'rgba(96,88,72,0.42)');
  // Taches d'humidité anciennes (voile chaud) sur les dalles.
  for (let i = 0; i < 5; i++) {
    const hx = rnd() * SIZE;
    const hy = rnd() * SIZE;
    const hr = 14 + rnd() * 26;
    const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr);
    g.addColorStop(0, 'rgba(120,98,52,0.16)');
    g.addColorStop(1, 'rgba(120,98,52,0)');
    ctx.fillStyle = g;
    ctx.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
  }
  // v1.84 : usure du marbre — feuilles d'or écaillées sur les joints, suie dans les angles et fins éclats clairs.
  for (let i = 0; i < 12; i++) {
    const gx = Math.floor(rnd() * 2) * 128 + (rnd() > 0.5 ? 3 : 124);
    const gy = Math.floor(rnd() * 2) * 128 + 8 + rnd() * 108;
    ctx.fillStyle = 'rgba(176,138,62,0.5)';
    ctx.fillRect(gx, gy, 2, 8 + rnd() * 20);
  }
  for (let i = 0; i < 6; i++) {
    const cx = Math.floor(rnd() * 2) * 128;
    const cy = Math.floor(rnd() * 2) * 128;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 26);
    g.addColorStop(0, 'rgba(60,52,40,0.34)');
    g.addColorStop(1, 'rgba(60,52,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx, cy, 26, 26);
  }
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = 'rgba(255,250,238,0.5)';
    ctx.fillRect(rnd() * SIZE, rnd() * SIZE, 1 + rnd() * 2, 1);
  }
}

// Laiton du Coffre : panneaux dorés brossés, moulures et reflets chauds.
function drawBrass(ctx: CanvasRenderingContext2D, rnd: () => number): void {
  ctx.fillStyle = '#6e5520';
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      const alt = ((x + y) / 64) % 2 === 0;
      ctx.fillStyle = alt ? '#a8842e' : '#96742a';
      ctx.fillRect(x + 2, y + 2, 60, 60);
      ctx.fillStyle = 'rgba(255,236,170,0.42)';
      ctx.fillRect(x + 2, y + 2, 60, 3);
      ctx.fillRect(x + 2, y + 2, 3, 60);
      ctx.fillStyle = 'rgba(40,26,6,0.55)';
      ctx.fillRect(x + 2, y + 59, 60, 3);
      ctx.fillRect(x + 59, y + 2, 3, 60);
      // Moulure intérieure.
      ctx.strokeStyle = 'rgba(60,40,10,0.5)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 11, y + 11, 42, 42);
      ctx.strokeStyle = 'rgba(255,228,150,0.3)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 13, y + 13, 38, 38);
      // Brossage horizontal.
      for (let i = 0; i < 26; i++) {
        ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,236,174,0.1)' : 'rgba(50,32,8,0.14)';
        const ly = y + 6 + Math.floor(rnd() * 52);
        ctx.fillRect(x + 6 + Math.floor(rnd() * 20), ly, 18 + rnd() * 34, 1);
      }
      rivet(ctx, x + 7, y + 7, '#ffe9a8', '#3a2608');
      rivet(ctx, x + 52, y + 7, '#ffe9a8', '#3a2608');
      rivet(ctx, x + 7, y + 52, '#e8c878', '#3a2608');
      rivet(ctx, x + 52, y + 52, '#e8c878', '#3a2608');
    }
  }
  // Patine sombre dans les creux et coulures.
  for (let i = 0; i < 20; i++) {
    const x = rnd() * SIZE;
    const y = rnd() * SIZE;
    const h = 18 + rnd() * 60;
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(44,28,8,${0.3 + rnd() * 0.25})`);
    g.addColorStop(1, 'rgba(30,20,6,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, 1 + Math.floor(rnd() * 3), h);
  }
  stains(ctx, rnd, 10);
  speckle(ctx, rnd, 200, ['#5c4418', '#c8a244', '#f0d27c'], 2);
  // v1.42 : martelage, gravures en méplat, vert-de-gris et arêtes polies du laiton de la Porte de Cuivre.
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      // Méplat gravé au centre : losange creusé à double trait.
      const cx0 = x + 32;
      const cy0 = y + 32;
      ctx.strokeStyle = 'rgba(56,36,8,0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx0, cy0 - 14);
      ctx.lineTo(cx0 + 14, cy0);
      ctx.lineTo(cx0, cy0 + 14);
      ctx.lineTo(cx0 - 14, cy0);
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,232,160,0.34)';
      ctx.beginPath();
      ctx.moveTo(cx0, cy0 - 10);
      ctx.lineTo(cx0 + 10, cy0);
      ctx.lineTo(cx0, cy0 + 10);
      ctx.lineTo(cx0 - 10, cy0);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,226,142,0.55)';
      ctx.fillRect(cx0 - 2, cy0 - 2, 4, 4);
      // Martelage : petits creux ronds ombrés avec reflet opposé.
      for (let k = 0; k < 5; k++) {
        const mx = x + 8 + rnd() * 48;
        const my = y + 8 + rnd() * 48;
        const mr = 1.6 + rnd() * 2.2;
        ctx.fillStyle = 'rgba(64,42,10,0.32)';
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,238,178,0.3)';
        ctx.fillRect(mx - mr, my - mr - 1, mr * 1.4, 1);
      }
      // Vert-de-gris dans les coins (patine d'oxydation du cuivre).
      if (rnd() > 0.35) {
        const gx = x + (rnd() > 0.5 ? 4 : 48);
        const gy = y + (rnd() > 0.5 ? 4 : 48);
        const gg = ctx.createRadialGradient(gx + 6, gy + 6, 0, gx + 6, gy + 6, 14);
        gg.addColorStop(0, 'rgba(74,150,124,0.34)');
        gg.addColorStop(1, 'rgba(74,150,124,0)');
        ctx.fillStyle = gg;
        ctx.fillRect(gx - 10, gy - 10, 32, 32);
      }
      // Arête frottée : trait clair vif le long du bord supérieur.
      ctx.fillStyle = 'rgba(255,244,196,0.28)';
      if (rnd() > 0.5) ctx.fillRect(x + 6 + rnd() * 30, y + 3, 10 + rnd() * 16, 1);
      else ctx.fillRect(x + 3, y + 6 + rnd() * 30, 1, 10 + rnd() * 16);
    }
  }
  // Joints de plaque : fine saignée sombre doublée d'un liseré clair, aux bords de panneaux.
  for (let i = 0; i < 8; i++) {
    const jx = rnd() * SIZE;
    const jy = Math.floor(rnd() * 4) * 64;
    ctx.fillStyle = 'rgba(38,24,6,0.5)';
    ctx.fillRect(jx, jy, 1, 64);
    ctx.fillStyle = 'rgba(255,226,150,0.2)';
    ctx.fillRect(jx + 1, jy, 1, 64);
  }
  for (let i = 0; i < 6; i++) crack(ctx, rnd, rnd() * SIZE, rnd() * SIZE, 3, 'rgba(48,30,8,0.5)');
  for (let i = 0; i < 30; i++) {
    ctx.strokeStyle = `rgba(255,238,176,${0.07 + rnd() * 0.12})`;
    ctx.lineWidth = 1;
    const sx = rnd() * SIZE;
    const sy = rnd() * SIZE;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 8 + rnd() * 18, sy + (rnd() - 0.5) * 4);
    ctx.stroke();
  }
  // v1.83 : usure du cuivre de la Porte de Cuivre — vert-de-gris qui coule des rivets, martelage plus profond, suie dans
  // les creux, bords polis par le frottement des herses.
  for (let y = 0; y < SIZE; y += 64) {
    for (let x = 0; x < SIZE; x += 64) {
      // Coulures de vert-de-gris sous les quatre rivets.
      for (const [rx, ry] of [[7, 12], [52, 12], [7, 57], [52, 57]] as [number, number][]) {
        if (rnd() > 0.55) continue;
        const dl = 10 + rnd() * 26;
        const vg = ctx.createLinearGradient(0, y + ry, 0, y + ry + dl);
        vg.addColorStop(0, `rgba(78,158,130,${0.42 + rnd() * 0.2})`);
        vg.addColorStop(1, 'rgba(78,158,130,0)');
        ctx.fillStyle = vg;
        ctx.fillRect(x + rx, y + ry, 1 + Math.floor(rnd() * 2), dl);
      }
      // Martelage profond : trois creux supplémentaires, ombre marquée et reflet vif.
      for (let k = 0; k < 3; k++) {
        const mx = x + 10 + rnd() * 44;
        const my = y + 10 + rnd() * 44;
        const mr = 2.2 + rnd() * 2.6;
        ctx.fillStyle = 'rgba(40,26,6,0.42)';
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,242,190,0.42)';
        ctx.fillRect(mx - mr * 0.8, my - mr - 1, mr * 1.3, 1);
      }
      // Suie dans les creux du méplat et long de la moulure.
      ctx.fillStyle = 'rgba(24,16,6,0.35)';
      ctx.fillRect(x + 14, y + 46, 36, 2);
      ctx.fillRect(x + 46, y + 14, 2, 34);
      // Bord poli : double trait clair le long de l'arête haute et de l'arête gauche.
      ctx.fillStyle = 'rgba(255,246,206,0.34)';
      ctx.fillRect(x + 4 + rnd() * 22, y + 3, 16 + rnd() * 22, 1);
      ctx.fillRect(x + 3, y + 8 + rnd() * 24, 1, 12 + rnd() * 20);
    }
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
    case 'hazard':
      drawHazard(ctx, rnd);
      break;
    case 'ember':
      drawEmber(ctx, rnd);
      break;
    case 'tile':
      drawTile(ctx, rnd);
      break;
    case 'abyss':
      drawAbyss(ctx, rnd);
      break;
    case 'scorch':
      drawScorch(ctx, rnd);
      break;
    case 'marble':
      drawMarble(ctx, rnd);
      break;
    case 'brass':
      drawBrass(ctx, rnd);
      break;
  }
  const tex = new THREE.CanvasTexture(canvas);
  // Mipmaps + filtrage linéaire : les textures 256×256 restent nettes au loin,
  // sans scintillement ni amas de pixels sur les murs et le sol.
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  // v1.37 : carte de normales associée (relief réel des joints, rivets et usures).
  const ns = NORMAL_STRENGTH[kind];
  if (ns) (tex.userData as { normal?: THREE.CanvasTexture }).normal = makeNormalMap(canvas, ns);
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
  hazard: THREE.CanvasTexture;
  ember: THREE.CanvasTexture;
  tile: THREE.CanvasTexture;
  abyss: THREE.CanvasTexture;
  scorch: THREE.CanvasTexture;
  marble: THREE.CanvasTexture;
  brass: THREE.CanvasTexture;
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
    hazard: makeTexture('hazard', 57),
    ember: makeTexture('ember', 71),
    tile: makeTexture('tile', 89),
    abyss: makeTexture('abyss', 113),
    scorch: makeTexture('scorch', 131),
    marble: makeTexture('marble', 149),
    brass: makeTexture('brass', 167),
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

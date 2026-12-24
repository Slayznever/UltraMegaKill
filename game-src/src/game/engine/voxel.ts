// Modèles voxel (assemblages de boîtes colorées) : une seule définition sert
// au modèle 3D en jeu (géométrie fusionnée, couleurs par sommet) et au sprite
// pixel-art 128×192 (rendu 3/4 orthographique ombré, détouré, puis quantifié).
// Aucun asset externe : tout est procédural.

import * as THREE from 'three';

export interface Vox {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  c: number;
  /** Partie émissive (yeux, cœur, flammes) : non éclairée, toujours luisante. */
  g?: boolean;
}

// Boîte centrée en (x, y, z). y vers le haut, z vers l'avant du personnage.
export function b(x: number, y: number, z: number, w: number, h: number, d: number, c: number, g = false): Vox {
  return { x, y, z, w, h, d, c, g };
}

// Duplique une liste en miroir sur X (paires bras/jambes/yeux).
export function dupX(parts: Vox[]): Vox[] {
  const out: Vox[] = [];
  for (const p of parts) {
    out.push(p);
    out.push({ ...p, x: -p.x });
  }
  return out;
}

// Translate une liste de boîtes (pour placer une pièce articulée).
export function shift(parts: Vox[], px: number, py: number, pz: number): Vox[] {
  return parts.map((p) => ({ ...p, x: p.x + px, y: p.y + py, z: p.z + pz }));
}

// ------------------------------------------------------------------ géométrie 3D

export interface VoxMats {
  body: THREE.MeshPhongMaterial;
  glow: THREE.MeshBasicMaterial;
}

export function makeVoxMats(): VoxMats {
  // v1.36 : reflet spéculaire discret sur les corps voxel (relief des faces, arêtes lisibles), teintes inchangées.
  return {
    body: new THREE.MeshPhongMaterial({ vertexColors: true, specular: 0x4a4a52, shininess: 32 }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
  };
}

export function disposeVoxMats(mats: VoxMats): void {
  mats.body.dispose();
  mats.glow.dispose();
}

// Fusionne des boîtes en une seule géométrie (couleurs par sommet).
export function voxGeometry(parts: Vox[], glow: boolean): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const col = new THREE.Color();
  for (const p of parts) {
    if (!!p.g !== glow) continue;
    const geo = new THREE.BoxGeometry(p.w, p.h, p.d);
    geo.translate(p.x, p.y, p.z);
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    if (!pos || !nor) {
      geo.dispose();
      continue;
    }
    col.setHex(p.c);
    const base = positions.length / 3;
    for (let i = 0; i < pos.count; i++) {
      positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      normals.push(nor.getX(i), nor.getY(i), nor.getZ(i));
      colors.push(col.r, col.g, col.b);
    }
    const idx = geo.index;
    if (idx) for (let i = 0; i < idx.count; i++) indices.push(idx.getX(i) + base);
    geo.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  out.setIndex(indices);
  out.computeBoundingSphere();
  return out;
}

// Groupe THREE avec partie éclairée + partie émissive (même origine).
export function voxMesh(parts: Vox[], mats: VoxMats): THREE.Group {
  const g = new THREE.Group();
  const bodyParts = parts.filter((p) => !p.g);
  const glowParts = parts.filter((p) => p.g);
  if (bodyParts.length > 0) g.add(new THREE.Mesh(voxGeometry(bodyParts, false), mats.body));
  if (glowParts.length > 0) g.add(new THREE.Mesh(voxGeometry(glowParts, true), mats.glow));
  return g;
}

// ------------------------------------------------------------------ rendu sprite

export interface SpriteOpts {
  /** Résolution logique avant upscale ×2 (défaut 64×96 → 128×192). */
  W?: number;
  H?: number;
  /** Rotation du modèle autour de Y (3/4 vue). */
  yaw?: number;
  /** Inclinaison caméra (vue légèrement plongeante). */
  pitch?: number;
  margin?: number;
  shadow?: boolean;
  /** Halo lumineux derrière la silhouette (couleur hex). */
  glowBack?: number | null;
  /** Facteur d'upscale (défaut 2). */
  upscale?: number;
}

interface DrawFace {
  pts: number[];
  depth: number;
  fill: string;
  stroke: string;
}

// Lumière fixe en espace vue : vient toujours du côté visible du modèle.
const LIGHT_BASE = (() => {
  const v = new THREE.Vector3(0.42, 0.72, 0.55).normalize();
  return { x: v.x, y: v.y, z: v.z };
})();

const FACES: ReadonlyArray<{ n: readonly [number, number, number]; q: ReadonlyArray<readonly [number, number, number]> }> = [
  { n: [0, 0, 1], q: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
  { n: [0, 0, -1], q: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] },
  { n: [1, 0, 0], q: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]] },
  { n: [-1, 0, 0], q: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]] },
  { n: [0, 1, 0], q: [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]] },
  { n: [0, -1, 0], q: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]] },
];

function channel(c: number, f: number): number {
  return Math.min(255, Math.max(0, Math.round(c * f)));
}

// Sprite pixel-art pré-rendu : projette les boîtes en 3/4, trie les faces
// (algorithme du peintre), applique lumière + contour, quantifie, puis agrandit.
export function renderVoxSprite(parts: Vox[], opts: SpriteOpts = {}): HTMLCanvasElement {
  const Wl = opts.W ?? 64;
  const Hl = opts.H ?? 96;
  const up = opts.upscale ?? 2;
  const yaw = opts.yaw ?? 0.52;
  const pitch = opts.pitch ?? 0.17;
  const margin = opts.margin ?? 4;
  const bottom = 6;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  // La lumière arrive du côté gauche de l'écran, quel que soit le sens de rotation.
  const lx = yaw >= 0 ? -LIGHT_BASE.x : LIGHT_BASE.x;
  // Projette un point (ou une normale) du modèle vers l'espace vue.
  const view = (x: number, y: number, z: number): [number, number, number] => {
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    return [x1, y * cp - z1 * sp, z1 * cp + y * sp];
  };

  // 1) Boîte englobante projetée pour cadrer le modèle.
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of parts) {
    const hw = p.w / 2;
    const hh = p.h / 2;
    const hd = p.d / 2;
    for (const sx of [-1, 1]) {
      for (const syy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const v = view(p.x + sx * hw, p.y + syy * hh, p.z + sz * hd);
          if (v[0] < minX) minX = v[0];
          if (v[0] > maxX) maxX = v[0];
          if (v[1] < minY) minY = v[1];
          if (v[1] > maxY) maxY = v[1];
        }
      }
    }
  }
  if (!isFinite(minX)) {
    minX = 0;
    maxX = 1;
    minY = 0;
    maxY = 1;
  }
  const bw = Math.max(0.001, maxX - minX);
  const bh = Math.max(0.001, maxY - minY);
  const k = Math.min((Wl - margin * 2) / bw, (Hl - margin - bottom) / bh);
  const ox = Wl / 2 - ((minX + maxX) / 2) * k;
  // Le bas du modèle (minY) tombe à Hl - bottom : oy - minY * k = Hl - bottom.
  const oy = Hl - bottom + minY * k;
  const pxOf = (v: [number, number, number]): [number, number] => [ox + v[0] * k, oy - v[1] * k];

  // 2) Faces visibles, triées du fond vers l'avant.
  const faces: DrawFace[] = [];
  for (const p of parts) {
    const hw = p.w / 2;
    const hh = p.h / 2;
    const hd = p.d / 2;
    const cr = (p.c >> 16) & 255;
    const cg = (p.c >> 8) & 255;
    const cb = p.c & 255;
    const glow = !!p.g;
    for (const f of FACES) {
      const nv = view(f.n[0], f.n[1], f.n[2]);
      if (nv[2] <= 0.002) continue;
      const lit = Math.max(0, nv[0] * lx + nv[1] * LIGHT_BASE.y + nv[2] * LIGHT_BASE.z);
      const bright = glow ? 0.88 + 0.22 * lit : 0.68 + 0.46 * lit;
      const dark = glow ? 0.52 : 0.24;
      const pts: number[] = [];
      let depth = 0;
      for (const q of f.q) {
        const v = view(p.x + q[0] * hw, p.y + q[1] * hh, p.z + q[2] * hd);
        const s = pxOf(v);
        pts.push(s[0], s[1]);
        depth += v[2];
      }
      faces.push({
        pts,
        depth: depth / 4,
        fill: `rgb(${channel(cr, bright)},${channel(cg, bright)},${channel(cb, bright)})`,
        stroke: `rgb(${channel(cr, dark)},${channel(cg, dark)},${channel(cb, dark)})`,
      });
    }
  }
  faces.sort((a, b2) => a.depth - b2.depth);

  // 3) Rendu logique (bas résolution) puis quantification dure.
  const low = document.createElement('canvas');
  low.width = Wl;
  low.height = Hl;
  const lctx = low.getContext('2d');
  if (!lctx) throw new Error('Canvas 2D indisponible pour le rendu voxel');
  lctx.imageSmoothingEnabled = false;
  lctx.lineJoin = 'round';
  lctx.lineCap = 'round';
  lctx.lineWidth = 1;
  for (const f of faces) {
    const p = f.pts;
    lctx.beginPath();
    lctx.moveTo(p[0] ?? 0, p[1] ?? 0);
    lctx.lineTo(p[2] ?? 0, p[3] ?? 0);
    lctx.lineTo(p[4] ?? 0, p[5] ?? 0);
    lctx.lineTo(p[6] ?? 0, p[7] ?? 0);
    lctx.closePath();
    lctx.fillStyle = f.fill;
    lctx.fill();
    lctx.strokeStyle = f.stroke;
    lctx.stroke();
  }
  const img = lctx.getImageData(0, 0, Wl, Hl);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3]! < 96) {
      d[i + 3] = 0;
      continue;
    }
    d[i + 3] = 255;
    for (let c = 0; c < 3; c++) {
      const v = d[i + c]!;
      const qv = Math.min(253, Math.round(v / 11) * 11);
      d[i + c] = qv;
    }
  }
  lctx.putImageData(img, 0, 0);

  // 4) Upscale net + halo + ombre au sol.
  const out = document.createElement('canvas');
  out.width = Wl * up;
  out.height = Hl * up;
  const ctx = out.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponible pour le sprite voxel');
  ctx.imageSmoothingEnabled = false;
  const W = out.width;
  const H = out.height;
  if (opts.glowBack != null) {
    const g = ctx.createRadialGradient(W / 2, H * 0.46, W * 0.06, W / 2, H * 0.46, W * 0.6);
    const r = (opts.glowBack >> 16) & 255;
    const gg = (opts.glowBack >> 8) & 255;
    const bb = opts.glowBack & 255;
    g.addColorStop(0, `rgba(${r},${gg},${bb},0.34)`);
    g.addColorStop(1, `rgba(${r},${gg},${bb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  if (opts.shadow !== false) {
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(W / 2, H - 7 * up * 0.5, W * 0.27, 3.4 * up, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.drawImage(low, 0, 0, W, H);
  return out;
}

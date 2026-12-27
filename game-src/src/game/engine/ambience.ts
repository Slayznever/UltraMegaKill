// Ambiances par chapitre (v1.16) : éclairage, brouillard, dôme céleste, étalonnage et
// environnement PBR (PMREM). Chaque chapitre a sa palette ; le dôme est visible par les
// oculus des plafonds et donne un vrai ciel à la mine.
// Les données pures (ChapterAmbience, CHAPTER_AMBIENCE, ambienceForChapter) vivent dans renderData.ts.

import * as THREE from 'three';
import { CHAPTER_AMBIENCE, CHAPTER_AMBIENCE_COUNT, ambienceForChapter, ambienceIndexForLevel, type ChapterAmbience } from './renderData';

export { CHAPTER_AMBIENCE, CHAPTER_AMBIENCE_COUNT, ambienceForChapter, ambienceIndexForLevel };
export type { ChapterAmbience };

// ------------------------------------------------------------------ dôme céleste
const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SKY_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uStars;
uniform float uTime;
varying vec3 vDir;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  // v1.36 : dégradé plus profond (zénith plus dense, horizon plus chaud) et bandes de brume lentes.
  vec3 col = mix(uHorizon, uTop, pow(smoothstep(0.0, 0.72, h), 0.85));
  col = mix(col, uBottom, smoothstep(0.0, -0.45, h));
  float az = atan(d.z, d.x);
  float band = sin(az * 3.0 + h * 9.0 + uTime * 0.05) * 0.5 + 0.5;
  float band2 = sin(az * 7.0 - h * 5.0 - uTime * 0.035) * 0.5 + 0.5;
  float haze = smoothstep(0.34, 0.0, abs(h - 0.05)) * (0.45 + 0.55 * band * band2);
  col += uHorizon * haze * 0.22;
  // v1.41 : zénith plus profond et nuages lents qui accrochent la brume de l'horizon.
  col *= mix(1.0, 0.8, smoothstep(0.3, 0.95, h));
  float cloud = sin(az * 5.0 + h * 14.0 - uTime * 0.03) * 0.5 + 0.5;
  float cloudB = smoothstep(0.44, 0.12, abs(h - 0.14)) * cloud * cloud;
  col = mix(col, uHorizon * 1.18, cloudB * 0.13);
  // Halo de l'œil / soleil du chapitre : large diffusion + anneau de brume + disque serré.
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(s, 5.0) * 0.16 + pow(s, 20.0) * 0.5 + pow(s, 180.0) * 1.5);
  float ringS = pow(clamp(1.0 - abs(s - 0.86) / 0.14, 0.0, 1.0), 3.0);
  col += uSunColor * ringS * 0.07 * uHorizon;
  // Reflet du soleil sur l'horizon opposé (lisibilité du relief).
  float lowSun = smoothstep(0.05, 0.4, h) * smoothstep(0.55, 0.15, h);
  col += uHorizon * lowSun * 0.1;
  // Étoiles scintillantes, deux couches (linéaires, avant tone mapping).
  if (uStars > 0.01 && h > -0.04) {
    vec2 uv = d.xz / (0.35 + abs(d.y)) * 26.0;
    vec2 cell = floor(uv);
    float n = hash(cell);
    float tw = 0.55 + 0.45 * sin(uTime * 1.8 + n * 50.0);
    float star = step(0.984, n) * tw * smoothstep(-0.04, 0.22, h);
    vec2 cell2 = floor(uv * 2.3 + 7.1);
    float n2 = hash(cell2 + 3.7);
    float tw2 = 0.5 + 0.5 * sin(uTime * 2.6 + n2 * 70.0);
    float star2 = step(0.988, n2) * tw2 * smoothstep(0.0, 0.3, h);
    col += vec3(0.75, 0.82, 1.0) * star * uStars * 1.05;
    col += vec3(0.95, 0.88, 0.78) * star2 * uStars * 0.7;
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

export class SkyDome {
  readonly mesh: THREE.Mesh;
  private readonly mat: THREE.ShaderMaterial;

  constructor() {
    this.mat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: {
        uTop: { value: new THREE.Color(0x1b2440) },
        uHorizon: { value: new THREE.Color(0xd8663a) },
        uBottom: { value: new THREE.Color(0x1a0d0a) },
        uSunColor: { value: new THREE.Color(0xffa050) },
        uSunDir: { value: new THREE.Vector3(-0.5, 0.14, -0.85).normalize() },
        uStars: { value: 0.55 },
        uTime: { value: 0 },
      },
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), this.mat);
    this.mesh.frustumCulled = false;
    // v1.26 : le dôme passe APRÈS le décor opaque (depthTest actif, depthWrite coupé) : seuls les pixels
    // de ciel sont calculés (étoiles, dégradé) au lieu de recouvrir tout l'écran puis être écrasés.
    this.mesh.renderOrder = 10;
  }

  setAmbience(amb: ChapterAmbience): void {
    const u = this.mat.uniforms;
    (u.uTop!.value as THREE.Color).set(amb.domeTop);
    (u.uHorizon!.value as THREE.Color).set(amb.domeHorizon);
    (u.uBottom!.value as THREE.Color).set(amb.domeBottom);
    (u.uSunColor!.value as THREE.Color).set(amb.domeSun);
    (u.uSunDir!.value as THREE.Vector3).set(amb.domeSunDir[0], amb.domeSunDir[1], amb.domeSunDir[2]).normalize();
    u.uStars!.value = amb.domeStars;
  }

  update(time: number): void {
    this.mat.uniforms.uTime!.value = time;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}

// ------------------------------------------------------- environnement PBR (PMREM)
/** Construit un environnement réfléchi (équirectangulaire de dégradé + accents) pour les métaux. */
export function makeEnvironment(renderer: THREE.WebGLRenderer, amb: ChapterAmbience): THREE.WebGLRenderTarget {
  // v1.36 : carte plus fine (256×128), horizon tranché et bandes lumineuses nettes pour des reflets
  // lisibles sur l'acier (le contraste des reflets vient de la carte, pas d'un calcul par image).
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const css = (hex: number): string => `#${(hex & 0xffffff).toString(16).padStart(6, '0')}`;
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, css(amb.envSky));
    g.addColorStop(0.3, css(amb.envAccent));
    g.addColorStop(0.48, css(amb.domeHorizon));
    g.addColorStop(0.54, css(amb.envGround));
    g.addColorStop(1, css(amb.envGround));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
    // Deux sources chaudes/froides pour des reflets lisibles sur l'acier.
    const blob = (x: number, y: number, r: number, color: string, a: number): void => {
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, color);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = a;
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.globalAlpha = 1;
    };
    blob(68, 46, 44, css(amb.domeSun), 1.0);
    blob(192, 58, 32, css(amb.envAccent), 0.72);
    blob(128, 100, 60, css(amb.fog), 0.35);
    // Bandes spéculaires : une raie lumineuse au-dessus de l'horizon et un reflet froid opposé.
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = css(amb.domeSun);
    ctx.fillRect(40, 50, 210, 4);
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = css(amb.envAccent);
    ctx.fillRect(0, 28, 256, 2);
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromEquirectangular(tex);
  pmrem.dispose();
  tex.dispose();
  return rt;
}


// --------------------------------------------- brume au sol par chapitre (v1.37)
/** Nappe de brume basse qui dérive autour du joueur : un seul Points (un appel de dessin), 46 nappes
 *  larges et douces, colorées par le brouillard et la teinte d'air du chapitre. */
export class GroundMist {
  readonly points: THREE.Points;
  private readonly pos: Float32Array;
  private readonly seed: Float32Array;
  private readonly mat: THREE.PointsMaterial;
  private readonly count: number;
  private time = 0;
  private readonly HX = 13;
  private readonly HY_LO = 0.2;
  private readonly HY_HI = 1.5;
  private readonly tmp = new THREE.Color();

  constructor(map: THREE.Texture, count = 12) {
    this.count = count;
    this.pos = new Float32Array(count * 3);
    this.seed = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      this.pos[i * 3] = (Math.random() - 0.5) * this.HX * 2;
      this.pos[i * 3 + 1] = this.HY_LO + Math.random() * (this.HY_HI - this.HY_LO);
      this.pos[i * 3 + 2] = (Math.random() - 0.5) * this.HX * 2;
      this.seed[i * 2] = Math.random() * Math.PI * 2;
      this.seed[i * 2 + 1] = 0.6 + Math.random() * 0.9;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.PointsMaterial({
      map,
      size: 1.9,
      color: 0x9a8f86,
      transparent: true,
      opacity: 0.15,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  setAmbience(amb: ChapterAmbience): void {
    this.tmp.set(amb.fog).lerp(new THREE.Color(amb.airColor), 0.72);
    this.mat.color.copy(this.tmp);
    this.mat.size = 1.6 + amb.airSize * 4;
  }

  update(dt: number, center: THREE.Vector3): void {
    const step = Math.min(Math.max(dt, 0), 0.05);
    if (step <= 0) return;
    this.time += step;
    const t = this.time;
    const spanX = this.HX * 2;
    const spanY = this.HY_HI - this.HY_LO;
    for (let i = 0; i < this.count; i++) {
      const s0 = this.seed[i * 2]!;
      const s1 = this.seed[i * 2 + 1]!;
      let x = this.pos[i * 3]! + (0.22 + Math.sin(t * 0.19 + s0) * 0.16) * s1 * step;
      let y = this.pos[i * 3 + 1]! + Math.sin(t * 0.33 + s0 * 1.3) * 0.045 * step;
      let z = this.pos[i * 3 + 2]! + Math.cos(t * 0.15 + s0 * 1.7) * 0.2 * s1 * step;
      const rx = x - center.x;
      if (rx > this.HX) x -= spanX;
      else if (rx < -this.HX) x += spanX;
      const rz = z - center.z;
      if (rz > this.HX) z -= spanX;
      else if (rz < -this.HX) z += spanX;
      const ry = y - 0.9;
      if (ry > this.HY_HI - 0.9) y -= spanY;
      else if (ry < this.HY_LO - 0.9) y += spanY;
      this.pos[i * 3] = x;
      this.pos[i * 3 + 1] = y;
      this.pos[i * 3 + 2] = z;
    }
    (this.points.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  dispose(): void {
    this.points.geometry.dispose();
    this.mat.dispose();
  }
}

// --------------------------------------------- particules d'air par chapitre (v1.36)
/** Poussières, braises et cendres qui dérivent autour de la caméra : un seul Points (un appel de dessin),
 *  180 particules mises à jour sur CPU, sans allocation. Couleur, taille et sens de montée par chapitre. */
export class AmbienceParticles {
  readonly points: THREE.Points;
  private readonly pos: Float32Array;
  private readonly seed: Float32Array;
  /** v1.40 : couleur par particule (scintillement : braises, cendres, spores de la Faille). */
  private readonly col: Float32Array;
  private readonly baseCol = new THREE.Color(0xffc080);
  private readonly mat: THREE.PointsMaterial;
  private readonly count: number;
  private rise = 0.4;
  private kind: 'embers' | 'dust' | 'midges' = 'embers';
  private time = 0;
  private readonly HX = 15;
  private readonly HY_TOP = 10;
  private readonly HY_BOT = -4;

  constructor(map: THREE.Texture, count = 180) {
    this.count = count;
    this.pos = new Float32Array(count * 3);
    this.seed = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      this.pos[i * 3] = (Math.random() - 0.5) * this.HX * 2;
      this.pos[i * 3 + 1] = this.HY_BOT + Math.random() * (this.HY_TOP - this.HY_BOT);
      this.pos[i * 3 + 2] = (Math.random() - 0.5) * this.HX * 2;
      this.seed[i * 2] = Math.random() * Math.PI * 2;
      this.seed[i * 2 + 1] = 0.55 + Math.random() * 0.9;
    }
    this.col = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) this.col[i] = 1;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.PointsMaterial({
      size: 0.1,
      map,
      color: 0xffffff,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
  }

  setAmbience(amb: ChapterAmbience): void {
    // v1.40 : la teinte du chapitre passe dans la couleur par particule (scintillement dans update).
    this.baseCol.set(amb.airColor);
    this.mat.size = amb.airSize;
    this.rise = amb.airRise;
    this.kind = amb.airKind;
    // Très léger : chaque famille a sa propre densité d'opacité (une seule famille par ambiance).
    this.mat.opacity = this.kind === 'embers' ? 0.72 : this.kind === 'midges' ? 0.62 : 0.4;
  }

  update(dt: number, center: THREE.Vector3): void {
    const step = Math.min(Math.max(dt, 0), 0.05);
    if (step <= 0) return;
    this.time += step;
    const t = this.time;
    const spanX = this.HX * 2;
    const spanY = this.HY_TOP - this.HY_BOT;
    for (let i = 0; i < this.count; i++) {
      const s0 = this.seed[i * 2]!;
      const s1 = this.seed[i * 2 + 1]!;
      // v1.46 : mouvement par famille — braises qui montent en vacillant, poussière presque immobile, moucherons qui tournoient.
      let x = this.pos[i * 3]!;
      let y = this.pos[i * 3 + 1]!;
      let z = this.pos[i * 3 + 2]!;
      if (this.kind === 'midges') {
        x += (Math.sin(t * 3.4 * s1 + s0) * 0.9 + Math.sin(t * 8.1 + s0 * 2.3) * 0.35) * step;
        y += (this.rise * s1 + Math.sin(t * 4.7 * s1 + s0 * 1.9) * 0.55) * step;
        z += (Math.cos(t * 2.9 * s1 + s0 * 1.3) * 0.9 + Math.cos(t * 7.3 + s0) * 0.35) * step;
      } else if (this.kind === 'dust') {
        x += Math.sin(t * 0.3 + s0) * 0.16 * step;
        y += (this.rise + Math.sin(t * 0.37 + s0 * 1.3) * 0.04) * s1 * step;
        z += Math.cos(t * 0.26 + s0 * 1.7) * 0.16 * step;
      } else {
        x += Math.sin(t * 0.9 + s0) * (0.28 + 0.35 * Math.sin(t * 0.7 + s0 * 2.0)) * step;
        y += this.rise * s1 * step;
        z += Math.cos(t * 0.75 + s0 * 1.7) * 0.3 * step;
      }
      const rx = x - center.x;
      if (rx > this.HX) x -= spanX;
      else if (rx < -this.HX) x += spanX;
      const rz = z - center.z;
      if (rz > this.HX) z -= spanX;
      else if (rz < -this.HX) z += spanX;
      const ry = y - center.y;
      if (ry > this.HY_TOP) y -= spanY;
      else if (ry < this.HY_BOT) y += spanY;
      this.pos[i * 3] = x;
      this.pos[i * 3 + 1] = y;
      this.pos[i * 3 + 2] = z;
      // v1.40 : chaque particule vit à son rythme (braise qui rougeoie, poussière qui passe dans la lumière).
      // Scintillement par famille : braise qui rougeoie vite, poussière qui passe dans la lumière, reflet bref du moucheron.
      const tw = 0.5 + 0.5 * Math.sin(t * 1.7 * s1 + s0 * 3.1);
      let br: number;
      if (this.kind === 'embers') {
        const hot = 0.5 + 0.5 * Math.sin(t * 4.6 * s1 + s0 * 5.0);
        br = 0.35 + 0.95 * hot * hot;
      } else if (this.kind === 'midges') {
        const glint = Math.pow(0.5 + 0.5 * Math.sin(t * 5.2 * s1 + s0 * 4.1), 6.0);
        br = 0.22 + 0.95 * glint;
      } else {
        br = 0.28 + 0.4 * tw * tw;
      }
      this.col[i * 3] = this.baseCol.r * br;
      this.col[i * 3 + 1] = this.baseCol.g * br;
      this.col[i * 3 + 2] = this.baseCol.b * br;
    }
    (this.points.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.points.geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }

  dispose(): void {
    this.points.geometry.dispose();
    this.mat.dispose();
  }
}

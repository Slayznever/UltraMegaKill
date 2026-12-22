// Ambiances par chapitre (v1.16) : éclairage, brouillard, dôme céleste, étalonnage et
// environnement PBR (PMREM). Chaque chapitre a sa palette ; le dôme est visible par les
// oculus des plafonds et donne un vrai ciel à la mine.

import * as THREE from 'three';
import type { PostMood } from './post';

export interface ChapterAmbience {
  key: string;
  title: string;
  /** Lumière ambiante (couleur + intensité). */
  ambient: number;
  ambientInt: number;
  /** Lumière hémisphérique ciel / sol. */
  hemiSky: number;
  hemiGround: number;
  hemiInt: number;
  /** Soleil directionnel (couleur, intensité, direction relative au joueur). */
  dirColor: number;
  dirInt: number;
  dirPos: [number, number, number];
  /** Lampe de casque du joueur. */
  lampColor: number;
  lampInt: number;
  /** Brouillard exponentiel et couleur de fond. */
  fog: number;
  fogDensity: number;
  bg: number;
  /** Dôme céleste : zénith, horizon, nadir, œil/soleil, direction, étoiles. */
  domeTop: number;
  domeHorizon: number;
  domeBottom: number;
  domeSun: number;
  domeSunDir: [number, number, number];
  domeStars: number;
  /** Environnement PBR réfléchi par les métaux (PMREM). */
  envSky: number;
  envGround: number;
  envAccent: number;
  /** Étalonnage de la passe de composition. */
  mood: PostMood;
}

export const CHAPTER_AMBIENCE: ChapterAmbience[] = [
  {
    key: 'prelude',
    title: 'AUBE DE ROUILLE',
    ambient: 0xa8b4c8,
    ambientInt: 0.95,
    hemiSky: 0xffd8b8,
    hemiGround: 0x4a2414,
    hemiInt: 0.88,
    dirColor: 0xffb070,
    dirInt: 0.5,
    dirPos: [-0.5, 0.8, 0.35],
    lampColor: 0xffd8b0,
    lampInt: 12,
    fog: 0x1c1210,
    fogDensity: 0.010,
    bg: 0x120c0b,
    domeTop: 0x1b2440,
    domeHorizon: 0xd8663a,
    domeBottom: 0x1a0d0a,
    domeSun: 0xffa050,
    domeSunDir: [-0.5, 0.14, -0.85],
    domeStars: 0.55,
    envSky: 0xd86a3a,
    envGround: 0x1a0f0a,
    envAccent: 0xff7a40,
    mood: {
      tint: [1.05, 0.98, 0.92],
      exposure: 0.84,
      lift: [0.008, 0.004, 0.0],
      contrast: 1.07,
      saturation: 1.04,
      bloom: 0.5,
      bloomThreshold: 0.86,
      vignette: 0.6,
      grain: 0.04,
      scan: 0.14,
      aberration: 0.0009,
    },
  },
  {
    key: 'coffre',
    title: 'HEURE BLEUE',
    ambient: 0x8fa8c8,
    ambientInt: 0.9,
    hemiSky: 0xbcd8ff,
    hemiGround: 0x2a3040,
    hemiInt: 0.85,
    dirColor: 0x9ac8ff,
    dirInt: 0.5,
    dirPos: [0.5, 0.82, 0.4],
    lampColor: 0xd8e8ff,
    lampInt: 11.5,
    fog: 0x0a121c,
    fogDensity: 0.011,
    bg: 0x070c14,
    domeTop: 0x081226,
    domeHorizon: 0x2a6a9a,
    domeBottom: 0x05080f,
    domeSun: 0x9ae0ff,
    domeSunDir: [0.45, 0.32, -0.8],
    domeStars: 0.9,
    envSky: 0x3a7ab0,
    envGround: 0x0a1018,
    envAccent: 0xffc050,
    mood: {
      tint: [0.94, 1.0, 1.08],
      exposure: 0.86,
      lift: [0.0, 0.004, 0.012],
      contrast: 1.08,
      saturation: 1.06,
      bloom: 0.46,
      bloomThreshold: 0.88,
      vignette: 0.62,
      grain: 0.035,
      scan: 0.15,
      aberration: 0.0009,
    },
  },
  {
    key: 'fournaise',
    title: 'CŒUR DE BRAISE',
    ambient: 0xc89a88,
    ambientInt: 0.92,
    hemiSky: 0xffb080,
    hemiGround: 0x601808,
    hemiInt: 0.92,
    dirColor: 0xff9040,
    dirInt: 0.65,
    dirPos: [-0.3, 0.9, 0.2],
    lampColor: 0xffc888,
    lampInt: 12.5,
    fog: 0x2a0c06,
    fogDensity: 0.013,
    bg: 0x1a0604,
    domeTop: 0x20080a,
    domeHorizon: 0xff5a1a,
    domeBottom: 0x2a0804,
    domeSun: 0xffd060,
    domeSunDir: [0.2, 0.1, -0.9],
    domeStars: 0.25,
    envSky: 0xff6a2a,
    envGround: 0x2a0a04,
    envAccent: 0xffd040,
    mood: {
      tint: [1.08, 0.95, 0.86],
      exposure: 0.88,
      lift: [0.012, 0.002, 0.0],
      contrast: 1.08,
      saturation: 1.06,
      bloom: 0.56,
      bloomThreshold: 0.84,
      vignette: 0.58,
      grain: 0.045,
      scan: 0.13,
      aberration: 0.001,
    },
  },
  {
    key: 'abime',
    title: 'NÉANT VIOLET',
    ambient: 0x8a80c0,
    ambientInt: 0.9,
    hemiSky: 0xa88aff,
    hemiGround: 0x140a2a,
    hemiInt: 0.88,
    dirColor: 0x9a80ff,
    dirInt: 0.6,
    dirPos: [0.3, 0.8, -0.4],
    lampColor: 0xcfc0ff,
    lampInt: 15,
    fog: 0x0c0618,
    fogDensity: 0.012,
    bg: 0x080412,
    domeTop: 0x0a0620,
    domeHorizon: 0x5a2a9a,
    domeBottom: 0x06030e,
    domeSun: 0x50f0d8,
    domeSunDir: [-0.3, 0.25, -0.85],
    domeStars: 1.1,
    envSky: 0x6a3ac0,
    envGround: 0x0a0618,
    envAccent: 0x45f0d0,
    mood: {
      tint: [0.98, 0.94, 1.1],
      exposure: 0.82,
      lift: [0.006, 0.002, 0.014],
      contrast: 1.09,
      saturation: 1.08,
      bloom: 0.54,
      bloomThreshold: 0.86,
      vignette: 0.62,
      grain: 0.04,
      scan: 0.16,
      aberration: 0.001,
    },
  },
  {
    key: 'pantheon',
    title: 'AURORE D’IVOIRE',
    ambient: 0xd8c8b0,
    ambientInt: 0.95,
    hemiSky: 0xfff0d8,
    hemiGround: 0x50402a,
    hemiInt: 1.05,
    dirColor: 0xffe0b0,
    dirInt: 0.58,
    dirPos: [-0.4, 0.85, 0.3],
    lampColor: 0xffe8c8,
    lampInt: 15,
    fog: 0x1a140e,
    fogDensity: 0.009,
    bg: 0x120e0a,
    domeTop: 0x1a2448,
    domeHorizon: 0xffc870,
    domeBottom: 0x1a1208,
    domeSun: 0xfff0c0,
    domeSunDir: [0.35, 0.2, -0.9],
    domeStars: 0.5,
    envSky: 0xffd080,
    envGround: 0x1a140c,
    envAccent: 0xffe6a8,
    mood: {
      tint: [1.06, 1.0, 0.92],
      exposure: 0.8,
      lift: [0.01, 0.006, 0.0],
      contrast: 1.06,
      saturation: 1.06,
      bloom: 0.5,
      bloomThreshold: 0.86,
      vignette: 0.55,
      grain: 0.035,
      scan: 0.12,
      aberration: 0.0009,
    },
  },
];

export function ambienceForChapter(ch: number): ChapterAmbience {
  const idx = Math.max(0, Math.min(CHAPTER_AMBIENCE.length - 1, Math.floor(ch)));
  return CHAPTER_AMBIENCE[idx]!;
}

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
  vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.6, h));
  col = mix(col, uBottom, smoothstep(0.0, -0.45, h));
  // Halo de l'œil / soleil du chapitre.
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(s, 20.0) * 0.42 + pow(s, 180.0) * 1.3);
  // Étoiles scintillantes (linéaires, avant tone mapping).
  if (uStars > 0.01 && h > -0.04) {
    vec2 uv = d.xz / (0.35 + abs(d.y)) * 26.0;
    vec2 cell = floor(uv);
    float n = hash(cell);
    float tw = 0.55 + 0.45 * sin(uTime * 1.8 + n * 50.0);
    float star = step(0.984, n) * tw * smoothstep(-0.04, 0.22, h);
    col += vec3(0.75, 0.82, 1.0) * star * uStars * 0.9;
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
    this.mesh.renderOrder = -10;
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
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const css = (hex: number): string => `#${(hex & 0xffffff).toString(16).padStart(6, '0')}`;
    const g = ctx.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, css(amb.envSky));
    g.addColorStop(0.46, css(amb.envAccent));
    g.addColorStop(0.56, css(amb.envGround));
    g.addColorStop(1, css(amb.envGround));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 64);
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
    blob(34, 24, 22, css(amb.domeSun), 0.95);
    blob(96, 30, 16, css(amb.envAccent), 0.6);
    blob(64, 50, 30, css(amb.fog), 0.35);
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
